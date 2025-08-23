"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AC = exports.Light = exports.Device = exports.DeviceStatus = void 0;
var DeviceStatus;
(function (DeviceStatus) {
    DeviceStatus["ON"] = "ON";
    DeviceStatus["OFF"] = "OFF";
})(DeviceStatus = exports.DeviceStatus || (exports.DeviceStatus = {}));
class Device {
    deviceStatus;
    powerConsumption;
    constructor(deviceStatus, powerConsumption) {
        this.deviceStatus = deviceStatus;
        this.powerConsumption = powerConsumption;
    }
    turnOn() {
        this.deviceStatus = DeviceStatus.ON;
    }
    turnOff() {
        this.deviceStatus = DeviceStatus.OFF;
    }
    getPowerConsumption() {
        return this.deviceStatus == DeviceStatus.ON ? this.powerConsumption : 0;
    }
    getStatus() {
        return this.deviceStatus;
    }
}
exports.Device = Device;
class Light extends Device {
    constructor() {
        super(DeviceStatus.OFF, 5);
    }
}
exports.Light = Light;
class AC extends Device {
    constructor() {
        super(DeviceStatus.OFF, 10);
    }
}
exports.AC = AC;
//# sourceMappingURL=Device.js.map