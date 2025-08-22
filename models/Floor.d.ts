import { MainCorridor, SubCorridor } from "./Corridor";
export interface IFloor {
    number: number;
    mainCorridors: MainCorridor[];
    subCorridors: SubCorridor[];
}
export declare class Floor implements IFloor {
    number: number;
    mainCorridors: MainCorridor[];
    subCorridors: SubCorridor[];
    constructor(number: number);
    addMainCorridor(corridor: MainCorridor): void;
    addSubCorridor(corridor: SubCorridor): void;
    getMaxAllowedPower(): number;
    getCurrentPower(): number;
    optimizePower(): void;
    restoreACs(): void;
}
//# sourceMappingURL=Floor.d.ts.map