
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/commands/BombCommand.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '3946aXA1K1Dg4cXVr+fYNGP', 'BombCommand');
// scripts/commands/BombCommand.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BombCommand = void 0;
var GameModel_1 = require("../models/GameModel");
var BombCommand = /** @class */ (function () {
    function BombCommand(_board, _game, _bombLogic, _blastLogic, _fallLogic) {
        this._board = _board;
        this._game = _game;
        this._bombLogic = _bombLogic;
        this._blastLogic = _blastLogic;
        this._fallLogic = _fallLogic;
    }
    BombCommand.prototype.execute = function (row, col) {
        var result = this._bombLogic.burn(this._board, row, col, this._game.bombRadius);
        this._game.addScore(result.score);
        this._game.spendBooster(GameModel_1.BoosterType.Bomb);
        var fallResult = this._fallLogic.applyGravity(this._board);
        var hasGroup = this._blastLogic.hasAnyValidGroup(this._board);
        var state = this._game.evaluateState(hasGroup);
        return {
            score: result.score,
            burned: result.burned,
            fallen: fallResult.fallen,
            spawned: fallResult.spawned,
            superTileSpawned: null,
            state: state,
        };
    };
    return BombCommand;
}());
exports.BombCommand = BombCommand;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL2NvbW1hbmRzL0JvbWJDb21tYW5kLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUNBLGlEQUE2RDtBQUs3RDtJQUNJLHFCQUNZLE1BQWtCLEVBQ2xCLEtBQWdCLEVBQ2hCLFVBQXNCLEVBQ3RCLFdBQXdCLEVBQ3hCLFVBQXNCO1FBSnRCLFdBQU0sR0FBTixNQUFNLENBQVk7UUFDbEIsVUFBSyxHQUFMLEtBQUssQ0FBVztRQUNoQixlQUFVLEdBQVYsVUFBVSxDQUFZO1FBQ3RCLGdCQUFXLEdBQVgsV0FBVyxDQUFhO1FBQ3hCLGVBQVUsR0FBVixVQUFVLENBQVk7SUFDL0IsQ0FBQztJQUVKLDZCQUFPLEdBQVAsVUFBUSxHQUFXLEVBQUUsR0FBVztRQUM1QixJQUFNLE1BQU0sR0FBRyxJQUFJLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsSUFBSSxDQUFDLEtBQUssQ0FBQyxVQUFVLENBQUMsQ0FBQztRQUNsRixJQUFJLENBQUMsS0FBSyxDQUFDLFFBQVEsQ0FBQyxNQUFNLENBQUMsS0FBSyxDQUFDLENBQUM7UUFDbEMsSUFBSSxDQUFDLEtBQUssQ0FBQyxZQUFZLENBQUMsdUJBQVcsQ0FBQyxJQUFJLENBQUMsQ0FBQztRQUUxQyxJQUFNLFVBQVUsR0FBRyxJQUFJLENBQUMsVUFBVSxDQUFDLFlBQVksQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDN0QsSUFBTSxRQUFRLEdBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQyxnQkFBZ0IsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDaEUsSUFBTSxLQUFLLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxhQUFhLENBQUMsUUFBUSxDQUFDLENBQUM7UUFFakQsT0FBTztZQUNILEtBQUssRUFBRSxNQUFNLENBQUMsS0FBSztZQUNuQixNQUFNLEVBQUUsTUFBTSxDQUFDLE1BQU07WUFDckIsTUFBTSxFQUFFLFVBQVUsQ0FBQyxNQUFNO1lBQ3pCLE9BQU8sRUFBRSxVQUFVLENBQUMsT0FBTztZQUMzQixnQkFBZ0IsRUFBRSxJQUFJO1lBQ3RCLEtBQUssT0FBQTtTQUNSLENBQUM7SUFDTixDQUFDO0lBQ0wsa0JBQUM7QUFBRCxDQTNCQSxBQTJCQyxJQUFBO0FBM0JZLGtDQUFXIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQm9hcmRNb2RlbCB9IGZyb20gXCIuLi9tb2RlbHMvQm9hcmRNb2RlbFwiO1xuaW1wb3J0IHsgR2FtZU1vZGVsLCBCb29zdGVyVHlwZSB9IGZyb20gXCIuLi9tb2RlbHMvR2FtZU1vZGVsXCI7XG5pbXBvcnQgeyBJTW92ZUNvbW1hbmQsIE1vdmVSZXN1bHQgfSBmcm9tIFwiLi9JTW92ZUNvbW1hbmRcIjtcbmltcG9ydCB7IElCb21iTG9naWMsIElGYWxsTG9naWMgfSBmcm9tIFwiLi4vbG9naWMvSUxvZ2ljSW50ZXJmYWNlc1wiO1xuaW1wb3J0IHsgSUJsYXN0TG9naWMgfSBmcm9tIFwiLi4vbG9naWMvSUxvZ2ljSW50ZXJmYWNlc1wiO1xuXG5leHBvcnQgY2xhc3MgQm9tYkNvbW1hbmQgaW1wbGVtZW50cyBJTW92ZUNvbW1hbmQge1xuICAgIGNvbnN0cnVjdG9yKFxuICAgICAgICBwcml2YXRlIF9ib2FyZDogQm9hcmRNb2RlbCxcbiAgICAgICAgcHJpdmF0ZSBfZ2FtZTogR2FtZU1vZGVsLFxuICAgICAgICBwcml2YXRlIF9ib21iTG9naWM6IElCb21iTG9naWMsXG4gICAgICAgIHByaXZhdGUgX2JsYXN0TG9naWM6IElCbGFzdExvZ2ljLFxuICAgICAgICBwcml2YXRlIF9mYWxsTG9naWM6IElGYWxsTG9naWMsXG4gICAgKSB7fVxuXG4gICAgZXhlY3V0ZShyb3c6IG51bWJlciwgY29sOiBudW1iZXIpOiBNb3ZlUmVzdWx0IHwgbnVsbCB7XG4gICAgICAgIGNvbnN0IHJlc3VsdCA9IHRoaXMuX2JvbWJMb2dpYy5idXJuKHRoaXMuX2JvYXJkLCByb3csIGNvbCwgdGhpcy5fZ2FtZS5ib21iUmFkaXVzKTtcbiAgICAgICAgdGhpcy5fZ2FtZS5hZGRTY29yZShyZXN1bHQuc2NvcmUpO1xuICAgICAgICB0aGlzLl9nYW1lLnNwZW5kQm9vc3RlcihCb29zdGVyVHlwZS5Cb21iKTtcblxuICAgICAgICBjb25zdCBmYWxsUmVzdWx0ID0gdGhpcy5fZmFsbExvZ2ljLmFwcGx5R3Jhdml0eSh0aGlzLl9ib2FyZCk7XG4gICAgICAgIGNvbnN0IGhhc0dyb3VwID0gdGhpcy5fYmxhc3RMb2dpYy5oYXNBbnlWYWxpZEdyb3VwKHRoaXMuX2JvYXJkKTtcbiAgICAgICAgY29uc3Qgc3RhdGUgPSB0aGlzLl9nYW1lLmV2YWx1YXRlU3RhdGUoaGFzR3JvdXApO1xuICAgICAgICBcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIHNjb3JlOiByZXN1bHQuc2NvcmUsXG4gICAgICAgICAgICBidXJuZWQ6IHJlc3VsdC5idXJuZWQsXG4gICAgICAgICAgICBmYWxsZW46IGZhbGxSZXN1bHQuZmFsbGVuLFxuICAgICAgICAgICAgc3Bhd25lZDogZmFsbFJlc3VsdC5zcGF3bmVkLFxuICAgICAgICAgICAgc3VwZXJUaWxlU3Bhd25lZDogbnVsbCxcbiAgICAgICAgICAgIHN0YXRlLFxuICAgICAgICB9O1xuICAgIH1cbn1cbiJdfQ==