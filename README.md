# Pokémon: Legends of the Forgotten Realm

## Project Overview
A browser-based 2D fantasy action RPG combining inspirations from Inotia 4, Pokémon Mystery Dungeon, Diablo, Ragnarok Online, CrossCode, and Octopath Traveler.

## Development Status
**Phase 1 — Core Gameplay (COMPLETE)**
- [x] Game engine setup (Phaser 3 + TypeScript + Vite)
- [x] Main menu and character selection (10 classes)
- [x] Character movement and camera system
- [x] Basic combat engine framework (Directional attacks, Projectiles, Combos, Cooldowns, Dodge, Block/Parry/Counter, Status Effects for all 10 classes)

**Phase 2 — RPG Progression & World (IN PROGRESS)**
- [x] Starting village: Willowbrook Village (NPCs, Quests, Buildings, Portal)
- [ ] Whispering Forest (Region 2)
- [ ] Forgotten Dungeon (Region 3)
- [ ] ... (Regions 4-10)
- [ ] Complete class abilities and skill trees (3 branches per class)
- [ ] Equipment and inventory system (11 slots, 7 rarities)
- [ ] Character statistics and leveling (Max 100, milestones)
- [ ] Quests and NPC dialogue
- [ ] Merchants and crafting

**Phase 3 — World Expansion & Final Polish (PENDING)**
- [ ] Additional regions and story chapters
- [ ] Additional enemies and bosses
- [ ] Class advancement and companion system
- [ ] Hidden areas
- [ ] Save and load system (IndexedDB)
- [ ] Boss Defeat & Final Build

## Controls
### Desktop
- **WASD / Arrow Keys**: Movement
- **J**: Basic Attack
- **K**: Secondary Attack / Block / Parry
- **Space**: Dodge
- **Shift**: Sprint
- **1–6**: Active Abilities
- **R**: Ultimate Ability
- **Q**: Quick Health Consumable
- **E**: Interact (NPCs, Portals, Buildings)
- **I**: Inventory
- **C**: Character Info
- **K**: Skill Tree
- **M**: World Map
- **L**: Quest Journal
- **Esc**: Pause Menu

### Mobile
- Virtual movement joystick
- Basic attack, dodge, skill buttons, and context interaction

## Installation & Running
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server (Live Preview):
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Project Structure
```text
src/
  game/
    scenes/         # Game scenes (ClassSelection, GameScene, VillageScene, ForestScene, DungeonScene, etc.)
    entities/       # Base entities and physics
    characters/     # Playable classes (Knight, Paladin, etc.)
    enemies/        # Enemy AI and archetypes
    bosses/         # Boss encounters and phases
    combat/         # Real-time combat system and hit detection
    abilities/      # Class-specific skills and resources
    animation/      # Sprite sets and animation metadata
    ai/             # Enemy behavior states
    inventory/      # Item management and loot
    equipment/      # Gear slots and rarity system
    progression/    # Leveling and class advancement
    quests/         # Data-driven quest system
    dialogue/       # NPC interaction and branching
    world/          # Regions and map transitions
    dungeons/       # Dungeon categories and puzzles
    crafting/       # Economy and crafting recipes
    companions/     # Party system and AI
    audio/          # Music and sound effects
    effects/        # Visual effects and particles
    systems/        # Persistence, pooling, optimization
    save/           # IndexedDB persistence
    ui/             # Fantasy-themed interfaces
  data/             # JSON definitions for content
    classes/
    skills/
    items/
    enemies/
    quests/
    npcs/
    maps/
    loot/
  assets/           # Pixel art, tilesets, audio
    characters/
    enemies/
    bosses/
    tilesets/
    portraits/
    animations/
    effects/
    icons/
    audio/
```

## Classes
1. **Knight** (Cubone-inspired) — Balanced melee damage and defense
2. **Paladin** (Squirtle-inspired) — Tank, healer, and defensive support
3. **Flameblade** (Charmander-inspired) — Hybrid melee and fire damage
4. **Berserker** (Totodile-inspired) — High-risk, high-damage melee
5. **Ranger** (Treecko-inspired) — Ranged physical damage and mobility
6. **Monk** (Riolu-inspired) — Fast melee and aura manipulation
7. **Warlock** (Gengar-inspired) — Dark magic and enemy control
8. **Druid** (Bulbasaur-inspired) — Nature magic and battlefield control
9. **Rogue** (Croagunk-inspired) — Assassination, stealth, and burst
10. **Pyromancer** (Cyndaquil-inspired) — Ranged elemental magic

## Reference Images
The project incorporates visual direction from the provided reference sheets (FB_IMG_1786679631345.jpg through FB_IMG_1786679554319.jpg) for character proportions, silhouettes, clothing, and color palettes.

## License
MIT (Original repository: kimpoy813/pokerpg)
