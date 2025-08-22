export enum DeviceStatus {
  ON = "ON",
  OFF = "OFF",
}
export class Device {
  private deviceStatus: DeviceStatus;
  private powerConsumption: number;

  constructor(deviceStatus: DeviceStatus, powerConsumption: number) {
    this.deviceStatus = deviceStatus;
    this.powerConsumption = powerConsumption;
  }

  turnOn(): void {
    this.deviceStatus = DeviceStatus.ON;
  }

  turnOff(): void {
    this.deviceStatus = DeviceStatus.OFF;
  }

  getPowerConsumption() {
    return this.deviceStatus == DeviceStatus.ON ? this.powerConsumption : 0;
  }
  getStatus(): DeviceStatus {
    return this.deviceStatus;
  }

}

export class Light extends Device {
  constructor() {
    super(DeviceStatus.OFF, 5);
  }
}

export class AC extends Device {
  constructor() {
    super(DeviceStatus.OFF, 10);
  }
}
