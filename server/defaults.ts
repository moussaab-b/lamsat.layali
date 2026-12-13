import type { CategoryItem, SiteSettings } from '../src/types.ts';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  phoneDisplay: '+212 762-370399',
  whatsappNumber: '212762370399',
  instagramUrl: 'https://www.instagram.com/sweet_atelier_agadir/',
  instagramHandle: '@sweet_atelier_agadir',
  locationFr: 'Agadir, Maroc',
  locationAr: 'أكادير، المغرب',
  locationEn: 'Agadir, Morocco',
  logoUrl: '',
  heroHeadlineFr: 'Des créations uniques, imaginées spécialement pour vous.',
  heroHeadlineAr: 'كيكة أحلامك، نصمموها ليك بكل حب وإبداع.',
  heroHeadlineEn: 'Des créations uniques, imaginées spécialement pour vous.',
  heroDescFr:
    'Chaque gâteau est conçu sur-mesure selon vos envies, votre thème et vos couleurs pour sublimer vos anniversaires et moments précieux à Agadir.',
  heroDescAr:
    'كل كيكة كنصمموها حسب ذوقكم، الثيم والألوان لي بغيتو باش نزيدو لمناسباتكم وأعياد ميلادكم لمسة مميزة في أكادير.',
  heroDescEn:
    'Every cake is custom-designed around your theme, palette, and celebration wishes to bring artisanal luxury to your special moments in Agadir.',
  customTitleFr: 'Votre imagination, notre création.',
  customTitleAr: 'خيالكم، وإبداعنا.',
  customTitleEn: 'Votre imagination, notre création.',
  customIntroFr:
    'Partagez-nous une photographie d’inspiration ou décrivez votre idée sur WhatsApp. Nous concevons des gâteaux personnalisés pour enfants et adultes selon vos souhaits.',
  customIntroAr:
    'أرسلوا لنا صورة ملهمة أو اشرحوا لنا الفكرة لي فبالكم عبر واتساب. نصمم كيكات مخصصة للأطفال والكبار وفق رغباتكم.',
  customIntroEn:
    'Send us an inspiration photograph or explain your desired design directly on WhatsApp. We craft personalized cakes for both children and adults.',
  customNoteFr:
    'Chaque demande sur-mesure est étudiée ensemble et reste soumise à nos disponibilités et à une confirmation directe avant validation.',
  customNoteAr:
    'كل طلب خاص يتم مناقشته معنا أولاً ويخضع للتوفر والتأكيد المباشر قبل الحجز.',
  customNoteEn:
    'All custom design requests are subject to discussion, feasibility review, and availability confirmation.',
  orderNoticeFr:
    'Pour garantir une création soignée et personnalisée, merci de passer votre commande 5 à 7 jours à l’avance.',
  orderNoticeAr:
    'باش نضمنو ليكم كيكة متقونة ومصممة حسب طلبكم، المرجو تقديم الطلب قبل 5 إلى 7 أيام.',
  orderNoticeEn:
    'To ensure a carefully crafted and personalized cake, please place your order 5 to 7 days in advance.',
  aboutTitleFr: 'À Propos de Sweet Atelier',
  aboutTitleAr: 'عن Sweet Atelier Agadir',
  aboutTitleEn: 'About Sweet Atelier',
  aboutBodyFr:
    'Sweet Atelier Agadir transforme vos idées en créations gourmandes et personnalisées. Chaque gâteau est imaginé avec créativité et réalisé avec une attention particulière aux détails, pour rendre vos moments spéciaux encore plus mémorables.',
  aboutBodyAr:
    'يحوّل Sweet Atelier Agadir أفكاركم إلى إبداعات لذيذة ومصممة حسب الطلب. كل كيكة يتم تصورها بإبداع وإنجازها بعناية فائقة بالتفاصيل لتجعل لحظاتكم الخاصة لا تُنسى.',
  aboutBodyEn:
    'Sweet Atelier Agadir transforms your ideas into bespoke, indulgent cake creations. Every cake is conceived with creativity and crafted with careful attention to detail, making your special moments even more memorable.',
  instagramTitleFr: 'Suivez notre univers créatif',
  instagramTitleAr: 'تابعوا عالمنا الإبداعي',
  instagramTitleEn: 'Suivez notre univers créatif',
  footerReminderFr:
    'Commandes sur-mesure uniquement · Merci de commander 5 à 7 jours à l’avance.',
  footerReminderAr: 'طلبات مخصصة فقط · المرجو تقديم الطلب قبل 5 إلى 7 أيام.',
  footerReminderEn:
    'Bespoke orders by reservation · Please order 5 to 7 days in advance.',
};

export const DEFAULT_CATEGORIES: CategoryItem[] = [
  {
    id: 'birthday',
    slug: 'birthday-cakes',
    labelFr: 'Birthday Cakes',
    labelAr: 'كيك أعياد الميلاد',
    labelEn: 'Birthday Cakes',
    descFr: 'Gâteaux d’anniversaire personnalisés selon l’âge, les couleurs et le thème.',
    descAr: 'كيكات أعياد ميلاد مصممة حسب العمر، الألوان والثيم المطلوب.',
    descEn: 'Custom birthday cakes tailored to your age, palette, and celebration theme.',
    sortOrder: 1,
  },
  {
    id: 'kids',
    slug: 'kids-cakes',
    labelFr: 'Kids Cakes',
    labelAr: 'كيك الأطفال',
    labelEn: 'Kids Cakes',
    descFr: 'Créations ludiques et colorées imaginées pour les anniversaires d’enfants.',
    descAr: 'تصاميم مبهجة وملونة مخصصة لأعياد ميلاد الأطفال.',
    descEn: 'Playful and colorful cake creations crafted for children’s birthdays.',
    sortOrder: 2,
  },
  {
    id: 'princess_cartoon',
    slug: 'princess-cartoon-cakes',
    labelFr: 'Princess & Cartoon Cakes',
    labelAr: 'كيك الأميرات والكرتون',
    labelEn: 'Princess & Cartoon Cakes',
    descFr: 'Univers féeriques, princesses et personnages appréciés des plus jeunes.',
    descAr: 'عالم الأميرات والشخصيات المحبوبة لدى الصغار.',
    descEn: 'Storybook princesses and beloved character themes.',
    sortOrder: 3,
  },
  {
    id: 'elegant',
    slug: 'elegant-cakes',
    labelFr: 'Elegant Cakes',
    labelAr: 'كيك أنيق',
    labelEn: 'Elegant Cakes',
    descFr: 'Designs raffinés aux tons doux, détails floraux et touches dorées.',
    descAr: 'تصاميم راقية بألوان هادئة وتفاصيل ذهبية ناعمة.',
    descEn: 'Refined silhouettes in soft pastels, cream tones, and subtle gold details.',
    sortOrder: 4,
  },
  {
    id: 'personalized',
    slug: 'personalized-cakes',
    labelFr: 'Personalized Cakes',
    labelAr: 'كيك مخصص بالاسم',
    labelEn: 'Personalized Cakes',
    descFr: 'Gâteaux sur-mesure avec prénom, chiffre, message ou thème individuel.',
    descAr: 'كيكات تحمل الاسم، الرقم أو رسالة خاصة حسب الطلب.',
    descEn: 'Bespoke cakes featuring custom names, numbers, and personal details.',
    sortOrder: 5,
  },
  {
    id: 'special_theme',
    slug: 'special-theme-cakes',
    labelFr: 'Special Theme Cakes',
    labelAr: 'كيك بثيمات خاصة',
    labelEn: 'Special Theme Cakes',
    descFr: 'Créations thématiques adaptées à une passion ou une célébration particulière.',
    descAr: 'تصاميم مبتكرة لمناسبات وهوايات خاصة.',
    descEn: 'Themed cake artistry designed around unique interests and occasions.',
    sortOrder: 6,
  },
];
