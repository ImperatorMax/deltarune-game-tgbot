import { Bot, Keyboard, type CommandContext } from "grammy";
import { BotConfig } from "./app/config.ts";
import { EngineGame, ScenesComponent } from "./engine/index.ts";
import { InlineKeyboard } from "grammy";
import { NavigationDialogue } from "./engine/navigation.ts";
import { Navigation } from "./engine/navigation.ts";
import { Context } from "grammy";

const navigationKeyboard = new Keyboard()
    .text("< Назад")
    .text("Далее >")
    .row()
    .resized();

async function viewDialogTgBot (navigation: Navigation, ctx: Context) {
    if (navigation.getCurrentDialogue().choices) {
        
            ctx.reply(`${navigation.getCurrentDialogue().text}`, {
            reply_markup: new InlineKeyboard()
                .text(navigation.getCurrentDialogue().choices?.[0] ?? "")
                .text(navigation.getCurrentDialogue().choices?.[1] ?? "")
                .row(),
            });
        } else {
            ctx.reply(`${navigation.getCurrentDialogue().text}`);
        }
}

function sortUnique(arr: number[]): number[] {
    const unique = Array.from(new Set(arr)); // убираем дубликаты
    return unique.sort((a, b) => a - b); // сортируем по возрастанию
}


async function main() {
    const botConfig = new BotConfig();

    const bot = new Bot(botConfig.TOKEN_BOT);

    bot.command("start", async (ctx) => {
    await ctx.reply("Начнём игру:", {
        reply_markup: navigationKeyboard,
    });
    });

    const scenesComponent = new ScenesComponent("./assets/scenes");
    const engine = new EngineGame(scenesComponent);
    const navigationScene = await engine.getNavigationScene();

    let i = 0;

    const navigationDialogue = new NavigationDialogue(navigationScene.getCurrent().dialogue[0]!, navigationScene.getCurrent().dialogue)

    const navigation = new Navigation(navigationScene, navigationDialogue);


    bot.on("message:text", (ctx) => {
    switch (ctx.message.text) {
        
        case "Далее >":
        // ctx.reply(`Далее: ${navigation.getCurrentDialogue().text}`);

        viewDialogTgBot(navigation, ctx)

            navigation.nextDialogue();  
        break;
        case "< Назад":
            
        viewDialogTgBot(navigation, ctx)
        
            navigation.previousDialogue(); 
        break;
        default:
        ctx.reply("Неизвестная команда");
    }
    });

    const result = sortUnique([3, 1, 2, 5, 3]);

    bot.start();

    // engine.run();
}


await main();