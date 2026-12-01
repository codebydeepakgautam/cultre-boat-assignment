import "./HowItWorks.css";

const STEPS = [
  {
    num: 1,
    title: "Sign up to meet your Stylist",
    desc: "Once you complete your style survey, we'll connect you with a real person who will find the best clothes for your size, style, and preferences.",
  },
  {
    num: 2,
    title: "Preview your Trunk before it Ships",
    desc: "Your stylist will handpick a selection of clothing and send you a preview online. After you review the items, your trunk will be shipped straight to your door.",
  },
  {
    num: 3,
    title: "Only Pay for the Clothes you keep",
    desc: "Take 10 days to try everything on, and then keep what you like and send the rest back. Shipping is free both ways, and you can request a new trunk any time you'd like.",
  },
];

export default function HowItWorks() {
  return (
    <section className="cb-how-it-works" aria-label="How It Works">
      <div className="cb-how-inner">
        <h2 className="cb-how-heading">HOW IT WORKS</h2>
        <div className="cb-steps-grid">
          {STEPS.map((step) => (
            <div className="cb-step-card" key={step.num}>
              <h3 className="cb-step-title">
                {step.num}. {step.title}
              </h3>
              <p className="cb-step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}