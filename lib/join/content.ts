export type Lang = "en" | "fr";
type L = { en: string; fr: string };
export type Opt = { key: string; label: L; hint?: L };

export const AGE_RANGES: Opt[] = [
  { key: "18-24", label: { en: "18–24 years", fr: "18–24 ans" } },
  { key: "25-34", label: { en: "25–34 years", fr: "25–34 ans" } },
  { key: "35-44", label: { en: "35–44 years", fr: "35–44 ans" } },
  { key: "45-54", label: { en: "45–54 years", fr: "45–54 ans" } },
  { key: "55+", label: { en: "55 years and above", fr: "55 ans et plus" } },
  { key: "na", label: { en: "Prefer not to say", fr: "Je préfère ne pas répondre" } },
];

export const SEASONS: Opt[] = [
  { key: "student", label: { en: "Student", fr: "Étudiante" } },
  { key: "employed", label: { en: "Employed professional", fr: "Salariée / professionnelle" } },
  { key: "entrepreneur", label: { en: "Entrepreneur / Business owner", fr: "Entrepreneure / Chef d’entreprise" } },
  { key: "freelancer", label: { en: "Self-employed / Freelancer", fr: "Indépendante / Freelance" } },
  { key: "seeking", label: { en: "Seeking employment", fr: "En recherche d’emploi" } },
  { key: "transition", label: { en: "Career transition", fr: "En reconversion professionnelle" } },
  { key: "homemaker", label: { en: "Full-time homemaker", fr: "Femme au foyer" } },
  { key: "other", label: { en: "Other", fr: "Autre" } },
];

export const INTERESTS: Opt[] = [
  {
    key: "identity",
    label: { en: "Identity", fr: "Identité" },
    hint: { en: "Self-awareness, confidence, purpose and personal values.", fr: "Connaissance de soi, confiance, vision et valeurs personnelles." },
  },
  {
    key: "capability",
    label: { en: "Capability", fr: "Compétence" },
    hint: { en: "Skills development, intellectual growth, competence and mastery.", fr: "Développement des compétences, croissance intellectuelle et maîtrise." },
  },
  {
    key: "income",
    label: { en: "Income", fr: "Revenus" },
    hint: { en: "Financial literacy, entrepreneurship, income generation and wealth creation.", fr: "Éducation financière, entrepreneuriat, génération de revenus et création de richesse." },
  },
  {
    key: "leadership",
    label: { en: "Leadership", fr: "Leadership" },
    hint: { en: "Influence, decision-making, communication and leadership development.", fr: "Influence, prise de décision, communication et développement du leadership." },
  },
];

export const ENGAGEMENT: Opt[] = [
  { key: "articles", label: { en: "Weekly articles and personal growth resources", fr: "Articles hebdomadaires et ressources de développement personnel" } },
  { key: "mentorship", label: { en: "Mentorship and coaching", fr: "Mentorat et coaching" } },
  { key: "masterclasses", label: { en: "Masterclasses and training programmes", fr: "Masterclasses et programmes de formation" } },
  { key: "events", label: { en: "Conferences and networking events", fr: "Conférences et événements de réseautage" } },
  { key: "volunteering", label: { en: "Volunteering and community service", fr: "Bénévolat et service communautaire" } },
  { key: "business", label: { en: "Business and professional opportunities", fr: "Opportunités professionnelles et d’affaires" } },
  { key: "connecting", label: { en: "Connecting with other intentional women", fr: "Rencontrer d’autres femmes intentionnelles" } },
];

export const LANGUAGES: Opt[] = [
  { key: "en", label: { en: "English", fr: "Anglais" } },
  { key: "fr", label: { en: "French", fr: "Français" } },
  { key: "both", label: { en: "Both", fr: "Les deux" } },
];

export const SOURCES: Opt[] = [
  { key: "facebook", label: { en: "Facebook", fr: "Facebook" } },
  { key: "instagram", label: { en: "Instagram", fr: "Instagram" } },
  { key: "tiktok", label: { en: "TikTok", fr: "TikTok" } },
  { key: "youtube", label: { en: "YouTube", fr: "YouTube" } },
  { key: "whatsapp", label: { en: "WhatsApp", fr: "WhatsApp" } },
  { key: "linkedin", label: { en: "LinkedIn", fr: "LinkedIn" } },
  { key: "referral", label: { en: "Friend or personal referral", fr: "Une amie ou une recommandation" } },
  { key: "event", label: { en: "IWOMAN event or programme", fr: "Un événement ou programme IWOMAN" } },
  { key: "google", label: { en: "Google / Website", fr: "Google / Site web" } },
  { key: "other", label: { en: "Other", fr: "Autre" } },
];

export const KEYS = {
  age: AGE_RANGES.map((o) => o.key),
  season: SEASONS.map((o) => o.key),
  interests: INTERESTS.map((o) => o.key),
  engagement: ENGAGEMENT.map((o) => o.key),
  language: LANGUAGES.map((o) => o.key),
  source: SOURCES.map((o) => o.key),
};

/** English label for a stored key (used in emails and exports). */
export function enLabel(list: Opt[], key?: string | null) {
  return list.find((o) => o.key === key)?.label.en ?? key ?? "";
}

export const T = {
  en: {
    eyebrow: "Membership is free",
    title: "Become an Intentional Woman",
    intro1:
      "Join a growing community of women committed to developing their identity, strengthening their capabilities, increasing their earning potential and leading with influence.",
    intro2:
      "Gain access to practical growth resources, mentorship opportunities, learning experiences, meaningful connections and exclusive community updates.",
    steps: ["About you", "Your growth", "Stay connected"],
    stageOf: (n: number) => `Step ${n} of 3`,
    required: "* Required",
    back: "Back",
    next: "Continue",
    submit: "Become an Intentional Woman",
    submitting: "Joining…",
    firstName: "First name",
    lastName: "Last name",
    email: "Email address",
    whatsapp: "WhatsApp number",
    optional: "optional",
    country: "Country of residence",
    countrySearch: "Search country…",
    noMatch: "No match",
    city: "City of residence",
    age: "Age range",
    season: "Which best describes your current professional season?",
    chooseOne: "Select one",
    interests: "Which areas of your life are you intentional about developing?",
    chooseMany: "Select all that apply",
    engagement: "How would you like to engage with the Intentional Woman Community?",
    language: "What is your preferred language?",
    source: "How did you hear about Intentional Woman?",
    select: "Select…",
    consentEmail:
      "I agree to receive emails, growth resources, newsletters and programme updates from Intentional Woman.",
    consentWhatsapp:
      "I agree to receive community updates and communications from Intentional Woman via WhatsApp. (Optional)",
    privacyPre: "Your personal information will be handled in accordance with our",
    privacyLink: "Privacy Policy",
    privacyPost: ". You may unsubscribe from our communications at any time.",
    errRequired: "Please complete the required fields.",
    errEmail: "Please enter a valid email address.",
    errInterests: "Please choose at least one area.",
    errConsent: "Please agree to receive emails to join the community.",
    errDuplicate: "You are already part of the community. Check your inbox for your welcome message.",
    errGeneric: "Something went wrong. Please try again.",
    errNetwork: "Could not reach the server. Please check your connection and try again.",
    doneTitle: "Welcome, Intentional Woman!",
    done1:
      "You are now part of a community committed to intentional growth, meaningful impact and purposeful living.",
    done2:
      "Check your inbox for a special welcome message from our founder and discover how to begin your journey with us.",
    motto: "Live intentionally. Love intentionally. Lead gracefully.",
    home: "Back to home",
  },
  fr: {
    eyebrow: "L’adhésion est gratuite",
    title: "Devenez une Femme Intentionnelle",
    intro1:
      "Rejoignez une communauté grandissante de femmes engagées à développer leur identité, renforcer leurs compétences, accroître leur potentiel de revenus et diriger avec influence.",
    intro2:
      "Accédez à des ressources de croissance pratiques, des opportunités de mentorat, des expériences d’apprentissage, des rencontres enrichissantes et des nouvelles exclusives de la communauté.",
    steps: ["Vous", "Votre croissance", "Restons en lien"],
    stageOf: (n: number) => `Étape ${n} sur 3`,
    required: "* Obligatoire",
    back: "Retour",
    next: "Continuer",
    submit: "Devenir une Femme Intentionnelle",
    submitting: "Inscription…",
    firstName: "Prénom",
    lastName: "Nom",
    email: "Adresse e-mail",
    whatsapp: "Numéro WhatsApp",
    optional: "facultatif",
    country: "Pays de résidence",
    countrySearch: "Rechercher un pays…",
    noMatch: "Aucun résultat",
    city: "Ville de résidence",
    age: "Tranche d’âge",
    season: "Quelle phrase décrit le mieux votre situation professionnelle actuelle ?",
    chooseOne: "Choisissez une réponse",
    interests: "Dans quels domaines de votre vie souhaitez-vous vous développer intentionnellement ?",
    chooseMany: "Sélectionnez tout ce qui s’applique",
    engagement: "Comment souhaitez-vous participer à la communauté Intentional Woman ?",
    language: "Quelle est votre langue préférée ?",
    source: "Comment avez-vous connu Intentional Woman ?",
    select: "Choisir…",
    consentEmail:
      "J’accepte de recevoir des e-mails, ressources de croissance, newsletters et informations sur les programmes d’Intentional Woman.",
    consentWhatsapp:
      "J’accepte de recevoir les actualités et communications de la communauté Intentional Woman via WhatsApp. (Facultatif)",
    privacyPre: "Vos informations personnelles seront traitées conformément à notre",
    privacyLink: "Politique de confidentialité",
    privacyPost: ". Vous pouvez vous désinscrire de nos communications à tout moment.",
    errRequired: "Veuillez remplir les champs obligatoires.",
    errEmail: "Veuillez saisir une adresse e-mail valide.",
    errInterests: "Veuillez choisir au moins un domaine.",
    errConsent: "Veuillez accepter de recevoir des e-mails pour rejoindre la communauté.",
    errDuplicate: "Vous faites déjà partie de la communauté. Consultez votre boîte de réception pour votre message de bienvenue.",
    errGeneric: "Une erreur est survenue. Veuillez réessayer.",
    errNetwork: "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.",
    doneTitle: "Bienvenue, Femme Intentionnelle !",
    done1:
      "Vous faites désormais partie d’une communauté engagée pour une croissance intentionnelle, un impact durable et une vie pleine de sens.",
    done2:
      "Consultez votre boîte de réception : un message de bienvenue de notre fondatrice vous attend, ainsi que les premiers pas de votre parcours avec nous.",
    motto: "Vivre intentionnellement. Aimer intentionnellement. Diriger avec grâce.",
    home: "Retour à l’accueil",
  },
} as const;
