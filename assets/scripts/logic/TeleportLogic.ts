import { BoardModel } from '../models/BoardModel';
import { TileModel }  from '../models/TileModel';

export interface TeleportResult {
    tileA: TileModel;
    tileB: TileModel;
}

export class TeleportLogic {
    swap(board: BoardModel, rowA: number, colA: number, rowB: number, colB: number): TeleportResult | null {
        const tileA = board.getTile(rowA, colA);
        const tileB = board.getTile(rowB, colB);

        if (!tileA || !tileB) return null;

        board.setTile(rowA, colA, tileB);
        board.setTile(rowB, colB, tileA);

        return { tileA, tileB };
    }
}