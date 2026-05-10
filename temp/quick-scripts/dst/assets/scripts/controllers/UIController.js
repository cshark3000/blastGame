
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/controllers/UIController.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL2NvbnRyb2xsZXJzL1VJQ29udHJvbGxlci50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBTSxJQUFBLEtBQXdCLEVBQUUsQ0FBQyxVQUFVLEVBQW5DLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBa0IsQ0FBQztBQUM1QyxpREFBd0U7QUFHeEU7SUFBMEMsZ0NBQVk7SUFBdEQ7O0lBd0dBLENBQUM7SUE1RUMsNkJBQU0sR0FBTjtRQUNFLElBQUksQ0FBQyxVQUFVLEVBQUUsQ0FBQztRQUNsQixJQUFJLENBQUMscUJBQXFCLEVBQUUsQ0FBQztJQUMvQixDQUFDO0lBRU8sNENBQXFCLEdBQTdCO1FBQ0UsSUFBSSxJQUFJLENBQUMsVUFBVSxFQUFFO1lBQ25CLElBQUksQ0FBQyxVQUFVLENBQUMsZUFBZSxHQUFHLEVBQUUsQ0FBQyxLQUFLLENBQUMsZUFBZSxDQUFDLE1BQU0sQ0FBQztZQUNsRSxJQUFJLENBQUMsVUFBVSxDQUFDLGFBQWEsR0FBRyxFQUFFLENBQUMsS0FBSyxDQUFDLGFBQWEsQ0FBQyxNQUFNLENBQUM7U0FDL0Q7UUFDRCxJQUFJLElBQUksQ0FBQyxVQUFVLEVBQUU7WUFDbkIsSUFBSSxDQUFDLFVBQVUsQ0FBQyxlQUFlLEdBQUcsRUFBRSxDQUFDLEtBQUssQ0FBQyxlQUFlLENBQUMsTUFBTSxDQUFDO1lBQ2xFLElBQUksQ0FBQyxVQUFVLENBQUMsYUFBYSxHQUFHLEVBQUUsQ0FBQyxLQUFLLENBQUMsYUFBYSxDQUFDLE1BQU0sQ0FBQztTQUMvRDtRQUNELElBQUksSUFBSSxDQUFDLFdBQVcsRUFBRTtZQUNwQixJQUFJLENBQUMsV0FBVyxDQUFDLGVBQWUsR0FBRyxFQUFFLENBQUMsS0FBSyxDQUFDLGVBQWUsQ0FBQyxNQUFNLENBQUM7WUFDbkUsSUFBSSxDQUFDLFdBQVcsQ0FBQyxhQUFhLEdBQUcsRUFBRSxDQUFDLEtBQUssQ0FBQyxhQUFhLENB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c3QgeyBjY2NsYXNzLCBwcm9wZXJ0eSB9ID0gY2MuX2RlY29yYXRvcjtcbmltcG9ydCB7IEdhbWVNb2RlbCwgR2FtZVN0YXRlLCBCb29zdGVyVHlwZSB9IGZyb20gXCIuLi9tb2RlbHMvR2FtZU1vZGVsXCI7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBVSUNvbnRyb2xsZXIgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gIHNjb3JlTGFiZWw6IGNjLkxhYmVsO1xuXG4gIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgbW92ZXNMYWJlbDogY2MuTGFiZWw7XG5cbiAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICB0YXJnZXRMYWJlbDogY2MuTGFiZWw7XG5cbiAgQHByb3BlcnR5KGNjLk5vZGUpXG4gIHdpblBvcHVwOiBjYy5Ob2RlO1xuXG4gIEBwcm9wZXJ0eShjYy5Ob2RlKVxuICBsb3NlUG9wdXA6IGNjLk5vZGU7XG5cbiAgQHByb3BlcnR5KGNjLk5vZGUpXG4gIGJvbWJCdXR0b246IGNjLk5vZGU7XG5cbiAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICBib21iQ291bnRMYWJlbDogY2MuTGFiZWw7XG5cbiAgQHByb3BlcnR5KGNjLk5vZGUpXG4gIHRlbGVwb3J0QnV0dG9uOiBjYy5Ob2RlO1xuXG4gIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgdGVsZXBvcnRDb3VudExhYmVsOiBjYy5MYWJlbDtcblxuICBvbkxvYWQoKSB7XG4gICAgdGhpcy5oaWRlUG9wdXBzKCk7XG4gICAgdGhpcy5fZW5zdXJlTGFiZWxBbGlnbm1lbnQoKTtcbiAgfVxuXG4gIHByaXZhdGUgX2Vuc3VyZUxhYmVsQWxpZ25tZW50KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLm1vdmVzTGFiZWwpIHtcbiAgICAgIHRoaXMubW92ZXNMYWJlbC5ob3Jpem9udGFsQWxpZ24gPSBjYy5MYWJlbC5Ib3Jpem9udGFsQWxpZ24uQ0VOVEVSO1xuICAgICAgdGhpcy5tb3Zlc0xhYmVsLnZlcnRpY2FsQWxpZ24gPSBjYy5MYWJlbC5WZXJ0aWNhbEFsaWduLkNFTlRFUjtcbiAgICB9XG4gICAgaWYgKHRoaXMuc2NvcmVMYWJlbCkge1xuICAgICAgdGhpcy5zY29yZUxhYmVsLmhvcml6b250YWxBbGlnbiA9IGNjLkxhYmVsLkhvcml6b250YWxBbGlnbi5DRU5URVI7XG4gICAgICB0aGlzLnNjb3JlTGFiZWwudmVydGljYWxBbGlnbiA9IGNjLkxhYmVsLlZlcnRpY2FsQWxpZ24uQ0VOVEVSO1xuICAgIH1cbiAgICBpZiAodGhpcy50YXJnZXRMYWJlbCkge1xuICAgICAgdGhpcy50YXJnZXRMYWJlbC5ob3Jpem9udGFsQWxpZ24gPSBjYy5MYWJlbC5Ib3Jpem9udGFsQWxpZ24uQ0VOVEVSO1xuICAgICAgdGhpcy50YXJnZXRMYWJlbC52ZXJ0aWNhbEFsaWduID0gY2MuTGFiZWwuVmVydGljYWxBbGlnbi5DRU5URVI7XG4gICAgfVxuICB9XG5cbiAgdXBkYXRlVUkobW9kZWw6IEdhbWVNb2RlbCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjb3JlTGFiZWwpIHRoaXMuc2NvcmVMYWJlbC5zdHJpbmcgPSBTdHJpbmcobW9kZWwuc2NvcmUpO1xuICAgIGlmICh0aGlzLm1vdmVzTGFiZWwpIHRoaXMubW92ZXNMYWJlbC5zdHJpbmcgPSBTdHJpbmcobW9kZWwubW92ZXNMZWZ0KTtcbiAgICBpZiAodGhpcy50YXJnZXRMYWJlbClcbiAgICAgIHRoaXMudGFyZ2V0TGFiZWwuc3RyaW5nID0gXCIvIFwiICsgU3RyaW5nKG1vZGVsLmNvbmZpZy50YXJnZXRTY29yZSk7XG4gICAgdGhpcy51cGRhdGVCb29zdGVyQnV0dG9ucyhtb2RlbCk7XG4gIH1cblxuICB1cGRhdGVCb29zdGVyQnV0dG9ucyhtb2RlbDogR2FtZU1vZGVsKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuYm9tYkNvdW50TGFiZWwpIHtcbiAgICAgIHRoaXMuYm9tYkNvdW50TGFiZWwuc3RyaW5nID0gU3RyaW5nKG1vZGVsLmJvbWJDb3VudCk7XG4gICAgfVxuICAgIGlmICh0aGlzLmJvbWJCdXR0b24pIHtcbiAgICAgIGNvbnN0IGlzQWN0aXZlID0gbW9kZWwuYWN0aXZlQm9vc3RlciA9PT0gQm9vc3RlclR5cGUuQm9tYjtcbiAgICAgIGNvbnN0IGlzRGlzYWJsZWQgPSBtb2RlbC5ib21iQ291bnQgPD0gMDtcbiAgICAgIHRoaXMuYm9tYkJ1dHRvbi5vcGFjaXR5ID0gaXNEaXNhYmxlZCA/IDgwIDogMjU1O1xuICAgICAgdGhpcy5ib21iQnV0dG9uLnNjYWxlID0gaXNBY3RpdmUgPyAxLjEgOiAxO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnRlbGVwb3J0Q291bnRMYWJlbCkge1xuICAgICAgdGhpcy50ZWxlcG9ydENvdW50TGFiZWwuc3RyaW5nID0gU3RyaW5nKG1vZGVsLnRlbGVwb3J0Q291bnQpO1xuICAgIH1cbiAgICBpZiAodGhpcy50ZWxlcG9ydEJ1dHRvbikge1xuICAgICAgY29uc3QgaXNBY3RpdmUgPSBtb2RlbC5hY3RpdmVCb29zdGVyID09PSBCb29zdGVyVHlwZS5UZWxlcG9ydDtcbiAgICAgIGNvbnN0IGlzRGlzYWJsZWQgPSBtb2RlbC50ZWxlcG9ydENvdW50IDw9IDA7XG4gICAgICB0aGlzLnRlbGVwb3J0QnV0dG9uLm9wYWNpdHkgPSBpc0Rpc2FibGVkID8gODAgOiAyNTU7XG4gICAgICB0aGlzLnRlbGVwb3J0QnV0dG9uLnNjYWxlID0gaXNBY3RpdmUgPyAxLjEgOiAxO1xuICAgIH1cbiAgfVxuXG4gIHNob3dSZXN1bHQoc3RhdGU6IEdhbWVTdGF0ZSk6IFByb21pc2U8dm9pZD4ge1xuICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4ge1xuICAgICAgY29uc3QgcG9wdXAgPSBzdGF0ZSA9PT0gR2FtZVN0YXRlLldpbiA/IHRoaXMud2luUG9wdXAgOiB0aGlzLmxvc2VQb3B1cDtcbiAgICAgIGlmICghcG9wdXApIHtcbiAgICAgICAgcmVzb2x2ZSgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIHRoaXMuaGlkZVBvcHVwcygpO1xuXG4gICAgICBwb3B1cC5hY3RpdmUgPSB0cnVlO1xuICAgICAgcG9wdXAuc2NhbGUgPSAwO1xuICAgICAgcG9wdXAub3BhY2l0eSA9IDA7XG5cbiAgICAgIGNjLnR3ZWVuKHBvcHVwKVxuICAgICAgICAudG8oMC4zLCB7IHNjYWxlOiAxLCBvcGFjaXR5OiAyNTUgfSwgeyBlYXNpbmc6IFwiYmFja091dFwiIH0pXG4gICAgICAgIC5kZWxheSgwLjEpXG4gICAgICAgIC5jYWxsKHJlc29sdmUpXG4gICAgICAgIC5zdGFydCgpO1xuICAgIH0pO1xuICB9XG5cbiAgaGlkZVBvcHVwcygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy53aW5Qb3B1cCkgdGhpcy53aW5Qb3B1cC5hY3RpdmUgPSBmYWxzZTtcbiAgICBpZiAodGhpcy5sb3NlUG9wdXApIHRoaXMubG9zZVBvcHVwLmFjdGl2ZSA9IGZhbHNlO1xuICB9XG59XG4iXX0=