
"use client";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

export default function ThreeScene() {
  return (
    <div className="h-96 w-full bg-black rounded-xl">
      <Canvas camera={{ position: [2, 2, 5] }}>
        <OrbitControls />
        <ambientLight />
        <mesh>
          <boxGeometry args={[1,1,1]} />
          <meshStandardMaterial color={"skyblue"} />
        </mesh>
      </Canvas>
    </div>
  );
}
