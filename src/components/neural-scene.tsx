import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function NeuralScene() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const styles = getComputedStyle(el);
    const violet = new THREE.Color(styles.getPropertyValue('--scene-violet').trim());
    const cyan = new THREE.Color(styles.getPropertyValue('--scene-cyan').trim());
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.z = 7.8;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);
    const group = new THREE.Group();
    scene.add(group);
    const positions: number[] = [];
    const colors: number[] = [];
    const nodes: THREE.Vector3[] = [];
    for (let i = 0; i < 1100; i++) {
      const y = 1 - (i / 1099) * 2;
      const r = Math.sqrt(1 - y * y);
      const angle = i * Math.PI * (3 - Math.sqrt(5));
      const point = new THREE.Vector3(Math.cos(angle) * r * 1.8, y * 1.8, Math.sin(angle) * r * 1.8);
      nodes.push(point); positions.push(point.x, point.y, point.z);
      const color = violet.clone().lerp(cyan, (y + 1) / 2);
      colors.push(color.r, color.g, color.b);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    const pointMaterial = new THREE.PointsMaterial({ size: 0.026, vertexColors: true, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending });
    group.add(new THREE.Points(geometry, pointMaterial));
    const connections: number[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < Math.min(i + 60, nodes.length); j++) {
        const first = nodes[i], second = nodes[j];
        if (first && second && first.distanceTo(second) < 0.27) connections.push(...first.toArray(), ...second.toArray());
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(connections, 3));
    const lineMat = new THREE.LineBasicMaterial({ color: violet, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending });
    group.add(new THREE.LineSegments(lineGeo, lineMat));
    const rings: THREE.Line[] = [];
    for (let i = 0; i < 3; i++) {
      const points = Array.from({ length: 181 }, (_, j) => new THREE.Vector3(Math.cos(j / 180 * Math.PI * 2) * (2.18 + i * 0.18), Math.sin(j / 180 * Math.PI * 2) * (2.18 + i * 0.18), 0));
      const ring = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), new THREE.LineBasicMaterial({ color: i === 1 ? cyan : violet, transparent: true, opacity: 0.3 }));
      ring.rotation.x = 1.1 + i * 0.6; ring.rotation.y = i * 0.8; group.add(ring); rings.push(ring);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 180 }, (_, i) => Math.sin(i * 137.5) * 5), 3));
    const dustMat = new THREE.PointsMaterial({ color: cyan, size: 0.018, transparent: true, opacity: 0.4 });
    scene.add(new THREE.Points(dustGeo, dustMat));
    let mouseX = 0, mouseY = 0, frame = 0;
    const move = (event: PointerEvent) => { const rect = el.getBoundingClientRect(); mouseX = (event.clientX - rect.left) / rect.width - 0.5; mouseY = (event.clientY - rect.top) / rect.height - 0.5; };
    el.addEventListener('pointermove', move);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animate = () => {
      if (!reduced) { group.rotation.y += 0.0018; group.rotation.x += (mouseY * 0.12 - group.rotation.x) * 0.02; group.position.x += (mouseX * 0.18 - group.position.x) * 0.02; const firstRing = rings[0]; if (firstRing) firstRing.rotation.z += 0.001; }
      renderer.render(scene, camera); frame = requestAnimationFrame(animate);
    };
    animate();
    const resize = new ResizeObserver(() => { camera.aspect = el.clientWidth / el.clientHeight; camera.updateProjectionMatrix(); renderer.setSize(el.clientWidth, el.clientHeight); });
    resize.observe(el);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); el.removeEventListener('pointermove', move); geometry.dispose(); pointMaterial.dispose(); lineGeo.dispose(); lineMat.dispose(); dustGeo.dispose(); dustMat.dispose(); rings.forEach(r => { r.geometry.dispose(); (r.material as THREE.Material).dispose(); }); renderer.dispose(); renderer.domElement.remove(); };
  }, []);
  return <div ref={host} className="neural-scene" role="img" aria-label="Interactive rotating neural network sphere" />;
}