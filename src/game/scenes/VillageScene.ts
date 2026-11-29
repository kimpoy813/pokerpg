import Phaser from 'phaser'
import { GameScene } from './GameScene'

export class VillageScene extends Phaser.Scene {
  private playerClassId!: string
  private npcs!: Phaser.Physics.Arcade.Group
  private buildings!: Phaser.Physics.Arcade.StaticGroup

  constructor() {
    super('VillageScene')
  }

  init(data: { classId: string }) {
    this.playerClassId = data.classId
  }

  preload() {
    // Village assets
    this.load.image('village_bg', 'https://via.placeholder.com/1600x1200/27ae60/ffffff?text=Willowbrook+Village')
    this.load.image('npc_elder', 'https://via.placeholder.com/32x32/f1c40f/ffffff?text=E')
    this.load.image('npc_merchant', 'https://via.placeholder.com/32x32/e67e22/ffffff?text=M')
    this.load.image('building_house', 'https://via.placeholder.com/64x64/bdc3c7/ffffff?text=H')
    this.load.image('building_shop', 'https://via.placeholder.com/64x64/95a5a6/ffffff?text=S')
    this.load.image('portal_forest', 'https://via.placeholder.com/32x32/2ecc71/ffffff?text=F')
  }

  create() {
    // Background
    const bg = this.add.image(800, 600, 'village_bg').setScale(0.5) // Scale to fit 800x600
    
    // Buildings
    this.buildings = this.physics.add.staticGroup()
    this.buildings.create(200, 300, 'building_house').setScale(1)
    this.buildings.create(600, 300, 'building_shop').setScale(1)
    
    // NPCs
    this.npcs = this.physics.add.group()
    const elder = this.npcs.create(150, 300, 'npc_elder')
    const merchant = this.npcs.create(650, 300, 'npc_merchant')
    
    // Portal to Forest
    const portal = this.add.image(800, 600, 'portal_forest').setOrigin(1, 1).setScale(0.5)
    this.physics.add.existing(portal, true) // Static
    
    // Player Spawn
    const playerSprite = this.add.sprite(400, 500, `player_${this.playerClassId}`)
    this.physics.add.existing(playerSprite)
    
    // Camera
    this.cameras.main.startFollow(playerSprite)
    this.cameras.main.setBounds(0, 0, 1600, 1200)
    
    // Controls
    const key = this.input.keyboard.addKeys({
      up: 'W', down: 'S', left: 'A', right: 'D',
      interact: 'E', inventory: 'I', questJournal: 'L', pause: 'Esc'
    })
    
    // Movement
    this.physics.add.collider(playerSprite, this.buildings)
    
    this.input.keyboard.on('keydown', (event: Phaser.Input.Keyboard.KeyboardEvent) => {
      const speed = 200
      if (event.key === 'w') playerSprite.setVelocityY(-speed)
      else if (event.key === 's') playerSprite.setVelocityY(speed)
      else if (event.key === 'a') playerSprite.setVelocityX(-speed)
      else if (event.key === 'd') playerSprite.setVelocityX(speed)
      
      // Interaction (E)
      if (event.key === 'e') {
        this.checkInteraction(playerSprite)
      }
      
      // Portal to Forest (Transition)
      if (Phaser.Math.Distance.Between(playerSprite.x, playerSprite.y, 800, 600) < 50) {
        this.scene.start('ForestScene', { classId: this.playerClassId })
      }
    })
    
    this.input.keyboard.on('keyup', (event: Phaser.Input.Keyboard.KeyboardEvent) => {
      if (event.key === 'w' || event.key === 's') playerSprite.setVelocityY(0)
      if (event.key === 'a' || event.key === 'd') playerSprite.setVelocityX(0)
    })

    // UI
    const ui = this.add.container(0, 0).setScrollFactor(0)
    const title = this.add.text(400, 30, 'Willowbrook Village', { fontSize: '24px', fontWeight: 'bold' }).setOrigin(0.5)
    const instructions = this.add.text(400, 570, 'WASD: Move | E: Interact | L: Quest Journal | Esc: Pause | Portal (Bottom Right): Forest', {
      fontSize: '14px', color: '#ffffff', backgroundColor: '#00000088', padding: { x: 10, y: 5 }
    }).setOrigin(0.5)
    ui.add([title, instructions])
    
    // NPC Interactions
    this.physics.add.overlap(playerSprite, this.npcs, this.handleNPCInteraction, undefined, this)
  }

  private checkInteraction(player: Phaser.Physics.Arcade.Sprite) {
    // Logic for interacting with buildings or NPCs in range
  }

  private handleNPCInteraction(player: Phaser.Physics.Arcade.Sprite, npc: Phaser.Physics.Arcade.Sprite) {
    if (npc.texture.key === 'npc_elder') {
      this.showQuestDialog('Willowbrook Elder', 'Welcome, Class ' + this.playerClassId.toUpperCase() + '. The Forgotten Realm needs you.')
    } else if (npc.texture.key === 'npc_merchant') {
      this.showShopDialog()
    }
  }

  private showQuestDialog(name: string, text: string) {
    // Placeholder for Quest UI
    console.log(`[QUEST] ${name}: ${text}`)
  }

  private showShopDialog() {
    // Placeholder for Shop UI
    console.log('[SHOP] Opening merchant inventory...')
  }
}
