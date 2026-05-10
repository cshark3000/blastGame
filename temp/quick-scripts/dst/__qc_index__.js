
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/__qc_index__.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}
require('./assets/migration/use_v2.1-2.2.1_cc.Toggle_event');
require('./assets/scripts/commands/BombCommand');
require('./assets/scripts/commands/IMoveCommand');
require('./assets/scripts/commands/NormalClickCommand');
require('./assets/scripts/commands/SuperTileCommand');
require('./assets/scripts/commands/TeleportCommand');
require('./assets/scripts/controllers/GameController');
require('./assets/scripts/controllers/UIController');
require('./assets/scripts/engine/GameEngine');
require('./assets/scripts/logic/BlastLogic');
require('./assets/scripts/logic/BombLogic');
require('./assets/scripts/logic/FallLogic');
require('./assets/scripts/logic/ILogicInterfaces');
require('./assets/scripts/logic/ILogicResult');
require('./assets/scripts/logic/ShuffleLogic');
require('./assets/scripts/logic/SuperTileLogic');
require('./assets/scripts/logic/TeleportLogic');
require('./assets/scripts/models/BoardModel');
require('./assets/scripts/models/GameModel');
require('./assets/scripts/models/TileModel');
require('./assets/scripts/views/BoardView');
require('./assets/scripts/views/TilePool');
require('./assets/scripts/views/TileView');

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