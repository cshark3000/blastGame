"use strict";
cc._RF.push(module, '5a4d83J2mxHUrOiCS6YN+7v', 'BoardModel');
// scripts/models/BoardModel.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BoardModel = void 0;
var TileModel_1 = require("./TileModel");
var BoardModel = /** @class */ (function () {
    function BoardModel(rows, cols) {
        this.rows = rows;
        this.cols = cols;
        this._grid = [];
    }
    Object.defineProperty(BoardModel.prototype, "grid", {
        get: function () {
            return this._grid;
        },
        enumerable: false,
        configurable: true
    });
    BoardModel.prototype.getTile = function (row, col) {
        if (!this.isValid(row, col))
            return null;
        return this._grid[row][col];
    };
    BoardModel.prototype.setTile = function (row, col, tile) {
        if (!this.isValid(row, col))
            return;
        this._grid[row][col] = tile;
        if (tile) {
            tile.row = row;
            tile.col = col;
        }
    };
    BoardModel.prototype.isValid = function (row, col) {
        return row >= 0 && row < this.rows && col >= 0 && col < this.cols;
    };
    BoardModel.prototype.fillRandom = function (colors) {
        this._grid = [];
        for (var r = 0; r < this.rows; r++) {
            this._grid[r] = [];
            for (var c = 0; c < this.cols; c++) {
                var color = colors[Math.floor(Math.random() * colors.length)];
                this._grid[r][c] = new TileModel_1.TileModel(color, r, c);
            }
        }
    };
    BoardModel.prototype.getAllTiles = function () {
        var result = [];
        for (var r = 0; r < this.rows; r++) {
            for (var c = 0; c < this.cols; c++) {
                if (this._grid[r][c])
                    result.push(this._grid[r][c]);
            }
        }
        return result;
    };
    return BoardModel;
}());
exports.BoardModel = BoardModel;

cc._RF.pop();