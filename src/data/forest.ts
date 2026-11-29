// Quest and NPC Data Definitions for Whispering Forest (Region 2)
export interface ForestQuest {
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

export const WhisperingForestQuests: ForestQuest[] = [
  {
    id: 'forest_001',
    title: 'The Forest Guardian',
    description: 'Defeat the corrupted forest spirits plaguing the Whispering Forest.',
    npcId: 'npc_druid',
    reward: { gold: 150, experience: 300, items: ['rare_herb', 'forest_essence'] },
    requirements: { level: 5, classIds: [] },
    objectives: [
      { id: 'obj_001', type: 'kill', target: 'corrupted_spirit', count: 8, current: 0 }
    ],
    status: 'available'
  },
  {
    id: 'forest_002',
    title: 'Ancient Tree Sap',
    description: 'Collect sap from the Ancient Tree for the village alchemy shop.',
    npcId: 'npc_ranger',
    reward: { gold: 200, experience: 400, items: ['ancient_sap', 'rare_potion'] },
    requirements: { level: 7, classIds: [] },
    objectives: [
      { id: 'obj_002', type: 'collect', target: 'ancient_tree_sap', count: 3, current: 0 }
    ],
    status: 'available'
  }
];

// NPC Data Definitions for Whispering Forest
export interface ForestNPC {
  id: string;
  name: string;
  role: string;
  dialogue: string[];
  quests: string[]; // IDs of quests
  position: { x: number; y: number };
}

export const WhisperingForestNPCs: ForestNPC[] = [
  {
    id: 'npc_druid',
    name: 'Forest Druid Elara',
    role: 'Guardian of the Woods',
    dialogue: [
      'Welcome, traveler. The forest spirits have grown restless.',
      'Will you help cleanse the Whispering Forest of corruption?'
    ],
    quests: ['forest_001'],
    position: { x: 300, y: 400 }
  },
  {
    id: 'npc_ranger',
    name: 'Forest Ranger Kael',
    role: 'Scout and Guide',
    dialogue: [
      'The Ancient Tree requires care. The sap is essential for our potions.',
      'Can you collect the sap from the heart of the forest?'
    ],
    quests: ['forest_002'],
    position: { x: 800, y: 600 }
  }
];

// Region Connection Data
export const ForestRegionData = {
  name: 'Whispering Forest',
  regionId: 'region_2',
  entrancePortal: { x: 1500, y: 1100, targetScene: 'ForestScene' },
  exitPortal: { x: 100, y: 100, targetScene: 'VillageScene' },
  background: 'forest_bg',
  music: 'forest_ambient',
  enemies: ['corrupted_spirit', 'forest_wolf', 'tree_ent'],
  lootTables: ['forest_common', 'forest_rare', 'forest_ancient']
};
