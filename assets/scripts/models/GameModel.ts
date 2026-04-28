import {
  GameSettings,
  TileColors,
  Scoring,
  AnimationDurations,
  BoardLogic,
  BoardConfig,
} from "../constants/GameConstants";

export enum GameState {
  Playing = "playing",
  Win = "win",
  Lose = "lose",
}

export interface GameConfig {
  rows: number;
  cols: number;
  targetScore: number;
  maxMoves: number;
  maxShuffles: number;
  maxBombCount: number;
  maxTeleportCount: number;
  bombRadius: number;
  minGroupSize: number;
  superTileThreshold: number;
  superTileRadius: number;
  scoring: {
    basePointsPerTile: number;
    bonusPointsPerExtra: number;
    bombPointsPerTile: number;
    superTilePointsPerTile: number;
  };
  animationDurations: {
    burnScaleUp: number;
    burnScaleDown: number;
    spawnScaleUp: number;
    spawnScaleDown: number;
    fall: number;
    teleport: number;
    shrink: number;
  };
  tileColors: readonly string[];
}

export const DEFAULT_GAME_CONFIG: GameConfig = {
  rows: BoardConfig.DEFAULT_ROWS,
  cols: BoardConfig.DEFAULT_COLS,
  targetScore: GameSettings.DEFAULT_TARGET_SCORE,
  maxMoves: GameSettings.DEFAULT_MAX_MOVES,
  maxShuffles: GameSettings.MAX_SHUFFLES,
  maxBombCount: GameSettings.MAX_BOMB_COUNT,
  maxTeleportCount: GameSettings.MAX_TELEPORT_COUNT,
  bombRadius: GameSettings.DEFAULT_BOMB_RADIUS,
  minGroupSize: BoardLogic.MIN_GROUP_SIZE,
  superTileThreshold: BoardLogic.SUPER_TILE_THRESHOLD,
  superTileRadius: BoardLogic.SUPER_TILE_RADIUS,
  scoring: {
    basePointsPerTile: Scoring.BASE_POINTS_PER_TILE,
    bonusPointsPerExtra: Scoring.BONUS_POINTS_PER_EXTRA,
    bombPointsPerTile: Scoring.BOMB_POINTS_PER_TILE,
    superTilePointsPerTile: Scoring.SUPER_TILE_POINTS_PER_TILE,
  },
  animationDurations: {
    burnScaleUp: AnimationDurations.BURN_SCALE_UP,
    burnScaleDown: AnimationDurations.BURN_SCALE_DOWN,
    spawnScaleUp: AnimationDurations.SPAWN_SCALE_UP,
    spawnScaleDown: AnimationDurations.SPAWN_SCALE_DOWN,
    fall: AnimationDurations.FALL,
    teleport: AnimationDurations.TELEPORT,
    shrink: AnimationDurations.SHRINK,
  },
  tileColors: TileColors,
};

export enum BoosterType {
  None = "none",
  Bomb = "bomb",
  Teleport = "teleport",
}

export class GameModel {
  readonly config: GameConfig;
  private _score: number = 0;
  private _movesLeft: number;
  private _state: GameState = GameState.Playing;
  private _shufflesLeft: number;
  private _activeBooster: BoosterType = BoosterType.None;
  private _bombRadius: number;
  private _bombCount: number;
  private _teleportCount: number;

  constructor(config: GameConfig = DEFAULT_GAME_CONFIG) {
    this.config = config;
    this._movesLeft = config.maxMoves;
    this._shufflesLeft = config.maxShuffles;
    this._bombRadius = config.bombRadius;
    this._bombCount = config.maxBombCount;
    this._teleportCount = config.maxTeleportCount;
  }

  get score(): number {
    return this._score;
  }
  get movesLeft(): number {
    return this._movesLeft;
  }
  get state(): GameState {
    return this._state;
  }
  get isPlaying(): boolean {
    return this._state === GameState.Playing;
  }
  get shufflesLeft(): number {
    return this._shufflesLeft;
  }
  get activeBooster(): BoosterType {
    return this._activeBooster;
  }
  get bombRadius(): number {
    return this._bombRadius;
  }
  get bombCount(): number {
    return this._bombCount;
  }
  get teleportCount(): number {
    return this._teleportCount;
  }

  addScore(points: number): void {
    this._score += points;
  }

  spendMove(): void {
    this._movesLeft = Math.max(0, this._movesLeft - 1);
  }

  evaluateState(hasValidGroup: boolean): GameState {
    if (this._score >= this.config.targetScore) {
      this._state = GameState.Win;
    } else if (this._movesLeft <= 0 || !hasValidGroup) {
      this._state = GameState.Lose;
    }
    return this._state;
  }

  useShuffle(): boolean {
    if (this._shufflesLeft <= 0) return false;
    this._shufflesLeft--;
    return true;
  }

  activateBooster(type: BoosterType): void {
    if (type === BoosterType.Bomb && this._bombCount <= 0) return;
    if (type === BoosterType.Teleport && this._teleportCount <= 0) return;

    this._activeBooster =
      this._activeBooster === type ? BoosterType.None : type;
  }

  spendBooster(type: BoosterType): void {
    if (type === BoosterType.Bomb)
      this._bombCount = Math.max(0, this._bombCount - 1);
    if (type === BoosterType.Teleport)
      this._teleportCount = Math.max(0, this._teleportCount - 1);
  }

  deactivateBooster(): void {
    this._activeBooster = BoosterType.None;
  }

  reset(): void {
    this._score = 0;
    this._movesLeft = this.config.maxMoves;
    this._state = GameState.Playing;
    this._shufflesLeft = this.config.maxShuffles;
    this._activeBooster = BoosterType.None;
    this._bombCount = this.config.maxBombCount;
    this._teleportCount = this.config.maxTeleportCount;
  }
}
