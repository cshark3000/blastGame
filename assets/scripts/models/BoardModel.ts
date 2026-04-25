import { TileModel, TileColor } from './TileModel';

export class BoardModel {
    readonly rows: number;
    readonly cols: number;

    private _grid: (TileModel | null)[][];

    constructor(rows: number, cols: number) {
        this.rows  = rows;
        this.cols  = cols;
        this._grid = [];
    }

    get grid(): (TileModel | null)[][] {
        return this._grid;
    }

    getTile(row: number, col: number): TileModel | null {
        if (!this.isValid(row, col)) return null;
        return this._grid[row][col];
    }

    setTile(row: number, col: number, tile: TileModel | null): void {
        if (!this.isValid(row, col)) return;
        this._grid[row][col] = tile;
        if (tile) {
            tile.row = row;
            tile.col = col;
        }
    }

    isValid(row: number, col: number): boolean {
        return row >= 0 && row < this.rows && col >= 0 && col < this.cols;
    }

    fillRandom(colors: TileColor[]): void {
        this._grid = [];
        for (let r = 0; r < this.rows; r++) {
            this._grid[r] = [];
            for (let c = 0; c < this.cols; c++) {
                const color = colors[Math.floor(Math.random() * colors.length)];
                this._grid[r][c] = new TileModel(color, r, c);
            }
        }
    }

    getAllTiles(): TileModel[] {
        const result: TileModel[] = [];
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                if (this._grid[r][c]) result.push(this._grid[r][c]!);
            }
        }
        return result;
    }
}