// IndexedDB Save/Load System for Pokémon: Legends of the Forgotten Realm
export interface SaveData {
  id: string;
  timestamp: number;
  playerName: string;
  classId: string;
  level: number;
  experience: number;
  attributePoints: number;
  skillPoints: number;
  attributes: {
    strength: number;
    dexterity: number;
    intelligence: number;
    vitality: number;
    wisdom: number;
    agility: number;
    luck: number;
    attack: number;
    defense: number;
    magicAttack: number;
    magicDefense: number;
    criticalChance: number;
    dodgeChance: number;
    blockChance: number;
    health: number;
    mana: number;
  };
  currentScene: string;
  position: { x: number; y: number };
  inventory: string[]; // EquipmentItem IDs
  equipped: { [slot: string]: string }; // EquipmentSlot -> EquipmentItem ID
  unlockedSkills: string[]; // SkillNode IDs
  questJournal: { [questId: string]: 'available' | 'active' | 'completed' | 'failed' };
  currentObjectives: { [objectiveId: string]: number };
  regionProgress: { [regionId: string]: number }; // 1-10 regions
  bossDefeated: { [bossId: string]: boolean };
}

export class SaveLoadManager {
  private dbName: string = 'PokemonLegendsForgottenRealm';
  private dbVersion: number = 1;
  private db: IDBDatabase | null = null;

  constructor() {}

  // Initialize IndexedDB
  async init(): Promise<boolean> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.dbVersion);

      request.onerror = () => {
        console.error('IndexedDB initialization failed:', request.error);
        reject(request.error);
      };

      request.onsuccess = () => {
        this.db = request.result;
        console.log('IndexedDB initialized successfully');
        resolve(true);
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result as IDBDatabase;
        
        // Create saves object store
        if (!db.objectStoreNames.contains('saves')) {
          const objectStore = db.createObjectStore('saves', { keyPath: 'id' });
          objectStore.createIndex('timestamp', 'timestamp', { unique: false });
          objectStore.createIndex('playerName', 'playerName', { unique: false });
        }

        // Create settings object store
        if (!db.objectStoreNames.contains('settings')) {
          const objectStore = db.createObjectStore('settings', { keyPath: 'key' });
        }
      };
    });
  }

  // Save game data
  async saveGame(saveData: SaveData): Promise<boolean> {
    if (!this.db) {
      console.error('IndexedDB not initialized');
      return false;
    }

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['saves'], 'readwrite');
      const objectStore = transaction.objectStore('saves');

      // Add timestamp
      saveData.timestamp = Date.now();

      const request = objectStore.put(saveData);

      request.onsuccess = () => {
        console.log('Game saved successfully:', saveData.id);
        resolve(true);
      };

      request.onerror = () => {
        console.error('Failed to save game:', request.error);
        reject(request.error);
      };
    });
  }

  // Load game data
  async loadGame(saveId: string): Promise<SaveData | null> {
    if (!this.db) {
      console.error('IndexedDB not initialized');
      return null;
    }

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['saves'], 'readonly');
      const objectStore = transaction.objectStore('saves');

      const request = objectStore.get(saveId);

      request.onsuccess = () => {
        const saveData = request.result as SaveData | undefined;
        if (saveData) {
          console.log('Game loaded successfully:', saveId);
          resolve(saveData);
        } else {
          console.log('Save not found:', saveId);
          resolve(null);
        }
      };

      request.onerror = () => {
        console.error('Failed to load game:', request.error);
        reject(request.error);
      };
    });
  }

  // List all saves
  async listSaves(): Promise<SaveData[]> {
    if (!this.db) {
      console.error('IndexedDB not initialized');
      return [];
    }

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['saves'], 'readonly');
      const objectStore = transaction.objectStore('saves');

      const request = objectStore.getAll();

      request.onsuccess = () => {
        const saves = request.result as SaveData[];
        console.log('Loaded saves:', saves.length);
        resolve(saves);
      };

      request.onerror = () => {
        console.error('Failed to list saves:', request.error);
        reject(request.error);
      };
    });
  }

  // Delete save
  async deleteSave(saveId: string): Promise<boolean> {
    if (!this.db) {
      console.error('IndexedDB not initialized');
      return false;
    }

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['saves'], 'readwrite');
      const objectStore = transaction.objectStore('saves');

      const request = objectStore.delete(saveId);

      request.onsuccess = () => {
        console.log('Save deleted successfully:', saveId);
        resolve(true);
      };

      request.onerror = () => {
        console.error('Failed to delete save:', request.error);
        reject(request.error);
      };
    });
  }

  // Save settings
  async saveSettings(key: string, value: any): Promise<boolean> {
    if (!this.db) {
      console.error('IndexedDB not initialized');
      return false;
    }

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['settings'], 'readwrite');
      const objectStore = transaction.objectStore('settings');

      const setting = { key, value };
      const request = objectStore.put(setting);

      request.onsuccess = () => {
        console.log('Setting saved successfully:', key);
        resolve(true);
      };

      request.onerror = () => {
        console.error('Failed to save setting:', request.error);
        reject(request.error);
      };
    });
  }

  // Load settings
  async loadSettings(key: string): Promise<any | null> {
    if (!this.db) {
      console.error('IndexedDB not initialized');
      return null;
    }

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction(['settings'], 'readonly');
      const objectStore = transaction.objectStore('settings');

      const request = objectStore.get(key);

      request.onsuccess = () => {
        const setting = request.result as { key: string; value: any } | undefined;
        if (setting) {
          console.log('Setting loaded successfully:', key);
          resolve(setting.value);
        } else {
          console.log('Setting not found:', key);
          resolve(null);
        }
      };

      request.onerror = () => {
        console.error('Failed to load setting:', request.error);
        reject(request.error);
      };
    });
  }

  // Close database
  close() {
    if (this.db) {
      this.db.close();
      this.db = null;
      console.log('IndexedDB closed');
    }
  }
}

// Global instance for game use
export const saveLoadManager = new SaveLoadManager();
