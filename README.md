## Discord Translate Bot (discord.js v14)

Bot Discord Node.js qui ajoute un bouton **🌐 Translate** sous les messages et permet aussi de traduire via un menu contextuel (clic droit) **Translate**. Les traductions sont renvoyées **uniquement en éphémère** (visible seulement par l’utilisateur).

### Fonctionnalités

- **Listener de messages**: ignore les bots, ignore < 5 caractères, répond avec **un bouton uniquement**.
- **Bouton “🌐 Translate”**: traduit le message d’origine vers la langue de l’utilisateur (`interaction.locale`, fallback `en`).
- **Commande menu contextuel**: clic droit sur un message → **Apps → Translate** → réponse éphémère.
- **DeepL**: détection automatique de la langue source.
- **Cache**: évite les appels API en double (clé `messageId + targetLang`).

### Structure

```
Translate Bot/
  index.js
  deploy-commands.js
  package.json
  .env.example
  commands/
    translate.js
  events/
    interactionCreate.js
    messageCreate.js
  services/
    translate.js
  utils/
    cache.js
```

### Prérequis

- Node.js **18+**
- Un bot Discord (token) + l’application Discord
- Une clé API DeepL (`DEEPL_API_KEY`)

### Installation

1) Installer les dépendances:

```bash
npm install
```

2) Créer `.env` à partir de `.env.example` et remplir:

- `DISCORD_TOKEN`
- `CLIENT_ID`
- `GUILD_ID` (serveur de test pour enregistrer vite la commande)
- `DEEPL_API_KEY`

3) Déployer la commande contextuelle dans votre serveur de test:

```bash
npm run deploy:commands
```

4) Lancer le bot:

```bash
npm start
```

### Utilisation

- **Bouton**: envoyez un message (≥ 5 caractères) → le bot répond avec **🌐 Translate** → cliquez → traduction éphémère.
- **Clic droit**: clic droit sur un message → **Apps → Translate** → traduction éphémère.

### Permissions / intents (important)

Dans le portail développeur Discord:

- Activer **Message Content Intent** (le bot lit `message.content`).
- Le bot doit avoir le droit d’**envoyer des messages** dans les salons.

### Notes

- Si la langue détectée est déjà la langue cible: le bot répond avec un message **localisé** selon `interaction.locale` / `guildLocale`.
- Si DeepL échoue: réponse éphémère d’erreur.

