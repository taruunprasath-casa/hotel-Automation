import { MotionController } from "../controllers/MotionController";

const COMMANDS = {
  MOTION: "motion",
  NO_MOTION: "nomotion",
  EXIT: "exit",
} 

export class CommandHandler {
  static handleCommand(
    controller: MotionController,
    command: string,
    floorId: number,
    subCorridorId: number
  ): void {
    switch (command) {
      case COMMANDS.MOTION:
        console.log(
          `\n>>> Movement in Floor ${floorId}, Sub Corridor ${subCorridorId}`
        );
        controller.processMotion(floorId, subCorridorId);
        break;

      case COMMANDS.NO_MOTION:
        console.log(
          `\n>>> No movement in Floor ${floorId}, Sub Corridor ${subCorridorId}`
        );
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
