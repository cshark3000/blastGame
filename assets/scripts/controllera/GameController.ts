const { ccclass, property } = cc._decorator;

import { BoardModel }  from '../models/BoardModel';
import { GameModel, GameConfig, GameState, BoosterType } from '../models/GameModel';
import { TileColor, TileType } from '../models/TileModel';
import { BlastLogic }  from '../logic/BlastLogic';
import { FallLogic }   from '../logic/FallLogic';
import { ShuffleLogic } from '../logic/ShuffleLogic';
import { BombLogic }              from '../logic/BombLogic';
import { TeleportLogic } from '../logic/TeleportLogic';
import { SuperTileLogic } from '../logic/SuperTileLogic';
import BoardView       from '../views/BoardView';
import UIController    from './UIController';

const GAME_CONFIG: GameConfig = {
    rows:        9,
    cols:        7,
    targetScore: 1000,
    maxMoves:    25,
};

const COLORS = [
    TileColor.Red,
    TileColor.Blue,
    TileColor.Green,
    TileColor.Yellow,
    TileColor.Purple,
];

@ccclass
export default class GameController extends cc.Component {

    @property(BoardView)
    boardView: BoardView;

    @property(UIController)
    uiController: UIController;

    private _boardModel: BoardModel;
    private _gameModel:  GameModel;
    private _blastLogic: BlastLogic;
    private _fallLogic:  FallLogic;
    private _shuffleLogic: ShuffleLogic;
    private _bombLogic: BombLogic;
    private _teleportLogic:    TeleportLogic;
    private _teleportFirstTile: { row: number; col: number } | null = null;
    private _superTileLogic: SuperTileLogic;


    private _isBusy = false; // блокировка кликов во время анимации

    onLoad() {
        this._boardModel = new BoardModel(GAME_CONFIG.rows, GAME_CONFIG.cols);
        this._gameModel  = new GameModel(GAME_CONFIG);
        this._blastLogic = new BlastLogic();
        this._fallLogic  = new FallLogic(COLORS);
        this._shuffleLogic = new ShuffleLogic();
        this._bombLogic = new BombLogic();
        this._teleportLogic = new TeleportLogic();
        this._superTileLogic = new SuperTileLogic();

        this._startGame();
    }

    private _startGame(): void {
        this._gameModel.reset();
        this._boardModel.fillRandom(COLORS);
        this.boardView.init(this._boardModel, this._onTileClicked.bind(this));
        this.uiController.updateUI(this._gameModel);
    }

  private async _onTileClicked(row: number, col: number): Promise<void> {
    if (this._isBusy || !this._gameModel.isPlaying) return;

    if (this._gameModel.activeBooster === BoosterType.Teleport) {
        await this._handleTeleport(row, col);
        return;
    }

    this._isBusy = true;

    if (this._gameModel.activeBooster === BoosterType.Bomb) {
        await this._handleBomb(row, col);
    } else {
        await this._handleNormalClick(row, col);
    }

    this._isBusy = false;
}

private async _handleNormalClick(row: number, col: number): Promise<void> {
    const tile = this._boardModel.getTile(row, col);
    if (!tile) return;

    // Клик по супертайлу — активировать его
    if (tile.type === TileType.Super) {
        await this._handleSuperTile(row, col);
        return;
    }

    const group = this._blastLogic.findGroup(this._boardModel, row, col);
    if (group.length < BlastLogic.MIN_GROUP_SIZE) {
        await this.boardView.animateInvalidClick(row, col);
        return;
    }

    // Сжечь группу
    const blastResult = this._blastLogic.burn(this._boardModel, group);
    this._gameModel.addScore(blastResult.score);
    this._gameModel.spendMove();

    await this.boardView.animateBurn(blastResult.burned);

    // Гравитация
    const fallResult = this._fallLogic.applyGravity(this._boardModel);
    await this.boardView.animateFall(fallResult.fallen);
    await this.boardView.animateSpawn(fallResult.spawned);

    
    const superTile = this._superTileLogic.tryCreateSuperTile(
        this._boardModel, group, row, col
    );
    if (superTile) {
        await this.boardView.animateSuperTileSpawn(superTile);
    }

    await this._finalizeMove();
}

private async _handleBomb(row: number, col: number): Promise<void> {
    this._gameModel.deactivateBooster();
    this._gameModel.spendBooster(BoosterType.Bomb);
    this.uiController.updateBoosterButtons(this._gameModel); 

    const bombResult = this._bombLogic.burn(
        this._boardModel, row, col, this._gameModel.bombRadius
    );
    this._gameModel.addScore(bombResult.score);
    this._gameModel.spendMove();

    await this.boardView.animateBomb(row, col, this._gameModel.bombRadius);
    await this.boardView.animateBurn(bombResult.burned);

    const fallResult = this._fallLogic.applyGravity(this._boardModel);
    await this.boardView.animateFall(fallResult.fallen);
    await this.boardView.animateSpawn(fallResult.spawned);

    await this._finalizeMove();
}

private async _handleTeleport(row: number, col: number): Promise<void> {
    const tile = this._boardModel.getTile(row, col);
    if (!tile) return;

    // Первый клик — запомнить тайл и подсветить
    if (!this._teleportFirstTile) {
        this._teleportFirstTile = { row, col };
        this.boardView.highlightTile(row, col, true);
        return;
    }

    // Клик на тот же тайл — отменить выбор
    if (this._teleportFirstTile.row === row && this._teleportFirstTile.col === col) {
        this.boardView.highlightTile(row, col, false);
        this._teleportFirstTile = null;
        return;
    }

    // Второй клик — выполнить обмен
    this._isBusy = true;

    const { row: rowA, col: colA } = this._teleportFirstTile;

    // Снять подсветку
    this.boardView.highlightTile(rowA, colA, false);
    this._teleportFirstTile = null;

    // Деактивировать бустер и списать
    this._gameModel.deactivateBooster();
    this._gameModel.spendBooster(BoosterType.Teleport);
    this.uiController.updateBoosterButtons(this._gameModel);

    // Анимировать обмен
    await this.boardView.animateTeleport(rowA, colA, row, col);

    // Поменять в модели
    this._teleportLogic.swap(this._boardModel, rowA, colA, row, col);

    await this._finalizeMove();
    this._isBusy = false;
}

private async _handleSuperTile(row: number, col: number): Promise<void> {
    const result = this._superTileLogic.activate(this._boardModel, row, col);
    this._gameModel.addScore(result.score);
    this._gameModel.spendMove();

    await this.boardView.animateSuperTileActivation(row, col);
    await this.boardView.animateBurn(result.burned);

    const fallResult = this._fallLogic.applyGravity(this._boardModel);
    await this.boardView.animateFall(fallResult.fallen);
    await this.boardView.animateSpawn(fallResult.spawned);

    await this._finalizeMove();
}

onBombBoosterClicked(): void {
    if (!this._gameModel.isPlaying) return;
    this._gameModel.activateBooster(BoosterType.Bomb);
    this.uiController.updateBoosterButtons(this._gameModel);
}

onTeleportBoosterClicked(): void {
    if (!this._gameModel.isPlaying) return;

    if (this._gameModel.activeBooster === BoosterType.Teleport
        && this._teleportFirstTile) {
        const { row, col } = this._teleportFirstTile;
        this.boardView.highlightTile(row, col, false);
        this._teleportFirstTile = null;
    }

    this._gameModel.activateBooster(BoosterType.Teleport);
    this.uiController.updateBoosterButtons(this._gameModel);
}

private async _checkAndShuffle(): Promise<void> {
    while (!this._blastLogic.hasAnyValidGroup(this._boardModel)) {
        const canShuffle = this._gameModel.useShuffle();

        if (!canShuffle) {
            return;
        }

        this._shuffleLogic.shuffle(this._boardModel);
        await this.boardView.animateShuffle(this._boardModel);
    }
}

private async _finalizeMove(): Promise<void> {
    this.uiController.updateUI(this._gameModel);
    await this._checkAndShuffle();
    const hasGroup = this._blastLogic.hasAnyValidGroup(this._boardModel);
    const state    = this._gameModel.evaluateState(hasGroup);
    if (state !== GameState.Playing) {
        await this._handleGameOver(state);
    }
}

    private async _handleGameOver(state: GameState): Promise<void> {
        await this.uiController.showResult(state);
    }

    onRestartClicked(): void {
        this.uiController.hidePopups();
        this._startGame();
    }
}