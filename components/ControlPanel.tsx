
import React, { memo } from 'react';
import type { ExpressionMap, Pose } from '../types';
import { FileIcon, LightBulbIcon, PoseIcon, SmileyIcon, UploadIcon, WarningIcon } from './icons';

interface ControlPanelProps {
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  isLoading: boolean;
  error: string | null;
  expressions: ExpressionMap;
  availableExpressions: string[];
  onExpressionChange: (name: string, value: number) => void;
  poses: Pose[];
  currentPose: Pose;
  onPoseChange: (pose: Pose) => void;
  backgroundColor: string;
  onBackgroundColorChange: (color: string) => void;
}

const ControlSection: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <div className="mb-6 bg-gray-700/50 rounded-lg p-4">
    <h3 className="text-lg font-semibold text-cyan-400 mb-3 flex items-center">
      {icon}
      <span className="ml-2">{title}</span>
    </h3>
    {children}
  </div>
);

const FileLoader = memo(({ onFileChange, isLoading, error }: Pick<ControlPanelProps, 'onFileChange' | 'isLoading' | 'error'>) => (
  <ControlSection title="Load Model" icon={<FileIcon />}>
    <label htmlFor="vrm-upload" className="w-full inline-flex items-center justify-center px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-md cursor-pointer transition-colors">
        <UploadIcon className="w-5 h-5 mr-2" />
        <span>Select .vrm File</span>
    </label>
    <input type="file" id="vrm-upload" accept=".vrm" onChange={onFileChange} className="hidden" />
    <div className="mt-3 text-sm text-gray-400">
        {isLoading && <p className="animate-pulse">Loading model...</p>}
        {error && (
            <p className="text-red-400 flex items-start">
                <WarningIcon className="w-4 h-4 mr-1 mt-0.5 flex-shrink-0" />
                <span>Error: {error}</span>
            </p>
        )}
    </div>
  </ControlSection>
));

const ExpressionControls = memo(({ availableExpressions, expressions, onExpressionChange }: Pick<ControlPanelProps, 'availableExpressions' | 'expressions' | 'onExpressionChange'>) => {
  if (availableExpressions.length === 0) return null;
  return (
    <ControlSection title="Expressions" icon={<SmileyIcon />}>
      <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
        {availableExpressions.map(name => (
          <div key={name}>
            <label htmlFor={`slider-${name}`} className="block text-sm capitalize font-medium text-gray-300">{name}</label>
            <input
              id={`slider-${name}`}
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={expressions[name] ?? 0}
              onChange={(e) => onExpressionChange(name, parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
          </div>
        ))}
      </div>
    </ControlSection>
  );
});

const PoseControls = memo(({ poses, currentPose, onPoseChange }: Pick<ControlPanelProps, 'poses' | 'currentPose' | 'onPoseChange'>) => {
    if (poses.length === 0) return null;
    return (
        <ControlSection title="Poses" icon={<PoseIcon />}>
            <div className="grid grid-cols-2 gap-2">
                {poses.map(pose => (
                    <button
                        key={pose.name}
                        onClick={() => onPoseChange(pose)}
                        className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                            currentPose.name === pose.name 
                            ? 'bg-cyan-600 text-white' 
                            : 'bg-gray-600 hover:bg-gray-500 text-gray-200'
                        }`}
                    >
                        {pose.name}
                    </button>
                ))}
            </div>
        </ControlSection>
    )
})

const SceneControls = memo(({ backgroundColor, onBackgroundColorChange }: Pick<ControlPanelProps, 'backgroundColor' | 'onBackgroundColorChange'>) => (
    <ControlSection title="Scene" icon={<LightBulbIcon />}>
        <div className="flex items-center justify-between">
            <label htmlFor="bg-color" className="text-sm font-medium text-gray-300">Background Color</label>
            <input
                id="bg-color"
                type="color"
                value={backgroundColor}
                onChange={(e) => onBackgroundColorChange(e.target.value)}
                className="w-10 h-10 p-1 bg-gray-600 border border-gray-500 rounded-md cursor-pointer"
            />
        </div>
    </ControlSection>
));


export default function ControlPanel(props: ControlPanelProps) {
  return (
    <div className="h-full flex flex-col">
        <FileLoader onFileChange={props.onFileChange} isLoading={props.isLoading} error={props.error} />
        {props.availableExpressions.length > 0 && (
            <>
                <PoseControls poses={props.poses} currentPose={props.currentPose} onPoseChange={props.onPoseChange} />
                <ExpressionControls 
                    availableExpressions={props.availableExpressions}
                    expressions={props.expressions}
                    onExpressionChange={props.onExpressionChange}
                />
            </>
        )}
        <SceneControls backgroundColor={props.backgroundColor} onBackgroundColorChange={props.onBackgroundColorChange} />
    </div>
  );
}
