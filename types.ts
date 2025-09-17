
import type { VRMExpressionPresetName } from '@pixiv/three-vrm';

export type ExpressionMap = {
  [key in VRMExpressionPresetName | string]?: number;
};

export interface Pose {
  name: string;
  rotations: {
    [boneName: string]: [number, number, number]; // Euler angles in degrees
  };
}
