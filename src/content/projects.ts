interface Project {
  id: string;
  title: string;
  date: string;
  tags: string[];
  summary: string;
  links: Array<{
    label: string;
    url: string;
  }>;
  slug: string;
}
export const projects: Project[] = [
  {
    id: "twins",
    title: "Digital twins of neural organoids",
    date: "2026-01-01",
    tags: ["Publication"],
    summary:
      "With Robert Clarke at OmniBio, I built software models from recordings of living neural organoids. We presented Digital Twinning of Neural Organoids with Resonant Reservoir Networks at ICOI 2026.",
    links: [{ label: "Experience", url: "/cv" }],
    slug: "digital-twins",
  },
  {
    id: "arc",
    title: "Arc’s 24-hour treadmill relay",
    date: "2026-01-01",
    tags: ["Project"],
    summary:
      "I built the distance measurement system for 50 treadmills. Sensors counted the turns of each rear roller and streamed them over Wi-Fi to the live standings.",
    links: [{ label: "Experience", url: "/cv" }],
    slug: "arc-relay",
  },
  {
    id: "1",
    title: "Active Inference Agent vs RL for Maze Task",
    date: "2025-01-01",
    tags: ["Project"],
    summary:
      "Developed an Active Inference agent from scratch (using just maths) and compared it to a Q-Learning agent in a maze task with increasing noise. AcI accuracy decreased slower compared to RL with noise increase.",
    links: [
      {
        label: "Code",
        url: "https://github.com/kozakurumlu/Active-Inference-from-Scratch",
      },
    ],
    slug: "active-inference-vs-rl",
  },
  {
    id: "2",
    title: "Liquid State Machine from Scratch",
    date: "2025-01-01",
    tags: ["Project"],
    summary:
      "Developed a liquid state machine (spiking neuron reservoir) from scratch and showed it increases accuracy of lightweight models as it increases dimensionality of data.",
    links: [
      {
        label: "Code",
        url: "https://github.com/kozakurumlu/LSM_Organoid",
      },
    ],
    slug: "liquid-state-machine",
  },
  {
    id: "3",
    title: "Automated Cervicovaginal Mucus Detection for Empowering Fertility Awareness",
    date: "2024-01-10",
    tags: ["Publication"],
    summary:
      "Research published in Fertility 2024 Rethinking Reproduction, exploring automated detection methods for fertility awareness applications.",
    links: [
      {
        label: "Paper",
        url: "https://www.tandfonline.com/doi/full/10.1080/14647273.2024.2340788#d1e2779",
      },
    ],
    slug: "fertility-awareness-detection",
  },
  {
    id: "4",
    title: "The Detection of Audio-Emotional Cues using Deep Learning",
    date: "2024-08-01",
    tags: ["Project"],
    summary:
      "Extracting emotional cues from audio of pedestrians to detect when mugging occurs to auto call security.",
    links: [
      {
        label: "Code",
        url: "https://github.com/kozakurumlu/MuggingDetection",
      },
      {
        label: "Paper",
        url: "https://github.com/kozakurumlu/MuggingDetection/blob/main/The%20Detection%20of%20Audio-Emotional%20Cues%20using%20Deep%20Learning%20for%20Effective%20Pedestrian%20Stress%20Easing.pdf",
      },
    ],
    slug: "audio-emotional-cues-detection",
  },
  {
    id: "5",
    title: "Pebble - Earth Prize Runner-Up",
    date: "2024-06-01",
    tags: ["Project"],
    summary:
      "A decentralised GPU renting platform to utilise idle GPUs for AI training, decreasing energy consumption of server centres. Awarded Earth Prize Runner-Up 2024.",
    links: [
      {
        label: "News",
        url: "https://www.etoncollege.com/news-and-diary/school-news/eton-college-boys-awarded-runners-up-for-earth-prize-2024/?utm_source=Social&utm_medium=Post&utm_campaign=Environment",
      },
    ],
    slug: "pebble-gpu-platform",
  },
  {
    id: "6",
    title: "Eleos Maps",
    date: "2024-03-01",
    tags: ["Project"],
    summary:
      "Safety navigation algorithm using CNN-LSTM in series to analyse MET police crime data for safer route planning.",
    links: [
      {
        label: "News",
        url: "https://www.teensinai.com/teens-in-ai-alum-kozo-kurumlu-launches-eleos-app/",
      },
      {
        label: "Code",
        url: "https://github.com/kozakurumlu/EleosMaps",
      },
    ],
    slug: "eleos-maps",
  },
  {
    id: "7",
    title: "Retrofitting Outdated Radiators with IoT",
    date: "2022-11-01",
    tags: ["Project"],
    summary:
      "Added smart devices to school's outdated radiators to decrease energy consumption. Won the 2022 Eton Environmental Hackathon.",
    links: [
      {
        label: "Demo",
        url: "https://youtu.be/q2SQzCBLAdk",
      },
    ],
    slug: "smart-radiators-iot",
  },
  {
    id: "8",
    title: "Numerically Modelling Rutherford Gold Scattering",
    date: "2022-06-01",
    tags: ["Publication"],
    summary:
      "Python project modelling the famous experiment with real physics for the Eton College Computational Physics Prize, Junior Winner.",
    links: [
      {
        label: "Code",
        url: "https://github.com/kozakurumlu/Numerically-Modelling-Rutherford-Scattering",
      },
      {
        label: "Paper",
        url: "https://www.academia.edu/78749957/Numerically_Modelling_Rutherford_Scattering",
      },
    ],
    slug: "rutherford-scattering-model",
  },
  {
    id: "9",
    title: "Ophelia: Evolutionary Algorithms for Wildfire Resource Management",
    date: "2021-09-01",
    tags: ["Project"],
    summary:
      "Evolutionary algorithms to aid resource management during wildfires, presented at AI for Good.",
    links: [
      {
        label: "Talk",
        url: "https://youtu.be/JH5bICchjOg?t=4527",
      },
    ],
    slug: "ophelia-wildfire-management",
  },
];
