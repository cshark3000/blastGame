"use strict";
cc._RF.push(module, 'ea3d6QZ8JlO64ZeD3zX1DyB', 'SuperTileLogic');
// scripts/logic/SuperTileLogic.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuperTileLogic = void 0;
var TileModel_1 = require("../models/TileModel");
var SuperTileLogic = /** @class */ (function () {
    function SuperTileLogic(config) {
        this._config = config;
    }
    SuperTileLogic.prototype.tryCreateSuperTile = function (board, group, clickRow, clickCol) {
        if (group.length < this._config.superTileThreshold)
            return null;
        var types = [
            TileModel_1.SuperTileType.Row,
            TileModel_1.SuperTileType.Col,
            TileModel_1.SuperTileType.Radius,
            TileModel_1.SuperTileType.All,
        ];
        var superType = types[Math.floor(Math.random() * types.length)];
        var color = group[0].color;
        var superTile = new TileModel_1.TileModel(color, clickRow, clickCol, TileModel_1.TileType.Super, superType);
        board.setTile(clickRow, clickCol, superTile);
        return superTile;
    };
    SuperTileLogic.prototype.activate = function (board, row, col) {
        var tile = board.getTile(row, col);
        if (!tile || tile.type !== TileModel_1.TileType.Super)
            return { burned: [], score: 0 };
        var burned = [];
        switch (tile.superType) {
            case TileModel_1.SuperTileType.Row:
                burned = this._burnRow(board, row);
                break;
            case TileModel_1.SuperTileType.Col:
                burned = this._burnCol(board, col);
                break;
            case TileModel_1.SuperTileType.Radius:
                burned = this._burnRadius(board, row, col, this._config.superTileRadius);
                break;
            case TileModel_1.SuperTileType.All:
                burned = this._burnAll(board);
                break;
        }
        var score = burned.length * this._config.scoring.superTilePointsPerTile;
        return { burned: burned, score: score };
    };
    SuperTileLogic.prototype._burn = function (board, row, col, rowEnd, colEnd) {
        var burned = [];
        var rEnd = rowEnd !== null && rowEnd !== void 0 ? rowEnd : row;
        var cEnd = colEnd !== null && colEnd !== void 0 ? colEnd : col;
        for (var r = row; r <= rEnd; r++) {
            for (var c = col; c <= cEnd; c++) {
                var tile = board.getTile(r, c);
                if (tile) {
                    board.setTile(r, c, null);
                    burned.push(tile);
                }
            }
        }
        return burned;
    };
    SuperTileLogic.prototype._burnRow = function (board, row) {
        return this._burn(board, row, 0, row, board.cols - 1);
    };
    SuperTileLogic.prototype._burnCol = function (board, col) {
        return this._burn(board, 0, col, board.rows - 1, col);
    };
    SuperTileLogic.prototype._burnRadius = function (board, row, col, radius) {
        return this._burn(board, row - radius, col - radius, row + radius, col + radius);
    };
    SuperTileLogic.prototype._burnAll = function (board) {
        return this._burn(board, 0, 0, board.rows - 1, board.cols - 1);
    };
    return SuperTileLogic;
}());
exports.SuperTileLogic = SuperTileLogic;

cc._RF.pop();