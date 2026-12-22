import { useEffect, useRef } from 'react'
import { reducedMotion } from '@/lib/motion'
import { cn } from '@/lib/utils'

const vertex = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`

const fragment = `
precision highp float;
uniform vec2 size;
uniform vec2 pointer;
uniform float time;
uniform float split;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  // Not fract(p): the GPU can round it differently from floor(p), which leaves stray lines
  vec2 i = floor(p), f = p - i;
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){ return noise(p) * .6 + noise(p * 2.1 + 7.) * .28 + noise(p * 4.3 + 3.) * .12; }

void main(){
  vec2 uv = gl_FragCoord.xy / size;
  float aspect = size.x / size.y;
  float depth = 1. - uv.y;
  vec2 p = vec2(uv.x * aspect, depth);

  vec3 col = mix(vec3(.08,.94,1.), vec3(.08,.56,1.), smoothstep(0., .3, depth));
  col = mix(col, vec3(.03,.25,.84), smoothstep(.2, .66, depth));
  col = mix(col, vec3(.01,.06,.62), smoothstep(.58, 1., depth));

  // Light breaking through the surface, cut into flat shapes
  float d = distance(p, vec2(pointer.x * aspect, pointer.y));
  float ripple = sin(d * 26. - time * 3.) * exp(-d * 5.) * .35;
  vec2 q = p * vec2(2.4, 8.) + vec2(time * .05, -time * .04);
  q += vec2(fbm(q * .7 + time * .06), fbm(q * .7 + 9. - time * .05)) * 1.6 + ripple;
  float light = fbm(q);
  float cut = mix(.47, 1., smoothstep(0., .5, depth));
  col = mix(col, mix(vec3(.45,1.,1.), vec3(.12,.7,1.), smoothstep(0., .4, depth)), smoothstep(cut, cut + .012, light) * .8);

  // White half of the hero: left on wide screens, bottom on tall ones
  if (split > .5) {
    float wave;
    if (aspect > 1.) {
      wave = .56 + .05 * sin(depth * 4. + time * .25) + (fbm(vec2(depth * 4., time * .12)) - .5) * .13 - uv.x;
    } else {
      wave = depth - .51 - .02 * sin(uv.x * 6. + time * .5) - (fbm(vec2(uv.x * 3., time * .15)) - .5) * .08;
    }
    float aa = 1.5 / min(size.x, size.y);
    col = mix(col, vec3(.1,.77,.98), smoothstep(-.016 - aa, -.016 + aa, wave));
    col = mix(col, vec3(1.), smoothstep(-aa, aa, wave));
  }
  gl_FragColor = vec4(col, 1.);
}`

export function Water({ split = false, className }: { split?: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const gl = canvas.getContext('webgl', { antialias: false })
    if (!gl) return

    const program = gl.createProgram()
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const corner = gl.getAttribLocation(program, 'p')
    gl.enableVertexAttribArray(corner)
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)

    const at = (name: string) => gl.getUniformLocation(program, name)
    const uniforms = { size: at('size'), pointer: at('pointer'), time: at('time') }
    gl.uniform1f(at('split'), split ? 1 : 0)

    const still = reducedMotion()
    const target = { x: 0.8, y: 0.2 }
    const pointer = { ...target }
    let frame = 0

    const draw = (ms: number) => {
      pointer.x += (target.x - pointer.x) * 0.06
      pointer.y += (target.y - pointer.y) * 0.06
      gl.uniform2f(uniforms.size, canvas.width, canvas.height)
      gl.uniform2f(uniforms.pointer, pointer.x, pointer.y)
      gl.uniform1f(uniforms.time, still ? 12 : ms / 1000)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const loop = (ms: number) => {
      draw(ms)
      frame = requestAnimationFrame(loop)
    }

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 1.5)
      canvas.width = Math.max(1, canvas.clientWidth * ratio)
      canvas.height = Math.max(1, canvas.clientHeight * ratio)
      gl.viewport(0, 0, canvas.width, canvas.height)
      draw(performance.now())
    })
    resize.observe(canvas)

    // Only animate while the water is on screen
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop)
    })
    visible.observe(canvas)

    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      target.x = (event.clientX - box.left) / box.width
      target.y = (event.clientY - box.top) / box.height
    }
    window.addEventListener('pointermove', move, { passive: true })

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      visible.disconnect()
      window.removeEventListener('pointermove', move)
    }
  }, [split])

  return <canvas ref={ref} aria-hidden="true" className={cn('ocean absolute inset-0 size-full', className)} />
}
