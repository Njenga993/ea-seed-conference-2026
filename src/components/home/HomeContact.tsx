import { Link } from "react-router-dom";
import { EMAIL, PHONE, PHONE_HREF } from "../../data/contact";
import hands from "../../assets/event/hero-hands.webp";

const HomeContact = () => (
  <section className="hm-contact">
    <img src={hands} alt="" width="2000" height="1183" loading="lazy" />
    <div className="ea-wrap">
      <div className="hm-contact__text">
        <h2>Keep the seed moving</h2>
        <p className="hm-lead">
          Have a question about the conference, or want to work with us on
          farmers' seed? Write or call.
        </p>
        <p className="hm-contact__ways">
          <a href={`mailto:${EMAIL}`}>
            info@eaindigenousseed
            <wbr />
            conference.org
          </a>
          <a href={PHONE_HREF}>{PHONE}</a>
        </p>
        <Link to="/contact" className="ea-btn ea-btn--gold">
          Send a message
        </Link>
      </div>
    </div>
  </section>
);

export default HomeContact;
