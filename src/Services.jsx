import React from "react";
import srv1 from "./assets/outbound.png";
import srv2 from "./assets/inbound.png";
import srv3 from "./assets/multilingual.png";
import srv4 from "./assets/custom.png";

export default function Services() {
  return (
    <section className="srv">
      <h2 className="srv-ttl">Our Services</h2>
      <div className="srv-row">
        <div className="srv-card">
          <span className="srv-icn">
            <img src={srv1} alt="Inbound Calls" width={40} height={40} />
          </span>
          <h3>Inbound Calls</h3>
          <p>Handle customer queries, complaints, and requests professionally.</p>
        </div>
        <div className="srv-card">
          <span className="srv-icn">
            <img src={srv2} alt="Outbound Calls" width={40} height={40} />
          </span>
          <h3>Outbound Calls</h3>
          <p>Boost your sales, follow-ups, and appointment settings.</p>
        </div>
      </div>
      <div className="srv-row">
        <div className="srv-card">
          <span className="srv-icn">
            <img src={srv3} alt="Multilingual Support" width={40} height={40} />
          </span>
          <h3>Multilingual Support</h3>
          <p>Provide quality service to your clients in Uzbek, Russian, and English.</p>
        </div>
        <div className="srv-card">
          <span className="srv-icn">
            <img src={srv4} alt="Custom Solution" width={40} height={40} />
          </span>
          <h3>Custom Solution</h3>
          <p>Our services are adapted for enterprises of all types and sizes.</p>
        </div>
      </div>
    </section>
  );
}
