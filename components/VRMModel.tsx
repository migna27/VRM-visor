
import React, { useEffect, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { VRMLoaderPlugin, VRMUtils } from '@pixiv/three-vrm';
import * as THREE from 'three';
import type { ExpressionMap, Pose } from '../types';

interface VRMModelProps {
  url: string;
  onLoad: (expressions: string[]) => void;
  onError: (message: string) => void;
  expressions: ExpressionMap;
  pose: Pose;
}

export default function VRMModel({ url, onLoad, onError, expressions, pose }: VRMModelProps) {
  const gltf = useLoader(GLTFLoader, url, (loader) => {
    loader.register((parser) => {
      return new VRMLoaderPlugin(parser);
    });
  });

  const vrmRef = useRef<any>(null);

  useEffect(() => {
    if (gltf.userData.vrm) {
        const vrm = gltf.userData.vrm;
        vrmRef.current = vrm;
        VRMUtils.removeUnnecessaryJoints(gltf.scene);
        VRMUtils.rotateVRM0(vrm); // Rotate model to face the camera

        try {
            const expressionNames = vrm.expressionManager.expressionMap 
                ? Object.keys(vrm.expressionManager.expressionMap) 
                : [];
            onLoad(expressionNames);
        } catch (e) {
            onError("Failed to read expressions from model.");
        }
    } else {
        onError("The provided file does not appear to be a valid VRM model.");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gltf, onLoad, onError, url]);

  // Update expressions
  useEffect(() => {
    const vrm = vrmRef.current;
    if (vrm && vrm.expressionManager) {
      for (const name in expressions) {
        const value = expressions[name as keyof ExpressionMap] ?? 0;
        vrm.expressionManager.setValue(name, value);
      }
      vrm.expressionManager.update();
    }
  }, [expressions]);

  // Update pose
  useEffect(() => {
    const vrm = vrmRef.current;
    if (vrm && vrm.humanoid) {
      // Reset all rotations first
      vrm.humanoid.resetPose();

      // Apply new pose
      for (const boneName in pose.rotations) {
        const boneNode = vrm.humanoid.getRawBoneNode(boneName);
        if (boneNode) {
          const rotation = pose.rotations[boneName as keyof typeof pose.rotations];
          boneNode.rotation.set(
            THREE.MathUtils.degToRad(rotation[0]),
            THREE.MathUtils.degToRad(rotation[1]),
            THREE.MathUtils.degToRad(rotation[2]),
          );
        }
      }
    }
  }, [pose]);
  
  useFrame((state, delta) => {
    if (vrmRef.current) {
      vrmRef.current.update(delta);
    }
  });

  return <primitive object={gltf.scene} dispose={null} castShadow receiveShadow />;
}
