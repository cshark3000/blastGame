import { BoardModel } from "../models/BoardModel";
import { GameModel, BoosterType } from "../models/GameModel";
import { IMoveCommand, MoveResult, CascadeData } from "./IMoveCommand";
import { IBombLogic, IFallLogic } from "../logic/ILogicInterfaces";
import { IBlastLogic } from "../logic/ILogicInterfaces";
import { TileModel } from "../models/TileModel";

export class BombCommand implements IMoveCommand {
    constructor(
        private _board: BoardModel,
        private _game: GameModel,
        private _bombLogic: IBombLogic,
        private _blastLogic: IBlastLogic,
        private _fallLogic: IFallLogic,
    ) {}

    execute(row: number, col: number): MoveResult | null {
        let totalScore = 0;
        const allBurned: TileModel[] = [];
        const allFallen: FallResult["fallen"] = [];
        const allSpawned: TileModel[] = [];
        const cascades: CascadeData[] = [];

        // Первый уровень - взрыв бомбы
        const result = this._bombLogic.burn(this._board, row, col, this._game.bombRadius);
        const cascadeScore = this._game.addCascadeScore(result.score, 0);
        totalScore += cascadeScore;
        
        allBurned.push(...result.burned);
        cascades.push({
            cascadeLevel: 0,
            burned: result.burned,
            fallen: [],
            spawned: [],
            score: cascadeScore,
        });

        this._game.spendBooster(BoosterType.Bomb);

        // Применяем гравитацию после взрыва
        const fallResult = this._fallLogic.applyGravity(this._board);
        allFallen.push(...fallResult.fallen);
        allSpawned.push(...fallResult.spawned);
        cascades[0].fallen = fallResult.fallen;
        cascades[0].spawned = fallResult.spawned;

        // Каскадные удаления (minGroupSize = 4)
        let cascadeIndex = 1;
        let hasCascade = this._blastLogic.hasAnyValidGroup(
            this._board,
            this._game.config.cascadeMinGroupSize,
        );

        while (hasCascade && this._game.isPlaying) {
            const cascadeGroups = this._findAllCascadeGroups(
                this._game.config.cascadeMinGroupSize,
            );

            if (cascadeGroups.length === 0) break;

            const cascadeBurned: TileModel[] = [];
            let cascadeScoreSum = 0;
            
            for (const group of cascadeGroups) {
                const groupBlastResult = this._blastLogic.burn(this._board, group);
                cascadeBurned.push(...groupBlastResult.burned);
                cascadeScoreSum += groupBlastResult.score;
            }

            const cascadeScore = this._game.addCascadeScore(cascadeScoreSum, cascadeIndex);
            totalScore += cascadeScore;

            const cascadeFallResult = this._fallLogic.applyGravity(this._board);
            
            allBurned.push(...cascadeBurned);
            allFallen.push(...cascadeFallResult.fallen);
            allSpawned.push(...cascadeFallResult.spawned);

            cascades.push({
                cascadeLevel: cascadeIndex,
                burned: cascadeBurned,
                fallen: cascadeFallResult.fallen,
                spawned: cascadeFallResult.spawned,
                score: cascadeScore,
            });

            cascadeIndex++;

            hasCascade = this._blastLogic.hasAnyValidGroup(
                this._board,
                this._game.config.cascadeMinGroupSize,
            );
        }

        const hasGroup = this._blastLogic.hasAnyValidGroup(
            this._board,
            this._game.config.minGroupSize,
        );
        const state = this._game.evaluateState(hasGroup);

        return {
            score: totalScore,
            burned: allBurned,
            fallen: allFallen,
            spawned: allSpawned,
            superTileSpawned: null,
            state,
            cascades,
        };
    }

    private _findAllCascadeGroups(minGroupSize: number): TileModel[][] {
        const visited = new Set<string>();
        const groups: TileModel[][] = [];

        for (let r = 0; r < this._board.rows; r++) {
            for (let c = 0; c < this._board.cols; c++) {
                const key = `${r}_${c}`;
                if (visited.has(key)) continue;

                const tile = this._board.getTile(r, c);
                if (!tile) continue;

                const group = this._blastLogic.findGroup(this._board, r, c, minGroupSize);
                
                if (group.length >= minGroupSize) {
                    groups.push(group);
                    for (const g of group) {
                        visited.add(`${g.row}_${g.col}`);
                    }
                } else {
                    visited.add(key);
                }
            }
        }

        return groups;
    }
}
