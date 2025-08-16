import React from "react";
import img from "./assets/Frame 119.svg";

export default function MainBlock() {
  return (
    <section className="mbox">
      <div className="mlft">
        <h1>
          Reliable <span className="mblu">Call Center</span> Solutions<br />
          for Your Growing Business
        </h1>
        <p className="mdsc">
          Maximize your customer satisfaction and sales with our 24/7 professional call center support.
        </p>
        <button className="mbtn">Get a Free Consultation Now</button>
      </div>
      <div className="mrgt">
        <img src={img} alt="" />
      </div>
    </section>
  );
}
