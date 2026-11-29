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

export const RogueClass: ClassData = {
  id: 'rogue',
  name: 'Rogue',
  visualReference: 'Croagunk wearing pirate-inspired clothing, an optional eye patch, carrying daggers and explosive devices',
  role: 'Assassination, stealth and burst damage',
  weapon: 'Dual daggers',
  resource: 'Energy',
  difficulty: 'Advanced',
  abilities: [
    { id: 'poison_jab', name: 'Poison Jab', description: 'Deliver a venom-infused dagger strike.', resourceCost: 15, cooldown: 5 },
    { id: 'backstab', name: 'Backstab', description: 'Inflict increased damage when attacking from behind.', resourceCost: 20, cooldown: 8 },
    { id: 'smoke_bomb', name: 'Smoke Bomb', description: 'Escape enemy detection.', resourceCost: 25, cooldown: 15 },
    { id: 'explosive_trap', name: 'Explosive Trap', description: 'Place a damaging explosive trap.', resourceCost: 30, cooldown: 12 },
    { id: 'shadow_dash', name: 'Shadow Dash', description: 'Rapidly move behind a target.', resourceCost: 15, cooldown: 6 },
    { id: 'venomous_execution', name: 'Venomous Execution', description: 'Unleash a series of high-damage poisoned strikes.', resourceCost: 50, cooldown: 30 }
  ],
  passive: 'Critical hits apply stacking poison effects.',
  advancement: ['Rogue', 'Assassin', 'Phantom Reaper'],
  attributes: {
    strength: 11, dexterity: 19, intelligence: 8, vitality: 11, wisdom: 8, agility: 18, luck: 16,
    physicalAttack: 50, magicalAttack: 15, physicalDefense: 20, magicalDefense: 20,
    maxHealth: 120, maxResources: 100, criticalHitRate: 20, criticalHitDamage: 250,
    attackSpeed: 1.5, movementSpeed: 250, accuracy: 98, evasion: 25,
    cooldownReduction: 5, lifesteal: 0, healthRegeneration: 0.5, elementalResistance: 5
  },
  skillBranches: [
    {
      name: 'Assassination',
      skills: [
        { id: 'lethal_precision', name: 'Lethal Precision', description: 'Increases critical hit damage and attack speed.' },
        { id: 'poison_jab_upgrade', name: 'Poison Jab Upgrade', description: 'Jab deals more damage and poison stacks faster.', prerequisite: 'lethal_precision' }
      ]
    },
    {
      name: 'Poison',
      skills: [
        { id: 'toxic_brew', name: 'Toxic Brew', description: 'Increases poison damage and duration.' },
        { id: 'venomous_execution_upgrade', name: 'Venomous Execution Upgrade', description: 'Series of strikes deals more damage and poisons longer.', prerequisite: 'toxic_brew' }
      ]
    },
    {
      name: 'Sabotage',
      skills: [
        { id: 'master_of_deception', name: 'Master of Deception', description: 'Increases evasion and stealth effectiveness.' },
        { id: 'explosive_trap_upgrade', name: 'Explosive Trap Upgrade', description: 'Trap deals more damage and stuns.', prerequisite: 'master_of_deception' }
      ]
    }
  ]
};
