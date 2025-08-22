import { AC, Light } from "./Device";

export abstract class Corridor {
  light: Light = new Light();
  ac: AC = new AC(); 

  abstract getName(): string;
}

export class MainCorridor extends Corridor {
  number: number;

  constructor(number: number) {
    super();
    this.number = number;
    this.light.turnOn();
    this.ac.turnOn();
  }

  getName(): string {
    return `Main corridor ${this.number}`;
  }
}

export class SubCorridor extends Corridor {
  number: number;

  constructor(number: number) {
    super();
    this.number = number;
    this.ac.turnOn();
  }

  getName(): string {
    return `Sub corridor ${this.number}`;
  }

}
