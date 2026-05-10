
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/logic/SuperTileLogic.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL2xvZ2ljL1N1cGVyVGlsZUxvZ2ljLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUNBLGlEQUF5RTtBQUt6RTtJQUdFLHdCQUFZLE1BQWtCO1FBQzVCLElBQUksQ0FBQyxPQUFPLEdBQUcsTUFBTSxDQUFDO0lBQ3hCLENBQUM7SUFFRCwyQ0FBa0IsR0FBbEIsVUFDRSxLQUFpQixFQUNqQixLQUFrQixFQUNsQixRQUFnQixFQUNoQixRQUFnQjtRQUVoQixJQUFJLEtBQUssQ0FBQyxNQUFNLEdBQUcsSUFBSSxDQUFDLE9BQU8sQ0FBQyxrQkFBa0I7WUFBRSxPQUFPLElBQUksQ0FBQztRQUVoRSxJQUFNLEtBQUssR0FBRztZQUNaLHlCQUFhLENBQUMsR0FBRztZQUNqQix5QkFBYSxDQUFDLEdBQUc7WUFDakIseUJBQWEsQ0FBQyxNQUFNO1lBQ3BCLHlCQUFhLENBQUMsR0FBRztTQUNsQixDQUFDO1FBQ0YsSUFBTSxTQUFTLEdBQUcsS0FBSyxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxHQUFHLEtBQUssQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDO1FBRWxFLElBQU0sS0FBSyxHQUFHLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxLQUFLLENBQUM7UUFFN0IsSUFBTSxTQUFTLEdBQUcsSUFBSSxxQkFBUyxDQUM3QixLQUFLLEVBQ0wsUUFBUSxFQUNSLFFBQVEsRUFDUixvQkFBUSxDQUFDLEtBQUssRUFDZCxTQUFTLENBQ1YsQ0FBQztRQUNGLEtBQUssQ0FBQyxPQUFPLENBQUMsUUFBUSxFQUFFLFFBQVEsRUFBRSxTQUFTLENBQUMsQ0FBQztRQUU3QyxPQUFPLFNBQVMsQ0FBQztJQUNuQixDQUFDO0lBRUQsaUNBQVEsR0FBUixVQUFTLEtBQWlCLEVBQUUsR0FBVyxFQUFFLEdBQVc7UUFDbEQsSUFBTSxJQUFJLEdBQUcsS0FBSyxDQUFDLE9BQU8sQ0FBQyxHQUFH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LEdBQUcsR0FBRyxNQUFNLEVBQ1osR0FBRyxHQUFHLE1BQU0sRUFDWixHQUFHLEdBQUcsTUFBTSxFQUNaLEdBQUcsR0FBRyxNQUFNLENBQ2IsQ0FBQztJQUNKLENBQUM7SUFFTyxpQ0FBUSxHQUFoQixVQUFpQixLQUFpQjtRQUNoQyxPQUFPLElBQUksQ0FBQyxLQUFLLENBQUMsS0FBSyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsS0FBSyxDQUFDLElBQUksR0FBRyxDQUFDLEVBQUUsS0FBSyxDQUFDLElBQUksR0FBRyxDQUFDLENBQUMsQ0FBQztJQUNqRSxDQUFDO0lBQ0gscUJBQUM7QUFBRCxDQXBIQSxBQW9IQyxJQUFBO0FBcEhZLHdDQUFjIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQm9hcmRNb2RlbCB9IGZyb20gXCIuLi9tb2RlbHMvQm9hcmRNb2RlbFwiO1xuaW1wb3J0IHsgVGlsZU1vZGVsLCBUaWxlVHlwZSwgU3VwZXJUaWxlVHlwZSB9IGZyb20gXCIuLi9tb2RlbHMvVGlsZU1vZGVsXCI7XG5pbXBvcnQgeyBHYW1lQ29uZmlnIH0gZnJvbSBcIi4uL21vZGVscy9HYW1lTW9kZWxcIjtcbmltcG9ydCB7IFN1cGVyVGlsZVJlc3VsdCB9IGZyb20gXCIuL0lMb2dpY1Jlc3VsdFwiO1xuaW1wb3J0IHsgSVN1cGVyVGlsZUxvZ2ljIH0gZnJvbSBcIi4vSUxvZ2ljSW50ZXJmYWNlc1wiO1xuXG5leHBvcnQgY2xhc3MgU3VwZXJUaWxlTG9naWMgaW1wbGVtZW50cyBJU3VwZXJUaWxlTG9naWMge1xuICBwcml2YXRlIHJlYWRvbmx5IF9jb25maWc6IEdhbWVDb25maWc7XG5cbiAgY29uc3RydWN0b3IoY29uZmlnOiBHYW1lQ29uZmlnKSB7XG4gICAgdGhpcy5fY29uZmlnID0gY29uZmlnO1xuICB9XG5cbiAgdHJ5Q3JlYXRlU3VwZXJUaWxlKFxuICAgIGJvYXJkOiBCb2FyZE1vZGVsLFxuICAgIGdyb3VwOiBUaWxlTW9kZWxbXSxcbiAgICBjbGlja1JvdzogbnVtYmVyLFxuICAgIGNsaWNrQ29sOiBudW1iZXIsXG4gICk6IFRpbGVNb2RlbCB8IG51bGwge1xuICAgIGlmIChncm91cC5sZW5ndGggPCB0aGlzLl9jb25maWcuc3VwZXJUaWxlVGhyZXNob2xkKSByZXR1cm4gbnVsbDtcblxuICAgIGNvbnN0IHR5cGVzID0gW1xuICAgICAgU3VwZXJUaWxlVHlwZS5Sb3csXG4gICAgICBTdXBlclRpbGVUeXBlLkNvbCxcbiAgICAgIFN1cGVyVGlsZVR5cGUuUmFkaXVzLFxuICAgICAgU3VwZXJUaWxlVHlwZS5BbGwsXG4gICAgXTtcbiAgICBjb25zdCBzdXBlclR5cGUgPSB0eXBlc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiB0eXBlcy5sZW5ndGgpXTtcblxuICAgIGNvbnN0IGNvbG9yID0gZ3JvdXBbMF0uY29sb3I7XG5cbiAgICBjb25zdCBzdXBlclRpbGUgPSBuZXcgVGlsZU1vZGVsKFxuICAgICAgY29sb3IsXG4gICAgICBjbGlja1JvdyxcbiAgICAgIGNsaWNrQ29sLFxuICAgICAgVGlsZVR5cGUuU3VwZXIsXG4gICAgICBzdXBlclR5cGUsXG4gICAgKTtcbiAgICBib2FyZC5zZXRUaWxlKGNsaWNrUm93LCBjbGlja0NvbCwgc3VwZXJUaWxlKTtcblxuICAgIHJldHVybiBzdXBlclRpbGU7XG4gIH1cblxuICBhY3RpdmF0ZShib2FyZDogQm9hcmRNb2RlbCwgcm93OiBudW1iZXIsIGNvbDogbnVtYmVyKTogU3VwZXJUaWxlUmVzdWx0IHtcbiAgICBjb25zdCB0aWxlID0gYm9hcmQuZ2V0VGlsZShyb3csIGNvbCk7XG4gICAgaWYgKCF0aWxlIHx8IHRpbGUudHlwZSAhPT0gVGlsZVR5cGUuU3VwZXIpIHJldHVybiB7IGJ1cm5lZDogW10sIHNjb3JlOiAwIH07XG5cbiAgICBsZXQgYnVybmVkOiBUaWxlTW9kZWxbXSA9IFtdO1xuXG4gICAgc3dpdGNoICh0aWxlLnN1cGVyVHlwZSkge1xuICAgICAgY2FzZSBTdXBlclRpbGVUeXBlLlJvdzpcbiAgICAgICAgYnVybmVkID0gdGhpcy5fYnVyblJvdyhib2FyZCwgcm93KTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlIFN1cGVyVGlsZVR5cGUuQ29sOlxuICAgICAgICBidXJuZWQgPSB0aGlzLl9idXJuQ29sKGJvYXJkLCBjb2wpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgU3VwZXJUaWxlVHlwZS5SYWRpdXM6XG4gICAgICAgIGJ1cm5lZCA9IHRoaXMuX2J1cm5SYWRpdXMoXG4gICAgICAgICAgYm9hcmQsXG4gICAgICAgICAgcm93LFxuICAgICAgICAgIGNvbCxcbiAgICAgICAgICB0aGlzLl9jb25maWcuc3VwZXJUaWxlUmFkaXVzLFxuICAgICAgICApO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgU3VwZXJUaWxlVHlwZS5BbGw6XG4gICAgICAgIGJ1cm5lZCA9IHRoaXMuX2J1cm5BbGwoYm9hcmQpO1xuICAgICAgICBicmVhaztcbiAgICB9XG5cbiAgICBjb25zdCBzY29yZSA9IGJ1cm5lZC5sZW5ndGggKiB0aGlzLl9jb25maWcuc2NvcmluZy5zdXBlclRpbGVQb2ludHNQZXJUaWxlO1xuICAgIHJldHVybiB7IGJ1cm5lZCwgc2NvcmUgfTtcbiAgfVxuXG4gIHByaXZhdGUgX2J1cm4oXG4gICAgYm9hcmQ6IEJvYXJkTW9kZWwsXG4gICAgcm93OiBudW1iZXIsXG4gICAgY29sOiBudW1iZXIsXG4gICAgcm93RW5kPzogbnVtYmVyLFxuICAgIGNvbEVuZD86IG51bWJlcixcbiAgKTogVGlsZU1vZGVsW10ge1xuICAgIGNvbnN0IGJ1cm5lZDogVGlsZU1vZGVsW10gPSBbXTtcbiAgICBjb25zdCByRW5kID0gcm93RW5kID8/IHJvdztcbiAgICBjb25zdCBjRW5kID0gY29sRW5kID8/IGNvbDtcblxuICAgIGZvciAobGV0IHIgPSByb3c7IHIgPD0gckVuZDsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gY29sOyBjIDw9IGNFbmQ7IGMrKykge1xuICAgICAgICBjb25zdCB0aWxlID0gYm9hcmQuZ2V0VGlsZShyLCBjKTtcbiAgICAgICAgaWYgKHRpbGUpIHtcbiAgICAgICAgICBib2FyZC5zZXRUaWxlKHIsIGMsIG51bGwpO1xuICAgICAgICAgIGJ1cm5lZC5wdXNoKHRpbGUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBidXJuZWQ7XG4gIH1cblxuICBwcml2YXRlIF9idXJuUm93KGJvYXJkOiBCb2FyZE1vZGVsLCByb3c6IG51bWJlcik6IFRpbGVNb2RlbFtdIHtcbiAgICByZXR1cm4gdGhpcy5fYnVybihib2FyZCwgcm93LCAwLCByb3csIGJvYXJkLmNvbHMgLSAxKTtcbiAgfVxuXG4gIHByaXZhdGUgX2J1cm5Db2woYm9hcmQ6IEJvYXJkTW9kZWwsIGNvbDogbnVtYmVyKTogVGlsZU1vZGVsW10ge1xuICAgIHJldHVybiB0aGlzLl9idXJuKGJvYXJkLCAwLCBjb2wsIGJvYXJkLnJvd3MgLSAxLCBjb2wpO1xuICB9XG5cbiAgcHJpdmF0ZSBfYnVyblJhZGl1cyhcbiAgICBib2FyZDogQm9hcmRNb2RlbCxcbiAgICByb3c6IG51bWJlcixcbiAgICBjb2w6IG51bWJlcixcbiAgICByYWRpdXM6IG51bWJlcixcbiAgKTogVGlsZU1vZGVsW10ge1xuICAgIHJldHVybiB0aGlzLl9idXJuKFxuICAgICAgYm9hcmQsXG4gICAgICByb3cgLSByYWRpdXMsXG4gICAgICBjb2wgLSByYWRpdXMsXG4gICAgICByb3cgKyByYWRpdXMsXG4gICAgICBjb2wgKyByYWRpdXMsXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgX2J1cm5BbGwoYm9hcmQ6IEJvYXJkTW9kZWwpOiBUaWxlTW9kZWxbXSB7XG4gICAgcmV0dXJuIHRoaXMuX2J1cm4oYm9hcmQsIDAsIDAsIGJvYXJkLnJvd3MgLSAxLCBib2FyZC5jb2xzIC0gMSk7XG4gIH1cbn1cbiJdfQ==