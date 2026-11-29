import Phaser from 'phaser'
import { GameScene } from './game/scenes/GameScene'
import { ClassSelectionScene } from './game/scenes/ClassSelectionScene'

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
  scene: [ClassSelectionScene, GameScene]
}

const game = new Phaser.Game(config)
