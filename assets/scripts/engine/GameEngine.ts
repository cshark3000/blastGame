import { BoardModel } from "../models/BoardModel";
import {
  GameModel,
  GameConfig,
  GameState,
  BoosterType,
} from "../models/GameModel";
import { TileModel, TileType, TileColor } from "../models/TileModel";
import { FallResult } from "../logic/ILogicResult";
import { BlastLogic } from "../logic/BlastLogic";
import { FallLogic } from "../logic/FallLogic";
import { ShuffleLogic } from "../logic/ShuffleLogic";
import { BombLogic } from "../logic/BombLogic";
import { TeleportLogic } from "../logic/TeleportLogic";
import { SuperTileLogic } from "../logic/SuperTileLogic";
import {
  IBlastLogic,
  IFallLogic,
  IShuffleLogic,
  IBombLogic,
  ITeleportLogic,
  ISuperTileLogic,
} from "../logic/ILogicInterfaces";

export interface GameEngineDeps {
  blastLogic: IBlastLogic;
  fallLogic: IFallLogic;
  shuffleLogic: IShuffleLogic;
  bombLogic: IBombLogic;
  teleportLogic: ITeleportLogic;
  superTileLogic: ISuperTileLogic;
}

export interface MoveResult {
  score: number;
  burned: TileModel[];
  fallen: FallResult["fallen"];
  spawned: TileModel[];
  superTileSpawned: TileModel | null;
  state: GameState;
}

export class GameEngine {
  private readonly _boardModel: BoardModel;
  private readonly _gameModel: GameModel;
  private readonly _deps: GameEngineDeps;

  constructor(config: GameConfig, deps?: Partial<GameEngineDeps>) {
    this._boardModel = new BoardModel(config.rows, config.cols);
    this._gameModel = new GameModel(config);

    const defaultDeps = this._createDefaultDeps(config);
    this._deps = { ...defaultDeps, ...deps };
  }

  get board(): BoardModel {
    return this._boardModel;
  }
  get game(): GameModel {
    return this._gameModel;
  }

  start(colors: TileColor[]): void {
    this._gameModel.reset();
    this._boardModel.fillRandom(colors);
  }

  handleClick(row: number, col: number): MoveResult | null {
    const tile = this._boardModel.getTile(row, col);
    if (!tile) return null;

    if (this._gameModel.activeBooster === BoosterType.Teleport) {
      return null;
    }

    if (tile.type === TileType.Super) {
      return this._handleSuperTile(row, col);
    }

    const group = this._deps.blastLogic.findGroup(this._boardModel, row, col);
    if (group.length < this._gameModel.config.minGroupSize) {
      return null;
    }

    return this._handleNormalClick(tile, group);
  }

  handleBomb(row: number, col: number): MoveResult | null {
    const bombResult = this._deps.bombLogic.burn(
      this._boardModel,
      row,
      col,
      this._gameModel.bombRadius,
    );

    this._gameModel.addScore(bombResult.score);
    this._gameModel.spendBooster(BoosterType.Bomb);

    const fallResult = this._deps.fallLogic.applyGravity(this._boardModel);
    const hasGroup = this._deps.blastLogic.hasAnyValidGroup(this._boardModel);
    const state = this._gameModel.evaluateState(hasGroup);

    return {
      score: bombResult.score,
      burned: bombResult.burned,
      fallen: fallResult.fallen,
      spawned: fallResult.spawned,
      superTileSpawned: null,
      state,
    };
  }

  handleTeleportSwap(
    rowA: number,
    colA: number,
    rowB: number,
    colB: number,
  ): MoveResult | null {
    const result = this._deps.teleportLogic.swap(
      this._boardModel,
      rowA,
      colA,
      rowB,
      colB,
    );
    if (!result) return null;

    this._gameModel.spendBooster(BoosterType.Teleport);

    const hasGroup = this._deps.blastLogic.hasAnyValidGroup(this._boardModel);
    const state = this._gameModel.evaluateState(hasGroup);

    return {
      score: 0,
      burned: [],
      fallen: [] as FallResult["fallen"],
      spawned: [],
      superTileSpawned: null,
      state,
    };
  }

  checkAndShuffle(): boolean {
    while (!this._deps.blastLogic.hasAnyValidGroup(this._boardModel)) {
      const canShuffle = this._gameModel.useShuffle();
      if (!canShuffle) return false;
      this._deps.shuffleLogic.shuffle(this._boardModel);
    }
    return true;
  }

  finalizeMove(): { hasValidGroup: boolean; state: GameState } {
    const hasGroup = this._deps.blastLogic.hasAnyValidGroup(this._boardModel);
    const state = this._gameModel.evaluateState(hasGroup);
    return { hasGroup, state };
  }

  private _handleNormalClick(tile: TileModel, group: TileModel[]): MoveResult {
    const blastResult = this._deps.blastLogic.burn(this._boardModel, group);
    this._gameModel.addScore(blastResult.score);
    this._gameModel.spendMove();

    const fallResult = this._deps.fallLogic.applyGravity(this._boardModel);

    const superTile = this._deps.superTileLogic.tryCreateSuperTile(
      this._boardModel,
      group,
      tile.row,
      tile.col,
    );

    const hasGroup = this._deps.blastLogic.hasAnyValidGroup(this._boardModel);
    const state = this._gameModel.evaluateState(hasGroup);

    return {
      score: blastResult.score,
      burned: blastResult.burned,
      fallen: fallResult.fallen,
      spawned: fallResult.spawned,
      superTileSpawned: superTile,
      state,
    };
  }

  private _handleSuperTile(row: number, col: number): MoveResult {
    const result = this._deps.superTileLogic.activate(
      this._boardModel,
      row,
      col,
    );
    this._gameModel.addScore(result.score);
    this._gameModel.spendMove();

    const fallResult = this._deps.fallLogic.applyGravity(this._boardModel);
    const hasGroup = this._deps.blastLogic.hasAnyValidGroup(this._boardModel);
    const state = this._gameModel.evaluateState(hasGroup);

    return {
      score: result.score,
      burned: result.burned,
      fallen: fallResult.fallen,
      spawned: fallResult.spawned,
      superTileSpawned: null,
      state,
    };
  }

  private _createDefaultDeps(config: GameConfig): GameEngineDeps {
    return {
      blastLogic: new BlastLogic(config),
      fallLogic: new FallLogic(config),
      shuffleLogic: new ShuffleLogic(),
      bombLogic: new BombLogic(config),
      teleportLogic: new TeleportLogic(),
      superTileLogic: new SuperTileLogic(config),
    };
  }
}
