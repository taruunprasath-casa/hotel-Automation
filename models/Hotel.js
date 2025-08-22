"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HotelBuilder = exports.Hotel = void 0;
const Corridor_1 = require("./Corridor");
const Floor_1 = require("./Floor");
class Hotel {
    floors = [];
    addFloor(floor) {
        this.floors.push(floor);
    }
    getFloor(floorId) {
        const floor = this.floors[floorId - 1];
        if (!floor) {
            throw new Error(`Floor with id ${floorId} does not exist.`);
        }
        return floor;
    }
}
exports.Hotel = Hotel;
class HotelBuilder {
    static buildHotel(floors, mainPerFloor, subPerFloor) {
        const hotel = new Hotel();
        for (let f = 1; f <= floors; f++) {
            const floor = new Floor_1.Floor(f);
            for (let m = 1; m <= mainPerFloor; m++) {
                floor.addMainCorridor(new Corridor_1.MainCorridor(m));
            }
            for (let s = 1; s <= subPerFloor; s++) {
                floor.addSubCorridor(new Corridor_1.SubCorridor(s));
            }
            hotel.addFloor(floor);
        }
        return hotel;
    }
}
exports.HotelBuilder = HotelBuilder;
//# sourceMappingURL=Hotel.js.map