
import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useProgress, Html } from '@react-three/drei';
import VRMModel from './VRMModel';
import type { ExpressionMap, Pose } from '../types';
import { UploadIcon } from './icons';

interface ViewerProps {
  vrmUrl: string | null;
  onLoad: (expressions: string[]) => void;
  onError: (message: string) => void;
  expressions: ExpressionMap;
  pose: Pose;
  backgroundColor: string;
}

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="text-center text-cyan-300">
        <div className="text-2xl font-bold">{Math.round(progress)}% loaded</div>
        <div className="text-sm">Please wait...</div>
      </div>
    </Html>
  );
}

const WelcomeScreen = () => (
    <div className="absolute inset-0 flex items-center justify-center text-center text-gray-400 pointer-events-none">
        <div>
            <UploadIcon className="w-20 h-20 mx-auto mb-4 opacity-30"/>
            <h2 className="text-2xl font-bold">Load a .vrm file</h2>
            <p>Use the control panel to start.</p>
        </div>
    </div>
)

export default function Viewer({ vrmUrl, onLoad, onError, expressions, pose, backgroundColor }: ViewerProps) {
  return (
    <div className="w-full h-full bg-gray-900">
      <Canvas
        shadows
        camera={{ position: [0, 1.2, 1.5], fov: 50 }}
        gl={{ preserveDrawingBuffer: true }}
        className="w-full h-full"
      >
        <color attach="background" args={[backgroundColor]} />
        <ambientLight intensity={0.8} />
        <directionalLight
          position={[5, 10, 7.5]}
          intensity={1.5}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <hemisphereLight skyColor={0x87ceeb} groundColor={0x4a4a4a} intensity={0.5} />
        
        <gridHelper args={[10, 10]} position={[0,0,0]} />
        
        <Suspense fallback={<Loader />}>
          {vrmUrl && (
            <VRMModel 
                url={vrmUrl} 
                onLoad={onLoad} 
                onError={onError}
                expressions={expressions}
                pose={pose}
            />
          )}
        </Suspense>

        <OrbitControls
          target={[0, 1, 0]}
          minDistance={0.5}
          maxDistance={5}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
      {!vrmUrl && <WelcomeScreen />}
    </div>
  );
}
