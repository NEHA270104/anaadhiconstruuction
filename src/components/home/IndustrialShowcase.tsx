import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text } from '@react-three/drei';
import { Link } from 'react-router-dom';
import AnimatedSection from '../AnimatedSection';
import SectionHeading from '../SectionHeading';
import * as THREE from 'three';

function IndustrialShed() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  const goldColor = '#C9A227';
  const steelColor = '#8899AA';
  const darkSteel = '#556677';

  return (
    <group ref={groupRef} position={[0, -0.5, 0]}>
      {/* Foundation */}
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[6, 0.2, 4]} />
        <meshStandardMaterial color="#777" roughness={0.8} />
      </mesh>

      {/* Columns */}
      {[-2.5, -0.8, 0.8, 2.5].map((x) =>
        [-1.5, 1.5].map((z) => (
          <mesh key={`col-${x}-${z}`} position={[x, 1.2, z]}>
            <boxGeometry args={[0.15, 2.4, 0.15]} />
            <meshStandardMaterial color={steelColor} metalness={0.7} roughness={0.3} />
          </mesh>
        ))
      )}

      {/* Roof - Ridge shape */}
      <mesh position={[0, 2.7, 0]} rotation={[0, 0, 0]}>
        <boxGeometry args={[6.5, 0.08, 4.5]} />
        <meshStandardMaterial color={darkSteel} metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Roof trusses */}
      {[-2.5, 0, 2.5].map((x) => (
        <mesh key={`truss-${x}`} position={[x, 2.5, 0]}>
          <boxGeometry args={[0.1, 0.4, 4]} />
          <meshStandardMaterial color={steelColor} metalness={0.6} roughness={0.3} />
        </mesh>
      ))}

      {/* Wall cladding panels (partial) */}
      <mesh position={[0, 1.2, -1.95]}>
        <boxGeometry args={[5.8, 2.2, 0.05]} />
        <meshStandardMaterial color="#AABBCC" metalness={0.3} roughness={0.6} transparent opacity={0.6} />
      </mesh>

      {/* Gold accent lines */}
      <mesh position={[0, 2.45, 0]}>
        <boxGeometry args={[6.2, 0.04, 0.04]} />
        <meshStandardMaterial color={goldColor} metalness={0.9} roughness={0.1} emissive={goldColor} emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}

function Labels() {
  const labelStyle = { fontSize: 0.12, color: '#C9A227' };
  return (
    <>
      <Text position={[-2.5, 3.2, 0]} {...labelStyle}>Steel Structure</Text>
      <Text position={[2.5, 3.2, 0]} {...labelStyle}>Roof Panels</Text>
      <Text position={[-2.5, 0.3, 2]} {...labelStyle}>Structural Columns</Text>
      <Text position={[2.5, -0.5, 0]} {...labelStyle}>Foundation</Text>
      <Text position={[0, 1.5, -2.5]} {...labelStyle}>Wall Cladding</Text>
    </>
  );
}

const IndustrialShowcase = () => {
  return (
    <section className="section-padding bg-foreground relative overflow-hidden">
      <SectionHeading
        title="Industrial PEB Shed Construction"
        subtitle="Pre-Engineered Building solutions for warehouses, factories, and industrial facilities."
        light
      />
      <AnimatedSection className="max-w-5xl mx-auto">
        <div className="rounded-2xl overflow-hidden border border-primary/20" style={{ height: '450px' }}>
          <Suspense fallback={
            <div className="w-full h-full flex items-center justify-center text-primary font-body">
              Loading 3D Model...
            </div>
          }>
            <Canvas camera={{ position: [5, 3, 5], fov: 45 }}>
              <ambientLight intensity={0.4} />
              <directionalLight position={[5, 8, 5]} intensity={1} color="#C9A227" />
              <directionalLight position={[-3, 5, -3]} intensity={0.5} color="#8899FF" />
              <pointLight position={[0, 4, 0]} intensity={0.5} color="#C9A227" />
              <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.2}>
                <IndustrialShed />
                <Labels />
              </Float>
              <OrbitControls
                enableZoom={true}
                enablePan={false}
                maxPolarAngle={Math.PI / 2}
                minDistance={4}
                maxDistance={12}
                autoRotate
                autoRotateSpeed={0.5}
              />
            </Canvas>
          </Suspense>
        </div>
        <p className="text-center text-primary-foreground/50 text-sm font-body mt-4">
          Drag to rotate • Scroll to zoom • Interactive 3D model
        </p>
        <div className="text-center mt-8">
          <Link
            to="/projects"
            className="inline-block px-8 py-3 gold-gradient text-primary-foreground font-body font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm tracking-wide"
          >
            Explore Industrial Projects
          </Link>
        </div>
      </AnimatedSection>
    </section>
  );
};

export default IndustrialShowcase;
