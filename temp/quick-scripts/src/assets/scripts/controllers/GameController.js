"use strict";
cc._RF.push(module, 'b2cb1dqhudM84y4MnXGENgg', 'GameController');
// scripts/controllers/GameController.ts

"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
Object.defineProperty(exports, "__esModule", { value: true });
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var BoardView_1 = require("../views/BoardView");
var UIController_1 = require("./UIController");
var GameEngine_1 = require("../engine/GameEngine");
var GameModel_1 = require("../models/GameModel");
var GameController = /** @class */ (function (_super) {
    __extends(GameController, _super);
    function GameController() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this._teleportFirstTile = null;
        return _this;
    }
    GameController.prototype.onLoad = function () {
        this._engine = new GameEngine_1.GameEngine(GameModel_1.DEFAULT_GAME_CONFIG, this.boardView);
        this._startGame();
    };
    GameController.prototype._startGame = function () {
        this._engine.start(__spreadArrays(GameModel_1.DEFAULT_GAME_CONFIG.tileColors));
        this.boardView.init(this._engine.board, this._onTileClicked.bind(this));
        this.uiController.updateUI(this._engine.game);
    };
    GameController.prototype._onTileClicked = function (row, col) {
        return __awaiter(this, void 0, Promise, function () {
            var result;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!this._engine.game.isPlaying)
                            return [2 /*return*/];
                        result = this._engine.handleClick(row, col);
                        if (!result) return [3 /*break*/, 2];
                        return [4 /*yield*/, this._animateResult(result)];
                    case 1:
                        _a.sent();
                        return [3 /*break*/, 4];
                    case 2:
                        if (!this._engine.game.isPlaying) return [3 /*break*/, 4];
                        return [4 /*yield*/, this.boardView.animateInvalidClick(row, col)];
                    case 3:
                        _a.sent();
                        _a.label = 4;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    GameController.prototype._animateResult = function (result) {
        return __awaiter(this, void 0, Promise, function () {
            var first;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.boardView.animateBurn(result.burned)];
                    case 1:
                        _a.sent();
                        if (!(result.burned.length > 0)) return [3 /*break*/, 3];
                        first = result.burned[0];
                        if (!(this._engine.game.activeBooster === GameModel_1.BoosterType.Bomb)) return [3 /*break*/, 3];
                        return [4 /*yield*/, this.boardView.animateBomb(first.row, first.col, this._engine.game.bombRadius)];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3: return [4 /*yield*/, this.boardView.animateFall(result.fallen)];
                    case 4:
                        _a.sent();
                        return [4 /*yield*/, this.boardView.animateSpawn(result.spawned)];
                    case 5:
                        _a.sent();
                        if (!result.superTileSpawned) return [3 /*break*/, 7];
                        return [4 /*yield*/, this.boardView.animateSuperTileSpawn(result.superTileSpawned)];
                    case 6:
                        _a.sent();
                        _a.label = 7;
                    case 7: return [4 /*yield*/, this._finalizeMove()];
                    case 8:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    GameController.prototype._finalizeMove = function () {
        return __awaiter(this, void 0, Promise, function () {
            var game, state;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        game = this._engine.game;
                        this.uiController.updateUI(game);
                        this._engine.checkAndShuffle();
                        state = this._engine.finalizeMove().state;
                        if (!(state !== GameModel_1.GameState.Playing)) return [3 /*break*/, 2];
                        return [4 /*yield*/, this.uiController.showResult(state)];
                    case 1:
                        _a.sent();
                        _a.label = 2;
                    case 2: return [2 /*return*/];
                }
            });
        });
    };
    GameController.prototype.onBombBoosterClicked = function () {
        if (!this._engine.game.isPlaying)
            return;
        this._engine.game.activateBooster(GameModel_1.BoosterType.Bomb);
        this.uiController.updateBoosterButtons(this._engine.game);
    };
    GameController.prototype.onTeleportBoosterClicked = function () {
        if (!this._engine.game.isPlaying)
            return;
        var game = this._engine.game;
        if (game.activeBooster === GameModel_1.BoosterType.Teleport &&
            this._teleportFirstTile) {
            var _a = this._teleportFirstTile, row = _a.row, col = _a.col;
            this.boardView.highlightTile(row, col, false);
            this._teleportFirstTile = null;
        }
        game.activateBooster(GameModel_1.BoosterType.Teleport);
        this.uiController.updateBoosterButtons(game);
    };
    GameController.prototype.onRestartClicked = function () {
        this.uiController.hidePopups();
        this._startGame();
    };
    __decorate([
        property(BoardView_1.default)
    ], GameController.prototype, "boardView", void 0);
    __decorate([
        property(UIController_1.default)
    ], GameController.prototype, "uiController", void 0);
    GameController = __decorate([
        ccclass
    ], GameController);
    return GameController;
}(cc.Component));
exports.default = GameController;

cc._RF.pop();