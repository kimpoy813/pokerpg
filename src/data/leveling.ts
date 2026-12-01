// Leveling System Definitions (Max 100, milestones at 5, 10, 20, 40, 60, 80, 100)
export interface LevelMilestone {
  level: number;
  description: string;
  rewards: {
    skillPoints: number;
    attributePoints: number;
    gold?: number;
    items?: string[];
  };
}

export const LevelMilestones: LevelMilestone[] = [
  {
    level: 5,
    description: 'Novice Adventurer',
    rewards: { skillPoints: 2, attributePoints: 5, gold: 100 }
  },
  {
    level: 10,
    description: 'Experienced Adventurer',
    rewards: { skillPoints: 3, attributePoints: 10, gold: 500 }
  },
  {
    level: 20,
    description: 'Master Adventurer',
    rewards: { skillPoints: 5, attributePoints: 20, gold: 2000 }
  },
  {
    level: 40,
    description: 'Legendary Hero',
    rewards: { skillPoints: 8, attributePoints: 30, gold: 5000 }
  },
  {
    level: 60,
    description: 'Mythic Champion',
    rewards: { skillPoints: 10, attributePoints: 40, gold: 10000 }
  },
  {
    level: 80,
    description: 'Ancient Guardian',
    rewards: { skillPoints: 15, attributePoints: 50, gold: 20000 }
  },
  {
    level: 100,
    description: 'Supreme Ruler',
    rewards: { skillPoints: 20, attributePoints: 60, gold: 50000 }
  }
];

// Leveling System Manager
export class LevelingManager {
  private currentLevel: number = 1;
  private experience: number = 0;
  private experienceToNextLevel: number = 100; // Base XP for level 2
  private attributePoints: number = 0;
  private skillPoints: number = 0;

  constructor(initialLevel: number = 1, initialExperience: number = 0) {
    this.currentLevel = initialLevel;
    this.experience = initialExperience;
    this.calculateExperienceToNextLevel();
  }

  addExperience(amount: number): boolean {
    this.experience += amount;
    let leveledUp = false;

    // Check for level up
    while (this.experience >= this.experienceToNextLevel && this.currentLevel < 100) {
      this.experience -= this.experienceToNextLevel;
      this.currentLevel++;
      this.calculateExperienceToNextLevel();
      leveledUp = true;

      // Check for milestone rewards
      const milestone = LevelMilestones.find(m => m.level === this.currentLevel);
      if (milestone) {
        this.skillPoints += milestone.rewards.skillPoints;
        this.attributePoints += milestone.rewards.attributePoints;
        // In a real game, we'd also add gold and items to inventory
        console.log(`Level Up! Milestone reached: ${milestone.description}`);
      }
    }

    return leveledUp;
  }

  private calculateExperienceToNextLevel() {
    // Exponential growth: base 100, +50 per level
    this.experienceToNextLevel = 100 + (this.currentLevel * 50);
  }

  getCurrentLevel(): number {
    return this.currentLevel;
  }

  getExperience(): number {
    return this.experience;
  }

  getExperienceToNextLevel(): number {
    return this.experienceToNextLevel;
  }

  getAttributePoints(): number {
    return this.attributePoints;
  }

  getSkillPoints(): number {
    return this.skillPoints;
  }

  spendAttributePoints(points: number): boolean {
    if (points <= this.attributePoints) {
      this.attributePoints -= points;
      return true;
    }
    return false;
  }

  spendSkillPoints(points: number): boolean {
    if (points <= this.skillPoints) {
      this.skillPoints -= points;
      return true;
    }
    return false;
  }

  // Get current progress to next level
  getProgress(): number {
    return (this.experience / this.experienceToNextLevel) * 100;
  }
}

// Attribute System (Strength, Dexterity, Intelligence, Vitality, Wisdom, Agility, Luck + Secondary)
export interface Attributes {
  strength: number;
  dexterity: number;
  intelligence: number;
  vitality: number;
  wisdom: number;
  agility: number;
  luck: number;
  attack: number; // Secondary
  defense: number; // Secondary
  magicAttack: number; // Secondary
  magicDefense: number; // Secondary
  criticalChance: number; // Secondary
  dodgeChance: number; // Secondary
  blockChance: number; // Secondary
  health: number; // Secondary
  mana: number; // Secondary
}

export class AttributeManager {
  private attributes: Attributes;

  constructor(baseAttributes: Partial<Attributes> = {}) {
    this.attributes = {
      strength: baseAttributes.strength || 10,
      dexterity: baseAttributes.dexterity || 10,
      intelligence: baseAttributes.intelligence || 10,
      vitality: baseAttributes.vitality || 10,
      wisdom: baseAttributes.wisdom || 10,
      agility: baseAttributes.agility || 10,
      luck: baseAttributes.luck || 10,
      attack: baseAttributes.attack || 0,
      defense: baseAttributes.defense || 0,
      magicAttack: baseAttributes.magicAttack || 0,
      magicDefense: baseAttributes.magicDefense || 0,
      criticalChance: baseAttributes.criticalChance || 0,
      dodgeChance: baseAttributes.dodgeChance || 0,
      blockChance: baseAttributes.blockChance || 0,
      health: baseAttributes.health || 100,
      mana: baseAttributes.mana || 50
    };
  }

  // Allocate attribute points
  allocatePoints(attribute: keyof Attributes, points: number): boolean {
    if (points <= 0) return false;
    
    // In a real game, we'd check available attribute points from LevelingManager
    
    // Increase attribute
    this.attributes[attribute] += points;
    
    // Update secondary attributes based on primary attributes
    this.updateSecondaryAttributes();
    
    return true;
  }

  private updateSecondaryAttributes() {
    // Example calculations (can be customized per class)
    this.attributes.attack = this.attributes.strength * 2 + this.attributes.dexterity;
    this.attributes.defense = this.attributes.vitality * 2 + this.attributes.strength;
    this.attributes.magicAttack = this.attributes.intelligence * 2 + this.attributes.wisdom;
    this.attributes.magicDefense = this.attributes.wisdom * 2 + this.attributes.intelligence;
    this.attributes.criticalChance = this.attributes.luck * 0.5 + this.attributes.dexterity * 0.2;
    this.attributes.dodgeChance = this.attributes.agility * 0.5 + this.attributes.luck * 0.2;
    this.attributes.blockChance = this.attributes.strength * 0.3 + this.attributes.vitality * 0.2;
    this.attributes.health = this.attributes.vitality * 10 + 100;
    this.attributes.mana = this.attributes.intelligence * 5 + this.attributes.wisdom * 5 + 50;
  }

  getAttributes(): Attributes {
    return { ...this.attributes };
  }
}
