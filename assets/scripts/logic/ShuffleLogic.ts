import { BoardModel } from '../models/BoardModel';

export class ShuffleLogic {
    shuffle(board: BoardModel): void {
        const tiles = board.getAllTiles();

        const positions: Array<{ row: number; col: number }> = [];
        for (let r = 0; r < board.rows; r++) {
            for (let c = 0; c < board.cols; c++) {
                positions.push({ row: r, col: c });
            }
        }

        for (let i = positions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [positions[i], positions[j]] = [positions[j], positions[i]];
        }

        for (let i = 0; i < tiles.length; i++) {
            const { row, col } = positions[i];
            board.setTile(row, col, tiles[i]);
        }
    }
}