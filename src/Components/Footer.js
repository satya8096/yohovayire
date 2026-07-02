import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  companyAddress,
  companyEmail,
  companyFacebook,
  companyInstagram,
  companyName,
  companyWhatsapp,
  companyYoutube,
  contactNumber,
} from "../Data/BrandData";

function Footer() {
  useEffect(() => {
    const button = document.getElementById("backToTop");

    const handleScroll = () => {
      if (window.scrollY > 300) {
        button.classList.add("show");
      } else {
        button.classList.remove("show");
      }
    };

    window.addEventListener("scroll", handleScroll);

    button.onclick = () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    };

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <footer className="footer-section">
        <div className="container">
          <div className="row gy-5">
            <div className="col-lg-4 col-md-6">
              <div className="footer-logo-img-container col-lg-4 col-md-6">
                <img
                  src={require("./../Assets/yehova-yire-ministries-logo_img.webp")}
                  alt="gospel meeting jesus christ"
                />
              </div>
              <p>
                Sharing the love of Jesus Christ through worship, prayer,
                biblical teaching and community outreach. Our mission is to
                transform lives by the power of God.
              </p>
              <div className="footer-social">
                <a href={companyFacebook}>
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href={companyInstagram}>
                  <i className="fab fa-instagram"></i>
                </a>
                <a href={companyYoutube}>
                  <i className="fab fa-youtube"></i>
                </a>
                <a href={companyWhatsapp}>
                  <i className="fab fa-whatsapp"></i>
                </a>
              </div>
            </div>
            <div className="col-lg-2 col-md-6">
              <h5>Quick Links</h5>
              <ul>
                <li>
                  <a href="/">Home</a>
                </li>
                <li>
                  <a href="/about">About</a>
                </li>
                <li>
                  <a href="/events">Events</a>
                </li>
                <li>
                  <a href="/donate">Donate</a>
                </li>
                <li>
                  <a href="/contact">Contact</a>
                </li>
              </ul>
            </div>
            <div className="col-lg-3 col-md-6">
              <h5>Service Timings</h5>
              <ul className="service-list">
                <li>
                  <strong>Sunday Worship</strong>
                  <span>09:00 AM</span>
                </li>
                <li>
                  <strong>Bible Study</strong>
                  <span className="text-nowrap">Wednesday 07:00 PM</span>
                </li>
                <li>
                  <strong>Prayer Meeting</strong>
                  <span>Friday 06:30 PM</span>
                </li>
                <li>
                  <strong>Youth Fellowship</strong>
                  <span className="text-nowrap">Saturday 05:00 PM</span>
                </li>
              </ul>
            </div>
            <div className="col-lg-3 col-md-6">
              <h5>Contact Us</h5>
              <p>
                <i className="bi bi-geo-alt-fill me-2"></i>
                {companyAddress}
              </p>
              <p>
                <i className="bi bi-telephone-fill me-2"></i>+{contactNumber}
              </p>
              <p>
                <i className="bi bi-envelope-fill me-2"></i>
                {companyEmail}
              </p>
            </div>
          </div>
          <hr />
          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} {companyName}. All Rights Reserved.
            </p>
            <Link to={"https://nexgenwebdesigns.com"}>
              Designed with ❤️ by NexGen Web Designs
            </Link>
          </div>
        </div>
      </footer>
      <button id="backToTop">↑</button>
    </>
  );
}

export default Footer;
