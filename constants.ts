
import type { Pose } from './types';

export const PRESET_POSES: Pose[] = [
  {
    name: "Default (T-Pose)",
    rotations: {},
  },
  {
    name: "A-Pose",
    rotations: {
      leftUpperArm: [0, 0, -30],
      rightUpperArm: [0, 0, 30],
    },
  },
  {
    name: "Ready Stance",
    rotations: {
      leftUpperArm: [-30, -20, -60],
      rightUpperArm: [-30, 20, 60],
      leftLowerArm: [-60, 0, 0],
      rightLowerArm: [-60, 0, 0],
      leftHand: [0, 0, -20],
      rightHand: [0, 0, 20],
      leftUpperLeg: [-10, 10, 0],
      rightUpperLeg: [-10, -10, 0],
      leftLowerLeg: [20, 0, 0],
      rightLowerLeg: [20, 0, 0],
    },
  },
  {
    name: "Waving",
    rotations: {
        rightUpperArm: [-90, 45, -130],
        rightLowerArm: [0, 0, -45],
        leftUpperArm: [0, 0, -20],
    }
  }
];
