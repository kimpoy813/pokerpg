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

export const PaladinClass: ClassData = {
  id: 'paladin',
  name: 'Paladin',
  visualReference: 'Squirtle wearing golden armor and wielding a heavy war hammer',
  role: 'Tank, healer and defensive support',
  weapon: 'War hammer and shield',
  resource: 'Faith',
  difficulty: 'Beginner-friendly',
  abilities: [
    { id: 'shield_bash', name: 'Shield Bash', description: 'Stun and knock back enemies.', resourceCost: 15, cooldown: 6 },
    { id: 'divine_protection', name: 'Divine Protection', description: 'Create a protective magical barrier.', resourceCost: 30, cooldown: 15 },
    { id: 'healing_bubblebeam', name: 'Healing Bubblebeam', description: 'Restore health through enchanted bubbles.', resourceCost: 25, cooldown: 10 },
    { id: 'sacred_ground', name: 'Sacred Ground', description: 'Create an area that heals allies and damages corrupted enemies.', resourceCost: 40, cooldown: 20 },
    { id: 'guardians_blessing', name: 'Guardian\'s Blessing', description: 'Temporarily increase resistance.', resourceCost: 20, cooldown: 12 },
    { id: 'divine_judgment', name: 'Divine Judgment', description: 'Summon a massive pillar of holy energy.', resourceCost: 60, cooldown: 40 }
  ],
  passive: 'Blocking attacks generates Faith.',
  advancement: ['Paladin', 'Holy Guardian', 'Divine Templar'],
  attributes: {
    strength: 12, dexterity: 8, intelligence: 14, vitality: 18, wisdom: 16, agility: 8, luck: 10,
    physicalAttack: 30, magicalAttack: 40, physicalDefense: 60, magicalDefense: 50,
    maxHealth: 200, maxResources: 120, criticalHitRate: 3, criticalHitDamage: 120,
    attackSpeed: 0.8, movementSpeed: 180, accuracy: 85, evasion: 5,
    cooldownReduction: 0, lifesteal: 0, healthRegeneration: 2, elementalResistance: 10
  },
  skillBranches: [
    {
      name: 'Protection',
      skills: [
        { id: 'fortress_shield', name: 'Fortress Shield', description: 'Increases physical defense and block chance.' },
        { id: 'divine_protection_upgrade', name: 'Divine Protection Upgrade', description: 'Barrier lasts longer and absorbs more damage.', prerequisite: 'fortress_shield' }
      ]
    },
    {
      name: 'Divine Magic',
      skills: [
        { id: 'holy_light', name: 'Holy Light', description: 'Increases magical attack and healing power.' },
        { id: 'divine_judgment_upgrade', name: 'Divine Judgment Upgrade', description: 'Pillar deals more damage and stuns enemies.', prerequisite: 'holy_light' }
      ]
    },
    {
      name: 'Healing',
      skills: [
        { id: 'blessed_touch', name: 'Blessed Touch', description: 'Increases healing efficiency and reduces cooldowns.' },
        { id: 'healing_bubblebeam_upgrade', name: 'Healing Bubblebeam Upgrade', description: 'Bubbles heal more and can bounce between allies.', prerequisite: 'blessed_touch' }
      ]
    }
  ]
};
