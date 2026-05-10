"use strict";
cc._RF.push(module, '556f75C6qNPT741vErr+wSb', 'TileModel');
// scripts/models/TileModel.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TileModel = exports.SuperTileType = exports.TileType = exports.TileColor = void 0;
var TileColor;
(function (TileColor) {
    TileColor["Red"] = "red";
    TileColor["Blue"] = "blue";
    TileColor["Green"] = "green";
    TileColor["Yellow"] = "yellow";
    TileColor["Purple"] = "purple";
})(TileColor = exports.TileColor || (exports.TileColor = {}));
var TileType;
(function (TileType) {
    TileType["Normal"] = "normal";
    TileType["Super"] = "super";
})(TileType = exports.TileType || (exports.TileType = {}));
var SuperTileType;
(function (SuperTileType) {
    SuperTileType["None"] = "none";
    SuperTileType["Row"] = "row";
    SuperTileType["Col"] = "col";
    SuperTileType["Radius"] = "radius";
    SuperTileType["All"] = "all";
})(SuperTileType = exports.SuperTileType || (exports.SuperTileType = {}));
var TileModel = /** @class */ (function () {
    function TileModel(color, row, col, type, superType) {
        if (type === void 0) { type = TileType.Normal; }
        if (superType === void 0) { superType = SuperTileType.None; }
        this.color = color;
        this.type = type;
        this.superType = superType;
        this.row = row;
        this.col = col;
    }
    return TileModel;
}());
exports.TileModel = TileModel;

cc._RF.pop();