import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Torus, Box, Icosahedron, OrbitControls } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

const FloatingSphere = ({ position, color, size = 1, speed = 1 }: { 
  position: [number, number, number]; 
  color: string; 
  size?: number;
  speed?: number;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3 * speed;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2 * speed;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <Sphere ref={meshRef} args={[size, 32, 32]} position={position}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
};

const FloatingTorus = ({ position, color }: { 
  position: [number, number, number]; 
  color: string;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
      <Torus ref={meshRef} args={[1, 0.3, 16, 32]} position={position}>
        <meshStandardMaterial
          color={color}
          roughness={0.3}
          metalness={0.9}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </Torus>
    </Float>
  );
};

const FloatingBox = ({ position, color }: { 
  position: [number, number, number]; 
  color: string;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.4;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.6;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Box ref={meshRef} args={[0.8, 0.8, 0.8]} position={position}>
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.9}
          emissive={color}
          emissiveIntensity={0.15}
        />
      </Box>
    </Float>
  );
};

const FloatingIcosahedron = ({ position, color }: { 
  position: [number, number, number]; 
  color: string;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <Float speed={1.8} rotationIntensity={1.5} floatIntensity={1.8}>
      <Icosahedron ref={meshRef} args={[0.7, 0]} position={position}>
        <meshStandardMaterial
          color={color}
          roughness={0.1}
          metalness={1}
          emissive={color}
          emissiveIntensity={0.3}
          wireframe
        />
      </Icosahedron>
    </Float>
  );
};

const Particles = ({ count = 100 }: { count?: number }) => {
  const points = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, [count]);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={points}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#00d4ff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
};

export const HeroScene = () => {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -10]} color="#7c3aed" intensity={0.5} />
      <pointLight position={[10, 10, 10]} color="#00d4ff" intensity={0.5} />
      
      <FloatingSphere position={[-3, 1, -2]} color="#00d4ff" size={0.8} />
      <FloatingSphere position={[3.5, -1, -1]} color="#7c3aed" size={0.6} />
      <FloatingTorus position={[2.5, 2, -3]} color="#00d4ff" />
      <FloatingBox position={[-2.5, -2, -2]} color="#7c3aed" />
      <FloatingIcosahedron position={[4, 0, -4]} color="#00d4ff" />
      <FloatingIcosahedron position={[-4, 1.5, -3]} color="#7c3aed" />
      
      <Particles count={150} />
      
      <OrbitControls 
        enableZoom={false} 
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
};

export const SkillsScene = () => {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <pointLight position={[-5, 5, 5]} color="#00d4ff" intensity={0.5} />
      
      <FloatingSphere position={[-4, 2, -3]} color="#00d4ff" size={0.5} />
      <FloatingSphere position={[4, -2, -2]} color="#7c3aed" size={0.4} />
      <FloatingBox position={[3, 2, -4]} color="#00d4ff" />
      <FloatingIcosahedron position={[-3, -1, -3]} color="#7c3aed" />
      
      <Particles count={80} />
    </Canvas>
  );
};

export const ProjectsScene = () => {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} />
      <pointLight position={[-5, -5, 5]} color="#7c3aed" intensity={0.5} />
      
      <FloatingTorus position={[4, 1, -4]} color="#00d4ff" />
      <FloatingSphere position={[-4, -1, -3]} color="#7c3aed" size={0.6} />
      <FloatingIcosahedron position={[3, -2, -3]} color="#00d4ff" />
      <FloatingBox position={[-3, 2, -4]} color="#7c3aed" />
      
      <Particles count={80} />
    </Canvas>
  );
};

export const ContactScene = () => {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={0.6} />
      <pointLight position={[0, 0, 5]} color="#00d4ff" intensity={0.8} />
      
      <FloatingSphere position={[-3, 1, -2]} color="#00d4ff" size={0.5} speed={0.5} />
      <FloatingSphere position={[3, -1, -2]} color="#7c3aed" size={0.4} speed={0.5} />
      <FloatingTorus position={[0, 2, -4]} color="#00d4ff" />
      
      <Particles count={60} />
    </Canvas>
  );
};
