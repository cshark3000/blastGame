import { BoardModel } from "../models/BoardModel";
import { GameModel, BoosterType } from "../models/GameModel";
import { IMoveCommand, MoveResult } from "./IMoveCommand";
import { ITeleportLogic } from "../logic/ILogicInterfaces";
import { IBlastLogic } from "../logic/ILogicInterfaces";

export class TeleportCommand implements IMoveCommand {
    constructor(
        private _board: BoardModel,
        private _game: GameModel,
        private _teleportLogic: ITeleportLogic,
        private _blastLogic: IBlastLogic
    ) {}

    execute(rowA: number, colA: number, rowB: number, colB: number): MoveResult | null {
        const result = this._teleportLogic.swap(this._board, rowA, colA, rowB, colB);
        if (!result) return null;

        this._game.spendBooster(BoosterType.Teleport);

        const hasGroup = this._blastLogic.hasAnyValidGroup(this._board);
        const state = this._game.evaluateState(hasGroup);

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
