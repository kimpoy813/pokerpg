import Phaser from 'phaser'

/**
 * Procedural placeholder textures.
 *
 * The original scenes loaded every sprite from via.placeholder.com, which is
 * unreliable (and often blocked/CORS-fails), leaving the game on a black
 * screen. These textures are generated once with Phaser Graphics so the game
 * runs fully offline and on Vercel with no external assets.
 */

interface BoxSpec {
  key: string
  w: number
  h: number
  fill: number
  border?: number
}

const BOXES: BoxSpec[] = [
  // Players (64x64) — one distinct colour per class
  { key: 'player_knight', w: 64, h: 64, fill: 0xbdc3c7, border: 0x2c3e50 },
  { key: 'player_paladin', w: 64, h: 64, fill: 0xf1c40f, border: 0x7d6608 },
  { key: 'player_flameblade', w: 64, h: 64, fill: 0xe67e22, border: 0x7e5109 },
  { key: 'player_berserker', w: 64, h: 64, fill: 0xe74c3c, border: 0x78281f },
  { key: 'player_ranger', w: 64, h: 64, fill: 0x2ecc71, border: 0x145a32 },
  { key: 'player_monk', w: 64, h: 64, fill: 0x3498db, border: 0x154360 },
  { key: 'player_warlock', w: 64, h: 64, fill: 0x9b59b6, border: 0x4a235a },
  { key: 'player_druid', w: 64, h: 64, fill: 0x1abc9c, border: 0x0e6655 },
  { key: 'player_rogue', w: 64, h: 64, fill: 0x95a5a6, border: 0x2e4053 },
  { key: 'player_pyromancer', w: 64, h: 64, fill: 0xd35400, border: 0x784212 },
  // NPCs (32x32)
  { key: 'npc_elder', w: 32, h: 32, fill: 0xf1c40f, border: 0x7d6608 },
  { key: 'npc_merchant', w: 32, h: 32, fill: 0xe67e22, border: 0x7e5109 },
  { key: 'npc_druid', w: 32, h: 32, fill: 0x2ecc71, border: 0x145a32 },
  { key: 'npc_ranger', w: 32, h: 32, fill: 0x27ae60, border: 0x145a32 },
  { key: 'npc_king', w: 32, h: 32, fill: 0x8e44ad, border: 0x4a235a },
  { key: 'npc_scholar', w: 32, h: 32, fill: 0x34495e, border: 0x1a252f },
  // Buildings (64x64)
  { key: 'building_house', w: 64, h: 64, fill: 0xbdc3c7, border: 0x2c3e50 },
  { key: 'building_shop', w: 64, h: 64, fill: 0x95a5a6, border: 0x2e4053 },
  { key: 'building_treehouse', w: 64, h: 64, fill: 0x8b4513, border: 0x4e260b },
  { key: 'building_shrine', w: 64, h: 64, fill: 0x228b22, border: 0x145a32 },
  { key: 'building_throne', w: 64, h: 64, fill: 0xc0392b, border: 0x641e16 },
  { key: 'building_library', w: 64, h: 64, fill: 0x95a5a6, border: 0x2e4053 },
  // Portals (32x32)
  { key: 'portal_village', w: 32, h: 32, fill: 0x27ae60, border: 0xffffff },
  { key: 'portal_forest', w: 32, h: 32, fill: 0x2ecc71, border: 0xffffff },
  { key: 'portal_dungeon', w: 32, h: 32, fill: 0x8e44ad, border: 0xffffff },
  // Enemies
  { key: 'enemy_goblin', w: 32, h: 32, fill: 0xc0392b, border: 0x641e16 },
  { key: 'enemy_spirit', w: 32, h: 32, fill: 0x9b59b6, border: 0x4a235a },
  { key: 'enemy_wolf', w: 32, h: 32, fill: 0x34495e, border: 0x1a252f },
  { key: 'enemy_skeleton', w: 32, h: 32, fill: 0xbdc3c7, border: 0x2c3e50 },
  { key: 'enemy_boss', w: 64, h: 64, fill: 0xe74c3c, border: 0x641e16 },
  // Projectile
  { key: 'bone_blade', w: 16, h: 16, fill: 0xffffff, border: 0x000000 }
]

interface BgSpec {
  key: string
  w: number
  h: number
  fill: number
  accent: number
}

const BACKGROUNDS: BgSpec[] = [
  { key: 'background', w: 800, h: 600, fill: 0x2c3e50, accent: 0x34495e },
  { key: 'village', w: 800, h: 600, fill: 0x27ae60, accent: 0x229954 },
  { key: 'village_bg', w: 1600, h: 1200, fill: 0x27ae60, accent: 0x229954 },
  { key: 'forest_bg', w: 1600, h: 1200, fill: 0x228b22, accent: 0x1e8449 },
  { key: 'dungeon_bg', w: 1600, h: 1200, fill: 0x2c3e50, accent: 0x1a252f }
]

/** Generate every placeholder texture once. Safe to call from any scene. */
export function ensureTextures(scene: Phaser.Scene): void {
  if (scene.textures.exists('player_knight')) return

  const g = scene.make.graphics({ x: 0, y: 0 }, false)

  for (const spec of BOXES) {
    g.clear()
    g.fillStyle(spec.fill, 1)
    g.fillRect(0, 0, spec.w, spec.h)
    // Inner detail so sprites read as characters/objects, not flat squares.
    const inset = Math.max(4, Math.floor(Math.min(spec.w, spec.h) / 5))
    g.fillStyle(0xffffff, 0.25)
    g.fillRect(inset, inset, spec.w - inset * 2, spec.h - inset * 2)
    if (spec.border !== undefined) {
      g.lineStyle(3, spec.border, 1)
      g.strokeRect(1, 1, spec.w - 2, spec.h - 2)
    }
    g.generateTexture(spec.key, spec.w, spec.h)
  }

  for (const spec of BACKGROUNDS) {
    g.clear()
    g.fillStyle(spec.fill, 1)
    g.fillRect(0, 0, spec.w, spec.h)
    // Deterministic decorative pattern (no Math.random so layout is stable).
    g.fillStyle(spec.accent, 1)
    const step = 128
    for (let y = step / 2; y < spec.h; y += step) {
      for (let x = step / 2; x < spec.w; x += step) {
        const offset = ((x + y) / step) % 2 === 0 ? 0 : step / 4
        g.fillCircle(x + offset, y, 26)
      }
    }
    g.lineStyle(4, 0x000000, 0.35)
    g.strokeRect(2, 2, spec.w - 4, spec.h - 4)
    g.generateTexture(spec.key, spec.w, spec.h)
  }

  g.destroy()
}
