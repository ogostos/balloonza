const categories = [
  {
    title: "Statement balloons",
    copy: "Foil shapes, latex clouds, number stacks, helium bunches, and elegant installs for every kind of event.",
    badge: "Balloon-first",
    art: "balloons",
    accent: "#f36c4f",
    wash: "#fff1ea"
  },
  {
    title: "Celebration cakes",
    copy: "Soft, playful cake moments designed to sit beautifully beside the balloons and table styling.",
    badge: "Coming into the mix",
    art: "cake",
    accent: "#d8747d",
    wash: "#fff1f3"
  },
  {
    title: "Candles and glow",
    copy: "Twist candles, taper sets, cake toppers, and small styling pieces that make the setup feel finished.",
    badge: "Layered details",
    art: "candles",
    accent: "#f3a33d",
    wash: "#fff7ea"
  },
  {
    title: "Gift-ready extras",
    copy: "Gift wrap, ribbon, cards, and curated add-ons for birthdays, showers, and thoughtful deliveries.",
    badge: "Finish the gift",
    art: "gift",
    accent: "#7eaf95",
    wash: "#f2fbf4"
  },
  {
    title: "Styled tables",
    copy: "Plates, cups, napkins, and party table details that help the whole celebration feel cohesive.",
    badge: "Table moments",
    art: "table",
    accent: "#6b8ec7",
    wash: "#eff5ff"
  },
  {
    title: "Setups and bundles",
    copy: "Ready-made edits for birthdays, baby showers, intimate dinners, openings, and brand celebrations.",
    badge: "Built for events",
    art: "arch",
    accent: "#a76ec9",
    wash: "#f7efff"
  }
];

const featuredSets = [
  {
    name: "Birthday cloud set",
    family: "Pastel balloon edit",
    price: "from 18,900 AMD",
    art: "balloons"
  },
  {
    name: "Cake table story",
    family: "Candles + cake styling",
    price: "from 24,500 AMD",
    art: "cake"
  },
  {
    name: "Warm dinner glow",
    family: "Candle styling",
    price: "from 9,500 AMD",
    art: "candles"
  },
  {
    name: "Gift drop bundle",
    family: "Card + wrap + ribbon",
    price: "from 7,900 AMD",
    art: "gift"
  },
  {
    name: "Host table edit",
    family: "Cups, plates, accents",
    price: "from 12,900 AMD",
    art: "table"
  },
  {
    name: "Grand entry arch",
    family: "Balloon install",
    price: "from 32,000 AMD",
    art: "arch"
  }
];

const moments = [
  {
    title: "Birthday rooms that feel considered",
    copy: "Soft color stories, floating balloon shapes, candle layers, and one-click-ready inspiration for your main celebration.",
    art: "balloons",
    tone: "sunrise"
  },
  {
    title: "Small details with boutique energy",
    copy: "From cake tables to wrap stations, Balloonza is set up to grow into a fuller world of party goods without losing the warmth.",
    art: "gift",
    tone: "sage"
  },
  {
    title: "A landing page ready to become a shop",
    copy: "This first release introduces the brand, the structure, and the visual language. Catalog, filters, and product depth can drop in next.",
    art: "cake",
    tone: "berry"
  }
];

const promiseCards = [
  {
    title: "Soft but memorable art direction",
    copy: "Warm neutrals, creamy whites, coral pops, and thoughtful movement instead of generic ecommerce layouts."
  },
  {
    title: "Balloon-led, not balloon-only",
    copy: "The structure already makes room for cakes, candles, tables, gifting, and seasonal edits."
  },
  {
    title: "Built to scale later",
    copy: "When you are ready, this can expand into real products, categories, filtering, cart, and backend flows."
  }
];

export default function HomePage() {
  return (
    <main className="landing-page">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Balloonza home">
          <BrandMark />
        </a>
        <nav className="site-nav" aria-label="Primary">
          <a href="#collections">Collections</a>
          <a href="#featured">Featured</a>
          <a href="#story">Story</a>
          <a href="#launch">Launch</a>
        </nav>
        <a className="button button--ghost" href="#launch">
          Start with Balloonza
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Celebration goods with a softer, warmer mood</p>
          <h1>
            Balloons are the lead.
            <br />
            Cakes, candles, and party extras are right behind them.
          </h1>
          <p className="hero-text">
            Balloonza starts as a refined landing page for modern celebrations. The structure already leaves room
            for curated products, styled bundles, and the fuller shop experience we can build next.
          </p>
          <div className="hero-actions">
            <a className="button" href="#collections">
              Explore the edit
            </a>
            <a className="button button--secondary" href="#featured">
              View featured sets
            </a>
          </div>
          <div className="hero-stats" aria-label="Highlights">
            <article>
              <strong>6</strong>
              <span>launch-ready categories</span>
            </article>
            <article>
              <strong>Balloons</strong>
              <span>front and center</span>
            </article>
            <article>
              <strong>Built to grow</strong>
              <span>catalog and checkout next</span>
            </article>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-frame">
            <div className="hero-note hero-note--left">balloon styling</div>
            <div className="hero-note hero-note--right">cakes + candles</div>
            <BalloonScene />
          </div>
          <div className="hero-mini-grid">
            <article className="mini-card">
              <span>01</span>
              <h2>Modern balloon sets</h2>
              <p>Number stacks, foil shapes, latex clouds, helium bunches, and installs that feel elevated.</p>
            </article>
            <article className="mini-card">
              <span>02</span>
              <h2>Party details that match</h2>
              <p>Cakes, candles, table goods, wrap, and gifting can plug naturally into the same visual world.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="collections">
        <SectionHeading
          eyebrow="Collections"
          title="A flexible landing structure inspired by boutique party shops"
          copy="The layout takes cues from your references: strong category moments, best-seller style cards, and visual hierarchy that can later turn into a full storefront."
        />
        <div className="category-grid">
          {categories.map((category) => (
            <article
              key={category.title}
              className="category-card"
              style={{ "--card-accent": category.accent, "--card-wash": category.wash }}
            >
              <div className="category-card__top">
                <span className="pill">{category.badge}</span>
                <div className="category-card__art">
                  <CollectionArt kind={category.art} />
                </div>
              </div>
              <h3>{category.title}</h3>
              <p>{category.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--soft" id="story">
        <SectionHeading
          eyebrow="Mood"
          title="Designed like a world, not just a grid of products"
          copy="This first release gives Balloonza a memorable identity now, while leaving clean space for product depth later."
        />
        <div className="moment-grid">
          {moments.map((moment) => (
            <article key={moment.title} className={`moment-card moment-card--${moment.tone}`}>
              <div className="moment-card__art">
                <CollectionArt kind={moment.art} />
              </div>
              <div className="moment-card__body">
                <h3>{moment.title}</h3>
                <p>{moment.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="featured">
        <SectionHeading
          eyebrow="Featured"
          title="Best-seller style product cards for the first drop"
          copy="These are placeholder offers for now, but the card system is already built for real SKUs, prices, tags, and category filtering."
        />
        <div className="product-grid">
          {featuredSets.map((item) => (
            <article key={item.name} className="product-card">
              <div className="product-card__visual">
                <CollectionArt kind={item.art} />
              </div>
              <div className="product-card__body">
                <span className="product-card__family">{item.family}</span>
                <h3>{item.name}</h3>
                <p>{item.price}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--split" id="launch">
        <div className="launch-card">
          <p className="eyebrow">Launch foundation</p>
          <h2>The landing page is ready to become the full brand home.</h2>
          <p>
            Right now it focuses on visual direction, category framing, and featured offers. The next iteration can
            add real content, product photography, filters, cart logic, and backend architecture without redoing the
            homepage from scratch.
          </p>
          <div className="launch-card__actions">
            <a className="button" href="#top">
              Back to top
            </a>
            <a className="button button--secondary" href="#collections">
              Revisit collections
            </a>
          </div>
        </div>

        <div className="promise-grid">
          {promiseCards.map((card) => (
            <article key={card.title} className="promise-card">
              <h3>{card.title}</h3>
              <p>{card.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <div>
          <BrandMark compact />
          <p>Balloonza is set up as a calm, celebratory brand space with room for balloons, cakes, candles, and more.</p>
        </div>
        <div className="site-footer__links">
          <a href="#collections">Collections</a>
          <a href="#featured">Featured</a>
          <a href="#story">Story</a>
          <a href="#launch">Launch</a>
        </div>
      </footer>
    </main>
  );
}

function SectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{copy}</p>
    </div>
  );
}

function BrandMark({ compact = false }) {
  return (
    <span className={`brand-mark ${compact ? "brand-mark--compact" : ""}`}>
      <span className="brand-mark__eyebrow">celebrate softly</span>
      <span className="brand-mark__name">Balloonza</span>
    </span>
  );
}

function BalloonScene() {
  return (
    <svg className="art art--hero" viewBox="0 0 420 340" role="img" aria-label="Decorative balloon and party illustration">
      <defs>
        <linearGradient id="balloon-coral" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff8c73" />
          <stop offset="100%" stopColor="#f05744" />
        </linearGradient>
        <linearGradient id="balloon-sage" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a7d0b7" />
          <stop offset="100%" stopColor="#6ea485" />
        </linearGradient>
        <linearGradient id="balloon-cream" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff5dc" />
          <stop offset="100%" stopColor="#efd8b2" />
        </linearGradient>
        <linearGradient id="balloon-blush" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f9cad6" />
          <stop offset="100%" stopColor="#df8ca1" />
        </linearGradient>
      </defs>

      <rect x="22" y="245" width="376" height="54" rx="26" fill="#f3e7d9" opacity="0.9" />
      <ellipse cx="120" cy="98" rx="52" ry="66" fill="url(#balloon-coral)" />
      <ellipse cx="208" cy="82" rx="58" ry="74" fill="url(#balloon-cream)" />
      <ellipse cx="298" cy="109" rx="54" ry="70" fill="url(#balloon-sage)" />
      <ellipse cx="165" cy="152" rx="48" ry="60" fill="url(#balloon-blush)" />
      <ellipse cx="260" cy="165" rx="46" ry="58" fill="#f7b35f" />

      <path d="M118 164 C120 205, 135 228, 175 264" fill="none" stroke="#9f7f70" strokeWidth="3" strokeLinecap="round" />
      <path d="M208 156 C205 212, 220 230, 210 264" fill="none" stroke="#9f7f70" strokeWidth="3" strokeLinecap="round" />
      <path d="M298 179 C300 220, 284 232, 245 264" fill="none" stroke="#9f7f70" strokeWidth="3" strokeLinecap="round" />
      <path d="M166 212 C172 231, 180 243, 205 264" fill="none" stroke="#9f7f70" strokeWidth="3" strokeLinecap="round" />
      <path d="M260 223 C258 238, 250 246, 228 264" fill="none" stroke="#9f7f70" strokeWidth="3" strokeLinecap="round" />

      <rect x="146" y="204" width="128" height="54" rx="18" fill="#fffaf4" />
      <rect x="132" y="220" width="156" height="34" rx="17" fill="#fce5d9" />
      <path d="M147 222 Q210 180 273 222" fill="none" stroke="#f9b195" strokeWidth="8" strokeLinecap="round" />
      <circle cx="165" cy="214" r="7" fill="#f36c4f" />
      <circle cx="190" cy="204" r="7" fill="#7eaf95" />
      <circle cx="210" cy="199" r="7" fill="#f6ba57" />
      <circle cx="233" cy="205" r="7" fill="#d8747d" />
      <circle cx="256" cy="214" r="7" fill="#6b8ec7" />

      <rect x="173" y="165" width="12" height="30" rx="6" fill="#ffddd1" />
      <rect x="206" y="160" width="12" height="35" rx="6" fill="#fff0c9" />
      <rect x="239" y="168" width="12" height="27" rx="6" fill="#ffe0e7" />
      <path d="M179 162 C177 154, 183 151, 181 143 C189 149, 189 156, 179 162" fill="#f58b2f" />
      <path d="M212 156 C210 148, 216 145, 214 137 C222 143, 222 150, 212 156" fill="#f58b2f" />
      <path d="M245 164 C243 156, 249 153, 247 145 C255 151, 255 158, 245 164" fill="#f58b2f" />

      <circle cx="83" cy="229" r="5" fill="#f36c4f" />
      <circle cx="339" cy="237" r="4" fill="#6b8ec7" />
      <circle cx="328" cy="62" r="5" fill="#d8747d" />
      <circle cx="78" cy="56" r="4" fill="#7eaf95" />
      <path d="M345 86 l18 -10" stroke="#f3a33d" strokeWidth="4" strokeLinecap="round" />
      <path d="M56 112 l18 12" stroke="#d8747d" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function CollectionArt({ kind }) {
  switch (kind) {
    case "cake":
      return (
        <svg className="art" viewBox="0 0 220 180" role="img" aria-label="Decorative cake illustration">
          <rect x="38" y="132" width="144" height="26" rx="13" fill="#f7d9ce" />
          <rect x="60" y="96" width="100" height="38" rx="18" fill="#fff8f2" />
          <rect x="78" y="68" width="64" height="34" rx="16" fill="#ffe9d8" />
          <circle cx="88" cy="62" r="8" fill="#f36c4f" />
          <circle cx="110" cy="58" r="8" fill="#7eaf95" />
          <circle cx="132" cy="62" r="8" fill="#f3a33d" />
          <rect x="86" y="41" width="6" height="18" rx="3" fill="#ffd5bf" />
          <rect x="107" y="36" width="6" height="23" rx="3" fill="#fff1c8" />
          <rect x="128" y="41" width="6" height="18" rx="3" fill="#ffdbe4" />
          <path d="M89 39 C87 33, 92 31, 91 25 C97 29, 98 34, 89 39" fill="#f58b2f" />
          <path d="M110 34 C108 28, 113 26, 112 20 C118 24, 119 29, 110 34" fill="#f58b2f" />
          <path d="M131 39 C129 33, 134 31, 133 25 C139 29, 140 34, 131 39" fill="#f58b2f" />
          <path d="M80 93 Q110 74 140 93" fill="none" stroke="#f3b5a0" strokeWidth="7" strokeLinecap="round" />
        </svg>
      );
    case "candles":
      return (
        <svg className="art" viewBox="0 0 220 180" role="img" aria-label="Decorative candles illustration">
          <rect x="44" y="142" width="132" height="10" rx="5" fill="#eadcc9" />
          <rect x="62" y="73" width="22" height="69" rx="11" fill="#f7cab4" />
          <rect x="101" y="52" width="22" height="90" rx="11" fill="#ffe8a3" />
          <rect x="140" y="82" width="22" height="60" rx="11" fill="#f6d4da" />
          <path d="M73 69 C70 59, 77 55, 74 45 C84 52, 84 61, 73 69" fill="#f58b2f" />
          <path d="M112 48 C109 38, 116 34, 113 24 C123 31, 123 40, 112 48" fill="#f58b2f" />
          <path d="M151 78 C148 68, 155 64, 152 54 C162 61, 162 70, 151 78" fill="#f58b2f" />
        </svg>
      );
    case "gift":
      return (
        <svg className="art" viewBox="0 0 220 180" role="img" aria-label="Decorative gift illustration">
          <rect x="54" y="70" width="112" height="82" rx="20" fill="#fff8f1" />
          <rect x="48" y="56" width="124" height="28" rx="14" fill="#f6ded5" />
          <rect x="103" y="56" width="14" height="96" rx="7" fill="#f36c4f" />
          <rect x="54" y="102" width="112" height="12" rx="6" fill="#f36c4f" />
          <path d="M110 56 C87 40, 79 26, 95 24 C108 22, 113 40, 110 56" fill="#f2be57" />
          <path d="M110 56 C133 40, 141 26, 125 24 C112 22, 107 40, 110 56" fill="#7eaf95" />
        </svg>
      );
    case "table":
      return (
        <svg className="art" viewBox="0 0 220 180" role="img" aria-label="Decorative tableware illustration">
          <circle cx="82" cy="97" r="42" fill="#f8f3ea" />
          <circle cx="82" cy="97" r="31" fill="none" stroke="#7eaf95" strokeWidth="7" />
          <path d="M146 62 h22 v84 h-22" fill="#f5dfcf" />
          <path d="M171 62 h8 v84 h-8" fill="#f36c4f" />
          <path d="M48 53 h16 v63 h-16" fill="#f6d5b5" />
          <path d="M46 44 h20 c10 0 18 8 18 18 v8 H46z" fill="#f3a33d" opacity="0.7" />
        </svg>
      );
    case "arch":
      return (
        <svg className="art" viewBox="0 0 220 180" role="img" aria-label="Decorative balloon arch illustration">
          <path d="M50 136 C56 70, 84 38, 110 38 C136 38, 164 70, 170 136" fill="none" stroke="#edd8c8" strokeWidth="10" />
          <circle cx="54" cy="129" r="16" fill="#f36c4f" />
          <circle cx="69" cy="98" r="16" fill="#7eaf95" />
          <circle cx="92" cy="73" r="18" fill="#f3a33d" />
          <circle cx="120" cy="61" r="18" fill="#f5d6dc" />
          <circle cx="147" cy="73" r="18" fill="#fff3da" />
          <circle cx="167" cy="101" r="16" fill="#6b8ec7" />
          <circle cx="168" cy="132" r="16" fill="#d8747d" />
          <rect x="48" y="136" width="8" height="20" rx="4" fill="#b99f8d" />
          <rect x="164" y="136" width="8" height="20" rx="4" fill="#b99f8d" />
        </svg>
      );
    case "balloons":
    default:
      return (
        <svg className="art" viewBox="0 0 220 180" role="img" aria-label="Decorative balloon illustration">
          <ellipse cx="76" cy="78" rx="28" ry="36" fill="#f36c4f" />
          <ellipse cx="112" cy="62" rx="30" ry="40" fill="#fff1d8" />
          <ellipse cx="150" cy="84" rx="28" ry="38" fill="#7eaf95" />
          <ellipse cx="104" cy="107" rx="26" ry="32" fill="#f5d6dc" />
          <path d="M76 114 C80 139, 92 142, 103 156" fill="none" stroke="#a78673" strokeWidth="3" strokeLinecap="round" />
          <path d="M112 102 C113 129, 112 139, 110 156" fill="none" stroke="#a78673" strokeWidth="3" strokeLinecap="round" />
          <path d="M150 121 C148 137, 136 146, 116 156" fill="none" stroke="#a78673" strokeWidth="3" strokeLinecap="round" />
          <path d="M104 138 C103 145, 104 150, 109 156" fill="none" stroke="#a78673" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}
