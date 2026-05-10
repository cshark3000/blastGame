
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/views/BoardView.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '5c4c8yYXjlHoLC1Me9DaymF', 'BoardView');
// scripts/views/BoardView.ts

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
Object.defineProperty(exports, "__esModule", { value: true });
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var TilePool_1 = require("./TilePool");
var BoardView = /** @class */ (function (_super) {
    __extends(BoardView, _super);
    function BoardView() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.tileSize = 80;
        _this.tileGap = 0;
        _this.hitAreaOverlap = 2;
        _this._tileViews = new Map();
        return _this;
    }
    BoardView.prototype.init = function (board, onTileClicked) {
        var _this = this;
        this._boardRows = board.rows;
        this._boardCols = board.cols;
        this._onTileClicked = onTileClicked;
        this._pool = new TilePool_1.default(this.tilePrefab, this.node);
        this._tileViews.forEach(function (v) { return _this._pool.put(v); });
        this._tileViews.clear();
        for (var r = 0; r < board.rows; r++) {
            for (var c = 0; c < board.cols; c++) {
                var tile = board.getTile(r, c);
                if (tile)
                    this._createTileView(tile, board.rows, board.cols);
            }
        }
    };
    BoardView.prototype._createTileViewOnly = function (tile) {
        var _this = this;
        var view = this._pool.get();
        view.init(tile, function (r, c) { return _this._onTileClicked(r, c); }, this.tileSize + this.hitAreaOverlap);
        return view;
    };
    BoardView.prototype._createTileView = function (tile, totalRows, totalCols) {
        var view = this._createTileViewOnly(tile);
        view.node.setPosition(this._tilePosition(tile.row, tile.col, totalRows, totalCols));
        this._tileViews.set(this._key(tile.row, tile.col), view);
        return view;
    };
    BoardView.prototype._tilePosition = function (row, col, totalRows, totalCols) {
        var step = this.tileSize + this.tileGap;
        var x = (col - (totalCols - 1) / 2) * step;
        var y = ((totalRows - 1) / 2 - row) * step;
        return cc.v2(x, y);
    };
    BoardView.prototype.animateBurn = function (tiles) {
        return __awaiter(this, void 0, Promise, function () {
            var promises;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (tiles.length === 0)
                            return [2 /*return*/];
                        promises = tiles.map(function (tile, index) {
                            var view = _this._tileViews.get(_this._key(tile.row, tile.col));
                            if (!view)
                                return Promise.resolve();
                            _this._tileViews.delete(_this._key(tile.row, tile.col));
                            return view.playBurnAnimation().then(function () { return _this._pool.put(view); });
                        });
                        return [4 /*yield*/, Promise.all(promises)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    BoardView.prototype.animateFall = function (fallen) {
        return __awaiter(this, void 0, Promise, function () {
            var promises;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (fallen.length === 0)
                            return [2 /*return*/];
                        promises = fallen.map(function (_a) {
                            var tile = _a.tile, fromRow = _a.fromRow, toRow = _a.toRow;
                            var view = _this._tileViews.get(_this._key(fromRow, tile.col));
                            if (!view)
                                return Promise.resolve();
                            _this._tileViews.delete(_this._key(fromRow, tile.col));
                            _this._tileViews.set(_this._key(toRow, tile.col), view);
                            var targetPos = _this._tilePosition(toRow, tile.col, _this._boardRows, _this._boardCols);
                            return new Promise(function (resolve) {
                                cc.tween(view.node)
                                    .to(0.15, { position: cc.v3(targetPos.x, targetPos.y, 0) }, { easing: "cubicIn" })
                                    .call(resolve)
                                    .start();
                            });
                        });
                        return [4 /*yield*/, Promise.all(promises)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    BoardView.prototype.animateSpawn = function (spawned) {
        return __awaiter(this, void 0, Promise, function () {
            var step, boardTopY, startY, promises;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        step = this.tileSize + this.tileGap;
                        boardTopY = ((this._boardRows - 1) / 2) * step;
                        startY = boardTopY + step;
                        promises = spawned.map(function (tile) {
                            var view = _this._createTileViewOnly(tile);
                            var targetPos = _this._tilePosition(tile.row, tile.col, _this._boardRows, _this._boardCols);
                            view.node.setPosition(cc.v2(targetPos.x, startY));
                            _this._tileViews.set(_this._key(tile.row, tile.col), view);
                            var fallDistance = startY - targetPos.y;
                            var duration = Math.min(0.15, 0.15 + (fallDistance / (step * 8)));
                            return new Promise(function (resolve) {
                                cc.tween(view.node)
                                    .to(duration, { position: cc.v3(targetPos.x, targetPos.y, 0) })
                                    .call(resolve)
                                    .start();
                            });
                        });
                        return [4 /*yield*/, Promise.all(promises)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    BoardView.prototype.animateInvalidClick = function (row, col) {
        return __awaiter(this, void 0, Promise, function () {
            var view;
            return __generator(this, function (_a) {
                view = this._tileViews.get(this._key(row, col));
                if (!view)
                    return [2 /*return*/];
                return [2 /*return*/, view.playShakeAnimation()];
            });
        });
    };
    BoardView.prototype.animateShuffle = function (board) {
        return __awaiter(this, void 0, Promise, function () {
            var shrinkPromises, spawnPromises, r, c, tile, view;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        shrinkPromises = [];
                        this._tileViews.forEach(function (view) {
                            shrinkPromises.push(new Promise(function (resolve) {
                                cc.tween(view.node).to(0.15, { scale: 0 }).call(resolve).start();
                            }));
                        });
                        return [4 /*yield*/, Promise.all(shrinkPromises)];
                    case 1:
                        _a.sent();
                        this._tileViews.clear();
                        this._tileViews.forEach(function (v) { return _this._pool.put(v); });
                        this._tileViews.clear();
                        spawnPromises = [];
                        for (r = 0; r < board.rows; r++) {
                            for (c = 0; c < board.cols; c++) {
                                tile = board.getTile(r, c);
                                if (tile) {
                                    view = this._createTileView(tile, board.rows, board.cols);
                                    spawnPromises.push(view.playSpawnAnimation());
                                }
                            }
                        }
                        return [4 /*yield*/, Promise.all(spawnPromises)];
                    case 2:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    BoardView.prototype.animateBomb = function (row, col, radius) {
        return __awaiter(this, void 0, Promise, function () {
            var centerPos, step, bombSize, ring, flash;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        centerPos = this._tilePosition(row, col, this._boardRows, this._boardCols);
                        step = this.tileSize + this.tileGap;
                        bombSize = (radius * 2 + 1) * step;
                        ring = new cc.Node("BombRing");
                        ring.parent = this.node;
                        ring.setPosition(centerPos.x, centerPos.y);
                        ring.scale = 0;
                        ring.addComponent(cc.Sprite);
                        ring.color = cc.color(255, 165, 0);
                        ring.width = bombSize;
                        ring.height = bombSize;
                        ring.opacity = 220;
                        flash = new cc.Node("BombFlash");
                        flash.parent = this.node;
                        flash.setPosition(centerPos.x, centerPos.y);
                        flash.scale = 0;
                        flash.addComponent(cc.Sprite);
                        flash.color = cc.color(255, 255, 200);
                        flash.width = bombSize * 0.6;
                        flash.height = bombSize * 0.6;
                        flash.opacity = 255;
                        return [4 /*yield*/, new Promise(function (resolve) {
                                cc.tween(flash)
                                    .to(0.1, { scale: 1.3, opacity: 255 })
                                    .to(0.2, { scale: 0, opacity: 0 })
                                    .call(function () {
                                    ring.destroy();
                                    flash.destroy();
                                    resolve();
                                })
                                    .start();
                            })];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    BoardView.prototype.highlightTile = function (row, col, highlighted) {
        var view = this._tileViews.get(this._key(row, col));
        if (!view)
            return;
        view.setHighlight(highlighted);
    };
    BoardView.prototype.animateTeleport = function (rowA, colA, rowB, colB) {
        return __awaiter(this, void 0, Promise, function () {
            var viewA, viewB, posA, posB;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        viewA = this._tileViews.get(this._key(rowA, colA));
                        viewB = this._tileViews.get(this._key(rowB, colB));
                        if (!viewA || !viewB)
                            return [2 /*return*/];
                        posA = this._tilePosition(rowA, colA, this._boardRows, this._boardCols);
                        posB = this._tilePosition(rowB, colB, this._boardRows, this._boardCols);
                        this._tileViews.delete(this._key(rowA, colA));
                        this._tileViews.delete(this._key(rowB, colB));
                        this._tileViews.set(this._key(rowB, colB), viewA);
                        this._tileViews.set(this._key(rowA, colA), viewB);
                        return [4 /*yield*/, Promise.all([
                                new Promise(function (resolve) {
                                    cc.tween(viewA.node)
                                        .to(0.3, { position: cc.v3(posB.x, posB.y, 0) }, { easing: "cubicInOut" })
                                        .call(resolve)
                                        .start();
                                }),
                                new Promise(function (resolve) {
                                    cc.tween(viewB.node)
                                        .to(0.3, { position: cc.v3(posA.x, posA.y, 0) }, { easing: "cubicInOut" })
                                        .call(resolve)
                                        .start();
                                }),
                            ])];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    BoardView.prototype.animateSuperTileSpawn = function (tile) {
        return __awaiter(this, void 0, Promise, function () {
            var view;
            return __generator(this, function (_a) {
                view = this._tileViews.get(this._key(tile.row, tile.col));
                if (!view)
                    return [2 /*return*/];
                view.setSuperStyle(tile.superType);
                return [2 /*return*/, view.playSuperSpawnAnimation()];
            });
        });
    };
    BoardView.prototype.animateSuperTileActivation = function (row, col) {
        return __awaiter(this, void 0, Promise, function () {
            var view;
            return __generator(this, function (_a) {
                view = this._tileViews.get(this._key(row, col));
                if (!view)
                    return [2 /*return*/];
                return [2 /*return*/, view.playSuperActivationAnimation()];
            });
        });
    };
    BoardView.prototype._key = function (row, col) {
        return row + "_" + col;
    };
    __decorate([
        property(cc.Prefab)
    ], BoardView.prototype, "tilePrefab", void 0);
    __decorate([
        property
    ], BoardView.prototype, "tileSize", void 0);
    __decorate([
        property
    ], BoardView.prototype, "tileGap", void 0);
    __decorate([
        property
    ], BoardView.prototype, "hitAreaOverlap", void 0);
    BoardView = __decorate([
        ccclass
    ], BoardView);
    return BoardView;
}(cc.Component));
exports.default = BoardView;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL3ZpZXdzL0JvYXJkVmlldy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBTSxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUs1Qyx1Q0FBa0M7QUFHbEM7SUFBdUMsNkJBQVk7SUFBbkQ7UUFBQSxxRUEwU0M7UUFyU0MsY0FBUSxHQUFXLEVBQUUsQ0FBQztRQUd0QixhQUFPLEdBQVcsQ0FBQyxDQUFDO1FBR3BCLG9CQUFjLEdBQVcsQ0FBQyxDQUFDO1FBR25CLGdCQUFVLEdBQTBCLElBQUksR0FBRyxFQUFFLENBQUM7O0lBNFJ4RCxDQUFDO0lBdlJDLHdCQUFJLEdBQUosVUFBSyxLQUFpQixFQUFFLGFBQTZDO1FBQXJFLGlCQWVDO1FBZEMsSUFBSSxDQUFDLFVBQVUsR0FBRyxLQUFLLENBQUMsSUFBSSxDQUFDO1FBQzdCLElBQUksQ0FBQyxVQUFVLEdBQUcsS0FBSyxDQUFDLElBQUksQ0FBQztRQUM3QixJQUFJLENBQUMsY0FBYyxHQUFHLGFBQWEsQ0FBQztRQUNwQyxJQUFJLENBQUMsS0FBSyxHQUFHLElBQUksa0JBQVEsQ0FBQyxJQUFJLENBQUMsVUFBVSxFQUFFLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQztRQUV0RCxJQUFJLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxVQUFDLENBQUMsSUFBSyxPQUFBLEtBQUksQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFqQixDQUFpQixDQUFDLENBQUM7UUFDbEQsSUFBSSxDQUFDLFVBQVUsQ0FBQyxLQUFLLEVBQUUsQ0FBQztRQUV4QixLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsS0FBSyxDQUFDLElBQUksRUFBRSxDQUFDLEVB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ImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImNvbnN0IHsgY2NjbGFzcywgcHJvcGVydHkgfSA9IGNjLl9kZWNvcmF0b3I7XG5cbmltcG9ydCB7IEJvYXJkTW9kZWwgfSBmcm9tIFwiLi4vbW9kZWxzL0JvYXJkTW9kZWxcIjtcbmltcG9ydCB7IFRpbGVNb2RlbCB9IGZyb20gXCIuLi9tb2RlbHMvVGlsZU1vZGVsXCI7XG5pbXBvcnQgVGlsZVZpZXcgZnJvbSBcIi4vVGlsZVZpZXdcIjtcbmltcG9ydCBUaWxlUG9vbCBmcm9tIFwiLi9UaWxlUG9vbFwiO1xuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQm9hcmRWaWV3IGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgQHByb3BlcnR5KGNjLlByZWZhYilcbiAgdGlsZVByZWZhYjogY2MuUHJlZmFiO1xuXG4gIEBwcm9wZXJ0eVxuICB0aWxlU2l6ZTogbnVtYmVyID0gODA7XG5cbiAgQHByb3BlcnR5XG4gIHRpbGVHYXA6IG51bWJlciA9IDA7XG5cbiAgQHByb3BlcnR5XG4gIGhpdEFyZWFPdmVybGFwOiBudW1iZXIgPSAyO1xuXG4gIHByaXZhdGUgX3Bvb2w6IFRpbGVQb29sO1xuICBwcml2YXRlIF90aWxlVmlld3M6IE1hcDxzdHJpbmcsIFRpbGVWaWV3PiA9IG5ldyBNYXAoKTtcbiAgcHJpdmF0ZSBfb25UaWxlQ2xpY2tlZDogKHJvdzogbnVtYmVyLCBjb2w6IG51bWJlcikgPT4gdm9pZDtcbiAgcHJpdmF0ZSBfYm9hcmRSb3dzOiBudW1iZXI7XG4gIHByaXZhdGUgX2JvYXJkQ29sczogbnVtYmVyO1xuXG4gIGluaXQoYm9hcmQ6IEJvYXJkTW9kZWwsIG9uVGlsZUNsaWNrZWQ6IChyOiBudW1iZXIsIGM6IG51bWJlcikgPT4gdm9pZCk6IHZvaWQge1xuICAgIHRoaXMuX2JvYXJkUm93cyA9IGJvYXJkLnJvd3M7XG4gICAgdGhpcy5fYm9hcmRDb2xzID0gYm9hcmQuY29scztcbiAgICB0aGlzLl9vblRpbGVDbGlja2VkID0gb25UaWxlQ2xpY2tlZDtcbiAgICB0aGlzLl9wb29sID0gbmV3IFRpbGVQb29sKHRoaXMudGlsZVByZWZhYiwgdGhpcy5ub2RlKTtcblxuICAgIHRoaXMuX3RpbGVWaWV3cy5mb3JFYWNoKCh2KSA9PiB0aGlzLl9wb29sLnB1dCh2KSk7XG4gICAgdGhpcy5fdGlsZVZpZXdzLmNsZWFyKCk7XG5cbiAgICBmb3IgKGxldCByID0gMDsgciA8IGJvYXJkLnJvd3M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBib2FyZC5jb2xzOyBjKyspIHtcbiAgICAgICAgY29uc3QgdGlsZSA9IGJvYXJkLmdldFRpbGUociwgYyk7XG4gICAgICAgIGlmICh0aWxlKSB0aGlzLl9jcmVhdGVUaWxlVmlldyh0aWxlLCBib2FyZC5yb3dzLCBib2FyZC5jb2xzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIF9jcmVhdGVUaWxlVmlld09ubHkodGlsZTogVGlsZU1vZGVsKTogVGlsZVZpZXcge1xuICAgIGNvbnN0IHZpZXcgPSB0aGlzLl9wb29sLmdldCgpO1xuICAgIHZpZXcuaW5pdCh0aWxlLCAociwgYykgPT4gdGhpcy5fb25UaWxlQ2xpY2tlZChyLCBjKSwgdGhpcy50aWxlU2l6ZSArIHRoaXMuaGl0QXJlYU92ZXJsYXApO1xuICAgIHJldHVybiB2aWV3O1xuICB9XG5cbiAgcHJpdmF0ZSBfY3JlYXRlVGlsZVZpZXcoXG4gICAgdGlsZTogVGlsZU1vZGVsLFxuICAgIHRvdGFsUm93czogbnVtYmVyLFxuICAgIHRvdGFsQ29sczogbnVtYmVyLFxuICApOiBUaWxlVmlldyB7XG4gICAgY29uc3QgdmlldyA9IHRoaXMuX2NyZWF0ZVRpbGVWaWV3T25seSh0aWxlKTtcbiAgICB2aWV3Lm5vZGUuc2V0UG9zaXRpb24oXG4gICAgICB0aGlzLl90aWxlUG9zaXRpb24odGlsZS5yb3csIHRpbGUuY29sLCB0b3RhbFJvd3MsIHRvdGFsQ29scyksXG4gICAgKTtcbiAgICB0aGlzLl90aWxlVmlld3Muc2V0KHRoaXMuX2tleSh0aWxlLnJvdywgdGlsZS5jb2wpLCB2aWV3KTtcbiAgICByZXR1cm4gdmlldztcbiAgfVxuXG4gIHByaXZhdGUgX3RpbGVQb3NpdGlvbihcbiAgICByb3c6IG51bWJlcixcbiAgICBjb2w6IG51bWJlcixcbiAgICB0b3RhbFJvd3M6IG51bWJlcixcbiAgICB0b3RhbENvbHM6IG51bWJlcixcbiAgKTogY2MuVmVjMiB7XG4gICAgY29uc3Qgc3RlcCA9IHRoaXMudGlsZVNpemUgKyB0aGlzLnRpbGVHYXA7XG4gICAgY29uc3QgeCA9IChjb2wgLSAodG90YWxDb2xzIC0gMSkgLyAyKSAqIHN0ZXA7XG4gICAgY29uc3QgeSA9ICgodG90YWxSb3dzIC0gMSkgLyAyIC0gcm93KSAqIHN0ZXA7XG4gICAgcmV0dXJuIGNjLnYyKHgsIHkpO1xuICB9XG5cbiAgYXN5bmMgYW5pbWF0ZUJ1cm4odGlsZXM6IFRpbGVNb2RlbFtdKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRpbGVzLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgY29uc3QgcHJvbWlzZXMgPSB0aWxlcy5tYXAoKHRpbGUsIGluZGV4KSA9PiB7XG4gICAgICBjb25zdCB2aWV3ID0gdGhpcy5fdGlsZVZpZXdzLmdldCh0aGlzLl9rZXkodGlsZS5yb3csIHRpbGUuY29sKSk7XG4gICAgICBpZiAoIXZpZXcpIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbiAgICAgIHRoaXMuX3RpbGVWaWV3cy5kZWxldGUodGhpcy5fa2V5KHRpbGUucm93LCB0aWxlLmNvbCkpO1xuICAgICAgcmV0dXJuIHZpZXcucGxheUJ1cm5BbmltYXRpb24oKS50aGVuKCgpID0+IHRoaXMuX3Bvb2wucHV0KHZpZXcpKTtcbiAgICB9KTtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChwcm9taXNlcyk7XG4gIH1cblxuICBhc3luYyBhbmltYXRlRmFsbChcbiAgICBmYWxsZW46IEFycmF5PHsgdGlsZTogVGlsZU1vZGVsOyBmcm9tUm93OiBudW1iZXI7IHRvUm93OiBudW1iZXIgfT4sXG4gICk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChmYWxsZW4ubGVuZ3RoID09PSAwKSByZXR1cm47XG5cbiAgICBjb25zdCBwcm9taXNlcyA9IGZhbGxlbi5tYXAoKHsgdGlsZSwgZnJvbVJvdywgdG9Sb3cgfSkgPT4ge1xuICAgICAgY29uc3QgdmlldyA9IHRoaXMuX3RpbGVWaWV3cy5nZXQodGhpcy5fa2V5KGZyb21Sb3csIHRpbGUuY29sKSk7XG4gICAgICBpZiAoIXZpZXcpIHJldHVybiBQcm9taXNlLnJlc29sdmUoKTtcbiAgICAgIHRoaXMuX3RpbGVWaWV3cy5kZWxldGUodGhpcy5fa2V5KGZyb21Sb3csIHRpbGUuY29sKSk7XG4gICAgICB0aGlzLl90aWxlVmlld3Muc2V0KHRoaXMuX2tleSh0b1JvdywgdGlsZS5jb2wpLCB2aWV3KTtcblxuICAgICAgY29uc3QgdGFyZ2V0UG9zID0gdGhpcy5fdGlsZVBvc2l0aW9uKFxuICAgICAgICB0b1JvdyxcbiAgICAgICAgdGlsZS5jb2wsXG4gICAgICAgIHRoaXMuX2JvYXJkUm93cyxcbiAgICAgICAgdGhpcy5fYm9hcmRDb2xzLFxuICAgICAgKTtcbiAgICAgIHJldHVybiBuZXcgUHJvbWlzZTx2b2lkPigocmVzb2x2ZSkgPT4ge1xuICAgICAgICBjYy50d2Vlbih2aWV3Lm5vZGUpXG4gICAgICAgICAgLnRvKFxuICAgICAgICAgICAgMC4xNSxcbiAgICAgICAgICAgIHsgcG9zaXRpb246IGNjLnYzKHRhcmdldFBvcy54LCB0YXJnZXRQb3MueSwgMCkgfSxcbiAgICAgICAgICAgIHsgZWFzaW5nOiBcImN1YmljSW5cIiB9LFxuICAgICAgICAgIClcbiAgICAgICAgICAuY2FsbChyZXNvbHZlKVxuICAgICAgICAgIC5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwocHJvbWlzZXMpO1xuICB9XG5cbiAgYXN5bmMgYW5pbWF0ZVNwYXduKHNwYXduZWQ6IFRpbGVNb2RlbFtdKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgY29uc3Qgc3RlcCA9IHRoaXMudGlsZVNpemUgKyB0aGlzLnRpbGVHYXA7XG4gICAgY29uc3QgYm9hcmRUb3BZID0gKCh0aGlzLl9ib2FyZFJvd3MgLSAxKSAvIDIpICogc3RlcDtcbiAgICBjb25zdCBzdGFydFkgPSBib2FyZFRvcFkgKyBzdGVwO1xuICAgIFxuICAgIGNvbnN0IHByb21pc2VzID0gc3Bhd25lZC5tYXAoKHRpbGUpID0+IHtcbiAgICAgIGNvbnN0IHZpZXcgPSB0aGlzLl9jcmVhdGVUaWxlVmlld09ubHkodGlsZSk7XG4gICAgICBcbiAgICAgIGNvbnN0IHRhcmdldFBvcyA9IHRoaXMuX3RpbGVQb3NpdGlvbihcbiAgICAgICAgdGlsZS5yb3csXG4gICAgICAgIHRpbGUuY29sLFxuICAgICAgICB0aGlzLl9ib2FyZFJvd3MsXG4gICAgICAgIHRoaXMuX2JvYXJkQ29scyxcbiAgICAgICk7XG4gICAgICBcbiAgICAgIHZpZXcubm9kZS5zZXRQb3NpdGlvbihjYy52Mih0YXJnZXRQb3MueCwgc3RhcnRZKSk7XG4gICAgICBcbiAgICAgIHRoaXMuX3RpbGVWaWV3cy5zZXQodGhpcy5fa2V5KHRpbGUucm93LCB0aWxlLmNvbCksIHZpZXcpO1xuICAgICAgXG4gICAgICBjb25zdCBmYWxsRGlzdGFuY2UgPSBzdGFydFkgLSB0YXJnZXRQb3MueTtcbiAgICAgIGNvbnN0IGR1cmF0aW9uID0gTWF0aC5taW4oMC4xNSwgMC4xNSArIChmYWxsRGlzdGFuY2UgLyAoc3RlcCAqIDgpKSk7XG4gICAgICBcbiAgICAgIHJldHVybiBuZXcgUHJvbWlzZTx2b2lkPigocmVzb2x2ZSkgPT4ge1xuICAgICAgICBjYy50d2Vlbih2aWV3Lm5vZGUpXG4gICAgICAgICAgLnRvKGR1cmF0aW9uLCB7IHBvc2l0aW9uOiBjYy52Myh0YXJnZXRQb3MueCwgdGFyZ2V0UG9zLnksIDApIH0pXG4gICAgICAgICAgLmNhbGwocmVzb2x2ZSlcbiAgICAgICAgICAuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICAgIGF3YWl0IFByb21pc2UuYWxsKHByb21pc2VzKTtcbiAgfVxuXG4gIGFzeW5jIGFuaW1hdGVJbnZhbGlkQ2xpY2socm93OiBudW1iZXIsIGNvbDogbnVtYmVyKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgY29uc3QgdmlldyA9IHRoaXMuX3RpbGVWaWV3cy5nZXQodGhpcy5fa2V5KHJvdywgY29sKSk7XG4gICAgaWYgKCF2aWV3KSByZXR1cm47XG4gICAgcmV0dXJuIHZpZXcucGxheVNoYWtlQW5pbWF0aW9uKCk7XG4gIH1cblxuICBhc3luYyBhbmltYXRlU2h1ZmZsZShib2FyZDogQm9hcmRNb2RlbCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IHNocmlua1Byb21pc2VzOiBQcm9taXNlPHZvaWQ+W10gPSBbXTtcbiAgICB0aGlzLl90aWxlVmlld3MuZm9yRWFjaCgodmlldykgPT4ge1xuICAgICAgc2hyaW5rUHJvbWlzZXMucHVzaChcbiAgICAgICAgbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHtcbiAgICAgICAgICBjYy50d2Vlbih2aWV3Lm5vZGUpLnRvKDAuMTUsIHsgc2NhbGU6IDAgfSkuY2FsbChyZXNvbHZlKS5zdGFydCgpO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgfSk7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoc2hyaW5rUHJvbWlzZXMpO1xuXG4gICAgdGhpcy5fdGlsZVZpZXdzLmNsZWFyKCk7XG5cbiAgICB0aGlzLl90aWxlVmlld3MuZm9yRWFjaCgodikgPT4gdGhpcy5fcG9vbC5wdXQodikpO1xuICAgIHRoaXMuX3RpbGVWaWV3cy5jbGVhcigpO1xuXG4gICAgY29uc3Qgc3Bhd25Qcm9taXNlczogUHJvbWlzZTx2b2lkPltdID0gW107XG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBib2FyZC5yb3dzOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgYm9hcmQuY29sczsgYysrKSB7XG4gICAgICAgIGNvbnN0IHRpbGUgPSBib2FyZC5nZXRUaWxlKHIsIGMpO1xuICAgICAgICBpZiAodGlsZSkge1xuICAgICAgICAgIGNvbnN0IHZpZXcgPSB0aGlzLl9jcmVhdGVUaWxlVmlldyh0aWxlLCBib2FyZC5yb3dzLCBib2FyZC5jb2xzKTtcbiAgICAgICAgICBzcGF3blByb21pc2VzLnB1c2godmlldy5wbGF5U3Bhd25BbmltYXRpb24oKSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoc3Bhd25Qcm9taXNlcyk7XG4gIH1cblxuICBhc3luYyBhbmltYXRlQm9tYihyb3c6IG51bWJlciwgY29sOiBudW1iZXIsIHJhZGl1czogbnVtYmVyKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgY29uc3QgY2VudGVyUG9zID0gdGhpcy5fdGlsZVBvc2l0aW9uKFxuICAgICAgcm93LFxuICAgICAgY29sLFxuICAgICAgdGhpcy5fYm9hcmRSb3dzLFxuICAgICAgdGhpcy5fYm9hcmRDb2xzLFxuICAgICk7XG5cbiAgICBjb25zdCBzdGVwID0gdGhpcy50aWxlU2l6ZSArIHRoaXMudGlsZUdhcDtcbiAgICBjb25zdCBib21iU2l6ZSA9IChyYWRpdXMgKiAyICsgMSkgKiBzdGVwO1xuXG4gICAgY29uc3QgcmluZyA9IG5ldyBjYy5Ob2RlKFwiQm9tYlJpbmdcIik7XG4gICAgcmluZy5wYXJlbnQgPSB0aGlzLm5vZGU7XG4gICAgcmluZy5zZXRQb3NpdGlvbihjZW50ZXJQb3MueCwgY2VudGVyUG9zLnkpO1xuICAgIHJpbmcuc2NhbGUgPSAwO1xuXG4gICAgcmluZy5hZGRDb21wb25lbnQoY2MuU3ByaXRlKTtcbiAgICByaW5nLmNvbG9yID0gY2MuY29sb3IoMjU1LCAxNjUsIDApO1xuICAgIHJpbmcud2lkdGggPSBib21iU2l6ZTtcbiAgICByaW5nLmhlaWdodCA9IGJvbWJTaXplO1xuICAgIHJpbmcub3BhY2l0eSA9IDIyMDtcblxuICAgIGNvbnN0IGZsYXNoID0gbmV3IGNjLk5vZGUoXCJCb21iRmxhc2hcIik7XG4gICAgZmxhc2gucGFyZW50ID0gdGhpcy5ub2RlO1xuICAgIGZsYXNoLnNldFBvc2l0aW9uKGNlbnRlclBvcy54LCBjZW50ZXJQb3MueSk7XG4gICAgZmxhc2guc2NhbGUgPSAwO1xuXG4gICAgZmxhc2guYWRkQ29tcG9uZW50KGNjLlNwcml0ZSk7XG4gICAgZmxhc2guY29sb3IgPSBjYy5jb2xvcigyNTUsIDI1NSwgMjAwKTtcbiAgICBmbGFzaC53aWR0aCA9IGJvbWJTaXplICogMC42O1xuICAgIGZsYXNoLmhlaWdodCA9IGJvbWJTaXplICogMC42O1xuICAgIGZsYXNoLm9wYWNpdHkgPSAyNTU7XG5cbiAgICBhd2FpdCBuZXcgUHJvbWlzZTx2b2lkPigocmVzb2x2ZSkgPT4ge1xuICAgICAgY2MudHdlZW4oZmxhc2gpXG4gICAgICAgIC50bygwLjEsIHsgc2NhbGU6IDEuMywgb3BhY2l0eTogMjU1IH0pXG4gICAgICAgIC50bygwLjIsIHsgc2NhbGU6IDAsIG9wYWNpdHk6IDAgfSlcbiAgICAgICAgLmNhbGwoKCkgPT4ge1xuICAgICAgICAgIHJpbmcuZGVzdHJveSgpO1xuICAgICAgICAgIGZsYXNoLmRlc3Ryb3koKTtcbiAgICAgICAgICByZXNvbHZlKCk7XG4gICAgICAgIH0pXG4gICAgICAgIC5zdGFydCgpO1xuICAgIH0pO1xuICB9XG5cbiAgaGlnaGxpZ2h0VGlsZShyb3c6IG51bWJlciwgY29sOiBudW1iZXIsIGhpZ2hsaWdodGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgdmlldyA9IHRoaXMuX3RpbGVWaWV3cy5nZXQodGhpcy5fa2V5KHJvdywgY29sKSk7XG4gICAgaWYgKCF2aWV3KSByZXR1cm47XG4gICAgdmlldy5zZXRIaWdobGlnaHQoaGlnaGxpZ2h0ZWQpO1xuICB9XG5cbiAgYXN5bmMgYW5pbWF0ZVRlbGVwb3J0KFxuICAgIHJvd0E6IG51bWJlcixcbiAgICBjb2xBOiBudW1iZXIsXG4gICAgcm93QjogbnVtYmVyLFxuICAgIGNvbEI6IG51bWJlcixcbiAgKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgY29uc3Qgdmlld0EgPSB0aGlzLl90aWxlVmlld3MuZ2V0KHRoaXMuX2tleShyb3dBLCBjb2xBKSk7XG4gICAgY29uc3Qgdmlld0IgPSB0aGlzLl90aWxlVmlld3MuZ2V0KHRoaXMuX2tleShyb3dCLCBjb2xCKSk7XG4gICAgaWYgKCF2aWV3QSB8fCAhdmlld0IpIHJldHVybjtcblxuICAgIGNvbnN0IHBvc0EgPSB0aGlzLl90aWxlUG9zaXRpb24oXG4gICAgICByb3dBLFxuICAgICAgY29sQSxcbiAgICAgIHRoaXMuX2JvYXJkUm93cyxcbiAgICAgIHRoaXMuX2JvYXJkQ29scyxcbiAgICApO1xuICAgIGNvbnN0IHBvc0IgPSB0aGlzLl90aWxlUG9zaXRpb24oXG4gICAgICByb3dCLFxuICAgICAgY29sQixcbiAgICAgIHRoaXMuX2JvYXJkUm93cyxcbiAgICAgIHRoaXMuX2JvYXJkQ29scyxcbiAgICApO1xuXG4gICAgdGhpcy5fdGlsZVZpZXdzLmRlbGV0ZSh0aGlzLl9rZXkocm93QSwgY29sQSkpO1xuICAgIHRoaXMuX3RpbGVWaWV3cy5kZWxldGUodGhpcy5fa2V5KHJvd0IsIGNvbEIpKTtcbiAgICB0aGlzLl90aWxlVmlld3Muc2V0KHRoaXMuX2tleShyb3dCLCBjb2xCKSwgdmlld0EpO1xuICAgIHRoaXMuX3RpbGVWaWV3cy5zZXQodGhpcy5fa2V5KHJvd0EsIGNvbEEpLCB2aWV3Qik7XG5cbiAgICBhd2FpdCBQcm9taXNlLmFsbChbXG4gICAgICBuZXcgUHJvbWlzZTx2b2lkPigocmVzb2x2ZSkgPT4ge1xuICAgICAgICBjYy50d2Vlbih2aWV3QS5ub2RlKVxuICAgICAgICAgIC50byhcbiAgICAgICAgICAgIDAuMyxcbiAgICAgICAgICAgIHsgcG9zaXRpb246IGNjLnYzKHBvc0IueCwgcG9zQi55LCAwKSB9LFxuICAgICAgICAgICAgeyBlYXNpbmc6IFwiY3ViaWNJbk91dFwiIH0sXG4gICAgICAgICAgKVxuICAgICAgICAgIC5jYWxsKHJlc29sdmUpXG4gICAgICAgICAgLnN0YXJ0KCk7XG4gICAgICB9KSxcbiAgICAgIG5ldyBQcm9taXNlPHZvaWQ+KChyZXNvbHZlKSA9PiB7XG4gICAgICAgIGNjLnR3ZWVuKHZpZXdCLm5vZGUpXG4gICAgICAgICAgLnRvKFxuICAgICAgICAgICAgMC4zLFxuICAgICAgICAgICAgeyBwb3NpdGlvbjogY2MudjMocG9zQS54LCBwb3NBLnksIDApIH0sXG4gICAgICAgICAgICB7IGVhc2luZzogXCJjdWJpY0luT3V0XCIgfSxcbiAgICAgICAgICApXG4gICAgICAgICAgLmNhbGwocmVzb2x2ZSlcbiAgICAgICAgICAuc3RhcnQoKTtcbiAgICAgIH0pLFxuICAgIF0pO1xuICB9XG5cbiAgYXN5bmMgYW5pbWF0ZVN1cGVyVGlsZVNwYXduKHRpbGU6IFRpbGVNb2RlbCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IHZpZXcgPSB0aGlzLl90aWxlVmlld3MuZ2V0KHRoaXMuX2tleSh0aWxlLnJvdywgdGlsZS5jb2wpKTtcbiAgICBpZiAoIXZpZXcpIHJldHVybjtcblxuICAgIHZpZXcuc2V0U3VwZXJTdHlsZSh0aWxlLnN1cGVyVHlwZSk7XG4gICAgcmV0dXJuIHZpZXcucGxheVN1cGVyU3Bhd25BbmltYXRpb24oKTtcbiAgfVxuXG4gIGFzeW5jIGFuaW1hdGVTdXBlclRpbGVBY3RpdmF0aW9uKHJvdzogbnVtYmVyLCBjb2w6IG51bWJlcik6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IHZpZXcgPSB0aGlzLl90aWxlVmlld3MuZ2V0KHRoaXMuX2tleShyb3csIGNvbCkpO1xuICAgIGlmICghdmlldykgcmV0dXJuO1xuICAgIHJldHVybiB2aWV3LnBsYXlTdXBlckFjdGl2YXRpb25BbmltYXRpb24oKTtcbiAgfVxuXG4gIHByaXZhdGUgX2tleShyb3c6IG51bWJlciwgY29sOiBudW1iZXIpOiBzdHJpbmcge1xuICAgIHJldHVybiBgJHtyb3d9XyR7Y29sfWA7XG4gIH1cbn1cbiJdfQ==