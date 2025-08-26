"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sphere, Box, Torus, Float } from "@react-three/drei";

export default function ThreeBackground() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} />

        {/* Floating Shapes - pastel/light theme */}
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[0.6, 32, 32]} position={[-2, 1, 0]}>
            <meshStandardMaterial
              color="#a5b4fc" // soft indigo
              metalness={0.6}
              roughness={0.2}
            />
          </Sphere>
        </Float>

        <Float speed={3} rotationIntensity={1.5} floatIntensity={2.5}>
          <Box args={[0.8, 0.8, 0.8]} position={[1.5, 0.5, -1]}>
            <meshStandardMaterial
              color="#93c5fd" // pastel blue
              metalness={0.5}
              roughness={0.3}
            />
          </Box>
        </Float>

        <Float speed={2.5} rotationIntensity={2} floatIntensity={1.8}>
          <Torus args={[0.7, 0.25, 16, 100]} position={[2, -1, 0]}>
            <meshStandardMaterial
              color="#c084fc" // soft violet
              metalness={0.7}
              roughness={0.25}
            />
          </Torus>
        </Float>

        <Float speed={1.8} rotationIntensity={0.8} floatIntensity={2}>
          <Sphere args={[0.7, 32, 32]} position={[-1.5, -1, -1]}>
            <meshStandardMaterial
              color="#86efac" // light green
              metalness={0.6}
              roughness={0.2}
            />
          </Sphere>
        </Float>

        <OrbitControls enableZoom={false} enablePan={false} autoRotate />
      </Canvas>
    </div>
  );
}
