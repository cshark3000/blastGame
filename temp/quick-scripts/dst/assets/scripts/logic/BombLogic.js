
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/logic/BombLogic.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL2xvZ2ljL0JvbWJMb2dpYy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFPQTtJQUdFLG1CQUFZLE1BQWtCO1FBQzVCLElBQUksQ0FBQyxPQUFPLEdBQUcsTUFBTSxDQUFDO0lBQ3hCLENBQUM7SUFFRCxvQ0FBZ0IsR0FBaEIsVUFDRSxLQUFpQixFQUNqQixHQUFXLEVBQ1gsR0FBVyxFQUNYLE1BQWM7UUFFZCxJQUFNLE1BQU0sR0FBZ0IsRUFBRSxDQUFDO1FBRS9CLEtBQUssSUFBSSxDQUFDLEdBQUcsR0FBRyxHQUFHLE1BQU0sRUFBRSxDQUFDLElBQUksR0FBRyxHQUFHLE1BQU0sRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUNqRCxLQUFLLElBQUksQ0FBQyxHQUFHLEdBQUcsR0FBRyxNQUFNLEVBQUUsQ0FBQyxJQUFJLEdBQUcsR0FBRyxNQUFNLEVBQUUsQ0FBQyxFQUFFLEVBQUU7Z0JBQ2pELElBQU0sSUFBSSxHQUFHLEtBQUssQ0FBQyxPQUFPLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO2dCQUNqQyxJQUFJLElBQUk7b0JBQUUsTUFBTSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQzthQUM3QjtTQUNGO1FBRUQsT0FBTyxNQUFNLENBQUM7SUFDaEIsQ0FBQztJQUVELHdCQUFJLEdBQUosVUFDRSxLQUFpQixFQUNqQixHQUFXLEVBQ1gsR0FBVyxFQUNYLE1BQWM7UUFFZCxJQUFNLFFBQVEsR0FBRyxJQUFJLENBQUMsZ0JBQWdCLENBQUMsS0FBSyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsTUFBTSxDQUFDLENBQUM7UUFFaEUsS0FBbUIsVUFBUSxFQUFSLHFCQUFRLEVBQVIsc0JBQVEsRUFBUixJQUFRLEVBQUU7WUFBeEIsSUFBTSxJQUFJLGlCQUFBO1lBQ2IsS0FBSyxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsR0FBRyxFQUFFLElBQUksQ0FBQyxHQUFHLEVBQUUsSUFBSSxDQUFDLENBQUM7U0FDekM7UUFFRCxJQUFNLEtBQUssR0FBRyxRQUFRLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQyxPQUFPLENBQUMsT0FBTyxDQUFDLGlCQUFpQixDQUFDO1FBQ3ZFLE9BQU8sRUFBRSxNQUFNLEVBQUUsUUFBUSxFQUFFLEtBQUssT0FBQSxFQUFFLENBQUM7SUFDckMsQ0FBQztJQUNILGdCQUFDO0FBQUQsQ0F4Q0EsQUF3Q0MsSUFBQTtBQXhDWSw4QkFBUyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEJvYXJkTW9kZWwgfSBmcm9tIFwiLi4vbW9kZWxzL0JvYXJkTW9kZWxcIjtcbmltcG9ydCB7IFRpbGVNb2RlbCB9IGZyb20gXCIuLi9tb2RlbHMvVGlsZU1vZGVsXCI7XG5pbXBvcnQgeyBHYW1lQ29uZmlnIH0gZnJvbSBcIi4uL21vZGVscy9HYW1lTW9kZWxcIjtcbmltcG9ydCB7IEJvbWJSZXN1bHQgfSBmcm9tIFwiLi9JTG9naWNSZXN1bHRcIjtcbmltcG9ydCB7IElCb21iTG9naWMgfSBmcm9tIFwiLi9JTG9naWNJbnRlcmZhY2VzXCI7XG5cblxuZXhwb3J0IGNsYXNzIEJvbWJMb2dpYyBpbXBsZW1lbnRzIElCb21iTG9naWMge1xuICBwcml2YXRlIHJlYWRvbmx5IF9jb25maWc6IEdhbWVDb25maWc7XG5cbiAgY29uc3RydWN0b3IoY29uZmlnOiBHYW1lQ29uZmlnKSB7XG4gICAgdGhpcy5fY29uZmlnID0gY29uZmlnO1xuICB9XG5cbiAgZ2V0QWZmZWN0ZWRUaWxlcyhcbiAgICBib2FyZDogQm9hcmRNb2RlbCxcbiAgICByb3c6IG51bWJlcixcbiAgICBjb2w6IG51bWJlcixcbiAgICByYWRpdXM6IG51bWJlcixcbiAgKTogVGlsZU1vZGVsW10ge1xuICAgIGNvbnN0IHJlc3VsdDogVGlsZU1vZGVsW10gPSBbXTtcblxuICAgIGZvciAobGV0IHIgPSByb3cgLSByYWRpdXM7IHIgPD0gcm93ICsgcmFkaXVzOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSBjb2wgLSByYWRpdXM7IGMgPD0gY29sICsgcmFkaXVzOyBjKyspIHtcbiAgICAgICAgY29uc3QgdGlsZSA9IGJvYXJkLmdldFRpbGUociwgYyk7XG4gICAgICAgIGlmICh0aWxlKSByZXN1bHQucHVzaCh0aWxlKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gcmVzdWx0O1xuICB9XG5cbiAgYnVybihcbiAgICBib2FyZDogQm9hcmRNb2RlbCxcbiAgICByb3c6IG51bWJlcixcbiAgICBjb2w6IG51bWJlcixcbiAgICByYWRpdXM6IG51bWJlcixcbiAgKTogQm9tYlJlc3VsdCB7XG4gICAgY29uc3QgYWZmZWN0ZWQgPSB0aGlzLmdldEFmZmVjdGVkVGlsZXMoYm9hcmQsIHJvdywgY29sLCByYWRpdXMpO1xuXG4gICAgZm9yIChjb25zdCB0aWxlIG9mIGFmZmVjdGVkKSB7XG4gICAgICBib2FyZC5zZXRUaWxlKHRpbGUucm93LCB0aWxlLmNvbCwgbnVsbCk7XG4gICAgfVxuXG4gICAgY29uc3Qgc2NvcmUgPSBhZmZlY3RlZC5sZW5ndGggKiB0aGlzLl9jb25maWcuc2NvcmluZy5ib21iUG9pbnRzUGVyVGlsZTtcbiAgICByZXR1cm4geyBidXJuZWQ6IGFmZmVjdGVkLCBzY29yZSB9O1xuICB9XG59XG4iXX0=