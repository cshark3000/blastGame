"use strict";
cc._RF.push(module, 'e67e0xL+blHsYTnLOQy94yt', 'BlastLogic');
// scripts/logic/BlastLogic.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlastLogic = void 0;
var TileModel_1 = require("../models/TileModel");
var BlastLogic = /** @class */ (function () {
    function BlastLogic(config) {
        this._config = config;
    }
    BlastLogic.prototype.findGroup = function (board, row, col) {
        var target = board.getTile(row, col);
        if (!target)
            return [];
        var visited = new Set();
        var queue = [target];
        var group = [];
        visited.add(this._key(row, col));
        while (queue.length > 0) {
            var tile = queue.shift();
            group.push(tile);
            for (var _i = 0, _a = [
                [-1, 0],
                [1, 0],
                [0, -1],
                [0, 1],
            ]; _i < _a.length; _i++) {
                var _b = _a[_i], dr = _b[0], dc = _b[1];
                var nr = tile.row + dr;
                var nc = tile.col + dc;
                var key = this._key(nr, nc);
                if (visited.has(key))
                    continue;
                visited.add(key);
                var neighbor = board.getTile(nr, nc);
                if (neighbor && neighbor.color === target.color) {
                    queue.push(neighbor);
                }
            }
        }
        return group;
    };
    BlastLogic.prototype.burn = function (board, group) {
        for (var _i = 0, group_1 = group; _i < group_1.length; _i++) {
            var tile = group_1[_i];
            board.setTile(tile.row, tile.col, null);
        }
        var score = this._calcScore(group.length);
        return { burned: group, score: score };
    };
    BlastLogic.prototype.hasAnyValidGroup = function (board) {
        var visited = new Set();
        for (var r = 0; r < board.rows; r++) {
            for (var c = 0; c < board.cols; c++) {
                var key = this._key(r, c);
                if (visited.has(key))
                    continue;
                var tile = board.getTile(r, c);
                if (!tile)
                    continue;
                if (tile.type === TileModel_1.TileType.Super)
                    return true;
                var group = this.findGroup(board, r, c);
                for (var _i = 0, group_2 = group; _i < group_2.length; _i++) {
                    var g = group_2[_i];
                    visited.add(this._key(g.row, g.col));
                }
                if (group.length >= this._config.minGroupSize)
                    return true;
            }
        }
        return false;
    };
    BlastLogic.prototype._calcScore = function (groupSize) {
        var _a = this._config.scoring, basePointsPerTile = _a.basePointsPerTile, bonusPointsPerExtra = _a.bonusPointsPerExtra;
        return (groupSize * basePointsPerTile +
            Math.max(0, groupSize - this._config.minGroupSize) * bonusPointsPerExtra);
    };
    BlastLogic.prototype._key = function (row, col) {
        return row + "_" + col;
    };
    return BlastLogic;
}());
exports.BlastLogic = BlastLogic;

cc._RF.pop();