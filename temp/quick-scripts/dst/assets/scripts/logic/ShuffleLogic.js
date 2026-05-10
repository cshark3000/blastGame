
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/logic/ShuffleLogic.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
                    }
                    if (nodeEnv) {
                        __define(__module.exports, __require, __module);
                    }
                    else {
                        __quick_compile_project__.registerModuleFunc(__filename, function () {
                            __define(__module.exports, __require, __module);
                        });
                    }
                })();
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL2xvZ2ljL1NodWZmbGVMb2dpYy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFHQTtJQUFBO0lBcUJBLENBQUM7SUFwQkMsOEJBQU8sR0FBUCxVQUFRLEtBQWlCOztRQUN2QixJQUFNLEtBQUssR0FBRyxLQUFLLENBQUMsV0FBVyxFQUFFLENBQUM7UUFFbEMsSUFBTSxTQUFTLEdBQXdDLEVBQUUsQ0FBQztRQUMxRCxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsS0FBSyxDQUFDLElBQUksRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUNuQyxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsS0FBSyxDQUFDLElBQUksRUFBRSxDQUFDLEVBQUUsRUFBRTtnQkFDbkMsU0FBUyxDQUFDLElBQUksQ0FBQyxFQUFFLEdBQUcsRUFBRSxDQUFDLEVBQUUsR0FBRyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUM7YUFDcEM7U0FDRjtRQUVELEtBQUssSUFBSSxDQUFDLEdBQUcsU0FBUyxDQUFDLE1BQU0sR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUM3QyxJQUFNLENBQUMsR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQyxNQUFNLEVBQUUsR0FBRyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDO1lBQzlDLEtBQStCLENBQUMsU0FBUyxDQUFDLENBQUMsQ0FBQyxFQUFFLFNBQVMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxFQUExRCxTQUFTLENBQUMsQ0FBQyxDQUFDLFFBQUEsRUFBRSxTQUFTLENBQUMsQ0FBQyxDQUFDLFFBQUEsQ0FBaUM7U0FDN0Q7UUFFRCxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsS0FBSyxDQUFDLE1BQU0sRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUMvQixJQUFBLEtBQWUsU0FBUyxDQUFDLENBQUMsQ0FBQyxFQUF6QixHQUFHLFNBQUEsRUFBRSxHQUFHLFNBQWlCLENBQUM7WUFDbEMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1NBQ25DO0lBQ0gsQ0FBQztJQUNILG1CQUFDO0FBQUQsQ0FyQkEsQUFxQkMsSUFBQTtBQXJCWSxvQ0FBWSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEJvYXJkTW9kZWwgfSBmcm9tIFwiLi4vbW9kZWxzL0JvYXJkTW9kZWxcIjtcbmltcG9ydCB7IElTaHVmZmxlTG9naWMgfSBmcm9tIFwiLi9JTG9naWNJbnRlcmZhY2VzXCI7XG5cbmV4cG9ydCBjbGFzcyBTaHVmZmxlTG9naWMgaW1wbGVtZW50cyBJU2h1ZmZsZUxvZ2ljIHtcbiAgc2h1ZmZsZShib2FyZDogQm9hcmRNb2RlbCk6IHZvaWQge1xuICAgIGNvbnN0IHRpbGVzID0gYm9hcmQuZ2V0QWxsVGlsZXMoKTtcblxuICAgIGNvbnN0IHBvc2l0aW9uczogQXJyYXk8eyByb3c6IG51bWJlcjsgY29sOiBudW1iZXIgfT4gPSBbXTtcbiAgICBmb3IgKGxldCByID0gMDsgciA8IGJvYXJkLnJvd3M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBib2FyZC5jb2xzOyBjKyspIHtcbiAgICAgICAgcG9zaXRpb25zLnB1c2goeyByb3c6IHIsIGNvbDogYyB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGxldCBpID0gcG9zaXRpb25zLmxlbmd0aCAtIDE7IGkgPiAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGogPSBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAoaSArIDEpKTtcbiAgICAgIFtwb3NpdGlvbnNbaV0sIHBvc2l0aW9uc1tqXV0gPSBbcG9zaXRpb25zW2pdLCBwb3NpdGlvbnNbaV1dO1xuICAgIH1cblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGlsZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHsgcm93LCBjb2wgfSA9IHBvc2l0aW9uc1tpXTtcbiAgICAgIGJvYXJkLnNldFRpbGUocm93LCBjb2wsIHRpbGVzW2ldKTtcbiAgICB9XG4gIH1cbn1cbiJdfQ==