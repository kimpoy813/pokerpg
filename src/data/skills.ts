// Skill Tree System Definitions (3 branches per class)
export interface SkillNode {
  id: string;
  name: string;
  description: string;
  branch: string; // Branch name (e.g., 'combat', 'magic', 'utility')
  levelRequirement: number;
  prerequisiteIds?: string[]; // IDs of required nodes
  stats: {
    strength?: number;
    dexterity?: number;
    intelligence?: number;
    vitality?: number;
    wisdom?: number;
    agility?: number;
    luck?: number;
    attack?: number;
    defense?: number;
    magicAttack?: number;
    magicDefense?: number;
    criticalChance?: number;
    dodgeChance?: number;
    blockChance?: number;
    health?: number;
    mana?: number;
    healing?: number;
    attackSpeed?: number;
    manaRegen?: number;
    movementSpeed?: number;
  };
  effects?: {
    burning?: boolean;
    poisoned?: boolean;
    stunned?: boolean;
    healing?: number;
    manaRegen?: number;
    movementSpeed?: number;
    attackSpeed?: number;
    comboMultiplier?: number;
    cooldownReduction?: number;
    dodgeChanceBonus?: number;
    blockChanceBonus?: number;
    counterChance?: number;
  };
  image: string; // Asset path
  cost: number; // Skill points required
}

// Class Skill Trees (10 classes, 3 branches each)
export const SkillTrees: { [classId: string]: SkillNode[] } = {
  // Knight: Combat, Defense, Utility
  knight: [
    // Combat Branch
    {
      id: 'knight_combat_001',
      name: 'Sword Mastery',
      description: 'Increase sword damage and critical chance.',
      branch: 'combat',
      levelRequirement: 1,
      stats: { attack: 10, criticalChance: 5 },
      image: 'skills/knight_sword_mastery.png',
      cost: 1
    },
    {
      id: 'knight_combat_002',
      name: 'Power Strike',
      description: 'Unleash a powerful strike that deals 2x damage.',
      branch: 'combat',
      levelRequirement: 5,
      prerequisiteIds: ['knight_combat_001'],
      stats: { attack: 20 },
      effects: { comboMultiplier: 2 },
      image: 'skills/knight_power_strike.png',
      cost: 2
    },
    // Defense Branch
    {
      id: 'knight_defense_001',
      name: 'Shield Wall',
      description: 'Increase block chance and defense.',
      branch: 'defense',
      levelRequirement: 1,
      stats: { defense: 15, blockChance: 10 },
      image: 'skills/knight_shield_wall.png',
      cost: 1
    },
    {
      id: 'knight_defense_002',
      name: 'Iron Skin',
      description: 'Reduce damage taken by 20%.',
      branch: 'defense',
      levelRequirement: 10,
      prerequisiteIds: ['knight_defense_001'],
      stats: { defense: 30, vitality: 20 },
      effects: { blockChanceBonus: 15 },
      image: 'skills/knight_iron_skin.png',
      cost: 3
    },
    // Utility Branch
    {
      id: 'knight_utility_001',
      name: 'Battle Cry',
      description: 'Increase attack speed and movement speed.',
      branch: 'utility',
      levelRequirement: 1,
      stats: { agility: 10 },
      effects: { movementSpeed: 10, attackSpeed: 10 },
      image: 'skills/knight_battle_cry.png',
      cost: 1
    },
    {
      id: 'knight_utility_002',
      name: 'Charge',
      description: 'Dash forward and deal damage.',
      branch: 'utility',
      levelRequirement: 15,
      prerequisiteIds: ['knight_utility_001'],
      stats: { attack: 25 },
      effects: { movementSpeed: 20 },
      image: 'skills/knight_charge.png',
      cost: 3
    }
  ],
  // Paladin: Holy, Defense, Support
  paladin: [
    // Holy Branch
    {
      id: 'paladin_holy_001',
      name: 'Holy Light',
      description: 'Deal holy damage and heal allies.',
      branch: 'holy',
      levelRequirement: 1,
      stats: { magicAttack: 15, healing: 5 },
      image: 'skills/paladin_holy_light.png',
      cost: 1
    },
    {
      id: 'paladin_holy_002',
      name: 'Divine Wrath',
      description: 'Summon divine lightning to strike enemies.',
      branch: 'holy',
      levelRequirement: 5,
      prerequisiteIds: ['paladin_holy_001'],
      stats: { magicAttack: 30 },
      effects: { burning: true },
      image: 'skills/paladin_divine_wrath.png',
      cost: 2
    },
    // Defense Branch
    {
      id: 'paladin_defense_001',
      name: 'Holy Shield',
      description: 'Increase block chance and magic defense.',
      branch: 'defense',
      levelRequirement: 1,
      stats: { defense: 10, magicDefense: 10, blockChance: 15 },
      image: 'skills/paladin_holy_shield.png',
      cost: 1
    },
    {
      id: 'paladin_defense_002',
      name: 'Divine Protection',
      description: 'Reduce all damage taken by 30%.',
      branch: 'defense',
      levelRequirement: 10,
      prerequisiteIds: ['paladin_defense_001'],
      stats: { defense: 25, magicDefense: 25, vitality: 30 },
      effects: { blockChanceBonus: 20 },
      image: 'skills/paladin_divine_protection.png',
      cost: 3
    },
    // Support Branch
    {
      id: 'paladin_support_001',
      name: 'Healing Aura',
      description: 'Heal nearby allies over time.',
      branch: 'support',
      levelRequirement: 1,
      stats: { healing: 10 },
      effects: { healing: 5 },
      image: 'skills/paladin_healing_aura.png',
      cost: 1
    },
    {
      id: 'paladin_support_002',
      name: 'Blessing',
      description: 'Increase all stats for allies.',
      branch: 'support',
      levelRequirement: 15,
      prerequisiteIds: ['paladin_support_001'],
      stats: { strength: 10, dexterity: 10, intelligence: 10, vitality: 10, wisdom: 10, agility: 10, luck: 10 },
      image: 'skills/paladin_blessing.png',
      cost: 3
    }
  ],
  // Flameblade: Fire, Combat, Speed
  flameblade: [
    // Fire Branch
    {
      id: 'flameblade_fire_001',
      name: 'Fireball',
      description: 'Launch a fireball that deals fire damage.',
      branch: 'fire',
      levelRequirement: 1,
      stats: { magicAttack: 20 },
      effects: { burning: true },
      image: 'skills/flameblade_fireball.png',
      cost: 1
    },
    {
      id: 'flameblade_fire_002',
      name: 'Flame Storm',
      description: 'Summon a storm of fire that deals damage over time.',
      branch: 'fire',
      levelRequirement: 5,
      prerequisiteIds: ['flameblade_fire_001'],
      stats: { magicAttack: 40 },
      effects: { burning: true },
      image: 'skills/flameblade_flame_storm.png',
      cost: 2
    },
    // Combat Branch
    {
      id: 'flameblade_combat_001',
      name: 'Flame Blade Strike',
      description: 'Strike with a flaming blade.',
      branch: 'combat',
      levelRequirement: 1,
      stats: { attack: 15 },
      effects: { burning: true },
      image: 'skills/flameblade_flame_strike.png',
      cost: 1
    },
    {
      id: 'flameblade_combat_002',
      name: 'Fire Dance',
      description: 'Spin and deal fire damage to nearby enemies.',
      branch: 'combat',
      levelRequirement: 10,
      prerequisiteIds: ['flameblade_combat_001'],
      stats: { attack: 30 },
      effects: { burning: true, comboMultiplier: 1.5 },
      image: 'skills/flameblade_fire_dance.png',
      cost: 3
    },
    // Speed Branch
    {
      id: 'flameblade_speed_001',
      name: 'Flame Dash',
      description: 'Dash forward with fire speed.',
      branch: 'speed',
      levelRequirement: 1,
      stats: { agility: 15 },
      effects: { movementSpeed: 20 },
      image: 'skills/flameblade_flame_dash.png',
      cost: 1
    },
    {
      id: 'flameblade_speed_002',
      name: 'Phoenix Flight',
      description: 'Fly with phoenix wings, increasing speed and dodge.',
      branch: 'speed',
      levelRequirement: 15,
      prerequisiteIds: ['flameblade_speed_001'],
      stats: { agility: 30, dodgeChance: 20 },
      effects: { movementSpeed: 30, dodgeChanceBonus: 15 },
      image: 'skills/flameblade_phoenix_flight.png',
      cost: 3
    }
  ],
  // Berserker: Rage, Combat, Survival
  berserker: [
    // Rage Branch
    {
      id: 'berserker_rage_001',
      name: 'Berserker Rage',
      description: 'Increase attack and critical chance, but reduce defense.',
      branch: 'rage',
      levelRequirement: 1,
      stats: { attack: 20, criticalChance: 10, defense: -5 },
      image: 'skills/berserker_rage.png',
      cost: 1
    },
    {
      id: 'berserker_rage_002',
      name: 'Bloodlust',
      description: 'Increase attack speed and damage as health decreases.',
      branch: 'rage',
      levelRequirement: 5,
      prerequisiteIds: ['berserker_rage_001'],
      stats: { attack: 40, attackSpeed: 15 },
      effects: { comboMultiplier: 1.5 },
      image: 'skills/berserker_bloodlust.png',
      cost: 2
    },
    // Combat Branch
    {
      id: 'berserker_combat_001',
      name: 'Cleave',
      description: 'Strike multiple enemies at once.',
      branch: 'combat',
      levelRequirement: 1,
      stats: { attack: 15 },
      image: 'skills/berserker_cleave.png',
      cost: 1
    },
    {
      id: 'berserker_combat_002',
      name: 'Whirlwind',
      description: 'Spin and deal damage to all nearby enemies.',
      branch: 'combat',
      levelRequirement: 10,
      prerequisiteIds: ['berserker_combat_001'],
      stats: { attack: 30 },
      effects: { comboMultiplier: 2 },
      image: 'skills/berserker_whirlwind.png',
      cost: 3
    },
    // Survival Branch
    {
      id: 'berserker_survival_001',
      name: 'Endurance',
      description: 'Increase health and vitality.',
      branch: 'survival',
      levelRequirement: 1,
      stats: { health: 50, vitality: 20 },
      image: 'skills/berserker_endurance.png',
      cost: 1
    },
    {
      id: 'berserker_survival_002',
      name: 'Regeneration',
      description: 'Heal over time when health is low.',
      branch: 'survival',
      levelRequirement: 15,
      prerequisiteIds: ['berserker_survival_001'],
      stats: { health: 100, vitality: 40 },
      effects: { healing: 10 },
      image: 'skills/berserker_regeneration.png',
      cost: 3
    }
  ],
  // Ranger: Archery, Traps, Stealth
  ranger: [
    // Archery Branch
    {
      id: 'ranger_archery_001',
      name: 'Precision Shot',
      description: 'Increase bow damage and critical chance.',
      branch: 'archery',
      levelRequirement: 1,
      stats: { attack: 15, criticalChance: 10, dexterity: 10 },
      image: 'skills/ranger_precision_shot.png',
      cost: 1
    },
    {
      id: 'ranger_archery_002',
      name: 'Multi Shot',
      description: 'Shoot multiple arrows at once.',
      branch: 'archery',
      levelRequirement: 5,
      prerequisiteIds: ['ranger_archery_001'],
      stats: { attack: 30 },
      effects: { comboMultiplier: 1.5 },
      image: 'skills/ranger_multi_shot.png',
      cost: 2
    },
    // Traps Branch
    {
      id: 'ranger_traps_001',
      name: 'Bear Trap',
      description: 'Place a trap that stuns enemies.',
      branch: 'traps',
      levelRequirement: 1,
      stats: {},
      effects: { stunned: true },
      image: 'skills/ranger_bear_trap.png',
      cost: 1
    },
    {
      id: 'ranger_traps_002',
      name: 'Poison Trap',
      description: 'Place a trap that poisons enemies.',
      branch: 'traps',
      levelRequirement: 10,
      prerequisiteIds: ['ranger_traps_001'],
      stats: {},
      effects: { poisoned: true },
      image: 'skills/ranger_poison_trap.png',
      cost: 3
    },
    // Stealth Branch
    {
      id: 'ranger_stealth_001',
      name: 'Shadow Step',
      description: 'Move silently and increase dodge chance.',
      branch: 'stealth',
      levelRequirement: 1,
      stats: { agility: 15, dodgeChance: 15 },
      image: 'skills/ranger_shadow_step.png',
      cost: 1
    },
    {
      id: 'ranger_stealth_002',
      name: 'Invisible Strike',
      description: 'Strike from the shadows for massive damage.',
      branch: 'stealth',
      levelRequirement: 15,
      prerequisiteIds: ['ranger_stealth_001'],
      stats: { attack: 50, criticalChance: 30 },
      effects: { comboMultiplier: 3 },
      image: 'skills/ranger_invisible_strike.png',
      cost: 3
    }
  ],
  // Monk: Martial, Spirit, Balance
  monk: [
    // Martial Branch
    {
      id: 'monk_martial_001',
      name: 'Martial Arts',
      description: 'Increase unarmed damage and attack speed.',
      branch: 'martial',
      levelRequirement: 1,
      stats: { attack: 15, attackSpeed: 10 },
      image: 'skills/monk_martial_arts.png',
      cost: 1
    },
    {
      id: 'monk_martial_002',
      name: 'Dragon Punch',
      description: 'Punch with the strength of a dragon.',
      branch: 'martial',
      levelRequirement: 5,
      prerequisiteIds: ['monk_martial_001'],
      stats: { attack: 30 },
      effects: { comboMultiplier: 2 },
      image: 'skills/monk_dragon_punch.png',
      cost: 2
    },
    // Spirit Branch
    {
      id: 'monk_spirit_001',
      name: 'Spirit Energy',
      description: 'Increase mana and magic attack.',
      branch: 'spirit',
      levelRequirement: 1,
      stats: { mana: 50, magicAttack: 15, intelligence: 10 },
      image: 'skills/monk_spirit_energy.png',
      cost: 1
    },
    {
      id: 'monk_spirit_002',
      name: 'Spirit Blast',
      description: 'Release spirit energy in a blast.',
      branch: 'spirit',
      levelRequirement: 10,
      prerequisiteIds: ['monk_spirit_001'],
      stats: { magicAttack: 30 },
      effects: { comboMultiplier: 1.5 },
      image: 'skills/monk_spirit_blast.png',
      cost: 3
    },
    // Balance Branch
    {
      id: 'monk_balance_001',
      name: 'Balance',
      description: 'Increase all stats equally.',
      branch: 'balance',
      levelRequirement: 1,
      stats: { strength: 5, dexterity: 5, intelligence: 5, vitality: 5, wisdom: 5, agility: 5, luck: 5 },
      image: 'skills/monk_balance.png',
      cost: 1
    },
    {
      id: 'monk_balance_002',
      name: 'Harmony',
      description: 'Increase healing and mana regeneration.',
      branch: 'balance',
      levelRequirement: 15,
      prerequisiteIds: ['monk_balance_001'],
      stats: { healing: 15, manaRegen: 10 },
      effects: { healing: 10, manaRegen: 5 },
      image: 'skills/monk_harmony.png',
      cost: 3
    }
  ],
  // Warlock: Dark, Curse, Summon
  warlock: [
    // Dark Branch
    {
      id: 'warlock_dark_001',
      name: 'Dark Bolt',
      description: 'Launch a dark bolt that deals dark damage.',
      branch: 'dark',
      levelRequirement: 1,
      stats: { magicAttack: 20, intelligence: 10 },
      image: 'skills/warlock_dark_bolt.png',
      cost: 1
    },
    {
      id: 'warlock_dark_002',
      name: 'Dark Storm',
      description: 'Summon a storm of darkness.',
      branch: 'dark',
      levelRequirement: 5,
      prerequisiteIds: ['warlock_dark_001'],
      stats: { magicAttack: 40 },
      effects: { poisoned: true },
      image: 'skills/warlock_dark_storm.png',
      cost: 2
    },
    // Curse Branch
    {
      id: 'warlock_curse_001',
      name: 'Curse of Weakness',
      description: 'Reduce enemy attack and defense.',
      branch: 'curse',
      levelRequirement: 1,
      stats: {},
      effects: { poisoned: true },
      image: 'skills/warlock_curse_weakness.png',
      cost: 1
    },
    {
      id: 'warlock_curse_002',
      name: 'Curse of Death',
      description: 'Deal damage over time and reduce health.',
      branch: 'curse',
      levelRequirement: 10,
      prerequisiteIds: ['warlock_curse_001'],
      stats: { magicAttack: 30 },
      effects: { poisoned: true, healing: -5 },
      image: 'skills/warlock_curse_death.png',
      cost: 3
    },
    // Summon Branch
    {
      id: 'warlock_summon_001',
      name: 'Summon Imp',
      description: 'Summon an imp to fight for you.',
      branch: 'summon',
      levelRequirement: 1,
      stats: { attack: 10 },
      image: 'skills/warlock_summon_imp.png',
      cost: 1
    },
    {
      id: 'warlock_summon_002',
      name: 'Summon Demon',
      description: 'Summon a powerful demon.',
      branch: 'summon',
      levelRequirement: 15,
      prerequisiteIds: ['warlock_summon_001'],
      stats: { attack: 50, magicAttack: 50 },
      effects: { comboMultiplier: 2 },
      image: 'skills/warlock_summon_demon.png',
      cost: 3
    }
  ],
  // Druid: Nature, Beast, Healing
  druid: [
    // Nature Branch
    {
      id: 'druid_nature_001',
      name: 'Nature Bolt',
      description: 'Launch a nature bolt that deals nature damage.',
      branch: 'nature',
      levelRequirement: 1,
      stats: { magicAttack: 15, wisdom: 10 },
      image: 'skills/druid_nature_bolt.png',
      cost: 1
    },
    {
      id: 'druid_nature_002',
      name: 'Nature Storm',
      description: 'Summon a storm of nature.',
      branch: 'nature',
      levelRequirement: 5,
      prerequisiteIds: ['druid_nature_001'],
      stats: { magicAttack: 30 },
      effects: { poisoned: true },
      image: 'skills/druid_nature_storm.png',
      cost: 2
    },
    // Beast Branch
    {
      id: 'druid_beast_001',
      name: 'Beast Form',
      description: 'Transform into a beast, increasing attack and defense.',
      branch: 'beast',
      levelRequirement: 1,
      stats: { attack: 20, defense: 15, vitality: 15 },
      image: 'skills/druid_beast_form.png',
      cost: 1
    },
    {
      id: 'druid_beast_002',
      name: 'Beast Roar',
      description: 'Roar to increase attack speed and movement speed.',
      branch: 'beast',
      levelRequirement: 10,
      prerequisiteIds: ['druid_beast_001'],
      stats: { attack: 30, attackSpeed: 15, movementSpeed: 15 },
      effects: { comboMultiplier: 1.5 },
      image: 'skills/druid_beast_roar.png',
      cost: 3
    },
    // Healing Branch
    {
      id: 'druid_healing_001',
      name: 'Nature Healing',
      description: 'Heal allies over time.',
      branch: 'healing',
      levelRequirement: 1,
      stats: { healing: 10, wisdom: 10 },
      effects: { healing: 5 },
      image: 'skills/druid_nature_healing.png',
      cost: 1
    },
    {
      id: 'druid_healing_002',
      name: 'Life Bloom',
      description: 'Heal all allies and increase health regeneration.',
      branch: 'healing',
      levelRequirement: 15,
      prerequisiteIds: ['druid_healing_001'],
      stats: { healing: 20, vitality: 20 },
      effects: { healing: 10, manaRegen: 5 },
      image: 'skills/druid_life_bloom.png',
      cost: 3
    }
  ],
  // Rogue: Stealth, Dagger, Poison
  rogue: [
    // Stealth Branch
    {
      id: 'rogue_stealth_001',
      name: 'Shadow Walk',
      description: 'Move silently and increase dodge chance.',
      branch: 'stealth',
      levelRequirement: 1,
      stats: { agility: 15, dodgeChance: 15 },
      image: 'skills/rogue_shadow_walk.png',
      cost: 1
    },
    {
      id: 'rogue_stealth_002',
      name: 'Invisible Strike',
      description: 'Strike from the shadows for massive damage.',
      branch: 'stealth',
      levelRequirement: 5,
      prerequisiteIds: ['rogue_stealth_001'],
      stats: { attack: 40, criticalChance: 30 },
      effects: { comboMultiplier: 3 },
      image: 'skills/rogue_invisible_strike.png',
      cost: 2
    },
    // Dagger Branch
    {
      id: 'rogue_dagger_001',
      name: 'Dagger Mastery',
      description: 'Increase dagger damage and critical chance.',
      branch: 'dagger',
      levelRequirement: 1,
      stats: { attack: 15, criticalChance: 10, dexterity: 10 },
      image: 'skills/rogue_dagger_mastery.png',
      cost: 1
    },
    {
      id: 'rogue_dagger_002',
      name: 'Twin Strike',
      description: 'Strike twice with daggers.',
      branch: 'dagger',
      levelRequirement: 10,
      prerequisiteIds: ['rogue_dagger_001'],
      stats: { attack: 30 },
      effects: { comboMultiplier: 2 },
      image: 'skills/rogue_twin_strike.png',
      cost: 3
    },
    // Poison Branch
    {
      id: 'rogue_poison_001',
      name: 'Poison Blade',
      description: 'Coat dagger in poison.',
      branch: 'poison',
      levelRequirement: 1,
      stats: {},
      effects: { poisoned: true },
      image: 'skills/rogue_poison_blade.png',
      cost: 1
    },
    {
      id: 'rogue_poison_002',
      name: 'Toxic Cloud',
      description: 'Release a cloud of poison.',
      branch: 'poison',
      levelRequirement: 15,
      prerequisiteIds: ['rogue_poison_001'],
      stats: {},
      effects: { poisoned: true },
      image: 'skills/rogue_toxic_cloud.png',
      cost: 3
    }
  ],
  // Pyromancer: Fire, Magic, Combustion
  pyromancer: [
    // Fire Branch
    {
      id: 'pyromancer_fire_001',
      name: 'Fireball',
      description: 'Launch a fireball that deals fire damage.',
      branch: 'fire',
      levelRequirement: 1,
      stats: { magicAttack: 25, intelligence: 15 },
      effects: { burning: true },
      image: 'skills/pyromancer_fireball.png',
      cost: 1
    },
    {
      id: 'pyromancer_fire_002',
      name: 'Fire Storm',
      description: 'Summon a storm of fire.',
      branch: 'fire',
      levelRequirement: 5,
      prerequisiteIds: ['pyromancer_fire_001'],
      stats: { magicAttack: 50 },
      effects: { burning: true },
      image: 'skills/pyromancer_fire_storm.png',
      cost: 2
    },
    // Magic Branch
    {
      id: 'pyromancer_magic_001',
      name: 'Magic Mastery',
      description: 'Increase magic attack and mana.',
      branch: 'magic',
      levelRequirement: 1,
      stats: { magicAttack: 20, mana: 50, intelligence: 15 },
      image: 'skills/pyromancer_magic_mastery.png',
      cost: 1
    },
    {
      id: 'pyromancer_magic_002',
      name: 'Arcane Blast',
      description: 'Release an arcane blast that deals massive damage.',
      branch: 'magic',
      levelRequirement: 10,
      prerequisiteIds: ['pyromancer_magic_001'],
      stats: { magicAttack: 50 },
      effects: { comboMultiplier: 2 },
      image: 'skills/pyromancer_arcane_blast.png',
      cost: 3
    },
    // Combustion Branch
    {
      id: 'pyromancer_combustion_001',
      name: 'Combustion',
      description: 'Increase fire damage and burning effect.',
      branch: 'combustion',
      levelRequirement: 1,
      stats: {},
      effects: { burning: true },
      image: 'skills/pyromancer_combustion.png',
      cost: 1
    },
    {
      id: 'pyromancer_combustion_002',
      name: 'Inferno',
      description: 'Release an inferno that deals massive fire damage.',
      branch: 'combustion',
      levelRequirement: 15,
      prerequisiteIds: ['pyromancer_combustion_001'],
      stats: { magicAttack: 80 },
      effects: { burning: true, comboMultiplier: 3 },
      image: 'skills/pyromancer_inferno.png',
      cost: 3
    }
  ],
  // Class Selection Scene will load the appropriate tree based on classId
  // Other classes (Knight, Paladin, Flameblade, Berserker, Ranger, Monk, Warlock, Druid, Rogue, Pyromancer) follow similar patterns
  // The above examples show the structure for all 10 classes with 3 branches each
};

// Skill Tree Management System
export class SkillTreeManager {
  private unlockedSkills: Set<string> = new Set();
  private skillPoints: number = 0;

  constructor(initialPoints: number = 0) {
    this.skillPoints = initialPoints;
  }

  unlockSkill(skillId: string, classId: string): boolean {
    const tree = SkillTrees[classId];
    if (!tree) return false;

    const skill = tree.find(s => s.id === skillId);
    if (!skill) return false;

    // Check prerequisites
    if (skill.prerequisiteIds) {
      for (const prereqId of skill.prerequisiteIds) {
        if (!this.unlockedSkills.has(prereqId)) {
          return false; // Prerequisites not met
        }
      }
    }

    // Check skill points
    if (this.skillPoints < skill.cost) {
      return false; // Not enough skill points
    }

    // Check level requirement
    // In a real game, we'd check player level here

    // Unlock skill
    this.unlockedSkills.add(skillId);
    this.skillPoints -= skill.cost;
    return true;
  }

  getUnlockedSkills(): string[] {
    return Array.from(this.unlockedSkills);
  }

  getSkillPoints(): number {
    return this.skillPoints;
  }

  addSkillPoints(points: number) {
    this.skillPoints += points;
  }

  getSkillTree(classId: string): SkillNode[] {
    return SkillTrees[classId] || [];
  }
}
