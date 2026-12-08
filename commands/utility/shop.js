const { SlashCommandBuilder, EmbedBuilder, AttachmentBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('shop')
        .setDescription('Opens the store to spend your credits!'),
    async execute(interaction) {
        // Shop Window Embed
        const shopImg = new AttachmentBuilder('/Users/spirit/Library/CloudStorage/SynologyDrive-home/code projects/kat discord bot neo/assets/shop-placeholder.jpeg');
        const shopWindow = new EmbedBuilder()
            .setAuthor({ name: 'Your Wallet: 🪙 0', iconURL: interaction.user.displayAvatarURL()})
            .setTitle('Placeholder Shop Name')
            .setDescription('Buy my wares. Some flavor text that Crayola says here.')
            .setImage('attachment://shop-placeholder.jpeg')
        // Purchase selection
        const shopPurchase = new StringSelectMenuBuilder()
            .setCustomId('itemSelect')
            .setPlaceholder('Select an item to buy...')
            .addOptions(
                new StringSelectMenuOptionBuilder()
                    .setLabel(`Placeholder Item 1 - 🪙 0`)
                    .setDescription(`A dummy item. Doesn't do anything.`)
                    .setValue(`item1`),
                new StringSelectMenuOptionBuilder()
                    .setLabel(`Placeholder Item 2 - 🪙 0`)
                    .setDescription(`A dummy item. Doesn't do anything.`)
                    .setValue(`item2`),
            );
            const closeButton = new ButtonBuilder().setCustomId(`close`).setLabel(`Goodbye!`).setStyle(ButtonStyle.Secondary);
        const purchaseRow = new ActionRowBuilder().addComponents(shopPurchase);
        const buttonRow = new ActionRowBuilder().addComponents(closeButton);
        await interaction.reply({embeds: [shopWindow], files: [shopImg], components: [purchaseRow, buttonRow]});
    }
}