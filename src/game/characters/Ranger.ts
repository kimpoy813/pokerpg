import Phaser from 'phaser'
import { RangerClass } from '../../data/classes/ranger'

export class Ranger extends Phaser.Physics.Arcade.Sprite {
  private focus: number = RangerClass.attributes.maxResources;
  private lastAttackTime: number = 0;
  private consecutiveAttacks: number = 0;
  private cooldowns: Map<string, number> = new Map();
  private statusEffects: Map<string, number> = new Map();

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'player_ranger')
    scene.add.existing(this)
    scene.physics.add.existing(this)
    
    this.setCollideWorldBounds(true)
    this.setDepth(10)
    
    this.createAnimations()
  }

  private createAnimations() {
    this.scene.anims.create({
      key: 'ranger_idle',
      frames: [{ key: 'player_ranger' }],
      frameRate: 4,
      repeat: -1
    })
    this.scene.anims.create({
      key: 'ranger_walk',
      frames: [{ key: 'player_ranger' }],
      frameRate: 8,
      repeat: -1
    })
    this.scene.anims.create({
      key: 'ranger_attack',
      frames: [{ key: 'player_ranger' }],
      frameRate: 12,
      repeat: 0
    })
  }

  update(time: number, delta: number) {
    if (this.body!.velocity.x !== 0 || this.body!.velocity.y !== 0) {
      this.anims.play('ranger_walk', true)
    } else {
      this.anims.play('ranger_idle', true)
    }

    // Resource regeneration (Focus)
    if (this.focus < RangerClass.attributes.maxResources) {
      this.focus += 0.05 * (delta / 16)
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
    if (this.focus < cost) return false
    return true
  }

  private setCooldown(abilityId: string, ms: number) {
    this.cooldowns.set(abilityId, Date.now() + ms)
  }

  // Ability: Piercing Shot (Attack Key J)
  piercingShot() {
    const ability = RangerClass.abilities[0]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.focus -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    const angle = this.rotation || 0
    // Directional Arrow Projectile
    const arrow = this.scene.physics.add.sprite(this.x, this.y, 'bone_blade') // Placeholder
    arrow.setVelocity(Math.cos(angle) * 1000, Math.sin(angle) * 1000)
    
    this.scene.time.addEvent({
      delay: 2000,
      callback: () => arrow.destroy(),
      callbackScope: this
    })
    
    this.anims.play('ranger_attack', true)
    
    this.lastAttackTime = Date.now()
    this.consecutiveAttacks++
  }

  // Ability: Leaf Arrow (Skill 1)
  leafArrow() {
    const ability = RangerClass.abilities[1]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.focus -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    const angle = this.rotation || 0
    // Directional Nature Projectile + Poison effect
    const leaf = this.scene.physics.add.sprite(this.x, this.y, 'bone_blade') // Placeholder
    leaf.setVelocity(Math.cos(angle) * 800, Math.sin(angle) * 800)
    
    this.scene.time.addEvent({
      delay: 2000,
      callback: () => leaf.destroy(),
      callbackScope: this
    })
    
    this.anims.play('ranger_attack', true)
  }

  // Ability: Arrow Rain (Skill 2)
  arrowRain() {
    const ability = RangerClass.abilities[2]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.focus -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Area bombardment logic (Directional spread)
    const angle = this.rotation || 0
    for (let i = -2; i <= 2; i++) {
      const spreadAngle = angle + (i * 0.1)
      // Spawn arrows
    }
    
    this.anims.play('ranger_attack', true)
  }

  // Ability: Leaf Dagger (Skill 3)
  leafDagger() {
    const ability = RangerClass.abilities[3]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.focus -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Close-range directional strike
    const angle = this.rotation || 0
    // Hit detection
    
    this.anims.play('ranger_attack', true)
    
    this.lastAttackTime = Date.now()
    this.consecutiveAttacks++
  }

  // Ability: Forest Camouflage (Skill 4)
  forestCamouflage() {
    const ability = RangerClass.abilities[4]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.focus -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Stealth logic for 5s
    this.scene.time.addEvent({
      delay: 5000,
      callback: () => { /* restore visibility */ },
      callbackScope: this
    })
    
    this.anims.play('ranger_attack', true)
  }

  // Ability: Nature's Execution (Ultimate R)
  naturesExecution() {
    const ability = RangerClass.abilities[5]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.focus -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Enchanted arrow barrage in 8 directions
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4
      // Spawn arrows
    }
    
    this.anims.play('ranger_attack', true)
  }

  // Ranger dodge logic (already in GameScene)
  
  // Status Effect Application
  applyStatusEffect(effect: string, durationMs: number) {
    const currentExpiry = this.statusEffects.get(effect) || 0
    this.statusEffects.set(effect, Math.max(currentExpiry, Date.now() + durationMs))
    
    // Handle effect logic (e.g., Poisoned increases Focus regen)
  }
}
