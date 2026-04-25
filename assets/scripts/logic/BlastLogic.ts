import { BoardModel } from "../models/BoardModel";
import { TileModel, TileType } from "../models/TileModel";
import { BoardLogic, Scoring } from "../constants/GameConstants";
import { BlastResult } from "./ILogicResult";

export class BlastLogic {
  static readonly MIN_GROUP_SIZE = BoardLogic.MIN_GROUP_SIZE;
  static readonly SUPER_TILE_THRESHOLD = BoardLogic.SUPER_TILE_THRESHOLD;

  findGroup(board: BoardModel, row: number, col: number): TileModel[] {
    const target = board.getTile(row, col);
    if (!target) return [];

    const visited = new Set<string>();
    const queue: TileModel[] = [target];
    const group: TileModel[] = [];

    visited.add(this._key(row, col));

    while (queue.length > 0) {
      const tile = queue.shift()!;
      group.push(tile);

      for (const [dr, dc] of [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
      ]) {
        const nr = tile.row + dr;
        const nc = tile.col + dc;
        const key = this._key(nr, nc);

        if (visited.has(key)) continue;
        visited.add(key);

        const neighbor = board.getTile(nr, nc);
        if (neighbor && neighbor.color === target.color) {
          queue.push(neighbor);
        }
      }
    }

    return group;
  }

  burn(board: BoardModel, group: TileModel[]): BlastResult {
    for (const tile of group) {
      board.setTile(tile.row, tile.col, null);
    }

    const score = this._calcScore(group.length);
    return { burned: group, score };
  }

  hasAnyValidGroup(board: BoardModel): boolean {
    for (let r = 0; r < board.rows; r++) {
      for (let c = 0; c < board.cols; c++) {
        const tile = board.getTile(r, c);
        if (!tile) continue;

        if (tile.type === TileType.Super) return true;

        const group = this.findGroup(board, r, c);
        if (group.length >= BlastLogic.MIN_GROUP_SIZE) return true;
      }
    }
    return false;
  }

  private _calcScore(groupSize: number): number {
    return (
      groupSize * Scoring.BASE_POINTS_PER_TILE +
      Math.max(0, groupSize - BlastLogic.MIN_GROUP_SIZE) *
        Scoring.BONUS_POINTS_PER_EXTRA
    );
  }

  private _key(row: number, col: number): string {
    return `${row}_${col}`;
  }
}
