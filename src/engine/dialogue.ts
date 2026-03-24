
export class Dialogue {
    public readonly text: string;
    public readonly choices: string[] | null;

    public readonly order: number;

    constructor(text: string, choices: string[] | null, order: number) {
        this.text = text;
        this.choices = choices;
        this.order = order;
    }
}