export interface ClassData {
  id: string;
  name: string;
  visualReference: string;
  role: string;
  weapon: string;
  resource: string;
  difficulty: string;
  abilities: Ability[];
  passive: string;
  advancement: string[];
  attributes: PrimaryAttributes & SecondaryAttributes;
  skillBranches: SkillBranch[];
}

export interface Ability {
  id: string;
  name: string;
  description: string;
  resourceCost: number;
  cooldown: number;
}

export interface PrimaryAttributes {
  strength: number;
  dexterity: number;
  intelligence: number;
  vitality: number;
  wisdom: number;
  agility: number;
  luck: number;
}

export interface SecondaryAttributes {
  physicalAttack: number;
  magicalAttack: number;
  physicalDefense: number;
  magicalDefense: number;
  maxHealth: number;
  maxResources: number;
  criticalHitRate: number;
  criticalHitDamage: number;
  attackSpeed: number;
  movementSpeed: number;
  accuracy: number;
  evasion: number;
  cooldownReduction: number;
  lifesteal: number;
  healthRegeneration: number;
  elementalResistance: number;
}

export interface SkillBranch {
  name: string;
  skills: Skill[];
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  prerequisite?: string;
}

export const DruidClass: ClassData = {
  id: 'druid',
  name: 'Druid',
  visualReference: 'Bulbasaur carrying a wooden staff, leaf accessories and potion containers, using vines as additional limbs',
  role: 'Nature magic, healing and battlefield control',
  weapon: 'Staff',
  resource: 'Mana',
  difficulty: 'Moderate',
  abilities: [
    { id: 'vine_lash', name: 'Vine Lash', description: 'Strike and temporarily immobilize enemies.', resourceCost: 20, cooldown: 8 },
    { id: 'overgrow', name: 'Overgrow', description: 'Summon roots and vegetation from the ground.', resourceCost: 30, cooldown: 12 },
    { id: 'healing_bloom', name: 'Healing Bloom', description: 'Restore health over time.', resourceCost: 25, cooldown: 10 },
    { id: 'toxic_concoction', name: 'Toxic Concoction', description: 'Throw a poisonous potion.', resourceCost: 20, cooldown: 8 },
    { id: 'natures_sanctuary', name: 'Nature\'s Sanctuary', description: 'Create a protective healing field.', resourceCost: 40, cooldown: 20 },
    { id: 'wrath_of_the_ancient_grove', name: 'Wrath of the Ancient Grove', description: 'Summon an enormous nature-based attack.', resourceCost: 60, cooldown: 40 }
  ],
  passive: 'Healing abilities and herbal consumables become more effective.',
  advancement: ['Druid', 'Nature Sage', 'Ancient Grovekeeper'],
  attributes: {
    strength: 10, dexterity: 12, intelligence: 16, vitality: 14, wisdom: 18, agility: 10, luck: 12,
    physicalAttack: 25, magicalAttack: 50, physicalDefense: 35, magicalDefense: 45,
    maxHealth: 150, maxResources: 140, criticalHitRate: 8, criticalHitDamage: 150,
    attackSpeed: 1.0, movementSpeed: 190, accuracy: 88, evasion: 12,
    cooldownReduction: 0, lifesteal: 0, healthRegeneration: 3, elementalResistance: 25
  },
  skillBranches: [
    {
      name: 'Restoration',
      skills: [
        { id: 'nature_healing', name: 'Nature Healing', description: 'Increases healing power and mana regeneration.' },
        { id: 'healing_bloom_upgrade', name: 'Healing Bloom Upgrade', description: 'Bloom heals more and lasts longer.', prerequisite: 'nature_healing' }
      ]
    },
    {
      name: 'Nature',
      skills: [
        { id: 'green_thumb', name: 'Green Thumb', description: 'Increases magical damage and plant summons.' },
        { id: 'wrath_of_the_ancient_grove_upgrade', name: 'Wrath of the Ancient Grove Upgrade', description: 'Attack deals more damage and roots enemies.', prerequisite: 'green_thumb' }
      ]
    },
    {
      name: 'Alchemy',
      skills: [
        { id: 'potion_master', name: 'Potion Master', description: 'Increases potion effectiveness and resource regeneration.' },
        { id: 'toxic_concoction_upgrade', name: 'Toxic Concoction Upgrade', description: 'Potion deals more damage and poisons longer.', prerequisite: 'potion_master' }
      ]
    }
  ]
};
