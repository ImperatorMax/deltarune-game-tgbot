import type { Dialogue } from "./dialogue.ts";

export class Scene {
    public readonly name: string;
    public readonly dialogue: Dialogue[];

    constructor(name: string, dialogue: Dialogue[]) {
        this.name = name;
        this.dialogue = dialogue;
    }
}