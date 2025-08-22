"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubCorridor = exports.MainCorridor = exports.Corridor = void 0;
const Device_1 = require("./Device");
class Corridor {
    light = new Device_1.Light();
    ac = new Device_1.AC();
}
exports.Corridor = Corridor;
class MainCorridor extends Corridor {
    number;
    constructor(number) {
        super();
        this.number = number;
        this.light.turnOn();
        this.ac.turnOn();
    }
    getName() {
        return `Main corridor ${this.number}`;
    }
}
exports.MainCorridor = MainCorridor;
class SubCorridor extends Corridor {
    number;
    constructor(number) {
        super();
        this.number = number;
        this.ac.turnOn();
    }
    getName() {
        return `Sub corridor ${this.number}`;
    }
}
exports.SubCorridor = SubCorridor;
//# sourceMappingURL=Corridor.js.map