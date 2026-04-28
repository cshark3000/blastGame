import { BoardModel } from "../models/BoardModel";
import { ITeleportLogic } from "./ILogicInterfaces";
import { TeleportResult } from "./ILogicResult";

export class TeleportLogic implements ITeleportLogic {
  swap(
    board: BoardModel,
    rowA: number,
    colA: number,
    rowB: number,
    colB: number,
  ): TeleportResult | null {
    const tileA = board.getTile(rowA, colA);
    const tileB = board.getTile(rowB, colB);

    if (!tileA || !tileB) return null;

    board.setTile(rowA, colA, tileB);
    board.setTile(rowB, colB, tileA);

    return { tileA, tileB };
  }
}
