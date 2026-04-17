import { ApplicationCommandType, ContextMenuCommandBuilder } from 'discord.js';
import { translateText } from '../services/translate.js';
import { t } from '../utils/i18n.js';

function getTargetLocale(interaction) {
  return interaction.locale || interaction.guildLocale || 'en';
}

export default {
  data: new ContextMenuCommandBuilder().setName('Translate').setType(ApplicationCommandType.Message),
  async execute(interaction) {
    const targetMessage = interaction.targetMessage;
    const originalText = targetMessage?.content ?? '';
    const targetLocale = getTargetLocale(interaction);

    if (!originalText.trim()) {
      return await interaction.reply({
        content: t(interaction, 'noTextToTranslate'),
        flags: 64,
      });
    }

    await interaction.deferReply({ flags: 64 });

    try {
      const res = await translateText({
        text: originalText,
        messageId: targetMessage.id,
        targetLocale,
      });

      if (res.alreadyInTargetLanguage) {
        return await interaction.editReply({ content: t(interaction, 'alreadyInYourLanguage') });
      }

      return await interaction.editReply({ content: res.translatedText });
    } catch {
      return await interaction.editReply({
        content: t(interaction, 'translationFailed'),
      });
    }
  },
};

