import Phaser from 'phaser'
import { KnightClass } from '../../data/classes/knight'

export class Knight extends Phaser.Physics.Arcade.Sprite {
  private stamina: number = KnightClass.attributes.maxResources;
  private isBlocking: boolean = false;
  private lastAttackTime: number = 0;
  private consecutiveAttacks: number = 0;
  private cooldowns: Map<string, number> = new Map();
  private statusEffects: Map<string, number> = new Map(); // e.g., 'Burning': 5000ms

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'player_knight')
    scene.add.existing(this)
    scene.physics.add.existing(this)
    
    this.setCollideWorldBounds(true)
    this.setDepth(10)
    
    // Initialize animations (placeholders)
    this.createAnimations()
  }

  private createAnimations() {
    // Placeholder: In production, load from src/assets/animations/knight/
    this.scene.anims.create({
      key: 'knight_idle',
      frames: [{ key: 'player_knight' }],
      frameRate: 4,
      repeat: -1
    })
    this.scene.anims.create({
      key: 'knight_walk',
      frames: [{ key: 'player_knight' }],
      frameRate: 8,
      repeat: -1
    })
    this.scene.anims.create({
      key: 'knight_attack',
      frames: [{ key: 'player_knight' }],
      frameRate: 12,
      repeat: 0
    })
    this.scene.anims.create({
      key: 'knight_block',
      frames: [{ key: 'player_knight' }],
      frameRate: 4,
      repeat: -1
    })
  }

  update(time: number, delta: number) {
    // Movement logic handled in GameScene, but character-specific logic here
    if (this.body.velocity.x !== 0 || this.body.velocity.y !== 0) {
      this.anims.play('knight_walk', true)
    } else {
      if (this.isBlocking) {
        this.anims.play('knight_block', true)
      } else {
        this.anims.play('knight_idle', true)
      }
    }

    // Resource regeneration (Stamina)
    if (this.stamina < KnightClass.attributes.maxResources) {
      this.stamina += 0.05 * (delta / 16)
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
        // Remove effect logic (e.g., stop burning)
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
    if (this.stamina < cost) return false
    return true
  }

  private setCooldown(abilityId: string, ms: number) {
    this.cooldowns.set(abilityId, Date.now() + ms)
  }

  // Ability: Bone Sword Rush (Skill 1)
  boneSwordRush() {
    const ability = KnightClass.abilities[0]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.stamina -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Directional Charge Logic
    const angle = this.rotation || 0
    const speed = 600
    this.body.velocity.x = Math.cos(angle) * speed
    this.body.velocity.y = Math.sin(angle) * speed
    
    this.scene.time.addEvent({
      delay: 300,
      callback: () => {
        this.body.velocity.set(0, 0)
        // Knockback enemies in range
      },
      callbackScope: this
    })
    
    this.anims.play('knight_attack', true)
    
    // Projectile: Bone Blade (Optional combo trigger)
    if (this.consecutiveAttacks >= 3) {
       // Trigger extra damage or projectile
    }
  }

  // Ability: Crescent Slash (Attack Key J)
  crescentSlash() {
    const ability = KnightClass.abilities[1]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.stamina -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    this.lastAttackTime = Date.now()
    this.consecutiveAttacks++
    
    // Directional Sweep Logic
    const sweepAngle = this.rotation || 0
    // Hit detection in sweepAngle +/- 45 degrees
    
    const damageMultiplier = 1 + (Math.min(this.consecutiveAttacks, 5) * 0.05)
    // Apply damageMultiplier to hit detection
    
    this.anims.play('knight_attack', true)
    
    // Combo reset logic handled in update
  }

  // Ability: Bone Blade Throw (Skill 2)
  boneBladeThrow() {
    const ability = KnightClass.abilities[2]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.stamina -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Projectile Logic
    const blade = this.scene.physics.add.sprite(this.x, this.y, 'bone_blade')
    const angle = this.rotation || 0
    const projectileSpeed = 800
    blade.setVelocity(Math.cos(angle) * projectileSpeed, Math.sin(angle) * projectileSpeed)
    
    // Collision logic
    this.scene.time.addEvent({
      delay: 2000,
      callback: () => blade.destroy(),
      callbackScope: this
    })
    
    this.anims.play('knight_attack', true)
  }

  // Ability: Iron Resolve (Skill 3)
  ironResolve() {
    const ability = KnightClass.abilities[3]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.stamina -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Increase defense temporarily & Block auto-trigger
    const originalDefense = KnightClass.attributes.physicalDefense
    const boost = originalDefense * 0.5
    // Mocking defense boost
    
    this.scene.time.addEvent({
      delay: 5000,
      callback: () => { /* restore defense */ },
      callbackScope: this
    })
    
    this.anims.play('knight_block', true)
    this.isBlocking = true
    this.scene.time.addEvent({
      delay: 5000,
      callback: () => { this.isBlocking = false },
      callbackScope: this
    })
  }

  // Ability: Retaliation (Skill 4)
  retaliation() {
    const ability = KnightClass.abilities[4]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.stamina -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Counterattack logic: If blocked within last 500ms, deal 2x damage
    // This is a state-based check in GameScene collision
    
    this.anims.play('knight_attack', true)
  }

  // Ability: Final Reckoning (Ultimate R)
  finalReckoning() {
    const ability = KnightClass.abilities[5]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.stamina -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Devastating sequence: Multi-directional attacks
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4
      // Spawn hitboxes at angles
    }
    
    this.anims.play('knight_attack', true)
  }

  block() {
    if (this.stamina >= 10) { // Block cost
      this.isBlocking = true
      this.stamina -= 10
      this.anims.play('knight_block', true)
    }
  }

  unblock() {
    this.isBlocking = false
    this.anims.play('knight_idle', true)
  }

  // Status Effect Application
  applyStatusEffect(effect: string, durationMs: number) {
    const currentExpiry = this.statusEffects.get(effect) || 0
    this.statusEffects.set(effect, Math.max(currentExpiry, Date.now() + durationMs))
    
    // Handle effect logic (e.g., Burning reduces stamina regen)
    if (effect === 'Burning') {
       // Visual effect
    }
  }
}
