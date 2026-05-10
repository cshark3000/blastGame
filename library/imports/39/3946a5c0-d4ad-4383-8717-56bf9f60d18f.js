"use strict";
cc._RF.push(module, '3946aXA1K1Dg4cXVr+fYNGP', 'BombCommand');
// scripts/commands/BombCommand.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BombCommand = void 0;
var GameModel_1 = require("../models/GameModel");
var BombCommand = /** @class */ (function () {
    function BombCommand(_board, _game, _bombLogic, _blastLogic, _fallLogic) {
        this._board = _board;
        this._game = _game;
        this._bombLogic = _bombLogic;
        this._blastLogic = _blastLogic;
        this._fallLogic = _fallLogic;
    }
    BombCommand.prototype.execute = function (row, col) {
        var result = this._bombLogic.burn(this._board, row, col, this._game.bombRadius);
        this._game.addScore(result.score);
        this._game.spendBooster(GameModel_1.BoosterType.Bomb);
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
    return BombCommand;
}());
exports.BombCommand = BombCommand;

cc._RF.pop();