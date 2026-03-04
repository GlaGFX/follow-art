"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, PerspectiveCamera } from "@react-three/drei";
import { Suspense } from "react";
import { CardCarousel } from "./CardCarousel";

export function CardScene() {
  return (
    <div className="absolute inset-0 z-10">
      <Canvas>
        <Suspense fallback={null}>
          <PerspectiveCamera makeDefault position={[0, 1, 8]} fov={45} />
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <CardCarousel />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
