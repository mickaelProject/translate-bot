import { Events } from 'discord.js';

const TRANSLATE_BUTTON_PREFIX = 'translate:';

export default {
  name: Events.MessageCreate,
  async execute(_client, message) {
    // Production UX: zéro spam.
    // Discord ne permet pas d'ajouter un bouton sur le message d'un utilisateur
    // sans envoyer un message du bot, donc on ne fait rien ici.
    void message;
  },
};

export { TRANSLATE_BUTTON_PREFIX };

