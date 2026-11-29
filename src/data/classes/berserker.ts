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

export const BerserkerClass: ClassData = {
  id: 'berserker',
  name: 'Berserker',
  visualReference: 'Totodile wielding two axes, with skull shoulder armor and an energetic expression',
  role: 'High-risk, high-damage melee fighter',
  weapon: 'Dual axes',
  resource: 'Rage',
  difficulty: 'Moderate',
  abilities: [
    { id: 'spin_to_win', name: 'Spin to Win', description: 'Continuously spin with both axes.', resourceCost: 30, cooldown: 10 },
    { id: 'raging_bite', name: 'Raging Bite', description: 'Perform a close-range attack that restores health.', resourceCost: 20, cooldown: 8 },
    { id: 'tidal_cleave', name: 'Tidal Cleave', description: 'Unleash a powerful water-infused axe strike.', resourceCost: 40, cooldown: 15 },
    { id: 'savage_leap', name: 'Savage Leap', description: 'Jump toward enemies and slam the ground.', resourceCost: 25, cooldown: 12 },
    { id: 'uncontrollable_rage', name: 'Uncontrollable Rage', description: 'Increase attack speed and damage while reducing defense.', resourceCost: 50, cooldown: 25 },
    { id: 'primal_destruction', name: 'Primal Destruction', description: 'Unleash a devastating series of attacks.', resourceCost: 70, cooldown: 50 }
  ],
  passive: 'Damage increases as health decreases, within balanced limits.',
  advancement: ['Berserker', 'Ravager', 'Blood Warlord'],
  attributes: {
    strength: 18, dexterity: 14, intelligence: 6, vitality: 16, wisdom: 6, agility: 12, luck: 10,
    physicalAttack: 60, magicalAttack: 5, physicalDefense: 30, magicalDefense: 15,
    maxHealth: 180, maxResources: 100, criticalHitRate: 10, criticalHitDamage: 180,
    attackSpeed: 1.2, movementSpeed: 190, accuracy: 88, evasion: 8,
    cooldownReduction: 0, lifesteal: 5, healthRegeneration: 0.5, elementalResistance: 5
  },
  skillBranches: [
    {
      name: 'Fury',
      skills: [
        { id: 'bloodlust', name: 'Bloodlust', description: 'Increases physical attack and attack speed as health drops.' },
        { id: 'spin_to_win_upgrade', name: 'Spin to Win Upgrade', description: 'Spin deals more damage and restores health.', prerequisite: 'bloodlust' }
      ]
    },
    {
      name: 'Destruction',
      skills: [
        { id: 'brute_force', name: 'Brute Force', description: 'Increases physical damage and knockback.' },
        { id: 'primal_destruction_upgrade', name: 'Primal Destruction Upgrade', description: 'Series of attacks deals more damage and ignores defense.', prerequisite: 'brute_force' }
      ]
    },
    {
      name: 'Survival',
      skills: [
        { id: 'iron_will', name: 'Iron Will', description: 'Increases health and reduces damage taken at low health.' },
        { id: 'raging_bite_upgrade', name: 'Raging Bite Upgrade', description: 'Restores more health and deals damage.', prerequisite: 'iron_will' }
      ]
    }
  ]
};
