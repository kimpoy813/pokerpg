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

export const MonkClass: ClassData = {
  id: 'monk',
  name: 'Monk',
  visualReference: 'Riolu wearing a red scarf and combat wraps',
  role: 'Fast melee combat and aura manipulation',
  weapon: 'Gauntlets and martial arts',
  resource: 'Chi',
  difficulty: 'Advanced',
  abilities: [
    { id: 'force_palm', name: 'Force Palm', description: 'Release a concentrated palm strike.', resourceCost: 15, cooldown: 5 },
    { id: 'aura_sphere', name: 'Aura Sphere', description: 'Launch a projectile of spiritual energy.', resourceCost: 20, cooldown: 8 },
    { id: 'rapid_fists', name: 'Rapid Fists', description: 'Perform a sequence of martial arts strikes.', resourceCost: 25, cooldown: 10 },
    { id: 'tranquility', name: 'Tranquility', description: 'Meditate to restore Chi and recover health.', resourceCost: 40, cooldown: 20 },
    { id: 'spirit_step', name: 'Spirit Step', description: 'Quickly evade and reposition.', resourceCost: 15, cooldown: 6 },
    { id: 'celestial_impact', name: 'Celestial Impact', description: 'Deliver an enormous aura-powered strike.', resourceCost: 60, cooldown: 40 }
  ],
  passive: 'Successful attack combinations generate additional Chi.',
  advancement: ['Monk', 'Aura Master', 'Celestial Fist'],
  attributes: {
    strength: 12, dexterity: 16, intelligence: 14, vitality: 12, wisdom: 14, agility: 18, luck: 12,
    physicalAttack: 45, magicalAttack: 35, physicalDefense: 30, magicalDefense: 35,
    maxHealth: 130, maxResources: 120, criticalHitRate: 12, criticalHitDamage: 170,
    attackSpeed: 1.4, movementSpeed: 240, accuracy: 93, evasion: 20,
    cooldownReduction: 0, lifesteal: 0, healthRegeneration: 1, elementalResistance: 10
  },
  skillBranches: [
    {
      name: 'Martial Arts',
      skills: [
        { id: 'unarmed_mastery', name: 'Unarmed Mastery', description: 'Increases physical attack and attack speed.' },
        { id: 'rapid_fists_upgrade', name: 'Rapid Fists Upgrade', description: 'Sequence deals more damage and generates more Chi.', prerequisite: 'unarmed_mastery' }
      ]
    },
    {
      name: 'Aura',
      skills: [
        { id: 'aura_control', name: 'Aura Control', description: 'Increases magical attack and aura damage.' },
        { id: 'celestial_impact_upgrade', name: 'Celestial Impact Upgrade', description: 'Impact deals more damage and stuns.', prerequisite: 'aura_control' }
      ]
    },
    {
      name: 'Meditation',
      skills: [
        { id: 'inner_peace', name: 'Inner Peace', description: 'Increases Chi regeneration and health recovery.' },
        { id: 'tranquility_upgrade', name: 'Tranquility Upgrade', description: 'Restores more health and Chi.', prerequisite: 'inner_peace' }
      ]
    }
  ]
};
