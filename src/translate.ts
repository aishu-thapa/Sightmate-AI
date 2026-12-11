import { translate } from '@vitalets/google-translate-api';

export async function translateText(
  text: string,
  targetLanguage: string
) {
  try {
    const result = await translate(text, {
      to: targetLanguage,
    });

    return result.text;
  } catch (error) {
    console.log('Translation error:', error);
    return 'Translation failed. Please try again.';
  }
}