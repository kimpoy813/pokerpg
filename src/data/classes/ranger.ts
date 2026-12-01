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

export const RangerClass: ClassData = {
  id: 'ranger',
  name: 'Ranger',
  visualReference: 'Treecko wearing a dark green hood and wielding a wooden bow',
  role: 'Ranged physical damage and mobility',
  weapon: 'Bow and secondary dagger',
  resource: 'Focus',
  difficulty: 'Moderate',
  abilities: [
    { id: 'piercing_shot', name: 'Piercing Shot', description: 'Fire an arrow through multiple enemies.', resourceCost: 15, cooldown: 6 },
    { id: 'leaf_arrow', name: 'Leaf Arrow', description: 'Launch a nature-infused projectile.', resourceCost: 10, cooldown: 4 },
    { id: 'arrow_rain', name: 'Arrow Rain', description: 'Bombard a targeted area with arrows.', resourceCost: 35, cooldown: 15 },
    { id: 'leaf_dagger', name: 'Leaf Dagger', description: 'Execute a close-range defensive strike.', resourceCost: 10, cooldown: 5 },
    { id: 'forest_camouflage', name: 'Forest Camouflage', description: 'Temporarily become difficult to detect.', resourceCost: 25, cooldown: 20 },
    { id: 'natures_execution', name: 'Nature\'s Execution', description: 'Fire a powerful enchanted arrow.', resourceCost: 50, cooldown: 30 }
  ],
  passive: 'Attacking from a safe distance increases critical-hit probability.',
  advancement: ['Ranger', 'Sharpshooter', 'Phantom Marksman'],
  attributes: {
    strength: 10, dexterity: 18, intelligence: 10, vitality: 12, wisdom: 10, agility: 16, luck: 14,
    physicalAttack: 40, magicalAttack: 20, physicalDefense: 25, magicalDefense: 25,
    maxHealth: 130, maxResources: 120, criticalHitRate: 15, criticalHitDamage: 200,
    attackSpeed: 1.3, movementSpeed: 230, accuracy: 95, evasion: 18,
    cooldownReduction: 0, lifesteal: 0, healthRegeneration: 1, elementalResistance: 5
  },
  skillBranches: [
    {
      name: 'Archery',
      skills: [
        { id: 'sharpshooting', name: 'Sharpshooting', description: 'Increases critical hit rate and accuracy.' },
        { id: 'piercing_shot_upgrade', name: 'Piercing Shot Upgrade', description: 'Arrows pierce more enemies and deal more damage.', prerequisite: 'sharpshooting' }
      ]
    },
    {
      name: 'Traps',
      skills: [
        { id: 'snare', name: 'Snare', description: 'Increases trap effectiveness and slows enemies.' },
        { id: 'arrow_rain_upgrade', name: 'Arrow Rain Upgrade', description: 'Area effect increased and slows enemies.', prerequisite: 'snare' }
      ]
    },
    {
      name: 'Nature',
      skills: [
        { id: 'forest_spirit', name: 'Forest Spirit', description: 'Increases agility and evasion in nature.' },
        { id: 'leaf_arrow_upgrade', name: 'Leaf Arrow Upgrade', description: 'Projectiles poison and heal allies.', prerequisite: 'forest_spirit' }
      ]
    }
  ]
};
