export class InputParser {
  static parseInput(
    input: string
  ): { command: string; floorId: number; subCorridorId: number } | null {
    const [command, floorStr, subStr] = input.trim().split(" ");

    if (!command) return null;

    const floorId = Number(floorStr);
    const subCorridorId = Number(subStr);

    return { command: command.toLowerCase(), floorId, subCorridorId };
  }
}
