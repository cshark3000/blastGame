import { BoardModel }                    from '../models/BoardModel';
import { TileModel, TileType, TileColor, SuperTileType } from '../models/TileModel';

export interface SuperTileResult {
    burned: TileModel[];
    score:  number;
}

export class SuperTileLogic {
    static readonly SUPER_TILE_THRESHOLD = 5;
    static readonly SUPER_TILE_RADIUS    = 2;

    tryCreateSuperTile(
        board:      BoardModel,
        group:      TileModel[],
        clickRow:   number,
        clickCol:   number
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

        const superTile = new TileModel(color, clickRow, clickCol, TileType.Super, superType);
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
                burned = this._burnRadius(board, row, col, SuperTileLogic.SUPER_TILE_RADIUS);
                break;
            case SuperTileType.All:
                burned = this._burnAll(board);
                break;
        }

        const score = burned.length * 20;
        return { burned, score };
    }

    private _burnRow(board: BoardModel, row: number): TileModel[] {
        const burned: TileModel[] = [];
        for (let c = 0; c < board.cols; c++) {
            const tile = board.getTile(row, c);
            if (tile) {
                board.setTile(row, c, null);
                burned.push(tile);
            }
        }
        return burned;
    }

    private _burnCol(board: BoardModel, col: number): TileModel[] {
        const burned: TileModel[] = [];
        for (let r = 0; r < board.rows; r++) {
            const tile = board.getTile(r, col);
            if (tile) {
                board.setTile(r, col, null);
                burned.push(tile);
            }
        }
        return burned;
    }

    private _burnRadius(board: BoardModel, row: number, col: number, radius: number): TileModel[] {
        const burned: TileModel[] = [];
        for (let r = row - radius; r <= row + radius; r++) {
            for (let c = col - radius; c <= col + radius; c++) {
                const tile = board.getTile(r, c);
                if (tile) {
                    board.setTile(r, c, null);
                    burned.push(tile);
                }
            }
        }
        return burned;
    }

    private _burnAll(board: BoardModel): TileModel[] {
        const burned: TileModel[] = [];
        for (let r = 0; r < board.rows; r++) {
            for (let c = 0; c < board.cols; c++) {
                const tile = board.getTile(r, c);
                if (tile) {
                    board.setTile(r, c, null);
                    burned.push(tile);
                }
            }
        }
        return burned;
    }
}