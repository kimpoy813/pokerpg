// Quest and NPC Data Definitions for Forgotten Dungeon (Region 3)
export interface DungeonQuest {
  id: string;
  title: string;
  description: string;
  npcId: string;
  reward: {
    gold: number;
    experience: number;
    items?: string[];
  };
  requirements: {
    level: number;
    classIds?: string[];
  };
  objectives: {
    id: string;
    type: 'kill' | 'collect' | 'interact' | 'reach';
    target: string;
    count: number;
    current: number;
  }[];
  status: 'available' | 'active' | 'completed' | 'failed';
}

export const ForgottenDungeonQuests: DungeonQuest[] = [
  {
    id: 'dungeon_001',
    title: 'The Forgotten King',
    description: 'Defeat the ancient king trapped in the Forgotten Dungeon.',
    npcId: 'npc_king',
    reward: { gold: 500, experience: 1000, items: ['ancient_crown', 'legendary_sword'] },
    requirements: { level: 10, classIds: [] },
    objectives: [
      { id: 'obj_001', type: 'kill', target: 'forgotten_king', count: 1, current: 0 }
    ],
    status: 'available'
  },
  {
    id: 'dungeon_002',
    title: 'Dungeon Relics',
    description: 'Recover the lost relics from the dungeon chambers.',
    npcId: 'npc_scholar',
    reward: { gold: 300, experience: 600, items: ['ancient_relic', 'rare_scroll'] },
    requirements: { level: 12, classIds: [] },
    objectives: [
      { id: 'obj_002', type: 'collect', target: 'dungeon_relic', count: 5, current: 0 }
    ],
    status: 'available'
  }
];

// NPC Data Definitions for Forgotten Dungeon
export interface DungeonNPC {
  id: string;
  name: string;
  role: string;
  dialogue: string[];
  quests: string[]; // IDs of quests
  position: { x: number; y: number };
}

export const ForgottenDungeonNPCs: DungeonNPC[] = [
  {
    id: 'npc_king',
    name: 'Forgotten King Alaric',
    role: 'Ancient Ruler',
    dialogue: [
      'I have been trapped here for centuries...',
      'Will you free me from this eternal prison?'
    ],
    quests: ['dungeon_001'],
    position: { x: 700, y: 500 }
  },
  {
    id: 'npc_scholar',
    name: 'Dungeon Scholar Mira',
    role: 'Historian',
    dialogue: [
      'The relics hold the secrets of the Forgotten Realm.',
      'Can you recover them from the deepest chambers?'
    ],
    quests: ['dungeon_002'],
    position: { x: 300, y: 800 }
  }
];

// Region Connection Data
export const DungeonRegionData = {
  name: 'Forgotten Dungeon',
  regionId: 'region_3',
  entrancePortal: { x: 1500, y: 1100, targetScene: 'DungeonScene' },
  exitPortal: { x: 100, y: 100, targetScene: 'ForestScene' },
  background: 'dungeon_bg',
  music: 'dungeon_ambient',
  enemies: ['skeleton_warrior', 'dungeon_boss', 'shadow_creature'],
  lootTables: ['dungeon_common', 'dungeon_rare', 'dungeon_ancient', 'boss_loot']
};
