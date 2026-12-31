// All the content that changes over time lives in this file.
// Edit it, run "node tools/build.js", commit and push, and every visitor sees the update.
//
// Items appear in the order written here, so put the newest first.
// Jobs are the exception: write them newest first too, and the trail plays them oldest first.
// Keep descriptions to one short line. Jobs, education and awards show only a title, place and date.
// "links" and "url" are optional. Leave them out if there is nothing to show.

const CONTENT = {
    papers: [
        {
            title: "Pixels or Positions? Benchmarking Modalities in Group Activity Recognition",
            authors: "Drishya Karki, Merey Ramazanova, Anthony Cioppa, Silvio Giancola, Bernard Ghanem",
            venue: "CVsports 2026 at CVPR",
            description: "A small model that only follows player positions beat the best video model we tested.",
            links: [
                { label: "Paper", url: "https://openaccess.thecvf.com/content/CVPR2026W/CVsports/html/Karki_Pixels_or_Positions_Benchmarking_Modalities_in_Group_Activity_Recognition_CVPRW_2026_paper.html" },
                { label: "arXiv", url: "https://arxiv.org/abs/2511.12606" },
                { label: "Code", url: "https://github.com/drishyakarki/pixels_vs_positions" },
                { label: "Dataset", url: "https://huggingface.co/datasets/OpenSportsLab/SoccerNet-GAR" },
                { label: "Challenge", url: "https://www.soccer-net.org/challenges/2027" }
            ],
            bibtex: `@inproceedings{karki2026pixels,
  title     = {Pixels or Positions? Benchmarking Modalities in Group Activity Recognition},
  author    = {Karki, Drishya and Ramazanova, Merey and Cioppa, Anthony and Giancola, Silvio and Ghanem, Bernard},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR) Workshops},
  year      = {2026}
}`
        },
        {
            title: "EasyMath: A 0-shot Math Benchmark for SLMs",
            authors: "Drishya Karki, Michiel Kamphuis, Angelecia Frey",
            venue: "arXiv preprint, 2025",
            description: "A compact maths test for small language models.",
            links: [{ label: "Paper", url: "https://arxiv.org/abs/2505.14852" }],
            bibtex: `@article{karki2025easymath,
  title   = {EasyMath: A 0-shot Math Benchmark for SLMs},
  author  = {Karki, Drishya and Kamphuis, Michiel and Frey, Angelecia},
  journal = {arXiv preprint arXiv:2505.14852},
  year    = {2025}
}`
        }
    ],

    projects: [
        {
            title: "OpenSportsLib",
            description: "A Python library for training sports video models.",
            links: [
                { label: "Code", url: "https://github.com/OpenSportsLab/opensportslib" },
                { label: "Docs", url: "https://opensportslab.github.io/opensportslib/" }
            ]
        },
        {
            title: "football_tools",
            description: "Scripts for analysing and visualising football data.",
            links: [{ label: "Code", url: "https://github.com/drishyakarki/football_tools" }]
        },
        {
            title: "TongueTechies",
            description: "Translation between Nepal Bhasa and English.",
            links: [{ label: "Code", url: "https://github.com/TongueTechies/" }]
        }
    ],

    experience: [
        {
            title: "AI Researcher",
            place: "White Cloud Digital",
            date: "Oct 2026 to now"
        },
        {
            title: "Research Engineer",
            place: "KAUST, remote",
            date: "Jan 2026 to Aug 2026"
        },
        {
            title: "Research Intern, Visiting Student",
            place: "KAUST, remote",
            date: "Nov 2024 to Nov 2025"
        },
        {
            title: "AI Researcher",
            place: "The AI Timeline, part-time",
            date: "Jun 2024 to Nov 2024"
        },
        {
            title: "AI and ML Engineer",
            place: "Acid Integrations, remote",
            date: "Nov 2023 to Nov 2024"
        },
        {
            title: "AI and ML Intern",
            place: "Acid Integrations, remote",
            date: "Aug 2023 to Nov 2023"
        }
    ],

    education: [
        {
            title: "MSc in Computer Science, intelligent systems",
            place: "University of Liège, Belgium",
            date: "Sep 2026 to 2028"
        },
        {
            title: "Bachelor in Computer Engineering",
            place: "Pokhara University, Nepal",
            date: "Jan 2019 to Sep 2024"
        }
    ],

    awards: [
        {
            title: "Generative AI with Large Language Models",
            place: "DeepLearning.AI and AWS",
            date: "Mar 2024",
            url: "https://www.coursera.org/account/accomplishments/verify/KRVXQQ7VXHE6"
        },
        {
            title: "Machine Learning Engineering for Production (MLOps)",
            place: "DeepLearning.AI",
            date: "Dec 2023",
            url: "https://www.coursera.org/account/accomplishments/specialization/PFXS5UXFDN78"
        },
        {
            title: "Deep Learning Specialization",
            place: "DeepLearning.AI",
            date: "Dec 2023"
        },
        {
            title: "Runner-up, Leapfrog Revampathon",
            place: "Leapfrog Technology",
            date: "Dec 2023"
        }
    ],

    updates: [
        {
            title: "SoccerNet 2027 opens a challenge built on our SoccerNet-GAR dataset",
            date: "Oct 2026",
            url: "https://www.soccer-net.org/challenges/2027"
        },
        {
            title: "Joined White Cloud Digital as an AI Researcher",
            date: "Oct 2026"
        },
        {
            title: "Started my master's in Computer Science at the University of Liège",
            date: "Sep 2026"
        },
        {
            title: "Pixels or Positions? accepted to CVsports 2026 at CVPR",
            date: "Mar 2026",
            url: "https://openaccess.thecvf.com/content/CVPR2026W/CVsports/html/Karki_Pixels_or_Positions_Benchmarking_Modalities_in_Group_Activity_Recognition_CVPRW_2026_paper.html"
        },
        {
            title: "Joined KAUST as a Research Engineer",
            date: "Jan 2026"
        },
        {
            title: "Pixels or Positions? released on arXiv",
            date: "Nov 2025",
            url: "https://arxiv.org/abs/2511.12606"
        },
        {
            title: "EasyMath released on arXiv",
            date: "May 2025",
            url: "https://arxiv.org/abs/2505.14852"
        },
        {
            title: "Started a research internship at KAUST",
            date: "Nov 2024"
        },
        {
            title: "Became an AI and ML Engineer at Acid Integrations",
            date: "Nov 2023"
        },
        {
            title: "Joined Acid Integrations as an AI and ML Intern",
            date: "Aug 2023"
        }
    ],

    skills: [
        {
            category: "Research areas",
            items: ["Video understanding", "Action recognition and spotting", "Multimodal learning", "Representation learning", "Model interpretability"]
        },
        {
            category: "Model architectures",
            items: ["Transformers", "Graph neural networks (GNNs)", "Convolutional neural networks (CNNs)", "Large language models (LLMs)"]
        },
        {
            category: "Machine learning",
            items: ["PyTorch", "Hugging Face", "scikit-learn", "OpenCV"]
        },
        {
            category: "Data and visualisation",
            items: ["NumPy", "Pandas", "SciPy", "Matplotlib"]
        },
        {
            category: "Programming",
            items: ["Python", "C++"]
        },
        {
            category: "Tools and deployment",
            items: ["FastAPI", "Flask", "Docker", "Git", "Linux"]
        }
    ]
};
