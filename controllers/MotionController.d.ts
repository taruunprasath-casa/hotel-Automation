import { Hotel } from "../models/Hotel";
export declare class MotionController {
    private hotel;
    constructor(hotel: Hotel);
    processMotion(floorId: number, subCorridorId: number): void;
    processNoMotion(floorId: number, subCorridorId: number): void;
    printState(): void;
}
//# sourceMappingURL=MotionController.d.ts.map