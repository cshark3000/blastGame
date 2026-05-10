"use strict";
cc._RF.push(module, 'bd55ff4iWJBILwkFv+LCkQz', 'TeleportLogic');
// scripts/logic/TeleportLogic.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeleportLogic = void 0;
var TeleportLogic = /** @class */ (function () {
    function TeleportLogic() {
    }
    TeleportLogic.prototype.swap = function (board, rowA, colA, rowB, colB) {
        var tileA = board.getTile(rowA, colA);
        var tileB = board.getTile(rowB, colB);
        if (!tileA || !tileB)
            return null;
        board.setTile(rowA, colA, tileB);
        board.setTile(rowB, colB, tileA);
        return { tileA: tileA, tileB: tileB };
    };
    return TeleportLogic;
}());
exports.TeleportLogic = TeleportLogic;

cc._RF.pop();