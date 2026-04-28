import { BoardModel } from "../models/BoardModel";
import { GameModel, BoosterType } from "../models/GameModel";
import { IMoveCommand, MoveResult } from "./IMoveCommand";
import { IBombLogic, IFallLogic } from "../logic/ILogicInterfaces";
import { IBlastLogic } from "../logic/ILogicInterfaces";

export class BombCommand implements IMoveCommand {
    constructor(
        private _board: BoardModel,
        private _game: GameModel,
        private _bombLogic: IBombLogic,
        private _blastLogic: IBlastLogic,
        private _fallLogic: IFallLogic,
    ) {}

    execute(row: number, col: number): MoveResult | null {
        const result = this._bombLogic.burn(this._board, row, col, this._game.bombRadius);
        this._game.addScore(result.score);
        this._game.spendBooster(BoosterType.Bomb);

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
