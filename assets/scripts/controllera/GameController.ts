const { ccclass, property } = cc._decorator;

import BoardView from "../views/BoardView";
import UIController from "./UIController";
import { GameEngine, MoveResult } from "../engine/GameEngine";
import { GameState, BoosterType, GameConfig } from "../models/GameModel";
import { TileType } from "../models/TileModel";
import {
  BoardConfig,
  GameSettings,
  TileColors,
} from "../constants/GameConstants";

const GAME_CONFIG: GameConfig = {
  rows: BoardConfig.DEFAULT_ROWS,
  cols: BoardConfig.DEFAULT_COLS,
  targetScore: GameSettings.DEFAULT_TARGET_SCORE,
  maxMoves: GameSettings.DEFAULT_MAX_MOVES,
};

@ccclass
export default class GameController extends cc.Component {
  @property(BoardView)
  boardView: BoardView;

  @property(UIController)
  uiController: UIController;

  private _engine: GameEngine;
  private _teleportFirstTile: { row: number; col: number } | null = null;
  private _isBusy = false;

  onLoad() {
    this._engine = new GameEngine(GAME_CONFIG);
    this._startGame();
  }

  private _startGame(): void {
    this._engine.start([...TileColors] as any);
    this.boardView.init(this._engine.board, this._onTileClicked.bind(this));
    this.uiController.updateUI(this._engine.game);
  }

  private async _onTileClicked(row: number, col: number): Promise<void> {
    if (this._isBusy || !this._engine.game.isPlaying) return;

    const game = this._engine.game;

    if (game.activeBooster === BoosterType.Teleport) {
      await this._handleTeleport(row, col);
      return;
    }

    this._isBusy = true;
    let result: MoveResult | null = null;
    let animateInvalid = false;

    if (game.activeBooster === BoosterType.Bomb) {
      game.deactivateBooster();
      result = this._engine.handleBomb(row, col);
    } else {
      result = this._engine.handleClick(row, col);
      if (!result && game.isPlaying) {
        const tile = this._engine.board.getTile(row, col);
        if (tile && tile.type === TileType.Super) {
          result = this._engine.handleClick(row, col);
        } else {
          animateInvalid = true;
        }
      }
    }

    if (animateInvalid) {
      await this.boardView.animateInvalidClick(row, col);
    } else if (result) {
      await this._animateResult(result);
    }
    this._isBusy = false;
  }

  private async _handleTeleport(row: number, col: number): Promise<void> {
    const game = this._engine.game;

    if (!this._teleportFirstTile) {
      this._teleportFirstTile = { row, col };
      this.boardView.highlightTile(row, col, true);
      return;
    }

    if (
      this._teleportFirstTile.row === row &&
      this._teleportFirstTile.col === col
    ) {
      this.boardView.highlightTile(row, col, false);
      this._teleportFirstTile = null;
      return;
    }

    this._isBusy = true;
    const { row: rowA, col: colA } = this._teleportFirstTile;

    this.boardView.highlightTile(rowA, colA, false);
    this._teleportFirstTile = null;
    game.deactivateBooster();

    await this.boardView.animateTeleport(rowA, colA, row, col);
    const result = this._engine.handleTeleportSwap(rowA, colA, row, col);

    if (result) {
      await this._animateResult(result);
    }
    this._isBusy = false;
  }

  private async _animateResult(result: MoveResult): Promise<void> {
    await this.boardView.animateBurn(result.burned);

    if (result.burned.length > 0) {
      const first = result.burned[0];
      if (this._engine.game.activeBooster === BoosterType.Bomb) {
        await this.boardView.animateBomb(
          first.row,
          first.col,
          this._engine.game.bombRadius,
        );
      }
    }

    await this.boardView.animateFall(result.fallen);
    await this.boardView.animateSpawn(result.spawned);

    if (result.superTileSpawned) {
      await this.boardView.animateSuperTileSpawn(result.superTileSpawned);
    }

    await this._finalizeMove();
  }

  private async _finalizeMove(): Promise<void> {
    const game = this._engine.game;

    this.uiController.updateUI(game);
    this._engine.checkAndShuffle();

    const { state } = this._engine.finalizeMove();
    if (state !== GameState.Playing) {
      await this.uiController.showResult(state);
    }
  }

  onBombBoosterClicked(): void {
    if (!this._engine.game.isPlaying) return;
    this._engine.game.activateBooster(BoosterType.Bomb);
    this.uiController.updateBoosterButtons(this._engine.game);
  }

  onTeleportBoosterClicked(): void {
    if (!this._engine.game.isPlaying) return;

    const game = this._engine.game;
    if (
      game.activeBooster === BoosterType.Teleport &&
      this._teleportFirstTile
    ) {
      const { row, col } = this._teleportFirstTile;
      this.boardView.highlightTile(row, col, false);
      this._teleportFirstTile = null;
    }

    game.activateBooster(BoosterType.Teleport);
    this.uiController.updateBoosterButtons(game);
  }

  onRestartClicked(): void {
    this.uiController.hidePopups();
    this._startGame();
  }
}
