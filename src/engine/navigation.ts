import type { Dialogue } from "./dialogue.ts";
import type { Scene } from "./scene.ts";

export class NavigationScene {
    private readonly current: Scene;
    private readonly scenes: Scene[];

    constructor(current: Scene, scenes: Scene[]) {
        this.current = current;
        this.scenes = scenes;
    }

    public getCurrent(): Scene {
        return this.current;
    }

    public next(): void {
        const currentScene = this.scenes.find(
            (scene) => this.current.name === scene.name,
        );

        this.current = this.scenes[this.scenes.indexOf(currentScene) + 1];
        if (this.current === undefined) {
            this.current = this.scenes[0]
        }
    }

    public previous(): void {
        const currentScene = this.scenes.find(
            (scene) => this.current.name === scene.name,
        );

        this.current = this.scenes[this.scenes.indexOf(currentScene) - 1];
        if (this.current === undefined) {
            this.current = this.scenes[this.scenes.length - 1]
        }
    }
}

export class NavigationDialogue {
    private readonly dialogues: Dialogue[];
    private current: Dialogue;
    
    constructor(current: Dialogue, dialogues: Dialogue[]) {
        this.current = current;
        this.dialogues = dialogues;
    }

    public getCurrent(): Dialogue {
        return this.current;
    }

        public next(): void {
        const currentDialogue = this.dialogues .find(
            (dialogue) => this.current.text === dialogue.text,
        );

        this.current = this.dialogues[this.dialogues.indexOf(currentDialogue) + 1];
        if (this.current === undefined) {
            this.current = this.dialogues[0]
        }
    }

    public previous(): void {
        const currentDialogue = this.dialogues.find(
            (dialogue) => this.current.text === dialogue.text,
        );

        this.current = this.dialogues[this.dialogues.indexOf(currentDialogue) - 1];
        if (this.current === undefined) {
            this.current = this.dialogues[this.dialogues.length - 1]
        }
    }
}

export class Navigation {
    private readonly scenes: NavigationScene;
    private readonly dialogues: NavigationDialogue;

    constructor (scenes: NavigationScene, dialogues: NavigationDialogue) {
        this.scenes = scenes;
        this.dialogues = dialogues;
    }

    public getCurrentScenes(): Scene {
        return this.scenes.getCurrent();
    }

    public getCurrentDialogue(): Dialogue {
        return this.dialogues.getCurrent();
    }

    public nextScene(): void {
        this.scenes.next()
    }

    public previousScene(): void {
        this.scenes.previous()
    }

    public nextDialogue(): void {
        this.dialogues.next()
    }

    public previousDialogue(): void {
        this.dialogues.previous()
    }
}