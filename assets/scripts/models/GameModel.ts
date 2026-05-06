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
  cascadeMinGroupSize: number;
  superTileThreshold: number;
  superTileRadius: number;
  scoring: {
    basePointsPerTile: number;
    bonusPointsPerExtra: number;
    bombPointsPerTile: number;
    superTilePointsPerTile: number;
    cascadeMultiplier: number;
    cascadeBonusPerLevel: number;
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
  rows: 5,
  cols: 5,
  targetScore: 5000,
  maxMoves: 25,
  maxShuffles: 3,
  maxBombCount: 3,
  maxTeleportCount: 5,
  bombRadius: 2,
  minGroupSize: 3,
  cascadeMinGroupSize: 4,
  superTileThreshold: 5,
  superTileRadius: 2,
  scoring: {
    basePointsPerTile: 10,
    bonusPointsPerExtra: 5,
    bombPointsPerTile: 15,
    superTilePointsPerTile: 20,
    cascadeMultiplier: 0.5,
    cascadeBonusPerLevel: 0.25,
  },
  animationDurations: {
    burnScaleUp: 0.1,
    burnScaleDown: 0.2,
    spawnScaleUp: 0.2,
    spawnScaleDown: 0.1,
    fall: 0.25,
    teleport: 0.3,
    shrink: 0.15,
  },
  tileColors: ["purple", "blue", "green", "yellow", "purple"] as const,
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

  /**
   * Добавляет очки с учетом каскадного множителя
   * @param points Базовые очки
   * @param cascadeLevel Уровень каскада (0 = первый клик, 1+ = каскадные удаления)
   * @returns Реально начисленные очки
   */
  addCascadeScore(points: number, cascadeLevel: number): number {
    const multiplier = 1 + (cascadeLevel * this.config.scoring.cascadeBonusPerLevel);
    const finalPoints = Math.floor(points * multiplier);
    this._score += finalPoints;
    return finalPoints;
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
