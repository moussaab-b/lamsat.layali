import type { Language } from '../types';

export interface TranslationContent {
  dir: 'ltr' | 'rtl';
  langName: string;
  nav: {
    creations: string;
    custom: string;
    order: string;
    about: string;
    contact: string;
    whatsappAction: string;
  };
  hero: {
    taglineSuffix: string;
    ctaExplore: string;
    ctaWhatsapp: string;
    noticeLabel: string;
    showcaseTitle: string;
    showcaseSubtitle: string;
  };
  gallery: {
    kicker: string;
    title: string;
    subtitle: string;
    allLabel: string;
    emptyCategoryNotice: string;
    orderModelButton: string;
    viewLargeButton: string;
  };
  custom: {
    kicker: string;
    optionsList: string[];
    inspirationNote: string;
    formTitle: string;
    fieldTheme: string;
    fieldThemePlaceholder: string;
    fieldNameAge: string;
    fieldNameAgePlaceholder: string;
    fieldColors: string;
    fieldColorsPlaceholder: string;
    fieldDate: string;
    fieldNotes: string;
    fieldNotesPlaceholder: string;
    submitWhatsapp: string;
  };
  orderInfo: {
    kicker: string;
    title: string;
    directConfirmNote: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  about: {
    kicker: string;
    locationLabel: string;
    specialtyLabel: string;
    specialtyValue: string;
    advanceLabel: string;
    advanceValue: string;
  };
  instagram: {
    kicker: string;
    subtitle: string;
    followPrefix: string;
    emptySlotText: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    whatsappLabel: string;
    instagramLabel: string;
    locationLabel: string;
    ctaWhatsapp: string;
    ctaInstagram: string;
  };
  footer: {
    rights: string;
    adminLink: string;
  };
  lightbox: {
    closeButton: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  fr: {
    dir: 'ltr',
    langName: 'FR',
    nav: {
      creations: 'Créations',
      custom: 'Sur-Mesure',
      order: 'Commander',
      about: 'À Propos',
      contact: 'Contact',
      whatsappAction: 'WhatsApp',
    },
    hero: {
      taglineSuffix: 'Cake Design Sur-Mesure',
      ctaExplore: 'Découvrir nos créations',
      ctaWhatsapp: 'Commander sur WhatsApp',
      noticeLabel: 'Délai de commande',
      showcaseTitle: 'Sweet Atelier Agadir',
      showcaseSubtitle:
        'Créations personnalisées réalisées à la commande selon vos envies, couleurs et célébrations.',
    },
    gallery: {
      kicker: 'Portfolio',
      title: 'Nos Créations',
      subtitle:
        'Parcourez nos univers de cake design et contactez-nous directement sur WhatsApp pour connaître les disponibilités et tarifs.',
      allLabel: 'Toutes les créations',
      emptyCategoryNotice:
        'Contactez-nous sur WhatsApp pour découvrir les modèles disponibles dans cette catégorie ou nous envoyer votre inspiration.',
      orderModelButton: 'Commander ce modèle',
      viewLargeButton: 'Agrandir',
    },
    custom: {
      kicker: 'Création Sur-Mesure',
      optionsList: [
        'Toute forme',
        'Toute couleur',
        'Tout thème',
        'Tout prénom',
        'Tout âge ou chiffre d’anniversaire',
        'Styles et décorations variés',
        'Créations pour enfants et adultes',
      ],
      inspirationNote:
        'Envoyez votre photo d’inspiration sur WhatsApp pour recevoir une confirmation de faisabilité, de disponibilité et de tarif.',
      formTitle: 'Préparer votre message sur-mesure',
      fieldTheme: 'Thème ou forme souhaitée',
      fieldThemePlaceholder: 'Ex. Floral pastel, univers princesse, chiffre...',
      fieldNameAge: 'Prénom et âge / chiffre',
      fieldNameAgePlaceholder: 'Ex. Lina · 5 ans',
      fieldColors: 'Palette de couleurs',
      fieldColorsPlaceholder: 'Ex. Crème, rose poudré et doré',
      fieldDate: 'Date de l’événement',
      fieldNotes: 'Détails supplémentaires',
      fieldNotesPlaceholder: 'Nombre de parts approximatif, décorations souhaitées...',
      submitWhatsapp: 'Envoyer mon projet sur WhatsApp',
    },
    orderInfo: {
      kicker: 'Informations de Commande',
      title: 'Comment Commander',
      directConfirmNote:
        'Les commandes se font directement par échange sur WhatsApp afin de confirmer ensemble la disponibilité, le design final et le tarif.',
      steps: [
        {
          number: '01',
          title: 'Choisir ou imaginer votre modèle',
          description:
            'Sélectionnez une création dans notre galerie ou préparez une photo d’inspiration de votre choix.',
        },
        {
          number: '02',
          title: 'Contacter sur WhatsApp',
          description:
            'Envoyez-nous le modèle choisi, la date souhaitée, les couleurs, le prénom et le thème sur WhatsApp.',
        },
        {
          number: '03',
          title: 'Validation & disponibilité',
          description:
            'Nous confirmons avec vous la faisabilité du design, le tarif et la réservation 5 à 7 jours à l’avance.',
        },
      ],
    },
    about: {
      kicker: 'La Maison',
      locationLabel: 'Atelier',
      specialtyLabel: 'Savoir-faire',
      specialtyValue: 'Cake design & créations personnalisées',
      advanceLabel: 'Réservation',
      advanceValue: '5 à 7 jours à l’avance',
    },
    instagram: {
      kicker: 'Instagram',
      subtitle:
        'Retrouvez nos dernières créations et inspirations directement sur notre page officielle Instagram.',
      followPrefix: 'Suivre',
      emptySlotText: 'Univers créatif',
    },
    contact: {
      kicker: 'Contact Direct',
      title: 'Parlons de votre prochain gâteau',
      subtitle:
        'Contactez Sweet Atelier Agadir directement sur WhatsApp pour confirmer la disponibilité, le design et le tarif de votre commande.',
      whatsappLabel: 'Téléphone / WhatsApp',
      instagramLabel: 'Instagram',
      locationLabel: 'Localisation',
      ctaWhatsapp: 'Écrire sur WhatsApp',
      ctaInstagram: 'Ouvrir Instagram',
    },
    footer: {
      rights: 'Sweet Atelier Agadir — Cake Design Sur-Mesure.',
      adminLink: 'Administration',
    },
    lightbox: {
      closeButton: 'Fermer',
    },
  },
  ar: {
    dir: 'rtl',
    langName: 'AR',
    nav: {
      creations: 'إبداعاتنا',
      custom: 'تصميم خاص',
      order: 'طريقة الطلب',
      about: 'من نحن',
      contact: 'تواصل معنا',
      whatsappAction: 'واتساب',
    },
    hero: {
      taglineSuffix: 'تصميم كيك مخصص',
      ctaExplore: 'اكتشف إبداعاتنا',
      ctaWhatsapp: 'اطلب عبر واتساب',
      noticeLabel: 'موعد الطلب المسبق',
      showcaseTitle: 'Sweet Atelier Agadir',
      showcaseSubtitle: 'تصاميم مخصصة تُنجز حسب الطلب، الألوان والثيم الذي يليق بمناسباتكم.',
    },
    gallery: {
      kicker: 'المعرض',
      title: 'إبداعاتنا',
      subtitle:
        'تصفحوا مختلف فئات الكيك المخصص وتواصلوا معنا مباشرة عبر واتساب لمعرفة التوفر والأثمنة.',
      allLabel: 'جميع الإبداعات',
      emptyCategoryNotice:
        'تواصلوا معنا عبر واتساب للاطلاع على التصاميم المتوفرة في هذه الفئة أو لإرسال فكرتكم.',
      orderModelButton: 'اطلب هذا النموذج',
      viewLargeButton: 'تكبير الصورة',
    },
    custom: {
      kicker: 'تصميم حسب الطلب',
      optionsList: [
        'أي شكل مطلوب',
        'أي لون أو تدرج ألوان',
        'أي ثيم أو فكرة',
        'أي اسم',
        'أي عمر أو رقم عيد ميلاد',
        'زخارف وأساليب متنوعة',
        'تصاميم للأطفال والكبار',
      ],
      inspirationNote:
        'أرسلوا صورة الإلهام عبر واتساب باش نأكدو ليكم الإمكانية، التوفر والثمن.',
      formTitle: 'حضّر طلبك المخصص',
      fieldTheme: 'الثيم أو الشكل المطلوب',
      fieldThemePlaceholder: 'مثال: ورود بألوان ناعمة، أميرات، رقم...',
      fieldNameAge: 'الاسم والعمر / الرقم',
      fieldNameAgePlaceholder: 'مثال: لينا · 5 سنوات',
      fieldColors: 'الألوان المفضلة',
      fieldColorsPlaceholder: 'مثال: كريمي، وردي فاتح وذهبي',
      fieldDate: 'تاريخ المناسبة',
      fieldNotes: 'تفاصيل إضافية',
      fieldNotesPlaceholder: 'عدد الأشخاص التقريبي أو أي ملاحظة...',
      submitWhatsapp: 'إرسال المشروع عبر واتساب',
    },
    orderInfo: {
      kicker: 'معلومات الطلب',
      title: 'كيفية الطلب',
      directConfirmNote:
        'يتم تأكيد جميع الطلبات مباشرة عبر واتساب لتحديد التصميم النهائي، التوفر والثمن.',
      steps: [
        {
          number: '01',
          title: 'اختيار النموذج أو الفكرة',
          description:
            'اختاروا نموذجاً من المعرض أو جهزوا صورة ملهمة للتصميم الذي ترغبون فيه.',
        },
        {
          number: '02',
          title: 'التواصل عبر واتساب',
          description:
            'أرسلوا لنا تفاصيل الطلب (التاريخ، الألوان، الاسم والثيم) مباشرة عبر واتساب.',
        },
        {
          number: '03',
          title: 'تأكيد التوفر والحجز',
          description:
            'نتواصل معكم لتأكيد التصميم، الثمن وحجز الموعد قبل 5 إلى 7 أيام.',
        },
      ],
    },
    about: {
      kicker: 'عن الأتيلييه',
      locationLabel: 'الموقع',
      specialtyLabel: 'التخصص',
      specialtyValue: 'تصميم الكيك المخصص',
      advanceLabel: 'الحجز المسبق',
      advanceValue: 'قبل 5 إلى 7 أيام',
    },
    instagram: {
      kicker: 'إنستغرام',
      subtitle:
        'اكتشفوا أحدث أعمالنا وإبداعاتنا مباشرة على حسابنا الرسمي في إنستغرام.',
      followPrefix: 'متابعة',
      emptySlotText: 'عالم الإبداع',
    },
    contact: {
      kicker: 'تواصل مباشر',
      title: 'لنتحدث عن كيكة مناسبتكم',
      subtitle:
        'تواصلوا مع Sweet Atelier Agadir مباشرة عبر واتساب لتأكيد التوفر، التصميم والثمن.',
      whatsappLabel: 'الهاتف / واتساب',
      instagramLabel: 'إنستغرام',
      locationLabel: 'المدينة',
      ctaWhatsapp: 'مراسلة عبر واتساب',
      ctaInstagram: 'فتح إنستغرام',
    },
    footer: {
      rights: 'Sweet Atelier Agadir — تصميم الكيك المخصص.',
      adminLink: 'الإدارة',
    },
    lightbox: {
      closeButton: 'إغلاق',
    },
  },
  en: {
    dir: 'ltr',
    langName: 'EN',
    nav: {
      creations: 'Creations',
      custom: 'Custom Design',
      order: 'How to Order',
      about: 'About',
      contact: 'Contact',
      whatsappAction: 'WhatsApp',
    },
    hero: {
      taglineSuffix: 'Bespoke Cake Design',
      ctaExplore: 'Discover our creations',
      ctaWhatsapp: 'Order on WhatsApp',
      noticeLabel: 'Advance Booking',
      showcaseTitle: 'Sweet Atelier Agadir',
      showcaseSubtitle:
        'Custom cake creations thoughtfully designed around your celebration, colors, and theme.',
    },
    gallery: {
      kicker: 'Portfolio',
      title: 'Our Creations',
      subtitle:
        'Browse our cake design categories and reach out directly on WhatsApp to confirm availability and pricing.',
      allLabel: 'All Creations',
      emptyCategoryNotice:
        'Message us on WhatsApp to explore available models in this category or share your inspiration.',
      orderModelButton: 'Order this design',
      viewLargeButton: 'View full size',
    },
    custom: {
      kicker: 'Bespoke Design',
      optionsList: [
        'Any shape',
        'Any color',
        'Any theme',
        'Any name',
        'Any age or birthday number',
        'Various decorations and styles',
        'Designs for children and adults',
      ],
      inspirationNote:
        'Share your inspiration photograph on WhatsApp to discuss details, availability, and pricing.',
      formTitle: 'Prepare your custom inquiry',
      fieldTheme: 'Desired theme or shape',
      fieldThemePlaceholder: 'e.g., Pastel floral, princess theme, number cake...',
      fieldNameAge: 'Name & age / number',
      fieldNameAgePlaceholder: 'e.g., Lina · 5 years old',
      fieldColors: 'Color palette',
      fieldColorsPlaceholder: 'e.g., Cream, soft pink & subtle gold',
      fieldDate: 'Event date',
      fieldNotes: 'Additional notes',
      fieldNotesPlaceholder: 'Approximate guest count, desired decorations...',
      submitWhatsapp: 'Send project on WhatsApp',
    },
    orderInfo: {
      kicker: 'Order Information',
      title: 'How to Order',
      directConfirmNote:
        'Customers contact Sweet Atelier Agadir directly on WhatsApp to confirm availability, design details, and price.',
      steps: [
        {
          number: '01',
          title: 'Choose or imagine a design',
          description:
            'Explore a model in our gallery or gather an inspiration photograph that reflects your vision.',
        },
        {
          number: '02',
          title: 'Message us on WhatsApp',
          description:
            'Share your chosen model, event date, colors, name, and theme directly via WhatsApp.',
        },
        {
          number: '03',
          title: 'Confirm availability & price',
          description:
            'We review the design together, confirm pricing, and reserve your date 5 to 7 days in advance.',
        },
      ],
    },
    about: {
      kicker: 'The Atelier',
      locationLabel: 'Location',
      specialtyLabel: 'Craft',
      specialtyValue: 'Bespoke custom cake design',
      advanceLabel: 'Lead time',
      advanceValue: '5 to 7 days in advance',
    },
    instagram: {
      kicker: 'Instagram',
      subtitle:
        'Follow our official Instagram profile to discover recent bespoke creations and inspiration.',
      followPrefix: 'Follow',
      emptySlotText: 'Creative Studio',
    },
    contact: {
      kicker: 'Direct Contact',
      title: 'Discuss your bespoke cake',
      subtitle:
        'Reach out directly on WhatsApp to confirm availability, design options, and pricing for your celebration in Agadir.',
      whatsappLabel: 'Phone / WhatsApp',
      instagramLabel: 'Instagram',
      locationLabel: 'Location',
      ctaWhatsapp: 'Message on WhatsApp',
      ctaInstagram: 'Open Instagram',
    },
    footer: {
      rights: 'Sweet Atelier Agadir — Custom Cake Design.',
      adminLink: 'Admin',
    },
    lightbox: {
      closeButton: 'Close',
    },
  },
};
