import Phaser from 'phaser'
import { RangerClass } from '../../data/classes/ranger'

export class Ranger extends Phaser.Physics.Arcade.Sprite {
  private focus: number = RangerClass.attributes.maxResources;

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
    if (this.body.velocity.x !== 0 || this.body.velocity.y !== 0) {
      this.anims.play('ranger_walk', true)
    } else {
      this.anims.play('ranger_idle', true)
    }

    // Resource regeneration (Focus)
    if (this.focus < RangerClass.attributes.maxResources) {
      this.focus += 0.05 * (delta / 16)
    }
  }

  // Ability: Piercing Shot
  piercingShot() {
    if (this.focus >= RangerClass.abilities[0].resourceCost) {
      this.focus -= RangerClass.abilities[0].resourceCost
      // Arrow projectile logic
      this.anims.play('ranger_attack', true)
    }
  }

  // Ability: Leaf Arrow
  leafArrow() {
    if (this.focus >= RangerClass.abilities[1].resourceCost) {
      this.focus -= RangerClass.abilities[1].resourceCost
      // Nature projectile
    }
  }

  // Ability: Arrow Rain
  arrowRain() {
    if (this.focus >= RangerClass.abilities[2].resourceCost) {
      this.focus -= RangerClass.abilities[2].resourceCost
      // Area bombardment
    }
  }

  // Ability: Leaf Dagger
  leafDagger() {
    if (this.focus >= RangerClass.abilities[3].resourceCost) {
      this.focus -= RangerClass.abilities[3].resourceCost
      // Close-range strike
    }
  }

  // Ability: Forest Camouflage
  forestCamouflage() {
    if (this.focus >= RangerClass.abilities[4].resourceCost) {
      this.focus -= RangerClass.abilities[4].resourceCost
      // Stealth logic
    }
  }

  // Ability: Nature's Execution
  naturesExecution() {
    if (this.focus >= RangerClass.abilities[5].resourceCost) {
      this.focus -= RangerClass.abilities[5].resourceCost
      // Enchanted arrow
    }
  }
}
