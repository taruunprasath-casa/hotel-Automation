export declare enum DeviceStatus {
    ON = "ON",
    OFF = "OFF"
}
export declare class Device {
    private deviceStatus;
    private powerConsumption;
    constructor(deviceStatus: DeviceStatus, powerConsumption: number);
    turnOn(): void;
    turnOff(): void;
    getPowerConsumption(): number;
    getStatus(): DeviceStatus;
}
export declare class Light extends Device {
    constructor();
}
export declare class AC extends Device {
    constructor();
}
//# sourceMappingURL=Device.d.ts.map