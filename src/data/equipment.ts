// Equipment System Definitions (11 slots, 7 rarities)
export enum Rarity {
  COMMON = 'Common',
  UNCOMMON = 'Uncommon',
  RARE = 'Rare',
  EPIC = 'Epic',
  LEGENDARY = 'Legendary',
  MYTHIC = 'Mythic',
  ANCIENT = 'Ancient'
}

export enum EquipmentSlot {
  HEAD = 'head',
  CHEST = 'chest',
  LEGS = 'legs',
  FEET = 'feet',
  WEAPON_MAIN = 'weapon_main',
  WEAPON_OFF = 'weapon_off',
  SHIELD = 'shield',
  AMULET = 'amulet',
  RING_1 = 'ring_1',
  RING_2 = 'ring_2',
  ACCESSORY = 'accessory'
}

export interface EquipmentItem {
  id: string;
  name: string;
  description: string;
  slot: EquipmentSlot;
  rarity: Rarity;
  levelRequirement: number;
  classIds?: string[]; // Optional class restriction
  stats: {
    strength?: number;
    dexterity?: number;
    intelligence?: number;
    vitality?: number;
    wisdom?: number;
    agility?: number;
    luck?: number;
    attack?: number;
    defense?: number;
    magicAttack?: number;
    magicDefense?: number;
    criticalChance?: number;
    dodgeChance?: number;
    blockChance?: number;
    health?: number;
    mana?: number;
  };
  effects?: {
    burning?: boolean;
    poisoned?: boolean;
    stunned?: boolean;
    healing?: number;
    manaRegen?: number;
    movementSpeed?: number;
    attackSpeed?: number;
  };
  image: string; // Asset path
  price?: number;
}

// Equipment Database (Sample items for each rarity and slot)
export const EquipmentDatabase: EquipmentItem[] = [
  // Common Items (Level 1-10)
  {
    id: 'eq_common_001',
    name: 'Rusty Iron Helmet',
    description: 'A basic iron helmet, slightly rusted but functional.',
    slot: EquipmentSlot.HEAD,
    rarity: Rarity.COMMON,
    levelRequirement: 1,
    stats: { defense: 5, vitality: 2 },
    image: 'items/helmet_iron_common.png',
    price: 50
  },
  {
    id: 'eq_common_002',
    name: 'Wooden Sword',
    description: 'A simple wooden sword, good for beginners.',
    slot: EquipmentSlot.WEAPON_MAIN,
    rarity: Rarity.COMMON,
    levelRequirement: 1,
    stats: { attack: 10, strength: 2 },
    image: 'items/sword_wooden_common.png',
    price: 100
  },
  // Uncommon Items (Level 11-20)
  {
    id: 'eq_uncommon_001',
    name: 'Steel Breastplate',
    description: 'A sturdy steel breastplate, offering good protection.',
    slot: EquipmentSlot.CHEST,
    rarity: Rarity.UNCOMMON,
    levelRequirement: 11,
    stats: { defense: 25, vitality: 10 },
    image: 'items/chest_steel_uncommon.png',
    price: 500
  },
  {
    id: 'eq_uncommon_002',
    name: 'Magic Staff',
    description: 'A staff infused with basic magic.',
    slot: EquipmentSlot.WEAPON_MAIN,
    rarity: Rarity.UNCOMMON,
    levelRequirement: 11,
    stats: { magicAttack: 30, intelligence: 15 },
    image: 'items/staff_magic_uncommon.png',
    price: 750
  },
  // Rare Items (Level 21-40)
  {
    id: 'eq_rare_001',
    name: 'Dragon Scale Armor',
    description: 'Armor made from dragon scales, highly resistant.',
    slot: EquipmentSlot.CHEST,
    rarity: Rarity.RARE,
    levelRequirement: 21,
    stats: { defense: 50, vitality: 25, magicDefense: 20 },
    image: 'items/chest_dragon_rare.png',
    price: 2000
  },
  {
    id: 'eq_rare_002',
    name: 'Flame Blade',
    description: 'A sword infused with fire magic.',
    slot: EquipmentSlot.WEAPON_MAIN,
    rarity: Rarity.RARE,
    levelRequirement: 21,
    stats: { attack: 60, strength: 30, magicAttack: 15 },
    effects: { burning: true },
    image: 'items/sword_flame_rare.png',
    price: 3000
  },
  // Epic Items (Level 41-60)
  {
    id: 'eq_epic_001',
    name: 'Titanium Plate',
    description: 'Armor forged from titanium, nearly indestructible.',
    slot: EquipmentSlot.CHEST,
    rarity: Rarity.EPIC,
    levelRequirement: 41,
    stats: { defense: 100, vitality: 50, magicDefense: 40 },
    image: 'items/chest_titanium_epic.png',
    price: 8000
  },
  {
    id: 'eq_epic_002',
    name: 'Frost Bow',
    description: 'A bow that shoots arrows of ice.',
    slot: EquipmentSlot.WEAPON_MAIN,
    rarity: Rarity.EPIC,
    levelRequirement: 41,
    stats: { attack: 120, dexterity: 60, magicAttack: 30 },
    effects: { poisoned: true },
    image: 'items/bow_frost_epic.png',
    price: 10000
  },
  // Legendary Items (Level 61-80)
  {
    id: 'eq_legendary_001',
    name: 'Phoenix Wings',
    description: 'Wings of a phoenix, granting flight and fire resistance.',
    slot: EquipmentSlot.ACCESSORY,
    rarity: Rarity.LEGENDARY,
    levelRequirement: 61,
    stats: { defense: 150, vitality: 80, magicDefense: 60, agility: 40 },
    effects: { healing: 5 },
    image: 'items/accessory_phoenix_legendary.png',
    price: 25000
  },
  {
    id: 'eq_legendary_002',
    name: 'Storm Hammer',
    description: 'A hammer that summons lightning.',
    slot: EquipmentSlot.WEAPON_MAIN,
    rarity: Rarity.LEGENDARY,
    levelRequirement: 61,
    stats: { attack: 200, strength: 100, magicAttack: 50 },
    effects: { stunned: true },
    image: 'items/hammer_storm_legendary.png',
    price: 30000
  },
  // Mythic Items (Level 81-90)
  {
    id: 'eq_mythic_001',
    name: 'Godly Crown',
    description: 'A crown worn by gods, granting immense power.',
    slot: EquipmentSlot.HEAD,
    rarity: Rarity.MYTHIC,
    levelRequirement: 81,
    stats: { defense: 250, vitality: 150, magicDefense: 100, intelligence: 80, wisdom: 80 },
    effects: { healing: 10, manaRegen: 5 },
    image: 'items/head_godly_mythic.png',
    price: 60000
  },
  {
    id: 'eq_mythic_002',
    name: 'Eclipse Dagger',
    description: 'A dagger that absorbs light and shadow.',
    slot: EquipmentSlot.WEAPON_MAIN,
    rarity: Rarity.MYTHIC,
    levelRequirement: 81,
    stats: { attack: 300, dexterity: 150, magicAttack: 80, criticalChance: 20 },
    effects: { movementSpeed: 20, attackSpeed: 15 },
    image: 'items/dagger_eclipse_mythic.png',
    price: 80000
  },
  // Ancient Items (Level 91-100)
  {
    id: 'eq_ancient_001',
    name: 'Ancient Relic Shield',
    description: 'A shield from the dawn of time, protecting against all.',
    slot: EquipmentSlot.SHIELD,
    rarity: Rarity.ANCIENT,
    levelRequirement: 91,
    stats: { defense: 400, vitality: 200, magicDefense: 150, blockChance: 50 },
    effects: { healing: 15, manaRegen: 10 },
    image: 'items/shield_ancient_ancient.png',
    price: 150000
  },
  {
    id: 'eq_ancient_002',
    name: 'World Eater Blade',
    description: 'A blade capable of consuming worlds.',
    slot: EquipmentSlot.WEAPON_MAIN,
    rarity: Rarity.ANCIENT,
    levelRequirement: 91,
    stats: { attack: 500, strength: 250, magicAttack: 150, criticalChance: 40, luck: 50 },
    effects: { burning: true, poisoned: true, stunned: true, movementSpeed: 30, attackSpeed: 25 },
    image: 'items/sword_worldeater_ancient.png',
    price: 250000
  }
];

// Equipment Management System
export class EquipmentManager {
  private inventory: EquipmentItem[] = [];
  private equipped: Map<EquipmentSlot, EquipmentItem | null> = new Map();

  constructor() {
    // Initialize empty slots
    Object.values(EquipmentSlot).forEach(slot => {
      this.equipped.set(slot, null);
    });
  }

  equipItem(item: EquipmentItem): boolean {
    // Check level requirement
    // In a real game, we'd check player level here
    
    // Check class restriction
    // In a real game, we'd check player class here
    
    // Remove from inventory if exists
    const index = this.inventory.indexOf(item);
    if (index !== -1) {
      this.inventory.splice(index, 1);
    }
    
    // Equip to slot
    this.equipped.set(item.slot, item);
    return true;
  }

  unequipItem(slot: EquipmentSlot): EquipmentItem | null {
    const item = this.equipped.get(slot) || null;
    if (item) {
      this.equipped.set(slot, null);
      this.inventory.push(item);
    }
    return item;
  }

  addItemToInventory(item: EquipmentItem) {
    this.inventory.push(item);
  }

  getEquippedStats(): { [key: string]: number } {
    const stats: { [key: string]: number } = {};
    Object.values(EquipmentSlot).forEach(slot => {
      const item = this.equipped.get(slot);
      if (item && item.stats) {
        Object.entries(item.stats).forEach(([key, value]) => {
          stats[key] = (stats[key] || 0) + (value || 0);
        });
      }
    });
    return stats;
  }

  getInventory(): EquipmentItem[] {
    return this.inventory;
  }

  getEquipped(): Map<EquipmentSlot, EquipmentItem | null> {
    return this.equipped;
  }
}

// Loot System
export interface LootDrop {
  itemId: string;
  probability: number; // 0-100
  minLevel: number;
  maxLevel: number;
}

export const LootTables: { [key: string]: LootDrop[] } = {
  forest_common: [
    { itemId: 'eq_common_001', probability: 50, minLevel: 1, maxLevel: 10 },
    { itemId: 'eq_common_002', probability: 30, minLevel: 1, maxLevel: 10 },
    { itemId: 'eq_uncommon_001', probability: 20, minLevel: 1, maxLevel: 10 }
  ],
  forest_rare: [
    { itemId: 'eq_rare_001', probability: 40, minLevel: 11, maxLevel: 20 },
    { itemId: 'eq_rare_002', probability: 30, minLevel: 11, maxLevel: 20 },
    { itemId: 'eq_epic_001', probability: 30, minLevel: 11, maxLevel: 20 }
  ],
  dungeon_common: [
    { itemId: 'eq_common_001', probability: 40, minLevel: 1, maxLevel: 10 },
    { itemId: 'eq_uncommon_001', probability: 40, minLevel: 1, maxLevel: 10 },
    { itemId: 'eq_rare_001', probability: 20, minLevel: 1, maxLevel: 10 }
  ],
  dungeon_rare: [
    { itemId: 'eq_rare_001', probability: 40, minLevel: 11, maxLevel: 20 },
    { itemId: 'eq_epic_001', probability: 40, minLevel: 11, maxLevel: 20 },
    { itemId: 'eq_legendary_001', probability: 20, minLevel: 11, maxLevel: 20 }
  ],
  boss_loot: [
    { itemId: 'eq_mythic_001', probability: 30, minLevel: 61, maxLevel: 90 },
    { itemId: 'eq_mythic_002', probability: 30, minLevel: 61, maxLevel: 90 },
    { itemId: 'eq_ancient_001', probability: 20, minLevel: 91, maxLevel: 100 },
    { itemId: 'eq_ancient_002', probability: 20, minLevel: 91, maxLevel: 100 }
  ]
};

// Function to generate loot drop based on table
export function generateLootDrop(tableName: string, playerLevel: number): EquipmentItem | null {
  const table = LootTables[tableName];
  if (!table) return null;

  // Filter by level
  const eligibleDrops = table.filter(drop => 
    playerLevel >= drop.minLevel && playerLevel <= drop.maxLevel
  );

  // Random selection based on probability
  const random = Math.random() * 100;
  let cumulative = 0;

  for (const drop of eligibleDrops) {
    cumulative += drop.probability;
    if (random <= cumulative) {
      // Find item in database
      const item = EquipmentDatabase.find(i => i.id === drop.itemId);
      return item ? { ...item } : null;
    }
  }

  return null;
}
