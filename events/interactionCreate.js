import { Events } from 'discord.js';
import { TRANSLATE_BUTTON_PREFIX } from './messageCreate.js';
import { translateText } from '../services/translate.js';
import { t } from '../utils/i18n.js';

const handledInteractions = new Set(); // interaction.id
function markInteractionHandled(interactionId) {
  handledInteractions.add(interactionId);
  setTimeout(() => handledInteractions.delete(interactionId), 1000 * 60).unref?.();
}

function getTargetLocale(interaction) {
  return interaction.locale || interaction.guildLocale || 'en';
}

async function replyEphemeral(interaction, payload) {
  const base = { flags: 64, ...payload };
  if (interaction.deferred || interaction.replied) return await interaction.followUp(base);
  return await interaction.reply(base);
}

export default {
  name: Events.InteractionCreate,
  async execute(client, interaction) {
    if (interaction.isButton()) {
      if (!interaction.customId?.startsWith(TRANSLATE_BUTTON_PREFIX)) return;
      if (handledInteractions.has(interaction.id)) return;
      markInteractionHandled(interaction.id);

      const raw = interaction.customId.slice(TRANSLATE_BUTTON_PREFIX.length);
      const parts = raw.split(':');
      // Format: <channelId>:<messageId>:<ownerUserId>
      const [channelId, messageId, ownerUserId] = parts;

      if (!messageId) return;
      if (ownerUserId && ownerUserId !== interaction.user.id) {
        await replyEphemeral(interaction, { content: t(interaction, 'buttonNotForYou') }).catch(() => {});
        return;
      }

      const targetLocale = getTargetLocale(interaction);

      try {
        const ch = (channelId ? await client.channels.fetch(channelId).catch(() => null) : null) ?? interaction.channel;
        const original = await ch?.messages?.fetch(messageId).catch(() => null);
        const originalText = original?.content ?? '';
        if (!originalText.trim()) {
          return await replyEphemeral(interaction, { content: t(interaction, 'noTextToTranslate') });
        }

        const res = await translateText({ text: originalText, messageId, targetLocale });

        if (res.alreadyInTargetLanguage) {
          return await replyEphemeral(interaction, { content: t(interaction, 'alreadyInYourLanguage') });
        }

        return await replyEphemeral(interaction, { content: res.translatedText });
      } catch {
        await replyEphemeral(interaction, { content: t(interaction, 'translationFailed') }).catch(
          () => {}
        );
        return;
      }
    }

    if (interaction.isChatInputCommand()) {
      const command = client.commands.get(interaction.commandName);
      if (!command) return;
      try {
        await command.execute(interaction);
      } catch {
        try {
          if (interaction.deferred || interaction.replied) {
            await interaction.followUp({ content: t(interaction, 'commandFailed'), flags: 64 });
          } else {
            await interaction.reply({ content: t(interaction, 'commandFailed'), flags: 64 });
          }
        } catch {}
      }
      return;
    }

    if (interaction.isMessageContextMenuCommand()) {
      const command = client.commands.get(interaction.commandName);
      if (!command) return;
      try {
        await command.execute(interaction);
      } catch {
        try {
          if (interaction.deferred || interaction.replied) {
            await interaction.followUp({ content: t(interaction, 'commandFailed'), flags: 64 });
          } else {
            await interaction.reply({ content: t(interaction, 'commandFailed'), flags: 64 });
          }
        } catch {}
      }
    }
  },
};

