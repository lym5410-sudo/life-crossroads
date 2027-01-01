import { useState } from 'react';
import { bgmEngine } from './audio/bgmEngine';
import { EndingScreen } from './components/EndingScreen';
import { GalleryModal } from './components/GalleryModal';
import { TitleScreen } from './components/TitleScreen';
import { VisualNovelStage } from './components/VisualNovelStage';
import { START_NODE_ID, STORY_NODES_BY_ID } from './data/story';
import {
  createNewGame,
  loadMetaSave,
  selectCareer,
  stepStory,
  unlockNgPerk,
} from './engine/gameEngine';
import type { CareerDef, CharacterSetup, GameState, MetaSave, NgPerkId, StoryChoice } from './types/game';

export function App() {
  const [meta, setMeta] = useState<MetaSave>(() => loadMetaSave());
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [showGallery, setShowGallery] = useState(false);
  const [muted, setMuted] = useState(false);

  const handleStart = (setup: CharacterSetup) => {
    bgmEngine.unlockAndPlay('warm');
    setGameState(createNewGame(setup, START_NODE_ID));
  };

  const handleUnlockPerk = (perkId: NgPerkId, cost: number) => {
    const updated = unlockNgPerk(meta, perkId, cost);
    if (updated) setMeta(updated);
  };

  const handleChoose = (choice: StoryChoice) => {
    if (!gameState) return;
    const { nextState, metaUpdated } = stepStory(gameState, choice, STORY_NODES_BY_ID);
    if (nextState.endingId) {
      bgmEngine.playTrack('nostalgic');
    }
    setGameState(nextState);
    if (metaUpdated) setMeta(metaUpdated);
  };

  const handleSelectCareer = (career: CareerDef) => {
    if (!gameState) return;
    const nextNodeId =
      gameState.currentNodeId === 'n_midlife_job_change'
        ? 'n_parent_illness'
        : 'n_credit_card_debt';
    const { nextState, metaUpdated } = selectCareer(
      gameState,
      career,
      nextNodeId,
      STORY_NODES_BY_ID,
    );
    setGameState(nextState);
    setMeta(metaUpdated);
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    bgmEngine.setMuted(next);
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
          muted={muted}
          onToggleMute={handleToggleMute}
          onChoose={handleChoose}
          onSelectCareer={handleSelectCareer}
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
