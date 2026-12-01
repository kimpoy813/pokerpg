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

export const WarlockClass: ClassData = {
  id: 'warlock',
  name: 'Warlock',
  visualReference: 'Gengar wearing a large wizard hat with a skull ornament, carrying a spellbook and controlling pink spectral energy',
  role: 'Dark magic damage and enemy control',
  weapon: 'Grimoire or magical catalyst',
  resource: 'Soul Energy',
  difficulty: 'Advanced',
  abilities: [
    { id: 'shadow_bolt', name: 'Shadow Bolt', description: 'Fire a projectile of dark energy.', resourceCost: 15, cooldown: 5 },
    { id: 'soul_summon', name: 'Soul Summon', description: 'Summon temporary spirits that attack enemies.', resourceCost: 30, cooldown: 15 },
    { id: 'shadow_sneak', name: 'Shadow Sneak', description: 'Enter the shadows and reposition.', resourceCost: 20, cooldown: 8 },
    { id: 'curse_of_weakness', name: 'Curse of Weakness', description: 'Reduce enemy damage and resistance.', resourceCost: 25, cooldown: 12 },
    { id: 'soul_drain', name: 'Soul Drain', description: 'Damage an enemy while restoring resources.', resourceCost: 35, cooldown: 18 },
    { id: 'abyssal_dominion', name: 'Abyssal Dominion', description: 'Create a large area of destructive shadow energy.', resourceCost: 60, cooldown: 40 }
  ],
  passive: 'Defeating enemies generates Soul Energy.',
  advancement: ['Warlock', 'Necromancer', 'Void Archmage'],
  attributes: {
    strength: 8, dexterity: 12, intelligence: 18, vitality: 10, wisdom: 16, agility: 12, luck: 14,
    physicalAttack: 20, magicalAttack: 60, physicalDefense: 20, magicalDefense: 40,
    maxHealth: 110, maxResources: 150, criticalHitRate: 10, criticalHitDamage: 180,
    attackSpeed: 0.9, movementSpeed: 200, accuracy: 90, evasion: 15,
    cooldownReduction: 0, lifesteal: 5, healthRegeneration: 0.5, elementalResistance: 20
  },
  skillBranches: [
    {
      name: 'Curses',
      skills: [
        { id: 'dark_curse', name: 'Dark Curse', description: 'Increases magical damage and reduces enemy defense.' },
        { id: 'curse_of_weakness_upgrade', name: 'Curse of Weakness Upgrade', description: 'Curse lasts longer and reduces damage more.', prerequisite: 'dark_curse' }
      ]
    },
    {
      name: 'Summoning',
      skills: [
        { id: 'spirit_binding', name: 'Spirit Binding', description: 'Increases summon duration and damage.' },
        { id: 'soul_summon_upgrade', name: 'Soul Summon Upgrade', description: 'Summons more spirits and they heal caster.', prerequisite: 'spirit_binding' }
      ]
    },
    {
      name: 'Shadow Magic',
      skills: [
        { id: 'shadow_mastery', name: 'Shadow Mastery', description: 'Increases magical attack and evasion.' },
        { id: 'abyssal_dominion_upgrade', name: 'Abyssal Dominion Upgrade', description: 'Area deals more damage and drains soul energy.', prerequisite: 'shadow_mastery' }
      ]
    }
  ]
};
