
import React, { useState, useCallback } from 'react';
import Viewer from './components/Viewer';
import ControlPanel from './components/ControlPanel';
import type { ExpressionMap, Pose } from './types';
import { PRESET_POSES } from './constants';
import { GithubIcon } from './components/icons';

export default function App() {
  const [vrmUrl, setVrmUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expressions, setExpressions] = useState<ExpressionMap>({});
  const [availableExpressions, setAvailableExpressions] = useState<string[]>([]);
  const [pose, setPose] = useState<Pose>(PRESET_POSES[0]);
  const [backgroundColor, setBackgroundColor] = useState('#2d3748');

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (vrmUrl) {
      URL.revokeObjectURL(vrmUrl);
    }

    setIsLoading(true);
    setError(null);
    setExpressions({});
    setAvailableExpressions([]);

    const url = URL.createObjectURL(file);
    setVrmUrl(url);
  }, [vrmUrl]);

  const onVrmLoad = useCallback((expressions: string[]) => {
    setIsLoading(false);
    setAvailableExpressions(expressions);
    const initialExpressions: ExpressionMap = {};
    expressions.forEach(exp => initialExpressions[exp] = 0);
    setExpressions(initialExpressions);
  }, []);

  const onVrmError = useCallback((message: string) => {
      setIsLoading(false);
      setError(message);
      setVrmUrl(null);
  }, []);

  const handleExpressionChange = useCallback((name: string, value: number) => {
    setExpressions(prev => ({ ...prev, [name]: value }));
  }, []);

  const handlePoseChange = useCallback((newPose: Pose) => {
    setPose(newPose);
  }, []);
  
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col">
      <header className="bg-gray-800 shadow-lg z-20">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-cyan-400 tracking-wider">VRM Character Editor</h1>
          <a href="https://github.com/google/labs-prototypes/tree/main/frames/show-and-tell/vrm-3d-character-editor" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <GithubIcon className="w-6 h-6" />
          </a>
        </div>
      </header>

      <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
        <div className="flex-grow relative h-[50vh] md:h-auto">
          <Viewer 
            vrmUrl={vrmUrl} 
            onLoad={onVrmLoad} 
            onError={onVrmError}
            expressions={expressions}
            pose={pose}
            backgroundColor={backgroundColor}
          />
        </div>
        <aside className="w-full md:w-96 bg-gray-800 p-4 overflow-y-auto h-[50vh] md:h-auto md:max-h-[calc(100vh-60px)] z-10 shadow-2xl">
          <ControlPanel
            onFileChange={handleFileChange}
            isLoading={isLoading}
            error={error}
            expressions={expressions}
            availableExpressions={availableExpressions}
            onExpressionChange={handleExpressionChange}
            poses={PRESET_POSES}
            currentPose={pose}
            onPoseChange={handlePoseChange}
            backgroundColor={backgroundColor}
            onBackgroundColorChange={setBackgroundColor}
          />
        </aside>
      </div>
    </div>
  );
}
