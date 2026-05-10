
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/models/GameModel.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '5a7cbfZkJtEeozW1Sg985D9', 'GameModel');
// scripts/models/GameModel.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameModel = exports.BoosterType = exports.DEFAULT_GAME_CONFIG = exports.GameState = void 0;
var GameState;
(function (GameState) {
    GameState["Playing"] = "playing";
    GameState["Win"] = "win";
    GameState["Lose"] = "lose";
})(GameState = exports.GameState || (exports.GameState = {}));
exports.DEFAULT_GAME_CONFIG = {
    rows: 9,
    cols: 7,
    targetScore: 5000,
    maxMoves: 25,
    maxShuffles: 3,
    maxBombCount: 3,
    maxTeleportCount: 5,
    bombRadius: 2,
    minGroupSize: 3,
    superTileThreshold: 5,
    superTileRadius: 2,
    scoring: {
        basePointsPerTile: 10,
        bonusPointsPerExtra: 5,
        bombPointsPerTile: 15,
        superTilePointsPerTile: 20,
    },
    animationDurations: {
        burnScaleUp: 0.1,
        burnScaleDown: 0.2,
        spawnScaleUp: 0.2,
        spawnScaleDown: 0.1,
        fall: 0.25,
        teleport: 0.3,
        shrink: 0.15,
    },
    tileColors: ["red", "blue", "green", "yellow", "purple"],
};
var BoosterType;
(function (BoosterType) {
    BoosterType["None"] = "none";
    BoosterType["Bomb"] = "bomb";
    BoosterType["Teleport"] = "teleport";
})(BoosterType = exports.BoosterType || (exports.BoosterType = {}));
var GameModel = /** @class */ (function () {
    function GameModel(config) {
        if (config === void 0) { config = exports.DEFAULT_GAME_CONFIG; }
        this._score = 0;
        this._state = GameState.Playing;
        this._activeBooster = BoosterType.None;
        this.config = config;
        this._movesLeft = config.maxMoves;
        this._shufflesLeft = config.maxShuffles;
        this._bombRadius = config.bombRadius;
        this._bombCount = config.maxBombCount;
        this._teleportCount = config.maxTeleportCount;
    }
    Object.defineProperty(GameModel.prototype, "score", {
        get: function () {
            return this._score;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameModel.prototype, "movesLeft", {
        get: function () {
            return this._movesLeft;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameModel.prototype, "state", {
        get: function () {
            return this._state;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameModel.prototype, "isPlaying", {
        get: function () {
            return this._state === GameState.Playing;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameModel.prototype, "shufflesLeft", {
        get: function () {
            return this._shufflesLeft;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameModel.prototype, "activeBooster", {
        get: function () {
            return this._activeBooster;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameModel.prototype, "bombRadius", {
        get: function () {
            return this._bombRadius;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameModel.prototype, "bombCount", {
        get: function () {
            return this._bombCount;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameModel.prototype, "teleportCount", {
        get: function () {
            return this._teleportCount;
        },
        enumerable: false,
        configurable: true
    });
    GameModel.prototype.addScore = function (points) {
        this._score += points;
    };
    GameModel.prototype.spendMove = function () {
        this._movesLeft = Math.max(0, this._movesLeft - 1);
    };
    GameModel.prototype.evaluateState = function (hasValidGroup) {
        if (this._score >= this.config.targetScore) {
            this._state = GameState.Win;
        }
        else if (this._movesLeft <= 0 || !hasValidGroup) {
            this._state = GameState.Lose;
        }
        return this._state;
    };
    GameModel.prototype.useShuffle = function () {
        if (this._shufflesLeft <= 0)
            return false;
        this._shufflesLeft--;
        return true;
    };
    GameModel.prototype.activateBooster = function (type) {
        if (type === BoosterType.Bomb && this._bombCount <= 0)
            return;
        if (type === BoosterType.Teleport && this._teleportCount <= 0)
            return;
        this._activeBooster =
            this._activeBooster === type ? BoosterType.None : type;
    };
    GameModel.prototype.spendBooster = function (type) {
        if (type === BoosterType.Bomb)
            this._bombCount = Math.max(0, this._bombCount - 1);
        if (type === BoosterType.Teleport)
            this._teleportCount = Math.max(0, this._teleportCount - 1);
    };
    GameModel.prototype.deactivateBooster = function () {
        this._activeBooster = BoosterType.None;
    };
    GameModel.prototype.reset = function () {
        this._score = 0;
        this._movesLeft = this.config.maxMoves;
        this._state = GameState.Playing;
        this._shufflesLeft = this.config.maxShuffles;
        this._activeBooster = BoosterType.None;
        this._bombCount = this.config.maxBombCount;
        this._teleportCount = this.config.maxTeleportCount;
    };
    return GameModel;
}());
exports.GameModel = GameModel;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL21vZGVscy9HYW1lTW9kZWwudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBWSxTQUlYO0FBSkQsV0FBWSxTQUFTO0lBQ25CLGdDQUFtQixDQUFBO0lBQ25CLHdCQUFXLENBQUE7SUFDWCwwQkFBYSxDQUFBO0FBQ2YsQ0FBQyxFQUpXLFNBQVMsR0FBVCxpQkFBUyxLQUFULGlCQUFTLFFBSXBCO0FBZ0NZLFFBQUEsbUJBQW1CLEdBQWU7SUFDN0MsSUFBSSxFQUFFLENBQUM7SUFDUCxJQUFJLEVBQUUsQ0FBQztJQUNQLFdBQVcsRUFBRSxJQUFJO0lBQ2pCLFFBQVEsRUFBRSxFQUFFO0lBQ1osV0FBVyxFQUFFLENBQUM7SUFDZCxZQUFZLEVBQUUsQ0FBQztJQUNmLGdCQUFnQixFQUFFLENBQUM7SUFDbkIsVUFBVSxFQUFFLENBQUM7SUFDYixZQUFZLEVBQUUsQ0FBQztJQUNmLGtCQUFrQixFQUFFLENBQUM7SUFDckIsZUFBZSxFQUFFLENBQUM7SUFDbEIsT0FBTyxFQUFFO1FBQ1AsaUJBQWlCLEVBQUUsRUFBRTtRQUNyQixtQkFBbUIsRUFBRSxDQUFDO1FBQ3RCLGlCQUFpQixFQUFFLEVBQUU7UUFDckIsc0JBQXNCLEVBQUUsRUFBRTtLQUMzQjtJQUNELGtCQUFrQixFQUFFO1FBQ2xCLFdBQVcsRUFBRSxHQUFHO1FBQ2hCLGFBQWEsRUFBRSxHQUFHO1FBQ2xCLFlBQVksRUFBRSxHQUFHO1FBQ2pCLGNBQWMsRUFBRSxHQUFHO1FBQ25CLElBQUksRUFBRSxJQUFJO1FBQ1YsUUFBUSxFQUFFLEdBQUc7UUFDYixNQUFNLEVBQUUsSUFBSTtLQUNiO0lBQ0QsVUFBVSxFQUFFLENBQUMsS0FBSyxFQUFFLE1BQU0sRUFBRSxPQUFPLEVBQUUsUUFBUSxFQUFFLFFBQVEsQ0FBVTtDQUNsRSxDQUFDO0FBRUYsSUFBWSxXQUlYO0FBSkQsV0FBWSxXQUFXO0lBQ3JCLDRCQUFhLENBQUE7SUFDYiw0QkFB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QUMsVUFBVSxHQUFHLElBQUksQ0FBQyxNQUFNLENBQUMsWUFBWSxDQUFDO1FBQzNDLElBQUksQ0FBQyxjQUFjLEdBQUcsSUFBSSxDQUFDLE1BQU0sQ0FBQyxnQkFBZ0IsQ0FBQztJQUNyRCxDQUFDO0lBQ0gsZ0JBQUM7QUFBRCxDQW5HQSxBQW1HQyxJQUFBO0FBbkdZLDhCQUFTIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiZXhwb3J0IGVudW0gR2FtZVN0YXRlIHtcbiAgUGxheWluZyA9IFwicGxheWluZ1wiLFxuICBXaW4gPSBcIndpblwiLFxuICBMb3NlID0gXCJsb3NlXCIsXG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZUNvbmZpZyB7XG4gIHJvd3M6IG51bWJlcjtcbiAgY29sczogbnVtYmVyO1xuICB0YXJnZXRTY29yZTogbnVtYmVyO1xuICBtYXhNb3ZlczogbnVtYmVyO1xuICBtYXhTaHVmZmxlczogbnVtYmVyO1xuICBtYXhCb21iQ291bnQ6IG51bWJlcjtcbiAgbWF4VGVsZXBvcnRDb3VudDogbnVtYmVyO1xuICBib21iUmFkaXVzOiBudW1iZXI7XG4gIG1pbkdyb3VwU2l6ZTogbnVtYmVyO1xuICBzdXBlclRpbGVUaHJlc2hvbGQ6IG51bWJlcjtcbiAgc3VwZXJUaWxlUmFkaXVzOiBudW1iZXI7XG4gIHNjb3Jpbmc6IHtcbiAgICBiYXNlUG9pbnRzUGVyVGlsZTogbnVtYmVyO1xuICAgIGJvbnVzUG9pbnRzUGVyRXh0cmE6IG51bWJlcjtcbiAgICBib21iUG9pbnRzUGVyVGlsZTogbnVtYmVyO1xuICAgIHN1cGVyVGlsZVBvaW50c1BlclRpbGU6IG51bWJlcjtcbiAgfTtcbiAgYW5pbWF0aW9uRHVyYXRpb25zOiB7XG4gICAgYnVyblNjYWxlVXA6IG51bWJlcjtcbiAgICBidXJuU2NhbGVEb3duOiBudW1iZXI7XG4gICAgc3Bhd25TY2FsZVVwOiBudW1iZXI7XG4gICAgc3Bhd25TY2FsZURvd246IG51bWJlcjtcbiAgICBmYWxsOiBudW1iZXI7XG4gICAgdGVsZXBvcnQ6IG51bWJlcjtcbiAgICBzaHJpbms6IG51bWJlcjtcbiAgfTtcbiAgdGlsZUNvbG9yczogcmVhZG9ubHkgc3RyaW5nW107XG59XG5cbmV4cG9ydCBjb25zdCBERUZBVUxUX0dBTUVfQ09ORklHOiBHYW1lQ29uZmlnID0ge1xuICByb3dzOiA5LFxuICBjb2xzOiA3LFxuICB0YXJnZXRTY29yZTogNTAwMCxcbiAgbWF4TW92ZXM6IDI1LFxuICBtYXhTaHVmZmxlczogMyxcbiAgbWF4Qm9tYkNvdW50OiAzLFxuICBtYXhUZWxlcG9ydENvdW50OiA1LFxuICBib21iUmFkaXVzOiAyLFxuICBtaW5Hcm91cFNpemU6IDMsXG4gIHN1cGVyVGlsZVRocmVzaG9sZDogNSxcbiAgc3VwZXJUaWxlUmFkaXVzOiAyLFxuICBzY29yaW5nOiB7XG4gICAgYmFzZVBvaW50c1BlclRpbGU6IDEwLFxuICAgIGJvbnVzUG9pbnRzUGVyRXh0cmE6IDUsXG4gICAgYm9tYlBvaW50c1BlclRpbGU6IDE1LFxuICAgIHN1cGVyVGlsZVBvaW50c1BlclRpbGU6IDIwLFxuICB9LFxuICBhbmltYXRpb25EdXJhdGlvbnM6IHtcbiAgICBidXJuU2NhbGVVcDogMC4xLFxuICAgIGJ1cm5TY2FsZURvd246IDAuMixcbiAgICBzcGF3blNjYWxlVXA6IDAuMixcbiAgICBzcGF3blNjYWxlRG93bjogMC4xLFxuICAgIGZhbGw6IDAuMjUsXG4gICAgdGVsZXBvcnQ6IDAuMyxcbiAgICBzaHJpbms6IDAuMTUsXG4gIH0sXG4gIHRpbGVDb2xvcnM6IFtcInJlZFwiLCBcImJsdWVcIiwgXCJncmVlblwiLCBcInllbGxvd1wiLCBcInB1cnBsZVwiXSBhcyBjb25zdCxcbn07XG5cbmV4cG9ydCBlbnVtIEJvb3N0ZXJUeXBlIHtcbiAgTm9uZSA9IFwibm9uZVwiLFxuICBCb21iID0gXCJib21iXCIsXG4gIFRlbGVwb3J0ID0gXCJ0ZWxlcG9ydFwiLFxufVxuXG5leHBvcnQgY2xhc3MgR2FtZU1vZGVsIHtcbiAgcmVhZG9ubHkgY29uZmlnOiBHYW1lQ29uZmlnO1xuICBwcml2YXRlIF9zY29yZTogbnVtYmVyID0gMDtcbiAgcHJpdmF0ZSBfbW92ZXNMZWZ0OiBudW1iZXI7XG4gIHByaXZhdGUgX3N0YXRlOiBHYW1lU3RhdGUgPSBHYW1lU3RhdGUuUGxheWluZztcbiAgcHJpdmF0ZSBfc2h1ZmZsZXNMZWZ0OiBudW1iZXI7XG4gIHByaXZhdGUgX2FjdGl2ZUJvb3N0ZXI6IEJvb3N0ZXJUeXBlID0gQm9vc3RlclR5cGUuTm9uZTtcbiAgcHJpdmF0ZSBfYm9tYlJhZGl1czogbnVtYmVyO1xuICBwcml2YXRlIF9ib21iQ291bnQ6IG51bWJlcjtcbiAgcHJpdmF0ZSBfdGVsZXBvcnRDb3VudDogbnVtYmVyO1xuXG4gIGNvbnN0cnVjdG9yKGNvbmZpZzogR2FtZUNvbmZpZyA9IERFRkFVTFRfR0FNRV9DT05GSUcpIHtcbiAgICB0aGlzLmNvbmZpZyA9IGNvbmZpZztcbiAgICB0aGlzLl9tb3Zlc0xlZnQgPSBjb25maWcubWF4TW92ZXM7XG4gICAgdGhpcy5fc2h1ZmZsZXNMZWZ0ID0gY29uZmlnLm1heFNodWZmbGVzO1xuICAgIHRoaXMuX2JvbWJSYWRpdXMgPSBjb25maWcuYm9tYlJhZGl1cztcbiAgICB0aGlzLl9ib21iQ291bnQgPSBjb25maWcubWF4Qm9tYkNvdW50O1xuICAgIHRoaXMuX3RlbGVwb3J0Q291bnQgPSBjb25maWcubWF4VGVsZXBvcnRDb3VudDtcbiAgfVxuXG4gIGdldCBzY29yZSgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLl9zY29yZTtcbiAgfVxuICBnZXQgbW92ZXNMZWZ0KCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuX21vdmVzTGVmdDtcbiAgfVxuICBnZXQgc3RhdGUoKTogR2FtZVN0YXRlIHtcbiAgICByZXR1cm4gdGhpcy5fc3RhdGU7XG4gIH1cbiAgZ2V0IGlzUGxheWluZygpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5fc3RhdGUgPT09IEdhbWVTdGF0ZS5QbGF5aW5nO1xuICB9XG4gIGdldCBzaHVmZmxlc0xlZnQoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5fc2h1ZmZsZXNMZWZ0O1xuICB9XG4gIGdldCBhY3RpdmVCb29zdGVyKCk6IEJvb3N0ZXJUeXBlIHtcbiAgICByZXR1cm4gdGhpcy5fYWN0aXZlQm9vc3RlcjtcbiAgfVxuICBnZXQgYm9tYlJhZGl1cygpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLl9ib21iUmFkaXVzO1xuICB9XG4gIGdldCBib21iQ291bnQoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy5fYm9tYkNvdW50O1xuICB9XG4gIGdldCB0ZWxlcG9ydENvdW50KCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuX3RlbGVwb3J0Q291bnQ7XG4gIH1cblxuICBhZGRTY29yZShwb2ludHM6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuX3Njb3JlICs9IHBvaW50cztcbiAgfVxuXG4gIHNwZW5kTW92ZSgpOiB2b2lkIHtcbiAgICB0aGlzLl9tb3Zlc0xlZnQgPSBNYXRoLm1heCgwLCB0aGlzLl9tb3Zlc0xlZnQgLSAxKTtcbiAgfVxuXG4gIGV2YWx1YXRlU3RhdGUoaGFzVmFsaWRHcm91cDogYm9vbGVhbik6IEdhbWVTdGF0ZSB7XG4gICAgaWYgKHRoaXMuX3Njb3JlID49IHRoaXMuY29uZmlnLnRhcmdldFNjb3JlKSB7XG4gICAgICB0aGlzLl9zdGF0ZSA9IEdhbWVTdGF0ZS5XaW47XG4gICAgfSBlbHNlIGlmICh0aGlzLl9tb3Zlc0xlZnQgPD0gMCB8fCAhaGFzVmFsaWRHcm91cCkge1xuICAgICAgdGhpcy5fc3RhdGUgPSBHYW1lU3RhdGUuTG9zZTtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXMuX3N0YXRlO1xuICB9XG5cbiAgdXNlU2h1ZmZsZSgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5fc2h1ZmZsZXNMZWZ0IDw9IDApIHJldHVybiBmYWxzZTtcbiAgICB0aGlzLl9zaHVmZmxlc0xlZnQtLTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIGFjdGl2YXRlQm9vc3Rlcih0eXBlOiBCb29zdGVyVHlwZSk6IHZvaWQge1xuICAgIGlmICh0eXBlID09PSBCb29zdGVyVHlwZS5Cb21iICYmIHRoaXMuX2JvbWJDb3VudCA8PSAwKSByZXR1cm47XG4gICAgaWYgKHR5cGUgPT09IEJvb3N0ZXJUeXBlLlRlbGVwb3J0ICYmIHRoaXMuX3RlbGVwb3J0Q291bnQgPD0gMCkgcmV0dXJuO1xuXG4gICAgdGhpcy5fYWN0aXZlQm9vc3RlciA9XG4gICAgICB0aGlzLl9hY3RpdmVCb29zdGVyID09PSB0eXBlID8gQm9vc3RlclR5cGUuTm9uZSA6IHR5cGU7XG4gIH1cblxuICBzcGVuZEJvb3N0ZXIodHlwZTogQm9vc3RlclR5cGUpOiB2b2lkIHtcbiAgICBpZiAodHlwZSA9PT0gQm9vc3RlclR5cGUuQm9tYilcbiAgICAgIHRoaXMuX2JvbWJDb3VudCA9IE1hdGgubWF4KDAsIHRoaXMuX2JvbWJDb3VudCAtIDEpO1xuICAgIGlmICh0eXBlID09PSBCb29zdGVyVHlwZS5UZWxlcG9ydClcbiAgICAgIHRoaXMuX3RlbGVwb3J0Q291bnQgPSBNYXRoLm1heCgwLCB0aGlzLl90ZWxlcG9ydENvdW50IC0gMSk7XG4gIH1cblxuICBkZWFjdGl2YXRlQm9vc3RlcigpOiB2b2lkIHtcbiAgICB0aGlzLl9hY3RpdmVCb29zdGVyID0gQm9vc3RlclR5cGUuTm9uZTtcbiAgfVxuXG4gIHJlc2V0KCk6IHZvaWQge1xuICAgIHRoaXMuX3Njb3JlID0gMDtcbiAgICB0aGlzLl9tb3Zlc0xlZnQgPSB0aGlzLmNvbmZpZy5tYXhNb3ZlcztcbiAgICB0aGlzLl9zdGF0ZSA9IEdhbWVTdGF0ZS5QbGF5aW5nO1xuICAgIHRoaXMuX3NodWZmbGVzTGVmdCA9IHRoaXMuY29uZmlnLm1heFNodWZmbGVzO1xuICAgIHRoaXMuX2FjdGl2ZUJvb3N0ZXIgPSBCb29zdGVyVHlwZS5Ob25lO1xuICAgIHRoaXMuX2JvbWJDb3VudCA9IHRoaXMuY29uZmlnLm1heEJvbWJDb3VudDtcbiAgICB0aGlzLl90ZWxlcG9ydENvdW50ID0gdGhpcy5jb25maWcubWF4VGVsZXBvcnRDb3VudDtcbiAgfVxufVxuIl19