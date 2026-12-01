import Phaser from 'phaser'
import { PyromancerClass } from '../../data/classes/pyromancer'

export class Pyromancer extends Phaser.Physics.Arcade.Sprite {
  private flame: number = PyromancerClass.attributes.maxResources;
  private lastAttackTime: number = 0;
  private consecutiveAttacks: number = 0;
  private cooldowns: Map<string, number> = new Map();
  private statusEffects: Map<string, number> = new Map();

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'player_pyromancer')
    scene.add.existing(this)
    scene.physics.add.existing(this)
    
    this.setCollideWorldBounds(true)
    this.setDepth(10)
    
    this.createAnimations()
  }

  private createAnimations() {
    this.scene.anims.create({
      key: 'pyromancer_idle',
      frames: [{ key: 'player_pyromancer' }],
      frameRate: 4,
      repeat: -1
    })
    this.scene.anims.create({
      key: 'pyromancer_walk',
      frames: [{ key: 'player_pyromancer' }],
      frameRate: 10,
      repeat: -1
    })
    this.scene.anims.create({
      key: 'pyromancer_attack',
      frames: [{ key: 'player_pyromancer' }],
      frameRate: 15,
      repeat: 0
    })
  }

  update(time: number, delta: number) {
    if (this.body!.velocity.x !== 0 || this.body!.velocity.y !== 0) {
      this.anims.play('pyromancer_walk', true)
    } else {
      this.anims.play('pyromancer_idle', true)
    }

    // Resource regeneration (Flame)
    if (this.flame < PyromancerClass.attributes.maxResources) {
      this.flame += 0.08 * (delta / 16)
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
    if (this.flame < cost) return false
    return true
  }

  private setCooldown(abilityId: string, ms: number) {
    this.cooldowns.set(abilityId, Date.now() + ms)
  }

  // Ability: Fireball (Attack Key J)
  fireball() {
    const ability = PyromancerClass.abilities[0]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.flame -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    const angle = this.rotation || 0
    // Directional Fireball Projectile
    const ball = this.scene.physics.add.sprite(this.x, this.y, 'bone_blade') // Placeholder
    ball.setVelocity(Math.cos(angle) * 900, Math.sin(angle) * 900)
    
    this.scene.time.addEvent({
      delay: 2000,
      callback: () => ball.destroy(),
      callbackScope: this
    })
    
    this.anims.play('pyromancer_attack', true)
    
    this.lastAttackTime = Date.now()
    this.consecutiveAttacks++
    
    // Flame regeneration bonus on combo
    if (this.consecutiveAttacks >= 3) {
      this.flame = Math.min(PyromancerClass.attributes.maxResources, this.flame + 5)
    }
  }

  // Ability: Flame Nova (Skill 1)
  flameNova() {
    const ability = PyromancerClass.abilities[1]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.flame -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Directional Wave of Fire
    const angle = this.rotation || 0
    // Spawn wave in direction
    
    this.anims.play('pyromancer_attack', true)
  }

  // Ability: Burn Aura (Skill 2)
  burnAura() {
    const ability = PyromancerClass.abilities[2]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.flame -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Area burn logic for 5s
    this.scene.time.addEvent({
      delay: 5000,
      callback: () => { /* remove aura */ },
      callbackScope: this
    })
    
    this.anims.play('pyromancer_attack', true)
  }

  // Ability: Fire Storm (Skill 3)
  fireStorm() {
    const ability = PyromancerClass.abilities[3]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.flame -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Directional Rain of Fire
    const angle = this.rotation || 0
    // Spawn fire projectiles in direction
    
    this.anims.play('pyromancer_attack', true)
  }

  // Ability: Ignite (Skill 4)
  ignite() {
    const ability = PyromancerClass.abilities[4]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.flame -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Increase damage/burn for 5s
    this.scene.time.addEvent({
      delay: 5000,
      callback: () => { /* restore stats */ },
      callbackScope: this
    })
    
    this.anims.play('pyromancer_attack', true)
  }

  // Ability: Inferno Blast (Ultimate R)
  infernoBlast() {
    const ability = PyromancerClass.abilities[5]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.flame -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Massive explosion in 8 directions
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4
      // Spawn fire explosions
    }
    
    this.anims.play('pyromancer_attack', true)
  }

  // Pyromancer dodge logic (already in GameScene)
  
  // Status Effect Application
  applyStatusEffect(effect: string, durationMs: number) {
    const currentExpiry = this.statusEffects.get(effect) || 0
    this.statusEffects.set(effect, Math.max(currentExpiry, Date.now() + durationMs))
    
    // Handle effect logic (e.g., Burning increases Flame regen)
  }
}
