import { Hotel } from "../models/Hotel";
export declare class MotionController {
    private hotel;
    private noMotionTimers;
    private readonly NO_MOTION_TIMEOUT;
    constructor(hotel: Hotel);
    processMotion(floorId: number, subCorridorId: number): void;
    triggerTimerForNoMotion(floorId: number, subCorridorId: number): void;
    processNoMotion(floorId: number, subCorridorId: number): void;
    printState(message?: string): void;
}
//# sourceMappingURL=MotionController.d.ts.map