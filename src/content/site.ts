/**
 * ALLE teksten van de website staan in dit bestand (Vlaams Nederlands).
 * Alles tussen [PLACEHOLDER] moet nog door echte gegevens vervangen worden.
 */

export const site = {
  name: 'Industrial Growth Systems',
  productName: 'Rental Lead & Quote Assistant',
  lang: 'nl-BE',
  title: 'Rental Lead & Quote Assistant — offertes en huuraanvragen voor verhuurders van hoogwerkers',
  description:
    'Hou al uw huuraanvragen en offertes op één plek, met duidelijke opvolging. Voor verhuurders van hoogwerkers en machines in België. Vraag een demo aan.',
};

export const nav = {
  ariaLabel: 'Hoofdmenu',
  menuOpen: 'Menu openen',
  menuClose: 'Menu sluiten',
  skip: 'Ga naar de inhoud',
  items: [
    { label: 'Probleem', href: '#probleem' },
    { label: 'Oplossing', href: '#oplossing' },
    { label: 'Zo werkt het', href: '#zo-werkt-het' },
    { label: 'Functies', href: '#functies' },
  ],
  cta: { label: 'Demo aanvragen', href: '#demo' },
};

export const hero = {
  eyebrow: 'Voor verhuurders van hoogwerkers en machines',
  title: 'Elke huuraanvraag opgevolgd. Elke offerte op tijd de deur uit.',
  lead:
    'Aanvragen komen binnen via mail, telefoon en formulieren. Met de Rental Lead & Quote Assistant houdt u ze op één plek bij, stelt u sneller een offerte op en vergeet u nooit meer een opvolging.',
  primary: { label: 'Demo aanvragen', href: '#demo' },
  secondary: { label: 'Zo werkt het', href: '#zo-werkt-het' },
  note: 'Demoversie van deze website. Geen verbintenis.',
  imageAlt: 'Illustratie van een hoogwerker op een rupsonderstel, getekend met technische lijnen',
};

export const problem = {
  id: 'probleem',
  eyebrow: 'Het probleem',
  title: 'Huuraanvragen glippen tussen de plooien',
  lead:
    'Een verhuurder heeft het druk: machines uitleveren, klanten te woord staan, werven opvolgen. Intussen blijven aanvragen liggen.',
  items: [
    {
      icon: 'inbox',
      title: 'Aanvragen overal verspreid',
      text: 'Een mailtje hier, een telefoontje daar, een formulier ergens anders. Niemand heeft nog het volledige overzicht.',
    },
    {
      icon: 'clock',
      title: 'Offertes duren te lang',
      text: 'Elke huuraanvraag opnieuw uitschrijven kost tijd. Een klant die wacht, vraagt vaak ook bij een andere verhuurder.',
    },
    {
      icon: 'bell-off',
      title: 'Opvolging blijft liggen',
      text: 'Na het versturen van een offerte hoort de klant niets meer. Zonder herinnering verdwijnt de aanvraag in de stapel.',
    },
  ],
};

export const solution = {
  id: 'oplossing',
  eyebrow: 'De oplossing',
  title: 'Eén overzicht van aanvraag tot offerte',
  lead:
    'De Rental Lead & Quote Assistant brengt uw huuraanvragen samen, helpt u een duidelijke offerte opstellen en laat u zien wat er nog opgevolgd moet worden.',
  points: [
    'Alle huuraanvragen van uw klanten op één plek',
    'Offerte opstellen vanuit de gegevens van de aanvraag',
    'Duidelijke status per aanvraag: nieuw, offerte verstuurd, opvolging nodig',
    'Een herinnering voor elke opvolging die nog openstaat',
  ],
  imageAlt: 'Illustratie van een overzichtsbord met aanvragen en een offerte, in technische lijnen',
};

export const how = {
  id: 'zo-werkt-het',
  eyebrow: 'Zo werkt het',
  title: 'In vier stappen van aanvraag naar opvolging',
  steps: [
    {
      title: 'Aanvraag binnenhalen',
      text: 'De huuraanvraag van de klant komt op één plek terecht, met de gegevens die u nodig hebt: type hoogwerker, periode en locatie.',
    },
    {
      title: 'Gegevens controleren',
      text: 'U ziet meteen wat er ontbreekt en kan het aanvullen voor u een offerte maakt.',
    },
    {
      title: 'Offerte opstellen',
      text: 'Uit de aanvraag stelt u een duidelijke offerte op, in uw eigen stijl en met uw eigen voorwaarden.',
    },
    {
      title: 'Opvolging bewaken',
      text: 'Per offerte houdt u bij wanneer er opgevolgd moet worden, zodat geen enkele aanvraag blijft liggen.',
    },
  ],
};

export const features = {
  id: 'functies',
  eyebrow: 'Functies',
  title: 'Wat u straks in handen hebt',
  lead: 'Een eerste versie van wat de assistent kan. Samen met verhuurders bepalen we wat er daarna bijkomt.',
  items: [
    { icon: 'inbox', title: 'Centrale aanvragenlijst', text: 'Alle huuraanvragen overzichtelijk bij elkaar, met de laatste status.' },
    { icon: 'file-text', title: 'Offerte opstellen', text: 'Maak een duidelijke offerte op basis van de aanvraag, zonder alles over te typen.' },
    { icon: 'bell', title: 'Opvolging en herinneringen', text: 'Stel in wanneer u een klant terug wil contacteren en krijg een seintje.' },
    { icon: 'tag', title: 'Statusbeheer', text: 'Zie in één oogopslag welke aanvragen nieuw zijn, welke wachten en welke afgerond zijn.' },
    { icon: 'truck', title: 'Aangepast aan hoogwerkers', text: 'Opgebouwd rond de manier waarop hoogwerkers en machines verhuurd worden.' },
    { icon: 'shield', title: 'Privacy van in het begin', text: 'Hoe gegevens bewaard en beschermd worden, werken we uit en leggen we vast in de definitieve versie.' },
  ],
};

export const demo = {
  id: 'demo',
  eyebrow: 'Demo aanvragen',
  title: 'Vraag een demo aan',
  lead: 'Laat ons weten wie u bent en wat u wil verbeteren. In de definitieve versie nemen wij daarna contact met u op.',
  banner: 'Demoversie — uw gegevens worden niet verzonden of opgeslagen',
  required: 'verplicht',
  optional: 'optioneel',
  fields: {
    company: { label: 'Bedrijfsnaam', autocomplete: 'organization' },
    contact: { label: 'Contactpersoon', autocomplete: 'name' },
    email: { label: 'Zakelijk e-mailadres', autocomplete: 'email', placeholder: 'naam@bedrijf.be' },
    phone: {
      label: 'Telefoonnummer',
      autocomplete: 'tel',
      placeholder: '+32 475 12 34 56',
      hint: 'Belgisch nummer, bijvoorbeeld 0475 12 34 56 of 09 123 45 67.',
    },
    situation: {
      label: 'Hoe verwerkt u huuraanvragen en offertes vandaag?',
      hint: 'Bijvoorbeeld via e-mail, telefoon of een Excel-bestand.',
    },
    goal: {
      label: 'Wat wil u het liefst verbeteren?',
      hint: 'Bijvoorbeeld sneller offertes versturen of beter opvolgen.',
    },
  },
  errors: {
    company: 'Vul de bedrijfsnaam in.',
    contact: 'Vul de naam van de contactpersoon in.',
    emailEmpty: 'Vul uw zakelijke e-mailadres in.',
    emailInvalid: 'Dit e-mailadres lijkt niet te kloppen. Gebruik het formaat naam@bedrijf.be.',
    phoneInvalid: 'Dit telefoonnummer lijkt niet te kloppen. Gebruik een Belgisch nummer, bv. 0475 12 34 56.',
    summary: 'Controleer de gemarkeerde velden.',
  },
  submit: 'Demo aanvragen',
  success: {
    title: 'Bedankt voor uw aanvraag',
    text: 'Dit is een demoversie: er is niets verzonden of opgeslagen. In de definitieve versie nemen wij na uw aanvraag contact met u op.',
    again: 'Formulier opnieuw invullen',
  },
};

export const footer = {
  tagline: 'Rental Lead & Quote Assistant voor verhuurders van hoogwerkers en machines in België.',
  companyBlock: [
    { label: 'Bedrijfsnaam', value: '[PLACEHOLDER: juridische naam]' },
    { label: 'Adres', value: '[PLACEHOLDER: adres]' },
    { label: 'Ondernemingsnummer (KBO)', value: '[PLACEHOLDER: KBO-nummer]' },
    { label: 'Btw-nummer', value: '[PLACEHOLDER: btw-nummer]' },
    { label: 'E-mail', value: '[PLACEHOLDER: e-mailadres]' },
    { label: 'Telefoon', value: '[PLACEHOLDER: telefoonnummer]' },
  ],
  links: [
    { label: 'Privacyverklaring', href: '/privacy' },
    { label: 'Demo aanvragen', href: '/#demo' },
  ],
  copyright: '© [PLACEHOLDER: jaar] Industrial Growth Systems. Alle rechten voorbehouden.',
};

export const privacy = {
  title: 'Privacyverklaring',
  description: 'Voorlopige privacyverklaring (placeholder).',
  warning:
    'PLACEHOLDER — dit is geen geldige privacyverklaring. Laat deze tekst vervangen door een juridisch nagelezen versie vóór de website live gaat.',
  sections: [
    {
      title: 'Wie is verantwoordelijk?',
      text: '[PLACEHOLDER: naam, adres, KBO-nummer en contactgegevens van de verwerkingsverantwoordelijke]',
    },
    {
      title: 'Welke gegevens verwerken wij?',
      text: 'In deze demoversie worden er geen gegevens verzonden of opgeslagen. Het formulier werkt volledig in uw browser. [PLACEHOLDER: aan te vullen zodra het formulier echt gegevens verwerkt]',
    },
    {
      title: 'Cookies en lettertypes',
      text: 'Deze website gebruikt geen cookies voor tracking en laadt geen externe lettertypes. [PLACEHOLDER: controleren voor livegang]',
    },
    {
      title: 'Uw rechten',
      text: '[PLACEHOLDER: rechten volgens de AVG/GDPR en het contactadres om ze uit te oefenen]',
    },
  ],
  back: 'Terug naar de startpagina',
};

export const notFound = {
  title: 'Pagina niet gevonden',
  text: 'Deze pagina bestaat niet (meer). Ga terug naar de startpagina.',
  back: 'Naar de startpagina',
};
