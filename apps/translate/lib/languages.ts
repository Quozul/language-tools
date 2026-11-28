import type { ModelFamilyId } from "./models";

export interface Language {
  name: string;
  native: string;
  code: string;
  promptNames?: Partial<Record<ModelFamilyId, string>>;
}

export const LANGUAGES: Language[] = [
  { name: "Afrikaans", native: "Afrikaans", code: "af" },
  { name: "Albanian", native: "Shqip", code: "sq" },
  { name: "Amharic", native: "አማርኛ", code: "am" },
  { name: "Arabic", native: "العربية", code: "ar" },
  { name: "Armenian", native: "Հայերեն", code: "hy" },
  { name: "Assamese", native: "অসমীয়া", code: "as" },
  { name: "Azerbaijani", native: "Azərbaycan dili", code: "az" },
  { name: "Bashkir", native: "Башҡортса", code: "ba" },
  { name: "Basque", native: "Euskara", code: "eu" },
  { name: "Belarusian", native: "Беларуская", code: "be" },
  { name: "Bengali", native: "বাংলা", code: "bn" },
  { name: "Bulgarian", native: "Български", code: "bg" },
  { name: "Burmese", native: "မြန်မာ", code: "my" },
  { name: "Cantonese", native: "粵語", code: "yue" },
  { name: "Catalan", native: "Català", code: "ca" },
  { name: "Cebuano", native: "Cebuano", code: "ceb" },
  { name: "Central Kurdish", native: "کوردی", code: "ckb" },
  {
    name: "Chinese (Simplified)",
    native: "简体中文",
    code: "zh",
    promptNames: { translategemma: "Chinese", "hy-mt3": "Chinese" },
  },
  {
    name: "Chinese (Traditional)",
    native: "繁體中文",
    code: "zh-Hant",
    promptNames: {
      translategemma: "Chinese",
      "hy-mt3": "Traditional Chinese",
    },
  },
  { name: "Croatian", native: "Hrvatski", code: "hr" },
  { name: "Czech", native: "Čeština", code: "cs" },
  { name: "Danish", native: "Dansk", code: "da" },
  { name: "Dutch", native: "Nederlands", code: "nl" },
  { name: "English", native: "English", code: "en" },
  { name: "Esperanto", native: "Esperanto", code: "eo" },
  { name: "Estonian", native: "Eesti", code: "et" },
  {
    name: "Filipino",
    native: "Filipino",
    code: "tl",
    promptNames: { milmmt: "Tagalog", translategemma: "Tagalog" },
  },
  { name: "Finnish", native: "Suomi", code: "fi" },
  { name: "French", native: "Français", code: "fr" },
  { name: "Galician", native: "Galego", code: "gl" },
  { name: "Georgian", native: "ქართული", code: "ka" },
  { name: "German", native: "Deutsch", code: "de" },
  { name: "Greek", native: "Ελληνικά", code: "el" },
  { name: "Gujarati", native: "ગુજરાતી", code: "gu" },
  { name: "Haitian Creole", native: "Kreyòl ayisyen", code: "ht" },
  { name: "Hebrew", native: "עברית", code: "he" },
  { name: "Hindi", native: "हिन्दी", code: "hi" },
  { name: "Hungarian", native: "Magyar", code: "hu" },
  { name: "Icelandic", native: "Íslenska", code: "is" },
  { name: "Indonesian", native: "Bahasa Indonesia", code: "id" },
  { name: "Irish", native: "Gaeilge", code: "ga" },
  { name: "Italian", native: "Italiano", code: "it" },
  { name: "Japanese", native: "日本語", code: "ja" },
  { name: "Javanese", native: "Basa Jawa", code: "jv" },
  { name: "Kannada", native: "ಕನ್ನಡ", code: "kn" },
  {
    name: "Kazakh",
    native: "Қазақша",
    code: "kk",
    promptNames: { "hy-mt3": "Cyrillic Kazakh" },
  },
  {
    name: "Khmer",
    native: "ខ្មែរ",
    code: "km",
    promptNames: { translategemma: "Central Khmer" },
  },
  { name: "Korean", native: "한국어", code: "ko" },
  { name: "Kurdish", native: "Kurdî", code: "ku" },
  { name: "Kyrgyz", native: "Кыргызча", code: "ky" },
  { name: "Lao", native: "ລາວ", code: "lo" },
  { name: "Latvian", native: "Latviešu", code: "lv" },
  { name: "Lithuanian", native: "Lietuvių", code: "lt" },
  { name: "Luxembourgish", native: "Lëtzebuergesch", code: "lb" },
  { name: "Macedonian", native: "Македонски", code: "mk" },
  { name: "Malagasy", native: "Malagasy", code: "mg" },
  { name: "Malay", native: "Bahasa Melayu", code: "ms" },
  { name: "Malayalam", native: "മലയാളം", code: "ml" },
  { name: "Maltese", native: "Malti", code: "mt" },
  { name: "Marathi", native: "मराठी", code: "mr" },
  {
    name: "Mongolian",
    native: "Монгол",
    code: "mn",
    promptNames: { "hy-mt3": "Cyrillic Mongolian" },
  },
  { name: "Nepali", native: "नेपाली", code: "ne" },
  { name: "Norwegian", native: "Norsk", code: "no" },
  {
    name: "Norwegian Bokmål",
    native: "Norsk bokmål",
    code: "nb",
    promptNames: { "hy-mt3": "Norwegian" },
  },
  { name: "Norwegian Nynorsk", native: "Norsk nynorsk", code: "nn" },
  { name: "Odia", native: "ଓଡ଼ିଆ", code: "or" },
  { name: "Pashto", native: "پښتو", code: "ps" },
  { name: "Persian", native: "فارسی", code: "fa" },
  { name: "Polish", native: "Polski", code: "pl" },
  { name: "Portuguese", native: "Português", code: "pt" },
  { name: "Punjabi", native: "ਪੰਜਾਬੀ", code: "pa" },
  { name: "Romanian", native: "Română", code: "ro" },
  { name: "Russian", native: "Русский", code: "ru" },
  { name: "Sanskrit", native: "संस्कृतम्", code: "sa" },
  { name: "Scottish Gaelic", native: "Gàidhlig", code: "gd" },
  { name: "Serbian", native: "Српски", code: "sr" },
  { name: "Sindhi", native: "سنڌي", code: "sd" },
  { name: "Sinhala", native: "සිංහල", code: "si" },
  { name: "Slovak", native: "Slovenčina", code: "sk" },
  { name: "Slovenian", native: "Slovenščina", code: "sl" },
  { name: "Somali", native: "Soomaali", code: "so" },
  { name: "Spanish", native: "Español", code: "es" },
  { name: "Sundanese", native: "Basa Sunda", code: "su" },
  { name: "Swahili", native: "Kiswahili", code: "sw" },
  { name: "Swedish", native: "Svenska", code: "sv" },
  { name: "Tajik", native: "Тоҷикӣ", code: "tg" },
  { name: "Tamil", native: "தமிழ்", code: "ta" },
  { name: "Tatar", native: "Татарча", code: "tt" },
  { name: "Telugu", native: "తెలుగు", code: "te" },
  { name: "Thai", native: "ไทย", code: "th" },
  { name: "Tibetan", native: "བོད་ཡིག", code: "bo" },
  { name: "Turkish", native: "Türkçe", code: "tr" },
  { name: "Turkmen", native: "Türkmençe", code: "tk" },
  { name: "Ukrainian", native: "Українська", code: "uk" },
  { name: "Urdu", native: "اردو", code: "ur" },
  { name: "Uyghur", native: "ئۇيغۇرچە", code: "ug" },
  { name: "Uzbek", native: "Oʻzbekcha", code: "uz" },
  { name: "Vietnamese", native: "Tiếng Việt", code: "vi" },
  { name: "Waray", native: "Winaray", code: "war" },
  { name: "Welsh", native: "Cymraeg", code: "cy" },
  { name: "Yiddish", native: "ייִדיש", code: "yi" },
];

const LANGUAGE_BY_CODE = new Map(
  LANGUAGES.map((language) => [language.code.toLowerCase(), language]),
);

/**
 * Resolves a language from its code (e.g. "fr", "zh-Hant"). Codes are the
 * canonical identity shared by the client, the API request body, and the model
 * family tables; display names are derived from the returned record.
 */
export function languageByCode(code: string): Language | undefined {
  return LANGUAGE_BY_CODE.get(code.trim().toLowerCase());
}

export function normalizeLanguageQuery(query: string): string {
  return query.trim().toLowerCase();
}

export function matchesNormalizedLanguage(
  language: Language,
  normalizedQuery: string,
): boolean {
  if (LANGUAGE_BY_CODE.has(normalizedQuery)) {
    return language.code.toLowerCase() === normalizedQuery;
  }
  return [language.name, language.native, language.code].some((value) =>
    value.toLowerCase().includes(normalizedQuery),
  );
}

export function matchesLanguage(language: Language, query: string): boolean {
  return matchesNormalizedLanguage(language, normalizeLanguageQuery(query));
}

export function promptName(language: Language, family: ModelFamilyId): string {
  return language.promptNames?.[family] ?? language.name;
}

export const FREQUENT_LANGUAGE_LIMIT = 3;

export interface DetectionOption {
  value: string;
  label: string;
}

export interface LanguageGroups {
  detection: DetectionOption | null;
  frequent: Language[];
  others: Language[];
}

export function getLanguageGroups(options: {
  query: string;
  frequent: readonly string[];
  detection?: DetectionOption;
}): LanguageGroups {
  const normalized = normalizeLanguageQuery(options.query);
  const topCodes = options.frequent.slice(0, FREQUENT_LANGUAGE_LIMIT);
  const topSet = new Set(topCodes);

  const matches = LANGUAGES.filter((language) =>
    matchesNormalizedLanguage(language, normalized),
  );

  return {
    detection: options.detection?.label.toLowerCase().includes(normalized)
      ? options.detection
      : null,
    frequent: topCodes
      .map((code) => languageByCode(code))
      .filter(
        (language): language is Language =>
          language !== undefined &&
          matchesNormalizedLanguage(language, normalized),
      ),
    others: matches.filter((language) => !topSet.has(language.code)),
  };
}
