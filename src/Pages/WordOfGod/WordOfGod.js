import React, { useState } from "react";
import { Helmet } from "react-helmet-async";
import "./WordOfGod.css";
import dailyBibleVerses from "./../../Data/BibleVerses";
const bibleVerses = [
  {
    id: 1,
    category: "Faith",
    verse:
      "Trust in the Lord with all your heart and lean not on your own understanding.",
    reference: "Proverbs 3:5–6",
  },
  {
    id: 2,
    category: "Hope",
    verse:
      "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you.",
    reference: "Jeremiah 29:11",
  },
  {
    id: 3,
    category: "Peace",
    verse: "Peace I leave with you; my peace I give you.",
    reference: "John 14:27",
  },
  {
    id: 4,
    category: "Prayer",
    verse:
      "Call to me and I will answer you and tell you great and unsearchable things you do not know.",
    reference: "Jeremiah 33:3",
  },
  {
    id: 5,
    category: "Healing",
    verse: "He heals the brokenhearted and binds up their wounds.",
    reference: "Psalm 147:3",
  },
  {
    id: 6,
    category: "Love",
    verse: "We love because He first loved us.",
    reference: "1 John 4:19",
  },
  {
    id: 7,
    category: "Strength",
    verse: "I can do all things through Christ who strengthens me.",
    reference: "Philippians 4:13",
  },
  {
    id: 8,
    category: "Wisdom",
    verse: "If any of you lacks wisdom, you should ask God.",
    reference: "James 1:5",
  },
];

function DailyBibleVerses() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || [],
  );
  const categories = [
    "All",
    "Faith",
    "Hope",
    "Prayer",
    "Healing",
    "Love",
    "Peace",
    "Strength",
    "Wisdom",
  ];

  const filteredVerses = bibleVerses.filter((item) => {
    const matchSearch =
      item.verse.toLowerCase().includes(search.toLowerCase()) ||
      item.reference.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      selectedCategory === "All" ? true : item.category === selectedCategory;
    return matchSearch && matchCategory;
  });
  const copyVerse = (verse) => {
    if (!verse || !verse.verse || !verse.reference) {
      alert("Unable to copy verse.");
      return;
    }
    const text = `${verse.verse}\n\n— ${verse.reference}`;
    navigator.clipboard.writeText(text);
    alert("Verse copied successfully.");
  };
  const shareVerse = (verse) => {
    if (navigator.share) {
      navigator.share({
        title: verse.reference,
        text: `${verse.verse} (${verse.reference})`,
      });
    } else {
      copyVerse(verse);
    }
  };

  const getVerseOfDay = () => {
    const today = new Date();
    const start = new Date(today.getFullYear(), 0, 0);
    const diff = today - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    return dailyBibleVerses[(dayOfYear - 1) % dailyBibleVerses.length];
  };

  const verseOfDay = getVerseOfDay();
  const toggleFavorite = (id) => {
    let updated;
    if (favorites.includes(id)) {
      updated = favorites.filter((item) => item !== id);
    } else {
      updated = [...favorites, id];
    }
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <>
      <Helmet>
        <title>Daily Bible Verses | Yehova Yire Ministries</title>
        <meta
          name="description"
          content="Read inspiring daily Bible verses from Yehova Yire Ministries. Discover scriptures on faith, hope, healing, prayer, peace, wisdom and God's promises."
        />
        <meta
          name="keywords"
          content="Bible Verses, Daily Bible Verses, Word of God, Christian Inspiration, Prayer Scriptures, Bible Promises, Yehova Yire Ministries"
        />
        <meta name="author" content="Yehova Yire Ministries" />
        <meta name="robots" content="index,follow" />
        <link
          rel="canonical"
          href="https://www.yehovayireministries.org/daily-bible-verses"
        />
      </Helmet>
      <section className="bibleHero">
        <div className="heroOverlay"></div>
        <div className="container">
          <div className="heroContent">
            <span className="heroMini">WELCOME TO GOD'S LIVING WORD</span>
            <h3>Words of God</h3>
            <p>
              Discover God's promises, strengthen your faith, and find peace
              through powerful scriptures that inspire hope, healing, wisdom and
              spiritual growth every day.
            </p>
            <div className="heroButtons">
              <a href="#verseDay" className="btn btn-warning">
                Read Today's Verse
              </a>
              <button className="btn btn-outline-light">
                Explore Scriptures
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="daily-scripture">
        <div className="scripture-rays"></div>
        <div className="scripture-circle one"></div>
        <div className="scripture-circle two"></div>
        <div className="container">
          <div className="scripture-heading">
            <span data-aos="fade-up">TODAY'S SCRIPTURE</span>
            <h4 data-aos="fade-up">God's Word For Your Journey</h4>
            <p data-aos="fade-up">
              Let today's Scripture strengthen your heart, encourage your faith,
              and remind you of God's everlasting promises.
            </p>
          </div>
          <div className="scripture-bible" data-aos="fade-up">
            <img
              src={require("../../Assets/christian-prayer-conference.webp")}
              alt="Holy Bible"
            />
          </div>
          <div className="scripture-body" data-aos="fade-up">
            <div className="big-quote">“</div>
            <h3>{verseOfDay.verse}</h3>
            <div className="gold-divider">
              <span></span>
              <i className="fa-solid fa-cross"></i>
              <span></span>
            </div>
            <h4>{verseOfDay.reference}</h4>
          </div>
          <div className="scripture-actions">
            <button onClick={() => copyVerse(verseOfDay)} data-aos="fade-up">
              <i className="fa-regular fa-copy"></i>
              Copy Verse
            </button>
            <button onClick={() => shareVerse(verseOfDay)} data-aos="fade-up">
              <i className="fa-solid fa-share-nodes"></i>
              Share Verse
            </button>
            <button data-aos="fade-up">
              <i className="fa-solid fa-book-open"></i>
              Read Chapter
            </button>
          </div>
          <div className="reflection-box">
            <span data-aos="fade-up">Today's Reflection</span>
            <p data-aos="fade-up">
              God's Word is living and active. Spend a few quiet moments today
              meditating on this Scripture and allow His truth to guide every
              decision you make.
            </p>
          </div>
        </div>
      </section>
      <section className="searchSection">
        <div className="container">
          <div className="searchWrapper">
            <span className="searchMini" data-aos="fade-up">
              Explore Scripture
            </span>
            <h3 data-aos="fade-up">Find God's Word for Every Situation</h3>
            <p data-aos="fade-up">
              Search Bible verses by keyword or browse through carefully
              selected categories to strengthen your faith and encourage your
              heart.
            </p>
            <div className="searchBox" data-aos="fade-up">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                className="form-control"
                placeholder="Search for Faith, Hope, Healing..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="categorySection">
            {categories.map((category) => (
              <button
                key={category}
                className={`categoryBtn ${
                  selectedCategory === category ? "active" : ""
                }`}
                onClick={() => setSelectedCategory(category)}
                data-aos="flip-left"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="verseCollection">
        <div className="container">
          <div className="sectionTitle">
            <span data-aos="fade-up">Scripture Collection</span>
            <h3 data-aos="fade-up">Browse Bible Verses</h3>
          </div>
          <div className="row g-4">
            {filteredVerses.slice(0, visibleCount).map((item, index) => (
              <div className="col-lg-4 col-md-6" key={index} data-aos="flip-up">
                <div className="verseItem">
                  <div className="verseTop">
                    <span className="verseCategory">{item.category}</span>
                    <button onClick={() => toggleFavorite(item.id)}>
                      <i
                        className={
                          favorites.includes(item.id)
                            ? "fa-solid fa-heart"
                            : "fa-regular fa-heart"
                        }
                      />
                    </button>
                  </div>
                  <p>{item.verse}</p>
                  <h5>{item.reference}</h5>
                  <div className="verseActions">
                    <button onClick={() => copyVerse(item)}>
                      <i className="fa-regular fa-copy"></i>
                    </button>
                    <button onClick={() => shareVerse(item)}>
                      <i className="fa-solid fa-share"></i>
                    </button>
                    <button>Read Chapter</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="loadMore">
            {visibleCount < filteredVerses.length && (
              <button
                className="btn"
                onClick={() => setVisibleCount(visibleCount + 6)}
                data-aos="flip-left"
              >
                Load More Scriptures
              </button>
            )}
          </div>
        </div>
      </section>
      <section className="prayerCTA">
        <div className="container">
          <div className="ctaContent">
            <span data-aos="fade-up">Need Someone To Pray With You?</span>
            <h3 data-aos="fade-up">God Listens To Every Prayer</h3>
            <p data-aos="fade-up">
              No matter what you are going through, our ministry would be
              honored to stand with you in prayer.
            </p>
            <a href="/contact" className="btn btn-warning" data-aos="flip-left">
              Submit Prayer Request
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default DailyBibleVerses;
