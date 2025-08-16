import React, { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    comment: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Здесь можно добавить обработку отправки
    alert("Submitted!");
  }

  return (
    <section className="cntc">
      <div className="cntc-wrap">
        <div className="cntc-left">
          <h2 className="cntc-title">Ready to Scale Your Business?</h2>
          <p className="cntc-desc">
            Leave your contact details, and we'll get back to you with a customized offer — no strings attached.
          </p>
        </div>
        <form className="cntc-form" onSubmit={handleSubmit}>
          <label className="cntc-label">
            Full Name
            <input
              className="cntc-input"
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>
          <label className="cntc-label">
            Phone Number
            <input
              className="cntc-input"
              type="text"
              name="phone"
              placeholder="+998 99 999 99 88"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </label>
          <label className="cntc-label">
            Comment
            <textarea
              className="cntc-textarea"
              name="comment"
              placeholder="Comment..."
              value={form.comment}
              onChange={handleChange}
              rows={3}
            />
          </label>
          <button className="cntc-btn" type="submit">Submit</button>
        </form>
      </div>
    </section>
  );
}
