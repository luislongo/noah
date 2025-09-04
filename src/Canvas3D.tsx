import { useEffect, useRef } from "react";
import * as THREE from "three";

export type Canvas3DProps = {
    onReady: (canvas: HTMLCanvasElement) => void;
    onUpdate?: (canvas: HTMLCanvasElement) => void;
};

export const Canvas3D = ({ onReady }: Canvas3DProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 500 / 500, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current! });
    renderer.setSize(500, 500);

    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);
    camera.position.z = 5;

    onReady(canvasRef.current!);

    function animate() {
      onUpdate(
        ]
      )
      
      requestAnimationFrame(animate);
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      renderer.render(scene, camera);


    }
    animate();
  }, []);

  return <canvas className="w-full h-full" ref={canvasRef} />;
};
