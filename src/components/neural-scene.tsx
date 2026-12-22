import { useEffect, useRef } from "react";
import * as THREE from "three";

// Each point stores its coordinates along and around a closed strand.
// Evaluate the surface in the GPU so animation never rebuilds the mesh.
const vertex = `
  uniform float time;
  uniform float scale;
  varying vec3 glow;
  const float TAU = 6.2831853;
  vec3 center(float t) {
    return vec3(sin(t) + 2.*sin(2.*t), cos(t) - 2.*cos(2.*t), -1.16*sin(3.*t));
  }
  void main(){
    float t = TAU * position.x;
    float a = TAU * position.y;
    float seed = position.z;
    vec3 core = center(t);
    vec3 tangent = normalize(center(t+.001)-center(t-.001));
    vec3 side = normalize(cross(tangent,vec3(0.,0.,1.)));
    vec3 up = cross(side,tangent);
    float phase = t * 3. - time * .38;
    float theta = a + sin(a * 4. + phase) * .17 + sin(phase) * .24 + t;
    float radius = .89 + .14 * sin(3.*a + t*5. - time*.4) + .14 * sin(phase + a*2.);
    float scatter = pow(seed, 15.);
    radius += scatter * (.55 + .4 * sin(t*16. + a*19.));
    vec3 pos = core + radius*(side*cos(theta) + up*sin(theta));
    vec4 p = modelViewMatrix * vec4(pos, 1.);
    vec3 normal = normalMatrix * (side*cos(theta)+up*sin(theta));
    float edge = 1. - abs(normal.z);
    float depth = smoothstep(-2.4, 1.8, p.z+10.);
    float pulse = pow(.5+.5*cos(a*9.+t*4.-time*.72), 5.);
    float highlight = .42 + .72 * edge + .55 * pulse;
    float mixFactor = smoothstep(-2.5, 2.4, p.x*.8 - p.y*.55 + .6*sin(t*5.));
    vec3 cyan = vec3(.055,.85,1.);
    vec3 blue = vec3(.16,.35,1.);
    vec3 violet = vec3(.62,.32,1.);
    vec3 color = mix(mix(cyan,blue,smoothstep(.1,.56,mixFactor)),violet,smoothstep(.53,1.,mixFactor));
    glow = color * highlight * (.18 + depth * .84) * (1. - scatter*.72);
    gl_Position = projectionMatrix * p;
    gl_PointSize = max(1.,scale*(1.04 + depth*.86 + scatter*1.45));
  }
`;
const fragment = `
  varying vec3 glow;
  void main(){
    float d = length(gl_PointCoord - .5);
    gl_FragColor = vec4(glow,1.-smoothstep(.14,.5,d));
  }
`;

export default function NeuralScene({
  paused = false,
  onReady,
}: {
  paused?: boolean;
  onReady?: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const control = useRef<(paused: boolean) => void>(undefined);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const context = document
      .createElement("canvas")
      .getContext("webgl2", { alpha: true, antialias: false });
    if (!context) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        context,
        canvas: context.canvas as HTMLCanvasElement,
        alpha: true,
      });
    } catch {
      return; // Keep the static artwork if the device cannot create a renderer.
    }
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-4.65, 4.65, 4.65, -4.65, 0.1, 30);
    camera.position.z = 10;
    const rows = 169,
      columns = 680;
    const grid = new Float32Array(rows * columns * 3);
    let rand = 31;
    for (let i = 0; i < rows * columns; i++) {
      rand = (rand * 16807) % 2147483647;
      grid[i * 3] = (i % columns) / columns;
      grid[i * 3 + 1] = Math.floor(i / columns) / rows;
      grid[i * 3 + 2] = rand / 2147483647;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(grid, 3));
    const uniforms = { time: { value: 0 }, scale: { value: 1 } };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const knot = new THREE.Points(geometry, material);
    knot.frustumCulled = false;
    scene.add(knot);
    el.appendChild(renderer.domElement);
    let time = 0,
      last = 0,
      frame = 0,
      dx = 0,
      dy = 0;
    let start: { x: number; y: number } | undefined;
    const draw = () => {
      knot.rotation.set(
        0.35 + 0.19 * Math.sin(time * 0.27) + dy,
        -0.4 + dx + 0.32 * Math.sin(time * 0.22),
        -0.52 + 0.13 * Math.sin(time * 0.25),
      );
      uniforms.time.value = time;
      renderer.render(scene, camera);
    };
    const resize = () => {
      const size = Math.max(1, el.clientWidth);
      const pixels = Math.min(1500, Math.round(size * Math.max(1.5, window.devicePixelRatio)));
      renderer.setSize(pixels, pixels, false);
      uniforms.scale.value = pixels / 640;
      draw();
    };
    let playing = false,
      inView = false;
    const tick = (now: number) => {
      if (!start && now - last >= 32) {
        time += Math.min(50, now - last) * 0.001;
        last = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (playing && inView) frame = requestAnimationFrame(tick);
    };
    control.current = (pause) => {
      playing = !pause;
      sync();
    };
    const visible = new IntersectionObserver(([entry]) => {
      inView = !!entry?.isIntersecting;
      sync();
    });
    const down = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0) return;
      el.setPointerCapture(e.pointerId);
      start = { x: e.clientX, y: e.clientY };
    };
    const move = (e: PointerEvent) => {
      if (!e.isPrimary || !start) return;
      dx += (e.clientX - start.x) * 0.008;
      dy += (e.clientY - start.y) * 0.008;
      start = { x: e.clientX, y: e.clientY };
      draw();
    };
    const up = () => {
      start = undefined;
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("lostpointercapture", up);
    const observer = new ResizeObserver(resize);
    resize();
    observer.observe(el);
    visible.observe(el);
    onReady?.();

    return () => {
      cancelAnimationFrame(frame);
      visible.disconnect();
      observer.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("lostpointercapture", up);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onReady]);
  useEffect(() => {
    control.current?.(paused);
  }, [paused, onReady]);
  return <div ref={host} className="neural-scene" aria-hidden="true" />;
}
