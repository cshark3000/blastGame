
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/views/TilePool.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '87dd6bJ9apPXKH+82IXEJX4', 'TilePool');
// scripts/views/TilePool.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var TileView_1 = require("./TileView");
var TilePool = /** @class */ (function () {
    function TilePool(prefab, parent) {
        this._pool = [];
        this._prefab = prefab;
        this._parent = parent;
    }
    TilePool.prototype.get = function () {
        if (this._pool.length > 0) {
            var view = this._pool.pop();
            view.node.active = true;
            return view;
        }
        var node = cc.instantiate(this._prefab);
        this._parent.addChild(node);
        return node.getComponent(TileView_1.default);
    };
    TilePool.prototype.put = function (view) {
        view.node.active = false;
        this._pool.push(view);
    };
    return TilePool;
}());
exports.default = TilePool;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL3ZpZXdzL1RpbGVQb29sLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsdUNBQWtDO0FBRWxDO0lBS0Usa0JBQVksTUFBaUIsRUFBRSxNQUFlO1FBSnRDLFVBQUssR0FBZSxFQUFFLENBQUM7UUFLN0IsSUFBSSxDQUFDLE9BQU8sR0FBRyxNQUFNLENBQUM7UUFDdEIsSUFBSSxDQUFDLE9BQU8sR0FBRyxNQUFNLENBQUM7SUFDeEIsQ0FBQztJQUVELHNCQUFHLEdBQUg7UUFDRSxJQUFJLElBQUksQ0FBQyxLQUFLLENBQUMsTUFBTSxHQUFHLENBQUMsRUFBRTtZQUN6QixJQUFNLElBQUksR0FBRyxJQUFJLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRyxDQUFDO1lBQy9CLElBQUksQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFHLElBQUksQ0FBQztZQUN4QixPQUFPLElBQUksQ0FBQztTQUNiO1FBQ0QsSUFBTSxJQUFJLEdBQUcsRUFBRSxDQUFDLFdBQVcsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLENBQUM7UUFDMUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLENBQUM7UUFDNUIsT0FBTyxJQUFJLENBQUMsWUFBWSxDQUFDLGtCQUFRLENBQUUsQ0FBQztJQUN0QyxDQUFDO0lBRUQsc0JBQUcsR0FBSCxVQUFJLElBQWM7UUFDaEIsSUFBSSxDQUFDLElBQUksQ0FBQyxNQUFNLEdBQUcsS0FBSyxDQUFDO1FBQ3pCLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLElBQUksQ0FBQyxDQUFDO0lBQ3hCLENBQUM7SUFDSCxlQUFDO0FBQUQsQ0F6QkEsQUF5QkMsSUFBQSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBUaWxlVmlldyBmcm9tIFwiLi9UaWxlVmlld1wiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBUaWxlUG9vbCB7XG4gIHByaXZhdGUgX3Bvb2w6IFRpbGVWaWV3W10gPSBbXTtcbiAgcHJpdmF0ZSBfcHJlZmFiOiBjYy5QcmVmYWI7XG4gIHByaXZhdGUgX3BhcmVudDogY2MuTm9kZTtcblxuICBjb25zdHJ1Y3RvcihwcmVmYWI6IGNjLlByZWZhYiwgcGFyZW50OiBjYy5Ob2RlKSB7XG4gICAgdGhpcy5fcHJlZmFiID0gcHJlZmFiO1xuICAgIHRoaXMuX3BhcmVudCA9IHBhcmVudDtcbiAgfVxuXG4gIGdldCgpOiBUaWxlVmlldyB7XG4gICAgaWYgKHRoaXMuX3Bvb2wubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3QgdmlldyA9IHRoaXMuX3Bvb2wucG9wKCkhO1xuICAgICAgdmlldy5ub2RlLmFjdGl2ZSA9IHRydWU7XG4gICAgICByZXR1cm4gdmlldztcbiAgICB9XG4gICAgY29uc3Qgbm9kZSA9IGNjLmluc3RhbnRpYXRlKHRoaXMuX3ByZWZhYik7XG4gICAgdGhpcy5fcGFyZW50LmFkZENoaWxkKG5vZGUpO1xuICAgIHJldHVybiBub2RlLmdldENvbXBvbmVudChUaWxlVmlldykhO1xuICB9XG5cbiAgcHV0KHZpZXc6IFRpbGVWaWV3KTogdm9pZCB7XG4gICAgdmlldy5ub2RlLmFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuX3Bvb2wucHVzaCh2aWV3KTtcbiAgfVxufVxuIl19