import { BoardModel } from "../models/BoardModel";
import { GameModel } from "../models/GameModel";
import { IMoveCommand, MoveResult } from "./IMoveCommand";
import {
  IFallLogic,
  ISuperTileLogic,
} from "../logic/ILogicInterfaces";
import { IBlastLogic } from "../logic/ILogicInterfaces";
import { TileModel } from "../models/TileModel";

export class NormalClickCommand implements IMoveCommand {
  constructor(
    private _board: BoardModel,
    private _game: GameModel,
    private _blastLogic: IBlastLogic,
    private _fallLogic: IFallLogic,
    private _superTileLogic: ISuperTileLogic,
  ) {}

  execute(tile: TileModel, group: TileModel[]): MoveResult {
    const blastResult = this._blastLogic.burn(this._board, group);
    this._game.addScore(blastResult.score);
    this._game.spendMove();

    const fallResult = this._fallLogic.applyGravity(this._board);

    const superTile = this._superTileLogic.tryCreateSuperTile(
      this._board,
      group,
      tile.row,
      tile.col,
    );

    const hasGroup = this._blastLogic.hasAnyValidGroup(this._board);
    const state = this._game.evaluateState(hasGroup);

    return {
      score: blastResult.score,
      burned: blastResult.burned,
      fallen: fallResult.fallen,
      spawned: fallResult.spawned,
      superTileSpawned: superTile,
      state,
    };
  }
}
