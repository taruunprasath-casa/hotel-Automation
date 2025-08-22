import { Floor } from "./Floor";
export interface IHotel {
    floors: Floor[];
    addFloor(floor: Floor): void;
    getFloor(floorId: number): Floor;
}
export declare class Hotel implements IHotel {
    floors: Floor[];
    addFloor(floor: Floor): void;
    getFloor(floorId: number): Floor;
}
export declare class HotelBuilder {
    static buildHotel(floors: number, mainPerFloor: number, subPerFloor: number): Hotel;
}
//# sourceMappingURL=Hotel.d.ts.map