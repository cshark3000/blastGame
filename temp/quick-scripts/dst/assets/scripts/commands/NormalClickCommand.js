
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/commands/NormalClickCommand.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '04c3dMNm1xKLKfimbrVMiAS', 'NormalClickCommand');
// scripts/commands/NormalClickCommand.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NormalClickCommand = void 0;
var NormalClickCommand = /** @class */ (function () {
    function NormalClickCommand(_board, _game, _blastLogic, _fallLogic, _superTileLogic) {
        this._board = _board;
        this._game = _game;
        this._blastLogic = _blastLogic;
        this._fallLogic = _fallLogic;
        this._superTileLogic = _superTileLogic;
    }
    NormalClickCommand.prototype.execute = function (tile, group) {
        var blastResult = this._blastLogic.burn(this._board, group);
        this._game.addScore(blastResult.score);
        this._game.spendMove();
        var fallResult = this._fallLogic.applyGravity(this._board);
        var superTile = this._superTileLogic.tryCreateSuperTile(this._board, group, tile.row, tile.col);
        var hasGroup = this._blastLogic.hasAnyValidGroup(this._board);
        var state = this._game.evaluateState(hasGroup);
        return {
            score: blastResult.score,
            burned: blastResult.burned,
            fallen: fallResult.fallen,
            spawned: fallResult.spawned,
            superTileSpawned: superTile,
            state: state,
        };
    };
    return NormalClickCommand;
}());
exports.NormalClickCommand = NormalClickCommand;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL2NvbW1hbmRzL05vcm1hbENsaWNrQ29tbWFuZC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFVQTtJQUNFLDRCQUNVLE1BQWtCLEVBQ2xCLEtBQWdCLEVBQ2hCLFdBQXdCLEVBQ3hCLFVBQXNCLEVBQ3RCLGVBQWdDO1FBSmhDLFdBQU0sR0FBTixNQUFNLENBQVk7UUFDbEIsVUFBSyxHQUFMLEtBQUssQ0FBVztRQUNoQixnQkFBVyxHQUFYLFdBQVcsQ0FBYTtRQUN4QixlQUFVLEdBQVYsVUFBVSxDQUFZO1FBQ3RCLG9CQUFlLEdBQWYsZUFBZSxDQUFpQjtJQUN2QyxDQUFDO0lBRUosb0NBQU8sR0FBUCxVQUFRLElBQWUsRUFBRSxLQUFrQjtRQUN6QyxJQUFNLFdBQVcsR0FBRyxJQUFJLENBQUMsV0FBVyxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLEtBQUssQ0FBQyxDQUFDO1FBQzlELElBQUksQ0FBQyxLQUFLLENBQUMsUUFBUSxDQUFDLFdBQVcsQ0FBQyxLQUFLLENBQUMsQ0FBQztRQUN2QyxJQUFJLENBQUMsS0FBSyxDQUFDLFNBQVMsRUFBRSxDQUFDO1FBRXZCLElBQU0sVUFBVSxHQUFHLElBQUksQ0FBQyxVQUFVLENBQUMsWUFBWSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FBQztRQUU3RCxJQUFNLFNBQVMsR0FBRyxJQUFJLENBQUMsZUFBZSxDQUFDLGtCQUFrQixDQUN2RCxJQUFJLENBQUMsTUFBTSxFQUNYLEtBQUssRUFDTCxJQUFJLENBQUMsR0FBRyxFQUNSLElBQUksQ0FBQyxHQUFHLENBQ1QsQ0FBQztRQUVGLElBQU0sUUFBUSxHQUFHLElBQUksQ0FBQyxXQUFXLENBQUMsZ0JBQWdCLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxDQUFDO1FBQ2hFLElBQU0sS0FBSyxHQUFHLElBQUksQ0FBQyxLQUFLLENBQUMsYUFBYSxDQUFDLFFBQVEsQ0FBQyxDQUFDO1FBRWpELE9BQU87WUFDTCxLQUFLLEVBQUUsV0FBVyxDQUFDLEtBQUs7WUFDeEIsTUFBTSxFQUFFLFdBQVcsQ0FBQyxNQUFNO1lBQzFCLE1BQU0sRUFBRSxVQUFVLENBQUMsTUFBTTtZQUN6QixPQUFPLEVBQUUsVUFBVSxDQUFDLE9BQU87WUFDM0IsZ0JBQWdCLEVBQUUsU0FBUztZQUMzQixLQUFLLE9BQUE7U0FDTixDQUFDO0lBQ0osQ0FBQztJQUNILHlCQUFDO0FBQUQsQ0FuQ0EsQUFtQ0MsSUFBQTtBQW5DWSxnREFBa0IiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBCb2FyZE1vZGVsIH0gZnJvbSBcIi4uL21vZGVscy9Cb2FyZE1vZGVsXCI7XG5pbXBvcnQgeyBHYW1lTW9kZWwgfSBmcm9tIFwiLi4vbW9kZWxzL0dhbWVNb2RlbFwiO1xuaW1wb3J0IHsgSU1vdmVDb21tYW5kLCBNb3ZlUmVzdWx0IH0gZnJvbSBcIi4vSU1vdmVDb21tYW5kXCI7XG5pbXBvcnQge1xuICBJRmFsbExvZ2ljLFxuICBJU3VwZXJUaWxlTG9naWMsXG59IGZyb20gXCIuLi9sb2dpYy9JTG9naWNJbnRlcmZhY2VzXCI7XG5pbXBvcnQgeyBJQmxhc3RMb2dpYyB9IGZyb20gXCIuLi9sb2dpYy9JTG9naWNJbnRlcmZhY2VzXCI7XG5pbXBvcnQgeyBUaWxlTW9kZWwgfSBmcm9tIFwiLi4vbW9kZWxzL1RpbGVNb2RlbFwiO1xuXG5leHBvcnQgY2xhc3MgTm9ybWFsQ2xpY2tDb21tYW5kIGltcGxlbWVudHMgSU1vdmVDb21tYW5kIHtcbiAgY29uc3RydWN0b3IoXG4gICAgcHJpdmF0ZSBfYm9hcmQ6IEJvYXJkTW9kZWwsXG4gICAgcHJpdmF0ZSBfZ2FtZTogR2FtZU1vZGVsLFxuICAgIHByaXZhdGUgX2JsYXN0TG9naWM6IElCbGFzdExvZ2ljLFxuICAgIHByaXZhdGUgX2ZhbGxMb2dpYzogSUZhbGxMb2dpYyxcbiAgICBwcml2YXRlIF9zdXBlclRpbGVMb2dpYzogSVN1cGVyVGlsZUxvZ2ljLFxuICApIHt9XG5cbiAgZXhlY3V0ZSh0aWxlOiBUaWxlTW9kZWwsIGdyb3VwOiBUaWxlTW9kZWxbXSk6IE1vdmVSZXN1bHQge1xuICAgIGNvbnN0IGJsYXN0UmVzdWx0ID0gdGhpcy5fYmxhc3RMb2dpYy5idXJuKHRoaXMuX2JvYXJkLCBncm91cCk7XG4gICAgdGhpcy5fZ2FtZS5hZGRTY29yZShibGFzdFJlc3VsdC5zY29yZSk7XG4gICAgdGhpcy5fZ2FtZS5zcGVuZE1vdmUoKTtcblxuICAgIGNvbnN0IGZhbGxSZXN1bHQgPSB0aGlzLl9mYWxsTG9naWMuYXBwbHlHcmF2aXR5KHRoaXMuX2JvYXJkKTtcblxuICAgIGNvbnN0IHN1cGVyVGlsZSA9IHRoaXMuX3N1cGVyVGlsZUxvZ2ljLnRyeUNyZWF0ZVN1cGVyVGlsZShcbiAgICAgIHRoaXMuX2JvYXJkLFxuICAgICAgZ3JvdXAsXG4gICAgICB0aWxlLnJvdyxcbiAgICAgIHRpbGUuY29sLFxuICAgICk7XG5cbiAgICBjb25zdCBoYXNHcm91cCA9IHRoaXMuX2JsYXN0TG9naWMuaGFzQW55VmFsaWRHcm91cCh0aGlzLl9ib2FyZCk7XG4gICAgY29uc3Qgc3RhdGUgPSB0aGlzLl9nYW1lLmV2YWx1YXRlU3RhdGUoaGFzR3JvdXApO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIHNjb3JlOiBibGFzdFJlc3VsdC5zY29yZSxcbiAgICAgIGJ1cm5lZDogYmxhc3RSZXN1bHQuYnVybmVkLFxuICAgICAgZmFsbGVuOiBmYWxsUmVzdWx0LmZhbGxlbixcbiAgICAgIHNwYXduZWQ6IGZhbGxSZXN1bHQuc3Bhd25lZCxcbiAgICAgIHN1cGVyVGlsZVNwYXduZWQ6IHN1cGVyVGlsZSxcbiAgICAgIHN0YXRlLFxuICAgIH07XG4gIH1cbn1cbiJdfQ==