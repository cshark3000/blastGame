import { BoardModel } from "../models/BoardModel";
import { GameModel, GameState } from "../models/GameModel";
import { TileModel } from "../models/TileModel";
import { FallResult } from "../logic/ILogicResult";
import { IBlastLogic } from "../logic/ILogicInterfaces";
import { IFallLogic } from "../logic/ILogicInterfaces";
import { IBombLogic } from "../logic/ILogicInterfaces";
import { ISuperTileLogic } from "../logic/ILogicInterfaces";
import { ITeleportLogic } from "../logic/ILogicInterfaces";

export interface MoveResult {
    score: number;
    burned: TileModel[];
    fallen: FallResult["fallen"];
    spawned: TileModel[];
    superTileSpawned: TileModel | null;
    state: GameState;
}

export interface IMoveCommandDependencies {
    board: BoardModel;
    game: GameModel;
    blastLogic: IBlastLogic;
    fallLogic: IFallLogic;
    bombLogic: IBombLogic;
    teleportLogic: ITeleportLogic;
    superTileLogic: ISuperTileLogic;
}

export interface IMoveCommand {
    execute(...args: any[]): MoveResult | null;
}
