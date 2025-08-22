"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommandHandler = void 0;
const COMMANDS = {
    MOTION: "motion",
    NO_MOTION: "nomotion",
    EXIT: "exit",
};
class CommandHandler {
    static handleCommand(controller, command, floorId, subCorridorId) {
        switch (command) {
            case COMMANDS.MOTION:
                console.log(`\n>>> Movement in Floor ${floorId}, Sub Corridor ${subCorridorId}`);
                controller.processMotion(floorId, subCorridorId);
                break;
            case COMMANDS.NO_MOTION:
                console.log(`\n>>> No movement in Floor ${floorId}, Sub Corridor ${subCorridorId}`);
                controller.processNoMotion(floorId, subCorridorId);
                break;
            case COMMANDS.EXIT:
                console.log("Exiting...");
                process.exit(0);
            default:
                console.log("Invalid command");
        }
    }
}
exports.CommandHandler = CommandHandler;
//# sourceMappingURL=CommandHandler.js.map