import React from "react";
import heroImg from "../../Assets/yehova-yire-ministries-established-2018.webp";
import { companyName, companyUrl } from "../../Data/BrandData";
import { Helmet } from "react-helmet-async";
import "./About.css";

function About() {
  return (
    <>
      <Helmet>
        <title>
          About Yehova Yire Ministries | Our Mission, Vision & Founder
        </title>
        <meta
          name="description"
          content="Learn about Yehova Yire Ministries, founded in 2018 by Pastor J. Emmanuel Paul. Discover our mission, vision, beliefs, worship services, prayer ministry, outreach programs, and commitment to sharing the Gospel of Jesus Christ."
        />
        <meta
          name="keywords"
          content="
About Yehova Yire Ministries,
Pastor J Emmanuel Paul,
Christian Church,
Church Ministry,
Bible Teaching,
Prayer Ministry,
Church Vision,
Church Mission,
Worship Services,
Christian Fellowship,
Church in India,
Evangelism,
Christian Outreach,
Revival Meetings,
Jesus Christ,
Church Founder
"
        />
        <meta name="author" content="Yehova Yire Ministries" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <link rel="canonical" href={`${companyUrl}/about`} />
      </Helmet>
      <Helmet>
        <meta property="og:type" content="website" />
        <meta property="og:title" content="About Yehova Yire Ministries" />
        <meta
          property="og:description"
          content="Founded in 2018 by Pastor J. Emmanuel Paul, Yehova Yire Ministries exists to glorify God through worship, prayer, discipleship, evangelism, and compassionate community service."
        />
        <meta property="og:url" content={`${companyUrl}/about`} />
        <meta property="og:image" content={`${companyUrl}/about`} />
        <meta property="og:site_name" content="Yehova Yire Ministries" />
      </Helmet>
      <section
        className="about-hero"
        style={{
          backgroundImage: `url(${heroImg})`,
        }}
      >
        <div className="about-overlay"></div>
        <div className="container pt-5">
          <div className="hero-content" data-aos="fade-up">
            <span className="hero-tag">Welcome To {companyName}</span>
            <h4>Growing Together In Faith & God's Love</h4>
            <p>
              We exist to glorify Jesus Christ by leading people into a deeper
              relationship with God through worship, prayer, discipleship and
              compassionate service.
            </p>
          </div>
        </div>
      </section>
      <div className="ministry-story">
        <div className="story-line"></div>
        <div className="story-content">
          <div>
            <h4>Our Foundation</h4>
            <div className="paster-image-about-section">
              <img
                src={require("./../../Assets/paster.webp")}
                alt="christmas celebration church"
              />
            </div>
          </div>
          <div>
            {" "}
            <p>
              <strong>{companyName}</strong> was founded in
              <strong> 2018</strong> by
              <strong> Pastor J. Emmanuel Paul</strong> with a vision to
              proclaim the Gospel of Jesus Christ and help people experience
              God's unconditional love through worship, prayer, and the teaching
              of His Holy Word.
            </p>
            <p>
              From humble beginnings, the ministry has continued to grow through
              God's grace, becoming a place where individuals and families
              gather to worship, seek spiritual guidance, and experience
              transformation through the power of Jesus Christ.
            </p>
            <p>
              Every worship service, prayer meeting, outreach program, and
              revival gathering reflects our commitment to serving God with
              excellence while bringing hope, healing, peace, and encouragement
              to every life we touch.
            </p>
            <p>
              Our desire is to build a Christ-centered community where people
              from all walks of life can grow in faith, discover their God-given
              purpose, and become faithful disciples who impact the world with
              the love of Christ.
            </p>
            <h5 className="scripture">
              “Trust in the Lord with all your heart and lean not on your own
              understanding.”
            </h5>
            <span className="verse">Proverbs 3:5–6</span>
          </div>
        </div>
      </div>
      <section className="values-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-tag">Our Core Values</span>
            <h2>Serving God With Excellence</h2>
          </div>
          <div className="row g-4">
            {[
              {
                icon: "fa-cross",
                title: "Christ Centered",
                text: "Jesus Christ is the foundation of everything we do.",
              },
              {
                icon: "fa-hands-praying",
                title: "Prayer",
                text: "We believe prayer changes lives and strengthens faith.",
              },
              {
                icon: "fa-dove",
                title: "Worship",
                text: "Passionate worship that glorifies God.",
              },
              {
                icon: "fa-heart",
                title: "Love",
                text: "Serving everyone with compassion and grace.",
              },
              {
                icon: "fa-solid fa-users",
                title: "Community",
                text: "Growing together as one family in Christ.",
              },
              {
                icon: "fa-earth-asia",
                title: "Evangelism",
                text: "Sharing the Gospel with people everywhere.",
              },
            ].map((item, index) => (
              <div className="col-lg-4 col-md-6" key={index} data-aos="zoom-in">
                <div className="value-card">
                  <div className="icon">
                    <i className={`fa-solid ${item.icon}`}></i>
                  </div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
