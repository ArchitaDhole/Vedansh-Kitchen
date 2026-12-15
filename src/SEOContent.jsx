
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "./SEOContent.css";

function SEOContent() {
  const [target, setTarget] = useState(null);

  useEffect(() => {
    const productsSection = document.getElementById("products");

    if (!productsSection) return;

    const host = document.createElement("div");
    host.id = "seo-content-root";

    productsSection.appendChild(host);
    setTarget(host);

    return () => host.remove();
  }, []);

  if (!target) return null;

  return createPortal(
    <section
      className="seo-content-section"
      aria-labelledby="seo-title"
    >
      <div className="seo-content-inner">

        <p className="seo-eyebrow">
          VEDANSH KITCHEN • GHATKOPAR, MUMBAI
        </p>

        <h2 id="seo-title">
          घाटकोपरमधील खरवस आणि तूप |
          Kharvas, Tup &amp; Ghee in Ghatkopar
        </h2>

        <p className="seo-intro">
          घाटकोपरमध्ये खरवस, खरवस दूध किंवा तूप शोधत आहात?
          वेदांश किचनमध्ये खरवस दूध, तयार खरवस आणि तूप
          यांची माहिती व किंमती पाहा. आमच्या पदार्थांचे
          फोटो आणि व्हिडिओ पाहण्यासाठी वेबसाइटला भेट द्या.
        </p>

        <p>
          Looking for Kharvas in Ghatkopar, Mumbai?
          Vedansh Kitchen showcases Kharvas Milk,
          Ready-made Kharvas and Tup (Ghee).
          Explore our products, view their prices and
          contact us for enquiries.
        </p>

        <p>
          Whether you are searching for Kharvas in Ghatkopar,
          Kharvas Milk near you, Ready-made Kharvas or Ghee
          in Ghatkopar, you can explore the products listed
          at Vedansh Kitchen.
        </p>

        <div className="seo-product-info">

          <article>
            <h3>
              घाटकोपरमधील खरवस दूध |
              Kharvas Milk in Ghatkopar
            </h3>

            <p>
              खरवस दूध आवडणाऱ्यांसाठी वेदांश किचनमधील
              खरवस दूध. घाटकोपर, मुंबई येथील उत्पादनाची
              किंमत आणि अधिक माहितीसाठी संपर्क साधा.
            </p>

            <p>
              Explore Kharvas Milk at Vedansh Kitchen.
              Check the listed price and enquire about
              availability in Ghatkopar.
            </p>

            <strong>₹200 / 500 ml</strong>
          </article>

          <article>
            <h3>
              घाटकोपरमधील तयार खरवस |
              Ready-made Kharvas in Ghatkopar
            </h3>

            <p>
              तयार खरवसाची माहिती, फोटो आणि किंमत
              पाहण्यासाठी वेदांश किचनच्या उत्पादन विभागाला
              भेट द्या.
            </p>

            <p>
              Looking for Ready-made Kharvas in Ghatkopar?
              Explore the product at Vedansh Kitchen and
              contact us for availability.
            </p>

            <strong>₹250 / 500 ml</strong>
          </article>

          <article>
            <h3>
              घाटकोपरमधील तूप | Tup / Ghee in Ghatkopar
            </h3>

            <p>
              तूप म्हणजेच Ghee. वेदांश किचनमध्ये उपलब्ध
              तुपाची किंमत आणि उत्पादनाची माहिती पाहा.
              घाटकोपरमध्ये तूप शोधत असल्यास चौकशीसाठी
              आमच्याशी संपर्क साधा.
            </p>

            <p>
              Searching for Tup, Toop or Ghee in Ghatkopar?
              Explore the Tup listed at Vedansh Kitchen.
              Contact us for product enquiries.
            </p>

            <strong>₹450 / 500 ml</strong>
          </article>

        </div>

        <div className="seo-faq">

          <h3>
            वारंवार विचारले जाणारे प्रश्न |
            Frequently Asked Questions
          </h3>

          <details>
            <summary>
              Where can I find Kharvas in Ghatkopar?
            </summary>
            <p>
              You can explore Kharvas Milk and Ready-made
              Kharvas listed by Vedansh Kitchen in Ghatkopar,
              Mumbai. Contact us to enquire about availability.
            </p>
          </details>

          <details>
            <summary>
              Where can I buy Tup in Ghatkopar?
            </summary>
            <p>
              Vedansh Kitchen lists Tup at ₹450 per 500 ml.
              Contact us for enquiries and availability.
            </p>
          </details>

          <details>
            <summary>
              Where can I find Ghee in Ghatkopar?
            </summary>
            <p>
              Tup is also known as Ghee. You can explore
              the Tup product listed at Vedansh Kitchen
              and contact us for more information.
            </p>
          </details>

          <details>
            <summary>
              What is the price of Kharvas Milk?
            </summary>
            <p>
              Kharvas Milk is listed at ₹200 per 500 ml
              at Vedansh Kitchen.
            </p>
          </details>

          <details>
            <summary>
              What is the price of Ready-made Kharvas?
            </summary>
            <p>
              Ready-made Kharvas is listed at ₹250 per 500 ml.
            </p>
          </details>

          <details>
            <summary>
              What is the price of Tup or Ghee?
            </summary>
            <p>
              Tup is listed at ₹450 per 500 ml.
            </p>
          </details>

          <details>
            <summary>
              घाटकोपरमध्ये खरवस कुठे मिळेल?
            </summary>
            <p>
              वेदांश किचन, घाटकोपर, मुंबई येथे खरवस दूध
              आणि तयार खरवस यांची माहिती व किंमती पाहू शकता.
              उपलब्धतेसाठी संपर्क साधा.
            </p>
          </details>

          <details>
            <summary>
              घाटकोपरमध्ये तूप कुठे मिळेल?
            </summary>
            <p>
              वेदांश किचनमध्ये तुपाची माहिती आणि किंमत
              उपलब्ध आहे. अधिक माहितीसाठी WhatsApp वर
              चौकशी करा.
            </p>
          </details>

          <details>
            <summary>
              What are Vedansh Kitchen's business hours?
            </summary>
            <p>
              The listed business hours are
              8:00 AM to 10:00 PM.
            </p>
          </details>

          <details>
            <summary>
              How can I contact Vedansh Kitchen?
            </summary>
            <p>
              WhatsApp enquiries: 9773414167.
              Other contact numbers: 8779894598
              and 9702924324.
            </p>
          </details>

        </div>

        <a
          className="seo-whatsapp-link"
          href="https://wa.me/919773414167?text=Hello%20Vedansh%20Kitchen%2C%20I%20would%20like%20to%20enquire%20about%20your%20products."
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp वर चौकशी करा / Enquire on WhatsApp
        </a>

      </div>
    </section>,
    target
  );
}

export default SEOContent;
