import Phaser from 'phaser'
import { DruidClass } from '../../data/classes/druid'

export class Druid extends Phaser.Physics.Arcade.Sprite {
  private mana: number = DruidClass.attributes.maxResources;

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
    if (this.body.velocity.x !== 0 || this.body.velocity.y !== 0) {
      this.anims.play('druid_walk', true)
    } else {
      this.anims.play('druid_idle', true)
    }

    // Resource regeneration (Mana)
    if (this.mana < DruidClass.attributes.maxResources) {
      this.mana += 0.05 * (delta / 16)
    }
  }

  // Ability: Vine Lash
  vineLash() {
    if (this.mana >= DruidClass.abilities[0].resourceCost) {
      this.mana -= DruidClass.abilities[0].resourceCost
      // Immobilize logic
      this.anims.play('druid_attack', true)
    }
  }

  // Ability: Overgrow
  overgrow() {
    if (this.mana >= DruidClass.abilities[1].resourceCost) {
      this.mana -= DruidClass.abilities[1].resourceCost
      // Summon roots
    }
  }

  // Ability: Healing Bloom
  healingBloom() {
    if (this.mana >= DruidClass.abilities[2].resourceCost) {
      this.mana -= DruidClass.abilities[2].resourceCost
      // Restore health
    }
  }

  // Ability: Toxic Concoction
  toxicConcoction() {
    if (this.mana >= DruidClass.abilities[3].resourceCost) {
      this.mana -= DruidClass.abilities[3].resourceCost
      // Throw potion
    }
  }

  // Ability: Nature's Sanctuary
  naturesSanctuary() {
    if (this.mana >= DruidClass.abilities[4].resourceCost) {
      this.mana -= DruidClass.abilities[4].resourceCost
      // Healing field
    }
  }

  // Ability: Wrath of the Ancient Grove
  wrathOfTheAncientGrove() {
    if (this.mana >= DruidClass.abilities[5].resourceCost) {
      this.mana -= DruidClass.abilities[5].resourceCost
      // Nature attack
    }
  }
}
