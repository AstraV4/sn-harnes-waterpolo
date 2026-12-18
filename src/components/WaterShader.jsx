import { useEffect, useRef } from 'react'

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`

/*
 * Fond du hero : la photo, vue à travers l'eau.
 * Les ondes du curseur et une houle légère déforment la photo ; des caustiques
 * (taches de lumière) passent par-dessus. Sans photo, le fond reste un dégradé abyssal.
 */
const FRAG = `
precision mediump float;
uniform vec2 r;
uniform float t;
uniform vec2 m;
uniform vec4 rp[8];   // ondes : x, y, instant de départ, force
uniform sampler2D img;
uniform vec2 isz;     // taille de la photo
uniform float hasImg;
uniform vec2 focus;   // point de la photo à garder visible (0..1)

float caustic(vec2 p, float time){
  for(int i=0;i<3;i++){
    float fi=float(i);
    p+=vec2(sin(p.y*1.3+time*.55+fi),cos(p.x*1.1-time*.45+fi*1.7))*.42;
  }
  float c=abs(sin(p.x*2.)*sin(p.y*2.));
  return pow(1.-c,7.);
}

vec2 cover(vec2 uv){
  float ra=r.x/r.y, ia=isz.x/isz.y;
  vec2 s=ra>ia ? vec2(1.,ia/ra) : vec2(ra/ia,1.);
  vec2 off=(1.-s)*focus;
  return uv*s+off;
}

void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 q=(gl_FragCoord.xy-.5*r)/r.y;
  q+=(m-.5)*.04;

  // ondes du curseur : un front circulaire qui s'élargit et s'amortit
  float glow=0.;
  vec2 dq=vec2(0.);
  for(int i=0;i<8;i++){
    vec4 w=rp[i];
    float age=t-w.z;
    if(w.w<=0. || age<0. || age>3.5) continue;
    vec2 dv=q-w.xy;
    float d=length(dv);
    float front=age*.42;
    float env=exp(-pow((d-front)*10.,2.))*exp(-age*1.25)*w.w;
    float wave=sin((d-front)*60.)*env;
    dq+=normalize(dv+1e-5)*wave*.012;
    glow+=max(wave,0.);
  }
  q+=dq;

  vec3 abyss=vec3(.008,.043,.094);
  vec3 col;
  if(hasImg>.5){
    // houle légère + ondes, puis lecture de la photo
    vec2 swell=vec2(sin(uv.y*16.+t*1.1),cos(uv.x*12.+t*.9))*.0022;
    vec2 tuv=cover(clamp(uv+swell+dq*vec2(r.y/r.x,1.),.001,.999));
    vec3 ph=texture2D(img,tuv).rgb;
    // étalonnage : moins de saturation, vers le bleu profond
    float l=dot(ph,vec3(.299,.587,.114));
    ph=mix(vec3(l),ph,.78);
    ph*=vec3(.78,.93,1.05);
    col=ph*.72;
    // lisibilité du texte : plus sombre à gauche et en bas
    float wide=step(1.05,r.x/r.y);
    col*=mix(1.,mix(.38,1.,smoothstep(.05,.72,uv.x)),wide);
    col*=mix(.55,1.,wide);
    col=mix(col,abyss,smoothstep(.42,0.,uv.y)*.95);
    col=mix(col,abyss,smoothstep(.75,1.,uv.y)*.55);
  } else {
    float depth=1.-uv.y;
    col=mix(vec3(.0,.20,.34),abyss,smoothstep(.0,.95,depth));
  }

  float c=caustic(q*3.1+vec2(t*.02,t*.04),t)*1.05;
  col+=vec3(0.,.9,1.)*c*mix(.32,.14,hasImg)*(.4+.6*uv.y);
  col+=vec3(.55,.97,1.)*glow*.5;

  float vig=smoothstep(1.35,.35,length(q*vec2(.75,1.)));
  col*=mix(.6,1.,vig);
  gl_FragColor=vec4(col,1.);
}`

export default function WaterShader({ className = '', calm = false, image, focus = [0.5, 0.5] }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    // Sur téléphone et tablette, la photo seule : l'effet d'eau y coûte plus qu'il n'apporte
    if (!canvas || window.matchMedia('(pointer: coarse)').matches) return
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl) return // la photo en <img> reste visible
    // Sans accélération matérielle (rendu logiciel), l'effet ralentirait toute la page
    const dbg = gl.getExtension('WEBGL_debug_renderer_info')
    const renderer = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : ''
    if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)) {
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      return
    }

    const sh = (type, src) => {
      const s = gl.createShader(type)
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const u = (n) => gl.getUniformLocation(prog, n)
    const uR = u('r')
    const uT = u('t')
    const uM = u('m')
    const uRp = u('rp')
    gl.uniform1f(u('hasImg'), 0)
    gl.uniform2f(u('isz'), 16, 9)
    gl.uniform2f(u('focus'), focus[0], focus[1])
    gl.uniform1i(u('img'), 0)

    const reduce = calm
    const start = performance.now()
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 }
    const ripples = new Float32Array(32)
    let slot = 0
    let last = { x: 9, y: 9, at: 0 }
    const now = () => (performance.now() - start) / 1000
    const addRipple = (cx, cy, strength) => {
      if (reduce) return
      const rc = canvas.getBoundingClientRect()
      if (cy < rc.top || cy > rc.bottom) return
      const x = (cx - rc.left - rc.width / 2) / rc.height
      const y = (rc.top + rc.height / 2 - cy) / rc.height
      const t = now()
      if (strength < 1 && (Math.hypot(x - last.x, y - last.y) < 0.07 || t - last.at < 0.09)) return
      last = { x, y, at: t }
      ripples.set([x, y, t, strength], slot * 4)
      slot = (slot + 1) % 8
    }

    let ready = !image
    const show = () => {
      ready = true
      canvas.style.opacity = '1'
    }

    if (image) {
      const im = new Image()
      im.decoding = 'async'
      im.onload = () => {
        const tex = gl.createTexture()
        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D, tex)
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
        gl.uniform2f(u('isz'), im.naturalWidth, im.naturalHeight)
        gl.uniform1f(u('hasImg'), 1)
        draw(performance.now())
        show()
      }
      im.src = image
    }

    const resize = () => {
      // Rendu sous-échantillonné puis agrandi par le navigateur : l'eau floue n'a pas besoin de chaque pixel
      const dpr = Math.min(window.devicePixelRatio || 1, 1) * 0.6
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr))
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
      if (reduce && ready) draw(performance.now())
    }

    const onMove = (e) => {
      mouse.tx = e.clientX / window.innerWidth
      mouse.ty = 1 - e.clientY / window.innerHeight
      if (e.pointerType === 'mouse') addRipple(e.clientX, e.clientY, 0.55)
    }
    const onDown = (e) => addRipple(e.clientX, e.clientY, 1.4)
    let scrolledAt = 0
    const onScroll = () => (scrolledAt = performance.now())
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    let visible = true
    let raf = 0
    function draw(n) {
      mouse.x += (mouse.tx - mouse.x) * 0.04
      mouse.y += (mouse.ty - mouse.y) * 0.04
      gl.uniform2f(uR, canvas.width, canvas.height)
      gl.uniform1f(uT, reduce ? 12 : (n - start) / 1000)
      gl.uniform2f(uM, mouse.x, mouse.y)
      gl.uniform4fv(uRp, ripples)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    function loop() {
      cancelAnimationFrame(raf)
      let prev = 0
      const tick = (n) => {
        if (!visible) return
        // 30 images/s suffisent pour une eau qui ondule, et libèrent le GPU sur les écrans 120 Hz
        // pendant le défilement, le GPU est laissé au navigateur
        if (ready && n - prev >= 31 && n - scrolledAt > 180) {
          prev = n
          draw(n)
        }
        raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !reduce) loop()
    })
    io.observe(canvas)

    if (!image) show()
    if (reduce) {
      if (ready) draw(performance.now())
    } else loop()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('scroll', onScroll)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [calm, image, focus])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000 ${className}`}
    />
  )
}
