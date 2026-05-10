"use strict";
cc._RF.push(module, '41adbCv6a1JWY09dHSgNNAB', 'ShuffleLogic');
// scripts/logic/ShuffleLogic.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShuffleLogic = void 0;
var ShuffleLogic = /** @class */ (function () {
    function ShuffleLogic() {
    }
    ShuffleLogic.prototype.shuffle = function (board) {
        var _a;
        var tiles = board.getAllTiles();
        var positions = [];
        for (var r = 0; r < board.rows; r++) {
            for (var c = 0; c < board.cols; c++) {
                positions.push({ row: r, col: c });
            }
        }
        for (var i = positions.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            _a = [positions[j], positions[i]], positions[i] = _a[0], positions[j] = _a[1];
        }
        for (var i = 0; i < tiles.length; i++) {
            var _b = positions[i], row = _b.row, col = _b.col;
            board.setTile(row, col, tiles[i]);
        }
    };
    return ShuffleLogic;
}());
exports.ShuffleLogic = ShuffleLogic;

cc._RF.pop();