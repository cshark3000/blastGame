const { ccclass, property } = cc._decorator;

import { BoardModel } from '../models/BoardModel';
import { TileModel }  from '../models/TileModel';
import TileView       from './TileView';
import TilePool       from './TilePool';

@ccclass
export default class BoardView extends cc.Component {

    @property(cc.Prefab)
    tilePrefab: cc.Prefab;

    @property
    tileSize: number = 80;

    @property
    tileGap: number  = 4;

    private _pool:      TilePool;
    private _tileViews: Map<string, TileView> = new Map();
    private _onTileClicked: (row: number, col: number) => void;
    private _boardRows: number;
    private _boardCols: number;

    init(board: BoardModel, onTileClicked: (r: number, c: number) => void): void {
        this._boardRows = board.rows;
        this._boardCols = board.cols;
        this._onTileClicked = onTileClicked;
        this._pool = new TilePool(this.tilePrefab, this.node);
       
        this._tileViews.forEach(v => this._pool.put(v));
        this._tileViews.clear();

        for (let r = 0; r < board.rows; r++) {
            for (let c = 0; c < board.cols; c++) {
                const tile = board.getTile(r, c);
                if (tile) this._createTileView(tile, board.rows, board.cols);
            }
        }
    }

    private _createTileView(tile: TileModel, totalRows: number, totalCols: number): TileView {
        const view = this._pool.get();
        view.init(tile, (r, c) => this._onTileClicked(r, c));
        view.node.setPosition(this._tilePosition(tile.row, tile.col, totalRows, totalCols));
        this._tileViews.set(this._key(tile.row, tile.col), view);
        return view;
    }

    private _tilePosition(row: number, col: number, totalRows: number, totalCols: number): cc.Vec2 {
        const step = this.tileSize + this.tileGap;
        const x = (col - (totalCols - 1) / 2) * step;
        const y = ((totalRows - 1) / 2 - row) * step;
        return cc.v2(x, y);
    }

    async animateBurn(tiles: TileModel[]): Promise<void> {
        const promises = tiles.map(tile => {
            const view = this._tileViews.get(this._key(tile.row, tile.col));
            if (!view) return Promise.resolve();
            this._tileViews.delete(this._key(tile.row, tile.col));
            return view.playBurnAnimation().then(() => this._pool.put(view));
        });
        await Promise.all(promises);
    }

    async animateFall(fallen: Array<{tile: TileModel; fromRow: number; toRow: number}>): Promise<void> {
        const promises = fallen.map(({ tile, fromRow, toRow }) => {
            const view = this._tileViews.get(this._key(fromRow, tile.col));
            if (!view) return Promise.resolve();
            this._tileViews.delete(this._key(fromRow, tile.col));
            this._tileViews.set(this._key(toRow, tile.col), view);

            const targetPos = this._tilePosition(toRow, tile.col, this._boardRows, this._boardCols);
            return new Promise<void>(resolve => {
                cc.tween(view.node)
                    .to(0.25, { position: cc.v3(targetPos.x, targetPos.y, 0) }, { easing: 'cubicIn' })
                    .call(resolve)
                    .start();
            });
        });
        await Promise.all(promises);
    }

    async animateSpawn(spawned: TileModel[]): Promise<void> {
        const promises = spawned.map(tile => {
            const view = this._createTileView(tile, 9, 7);
            return view.playSpawnAnimation();
        });
        await Promise.all(promises);
    }

    async animateInvalidClick(row: number, col: number): Promise<void> {
        const view = this._tileViews.get(this._key(row, col));
        if (!view) return;
        return view.playShakeAnimation();
    }

    async animateShuffle(board: BoardModel): Promise<void> {
    const shrinkPromises: Promise<void>[] = [];
    this._tileViews.forEach(view => {
        shrinkPromises.push(new Promise(resolve => {
            cc.tween(view.node)
                .to(0.15, { scale: 0 })
                .call(resolve)
                .start();
        }));
    });
    await Promise.all(shrinkPromises);

    this._tileViews.clear();
    for (let r = 0; r < board.rows; r++) {
        for (let c = 0; c < board.cols; c++) {
            const tile = board.getTile(r, c);
            if (!tile) continue;
        }
    }

    this._tileViews.forEach(v => this._pool.put(v));
    this._tileViews.clear();

    const spawnPromises: Promise<void>[] = [];
    for (let r = 0; r < board.rows; r++) {
        for (let c = 0; c < board.cols; c++) {
            const tile = board.getTile(r, c);
            if (tile) {
                const view = this._createTileView(tile, board.rows, board.cols);
                spawnPromises.push(view.playSpawnAnimation());
            }
        }
    }
    await Promise.all(spawnPromises);
}

async animateBomb(row: number, col: number, radius: number): Promise<void> {
    const centerPos = this._tilePosition(row, col, this._boardRows, this._boardCols);

    const flash = new cc.Node('BombFlash');
    flash.parent = this.node;
    flash.setPosition(centerPos.x, centerPos.y);

    const sprite = flash.addComponent(cc.Sprite);
    flash.color  = cc.color(255, 200, 0);
    flash.width  = (radius * 2 + 1) * (this.tileSize + this.tileGap);
    flash.height = flash.width;
    flash.opacity = 200;

    await new Promise<void>(resolve => {
        cc.tween(flash)
            .to(0.1, { scale: 1.3, opacity: 255 })
            .to(0.2, { scale: 0,   opacity: 0   })
            .call(() => { flash.destroy(); resolve(); })
            .start();
    });
}

highlightTile(row: number, col: number, highlighted: boolean): void {
    const view = this._tileViews.get(this._key(row, col));
    if (!view) return;
    view.setHighlight(highlighted);
}

async animateTeleport(rowA: number, colA: number, rowB: number, colB: number): Promise<void> {
    const viewA = this._tileViews.get(this._key(rowA, colA));
    const viewB = this._tileViews.get(this._key(rowB, colB));
    if (!viewA || !viewB) return;

    const posA = this._tilePosition(rowA, colA, this._boardRows, this._boardCols);
    const posB = this._tilePosition(rowB, colB, this._boardRows, this._boardCols);

    this._tileViews.delete(this._key(rowA, colA));
    this._tileViews.delete(this._key(rowB, colB));
    this._tileViews.set(this._key(rowB, colB), viewA);
    this._tileViews.set(this._key(rowA, colA), viewB);

    await Promise.all([
        new Promise<void>(resolve => {
            cc.tween(viewA.node)
                .to(0.3, { position: cc.v3(posB.x, posB.y, 0) }, { easing: 'cubicInOut' })
                .call(resolve)
                .start();
        }),
        new Promise<void>(resolve => {
            cc.tween(viewB.node)
                .to(0.3, { position: cc.v3(posA.x, posA.y, 0) }, { easing: 'cubicInOut' })
                .call(resolve)
                .start();
        }),
    ]);
}

async animateSuperTileSpawn(tile: TileModel): Promise<void> {
    const view = this._tileViews.get(this._key(tile.row, tile.col));
    if (!view) return;

    view.setSuperStyle(tile.superType);
    return view.playSuperSpawnAnimation();
}

async animateSuperTileActivation(row: number, col: number): Promise<void> {
    const view = this._tileViews.get(this._key(row, col));
    if (!view) return;
    return view.playSuperActivationAnimation();
}

    private _key(row: number, col: number): string {
        return `${row}_${col}`;
    }
}