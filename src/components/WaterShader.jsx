import { useEffect, useRef } from 'react'

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`

// Caustiques par déformation de domaine + rayons de lumière venant de la surface.
const FRAG = `
precision mediump float;
uniform vec2 r;
uniform float t;
uniform vec2 m;
uniform vec4 rp[8];   // ondes : x, y, instant de départ, force

float caustic(vec2 p, float time){
  for(int i=0;i<4;i++){
    float fi=float(i);
    p+=vec2(sin(p.y*1.3+time*.55+fi),cos(p.x*1.1-time*.45+fi*1.7))*.42;
  }
  float c=abs(sin(p.x*2.)*sin(p.y*2.));
  return pow(1.-c,7.);
}

void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 q=(gl_FragCoord.xy-.5*r)/r.y;
  q+= (m-.5)*.06;

  // ondes du curseur : un front circulaire qui s'élargit et s'amortit
  float glow=0.;
  for(int i=0;i<8;i++){
    vec4 w=rp[i];
    float age=t-w.z;
    if(w.w<=0. || age<0. || age>3.5) continue;
    vec2 dv=q-w.xy;
    float d=length(dv);
    float front=age*.42;
    float env=exp(-pow((d-front)*10.,2.))*exp(-age*1.25)*w.w;
    float wave=sin((d-front)*60.)*env;
    q+=normalize(dv+1e-5)*wave*.018;
    glow+=max(wave,0.);
  }

  float depth=1.-uv.y;                       // 0 en haut (surface), 1 au fond
  vec3 abyss=vec3(.008,.043,.094);
  vec3 deep=vec3(.0,.20,.34);
  vec3 col=mix(deep,abyss,smoothstep(.0,.95,depth));

  float c=caustic(q*2.6+vec2(0.,t*.05),t)*.8+caustic(q*4.1-vec2(t*.03,0.),t*1.2)*.45;
  col+=vec3(0.,.9,1.)*c*(1.-depth*.75)*.55;

  float rays=0.;
  rays+=pow(max(sin(q.x*7.+q.y*2.2+t*.25),0.),18.);
  rays+=pow(max(sin(q.x*11.-q.y*1.6-t*.18+1.3),0.),24.)*.7;
  col+=vec3(.0,.66,.91)*rays*smoothstep(1.,.1,depth)*.22;
  col+=vec3(.55,.97,1.)*glow*.6;

  float vig=smoothstep(1.25,.35,length(q*vec2(.8,1.)));
  col*=mix(.55,1.,vig);
  gl_FragColor=vec4(col,1.);
}`

export default function WaterShader({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const gl = canvas?.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl) return // le fond CSS (caustiques) reste visible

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

    const uR = gl.getUniformLocation(prog, 'r')
    const uT = gl.getUniformLocation(prog, 't')
    const uM = gl.getUniformLocation(prog, 'm')
    const uRp = gl.getUniformLocation(prog, 'rp')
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

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * 0.75
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr))
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const onMove = (e) => {
      mouse.tx = e.clientX / window.innerWidth
      mouse.ty = 1 - e.clientY / window.innerHeight
      if (e.pointerType === 'mouse') addRipple(e.clientX, e.clientY, 0.55)
    }
    const onDown = (e) => addRipple(e.clientX, e.clientY, 1.4)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let visible = true
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !reduce) loop()
    })
    io.observe(canvas)

    let raf = 0
    const draw = (now) => {
      mouse.x += (mouse.tx - mouse.x) * 0.04
      mouse.y += (mouse.ty - mouse.y) * 0.04
      gl.uniform2f(uR, canvas.width, canvas.height)
      gl.uniform1f(uT, reduce ? 12 : (now - start) / 1000)
      gl.uniform2f(uM, mouse.x, mouse.y)
      gl.uniform4fv(uRp, ripples)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    function loop() {
      cancelAnimationFrame(raf)
      const tick = (now) => {
        if (!visible) return
        draw(now)
        raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    canvas.style.opacity = '1'
    if (reduce) draw(performance.now())
    else loop()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000 ${className}`}
    />
  )
}
