import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function StarField() {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    const pos = [];
    for (let i = 0; i < 800; i++) {
      pos.push((Math.random() - 0.5) * 20);
      pos.push((Math.random() - 0.5) * 20);
      pos.push((Math.random() - 0.5) * 20);
    }
    return new Float32Array(pos);
  }, []);

  useFrame(() => {
    pointsRef.current.rotation.y += 0.0005;
    pointsRef.current.rotation.x += 0.0002;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00F2FF"
        sizeAttenuation
        transparent
        opacity={0.9}
      />
    </points>
  );
}

export default function ThreeBackground() {
  return (
    <div className="absolute inset-0 w-full h-full -z-10">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <StarField />
      </Canvas>
    </div>
  );
}