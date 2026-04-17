const URL_REGEX =
  /\bhttps?:\/\/[^\s<>()]+\b/gi;

export function sanitizeForTranslation(input) {
  if (!input) return '';
  let text = String(input);

  // Remove fenced code blocks
  text = text.replace(/```[\s\S]*?```/g, '');
  // Remove inline code
  text = text.replace(/`[^`]*`/g, '');
  // Remove URLs
  text = text.replace(URL_REGEX, '');

  // Collapse whitespace
  text = text.replace(/\s+/g, ' ').trim();
  return text;
}

