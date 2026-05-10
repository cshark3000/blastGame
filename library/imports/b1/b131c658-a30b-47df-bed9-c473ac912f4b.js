"use strict";
cc._RF.push(module, 'b131cZYowtH377ZxHOskS9L', 'SuperTileCommand');
// scripts/commands/SuperTileCommand.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuperTileCommand = void 0;
var SuperTileCommand = /** @class */ (function () {
    function SuperTileCommand(_board, _game, _blastLogic, _fallLogic, _superTileLogic) {
        this._board = _board;
        this._game = _game;
        this._blastLogic = _blastLogic;
        this._fallLogic = _fallLogic;
        this._superTileLogic = _superTileLogic;
    }
    SuperTileCommand.prototype.execute = function (row, col) {
        var result = this._superTileLogic.activate(this._board, row, col);
        this._game.addScore(result.score);
        this._game.spendMove();
        var fallResult = this._fallLogic.applyGravity(this._board);
        var hasGroup = this._blastLogic.hasAnyValidGroup(this._board);
        var state = this._game.evaluateState(hasGroup);
        return {
            score: result.score,
            burned: result.burned,
            fallen: fallResult.fallen,
            spawned: fallResult.spawned,
            superTileSpawned: null,
            state: state,
        };
    };
    return SuperTileCommand;
}());
exports.SuperTileCommand = SuperTileCommand;

cc._RF.pop();