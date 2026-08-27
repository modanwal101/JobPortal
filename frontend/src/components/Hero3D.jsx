import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Sphere } from "@react-three/drei";

function JobSphere() {
    return (
        <Float
            speed={2}
            rotationIntensity={1}
            floatIntensity={2}
        >
            <Sphere args={[1.5, 32, 32]}>
                <meshStandardMaterial
                    color="#6366f1"
                    metalness={0.7}
                    roughness={0.2}
                />
            </Sphere>
        </Float>
    );
}

export default function Hero3D() {
    return (
        <div className="hero-3d">
            <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                
                <ambientLight intensity={1} />

                <directionalLight
                    position={[5, 5, 5]}
                    intensity={3}
                />

                <JobSphere />

                <OrbitControls
                    enableZoom={false}
                    autoRotate
                    autoRotateSpeed={1}
                />

            </Canvas>
        </div>
    );
}