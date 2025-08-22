"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MotionController = void 0;
class MotionController {
    hotel;
    constructor(hotel) {
        this.hotel = hotel;
    }
    processMotion(floorId, subCorridorId) {
        const floor = this.hotel.getFloor(floorId);
        const sc = floor.subCorridors[subCorridorId - 1];
        if (!sc)
            throw new Error(`SubCorridor ${subCorridorId} not found on floor ${floorId}`);
        sc.light.turnOn();
        sc.ac.turnOn();
        floor.optimizePower();
        this.printState();
    }
    processNoMotion(floorId, subCorridorId) {
        const floor = this.hotel.getFloor(floorId);
        const sc = floor.subCorridors[subCorridorId - 1];
        if (!sc)
            throw new Error(`SubCorridor ${subCorridorId} not found on floor ${floorId}`);
        sc.light.turnOff();
        sc.ac.turnOn();
        floor.restoreACs();
        this.printState();
    }
    printState() {
        for (const floor of this.hotel.floors) {
            console.log(`Floor ${floor.number}`);
            for (const mc of floor.mainCorridors) {
                console.log(`${mc.getName()} Light:${mc.light.getStatus()} AC:${mc.ac.getStatus()}`);
            }
            for (const sc of floor.subCorridors) {
                console.log(`${sc.getName()} Light:${sc.light.getStatus()} AC:${sc.ac.getStatus()}`);
            }
        }
    }
}
exports.MotionController = MotionController;
//# sourceMappingURL=MotionController.js.map