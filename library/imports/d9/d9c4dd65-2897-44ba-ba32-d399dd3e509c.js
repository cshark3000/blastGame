"use strict";
cc._RF.push(module, 'd9c4d1lKJdEuroy05ndPlCc', 'FallLogic');
// scripts/logic/FallLogic.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FallLogic = void 0;
var TileModel_1 = require("../models/TileModel");
var FallLogic = /** @class */ (function () {
    function FallLogic(config) {
        this._config = config;
    }
    FallLogic.prototype.applyGravity = function (board) {
        var fallen = [];
        var spawned = [];
        for (var c = 0; c < board.cols; c++) {
            var colResult = this._processColumn(board, c);
            fallen.push.apply(fallen, colResult.fallen);
            spawned.push.apply(spawned, colResult.spawned);
        }
        return { fallen: fallen, spawned: spawned };
    };
    FallLogic.prototype._processColumn = function (board, col) {
        var fallen = [];
        var spawned = [];
        var existing = [];
        for (var r = board.rows - 1; r >= 0; r--) {
            var tile = board.getTile(r, col);
            if (tile)
                existing.push({ tile: tile, originalRow: r });
        }
        for (var r = 0; r < board.rows; r++) {
            board.setTile(r, col, null);
        }
        var placeRow = board.rows - 1;
        for (var _i = 0, existing_1 = existing; _i < existing_1.length; _i++) {
            var _a = existing_1[_i], tile = _a.tile, originalRow = _a.originalRow;
            if (originalRow !== placeRow) {
                fallen.push({ tile: tile, fromRow: originalRow, toRow: placeRow });
            }
            board.setTile(placeRow, col, tile);
            placeRow--;
        }
        for (var r = placeRow; r >= 0; r--) {
            var colors = this._config.tileColors;
            var color = colors[Math.floor(Math.random() * colors.length)];
            var tile = new TileModel_1.TileModel(color, r, col);
            board.setTile(r, col, tile);
            spawned.push(tile);
        }
        return { fallen: fallen, spawned: spawned };
    };
    return FallLogic;
}());
exports.FallLogic = FallLogic;

cc._RF.pop();