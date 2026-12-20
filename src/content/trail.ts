type Stop = {
  km: number;
  title: string;
  text: string;
  nextRace?: { name: string; route: string; date: string };
  links?: [label: string, href: string][];
};

// One viewport per leg, from first light to nightfall.
export const stops: Stop[] = [
  {
    km: 0,
    title: "Koza Kurumlu",
    text: "I study ML, organoids, and run very long distances.",
  },
  {
    km: 5,
    title: "Home, ev, 家, casa.",
    text: "I’m Turkish, born in Hong Kong. At nine, I moved to England for boarding school. Now I’m in the US at Carnegie Mellon University studying ECE. I speak English, Turkish, and Mandarin fluently and can get by in Spanish.",
  },
  {
    km: 10,
    title: "Eton College",
    text: "My fascination with ML began at Eton College. I published my first academic research at 16 and was a runner-up among 10,000 teams in the 2024 Earth Prize. As president of the Computer Science and Entrepreneurship Society, I interviewed founders and investors.",
    links: [["Read the interviews", "/essays"]],
  },
  {
    km: 21,
    title: "Ultramarathons",
    text: "At 16, I ran my first ultra after just seven weeks of training. I became addicted to pushing my limits. I’ve raced five ultras, three of them 100 km.",
    nextRace: {
      name: "The Speed Project Solo",
      route: "550 km from LA to Las Vegas",
      date: "March 2027",
    },
  },
  {
    km: 42,
    title: "Biocomputing",
    text: "At 17, I began exploring how to use neural organoids as computers. I worked on BCIs at the University of Bath and biocomputing with the CL1 at OmniBio. At ICOI 2026, I presented work on digital twins of neural organoids.",
    links: [["Explore the research", "/projects"]],
  },
  {
    km: 50,
    title: "Gap year",
    text: "I spent six months as an ML intern at Apple in Cambridge, UK, working on Siri and Photos Intelligence. I was the sole engineer for Arc Project’s first 24-hour indoor treadmill ultra. I also ran five ultras in five months.",
    links: [["My experience", "/cv"]],
  },
  {
    km: 80,
    title: "Carnegie Mellon",
    text: "I’m an ECE undergrad at Carnegie Mellon, where I study brain organoids in the Cohen-Karni Lab. I’m also president of the CMU AI Club.",
    links: [["Visit the AI Club", "https://cmuaiclub.com"]],
  },
  {
    km: 95,
    title: "In the wet lab",
    text: "Lately I’ve been wondering whether large language models can develop an intuition for biology. At Stealth Biotech, I’m automating experiments that use organoids to model disease. I grow neural organoids in CMU’s Cohen-Karni Lab.",
  },
  {
    km: 100,
    title: "Is this the end?",
    text: "I spent much of my gap year figuring out how to run 100 kilometres. But between runs, I read novels and philosophy to understand the why, which I'm still chasing.",
    links: [
      ["Read my Essays", "/essays"],
      ["Get in touch", "/contact"],
    ],
  },
];
