// All the content that changes over time lives in this file.
// Edit it, commit and push, and every visitor sees the update.
//
// Items appear in the order written here, so put the newest first.
// "links", "url" and "description" are optional. Leave them out if there is nothing to show.

const CONTENT = {
    papers: [
        {
            title: "Pixels or Positions? Benchmarking Modalities in Group Activity Recognition",
            authors: "Drishya Karki, Merey Ramazanova, Anthony Cioppa, Silvio Giancola, Bernard Ghanem",
            venue: "CVsports 2026 at CVPR",
            description: "To recognise what a football team is doing, is it better to watch the video or to follow where the players are? We built SoccerNet-GAR, which pairs broadcast video with player tracking for 87,939 group activities from the 64 matches of the 2022 World Cup. A small graph network on player positions beat the best video model. The dataset is now the basis of a SoccerNet 2027 challenge.",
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
            description: "A compact test of practical maths for small language models. It covers 13 categories, from basic arithmetic to word problems and algebra, and compares 23 models between 14M and 4B parameters.",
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
            description: "An open-source Python library for training and running sports video models. I helped develop it at KAUST, including tracking-based models, action spotting and dataset tools.",
            tags: ["Python", "PyTorch", "Sports video"],
            links: [
                { label: "Code", url: "https://github.com/OpenSportsLab/opensportslib" },
                { label: "Docs", url: "https://opensportslab.github.io/opensportslib/" }
            ]
        },
        {
            title: "football_tools",
            description: "The scripts I keep reaching for when I analyse and visualise football data.",
            tags: ["Python", "Football analytics"],
            links: [{ label: "Code", url: "https://github.com/drishyakarki/football_tools" }]
        },
        {
            title: "TongueTechies",
            description: "Our team built IndigeTranslate at a linguistic hackathon in Nepal, to help keep Nepal Bhasa in use. I trained and deployed the models that translate between Nepal Bhasa and English.",
            tags: ["Python", "Dart", "Translation"],
            links: [{ label: "Code", url: "https://github.com/TongueTechies/" }]
        }
    ],

    experience: [
        {
            title: "AI Researcher",
            place: "White Cloud Digital",
            date: "Oct 2026 to now",
            description: "I help write Intuitive AI Academy, a course on large language models and vision-language models.",
            links: [{ label: "Intuitive AI Academy", url: "https://www.intuitiveai.academy/" }]
        },
        {
            title: "Research Engineer",
            place: "KAUST, remote",
            date: "Jan 2026 to Aug 2026",
            description: "I published our work on group activity recognition in CVsports 2026 at CVPR and helped develop OpenSportsLib. With the FIFA Research Institute at KAUST, I worked on spotting headers from player skeletons, to support medical and referee teams."
        },
        {
            title: "Research Intern, Visiting Student",
            place: "KAUST, remote",
            date: "Nov 2024 to Nov 2025",
            description: "I built efficient tracking-based models for recognising events in football, supervised by Silvio Giancola, Anthony Cioppa and Bernard Ghanem. In the OSL Action Spotting library, I raised the baseline from 34% to 76% tight mAP on two-class ball action spotting. I also added a tactical minimap tool to the official SoccerNet repository.",
            links: [{ label: "OSL Action Spotting", url: "https://github.com/OpenSportsLab/OSL-ActionSpotting" }, { label: "Minimap tool", url: "https://github.com/SoccerNet/SoccerNet/tree/main/visualization_tools" }]
        },
        {
            title: "AI Researcher",
            place: "The AI Timeline, part-time",
            date: "Jun 2024 to Nov 2024",
            description: "I reviewed new AI papers every week and wrote articles about the most important ones. Our following on X grew from 200 to more than 10,000."
        },
        {
            title: "AI and ML Engineer",
            place: "Acid Integrations, remote",
            date: "Nov 2023 to Nov 2024",
            description: "I worked on a football scouting product: player tracking, jersey number detection, action categories, heatmaps, minimaps and a system that matches players with clubs, agents and scouts."
        },
        {
            title: "AI and ML Intern",
            place: "Acid Integrations, remote",
            date: "Aug 2023 to Nov 2023",
            description: "I trained an English and German translation model and built a pipeline that adds translated, timed subtitles to video. I also wrote classic algorithms such as k-means, regression and PCA from scratch."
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
            links: [{ label: "Certificate", url: "https://www.coursera.org/account/accomplishments/verify/KRVXQQ7VXHE6" }]
        },
        {
            title: "Machine Learning Engineering for Production (MLOps)",
            place: "DeepLearning.AI",
            date: "Dec 2023",
            links: [{ label: "Certificate", url: "https://www.coursera.org/account/accomplishments/specialization/PFXS5UXFDN78" }]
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
