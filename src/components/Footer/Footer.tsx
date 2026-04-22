
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-about">
          <h2>Little Learners</h2>
          <p>
            We believe in the power of play to foster creativity, problem-solving skills, and imagination.
          </p>
          <ul className="contact-info">
            <li><img src="assets/img/Icon (19).png"/> hello@littlelearners.com</li>
            <li><img src='assets/img/Icon (18).png'/> +91 91813 23 2309</li>
            <li><img src='assets/img/Icon (17).png'/> Somewhere in the World</li>
          </ul>
        </div>

        <div className="footer-links">
          <div>
            <h3>Home</h3>
            <ul>
              <li>Features</li>
              <li>Our Testimonials</li>
              <li>FAQ</li>
            </ul>
          </div>
          <div>
            <h3>About Us</h3>
            <ul>
              <li>Our Mission</li>
              <li>Our Vision</li>
              <li>Awards and Recognitions</li>
              <li>History</li>
              <li>Teachers</li>
            </ul>
          </div>
          <div>
            <h3>Academics</h3>
            <ul>
              <li>Special Features</li>
              <li>Gallery</li>
            </ul>
          </div>
          <div>
            <h3>Contact Us</h3>
            <ul>
              <li>Information</li>
              <li>Map & Direction</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-policies">
          <span>Terms of Service</span>
          <span>Privacy Policy</span>
          <span>Cookie Policy</span>
        </div>
        <div className="social-icons">
          <span><img src='assets/img/Icon (14).png'/></span>
          <span><img src='assets/img/Icon (15).png'/></span>
          <span><img src='assets/img/Icon (16).png'/></span>
        </div>
        </div>
        <p className="copy">© 2023 Little Learners Academy. All rights reserved.</p>
      
    </footer>
  );
};

export default Footer;