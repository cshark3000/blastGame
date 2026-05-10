
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/engine/GameEngine.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '1140dZSFhlIQ7ATv9pmRV0D', 'GameEngine');
// scripts/engine/GameEngine.ts

"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameEngine = exports.MoveResult = void 0;
var BoardModel_1 = require("../models/BoardModel");
var GameModel_1 = require("../models/GameModel");
var TileModel_1 = require("../models/TileModel");
var BlastLogic_1 = require("../logic/BlastLogic");
var FallLogic_1 = require("../logic/FallLogic");
var ShuffleLogic_1 = require("../logic/ShuffleLogic");
var BombLogic_1 = require("../logic/BombLogic");
var TeleportLogic_1 = require("../logic/TeleportLogic");
var SuperTileLogic_1 = require("../logic/SuperTileLogic");
var TeleportCommand_1 = require("../commands/TeleportCommand");
var NormalClickCommand_1 = require("../commands/NormalClickCommand");
var BombCommand_1 = require("../commands/BombCommand");
var SuperTileCommand_1 = require("../commands/SuperTileCommand");
var IMoveCommand_1 = require("../commands/IMoveCommand");
Object.defineProperty(exports, "MoveResult", { enumerable: true, get: function () { return IMoveCommand_1.MoveResult; } });
var GameEngine = /** @class */ (function () {
    function GameEngine(config, boardView, deps) {
        this._boardModel = new BoardModel_1.BoardModel(config.rows, config.cols);
        this._gameModel = new GameModel_1.GameModel(config);
        var defaultDeps = this._createDefaultDeps(config, boardView);
        this._deps = __assign(__assign({}, defaultDeps), deps);
        this._teleportCommand = new TeleportCommand_1.TeleportCommand(this._boardModel, this._gameModel, this._deps.teleportLogic, this._deps.blastLogic, this._deps.boardView);
        this._normalClickCommand = new NormalClickCommand_1.NormalClickCommand(this._boardModel, this._gameModel, this._deps.blastLogic, this._deps.fallLogic, this._deps.superTileLogic);
        this._bombCommand = new BombCommand_1.BombCommand(this._boardModel, this._gameModel, this._deps.bombLogic, this._deps.blastLogic, this._deps.fallLogic);
        this._superTileCommand = new SuperTileCommand_1.SuperTileCommand(this._boardModel, this._gameModel, this._deps.blastLogic, this._deps.fallLogic, this._deps.superTileLogic);
    }
    Object.defineProperty(GameEngine.prototype, "board", {
        get: function () {
            return this._boardModel;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameEngine.prototype, "game", {
        get: function () {
            return this._gameModel;
        },
        enumerable: false,
        configurable: true
    });
    GameEngine.prototype.start = function (colors) {
        this._gameModel.reset();
        this._boardModel.fillRandom(colors);
    };
    GameEngine.prototype.handleClick = function (row, col) {
        var tile = this._boardModel.getTile(row, col);
        if (!tile)
            return null;
        if (this._gameModel.activeBooster === GameModel_1.BoosterType.Teleport) {
            return this._teleportCommand.execute(row, col);
        }
        if (this._gameModel.activeBooster === GameModel_1.BoosterType.Bomb) {
            this._gameModel.deactivateBooster();
            return this._bombCommand.execute(row, col);
        }
        if (tile.type === TileModel_1.TileType.Super) {
            return this._superTileCommand.execute(row, col);
        }
        var group = this._deps.blastLogic.findGroup(this._boardModel, row, col);
        if (group.length < this._gameModel.config.minGroupSize) {
            return null;
        }
        return this._normalClickCommand.execute(tile, group);
    };
    GameEngine.prototype.checkAndShuffle = function () {
        while (!this._deps.blastLogic.hasAnyValidGroup(this._boardModel)) {
            var canShuffle = this._gameModel.useShuffle();
            if (!canShuffle)
                return false;
            this._deps.shuffleLogic.shuffle(this._boardModel);
        }
        return true;
    };
    GameEngine.prototype.finalizeMove = function () {
        var hasGroup = this._deps.blastLogic.hasAnyValidGroup(this._boardModel);
        var state = this._gameModel.evaluateState(hasGroup);
        return { hasGroup: hasGroup, state: state };
    };
    GameEngine.prototype._createDefaultDeps = function (config, boardView) {
        return {
            blastLogic: new BlastLogic_1.BlastLogic(config),
            fallLogic: new FallLogic_1.FallLogic(config),
            shuffleLogic: new ShuffleLogic_1.ShuffleLogic(),
            bombLogic: new BombLogic_1.BombLogic(config),
            teleportLogic: new TeleportLogic_1.TeleportLogic(),
            superTileLogic: new SuperTileLogic_1.SuperTileLogic(config),
            boardView: boardView,
        };
    };
    return GameEngine;
}());
exports.GameEngine = GameEngine;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL2VuZ2luZS9HYW1lRW5naW5lLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsbURBQWtEO0FBQ2xELGlEQUs2QjtBQUM3QixpREFBMEQ7QUFDMUQsa0RBQWlEO0FBQ2pELGdEQUErQztBQUMvQyxzREFBcUQ7QUFDckQsZ0RBQStDO0FBQy9DLHdEQUF1RDtBQUN2RCwwREFBeUQ7QUFTekQsK0RBQThEO0FBQzlELHFFQUFvRTtBQUNwRSx1REFBc0Q7QUFDdEQsaUVBQWdFO0FBQ2hFLHlEQUFzRDtBQUc3QywyRkFIQSx5QkFBVSxPQUdBO0FBWW5CO0lBU0Usb0JBQ0UsTUFBa0IsRUFDbEIsU0FBb0IsRUFDcEIsSUFBOEI7UUFFOUIsSUFBSSxDQUFDLFdBQVcsR0FBRyxJQUFJLHVCQUFVLENBQUMsTUFBTSxDQUFDLElBQUksRUFBRSxNQUFNLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDNUQsSUFBSSxDQUFDLFVBQVUsR0FBRyxJQUFJLHFCQUFTLENBQUMsTUFBTSxDQUFDLENBQUM7UUFFeEMsSUFBTSxXQUFXLEdBQUcsSUFBSSxDQUFDLGtCQUFrQixDQUFDLE1BQU0sRUFBRSxTQUFTLENBQUMsQ0FBQztRQUMvRCxJQUFJLENBQUMsS0FBSyx5QkFBUSxXQUFXLEdBQUssSUFBSSxDQUFFLENBQUM7UUFFekMsSUFBSSxDQUFDLGdCQUFnQixHQUFHLElBQUksaUNBQWUsQ0FDekMsSUFBSSxDQUFDLFdBQVcsRUFDaEIsSUFBSSxDQUFDLFVBQVUsRUFDZixJQUFJLENBQUMsS0FBSyxDQUFDLGFBQWEsRUFDeEIsSUFBSSxDQUFDLEtBQUssQ0FBQyxVQUFVLEVBQ3JCLElBQUksQ0FBQyxLQUFLLENBQUMsU0FBUyxDQUNyQixDQUFDO1FBRUYsSUFBSSxDQUFDLG1CQUFtQixHQUFHLElBQUksdUNBQWtCLENBQy9DLElBQUksQ0FBQyxXQUFXLEVBQ2hCLElBQUksQ0FBQyxVQUFVLEVBQ2Ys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QUFLLENBQUM7WUFDOUIsSUFBSSxDQUFDLEtBQUssQ0FBQyxZQUFZLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxXQUFXLENBQUMsQ0FBQztTQUNuRDtRQUNELE9BQU8sSUFBSSxDQUFDO0lBQ2QsQ0FBQztJQUVELGlDQUFZLEdBQVo7UUFDRSxJQUFNLFFBQVEsR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLFVBQVUsQ0FBQyxnQkFBZ0IsQ0FBQyxJQUFJLENBQUMsV0FBVyxDQUFDLENBQUM7UUFDMUUsSUFBTSxLQUFLLEdBQUcsSUFBSSxDQUFDLFVBQVUsQ0FBQyxhQUFhLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDdEQsT0FBTyxFQUFFLFFBQVEsVUFBQSxFQUFFLEtBQUssT0FBQSxFQUFFLENBQUM7SUFDN0IsQ0FBQztJQUVPLHVDQUFrQixHQUExQixVQUNFLE1BQWtCLEVBQ2xCLFNBQW9CO1FBRXBCLE9BQU87WUFDTCxVQUFVLEVBQUUsSUFBSSx1QkFBVSxDQUFDLE1BQU0sQ0FBQztZQUNsQyxTQUFTLEVBQUUsSUFBSSxxQkFBUyxDQUFDLE1BQU0sQ0FBQztZQUNoQyxZQUFZLEVBQUUsSUFBSSwyQkFBWSxFQUFFO1lBQ2hDLFNBQVMsRUFBRSxJQUFJLHFCQUFTLENBQUMsTUFBTSxDQUFDO1lBQ2hDLGFBQWEsRUFBRSxJQUFJLDZCQUFhLEVBQUU7WUFDbEMsY0FBYyxFQUFFLElBQUksK0JBQWMsQ0FBQyxNQUFNLENBQUM7WUFDMUMsU0FBUyxFQUFFLFNBQVM7U0FDckIsQ0FBQztJQUNKLENBQUM7SUFDSCxpQkFBQztBQUFELENBdkhBLEFBdUhDLElBQUE7QUF2SFksZ0NBQVUiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBCb2FyZE1vZGVsIH0gZnJvbSBcIi4uL21vZGVscy9Cb2FyZE1vZGVsXCI7XG5pbXBvcnQge1xuICBHYW1lTW9kZWwsXG4gIEdhbWVDb25maWcsXG4gIEdhbWVTdGF0ZSxcbiAgQm9vc3RlclR5cGUsXG59IGZyb20gXCIuLi9tb2RlbHMvR2FtZU1vZGVsXCI7XG5pbXBvcnQgeyBUaWxlVHlwZSwgVGlsZUNvbG9yIH0gZnJvbSBcIi4uL21vZGVscy9UaWxlTW9kZWxcIjtcbmltcG9ydCB7IEJsYXN0TG9naWMgfSBmcm9tIFwiLi4vbG9naWMvQmxhc3RMb2dpY1wiO1xuaW1wb3J0IHsgRmFsbExvZ2ljIH0gZnJvbSBcIi4uL2xvZ2ljL0ZhbGxMb2dpY1wiO1xuaW1wb3J0IHsgU2h1ZmZsZUxvZ2ljIH0gZnJvbSBcIi4uL2xvZ2ljL1NodWZmbGVMb2dpY1wiO1xuaW1wb3J0IHsgQm9tYkxvZ2ljIH0gZnJvbSBcIi4uL2xvZ2ljL0JvbWJMb2dpY1wiO1xuaW1wb3J0IHsgVGVsZXBvcnRMb2dpYyB9IGZyb20gXCIuLi9sb2dpYy9UZWxlcG9ydExvZ2ljXCI7XG5pbXBvcnQgeyBTdXBlclRpbGVMb2dpYyB9IGZyb20gXCIuLi9sb2dpYy9TdXBlclRpbGVMb2dpY1wiO1xuaW1wb3J0IHtcbiAgSUJsYXN0TG9naWMsXG4gIElGYWxsTG9naWMsXG4gIElTaHVmZmxlTG9naWMsXG4gIElCb21iTG9naWMsXG4gIElUZWxlcG9ydExvZ2ljLFxuICBJU3VwZXJUaWxlTG9naWMsXG59IGZyb20gXCIuLi9sb2dpYy9JTG9naWNJbnRlcmZhY2VzXCI7XG5pbXBvcnQgeyBUZWxlcG9ydENvbW1hbmQgfSBmcm9tIFwiLi4vY29tbWFuZHMvVGVsZXBvcnRDb21tYW5kXCI7XG5pbXBvcnQgeyBOb3JtYWxDbGlja0NvbW1hbmQgfSBmcm9tIFwiLi4vY29tbWFuZHMvTm9ybWFsQ2xpY2tDb21tYW5kXCI7XG5pbXBvcnQgeyBCb21iQ29tbWFuZCB9IGZyb20gXCIuLi9jb21tYW5kcy9Cb21iQ29tbWFuZFwiO1xuaW1wb3J0IHsgU3VwZXJUaWxlQ29tbWFuZCB9IGZyb20gXCIuLi9jb21tYW5kcy9TdXBlclRpbGVDb21tYW5kXCI7XG5pbXBvcnQgeyBNb3ZlUmVzdWx0IH0gZnJvbSBcIi4uL2NvbW1hbmRzL0lNb3ZlQ29tbWFuZFwiO1xuaW1wb3J0IEJvYXJkVmlldyBmcm9tIFwiLi4vdmlld3MvQm9hcmRWaWV3XCI7XG5cbmV4cG9ydCB7IE1vdmVSZXN1bHQgfTtcblxuZXhwb3J0IGludGVyZmFjZSBHYW1lRW5naW5lRGVwcyB7XG4gIGJsYXN0TG9naWM6IElCbGFzdExvZ2ljO1xuICBmYWxsTG9naWM6IElGYWxsTG9naWM7XG4gIHNodWZmbGVMb2dpYzogSVNodWZmbGVMb2dpYztcbiAgYm9tYkxvZ2ljOiBJQm9tYkxvZ2ljO1xuICB0ZWxlcG9ydExvZ2ljOiBJVGVsZXBvcnRMb2dpYztcbiAgc3VwZXJUaWxlTG9naWM6IElTdXBlclRpbGVMb2dpYztcbiAgYm9hcmRWaWV3OiBCb2FyZFZpZXc7XG59XG5cbmV4cG9ydCBjbGFzcyBHYW1lRW5naW5lIHtcbiAgcHJpdmF0ZSByZWFkb25seSBfYm9hcmRNb2RlbDogQm9hcmRNb2RlbDtcbiAgcHJpdmF0ZSByZWFkb25seSBfZ2FtZU1vZGVsOiBHYW1lTW9kZWw7XG4gIHByaXZhdGUgcmVhZG9ubHkgX2RlcHM6IEdhbWVFbmdpbmVEZXBzO1xuICBwcml2YXRlIHJlYWRvbmx5IF90ZWxlcG9ydENvbW1hbmQ6IFRlbGVwb3J0Q29tbWFuZDtcbiAgcHJpdmF0ZSByZWFkb25seSBfbm9ybWFsQ2xpY2tDb21tYW5kOiBOb3JtYWxDbGlja0NvbW1hbmQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgX2JvbWJDb21tYW5kOiBCb21iQ29tbWFuZDtcbiAgcHJpdmF0ZSByZWFkb25seSBfc3VwZXJUaWxlQ29tbWFuZDogU3VwZXJUaWxlQ29tbWFuZDtcblxuICBjb25zdHJ1Y3RvcihcbiAgICBjb25maWc6IEdhbWVDb25maWcsXG4gICAgYm9hcmRWaWV3OiBCb2FyZFZpZXcsXG4gICAgZGVwcz86IFBhcnRpYWw8R2FtZUVuZ2luZURlcHM+LFxuICApIHtcbiAgICB0aGlzLl9ib2FyZE1vZGVsID0gbmV3IEJvYXJkTW9kZWwoY29uZmlnLnJvd3MsIGNvbmZpZy5jb2xzKTtcbiAgICB0aGlzLl9nYW1lTW9kZWwgPSBuZXcgR2FtZU1vZGVsKGNvbmZpZyk7XG5cbiAgICBjb25zdCBkZWZhdWx0RGVwcyA9IHRoaXMuX2NyZWF0ZURlZmF1bHREZXBzKGNvbmZpZywgYm9hcmRWaWV3KTtcbiAgICB0aGlzLl9kZXBzID0geyAuLi5kZWZhdWx0RGVwcywgLi4uZGVwcyB9O1xuXG4gICAgdGhpcy5fdGVsZXBvcnRDb21tYW5kID0gbmV3IFRlbGVwb3J0Q29tbWFuZChcbiAgICAgIHRoaXMuX2JvYXJkTW9kZWwsXG4gICAgICB0aGlzLl9nYW1lTW9kZWwsXG4gICAgICB0aGlzLl9kZXBzLnRlbGVwb3J0TG9naWMsXG4gICAgICB0aGlzLl9kZXBzLmJsYXN0TG9naWMsXG4gICAgICB0aGlzLl9kZXBzLmJvYXJkVmlldyxcbiAgICApO1xuXG4gICAgdGhpcy5fbm9ybWFsQ2xpY2tDb21tYW5kID0gbmV3IE5vcm1hbENsaWNrQ29tbWFuZChcbiAgICAgIHRoaXMuX2JvYXJkTW9kZWwsXG4gICAgICB0aGlzLl9nYW1lTW9kZWwsXG4gICAgICB0aGlzLl9kZXBzLmJsYXN0TG9naWMsXG4gICAgICB0aGlzLl9kZXBzLmZhbGxMb2dpYyxcbiAgICAgIHRoaXMuX2RlcHMuc3VwZXJUaWxlTG9naWMsXG4gICAgKTtcblxuICAgIHRoaXMuX2JvbWJDb21tYW5kID0gbmV3IEJvbWJDb21tYW5kKFxuICAgICAgdGhpcy5fYm9hcmRNb2RlbCxcbiAgICAgIHRoaXMuX2dhbWVNb2RlbCxcbiAgICAgIHRoaXMuX2RlcHMuYm9tYkxvZ2ljLFxuICAgICAgdGhpcy5fZGVwcy5ibGFzdExvZ2ljLFxuICAgICAgdGhpcy5fZGVwcy5mYWxsTG9naWMsXG4gICAgKTtcblxuICAgIHRoaXMuX3N1cGVyVGlsZUNvbW1hbmQgPSBuZXcgU3VwZXJUaWxlQ29tbWFuZChcbiAgICAgIHRoaXMuX2JvYXJkTW9kZWwsXG4gICAgICB0aGlzLl9nYW1lTW9kZWwsXG4gICAgICB0aGlzLl9kZXBzLmJsYXN0TG9naWMsXG4gICAgICB0aGlzLl9kZXBzLmZhbGxMb2dpYyxcbiAgICAgIHRoaXMuX2RlcHMuc3VwZXJUaWxlTG9naWMsXG4gICAgKTtcbiAgfVxuXG4gIGdldCBib2FyZCgpOiBCb2FyZE1vZGVsIHtcbiAgICByZXR1cm4gdGhpcy5fYm9hcmRNb2RlbDtcbiAgfVxuICBnZXQgZ2FtZSgpOiBHYW1lTW9kZWwge1xuICAgIHJldHVybiB0aGlzLl9nYW1lTW9kZWw7XG4gIH1cblxuICBzdGFydChjb2xvcnM6IFRpbGVDb2xvcltdKTogdm9pZCB7XG4gICAgdGhpcy5fZ2FtZU1vZGVsLnJlc2V0KCk7XG4gICAgdGhpcy5fYm9hcmRNb2RlbC5maWxsUmFuZG9tKGNvbG9ycyk7XG4gIH1cblxuICBoYW5kbGVDbGljayhyb3c6IG51bWJlciwgY29sOiBudW1iZXIpOiBNb3ZlUmVzdWx0IHwgbnVsbCB7XG4gICAgY29uc3QgdGlsZSA9IHRoaXMuX2JvYXJkTW9kZWwuZ2V0VGlsZShyb3csIGNvbCk7XG4gICAgaWYgKCF0aWxlKSByZXR1cm4gbnVsbDtcblxuICAgIGlmICh0aGlzLl9nYW1lTW9kZWwuYWN0aXZlQm9vc3RlciA9PT0gQm9vc3RlclR5cGUuVGVsZXBvcnQpIHtcbiAgICAgIHJldHVybiB0aGlzLl90ZWxlcG9ydENvbW1hbmQuZXhlY3V0ZShyb3csIGNvbCk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuX2dhbWVNb2RlbC5hY3RpdmVCb29zdGVyID09PSBCb29zdGVyVHlwZS5Cb21iKSB7XG4gICAgICB0aGlzLl9nYW1lTW9kZWwuZGVhY3RpdmF0ZUJvb3N0ZXIoKTtcbiAgICAgIHJldHVybiB0aGlzLl9ib21iQ29tbWFuZC5leGVjdXRlKHJvdywgY29sKTtcbiAgICB9XG5cbiAgICBpZiAodGlsZS50eXBlID09PSBUaWxlVHlwZS5TdXBlcikge1xuICAgICAgcmV0dXJuIHRoaXMuX3N1cGVyVGlsZUNvbW1hbmQuZXhlY3V0ZShyb3csIGNvbCk7XG4gICAgfVxuXG4gICAgY29uc3QgZ3JvdXAgPSB0aGlzLl9kZXBzLmJsYXN0TG9naWMuZmluZEdyb3VwKHRoaXMuX2JvYXJkTW9kZWwsIHJvdywgY29sKTtcbiAgICBpZiAoZ3JvdXAubGVuZ3RoIDwgdGhpcy5fZ2FtZU1vZGVsLmNvbmZpZy5taW5Hcm91cFNpemUpIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cblxuICAgIHJldHVybiB0aGlzLl9ub3JtYWxDbGlja0NvbW1hbmQuZXhlY3V0ZSh0aWxlLCBncm91cCk7XG4gIH1cblxuICBjaGVja0FuZFNodWZmbGUoKTogYm9vbGVhbiB7XG4gICAgd2hpbGUgKCF0aGlzLl9kZXBzLmJsYXN0TG9naWMuaGFzQW55VmFsaWRHcm91cCh0aGlzLl9ib2FyZE1vZGVsKSkge1xuICAgICAgY29uc3QgY2FuU2h1ZmZsZSA9IHRoaXMuX2dhbWVNb2RlbC51c2VTaHVmZmxlKCk7XG4gICAgICBpZiAoIWNhblNodWZmbGUpIHJldHVybiBmYWxzZTtcbiAgICAgIHRoaXMuX2RlcHMuc2h1ZmZsZUxvZ2ljLnNodWZmbGUodGhpcy5fYm9hcmRNb2RlbCk7XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgZmluYWxpemVNb3ZlKCk6IHsgaGFzVmFsaWRHcm91cDogYm9vbGVhbjsgc3RhdGU6IEdhbWVTdGF0ZSB9IHtcbiAgICBjb25zdCBoYXNHcm91cCA9IHRoaXMuX2RlcHMuYmxhc3RMb2dpYy5oYXNBbnlWYWxpZEdyb3VwKHRoaXMuX2JvYXJkTW9kZWwpO1xuICAgIGNvbnN0IHN0YXRlID0gdGhpcy5fZ2FtZU1vZGVsLmV2YWx1YXRlU3RhdGUoaGFzR3JvdXApO1xuICAgIHJldHVybiB7IGhhc0dyb3VwLCBzdGF0ZSB9O1xuICB9XG5cbiAgcHJpdmF0ZSBfY3JlYXRlRGVmYXVsdERlcHMoXG4gICAgY29uZmlnOiBHYW1lQ29uZmlnLFxuICAgIGJvYXJkVmlldzogQm9hcmRWaWV3LFxuICApOiBHYW1lRW5naW5lRGVwcyB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGJsYXN0TG9naWM6IG5ldyBCbGFzdExvZ2ljKGNvbmZpZyksXG4gICAgICBmYWxsTG9naWM6IG5ldyBGYWxsTG9naWMoY29uZmlnKSxcbiAgICAgIHNodWZmbGVMb2dpYzogbmV3IFNodWZmbGVMb2dpYygpLFxuICAgICAgYm9tYkxvZ2ljOiBuZXcgQm9tYkxvZ2ljKGNvbmZpZyksXG4gICAgICB0ZWxlcG9ydExvZ2ljOiBuZXcgVGVsZXBvcnRMb2dpYygpLFxuICAgICAgc3VwZXJUaWxlTG9naWM6IG5ldyBTdXBlclRpbGVMb2dpYyhjb25maWcpLFxuICAgICAgYm9hcmRWaWV3OiBib2FyZFZpZXcsXG4gICAgfTtcbiAgfVxufVxuIl19