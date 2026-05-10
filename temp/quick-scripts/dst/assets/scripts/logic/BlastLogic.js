
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/logic/BlastLogic.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL2xvZ2ljL0JsYXN0TG9naWMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQ0EsaURBQTBEO0FBSzFEO0lBR0Usb0JBQVksTUFBa0I7UUFDNUIsSUFBSSxDQUFDLE9BQU8sR0FBRyxNQUFNLENBQUM7SUFDeEIsQ0FBQztJQUVELDhCQUFTLEdBQVQsVUFBVSxLQUFpQixFQUFFLEdBQVcsRUFBRSxHQUFXO1FBQ25ELElBQU0sTUFBTSxHQUFHLEtBQUssQ0FBQyxPQUFPLENBQUMsR0FBRyxFQUFFLEdBQUcsQ0FBQyxDQUFDO1FBQ3ZDLElBQUksQ0FBQyxNQUFNO1lBQUUsT0FBTyxFQUFFLENBQUM7UUFFdkIsSUFBTSxPQUFPLEdBQUcsSUFBSSxHQUFHLEVBQVUsQ0FBQztRQUNsQyxJQUFNLEtBQUssR0FBZ0IsQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUNwQyxJQUFNLEtBQUssR0FBZ0IsRUFBRSxDQUFDO1FBRTlCLE9BQU8sQ0FBQyxHQUFHLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxHQUFHLEVBQUUsR0FBRyxDQUFDLENBQUMsQ0FBQztRQUVqQyxPQUFPLEtBQUssQ0FBQyxNQUFNLEdBQUcsQ0FBQyxFQUFFO1lBQ3ZCLElBQU0sSUFBSSxHQUFHLEtBQUssQ0FBQyxLQUFLLEVBQUcsQ0FBQztZQUM1QixLQUFLLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDO1lBRWpCLEtBQXVCLFVBS3RCLEVBTHNCO2dCQUNyQixDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQztnQkFDUCxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUM7Z0JBQ04sQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7Z0JBQ1AsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDO2FBQ1AsRUFMc0IsY0FLdEIsRUFMc0IsSUFLdEIsRUFBRTtnQkFMUSxJQUFBLFdBQVEsRUFBUCxFQUFFLFFBQUEsRUFBRSxFQUFFLFFBQUE7Z0JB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RSxtQkFBbUIseUJBQXlCLENBQUM7UUFDeEUsT0FBTyxDQUNMLFNBQVMsR0FBRyxpQkFBaUI7WUFDN0IsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLEVBQUUsU0FBUyxHQUFHLElBQUksQ0FBQyxPQUFPLENBQUMsWUFBWSxDQUFDLEdBQUcsbUJBQW1CLENBQ3pFLENBQUM7SUFDSixDQUFDO0lBRU8seUJBQUksR0FBWixVQUFhLEdBQVcsRUFBRSxHQUFXO1FBQ25DLE9BQVUsR0FBRyxTQUFJLEdBQUssQ0FBQztJQUN6QixDQUFDO0lBQ0gsaUJBQUM7QUFBRCxDQXhGQSxBQXdGQyxJQUFBO0FBeEZZLGdDQUFVIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQm9hcmRNb2RlbCB9IGZyb20gXCIuLi9tb2RlbHMvQm9hcmRNb2RlbFwiO1xuaW1wb3J0IHsgVGlsZU1vZGVsLCBUaWxlVHlwZSB9IGZyb20gXCIuLi9tb2RlbHMvVGlsZU1vZGVsXCI7XG5pbXBvcnQgeyBHYW1lQ29uZmlnIH0gZnJvbSBcIi4uL21vZGVscy9HYW1lTW9kZWxcIjtcbmltcG9ydCB7IEJsYXN0UmVzdWx0IH0gZnJvbSBcIi4vSUxvZ2ljUmVzdWx0XCI7XG5pbXBvcnQgeyBJQmxhc3RMb2dpYyB9IGZyb20gXCIuL0lMb2dpY0ludGVyZmFjZXNcIjtcblxuZXhwb3J0IGNsYXNzIEJsYXN0TG9naWMgaW1wbGVtZW50cyBJQmxhc3RMb2dpYyB7XG4gIHByaXZhdGUgcmVhZG9ubHkgX2NvbmZpZzogR2FtZUNvbmZpZztcblxuICBjb25zdHJ1Y3Rvcihjb25maWc6IEdhbWVDb25maWcpIHtcbiAgICB0aGlzLl9jb25maWcgPSBjb25maWc7XG4gIH1cblxuICBmaW5kR3JvdXAoYm9hcmQ6IEJvYXJkTW9kZWwsIHJvdzogbnVtYmVyLCBjb2w6IG51bWJlcik6IFRpbGVNb2RlbFtdIHtcbiAgICBjb25zdCB0YXJnZXQgPSBib2FyZC5nZXRUaWxlKHJvdywgY29sKTtcbiAgICBpZiAoIXRhcmdldCkgcmV0dXJuIFtdO1xuXG4gICAgY29uc3QgdmlzaXRlZCA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICAgIGNvbnN0IHF1ZXVlOiBUaWxlTW9kZWxbXSA9IFt0YXJnZXRdO1xuICAgIGNvbnN0IGdyb3VwOiBUaWxlTW9kZWxbXSA9IFtdO1xuXG4gICAgdmlzaXRlZC5hZGQodGhpcy5fa2V5KHJvdywgY29sKSk7XG5cbiAgICB3aGlsZSAocXVldWUubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgdGlsZSA9IHF1ZXVlLnNoaWZ0KCkhO1xuICAgICAgZ3JvdXAucHVzaCh0aWxlKTtcblxuICAgICAgZm9yIChjb25zdCBbZHIsIGRjXSBvZiBbXG4gICAgICAgIFstMSwgMF0sXG4gICAgICAgIFsxLCAwXSxcbiAgICAgICAgWzAsIC0xXSxcbiAgICAgICAgWzAsIDFdLFxuICAgICAgXSkge1xuICAgICAgICBjb25zdCBuciA9IHRpbGUucm93ICsgZHI7XG4gICAgICAgIGNvbnN0IG5jID0gdGlsZS5jb2wgKyBkYztcbiAgICAgICAgY29uc3Qga2V5ID0gdGhpcy5fa2V5KG5yLCBuYyk7XG5cbiAgICAgICAgaWYgKHZpc2l0ZWQuaGFzKGtleSkpIGNvbnRpbnVlO1xuICAgICAgICB2aXNpdGVkLmFkZChrZXkpO1xuXG4gICAgICAgIGNvbnN0IG5laWdoYm9yID0gYm9hcmQuZ2V0VGlsZShuciwgbmMpO1xuICAgICAgICBpZiAobmVpZ2hib3IgJiYgbmVpZ2hib3IuY29sb3IgPT09IHRhcmdldC5jb2xvcikge1xuICAgICAgICAgIHF1ZXVlLnB1c2gobmVpZ2hib3IpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIGdyb3VwO1xuICB9XG5cbiAgYnVybihib2FyZDogQm9hcmRNb2RlbCwgZ3JvdXA6IFRpbGVNb2RlbFtdKTogQmxhc3RSZXN1bHQge1xuICAgIGZvciAoY29uc3QgdGlsZSBvZiBncm91cCkge1xuICAgICAgYm9hcmQuc2V0VGlsZSh0aWxlLnJvdywgdGlsZS5jb2wsIG51bGwpO1xuICAgIH1cblxuICAgIGNvbnN0IHNjb3JlID0gdGhpcy5fY2FsY1Njb3JlKGdyb3VwLmxlbmd0aCk7XG4gICAgcmV0dXJuIHsgYnVybmVkOiBncm91cCwgc2NvcmUgfTtcbiAgfVxuXG4gIGhhc0FueVZhbGlkR3JvdXAoYm9hcmQ6IEJvYXJkTW9kZWwpOiBib29sZWFuIHtcbiAgICBjb25zdCB2aXNpdGVkID0gbmV3IFNldDxzdHJpbmc+KCk7XG5cbiAgICBmb3IgKGxldCByID0gMDsgciA8IGJvYXJkLnJvd3M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBib2FyZC5jb2xzOyBjKyspIHtcbiAgICAgICAgY29uc3Qga2V5ID0gdGhpcy5fa2V5KHIsIGMpO1xuICAgICAgICBpZiAodmlzaXRlZC5oYXMoa2V5KSkgY29udGludWU7XG5cbiAgICAgICAgY29uc3QgdGlsZSA9IGJvYXJkLmdldFRpbGUociwgYyk7XG4gICAgICAgIGlmICghdGlsZSkgY29udGludWU7XG5cbiAgICAgICAgaWYgKHRpbGUudHlwZSA9PT0gVGlsZVR5cGUuU3VwZXIpIHJldHVybiB0cnVlO1xuXG4gICAgICAgIGNvbnN0IGdyb3VwID0gdGhpcy5maW5kR3JvdXAoYm9hcmQsIHIsIGMpO1xuICAgICAgICBmb3IgKGNvbnN0IGcgb2YgZ3JvdXApIHtcbiAgICAgICAgICB2aXNpdGVkLmFkZCh0aGlzLl9rZXkoZy5yb3csIGcuY29sKSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoZ3JvdXAubGVuZ3RoID49IHRoaXMuX2NvbmZpZy5taW5Hcm91cFNpemUpIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBwcml2YXRlIF9jYWxjU2NvcmUoZ3JvdXBTaXplOiBudW1iZXIpOiBudW1iZXIge1xuICAgIGNvbnN0IHsgYmFzZVBvaW50c1BlclRpbGUsIGJvbnVzUG9pbnRzUGVyRXh0cmEgfSA9IHRoaXMuX2NvbmZpZy5zY29yaW5nO1xuICAgIHJldHVybiAoXG4gICAgICBncm91cFNpemUgKiBiYXNlUG9pbnRzUGVyVGlsZSArXG4gICAgICBNYXRoLm1heCgwLCBncm91cFNpemUgLSB0aGlzLl9jb25maWcubWluR3JvdXBTaXplKSAqIGJvbnVzUG9pbnRzUGVyRXh0cmFcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSBfa2V5KHJvdzogbnVtYmVyLCBjb2w6IG51bWJlcik6IHN0cmluZyB7XG4gICAgcmV0dXJuIGAke3Jvd31fJHtjb2x9YDtcbiAgfVxufVxuIl19