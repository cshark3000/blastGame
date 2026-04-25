import { TileModel } from "../models/TileModel";

export interface BlastResult {
  burned: TileModel[];
  score: number;
}

export interface FallResult {
  fallen: Array<{ tile: TileModel; fromRow: number; toRow: number }>;
  spawned: TileModel[];
}

export interface BombResult {
  burned: TileModel[];
  score: number;
}

export interface TeleportResult {
  tileA: TileModel;
  tileB: TileModel;
}

export interface SuperTileResult {
  burned: TileModel[];
  score: number;
}

export interface GameAction {
  type: "burn" | "fall" | "spawn" | "super";
  tiles?: TileModel[];
}
