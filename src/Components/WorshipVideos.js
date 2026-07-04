import React, { useState } from "react";
const videos = [
  {
    id: "pCN12R6mVZg",
    title: "LIVE Worship & Message",
    speaker: "Yehova Yire Ministries",
  },

  {
    id: "GosxYBfrel0",
    title: "“Sevisuvenu” Official Video",
    speaker: "Video Song",
  },

  {
    id: "DmAKOfkFcP0",
    title: "God Bless you",
    speaker: "Message",
  },

  {
    id: "W9Izy9GkfdY",
    title: "New Kannada Worship Song",
    speaker: "Worship song",
  },
];

function WorshipVideos() {
  const [currentVideo, setCurrentVideo] = useState(videos[0]);

  const [play, setPlay] = useState(false);

  return (
    <section className="worship-section overflow-hidden">
      <div className="container">
        <div className="section-heading">
          <span>Watch & Worship</span>

          <h4>Experience God's Presence Through Worship</h4>

          <p>
            Be encouraged through worship, powerful messages, and life-changing
            testimonies.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-lg-8">
            <div className="video-player">
              {play ? (
                <iframe
                  title={currentVideo.title}
                  src={`https://www.youtube.com/embed/${currentVideo.id}?autoplay=1&rel=0`}
                  allowFullScreen
                ></iframe>
              ) : (
                <div
                  className="video-thumbnail"
                  style={{
                    backgroundImage: `url(https://img.youtube.com/vi/${currentVideo.id}/maxresdefault.jpg)`,
                  }}
                  onClick={() => setPlay(true)}
                >
                  <div className="play-btn">
                    <i className="fas fa-play"></i>
                  </div>
                </div>
              )}

              <div className="video-info">
                <h3>{currentVideo.title}</h3>

                <p>{currentVideo.speaker}</p>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="playlist">
              {videos.map((video, index) => (
                <div
                  key={index}
                  className={`playlist-item ${currentVideo.id === video.id ? "active" : ""}`}
                  onClick={() => {
                    setCurrentVideo(video);

                    setPlay(false);
                  }}
                  data-aos="zoom-out-left"
                >
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                    alt={video.title}
                  />

                  <div>
                    <h6>{video.title}</h6>

                    <span>{video.speaker}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WorshipVideos;
