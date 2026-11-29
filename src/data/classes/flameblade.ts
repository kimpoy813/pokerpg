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

export const FlamebladeClass: ClassData = {
  id: 'flameblade',
  name: 'Flameblade',
  visualReference: 'Charmander wielding a sword while wearing a weathered adventurer scarf',
  role: 'Hybrid melee and fire damage',
  weapon: 'One-handed sword',
  resource: 'Ember',
  difficulty: 'Moderate',
  abilities: [
    { id: 'flame_slash', name: 'Flame Slash', description: 'Deliver a fire-infused sword attack.', resourceCost: 20, cooldown: 5 },
    { id: 'flame_buff', name: 'Flame Buff', description: 'Temporarily ignite the equipped weapon.', resourceCost: 15, cooldown: 8 },
    { id: 'blazing_rush', name: 'Blazing Rush', description: 'Dash through enemies while leaving a trail of flames.', resourceCost: 30, cooldown: 12 },
    { id: 'rising_inferno', name: 'Rising Inferno', description: 'Launch enemies with an upward flaming strike.', resourceCost: 25, cooldown: 10 },
    { id: 'dragons_fury', name: 'Dragon\'s Fury', description: 'Increase attack speed and fire damage.', resourceCost: 40, cooldown: 20 },
    { id: 'crimson_cataclysm', name: 'Crimson Cataclysm', description: 'Unleash a large flaming sword explosion.', resourceCost: 60, cooldown: 40 }
  ],
  passive: 'Repeated attacks generate Ember and increase burning damage.',
  advancement: ['Flameblade', 'Inferno Knight', 'Dragonblade'],
  attributes: {
    strength: 14, dexterity: 13, intelligence: 12, vitality: 13, wisdom: 10, agility: 13, luck: 10,
    physicalAttack: 45, magicalAttack: 35, physicalDefense: 35, magicalDefense: 30,
    maxHealth: 140, maxResources: 100, criticalHitRate: 8, criticalHitDamage: 160,
    attackSpeed: 1.1, movementSpeed: 210, accuracy: 92, evasion: 12,
    cooldownReduction: 0, lifesteal: 0, healthRegeneration: 1, elementalResistance: 15
  },
  skillBranches: [
    {
      name: 'Blades',
      skills: [
        { id: 'sharp_blade', name: 'Sharp Blade', description: 'Increases physical attack and critical hit rate.' },
        { id: 'flame_slash_upgrade', name: 'Flame Slash Upgrade', description: 'Flame Slash deals more damage and burns enemies.', prerequisite: 'sharp_blade' }
      ]
    },
    {
      name: 'Fire Magic',
      skills: [
        { id: 'pyromancy', name: 'Pyromancy', description: 'Increases magical attack and fire damage.' },
        { id: 'crimson_cataclysm_upgrade', name: 'Crimson Cataclysm Upgrade', description: 'Explosion radius and damage increased.', prerequisite: 'pyromancy' }
      ]
    },
    {
      name: 'Mobility',
      skills: [
        { id: 'swift_step', name: 'Swift Step', description: 'Increases movement speed and evasion.' },
        { id: 'blazing_rush_upgrade', name: 'Blazing Rush Upgrade', description: 'Dash distance increased and leaves longer trail.', prerequisite: 'swift_step' }
      ]
    }
  ]
};
