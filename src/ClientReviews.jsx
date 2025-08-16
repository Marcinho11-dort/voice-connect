import React from "react";

export default function ClientReviews() {
  return (
    <section className="clnt">
      <h2 className="clnt-ttl">What Our Clients Say</h2>
      <div className="clnt-row">
        <div className="clnt-card">
          <span className="clnt-quote">“</span>
          <div className="clnt-txt">
            <b><i>
              Their team has become an extension of our own.<br />
              Reliable, professional, and always friendly.
            </i></b>
          </div>
          <div className="clnt-user">
            <span className="clnt-avatar"></span>
            <div className="clnt-info">
              <span className="clnt-name">Amina R.</span>
              <span className="clnt-role">E-commerce Business Owner</span>
            </div>
          </div>
        </div>
        <div className="clnt-card">
          <span className="clnt-quote">“</span>
          <div className="clnt-txt">
            <b><i>
              We increased our sales by 35% in just two months<br />
              with their outbound call support!
            </i></b>
          </div>
          <div className="clnt-user">
            <span className="clnt-avatar"></span>
            <div className="clnt-info">
              <span className="clnt-name">Rustam S.</span>
              <span className="clnt-role">Education Center Director</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
