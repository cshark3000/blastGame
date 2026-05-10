
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/commands/TeleportCommand.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'f4f70H0IyZNDaEdIEVoZ3oh', 'TeleportCommand');
// scripts/commands/TeleportCommand.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeleportCommand = void 0;
var GameModel_1 = require("../models/GameModel");
var TeleportCommand = /** @class */ (function () {
    function TeleportCommand(_board, _game, _teleportLogic, _blastLogic, _boardView) {
        this._board = _board;
        this._game = _game;
        this._teleportLogic = _teleportLogic;
        this._blastLogic = _blastLogic;
        this._boardView = _boardView;
    }
    TeleportCommand.prototype.execute = function (row, col) {
        if (!this._teleportFirstTile) {
            this._teleportFirstTile = { row: row, col: col };
            this._boardView.highlightTile(row, col, true);
            return {
                score: 0,
                burned: [],
                fallen: [],
                spawned: [],
                superTileSpawned: null,
                state: GameModel_1.GameState.Playing,
                teleportFirstTile: this._teleportFirstTile,
            };
        }
        if (this._teleportFirstTile.row === row &&
            this._teleportFirstTile.col === col) {
            this._teleportFirstTile = null;
            this._boardView.highlightTile(row, col, false);
            return {
                score: 0,
                burned: [],
                fallen: [],
                spawned: [],
                superTileSpawned: null,
                state: GameModel_1.GameState.Playing,
                teleportFirstTile: null,
            };
        }
        var _a = this._teleportFirstTile, rowA = _a.row, colA = _a.col;
        this._boardView.highlightTile(rowA, colA, false);
        var result = this._teleportLogic.swap(this._board, rowA, colA, row, col);
        if (!result)
            return null;
        this._game.spendBooster(GameModel_1.BoosterType.Teleport);
        this._game.deactivateBooster();
        this._teleportFirstTile = null;
        var hasGroup = this._blastLogic.hasAnyValidGroup(this._board);
        var state = this._game.evaluateState(hasGroup);
        this._boardView.animateTeleport(rowA, colA, row, col);
        return {
            score: 0,
            burned: [],
            fallen: [],
            spawned: [],
            superTileSpawned: null,
            state: state,
        };
    };
    return TeleportCommand;
}());
exports.TeleportCommand = TeleportCommand;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL2NvbW1hbmRzL1RlbGVwb3J0Q29tbWFuZC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFDQSxpREFBd0U7QUFNeEU7SUFHRSx5QkFDVSxNQUFrQixFQUNsQixLQUFnQixFQUNoQixjQUE4QixFQUM5QixXQUF3QixFQUN4QixVQUFxQjtRQUpyQixXQUFNLEdBQU4sTUFBTSxDQUFZO1FBQ2xCLFVBQUssR0FBTCxLQUFLLENBQVc7UUFDaEIsbUJBQWMsR0FBZCxjQUFjLENBQWdCO1FBQzlCLGdCQUFXLEdBQVgsV0FBVyxDQUFhO1FBQ3hCLGVBQVUsR0FBVixVQUFVLENBQVc7SUFDNUIsQ0FBQztJQUVKLGlDQUFPLEdBQVAsVUFBUSxHQUFXLEVBQUUsR0FBVztRQUM5QixJQUFJLENBQUMsSUFBSSxDQUFDLGtCQUFrQixFQUFFO1lBQzVCLElBQUksQ0FBQyxrQkFBa0IsR0FBRyxFQUFFLEdBQUcsS0FBQSxFQUFFLEdBQUcsS0FBQSxFQUFFLENBQUM7WUFDdkMsSUFBSSxDQUFDLFVBQVUsQ0FBQyxhQUFhLENBQUMsR0FBRyxFQUFFLEdBQUcsRUFBRSxJQUFJLENBQUMsQ0FBQztZQUM5QyxPQUFPO2dCQUNMLEtBQUssRUFBRSxDQUFDO2dCQUNSLE1BQU0sRUFBRSxFQUFFO2dCQUNWLE1BQU0sRUFBRSxFQUFFO2dCQUNWLE9BQU8sRUFBRSxFQUFFO2dCQUNYLGdCQUFnQixFQUFFLElBQUk7Z0JBQ3RCLEtBQUssRUFBRSxxQkFBUyxDQUFDLE9BQU87Z0JBQ3hCLGlCQUFpQixFQUFFLElBQUksQ0FBQyxrQkFBa0I7YUFDM0MsQ0FBQztTQUNIO1FBQ0QsSUFDRSxJQUFJLENBQUMsa0JBQWtCLENBQUMsR0FBRyxLQUFLLEdBQUc7WUFDbkMsSUFBSSxDQUFDLGtCQUFrQixDQUFDLEdBQUcsS0FBSyxHQUFHLEVBQ25DO1lBQ0EsSUFBSSxDQUFDLGtCQUFrQixHQUFHLElBQUksQ0FBQztZQUMvQixJQUFJLENBQUMsVUFBVSxDQUFDLGFBQWEsQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEtBQUssQ0FBQyxDQUFDO1lBQy9DLE9BQU87Z0JBQ0wsS0FBSyxFQUFFLENBQUM7Z0JBQ1IsTUFBTSxFQUFFLEVBQUU7Z0JBQ1YsTUFBTSxFQUFFLEVBQUU7Z0JBQ1YsT0FBTyxFQUFFLEVBQUU7Z0JBQ1gsZ0JBQWdCLEVBQUUsSUFBSTtnQkFDdEIsS0FBSyxFQUFFLHFCQUFTLENBQUMsT0FBTztnQkFDeEIsaUJBQWlCLEVBQUUsSUFBSTthQUN4QixDQUFDO1NBQ0g7UUFDSyxJQUFBLEtBQTJCLElBQUksQ0FBQyxrQkFBa0IsRUFBM0MsSUFBSSxTQUFBLEVBQU8sSUFBSSxTQUE0QixDQUFDO1FBQ3pELElBQUksQ0FBQyxVQUFVLENBQUMsYUFBYSxDQUFDLElBQUksRUFBRSxJQUFJLEVBQUUsS0FBSyxDQUFDLENBQUM7UUFDakQsSUFBTSxNQUFNLEdBQUcsSUFBSSxDQUFDLGNBQWMsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxJQUFJLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUMsQ0FBQztRQUUzRSxJQUFJLENBQUMsTUFBTTtZQUFFLE9BQU8sSUFBSSxDQUFDO1FBRXpCLElBQUksQ0FBQyxLQUFLLENBQUMsWUFBWSxDQUFDLHVCQUFXLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDOUMsSUFBSSxDQUFDLEtBQUssQ0FBQyxpQkFBaUIsRUFBRSxDQUFDO1FBQy9CLElBQUksQ0FBQyxrQkFBa0IsR0FBRyxJQUFJLENBQUM7UUFFL0IsSUFBTSxRQUFRLEdBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQyxnQkFBZ0IsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLENBQUM7UUFDaEUsSUFBTSxLQUFLLEdBQUcsSUFBSSxDQUFDLEtBQUssQ0FBQyxhQUFhLENBQUMsUUFBUSxDQUFDLENBQUM7UUFFakQsSUFBSSxDQUFDLFVBQVUsQ0FBQyxlQUFlLENBQUMsSUFBSSxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUUsR0FBRyxDQUFDLENBQUM7UUFFdEQsT0FBTztZQUNMLEtBQUssRUFBRSxDQUFDO1lBQ1IsTUFBTSxFQUFFLEVBQUU7WUFDVixNQUFNLEVBQUUsRUFBRTtZQUNWLE9BQU8sRUFBRSxFQUFFO1lBQ1gsZ0JBQWdCLEVBQUUsSUFBSTtZQUN0QixLQUFLLE9BQUE7U0FDTixDQUFDO0lBQ0osQ0FBQztJQUNILHNCQUFDO0FBQUQsQ0FqRUEsQUFpRUMsSUFBQTtBQWpFWSwwQ0FBZSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEJvYXJkTW9kZWwgfSBmcm9tIFwiLi4vbW9kZWxzL0JvYXJkTW9kZWxcIjtcbmltcG9ydCB7IEdhbWVNb2RlbCwgQm9vc3RlclR5cGUsIEdhbWVTdGF0ZSB9IGZyb20gXCIuLi9tb2RlbHMvR2FtZU1vZGVsXCI7XG5pbXBvcnQgeyBJTW92ZUNvbW1hbmQsIE1vdmVSZXN1bHQgfSBmcm9tIFwiLi9JTW92ZUNvbW1hbmRcIjtcbmltcG9ydCB7IElUZWxlcG9ydExvZ2ljIH0gZnJvbSBcIi4uL2xvZ2ljL0lMb2dpY0ludGVyZmFjZXNcIjtcbmltcG9ydCB7IElCbGFzdExvZ2ljIH0gZnJvbSBcIi4uL2xvZ2ljL0lMb2dpY0ludGVyZmFjZXNcIjtcbmltcG9ydCBCb2FyZFZpZXcgZnJvbSBcIi4uL3ZpZXdzL0JvYXJkVmlld1wiO1xuXG5leHBvcnQgY2xhc3MgVGVsZXBvcnRDb21tYW5kIGltcGxlbWVudHMgSU1vdmVDb21tYW5kIHtcbiAgcHJpdmF0ZSBfdGVsZXBvcnRGaXJzdFRpbGU6IHsgcm93OiBudW1iZXI7IGNvbDogbnVtYmVyIH0gfCBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIHByaXZhdGUgX2JvYXJkOiBCb2FyZE1vZGVsLFxuICAgIHByaXZhdGUgX2dhbWU6IEdhbWVNb2RlbCxcbiAgICBwcml2YXRlIF90ZWxlcG9ydExvZ2ljOiBJVGVsZXBvcnRMb2dpYyxcbiAgICBwcml2YXRlIF9ibGFzdExvZ2ljOiBJQmxhc3RMb2dpYyxcbiAgICBwcml2YXRlIF9ib2FyZFZpZXc6IEJvYXJkVmlldyxcbiAgKSB7fVxuXG4gIGV4ZWN1dGUocm93OiBudW1iZXIsIGNvbDogbnVtYmVyKTogTW92ZVJlc3VsdCB8IG51bGwge1xuICAgIGlmICghdGhpcy5fdGVsZXBvcnRGaXJzdFRpbGUpIHtcbiAgICAgIHRoaXMuX3RlbGVwb3J0Rmlyc3RUaWxlID0geyByb3csIGNvbCB9O1xuICAgICAgdGhpcy5fYm9hcmRWaWV3LmhpZ2hsaWdodFRpbGUocm93LCBjb2wsIHRydWUpO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc2NvcmU6IDAsXG4gICAgICAgIGJ1cm5lZDogW10sXG4gICAgICAgIGZhbGxlbjogW10sXG4gICAgICAgIHNwYXduZWQ6IFtdLFxuICAgICAgICBzdXBlclRpbGVTcGF3bmVkOiBudWxsLFxuICAgICAgICBzdGF0ZTogR2FtZVN0YXRlLlBsYXlpbmcsXG4gICAgICAgIHRlbGVwb3J0Rmlyc3RUaWxlOiB0aGlzLl90ZWxlcG9ydEZpcnN0VGlsZSxcbiAgICAgIH07XG4gICAgfVxuICAgIGlmIChcbiAgICAgIHRoaXMuX3RlbGVwb3J0Rmlyc3RUaWxlLnJvdyA9PT0gcm93ICYmXG4gICAgICB0aGlzLl90ZWxlcG9ydEZpcnN0VGlsZS5jb2wgPT09IGNvbFxuICAgICkge1xuICAgICAgdGhpcy5fdGVsZXBvcnRGaXJzdFRpbGUgPSBudWxsO1xuICAgICAgdGhpcy5fYm9hcmRWaWV3LmhpZ2hsaWdodFRpbGUocm93LCBjb2wsIGZhbHNlKTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjb3JlOiAwLFxuICAgICAgICBidXJuZWQ6IFtdLFxuICAgICAgICBmYWxsZW46IFtdLFxuICAgICAgICBzcGF3bmVkOiBbXSxcbiAgICAgICAgc3VwZXJUaWxlU3Bhd25lZDogbnVsbCxcbiAgICAgICAgc3RhdGU6IEdhbWVTdGF0ZS5QbGF5aW5nLFxuICAgICAgICB0ZWxlcG9ydEZpcnN0VGlsZTogbnVsbCxcbiAgICAgIH07XG4gICAgfVxuICAgIGNvbnN0IHsgcm93OiByb3dBLCBjb2w6IGNvbEEgfSA9IHRoaXMuX3RlbGVwb3J0Rmlyc3RUaWxlO1xuICAgIHRoaXMuX2JvYXJkVmlldy5oaWdobGlnaHRUaWxlKHJvd0EsIGNvbEEsIGZhbHNlKTtcbiAgICBjb25zdCByZXN1bHQgPSB0aGlzLl90ZWxlcG9ydExvZ2ljLnN3YXAodGhpcy5fYm9hcmQsIHJvd0EsIGNvbEEsIHJvdywgY29sKTtcblxuICAgIGlmICghcmVzdWx0KSByZXR1cm4gbnVsbDtcblxuICAgIHRoaXMuX2dhbWUuc3BlbmRCb29zdGVyKEJvb3N0ZXJUeXBlLlRlbGVwb3J0KTtcbiAgICB0aGlzLl9nYW1lLmRlYWN0aXZhdGVCb29zdGVyKCk7XG4gICAgdGhpcy5fdGVsZXBvcnRGaXJzdFRpbGUgPSBudWxsO1xuXG4gICAgY29uc3QgaGFzR3JvdXAgPSB0aGlzLl9ibGFzdExvZ2ljLmhhc0FueVZhbGlkR3JvdXAodGhpcy5fYm9hcmQpO1xuICAgIGNvbnN0IHN0YXRlID0gdGhpcy5fZ2FtZS5ldmFsdWF0ZVN0YXRlKGhhc0dyb3VwKTtcblxuICAgIHRoaXMuX2JvYXJkVmlldy5hbmltYXRlVGVsZXBvcnQocm93QSwgY29sQSwgcm93LCBjb2wpO1xuXG4gICAgcmV0dXJuIHtcbiAgICAgIHNjb3JlOiAwLFxuICAgICAgYnVybmVkOiBbXSxcbiAgICAgIGZhbGxlbjogW10sXG4gICAgICBzcGF3bmVkOiBbXSxcbiAgICAgIHN1cGVyVGlsZVNwYXduZWQ6IG51bGwsXG4gICAgICBzdGF0ZSxcbiAgICB9O1xuICB9XG59XG4iXX0=