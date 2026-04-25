export enum GameState {
    Playing = 'playing',
    Win     = 'win',
    Lose    = 'lose',
}

export interface GameConfig {
    rows: number;
    cols: number;
    targetScore: number;
    maxMoves: number;
}

export enum BoosterType {
    None     = 'none',
    Bomb     = 'bomb',
    Teleport = 'teleport',
}

export class GameModel {
    readonly config: GameConfig;
    static readonly MAX_SHUFFLES = 3;
    static readonly MAX_BOMB_COUNT     = 3;
    static readonly MAX_TELEPORT_COUNT = 5; 

    private _score:     number    = 0;
    private _movesLeft: number;
    private _state:     GameState = GameState.Playing;
    private _shufflesLeft: number = GameModel.MAX_SHUFFLES;
    private _activeBooster: BoosterType = BoosterType.None;
    private _bombRadius: number = 2; // радиус бомбы
    private _bombCount:     number = GameModel.MAX_BOMB_COUNT;
    private _teleportCount: number = GameModel.MAX_TELEPORT_COUNT;
 

    constructor(config: GameConfig) {
        this.config     = config;
        this._movesLeft = config.maxMoves;
    }

    get score():     number    { return this._score; }
    get movesLeft(): number    { return this._movesLeft; }
    get state():     GameState { return this._state; }
    get isPlaying(): boolean   { return this._state === GameState.Playing; }
    get shufflesLeft(): number { return this._shufflesLeft; }
    get activeBooster(): BoosterType { return this._activeBooster; }
    get bombRadius():    number       { return this._bombRadius; }
    get bombCount():     number { return this._bombCount; }
    get teleportCount(): number { return this._teleportCount; }


    addScore(points: number): void {
        this._score += points;
    }

    spendMove(): void {
        this._movesLeft = Math.max(0, this._movesLeft - 1);
    }

    evaluateState(hasValidGroup: boolean): GameState {
        if (this._score >= this.config.targetScore) {
            this._state = GameState.Win;
        } else if (this._movesLeft <= 0 || !hasValidGroup) {
            this._state = GameState.Lose;
        }
        return this._state;
    }

    useShuffle(): boolean {
        if (this._shufflesLeft <= 0) return false;
        this._shufflesLeft--;
        return true;
    }

    activateBooster(type: BoosterType): void {
        if (type === BoosterType.Bomb     && this._bombCount     <= 0) return;
        if (type === BoosterType.Teleport && this._teleportCount <= 0) return;

        this._activeBooster = this._activeBooster === type
            ? BoosterType.None
            : type;
    }

    spendBooster(type: BoosterType): void {
        if (type === BoosterType.Bomb)     this._bombCount     = Math.max(0, this._bombCount     - 1);
        if (type === BoosterType.Teleport) this._teleportCount = Math.max(0, this._teleportCount - 1);
    }

    deactivateBooster(): void {
        this._activeBooster = BoosterType.None;
    }

    reset(): void {
        this._score     = 0;
        this._movesLeft = this.config.maxMoves;
        this._state     = GameState.Playing;
        this._shufflesLeft = GameModel.MAX_SHUFFLES;
        this._activeBooster  = BoosterType.None;
        this._bombCount      = GameModel.MAX_BOMB_COUNT;    
        this._teleportCount  = GameModel.MAX_TELEPORT_COUNT; 
    }
}