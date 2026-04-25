import { BoardModel } from "../models/BoardModel";
import {
  TileModel,
  TileType,
  TileColor,
  SuperTileType,
} from "../models/TileModel";
import { BoardLogic, Scoring } from "../constants/GameConstants";
import { SuperTileResult } from "./ILogicResult";

export class SuperTileLogic {
  static readonly SUPER_TILE_THRESHOLD = BoardLogic.SUPER_TILE_THRESHOLD;
  static readonly SUPER_TILE_RADIUS = BoardLogic.SUPER_TILE_RADIUS;

  tryCreateSuperTile(
    board: BoardModel,
    group: TileModel[],
    clickRow: number,
    clickCol: number,
  ): TileModel | null {
    if (group.length < SuperTileLogic.SUPER_TILE_THRESHOLD) return null;

    const types = [
      SuperTileType.Row,
      SuperTileType.Col,
      SuperTileType.Radius,
      SuperTileType.All,
    ];
    const superType = types[Math.floor(Math.random() * types.length)];

    const color = group[0].color;

    const superTile = new TileModel(
      color,
      clickRow,
      clickCol,
      TileType.Super,
      superType,
    );
    board.setTile(clickRow, clickCol, superTile);

    return superTile;
  }

  activate(board: BoardModel, row: number, col: number): SuperTileResult {
    const tile = board.getTile(row, col);
    if (!tile || tile.type !== TileType.Super) return { burned: [], score: 0 };

    let burned: TileModel[] = [];

    switch (tile.superType) {
      case SuperTileType.Row:
        burned = this._burnRow(board, row);
        break;
      case SuperTileType.Col:
        burned = this._burnCol(board, col);
        break;
      case SuperTileType.Radius:
        burned = this._burnRadius(
          board,
          row,
          col,
          SuperTileLogic.SUPER_TILE_RADIUS,
        );
        break;
      case SuperTileType.All:
        burned = this._burnAll(board);
        break;
    }

    const score = burned.length * Scoring.SUPER_TILE_POINTS_PER_TILE;
    return { burned, score };
  }

  private _burn(
    board: BoardModel,
    row: number,
    col: number,
    rowEnd?: number,
    colEnd?: number,
  ): TileModel[] {
    const burned: TileModel[] = [];
    const rEnd = rowEnd ?? row;
    const cEnd = colEnd ?? col;

    for (let r = row; r <= rEnd; r++) {
      for (let c = col; c <= cEnd; c++) {
        const tile = board.getTile(r, c);
        if (tile) {
          board.setTile(r, c, null);
          burned.push(tile);
        }
      }
    }
    return burned;
  }

  private _burnRow(board: BoardModel, row: number): TileModel[] {
    return this._burn(board, row, 0, row, board.cols - 1);
  }

  private _burnCol(board: BoardModel, col: number): TileModel[] {
    return this._burn(board, 0, col, board.rows - 1, col);
  }

  private _burnRadius(
    board: BoardModel,
    row: number,
    col: number,
    radius: number,
  ): TileModel[] {
    return this._burn(
      board,
      row - radius,
      col - radius,
      row + radius,
      col + radius,
    );
  }

  private _burnAll(board: BoardModel): TileModel[] {
    return this._burn(board, 0, 0, board.rows - 1, board.cols - 1);
  }
}
