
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

    return () => {
      host.remove();
    };
  }, []);

  if (!target) return null;

  return createPortal(
    <section className="seo-content-section" aria-labelledby="seo-title">
      <div className="seo-content-inner">

        <p className="seo-eyebrow">
          VEDANSH KITCHEN • GHATKOPAR, MUMBAI
        </p>

        <h2 id="seo-title">
          घाटकोपरमधील खरवस आणि तूप | Kharvas &amp; Tup in Ghatkopar
        </h2>

        <p className="seo-intro">
          घाटकोपरमध्ये खरवस दूध, तयार खरवस किंवा तूप शोधत आहात?
          वेदांश किचनच्या वेबसाइटवर आमचे पदार्थ, किंमती, फोटो आणि
          व्हिडिओ पाहा. अधिक माहितीसाठी WhatsApp वर चौकशी करा.
        </p>

        <p>
          Looking for Kharvas in Ghatkopar, Mumbai? Vedansh Kitchen
          showcases traditional Kharvas Milk, Ready-made Kharvas and
          Tup. Explore the products, check the listed prices and
          contact us for enquiries.
        </p>

        <div className="seo-product-info">
          <article>
            <h3>खरवस दूध | Kharvas Milk</h3>
            <p>
              वेदांश किचनचे खरवस दूध. वेबसाइटवर उपलब्ध उत्पादनाची
              माहिती आणि किंमत पाहा.
            </p>
            <strong>₹200 / 500 ml</strong>
          </article>

          <article>
            <h3>तयार खरवस | Ready-made Kharvas</h3>
            <p>
              तयार खरवसाबद्दल माहिती आणि किंमत पाहण्यासाठी
              वेदांश किचनच्या उत्पादन विभागाला भेट द्या.
            </p>
            <strong>₹250 / 500 ml</strong>
          </article>

          <article>
            <h3>तूप | Tup / Ghee</h3>
            <p>
              घाटकोपरमधील तुपाबद्दल चौकशी करण्यासाठी
              वेदांश किचनशी संपर्क साधा.
            </p>
            <strong>₹450 / 500 ml</strong>
          </article>
        </div>

        <div className="seo-faq">
          <h3>वारंवार विचारले जाणारे प्रश्न | FAQs</h3>

          <details>
            <summary>
              Where can I find Kharvas in Ghatkopar?
            </summary>
            <p>
              You can explore Kharvas Milk and Ready-made Kharvas
              from Vedansh Kitchen in Ghatkopar, Mumbai. Contact us
              to enquire about availability.
            </p>
          </details>

          <details>
            <summary>
              घाटकोपरमध्ये खरवस कुठे मिळेल?
            </summary>
            <p>
              वेदांश किचन, घाटकोपर, मुंबई येथे खरवस दूध आणि तयार
              खरवस यांची माहिती व किंमती उपलब्ध आहेत. उपलब्धतेसाठी
              WhatsApp वर संपर्क साधा.
            </p>
          </details>

          <details>
            <summary>
              What are the prices of Kharvas and Tup?
            </summary>
            <p>
              Kharvas Milk: ₹200 per 500 ml. Ready-made Kharvas:
              ₹250 per 500 ml. Tup: ₹450 per 500 ml.
            </p>
          </details>

          <details>
            <summary>
              What are Vedansh Kitchen's business hours?
            </summary>
            <p>
              The listed business hours are 8:00 AM to 10:00 PM.
            </p>
          </details>

          <details>
            <summary>
              How can I contact Vedansh Kitchen?
            </summary>
            <p>
              WhatsApp enquiries: 9773414167.
              Other contact numbers: 8779894598 and 9702924324.
            </p>
          </details>

          <details>
            <summary>
              वेदांश किचनशी संपर्क कसा साधायचा?
            </summary>
            <p>
              WhatsApp चौकशीसाठी 9773414167 या क्रमांकावर संपर्क
              साधा. इतर संपर्क क्रमांक 8779894598 आणि 9702924324 आहेत.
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
