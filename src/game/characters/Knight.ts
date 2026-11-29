import Phaser from 'phaser'
import { KnightClass } from '../../data/classes/knight'

export class Knight extends Phaser.Physics.Arcade.Sprite {
  private stamina: number = KnightClass.attributes.maxResources;
  private isBlocking: boolean = false;
  private lastAttackTime: number = 0;
  private consecutiveAttacks: number = 0;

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
  }

  update(time: number, delta: number) {
    // Movement logic handled in GameScene, but character-specific logic here
    if (this.body.velocity.x !== 0 || this.body.velocity.y !== 0) {
      this.anims.play('knight_walk', true)
    } else {
      this.anims.play('knight_idle', true)
    }

    // Resource regeneration
    if (this.stamina < KnightClass.attributes.maxResources) {
      this.stamina += 0.05 * (delta / 16)
    }
  }

  // Ability: Bone Sword Rush
  boneSwordRush() {
    if (this.stamina >= KnightClass.abilities[0].resourceCost) {
      this.stamina -= KnightClass.abilities[0].resourceCost
      // Implement charge logic
      this.scene.physics.velocityFromRotation(this.rotation, 600, this.body.velocity)
      this.scene.time.addEvent({
        delay: 300,
        callback: () => this.body.velocity.set(0, 0),
        callbackScope: this
      })
      this.anims.play('knight_attack', true)
    }
  }

  // Ability: Crescent Slash
  crescentSlash() {
    if (this.stamina >= KnightClass.abilities[1].resourceCost) {
      this.stamina -= KnightClass.abilities[1].resourceCost
      // Implement sweeping attack logic
      this.anims.play('knight_attack', true)
      this.consecutiveAttacks++
      // Passive: Consecutive attacks increase damage
      const damageMultiplier = 1 + (this.consecutiveAttacks * 0.05)
      // Apply damageMultiplier to hit detection
    }
  }

  // Ability: Bone Blade Throw
  boneBladeThrow() {
    if (this.stamina >= KnightClass.abilities[2].resourceCost) {
      this.stamina -= KnightClass.abilities[2].resourceCost
      // Implement projectile logic
      const blade = this.scene.physics.add.sprite(this.x, this.y, 'bone_blade')
      // ...
    }
  }

  // Ability: Iron Resolve
  ironResolve() {
    if (this.stamina >= KnightClass.abilities[3].resourceCost) {
      this.stamina -= KnightClass.abilities[3].resourceCost
      // Increase defense temporarily
      const originalDefense = KnightClass.attributes.physicalDefense
      this.scene.time.addEvent({
        delay: 5000,
        callback: () => { /* restore defense */ },
        callbackScope: this
      })
    }
  }

  // Ability: Retaliation
  retaliation() {
    if (this.stamina >= KnightClass.abilities[4].resourceCost) {
      this.stamina -= KnightClass.abilities[4].resourceCost
      // Counterattack logic after block
    }
  }

  // Ability: Final Reckoning
  finalReckoning() {
    if (this.stamina >= KnightClass.abilities[5].resourceCost) {
      this.stamina -= KnightClass.abilities[5].resourceCost
      // Devastating sequence
    }
  }

  block() {
    this.isBlocking = true
    // Increase defense, generate Faith/Stamina logic
  }

  unblock() {
    this.isBlocking = false
  }
}
