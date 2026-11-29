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

export const PyromancerClass: ClassData = {
  id: 'pyromancer',
  name: 'Pyromancer',
  visualReference: 'Cyndaquil wearing fire-themed robes, carrying a staff and fire orbs',
  role: 'Fire magic, area damage and burn effects',
  weapon: 'Fire staff',
  resource: 'Flame',
  difficulty: 'Advanced',
  abilities: [
    { id: 'fireball', name: 'Fireball', description: 'Launch a burning projectile.', resourceCost: 20, cooldown: 4 },
    { id: 'flame_nova', name: 'Flame Nova', description: 'Release a wave of fire around the caster.', resourceCost: 25, cooldown: 8 },
    { id: 'burn_aura', name: 'Burn Aura', description: 'Enemies near the caster take burn damage.', resourceCost: 15, cooldown: 0 },
    { id: 'fire_storm', name: 'Fire Storm', description: 'Call down a rain of fire.', resourceCost: 40, cooldown: 15 },
    { id: 'ignite', name: 'Ignite', description: 'Increase fire damage and burn duration.', resourceCost: 10, cooldown: 6 },
    { id: 'inferno_blast', name: 'Inferno Blast', description: 'Unleash a massive explosion of fire.', resourceCost: 60, cooldown: 45 }
  ],
  passive: 'Burn effects deal increased damage and spread.',
  advancement: ['Pyromancer', 'Flame Mage', 'Inferno Archmage'],
  attributes: {
    strength: 8, dexterity: 12, intelligence: 19, vitality: 10, wisdom: 16, agility: 10, luck: 10,
    physicalAttack: 15, magicalAttack: 60, physicalDefense: 15, magicalDefense: 25,
    maxHealth: 100, maxResources: 120, criticalHitRate: 10, criticalHitDamage: 200,
    attackSpeed: 1.2, movementSpeed: 200, accuracy: 95, evasion: 15,
    cooldownReduction: 5, lifesteal: 0, healthRegeneration: 0.3, elementalResistance: 20
  },
  skillBranches: [
    {
      name: 'Fire Magic',
      skills: [
        { id: 'pyromancy_mastery', name: 'Pyromancy Mastery', description: 'Increases fire damage and burn duration.' },
        { id: 'fireball_upgrade', name: 'Fireball Upgrade', description: 'Fireball deals more damage and burns longer.', prerequisite: 'pyromancy_mastery' }
      ]
    },
    {
      name: 'Area Damage',
      skills: [
        { id: 'flame_nova_upgrade', name: 'Flame Nova Upgrade', description: 'Nova deals more damage and spreads burns.', prerequisite: 'pyromancy_mastery' },
        { id: 'fire_storm_upgrade', name: 'Fire Storm Upgrade', description: 'Rain of fire deals more damage and covers larger area.', prerequisite: 'flame_nova_upgrade' }
      ]
    },
    {
      name: 'Burn Effects',
      skills: [
        { id: 'burn_aura_upgrade', name: 'Burn Aura Upgrade', description: 'Aura deals more damage and burns longer.', prerequisite: 'pyromancy_mastery' },
        { id: 'inferno_blast_upgrade', name: 'Inferno Blast Upgrade', description: 'Explosion deals more damage and burns longer.', prerequisite: 'burn_aura_upgrade' }
      ]
    }
  ]
};
