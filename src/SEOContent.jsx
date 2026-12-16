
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
          घाटकोपरमधील गाईच्या दुधाचा खरवस आणि तूप |
          Cow Kharvas, Tup &amp; Ghee in Ghatkopar
        </h2>

        <p className="seo-intro">
          घाटकोपरमध्ये गाईच्या चिकाचा खरवस, खरवस दूध
          किंवा तूप शोधत आहात? वेदांश किचनमध्ये खरवस दूध,
          तयार खरवस आणि तूप यांची माहिती व किंमती पाहा.
          आमच्या पदार्थांचे फोटो आणि व्हिडिओ वेबसाइटवर उपलब्ध आहेत.
        </p>

        <p>
          Looking for Cow Kharvas in Ghatkopar, Mumbai?
          Looking for Tup in Ghatkopar, Mumbai?
          Looking for Ghee in Ghatkopar, Mumbai?
          Vedansh Kitchen showcases Kharvas Milk,
          Ready-made Kharvas and Tup (Ghee). Explore our
          products, view their prices and contact us for enquiries.
        </p>

        <p>
          Cow Kharvas is also searched for as Chik Kharvas,
          Cow Colostrum Kharvas and First Milk Kharvas.
          If you are searching for Kharvas in Ghatkopar,
          Kharvas near you or Kharvas in Mumbai, explore
          the products listed at Vedansh Kitchen.
        </p>

        <p>
          वेदांश किचनमध्ये गाईच्या चिकाचा खरवस,
          खरवस दूध, तयार खरवस आणि तूप यांची माहिती
          उपलब्ध आहे. घाटकोपरमध्ये खरवस कुठे मिळेल
          किंवा तूप कुठे मिळेल हे शोधत असल्यास
          उत्पादन विभाग पाहा.
        </p>

        <div className="seo-product-info">

          <article>
            <h3>
              गाईच्या दुधाचा खरवस |
              Cow Kharvas in Ghatkopar
            </h3>

            <p>
              गाईच्या चिकापासून बनवला जाणारा खरवस
              हा पारंपरिक पदार्थ आहे. Cow Kharvas,
              Cow Colostrum Kharvas, Chik Kharvas
              किंवा First Milk Kharvas शोधत असल्यास
              वेदांश किचनच्या उत्पादनाची माहिती पाहा.
            </p>

            <p>
              Explore Cow Kharvas at Vedansh Kitchen.
              Looking for Cow Kharvas in Ghatkopar,
              Colostrum Kharvas in Mumbai or Chik Kharvas?
              Contact us for product enquiries.
            </p>

            <strong>Explore product details and availability</strong>
          </article>

          <article>
            <h3>
              खरवस दूध | Kharvas Milk in Ghatkopar
            </h3>

            <p>
              घाटकोपरमध्ये खरवस दूध शोधत आहात?
              वेदांश किचनमधील खरवस दुधाची किंमत
              आणि उत्पादनाची माहिती पाहा.
            </p>

            <p>
              Explore Kharvas Milk at Vedansh Kitchen.
              Check the listed price and enquire about
              availability in Ghatkopar, Mumbai.
            </p>

            <strong>₹200 / 500 ml</strong>
          </article>

          <article>
            <h3>
              तयार खरवस | Ready-made Kharvas in Ghatkopar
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
              घाटकोपरमधील तूप | Tup, Toop &amp; Ghee
            </h3>

            <p>
              तूप म्हणजेच Ghee. Tup, Toop किंवा Ghee
              in Ghatkopar शोधत असल्यास वेदांश किचनमध्ये
              उपलब्ध तुपाची किंमत आणि उत्पादनाची माहिती पाहा.
            </p>

            <p>
              Searching for Tup in Ghatkopar, Ghee in Mumbai
              or a Ghee shop in Ghatkopar? Explore the Tup
              listed at Vedansh Kitchen and contact us
              for product enquiries.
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
              Where can I find Cow Kharvas in Ghatkopar?
            </summary>
            <p>
              You can explore Cow Kharvas listed by
              Vedansh Kitchen in Ghatkopar, Mumbai.
              Contact us to enquire about availability.
            </p>
          </details>

          <details>
            <summary>
              What is Cow Colostrum Kharvas?
            </summary>
            <p>
              Cow Colostrum Kharvas, also known as Chik Kharvas
              or First Milk Kharvas, is a traditional dessert
              made using cow's first milk.
            </p>
          </details>

          <details>
            <summary>
              Where can I find Chik Kharvas in Mumbai?
            </summary>
            <p>
              Explore the Cow Kharvas product listed by
              Vedansh Kitchen in Ghatkopar, Mumbai.
              Contact us for availability enquiries.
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
              Where can I find Tup in Ghatkopar?
            </summary>
            <p>
              Vedansh Kitchen lists Tup at ₹450 per 500 ml.
              Contact us for enquiries and availability.
            </p>
          </details>

          <details>
            <summary>
              Is Tup the same as Ghee?
            </summary>
            <p>
              Tup and Toop are commonly used names for Ghee.
              You can explore the Tup product listed at
              Vedansh Kitchen.
            </p>
          </details>

          <details>
            <summary>
              घाटकोपरमध्ये खरवस कुठे मिळेल?
            </summary>
            <p>
              वेदांश किचन, घाटकोपर, मुंबई येथे गाईच्या
              चिकाचा खरवस, खरवस दूध आणि तयार खरवस
              यांची माहिती व किंमती पाहू शकता.
              उपलब्धतेसाठी संपर्क साधा.
            </p>
          </details>

          <details>
            <summary>
              गाईच्या चिकाचा खरवस म्हणजे काय?
            </summary>
            <p>
              गाईच्या पहिल्या दुधापासून म्हणजेच चिकापासून
              बनवला जाणारा पारंपरिक गोड पदार्थ म्हणजे
              गाईच्या चिकाचा खरवस.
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
