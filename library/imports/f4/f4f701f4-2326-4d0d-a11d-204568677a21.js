"use strict";
cc._RF.push(module, 'f4f70H0IyZNDaEdIEVoZ3oh', 'TeleportCommand');
// scripts/commands/TeleportCommand.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeleportCommand = void 0;
var GameModel_1 = require("../models/GameModel");
var TeleportCommand = /** @class */ (function () {
    function TeleportCommand(_board, _game, _teleportLogic, _blastLogic, _boardView) {
        this._board = _board;
        this._game = _game;
        this._teleportLogic = _teleportLogic;
        this._blastLogic = _blastLogic;
        this._boardView = _boardView;
    }
    TeleportCommand.prototype.execute = function (row, col) {
        if (!this._teleportFirstTile) {
            this._teleportFirstTile = { row: row, col: col };
            this._boardView.highlightTile(row, col, true);
            return {
                score: 0,
                burned: [],
                fallen: [],
                spawned: [],
                superTileSpawned: null,
                state: GameModel_1.GameState.Playing,
                teleportFirstTile: this._teleportFirstTile,
            };
        }
        if (this._teleportFirstTile.row === row &&
            this._teleportFirstTile.col === col) {
            this._teleportFirstTile = null;
            this._boardView.highlightTile(row, col, false);
            return {
                score: 0,
                burned: [],
                fallen: [],
                spawned: [],
                superTileSpawned: null,
                state: GameModel_1.GameState.Playing,
                teleportFirstTile: null,
            };
        }
        var _a = this._teleportFirstTile, rowA = _a.row, colA = _a.col;
        this._boardView.highlightTile(rowA, colA, false);
        var result = this._teleportLogic.swap(this._board, rowA, colA, row, col);
        if (!result)
            return null;
        this._game.spendBooster(GameModel_1.BoosterType.Teleport);
        this._game.deactivateBooster();
        this._teleportFirstTile = null;
        var hasGroup = this._blastLogic.hasAnyValidGroup(this._board);
        var state = this._game.evaluateState(hasGroup);
        this._boardView.animateTeleport(rowA, colA, row, col);
        return {
            score: 0,
            burned: [],
            fallen: [],
            spawned: [],
            superTileSpawned: null,
            state: state,
        };
    };
    return TeleportCommand;
}());
exports.TeleportCommand = TeleportCommand;

cc._RF.pop();