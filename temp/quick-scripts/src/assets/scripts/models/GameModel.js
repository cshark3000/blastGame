"use strict";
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