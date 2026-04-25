import TileView from './TileView';

export default class TilePool {
    private _pool: TileView[] = [];
    private _prefab: cc.Prefab;
    private _parent: cc.Node;

    constructor(prefab: cc.Prefab, parent: cc.Node) {
        this._prefab = prefab;
        this._parent = parent;
    }

    get(): TileView {
        if (this._pool.length > 0) {
            const view = this._pool.pop()!;
            view.node.active = true;
            return view;
        }
        const node = cc.instantiate(this._prefab);
        this._parent.addChild(node);
        return node.getComponent(TileView)!;
    }

    put(view: TileView): void {
        view.node.active = false;
        this._pool.push(view);
    }
}