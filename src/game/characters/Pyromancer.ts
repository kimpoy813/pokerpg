import Phaser from 'phaser'
import { PyromancerClass } from '../../data/classes/pyromancer'

export class Pyromancer extends Phaser.Physics.Arcade.Sprite {
  private flame: number = PyromancerClass.attributes.maxResources;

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
    if (this.body.velocity.x !== 0 || this.body.velocity.y !== 0) {
      this.anims.play('pyromancer_walk', true)
    } else {
      this.anims.play('pyromancer_idle', true)
    }

    // Resource regeneration (Flame)
    if (this.flame < PyromancerClass.attributes.maxResources) {
      this.flame += 0.08 * (delta / 16)
    }
  }

  // Ability: Fireball
  fireball() {
    if (this.flame >= PyromancerClass.abilities[0].resourceCost) {
      this.flame -= PyromancerClass.abilities[0].resourceCost
      // Fireball projectile logic
      this.anims.play('pyromancer_attack', true)
    }
  }

  // Ability: Flame Nova
  flameNova() {
    if (this.flame >= PyromancerClass.abilities[1].resourceCost) {
      this.flame -= PyromancerClass.abilities[1].resourceCost
      // Wave of fire
    }
  }

  // Ability: Burn Aura
  burnAura() {
    if (this.flame >= PyromancerClass.abilities[2].resourceCost) {
      this.flame -= PyromancerClass.abilities[2].resourceCost
      // Aura damage
    }
  }

  // Ability: Fire Storm
  fireStorm() {
    if (this.flame >= PyromancerClass.abilities[3].resourceCost) {
      this.flame -= PyromancerClass.abilities[3].resourceCost
      // Rain of fire
    }
  }

  // Ability: Ignite
  ignite() {
    if (this.flame >= PyromancerClass.abilities[4].resourceCost) {
      this.flame -= PyromancerClass.abilities[4].resourceCost
      // Increase damage
    }
  }

  // Ability: Inferno Blast
  infernoBlast() {
    if (this.flame >= PyromancerClass.abilities[5].resourceCost) {
      this.flame -= PyromancerClass.abilities[5].resourceCost
      // Massive explosion
    }
  }
}
