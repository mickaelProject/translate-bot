import { SlashCommandBuilder } from 'discord.js';
import { translateText } from '../services/translate.js';
import { t } from '../utils/i18n.js';

function getTargetLocale(interaction) {
  return interaction.locale || interaction.guildLocale || 'en';
}

export default {
  data: new SlashCommandBuilder()
    .setName('translate')
    .setDescription('Traduire un texte dans votre langue.')
    .addStringOption((opt) =>
      opt.setName('text').setDescription('Texte à traduire').setRequired(true).setMaxLength(2000)
    ),
  async execute(interaction) {
    const text = interaction.options.getString('text', true);
    const targetLocale = getTargetLocale(interaction);

    await interaction.deferReply({ flags: 64 });
    try {
      const res = await translateText({
        text,
        messageId: `slash:${interaction.id}`,
        targetLocale,
      });

      if (res.alreadyInTargetLanguage) {
        return await interaction.editReply({ content: t(interaction, 'alreadyInYourLanguage') });
      }

      return await interaction.editReply({ content: res.translatedText });
    } catch {
      return await interaction.editReply({ content: t(interaction, 'translationFailed') });
    }
  },
};

