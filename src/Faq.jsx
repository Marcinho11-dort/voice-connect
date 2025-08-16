import React, { useState } from "react";

const faqData = [
	{
		q: "What industries do you serve?",
		a: "We work with e-commerce, education, healthcare, finance, and more.",
	},
	{
		q: "How do I get started?",
		a: "Contact us and our team will guide you through onboarding.",
	},
	{
		q: "Can I monitor the calls?",
		a: "Yes, you can monitor calls and get detailed reports anytime.",
	},
	{
		q: "What industries do you serve?",
		a: "We work with e-commerce, education, healthcare, finance, and more.",
	},
	{
		q: "What industries do you serve?",
		a: "We work with e-commerce, education, healthcare, finance, and more.",
	},
];

export default function Faq() {
	const [open, setOpen] = useState(null);

	return (
		<section className="faq">
			<h2 className="faq-ttl">You Ask, We Answer</h2>
			<div className="faq-list">
				{faqData.map((item, idx) => (
					<div
						className={`faq-item${open === idx ? " open" : ""}`}
						key={idx}
					>
						<button
							className="faq-btn"
							onClick={() => setOpen(open === idx ? null : idx)}
							aria-expanded={open === idx}
						>
							<span className="faq-q">{item.q}</span>
							<span
								className={`faq-arrow${
									open === idx ? " faq-arrow-open" : ""
								}`}
							>
								{open === idx ? "▼" : "▶"}
							</span>
						</button>
						<div
							className="faq-a"
							style={{
								maxHeight: open === idx ? "200px" : "0px",
								transition:
									"max-height 1s cubic-bezier(.4,0,.2,1)",
							}}
						>
							{open === idx && (
								<span
									style={{
										fontSize: "1.08rem",
										color: "#7b8bb2",
										fontFamily: "'Poppins', Arial, sans-serif",
										fontWeight: 500,
										lineHeight: 1.6,
										display: "block",
										textAlign: "left",
										padding: "18px 24px 18px 24px",
									}}
								>
									{item.a}
								</span>
							)}
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
