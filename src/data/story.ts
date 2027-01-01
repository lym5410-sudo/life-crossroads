import type { StoryNode } from '../types/game';
import { CH1_NODES } from './story/ch1_childhood';
import { CH1_EXT_NODES } from './story/ch1_ext';
import { CH2_NODES } from './story/ch2_teen';
import { CH2_EXT_NODES } from './story/ch2_ext';
import { CH3_NODES } from './story/ch3_youth';
import { CH3_EXT_NODES } from './story/ch3_ext';
import { CH4_NODES } from './story/ch4_adult';
import { CH4_EXT_NODES } from './story/ch4_ext';
import { CH5_NODES } from './story/ch5_elder';
import { CH5_EXT_NODES } from './story/ch5_ext';
import { ROUTE_POLITICS_NODES } from './story/route_politics';
import { ROUTE_SAME_SEX_NODES } from './story/route_same_sex';
import { ROUTE_SINGLE_NODES } from './story/route_single';
import { ROUTE_UNDERWORLD_NODES } from './story/route_underworld';
import { COMPANION_ARC_NODES } from './story/companions_arcs';

export const START_NODE_ID = 'n_birth';

export const STORY_NODES: StoryNode[] = [
  ...CH1_NODES,
  ...CH1_EXT_NODES,
  ...CH2_NODES,
  ...CH2_EXT_NODES,
  ...CH3_NODES,
  ...CH3_EXT_NODES,
  ...CH4_NODES,
  ...CH4_EXT_NODES,
  ...CH5_NODES,
  ...CH5_EXT_NODES,
  ...ROUTE_POLITICS_NODES,
  ...ROUTE_SAME_SEX_NODES,
  ...ROUTE_SINGLE_NODES,
  ...ROUTE_UNDERWORLD_NODES,
  ...COMPANION_ARC_NODES,
];

export const STORY_NODES_BY_ID: Record<string, StoryNode> = Object.fromEntries(
  STORY_NODES.map((n) => [n.id, n]),
);
