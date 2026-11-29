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

export const KnightClass: ClassData = {
  id: 'knight',
  name: 'Knight',
  visualReference: 'Cubone with an angular skull helmet, blue scarf, bone sword and determined expression',
  role: 'Balanced melee damage and defense',
  weapon: 'Sword or greatsword',
  resource: 'Stamina',
  difficulty: 'Moderate',
  abilities: [
    { id: 'bone_sword_rush', name: 'Bone Sword Rush', description: 'Charge forward and strike enemies.', resourceCost: 20, cooldown: 8 },
    { id: 'crescent_slash', name: 'Crescent Slash', description: 'Sweeping frontal sword attack.', resourceCost: 15, cooldown: 5 },
    { id: 'bone_blade_throw', name: 'Bone Blade Throw', description: 'Throw a blade that penetrates enemies.', resourceCost: 25, cooldown: 10 },
    { id: 'iron_resolve', name: 'Iron Resolve', description: 'Temporarily increase physical defense.', resourceCost: 30, cooldown: 15 },
    { id: 'retaliation', name: 'Retaliation', description: 'Counterattack after blocking an incoming attack.', resourceCost: 10, cooldown: 6 },
    { id: 'final_reckoning', name: 'Final Reckoning', description: 'Execute a devastating sequence of sword strikes.', resourceCost: 50, cooldown: 30 }
  ],
  passive: 'Consecutive attacks gradually increase physical damage.',
  advancement: ['Knight', 'Blade Master', 'Dread Knight'],
  attributes: {
    strength: 15, dexterity: 12, intelligence: 8, vitality: 14, wisdom: 8, agility: 10, luck: 10,
    physicalAttack: 50, magicalAttack: 10, physicalDefense: 40, magicalDefense: 20,
    maxHealth: 150, maxResources: 100, criticalHitRate: 5, criticalHitDamage: 150,
    attackSpeed: 1.0, movementSpeed: 200, accuracy: 90, evasion: 10,
    cooldownReduction: 0, lifesteal: 0, healthRegeneration: 1, elementalResistance: 5
  },
  skillBranches: [
    {
      name: 'Swordsmanship',
      skills: [
        { id: 'blade_mastery', name: 'Blade Mastery', description: 'Increases physical attack and attack speed.' },
        { id: 'sword_rush_upgrade', name: 'Sword Rush Upgrade', description: 'Bone Sword Rush deals more damage and travels further.', prerequisite: 'blade_mastery' }
      ]
    },
    {
      name: 'Defense',
      skills: [
        { id: 'shield_wall', name: 'Shield Wall', description: 'Increases physical defense and reduces incoming damage.' },
        { id: 'iron_resolve_upgrade', name: 'Iron Resolve Upgrade', description: 'Iron Resolve lasts longer and provides more defense.', prerequisite: 'shield_wall' }
      ]
    },
    {
      name: 'Bone Arts',
      skills: [
        { id: 'bone_blade_enhancement', name: 'Bone Blade Enhancement', description: 'Bone Blade Throw penetrates more enemies and deals elemental damage.' },
        { id: 'final_reckoning_upgrade', name: 'Final Reckoning Upgrade', description: 'Final Reckoning deals more damage and has a shorter cooldown.', prerequisite: 'bone_blade_enhancement' }
      ]
    }
  ]
};
