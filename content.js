// All the content that changes over time lives in this file.
// Edit it, commit and push, and every visitor sees the update.
//
// Items appear in the order written here, so put the newest first.
// "icon" is a Font Awesome class name: https://fontawesome.com/v6/search?o=r&m=free
// "link" is optional for updates.

const CONTENT = {
    updates: [
        {
            title: "CVPR 2025 Submission",
            tag: "Research",
            link: "https://arxiv.org/abs/2511.12606",
            icon: "fas fa-book-open"
        },
        {
            title: "Accepted into KAUST",
            tag: "Career",
            icon: "fas fa-briefcase"
        }
    ],

    research: [
        {
            title: "Pixels or Positions? Benchmarking Modalities in Group Activity Recognition",
            description: "A study on broadcasting video vs. agent tracking in team sports like soccer. Submitted to CVPR 2025.",
            tag: "Nov 2025",
            link: "https://arxiv.org/abs/2511.12606",
            icon: "fas fa-video"
        },
        {
            title: "EasyMath: A 0-shot Math Benchmark for SLMs",
            description: "A benchmark for small language models (SLMs) on arithmetic and algebraic problems.",
            tag: "May 2025",
            link: "https://arxiv.org/abs/2505.14852",
            icon: "fas fa-microchip"
        }
    ],

    projects: [
        {
            title: "7amba",
            description: "A conversational AI assistant based on a fine-tuned Mamba model, deployed on HuggingFace.",
            tags: ["NLP", "Mamba", "HuggingFace"],
            link: "https://github.com/drishyakarki/7amba",
            icon: "fas fa-robot"
        },
        {
            title: "GreenScan",
            description: "Web-integrated CNN (ResNet-18) for plant disease detection using a Flask API and React frontend.",
            tags: ["Computer Vision", "React", "Flask"],
            link: "https://github.com/drishyakarki/greenScan-PlantDiseaseDetector",
            icon: "fas fa-leaf"
        },
        {
            title: "TongueTechies",
            description: "It is primarily focused on the development of IndigeTranslate, an application designed to bridge language gaps for indigenous communities.",
            tags: ["Python", "Jupyter Notebook", "Dart"],
            link: "https://github.com/TongueTechies/",
            icon: "fas fa-language"
        }
    ],

    skills: [
        {
            category: "Deep Learning & AI",
            items: ["PyTorch", "Scikit-learn", "NumPy", "Pandas", "HuggingFace", "OpenCV", "NLP", "Computer Vision"]
        },
        {
            category: "Programming",
            items: ["Python", "C++", "JavaScript", "TypeScript", "Dart"]
        },
        {
            category: "Frameworks & Tools",
            items: ["React", "Flutter", "Flask", "FastAPI", "Linux", "Git", "Docker"]
        }
    ]
};
