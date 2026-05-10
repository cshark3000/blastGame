"use strict";
cc._RF.push(module, 'a0b2f93pl5DIqaDUicfsi39', 'BombLogic');
// scripts/logic/BombLogic.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BombLogic = void 0;
var BombLogic = /** @class */ (function () {
    function BombLogic(config) {
        this._config = config;
    }
    BombLogic.prototype.getAffectedTiles = function (board, row, col, radius) {
        var result = [];
        for (var r = row - radius; r <= row + radius; r++) {
            for (var c = col - radius; c <= col + radius; c++) {
                var tile = board.getTile(r, c);
                if (tile)
                    result.push(tile);
            }
        }
        return result;
    };
    BombLogic.prototype.burn = function (board, row, col, radius) {
        var affected = this.getAffectedTiles(board, row, col, radius);
        for (var _i = 0, affected_1 = affected; _i < affected_1.length; _i++) {
            var tile = affected_1[_i];
            board.setTile(tile.row, tile.col, null);
        }
        var score = affected.length * this._config.scoring.bombPointsPerTile;
        return { burned: affected, score: score };
    };
    return BombLogic;
}());
exports.BombLogic = BombLogic;

cc._RF.pop();