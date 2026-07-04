import React from "react";
import donateBg from "./../../Assets/support-yehova-yire-ministries-donation.webp";
import RazorpayButton from "../../Components/RazorpayButton";
import { Link } from "react-router-dom";
import {
  accountName,
  accountNo,
  bankName,
  companyName,
  companyUrl,
  IFSCcode,
  upiId,
} from "../../Data/BrandData";
import { Helmet } from "react-helmet-async";
import "./Donation.css";

function Donation() {
  return (
    <section
      className="donate-hero"
      style={{
        backgroundImage: `linear-gradient(rgba(5,15,35,.82),rgba(5,15,35,.88)),url(${donateBg})`,
      }}
    >
      <Helmet>
        <title>
          Support Yehova Yire Ministries | Donate to Advance God's Kingdom
        </title>

        <meta
          name="description"
          content="Support Yehova Yire Ministries by making a secure online donation. Your generosity helps us share the Gospel of Jesus Christ through worship services, prayer ministry, evangelism, Bible teaching, youth ministry, and community outreach led by Pastor J. Emmanuel Paul."
        />

        <meta
          name="keywords"
          content="
  Donate to Yehova Yire Ministries,
  Christian Donations,
  Church Donation,
  Support Christian Ministry,
  Online Church Giving,
  Donate to Church,
  Gospel Ministry,
  Worship Ministry,
  Prayer Ministry,
  Bible Ministry,
  Christian Outreach,
  Evangelism,
  Tithes and Offerings,
  Pastor J Emmanuel Paul,
  Christian Giving,
  Church in India
  "
        />
        <meta name="author" content="Yehova Yire Ministries" />
        <meta name="robots" content="index,follow" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <link rel="canonical" href={`${companyUrl}/donate`} />
      </Helmet>
      <Helmet>
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Support Yehova Yire Ministries" />
        <meta
          property="og:description"
          content="Your generous donation helps Yehova Yire Ministries share the Gospel, support worship services, prayer ministry, evangelism, and community outreach."
        />
        <meta property="og:url" content={`${companyUrl}/donate`} />
        <meta property="og:image" content={`${companyUrl}/donate`} />
        <meta property="og:site_name" content="Yehova Yire Ministries" />
      </Helmet>
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <span className="hero-tag" data-aos="fade-up">
              ❤ Support {companyName}
            </span>
            <h4 data-aos="fade-up">
              Your Generosity
              <span> Changes Lives</span>
            </h4>
            <p data-aos="fade-up">
              Every donation made to Yehova Yire Ministries supports our mission
              of sharing the Gospel of Jesus Christ through worship services,
              prayer ministry, biblical teaching, evangelism, youth programs,
              and community outreach. Your generous giving enables us to
              continue serving people with compassion, faith, and hope while
              expanding the reach of God's Word.
            </p>
            <div className="hero-buttons">
              <Link className="btn btn-warning" data-aos="flip-left">
                Donate Now
              </Link>
              <button className="btn btn-outline-light" data-aos="flip-left">
                Learn More
              </button>
            </div>
            <div className="scripture-card" data-aos="fade-up">
              <i className="fas fa-book-bible"></i>
              <div>
                <h5>2 Corinthians 9:7</h5>
                <p>God loves a cheerful giver.</p>
              </div>
            </div>
            <div className="donate-stats">
              <div>
                <h4>1500+</h4>
                <span>Families Helped</span>
              </div>
              <div>
                <h4>320+</h4>
                <span>Prayer Meetings</span>
              </div>
              <div>
                <h4>25+</h4>
                <span>Mission Programs</span>
              </div>
            </div>
            <div className="impact-section mt-5">
              <div className="impact-header">
                <span data-aos="fade-up">OUR MISSION</span>
                <h4 data-aos="fade-up">Your Gift Makes an Impact</h4>
                <p data-aos="fade-up">
                  Every contribution helps us reach more lives with the love of
                  Jesus Christ through worship, outreach, education, and
                  compassionate care.
                </p>
              </div>
              <div className="row g-4">
                <div className="col-md-6" data-aos="fade-up">
                  <div className="impact-card">
                    <div className="impact-icon">
                      <i className="fas fa-church"></i>
                    </div>
                    <h4>Church Ministry</h4>
                    <p>
                      Supporting worship services, ministry programs, and church
                      development.
                    </p>
                  </div>
                </div>
                <div className="col-md-6" data-aos="fade-up">
                  <div className="impact-card">
                    <div className="impact-icon">
                      <i className="fas fa-book-bible"></i>
                    </div>
                    <h4>Bible Teaching</h4>
                    <p>
                      Helping spread God's Word through Bible studies and
                      discipleship.
                    </p>
                  </div>
                </div>
                <div className="col-md-6" data-aos="fade-up">
                  <div className="impact-card">
                    <div className="impact-icon">
                      <i className="fas fa-hands-praying"></i>
                    </div>
                    <h4>Prayer Ministry</h4>
                    <p>
                      Supporting prayer meetings, counseling, and spiritual
                      care.
                    </p>
                  </div>
                </div>
                <div className="col-md-6" data-aos="fade-up">
                  <div className="impact-card">
                    <div className="impact-icon">
                      <i className="fas fa-hand-holding-heart"></i>
                    </div>
                    <h4>Community Outreach</h4>
                    <p>
                      Providing food, care, and hope to families and communities
                      in need.
                    </p>
                  </div>
                </div>
              </div>
              <div className="quote-box" data-aos="fade-up">
                <i className="fas fa-quote-left"></i>
                <p>
                  "Give, and it will be given to you. A good measure, pressed
                  down, shaken together and running over, will be poured into
                  your lap."
                </p>
                <span>Luke 6:38</span>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="donation-card">
              <h4 className="donation-title" data-aos="fade-up">
                Support {companyName}
              </h4>
              <p className="donation-text" data-aos="fade-up">
                Scan the QR Code using any UPI application to make your
                contribution securely.
              </p>
              <div className="qr-wrapper" data-aos="fade-up">
                <img
                  src={require("./../../Assets/QR_code_for_donation.webp")}
                  alt="UPI QR"
                  className="qr-image"
                />
              </div>
              <div className="upi-support-card" data-aos="fade-up">
                <div className="upi-icon">
                  <i className="fas fa-qrcode"></i>
                </div>
                <h5>Scan with Any UPI App</h5>
                <p>
                  Google Pay • PhonePe • Paytm • BHIM • Amazon Pay • Any UPI
                  Enabled App
                </p>
              </div>
              <div className="pb-5" id="razorpay-btn">
                <div className="payment-guide">
                  <p className="payment-text" data-aos="fade-up">
                    Please click the button below to make a secure donation.
                  </p>
                  <div className="scroll-arrow" data-aos="fade-up">
                    <i className="fas fa-chevron-down arrow1"></i>
                    <i className="fas fa-chevron-down arrow2"></i>
                    <i className="fas fa-chevron-down arrow3"></i>
                  </div>
                </div>
                <RazorpayButton />
              </div>
              <div className="upi-box" data-aos="zoom-in">
                <div>
                  <small>UPI ID</small>
                  <h6>{upiId}</h6>
                </div>
                <button
                  className="copy-btn"
                  onClick={() => {
                    navigator.clipboard.writeText(upiId);
                    alert("UPI ID Copied");
                  }}
                >
                  <i className="fas fa-copy"></i>
                </button>
              </div>
              <div className="bank-box" data-aos="zoom-in">
                <h5>Bank Transfer</h5>
                <ul>
                  <li>
                    <strong>Account Name :</strong> {accountName}
                  </li>
                  <li>
                    <strong>Bank :</strong> {bankName}
                  </li>
                  <li>
                    <strong>Account No :</strong> {accountNo}
                  </li>
                  <li>
                    <strong>IFSC :</strong> {IFSCcode}
                  </li>
                </ul>
              </div>
              <div className="secure-payment" data-aos="fade-up">
                <i className="fas fa-shield-alt"></i>
                100% Safe & Secure Donation
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Donation;
