import Phaser from 'phaser'
import { Knight } from '../characters/Knight'
import { Paladin } from '../characters/Paladin'
import { Flameblade } from '../characters/Flameblade'
import { Berserker } from '../characters/Berserker'
import { Ranger } from '../characters/Ranger'
import { Monk } from '../characters/Monk'
import { Warlock } from '../characters/Warlock'
import { Druid } from '../characters/Druid'
import { Rogue } from '../characters/Rogue'
import { Pyromancer } from '../characters/Pyromancer'
import { ensureTextures } from '../textures'
// Future imports: ForestScene, DungeonScene

export class GameScene extends Phaser.Scene {
  private player!: Knight | Paladin | Flameblade | Berserker | Ranger | Monk | Warlock | Druid | Rogue | Pyromancer
  private classId!: string
  private controls!: {
    up: Phaser.Input.Keyboard.Key
    down: Phaser.Input.Keyboard.Key
    left: Phaser.Input.Keyboard.Key
    right: Phaser.Input.Keyboard.Key
    attack: Phaser.Input.Keyboard.Key
    skill1: Phaser.Input.Keyboard.Key
    skill2: Phaser.Input.Keyboard.Key
    skill3: Phaser.Input.Keyboard.Key
    skill4: Phaser.Input.Keyboard.Key
    skill5: Phaser.Input.Keyboard.Key
    skill6: Phaser.Input.Keyboard.Key
    ultimate: Phaser.Input.Keyboard.Key
    dodge: Phaser.Input.Keyboard.Key
    block: Phaser.Input.Keyboard.Key
    interact: Phaser.Input.Keyboard.Key
    inventory: Phaser.Input.Keyboard.Key
    characterInfo: Phaser.Input.Keyboard.Key
    skillTree: Phaser.Input.Keyboard.Key
    worldMap: Phaser.Input.Keyboard.Key
    questJournal: Phaser.Input.Keyboard.Key
    pause: Phaser.Input.Keyboard.Key
  }
  private speed = 200
  private enemies!: Phaser.Physics.Arcade.Group

  constructor() {
    super('GameScene')
  }

  init(data: { classId: string }) {
    this.classId = data.classId
  }

  create() {
    ensureTextures(this)
    // Map background
    this.add.image(400, 300, 'village')

    // Enemies Group
    this.enemies = this.physics.add.group()

    // Dynamic Class Initialization
    switch (this.classId) {
      case 'knight':
        this.player = new Knight(this, 400, 300)
        break
      case 'paladin':
        this.player = new Paladin(this, 400, 300)
        break
      case 'flameblade':
        this.player = new Flameblade(this, 400, 300)
        break
      case 'berserker':
        this.player = new Berserker(this, 400, 300)
        break
      case 'ranger':
        this.player = new Ranger(this, 400, 300)
        break
      case 'monk':
        this.player = new Monk(this, 400, 300)
        break
      case 'warlock':
        this.player = new Warlock(this, 400, 300)
        break
      case 'druid':
        this.player = new Druid(this, 400, 300)
        break
      case 'rogue':
        this.player = new Rogue(this, 400, 300)
        break
      case 'pyromancer':
        this.player = new Pyromancer(this, 400, 300)
        break
      default:
        this.player = new Knight(this, 400, 300) // Fallback
    }

    // Controls
    const key = this.input.keyboard!.addKeys({
      up: 'W', down: 'S', left: 'A', right: 'D',
      attack: 'J', skill1: '1', skill2: '2', skill3: '3', skill4: '4', skill5: '5', skill6: '6',
      ultimate: 'R', dodge: 'Space', block: 'K', interact: 'E', inventory: 'I',
      characterInfo: 'C', skillTree: 'K', worldMap: 'M', questJournal: 'L', pause: 'Esc'
    })
    this.controls = key as unknown as typeof this.controls

    // Camera follow
    this.cameras.main.startFollow(this.player)
    this.cameras.main.setBounds(0, 0, 800, 600)

    // Physics Collisions
    this.physics.add.overlap(this.player, this.enemies, this.handleEnemyCollision, undefined, this)

    // HUD
    const hud = this.add.container(0, 0).setScrollFactor(0)
    
    // Health Bar
    const healthBarBg = this.add.rectangle(50, 30, 220, 24, 0x000000).setOrigin(0, 0.5)
    const healthBarFill = this.add.rectangle(60, 30, 200, 20, 0xe74c3c).setOrigin(0, 0.5)
    
    // Resource Bar
    const resourceBarBg = this.add.rectangle(50, 60, 220, 14, 0x000000).setOrigin(0, 0.5)
    let resourceColor = 0x3498db // Knight default
    if (this.classId === 'paladin') resourceColor = 0xf1c40f
    else if (this.classId === 'flameblade') resourceColor = 0xe67e22
    else if (this.classId === 'berserker') resourceColor = 0xe74c3c
    else if (this.classId === 'ranger') resourceColor = 0x2ecc71
    else if (this.classId === 'monk') resourceColor = 0x9b59b6 // Purple/Cyan aura
    else if (this.classId === 'warlock') resourceColor = 0x8e44ad // Dark purple
    else if (this.classId === 'druid') resourceColor = 0x1abc9c // Green/Teal
    else if (this.classId === 'rogue') resourceColor = 0x95a5a6 // Gray/Violet
    else if (this.classId === 'pyromancer') resourceColor = 0xe67e22 // Orange/Flame
    const resourceBarFill = this.add.rectangle(60, 60, 200, 10, resourceColor).setOrigin(0, 0.5)
    
    const nameText = this.add.text(50, 10, `Class: ${this.classId.toUpperCase()}`, { fontSize: '16px', fontStyle: 'bold' }).setOrigin(0, 0.5)
    
    hud.add([healthBarBg, healthBarFill, resourceBarBg, resourceBarFill, nameText])

    // Instructions
    const instructions = this.add.text(400, 550, 'WASD: Move | J: Attack | 1-6: Skills | Space: Dodge | K: Block | R: Ultimate | E: Interact | Esc: Pause', {
      fontSize: '14px', color: '#ffffff', backgroundColor: '#00000088', padding: { x: 10, y: 5 }
    }).setOrigin(0.5).setScrollFactor(0)

    // Combat interaction logic
    this.input.keyboard!.on('keydown-J', () => {
      if (this.classId === 'knight') {
        (this.player as Knight).crescentSlash()
      } else if (this.classId === 'paladin') {
        (this.player as Paladin).shieldBash()
      } else if (this.classId === 'flameblade') {
        (this.player as Flameblade).flameSlash()
      } else if (this.classId === 'berserker') {
        (this.player as Berserker).ragingBite()
      } else if (this.classId === 'ranger') {
        (this.player as Ranger).leafArrow()
      } else if (this.classId === 'monk') {
        (this.player as Monk).forcePalm()
      } else if (this.classId === 'warlock') {
        (this.player as Warlock).shadowBolt()
      } else if (this.classId === 'druid') {
        (this.player as Druid).vineLash()
      } else if (this.classId === 'rogue') {
        (this.player as Rogue).poisonJab()
      } else if (this.classId === 'pyromancer') {
        (this.player as Pyromancer).fireball()
      }
    })

    this.input.keyboard!.on('keydown-ONE', () => {
      if (this.classId === 'knight') {
        (this.player as Knight).boneSwordRush()
      } else if (this.classId === 'paladin') {
        (this.player as Paladin).divineProtection()
      } else if (this.classId === 'flameblade') {
        (this.player as Flameblade).flameBuff()
      } else if (this.classId === 'berserker') {
        (this.player as Berserker).spinToWin()
      } else if (this.classId === 'ranger') {
        (this.player as Ranger).piercingShot()
      } else if (this.classId === 'monk') {
        (this.player as Monk).auraSphere()
      } else if (this.classId === 'warlock') {
        (this.player as Warlock).soulSummon()
      } else if (this.classId === 'druid') {
        (this.player as Druid).overgrow()
      } else if (this.classId === 'rogue') {
        (this.player as Rogue).smokeBomb()
      } else if (this.classId === 'pyromancer') {
        (this.player as Pyromancer).flameNova()
      }
    })

    // Ultimate Key R
    this.input.keyboard!.on('keydown-R', () => {
      if (this.classId === 'knight') {
        (this.player as Knight).finalReckoning()
      } else if (this.classId === 'paladin') {
        (this.player as Paladin).divineJudgment()
      } else if (this.classId === 'flameblade') {
        (this.player as Flameblade).crimsonCataclysm()
      } else if (this.classId === 'berserker') {
        (this.player as Berserker).primalDestruction()
      } else if (this.classId === 'ranger') {
        (this.player as Ranger).naturesExecution()
      } else if (this.classId === 'monk') {
        (this.player as Monk).celestialImpact()
      } else if (this.classId === 'warlock') {
        (this.player as Warlock).abyssalDominion()
      } else if (this.classId === 'druid') {
        (this.player as Druid).wrathOfTheAncientGrove()
      } else if (this.classId === 'rogue') {
        (this.player as Rogue).venomousExecution()
      } else if (this.classId === 'pyromancer') {
        (this.player as Pyromancer).infernoBlast()
      }
    })

    // Dodge Key Space
    this.input.keyboard!.on('keydown-SPACE', () => {
      // Simple dodge roll logic
      const currentPos = { x: this.player.x, y: this.player.y }
      const angle = this.player.rotation || 0
      const dodgeDist = 100
      this.player.x += Math.cos(angle) * dodgeDist
      this.player.y += Math.sin(angle) * dodgeDist
      // Add invulnerability frames (e.g., 200ms)
    })

    // Block Key K
    this.input.keyboard!.on('keydown-K', () => {
      if (this.classId === 'knight') {
        (this.player as Knight).block()
      } else if (this.classId === 'paladin') {
        (this.player as Paladin).block()
      }
      // Other classes might have different block/parry logic
    })

    this.input.keyboard!.on('keyup-K', () => {
      if (this.classId === 'knight') {
        (this.player as Knight).unblock()
      } else if (this.classId === 'paladin') {
        (this.player as Paladin).unblock()
      }
    })

    // Interact Key E (Village Transition)
    this.input.keyboard!.on('keydown-E', () => {
      // Check if near village portal (placeholder logic: transition if in specific area)
      if (this.player.x > 750 && this.player.y > 550) {
        this.scene.start('VillageScene', { classId: this.classId })
      }
    })

    // Start combat simulation placeholder
    this.time.addEvent({ delay: 2000, callback: () => this.spawnEnemy(), callbackScope: this, loop: true })

    // Village Portal (Bottom Right)
    const portal = this.add.image(780, 580, 'portal_village').setOrigin(0.5).setScale(0.5)
    this.physics.add.existing(portal, true)
    this.physics.add.overlap(this.player, portal, () => {
      this.scene.start('VillageScene', { classId: this.classId })
    }, undefined, this)
  }

  update(time: number, delta: number) {
    const { up, down, left, right } = this.controls
    this.player.setVelocity(0, 0)

    // Directional Movement (WASD)
    let angle = 0
    if (up.isDown) {
      this.player.setVelocityY(-this.speed)
      angle = -Math.PI / 2
    }
    if (down.isDown) {
      this.player.setVelocityY(this.speed)
      angle = Math.PI / 2
    }
    if (left.isDown) {
      this.player.setVelocityX(-this.speed)
      angle = Math.PI
    }
    if (right.isDown) {
      this.player.setVelocityX(this.speed)
      angle = 0
    }
    
    // Diagonal movement
    if ((up.isDown || down.isDown) && (left.isDown || right.isDown)) {
      const diagSpeed = this.speed * 0.707
      this.player.setVelocityX(left.isDown ? -diagSpeed : (right.isDown ? diagSpeed : 0))
      this.player.setVelocityY(up.isDown ? -diagSpeed : (down.isDown ? diagSpeed : 0))
      
      if (up.isDown && right.isDown) angle = -Math.PI / 4
      else if (up.isDown && left.isDown) angle = -(3 * Math.PI) / 4
      else if (down.isDown && right.isDown) angle = Math.PI / 4
      else if (down.isDown && left.isDown) angle = (3 * Math.PI) / 4
    }

    // Set rotation for directional attacks/projectiles
    if (this.player.body!.velocity.x !== 0 || this.player.body!.velocity.y !== 0) {
      this.player.setRotation(angle)
    }

    // Character specific update
    this.player.update(time, delta)
  }

  private spawnEnemy() {
    const enemy = this.enemies.create(Phaser.Math.Between(100, 700), Phaser.Math.Between(100, 500), 'enemy_goblin') as Phaser.Physics.Arcade.Sprite
    enemy.setCollideWorldBounds(true)
    // Simple AI: Move towards player (group already provides physics body)
  }

  private handleEnemyCollision(player: any, enemy: any) {
    // Check if player is blocking
    let isBlocking = false
    if (this.classId === 'knight') {
      isBlocking = (player as Knight).isBlocking
    } else if (this.classId === 'paladin') {
      isBlocking = (player as Paladin).isBlocking
    }

    if (isBlocking) {
      // Parry/Counter logic
      enemy.destroy() // Simple kill for demo
      // Trigger Retaliation if available
    } else {
      // Player takes damage
      // Apply status effects (e.g., Poisoned, Burning)
    }
  }
}
