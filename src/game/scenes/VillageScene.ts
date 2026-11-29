import Phaser from 'phaser'
import { GameScene } from './GameScene'
import { WillowbrookQuests, WillowbrookNPCs } from '../../data/village'

export class VillageScene extends Phaser.Scene {
  private playerClassId!: string
  private npcs!: Phaser.Physics.Arcade.Group
  private buildings!: Phaser.Physics.Arcade.StaticGroup
  private questJournal: Map<string, 'available' | 'active' | 'completed' | 'failed'> = new Map()

  constructor() {
    super('VillageScene')
  }

  init(data: { classId: string }) {
    this.playerClassId = data.classId
    // Initialize quest journal with available quests
    WillowbrookQuests.forEach(q => this.questJournal.set(q.id, q.status))
  }

  preload() {
    // Village assets - using placeholder images for now (will replace with pixel art)
    this.load.image('village_bg', 'https://via.placeholder.com/1600x1200/27ae60/ffffff?text=Willowbrook+Village')
    this.load.image('npc_elder', 'https://via.placeholder.com/32x32/f1c40f/ffffff?text=E')
    this.load.image('npc_merchant', 'https://via.placeholder.com/32x32/e67e22/ffffff?text=M')
    this.load.image('building_house', 'https://via.placeholder.com/64x64/bdc3c7/ffffff?text=H')
    this.load.image('building_shop', 'https://via.placeholder.com/64x64/95a5a6/ffffff?text=S')
    this.load.image('portal_forest', 'https://via.placeholder.com/32x32/2ecc71/ffffff?text=F')
    
    // Player sprites (placeholder - will be replaced with class-specific pixel art)
    this.load.image('player_knight', 'https://via.placeholder.com/64x64/3498db/ffffff?text=K')
    this.load.image('player_paladin', 'https://via.placeholder.com/64x64/9b59b6/ffffff?text=P')
    this.load.image('player_flameblade', 'https://via.placeholder.com/64x64/e74c3c/ffffff?text=F')
    this.load.image('player_berserker', 'https://via.placeholder.com/64x64/c0392b/ffffff?text=B')
    this.load.image('player_ranger', 'https://via.placeholder.com/64x64/27ae60/ffffff?text=R')
    this.load.image('player_monk', 'https://via.placeholder.com/64x64/f39c12/ffffff?text=M')
    this.load.image('player_warlock', 'https://via.placeholder.com/64x64/8e44ad/ffffff?text=W')
    this.load.image('player_druid', 'https://via.placeholder.com/64x64/1abc9c/ffffff?text=D')
    this.load.image('player_rogue', 'https://via.placeholder.com/64x64/34495e/ffffff?text=G')
    this.load.image('player_pyromancer', 'https://via.placeholder.com/64x64/d35400/ffffff?text=Y')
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
    WillowbrookNPCs.forEach(npc => {
      const sprite = this.npcs.create(npc.position.x, npc.position.y, `npc_${npc.id.split('_')[1]}`)
      sprite.setData('npcData', npc)
    })
    
    // Portal to Forest (bottom right)
    const portal = this.add.image(1500, 1100, 'portal_forest').setOrigin(1, 1).setScale(0.5)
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
    
    // Portal to Forest transition
    this.physics.add.overlap(playerSprite, portal, () => {
      this.scene.start('ForestScene', { classId: this.playerClassId })
    })
    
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
      
      // Quest Journal (L)
      if (event.key === 'l') {
        this.showQuestJournal()
      }
    })
    
    this.input.keyboard.on('keyup', (event: Phaser.Input.Keyboard.KeyboardEvent) => {
      if (event.key === 'w' || event.key === 's') playerSprite.setVelocityY(0)
      if (event.key === 'a' || event.key === 'd') playerSprite.setVelocityX(0)
    })

    // UI
    const ui = this.add.container(0, 0).setScrollFactor(0)
    const title = this.add.text(400, 30, 'Willowbrook Village', { fontSize: '24px', fontWeight: 'bold', color: '#ffffff' }).setOrigin(0.5)
    const instructions = this.add.text(400, 570, 'WASD: Move | E: Interact | L: Quest Journal | Esc: Pause | Portal (Bottom Right): Forest', {
      fontSize: '14px', color: '#ffffff', backgroundColor: '#00000088', padding: { x: 10, y: 5 }
    }).setOrigin(0.5)
    ui.add([title, instructions])
  }

  private checkInteraction(player: Phaser.Physics.Arcade.Sprite) {
    // Logic for interacting with buildings or NPCs in range
    this.npcs.getChildren().forEach((npc: Phaser.Physics.Arcade.Sprite) => {
      if (Phaser.Math.Distance.Between(player.x, player.y, npc.x, npc.y) < 50) {
        const npcData = npc.getData('npcData') as any
        this.showQuestDialog(npcData.name, npcData.dialogue[0])
        
        // Auto-accept first available quest for demo
        const questId = npcData.quests[0]
        if (questId && this.questJournal.get(questId) === 'available') {
          this.questJournal.set(questId, 'active')
          console.log(`Quest Started: ${WillowbrookQuests.find(q => q.id === questId)?.title}`)
          
          // Visual feedback
          const msg = this.add.text(player.x, player.y - 50, 'Quest Accepted!', { fontSize: '16px', color: '#2ecc71' }).setOrigin(0.5)
          this.time.addEvent({ delay: 1500, callback: () => msg.destroy(), callbackScope: this })
        }
      }
    })
  }

  private showQuestDialog(name: string, text: string) {
    // Simple dialog UI placeholder
    const dialog = this.add.container(400, 100).setScrollFactor(0)
    const bg = this.add.rectangle(0, 0, 600, 150, 0x000000, 0.8).setOrigin(0.5)
    const title = this.add.text(0, -40, `${name}:`, { fontSize: '18px', fontWeight: 'bold', color: '#f1c40f' }).setOrigin(0.5)
    const content = this.add.text(0, 10, text, { fontSize: '14px', color: '#ffffff', wordWrap: { width: 550 } }).setOrigin(0.5)
    dialog.add([bg, title, content])
    
    // Auto-close after 3 seconds for demo
    this.time.addEvent({
      delay: 3000,
      callback: () => dialog.destroy(),
      callbackScope: this
    })
  }

  private showQuestJournal() {
    // Simple Quest Journal UI placeholder
    const journal = this.add.container(400, 300).setScrollFactor(0)
    const bg = this.add.rectangle(0, 0, 500, 400, 0x000000, 0.9).setOrigin(0.5)
    const title = this.add.text(0, -170, 'Quest Journal', { fontSize: '20px', fontWeight: 'bold', color: '#ffffff' }).setOrigin(0.5)
    
    let yOffset = -120
    WillowbrookQuests.forEach(q => {
      const status = this.questJournal.get(q.id) || 'available'
      const color = status === 'completed' ? '#2ecc71' : (status === 'active' ? '#f1c40f' : '#bdc3c7')
      const text = this.add.text(0, yOffset, `[${status.toUpperCase()}] ${q.title}`, { fontSize: '14px', color }).setOrigin(0.5)
      journal.add([text])
      yOffset += 30
    })
    
    const closeBtn = this.add.text(0, 150, '[Press L to Close]', { fontSize: '12px', color: '#ffffff' }).setOrigin(0.5)
    journal.add([closeBtn])
    
    // Auto-close on L key
    this.input.keyboard.once('keydown-L', () => journal.destroy())
  }
}
