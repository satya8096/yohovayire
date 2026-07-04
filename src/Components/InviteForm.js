import React, { useState } from "react";
import { companyName, contactNumber } from "../Data/BrandData";

function InviteMinistryForm() {
  // const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    churchName: "",
    pastorName: "",
    contactPerson: "",
    phone: "",
    email: "",
    eventType: "",
    eventDate: "",
    eventTime: "",
    expectedPeople: "",
    address: "",
    city: "",
    state: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!formData.churchName.trim()) {
      newErrors.churchName = "Church/Organization name is required.";
    }

    if (!formData.pastorName.trim()) {
      newErrors.pastorName = "Pastor name is required.";
    }

    if (!formData.contactPerson.trim()) {
      newErrors.contactPerson = "Contact person is required.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit phone number.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.eventType) {
      newErrors.eventType = "Please select an event type.";
    }

    if (!formData.eventDate) {
      newErrors.eventDate = "Please choose an event date.";
    }

    if (!formData.eventTime) {
      newErrors.eventTime = "Please choose an event time.";
    }

    if (!formData.expectedPeople.trim()) {
      newErrors.expectedPeople = "Expected attendance is required.";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Event address is required.";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required.";
    }

    if (!formData.state.trim()) {
      newErrors.state = "State is required.";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }
    const whatsappNumber = `${contactNumber}`;
    const formattedDate = new Date(formData.eventDate).toLocaleDateString(
      "en-IN",
      {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      },
    );
    const message = `*INVITATION REQUEST FOR MINISTRY*

Praise the Lord,

We would like to invite Yehova Yire Ministries to minister at our church/event. Please find the invitation details below.

--------------------------------------------------

Church Name:
${formData.churchName}

Pastor Name:
${formData.pastorName}

Contact Person:
${formData.contactPerson}

Phone Number:
${formData.phone}

Email Address:
${formData.email}

Event Type:
${formData.eventType}

Event Date:
${formattedDate}

Event Time:
${formData.eventTime}

Expected Attendance:
${formData.expectedPeople}

Venue Address:
${formData.address}

City:
${formData.city}

State:
${formData.state}

Additional Information:
${formData.message || "Not Provided"}

--------------------------------------------------

We sincerely request Yehova Yire Ministries to prayerfully consider this invitation. Kindly contact us at your convenience to discuss the event details.

Thank you.

This invitation was submitted through the official Yehova Yire Ministries website.`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(url, "_blank");

    setFormData({
      churchName: "",
      pastorName: "",
      contactPerson: "",
      phone: "",
      email: "",
      eventType: "",
      eventDate: "",
      eventTime: "",
      expectedPeople: "",
      address: "",
      city: "",
      state: "",
      message: "",
    });

    setErrors({});
  };

  return (
    <section className="invite-section py-5">
      <div className="invite-circle circle-one"></div>
      <div className="invite-circle circle-two"></div>
      <div className="invite-circle circle-three"></div>
      <div className="container">
        <div className="text-center mb-5">
          <span className="invite-tag" data-aos="fade-up">
            Invite Our Ministry
          </span>
          <h4 className="invite-title" data-aos="fade-up">
            Invite {companyName}
          </h4>
          <p className="invite-subtitle" data-aos="fade-up">
            We would be honored to worship with your church and community.
            Please fill out the form below and our ministry team will contact
            you.
          </p>
        </div>
        <div className="invite-card" data-aos="zoom-in-up">
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-4">
                <label>Church / Organization Name *</label>
                <input
                  type="text"
                  className="form-control"
                  name="churchName"
                  value={formData.churchName}
                  onChange={handleChange}
                  placeholder="Enter Church Name"
                />
                {errors.churchName && (
                  <small className="text-danger">{errors.churchName}</small>
                )}
              </div>
              <div className="col-md-6 mb-4">
                <label>Pastor Name *</label>
                <input
                  type="text"
                  className="form-control"
                  name="pastorName"
                  value={formData.pastorName}
                  onChange={handleChange}
                  placeholder="Pastor Name"
                />
                {errors.pastorName && (
                  <small className="text-danger">{errors.pastorName}</small>
                )}
              </div>
              <div className="col-md-6 mb-4">
                <label>Contact Person *</label>
                <input
                  type="text"
                  className="form-control"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleChange}
                  placeholder="Contact Person"
                />
                {errors.contactPerson && (
                  <small className="text-danger">{errors.contactPerson}</small>
                )}
              </div>
              <div className="col-md-6 mb-4">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  className="form-control"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                />
                {errors.phone && (
                  <small className="text-danger">{errors.phone}</small>
                )}
              </div>
              <div className="col-md-6 mb-4">
                <label>Email Address *</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                />
                {errors.email && (
                  <small className="text-danger">{errors.email}</small>
                )}
              </div>
              <div className="col-md-6 mb-4">
                <label>Event Type *</label>
                <select
                  className="form-select"
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                >
                  <option value="">Select Event</option>
                  <option>Sunday Worship</option>
                  <option>Youth Meeting</option>
                  <option>Revival Meeting</option>
                  <option>Prayer Conference</option>
                  <option>Healing Service</option>
                  <option>Special Convention</option>
                </select>
                {errors.eventType && (
                  <small className="text-danger">{errors.eventType}</small>
                )}
              </div>
              <div className="col-md-6 mb-4">
                <label>Event Date *</label>
                <input
                  type="date"
                  className="form-control"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                />
                {errors.eventDate && (
                  <small className="text-danger">{errors.eventDate}</small>
                )}
              </div>
              <div className="col-md-6 mb-4">
                <label>Event Time *</label>
                <input
                  type="time"
                  className="form-control"
                  name="eventTime"
                  value={formData.eventTime}
                  onChange={handleChange}
                />
                {errors.eventTime && (
                  <small className="text-danger">{errors.eventTime}</small>
                )}
              </div>
              <div className="col-md-6 mb-4">
                <label>Expected Attendance *</label>
                <input
                  type="number"
                  className="form-control"
                  name="expectedPeople"
                  value={formData.expectedPeople}
                  onChange={handleChange}
                  placeholder="Approximate Members"
                />
                {errors.expectedPeople && (
                  <small className="text-danger">{errors.expectedPeople}</small>
                )}
              </div>
              <div className="col-md-6 mb-4">
                <label>City *</label>
                <input
                  type="text"
                  className="form-control"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                />
                {errors.city && (
                  <small className="text-danger">{errors.city}</small>
                )}
              </div>
              <div className="col-md-6 mb-4">
                <label>State *</label>
                <input
                  type="text"
                  className="form-control"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="State"
                />
                {errors.state && (
                  <small className="text-danger">{errors.state}</small>
                )}
              </div>
              <div className="col-12 mb-4">
                <label>Complete Address *</label>
                <textarea
                  rows="4"
                  className="form-control"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter Complete Event Address"
                ></textarea>
                {errors.address && (
                  <small className="text-danger">{errors.address}</small>
                )}
              </div>
              <div className="col-12 mb-4">
                <label>Additional Information</label>
                <textarea
                  rows="5"
                  className="form-control"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write additional information..."
                ></textarea>
              </div>
              <div className="col-12">
                <button className="btn btn-warning invite-btn w-100">
                  <i className="fab fa-whatsapp me-2"></i>
                  Send Invitation
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default InviteMinistryForm;
