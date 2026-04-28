import { BoardModel } from "../models/BoardModel";
import { GameModel } from "../models/GameModel";
import { IMoveCommand, MoveResult } from "./IMoveCommand";
import {
  IFallLogic,
  ISuperTileLogic,
} from "../logic/ILogicInterfaces";
import { IBlastLogic } from "../logic/ILogicInterfaces";

export class SuperTileCommand implements IMoveCommand {
  constructor(
    private _board: BoardModel,
    private _game: GameModel,
    private _blastLogic: IBlastLogic,
    private _fallLogic: IFallLogic,
    private _superTileLogic: ISuperTileLogic,
  ) {}

  execute(row: number, col: number): MoveResult {
    const result = this._superTileLogic.activate(this._board, row, col);
    this._game.addScore(result.score);
    this._game.spendMove();

    const fallResult = this._fallLogic.applyGravity(this._board);
    const hasGroup = this._blastLogic.hasAnyValidGroup(this._board);
    const state = this._game.evaluateState(hasGroup);

    return {
      score: result.score,
      burned: result.burned,
      fallen: fallResult.fallen,
      spawned: fallResult.spawned,
      superTileSpawned: null,
      state,
    };
  }
}
