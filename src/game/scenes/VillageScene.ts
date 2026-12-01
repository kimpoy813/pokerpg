import Phaser from 'phaser'
import { WillowbrookQuests, WillowbrookNPCs } from '../../data/village'
import { ensureTextures } from '../textures'

export class VillageScene extends Phaser.Scene {
  private playerClassId!: string
  private npcs!: Phaser.Physics.Arcade.Group
  private buildings!: Phaser.Physics.Arcade.StaticGroup
  private playerSprite!: Phaser.Physics.Arcade.Sprite
  private moveKeys!: {
    up: Phaser.Input.Keyboard.Key
    down: Phaser.Input.Keyboard.Key
    left: Phaser.Input.Keyboard.Key
    right: Phaser.Input.Keyboard.Key
  }
  private questJournal: Map<string, 'available' | 'active' | 'completed' | 'failed'> = new Map()

  constructor() {
    super('VillageScene')
  }

  init(data: { classId: string }) {
    this.playerClassId = data.classId
    // Initialize quest journal with available quests
    WillowbrookQuests.forEach(q => this.questJournal.set(q.id, q.status))
  }

  create() {
    ensureTextures(this)
    // Background
    this.add.image(800, 600, 'village_bg').setScale(0.5) // Scale to fit 800x600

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
    const playerSprite = this.physics.add.sprite(400, 500, `player_${this.playerClassId}`)
    playerSprite.setCollideWorldBounds(true)
    this.playerSprite = playerSprite

    // Camera
    this.cameras.main.startFollow(playerSprite)
    this.cameras.main.setBounds(0, 0, 1600, 1200)

    // Controls
    const key = this.input.keyboard!.addKeys({
      up: 'W', down: 'S', left: 'A', right: 'D',
      interact: 'E', inventory: 'I', questJournal: 'L', pause: 'Esc'
    })
    this.moveKeys = key as unknown as typeof this.moveKeys

    // Movement
    this.physics.add.collider(playerSprite, this.buildings)

    // Portal to Forest transition
    this.physics.add.overlap(playerSprite, portal, () => {
      this.scene.start('ForestScene', { classId: this.playerClassId })
    })

    this.input.keyboard!.on('keydown', (event: KeyboardEvent) => {
      // Interaction (E)
      if (event.key === 'e') {
        this.checkInteraction(playerSprite)
      }

      // Quest Journal (L)
      if (event.key === 'l') {
        this.showQuestJournal()
      }
    })

    // UI
    const ui = this.add.container(0, 0).setScrollFactor(0)
    const title = this.add.text(400, 30, 'Willowbrook Village', { fontSize: '24px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5)
    const instructions = this.add.text(400, 570, 'WASD: Move | E: Interact | L: Quest Journal | Esc: Pause | Portal (Bottom Right): Forest', {
      fontSize: '14px', color: '#ffffff', backgroundColor: '#00000088', padding: { x: 10, y: 5 }
    }).setOrigin(0.5)
    ui.add([title, instructions])
  }

  update() {
    const { up, down, left, right } = this.moveKeys
    const speed = 200
    this.playerSprite.setVelocity(0, 0)
    if (up.isDown) this.playerSprite.setVelocityY(-speed)
    if (down.isDown) this.playerSprite.setVelocityY(speed)
    if (left.isDown) this.playerSprite.setVelocityX(-speed)
    if (right.isDown) this.playerSprite.setVelocityX(speed)
    // Diagonal movement
    if ((up.isDown || down.isDown) && (left.isDown || right.isDown)) {
      const diagSpeed = speed * 0.707
      this.playerSprite.setVelocityX(left.isDown ? -diagSpeed : diagSpeed)
      this.playerSprite.setVelocityY(up.isDown ? -diagSpeed : diagSpeed)
    }
  }

  private checkInteraction(player: Phaser.Physics.Arcade.Sprite) {
    // Logic for interacting with buildings or NPCs in range
    this.npcs.getChildren().forEach((npc: any) => {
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
    const title = this.add.text(0, -40, `${name}:`, { fontSize: '18px', fontStyle: 'bold', color: '#f1c40f' }).setOrigin(0.5)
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
    const title = this.add.text(0, -170, 'Quest Journal', { fontSize: '20px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5)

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
    this.input.keyboard!.once('keydown-L', () => journal.destroy())
  }
}
