import Phaser from 'phaser'
import { DruidClass } from '../../data/classes/druid'

export class Druid extends Phaser.Physics.Arcade.Sprite {
  private mana: number = DruidClass.attributes.maxResources;
  private lastAttackTime: number = 0;
  private consecutiveAttacks: number = 0;
  private cooldowns: Map<string, number> = new Map();
  private statusEffects: Map<string, number> = new Map();

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'player_druid')
    scene.add.existing(this)
    scene.physics.add.existing(this)
    
    this.setCollideWorldBounds(true)
    this.setDepth(10)
    
    this.createAnimations()
  }

  private createAnimations() {
    this.scene.anims.create({
      key: 'druid_idle',
      frames: [{ key: 'player_druid' }],
      frameRate: 4,
      repeat: -1
    })
    this.scene.anims.create({
      key: 'druid_walk',
      frames: [{ key: 'player_druid' }],
      frameRate: 8,
      repeat: -1
    })
    this.scene.anims.create({
      key: 'druid_attack',
      frames: [{ key: 'player_druid' }],
      frameRate: 10,
      repeat: 0
    })
  }

  update(time: number, delta: number) {
    if (this.body!.velocity.x !== 0 || this.body!.velocity.y !== 0) {
      this.anims.play('druid_walk', true)
    } else {
      this.anims.play('druid_idle', true)
    }

    // Resource regeneration (Mana)
    if (this.mana < DruidClass.attributes.maxResources) {
      this.mana += 0.05 * (delta / 16)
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
    if (this.mana < cost) return false
    return true
  }

  private setCooldown(abilityId: string, ms: number) {
    this.cooldowns.set(abilityId, Date.now() + ms)
  }

  // Ability: Vine Lash (Attack Key J)
  vineLash() {
    const ability = DruidClass.abilities[0]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.mana -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    const angle = this.rotation || 0
    // Directional Vine Projectile/Lash
    const vine = this.scene.physics.add.sprite(this.x, this.y, 'bone_blade') // Placeholder
    vine.setVelocity(Math.cos(angle) * 700, Math.sin(angle) * 700)
    
    this.scene.time.addEvent({
      delay: 1500,
      callback: () => vine.destroy(),
      callbackScope: this
    })
    
    this.anims.play('druid_attack', true)
    
    this.lastAttackTime = Date.now()
    this.consecutiveAttacks++
  }

  // Ability: Overgrow (Skill 1)
  overgrow() {
    const ability = DruidClass.abilities[1]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.mana -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Directional Root Summon
    const angle = this.rotation || 0
    // Spawn roots in direction
    
    this.anims.play('druid_attack', true)
  }

  // Ability: Healing Bloom (Skill 2)
  healingBloom() {
    const ability = DruidClass.abilities[2]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.mana -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Area heal logic
    this.scene.time.addEvent({
      delay: 2000,
      callback: () => { /* restore health */ },
      callbackScope: this
    })
    
    this.anims.play('druid_attack', true)
  }

  // Ability: Toxic Concoction (Skill 3)
  toxicConcoction() {
    const ability = DruidClass.abilities[3]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.mana -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Directional Potion Throw (Poison effect)
    const angle = this.rotation || 0
    const potion = this.scene.physics.add.sprite(this.x, this.y, 'bone_blade') // Placeholder
    potion.setVelocity(Math.cos(angle) * 600, Math.sin(angle) * 600)
    
    this.scene.time.addEvent({
      delay: 1500,
      callback: () => potion.destroy(),
      callbackScope: this
    })
    
    this.anims.play('druid_attack', true)
  }

  // Ability: Nature's Sanctuary (Skill 4)
  naturesSanctuary() {
    const ability = DruidClass.abilities[4]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.mana -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Area healing field logic for 5s
    this.scene.time.addEvent({
      delay: 5000,
      callback: () => { /* remove field */ },
      callbackScope: this
    })
    
    this.anims.play('druid_attack', true)
  }

  // Ability: Wrath of the Ancient Grove (Ultimate R)
  wrathOfTheAncientGrove() {
    const ability = DruidClass.abilities[5]
    if (!this.canUseAbility(ability.id, ability.resourceCost)) return

    this.mana -= ability.resourceCost
    this.setCooldown(ability.id, ability.cooldown * 1000)
    
    // Nature attack in 8 directions
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4
      // Spawn vines/roots
    }
    
    this.anims.play('druid_attack', true)
  }

  // Druid dodge logic (already in GameScene)
  
  // Status Effect Application
  applyStatusEffect(effect: string, durationMs: number) {
    const currentExpiry = this.statusEffects.get(effect) || 0
    this.statusEffects.set(effect, Math.max(currentExpiry, Date.now() + durationMs))
    
    // Handle effect logic (e.g., Poisoned increases Mana regen)
  }
}
