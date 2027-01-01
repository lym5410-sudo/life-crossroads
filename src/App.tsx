import { useState } from 'react';
import { EndingScreen } from './components/EndingScreen';
import { GalleryModal } from './components/GalleryModal';
import { TitleScreen } from './components/TitleScreen';
import { VisualNovelStage } from './components/VisualNovelStage';
import { START_NODE_ID, STORY_NODES_BY_ID } from './data/story';
import {
  createNewGame,
  loadMetaSave,
  stepStory,
  unlockNgPerk,
} from './engine/gameEngine';
import type { GameMode, GameState, MetaSave, NgPerkId, StoryChoice } from './types/game';

export function App() {
  const [meta, setMeta] = useState<MetaSave>(() => loadMetaSave());
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [showGallery, setShowGallery] = useState(false);

  const handleStart = (name: string, mode: GameMode, activePerks: NgPerkId[]) => {
    setGameState(createNewGame(name, mode, activePerks, START_NODE_ID));
  };

  const handleUnlockPerk = (perkId: NgPerkId, cost: number) => {
    const updated = unlockNgPerk(meta, perkId, cost);
    if (updated) setMeta(updated);
  };

  const handleChoose = (choice: StoryChoice) => {
    if (!gameState) return;
    const { nextState, metaUpdated } = stepStory(gameState, choice, STORY_NODES_BY_ID);
    setGameState(nextState);
    if (metaUpdated) setMeta(metaUpdated);
  };

  const handleRestart = () => {
    setGameState(null);
    setMeta(loadMetaSave());
  };

  return (
    <div className="app-root">
      {!gameState ? (
        <TitleScreen
          meta={meta}
          onStart={handleStart}
          onUnlockPerk={handleUnlockPerk}
          onOpenGallery={() => setShowGallery(true)}
        />
      ) : gameState.endingId ? (
        <EndingScreen
          state={gameState}
          onRestart={handleRestart}
          onOpenGallery={() => setShowGallery(true)}
        />
      ) : (
        <VisualNovelStage
          state={gameState}
          node={STORY_NODES_BY_ID[gameState.currentNodeId]}
          onChoose={handleChoose}
          onReturnTitle={handleRestart}
        />
      )}

      {showGallery && (
        <GalleryModal meta={meta} onClose={() => setShowGallery(false)} />
      )}
    </div>
  );
}

export default App;
