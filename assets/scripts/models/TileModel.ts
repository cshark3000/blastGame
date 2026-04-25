export enum TileColor {
    Red    = 'red',
    Blue   = 'blue',
    Green  = 'green',
    Yellow = 'yellow',
    Purple = 'purple',
}

export enum TileType {
    Normal = 'normal',
    Super  = 'super', 
}

export enum SuperTileType {
    None   = 'none',
    Row    = 'row', 
    Col    = 'col',    
    Radius = 'radius', 
    All    = 'all',  
}

export class TileModel {
    color: TileColor;
    type: TileType;
    row: number;
    col: number;
    superType: SuperTileType;

    constructor(color: TileColor, row: number, col: number, type = TileType.Normal, superType: SuperTileType = SuperTileType.None) {
        this.color = color;
        this.type  = type;
        this.superType = superType;
        this.row   = row;
        this.col   = col;
    }

    clone(): TileModel {
        return new TileModel(this.color, this.row, this.col, this.type);
    }
}