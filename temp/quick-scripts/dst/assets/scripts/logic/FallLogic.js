
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/logic/FallLogic.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL2xvZ2ljL0ZhbGxMb2dpYy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFDQSxpREFBMkQ7QUFLM0Q7SUFHRSxtQkFBWSxNQUFrQjtRQUM1QixJQUFJLENBQUMsT0FBTyxHQUFHLE1BQU0sQ0FBQztJQUN4QixDQUFDO0lBRUQsZ0NBQVksR0FBWixVQUFhLEtBQWlCO1FBQzVCLElBQU0sTUFBTSxHQUF5QixFQUFFLENBQUM7UUFDeEMsSUFBTSxPQUFPLEdBQWdCLEVBQUUsQ0FBQztRQUVoQyxLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsS0FBSyxDQUFDLElBQUksRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUNuQyxJQUFNLFNBQVMsR0FBRyxJQUFJLENBQUMsY0FBYyxDQUFDLEtBQUssRUFBRSxDQUFDLENBQUMsQ0FBQztZQUNoRCxNQUFNLENBQUMsSUFBSSxPQUFYLE1BQU0sRUFBUyxTQUFTLENBQUMsTUFBTSxFQUFFO1lBQ2pDLE9BQU8sQ0FBQyxJQUFJLE9BQVosT0FBTyxFQUFTLFNBQVMsQ0FBQyxPQUFPLEVBQUU7U0FDcEM7UUFFRCxPQUFPLEVBQUUsTUFBTSxRQUFBLEVBQUUsT0FBTyxTQUFBLEVBQUUsQ0FBQztJQUM3QixDQUFDO0lBRU8sa0NBQWMsR0FBdEIsVUFBdUIsS0FBaUIsRUFBRSxHQUFXO1FBQ25ELElBQU0sTUFBTSxHQUF5QixFQUFFLENBQUM7UUFDeEMsSUFBTSxPQUFPLEdBQWdCLEVBQUUsQ0FBQztRQUVoQyxJQUFNLFFBQVEsR0FBb0QsRUFBRSxDQUFDO1FBQ3JFLEtBQUssSUFBSSxDQUFDLEdBQUcsS0FBSyxDQUFDLElBQUksR0FBRyxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUN4QyxJQUFNLElBQUksR0FBRyxLQUFLLENBQUMsT0FBTyxDQUFDLENBQUMsRUFBRSxHQUFHLENBQUMsQ0FBQztZQUNuQyxJQUFJLElBQUk7Z0JBQUUsUUFBUSxDQUFDLElBQUksQ0FBQyxFQUFFLElBQUksTUFBQSxFQUFFLFdBQVcsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1NBQ25EO1FBRUQsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLEtBQUssQ0FBQyxJQUFJLEVBQUUsQ0FBQyxFQUFFLEVBQUU7WUFDbkMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxDQUFDLEVBQUUsR0FBRyxFQUFFLElBQUksQ0FBQyxDQUFDO1NBQzdCO1FBRUQsSUFBSSxRQUFRLEdBQUcsS0FBSyxDQUFDLElBQUksR0FBRyxDQUFDLENBQUM7UUFDOUIsS0FBb0MsVUFBUSxFQUFSLHFCQUFRLEVBQVIsc0JBQVEsRUFBUixJQUFRLEVBQUU7WUFBbkMsSUFBQSxtQkFBcUIsRUFBbkIsSUFBSSxVQUFBLEVBQUUsV0FBVyxpQkFBQTtZQUM1QixJQUFJLFdBQVcsS0FBSyxRQUFRLEVBQUU7Z0JBQzVCLE1BQU0sQ0FBQyxJQUFJLENBQUMsRUFBRSxJQUFJLE1BQUEsRUFBRSxPQUFPLEVBQUUsV0FBVyxFQUFFLEtBQUssRUFBRSxRQUFRLEVBQUUsQ0FBQyxDQUFDO2FBQzlEO1lBQ0QsS0FBSyxDQUFDLE9BQU8sQ0FBQyxRQUFRLEVBQUUsR0FBRyxFQUFFLElBQUksQ0FBQyxDQUFDO1lBQ25DLFFBQVEsRUFBRSxDQUFDO1NBQ1o7UUFFRCxLQUFLLElBQUksQ0FBQyxHQUFHLFFBQVEsRUFBRSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsRUFBRSxFQUFFO1lBQ2xDLElBQU0sTUFBTSxHQUFHLElBQUksQ0FBQyxPQUFPLENBQUMsVUFBb0MsQ0FBQztZQUNqRSxJQUFNLEtBQUssR0FBRyxNQUFNLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLEdBQUcsTUFBTSxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUM7WUFDaEUsSUFBTSxJQUFJLEdBQUcsSUFBSSxxQkFBUyxDQUFDLEtBQUssRUFBRSxDQUFDLEVBQUUsR0FBRyxDQUFDLENBQUM7WUFDMUMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxDQUFDLEVBQUUsR0FBRyxFQUFFLElBQUksQ0FBQyxDQUFDO1lBQzVCLE9BQU8sQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7U0FDcEI7UUFFRCxPQUFPLEVBQUUsTUFBTSxRQUFBLEVBQUUsT0FBTyxTQUFBLEVBQUUsQ0FBQztJQUM3QixDQUFDO0lBQ0gsZ0JBQUM7QUFBRCxDQXJEQSxBQXFEQyxJQUFBO0FBckRZLDhCQUFTIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQm9hcmRNb2RlbCB9IGZyb20gXCIuLi9tb2RlbHMvQm9hcmRNb2RlbFwiO1xuaW1wb3J0IHsgVGlsZU1vZGVsLCBUaWxlQ29sb3IgfSBmcm9tIFwiLi4vbW9kZWxzL1RpbGVNb2RlbFwiO1xuaW1wb3J0IHsgR2FtZUNvbmZpZyB9IGZyb20gXCIuLi9tb2RlbHMvR2FtZU1vZGVsXCI7XG5pbXBvcnQgeyBGYWxsUmVzdWx0IH0gZnJvbSBcIi4vSUxvZ2ljUmVzdWx0XCI7XG5pbXBvcnQgeyBJRmFsbExvZ2ljIH0gZnJvbSBcIi4vSUxvZ2ljSW50ZXJmYWNlc1wiO1xuXG5leHBvcnQgY2xhc3MgRmFsbExvZ2ljIGltcGxlbWVudHMgSUZhbGxMb2dpYyB7XG4gIHByaXZhdGUgcmVhZG9ubHkgX2NvbmZpZzogR2FtZUNvbmZpZztcblxuICBjb25zdHJ1Y3Rvcihjb25maWc6IEdhbWVDb25maWcpIHtcbiAgICB0aGlzLl9jb25maWcgPSBjb25maWc7XG4gIH1cblxuICBhcHBseUdyYXZpdHkoYm9hcmQ6IEJvYXJkTW9kZWwpOiBGYWxsUmVzdWx0IHtcbiAgICBjb25zdCBmYWxsZW46IEZhbGxSZXN1bHRbXCJmYWxsZW5cIl0gPSBbXTtcbiAgICBjb25zdCBzcGF3bmVkOiBUaWxlTW9kZWxbXSA9IFtdO1xuXG4gICAgZm9yIChsZXQgYyA9IDA7IGMgPCBib2FyZC5jb2xzOyBjKyspIHtcbiAgICAgIGNvbnN0IGNvbFJlc3VsdCA9IHRoaXMuX3Byb2Nlc3NDb2x1bW4oYm9hcmQsIGMpO1xuICAgICAgZmFsbGVuLnB1c2goLi4uY29sUmVzdWx0LmZhbGxlbik7XG4gICAgICBzcGF3bmVkLnB1c2goLi4uY29sUmVzdWx0LnNwYXduZWQpO1xuICAgIH1cblxuICAgIHJldHVybiB7IGZhbGxlbiwgc3Bhd25lZCB9O1xuICB9XG5cbiAgcHJpdmF0ZSBfcHJvY2Vzc0NvbHVtbihib2FyZDogQm9hcmRNb2RlbCwgY29sOiBudW1iZXIpIHtcbiAgICBjb25zdCBmYWxsZW46IEZhbGxSZXN1bHRbXCJmYWxsZW5cIl0gPSBbXTtcbiAgICBjb25zdCBzcGF3bmVkOiBUaWxlTW9kZWxbXSA9IFtdO1xuXG4gICAgY29uc3QgZXhpc3Rpbmc6IEFycmF5PHsgdGlsZTogVGlsZU1vZGVsOyBvcmlnaW5hbFJvdzogbnVtYmVyIH0+ID0gW107XG4gICAgZm9yIChsZXQgciA9IGJvYXJkLnJvd3MgLSAxOyByID49IDA7IHItLSkge1xuICAgICAgY29uc3QgdGlsZSA9IGJvYXJkLmdldFRpbGUociwgY29sKTtcbiAgICAgIGlmICh0aWxlKSBleGlzdGluZy5wdXNoKHsgdGlsZSwgb3JpZ2luYWxSb3c6IHIgfSk7XG4gICAgfVxuXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBib2FyZC5yb3dzOyByKyspIHtcbiAgICAgIGJvYXJkLnNldFRpbGUociwgY29sLCBudWxsKTtcbiAgICB9XG5cbiAgICBsZXQgcGxhY2VSb3cgPSBib2FyZC5yb3dzIC0gMTtcbiAgICBmb3IgKGNvbnN0IHsgdGlsZSwgb3JpZ2luYWxSb3cgfSBvZiBleGlzdGluZykge1xuICAgICAgaWYgKG9yaWdpbmFsUm93ICE9PSBwbGFjZVJvdykge1xuICAgICAgICBmYWxsZW4ucHVzaCh7IHRpbGUsIGZyb21Sb3c6IG9yaWdpbmFsUm93LCB0b1JvdzogcGxhY2VSb3cgfSk7XG4gICAgICB9XG4gICAgICBib2FyZC5zZXRUaWxlKHBsYWNlUm93LCBjb2wsIHRpbGUpO1xuICAgICAgcGxhY2VSb3ctLTtcbiAgICB9XG5cbiAgICBmb3IgKGxldCByID0gcGxhY2VSb3c7IHIgPj0gMDsgci0tKSB7XG4gICAgICBjb25zdCBjb2xvcnMgPSB0aGlzLl9jb25maWcudGlsZUNvbG9ycyBhcyB1bmtub3duIGFzIFRpbGVDb2xvcltdO1xuICAgICAgY29uc3QgY29sb3IgPSBjb2xvcnNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogY29sb3JzLmxlbmd0aCldO1xuICAgICAgY29uc3QgdGlsZSA9IG5ldyBUaWxlTW9kZWwoY29sb3IsIHIsIGNvbCk7XG4gICAgICBib2FyZC5zZXRUaWxlKHIsIGNvbCwgdGlsZSk7XG4gICAgICBzcGF3bmVkLnB1c2godGlsZSk7XG4gICAgfVxuXG4gICAgcmV0dXJuIHsgZmFsbGVuLCBzcGF3bmVkIH07XG4gIH1cbn1cbiJdfQ==