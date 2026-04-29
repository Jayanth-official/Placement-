import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, OrbitControls, Text } from '@react-three/drei';

const GraduationCap = ({ position = [0, 0, 0] }) => {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.2;
  });

  return (
    <group ref={groupRef} position={position} scale={1.2}>
      {/* The Board (Top part) */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[2, 0.1, 2]} />
        <meshStandardMaterial color="#0f172a" roughness={0.3} />
      </mesh>

      {/* The Cap (Head part) */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 0.8, 32]} />
        <meshStandardMaterial color="#0f172a" roughness={0.3} />
      </mesh>

      {/* The Tassel Link */}
      <mesh position={[0, 0.45, 0]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#fbbf24" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* The Tassel Cord */}
      <mesh position={[0.8, 0.15, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[0.05, 1, 0.05]} />
        <meshStandardMaterial color="#fbbf24" />
      </mesh>

      {/* The Tassel End */}
      <mesh position={[1.15, -0.3, 0]}>
        <cylinderGeometry args={[0.1, 0.05, 0.4, 16]} />
        <meshStandardMaterial color="#fbbf24" metalness={0.5} />
      </mesh>
    </group>
  );
};

const Briefcase = ({ position = [0, 0, 0] }) => {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = Math.cos(t * 0.5) * 0.2;
  });

  return (
    <group ref={groupRef} position={position} scale={0.8} rotation={[0, -0.5, 0]}>
      {/* Main Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 1.4, 0.4]} />
        <meshStandardMaterial color="#334155" roughness={0.7} />
      </mesh>
      {/* Handle */}
      <mesh position={[0, 0.8, 0]}>
        <torusGeometry args={[0.3, 0.05, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      {/* Latches */}
      <mesh position={[-0.5, 0.2, 0.2]}>
        <boxGeometry args={[0.2, 0.1, 0.05]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.8} />
      </mesh>
      <mesh position={[0.5, 0.2, 0.2]}>
        <boxGeometry args={[0.2, 0.1, 0.05]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.8} />
      </mesh>
    </group>
  );
};

const Hero3D = () => {
  return (
    <div style={{ width: '100%', height: '500px', cursor: 'grab' }}>
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 1.5, 6]} />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.3} />
        
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1.2} />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />

        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <GraduationCap position={[-1, 0.5, 0]} />
        </Float>

        <Float speed={2.5} rotationIntensity={0.8} floatIntensity={1.2}>
          <Briefcase position={[1.5, -0.5, 1]} />
        </Float>

        {/* Success floating particles */}
        {[...Array(8)].map((_, i) => (
          <Float 
            key={i} 
            speed={2 + Math.random() * 2} 
            position={[
              (Math.random() - 0.5) * 8, 
              (Math.random() - 0.5) * 6, 
              (Math.random() - 0.5) * 4
            ]}
          >
            <mesh>
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial 
                color={i % 2 === 0 ? "#3b82f6" : "#fbbf24"} 
                emissive={i % 2 === 0 ? "#3b82f6" : "#fbbf24"} 
                emissiveIntensity={0.5} 
              />
            </mesh>
          </Float>
        ))}

      </Canvas>
    </div>
  );
};

export default Hero3D;
