import React, { useState } from "react";
import { contactNumber } from "../Data/BrandData";

function PrayerRequestForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    category: "",
    prayer: "",
    anonymous: false,
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    let newErrors = {};

    // Name
    if (!formData.name.trim()) {
      setLoading(false);
      newErrors.name = "Full Name is required.";
    }

    // Email
    if (!formData.email.trim()) {
      setLoading(false);
      newErrors.email = "Email is required.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email.";
    }

    if (!formData.city) {
      newErrors.city = "City is required.";
    }
    if (!formData.phone) {
      newErrors.phone = "Phone Number is required.";
    } else if (formData.phone && !/^[0-9]{10}$/.test(formData.phone)) {
      setLoading(false);
      newErrors.phone = "Enter a valid 10-digit phone number.";
    }

    // Category
    if (!formData.category) {
      setLoading(false);
      newErrors.category = "Please select a category.";
    }

    // Prayer
    if (!formData.prayer.trim()) {
      setLoading(false);
      newErrors.prayer = "Prayer request cannot be empty.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const whatsappNumber = contactNumber;

    const message = `🙏 *Prayer Request*

👤 Name : ${formData.name}

📞 Phone : ${formData.phone}

📧 Email : ${formData.email}

🏙 City : ${formData.city}

📂 Category : ${formData.category}

📝 Prayer Request :

${formData.prayer}

God Bless You ❤️
Submitted from Yehova Yire Ministries Website`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(url, "_blank");
    setFormData({
      name: "",
      phone: "",
      email: "",
      city: "",
      category: "",
      prayer: "",
      anonymous: false,
    });
    setLoading(false);
    setErrors({});
  };

  return (
    <section className="prayer-section" id="prayer">
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-lg-5">
            <div className="prayer-content">
              <span className="section-tag" data-aos="fade-up">
                Prayer Changes Everything
              </span>
              <h4 data-aos="fade-up">Share Your Prayer Request</h4>
              <p data-aos="fade-up">
                Our dedicated prayer team believes in the power of prayer.
                Whatever you're facing, we would be honored to stand with you in
                faith and lift your request before God.
              </p>
              <div className="verse-box" data-aos="fade-up">
                <i className="fas fa-book-bible"></i>
                <div>
                  <h5>Matthew 18:20</h5>
                  <p>
                    "For where two or three gather in my name, there am I with
                    them."
                  </p>
                </div>
              </div>
              <div className="prayer-features">
                <div className="feature">
                  <i className="fas fa-lock"></i>
                  <div data-aos="fade-up">
                    <h6>100% Confidential</h6>
                    <p>Your information remains private.</p>
                  </div>
                </div>
                <div className="feature">
                  <i className="fas fa-hands-praying"></i>
                  <div data-aos="fade-up">
                    <h6>Prayer Team</h6>
                    <p>Our ministry prays for every request.</p>
                  </div>
                </div>
                <div className="feature">
                  <i className="fas fa-heart"></i>
                  <div data-aos="fade-up">
                    <h6>Faith & Hope</h6>
                    <p>God is able to do immeasurably more.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-7" data-aos="zoom-in-up">
            <div className="prayer-form-card">
              <h4>Prayer Request Form</h4>
              <p>Fill out the form below and we'll pray with you.</p>
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-4">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Full Name *"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                    {errors.name && (
                      <small className="text-danger">{errors.name}</small>
                    )}
                  </div>
                  <div className="col-md-6 mb-4">
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Phone Number *"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && (
                      <small className="text-danger">{errors.phone}</small>
                    )}
                  </div>
                  <div className="col-md-6 mb-4">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email Address *"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    {errors.email && (
                      <small className="text-danger">{errors.email}</small>
                    )}
                  </div>
                  <div className="col-md-6 mb-4">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="City *"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                    />
                    {errors.city && (
                      <small className="text-danger">{errors.city}</small>
                    )}
                  </div>
                  <div className="col-12 mb-4">
                    <select
                      className="form-select"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                    >
                      <option value="">Prayer Category</option>
                      <option>Healing</option>
                      <option>Family</option>
                      <option>Financial Breakthrough</option>
                      <option>Marriage</option>
                      <option>Job / Career</option>
                      <option>Education</option>
                      <option>Thanksgiving</option>
                      <option>Other</option>
                    </select>
                    {errors.category && (
                      <small className="text-danger">{errors.category}</small>
                    )}
                  </div>
                  <div className="col-12 mb-4">
                    <textarea
                      rows="6"
                      className="form-control"
                      placeholder="Write Your Prayer Request..."
                      name="prayer"
                      value={formData.prayer}
                      onChange={handleChange}
                    ></textarea>
                    {errors.prayer && (
                      <small className="text-danger">{errors.prayer}</small>
                    )}
                  </div>
                  <div className="col-12">
                    <button
                      type="submit"
                      className="btn btn-warning prayer-btn w-100"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                          ></span>
                          Redirecting...
                        </>
                      ) : (
                        <>
                          <i className="fab fa-whatsapp me-2"></i>
                          Send Prayer Request
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PrayerRequestForm;
