
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/controllers/GameController.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL2NvbnRyb2xsZXJzL0dhbWVDb250cm9sbGVyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBTSxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUU1QyxnREFBMkM7QUFDM0MsK0NBQTBDO0FBQzFDLG1EQUE4RDtBQUM5RCxpREFJNkI7QUFHN0I7SUFBNEMsa0NBQVk7SUFBeEQ7UUFBQSxxRUFnR0M7UUF4RlMsd0JBQWtCLEdBQXdDLElBQUksQ0FBQzs7SUF3RnpFLENBQUM7SUF0RkMsK0JBQU0sR0FBTjtRQUNFLElBQUksQ0FBQyxPQUFPLEdBQUcsSUFBSSx1QkFBVSxDQUFDLCtCQUFtQixFQUFFLElBQUksQ0FBQyxTQUFTLENBQUMsQ0FBQztRQUNuRSxJQUFJLENBQUMsVUFBVSxFQUFFLENBQUM7SUFDcEIsQ0FBQztJQUVPLG1DQUFVLEdBQWxCO1FBQ0UsSUFBSSxDQUFDLE9BQU8sQ0FBQyxLQUFLLENBQUMsZUFBSSwrQkFBbUIsQ0FBQyxVQUFVLENBQVEsQ0FBQyxDQUFDO1FBQy9ELElBQUksQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsS0FBSyxFQUFFLElBQUksQ0FBQyxjQUFjLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUM7UUFDeEUsSUFBSSxDQUFDLFlBQVksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxJQUFJLENBQUMsQ0FBQztJQUNoRCxDQUFDO0lBRWEsdUNBQWMsR0FBNUIsVUFBNkIsR0FBVyxFQUFFLEdBQVc7dUNBQUcsT0FBTzs7Ozs7d0JBQzdELElBQUksQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLElBQUksQ0FBQyxTQUFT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QXdCLEdBQXhCO1FBQ0UsSUFBSSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDLFNBQVM7WUFBRSxPQUFPO1FBRXpDLElBQU0sSUFBSSxHQUFHLElBQUksQ0FBQyxPQUFPLENBQUMsSUFBSSxDQUFDO1FBQy9CLElBQ0UsSUFBSSxDQUFDLGFBQWEsS0FBSyx1QkFBVyxDQUFDLFFBQVE7WUFDM0MsSUFBSSxDQUFDLGtCQUFrQixFQUN2QjtZQUNNLElBQUEsS0FBZSxJQUFJLENBQUMsa0JBQWtCLEVBQXBDLEdBQUcsU0FBQSxFQUFFLEdBQUcsU0FBNEIsQ0FBQztZQUM3QyxJQUFJLENBQUMsU0FBUyxDQUFDLGFBQWEsQ0FBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLEtBQUssQ0FBQyxDQUFDO1lBQzlDLElBQUksQ0FBQyxrQkFBa0IsR0FBRyxJQUFJLENBQUM7U0FDaEM7UUFFRCxJQUFJLENBQUMsZUFBZSxDQUFDLHVCQUFXLENBQUMsUUFBUSxDQUFDLENBQUM7UUFDM0MsSUFBSSxDQUFDLFlBQVksQ0FBQyxvQkFBb0IsQ0FBQyxJQUFJLENBQUMsQ0FBQztJQUMvQyxDQUFDO0lBRUQseUNBQWdCLEdBQWhCO1FBQ0UsSUFBSSxDQUFDLFlBQVksQ0FBQyxVQUFVLEVBQUUsQ0FBQztRQUMvQixJQUFJLENBQUMsVUFBVSxFQUFFLENBQUM7SUFDcEIsQ0FBQztJQTdGRDtRQURDLFFBQVEsQ0FBQyxtQkFBUyxDQUFDO3FEQUNDO0lBR3JCO1FBREMsUUFBUSxDQUFDLHNCQUFZLENBQUM7d0RBQ0k7SUFMUixjQUFjO1FBRGxDLE9BQU87T0FDYSxjQUFjLENBZ0dsQztJQUFELHFCQUFDO0NBaEdELEFBZ0dDLENBaEcyQyxFQUFFLENBQUMsU0FBUyxHQWdHdkQ7a0JBaEdvQixjQUFjIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiY29uc3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcblxuaW1wb3J0IEJvYXJkVmlldyBmcm9tIFwiLi4vdmlld3MvQm9hcmRWaWV3XCI7XG5pbXBvcnQgVUlDb250cm9sbGVyIGZyb20gXCIuL1VJQ29udHJvbGxlclwiO1xuaW1wb3J0IHsgR2FtZUVuZ2luZSwgTW92ZVJlc3VsdCB9IGZyb20gXCIuLi9lbmdpbmUvR2FtZUVuZ2luZVwiO1xuaW1wb3J0IHtcbiAgR2FtZVN0YXRlLFxuICBCb29zdGVyVHlwZSxcbiAgREVGQVVMVF9HQU1FX0NPTkZJRyxcbn0gZnJvbSBcIi4uL21vZGVscy9HYW1lTW9kZWxcIjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEdhbWVDb250cm9sbGVyIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgQHByb3BlcnR5KEJvYXJkVmlldylcbiAgYm9hcmRWaWV3OiBCb2FyZFZpZXc7XG5cbiAgQHByb3BlcnR5KFVJQ29udHJvbGxlcilcbiAgdWlDb250cm9sbGVyOiBVSUNvbnRyb2xsZXI7XG5cbiAgcHJpdmF0ZSBfZW5naW5lOiBHYW1lRW5naW5lO1xuICBwcml2YXRlIF90ZWxlcG9ydEZpcnN0VGlsZTogeyByb3c6IG51bWJlcjsgY29sOiBudW1iZXIgfSB8IG51bGwgPSBudWxsO1xuXG4gIG9uTG9hZCgpIHtcbiAgICB0aGlzLl9lbmdpbmUgPSBuZXcgR2FtZUVuZ2luZShERUZBVUxUX0dBTUVfQ09ORklHLCB0aGlzLmJvYXJkVmlldyk7XG4gICAgdGhpcy5fc3RhcnRHYW1lKCk7XG4gIH1cblxuICBwcml2YXRlIF9zdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5fZW5naW5lLnN0YXJ0KFsuLi5ERUZBVUxUX0dBTUVfQ09ORklHLnRpbGVDb2xvcnNdIGFzIGFueSk7XG4gICAgdGhpcy5ib2FyZFZpZXcuaW5pdCh0aGlzLl9lbmdpbmUuYm9hcmQsIHRoaXMuX29uVGlsZUNsaWNrZWQuYmluZCh0aGlzKSk7XG4gICAgdGhpcy51aUNvbnRyb2xsZXIudXBkYXRlVUkodGhpcy5fZW5naW5lLmdhbWUpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBfb25UaWxlQ2xpY2tlZChyb3c6IG51bWJlciwgY29sOiBudW1iZXIpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoIXRoaXMuX2VuZ2luZS5nYW1lLmlzUGxheWluZykgcmV0dXJuO1xuXG4gICAgY29uc3QgcmVzdWx0ID0gdGhpcy5fZW5naW5lLmhhbmRsZUNsaWNrKHJvdywgY29sKTtcblxuICAgIGlmIChyZXN1bHQpIHtcbiAgICAgIGF3YWl0IHRoaXMuX2FuaW1hdGVSZXN1bHQocmVzdWx0KTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuX2VuZ2luZS5nYW1lLmlzUGxheWluZykge1xuICAgICAgYXdhaXQgdGhpcy5ib2FyZFZpZXcuYW5pbWF0ZUludmFsaWRDbGljayhyb3csIGNvbCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBfYW5pbWF0ZVJlc3VsdChyZXN1bHQ6IE1vdmVSZXN1bHQpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBhd2FpdCB0aGlzLmJvYXJkVmlldy5hbmltYXRlQnVybihyZXN1bHQuYnVybmVkKTtcblxuICAgIGlmIChyZXN1bHQuYnVybmVkLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IGZpcnN0ID0gcmVzdWx0LmJ1cm5lZFswXTtcbiAgICAgIGlmICh0aGlzLl9lbmdpbmUuZ2FtZS5hY3RpdmVCb29zdGVyID09PSBCb29zdGVyVHlwZS5Cb21iKSB7XG4gICAgICAgIGF3YWl0IHRoaXMuYm9hcmRWaWV3LmFuaW1hdGVCb21iKFxuICAgICAgICAgIGZpcnN0LnJvdyxcbiAgICAgICAgICBmaXJzdC5jb2wsXG4gICAgICAgICAgdGhpcy5fZW5naW5lLmdhbWUuYm9tYlJhZGl1cyxcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBhd2FpdCB0aGlzLmJvYXJkVmlldy5hbmltYXRlRmFsbChyZXN1bHQuZmFsbGVuKTtcbiAgICBhd2FpdCB0aGlzLmJvYXJkVmlldy5hbmltYXRlU3Bhd24ocmVzdWx0LnNwYXduZWQpO1xuXG4gICAgaWYgKHJlc3VsdC5zdXBlclRpbGVTcGF3bmVkKSB7XG4gICAgICBhd2FpdCB0aGlzLmJvYXJkVmlldy5hbmltYXRlU3VwZXJUaWxlU3Bhd24ocmVzdWx0LnN1cGVyVGlsZVNwYXduZWQpO1xuICAgIH1cblxuICAgIGF3YWl0IHRoaXMuX2ZpbmFsaXplTW92ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBfZmluYWxpemVNb3ZlKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IGdhbWUgPSB0aGlzLl9lbmdpbmUuZ2FtZTtcblxuICAgIHRoaXMudWlDb250cm9sbGVyLnVwZGF0ZVVJKGdhbWUpO1xuICAgIHRoaXMuX2VuZ2luZS5jaGVja0FuZFNodWZmbGUoKTtcblxuICAgIGNvbnN0IHsgc3RhdGUgfSA9IHRoaXMuX2VuZ2luZS5maW5hbGl6ZU1vdmUoKTtcbiAgICBpZiAoc3RhdGUgIT09IEdhbWVTdGF0ZS5QbGF5aW5nKSB7XG4gICAgICBhd2FpdCB0aGlzLnVpQ29udHJvbGxlci5zaG93UmVzdWx0KHN0YXRlKTtcbiAgICB9XG4gIH1cblxuICBvbkJvbWJCb29zdGVyQ2xpY2tlZCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuX2VuZ2luZS5nYW1lLmlzUGxheWluZykgcmV0dXJuO1xuICAgIHRoaXMuX2VuZ2luZS5nYW1lLmFjdGl2YXRlQm9vc3RlcihCb29zdGVyVHlwZS5Cb21iKTtcbiAgICB0aGlzLnVpQ29udHJvbGxlci51cGRhdGVCb29zdGVyQnV0dG9ucyh0aGlzLl9lbmdpbmUuZ2FtZSk7XG4gIH1cblxuICBvblRlbGVwb3J0Qm9vc3RlckNsaWNrZWQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLl9lbmdpbmUuZ2FtZS5pc1BsYXlpbmcpIHJldHVybjtcblxuICAgIGNvbnN0IGdhbWUgPSB0aGlzLl9lbmdpbmUuZ2FtZTtcbiAgICBpZiAoXG4gICAgICBnYW1lLmFjdGl2ZUJvb3N0ZXIgPT09IEJvb3N0ZXJUeXBlLlRlbGVwb3J0ICYmXG4gICAgICB0aGlzLl90ZWxlcG9ydEZpcnN0VGlsZVxuICAgICkge1xuICAgICAgY29uc3QgeyByb3csIGNvbCB9ID0gdGhpcy5fdGVsZXBvcnRGaXJzdFRpbGU7XG4gICAgICB0aGlzLmJvYXJkVmlldy5oaWdobGlnaHRUaWxlKHJvdywgY29sLCBmYWxzZSk7XG4gICAgICB0aGlzLl90ZWxlcG9ydEZpcnN0VGlsZSA9IG51bGw7XG4gICAgfVxuXG4gICAgZ2FtZS5hY3RpdmF0ZUJvb3N0ZXIoQm9vc3RlclR5cGUuVGVsZXBvcnQpO1xuICAgIHRoaXMudWlDb250cm9sbGVyLnVwZGF0ZUJvb3N0ZXJCdXR0b25zKGdhbWUpO1xuICB9XG5cbiAgb25SZXN0YXJ0Q2xpY2tlZCgpOiB2b2lkIHtcbiAgICB0aGlzLnVpQ29udHJvbGxlci5oaWRlUG9wdXBzKCk7XG4gICAgdGhpcy5fc3RhcnRHYW1lKCk7XG4gIH1cbn1cbiJdfQ==