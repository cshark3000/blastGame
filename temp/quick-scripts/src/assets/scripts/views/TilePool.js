"use strict";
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