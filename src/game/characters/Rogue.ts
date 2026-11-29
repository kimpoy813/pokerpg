import Phaser from 'phaser'
import { RogueClass } from '../../data/classes/rogue'

export class Rogue extends Phaser.Physics.Arcade.Sprite {
  private energy: number = RogueClass.attributes.maxResources;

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
    if (this.body.velocity.x !== 0 || this.body.velocity.y !== 0) {
      this.anims.play('rogue_walk', true)
    } else {
      this.anims.play('rogue_idle', true)
    }

    // Resource regeneration (Energy)
    if (this.energy < RogueClass.attributes.maxResources) {
      this.energy += 0.07 * (delta / 16)
    }
  }

  // Ability: Poison Jab
  poisonJab() {
    if (this.energy >= RogueClass.abilities[0].resourceCost) {
      this.energy -= RogueClass.abilities[0].resourceCost
      // Venom strike logic
      this.anims.play('rogue_attack', true)
    }
  }

  // Ability: Backstab
  backstab() {
    if (this.energy >= RogueClass.abilities[1].resourceCost) {
      this.energy -= RogueClass.abilities[1].resourceCost
      // Increased damage from behind
    }
  }

  // Ability: Smoke Bomb
  smokeBomb() {
    if (this.energy >= RogueClass.abilities[2].resourceCost) {
      this.energy -= RogueClass.abilities[2].resourceCost
      // Escape detection
    }
  }

  // Ability: Explosive Trap
  explosiveTrap() {
    if (this.energy >= RogueClass.abilities[3].resourceCost) {
      this.energy -= RogueClass.abilities[3].resourceCost
      // Place trap
    }
  }

  // Ability: Shadow Dash
  shadowDash() {
    if (this.energy >= RogueClass.abilities[4].resourceCost) {
      this.energy -= RogueClass.abilities[4].resourceCost
      // Reposition behind target
    }
  }

  // Ability: Venomous Execution
  venomousExecution() {
    if (this.energy >= RogueClass.abilities[5].resourceCost) {
      this.energy -= RogueClass.abilities[5].resourceCost
      // Poisoned strikes
    }
  }
}
