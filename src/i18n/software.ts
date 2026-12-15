import { hebrewSoftware } from "./hebrewShared";
import type { LocaleCode } from "./types";

const baseSoftwareCopy = {
  fr: { title: "Plus de 100 Partenaires et API logiciels, dans le monde", note: "Sélection de 50 logiciels internationaux présentés par Careline.", pause: "Suspendre le défilement", play: "Reprendre le défilement", previous: "Logiciels précédents", next: "Logiciels suivants" },
  en: { title: "100+ Partners and software APIs, worldwide", note: "A selection of 50 international software platforms presented by Careline.", pause: "Pause scrolling", play: "Resume scrolling", previous: "Previous software", next: "Next software" },
  nl: { title: "Meer dan 100 partners en software-API’s, wereldwijd", note: "Een selectie van 50 internationale softwareplatforms gepresenteerd door Careline.", pause: "Scrollen pauzeren", play: "Scrollen hervatten", previous: "Vorige software", next: "Volgende software" },
  de: { title: "Über 100 Partner und Software-APIs, weltweit", note: "Eine Auswahl von 50 internationalen Softwareplattformen, präsentiert von Careline.", pause: "Scrollen pausieren", play: "Scrollen fortsetzen", previous: "Vorherige Software", next: "Nächste Software" },
  es: { title: "Más de 100 socios y API de software, en todo el mundo", note: "Selección de 50 plataformas internacionales de software presentadas por Careline.", pause: "Pausar desplazamiento", play: "Reanudar desplazamiento", previous: "Software anterior", next: "Software siguiente" },
  it: { title: "Oltre 100 partner e API software, nel mondo", note: "Una selezione di 50 piattaforme software internazionali presentate da Careline.", pause: "Pausa scorrimento", play: "Riprendi scorrimento", previous: "Software precedenti", next: "Software successivi" },
  pt: { title: "Mais de 100 parceiros e APIs de software, no mundo", note: "Seleção de 50 plataformas internacionais de software apresentadas pela Careline.", pause: "Pausar deslocamento", play: "Retomar deslocamento", previous: "Software anterior", next: "Software seguinte" },
  ar: { title: "أكثر من 100 شريك وواجهة برمجة برامج حول العالم", note: "مجموعة مختارة من 50 منصة برمجيات دولية تعرضها Careline.", pause: "إيقاف التمرير", play: "استئناف التمرير", previous: "البرامج السابقة", next: "البرامج التالية" },
  zh: { title: "全球 100 多个合作伙伴与软件 API", note: "Careline 精选并展示 50 个国际软件平台。", pause: "暂停滚动", play: "继续滚动", previous: "上一个软件", next: "下一个软件" },
  ru: { title: "Более 100 партнёров и API программ по всему миру", note: "Подборка из 50 международных программных платформ, представленных Careline.", pause: "Приостановить прокрутку", play: "Продолжить прокрутку", previous: "Предыдущие программы", next: "Следующие программы" },
};

// Newer locales fall back to English until fully translated.
export const softwareCopy: Record<LocaleCode, { title: string; note: string; pause: string; play: string; previous: string; next: string }> = {
  ...baseSoftwareCopy,
  he: hebrewSoftware,
  ja: { ...baseSoftwareCopy.en, note: "Carelineが紹介する50の国際的なソフトウェアプラットフォーム。" },
  ko: { ...baseSoftwareCopy.en, note: "Careline이 소개하는 50개의 국제 소프트웨어 플랫폼입니다." },
  hi: { ...baseSoftwareCopy.en, note: "Careline द्वारा प्रस्तुत 50 अंतरराष्ट्रीय सॉफ़्टवेयर प्लेटफ़ॉर्म का चयन।" },
  tr: { ...baseSoftwareCopy.en, note: "Careline tarafından sunulan 50 uluslararası yazılım platformundan oluşan seçki." },
  pl: { ...baseSoftwareCopy.en, note: "Wybór 50 międzynarodowych platform oprogramowania prezentowanych przez Careline." },
  sv: { ...baseSoftwareCopy.en, note: "Ett urval av 50 internationella programvaruplattformar som presenteras av Careline." },
  uk: { ...baseSoftwareCopy.en, note: "Добірка з 50 міжнародних програмних платформ, представлених Careline." },
  id: { ...baseSoftwareCopy.en, note: "Pilihan 50 platform perangkat lunak internasional yang ditampilkan oleh Careline." },
};

/** Strip title without any unconfirmed figure (used while softwarePartners is unconfirmed). */
export const softwarePlainTitle: Record<LocaleCode, string> = {
  he: "שותפים וממשקי תכנות לתוכנה, ברחבי העולם",
  fr: "Partenaires et API logiciels, dans le monde",
  en: "Partners and software APIs, worldwide",
  nl: "Partners en software-API's, wereldwijd",
  de: "Partner und Software-APIs, weltweit",
  es: "Socios y API de software, en todo el mundo",
  it: "Partner e API software, nel mondo",
  pt: "Parceiros e APIs de software, no mundo",
  ar: "شركاء وواجهات برمجة برامج حول العالم",
  zh: "全球合作伙伴与软件 API",
  ru: "Партнёры и API программ по всему миру",
  ja: "世界中のパートナーとソフトウェアAPI",
  ko: "전 세계 파트너 및 소프트웨어 API",
  hi: "दुनिया भर में पार्टनर और सॉफ़्टवेयर API",
  tr: "Dünya genelinde iş ortakları ve yazılım API'leri",
  pl: "Partnerzy i API oprogramowania na całym świecie",
  sv: "Partners och programvaru-API:er, världen över",
  uk: "Партнери та програмні API по всьому світу",
  id: "Mitra dan API perangkat lunak, di seluruh dunia",
};

/** Label when the strip shows only actually-connected software. */
export const softwareCompatibleLabel: Record<LocaleCode, string> = {
  he: "תואם ל־",
  fr: "Compatible avec",
  en: "Compatible with",
  nl: "Compatibel met",
  de: "Kompatibel mit",
  es: "Compatible con",
  it: "Compatibile con",
  pt: "Compatível com",
  ar: "متوافق مع",
  zh: "兼容",
  ru: "Совместимо с",
  ja: "対応ソフトウェア",
  ko: "호환 가능",
  hi: "के साथ संगत",
  tr: "Şununla uyumlu",
  pl: "Kompatybilne z",
  sv: "Kompatibel med",
  uk: "Сумісно з",
  id: "Kompatibel dengan",
};
