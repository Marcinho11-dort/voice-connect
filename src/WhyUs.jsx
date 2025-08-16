import React from "react";
import icn1 from "./assets/chasi.png";
import icn2 from "./assets/dvachelik.png";
import icn3 from "./assets/tok.png";
import icn4 from "./assets/trd2.png"; // новое короткое имя

export default function WhyUs() {
  return (
    <section className="wus">
      <h2 className="wttl">Why Choose Us?</h2>
      <div className="wrow">
        <div className="wbox">
          <span className="wicn">
            <img src={icn1} alt="24/7 Availability" width={40} height={40} />
          </span>
          <h3 className="wh3">24/7 Availability</h3>
          <p className="wp">We never sleep, so your business doesn't stop.</p>
        </div>
        <div className="wbox">
          <span className="wicn">
            <img src={icn2} alt="Friendly Agents" width={40} height={40} />
          </span>
          <h3 className="wh3">Friendly Agents</h3>
          <p className="wp">Real professionals, real results.</p>
        </div>
        <div className="wbox">
          <span className="wicn">
            <img src={icn3} alt="Fast Onboarding" width={40} height={40} />
          </span>
          <h3 className="wh3">Fast Onboarding</h3>
          <p className="wp">Start in less than 24 hours.</p>
        </div>
        <div className="wbox">
          <span className="wicn">
            <img src={icn4} alt="Transparent Reporting" width={40} height={40} />
          </span>
          <h3 className="wh3">Transparent Reporting</h3>
          <p className="wp">See what's working, anytime.</p>
        </div>
      </div>
    </section>
  );
}
