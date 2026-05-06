import { BoardModel } from "../models/BoardModel";
import { TileModel, TileType } from "../models/TileModel";
import { GameConfig } from "../models/GameModel";
import { BlastResult } from "./ILogicResult";
import { IBlastLogic } from "./ILogicInterfaces";

export class BlastLogic implements IBlastLogic {
  private readonly _config: GameConfig;

  constructor(config: GameConfig) {
    this._config = config;
  }

  findGroup(board: BoardModel, row: number, col: number, minGroupSize?: number): TileModel[] {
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

    const minSize = minGroupSize ?? this._config.minGroupSize;
    if (group.length < minSize) return [];
    return group;
  }

  burn(board: BoardModel, group: TileModel[]): BlastResult {
    for (const tile of group) {
      board.setTile(tile.row, tile.col, null);
    }

    const score = this._calcScore(group.length);
    return { burned: group, score };
  }

  hasAnyValidGroup(board: BoardModel, minGroupSize?: number): boolean {
     console.log(`hasAnyValidGrpup`);
    const visited = new Set<string>();
    const minSize = minGroupSize ?? this._config.minGroupSize;

    for (let r = 0; r < board.rows; r++) {
      for (let c = 0; c < board.cols; c++) {
        const key = this._key(r, c);
        if (visited.has(key)) continue;

        const tile = board.getTile(r, c);
        if (!tile) continue;

        if (tile.type === TileType.Super) return true;

        const group = this.findGroup(board, r, c, minSize);
        for (const g of group) {
          visited.add(this._key(g.row, g.col));
        }

        if (group.length >= minSize) return true;
      }
    }
    return false;
  }

  private _calcScore(groupSize: number): number {
    const { basePointsPerTile, bonusPointsPerExtra } = this._config.scoring;
    return (
      groupSize * basePointsPerTile +
      Math.max(0, groupSize - this._config.minGroupSize) * bonusPointsPerExtra
    );
  }

  private _key(row: number, col: number): string {
    return `${row}_${col}`;
  }
}
