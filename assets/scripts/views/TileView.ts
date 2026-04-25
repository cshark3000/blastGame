const { ccclass, property } = cc._decorator;
import { TileModel, SuperTileType } from '../models/TileModel';

@ccclass('ColorEntry')
class ColorEntry {
    
    @property({ type: String })
    color: String = "";

    @property(cc.SpriteFrame)
    frame: cc.SpriteFrame;
}

@ccclass
export default class TileView extends cc.Component {

    @property({ type: [ColorEntry] })
    colorMap: ColorEntry[] = [];

    @property({ type: [cc.SpriteFrame] })
    superFrames: cc.SpriteFrame[] = [];

    private _model: TileModel;
    private _sprite: cc.Sprite;
    private _onClick: (row: number, col: number) => void;

    private get sprite(): cc.Sprite {
    if (!this._sprite) {
        this._sprite = this.getComponent(cc.Sprite);
    }
    return this._sprite;
}

    onLoad() {
        this.sprite;
        this.node.on(cc.Node.EventType.TOUCH_END, this._handleClick, this);
    }

    init(model: TileModel, onClick: (r: number, c: number) => void): void {
        this._model   = model;
        this._onClick = onClick;
        this.node.opacity = 255;
        this.node.scale   = 1;
        this.node.color   = cc.color(255, 255, 255);

        const entry = this.colorMap.find(e => e.color === model.color);
        if (entry && this.sprite) this.sprite.spriteFrame = entry.frame;
    }

    private _handleClick(): void {
        this._onClick(this._model.row, this._model.col);
    }

    playBurnAnimation(): Promise<void> {
        return new Promise(resolve => {
            cc.tween(this.node)
                .to(0.1, { scale: 1.2 })
                .to(0.2, { scale: 0, opacity: 0 })
                .call(resolve)
                .start();
        });
    }

    playSpawnAnimation(): Promise<void> {
        this.node.scale   = 0;
        this.node.opacity = 0;
        return new Promise(resolve => {
            cc.tween(this.node)
                .to(0.2, { scale: 1.1, opacity: 255 }, { easing: 'backOut' })
                .to(0.1, { scale: 1 })
                .call(resolve)
                .start();
        });
    }

    playShakeAnimation(): Promise<void> {
        const originalX = this.node.x;
        return new Promise(resolve => {
            cc.tween(this.node)
                .to(0.05, { x: originalX + 8 })
                .to(0.05, { x: originalX - 8 })
                .to(0.05, { x: originalX + 5 })
                .to(0.05, { x: originalX })
                .call(resolve)
                .start();
        });
    }

    setHighlight(active: boolean): void {
    if (active) {
        this.node.color = cc.color(255, 255, 100);
        cc.tween(this.node)
            .repeatForever(
                cc.tween()
                    .to(0.4, { scale: 1.15 })
                    .to(0.4, { scale: 1.0  })
            )
            .start();
    } else {
        cc.Tween.stopAllByTarget(this.node);
        this.node.color = cc.color(255, 255, 255);
        this.node.scale = 1;
    }
}

setSuperStyle(superType: SuperTileType): void {
    this.node.color = cc.color(255, 215, 0);

    const indexMap: Partial<Record<SuperTileType, number>> = {
        [SuperTileType.Row]:    0,
        [SuperTileType.Col]:    1,
        [SuperTileType.Radius]: 2,
        [SuperTileType.All]:    3,
    };

    const idx = indexMap[superType];
    if (idx !== undefined && this.superFrames[idx] && this.sprite) {
        this.sprite.spriteFrame = this.superFrames[idx];
    }
}

playSuperSpawnAnimation(): Promise<void> {
    this.node.scale = 0;
    return new Promise(resolve => {
        cc.tween(this.node)
            .to(0.2, { scale: 1.3 }, { easing: 'backOut' })
            .to(0.1, { scale: 1.0 })
            .to(0.1, { scale: 1.1 })
            .to(0.1, { scale: 1.0 })
            .call(resolve)
            .start();
    });
}

playSuperActivationAnimation(): Promise<void> {
    return new Promise(resolve => {
        cc.tween(this.node)
            .to(0.1, { scale: 1.4, opacity: 255 })
            .to(0.2, { scale: 0,   opacity: 0   })
            .call(resolve)
            .start();
    });
}

    onDestroy() {
        this.node.off(cc.Node.EventType.TOUCH_END, this._handleClick, this);
    }
}