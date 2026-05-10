
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/views/TileView.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL3ZpZXdzL1RpbGVWaWV3LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFNLElBQUEsS0FBd0IsRUFBRSxDQUFDLFVBQVUsRUFBbkMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFrQixDQUFDO0FBQzVDLGlEQUErRDtBQUcvRDtJQUFBO1FBRUUsVUFBSyxHQUFXLEVBQUUsQ0FBQztJQUlyQixDQUFDO0lBSkM7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsTUFBTSxFQUFFLENBQUM7NkNBQ1I7SUFHbkI7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLFdBQVcsQ0FBQzs2Q0FDSDtJQUxsQixVQUFVO1FBRGYsT0FBTyxDQUFDLFlBQVksQ0FBQztPQUNoQixVQUFVLENBTWY7SUFBRCxpQkFBQztDQU5ELEFBTUMsSUFBQTtBQUdEO0lBQXNDLDRCQUFZO0lBQWxEO1FBQUEscUVBc0lDO1FBcElDLGNBQVEsR0FBaUIsRUFBRSxDQUFDO1FBRzVCLGlCQUFXLEdBQXFCLEVBQUUsQ0FBQzs7SUFpSXJDLENBQUM7SUEzSEMsc0JBQVksNEJBQU07YUFBbEI7WUFDRSxJQUFJLENBQUMsSUFBSSxDQUFDLE9BQU8sRUFBRTtnQkFDakIsSUFBSSxDQUFDLE9BQU8sR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQzthQUM3QztZQUNELE9BQU8sSUFBSSxDQUFDLE9BQU8sQ0FBQztRQUN0QixDQUFDOzs7T0FBQTtJQUVELHlCQUFNLEdBQU47UUFDRSxJQUFJLENBQUMsTUFBTSxDQUFDO1FBQ1osSUFBSSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsU0FBUyxFQUFFLElBQUksQ0FBQyxZQUFZLEVBQUUsSUFBSSxDQUFDLENBQUM7SUFDckUsQ0FBQztJQUVELHVCQUFJLEdBQUosVUFBSyxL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VUFBQyxPQUFPO1lBQ3pCLEVBQUUsQ0FBQyxLQUFLLENBQUMsS0FBSSxDQUFDLElBQUksQ0FBQztpQkFDaEIsRUFBRSxDQUFDLEdBQUcsRUFBRSxFQUFFLEtBQUssRUFBRSxHQUFHLEVBQUUsT0FBTyxFQUFFLEdBQUcsRUFBRSxDQUFDO2lCQUNyQyxFQUFFLENBQUMsR0FBRyxFQUFFLEVBQUUsS0FBSyxFQUFFLENBQUMsRUFBRSxPQUFPLEVBQUUsQ0FBQyxFQUFFLENBQUM7aUJBQ2pDLElBQUksQ0FBQyxPQUFPLENBQUM7aUJBQ2IsS0FBSyxFQUFFLENBQUM7UUFDYixDQUFDLENBQUMsQ0FBQztJQUNMLENBQUM7SUFFRCw0QkFBUyxHQUFUO1FBQ0UsSUFBSSxDQUFDLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsU0FBUyxFQUFFLElBQUksQ0FBQyxZQUFZLEVBQUUsSUFBSSxDQUFDLENBQUM7SUFDdEUsQ0FBQztJQW5JRDtRQURDLFFBQVEsQ0FBQyxFQUFFLElBQUksRUFBRSxDQUFDLFVBQVUsQ0FBQyxFQUFFLENBQUM7OENBQ0w7SUFHNUI7UUFEQyxRQUFRLENBQUMsRUFBRSxJQUFJLEVBQUUsQ0FBQyxFQUFFLENBQUMsV0FBVyxDQUFDLEVBQUUsQ0FBQztpREFDRjtJQUxoQixRQUFRO1FBRDVCLE9BQU87T0FDYSxRQUFRLENBc0k1QjtJQUFELGVBQUM7Q0F0SUQsQUFzSUMsQ0F0SXFDLEVBQUUsQ0FBQyxTQUFTLEdBc0lqRDtrQkF0SW9CLFFBQVEiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCB7IGNjY2xhc3MsIHByb3BlcnR5IH0gPSBjYy5fZGVjb3JhdG9yO1xuaW1wb3J0IHsgVGlsZU1vZGVsLCBTdXBlclRpbGVUeXBlIH0gZnJvbSBcIi4uL21vZGVscy9UaWxlTW9kZWxcIjtcblxuQGNjY2xhc3MoXCJDb2xvckVudHJ5XCIpXG5jbGFzcyBDb2xvckVudHJ5IHtcbiAgQHByb3BlcnR5KHsgdHlwZTogU3RyaW5nIH0pXG4gIGNvbG9yOiBTdHJpbmcgPSBcIlwiO1xuXG4gIEBwcm9wZXJ0eShjYy5TcHJpdGVGcmFtZSlcbiAgZnJhbWU6IGNjLlNwcml0ZUZyYW1lO1xufVxuXG5AY2NjbGFzc1xuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVGlsZVZpZXcgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuICBAcHJvcGVydHkoeyB0eXBlOiBbQ29sb3JFbnRyeV0gfSlcbiAgY29sb3JNYXA6IENvbG9yRW50cnlbXSA9IFtdO1xuXG4gIEBwcm9wZXJ0eSh7IHR5cGU6IFtjYy5TcHJpdGVGcmFtZV0gfSlcbiAgc3VwZXJGcmFtZXM6IGNjLlNwcml0ZUZyYW1lW10gPSBbXTtcblxuICBwcml2YXRlIF9tb2RlbDogVGlsZU1vZGVsO1xuICBwcml2YXRlIF9zcHJpdGU6IGNjLlNwcml0ZTtcbiAgcHJpdmF0ZSBfb25DbGljazogKHJvdzogbnVtYmVyLCBjb2w6IG51bWJlcikgPT4gdm9pZDtcblxuICBwcml2YXRlIGdldCBzcHJpdGUoKTogY2MuU3ByaXRlIHtcbiAgICBpZiAoIXRoaXMuX3Nwcml0ZSkge1xuICAgICAgdGhpcy5fc3ByaXRlID0gdGhpcy5nZXRDb21wb25lbnQoY2MuU3ByaXRlKTtcbiAgICB9XG4gICAgcmV0dXJuIHRoaXMuX3Nwcml0ZTtcbiAgfVxuXG4gIG9uTG9hZCgpIHtcbiAgICB0aGlzLnNwcml0ZTtcbiAgICB0aGlzLm5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCB0aGlzLl9oYW5kbGVDbGljaywgdGhpcyk7XG4gIH1cblxuICBpbml0KG1vZGVsOiBUaWxlTW9kZWwsIG9uQ2xpY2s6IChyOiBudW1iZXIsIGM6IG51bWJlcikgPT4gdm9pZCwgc2l6ZT86IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuX21vZGVsID0gbW9kZWw7XG4gICAgdGhpcy5fb25DbGljayA9IG9uQ2xpY2s7XG4gICAgdGhpcy5ub2RlLm9wYWNpdHkgPSAyNTU7XG4gICAgdGhpcy5ub2RlLnNjYWxlID0gMTtcbiAgICB0aGlzLm5vZGUuY29sb3IgPSBjYy5jb2xvcigyNTUsIDI1NSwgMjU1KTtcblxuICAgIGlmIChzaXplICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIHRoaXMubm9kZS53aWR0aCA9IHNpemU7XG4gICAgICB0aGlzLm5vZGUuaGVpZ2h0ID0gc2l6ZTtcbiAgICB9XG5cbiAgICBjb25zdCBlbnRyeSA9IHRoaXMuY29sb3JNYXAuZmluZCgoZSkgPT4gZS5jb2xvciA9PT0gbW9kZWwuY29sb3IpO1xuICAgIGlmIChlbnRyeSAmJiB0aGlzLnNwcml0ZSkgdGhpcy5zcHJpdGUuc3ByaXRlRnJhbWUgPSBlbnRyeS5mcmFtZTtcbiAgfVxuXG4gIHByaXZhdGUgX2hhbmRsZUNsaWNrKCk6IHZvaWQge1xuICAgIHRoaXMuX29uQ2xpY2sodGhpcy5fbW9kZWwucm93LCB0aGlzLl9tb2RlbC5jb2wpO1xuICB9XG5cbiAgcGxheUJ1cm5BbmltYXRpb24oKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB7XG4gICAgICBjYy50d2Vlbih0aGlzLm5vZGUpXG4gICAgICAgIC50bygwLjEsIHsgc2NhbGU6IDEuMiB9KVxuICAgICAgICAudG8oMC4yLCB7IHNjYWxlOiAwLCBvcGFjaXR5OiAwIH0pXG4gICAgICAgIC5jYWxsKHJlc29sdmUpXG4gICAgICAgIC5zdGFydCgpO1xuICAgIH0pO1xuICB9XG5cbiAgcGxheVNwYXduQW5pbWF0aW9uKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRoaXMubm9kZS5zY2FsZSA9IDA7XG4gICAgdGhpcy5ub2RlLm9wYWNpdHkgPSAwO1xuICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuICAgICAgY2MudHdlZW4odGhpcy5ub2RlKVxuICAgICAgICAudG8oMC4xLCB7IHNjYWxlOiAxLCBvcGFjaXR5OiAyNTUgfSwgeyBlYXNpbmc6IFwiYmFja091dFwiIH0pXG4gICAgICAgIC5jYWxsKHJlc29sdmUpXG4gICAgICAgIC5zdGFydCgpO1xuICAgIH0pO1xuICB9XG5cbiAgcGxheVNoYWtlQW5pbWF0aW9uKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IG9yaWdpbmFsWCA9IHRoaXMubm9kZS54O1xuICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuICAgICAgY2MudHdlZW4odGhpcy5ub2RlKVxuICAgICAgICAudG8oMC4wNSwgeyB4OiBvcmlnaW5hbFggKyA4IH0pXG4gICAgICAgIC50bygwLjA1LCB7IHg6IG9yaWdpbmFsWCAtIDggfSlcbiAgICAgICAgLnRvKDAuMDUsIHsgeDogb3JpZ2luYWxYICsgNSB9KVxuICAgICAgICAudG8oMC4wNSwgeyB4OiBvcmlnaW5hbFggfSlcbiAgICAgICAgLmNhbGwocmVzb2x2ZSlcbiAgICAgICAgLnN0YXJ0KCk7XG4gICAgfSk7XG4gIH1cblxuICBzZXRIaWdobGlnaHQoYWN0aXZlOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKGFjdGl2ZSkge1xuICAgICAgdGhpcy5ub2RlLmNvbG9yID0gY2MuY29sb3IoMjU1LCAyNTUsIDEwMCk7XG4gICAgICBjYy50d2Vlbih0aGlzLm5vZGUpXG4gICAgICAgIC5yZXBlYXRGb3JldmVyKFxuICAgICAgICAgIGNjLnR3ZWVuKCkudG8oMC40LCB7IHNjYWxlOiAxLjE1IH0pLnRvKDAuNCwgeyBzY2FsZTogMS4wIH0pLFxuICAgICAgICApXG4gICAgICAgIC5zdGFydCgpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjYy5Ud2Vlbi5zdG9wQWxsQnlUYXJnZXQodGhpcy5ub2RlKTtcbiAgICAgIHRoaXMubm9kZS5jb2xvciA9IGNjLmNvbG9yKDI1NSwgMjU1LCAyNTUpO1xuICAgICAgdGhpcy5ub2RlLnNjYWxlID0gMTtcbiAgICB9XG4gIH1cblxuICBzZXRTdXBlclN0eWxlKHN1cGVyVHlwZTogU3VwZXJUaWxlVHlwZSk6IHZvaWQge1xuICAgIHRoaXMubm9kZS5jb2xvciA9IGNjLmNvbG9yKDI1NSwgMjE1LCAwKTtcblxuICAgIGNvbnN0IGluZGV4TWFwOiBQYXJ0aWFsPFJlY29yZDxTdXBlclRpbGVUeXBlLCBudW1iZXI+PiA9IHtcbiAgICAgIFtTdXBlclRpbGVUeXBlLlJvd106IDAsXG4gICAgICBbU3VwZXJUaWxlVHlwZS5Db2xdOiAxLFxuICAgICAgW1N1cGVyVGlsZVR5cGUuUmFkaXVzXTogMixcbiAgICAgIFtTdXBlclRpbGVUeXBlLkFsbF06IDMsXG4gICAgfTtcblxuICAgIGNvbnN0IGlkeCA9IGluZGV4TWFwW3N1cGVyVHlwZV07XG4gICAgaWYgKGlkeCAhPT0gdW5kZWZpbmVkICYmIHRoaXMuc3VwZXJGcmFtZXNbaWR4XSAmJiB0aGlzLnNwcml0ZSkge1xuICAgICAgdGhpcy5zcHJpdGUuc3ByaXRlRnJhbWUgPSB0aGlzLnN1cGVyRnJhbWVzW2lkeF07XG4gICAgfVxuICB9XG5cbiAgcGxheVN1cGVyU3Bhd25BbmltYXRpb24oKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5ub2RlLnNjYWxlID0gMDtcbiAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHtcbiAgICAgIGNjLnR3ZWVuKHRoaXMubm9kZSlcbiAgICAgICAgLnRvKDAuMiwgeyBzY2FsZTogMS4zIH0sIHsgZWFzaW5nOiBcImJhY2tPdXRcIiB9KVxuICAgICAgICAudG8oMC4xLCB7IHNjYWxlOiAxLjAgfSlcbiAgICAgICAgLnRvKDAuMSwgeyBzY2FsZTogMS4xIH0pXG4gICAgICAgIC50bygwLjEsIHsgc2NhbGU6IDEuMCB9KVxuICAgICAgICAuY2FsbChyZXNvbHZlKVxuICAgICAgICAuc3RhcnQoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHBsYXlTdXBlckFjdGl2YXRpb25BbmltYXRpb24oKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB7XG4gICAgICBjYy50d2Vlbih0aGlzLm5vZGUpXG4gICAgICAgIC50bygwLjEsIHsgc2NhbGU6IDEuNCwgb3BhY2l0eTogMjU1IH0pXG4gICAgICAgIC50bygwLjIsIHsgc2NhbGU6IDAsIG9wYWNpdHk6IDAgfSlcbiAgICAgICAgLmNhbGwocmVzb2x2ZSlcbiAgICAgICAgLnN0YXJ0KCk7XG4gICAgfSk7XG4gIH1cblxuICBvbkRlc3Ryb3koKSB7XG4gICAgdGhpcy5ub2RlLm9mZihjYy5Ob2RlLkV2ZW50VHlwZS5UT1VDSF9FTkQsIHRoaXMuX2hhbmRsZUNsaWNrLCB0aGlzKTtcbiAgfVxufVxuIl19