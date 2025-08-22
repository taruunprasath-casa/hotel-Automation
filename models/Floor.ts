import { MainCorridor, SubCorridor } from "./Corridor";
import { DeviceStatus } from "./Device";

export interface IFloor {
  number: number;
  mainCorridors: MainCorridor[];
  subCorridors: SubCorridor[];
}

export class Floor implements IFloor {
  number: number;
  mainCorridors: MainCorridor[] = [];
  subCorridors: SubCorridor[] = [];

  constructor(number: number) {
    this.number = number;
  }

  addMainCorridor(corridor: MainCorridor): void {
    this.mainCorridors.push(corridor);
  }

  addSubCorridor(corridor: SubCorridor): void {
    this.subCorridors.push(corridor);
  }

  getMaxAllowedPower(): number {
    return this.mainCorridors.length * 15 + this.subCorridors.length * 10;
  }

  getCurrentPower(): number {
    return [...this.mainCorridors, ...this.subCorridors].reduce(
      (sum, corridor) =>
        sum +
        corridor.light.getPowerConsumption() +
        corridor.ac.getPowerConsumption(),
      0
    );
  }

  optimizePower(): void {
    while (this.getCurrentPower() > this.getMaxAllowedPower()) {
      const sc = this.subCorridors.find(
        (c) => c.ac.getStatus() === DeviceStatus.ON
      );
      if (!sc) break;
      sc.ac.turnOff();
    }
  }

  restoreACs(): void {
    for (const sc of this.subCorridors) {
      if (sc.ac.getStatus() !== DeviceStatus.ON) {
        sc.ac.turnOn();
      }
      if (this.getCurrentPower() > this.getMaxAllowedPower()) {
        sc.ac.turnOff();
        break;
      }
    }
  }
}
