import type { LocaleCode } from "./types";

/**
 * Titles and sub-titles shown above each scrolling strip on the homepage.
 * One catalog for the four strips so the wording cannot drift between languages.
 */
export type HomeBannerCopy = { title: string; subtitle: string };

export type HomeBannersCopy = {
  specialties: HomeBannerCopy;
  software: HomeBannerCopy;
  startups: HomeBannerCopy;
  associations: HomeBannerCopy;
};

export const homeBannerCopy: Record<LocaleCode, HomeBannersCopy> = {
  en: {
    specialties: { title: "72 specialties for complete medicine", subtitle: "Every specialty integrated into the Careline patient journey" },
    software: { title: "100+ partners and APIs worldwide", subtitle: "Strategic partners integrated into the Careline offering" },
    startups: { title: "835+ startups reimagining medicine", subtitle: "Innovations co-built with the Careline teams" },
    associations: { title: "+301 associations and organizations engaged", subtitle: "Lasting alliances that carry the Careline vision" },
  },
  fr: {
    specialties: { title: "72 spécialités pour une médecine complète", subtitle: "Chaque spécialité intégrée au parcours patient Careline" },
    software: { title: "+100 partenaires et API à travers le monde", subtitle: "Des partenaires stratégiques intégrés à l'offre Careline" },
    startups: { title: "+835 start-up qui réinventent la médecine", subtitle: "Des innovations co-construites avec les équipes Careline" },
    associations: { title: "+301 associations et organisations engagées", subtitle: "Des alliances durables qui portent la vision de Careline" },
  },
  nl: {
    specialties: { title: "72 specialismen voor een volledige geneeskunde", subtitle: "Elk specialisme opgenomen in het Careline-patientenpad" },
    software: { title: "Meer dan 100 partners en API's wereldwijd", subtitle: "Strategische partners geïntegreerd in het Careline-aanbod" },
    startups: { title: "Meer dan 835 start-ups die de geneeskunde opnieuw uitvinden", subtitle: "Innovaties die samen met de Careline-teams worden opgebouwd" },
    associations: { title: "+301 betrokken verenigingen en organisaties", subtitle: "Duurzame allianties die de visie van Careline dragen" },
  },
  de: {
    specialties: { title: "72 Fachrichtungen für eine vollständige Medizin", subtitle: "Jede Fachrichtung eingebunden in den Careline-Patientenweg" },
    software: { title: "Über 100 Partner und APIs weltweit", subtitle: "Strategische Partner, integriert in das Careline-Angebot" },
    startups: { title: "Über 835 Start-ups, die die Medizin neu denken", subtitle: "Innovationen, gemeinsam mit den Careline-Teams entwickelt" },
    associations: { title: "+301 engagierte Verbände und Organisationen", subtitle: "Nachhaltige Bündnisse, die die Vision von Careline tragen" },
  },
  es: {
    specialties: { title: "72 especialidades para una medicina completa", subtitle: "Cada especialidad integrada en el recorrido del paciente Careline" },
    software: { title: "Más de 100 socios y API en todo el mundo", subtitle: "Socios estratégicos integrados en la oferta de Careline" },
    startups: { title: "Más de 835 start-up que reinventan la medicina", subtitle: "Innovaciones co-creadas con los equipos de Careline" },
    associations: { title: "+301 asociaciones y organizaciones comprometidas", subtitle: "Alianzas duraderas que sostienen la visión de Careline" },
  },
  it: {
    specialties: { title: "72 specialità per una medicina completa", subtitle: "Ogni specialità integrata nel percorso del paziente Careline" },
    software: { title: "Oltre 100 partner e API nel mondo", subtitle: "Partner strategici integrati nell'offerta Careline" },
    startups: { title: "Oltre 835 start-up che reinventano la medicina", subtitle: "Innovazioni co-costruite con i team Careline" },
    associations: { title: "+301 associazioni e organizzazioni impegnate", subtitle: "Alleanze durature che portano avanti la visione di Careline" },
  },
  pt: {
    specialties: { title: "72 especialidades para uma medicina completa", subtitle: "Cada especialidade integrada no percurso do paciente Careline" },
    software: { title: "Mais de 100 parceiros e APIs em todo o mundo", subtitle: "Parceiros estratégicos integrados na oferta da Careline" },
    startups: { title: "Mais de 835 start-up que reinventam a medicina", subtitle: "Inovações coconstruídas com as equipas da Careline" },
    associations: { title: "+301 associações e organizações empenhadas", subtitle: "Alianças duradouras que sustentam a visão da Careline" },
  },
  ar: {
    specialties: { title: "72 تخصصًا لطبٍّ متكامل", subtitle: "كل تخصص مدمج في مسار المريض لدى Careline" },
    software: { title: "أكثر من 100 شريك وواجهة برمجة حول العالم", subtitle: "شركاء استراتيجيون مدمجون في عرض Careline" },
    startups: { title: "أكثر من 835 شركة ناشئة تعيد ابتكار الطب", subtitle: "ابتكارات تُطوَّر بالتعاون مع فرق Careline" },
    associations: { title: "+301 جمعية ومنظمة منخرطة", subtitle: "تحالفات مستدامة تحمل رؤية Careline" },
  },
  he: {
    specialties: { title: "72 התמחויות לרפואה שלמה", subtitle: "כל התמחות משולבת במסלול המטופל של Careline" },
    software: { title: "יותר מ-100 שותפים וממשקי API ברחבי העולם", subtitle: "שותפים אסטרטגיים המשולבים בהצעה של Careline" },
    startups: { title: "יותר מ-835 סטארט-אפים שממציאים מחדש את הרפואה", subtitle: "חדשנות שנבנית בשיתוף עם צוותי Careline" },
    associations: { title: "+301 עמותות וארגונים מחויבים", subtitle: "בריתות בנות-קיימא שמובילות את החזון של Careline" },
  },
  zh: {
    specialties: { title: "72 个专科，成就完整医学", subtitle: "每个专科都融入 Careline 患者诊疗路径" },
    software: { title: "全球 100 多个合作伙伴与 API", subtitle: "融入 Careline 服务的战略合作伙伴" },
    startups: { title: "835 多家重塑医学的初创企业", subtitle: "与 Careline 团队共同打造的创新" },
    associations: { title: "+301 家积极参与的协会与组织", subtitle: "承载 Careline 愿景的持久联盟" },
  },
  ru: {
    specialties: { title: "72 специальности для полноценной медицины", subtitle: "Каждая специальность включена в маршрут пациента Careline" },
    software: { title: "Более 100 партнёров и API по всему миру", subtitle: "Стратегические партнёры в предложении Careline" },
    startups: { title: "Более 835 стартапов, переосмысляющих медицину", subtitle: "Инновации, созданные вместе с командами Careline" },
    associations: { title: "+301 вовлечённая ассоциация и организация", subtitle: "Устойчивые альянсы, несущие видение Careline" },
  },
  ja: {
    specialties: { title: "72 の診療科で、完全な医療を", subtitle: "すべての診療科が Careline の患者体験に組み込まれています" },
    software: { title: "世界 100 以上のパートナーと API", subtitle: "Careline のサービスに統合された戦略的パートナー" },
    startups: { title: "医学を再定義する 835 以上のスタートアップ", subtitle: "Careline チームと共創するイノベーション" },
    associations: { title: "+301 の参加団体と組織", subtitle: "Careline のビジョンを支える永続的な連携" },
  },
  ko: {
    specialties: { title: "72개 전문과목, 완벽한 의학을 위해", subtitle: "모든 전문과목이 Careline 환자 여정에 통합됩니다" },
    software: { title: "전 세계 100개 이상의 파트너와 API", subtitle: "Careline 서비스에 통합된 전략적 파트너" },
    startups: { title: "의학을 다시 쓰는 835개 이상의 스타트업", subtitle: "Careline 팀과 함께 만드는 혁신" },
    associations: { title: "함께하는 +301개 협회와 조직", subtitle: "Careline 비전을 잇는 지속적 연합" },
  },
  hi: {
    specialties: { title: "72 विशेषताएँ, संपूर्ण चिकित्सा के लिए", subtitle: "हर विशेषता Careline रोगी यात्रा का हिस्सा" },
    software: { title: "विश्वभर में 100+ साझेदार और API", subtitle: "Careline सेवा में समाहित रणनीतिक साझेदार" },
    startups: { title: "835+ स्टार्टअप जो चिकित्सा को नया रूप दे रहे हैं", subtitle: "Careline टीमों के साथ मिलकर बनाए गए नवाचार" },
    associations: { title: "+301 संलग्न संस्थाएँ और संगठन", subtitle: "Careline की दृष्टि को आगे ले जाने वाले स्थायी गठबंधन" },
  },
  tr: {
    specialties: { title: "Tam bir tıp için 72 uzmanlık", subtitle: "Her uzmanlık Careline hasta yolculuğuna entegre edilir" },
    software: { title: "Dünya genelinde 100'den fazla ortak ve API", subtitle: "Careline hizmetine entegre stratejik ortaklar" },
    startups: { title: "Tıbbı yeniden tasarlayan 835'ten fazla girişim", subtitle: "Careline ekipleriyle birlikte geliştirilen yenilikler" },
    associations: { title: "Söz almış +301 dernek ve kuruluş", subtitle: "Careline vizyonunu taşıyan kalıcı ittifaklar" },
  },
  pl: {
    specialties: { title: "72 specjalizacje dla pełnej medycyny", subtitle: "Każda specjalizacja włączona w ścieżkę pacjenta Careline" },
    software: { title: "Ponad 100 partnerów i API na całym świecie", subtitle: "Partnerzy strategiczni w ofercie Careline" },
    startups: { title: "Ponad 835 startupów, które na nowo wymyślają medycynę", subtitle: "Innowacje tworzone razem z zespołami Careline" },
    associations: { title: "+301 zaangażowanych stowarzyszeń i organizacji", subtitle: "Trwałe sojusze niesące wizję Careline" },
  },
  sv: {
    specialties: { title: "72 specialiteter för en komplett medicin", subtitle: "Varje specialitet integrerad i Carelines patientresa" },
    software: { title: "Mer än 100 partners och API:er världen över", subtitle: "Strategiska partners integrerade i Carelines utbud" },
    startups: { title: "Mer än 835 startupar som tänker om medicinen", subtitle: "Innovationer som skapas tillsammans med Carelines team" },
    associations: { title: "+301 engagerade föreningar och organisationer", subtitle: "Hållbara allianser som bär Carelines vision" },
  },
  uk: {
    specialties: { title: "72 спеціальності для повноцінної медицини", subtitle: "Кожна спеціальність інтегрована в пацієнтський шлях Careline" },
    software: { title: "Понад 100 партнерів та API у всьому світі", subtitle: "Стратегічні партнери в пропозиції Careline" },
    startups: { title: "Понад 835 стартапів, що перевинаходять медицину", subtitle: "Інновації, створені разом з командами Careline" },
    associations: { title: "+301 залучена асоціація та організація", subtitle: "Стійкі альянси, що несуть бачення Careline" },
  },
  id: {
    specialties: { title: "72 spesialisasi untuk medis yang lengkap", subtitle: "Setiap spesialisasi terintegrasi dalam perjalanan pasien Careline" },
    software: { title: "Lebih dari 100 mitra dan API di seluruh dunia", subtitle: "Mitra strategis yang terintegrasi dalam layanan Careline" },
    startups: { title: "Lebih dari 835 startup yang menemukan kembali dunia medis", subtitle: "Inovasi yang dibangun bersama tim Careline" },
    associations: { title: "+301 asosiasi dan organisasi yang terlibat", subtitle: "Aliansi berkelanjutan yang membawa visi Careline" },
  },
};

export function homeBannersCopy(locale: LocaleCode): HomeBannersCopy {
  return homeBannerCopy[locale];
}
