export const BoardConfig = {
  DEFAULT_ROWS: 9,
  DEFAULT_COLS: 7,
} as const;

export const GameSettings = {
  DEFAULT_TARGET_SCORE: 10000,
  DEFAULT_MAX_MOVES: 25,
  MAX_SHUFFLES: 3,
  MAX_BOMB_COUNT: 3,
  MAX_TELEPORT_COUNT: 5,
  DEFAULT_BOMB_RADIUS: 2,
} as const;

export const Scoring = {
  BASE_POINTS_PER_TILE: 10,
  BONUS_POINTS_PER_EXTRA: 5,
  BOMB_POINTS_PER_TILE: 15,
  SUPER_TILE_POINTS_PER_TILE: 20,
} as const;

export const BoardLogic = {
  MIN_GROUP_SIZE: 3,
  SUPER_TILE_THRESHOLD: 5,
  SUPER_TILE_RADIUS: 2,
} as const;

export const AnimationDurations = {
  BURN_SCALE_UP: 0.1,
  BURN_SCALE_DOWN: 0.2,
  SPAWN_SCALE_UP: 0.2,
  SPAWN_SCALE_DOWN: 0.1,
  FALL: 0.25,
  TELEPORT: 0.3,
  SHRINK: 0.15,
} as const;

export const TileColors = ["red", "blue", "green", "yellow", "purple"] as const;
