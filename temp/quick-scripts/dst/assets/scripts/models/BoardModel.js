
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/models/BoardModel.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '5a4d83J2mxHUrOiCS6YN+7v', 'BoardModel');
// scripts/models/BoardModel.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BoardModel = void 0;
var TileModel_1 = require("./TileModel");
var BoardModel = /** @class */ (function () {
    function BoardModel(rows, cols) {
        this.rows = rows;
        this.cols = cols;
        this._grid = [];
    }
    Object.defineProperty(BoardModel.prototype, "grid", {
        get: function () {
            return this._grid;
        },
        enumerable: false,
        configurable: true
    });
    BoardModel.prototype.getTile = function (row, col) {
        if (!this.isValid(row, col))
            return null;
        return this._grid[row][col];
    };
    BoardModel.prototype.setTile = function (row, col, tile) {
        if (!this.isValid(row, col))
            return;
        this._grid[row][col] = tile;
        if (tile) {
            tile.row = row;
            tile.col = col;
        }
    };
    BoardModel.prototype.isValid = function (row, col) {
        return row >= 0 && row < this.rows && col >= 0 && col < this.cols;
    };
    BoardModel.prototype.fillRandom = function (colors) {
        this._grid = [];
        for (var r = 0; r < this.rows; r++) {
            this._grid[r] = [];
            for (var c = 0; c < this.cols; c++) {
                var color = colors[Math.floor(Math.random() * colors.length)];
                this._grid[r][c] = new TileModel_1.TileModel(color, r, c);
            }
        }
    };
    BoardModel.prototype.getAllTiles = function () {
        var result = [];
        for (var r = 0; r < this.rows; r++) {
            for (var c = 0; c < this.cols; c++) {
                if (this._grid[r][c])
                    result.push(this._grid[r][c]);
            }
        }
        return result;
    };
    return BoardModel;
}());
exports.BoardModel = BoardModel;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL21vZGVscy9Cb2FyZE1vZGVsLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLHlDQUFtRDtBQUVuRDtJQU1FLG9CQUFZLElBQVksRUFBRSxJQUFZO1FBQ3BDLElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO1FBQ2pCLElBQUksQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDO1FBQ2pCLElBQUksQ0FBQyxLQUFLLEdBQUcsRUFBRSxDQUFDO0lBQ2xCLENBQUM7SUFFRCxzQkFBSSw0QkFBSTthQUFSO1lBQ0UsT0FBTyxJQUFJLENBQUMsS0FBSyxDQUFDO1FBQ3BCLENBQUM7OztPQUFBO0lBRUQsNEJBQU8sR0FBUCxVQUFRLEdBQVcsRUFBRSxHQUFXO1FBQzlCLElBQUksQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEdBQUcsRUFBRSxHQUFHLENBQUM7WUFBRSxPQUFPLElBQUksQ0FBQztRQUN6QyxPQUFPLElBQUksQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsR0FBRyxDQUFDLENBQUM7SUFDOUIsQ0FBQztJQUVELDRCQUFPLEdBQVAsVUFBUSxHQUFXLEVBQUUsR0FBVyxFQUFFLElBQXNCO1FBQ3RELElBQUksQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEdBQUcsRUFBRSxHQUFHLENBQUM7WUFBRSxPQUFPO1FBQ3BDLElBQUksQ0FBQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsR0FBRyxDQUFDLEdBQUcsSUFBSSxDQUFDO1FBQzVCLElBQUksSUFBSSxFQUFFO1lBQ1IsSUFBSSxDQUFDLEdBQUcsR0FBRyxHQUFHLENBQUM7WUFDZixJQUFJLENBQUMsR0FBRyxHQUFHLEdBQUcsQ0FBQztTQUNoQjtJQUNILENBQUM7SUFFRCw0QkFBTyxHQUFQLFVBQVEsR0FBVyxFQUFFLEdBQVc7UUFDOUIsT0FBTyxHQUFHLElBQUksQ0FBQyxJQUFJLEdBQUcsR0FBRyxJQUFJLENBQUMsSUFBSSxJQUFJLEdBQUcsSUFBSSxDQUFDLElBQUksR0FBRyxHQUFHLElBQUksQ0FBQyxJQUFJLENBQUM7SUFDcEUsQ0FBQztJQUVELCtCQUFVLEdBQVYsVUFBVyxNQUFtQjtRQUM1QixJQUFJLENBQUMsS0FBSyxHQUFHLEVBQUUsQ0FBQztRQUNoQixLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsSUFBSSxDQUFDLElBQUksRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUNsQyxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQztZQUNuQixLQUFLLElBQUksQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLEdBQUcsSUFBSSxDQUFDLElBQUksRUFBRSxDQUFDLEVBQUUsRUFBRTtnQkFDbEMsSUFBTSxLQUFLLEdBQUcsTUFBTSxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxHQUFHLE1BQU0sQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDO2dCQUNoRSxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxHQUFHLElBQUkscUJBQVMsQ0FBQyxLQUFLLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDO2FBQy9DO1NBQ0Y7SUFDSCxDQUFDO0lBRUQsZ0NBQVcsR0FBWDtRQUNFLElBQU0sTUFBTSxHQUFnQixFQUFFLENBQUM7UUFDL0IsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLElBQUksQ0FBQyxJQUFJLEVBQUUsQ0FBQyxFQUFFLEVBQUU7WUFDbEMsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLElBQUksQ0FBQyxJQUFJLEVBQUUsQ0FBQyxFQUFFLEVBQUU7Z0JBQ2xDLElBQUksSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7b0JBQUUsTUFBTSxDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBRSxDQUFDLENBQUM7YUFDdEQ7U0FDRjtRQUNELE9BQU8sTUFBTSxDQUFDO0lBQ2hCLENBQUM7SUFDSCxpQkFBQztBQUFELENBdERBLEFBc0RDLElBQUE7QUF0RFksZ0NBQVUiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBUaWxlTW9kZWwsIFRpbGVDb2xvciB9IGZyb20gXCIuL1RpbGVNb2RlbFwiO1xuXG5leHBvcnQgY2xhc3MgQm9hcmRNb2RlbCB7XG4gIHJlYWRvbmx5IHJvd3M6IG51bWJlcjtcbiAgcmVhZG9ubHkgY29sczogbnVtYmVyO1xuXG4gIHByaXZhdGUgX2dyaWQ6IChUaWxlTW9kZWwgfCBudWxsKVtdW107XG5cbiAgY29uc3RydWN0b3Iocm93czogbnVtYmVyLCBjb2xzOiBudW1iZXIpIHtcbiAgICB0aGlzLnJvd3MgPSByb3dzO1xuICAgIHRoaXMuY29scyA9IGNvbHM7XG4gICAgdGhpcy5fZ3JpZCA9IFtdO1xuICB9XG5cbiAgZ2V0IGdyaWQoKTogKFRpbGVNb2RlbCB8IG51bGwpW11bXSB7XG4gICAgcmV0dXJuIHRoaXMuX2dyaWQ7XG4gIH1cblxuICBnZXRUaWxlKHJvdzogbnVtYmVyLCBjb2w6IG51bWJlcik6IFRpbGVNb2RlbCB8IG51bGwge1xuICAgIGlmICghdGhpcy5pc1ZhbGlkKHJvdywgY29sKSkgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIHRoaXMuX2dyaWRbcm93XVtjb2xdO1xuICB9XG5cbiAgc2V0VGlsZShyb3c6IG51bWJlciwgY29sOiBudW1iZXIsIHRpbGU6IFRpbGVNb2RlbCB8IG51bGwpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuaXNWYWxpZChyb3csIGNvbCkpIHJldHVybjtcbiAgICB0aGlzLl9ncmlkW3Jvd11bY29sXSA9IHRpbGU7XG4gICAgaWYgKHRpbGUpIHtcbiAgICAgIHRpbGUucm93ID0gcm93O1xuICAgICAgdGlsZS5jb2wgPSBjb2w7XG4gICAgfVxuICB9XG5cbiAgaXNWYWxpZChyb3c6IG51bWJlciwgY29sOiBudW1iZXIpOiBib29sZWFuIHtcbiAgICByZXR1cm4gcm93ID49IDAgJiYgcm93IDwgdGhpcy5yb3dzICYmIGNvbCA+PSAwICYmIGNvbCA8IHRoaXMuY29scztcbiAgfVxuXG4gIGZpbGxSYW5kb20oY29sb3JzOiBUaWxlQ29sb3JbXSk6IHZvaWQge1xuICAgIHRoaXMuX2dyaWQgPSBbXTtcbiAgICBmb3IgKGxldCByID0gMDsgciA8IHRoaXMucm93czsgcisrKSB7XG4gICAgICB0aGlzLl9ncmlkW3JdID0gW107XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IHRoaXMuY29sczsgYysrKSB7XG4gICAgICAgIGNvbnN0IGNvbG9yID0gY29sb3JzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIGNvbG9ycy5sZW5ndGgpXTtcbiAgICAgICAgdGhpcy5fZ3JpZFtyXVtjXSA9IG5ldyBUaWxlTW9kZWwoY29sb3IsIHIsIGMpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGdldEFsbFRpbGVzKCk6IFRpbGVNb2RlbFtdIHtcbiAgICBjb25zdCByZXN1bHQ6IFRpbGVNb2RlbFtdID0gW107XG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCB0aGlzLnJvd3M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCB0aGlzLmNvbHM7IGMrKykge1xuICAgICAgICBpZiAodGhpcy5fZ3JpZFtyXVtjXSkgcmVzdWx0LnB1c2godGhpcy5fZ3JpZFtyXVtjXSEpO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gcmVzdWx0O1xuICB9XG59XG4iXX0=