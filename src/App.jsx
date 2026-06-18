import { useEffect, useState } from "react";
import "./index.css";

const DATA = {
  hotel: "Ermou 44 City Hotel",
  whatsapp: "306943799850",
  maps: "https://maps.google.com/?q=Ermou+44+Faliraki+Rhodes",
  taxiRank: "https://maps.app.goo.gl/Z9dn5uJFUz58XJf6A?g_st=ic",

busStop: "https://maps.app.goo.gl/GaYPeENB5DcYrqjU7?g_st=ic",

rhodesBusSchedule:
  "https://www.ktelrodou.gr/kallithea-faliraki4-qr/",

airportBusSchedule:
  "https://www.ktelrodou.gr/airport-qr/",

airportBusStop:
  "https://maps.app.goo.gl/Pm1M2G7PeXDTGwrY7?g_st=ic",
  beachesMap:
    "https://www.google.com/maps/search/Faliraki+Beach,+Kathara+Beach,+Ladiko+Bay,+Anthony+Quinn+Bay/",
  booking: "#",
  wifi: {
    network: "Ermou44",
    password: "ermou2025",
  },
};

const T = {
  en: {
    welcome: "Welcome to",
    subtitle: "Your digital hotel guide",
    checkin: "Check-in Information",
    checkinText:
      "Check-in is available from 15:00. Check-out is until 11:00. Ermou 44 City Hotel does not have a reception desk, so you can go directly to your room using the instructions sent before arrival.",
    entrance: "How to Find the Entrance",
    entranceText:
      "The hotel entrance is not directly visible from Ermou Street. When you arrive, look for the ice cream shop called Pagotomania. Next to it, there is a small road. Follow this road to reach the hotel entrance.",
    wifi: "Wi-Fi",
    copy: "Copy Password",
    copied: "Copied!",
    whatsapp: "WhatsApp Reception",
    maps: "Google Maps",
    late: "Late Check-out Request",
    cleaning: "Extra Cleaning Request",
    hotelInfo: "Hotel Information",
    info1: "All rooms are located on the second floor.",
info2: "You can reach the rooms by stairs or by elevator.",
info3: "Cleaning service is provided every 2 days.",
info4: "Extra cleaning is available upon request for €10 per service.",
    notice: "Important Notice",
    noticeText:
      "Ermou 44 City Hotel is located in the center of Faliraki. Some noise from nearby bars or nightlife venues may be heard during the evening hours.",
    transport: "Transportation",
    taxi: "Taxi Rank",
    taxiText: "The taxi rank is approximately 2 minutes away on foot.",
    bus: "Bus Stop",
    busText: "The nearest bus stop is approximately 3 minutes away on foot.",
    rhodesBus: "Bus to Rhodes Town",
    airportBus: "Bus to Airport",
    faliraki: "Faliraki Guide",
    beaches: "Beaches",
    things: "Things To Do",
    book: "Book Direct",
    bookText: "Book directly with us for the best available rates.",
    installTitle: "Add this guide to your phone",
    installText:
      "For quick access during your stay, add Ermou 44 Guide to your home screen.",
    close: "Got it",
  },
  gr: {
    welcome: "Καλώς ήρθατε στο",
    subtitle: "Ο ψηφιακός οδηγός του ξενοδοχείου",
    checkin: "Πληροφορίες Check-in",
    checkinText:
      "Το check-in είναι διαθέσιμο από τις 15:00. Το check-out είναι έως τις 11:00. Το Ermou 44 City Hotel δεν διαθέτει ρεσεψιόν, οπότε μπορείτε να πάτε απευθείας στο δωμάτιό σας με τις οδηγίες που σας έχουν σταλεί πριν την άφιξη.",
    entrance: "Πώς θα βρείτε την είσοδο",
    entranceText:
      "Η είσοδος του ξενοδοχείου δεν φαίνεται απευθείας από την οδό Ερμού. Όταν φτάσετε, αναζητήστε το παγωτατζίδικο Pagotomania. Δίπλα του υπάρχει ένας μικρός δρόμος. Ακολουθήστε τον για να φτάσετε στην είσοδο του ξενοδοχείου.",
    wifi: "Wi-Fi",
    copy: "Αντιγραφή κωδικού",
    copied: "Αντιγράφηκε!",
    whatsapp: "WhatsApp Reception",
    maps: "Google Maps",
    late: "Αίτημα Late Check-out",
    cleaning: "Αίτημα Extra Cleaning",
    hotelInfo: "Πληροφορίες Ξενοδοχείου",
    info1: "Όλα τα δωμάτια βρίσκονται στον δεύτερο όροφο.",
info2: "Μπορείτε να ανεβείτε είτε από τη σκάλα είτε με το ασανσέρ.",
info3: "Το καθάρισμα γίνεται κάθε 2 ημέρες.",
info4: "Έξτρα καθαρισμός παρέχεται κατόπιν αιτήματος με χρέωση 10€ ανά φορά.",
    notice: "Σημαντική Ενημέρωση",
    noticeText:
      "Το Ermou 44 City Hotel βρίσκεται στο κέντρο του Φαληρακίου. Τις βραδινές ώρες μπορεί να ακούγεται θόρυβος από κοντινά bars ή σημεία διασκέδασης.",
    transport: "Μετακινήσεις",
    taxi: "Πιάτσα Ταξί",
    taxiText: "Η πιάτσα ταξί βρίσκεται περίπου 2 λεπτά με τα πόδια.",
    bus: "Στάση Λεωφορείου",
    busText: "Η κοντινότερη στάση λεωφορείου βρίσκεται περίπου 3 λεπτά με τα πόδια.",
    rhodesBus: "Λεωφορείο για πόλη Ρόδου",
    airportBus: "Λεωφορείο για αεροδρόμιο",
    faliraki: "Οδηγός Φαληρακίου",
    beaches: "Παραλίες",
    things: "Δραστηριότητες",
    book: "Κάντε κράτηση απευθείας",
    bookText: "Κλείστε απευθείας μαζί μας για τις καλύτερες διαθέσιμες τιμές.",
    installTitle: "Προσθέστε τον οδηγό στο κινητό σας",
    installText:
      "Για γρήγορη πρόσβαση κατά τη διαμονή σας, προσθέστε το Ermou 44 Guide στην αρχική οθόνη.",
    close: "Το κατάλαβα",
  },
};

function App() {
  const [lang, setLang] = useState("en");
  const [copied, setCopied] = useState(false);
  const [showInstall, setShowInstall] = useState(false);
  const [activePage, setActivePage] = useState(null);
  const t = T[lang];
  const beachPage = {
  title: t.beaches,
  icon: "🏖️",
  items: [
    {
      title: "Faliraki Beach",
      text: "The main beach of Faliraki.",
      href: "https://www.google.com/maps/search/Faliraki+Beach/",
    },
    {
      title: "Kathara Beach",
      text: "A quieter beach close to the hotel.",
      href: "https://www.google.com/maps/search/Kathara+Beach+Faliraki/",
    },
    {
      title: "Ladiko Bay",
      text: "Beautiful small bay, ideal for swimming.",
      href: "https://www.google.com/maps/search/Ladiko+Bay/",
    },
    {
      title: "Anthony Quinn Bay",
      text: "One of the most famous beaches in Rhodes.",
      href: "https://www.google.com/maps/search/Anthony+Quinn+Bay/",
    },
  ],
};
const thingsPage = {
  title: t.things,
  icon: "🎯",
  items: [
    {
      title: "Rhodes Old Town",
      text: "Explore the medieval Old Town of Rhodes, shops, restaurants and historic streets.",
      href: "https://www.google.com/maps/search/Rhodes+Old+Town/",
    },
    {
      title: "Lindos",
      text: "Visit the traditional village of Lindos and the famous Acropolis.",
      href: "https://www.google.com/maps/search/Lindos+Rhodes/",
    },
    {
      title: "Water Park",
      text: "A fun day out for families and friends, located close to Faliraki.",
      href: "https://www.google.com/maps/search/Water+Park+Faliraki/",
    },
    {
      title: "Boat Trips",
      text: "Find boat trips from Faliraki and nearby areas.",
      href: "https://www.google.com/maps/search/Faliraki+boat+trips/",
    },
  ],
};
  useEffect(() => {
    const seen = localStorage.getItem("ermou44_install_popup_seen");

    if (!seen) {
      const timer = setTimeout(() => {
        setShowInstall(true);
        localStorage.setItem("ermou44_install_popup_seen", "true");
      }, 4500);

      return () => clearTimeout(timer);
    }
  }, []);

  const copyWifi = async () => {
    try {
      await navigator.clipboard.writeText(DATA.wifi.password);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      window.prompt("Wi-Fi password:", DATA.wifi.password);
    }
  };

  const whatsappUrl = (message) =>
  `https://wa.me/${DATA.whatsapp}?text=${encodeURIComponent(message)}`;

if (activePage === "beaches") {
  return (
    <main className="app">
      <section className="miniPage">
        <button className="backBtn" onClick={() => setActivePage(null)}>
          ← Back
        </button>

        <div className="miniIcon">{beachPage.icon}</div>
        <h1>{beachPage.title}</h1>

        <div className="miniGrid">
          {beachPage.items.map((item) => (
            <a
              key={item.title}
              className="miniCard"
              href={item.href}
              target="_blank"
              rel="noreferrer"
            >
              <h2>{item.title}</h2>
              <p>{item.text}</p>
              <span>Open Map →</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
if (activePage === "things") {
  return (
    <main className="app">
      <section className="miniPage">
        <button className="backBtn" onClick={() => setActivePage(null)}>
          ← Back
        </button>

        <div className="miniIcon">{thingsPage.icon}</div>
        <h1>{thingsPage.title}</h1>

        <div className="miniGrid">
          {thingsPage.items.map((item) => (
            <a
              key={item.title}
              className="miniCard"
              href={item.href}
              target="_blank"
              rel="noreferrer"
            >
              <h2>{item.title}</h2>
              <p>{item.text}</p>
              <span>Open Map →</span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

return (
    <main className="app">
      <section className="hero">
        <img className="hotelLogo" src="/logo.jpeg" alt="Ermou 44 City Hotel" />
        <p className="heroSubtitle">{t.subtitle}</p>
        <div className="langSwitch">
          <button
            className={lang === "en" ? "active" : ""}
            onClick={() => setLang("en")}
          >
            EN
          </button>
          <button
            className={lang === "gr" ? "active" : ""}
            onClick={() => setLang("gr")}
          >
            GR
          </button>
        </div>
      </section>

      <section className="grid">
        <Card icon="🧾" title={t.checkin} text={t.checkinText} />
        <Card icon="🚪" title={t.entrance} text={t.entranceText} />

        <div className="card">
          <div className="icon">📶</div>
          <h2>{t.wifi}</h2>
          <p>
            Network: <strong>{DATA.wifi.network}</strong>
            <br />
            Password: <strong>{DATA.wifi.password}</strong>
          </p>
          <button className="primaryBtn" onClick={copyWifi}>
            {copied ? t.copied : t.copy}
          </button>
        </div>

        <ActionCard
          icon="💬"
          title={t.whatsapp}
          href={whatsappUrl(`Hello, I need help with my stay at ${DATA.hotel}.`)}
        />

        <ActionCard icon="📍" title={t.maps} href={DATA.maps} />

        <ActionCard
          icon="⏰"
          title={t.late}
          href={whatsappUrl(
            `Hello, I would like to request late check-out at ${DATA.hotel}.`
          )}
        />

        <ActionCard
          icon="🧹"
          title={t.cleaning}
          href={whatsappUrl(
            `Hello, I would like to request extra cleaning / fresh towels at ${DATA.hotel}.`
          )}
        />
      </section>

      <Section title={t.hotelInfo}>
        <Info text={t.info1} />
        <Info text={t.info2} />
        <Info text={t.info3} />
        <Info text={t.info4} />
      </Section>

      <section className="notice">
        <h2>🔊 {t.notice}</h2>
        <p>{t.noticeText}</p>
      </section>
  <Section title={t.transport}>
  <Card
    icon="🚕"
    title="Taxi Rank"
    text="Approx. 2 minutes walk from the hotel."
  >
    <a
      className="primaryBtnLink"
      href={DATA.taxiRank}
      target="_blank"
      rel="noreferrer"
    >
      Open Map
    </a>
  </Card>

  <Card
    icon="🚌"
    title="Nearest Bus Stop"
    text="Approx. 3 minutes walk from the hotel."
  >
    <a
      className="primaryBtnLink"
      href={DATA.busStop}
      target="_blank"
      rel="noreferrer"
    >
      Open Map
    </a>
  </Card>

  <Card
    icon="🏙️"
    title="Rhodes Town Bus (F30)"
    text="View the latest timetable."
  >
    <a
      className="primaryBtnLink"
      href={DATA.rhodesBusSchedule}
      target="_blank"
      rel="noreferrer"
    >
      View Timetable
    </a>
  </Card>

  <Card
    icon="✈️"
    title="Airport Bus"
    text="View the latest airport timetable."
  >
    <a
      className="primaryBtnLink"
      href={DATA.airportBusSchedule}
      target="_blank"
      rel="noreferrer"
    >
      View Timetable
    </a>
  </Card>

  <Card
    icon="📍"
    title="Airport Bus Stop (18)"
    text="Location of the airport bus stop."
  >
    <a
      className="primaryBtnLink"
      href={DATA.airportBusStop}
      target="_blank"
      rel="noreferrer"
    >
      Open Map
    </a>
  </Card>
</Section>

     <Section title={t.faliraki}>
  <button className="card buttonCard" onClick={() => setActivePage("beaches")}>
    <div className="icon">🏖️</div>
    <h2>{t.beaches}</h2>
    <p>Faliraki Beach, Kathara Beach, Ladiko Bay, Anthony Quinn Bay.</p>
    <span>Explore →</span>
  </button>

  <button className="card buttonCard" onClick={() => setActivePage("things")}>
  <div className="icon">🎯</div>
  <h2>{t.things}</h2>
  <p>Rhodes Old Town, Lindos, Water Park and boat trips.</p>
  <span>Explore →</span>
</button>
</Section>
      <section className="book">
        <h2>{t.book}</h2>
        <p>{t.bookText}</p>
        <a href={DATA.booking} target="_blank" rel="noreferrer">
          {t.book}
        </a>
      </section>

      {showInstall && (
        <div className="popupOverlay">
          <div className="popup">
            <h2>{t.installTitle}</h2>
            <p>{t.installText}</p>
            <button onClick={() => setShowInstall(false)}>{t.close}</button>
          </div>
        </div>
      )}
    </main>
  );
}

function Card({ icon, title, text, children }) {
  return (
    <div className="card">
      <div className="icon">{icon}</div>
      <h2>{title}</h2>
      <p>{text}</p>
      {children}
    </div>
  );
}

function ActionCard({ icon, title, href }) {
  return (
    <a className="card actionCard" href={href} target="_blank" rel="noreferrer">
      <div className="icon">{icon}</div>
      <h2>{title}</h2>
      <span>Open</span>
    </a>
  );
}

function Section({ title, children }) {
  return (
    <section className="section">
      <h2 className="sectionTitle">{title}</h2>
      <div className="grid">{children}</div>
    </section>
  );
}

function Info({ text }) {
  return <div className="info">✓ {text}</div>;
}

export default App;