const axios = require('axios');
const readline = require('readline');

class WebhookClient {
    constructor() {
        this.webhookURL = "your webhook"
        this.username = '@bigboii'
        this.avatar_url = ""
    }

    async sendMessage(content, options = {}) {
        const payload = {
            content: content || '',
            username: this.username || 'no username provided',
            avatar_url: this.avatar_url
        };

        try {
            const res = await axios.post(this.webhookURL, payload); //similar to request in py
            return res.data;
        } catch (err) {
            console.error('webhook send failed', err.message)
        }
    }
}

class WebhookSender {
    constructor(webhookClient) {
        this.webhookClient = webhookClient
        this.rl = readline.createInterface({
            input: process.stdin, //setting up a way to send and prompt the user for a input
            output: process.stdout
        });
    }

    promptInput() {
        this.rl.question("what u tryna send cuh, type exit to quit:: ", async (input) => { //async pointer function
            if (input.toLowerCase() === 'exit') {
                console.log('goodbye folk');
                this.rl.close();
                return;
            }

            await this.webhookClient.sendMessage(input);
            console.log(`sent message`);

            //prompt again
            this.promptInput();
        });
    }

    start() {
        this.promptInput();
    }
}

const client = new WebhookClient();
const sender = new WebhookSender(client);
sender.start();
