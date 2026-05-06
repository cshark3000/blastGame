const { ccclass, property } = cc._decorator;

import BoardView from "../views/BoardView";
import UIController from "./UIController";
import { GameEngine, MoveResult } from "../engine/GameEngine";
import {
  GameState,
  BoosterType,
  DEFAULT_GAME_CONFIG,
} from "../models/GameModel";

@ccclass
export default class GameController extends cc.Component {
  @property(BoardView)
  boardView: BoardView;

  @property(UIController)
  uiController: UIController;

  private _engine: GameEngine;
  private _teleportFirstTile: { row: number; col: number } | null = null;

  onLoad() {
    this._engine = new GameEngine(DEFAULT_GAME_CONFIG, this.boardView);
    this._startGame();
  }

  private _startGame(): void {
    this._engine.start([...DEFAULT_GAME_CONFIG.tileColors] as any);
    this.boardView.init(this._engine.board, this._onTileClicked.bind(this));
    this.uiController.updateUI(this._engine.game);
  }

  private async _onTileClicked(row: number, col: number): Promise<void> {
    if (!this._engine.game.isPlaying) return;

    const result = this._engine.handleClick(row, col);
    console.log(`clik res:`);
    console.log(result);
     console.log(`____________`);
      console.log(`////////////`);
       console.log(`////////////`);
     console.log(`BOARD AFTER CLICK:`);
      console.log(this._engine.board.grid);

    if (result) {
      await this._animateResult(result);
    } else if (this._engine.game.isPlaying) {
      await this.boardView.animateInvalidClick(row, col);
    }
  }

  private async _animateResult(result: MoveResult): Promise<void> {
    // Если есть каскады, анимируем их по очереди
    if (result.cascades && result.cascades.length > 0) {
      for (let i = 0; i < result.cascades.length; i++) {
        const cascade = result.cascades[i];
        
        // Анимация сжигания
        await this.boardView.animateBurn(cascade.burned);
        
        // Показываем комбо, если это каскад (не первый клик)
        if (i > 0) {
          await this.uiController.showCombo(i, cascade.score);
        }
        
        // Небольшая задержка между каскадами для визуального эффекта
        if (i < result.cascades.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 100));
        }
      }

      // Анимация падения и спавна (используем данные из последнего каскада или общие)
      await this.boardView.animateFall(result.fallen);
      await this.boardView.animateSpawn(result.spawned);
    } else {
      // Старый код для обратной совместимости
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
    }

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
