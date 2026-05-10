
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/commands/SuperTileCommand.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'b131cZYowtH377ZxHOskS9L', 'SuperTileCommand');
// scripts/commands/SuperTileCommand.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuperTileCommand = void 0;
var SuperTileCommand = /** @class */ (function () {
    function SuperTileCommand(_board, _game, _blastLogic, _fallLogic, _superTileLogic) {
        this._board = _board;
        this._game = _game;
        this._blastLogic = _blastLogic;
        this._fallLogic = _fallLogic;
        this._superTileLogic = _superTileLogic;
    }
    SuperTileCommand.prototype.execute = function (row, col) {
        var result = this._superTileLogic.activate(this._board, row, col);
        this._game.addScore(result.score);
        this._game.spendMove();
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
    return SuperTileCommand;
}());
exports.SuperTileCommand = SuperTileCommand;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL2NvbW1hbmRzL1N1cGVyVGlsZUNvbW1hbmQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBU0E7SUFDRSwwQkFDVSxNQUFrQixFQUNsQixLQUFnQixFQUNoQixXQUF3QixFQUN4QixVQUFzQixFQUN0QixlQUFnQztRQUpoQyxXQUFNLEdBQU4sTUFBTSxDQUFZO1FBQ2xCLFVBQUssR0FBTCxLQUFLLENBQVc7UUFDaEIsZ0JBQVcsR0FBWCxXQUFXLENBQWE7UUFDeEIsZUFBVSxHQUFWLFVBQVUsQ0FBWTtRQUN0QixvQkFBZSxHQUFmLGVBQWUsQ0FBaUI7SUFDdkMsQ0FBQztJQUVKLGtDQUFPLEdBQVAsVUFBUSxHQUFXLEVBQUUsR0FBVztRQUM5QixJQUFNLE1BQU0sR0FBRyxJQUFJLENBQUMsZUFBZSxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsQ0FBQztRQUNwRSxJQUFJLENBQUMsS0FBSyxDQUFDLFFBQVEsQ0FBQyxNQUFNLENBQUMsS0FBSyxDQUFDLENBQUM7UUFDbEMsSUFBSSxDQUFDLEtBQUssQ0FBQyxTQUFTLEVBQUUsQ0FBQztRQUV2QixJQUFNLFVBQVUsR0FBRyxJQUFJLENBQUMsVUFBVSxDQUFDLFlBQVksQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDN0QsSUFBTSxRQUFRLEdBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQyxnQkFBZ0IsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDaEUsSUFBTSxLQUFLLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxhQUFhLENBQUMsUUFBUSxDQUFDLENBQUM7UUFFakQsT0FBTztZQUNMLEtBQUssRUFBRSxNQUFNLENBQUMsS0FBSztZQUNuQixNQUFNLEVBQUUsTUFBTSxDQUFDLE1BQU07WUFDckIsTUFBTSxFQUFFLFVBQVUsQ0FBQyxNQUFNO1lBQ3pCLE9BQU8sRUFBRSxVQUFVLENBQUMsT0FBTztZQUMzQixnQkFBZ0IsRUFBRSxJQUFJO1lBQ3RCLEtBQUssT0FBQTtTQUNOLENBQUM7SUFDSixDQUFDO0lBQ0gsdUJBQUM7QUFBRCxDQTNCQSxBQTJCQyxJQUFBO0FBM0JZLDRDQUFnQiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEJvYXJkTW9kZWwgfSBmcm9tIFwiLi4vbW9kZWxzL0JvYXJkTW9kZWxcIjtcbmltcG9ydCB7IEdhbWVNb2RlbCB9IGZyb20gXCIuLi9tb2RlbHMvR2FtZU1vZGVsXCI7XG5pbXBvcnQgeyBJTW92ZUNvbW1hbmQsIE1vdmVSZXN1bHQgfSBmcm9tIFwiLi9JTW92ZUNvbW1hbmRcIjtcbmltcG9ydCB7XG4gIElGYWxsTG9naWMsXG4gIElTdXBlclRpbGVMb2dpYyxcbn0gZnJvbSBcIi4uL2xvZ2ljL0lMb2dpY0ludGVyZmFjZXNcIjtcbmltcG9ydCB7IElCbGFzdExvZ2ljIH0gZnJvbSBcIi4uL2xvZ2ljL0lMb2dpY0ludGVyZmFjZXNcIjtcblxuZXhwb3J0IGNsYXNzIFN1cGVyVGlsZUNvbW1hbmQgaW1wbGVtZW50cyBJTW92ZUNvbW1hbmQge1xuICBjb25zdHJ1Y3RvcihcbiAgICBwcml2YXRlIF9ib2FyZDogQm9hcmRNb2RlbCxcbiAgICBwcml2YXRlIF9nYW1lOiBHYW1lTW9kZWwsXG4gICAgcHJpdmF0ZSBfYmxhc3RMb2dpYzogSUJsYXN0TG9naWMsXG4gICAgcHJpdmF0ZSBfZmFsbExvZ2ljOiBJRmFsbExvZ2ljLFxuICAgIHByaXZhdGUgX3N1cGVyVGlsZUxvZ2ljOiBJU3VwZXJUaWxlTG9naWMsXG4gICkge31cblxuICBleGVjdXRlKHJvdzogbnVtYmVyLCBjb2w6IG51bWJlcik6IE1vdmVSZXN1bHQge1xuICAgIGNvbnN0IHJlc3VsdCA9IHRoaXMuX3N1cGVyVGlsZUxvZ2ljLmFjdGl2YXRlKHRoaXMuX2JvYXJkLCByb3csIGNvbCk7XG4gICAgdGhpcy5fZ2FtZS5hZGRTY29yZShyZXN1bHQuc2NvcmUpO1xuICAgIHRoaXMuX2dhbWUuc3BlbmRNb3ZlKCk7XG5cbiAgICBjb25zdCBmYWxsUmVzdWx0ID0gdGhpcy5fZmFsbExvZ2ljLmFwcGx5R3Jhdml0eSh0aGlzLl9ib2FyZCk7XG4gICAgY29uc3QgaGFzR3JvdXAgPSB0aGlzLl9ibGFzdExvZ2ljLmhhc0FueVZhbGlkR3JvdXAodGhpcy5fYm9hcmQpO1xuICAgIGNvbnN0IHN0YXRlID0gdGhpcy5fZ2FtZS5ldmFsdWF0ZVN0YXRlKGhhc0dyb3VwKTtcblxuICAgIHJldHVybiB7XG4gICAgICBzY29yZTogcmVzdWx0LnNjb3JlLFxuICAgICAgYnVybmVkOiByZXN1bHQuYnVybmVkLFxuICAgICAgZmFsbGVuOiBmYWxsUmVzdWx0LmZhbGxlbixcbiAgICAgIHNwYXduZWQ6IGZhbGxSZXN1bHQuc3Bhd25lZCxcbiAgICAgIHN1cGVyVGlsZVNwYXduZWQ6IG51bGwsXG4gICAgICBzdGF0ZSxcbiAgICB9O1xuICB9XG59XG4iXX0=