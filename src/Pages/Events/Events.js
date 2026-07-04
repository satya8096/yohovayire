import React, { useState } from "react";
import { companyName, companyUrl } from "../../Data/BrandData";
import { Helmet } from "react-helmet-async";
import WorshipVideos from "../../Components/WorshipVideos";
import "./Events.css";
import "./../Home/Home.css";

const galleryImages = [
  {
    id: 1,
    image: require("./../../Assets/christian-ministry-event.webp"),
    title: "Sunday Worship",
    category: "Worship",
    date: "12 January 2025",
  },

  {
    id: 2,
    image: require("./../../Assets/holy-bible-prayer.webp"),
    title: "Prayer Meeting",
    category: "Prayer",
    date: "20 February 2025",
  },

  {
    id: 3,
    image: require("./../../Assets/christian-scripture-reading.webp"),
    title: "Youth Fellowship",
    category: "Youth",
    date: "05 March 2025",
  },

  {
    id: 4,
    image: require("./../../Assets/christian-ministry-event.webp"),
    title: "Revival Meeting",
    category: "Revival",
    date: "12 April 2025",
  },

  {
    id: 5,
    image: require("./../../Assets/christian-youth-fellowship.webp"),
    title: "Christmas Celebration",
    category: "Special",
    date: "25 December 2025",
  },

  {
    id: 6,
    image: require("./../../Assets/christian-revival-meeting.webp"),
    title: "Community Outreach",
    category: "Outreach",
    date: "18 June 2025",
  },
  {
    id: 7,
    image: require("./../../Assets/yehova-yire-church-auditorium.webp"),
    title: "Community Outreach",
    category: "Outreach",
    date: "18 June 2025",
  },
  {
    id: 8,
    image: require("./../../Assets/pastor-j-emmanuel-paul-preaching.webp"),
    title: "Community Outreach",
    category: "Outreach",
    date: "18 June 2025",
  },
];

function FeaturedEvent() {
  const [category, setCategory] = useState("All");
  const filteredImages =
    category === "All"
      ? galleryImages
      : galleryImages.filter((item) => item.category === category);

  return (
    <>
      <Helmet>
        <title>
          Church Events | Yehova Yire Ministries | Worship, Revival & Prayer
          Meetings
        </title>
        <meta
          name="description"
          content="Explore upcoming church events at Yehova Yire Ministries, including worship services, revival meetings, prayer gatherings, youth programs, Bible studies, conferences, and Gospel outreach led by Pastor J. Emmanuel Paul."
        />
        <meta
          name="keywords"
          content="
  Yehova Yire Ministries Events,
  Church Events,
  Christian Events,
  Worship Service,
  Revival Meeting,
  Prayer Meeting,
  Bible Study,
  Christian Conference,
  Gospel Meeting,
  Youth Fellowship,
  Church Programs,
  Christian Ministry Events,
  Pastor J Emmanuel Paul,
  Christian Gathering,
  Church in India,
  Worship Conference
  "
        />
        <meta name="author" content="Yehova Yire Ministries" />
        <meta name="robots" content="index,follow" />\
        <meta name="language" content="English" />
        <meta name="revisit-after" content="3 days" />
        <link rel="canonical" href={`${companyUrl}/events`} />
      </Helmet>
      <Helmet>
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Upcoming Church Events | Yehova Yire Ministries"
        />
        <meta
          property="og:description"
          content="Join worship services, revival meetings, youth conferences, Bible studies and prayer gatherings hosted by Yehova Yire Ministries."
        />
        <meta property="og:url" content={`${companyUrl}/events`} />
        <meta property="og:image" content={`${companyUrl}/events`} />
        <meta property="og:site_name" content="Yehova Yire Ministries" />
      </Helmet>
      <section className="featured-event py-5" style={{ marginTop: "4rem" }}>
        <div className="container">
          <div className="event-wrapper">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <div className="event-poster">
                  <img
                    src={require("./../../Assets/christian-youth-fellowship.webp")}
                    alt="Revival Conference"
                    className="img-fluid"
                  />
                  <span className="live-badge">● Upcoming Event</span>
                </div>
              </div>
              <div className="col-lg-6">
                <span className="event-tag" data-aos="fade-left">
                  Annual Revival Conference 2026
                </span>
                <h4 className="event-title-section1" data-aos="fade-left">
                  Experience the Power of Worship, Prayer & God's Presence
                </h4>
                <p data-aos="fade-left">
                  Join thousands of believers for a powerful weekend filled with
                  worship, biblical teaching, healing prayers and spiritual
                  revival.
                </p>
                <div className="event-info">
                  <div className="info-card" data-aos="fade-left">
                    <i className="fas fa-calendar-alt"></i>
                    <div>
                      <h6>Date</h6>
                      <span>15 August 2026</span>
                    </div>
                  </div>
                  <div className="info-card" data-aos="fade-left">
                    <i className="fas fa-clock"></i>
                    <div>
                      <h6>Time</h6>
                      <span>6:00 PM</span>
                    </div>
                  </div>
                  <div className="info-card" data-aos="fade-left">
                    <i className="fas fa-location-dot"></i>
                    <div>
                      <h6>Venue</h6>
                      <span>{companyName}</span>
                    </div>
                  </div>
                </div>
                <div className="event-buttons">
                  <button className="btn btn-warning" data-aos="fade-left">
                    Register Now
                  </button>
                  <button
                    className="btn btn-outline-light"
                    data-aos="fade-left"
                  >
                    Watch Promo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="event-video-section">
        <div className="container">
          <WorshipVideos />
        </div>
      </section>
      <section className="event-gallery-section">
        <div className="container">
          <div className="gallery-heading" data-aos="fade-up">
            <span>Ministry Gallery</span>
            <h4>Witness God's Presence Through Every Gathering</h4>
            <p>
              Every photograph tells a story of worship, prayer, faith, and
              transformed lives. Explore memorable moments from Yehova Yire
              Ministries.
            </p>
          </div>
          <div className="gallery-filter">
            {[
              "All",
              "Worship",
              "Prayer",
              "Youth",
              "Revival",
              "Outreach",
              "Special",
            ].map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
                data-aos="flip-left"
              >
                {item}
              </button>
            ))}
          </div>
          <div className="gallery-grid">
            {filteredImages.map((item) => (
              <div
                className="gallery-card"
                key={item.id}
                data-aos="fade-up"
                data-aos-duration="3000"
              >
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="gallery-overlay">
                  <span>{item.category}</span>
                  <h4>{item.title}</h4>
                  <p>{item.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default FeaturedEvent;
