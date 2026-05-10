"use strict";
cc._RF.push(module, '2514bIkvhBI0pVuCLOJueJk', 'TileView');
// scripts/views/TileView.ts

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
Object.defineProperty(exports, "__esModule", { value: true });
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var TileModel_1 = require("../models/TileModel");
var ColorEntry = /** @class */ (function () {
    function ColorEntry() {
        this.color = "";
    }
    __decorate([
        property({ type: String })
    ], ColorEntry.prototype, "color", void 0);
    __decorate([
        property(cc.SpriteFrame)
    ], ColorEntry.prototype, "frame", void 0);
    ColorEntry = __decorate([
        ccclass("ColorEntry")
    ], ColorEntry);
    return ColorEntry;
}());
var TileView = /** @class */ (function (_super) {
    __extends(TileView, _super);
    function TileView() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.colorMap = [];
        _this.superFrames = [];
        return _this;
    }
    Object.defineProperty(TileView.prototype, "sprite", {
        get: function () {
            if (!this._sprite) {
                this._sprite = this.getComponent(cc.Sprite);
            }
            return this._sprite;
        },
        enumerable: false,
        configurable: true
    });
    TileView.prototype.onLoad = function () {
        this.sprite;
        this.node.on(cc.Node.EventType.TOUCH_END, this._handleClick, this);
    };
    TileView.prototype.init = function (model, onClick, size) {
        this._model = model;
        this._onClick = onClick;
        this.node.opacity = 255;
        this.node.scale = 1;
        this.node.color = cc.color(255, 255, 255);
        if (size !== undefined) {
            this.node.width = size;
            this.node.height = size;
        }
        var entry = this.colorMap.find(function (e) { return e.color === model.color; });
        if (entry && this.sprite)
            this.sprite.spriteFrame = entry.frame;
    };
    TileView.prototype._handleClick = function () {
        this._onClick(this._model.row, this._model.col);
    };
    TileView.prototype.playBurnAnimation = function () {
        var _this = this;
        return new Promise(function (resolve) {
            cc.tween(_this.node)
                .to(0.1, { scale: 1.2 })
                .to(0.2, { scale: 0, opacity: 0 })
                .call(resolve)
                .start();
        });
    };
    TileView.prototype.playSpawnAnimation = function () {
        var _this = this;
        this.node.scale = 0;
        this.node.opacity = 0;
        return new Promise(function (resolve) {
            cc.tween(_this.node)
                .to(0.1, { scale: 1, opacity: 255 }, { easing: "backOut" })
                .call(resolve)
                .start();
        });
    };
    TileView.prototype.playShakeAnimation = function () {
        var _this = this;
        var originalX = this.node.x;
        return new Promise(function (resolve) {
            cc.tween(_this.node)
                .to(0.05, { x: originalX + 8 })
                .to(0.05, { x: originalX - 8 })
                .to(0.05, { x: originalX + 5 })
                .to(0.05, { x: originalX })
                .call(resolve)
                .start();
        });
    };
    TileView.prototype.setHighlight = function (active) {
        if (active) {
            this.node.color = cc.color(255, 255, 100);
            cc.tween(this.node)
                .repeatForever(cc.tween().to(0.4, { scale: 1.15 }).to(0.4, { scale: 1.0 }))
                .start();
        }
        else {
            cc.Tween.stopAllByTarget(this.node);
            this.node.color = cc.color(255, 255, 255);
            this.node.scale = 1;
        }
    };
    TileView.prototype.setSuperStyle = function (superType) {
        var _a;
        this.node.color = cc.color(255, 215, 0);
        var indexMap = (_a = {},
            _a[TileModel_1.SuperTileType.Row] = 0,
            _a[TileModel_1.SuperTileType.Col] = 1,
            _a[TileModel_1.SuperTileType.Radius] = 2,
            _a[TileModel_1.SuperTileType.All] = 3,
            _a);
        var idx = indexMap[superType];
        if (idx !== undefined && this.superFrames[idx] && this.sprite) {
            this.sprite.spriteFrame = this.superFrames[idx];
        }
    };
    TileView.prototype.playSuperSpawnAnimation = function () {
        var _this = this;
        this.node.scale = 0;
        return new Promise(function (resolve) {
            cc.tween(_this.node)
                .to(0.2, { scale: 1.3 }, { easing: "backOut" })
                .to(0.1, { scale: 1.0 })
                .to(0.1, { scale: 1.1 })
                .to(0.1, { scale: 1.0 })
                .call(resolve)
                .start();
        });
    };
    TileView.prototype.playSuperActivationAnimation = function () {
        var _this = this;
        return new Promise(function (resolve) {
            cc.tween(_this.node)
                .to(0.1, { scale: 1.4, opacity: 255 })
                .to(0.2, { scale: 0, opacity: 0 })
                .call(resolve)
                .start();
        });
    };
    TileView.prototype.onDestroy = function () {
        this.node.off(cc.Node.EventType.TOUCH_END, this._handleClick, this);
    };
    __decorate([
        property({ type: [ColorEntry] })
    ], TileView.prototype, "colorMap", void 0);
    __decorate([
        property({ type: [cc.SpriteFrame] })
    ], TileView.prototype, "superFrames", void 0);
    TileView = __decorate([
        ccclass
    ], TileView);
    return TileView;
}(cc.Component));
exports.default = TileView;

cc._RF.pop();