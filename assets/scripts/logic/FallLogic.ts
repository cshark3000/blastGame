import { BoardModel } from '../models/BoardModel';
import { TileModel, TileColor } from '../models/TileModel';

export interface FallResult {
    fallen: Array<{ tile: TileModel; fromRow: number; toRow: number }>;
    spawned: TileModel[];
}

export class FallLogic {
    private _colors: TileColor[];

    constructor(colors: TileColor[]) {
        this._colors = colors;
    }

    applyGravity(board: BoardModel): FallResult {
        const fallen: FallResult['fallen'] = [];
        const spawned: TileModel[] = [];

        for (let c = 0; c < board.cols; c++) {
            const colResult = this._processColumn(board, c);
            fallen.push(...colResult.fallen);
            spawned.push(...colResult.spawned);
        }

        return { fallen, spawned };
    }

    private _processColumn(board: BoardModel, col: number) {
        const fallen: FallResult['fallen'] = [];
        const spawned: TileModel[] = [];

        const existing: Array<{ tile: TileModel; originalRow: number }> = [];
        for (let r = board.rows - 1; r >= 0; r--) {
            const tile = board.getTile(r, col);
            if (tile) existing.push({ tile, originalRow: r });
        }

        for (let r = 0; r < board.rows; r++) {
            board.setTile(r, col, null);
        }

        let placeRow = board.rows - 1;
        for (const { tile, originalRow } of existing) {
            if (originalRow !== placeRow) {
                fallen.push({ tile, fromRow: originalRow, toRow: placeRow });
            }
            board.setTile(placeRow, col, tile);
            placeRow--;
        }

        for (let r = placeRow; r >= 0; r--) {
            const color = this._colors[Math.floor(Math.random() * this._colors.length)];
            const tile = new TileModel(color, r, col);
            board.setTile(r, col, tile);
            spawned.push(tile);
        }

        return { fallen, spawned };
    }
}