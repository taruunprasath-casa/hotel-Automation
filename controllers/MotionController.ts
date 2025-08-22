import { Hotel } from "../models/Hotel";
import { Floor } from "../models/Floor";
import { SubCorridor } from "../models/Corridor";

export class MotionController {
  constructor(private hotel: Hotel) {}

  processMotion(floorId: number, subCorridorId: number): void {
    const floor: Floor = this.hotel.getFloor(floorId);
    const sc: SubCorridor | undefined = floor.subCorridors[subCorridorId - 1];

    if (!sc)
      throw new Error(
        `SubCorridor ${subCorridorId} not found on floor ${floorId}`
      );

  
    sc.light.turnOn();
    sc.ac.turnOn();
    floor.optimizePower();

    this.printState();
  }

processNoMotion(floorId: number, subCorridorId: number): void {
  const floor: Floor = this.hotel.getFloor(floorId);
  const sc: SubCorridor | undefined = floor.subCorridors[subCorridorId - 1];

  if (!sc) throw new Error(`SubCorridor ${subCorridorId} not found on floor ${floorId}`);

  sc.light.turnOff();
  sc.ac.turnOn();
  floor.restoreACs();
  this.printState();
}


  printState(): void {
    for (const floor of this.hotel.floors) {
      console.log(`Floor ${floor.number}`);
      for (const mc of floor.mainCorridors) {
        console.log(
          `${mc.getName()} Light:${mc.light.getStatus()} AC:${mc.ac.getStatus()}`
        );
      }
      for (const sc of floor.subCorridors) {
        console.log(
          `${sc.getName()} Light:${sc.light.getStatus()} AC:${sc.ac.getStatus()}`
        );
      }
    }
  }
}
