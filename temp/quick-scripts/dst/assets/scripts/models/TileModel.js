
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/models/TileModel.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL21vZGVscy9UaWxlTW9kZWwudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsSUFBWSxTQU1YO0FBTkQsV0FBWSxTQUFTO0lBQ25CLHdCQUFXLENBQUE7SUFDWCwwQkFBYSxDQUFBO0lBQ2IsNEJBQWUsQ0FBQTtJQUNmLDhCQUFpQixDQUFBO0lBQ2pCLDhCQUFpQixDQUFBO0FBQ25CLENBQUMsRUFOVyxTQUFTLEdBQVQsaUJBQVMsS0FBVCxpQkFBUyxRQU1wQjtBQUVELElBQVksUUFHWDtBQUhELFdBQVksUUFBUTtJQUNsQiw2QkFBaUIsQ0FBQTtJQUNqQiwyQkFBZSxDQUFBO0FBQ2pCLENBQUMsRUFIVyxRQUFRLEdBQVIsZ0JBQVEsS0FBUixnQkFBUSxRQUduQjtBQUVELElBQVksYUFNWDtBQU5ELFdBQVksYUFBYTtJQUN2Qiw4QkFBYSxDQUFBO0lBQ2IsNEJBQVcsQ0FBQTtJQUNYLDRCQUFXLENBQUE7SUFDWCxrQ0FBaUIsQ0FBQTtJQUNqQiw0QkFBVyxDQUFBO0FBQ2IsQ0FBQyxFQU5XLGFBQWEsR0FBYixxQkFBYSxLQUFiLHFCQUFhLFFBTXhCO0FBRUQ7SUFPRSxtQkFDRSxLQUFnQixFQUNoQixHQUFXLEVBQ1gsR0FBVyxFQUNYLElBQXNCLEVBQ3RCLFNBQTZDO1FBRDdDLHFCQUFBLEVBQUEsT0FBTyxRQUFRLENBQUMsTUFBTTtRQUN0QiwwQkFBQSxFQUFBLFlBQTJCLGFBQWEsQ0FBQyxJQUFJO1FBRTdDLElBQUksQ0FBQyxLQUFLLEdBQUcsS0FBSyxDQUFDO1FBQ25CLElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO1FBQ2pCLElBQUksQ0FBQyxTQUFTLEdBQUcsU0FBUyxDQUFDO1FBQzNCLElBQUksQ0FBQyxHQUFHLEdBQUcsR0FBRyxDQUFDO1FBQ2YsSUFBSSxDQUFDLEdBQUcsR0FBRyxHQUFHLENBQUM7SUFDakIsQ0FBQztJQUNILGdCQUFDO0FBQUQsQ0FwQkEsQUFvQkMsSUFBQTtBQXBCWSw4QkFBUyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBlbnVtIFRpbGVDb2xvciB7XG4gIFJlZCA9IFwicmVkXCIsXG4gIEJsdWUgPSBcImJsdWVcIixcbiAgR3JlZW4gPSBcImdyZWVuXCIsXG4gIFllbGxvdyA9IFwieWVsbG93XCIsXG4gIFB1cnBsZSA9IFwicHVycGxlXCIsXG59XG5cbmV4cG9ydCBlbnVtIFRpbGVUeXBlIHtcbiAgTm9ybWFsID0gXCJub3JtYWxcIixcbiAgU3VwZXIgPSBcInN1cGVyXCIsXG59XG5cbmV4cG9ydCBlbnVtIFN1cGVyVGlsZVR5cGUge1xuICBOb25lID0gXCJub25lXCIsXG4gIFJvdyA9IFwicm93XCIsXG4gIENvbCA9IFwiY29sXCIsXG4gIFJhZGl1cyA9IFwicmFkaXVzXCIsXG4gIEFsbCA9IFwiYWxsXCIsXG59XG5cbmV4cG9ydCBjbGFzcyBUaWxlTW9kZWwge1xuICBjb2xvcjogVGlsZUNvbG9yO1xuICB0eXBlOiBUaWxlVHlwZTtcbiAgcm93OiBudW1iZXI7XG4gIGNvbDogbnVtYmVyO1xuICBzdXBlclR5cGU6IFN1cGVyVGlsZVR5cGU7XG5cbiAgY29uc3RydWN0b3IoXG4gICAgY29sb3I6IFRpbGVDb2xvcixcbiAgICByb3c6IG51bWJlcixcbiAgICBjb2w6IG51bWJlcixcbiAgICB0eXBlID0gVGlsZVR5cGUuTm9ybWFsLFxuICAgIHN1cGVyVHlwZTogU3VwZXJUaWxlVHlwZSA9IFN1cGVyVGlsZVR5cGUuTm9uZSxcbiAgKSB7XG4gICAgdGhpcy5jb2xvciA9IGNvbG9yO1xuICAgIHRoaXMudHlwZSA9IHR5cGU7XG4gICAgdGhpcy5zdXBlclR5cGUgPSBzdXBlclR5cGU7XG4gICAgdGhpcy5yb3cgPSByb3c7XG4gICAgdGhpcy5jb2wgPSBjb2w7XG4gIH1cbn1cbiJdfQ==