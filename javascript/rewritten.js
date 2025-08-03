const { EmbedBuilder } = require('@discordjs/builders');
const { Client, GatewayIntentBits } = require('discord.js');

class MyBot {
    constructor() {
        this.client = new Client({
            intents: [
                GatewayIntentBits.Guilds,
                GatewayIntentBits.GuildMessages,
                GatewayIntentBits.MessageContent,
                GatewayIntentBits.GuildMembers
            ]
        });

        this.client.once('ready', () => {
            console.log(`bot is online as ${this.client.user.tag}`);
        });

        this.client.on('messageCreate', (message) => {
            this.handleMessage(message);
        });
    }

    randomScale(min = 1, max = 2) { //making randomscale func so ion gotta re write code
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    getMentionedUsers(message, count = 1) { //a func inside a class
        const users = message.mentions.members //so ion gotta repeat shi again twin
        if (users.size < count) return null; //if users.size is less than the count, return null og
        return users.map(u => u);
    }

    sendError(message, text) { //error handling for the commands
        return message.reply(`${text}`)
    }

    handleMessage(message) {
        if (message.author.bot) return;
        const msg = message.content.toLowerCase();

        if (msg.startsWith('!coinflip')) {
            const result = Math.random() < 0.5 ? 'heads' : 'tails';
            return message.reply(`you flipped **${result}`);
        }

        if (msg.startsWith('!ship')) {
            const users = this.getMentionedUsers(message, 2) //getting mentioned users
            if (!users) return this.sendError(message, `you need to mention **two** users to ship`)

            const [user1, user2] = users; //these 2 are da users 4nem
            const percent = this.randomScale();

            return message.reply(`${user1.displayName} and ${user2.displayName} are ${percent}% in love twin`)
        }

        if (msg.startsWith('!avatar')) {
            const user = message.mentions.users.first() || message.author; //setting the user u wanna get avatar for
            return message.reply(user.displayAvatarURL({ dynamic: true, size: 212}))

        }

        if (msg.startsWith('!fight')) {
            const opponent = message.mentions.members.first(); //setting user u wanna fight

            if (!opponent) {
                return message.reply(`you need to mention someone to fight`)
            }

            if (opponent.id === message.author.id) {
                return message.reply(`you cant fight your self, twin.`)
            }

            const fighter = message.member.displayName;
            const enemy = opponent.displayName

            const outcomes = [
                `${fighter} punches ${enemy} 🥊!`,
                `${enemy} dodges and counters! ⚡`,
                `It's a draw between ${fighter} and ${enemy}. 🤝`,
                `${fighter} lands a critical hit! 💥`,
                `${enemy} gets knocked out! 😵`,
                `${fighter} trips and falls. 🤦‍♂️`,
            ];

            const result = outcomes[Math.floor(Math.random() * outcomes.length)];

            const embed = new EmbedBuilder()
                .setTitle(`fight results`)
                .setDescription(result)
                .setImage(`https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExdGpnN25zbmplbHJxeGRoMzhpNjlxMXhjcTNmdHBmZnAyaXVsZWVlYSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/5h9rfUCaJf916/giphy.gif`)
                .setColor(0xff4500)
                .setFooter({ text: `${fighter} vs ${enemy}`})

            return message.channel.send({ embeds: [embed]})

        }
        
    }


    start(token) {
        this.client.login(token)
    }
}
const bot = new MyBot();
bot.start('');
