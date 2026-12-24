import { Archive } from "@/components/Archive";

const experience = [
  [
    "Cohen-Karni Lab, Carnegie Mellon",
    "Oct 2026 – present",
    "Undergraduate researcher",
    "Culturing human neural organoids, running closed-loop cart-pole experiments and developing shell microelectrode arrays for 3D recordings.",
  ],
  [
    "Apple",
    "Feb – Aug 2026",
    "Machine learning engineering intern",
    "Built SQL tools for a search agent, evaluated tool selection and compared prompt optimisation with fine-tuning.",
  ],
  [
    "CMU AI Club",
    "Dec 2026 – present",
    "President",
    "I lead a weekly ML reading group and two projects launching in spring 2027. One team will train a 2B-parameter language model from scratch. The other will use a world model to teach a robotic arm to play nine-ball pool.",
    "https://cmuaiclub.com",
  ],
  [
    "Arc Project",
    "May – Dec 2026",
    "Engineer",
    "Built the distance measurement system for a 24-hour relay across 50 treadmills, from magnetic sensors to live standings.",
  ],
  [
    "OmniBio",
    "Nov 2025 – Nov 2026",
    "Research intern",
    "Built a closed-loop setup for a neural culture to play Space Invaders and fitted digital twins to neural organoid recordings.",
  ],
  [
    "University of Bath",
    "Jul 2024 – Jan 2026",
    "NeuroAI research intern",
    "Studied active inference and brain-computer interfaces. Implemented and compared four families of neural networks.",
  ],
  [
    "Apricity Fertility",
    "Jun – Jul 2023",
    "AI research intern",
    "Built a computer vision pipeline for fertility awareness and presented a first-author poster at Fertility 2024.",
  ],
];

export default function CV() {
  return (
    <Archive type="cv" title="Koza Kurumlu">
      <header>
        <div className="flex flex-wrap gap-5 underline underline-offset-4">
          <a href="mailto:kozakurumlu@gmail.com">Email</a>
          <a href="https://github.com/kozakurumlu">GitHub</a>
          <a href="https://www.linkedin.com/in/koza-kurumlu-15428b246/">LinkedIn</a>
          <a className="print:hidden" href="/cv.pdf" download="Koza_Kurumlu_CV.pdf">
            Download CV (PDF)
          </a>
        </div>
      </header>
      <section>
        <h2>Education</h2>
        <p>Carnegie Mellon University · BS in Electrical &amp; Computer Engineering, expected 2029</p>
        <p>Eton College · Mathematics, Physics, Further Mathematics and Computer Science, 2025</p>
      </section>
      <section>
        <h2>Experience</h2>
        {experience.map(([place, date, role, details, url]) => (
          <div className="border-t py-4 break-inside-avoid" key={place}>
            <div className="flex flex-wrap justify-between gap-x-3">
              <strong>
                {url ? <a className="underline" href={url}>{place}</a> : place}
              </strong>
              <span>{date}</span>
            </div>
            <p className="italic mb-1">{role}</p>
            <p>{details}</p>
          </div>
        ))}
      </section>
      <section>
        <h2>Publications</h2>
        <p>Digital Twinning of Neural Organoids with Resonant Reservoir Networks · ICOI 2026</p>
        <a
          className="underline"
          href="https://www.tandfonline.com/doi/full/10.1080/14647273.2024.2340788#d1e2779"
        >
          Automated cervicovaginal mucus detection for empowering fertility awareness · Fertility 2024
        </a>
      </section>
      <section>
        <h2>Languages</h2>
        English, Turkish and Mandarin Chinese (fluent), Spanish (conversational)
      </section>
    </Archive>
  );
}
