
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/scripts/logic/ILogicInterfaces.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'ab24b96DUZPe46fRZFPqJfn', 'ILogicInterfaces');
// scripts/logic/ILogicInterfaces.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHRzL2xvZ2ljL0lMb2dpY0ludGVyZmFjZXMudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEJvYXJkTW9kZWwgfSBmcm9tIFwiLi4vbW9kZWxzL0JvYXJkTW9kZWxcIjtcbmltcG9ydCB7IFRpbGVNb2RlbCB9IGZyb20gXCIuLi9tb2RlbHMvVGlsZU1vZGVsXCI7XG5pbXBvcnQgeyBCbGFzdFJlc3VsdCB9IGZyb20gXCIuL0lMb2dpY1Jlc3VsdFwiO1xuaW1wb3J0IHsgRmFsbFJlc3VsdCB9IGZyb20gXCIuL0lMb2dpY1Jlc3VsdFwiO1xuaW1wb3J0IHsgQm9tYlJlc3VsdCB9IGZyb20gXCIuL0lMb2dpY1Jlc3VsdFwiO1xuaW1wb3J0IHsgVGVsZXBvcnRSZXN1bHQgfSBmcm9tIFwiLi9JTG9naWNSZXN1bHRcIjtcbmltcG9ydCB7IFN1cGVyVGlsZVJlc3VsdCB9IGZyb20gXCIuL0lMb2dpY1Jlc3VsdFwiO1xuXG5leHBvcnQgaW50ZXJmYWNlIElCbGFzdExvZ2ljIHtcbiAgZmluZEdyb3VwKGJvYXJkOiBCb2FyZE1vZGVsLCByb3c6IG51bWJlciwgY29sOiBudW1iZXIpOiBUaWxlTW9kZWxbXTtcbiAgYnVybihib2FyZDogQm9hcmRNb2RlbCwgZ3JvdXA6IFRpbGVNb2RlbFtdKTogQmxhc3RSZXN1bHQ7XG4gIGhhc0FueVZhbGlkR3JvdXAoYm9hcmQ6IEJvYXJkTW9kZWwpOiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIElGYWxsTG9naWMge1xuICBhcHBseUdyYXZpdHkoYm9hcmQ6IEJvYXJkTW9kZWwpOiBGYWxsUmVzdWx0O1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIElCb21iTG9naWMge1xuICBidXJuKGJvYXJkOiBCb2FyZE1vZGVsLCByb3c6IG51bWJlciwgY29sOiBudW1iZXIsIHJhZGl1czogbnVtYmVyKTogQm9tYlJlc3VsdDtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBJVGVsZXBvcnRMb2dpYyB7XG4gIHN3YXAoXG4gICAgYm9hcmQ6IEJvYXJkTW9kZWwsXG4gICAgcm93QTogbnVtYmVyLFxuICAgIGNvbEE6IG51bWJlcixcbiAgICByb3dCOiBudW1iZXIsXG4gICAgY29sQjogbnVtYmVyLFxuICApOiBUZWxlcG9ydFJlc3VsdCB8IG51bGw7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgSVN1cGVyVGlsZUxvZ2ljIHtcbiAgdHJ5Q3JlYXRlU3VwZXJUaWxlKFxuICAgIGJvYXJkOiBCb2FyZE1vZGVsLFxuICAgIGdyb3VwOiBUaWxlTW9kZWxbXSxcbiAgICBjbGlja1JvdzogbnVtYmVyLFxuICAgIGNsaWNrQ29sOiBudW1iZXIsXG4gICk6IFRpbGVNb2RlbCB8IG51bGw7XG4gIGFjdGl2YXRlKGJvYXJkOiBCb2FyZE1vZGVsLCByb3c6IG51bWJlciwgY29sOiBudW1iZXIpOiBTdXBlclRpbGVSZXN1bHQ7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgSVNodWZmbGVMb2dpYyB7XG4gIHNodWZmbGUoYm9hcmQ6IEJvYXJkTW9kZWwpOiB2b2lkO1xufVxuIl19