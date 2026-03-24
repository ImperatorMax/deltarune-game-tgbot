import fs from "fs"

import { Dialogue } from "./dialogue.ts";

import { Scene } from "./scene.ts";

import { ScenesComponent } from "./scenes-component.ts";

import { NavigationScene } from "./navigation.ts";

class EngineGame{
    private readonly scenesComponent: ScenesComponent

    constructor(scenesComponent: ScenesComponent) {
        this.scenesComponent = scenesComponent;
    }

    public getScenesComponent(): ScenesComponent {
        return this.scenesComponent;
    }

    public async getNavigationScene(): Promise<NavigationScene> {
        const scenes = await this.scenesComponent.getAllScenes();

        const scene = this.scenesComponent.getSceneByName("1-start-scene");
        if (scene) {
        }

        return new NavigationScene(scene, scenes);
    }

    // public async run(): Promise<void> {
    //     const scenes = await this.scenesComponent.getAllScenes();

    //     const scene = this.scenesComponent.getSceneByName("start-scene");
    //     if (scene) {
    //     }

    //     const navigationScene = new NavigationScene(scene, scenes);
    //     await navigationScene.next()
    // }
}

export { EngineGame, ScenesComponent}

