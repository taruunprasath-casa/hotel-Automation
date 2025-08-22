import { MotionController } from "./controllers/MotionController";
import * as readline from "readline";
import { InputParser } from "./utils/InputParser";
import { HotelBuilder } from "./models/Hotel";
import { CommandHandler } from "./utils/CommandHandler";


function main(): void {
  const hotel = HotelBuilder.buildHotel(2, 1, 2);
  const controller = new MotionController(hotel);

  console.log("=== Default State ===");
  controller.printState();


  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  rl.on("line", (input: string) => {
    const parsed = InputParser.parseInput(input);
    if (!parsed) {
      console.log("Invalid input.");
      return;
    }

    const { command, floorId, subCorridorId } = parsed;

    try {
      CommandHandler.handleCommand(controller, command, floorId, subCorridorId);
    } catch (err: any) {
      console.error("Error:", err.message);
    }
  });
}

main();
