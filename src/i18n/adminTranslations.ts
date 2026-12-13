export type AdminLang = 'ar' | 'fr';

export interface AdminTranslations {
  dir: 'rtl' | 'ltr';
  brandSub: string;
  backToSite: string;
  login: {
    title: string;
    subtitle: string;
    setupTitle: string;
    setupSubtitle: string;
    passwordLabel: string;
    confirmPasswordLabel: string;
    passwordPlaceholder: string;
    submitLogin: string;
    submitSetup: string;
    signingIn: string;
    mismatchError: string;
    setupHint: string;
  };
  header: {
    viewStorefront: string;
    logout: string;
  };
  tabs: {
    cakes: string;
    categories: string;
    content: string;
    security: string;
  };
  cakes: {
    heading: string;
    subheading: string;
    addNewTitle: string;
    selectPhoto: string;
    previewLabel: string;
    noPreview: string;
    categoryLabel: string;
    titleFr: string;
    titleAr: string;
    titleEn: string;
    descFr: string;
    descAr: string;
    descEn: string;
    featureHero: string;
    featureInstagram: string;
    publishButton: string;
    publishing: string;
    existingTitle: string;
    emptyList: string;
    replacePhoto: string;
    saveChanges: string;
    deleteButton: string;
    confirmDelete: string;
    savedMessage: string;
  };
  categories: {
    heading: string;
    subheading: string;
    addTitle: string;
    labelFr: string;
    labelAr: string;
    labelEn: string;
    descFr: string;
    descAr: string;
    descEn: string;
    createButton: string;
    existingTitle: string;
    saveButton: string;
    deleteButton: string;
    savedMessage: string;
  };
  content: {
    heading: string;
    subheading: string;
    brandLogoTitle: string;
    uploadLogo: string;
    removeLogo: string;
    contactTitle: string;
    phoneLabel: string;
    whatsappDigitsLabel: string;
    instagramUrlLabel: string;
    instagramHandleLabel: string;
    locationFrLabel: string;
    locationArLabel: string;
    locationEnLabel: string;
    textsTitle: string;
    heroFr: string;
    heroAr: string;
    heroEn: string;
    heroDescFr: string;
    heroDescAr: string;
    heroDescEn: string;
    customTitleFr: string;
    customTitleAr: string;
    customIntroFr: string;
    customIntroAr: string;
    customNoteFr: string;
    customNoteAr: string;
    orderNoticeFr: string;
    orderNoticeAr: string;
    aboutBodyFr: string;
    aboutBodyAr: string;
    instagramTitleFr: string;
    instagramTitleAr: string;
    footerReminderFr: string;
    footerReminderAr: string;
    saveAllButton: string;
    saving: string;
    savedMessage: string;
  };
  security: {
    heading: string;
    subheading: string;
    envManagedNotice: string;
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
    updatePasswordButton: string;
    passwordUpdated: string;
  };
}

export const ADMIN_TRANSLATIONS: Record<AdminLang, AdminTranslations> = {
  ar: {
    dir: 'rtl',
    brandSub: 'لوحة إدارة Sweet Atelier Agadir',
    backToSite: 'العودة إلى الموقع',
    login: {
      title: 'تسجيل دخول الإدارة',
      subtitle: 'هذه المساحة مخصصة لإدارة صور الكيكات، الفئات ومعلومات الموقع.',
      setupTitle: 'إعداد كلمة مرور الإدارة الأولية',
      setupSubtitle:
        'أنشئ كلمة مرور الإدارة لحماية لوحة التحكم. سيتم تشفيرها وحفظها بأمان على الخادم.',
      passwordLabel: 'كلمة المرور',
      confirmPasswordLabel: 'تأكيد كلمة المرور',
      passwordPlaceholder: 'أدخل كلمة المرور',
      submitLogin: 'دخول إلى لوحة الإدارة',
      submitSetup: 'حفظ كلمة المرور والدخول',
      signingIn: 'جاري التحقق...',
      mismatchError: 'كلمتا المرور غير متطابقتين.',
      setupHint: 'يمكنك استخدام كلمة المرور الأولية الخاصة بك (مثل 2026!) ثم تغييرها في أي وقت.',
    },
    header: {
      viewStorefront: 'معاينة الموقع',
      logout: 'تسجيل الخروج',
    },
    tabs: {
      cakes: 'الكيكات والصور',
      categories: 'الفئات',
      content: 'النصوص والتواصل',
      security: 'الأمان وكلمة المرور',
    },
    cakes: {
      heading: 'إدارة صور ومنتجات الكيك',
      subheading:
        'ارفع صوراً حقيقية من جهازك أو هاتفك، عاين الصورة قبل النشر، وحدّث الأسماء والأوصاف مباشرة.',
      addNewTitle: 'إضافة كيكة جديدة',
      selectPhoto: 'اختيار صورة من الجهاز',
      previewLabel: 'معاينة الصورة قبل النشر',
      noPreview: 'اختر صورة حقيقية لعرض المعاينة هنا',
      categoryLabel: 'الفئة',
      titleFr: 'الاسم بالفرنسية',
      titleAr: 'الاسم بالعربية',
      titleEn: 'الاسم بالإنجليزية',
      descFr: 'الوصف بالفرنسية',
      descAr: 'الوصف بالعربية',
      descEn: 'الوصف بالإنجليزية',
      featureHero: 'عرض في الواجهة الرئيسية (Hero)',
      featureInstagram: 'عرض في قسم إنستغرام',
      publishButton: 'نشر في الموقع',
      publishing: 'جاري النشر...',
      existingTitle: 'الكيكات المنشورة حالياً',
      emptyList: 'لا توجد صور مضافة بعد. ارفع أول صورة أعلاه لتظهر مباشرة للزوار.',
      replacePhoto: 'تغيير الصورة',
      saveChanges: 'حفظ التعديلات',
      deleteButton: 'حذف',
      confirmDelete: 'تأكيد الحذف؟',
      savedMessage: 'تم حفظ التغييرات وتحديث الموقع مباشرة.',
    },
    categories: {
      heading: 'إدارة الفئات',
      subheading: 'أضف فئات جديدة مثل Wedding Cakes أو Custom Cakes أو عدّل الفئات الحالية.',
      addTitle: 'إضافة فئة جديدة',
      labelFr: 'اسم الفئة (فرنسية)',
      labelAr: 'اسم الفئة (عربية)',
      labelEn: 'اسم الفئة (إنجليزية)',
      descFr: 'وصف الفئة (فرنسية)',
      descAr: 'وصف الفئة (عربية)',
      descEn: 'وصف الفئة (إنجليزية)',
      createButton: 'إضافة الفئة',
      existingTitle: 'الفئات الحالية',
      saveButton: 'حفظ',
      deleteButton: 'حذف',
      savedMessage: 'تم تحديث الفئات بنجاح.',
    },
    content: {
      heading: 'نصوص الموقع ومعلومات التواصل',
      subheading: 'أي تعديل هنا يُحفظ في قاعدة البيانات ويظهر فوراً لجميع زوار الموقع.',
      brandLogoTitle: 'الشعار الرسمي (Logo)',
      uploadLogo: 'رفع شعار جديد',
      removeLogo: 'إزالة الشعار',
      contactTitle: 'الهاتف، واتساب وإنستغرام',
      phoneLabel: 'رقم الهاتف المعروض',
      whatsappDigitsLabel: 'رقم واتساب (أرقام دولية بدون +)',
      instagramUrlLabel: 'رابط حساب إنستغرام',
      instagramHandleLabel: 'اسم الحساب (@)',
      locationFrLabel: 'الموقع (فرنسية)',
      locationArLabel: 'الموقع (عربية)',
      locationEnLabel: 'الموقع (إنجليزية)',
      textsTitle: 'نصوص الصفحات والأقسام',
      heroFr: 'العنوان الرئيسي (فرنسية)',
      heroAr: 'العنوان الرئيسي (عربية)',
      heroEn: 'العنوان الرئيسي (إنجليزية)',
      heroDescFr: 'وصف الواجهة الرئيسية (فرنسية)',
      heroDescAr: 'وصف الواجهة الرئيسية (عربية)',
      heroDescEn: 'وصف الواجهة الرئيسية (إنجليزية)',
      customTitleFr: 'عنوان التصميم المخصص (فرنسية)',
      customTitleAr: 'عنوان التصميم المخصص (عربية)',
      customIntroFr: 'مقدمة التصميم المخصص (فرنسية)',
      customIntroAr: 'مقدمة التصميم المخصص (عربية)',
      customNoteFr: 'ملاحظة التوفر (فرنسية)',
      customNoteAr: 'ملاحظة التوفر (عربية)',
      orderNoticeFr: 'تنبيه الطلب المسبق 5-7 أيام (فرنسية)',
      orderNoticeAr: 'تنبيه الطلب المسبق 5-7 أيام (عربية)',
      aboutBodyFr: 'نص من نحن (فرنسية)',
      aboutBodyAr: 'نص من نحن (عربية)',
      instagramTitleFr: 'عنوان قسم إنستغرام (فرنسية)',
      instagramTitleAr: 'عنوان قسم إنستغرام (عربية)',
      footerReminderFr: 'تذكير الفوتر (فرنسية)',
      footerReminderAr: 'تذكير الفوتر (عربية)',
      saveAllButton: 'حفظ جميع التعديلات',
      saving: 'جاري الحفظ...',
      savedMessage: 'تم حفظ إعدادات ونصوص الموقع في قاعدة البيانات.',
    },
    security: {
      heading: 'أمان لوحة الإدارة',
      subheading: 'تغيير كلمة مرور الدخول إلى لوحة التحكم.',
      envManagedNotice:
        'كلمة المرور مُدارة حالياً عبر متغير البيئة ADMIN_PASSWORD في إعدادات المشروع.',
      currentPassword: 'كلمة المرور الحالية',
      newPassword: 'كلمة المرور الجديدة',
      confirmNewPassword: 'تأكيد كلمة المرور الجديدة',
      updatePasswordButton: 'تحديث كلمة المرور',
      passwordUpdated: 'تم تحديث كلمة المرور بنجاح.',
    },
  },
  fr: {
    dir: 'ltr',
    brandSub: 'Administration Sweet Atelier Agadir',
    backToSite: 'Retour au site',
    login: {
      title: 'Connexion Administration',
      subtitle: 'Espace réservé à la gestion des créations, catégories et textes du site.',
      setupTitle: 'Configuration initiale du mot de passe',
      setupSubtitle:
        'Définissez votre mot de passe administrateur. Il sera chiffré et enregistré côté serveur.',
      passwordLabel: 'Mot de passe',
      confirmPasswordLabel: 'Confirmer le mot de passe',
      passwordPlaceholder: 'Entrez le mot de passe',
      submitLogin: 'Accéder au tableau de bord',
      submitSetup: 'Enregistrer et ouvrir',
      signingIn: 'Vérification...',
      mismatchError: 'Les mots de passe ne correspondent pas.',
      setupHint:
        'Vous pouvez définir votre mot de passe initial (par ex. 2026!) et le modifier ensuite.',
    },
    header: {
      viewStorefront: 'Voir le site',
      logout: 'Déconnexion',
    },
    tabs: {
      cakes: 'Gâteaux & Photos',
      categories: 'Catégories',
      content: 'Textes & Contact',
      security: 'Sécurité',
    },
    cakes: {
      heading: 'Gestion des Gâteaux & Photographies',
      subheading:
        'Importez vos vraies photographies, prévisualisez avant publication et modifiez les titres et descriptions.',
      addNewTitle: 'Ajouter un nouveau gâteau',
      selectPhoto: 'Choisir une image',
      previewLabel: 'Aperçu avant publication',
      noPreview: 'Sélectionnez une vraie photo pour afficher l’aperçu',
      categoryLabel: 'Catégorie',
      titleFr: 'Titre (FR)',
      titleAr: 'Titre (AR)',
      titleEn: 'Titre (EN)',
      descFr: 'Description (FR)',
      descAr: 'Description (AR)',
      descEn: 'Description (EN)',
      featureHero: 'Mettre en avant (Accueil)',
      featureInstagram: 'Afficher dans Instagram',
      publishButton: 'Publier sur le site',
      publishing: 'Publication...',
      existingTitle: 'Créations publiées',
      emptyList: 'Aucune photo publiée pour le moment. Importez votre première création ci-dessus.',
      replacePhoto: 'Changer la photo',
      saveChanges: 'Enregistrer',
      deleteButton: 'Supprimer',
      confirmDelete: 'Confirmer ?',
      savedMessage: 'Modifications enregistrées et publiées en direct.',
    },
    categories: {
      heading: 'Gestion des Catégories',
      subheading: 'Ajoutez de nouvelles catégories (Wedding Cakes, Custom Cakes...) ou modifiez les existantes.',
      addTitle: 'Nouvelle catégorie',
      labelFr: 'Nom (FR)',
      labelAr: 'Nom (AR)',
      labelEn: 'Nom (EN)',
      descFr: 'Description (FR)',
      descAr: 'Description (AR)',
      descEn: 'Description (EN)',
      createButton: 'Ajouter la catégorie',
      existingTitle: 'Catégories existantes',
      saveButton: 'Enregistrer',
      deleteButton: 'Supprimer',
      savedMessage: 'Catégories mises à jour.',
    },
    content: {
      heading: 'Textes du Site & Coordonnées',
      subheading: 'Chaque modification est enregistrée en base de données et visible immédiatement.',
      brandLogoTitle: 'Logo officiel',
      uploadLogo: 'Importer un logo',
      removeLogo: 'Supprimer le logo',
      contactTitle: 'Téléphone, WhatsApp & Instagram',
      phoneLabel: 'Numéro affiché',
      whatsappDigitsLabel: 'Numéro WhatsApp (chiffres sans +)',
      instagramUrlLabel: 'Lien Instagram',
      instagramHandleLabel: 'Nom du compte (@)',
      locationFrLabel: 'Localisation (FR)',
      locationArLabel: 'Localisation (AR)',
      locationEnLabel: 'Localisation (EN)',
      textsTitle: 'Textes des sections',
      heroFr: 'Titre Accueil (FR)',
      heroAr: 'Titre Accueil (AR)',
      heroEn: 'Titre Accueil (EN)',
      heroDescFr: 'Description Accueil (FR)',
      heroDescAr: 'Description Accueil (AR)',
      heroDescEn: 'Description Accueil (EN)',
      customTitleFr: 'Titre Sur-Mesure (FR)',
      customTitleAr: 'Titre Sur-Mesure (AR)',
      customIntroFr: 'Texte Sur-Mesure (FR)',
      customIntroAr: 'Texte Sur-Mesure (AR)',
      customNoteFr: 'Note disponibilité (FR)',
      customNoteAr: 'Note disponibilité (AR)',
      orderNoticeFr: 'Rappel 5 à 7 jours (FR)',
      orderNoticeAr: 'Rappel 5 à 7 jours (AR)',
      aboutBodyFr: 'Texte À Propos (FR)',
      aboutBodyAr: 'Texte À Propos (AR)',
      instagramTitleFr: 'Titre Instagram (FR)',
      instagramTitleAr: 'Titre Instagram (AR)',
      footerReminderFr: 'Rappel Pied de page (FR)',
      footerReminderAr: 'Rappel Pied de page (AR)',
      saveAllButton: 'Enregistrer tout',
      saving: 'Enregistrement...',
      savedMessage: 'Paramètres et textes sauvegardés.',
    },
    security: {
      heading: 'Sécurité de l’administration',
      subheading: 'Modifier le mot de passe d’accès au tableau de bord.',
      envManagedNotice:
        'Le mot de passe est actuellement géré via la variable serveur ADMIN_PASSWORD.',
      currentPassword: 'Mot de passe actuel',
      newPassword: 'Nouveau mot de passe',
      confirmNewPassword: 'Confirmer le nouveau mot de passe',
      updatePasswordButton: 'Mettre à jour',
      passwordUpdated: 'Mot de passe mis à jour.',
    },
  },
};
