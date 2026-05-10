"use strict";
cc._RF.push(module, '04c3dMNm1xKLKfimbrVMiAS', 'NormalClickCommand');
// scripts/commands/NormalClickCommand.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NormalClickCommand = void 0;
var NormalClickCommand = /** @class */ (function () {
    function NormalClickCommand(_board, _game, _blastLogic, _fallLogic, _superTileLogic) {
        this._board = _board;
        this._game = _game;
        this._blastLogic = _blastLogic;
        this._fallLogic = _fallLogic;
        this._superTileLogic = _superTileLogic;
    }
    NormalClickCommand.prototype.execute = function (tile, group) {
        var blastResult = this._blastLogic.burn(this._board, group);
        this._game.addScore(blastResult.score);
        this._game.spendMove();
        var fallResult = this._fallLogic.applyGravity(this._board);
        var superTile = this._superTileLogic.tryCreateSuperTile(this._board, group, tile.row, tile.col);
        var hasGroup = this._blastLogic.hasAnyValidGroup(this._board);
        var state = this._game.evaluateState(hasGroup);
        return {
            score: blastResult.score,
            burned: blastResult.burned,
            fallen: fallResult.fallen,
            spawned: fallResult.spawned,
            superTileSpawned: superTile,
            state: state,
        };
    };
    return NormalClickCommand;
}());
exports.NormalClickCommand = NormalClickCommand;

cc._RF.pop();