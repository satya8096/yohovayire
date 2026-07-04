import React from "react";
import heroImg from "./../../Assets/invite-pastor-j-emmanuel-paul.webp";
import PrayerRequestForm from "../../Components/PrayerRequestForm";
import InviteMinistryForm from "../../Components/InviteForm";
import {
  companyAddress,
  companyEmail,
  companyName,
  companyUrl,
  contactNumber,
} from "../../Data/BrandData";
import { Helmet } from "react-helmet-async";
import "./Contact.css";

function Contact() {
  return (
    <>
      <Helmet>
        <title>
          Contact Yehova Yire Ministries | Prayer Requests, Ministry Invitations
          & Support
        </title>

        <meta
          name="description"
          content="Contact Yehova Yire Ministries for prayer requests, ministry invitations, worship services, spiritual guidance, and general enquiries. Connect with Pastor J. Emmanuel Paul and our ministry team to share your prayer needs or invite our ministry to your church or Christian event."
        />

        <meta
          name="keywords"
          content="
Yehova Yire Ministries Contact,
Prayer Request,
Christian Prayer,
Church Contact,
Invite Pastor,
Invite Ministry,
Christian Church Contact,
Pastor J Emmanuel Paul,
Church Prayer Support,
Christian Ministry,
Prayer Ministry,
Church Enquiry,
Christian Event Invitation,
Church in India,
Gospel Ministry,
Spiritual Guidance,
Worship Ministry,
Bible Teaching
"
        />

        <meta name="author" content="Yehova Yire Ministries" />

        <meta name="robots" content="index,follow" />

        <meta name="language" content="English" />

        <meta name="revisit-after" content="7 days" />

        <link rel="canonical" href={`${companyUrl}/contact`} />
      </Helmet>
      <Helmet>
        <meta property="og:type" content="website" />

        <meta property="og:title" content="Contact Yehova Yire Ministries" />

        <meta
          property="og:description"
          content="Reach Yehova Yire Ministries for prayer requests, ministry invitations, worship services, and Christian fellowship."
        />

        <meta property="og:url" content={`${companyUrl}/contact`} />

        <meta property="og:image" content={`${companyUrl}/contact`} />

        <meta property="og:site_name" content="Yehova Yire Ministries" />
      </Helmet>
      <section
        className="contact-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(5,12,25,.85), rgba(5,12,25,.88)), url(${heroImg})`,
        }}
      >
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-7">
              <span className="hero-badge" data-aos="fade-up">
                ✨ Connect With {companyName}
              </span>
              <h4 data-aos="fade-up">
                We Would Love
                <span className="mt-3">To Pray With You</span>
              </h4>
              <p data-aos="fade-up">
                Whether you have a prayer request, want to invite our ministry,
                or simply wish to connect with us, we are here to serve you with
                love, faith, and compassion.
              </p>
              <div className="hero-buttons">
                <a
                  href="#prayer"
                  className="btn btn-warning"
                  data-aos="flip-left"
                >
                  Prayer Request
                </a>
                <a
                  href="#invite"
                  className="btn btn-outline-light"
                  data-aos="flip-left"
                >
                  Invite Ministry
                </a>
              </div>
              <div className="hero-verse" data-aos="fade-up">
                <i className="fas fa-book-bible"></i>
                <div>
                  <h6>Philippians 4:6</h6>
                  <p>
                    "Do not be anxious about anything, but in every situation,
                    by prayer and petition, with thanksgiving, present your
                    requests to God."
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-5" data-aos="zoom-in-up">
              <div className="contact-glass-card">
                <div className="contact-icon">
                  <i className="fas fa-church"></i>
                </div>
                <h3>Contact Ministry</h3>
                <p>
                  Our team is available to pray with you, answer your questions,
                  and help you grow in faith.
                </p>
                <div className="mini-contact">
                  <div>
                    <i className="fas fa-phone-alt"></i>
                    <span>{contactNumber}</span>
                  </div>
                  <div>
                    <i className="fas fa-envelope"></i>
                    <span>{companyEmail}</span>
                  </div>
                  <div>
                    <i className="fas fa-location-dot"></i>
                    <span>{companyAddress}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="circle one"></div>
        <div className="circle two"></div>
      </section>
      <PrayerRequestForm />
      <InviteMinistryForm />
    </>
  );
}

export default Contact;
