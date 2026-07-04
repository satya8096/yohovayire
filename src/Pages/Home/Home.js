import React from "react";
import WorshipVideos from "../../Components/WorshipVideos";
import "./Home.css";
import {
  companyLocationMaps,
  companyName,
  companyUrl,
} from "./../../Data/BrandData";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

function Home() {
  return (
    <section className="hero-section">
      <Helmet>
        <title>
          Yehova Yire Ministries | Spirit-Filled Church | Worship, Prayer &
          Gospel Ministry
        </title>

        <meta
          name="description"
          content="Welcome to Yehova Yire Ministries, a Christ-centered church founded in 2018 by Pastor J. Emmanuel Paul. Join us for worship services, prayer meetings, revival gatherings, biblical teaching, youth ministry, healing prayers, and community outreach."
        />

        <meta
          name="keywords"
          content="Yehova Yire Ministries, Church, Christian Church, Worship, Prayer, Gospel, Jesus Christ, Bible Study, Revival Meetings, Christian Ministry, Pastor J Emmanuel Paul, Church in India, Evangelism, Healing Prayer, Christian Fellowship"
        />

        <meta name="author" content="Yehova Yire Ministries" />

        <meta name="robots" content="index, follow" />

        <link rel="canonical" href={companyUrl} />

        <meta name="geo.region" content="IN" />
        <meta name="geo.country" content="India" />
        <meta name="language" content="English" />
        <meta
          name="geo.placename"
          content="Hyderabad, Banglore, Andhra Pradesh"
        />
      </Helmet>
      <div
        id="heroCarousel"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="5000"
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="0"
            className="active"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="1"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="2"
          ></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <div className="hero-slide hero-slider-1-img">
              <div className="overlay"></div>
              <div className="container">
                <div className="hero-content" data-aos="fade-up">
                  <span className="hero-tag">Welcome To {companyName}</span>
                  <h3>
                    Transforming Lives Through Faith, <br /> Worship & Prayer
                  </h3>
                  <p>
                    Sharing the Gospel of Jesus Christ, bringing hope, healing
                    and salvation to communities around the world.
                  </p>
                  <div className="hero-btns">
                    <Link className="btn btn-warning" to="/events">
                      Join Worship
                    </Link>
                    <button className="btn btn-outline-light">
                      Watch Worship
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="hero-slide hero-slider-2-img">
              <div className="overlay"></div>
              <div className="container">
                <div className="hero-content">
                  <span className="hero-tag">Experience God's Presence</span>
                  <h3>Worship. Prayer. Revival. Healing.</h3>
                  <p>
                    A Christ-centered ministry dedicated to spiritual growth and
                    outreach.
                  </p>
                  <div className="hero-btns">
                    <button className="btn btn-warning">Join Us</button>
                    <button className="btn btn-outline-light">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="hero-slide hero-slider-3-img">
              <div className="overlay"></div>
              <div className="container">
                <div className="hero-content">
                  <span className="hero-tag">Growing Together In Christ</span>
                  <h3>Reaching Families, Changing Lives</h3>
                  <p>
                    Join our community of believers as we worship, pray and
                    serve together.
                  </p>
                  <div className="hero-btns">
                    <button className="btn btn-warning">Get Connected</button>
                    <button className="btn btn-outline-light">
                      Contact Us
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>
      <section className="welcome-section py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="welcome-images">
                <img
                  src={require("./../../Assets/invite-pastor-j-emmanuel-paul.webp")}
                  alt="Church Worship"
                  className="img-main img-fluid"
                />
                <img
                  src={require("./../../Assets/pastor-j-emmanuel-paul-yehova-yire-ministries.webp")}
                  alt="Prayer"
                  className="img-second img-fluid"
                  data-aos="flip-left"
                />
                <div className="experience-box" data-aos="flip-right">
                  <h2>{new Date().getFullYear() - 2018}+</h2>
                  <span>Years of Ministry</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6 overflow-hidden">
              <span className="section-subtitle">
                Welcome to {companyName} – Worship, Prayer & Growing in Christ
              </span>
              <h4
                className="section-title"
                style={{ textTransform: "capitalize" }}
              >
                SHARING GOD'S LOVE,
                <br />
                TRANSFORMING LIVES THROUGH CHRIST
              </h4>
              <p className="section-text">
                Yehova Yire Ministries is committed to proclaiming the Gospel of
                Jesus Christ, strengthening believers through biblical teaching,
                heartfelt worship, and compassionate community outreach.
              </p>
              <p className="section-text">
                We believe every person is created with purpose and that through
                faith, prayer, and God's Word, lives can be renewed, restored,
                and transformed.
              </p>
              <div className="row mt-4">
                <div className="col-sm-6 mb-3" data-aos="zoom-in-left">
                  <div className="feature-card">
                    <i className="fas fa-cross"></i>
                    <div>
                      <h5>Biblical Teaching</h5>
                      <p>Growing together through God's Word.</p>
                    </div>
                  </div>
                </div>
                <div className="col-sm-6 mb-3" data-aos="zoom-in-left">
                  <div className="feature-card">
                    <i className="fas fa-hands-praying"></i>
                    <div>
                      <h5>Prayer Ministry</h5>
                      <p>United in faith and prayer.</p>
                    </div>
                  </div>
                </div>
                <div className="col-sm-6 mb-3" data-aos="zoom-in-left">
                  <div className="feature-card">
                    <i className="fa-solid fa-users"></i>
                    <div>
                      <h5>Community Outreach</h5>
                      <p>Serving families with compassion.</p>
                    </div>
                  </div>
                </div>
                <div className="col-sm-6 mb-3" data-aos="zoom-in-left">
                  <div className="feature-card">
                    <i className="fas fa-dove"></i>
                    <div>
                      <h5>Spirit Filled Worship</h5>
                      <p>Experiencing God's presence together.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <WorshipVideos />
      <section className="faith-section">
        <div className="container">
          <div className="faith-card">
            <div className="row align-items-center">
              <div className="col-lg-7">
                <span className="faith-subtitle">
                  Your Journey Starts Today
                </span>
                <h4 style={{ textTransform: "capitalize" }}>
                  Experience God's Love, Hope & Transformation
                </h4>
                <p>
                  At Yehova Yire Ministries, we believe that every person has a
                  purpose in God's plan. Whether you are seeking prayer, looking
                  for a church family, or beginning your walk with Christ, you
                  are always welcome here.
                </p>
                <div className="verse-box">
                  <i className="fas fa-book-bible"></i>
                  <div>
                    <h5>Jeremiah 29:11</h5>
                    <p>
                      "For I know the plans I have for you," declares the Lord,
                      "plans to prosper you and not to harm you, plans to give
                      you hope and a future."
                    </p>
                  </div>
                </div>
                <div className="faith-buttons">
                  <Link to={companyLocationMaps} className="btn btn-warning">
                    Visit Our Church
                  </Link>
                  <Link to={"/contact"} className="btn btn-outline-light">
                    Request Prayer
                  </Link>
                </div>
              </div>
              <div className="col-lg-5">
                <div className="faith-right">
                  <div data-aos="zoom-in">
                    <div className="stat-box">
                      <h3>5000+</h3>
                      <span>Lives Touched</span>
                    </div>
                  </div>
                  <div data-aos="zoom-in">
                    <div className="stat-box">
                      <h3>300+</h3>
                      <span>Worship Services</span>
                    </div>
                  </div>
                  <div data-aos="zoom-in">
                    <div className="stat-box">
                      <h3>1500+</h3>
                      <span>Prayer Requests</span>
                    </div>
                  </div>
                  <div data-aos="zoom-in">
                    <div className="stat-box">
                      <h3>24/7</h3>
                      <span>Prayer Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}

export default Home;
