"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InputParser = void 0;
class InputParser {
    static parseInput(input) {
        const [command, floorStr, subStr] = input.trim().split(" ");
        if (!command)
            return null;
        const floorId = Number(floorStr);
        const subCorridorId = Number(subStr);
        return { command: command.toLowerCase(), floorId, subCorridorId };
    }
}
exports.InputParser = InputParser;
//# sourceMappingURL=InputParser.js.map