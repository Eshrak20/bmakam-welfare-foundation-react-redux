export interface Language {
  code: string;
  englishName: string;
  nativeName: string;
  country: string;
  dir: "ltr" | "rtl";
  available: boolean;
}

export const languages: Language[] = [
  { code:"en", englishName:"English", nativeName:"English", country:"GB", dir:"ltr", available:true },
  { code:"bn", englishName:"Bangla", nativeName:"বাংলা", country:"BD", dir:"ltr", available:true },
  { code:"ar", englishName:"Arabic", nativeName:"العربية", country:"SA", dir:"rtl", available:false },
  { code:"hi", englishName:"Hindi", nativeName:"हिन्दी", country:"IN", dir:"ltr", available:false },
  { code:"ur", englishName:"Urdu", nativeName:"اردو", country:"PK", dir:"rtl", available:false },
  { code:"zh-CN", englishName:"Chinese Simplified", nativeName:"简体中文", country:"CN", dir:"ltr", available:false },
  { code:"zh-TW", englishName:"Chinese Traditional", nativeName:"繁體中文", country:"TW", dir:"ltr", available:false },
  { code:"es", englishName:"Spanish", nativeName:"Español", country:"ES", dir:"ltr", available:false },
  { code:"fr", englishName:"French", nativeName:"Français", country:"FR", dir:"ltr", available:false },
  { code:"de", englishName:"German", nativeName:"Deutsch", country:"DE", dir:"ltr", available:false },
  { code:"pt", englishName:"Portuguese", nativeName:"Português", country:"PT", dir:"ltr", available:false },
  { code:"ru", englishName:"Russian", nativeName:"Русский", country:"RU", dir:"ltr", available:false },
  { code:"ja", englishName:"Japanese", nativeName:"日本語", country:"JP", dir:"ltr", available:false },
  { code:"ko", englishName:"Korean", nativeName:"한국어", country:"KR", dir:"ltr", available:false },
  { code:"tr", englishName:"Turkish", nativeName:"Türkçe", country:"TR", dir:"ltr", available:false },
  { code:"id", englishName:"Indonesian", nativeName:"Bahasa Indonesia", country:"ID", dir:"ltr", available:false },
  { code:"ms", englishName:"Malay", nativeName:"Bahasa Melayu", country:"MY", dir:"ltr", available:false },
  { code:"th", englishName:"Thai", nativeName:"ภาษาไทย", country:"TH", dir:"ltr", available:false },
  { code:"vi", englishName:"Vietnamese", nativeName:"Tiếng Việt", country:"VN", dir:"ltr", available:false },
  { code:"it", englishName:"Italian", nativeName:"Italiano", country:"IT", dir:"ltr", available:false },
  { code:"nl", englishName:"Dutch", nativeName:"Nederlands", country:"NL", dir:"ltr", available:false },
  { code:"fa", englishName:"Persian", nativeName:"فارسی", country:"IR", dir:"rtl", available:false },
  { code:"sw", englishName:"Swahili", nativeName:"Kiswahili", country:"KE", dir:"ltr", available:false },
  { code:"ne", englishName:"Nepali", nativeName:"नेपाली", country:"NP", dir:"ltr", available:false },
  { code:"fil", englishName:"Filipino", nativeName:"Filipino", country:"PH", dir:"ltr", available:false },
];
export const getLanguage = (code: string | undefined): Language =>
  languages.find((item) => item.code === code) ?? languages[0];
