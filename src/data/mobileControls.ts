// Mobile Controls Configuration for Pokémon: Legends of the Forgotten Realm
export interface MobileControlConfig {
  joystick: {
    radius: number;
    sensitivity: number;
    position: { x: number; y: number };
    color: string;
  };
  buttons: {
    interact: {
      position: { x: number; y: number };
      size: number;
      color: string;
      label: string;
    };
    inventory: {
      position: { x: number; y: number };
      size: number;
      color: string;
      label: string;
    };
    questJournal: {
      position: { x: number; y: number };
      size: number;
      color: string;
      label: string;
    };
    pause: {
      position: { x: number; y: number };
      size: number;
      color: string;
      label: string;
    };
    skill1: {
      position: { x: number; y: number };
      size: number;
      color: string;
      label: string;
    };
    skill2: {
      position: { x: number; y: number };
      size: number;
      color: string;
      label: string;
    };
    skill3: {
      position: { x: number; y: number };
      size: number;
      color: string;
      label: string;
    };
  };
}

// Default mobile control configuration
export const DefaultMobileControls: MobileControlConfig = {
  joystick: {
    radius: 50,
    sensitivity: 1.0,
    position: { x: 100, y: 500 },
    color: '#ffffff88'
  },
  buttons: {
    interact: {
      position: { x: 700, y: 500 },
      size: 40,
      color: '#2ecc7188',
      label: 'E'
    },
    inventory: {
      position: { x: 700, y: 400 },
      size: 40,
      color: '#3498db88',
      label: 'I'
    },
    questJournal: {
      position: { x: 700, y: 300 },
      size: 40,
      color: '#f1c40f88',
      label: 'L'
    },
    pause: {
      position: { x: 700, y: 200 },
      size: 40,
      color: '#e74c3c88',
      label: 'Esc'
    },
    skill1: {
      position: { x: 600, y: 500 },
      size: 40,
      color: '#9b59b688',
      label: '1'
    },
    skill2: {
      position: { x: 500, y: 500 },
      size: 40,
      color: '#8e44ad88',
      label: '2'
    },
    skill3: {
      position: { x: 400, y: 500 },
      size: 40,
      color: '#1abc9c88',
      label: '3'
    }
  }
};

// Mobile Control Manager
export class MobileControlManager {
  private config: MobileControlConfig;
  private joystick: Phaser.GameObjects.Container | null = null;
  private buttons: Map<string, Phaser.GameObjects.Container> = new Map();
  private scene: Phaser.Scene;

  constructor(scene: Phaser.Scene, config: MobileControlConfig = DefaultMobileControls) {
    this.scene = scene;
    this.config = config;
  }

  // Create mobile controls
  create() {
    // Check if mobile device (Phaser exposes OS info via game.device)
    const os = this.scene.sys.game.device.os;
    if (os.iOS || os.android || os.windowsPhone) {
      this.createJoystick();
      this.createButtons();
    }
  }

  private createJoystick() {
    const { radius, sensitivity, position, color } = this.config.joystick;
    
    const container = this.scene.add.container(position.x, position.y).setScrollFactor(0);
    
    // Base circle
    const base = this.scene.add.circle(0, 0, radius, parseInt(color.substring(1, 7), 16)).setAlpha(0.5);
    
    // Knob circle
    const knob = this.scene.add.circle(0, 0, radius / 2, parseInt(color.substring(1, 7), 16)).setAlpha(0.8);
    
    container.add([base, knob]);
    
    // Touch events
    this.scene.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (Phaser.Math.Distance.Between(pointer.x, pointer.y, position.x, position.y) < radius * 2) {
        this.joystick = container;
        this.joystick.setVisible(true);
      }
    });

    this.scene.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (this.joystick) {
        const distance = Phaser.Math.Distance.Between(pointer.x, pointer.y, position.x, position.y);
        const angle = Phaser.Math.Angle.Between(position.x, position.y, pointer.x, pointer.y);
        
        // Limit knob movement to radius
        const clampedDistance = Math.min(distance, radius);
        const knobX = position.x + Math.cos(angle) * clampedDistance;
        const knobY = position.y + Math.sin(angle) * clampedDistance;
        
        knob.setPosition(knobX - position.x, knobY - position.y);
        
        // Calculate movement vector (normalized)
        const movementX = Math.cos(angle) * (clampedDistance / radius) * sensitivity;
        const movementY = Math.sin(angle) * (clampedDistance / radius) * sensitivity;
        
        // Emit movement event
        this.scene.events.emit('mobileJoystickMove', { x: movementX, y: movementY });
      }
    });

    this.scene.input.on('pointerup', () => {
      if (this.joystick) {
        knob.setPosition(0, 0);
        this.joystick.setVisible(false);
        this.joystick = null;
        
        // Emit stop movement event
        this.scene.events.emit('mobileJoystickStop');
      }
    });

    container.setVisible(false);
    this.joystick = container;
  }

  private createButtons() {
    Object.entries(this.config.buttons).forEach(([key, config]) => {
      const container = this.scene.add.container(config.position.x, config.position.y).setScrollFactor(0);
      
      // Button background
      const bg = this.scene.add.circle(0, 0, config.size, parseInt(config.color.substring(1, 7), 16)).setAlpha(0.8);
      
      // Button label
      const label = this.scene.add.text(0, 0, config.label, { fontSize: '16px', fontStyle: 'bold', color: '#ffffff' }).setOrigin(0.5);
      
      container.add([bg, label]);
      
      // Touch events
      bg.setInteractive({ useHandCursor: true });
      
      bg.on('pointerdown', () => {
        bg.setScale(0.9);
        this.scene.events.emit(`mobileButtonDown_${key}`);
      });

      bg.on('pointerup', () => {
        bg.setScale(1.0);
        this.scene.events.emit(`mobileButtonUp_${key}`);
      });

      this.buttons.set(key, container);
    });
  }

  // Destroy mobile controls
  destroy() {
    if (this.joystick) {
      this.joystick.destroy();
      this.joystick = null;
    }
    
    this.buttons.forEach(container => {
      container.destroy();
    });
    this.buttons.clear();
  }
}
