import { BoardModel } from "../models/BoardModel";
import { GameModel } from "../models/GameModel";
import { IMoveCommand, MoveResult, CascadeData } from "./IMoveCommand";
import {
  IFallLogic,
  ISuperTileLogic,
} from "../logic/ILogicInterfaces";
import { IBlastLogic } from "../logic/ILogicInterfaces";
import { FallResult } from "../logic/ILogicResult";
import { TileModel } from "../models/TileModel";

export class NormalClickCommand implements IMoveCommand {
  constructor(
    private _board: BoardModel,
    private _game: GameModel,
    private _blastLogic: IBlastLogic,
    private _fallLogic: IFallLogic,
    private _superTileLogic: ISuperTileLogic,
  ) {}

  execute(tile: TileModel, group: TileModel[]): MoveResult {
    console.log(`execute NormalClick`);
    let totalScore = 0;
    const allBurned: TileModel[] = [];
    const allFallen: FallResult["fallen"] = [];
    const allSpawned: TileModel[] = [];
    const cascades: CascadeData[] = [];
    let superTileSpawned: TileModel | null = null;

    // Первый уровень - клик игрока (minGroupSize = 3)
    let blastResult = this._blastLogic.burn(this._board, group);
    console.log(`blastRes:`);
    console.log(blastResult);
    const cascadeLevel = 0;
    const cascadeScore = this._game.addCascadeScore(blastResult.score, cascadeLevel);
    totalScore += cascadeScore;
    
    allBurned.push(...blastResult.burned);
    
    cascades.push({
      cascadeLevel,
      burned: blastResult.burned,
      fallen: [],
      spawned: [],
      score: cascadeScore,
    });

    this._game.spendMove();

    // Обрабатываем каскады
    let currentFallResult = this._fallLogic.applyGravity(this._board);
    console.log(`currFallRes:`);
    console.log(currentFallResult);
    allFallen.push(...currentFallResult.fallen);
    allSpawned.push(...currentFallResult.spawned);

    // Обновляем первый каскад с данными о падении
    cascades[0].fallen = currentFallResult.fallen;
    cascades[0].spawned = currentFallResult.spawned;

    // Пытаемся создать супер-тайл после первого клика
    superTileSpawned = this._superTileLogic.tryCreateSuperTile(
      this._board,
      group,
      tile.row,
      tile.col,
    );

    // Каскадные удаления (minGroupSize = 4)
    let cascadeIndex = 1;
    let hasCascade = this._blastLogic.hasAnyValidGroup(
      this._board,
      this._game.config.cascadeMinGroupSize,
    );
     console.log(`hasCascade is ${hasCascade}`);

    while (hasCascade && this._game.isPlaying) {
       console.log(`while hasCascade`);
      // Находим все группы для каскада
      const cascadeGroups = this._findAllCascadeGroups(
        this._board,
        this._game.config.cascadeMinGroupSize,
      );
 console.log(`cascaddeGroups:`);
 console.log(cascadeGroups);
      if (cascadeGroups.length === 0) break;

      // Сжигаем все группы каскада
      const cascadeBurned: TileModel[] = [];
      let cascadeScoreSum = 0;
      let cascadeFallResult: FallResult;
      console.log(`burningCascadeGroups`);
    //  for (const group of cascadeGroups) {
// console.log(`for group`);
// console.log(group);
        const groupBlastResult = this._blastLogic.burn(this._board, cascadeGroups[0]);
        console.log(`result`);
        console.log(groupBlastResult);
        cascadeBurned.push(...groupBlastResult.burned);
        cascadeScoreSum += groupBlastResult.score;
cascadeFallResult = this._fallLogic.applyGravity(this._board);
      //}

      // Начисляем очки с учетом уровня каскада
      const cascadeScore = this._game.addCascadeScore(cascadeScoreSum, cascadeIndex);
      totalScore += cascadeScore;
console.log(`apply Gravity after Cascade`);
      // Применяем гравитацию после каскада
     //const cascadeFallResult = this._fallLogic.applyGravity(this._board);
      
      allBurned.push(...cascadeBurned);
      allFallen.push(...cascadeFallResult!.fallen);
      allSpawned.push(...cascadeFallResult!.spawned);

      cascades.push({
        cascadeLevel: cascadeIndex,
        burned: cascadeBurned,
        fallen: cascadeFallResult.fallen,
        spawned: cascadeFallResult.spawned,
        score: cascadeScore,
      });

      cascadeIndex++;

      // Проверяем, есть ли еще каскады
      hasCascade = this._blastLogic.hasAnyValidGroup(
        this._board,
        this._game.config.cascadeMinGroupSize,
      );
    }

    const hasGroup = this._blastLogic.hasAnyValidGroup(this._board);
    const state = this._game.evaluateState(hasGroup);

    return {
      score: totalScore,
      burned: allBurned,
      fallen: allFallen,
      spawned: allSpawned,
      superTileSpawned,
      state,
      cascades,
    };
  }

  /**
   * Находит все группы тайлов для каскадного удаления
   */
  private _findAllCascadeGroups(
    board: BoardModel,
    minGroupSize: number,
  ): TileModel[][] {
    const visited = new Set<string>();
    const groups: TileModel[][] = [];
     console.log(`_findAllCascadeGroups`);

    for (let r = 0; r < board.rows; r++) {
      for (let c = 0; c < board.cols; c++) {
        const key = `${r}_${c}`;
        if (visited.has(key)) continue;

        const tile = board.getTile(r, c);
        if (!tile) continue;

        const group = this._blastLogic.findGroup(board, r, c, minGroupSize);
        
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
