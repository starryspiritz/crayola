const { SlashCommandBuilder } = require("discord.js");
const {Tags } = require("/Users/spirit/SynologyDrive/home/code projects/kat discord bot neo/index.js")

module.exports = {
    data: new SlashCommandBuilder()
    .setName('credits')
    .setDescription('[MOD ONLY] Options related to managing credits.')
    .addSubcommand((subcommand) => 
        subcommand
            .setName('add')
            .setDescription('Adds credits to a user.')
            .addUserOption((option) => option.setName('user').setDescription('User to add credits to.').setRequired(true))
            .addIntegerOption((option) => option.setName('credits').setDescription('Number of credits to add.').setRequired(true))
    )
    .addSubcommand((subcommand) => 
        subcommand
            .setName('remove')
            .setDescription('Remove credits from a user.')
            .addUserOption((option) => option.setName('user').setDescription('User to remove credits from.').setRequired(true))
            .addIntegerOption((option) => option.setName('credits').setDescription('Number of credits to remove.').setRequired(true))
    ),
    async execute(interaction) {
        const target = interaction.options.getUser('user');
        const credits = interaction.options.getInteger('credits');
        if (interaction.options.getSubcommand() == 'add') {
            const tag = Tags.findOne({ where: { userID: `${target.id}`} });
            if (tag) {
                const affectedRows = await Tags.update({ credits: tag.get('credits') + `${credits}`}, {where: {userID: target.id}});
                if(affectedRows > 0) {
                    interaction.reply(`Added ${credits} credits to <@${target.id}>!`)
                } else {
                    interaction.reply('An issue occured when adding credits.');
                }
            } else {
                await Tags.create({
                    username: interaction.user.username,
                    userID: interaction.user.id,
                    credits: `${credits}`,
                 })
                interaction.reply(`Added ${credits} credits to <@${target.id}>!`)
            }

        }
    }
}