import { BoardModel } from "../models/BoardModel";
import { GameModel, BoosterType, GameState } from "../models/GameModel";
import { IMoveCommand, MoveResult } from "./IMoveCommand";
import { ITeleportLogic } from "../logic/ILogicInterfaces";
import { IBlastLogic } from "../logic/ILogicInterfaces";
import BoardView from "../views/BoardView";

export class TeleportCommand implements IMoveCommand {
  private _teleportFirstTile: { row: number; col: number } | null;

  constructor(
    private _board: BoardModel,
    private _game: GameModel,
    private _teleportLogic: ITeleportLogic,
    private _blastLogic: IBlastLogic,
    private _boardView: BoardView,
  ) {}

  execute(row: number, col: number): MoveResult | null {
    if (!this._teleportFirstTile) {
      this._teleportFirstTile = { row, col };
      this._boardView.highlightTile(row, col, true);
      return {
        score: 0,
        burned: [],
        fallen: [],
        spawned: [],
        superTileSpawned: null,
        state: GameState.Playing,
        teleportFirstTile: this._teleportFirstTile,
      };
    }
    if (
      this._teleportFirstTile.row === row &&
      this._teleportFirstTile.col === col
    ) {
      this._teleportFirstTile = null;
      this._boardView.highlightTile(row, col, false);
      return {
        score: 0,
        burned: [],
        fallen: [],
        spawned: [],
        superTileSpawned: null,
        state: GameState.Playing,
        teleportFirstTile: null,
      };
    }
    const { row: rowA, col: colA } = this._teleportFirstTile;
    this._boardView.highlightTile(rowA, colA, false);
    const result = this._teleportLogic.swap(this._board, rowA, colA, row, col);

    if (!result) return null;

    this._game.spendBooster(BoosterType.Teleport);
    this._game.deactivateBooster();
    this._teleportFirstTile = null;

    const hasGroup = this._blastLogic.hasAnyValidGroup(this._board);
    const state = this._game.evaluateState(hasGroup);

    this._boardView.animateTeleport(rowA, colA, row, col);

    return {
      score: 0,
      burned: [],
      fallen: [],
      spawned: [],
      superTileSpawned: null,
      state,
    };
  }
}
