import Phaser from 'phaser'
import { GameScene } from './game/scenes/GameScene'
import { ClassSelectionScene } from './game/scenes/ClassSelectionScene'
import { VillageScene } from './game/scenes/VillageScene'
import { ForestScene } from './game/scenes/ForestScene'
import { DungeonScene } from './game/scenes/DungeonScene'
import { saveLoadManager } from '../data/saveLoad'
import { MobileControlManager, DefaultMobileControls } from '../data/mobileControls'

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: 800,
  height: 600,
  pixelArt: true,
  physics: {
    default: 'arcade',
    arcade: {
      debug: false,
      gravity: { y: 0 }
    }
  },
  scene: [ClassSelectionScene, GameScene, VillageScene, ForestScene, DungeonScene],
  // Initialize IndexedDB on game start
  callbacks: {
    preBoot: async () => {
      await saveLoadManager.init();
    }
  }
}

const game = new Phaser.Game(config)

// Export mobile controls for scenes to use
export { MobileControlManager, DefaultMobileControls }
