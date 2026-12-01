import Phaser from 'phaser'
import { RogueClass } from '../../data/classes/rogue'

export class Rogue extends Phaser.Physics.Arcade.Sprite {
  private energy: number = RogueClass.attributes.maxResources;
  private lastAttackTime: number = 0;
  private consecutiveAttacks: number = 0;
  private cooldowns: Map<string, number> = new Map();
  private statusEffects: Map<string, number> = new Map();

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'player_rogue')
    scene.add.existing(this)
    scene.physics.add.existing(this)
    
    this.setCollideWorldBounds(true)
    this.setDepth(10)
    
    this.createAnimations()
  }

  private createAnimations() {
    this.scene.anims.create({
      key: 'rogue_idle',
      frames: [{ key: 'player_rogue' }],
      frameRate: 4,
      repeat: -1
    })
    this.scene.anims.create({
      key: 'rogue_walk',
      frames: [{ key: 'player_rogue' }],
      frameRate: 10,
      repeat: -1
    })
    this.scene.anims.create({
      key: 'rogue_attack',
      frames: [{ key: 'player_rogue' }],
      frameRate: 15,
      repeat: 0
    })
  }

  update(time: number, delta: number) {
    if (this.body!.velocity.x !== 0 || this.body!.velocity.y !== 0) {
      this.anims.play('rogue_walk', true)
    } else {
      this.anims.play('rogue_idle', true)
    }

    // Resource regeneration (Energy)
    if (this.energy < RogueClass.attributes.maxResources) {
      this.energy += 0.07 * (delta / 16)
    }

    // Update Cooldowns
    this.cooldowns.forEach((expiry, abilityId) => {
      if (time > expiry) {
        this.cooldowns.delete(abilityId)
      }
    })

    // Update Status Effects
    this.statusEffects.forEach((expiry, effect) => {
      if (time > expiry) {
        this.statusEffects.delete(effect)
      }
    })

    // Combo Decay
    if (time - this.lastAttackTime > 2000) {
      this.consecutiveAttacks = 0
    }
  }

  private canUseAbility(abilityId: string, cost: number): boolean {
    const expiry = this.cooldowns.get(abilityId)
    if (expiry && expiry > Date.now()) return false
    if (this.energy < cost) return false
    return true
  }

  private setCooldown(abilityId: string, ms: number) {
    this.cooldowns.set(abilityId, Date.now() + ms)
  }

  // Ability: Poison Jab (Attack Key J)
  poisonJab() {
    const ability = RogueClass.abilities[0]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.energy -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    const angle = this.rotation || 0
    // Directional Venom Strike
    // Hit detection + Poison status effect
    
    this.anims.play('rogue_attack', true)
    
    this.lastAttackTime = Date.now()
    this.consecutiveAttacks++
    
    // Energy regeneration bonus on combo
    if (this.consecutiveAttacks >= 3) {
      this.energy = Math.min(RogueClass.attributes.maxResources, this.energy + 5)
    }
  }

  // Ability: Backstab (Skill 1)
  backstab() {
    const ability = RogueClass.abilities[1]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.energy -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    const angle = this.rotation || 0
    // Directional Strike from behind (logic handled in collision)
    // Increased damage multiplier
    
    this.anims.play('rogue_attack', true)
  }

  // Ability: Smoke Bomb (Skill 2)
  smokeBomb() {
    const ability = RogueClass.abilities[2]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.energy -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Directional Escape/Smoke
    const angle = this.rotation || 0
    const smokeDist = 100
    this.x += Math.cos(angle) * smokeDist
    this.y += Math.sin(angle) * smokeDist
    
    // Stealth/Invisibility for 3s
    this.scene.time.addEvent({
      delay: 3000,
      callback: () => { /* restore visibility */ },
      callbackScope: this
    })
    
    this.anims.play('rogue_attack', true)
  }

  // Ability: Explosive Trap (Skill 3)
  explosiveTrap() {
    const ability = RogueClass.abilities[3]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.energy -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Directional Trap placement
    const angle = this.rotation || 0
    const trapDist = 50
    // Spawn trap at (x + cos*dist, y + sin*dist)
    
    this.anims.play('rogue_attack', true)
  }

  // Ability: Shadow Dash (Skill 4)
  shadowDash() {
    const ability = RogueClass.abilities[4]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.energy -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Directional Rapid Dash
    const angle = this.rotation || 0
    const dashSpeed = 1000
    this.body!.velocity.x = Math.cos(angle) * dashSpeed
    this.body!.velocity.y = Math.sin(angle) * dashSpeed
    
    this.scene.time.addEvent({
      delay: 200,
      callback: () => { this.body!.velocity.set(0, 0) },
      callbackScope: this
    })
    
    this.anims.play('rogue_attack', true)
  }

  // Ability: Venomous Execution (Ultimate R)
  venomousExecution() {
    const ability = RogueClass.abilities[5]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.energy -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Poisoned strikes in 8 directions
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4
      // Spawn hitboxes/projectiles
    }
    
    this.anims.play('rogue_attack', true)
  }

  // Rogue dodge logic (already in GameScene)
  // Rogue parry/counter logic (handled in GameScene collision if Energy > cost)
  
  // Status Effect Application
  applyStatusEffect(effect: string, durationMs: number) {
    const currentExpiry = this.statusEffects.get(effect) || 0
    this.statusEffects.set(effect, Math.max(currentExpiry, Date.now() + durationMs))
    
    // Handle effect logic (e.g., Poisoned increases Energy regen)
  }
}
