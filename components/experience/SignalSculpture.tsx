"use client";

import { useEffect, useRef } from "react";

/** A procedural optical sculpture. No remote models, textures or tracking. */
export default function SignalSculpture({ paused }: { paused: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const pauseRef = useRef(paused);
  useEffect(() => {
    pauseRef.current = paused;
  }, [paused]);
  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let disposed = false;
    let cleanup = () => {};
    void Promise.all([
      import("three"),
      import("three/addons/environments/RoomEnvironment.js"),
    ]).then(([T, { RoomEnvironment }]) => {
      if (disposed) return;
      let renderer: InstanceType<typeof T.WebGLRenderer>;
      try {
        renderer = new T.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      node.appendChild(renderer.domElement);
      node.dataset.ready = "true";
      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(35, 1, 0.1, 100);
      camera.position.set(0, 0, 9.4);
      const pmrem = new T.PMREMGenerator(renderer);
      const room = new RoomEnvironment();
      const environment = pmrem.fromScene(room, 0.04);
      scene.environment = environment.texture;
      room.dispose();
      const sculpture = new T.Group();
      scene.add(sculpture);
      const materials = [
        new T.MeshStandardMaterial({ color: 0x456044, metalness: 0.85, roughness: 0.23 }),
        new T.MeshStandardMaterial({ color: 0xa8b88e, metalness: 0.8, roughness: 0.2 }),
        new T.MeshStandardMaterial({ color: 0xe4dbb7, metalness: 0.9, roughness: 0.15 }),
      ];
      // Each elliptical rib is rotated through the ring: a continuous twisted data ribbon.
      const ribGeometry = new T.TorusGeometry(0.63, 0.017, 7, 72);
      const ribs = materials.map((material) => new T.InstancedMesh(ribGeometry, material, 132));
      const counts = [0, 0, 0];
      const rib = new T.Object3D();
      for (let i = 0; i < 132; i++) {
        const angle = (i / 132) * Math.PI * 2;
        const group = i % 11 < 2 ? 2 : i % 6 === 0 ? 1 : 0;
        rib.position.set(Math.cos(angle) * 1.55, Math.sin(angle) * 1.55, 0);
        rib.rotation.set(Math.PI / 2, angle * 0.5, angle);
        rib.scale.set(1, 1.35, 1);
        rib.updateMatrix();
        ribs[group].setMatrixAt(counts[group]++, rib.matrix);
      }
      ribs.forEach((mesh, index) => {
        mesh.count = counts[index];
        mesh.instanceMatrix.needsUpdate = true;
        sculpture.add(mesh);
      });
      const innerMaterial = new T.MeshStandardMaterial({
        color: 0x344f38,
        metalness: 0.7,
        roughness: 0.16,
      });
      const innerGeometry = new T.TorusGeometry(1.55, 0.27, 24, 144);
      const core = new T.Mesh(innerGeometry, innerMaterial);
      sculpture.add(core);
      const light = new T.DirectionalLight(0xe0e9bb, 5);
      light.position.set(-3, 5, 4);
      scene.add(light);
      const fill = new T.DirectionalLight(0xffffff, 4);
      fill.position.set(4, -2, 3);
      scene.add(fill);
      const pointer = { x: 0, y: 0 };
      const move = (event: PointerEvent) => {
        const bounds = node.getBoundingClientRect();
        pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.25;
        pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.2;
      };
      node.addEventListener("pointermove", move);
      let inView = true;
      const observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
      });
      observer.observe(node);
      let staticRendered = false;
      const resize = new ResizeObserver(() => {
        const { width, height } = node.getBoundingClientRect();
        staticRendered = false;
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      });
      resize.observe(node);
      const media = matchMedia("(prefers-reduced-motion: reduce)");
      let frame = 0;
      let time = 0;
      let previous = 0;
      const render = (now: number) => {
        frame = requestAnimationFrame(render);
        if (!inView || document.hidden || now - previous < 30) return;
        previous = now;
        const stationary = pauseRef.current || media.matches;
        if (stationary && staticRendered) return;
        staticRendered = stationary;
        if (!pauseRef.current && !media.matches) time += 0.006;
        const x = media.matches || pauseRef.current ? 0 : pointer.x;
        const y = media.matches || pauseRef.current ? 0 : pointer.y;
        sculpture.rotation.x = 0.35 + Math.sin(time * 0.5) * 0.16 + y;
        sculpture.rotation.y = -0.44 + Math.cos(time * 0.3) * 0.1 + x;
        sculpture.rotation.z = -0.35 + time * 0.11;
        renderer.render(scene, camera);
      };
      frame = requestAnimationFrame(render);
      const contextLost = (event: Event) => {
        event.preventDefault();
        node.dataset.ready = "false";
        cancelAnimationFrame(frame);
      };
      renderer.domElement.addEventListener("webglcontextlost", contextLost);
      cleanup = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        resize.disconnect();
        node.removeEventListener("pointermove", move);
        renderer.domElement.removeEventListener("webglcontextlost", contextLost);
        ribs.forEach((mesh) => {
          mesh.dispose();
        });
        ribGeometry.dispose();
        innerGeometry.dispose();
        materials.forEach((material) => {
          material.dispose();
        });
        innerMaterial.dispose();
        environment.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);
  return (
    <div ref={host} className="signal-sculpture" aria-hidden="true">
      <div className="sculpture-fallback">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
