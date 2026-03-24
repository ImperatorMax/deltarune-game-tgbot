import path from "path";
import { Scene } from "./scene.ts";
import fs from "fs/promises";
import { Dialogue } from "./dialogue.ts";

export class ScenesComponent {
    private readonly pathScenes: string;
    private readonly scenes: Scene[];

    constructor(pathScenes: string) {
    this.pathScenes = pathScenes;
    this.scenes = [];
    }

    public async getAllScenes(): Promise<Scene[]> {
    const sceneDirs = await fs.readdir(this.pathScenes, {
        withFileTypes: true,
    });

    for (const dirent of sceneDirs) {
        if (!dirent.isDirectory()) continue;

        const sceneName = dirent.name;
        const scenePath = path.join(this.pathScenes, sceneName);
        const dialogues: Dialogue[] = [];

        const dialogueDirs = await fs.readdir(scenePath, { withFileTypes: true });
    
        for (const dialogueDirent of dialogueDirs) {
        const dialoguePath = path.join(scenePath, dialogueDirent.name);

        let order = 0;
        if (dialogueDirent.isDirectory()) {
            order = parseInt(dialogueDirent.name ?? "0")
        }

        if (dialogueDirent.isDirectory()) {
            const files = await fs.readdir(dialoguePath);
            for (const file of files) {
            const filePath = path.join(dialoguePath, file);
            if (file.endsWith(".json")) {
                const data = JSON.parse(await fs.readFile(filePath, "utf-8"));
                dialogues.push(new Dialogue(data.text, data.choices ?? null, order));
            } else if (file.endsWith(".md")) {
                const text = await fs.readFile(filePath, "utf-8");
                dialogues.push(new Dialogue(text, null, order));
            }
            }
        } else {
            if (dialogueDirent.name.endsWith(".md")) {
            const text = await fs.readFile(dialoguePath, "utf-8");
            dialogues.push(new Dialogue(text, null, order));
            }
        }
        }

        dialogues.sort((a, b) => a.order - b.order)

        this.scenes.push(new Scene(sceneName, dialogues));
    }

    return this.scenes;
    }

    public getSceneByName(name: string): Scene | undefined {
    return this.scenes.find((scene) => scene.name === name);
    }
}


export function sortUnique(arr: number[]): number[] {
    const unique = new Set(arr);
    const sorted = Array.from(unique).sort((a, b) => a - b);
    return sorted;
}
