import Phaser from 'phaser'

export class ClassSelectionScene extends Phaser.Scene {
  constructor() {
    super('ClassSelectionScene')
  }

  preload() {
    // Load placeholder assets for now
    this.load.image('background', 'https://via.placeholder.com/800x600/2c3e50/ffffff?text=Class+Selection')
  }

  create() {
    const bg = this.add.image(400, 300, 'background')
    
    const title = this.add.text(400, 100, 'Pokémon: Legends of the Forgotten Realm', {
      fontFamily: 'Arial', fontSize: '32px', color: '#f1c40f', align: 'center'
    }).setOrigin(0.5)

    const subtitle = this.add.text(400, 150, 'Select Your Class', {
      fontFamily: 'Arial', fontSize: '24px', color: '#ecf0f1', align: 'center'
    }).setOrigin(0.5)

    // Class buttons (10 classes)
    const classes = [
      { id: 'knight', name: 'Knight', role: 'Balanced Melee', color: '#bdc3c7' },
      { id: 'paladin', name: 'Paladin', role: 'Tank/Healer', color: '#f1c40f' },
      { id: 'flameblade', name: 'Flameblade', role: 'Hybrid Fire', color: '#e67e22' },
      { id: 'berserker', name: 'Berserker', role: 'High Risk/Damage', color: '#e74c3c' },
      { id: 'ranger', name: 'Ranger', role: 'Ranged/Mobility', color: '#2ecc71' },
      { id: 'monk', name: 'Monk', role: 'Fast Melee/Aura', color: '#3498db' },
      { id: 'warlock', name: 'Warlock', role: 'Dark Magic', color: '#9b59b6' },
      { id: 'druid', name: 'Druid', role: 'Nature/Healing', color: '#1abc9c' },
      { id: 'rogue', name: 'Rogue', role: 'Assassination', color: '#95a5a6' },
      { id: 'pyromancer', name: 'Pyromancer', role: 'Elemental Magic', color: '#d35400' }
    ]

    classes.forEach((cls, index) => {
      const x = 150 + (index % 5) * 130
      const y = 250 + Math.floor(index / 5) * 150
      
      const btn = this.add.container(x, y)
      const rect = this.add.rectangle(0, 0, 110, 130, 0x34495e).setInteractive({ useHandCursor: true })
      const nameText = this.add.text(0, -40, cls.name, { fontSize: '16px', color: '#fff' }).setOrigin(0.5)
      const roleText = this.add.text(0, 0, cls.role, { fontSize: '12px', color: cls.color }).setOrigin(0.5)
      
      btn.add([rect, nameText, roleText])

      rect.on('pointerdown', () => {
        this.scene.start('GameScene', { classId: cls.id })
      })
      
      rect.on('pointerover', () => rect.setFillStyle(0x465c6e))
      rect.on('pointerout', () => rect.setFillStyle(0x34495e))
    })

    this.add.text(400, 550, 'Click a class to begin your journey in Aetheria', {
      fontFamily: 'Arial', fontSize: '18px', color: '#bdc3c7'
    }).setOrigin(0.5)
  }
}
