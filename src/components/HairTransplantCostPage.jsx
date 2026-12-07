/* ------------------------------------------------------------------
   Hair transplant cost page (no prices shown, question-and-answer format)

   The page title, description and canonical link for this page are set
   in src/seo.js (together with every other page).

   EDIT ONLY THE CONSTANTS IN THIS FIRST SECTION.
------------------------------------------------------------------- */

import { Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const SURGEON = "Dr. Humayun Mohmand";
const CREDENTIAL = "FRCS (Ed), FISHRS, ABHRS Diplomate";
const PHONE_DISPLAY = "051-8441444";
const PHONE_LINK = "+92518441444";
const WHATSAPP_LINK = "https://wa.me/923215000242";
const ADDRESS = "Plot No. 10, Street 25-A, F-6/2, Islamabad";


/* ------------------------------------------------------------------
   Content
------------------------------------------------------------------- */

const QUICK_ANSWERS = [
  {
    q: "How much does a hair transplant cost in Pakistan?",
    a: "It depends on how many grafts you need and which technique is used. Because every scalp is different, the only reliable price is one given after a surgeon has looked at your hair. Send photos on WhatsApp for a first estimate.",
  },
  {
    q: "Is it cheaper to get a hair transplant in Pakistan?",
    a: "Many patients choose Pakistan for the value, but a low price is only good if the surgeon, the team and the follow-up are good too. Compare what is included, not just the headline number.",
  },
  {
    q: "What should I check before choosing a clinic?",
    a: "Who performs the procedure, how many grafts are planned for you, what the price covers, and whether you can see results from patients like you.",
  },
];

const TECHNIQUES = [
  {
    name: "FUE",
    how: "Grafts are removed one at a time from the back of the scalp.",
    scar: "No linear scar",
    fit: "The most common choice for patients who want to keep short hair.",
  },
  {
    name: "DHI",
    how: "Grafts are placed with a pen-style implanter.",
    scar: "No linear scar",
    fit: "Patients who want fine control over hairline direction and density.",
  },
  {
    name: "FUT",
    how: "A thin strip is taken from the back of the scalp and divided into grafts.",
    scar: "Thin linear scar",
    fit: "Large sessions where many grafts are needed at once.",
  },
];

const FACTORS = [
  {
    term: "Number of grafts",
    text: "The biggest factor. A larger area of hair loss needs more grafts.",
  },
  {
    term: "Technique",
    text: "FUE, DHI and FUT use different amounts of surgeon and team time.",
  },
  {
    term: "Who does the work",
    text: "Ask which steps the surgeon performs personally and which are done by technicians.",
  },
  {
    term: "What is included",
    text: "Medication, PRP, follow-up visits and aftercare are covered by some clinics and billed separately by others.",
  },
  {
    term: "Your donor hair",
    text: "The density and thickness of the donor area decide how many grafts can safely be taken.",
  },
];

const GRAFT_GUIDE = [
  { stage: "Early thinning or receding hairline (Norwood 2–3)", grafts: "About 1,500 to 2,500" },
  { stage: "Clear recession plus crown thinning (Norwood 4)", grafts: "About 2,500 to 3,500" },
  { stage: "Extensive loss (Norwood 5)", grafts: "About 3,500 to 4,500" },
  { stage: "Advanced loss (Norwood 6–7)", grafts: "About 4,500 to 6,000 or more, sometimes over two sessions" },
];

const CHECKLIST = [
  "Is the price per graft or a fixed package, and what is the total for my graft count?",
  "Who removes the grafts and who implants them: the surgeon or technicians?",
  "Are medication, PRP and follow-up visits included?",
  "Can I see results from patients with a hair-loss pattern like mine?",
  "What are the surgeon’s registration and training, and can I verify them?",
  "Who do I contact if I have a concern after the procedure?",
];

const FAQS = [
  {
    q: "How much does a hair transplant cost in Pakistan?",
    a: "The cost depends mainly on how many grafts you need and which technique is used. A price given without examining your scalp is only a guess, so HTI confirms your figure after a consultation. You can start by sending photos on WhatsApp.",
  },
  {
    q: "Why do prices differ so much between clinics?",
    a: "Clinics differ in who performs the procedure, how many grafts they plan, what the price includes, and how much follow-up you receive. The lowest price is not always the lowest total cost, so ask for the full total and what it covers.",
  },
  {
    q: "Is a hair transplant permanent?",
    a: "Grafts taken from the back and sides of the scalp are generally resistant to the hormone behind pattern baldness, so transplanted hair usually lasts. Hair you have not transplanted can still thin over time, which is why your surgeon plans for the long term.",
  },
  {
    q: "How long until I see results?",
    a: "Transplanted hair usually sheds in the first few weeks, and new growth starts at around three to four months. Most people see the final result between nine and twelve months, and some take longer.",
  },
  {
    q: "What is the difference between FUE, DHI and FUT?",
    a: "FUE removes grafts individually and leaves no linear scar. DHI places grafts with a pen-style implanter. FUT removes a strip of scalp and leaves a thin linear scar, and it can provide many grafts in one session. Your surgeon will recommend the one that suits your hair and goals.",
  },
  {
    q: "Is the procedure painful?",
    a: "It is done under local anaesthesia. You may feel pressure or mild discomfort during the numbing, and some soreness afterwards that usually settles within days.",
  },
  {
    q: "Am I a good candidate?",
    a: "That depends on your pattern of hair loss, how stable it is, and the quality of your donor area. A surgeon needs to examine you to say. Some people do better starting with medical treatment.",
  },
  {
    q: "How do I get my exact quote?",
    a: "Message us on WhatsApp with clear photos of the front, top, back and sides of your scalp, or book a consultation at the clinic in F-6/2, Islamabad.",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

/* ------------------------------------------------------------------
   Styles (scoped with the htc- prefix so nothing else on the site changes)
------------------------------------------------------------------- */

const css = `
.htc{--ink:#10233B;--navy:#0E2238;--red:#B3122E;--red-dark:#8E0E24;--paper:#F5F7F9;--line:#D5DCE3;--text:#1D2733;--muted:#55616F;
  color:var(--text);background:#fff;line-height:1.65;font-size:1.0625rem}
.htc *{box-sizing:border-box}
.htc h1,.htc h2,.htc h3{color:var(--ink);line-height:1.2;margin:0}
.htc p{margin:0 0 1rem;max-width:68ch}
.htc a{color:var(--red)}
.htc-wrap{width:100%;max-width:1040px;margin:0 auto;padding:0 1.25rem}

.htc-hero{background:var(--navy);color:#fff;padding:3.5rem 0 3rem}
@media (max-width:1000px){.htc-hero{padding:2.5rem 0 2.5rem}}
@media (max-width:1000px) and (max-height:500px){.htc-hero{padding:1.75rem 0 2rem}}
.htc-hero h1{color:#fff;font-size:clamp(1.85rem,5vw,3.1rem);max-width:20ch;letter-spacing:-0.01em}
.htc-hero p{color:#D9E2EC;font-size:clamp(1rem,2vw,1.15rem);margin-top:1rem}
.htc-hero .htc-answer{border-left:4px solid var(--red);padding-left:1rem;color:#fff}
.htc-actions{display:flex;flex-wrap:wrap;gap:.75rem;margin-top:1.5rem}
.htc-btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;min-height:44px;padding:.8rem 1.35rem;border-radius:6px;font-weight:700;text-decoration:none;border:2px solid transparent;font-size:1rem;transition:background-color .2s ease,color .2s ease}
.htc a.htc-btn-primary{background:var(--red);color:#fff}
.htc a.htc-btn-primary:hover{background:var(--red-dark);color:#fff}
.htc a.htc-btn-ghost{border-color:#fff;color:#fff}
.htc a.htc-btn-ghost:hover{background:#fff;color:var(--ink)}
.htc a:focus-visible,.htc summary:focus-visible{outline:3px solid #F2A900;outline-offset:3px}
.htc-byline{margin-top:1.25rem;font-size:.95rem;color:#B9C6D4}

.htc-section{padding:3rem 0}
@media (max-width:600px){.htc-section{padding:2.25rem 0}}
.htc-section.alt{background:var(--paper)}
.htc-section h2{font-size:clamp(1.45rem,3vw,2rem);margin-bottom:1rem}
.htc-lead{color:var(--muted)}

.htc-qa{margin-top:1.5rem;border-top:1px solid var(--line)}
.htc-qa div{padding:1.25rem 0;border-bottom:1px solid var(--line)}
.htc-qa h3{font-size:1.2rem;margin-bottom:.5rem}
.htc-qa p{margin:0}

.htc-table-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;margin-top:1.25rem;border:1px solid var(--line);border-radius:8px;background:#fff}
.htc table{border-collapse:collapse;width:100%;min-width:540px;font-variant-numeric:tabular-nums}
.htc th,.htc td{text-align:left;padding:.9rem 1rem;border-bottom:1px solid var(--line);vertical-align:top}
.htc th{background:var(--ink);color:#fff;font-weight:600;font-size:.95rem}
.htc tr:last-child td{border-bottom:0}
.htc td strong{color:var(--ink)}

.htc dl{margin:1.25rem 0 0;border-top:1px solid var(--line)}
.htc dt{font-weight:700;color:var(--ink);padding-top:1rem}
.htc dd{margin:.25rem 0 0;padding-bottom:1rem;border-bottom:1px solid var(--line);max-width:68ch}

.htc ul.htc-list{padding-left:1.25rem;margin:1rem 0 0;max-width:68ch}
.htc ul.htc-list li{margin-bottom:.6rem}

.htc details{border-bottom:1px solid var(--line);padding:1rem 0}
.htc details:first-of-type{border-top:1px solid var(--line)}
.htc summary{cursor:pointer;font-weight:600;color:var(--ink);list-style:none;display:flex;justify-content:space-between;align-items:center;gap:1rem;min-height:40px}
.htc summary::-webkit-details-marker{display:none}
.htc summary::after{content:"+";font-size:1.4rem;line-height:1;color:var(--red);flex:none}
.htc details[open] summary::after{content:"\\2212"}
.htc details p{margin:.75rem 0 0}

.htc-cta{background:var(--ink);color:#fff;padding:3rem 0}
.htc-cta h2{color:#fff}
.htc-cta p{color:#D9E2EC}
.htc-contact{margin-top:1.5rem;font-size:.95rem;color:#B9C6D4}
.htc-contact a{color:#fff}

@media (min-width:760px){
  .htc dl{display:grid;grid-template-columns:240px 1fr;column-gap:2rem}
  .htc dt{padding:1rem 0;border-bottom:1px solid var(--line)}
  .htc dd{margin:0;padding:1rem 0}
}
`;

/* ------------------------------------------------------------------
   Component
------------------------------------------------------------------- */

export default function HairTransplantCostPage() {
  return (
    <main className="htc">
      <style>{css}</style>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />

      <header className="htc-hero">
        <div className="htc-wrap">
          <h1>Hair transplant cost in Pakistan</h1>
          <p className="htc-answer">
            The cost depends mostly on how many grafts you need and which technique is used. Your exact figure is
            set after a surgeon examines your scalp, and you can start with a few photos on WhatsApp.
          </p>
          <div className="htc-actions">
            <a className="htc-btn htc-btn-primary" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp size={18} aria-hidden="true" />
              <span>Get your quote on WhatsApp</span>
            </a>
            <a className="htc-btn htc-btn-ghost" href={`tel:${PHONE_LINK}`}>
              <Phone size={17} aria-hidden="true" />
              <span>Call {PHONE_DISPLAY}</span>
            </a>
          </div>
          <p className="htc-byline">
            {SURGEON}, {CREDENTIAL} · Hair Transplant Institute, Islamabad
          </p>
        </div>
      </header>

      <section className="htc-section">
        <div className="htc-wrap">
          <h2>The short answers</h2>
          <div className="htc-qa">
            {QUICK_ANSWERS.map((item) => (
              <div key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="htc-section alt">
        <div className="htc-wrap">
          <h2>What changes the cost</h2>
          <dl>
            {FACTORS.map((f) => (
              <div key={f.term} style={{ display: "contents" }}>
                <dt>{f.term}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="htc-section">
        <div className="htc-wrap">
          <h2>FUE, DHI or FUT: which suits you?</h2>
          <p className="htc-lead">Your surgeon will recommend a technique after examining your hair and discussing your goals.</p>
          <div className="htc-table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Technique</th>
                  <th scope="col">How it works</th>
                  <th scope="col">Scar</th>
                  <th scope="col">Often chosen by</th>
                </tr>
              </thead>
              <tbody>
                {TECHNIQUES.map((t) => (
                  <tr key={t.name}>
                    <td>
                      <strong>{t.name}</strong>
                    </td>
                    <td>{t.how}</td>
                    <td>{t.scar}</td>
                    <td>{t.fit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="htc-section alt">
        <div className="htc-wrap">
          <h2>How many grafts might you need?</h2>
          <p className="htc-lead">
            These are typical ranges by stage of hair loss. They are a rough guide, and your surgeon sets the real
            number.
          </p>
          <div className="htc-table-scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Stage of hair loss</th>
                  <th scope="col">Typical grafts</th>
                </tr>
              </thead>
              <tbody>
                {GRAFT_GUIDE.map((row) => (
                  <tr key={row.stage}>
                    <td>{row.stage}</td>
                    <td>{row.grafts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="htc-section">
        <div className="htc-wrap">
          <h2>Questions to ask any clinic before you book</h2>
          <p className="htc-lead">These make quotes from different clinics comparable.</p>
          <ul className="htc-list">
            {CHECKLIST.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="htc-section alt">
        <div className="htc-wrap">
          <h2>Hair transplant cost: your questions answered</h2>
          <div style={{ marginTop: "1.25rem" }}>
            {FAQS.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="htc-cta">
        <div className="htc-wrap">
          <h2>Find out what your plan would cost</h2>
          <p>
            Send clear photos of the front, top, back and sides of your scalp, and the team will reply with your
            next steps. You can also book a consultation at the clinic.
          </p>
          <div className="htc-actions">
            <a className="htc-btn htc-btn-primary" href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp size={18} aria-hidden="true" />
              <span>Message us on WhatsApp</span>
            </a>
            <a className="htc-btn htc-btn-ghost" href={`tel:${PHONE_LINK}`}>
              <Phone size={17} aria-hidden="true" />
              <span>Call {PHONE_DISPLAY}</span>
            </a>
          </div>
          <p className="htc-contact">
            {ADDRESS} · <a href="https://hti.com.pk/">hti.com.pk</a>
          </p>
        </div>
      </section>
    </main>
  );
}
