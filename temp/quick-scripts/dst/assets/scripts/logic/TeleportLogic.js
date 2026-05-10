
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/logic/TeleportLogic.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'bd55ff4iWJBILwkFv+LCkQz', 'TeleportLogic');
// scripts/logic/TeleportLogic.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeleportLogic = void 0;
var TeleportLogic = /** @class */ (function () {
    function TeleportLogic() {
    }
    TeleportLogic.prototype.swap = function (board, rowA, colA, rowB, colB) {
        var tileA = board.getTile(rowA, colA);
        var tileB = board.getTile(rowB, colB);
        if (!tileA || !tileB)
            return null;
        board.setTile(rowA, colA, tileB);
        board.setTile(rowB, colB, tileA);
        return { tileA: tileA, tileB: tileB };
    };
    return TeleportLogic;
}());
exports.TeleportLogic = TeleportLogic;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL2xvZ2ljL1RlbGVwb3J0TG9naWMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBSUE7SUFBQTtJQWtCQSxDQUFDO0lBakJDLDRCQUFJLEdBQUosVUFDRSxLQUFpQixFQUNqQixJQUFZLEVBQ1osSUFBWSxFQUNaLElBQVksRUFDWixJQUFZO1FBRVosSUFBTSxLQUFLLEdBQUcsS0FBSyxDQUFDLE9BQU8sQ0FBQyxJQUFJLEVBQUUsSUFBSSxDQUFDLENBQUM7UUFDeEMsSUFBTSxLQUFLLEdBQUcsS0FBSyxDQUFDLE9BQU8sQ0FBQyxJQUFJLEVBQUUsSUFBSSxDQUFDLENBQUM7UUFFeEMsSUFBSSxDQUFDLEtBQUssSUFBSSxDQUFDLEtBQUs7WUFBRSxPQUFPLElBQUksQ0FBQztRQUVsQyxLQUFLLENBQUMsT0FBTyxDQUFDLElBQUksRUFBRSxJQUFJLEVBQUUsS0FBSyxDQUFDLENBQUM7UUFDakMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxJQUFJLEVBQUUsSUFBSSxFQUFFLEtBQUssQ0FBQyxDQUFDO1FBRWpDLE9BQU8sRUFBRSxLQUFLLE9BQUEsRUFBRSxLQUFLLE9BQUEsRUFBRSxDQUFDO0lBQzFCLENBQUM7SUFDSCxvQkFBQztBQUFELENBbEJBLEFBa0JDLElBQUE7QUFsQlksc0NBQWEiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBCb2FyZE1vZGVsIH0gZnJvbSBcIi4uL21vZGVscy9Cb2FyZE1vZGVsXCI7XG5pbXBvcnQgeyBJVGVsZXBvcnRMb2dpYyB9IGZyb20gXCIuL0lMb2dpY0ludGVyZmFjZXNcIjtcbmltcG9ydCB7IFRlbGVwb3J0UmVzdWx0IH0gZnJvbSBcIi4vSUxvZ2ljUmVzdWx0XCI7XG5cbmV4cG9ydCBjbGFzcyBUZWxlcG9ydExvZ2ljIGltcGxlbWVudHMgSVRlbGVwb3J0TG9naWMge1xuICBzd2FwKFxuICAgIGJvYXJkOiBCb2FyZE1vZGVsLFxuICAgIHJvd0E6IG51bWJlcixcbiAgICBjb2xBOiBudW1iZXIsXG4gICAgcm93QjogbnVtYmVyLFxuICAgIGNvbEI6IG51bWJlcixcbiAgKTogVGVsZXBvcnRSZXN1bHQgfCBudWxsIHtcbiAgICBjb25zdCB0aWxlQSA9IGJvYXJkLmdldFRpbGUocm93QSwgY29sQSk7XG4gICAgY29uc3QgdGlsZUIgPSBib2FyZC5nZXRUaWxlKHJvd0IsIGNvbEIpO1xuXG4gICAgaWYgKCF0aWxlQSB8fCAhdGlsZUIpIHJldHVybiBudWxsO1xuXG4gICAgYm9hcmQuc2V0VGlsZShyb3dBLCBjb2xBLCB0aWxlQik7XG4gICAgYm9hcmQuc2V0VGlsZShyb3dCLCBjb2xCLCB0aWxlQSk7XG5cbiAgICByZXR1cm4geyB0aWxlQSwgdGlsZUIgfTtcbiAgfVxufVxuIl19