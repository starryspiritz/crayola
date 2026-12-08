const Sequelize = require('sequelize')
const fs = require('node:fs');
const path = require('node:path');
const { Client, Events, GatewayIntentBits, Collection, EmbedBuilder } = require('discord.js');
const { token } = require('./config.json');

const client = new Client({ intents: [GatewayIntentBits.Guilds]});
const sequelize = new Sequelize('database', 'user', 'password', {
    host: 'localhost',
    dialect: 'sqlite',
    logging: false,
    storage: 'tickets.sqlite',
});
var Tags = sequelize.define('tags', {
    username: {
        type: Sequelize.STRING,
        unique: true,
    },
    userID: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
        unique: true,
    },
    credits: {
        type: Sequelize.INTEGER,
        defaultValue: 0,
        allowNull: false,
    }
})

client.once(Events.ClientReady, async () => {
    Tags.sync();
    client.user.setPresence({ activities: [{ name: "in Plum Park"}], status: "online"});
    console.log('Client user ready! Hng...');
});

client.commands = new Collection();

const foldersPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
    const commandsPath = path.join(foldersPath, folder);
    const commandFiles = fs.readdirSync(commandsPath).filter((file) => file.endsWith('.js'));
    for (const file of commandFiles) {
        const filePath = path.join(commandsPath, file);
        const command = require(filePath);
        if('data' in command && 'execute' in command) {
            client.commands.set(command.data.name, command);
        } else {
            console.log('idiot.')
        }
    }
}

client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand()) return;
    const command = interaction.client.commands.get(interaction.commandName);

    if(!command) {
        console.error(`${interaction.commandName} could not be found!`);
        return;
    }
    try {
        await command.execute(interaction);
    } catch (error) {
        console.error(error);
    }

})

client.login(token);

// Check for date
setInterval(async () => {
    const date = new Date();
    const currentDay = date.getDate();
    if (currentDay == 16) {
        const allEntries = await Tags.findAll({ where: { ticket: 0} });
        var count = 0;
        for (count in allEntries) {
            await Tags.update({ ticket: 1 }, { where: { username: allEntries[count].username }});
            count = count + 1;
        }
        const targetGuild = await client.guilds.fetch(`943974141067952179`)
        const ticketDispurse = new EmbedBuilder()
            .setColor(0xffd200)
            .setTitle(`🎟️  Your monthly tickets have arrived!`)
            .setDescription(`Please note that if you have one already, you won't be granted another until it's used.`);
        const targetChannel = await targetGuild.channels.fetch(`1304456647690682419`);
        targetChannel.send({ content: `<@&1304456099315060767> <@&1304460169526116374>`, embeds: [ticketDispurse] });
        }
}, 86400000);