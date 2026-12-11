export const books = [
  {
    "title": "Gemini Spark in Chrome",
    "description": "Gemini Spark now integrates with Chrome to handle complex web errands, from scheduling apartment viewings to researching flights.",
    "url": "https://blog.google/innovation-and-ai/products/gemini-app/gemini-spark-updates-july-2026/",
    "image": "images/gemini-spark-chrome.webp",
    "category": "Launch",
    "color": "#365348",
    "ink": "#fff0cd"
  },
  {
    "title": "Gemini in Chrome Agentic Capabilities",
    "description": "A talk about how Gemini can take actions and help people complete tasks in Chrome.",
    "url": "https://www.youtube.com/watch?v=khX5-VHoYds&t=196s",
    "image": "images/gic.jpg",
    "category": "Talk",
    "color": "#d29b58",
    "ink": "#302a21"
  },
  {
    "title": "How to Build Generative AI Products",
    "description": "A guide for product managers to the foundations of building generative AI products.",
    "url": "https://www.rendely.com/posts/0-genai-pm-intro.html",
    "image": "images/ai-teacher.jpeg",
    "category": "Field notes",
    "color": "#b65440",
    "ink": "#fff0d9"
  },
  {
    "title": "Evaluating GenAI Products",
    "description": "A guide to evaluating AI product responses and using the results to improve them.",
    "url": "https://www.rendely.com/posts/1-evals-pm-intro.html",
    "image": "images/eval.jpg",
    "category": "Field notes",
    "color": "#ded8c3",
    "ink": "#343c34"
  },
  {
    "title": "Laser mower",
    "description": "A comedic short about an inventor building a laser lawn mower, made to explore voices and camera movement in AI video generation.",
    "url": "https://www.dropbox.com/scl/fi/f15xb6eq8zj63mh98610e/Laser-mower.mp4?rlkey=2edeozqx2ctn3f4mr5ad7liyt&st=lu2ig7sc&dl=0",
    "image": "images/laser-mower.webp",
    "category": "AI Video",
    "color": "#526342",
    "ink": "#fff0cd"
  },
  {
    "title": "Certainly Uncertain",
    "description": "A podcast exploring philosophy, big questions, and the uncertainty of everyday life.",
    "url": "https://open.spotify.com/show/2fPaYIMGV3P20sBKonSSzv",
    "image": "images/podcast.jpg",
    "category": "Podcast",
    "color": "#656782",
    "ink": "#fff0d9"
  },
  {
    "title": "LinkedIn",
    "description": "My LinkedIn profile, with more about my work and experience.",
    "url": "https://linkedin.com/in/matthewrendely",
    "image": "images/linkedin.jpg",
    "category": "About me",
    "color": "#3e6076",
    "ink": "#fff4dc"
  },
  {
    "title": "Games",
    "category": "Arcade",
    "color": "#1f2f33",
    "ink": "#d9f4f2",
    "items": [
      {
        "title": "Light Cycle",
        "description": "A 3D light cycle game across multiple arenas, featuring single-player matches against AI and live multiplayer.",
        "url": "light-cycle/",
        "image": "images/light-cycle.webp",
        "category": "Game",
        "color": "#1f2f33",
        "ink": "#d9f4f2"
      },
      {
        "title": "Orbital Spacewalk",
        "description": "A 6-DOF zero-gravity EVA simulator with thruster flight, solar array repairs, and tumbling satellite capture.",
        "url": "space-walk/",
        "image": "images/space-walk.webp",
        "category": "Game",
        "color": "#1c2d40",
        "ink": "#dbeeff"
      }
    ]
  }
];

export const posters = books.flatMap((book) => book.items ?? [book]);
