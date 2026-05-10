"use strict";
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