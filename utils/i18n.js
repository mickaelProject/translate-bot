const STRINGS = {
  en: {
    alreadyInYourLanguage: 'This text is already in your language.',
    noTextToTranslate: 'Nothing to translate: this message has no text.',
    translationFailed: 'Translation failed. Please try again later.',
    buttonNotForYou: 'This button is not for you.',
    commandFailed: 'The command failed.',
  },
  fr: {
    alreadyInYourLanguage: 'Ce texte est déjà dans votre langue.',
    noTextToTranslate: 'Rien à traduire : ce message ne contient pas de texte.',
    translationFailed: 'Erreur : la traduction a échoué. Réessayez plus tard.',
    buttonNotForYou: "Ce bouton n'est pas pour vous.",
    commandFailed: 'La commande a échoué.',
  },
  es: {
    alreadyInYourLanguage: 'Este texto ya está en tu idioma.',
    noTextToTranslate: 'Nada que traducir: este mensaje no tiene texto.',
    translationFailed: 'La traducción falló. Inténtalo de nuevo más tarde.',
    buttonNotForYou: 'Este botón no es para ti.',
    commandFailed: 'El comando falló.',
  },
  de: {
    alreadyInYourLanguage: 'Dieser Text ist bereits in deiner Sprache.',
    noTextToTranslate: 'Nichts zu übersetzen: Diese Nachricht enthält keinen Text.',
    translationFailed: 'Übersetzung fehlgeschlagen. Bitte später erneut versuchen.',
    buttonNotForYou: 'Diese Schaltfläche ist nicht für dich.',
    commandFailed: 'Der Befehl ist fehlgeschlagen.',
  },
  it: {
    alreadyInYourLanguage: 'Questo testo è già nella tua lingua.',
    noTextToTranslate: 'Niente da tradurre: questo messaggio non contiene testo.',
    translationFailed: 'Traduzione non riuscita. Riprova più tardi.',
    buttonNotForYou: 'Questo pulsante non è per te.',
    commandFailed: 'Il comando non è riuscito.',
  },
  pt: {
    alreadyInYourLanguage: 'Este texto já está no seu idioma.',
    noTextToTranslate: 'Nada para traduzir: esta mensagem não tem texto.',
    translationFailed: 'A tradução falhou. Tente novamente mais tarde.',
    buttonNotForYou: 'Este botão não é para você.',
    commandFailed: 'O comando falhou.',
  },
  nl: {
    alreadyInYourLanguage: 'Deze tekst staat al in jouw taal.',
    noTextToTranslate: 'Niets om te vertalen: dit bericht bevat geen tekst.',
    translationFailed: 'Vertaling mislukt. Probeer het later opnieuw.',
    buttonNotForYou: 'Deze knop is niet voor jou.',
    commandFailed: 'Het commando is mislukt.',
  },
  pl: {
    alreadyInYourLanguage: 'Ten tekst jest już w Twoim języku.',
    noTextToTranslate: 'Brak treści do tłumaczenia: ta wiadomość nie zawiera tekstu.',
    translationFailed: 'Tłumaczenie nie powiodło się. Spróbuj ponownie później.',
    buttonNotForYou: 'Ten przycisk nie jest dla Ciebie.',
    commandFailed: 'Polecenie nie powiodło się.',
  },
  ru: {
    alreadyInYourLanguage: 'Этот текст уже на вашем языке.',
    noTextToTranslate: 'Нечего переводить: в этом сообщении нет текста.',
    translationFailed: 'Перевод не удался. Попробуйте позже.',
    buttonNotForYou: 'Эта кнопка не для вас.',
    commandFailed: 'Команда не выполнена.',
  },
  ja: {
    alreadyInYourLanguage: 'このテキストはすでにあなたの言語です。',
    noTextToTranslate: '翻訳する内容がありません：このメッセージにテキストがありません。',
    translationFailed: '翻訳に失敗しました。しばらくしてからもう一度お試しください。',
    buttonNotForYou: 'このボタンはあなた用ではありません。',
    commandFailed: 'コマンドに失敗しました。',
  },
  ko: {
    alreadyInYourLanguage: '이 텍스트는 이미 사용자 언어입니다.',
    noTextToTranslate: '번역할 내용이 없습니다: 이 메시지에는 텍스트가 없습니다.',
    translationFailed: '번역에 실패했습니다. 나중에 다시 시도하세요.',
    buttonNotForYou: '이 버튼은 사용자용이 아닙니다.',
    commandFailed: '명령이 실패했습니다.',
  },
  zh: {
    alreadyInYourLanguage: '这段文字已经是您的语言。',
    noTextToTranslate: '无可翻译内容：该消息没有文本。',
    translationFailed: '翻译失败，请稍后再试。',
    buttonNotForYou: '此按钮不属于您。',
    commandFailed: '命令执行失败。',
  },
};

function pickLocale(locale) {
  if (!locale || typeof locale !== 'string') return 'en';
  const lc = locale.replace('_', '-').toLowerCase();
  if (lc.startsWith('zh')) return 'zh';
  const base = lc.split('-')[0];
  if (STRINGS[base]) return base;
  return 'en';
}

export function t(interaction, key) {
  const locale = pickLocale(interaction.locale || interaction.guildLocale || 'en');
  return STRINGS[locale]?.[key] ?? STRINGS.en[key];
}
