const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const {Tags } = require("/Users/spirit/SynologyDrive/home/code projects/kat discord bot neo/index.js")

module.exports = {
    data: new SlashCommandBuilder()
        .setName('inventory')
        .setDescription('View your inventory and wallet!'),
    async execute(interaction) {
        console.log(Tags)
        const inventory = new EmbedBuilder().setAuthor({ name: 'Your Inventory', iconURL: interaction.user.displayAvatarURL()})
            const tag = Tags.findOne({ where: { userID: `${interaction.user.id}`} });
            if(tag) {
                inventory.setDescription(`Wallet - 🪙 ${tag.get('credits')}`);
                interaction.reply({embeds: [inventory]});
            } else {
                await Tags.create({
                    username: interaction.user.username,
                    userID: interaction.user.id,
                    credits: 0,
                 })
                 inventory.setDescription(`Wallet - 🪙 0`);
                interaction.reply({embeds: [inventory]});
            }
    }
}