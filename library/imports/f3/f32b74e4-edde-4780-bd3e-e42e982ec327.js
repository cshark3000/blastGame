"use strict";
cc._RF.push(module, 'f32b7Tk7d5HgL0+5C6YLsMn', 'UIController');
// scripts/controllers/UIController.ts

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
var GameModel_1 = require("../models/GameModel");
var UIController = /** @class */ (function (_super) {
    __extends(UIController, _super);
    function UIController() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    UIController.prototype.onLoad = function () {
        this.hidePopups();
        this._ensureLabelAlignment();
    };
    UIController.prototype._ensureLabelAlignment = function () {
        if (this.movesLabel) {
            this.movesLabel.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
            this.movesLabel.verticalAlign = cc.Label.VerticalAlign.CENTER;
        }
        if (this.scoreLabel) {
            this.scoreLabel.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
            this.scoreLabel.verticalAlign = cc.Label.VerticalAlign.CENTER;
        }
        if (this.targetLabel) {
            this.targetLabel.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
            this.targetLabel.verticalAlign = cc.Label.VerticalAlign.CENTER;
        }
    };
    UIController.prototype.updateUI = function (model) {
        if (this.scoreLabel)
            this.scoreLabel.string = String(model.score);
        if (this.movesLabel)
            this.movesLabel.string = String(model.movesLeft);
        if (this.targetLabel)
            this.targetLabel.string = "/ " + String(model.config.targetScore);
        this.updateBoosterButtons(model);
    };
    UIController.prototype.updateBoosterButtons = function (model) {
        if (this.bombCountLabel) {
            this.bombCountLabel.string = String(model.bombCount);
        }
        if (this.bombButton) {
            var isActive = model.activeBooster === GameModel_1.BoosterType.Bomb;
            var isDisabled = model.bombCount <= 0;
            this.bombButton.opacity = isDisabled ? 80 : 255;
            this.bombButton.scale = isActive ? 1.1 : 1;
        }
        if (this.teleportCountLabel) {
            this.teleportCountLabel.string = String(model.teleportCount);
        }
        if (this.teleportButton) {
            var isActive = model.activeBooster === GameModel_1.BoosterType.Teleport;
            var isDisabled = model.teleportCount <= 0;
            this.teleportButton.opacity = isDisabled ? 80 : 255;
            this.teleportButton.scale = isActive ? 1.1 : 1;
        }
    };
    UIController.prototype.showResult = function (state) {
        var _this = this;
        return new Promise(function (resolve) {
            var popup = state === GameModel_1.GameState.Win ? _this.winPopup : _this.losePopup;
            if (!popup) {
                resolve();
                return;
            }
            _this.hidePopups();
            popup.active = true;
            popup.scale = 0;
            popup.opacity = 0;
            cc.tween(popup)
                .to(0.3, { scale: 1, opacity: 255 }, { easing: "backOut" })
                .delay(0.1)
                .call(resolve)
                .start();
        });
    };
    UIController.prototype.hidePopups = function () {
        if (this.winPopup)
            this.winPopup.active = false;
        if (this.losePopup)
            this.losePopup.active = false;
    };
    __decorate([
        property(cc.Label)
    ], UIController.prototype, "scoreLabel", void 0);
    __decorate([
        property(cc.Label)
    ], UIController.prototype, "movesLabel", void 0);
    __decorate([
        property(cc.Label)
    ], UIController.prototype, "targetLabel", void 0);
    __decorate([
        property(cc.Node)
    ], UIController.prototype, "winPopup", void 0);
    __decorate([
        property(cc.Node)
    ], UIController.prototype, "losePopup", void 0);
    __decorate([
        property(cc.Node)
    ], UIController.prototype, "bombButton", void 0);
    __decorate([
        property(cc.Label)
    ], UIController.prototype, "bombCountLabel", void 0);
    __decorate([
        property(cc.Node)
    ], UIController.prototype, "teleportButton", void 0);
    __decorate([
        property(cc.Label)
    ], UIController.prototype, "teleportCountLabel", void 0);
    UIController = __decorate([
        ccclass
    ], UIController);
    return UIController;
}(cc.Component));
exports.default = UIController;

cc._RF.pop();