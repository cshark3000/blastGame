import { BoardModel } from "../models/BoardModel";
import {
  GameModel,
  GameConfig,
  GameState,
  BoosterType,
} from "../models/GameModel";
import { TileType, TileColor } from "../models/TileModel";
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
import { TeleportCommand } from "../commands/TeleportCommand";
import { NormalClickCommand } from "../commands/NormalClickCommand";
import { BombCommand } from "../commands/BombCommand";
import { SuperTileCommand } from "../commands/SuperTileCommand";
import { MoveResult } from "../commands/IMoveCommand";
import BoardView from "../views/BoardView";

export { MoveResult };

export interface GameEngineDeps {
  blastLogic: IBlastLogic;
  fallLogic: IFallLogic;
  shuffleLogic: IShuffleLogic;
  bombLogic: IBombLogic;
  teleportLogic: ITeleportLogic;
  superTileLogic: ISuperTileLogic;
  boardView: BoardView;
}

export class GameEngine {
  private readonly _boardModel: BoardModel;
  private readonly _gameModel: GameModel;
  private readonly _deps: GameEngineDeps;
  private readonly _teleportCommand: TeleportCommand;
  private readonly _normalClickCommand: NormalClickCommand;
  private readonly _bombCommand: BombCommand;
  private readonly _superTileCommand: SuperTileCommand;

  constructor(
    config: GameConfig,
    boardView: BoardView,
    deps?: Partial<GameEngineDeps>,
  ) {
    this._boardModel = new BoardModel(config.rows, config.cols);
    this._gameModel = new GameModel(config);

    const defaultDeps = this._createDefaultDeps(config, boardView);
    this._deps = { ...defaultDeps, ...deps };

    this._teleportCommand = new TeleportCommand(
      this._boardModel,
      this._gameModel,
      this._deps.teleportLogic,
      this._deps.blastLogic,
      this._deps.boardView,
    );

    this._normalClickCommand = new NormalClickCommand(
      this._boardModel,
      this._gameModel,
      this._deps.blastLogic,
      this._deps.fallLogic,
      this._deps.superTileLogic,
    );

    this._bombCommand = new BombCommand(
      this._boardModel,
      this._gameModel,
      this._deps.bombLogic,
      this._deps.blastLogic,
      this._deps.fallLogic,
    );

    this._superTileCommand = new SuperTileCommand(
      this._boardModel,
      this._gameModel,
      this._deps.blastLogic,
      this._deps.fallLogic,
      this._deps.superTileLogic,
    );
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
    console.log('click');
    const tile = this._boardModel.getTile(row, col);
    if (!tile) return null;

    if (this._gameModel.activeBooster === BoosterType.Teleport) {
      return this._teleportCommand.execute(row, col);
    }

    if (this._gameModel.activeBooster === BoosterType.Bomb) {
      this._gameModel.deactivateBooster();
      return this._bombCommand.execute(row, col);
    }

    if (tile.type === TileType.Super) {
      return this._superTileCommand.execute(row, col);
    }

    const group = this._deps.blastLogic.findGroup(
      this._boardModel,
      row,
      col,
      this._gameModel.config.minGroupSize,
    );
    console.log(`group:`);
    console.log(group);
    if (group.length < this._gameModel.config.minGroupSize) {
      return null;
    }

    return this._normalClickCommand.execute(tile, group);
  }

  checkAndShuffle(): boolean {
    while (!this._deps.blastLogic.hasAnyValidGroup(
      this._boardModel,
      this._gameModel.config.minGroupSize,
    )) {
      const canShuffle = this._gameModel.useShuffle();
      if (!canShuffle) return false;
      this._deps.shuffleLogic.shuffle(this._boardModel);
    }
    return true;
  }

  finalizeMove(): { hasValidGroup: boolean; state: GameState } {
    // Проверяем наличие групп для обычного клика (minGroupSize = 3)
    const hasGroup = this._deps.blastLogic.hasAnyValidGroup(
      this._boardModel,
      this._gameModel.config.minGroupSize,
    );
    const state = this._gameModel.evaluateState(hasGroup);
    return { hasGroup, state };
  }

  private _createDefaultDeps(
    config: GameConfig,
    boardView: BoardView,
  ): GameEngineDeps {
    return {
      blastLogic: new BlastLogic(config),
      fallLogic: new FallLogic(config),
      shuffleLogic: new ShuffleLogic(),
      bombLogic: new BombLogic(config),
      teleportLogic: new TeleportLogic(),
      superTileLogic: new SuperTileLogic(config),
      boardView: boardView,
    };
  }
}
