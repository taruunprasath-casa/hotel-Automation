import { MainCorridor, SubCorridor } from "./Corridor";
import { Floor } from "./Floor";

export interface IHotel {
  floors: Floor[];
  addFloor(floor: Floor): void;
  getFloor(floorId: number): Floor;
}

export class Hotel implements IHotel {
  floors: Floor[] = [];

  addFloor(floor: Floor): void {
    this.floors.push(floor);
  }

  getFloor(floorId: number): Floor {
    const floor = this.floors[floorId - 1];
    if (!floor) {
      throw new Error(`Floor with id ${floorId} does not exist.`);
    }
    return floor;
  }
}

export class HotelBuilder {
  static buildHotel(
    floors: number,
    mainPerFloor: number,
    subPerFloor: number
  ): Hotel {
    const hotel = new Hotel();

    for (let f = 1; f <= floors; f++) {
      const floor = new Floor(f);

      for (let m = 1; m <= mainPerFloor; m++) {
        floor.addMainCorridor(new MainCorridor(m));
      }

      for (let s = 1; s <= subPerFloor; s++) {
        floor.addSubCorridor(new SubCorridor(s));
      }

      hotel.addFloor(floor);
    }

    return hotel;
  }
}
