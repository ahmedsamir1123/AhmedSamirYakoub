import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import LaptopFallback from './LaptopFallback';

export default function DeveloperScene({ paused }: { paused: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    node.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 1.2, 12);
    camera.lookAt(0, 0.1, 0);
    const laptop = new THREE.Group();
    laptop.rotation.set(0.08, -0.3, -0.025);
    scene.add(laptop);
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];
    const metal = new THREE.MeshStandardMaterial({
      color: 0x283323,
      metalness: 0.65,
      roughness: 0.3,
    });
    const edge = new THREE.MeshStandardMaterial({
      color: 0xb5d78f,
      metalness: 0.55,
      roughness: 0.32,
    });
    materials.push(metal, edge);
    const box = (
      parent: THREE.Group,
      w: number,
      h: number,
      d: number,
      material: THREE.Material,
      x: number,
      y: number,
      z: number,
    ) => {
      const geometry = new THREE.BoxGeometry(w, h, d);
      geometries.push(geometry);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      parent.add(mesh);
      return mesh;
    };
    const surface = (
      width: number,
      height: number,
      draw: (ctx: CanvasRenderingContext2D) => void,
    ) => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) draw(ctx);
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(
        4,
        renderer.capabilities.getMaxAnisotropy(),
      );
      textures.push(texture);
      const material = new THREE.MeshBasicMaterial({ map: texture });
      materials.push(material);
      return material;
    };
    const plane = (
      parent: THREE.Group,
      w: number,
      h: number,
      material: THREE.Material,
      x: number,
      y: number,
      z: number,
    ) => {
      const geometry = new THREE.PlaneGeometry(w, h);
      geometries.push(geometry);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      parent.add(mesh);
      return mesh;
    };
    const screenMaterial = surface(1200, 760, (ctx) => {
      ctx.fillStyle = '#10180f';
      ctx.fillRect(0, 0, 1200, 760);
      ctx.fillStyle = '#263321';
      ctx.fillRect(0, 0, 1200, 65);
      ['#c8fa71', '#6e8854', '#465937'].forEach((color, i) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(28 + i * 24, 31, 7, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.font = '19px monospace';
      ctx.fillStyle = '#a6b893';
      ctx.fillText('ahmed.dev / workspace', 370, 39);
      ctx.fillStyle = '#edf1e5';
      ctx.fillRect(18, 83, 720, 655);
      ctx.fillStyle = '#1b2817';
      ctx.font = 'bold 23px sans-serif';
      ctx.fillText('AS / STUDIO', 57, 135);
      ctx.font = '15px monospace';
      ctx.fillStyle = '#66785a';
      ctx.fillText('WORK     ABOUT     CONTACT', 412, 135);
      ctx.fillStyle = '#15220f';
      ctx.font = 'bold 83px sans-serif';
      ctx.fillText('Ideas.', 57, 280);
      ctx.fillText('Built to work.', 57, 372);
      ctx.font = '23px sans-serif';
      ctx.fillStyle = '#66745b';
      ctx.fillText('Interfaces. APIs. Everything connected.', 59, 424);
      ctx.fillStyle = '#bded65';
      ctx.fillRect(58, 465, 235, 61);
      ctx.fillStyle = '#15220f';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('Explore the work  ↗', 79, 504);
      ['01  Interface', '02  API', '03  Database'].forEach((label, i) => {
        ctx.fillStyle = '#dce5d0';
        ctx.fillRect(58 + i * 218, 579, 203, 115);
        ctx.fillStyle = '#415334';
        ctx.font = '18px monospace';
        ctx.fillText(label, 73 + i * 218, 615);
        ctx.fillStyle = '#9cba7b';
        ctx.fillRect(74 + i * 218, 647, 95 + i * 14, 6);
      });
      ctx.fillStyle = '#c8fa71';
      ctx.font = '22px monospace';
      ctx.fillText('app.ts', 776, 129);
      const code = [
        'const idea = {',
        '  interface: React,',
        '  server: Node,',
        '  data: MongoDB',
        '};',
        '',
        'function build() {',
        '  return connect(',
        '    idea',
        '  );',
        '}',
        '',
        '> Ready to create.',
      ];
      code.forEach((line, i) => {
        ctx.fillStyle =
          i === 12 ? '#c8fa71' : i % 3 === 0 ? '#c2d9a9' : '#789663';
        ctx.font = '20px monospace';
        ctx.fillText(line, 776, 194 + i * 35);
      });
    });
    const lid = new THREE.Group();
    lid.position.set(0, -1.4, -0.65);
    lid.rotation.x = -0.14;
    laptop.add(lid);
    box(lid, 5.9, 3.85, 0.16, metal, 0, 1.92, 0);
    box(lid, 5.77, 3.72, 0.025, edge, 0, 1.92, 0.087);
    plane(lid, 5.53, 3.5, screenMaterial, 0, 1.92, 0.104);
    const cameraGeometry = new THREE.CircleGeometry(0.024, 12);
    geometries.push(cameraGeometry);
    const cameraMaterial = new THREE.MeshBasicMaterial({ color: 0xc8fa71 });
    materials.push(cameraMaterial);
    const webcam = new THREE.Mesh(cameraGeometry, cameraMaterial);
    webcam.position.set(0, 3.76, 0.108);
    lid.add(webcam);
    box(laptop, 6.05, 0.18, 3.65, metal, 0, -1.48, 1.05);
    box(laptop, 6.04, 0.035, 3.64, edge, 0, -1.57, 1.05);
    const keyboardMaterial = surface(1000, 400, (ctx) => {
      ctx.fillStyle = '#202a1b';
      ctx.fillRect(0, 0, 1000, 400);
      for (let row = 0; row < 5; row++)
        for (let col = 0; col < 14; col++) {
          const x = col * 70 + 8;
          const y = row * 75 + 8;
          ctx.fillStyle = '#0c120a';
          ctx.fillRect(x, y, 61, 60);
          ctx.strokeStyle = '#536642';
          ctx.strokeRect(x + 0.5, y + 0.5, 60, 59);
          ctx.fillStyle = '#a4bc8d';
          ctx.font = '14px monospace';
          ctx.fillText(
            row === 0 ? String(col + 1) : 'QWERTYASDFGHJK'[col],
            x + 22,
            y + 35,
          );
        }
    });
    const keyboard = plane(
      laptop,
      5.15,
      1.85,
      keyboardMaterial,
      0,
      -1.378,
      0.59,
    );
    keyboard.rotation.x = -Math.PI / 2;
    box(laptop, 1.8, 0.01, 0.8, edge, 0, -1.375, 2.12);
    box(laptop, 1.74, 0.012, 0.74, metal, 0, -1.368, 2.12);
    const card = (
      title: string,
      lines: string[],
      x: number,
      y: number,
      z: number,
      angle: number,
    ) => {
      const group = new THREE.Group();
      group.position.set(x, y, z);
      group.rotation.z = angle;
      group.rotation.y = 0.12;
      const material = surface(600, 310, (ctx) => {
        ctx.fillStyle = '#162210';
        ctx.fillRect(0, 0, 600, 310);
        ctx.strokeStyle = '#718e4a';
        ctx.lineWidth = 3;
        ctx.strokeRect(2, 2, 596, 306);
        ctx.fillStyle = '#c8fa71';
        ctx.font = 'bold 39px monospace';
        ctx.fillText(title, 35, 73);
        ctx.font = '26px monospace';
        lines.forEach((line, i) => {
          ctx.fillStyle = i ? '#7d9a60' : '#e5efd9';
          ctx.fillText(line, 35, 145 + i * 55);
        });
      });
      plane(group, 2.45, 1.26, material, 0, 0, 0);
      laptop.add(group);
      return group;
    };
    const api = card(
      'NODE.JS / API',
      ['GET /ideas', '200 OK  →  ready'],
      2.65,
      -0.15,
      1.5,
      -0.06,
    );
    const ui = card(
      '</> REACT',
      ['Idea → interface', 'Built with purpose.'],
      -2.65,
      2.1,
      0.8,
      0.07,
    );
    scene.add(new THREE.AmbientLight(0xddeecb, 1.5));
    const key = new THREE.DirectionalLight(0xeaffd2, 3.5);
    key.position.set(-3, 5, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x9ddd50, 3);
    rim.position.set(4, -1, 2);
    scene.add(rim);
    let raf = 0;
    let visible = true;
    let lost = false;
    let time = 0;
    let last = 0;
    let needsRender = true;
    const pointer = { x: 0, y: 0 };
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      pointer.x = (event.clientX / window.innerWidth - 0.5) * 0.55;
      pointer.y = (event.clientY / window.innerHeight - 0.5) * 0.24;
    };
    const reset = () => {
      pointer.x = 0;
      pointer.y = 0;
    };
    const render = (now: number) => {
      if (!visible || document.hidden || lost) {
        raf = 0;
        return;
      }
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!pausedRef.current) {
        time += delta;
        laptop.rotation.y += (-0.3 + pointer.x - laptop.rotation.y) * 0.06;
        laptop.rotation.x += (0.08 + pointer.y - laptop.rotation.x) * 0.06;
        laptop.position.y = Math.sin(time * 0.8) * 0.055;
        api.position.y = -0.15 + Math.sin(time * 1.2) * 0.065;
        ui.position.y = 2.1 + Math.cos(time) * 0.06;
      }
      if (!pausedRef.current || needsRender) {
        renderer.render(scene, camera);
        needsRender = false;
      }
      raf = requestAnimationFrame(render);
    };
    const start = () => {
      if (visible && !document.hidden && !raf && !lost) {
        last = performance.now();
        raf = requestAnimationFrame(render);
      }
    };
    const resize = new ResizeObserver(() => {
      const { width, height } = node.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      // Fit the laptop and floating cards even in a narrow tablet column.
      camera.position.z = Math.max(12.6, 15 / camera.aspect);
      camera.lookAt(0, 0.1, 0);
      camera.updateProjectionMatrix();
      needsRender = true;
      start();
    });
    resize.observe(node);
    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      start();
    });
    observer.observe(node);
    const contextLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      setFailed(true);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);
    document.addEventListener('visibilitychange', start);
    renderer.domElement.addEventListener('webglcontextlost', contextLost);
    start();
    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      observer.disconnect();
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', reset);
      document.removeEventListener('visibilitychange', start);
      renderer.domElement.removeEventListener('webglcontextlost', contextLost);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return (
    <div
      className={`developer-scene ${failed ? 'scene-unavailable' : ''}`}
      ref={host}
      aria-hidden="true"
    >
      {failed && <LaptopFallback />}
    </div>
  );
}
