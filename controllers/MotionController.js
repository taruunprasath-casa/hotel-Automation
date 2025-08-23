"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MotionController = void 0;
class MotionController {
    hotel;
    noMotionTimers = new Map();
    NO_MOTION_TIMEOUT = 5_000;
    constructor(hotel) {
        this.hotel = hotel;
    }
    processMotion(floorId, subCorridorId) {
        const floor = this.hotel.getFloor(floorId);
        const sc = floor.subCorridors[subCorridorId - 1];
        if (!sc) {
            throw new Error(`SubCorridor ${subCorridorId} not found on floor ${floorId}`);
        }
        sc.light.turnOn();
        sc.ac.turnOn();
        floor.optimizePower();
        this.triggerTimerForNoMotion(floorId, subCorridorId);
        this.printState(`Motion detected in Floor ${floorId}, Sub Corridor ${subCorridorId}`);
    }
    triggerTimerForNoMotion(floorId, subCorridorId) {
        const key = `${floorId}-${subCorridorId}`;
        if (this.noMotionTimers.has(key)) {
            clearTimeout(this.noMotionTimers.get(key));
        }
        const timer = setTimeout(() => {
            this.printState(`No motion timeout reached for Floor ${floorId}, Sub Corridor ${subCorridorId}`);
            this.processNoMotion(floorId, subCorridorId);
            this.noMotionTimers.delete(key);
        }, this.NO_MOTION_TIMEOUT);
        this.noMotionTimers.set(key, timer);
    }
    processNoMotion(floorId, subCorridorId) {
        const floor = this.hotel.getFloor(floorId);
        const sc = floor.subCorridors[subCorridorId - 1];
        if (!sc) {
            throw new Error(`SubCorridor ${subCorridorId} not found on floor ${floorId}`);
        }
        sc.light.turnOff();
        sc.ac.turnOn();
        floor.restoreACs();
        this.printState(`No motion detected in Floor ${floorId}, Sub Corridor ${subCorridorId}`);
    }
    printState(message) {
        if (message) {
            console.log(message);
        }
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