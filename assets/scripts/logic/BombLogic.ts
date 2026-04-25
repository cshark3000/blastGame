import { BoardModel } from "../models/BoardModel";
import { TileModel } from "../models/TileModel";
import { Scoring } from "../constants/GameConstants";
import { BombResult } from "./ILogicResult";

export class BombLogic {
  getAffectedTiles(
    board: BoardModel,
    row: number,
    col: number,
    radius: number,
  ): TileModel[] {
    const result: TileModel[] = [];

    for (let r = row - radius; r <= row + radius; r++) {
      for (let c = col - radius; c <= col + radius; c++) {
        const tile = board.getTile(r, c);
        if (tile) result.push(tile);
      }
    }

    return result;
  }

  burn(
    board: BoardModel,
    row: number,
    col: number,
    radius: number,
  ): BombResult {
    const affected = this.getAffectedTiles(board, row, col, radius);

    for (const tile of affected) {
      board.setTile(tile.row, tile.col, null);
    }

    const score = affected.length * Scoring.BOMB_POINTS_PER_TILE;
    return { burned: affected, score };
  }
}
