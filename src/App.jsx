import { useEffect, useState } from "react";
import "./App.css";

const products = [
  {
    id: "kharvas",
    name: "Kharvas Milk",
    marathiName: "खरवस दूध",
    price: 200,
    quantity: "500 ml",
    image: "/assets/images/kharvas1.jpeg",
    description:
      "A traditional Maharashtrian favourite, made for those who love authentic flavours.",
    marathiDescription:
      "पारंपरिक महाराष्ट्रीयन चव आवडणाऱ्यांसाठी खास खरवस दूध.",
  },
  {
    id: "ready-kharvas",
    name: "Ready-made Kharvas",
    marathiName: "तयार खरवस",
    price: 250,
    quantity: "500 ml",
    image: "/assets/images/readymade-kharvas1.jpeg",
    description:
      "Enjoy the traditional taste of kharvas in a ready-to-enjoy form.",
    marathiDescription:
      "पारंपरिक खरवसाची चव, आता खाण्यासाठी तयार स्वरूपात.",
  },
  {
    id: "tup",
    name: "Tup",
    marathiName: "तूप",
    price: 450,
    quantity: "500 ml",
    image: "/assets/images/tup1.jpeg",
    description:
      "A traditional kitchen essential for everyday meals and special recipes.",
    marathiDescription:
      "रोजच्या जेवणासाठी आणि खास पदार्थांसाठी पारंपरिक स्वयंपाकघरातील आवश्यक पदार्थ.",
  },
];

const galleryImages = [
  {
    src: "/assets/images/kharvas2.jpeg",
    alt: "Traditional Kharvas from Vedansh Kitchen",
  },
  {
    src: "/assets/images/kharvas3.jpeg",
    alt: "Kharvas product photograph",
  },
  {
    src: "/assets/images/readymade-kharvas2.jpeg",
    alt: "Ready-made Kharvas",
  },
  {
    src: "/assets/images/readymade-kharvas3.jpeg",
    alt: "Ready-made Kharvas product",
  },
  {
    src: "/assets/images/tup1.jpeg",
    alt: "Tup from Vedansh Kitchen",
  },
  {
    src: "/assets/images/business1.jpeg",
    alt: "Vedansh Kitchen business photograph",
  },
  {
    src: "/assets/images/business2.jpeg",
    alt: "Vedansh Kitchen behind-the-scenes photograph",
  },
  {
    src: "/assets/images/business3.jpeg",
    alt: "Vedansh Kitchen photograph",
  },
];

const videos = [
  {
    src: "/assets/videos/kharvas1.mp4",
    title: "Kharvas",
    poster: "/assets/images/kharvas1.jpeg",
  },
  {
    src: "/assets/videos/kharvas2.mp4",
    title: "Kharvas preparation",
    poster: "/assets/images/kharvas2.jpeg",
  },
  {
    src: "/assets/videos/readymade-kharvas1.mp4",
    title: "Ready-made Kharvas",
    poster: "/assets/images/readymade-kharvas1.jpeg",
  },
  {
    src: "/assets/videos/readymade-kharvas2.mp4",
    title: "Ready-made Kharvas",
    poster: "/assets/images/readymade-kharvas2.jpeg",
  },
  {
    src: "/assets/videos/readymade-kharvas3.mp4",
    title: "Ready-made Kharvas",
    poster: "/assets/images/readymade-kharvas3.jpeg",
  },
  {
    src: "/assets/videos/readymade-kharvas4.mp4",
    title: "Ready-made Kharvas",
    poster: "/assets/images/readymade-kharvas1.jpeg",
  },
  {
    src: "/assets/videos/tup1.mp4",
    title: "Tup",
    poster: "/assets/images/tup1.jpeg",
  },
  {
    src: "/assets/videos/tup2.mp4",
    title: "Tup",
    poster: "/assets/images/tup1.jpeg",
  },
];

const content = {
  en: {
    announcement: "A taste of tradition, made with care",
    home: "Home",
    products: "Our Products",
    about: "Our Story",
    gallery: "Gallery",
    videos: "Videos",
    contact: "Contact",
    heroEyebrow: "TRADITIONAL FLAVOURS • GHATKOPAR",
    heroTitle: "A taste of tradition, made with love.",
    heroText:
      "Discover traditional Kharvas and Tup from Vedansh Kitchen. Bringing familiar flavours to homes in Ghatkopar.",
    explore: "Explore Our Products",
    ourStory: "Our Story",
    productsEyebrow: "WHAT WE OFFER",
    productsTitle: "Our Specialities",
    productsText:
      "Discover our selection of traditional products, prepared for those who appreciate familiar flavours.",
    per500: "per 500 ml",
    storyEyebrow: "A LITTLE ABOUT US",
    storyTitle: "Tradition in every taste.",
    storyText:
      "Vedansh Kitchen celebrates the flavours of traditional Indian kitchens. Our focus is on bringing Kharvas and Tup to people who appreciate these familiar favourites.",
    storyTextTwo:
      "We believe that good food is about more than taste. It is about memories, traditions and the joy of sharing something special.",
    galleryEyebrow: "A CLOSER LOOK",
    galleryTitle: "Our Gallery",
    galleryText:
      "A glimpse of Vedansh Kitchen, our products and the work behind them.",
    videosEyebrow: "WATCH & EXPLORE",
    videosTitle: "From Our Kitchen",
    videosText:
      "Explore our product videos and get a closer look at Vedansh Kitchen.",
    contactEyebrow: "WE WOULD LOVE TO HEAR FROM YOU",
    contactTitle: "Get in touch with us.",
    contactText:
      "Have a question about our products? Contact Vedansh Kitchen to know more about availability and details.",
    locationLabel: "Area",
    locationValue: "Ghatkopar, Mumbai",
    hoursLabel: "Business Hours",
    hoursValue: "8:00 AM – 10:00 PM",
    contactNote:
      "Contact details can be added here once the business phone number is confirmed.",
    footerText: "A taste of tradition, made with care.",
    copyright: "All rights reserved.",
    viewProducts: "View Products",
  },
  mr: {
    announcement: "परंपरेची चव, आपुलकीने तयार केलेली",
    home: "मुख्यपृष्ठ",
    products: "आमचे पदार्थ",
    about: "आमच्याबद्दल",
    gallery: "गॅलरी",
    videos: "व्हिडिओ",
    contact: "संपर्क",
    heroEyebrow: "पारंपरिक चव • घाटकोपर",
    heroTitle: "परंपरेची चव, प्रेमाने तयार केलेली.",
    heroText:
      "वेदांश किचनमधील पारंपरिक खरवस आणि तुपाची चव अनुभव घ्या. घाटकोपरमधील घरांपर्यंत पारंपरिक चवी पोहोचवण्याचा आमचा प्रयत्न.",
    explore: "आमचे पदार्थ पाहा",
    ourStory: "आमची गोष्ट",
    productsEyebrow: "आमच्याकडे काय आहे",
    productsTitle: "आमचे खास पदार्थ",
    productsText:
      "पारंपरिक चवी आवडणाऱ्यांसाठी आमच्या खास पदार्थांची निवड.",
    per500: "प्रति ५०० मि.ली.",
    storyEyebrow: "आमच्याबद्दल थोडेसे",
    storyTitle: "प्रत्येक घासात परंपरेची चव.",
    storyText:
      "वेदांश किचन पारंपरिक भारतीय स्वयंपाकघरातील चवी साजऱ्या करते. खरवस आणि तूप आवडणाऱ्या लोकांपर्यंत हे पदार्थ पोहोचवणे हा आमचा उद्देश आहे.",
    storyTextTwo:
      "आमच्या मते, चांगले अन्न म्हणजे केवळ चव नाही. त्यात आठवणी, परंपरा आणि आपुलकीने काहीतरी वाटून घेण्याचा आनंद असतो.",
    galleryEyebrow: "एक जवळची झलक",
    galleryTitle: "आमची गॅलरी",
    galleryText:
      "वेदांश किचन, आमचे पदार्थ आणि त्यामागील कामाची एक झलक.",
    videosEyebrow: "पाहा आणि जाणून घ्या",
    videosTitle: "आमच्या किचनमधून",
    videosText:
      "आमचे व्हिडिओ पाहा आणि वेदांश किचनला अधिक जवळून जाणून घ्या.",
    contactEyebrow: "तुमच्याशी बोलायला आम्हाला आवडेल",
    contactTitle: "आमच्याशी संपर्क साधा.",
    contactText:
      "आमच्या पदार्थांबद्दल काही प्रश्न आहेत का? उपलब्धता आणि अधिक माहितीसाठी वेदांश किचनशी संपर्क साधा.",
    locationLabel: "परिसर",
    locationValue: "घाटकोपर, मुंबई",
    hoursLabel: "वेळ",
    hoursValue: "सकाळी ८ ते रात्री १०",
    contactNote:
      "व्यवसायाचा फोन नंबर निश्चित झाल्यानंतर संपर्काची माहिती येथे जोडता येईल.",
    footerText: "परंपरेची चव, आपुलकीने तयार केलेली.",
    copyright: "सर्व हक्क राखीव.",
    viewProducts: "पदार्थ पाहा",
  },
};

function App() {
  const [language, setLanguage] = useState("en");
  const [menuOpen, setMenuOpen] = useState(false);

  const t = content[language];

  useEffect(() => {
    document.title = "Vedansh Kitchen | Kharvas & Tup in Ghatkopar, Mumbai";

    let description = document.querySelector(
      'meta[name="description"]'
    );

    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }

    description.content =
      "Discover Kharvas, ready-made Kharvas and Tup at Vedansh Kitchen in Ghatkopar, Mumbai. Explore our traditional products, photographs, videos and prices.";

    let keywords = document.querySelector('meta[name="keywords"]');

    if (!keywords) {
      keywords = document.createElement("meta");
      keywords.name = "keywords";
      document.head.appendChild(keywords);
    }

    keywords.content =
      "Kharvas in Ghatkopar, best Kharvas in Ghatkopar, Tup in Ghatkopar, best Tup in Ghatkopar, ready-made Kharvas Mumbai, Kharvas Mumbai, Vedansh Kitchen";

    document.documentElement.lang = language === "mr" ? "mr" : "en";
  }, [language]);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { label: t.home, href: "#home" },
    { label: t.products, href: "#products" },
    { label: t.about, href: "#about" },
    { label: t.gallery, href: "#gallery" },
    { label: t.videos, href: "#videos" },
    { label: t.contact, href: "#contact" },
  ];

  return (
    <div className="site-wrapper">
      <div className="announcement-bar">
        <span>{t.announcement}</span>
      </div>

      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <img
            src="/assets/logo/logo.jpeg"
            alt="Vedansh Kitchen logo"
            className="brand-logo"
          />
          <span className="brand-name">Vedansh Kitchen</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}

          <button
            className="language-toggle"
            type="button"
            onClick={() =>
              setLanguage((current) => (current === "en" ? "mr" : "en"))
            }
          >
            {language === "en" ? "मराठी" : "English"}
          </button>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero-section" id="home">
          <div className="hero-content">
            <p className="eyebrow">{t.heroEyebrow}</p>

            <h1>{t.heroTitle}</h1>

            <p className="hero-description">{t.heroText}</p>

            <div className="hero-actions">
              <a href="#products" className="button button-primary">
                {t.explore}
              </a>

              <a href="#about" className="button button-outline">
                {t.ourStory}
              </a>
            </div>

            <div className="hero-location">
              <span className="location-dot" />
              Ghatkopar, Mumbai
            </div>
          </div>

          <div className="hero-image-wrapper">
            <img
              src="/assets/images/kharvas1.jpeg"
              alt="Traditional Kharvas from Vedansh Kitchen in Ghatkopar"
              className="hero-image"
            />
            <div className="hero-image-caption">
              <span>VEDANSH KITCHEN</span>
              <span>A taste of tradition</span>
            </div>
          </div>

          <div className="hero-decoration hero-decoration-one" />
          <div className="hero-decoration hero-decoration-two" />
        </section>

        {/* PRODUCTS */}
        <section className="products-section section-padding" id="products">
          <div className="section-heading">
            <p className="eyebrow">{t.productsEyebrow}</p>
            <h2>{t.productsTitle}</h2>
            <p>{t.productsText}</p>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrapper">
                  <img
                    src={product.image}
                    alt={`${product.name} from Vedansh Kitchen, Ghatkopar`}
                    className="product-image"
                    loading="lazy"
                  />
                </div>

                <div className="product-details">
                  <p className="product-category">VEDANSH KITCHEN</p>

                  <h3>
                    {language === "en"
                      ? product.name
                      : product.marathiName}
                  </h3>

                  <p className="product-description">
                    {language === "en"
                      ? product.description
                      : product.marathiDescription}
                  </p>

                  <div className="product-price-row">
                    <div>
                      <span className="product-price">
                        ₹{product.price}
                      </span>
                      <span className="product-quantity">
                        / {t.per500}
                      </span>
                    </div>
                    <span className="product-weight">
                      {product.quantity}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* STORY */}
        <section className="story-section section-padding" id="about">
          <div className="story-image-wrapper">
            <img
              src="/assets/images/business4.jpeg"
              alt="Vedansh Kitchen"
              className="story-image"
              loading="lazy"
            />
            <div className="story-image-decoration" />
          </div>

          <div className="story-content">
            <p className="eyebrow">{t.storyEyebrow}</p>
            <h2>{t.storyTitle}</h2>
            <p>{t.storyText}</p>
            <p>{t.storyTextTwo}</p>

            <a href="#products" className="text-link">
              {t.viewProducts} <span>→</span>
            </a>
          </div>
        </section>

        {/* GALLERY */}
        <section className="gallery-section section-padding" id="gallery">
          <div className="section-heading">
            <p className="eyebrow">{t.galleryEyebrow}</p>
            <h2>{t.galleryTitle}</h2>
            <p>{t.galleryText}</p>
          </div>

          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <div className="gallery-item" key={image.src}>
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className={`gallery-image gallery-image-${index + 1}`}
                />
              </div>
            ))}
          </div>
        </section>

        {/* VIDEOS */}
        <section className="video-section section-padding" id="videos">
          <div className="section-heading">
            <p className="eyebrow">{t.videosEyebrow}</p>
            <h2>{t.videosTitle}</h2>
            <p>{t.videosText}</p>
          </div>

          <div className="video-grid">
            {videos.map((video, index) => (
              <article className="video-card" key={video.src}>
                <div className="video-frame">
                  <video
                    controls
                    preload="metadata"
                    playsInline
                    poster={video.poster}
                    aria-label={video.title}
                  >
                    <source src={video.src} type="video/mp4" />
                    Your browser does not support the video element.
                  </video>
                </div>
                <h3>{video.title}</h3>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section section-padding" id="contact">
          <div className="contact-inner">
            <div className="contact-content">
              <p className="eyebrow">{t.contactEyebrow}</p>
              <h2>{t.contactTitle}</h2>
              <p>{t.contactText}</p>
            </div>

            <div className="contact-details">
              <div className="contact-detail">
                <span className="contact-icon">⌖</span>
                <div>
                  <h3>{t.locationLabel}</h3>
                  <p>{t.locationValue}</p>
                </div>
              </div>

              <div className="contact-detail">
                <span className="contact-icon">◷</span>
                <div>
                  <h3>{t.hoursLabel}</h3>
                  <p>{t.hoursValue}</p>
                </div>
              </div>

              <p className="contact-note">{t.contactNote}</p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <a href="#home" className="footer-brand">
            <img
              src="/assets/logo/logo.jpeg"
              alt="Vedansh Kitchen logo"
            />
            <span>Vedansh Kitchen</span>
          </a>

          <p>{t.footerText}</p>

          <div className="footer-links">
            {navLinks.map((link) => (
              <a href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Vedansh Kitchen. {t.copyright}
          </span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}

export default App;