import { BoardModel } from "../models/BoardModel";
import { TileModel } from "../models/TileModel";
import { BlastResult } from "./ILogicResult";
import { FallResult } from "./ILogicResult";
import { BombResult } from "./ILogicResult";
import { TeleportResult } from "./ILogicResult";
import { SuperTileResult } from "./ILogicResult";

export interface IBlastLogic {
  findGroup(board: BoardModel, row: number, col: number, groupSize?: number): TileModel[];
  burn(board: BoardModel, group: TileModel[]): BlastResult;
  hasAnyValidGroup(board: BoardModel, groupSize?:number): boolean;
}

export interface IFallLogic {
  applyGravity(board: BoardModel): FallResult;
}

export interface IBombLogic {
  burn(board: BoardModel, row: number, col: number, radius: number): BombResult;
}

export interface ITeleportLogic {
  swap(
    board: BoardModel,
    rowA: number,
    colA: number,
    rowB: number,
    colB: number,
  ): TeleportResult | null;
}

export interface ISuperTileLogic {
  tryCreateSuperTile(
    board: BoardModel,
    group: TileModel[],
    clickRow: number,
    clickCol: number,
  ): TileModel | null;
  activate(board: BoardModel, row: number, col: number): SuperTileResult;
}

export interface IShuffleLogic {
  shuffle(board: BoardModel): void;
}
