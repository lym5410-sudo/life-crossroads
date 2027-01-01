import type { StoryNode } from '../types/game';
import { CH1_NODES } from './story/ch1_childhood';
import { CH2_NODES } from './story/ch2_teen';
import { CH3_NODES } from './story/ch3_youth';
import { CH4_NODES } from './story/ch4_adult';
import { CH5_NODES } from './story/ch5_elder';

export const START_NODE_ID = 'n_birth';

export const STORY_NODES: StoryNode[] = [
  ...CH1_NODES,
  ...CH2_NODES,
  ...CH3_NODES,
  ...CH4_NODES,
  ...CH5_NODES,
];

export const STORY_NODES_BY_ID: Record<string, StoryNode> = Object.fromEntries(
  STORY_NODES.map((n) => [n.id, n]),
);
