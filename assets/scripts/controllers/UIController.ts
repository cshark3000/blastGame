const { ccclass, property } = cc._decorator;
import { GameModel, GameState, BoosterType } from "../models/GameModel";

@ccclass
export default class UIController extends cc.Component {
  @property(cc.Label)
  scoreLabel: cc.Label;

  @property(cc.Label)
  movesLabel: cc.Label;

  @property(cc.Label)
  targetLabel: cc.Label;

  @property(cc.Node)
  winPopup: cc.Node;

  @property(cc.Node)
  losePopup: cc.Node;

  @property(cc.Node)
  bombButton: cc.Node;

  @property(cc.Label)
  bombCountLabel: cc.Label;

  @property(cc.Node)
  teleportButton: cc.Node;

  @property(cc.Label)
  teleportCountLabel: cc.Label;

  @property(cc.Label)
  comboLabel: cc.Label;

  onLoad() {
    this.hidePopups();
    this._ensureLabelAlignment();
  }

  private _ensureLabelAlignment(): void {
    if (this.movesLabel) {
      this.movesLabel.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
      this.movesLabel.verticalAlign = cc.Label.VerticalAlign.CENTER;
    }
    if (this.scoreLabel) {
      this.scoreLabel.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
      this.scoreLabel.verticalAlign = cc.Label.VerticalAlign.CENTER;
    }
    if (this.targetLabel) {
      this.targetLabel.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
      this.targetLabel.verticalAlign = cc.Label.VerticalAlign.CENTER;
    }
  }

  updateUI(model: GameModel): void {
    if (this.scoreLabel) this.scoreLabel.string = String(model.score);
    if (this.movesLabel) this.movesLabel.string = String(model.movesLeft);
    if (this.targetLabel)
      this.targetLabel.string = "/ " + String(model.config.targetScore);
    this.updateBoosterButtons(model);
  }

  /**
   * Показывает комбо-текст при каскадном удалении
   */
  async showCombo(comboLevel: number, score: number): Promise<void> {
    if (!this.comboLabel) return;

    this.comboLabel.node.active = true;
    this.comboLabel.string = `Combo x${comboLevel + 1}! +${score}`;
    this.comboLabel.node.scale = 0;
    this.comboLabel.node.opacity = 255;

    return new Promise((resolve) => {
      cc.tween(this.comboLabel.node)
        .to(0.2, { scale: 1.3 }, { easing: "backOut" })
        .to(0.15, { scale: 1.0 })
        .delay(0.5)
        .to(0.3, { opacity: 0 })
        .call(() => {
          this.comboLabel.node.active = false;
          resolve();
        })
        .start();
    });
  }

  updateBoosterButtons(model: GameModel): void {
    if (this.bombCountLabel) {
      this.bombCountLabel.string = String(model.bombCount);
    }
    if (this.bombButton) {
      const isActive = model.activeBooster === BoosterType.Bomb;
      const isDisabled = model.bombCount <= 0;
      this.bombButton.opacity = isDisabled ? 80 : 255;
      this.bombButton.scale = isActive ? 1.1 : 1;
    }

    if (this.teleportCountLabel) {
      this.teleportCountLabel.string = String(model.teleportCount);
    }
    if (this.teleportButton) {
      const isActive = model.activeBooster === BoosterType.Teleport;
      const isDisabled = model.teleportCount <= 0;
      this.teleportButton.opacity = isDisabled ? 80 : 255;
      this.teleportButton.scale = isActive ? 1.1 : 1;
    }
  }

  showResult(state: GameState): Promise<void> {
    return new Promise((resolve) => {
      const popup = state === GameState.Win ? this.winPopup : this.losePopup;
      if (!popup) {
        resolve();
        return;
      }

      this.hidePopups();

      popup.active = true;
      popup.scale = 0;
      popup.opacity = 0;

      cc.tween(popup)
        .to(0.3, { scale: 1, opacity: 255 }, { easing: "backOut" })
        .delay(0.1)
        .call(resolve)
        .start();
    });
  }

  hidePopups(): void {
    if (this.winPopup) this.winPopup.active = false;
    if (this.losePopup) this.losePopup.active = false;
  }
}
