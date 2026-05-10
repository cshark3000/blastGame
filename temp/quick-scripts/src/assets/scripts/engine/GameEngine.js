"use strict";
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