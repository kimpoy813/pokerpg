// Quest Data Definitions for Willowbrook Village
export interface Quest {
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

export const WillowbrookQuests: Quest[] = [
  {
    id: 'quest_001',
    title: 'The Elder’s Request',
    description: 'The Willowbrook Elder needs help clearing goblins from the village outskirts.',
    npcId: 'npc_elder',
    reward: { gold: 50, experience: 100, items: ['common_potion'] },
    requirements: { level: 1, classIds: [] },
    objectives: [
      { id: 'obj_001', type: 'kill', target: 'goblin', count: 5, current: 0 }
    ],
    status: 'available'
  },
  {
    id: 'quest_002',
    title: 'Merchant’s Delivery',
    description: 'Deliver the supplies to the Whispering Forest outpost.',
    npcId: 'npc_merchant',
    reward: { gold: 100, experience: 200, items: ['rare_scroll'] },
    requirements: { level: 3, classIds: [] },
    objectives: [
      { id: 'obj_002', type: 'reach', target: 'forest_outpost', count: 1, current: 0 }
    ],
    status: 'available'
  }
];

// NPC Data Definitions
export interface NPC {
  id: string;
  name: string;
  role: string;
  dialogue: string[];
  quests: string[]; // IDs of quests
  position: { x: number; y: number };
}

export const WillowbrookNPCs: NPC[] = [
  {
    id: 'npc_elder',
    name: 'Willowbrook Elder',
    role: 'Village Leader',
    dialogue: [
      'Welcome, Class {class}. The Forgotten Realm needs you.',
      'The goblins are encroaching on the village outskirts. Will you help?'
    ],
    quests: ['quest_001'],
    position: { x: 150, y: 300 }
  },
  {
    id: 'npc_merchant',
    name: 'Traveling Merchant',
    role: 'Shopkeeper',
    dialogue: [
      'Greetings! I have items for your journey.',
      'Need supplies for the Whispering Forest?'
    ],
    quests: ['quest_002'],
    position: { x: 650, y: 300 }
  }
];
