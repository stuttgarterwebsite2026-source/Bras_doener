/* =====================================================================
   BRA'S – Übersetzungen / Translations (DE = Standard, EN)
   ---------------------------------------------------------------------
   Alle UI-Texte liegen hier zentral. data-i18n="key" im HTML wird per
   JS gefüllt. Öffnungszeiten und Rechtstexte ebenfalls hier.
   ===================================================================== */

const TRANSLATIONS = {
  de: {
    "meta.title": "BRA'S – Döner, Pizza & mehr in Böblingen",
    "meta.description":
      "BRA'S Imbiss · Restaurant · Bar in Böblingen. Frischer Döner, Pizza, Pide & mehr – zum Mitnehmen oder liefern lassen.",

    "nav.home": "Start",
    "nav.menu": "Menü",
    "nav.hours": "Öffnungszeiten",
    "nav.contact": "Kontakt",
    "nav.menuAria": "Hauptnavigation",
    "nav.openMenu": "Menü öffnen",
    "nav.closeMenu": "Menü schließen",

    "badge.takeaway": "Zum Mitnehmen",
    "badge.delivery": "Liefern lassen",

    "hero.eyebrow": "Imbiss · Restaurant · Bar",
    "hero.title": "Echter Genuss vom Spieß.",
    "hero.subtitle":
      "Frischer Döner, knusprige Pide, Pizza aus dem Ofen & mehr – mitten in Böblingen. Zum Mitnehmen oder bequem liefern lassen.",
    "hero.cta.call": "Anrufen & Bestellen",
    "hero.cta.route": "Route planen",
    "hero.scroll": "Zur Karte",

    "menu.eyebrow": "Unsere Karte",
    "menu.title": "Speisekarte",
    "menu.subtitle":
      "Alle Preise in Euro inkl. MwSt. Für Allergene & Zusatzstoffe sprich uns gerne an.",
    "menu.allergenNote":
      "Hinweis: Bei Fragen zu Allergenen und Zusatzstoffen beraten wir dich gerne telefonisch oder vor Ort.",
    "menu.checkNote": "bitte prüfen",

    "hours.eyebrow": "Wann wir für dich da sind",
    "hours.title": "Öffnungszeiten",
    "hours.open": "Jetzt geöffnet",
    "hours.closed": "Geschlossen",
    "hours.today": "Heute",
    "hours.24h": "24 Stunden geöffnet",
    "hours.note":
      "Am Wochenende durchgehend für dich da. In der Woche bis spät in die Nacht.",

    "days.0": "Sonntag",
    "days.1": "Montag",
    "days.2": "Dienstag",
    "days.3": "Mittwoch",
    "days.4": "Donnerstag",
    "days.5": "Freitag",
    "days.6": "Samstag",

    "contact.eyebrow": "Besuch uns",
    "contact.title": "Standort & Kontakt",
    "contact.addressLabel": "Adresse",
    "contact.phoneLabel": "Telefon",
    "contact.hoursLabel": "Öffnungszeiten",
    "contact.call": "Anrufen",
    "contact.whatsapp": "WhatsApp",
    "contact.route": "Route mit Google Maps",
    "contact.mapTitle": "Standort von BRA'S auf Google Maps",

    "footer.tagline": "Imbiss · Restaurant · Bar in Böblingen.",
    "footer.quick": "Schnellzugriff",
    "footer.legal": "Rechtliches",
    "footer.contact": "Kontakt",
    "footer.hours": "Öffnungszeiten",
    "footer.imprint": "Impressum",
    "footer.privacy": "Datenschutz",
    "footer.rights": "Alle Rechte vorbehalten.",
    "footer.madeNote": "Vorschau-Website · Inhalte können vom Kunden angepasst werden.",

    "cookie.text":
      "Wir verwenden nur technisch notwendige Speicherung (z. B. für deine Sprachwahl). Mit „Akzeptieren“ stimmst du der Nutzung optionaler Komfort-Funktionen zu.",
    "cookie.accept": "Akzeptieren",
    "cookie.decline": "Ablehnen",
    "cookie.privacyLink": "Mehr im Datenschutz",

    "modal.close": "Schließen",

    "imprint.title": "Impressum",
    "imprint.body": `
      <p>Angaben gemäß § 5 TMG</p>
      <p>
        <strong>[VOLLSTÄNDIGER NAME / FIRMA]</strong><br>
        Talstraße 18<br>
        71032 Böblingen<br>
        Deutschland
      </p>
      <h3>Vertreten durch</h3>
      <p>[INHABER]</p>
      <h3>Kontakt</h3>
      <p>
        Telefon: <a href="tel:+4970314299956">07031 4299956</a><br>
        E-Mail: [E-MAIL-ADRESSE]
      </p>
      <h3>Umsatzsteuer-ID</h3>
      <p>
        Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:<br>
        [USt-IdNr. – falls vorhanden]
      </p>
      <h3>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h3>
      <p>[INHABER]<br>Talstraße 18, 71032 Böblingen</p>
      <h3>Streitschlichtung</h3>
      <p>
        Die Europäische Kommission stellt eine Plattform zur
        Online-Streitbeilegung (OS) bereit:
        <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener">
          https://ec.europa.eu/consumers/odr/</a>.<br>
        Wir sind nicht verpflichtet und nicht bereit, an einem
        Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle
        teilzunehmen.
      </p>
      <p class="legal-hint">Hinweis: Bitte ergänze die mit [ ] markierten Pflichtangaben.</p>
    `,

    "privacy.title": "Datenschutzerklärung",
    "privacy.body": `
      <h3>1. Datenschutz auf einen Blick</h3>
      <p>
        Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit
        deinen personenbezogenen Daten passiert, wenn du diese Website besuchst.
        Personenbezogene Daten sind alle Daten, mit denen du persönlich
        identifiziert werden kannst.
      </p>
      <h3>2. Verantwortliche Stelle</h3>
      <p>
        Verantwortlich für die Datenverarbeitung auf dieser Website ist:<br>
        <strong>[VERANTWORTLICHER / FIRMA]</strong><br>
        Talstraße 18, 71032 Böblingen<br>
        Telefon: <a href="tel:+4970314299956">07031 4299956</a><br>
        E-Mail: [E-MAIL-ADRESSE]
      </p>
      <h3>3. Hosting</h3>
      <p>
        Diese Website wird bei einem externen Dienstleister gehostet (Hoster).
        Die auf dieser Website erfassten technischen Daten werden auf den Servern
        des Hosters gespeichert. Bitte ergänze hier die Angaben deines Hosters:
        [HOSTING-ANBIETER].
      </p>
      <h3>4. Speicherung im Browser (localStorage)</h3>
      <p>
        Diese Website speichert deine Sprachauswahl und deine Cookie-Einstellung
        lokal in deinem Browser (localStorage). Diese Daten werden nicht an uns
        oder Dritte übertragen und dienen ausschließlich der Komfortfunktion.
      </p>
      <h3>5. Google Maps</h3>
      <p>
        Wir binden auf der Kontaktseite Kartenmaterial des Dienstes Google Maps
        (Anbieter: Google Ireland Limited) ein. Beim Aufruf werden ggf. deine
        IP-Adresse und weitere Daten an Google übermittelt. Mehr Informationen
        findest du in der Datenschutzerklärung von Google:
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          https://policies.google.com/privacy</a>.
      </p>
      <h3>6. Deine Rechte</h3>
      <p>
        Du hast jederzeit das Recht auf Auskunft, Berichtigung, Löschung oder
        Einschränkung der Verarbeitung deiner gespeicherten Daten, ein
        Widerspruchsrecht sowie ein Beschwerderecht bei der zuständigen
        Aufsichtsbehörde.
      </p>
      <p class="legal-hint">
        Hinweis: Dies ist ein DSGVO-orientierter Standardtext. Bitte ergänze die
        markierten Platzhalter und lass ihn vor Veröffentlichung rechtlich prüfen.
      </p>
    `,
  },

  en: {
    "meta.title": "BRA'S – Döner, Pizza & more in Böblingen",
    "meta.description":
      "BRA'S snack bar · restaurant · bar in Böblingen. Fresh döner, pizza, pide & more – takeaway or delivery.",

    "nav.home": "Home",
    "nav.menu": "Menu",
    "nav.hours": "Opening hours",
    "nav.contact": "Contact",
    "nav.menuAria": "Main navigation",
    "nav.openMenu": "Open menu",
    "nav.closeMenu": "Close menu",

    "badge.takeaway": "Takeaway",
    "badge.delivery": "Delivery",

    "hero.eyebrow": "Snack bar · Restaurant · Bar",
    "hero.title": "Real flavour, straight from the spit.",
    "hero.subtitle":
      "Fresh döner, crispy pide, oven-baked pizza & more – right in the heart of Böblingen. Takeaway or convenient delivery.",
    "hero.cta.call": "Call & order",
    "hero.cta.route": "Get directions",
    "hero.scroll": "See the menu",

    "menu.eyebrow": "Our menu",
    "menu.title": "Menu",
    "menu.subtitle":
      "All prices in euro incl. VAT. For allergens & additives, just ask us.",
    "menu.allergenNote":
      "Note: For questions about allergens and additives, we are happy to advise you by phone or on site.",
    "menu.checkNote": "please verify",

    "hours.eyebrow": "When we're here for you",
    "hours.title": "Opening hours",
    "hours.open": "Open now",
    "hours.closed": "Closed",
    "hours.today": "Today",
    "hours.24h": "Open 24 hours",
    "hours.note":
      "Open around the clock on weekends. Late into the night during the week.",

    "days.0": "Sunday",
    "days.1": "Monday",
    "days.2": "Tuesday",
    "days.3": "Wednesday",
    "days.4": "Thursday",
    "days.5": "Friday",
    "days.6": "Saturday",

    "contact.eyebrow": "Visit us",
    "contact.title": "Location & contact",
    "contact.addressLabel": "Address",
    "contact.phoneLabel": "Phone",
    "contact.hoursLabel": "Opening hours",
    "contact.call": "Call",
    "contact.whatsapp": "WhatsApp",
    "contact.route": "Directions via Google Maps",
    "contact.mapTitle": "Location of BRA'S on Google Maps",

    "footer.tagline": "Snack bar · Restaurant · Bar in Böblingen.",
    "footer.quick": "Quick links",
    "footer.legal": "Legal",
    "footer.contact": "Contact",
    "footer.hours": "Opening hours",
    "footer.imprint": "Imprint",
    "footer.privacy": "Privacy",
    "footer.rights": "All rights reserved.",
    "footer.madeNote": "Preview website · Content can be adjusted by the client.",

    "cookie.text":
      "We only use technically necessary storage (e.g. for your language choice). By clicking “Accept” you agree to the use of optional comfort features.",
    "cookie.accept": "Accept",
    "cookie.decline": "Decline",
    "cookie.privacyLink": "More in privacy policy",

    "modal.close": "Close",

    "imprint.title": "Imprint",
    "imprint.body": `
      <p>Information according to § 5 TMG (German Telemedia Act)</p>
      <p>
        <strong>[FULL NAME / COMPANY]</strong><br>
        Talstraße 18<br>
        71032 Böblingen<br>
        Germany
      </p>
      <h3>Represented by</h3>
      <p>[OWNER]</p>
      <h3>Contact</h3>
      <p>
        Phone: <a href="tel:+4970314299956">+49 7031 4299956</a><br>
        E-mail: [E-MAIL ADDRESS]
      </p>
      <h3>VAT ID</h3>
      <p>
        VAT identification number according to § 27 a German VAT Act:<br>
        [VAT ID – if applicable]
      </p>
      <h3>Responsible for content according to § 18 (2) MStV</h3>
      <p>[OWNER]<br>Talstraße 18, 71032 Böblingen</p>
      <h3>Dispute resolution</h3>
      <p>
        The European Commission provides a platform for online dispute
        resolution (ODR):
        <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener">
          https://ec.europa.eu/consumers/odr/</a>.<br>
        We are not obliged or willing to participate in dispute resolution
        proceedings before a consumer arbitration board.
      </p>
      <p class="legal-hint">Note: Please complete the mandatory details marked with [ ].</p>
    `,

    "privacy.title": "Privacy policy",
    "privacy.body": `
      <h3>1. Privacy at a glance</h3>
      <p>
        The following notes provide a simple overview of what happens to your
        personal data when you visit this website. Personal data is any data
        that can be used to identify you personally.
      </p>
      <h3>2. Responsible party</h3>
      <p>
        Responsible for data processing on this website is:<br>
        <strong>[RESPONSIBLE PARTY / COMPANY]</strong><br>
        Talstraße 18, 71032 Böblingen<br>
        Phone: <a href="tel:+4970314299956">+49 7031 4299956</a><br>
        E-mail: [E-MAIL ADDRESS]
      </p>
      <h3>3. Hosting</h3>
      <p>
        This website is hosted by an external service provider (host). The
        technical data collected on this website is stored on the host's servers.
        Please add your host's details here: [HOSTING PROVIDER].
      </p>
      <h3>4. Browser storage (localStorage)</h3>
      <p>
        This website stores your language selection and your cookie preference
        locally in your browser (localStorage). This data is not transmitted to
        us or third parties and serves comfort functions only.
      </p>
      <h3>5. Google Maps</h3>
      <p>
        On the contact section we embed map material from Google Maps (provider:
        Google Ireland Limited). When loading, your IP address and other data may
        be transmitted to Google. For more information, see Google's privacy
        policy:
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">
          https://policies.google.com/privacy</a>.
      </p>
      <h3>6. Your rights</h3>
      <p>
        You have the right at any time to information, correction, deletion or
        restriction of the processing of your stored data, a right to object as
        well as a right to lodge a complaint with the competent supervisory
        authority.
      </p>
      <p class="legal-hint">
        Note: This is a GDPR-oriented standard text. Please complete the marked
        placeholders and have it legally reviewed before publication.
      </p>
    `,
  },
};

// Öffnungszeiten als Datenmodell (Minuten ab Mitternacht).
// close > 1440 = über Mitternacht hinaus geöffnet. type:"24h" = durchgehend.
// Wochentag-Index: 0 = Sonntag ... 6 = Samstag (wie JS Date.getDay()).
const OPENING_HOURS = {
  1: { open: 600, close: 1560, label: { de: "10:00 – 02:00", en: "10:00 – 02:00" } }, // Mo 10–02
  2: { open: 600, close: 1560, label: { de: "10:00 – 02:00", en: "10:00 – 02:00" } }, // Di
  3: { open: 600, close: 1560, label: { de: "10:00 – 02:00", en: "10:00 – 02:00" } }, // Mi
  4: { open: 600, close: 1560, label: { de: "10:00 – 02:00", en: "10:00 – 02:00" } }, // Do
  5: { open: 600, close: 1440, label: { de: "10:00 – 00:00", en: "10:00 – 00:00" } }, // Fr 10–24
  6: { type: "24h" }, // Samstag durchgehend
  0: { type: "24h" }, // Sonntag durchgehend
};

if (typeof window !== "undefined") {
  window.TRANSLATIONS = TRANSLATIONS;
  window.OPENING_HOURS = OPENING_HOURS;
}
