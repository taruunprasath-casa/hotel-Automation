"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Floor = void 0;
const Device_1 = require("./Device");
class Floor {
    number;
    mainCorridors = [];
    subCorridors = [];
    constructor(number) {
        this.number = number;
    }
    addMainCorridor(corridor) {
        this.mainCorridors.push(corridor);
    }
    addSubCorridor(corridor) {
        this.subCorridors.push(corridor);
    }
    getMaxAllowedPower() {
        return this.mainCorridors.length * 15 + this.subCorridors.length * 10;
    }
    getCurrentPower() {
        return [...this.mainCorridors, ...this.subCorridors].reduce((sum, corridor) => sum +
            corridor.light.getPowerConsumption() +
            corridor.ac.getPowerConsumption(), 0);
    }
    optimizePower() {
        while (this.getCurrentPower() > this.getMaxAllowedPower()) {
            const sc = this.subCorridors.find((c) => c.ac.getStatus() === Device_1.DeviceStatus.ON);
            if (!sc)
                break;
            sc.ac.turnOff();
        }
    }
    restoreACs() {
        for (const sc of this.subCorridors) {
            if (sc.ac.getStatus() !== Device_1.DeviceStatus.ON) {
                sc.ac.turnOn();
            }
            if (this.getCurrentPower() > this.getMaxAllowedPower()) {
                sc.ac.turnOff();
                break;
            }
        }
    }
}
exports.Floor = Floor;
//# sourceMappingURL=Floor.js.map