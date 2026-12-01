import "./Footer.css";

export default function Footer() {
  return (
    <footer className="cb-footer">
      <div className="cb-footer-inner">
        <div>
          <h4>CUSTOMER CARE</h4>
          <ul>
            <li><a href="#help" onClick={(e) => e.preventDefault()}>Help</a></li>
            <li><a href="#faqs" onClick={(e) => e.preventDefault()}>FAQs</a></li>
            <li><a href="#delivery" onClick={(e) => e.preventDefault()}>Payment &amp; Delivery</a></li>
            <li><a href="#returns" onClick={(e) => e.preventDefault()}>Returns &amp; Exchanges</a></li>
          </ul>
        </div>

        <div>
          <h4>THE COMPANY</h4>
          <ul>
            <li><a href="#about" onClick={(e) => e.preventDefault()}>About</a></li>
            <li><a href="#careers" onClick={(e) => e.preventDefault()}>Careers</a></li>
            <li><a href="#terms" onClick={(e) => e.preventDefault()}>Terms &amp; Conditions</a></li>
            <li><a href="#privacy" onClick={(e) => e.preventDefault()}>Privacy Policy</a></li>
          </ul>
        </div>

        <div>
          <h4>CONTACT US</h4>
          <p>65, Sector 26A, DLF Phase I, Gurgaon, India</p>
          <p>T: +91 124 4579197 • E: info@cultreboat.com</p>
          <p>Mon to Sat: 10am - 6pm</p>
          <p>Closed on National Holidays</p>
        </div>

        <div className="cb-footer-right">
          <div className="cb-social-row">
            <a href="#fb" onClick={(e) => e.preventDefault()} aria-label="Facebook">f</a>
            <a href="#x" onClick={(e) => e.preventDefault()} aria-label="Twitter">𝕏</a>
            <a href="#pin" onClick={(e) => e.preventDefault()} aria-label="Pinterest">𝒫</a>
            <a href="#ig" onClick={(e) => e.preventDefault()} aria-label="Instagram">◎</a>
          </div>
          <div className="cb-newsletter-label">SUBSCRIBE TO OUR MONTHLY NEWSLETTER NOW!</div>
          <div className="cb-copyright">© Cultre Boat Pvt Ltd 2026</div>
        </div>
      </div>
    </footer>
  );
}