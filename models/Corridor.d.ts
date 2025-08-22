import { AC, Light } from "./Device";
export declare abstract class Corridor {
    light: Light;
    ac: AC;
    abstract getName(): string;
}
export declare class MainCorridor extends Corridor {
    number: number;
    constructor(number: number);
    getName(): string;
}
export declare class SubCorridor extends Corridor {
    number: number;
    constructor(number: number);
    getName(): string;
}
//# sourceMappingURL=Corridor.d.ts.map