from typing import List, Dict, Any

CAREER_ROLES: List[Dict[str, Any]] = [
    {
        "id": "full-stack",
        "title": "Full-Stack Engineer",
        "devanagari": "पूर्ण-स्टैक अभियंता",
        "level": "Mid-Level",
        "category": "Software Engineering",
        "description": "Architects, builds, and scales end-to-end web applications across modern frontends, robust REST/GraphQL backends, and cloud databases.",
        "core_skills": ["React", "TypeScript", "Node.js", "SQL", "Docker", "REST API", "Git"],
        "prerequisites": ["HTML/CSS/JavaScript fundamentals", "Basic relational databases", "HTTP protocols"],
        "beginner_path": "HTML, modern CSS, JavaScript ES6+, React, Node.js fundamentals.",
        "intermediate_path": "TypeScript, Express/FastAPI, PostgreSQL indexing, Docker containerization, Jest/Pytest.",
        "advanced_path": "Distributed systems, caching with Redis, CI/CD pipelines, Kubernetes, microservices architecture.",
        "projects": [
            {
                "title": "Full-Stack Task & Workflow Hub",
                "difficulty": "Intermediate",
                "description": "Build a multi-user Kanban platform with React, Node/Express, and PostgreSQL with JWT auth.",
                "deliverables": "Live URL, GitHub repository with clean README, Dockerfile."
            },
            {
                "title": "Real-Time Collaboration Canvas",
                "difficulty": "Advanced",
                "description": "WebSocket-driven whiteboard or chat server with state synchronization and Redis pub/sub.",
                "deliverables": "Benchmark load tests, automated CI/CD pipeline via GitHub Actions."
            }
        ],
        "interview_topics": [
            "Event loop and concurrency in JavaScript/Node.js",
            "State management patterns (Redux vs Context vs Zustand)",
            "SQL query optimization and database indexing",
            "REST vs GraphQL API design trade-offs",
            "CORS, authentication (JWT vs Sessions), and OWASP security"
        ],
        "skill_graph": [
            {"id": "git", "label": "Git & GitHub", "x": 60, "y": 80, "category": "Foundation", "status": "Completed"},
            {"id": "js", "label": "JavaScript ES6+", "x": 160, "y": 80, "category": "Frontend", "status": "Completed"},
            {"id": "ts", "label": "TypeScript", "x": 260, "y": 80, "category": "Frontend", "status": "In progress"},
            {"id": "react", "label": "React.js", "x": 360, "y": 80, "category": "Frontend", "status": "In progress"},
            {"id": "node", "label": "Node.js & Express", "x": 160, "y": 180, "category": "Backend", "status": "Not started"},
            {"id": "sql", "label": "PostgreSQL & SQL", "x": 260, "y": 180, "category": "Database", "status": "Not started"},
            {"id": "docker", "label": "Docker Containers", "x": 360, "y": 180, "category": "DevOps", "status": "Not started"},
            {"id": "cloud", "label": "Cloud Deployment (AWS)", "x": 460, "y": 130, "category": "Cloud", "status": "Not started"}
        ]
    },
    {
        "id": "ai-ml",
        "title": "AI & Machine Learning Engineer",
        "devanagari": "एआई एवं मशीन लर्निंग अभियंता",
        "level": "Mid to Senior",
        "category": "Artificial Intelligence",
        "description": "Develops, trains, and operationalizes predictive machine learning models, neural networks, and generative AI pipelines.",
        "core_skills": ["Python", "PyTorch", "Scikit-Learn", "FastAPI", "Docker", "Data Analysis", "NLP"],
        "prerequisites": ["Linear algebra", "Probability & statistics", "Proficiency in Python and OOP"],
        "beginner_path": "Python for Data Science, NumPy, Pandas, Scikit-Learn supervised & unsupervised algorithms.",
        "intermediate_path": "Deep learning with PyTorch, CNNs, Transformers, model validation and hyperparameter tuning.",
        "advanced_path": "LLM fine-tuning, RAG (Retrieval-Augmented Generation), vector databases (Qdrant/Pinecone), MLOps.",
        "projects": [
            {
                "title": "Domain-Specific RAG QA System",
                "difficulty": "Intermediate",
                "description": "Vectorize technical documentation and deploy a conversational search API with LangChain and FastAPI.",
                "deliverables": "Evaluation benchmarks, containerized backend."
            },
            {
                "title": "Predictive Customer Churn Pipeline",
                "difficulty": "Beginner",
                "description": "Full exploratory data analysis, feature engineering, and model deployment comparing Random Forest vs XGBoost.",
                "deliverables": "Jupyter notebook with findings, Streamlit interactive dashboard."
            }
        ],
        "interview_topics": [
            "Bias-variance trade-off and regularization techniques (L1/L2)",
            "Self-attention mechanism and Transformer architecture",
            "Precision, Recall, F1-Score, and ROC-AUC curve interpretation",
            "Handling imbalanced datasets (SMOTE, class weighting)",
            "Model quantization and low-latency inference serving"
        ],
        "skill_graph": [
            {"id": "python", "label": "Python & NumPy", "x": 60, "y": 80, "category": "Foundation", "status": "Completed"},
            {"id": "math", "label": "Linear Algebra & Stats", "x": 160, "y": 80, "category": "Foundation", "status": "Completed"},
            {"id": "sklearn", "label": "Scikit-Learn ML", "x": 260, "y": 80, "category": "Machine Learning", "status": "In progress"},
            {"id": "pytorch", "label": "PyTorch Deep Learning", "x": 360, "y": 80, "category": "Deep Learning", "status": "Not started"},
            {"id": "nlp", "label": "NLP & Transformers", "x": 460, "y": 80, "category": "AI Specialty", "status": "Not started"},
            {"id": "fastapi", "label": "FastAPI Model Serving", "x": 260, "y": 180, "category": "Deployment", "status": "In progress"},
            {"id": "rag", "label": "Vector Search & RAG", "x": 360, "y": 180, "category": "GenAI", "status": "Not started"},
            {"id": "mlops", "label": "MLOps & Monitoring", "x": 460, "y": 180, "category": "DevOps", "status": "Not started"}
        ]
    },
    {
        "id": "data-analyst",
        "title": "Data Analyst",
        "devanagari": "डेटा विश्लेषक",
        "level": "Entry to Mid",
        "category": "Data & Analytics",
        "description": "Transforms raw transactional and business data into clear, actionable visual dashboards, KPI reports, and statistical insights.",
        "core_skills": ["SQL", "Python", "Tableau", "Excel", "Data Cleaning", "Statistics"],
        "prerequisites": ["Spreadsheet formulas", "Basic arithmetic and logic", "Critical thinking"],
        "beginner_path": "Advanced Excel (XLOOKUP, Pivot Tables), SQL queries (SELECT, JOIN, GROUP BY).",
        "intermediate_path": "Python with Pandas & Seaborn, Power BI / Tableau dashboard design, A/B test analysis.",
        "advanced_path": "Predictive time-series modeling, data warehouse querying (Snowflake/BigQuery), business storytelling.",
        "projects": [
            {
                "title": "E-Commerce Revenue & Retention Dashboard",
                "difficulty": "Beginner",
                "description": "Analyze 100K+ transactional records using PostgreSQL and visualize customer cohorts in Tableau.",
                "deliverables": "Published interactive dashboard, SQL query scripts."
            }
        ],
        "interview_topics": [
            "SQL Window functions (ROW_NUMBER, RANK, DENSE_RANK)",
            "A/B testing methodology and statistical significance",
            "Data normalization vs denormalization for analytical reporting",
            "Handling null, missing, and duplicate values in pipelines"
        ],
        "skill_graph": [
            {"id": "excel", "label": "Advanced Excel", "x": 80, "y": 100, "category": "Tools", "status": "Completed"},
            {"id": "sql", "label": "SQL & Window Functions", "x": 200, "y": 100, "category": "Core", "status": "In progress"},
            {"id": "viz", "label": "Tableau / Power BI", "x": 320, "y": 100, "category": "Visualization", "status": "In progress"},
            {"id": "python_da", "label": "Python & Pandas", "x": 440, "y": 100, "category": "Programming", "status": "Not started"}
        ]
    },
    {
        "id": "cloud",
        "title": "Cloud Architect / Engineer",
        "devanagari": "क्लाउड अभियंता",
        "level": "Mid to Senior",
        "category": "Infrastructure",
        "description": "Designs, provisions, and secures high-availability cloud infrastructure, serverless architectures, and automated pipelines.",
        "core_skills": ["AWS", "Docker", "Kubernetes", "Terraform", "Linux", "Networking", "CI/CD"],
        "prerequisites": ["Linux command line", "Networking fundamentals (DNS, TCP/IP, VPC, Subnets)"],
        "beginner_path": "Linux system administration, AWS core services (EC2, S3, IAM, VPC), Git.",
        "intermediate_path": "Infrastructure as Code with Terraform, Docker containerization, automated GitHub Actions.",
        "advanced_path": "Multi-region Kubernetes clusters (EKS), Zero-Trust security, cost optimization, disaster recovery.",
        "projects": [
            {
                "title": "Terraform-Automated Multi-Tier AWS Architecture",
                "difficulty": "Intermediate",
                "description": "Deploy autoscaled VPC, private subnets, RDS instance, and application load balancer using modular Terraform.",
                "deliverables": "Terraform code repository with architecture diagram."
            }
        ],
        "interview_topics": [
            "Designing for 99.99% availability and fault tolerance",
            "VPC peering vs Transit Gateway architectures",
            "Container orchestration and Kubernetes Pod lifecycle",
            "IAM least-privilege security policies"
        ],
        "skill_graph": [
            {"id": "linux", "label": "Linux Administration", "x": 80, "y": 100, "category": "Foundation", "status": "Completed"},
            {"id": "aws", "label": "AWS Core (EC2/S3/VPC)", "x": 200, "y": 100, "category": "Cloud", "status": "In progress"},
            {"id": "docker", "label": "Docker & K8s", "x": 320, "y": 100, "category": "Containers", "status": "Not started"},
            {"id": "terraform", "label": "Terraform IaC", "x": 440, "y": 100, "category": "Automation", "status": "Not started"}
        ]
    },
    {
        "id": "cybersecurity",
        "title": "Cybersecurity Analyst",
        "devanagari": "साइबर सुरक्षा विश्लेषक",
        "level": "Entry to Mid",
        "category": "Security",
        "description": "Protects organizational digital assets by monitoring vulnerabilities, configuring SIEM alerts, and executing incident response protocols.",
        "core_skills": ["Network Security", "Linux", "SIEM (Splunk)", "Wireshark", "Vulnerability Assessment", "Python"],
        "prerequisites": ["OSI 7-layer model", "Operating systems fundamentals", "Basic scripting"],
        "beginner_path": "CompTIA Security+ concepts, Linux permissions, network packet analysis with Wireshark.",
        "intermediate_path": "SIEM configuration (Splunk/ELK), threat intelligence feeds, incident triage protocols.",
        "advanced_path": "Penetration testing (Metasploit, Burp Suite), cloud security posture management (CSPM).",
        "projects": [
            {
                "title": "SOC Threat Detection & Incident Simulation",
                "difficulty": "Intermediate",
                "description": "Build a home lab simulating a brute force and port scan attack, analyzing logs in Splunk.",
                "deliverables": "Incident response report detailing timeline, IoCs, and remediation."
            }
        ],
        "interview_topics": [
            "Explain the difference between Symmetric and Asymmetric encryption",
            "How does a SYN flood attack work and how do you mitigate it?",
            "Steps in the NIST Incident Response lifecycle",
            "Common web vulnerabilities from the OWASP Top 10 (SQLi, XSS, CSRF)"
        ],
        "skill_graph": [
            {"id": "net", "label": "Network Protocols", "x": 80, "y": 100, "category": "Foundation", "status": "Completed"},
            {"id": "wireshark", "label": "Packet Analysis", "x": 200, "y": 100, "category": "Analysis", "status": "In progress"},
            {"id": "siem", "label": "SIEM & SOC Operations", "x": 320, "y": 100, "category": "Defense", "status": "Not started"},
            {"id": "vuln", "label": "Vulnerability Assessment", "x": 440, "y": 100, "category": "Auditing", "status": "Not started"}
        ]
    },
    {
        "id": "ui-ux",
        "title": "UI/UX Product Designer",
        "devanagari": "यूआई/यूएक्स उत्पाद डिज़ाइनर",
        "level": "Entry to Mid",
        "category": "Design & Product",
        "description": "Designs intuitive, human-centered digital experiences, wireframes, accessible design systems, and responsive interactive prototypes.",
        "core_skills": ["Figma", "User Research", "Wireframing", "Design Systems", "Prototyping", "WCAG Accessibility"],
        "prerequisites": ["Visual hierarchy principles", "Empathy and communication", "Basic layout theory"],
        "beginner_path": "Typography, color contrast ratios, Figma auto-layout and components.",
        "intermediate_path": "Conducting user interviews, usability testing, micro-interactions, WCAG 2.1 compliance.",
        "advanced_path": "Scalable multi-brand design tokens, design system governance, data-informed UX iteration.",
        "projects": [
            {
                "title": "End-to-End FinTech Mobile App Case Study",
                "difficulty": "Intermediate",
                "description": "Conduct user research on personal budgeting pain points, create high-fidelity prototype in Figma.",
                "deliverables": "Figma community file, documented case study explaining design rationale."
            }
        ],
        "interview_topics": [
            "Walk me through your design process from ambiguity to high-fidelity",
            "How do you test and validate usability with real users?",
            "How do you balance aesthetic delight with accessibility standards?",
            "Handling pushback from engineers on complex UI components"
        ],
        "skill_graph": [
            {"id": "figma", "label": "Figma Mastery", "x": 80, "y": 100, "category": "Tooling", "status": "Completed"},
            {"id": "research", "label": "User Research", "x": 200, "y": 100, "category": "UX", "status": "In progress"},
            {"id": "design_sys", "label": "Design Systems", "x": 320, "y": 100, "category": "UI", "status": "In progress"},
            {"id": "wcag", "label": "WCAG Accessibility", "x": 440, "y": 100, "category": "Standards", "status": "Not started"}
        ]
    },
    {
        "id": "backend",
        "title": "Backend Systems Engineer",
        "devanagari": "बैकएंड प्रणाली अभियंता",
        "level": "Mid-Level",
        "category": "Software Engineering",
        "description": "Specializes in scalable server-side architectures, database query optimization, high-throughput APIs, and reliable message queuing.",
        "core_skills": ["Python", "Go/Java", "PostgreSQL", "Redis", "Docker", "Kafka/RabbitMQ", "System Design"],
        "prerequisites": ["Data structures & algorithms", "Concurrency concepts", "SQL fundamentals"],
        "beginner_path": "Python/Go syntax, REST API development with FastAPI, relational databases.",
        "intermediate_path": "Database transactions (ACID), connection pooling, Redis caching, async task queues.",
        "advanced_path": "Message streaming with Kafka, distributed locks, database sharding, observability with OpenTelemetry.",
        "projects": [
            {
                "title": "High-Throughput Rate Limiter Microservice",
                "difficulty": "Intermediate",
                "description": "Token bucket rate limiter using Redis and Go or Python, handling 10K requests/sec.",
                "deliverables": "Benchmark results, Docker compose setup."
            }
        ],
        "interview_topics": [
            "CAP theorem and eventual consistency in distributed systems",
            "Database indexing internals (B-Trees vs Hash indexes)",
            "Optimistic vs Pessimistic concurrency locking",
            "Graceful degradation and circuit breaker design patterns"
        ],
        "skill_graph": [
            {"id": "core_lang", "label": "Python / Go Core", "x": 80, "y": 100, "category": "Language", "status": "Completed"},
            {"id": "db_deep", "label": "PostgreSQL & Indexing", "x": 200, "y": 100, "category": "Database", "status": "In progress"},
            {"id": "caching", "label": "Redis Caching", "x": 320, "y": 100, "category": "Architecture", "status": "Not started"},
            {"id": "sys_design", "label": "System Design", "x": 440, "y": 100, "category": "Scale", "status": "Not started"}
        ]
    },
    {
        "id": "frontend",
        "title": "Frontend Engineer",
        "devanagari": "फ़्रंटएंड अभियंता",
        "level": "Mid-Level",
        "category": "Software Engineering",
        "description": "Builds high-performance, accessible, and reactive user interfaces using modern JavaScript/TypeScript, React/Next.js, and CSS architectures.",
        "core_skills": ["React", "TypeScript", "Next.js", "CSS/Tailwind", "State Management", "Performance Optimization", "Testing"],
        "prerequisites": ["HTML semantic markup", "CSS layout (Flexbox/Grid)", "JavaScript ES6+ fundamentals"],
        "beginner_path": "Modern JavaScript, DOM manipulation, responsive CSS, React component architecture.",
        "intermediate_path": "TypeScript with React, custom hooks, server-state with TanStack Query, automated testing with Vitest.",
        "advanced_path": "Core Web Vitals optimization, server components (RSC), micro-frontends, bundle size minimization.",
        "projects": [
            {
                "title": "Production-Ready E-Commerce Storefront",
                "difficulty": "Intermediate",
                "description": "Next.js storefront with dynamic routing, cart state, optimistic updates, and 95+ Lighthouse score.",
                "deliverables": "Live Vercel deployment, GitHub repository with accessibility audits."
            }
        ],
        "interview_topics": [
            "React Virtual DOM vs Direct DOM rendering mechanisms",
            "Optimizing Core Web Vitals (LCP, FID/INP, CLS)",
            "Web accessibility (ARIA roles, keyboard trap prevention)",
            "Tree-shaking and modern JavaScript bundler internals"
        ],
        "skill_graph": [
            {"id": "fe_js", "label": "JavaScript & DOM", "x": 80, "y": 100, "category": "Foundation", "status": "Completed"},
            {"id": "fe_react", "label": "React.js & Hooks", "x": 200, "y": 100, "category": "Framework", "status": "In progress"},
            {"id": "fe_ts", "label": "TypeScript for UI", "x": 320, "y": 100, "category": "Typing", "status": "In progress"},
            {"id": "fe_perf", "label": "Performance & Vitals", "x": 440, "y": 100, "category": "Optimization", "status": "Not started"}
        ]
    },
    {
        "id": "data-scientist",
        "title": "Data Scientist",
        "devanagari": "डेटा वैज्ञानिक",
        "level": "Mid to Senior",
        "category": "Data & Analytics",
        "description": "Applies rigorous statistical modeling, hypothesis testing, machine learning, and data wrangling to solve high-impact strategic business problems.",
        "core_skills": ["Python", "R", "SQL", "Machine Learning", "Hypothesis Testing", "Data Storytelling"],
        "prerequisites": ["Multivariate calculus", "Inferential statistics", "Data structures"],
        "beginner_path": "Exploratory data analysis, probability distributions, SQL for data science.",
        "intermediate_path": "Feature engineering, cross-validation, tree-based models, causal inference.",
        "advanced_path": "Deep neural networks, experimentation at scale, presenting executive decision models.",
        "projects": [
            {
                "title": "Customer Lifetime Value (LTV) Prediction",
                "difficulty": "Intermediate",
                "description": "Build a probabilistic BG/NBD and Gamma-Gamma model to forecast revenue across customer cohorts.",
                "deliverables": "Technical whitepaper with statistical justifications."
            }
        ],
        "interview_topics": [
            "Explain Central Limit Theorem and its practical application in testing",
            "How do you handle collinear features in linear models?",
            "Overfitting detection and hyperparameter cross-validation techniques"
        ],
        "skill_graph": [
            {"id": "ds_math", "label": "Probability & Stats", "x": 80, "y": 100, "category": "Foundation", "status": "Completed"},
            {"id": "ds_py", "label": "Python & EDA", "x": 200, "y": 100, "category": "Analysis", "status": "In progress"},
            {"id": "ds_ml", "label": "Predictive Modeling", "x": 320, "y": 100, "category": "Modeling", "status": "Not started"},
            {"id": "ds_causal", "label": "Causal Inference", "x": 440, "y": 100, "category": "Advanced", "status": "Not started"}
        ]
    }
]

# 8 Learning Cards for Home Page and Roadmap
LEARNING_MILESTONES = [
    {
        "id": "py-fund",
        "skill": "Python for Engineers",
        "why_it_matters": "The lingua franca of backend APIs, automation scripts, and AI/ML model deployment.",
        "estimated_duration": "3-4 weeks (6 hrs/wk)",
        "prerequisites": "Basic algorithmic thinking and terminal usage.",
        "project": "CLI Log File Analyzer & Summary Report Generator",
        "status": "In progress",
        "real_resource_url": "https://docs.python.org/3/tutorial/",
        "resource_name": "Official Python Documentation & Tutorial"
    },
    {
        "id": "dsa-core",
        "skill": "Data Structures & Algorithms",
        "why_it_matters": "Enables writing memory-efficient, performant code that passes technical coding screens.",
        "estimated_duration": "4-6 weeks (8 hrs/wk)",
        "prerequisites": "Proficiency in at least one programming language (Python, JS, Java).",
        "project": "Custom In-Memory Cache with LRU Eviction Policy",
        "status": "In progress",
        "real_resource_url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
        "resource_name": "MIT OpenCourseWare: Introduction to Algorithms"
    },
    {
        "id": "sql-query",
        "skill": "SQL & Relational Databases",
        "why_it_matters": "Essential for querying transactional datastores and modeling multi-table relationships.",
        "estimated_duration": "2-3 weeks (5 hrs/wk)",
        "prerequisites": "Familiarity with spreadsheets or tabular records.",
        "project": "Multi-Entity E-Commerce Schema with Complex JOIN Queries",
        "status": "Completed",
        "real_resource_url": "https://mode.com/sql-tutorial/",
        "resource_name": "Mode Analytics SQL Tutorial"
    },
    {
        "id": "ml-fund",
        "skill": "Machine Learning Fundamentals",
        "why_it_matters": "Enables integrating predictive capabilities and automated classification into software.",
        "estimated_duration": "4-5 weeks (8 hrs/wk)",
        "prerequisites": "Python, basic linear algebra, and statistical variance.",
        "project": "House Price Prediction Model with Feature Scaling",
        "status": "Not started",
        "real_resource_url": "https://scikit-learn.org/stable/tutorial/index.html",
        "resource_name": "Scikit-Learn Official User Guide"
    },
    {
        "id": "rest-api",
        "skill": "RESTful API Architecture",
        "why_it_matters": "Standard communication mechanism connecting client interfaces with backend services.",
        "estimated_duration": "2 weeks (6 hrs/wk)",
        "prerequisites": "Basic HTTP methods (GET, POST, PUT, DELETE) and JSON formatting.",
        "project": "Secure CRUD API with Validation, Pagination & Authentication",
        "status": "Completed",
        "real_resource_url": "https://fastapi.tiangolo.com/tutorial/",
        "resource_name": "FastAPI Interactive Documentation"
    },
    {
        "id": "cloud-fund",
        "skill": "Cloud Infrastructure (AWS)",
        "why_it_matters": "Modern enterprise applications run on managed cloud primitives rather than bare metal.",
        "estimated_duration": "3 weeks (6 hrs/wk)",
        "prerequisites": "Basic networking and server fundamentals.",
        "project": "Serverless Static Site with CloudFront & S3 Storage",
        "status": "In progress",
        "real_resource_url": "https://aws.amazon.com/getting-started/",
        "resource_name": "AWS Getting Started Resource Center"
    },
    {
        "id": "git-workflow",
        "skill": "Git & Collaborative Version Control",
        "why_it_matters": "Required in 100% of professional engineering teams to collaborate safely without code loss.",
        "estimated_duration": "1 week (4 hrs/wk)",
        "prerequisites": "Terminal commands basics.",
        "project": "Multi-branch Pull Request with Conflict Resolution & Git Rebase",
        "status": "Completed",
        "real_resource_url": "https://git-scm.com/book/en/v2",
        "resource_name": "Pro Git Book (Free Community Edition)"
    },
    {
        "id": "react-modern",
        "skill": "Modern React.js & State Architecture",
        "why_it_matters": "Dominant UI library power across web startups and enterprise software dashboards.",
        "estimated_duration": "3-4 weeks (7 hrs/wk)",
        "prerequisites": "JavaScript ES6+ (destructuring, promises, array methods).",
        "project": "Dynamic Analytics Dashboard with Chart Visualizations",
        "status": "In progress",
        "real_resource_url": "https://react.dev/learn",
        "resource_name": "Official React Documentation & Interactive Guides"
    }
]

# 7-Phase Learning Roadmap
ROADMAP_PHASES = [
    {
        "phase": 1,
        "name": "Phase 1: Foundational Literacy",
        "sanskrit": "आरम्भ (Aarambh)",
        "description": "Establish core programming semantics, version control discipline, and command-line comfort.",
        "milestones": ["Master Git branch workflows", "Write clean Python or JavaScript functions", "Setup developer tooling"],
        "estimated_weeks": 3
    },
    {
        "phase": 2,
        "name": "Phase 2: Data Persistence & Modeling",
        "sanskrit": "आधार (Aadhaar)",
        "description": "Understand structured relational data, SQL query execution plans, and schema normalization.",
        "milestones": ["Design 3NF relational schemas", "Write multi-table INNER and LEFT JOINs", "Implement database migrations"],
        "estimated_weeks": 3
    },
    {
        "phase": 3,
        "name": "Phase 3: Service & Interface Development",
        "sanskrit": "निर्माण (Nirmaan)",
        "description": "Build high-speed RESTful services, validate incoming payloads, and render reactive web interfaces.",
        "milestones": ["Build validated API endpoints with Pydantic/FastAPI", "Construct responsive React components", "Integrate state management"],
        "estimated_weeks": 4
    },
    {
        "phase": 4,
        "name": "Phase 4: Containerization & Cloud Deployment",
        "sanskrit": "प्रसार (Prasaar)",
        "description": "Package applications into reproducible Docker containers and deploy to managed cloud hosts.",
        "milestones": ["Write multi-stage Dockerfiles", "Deploy to cloud compute (AWS EC2/Lambda or Render)", "Configure environment variables securely"],
        "estimated_weeks": 3
    },
    {
        "phase": 5,
        "name": "Phase 5: Capstone Portfolio Evidence",
        "sanskrit": "प्रमाण (Pramāṇa)",
        "description": "Create a fully documented real-world project with automated tests, live demo, and clean architecture.",
        "milestones": ["Achieve 80%+ test coverage with pytest/vitest", "Deploy public live demo", "Write architectural case study in README"],
        "estimated_weeks": 4
    },
    {
        "phase": 6,
        "name": "Phase 6: Technical Interview Preparation",
        "sanskrit": "अभ्यास (Abhyāsa)",
        "description": "Rehearse live technical system design, coding challenges, and STAR behavioral answers.",
        "milestones": ["Practice 30 LeetCode Medium/Easy problems", "Rehearse system design patterns", "Formulate 5 STAR behavioral stories"],
        "estimated_weeks": 3
    },
    {
        "phase": 7,
        "name": "Phase 7: Resume Optimization & Application",
        "sanskrit": "विकास (Vikās)",
        "description": "Refine resume bullet points using quantified impact metrics and apply to aligned target opportunities.",
        "milestones": ["Execute Kaushal Marg AI resume audit", "Incorporate missing high-priority keywords", "Target 10 high-match positions"],
        "estimated_weeks": 2
    }
]

# Curated Sample Demo Analysis
SAMPLE_DEMO_DATA = {
    "mode": "DEMO DATA",
    "demo_disclaimer": "DEMO DATA — Illustrative results, not a real resume analysis.",
    "explainable_match_estimate": 82,
    "rubric_weights": {
        "skill_coverage": 30,
        "experience": 20,
        "projects": 15,
        "job_requirement_coverage": 15,
        "achievement_specificity": 10,
        "readability": 10
    },
    "rubric_breakdown": {
        "skill_coverage": 25,
        "experience": 17,
        "projects": 13,
        "job_requirement_coverage": 12,
        "achievement_specificity": 8,
        "readability": 7,
        "total_estimate": 82
    },
    "matched_skills": ["Python", "JavaScript", "React", "Sql", "Git", "Rest Api"],
    "missing_skills": ["Docker", "Aws", "Kubernetes", "Ci/Cd"],
    "findings": [
        {
            "title": "Cloud Deployment: AWS Not Found",
            "importance": "High",
            "resume_passage": "not found in resume",
            "job_requirement": "Experience deploying scalable fullstack services on AWS (EC2, S3, RDS).",
            "explanation": "No cloud provider terms were detected in the candidate resume.",
            "suggestion": "If you have used AWS in personal or university projects, list them under a Projects section with specific services.",
            "source": "rule-based",
            "confidence": 0.95
        },
        {
            "title": "Containerization: Docker Missing",
            "importance": "Medium",
            "resume_passage": "not found in resume",
            "job_requirement": "Familiarity with containerized workflows using Docker and Docker Compose.",
            "explanation": "Docker was not identified in the skills or experience passages.",
            "suggestion": "Containerize your capstone application and link the Dockerfile in your GitHub repository.",
            "source": "rule-based",
            "confidence": 0.95
        },
        {
            "title": "Achievement Specificity: Strong Quantitative Proof",
            "importance": "Low",
            "resume_passage": "Increased query execution velocity by 38% through database indexing.",
            "job_requirement": "Demonstrated track record of delivering measurable technical results.",
            "explanation": "Multiple bullet points provide clear percentages and scale indicators.",
            "suggestion": "Continue highlighting exact measurable outcomes in your interview answers.",
            "source": "rule-based",
            "confidence": 0.90
        }
    ],
    "xray": {
        "summary": {
            "status": "Good",
            "notes": "Direct 2-sentence summary orienting candidate as full-stack developer."
        },
        "experience": {
            "status": "Strong",
            "notes": "Detected 3 chronological milestones with active technical verbs."
        },
        "skills": {
            "status": "Matched",
            "matched_count": 6,
            "missing_count": 4,
            "notes": "Strong alignment on core web development stack."
        },
        "metrics": {
            "status": "Quantified",
            "notes": "Multiple metric citations present."
        }
    },
    "what_if_simulator": [
        {"skill": "Docker Containerization", "potential_gain": 5, "category": "DevOps"},
        {"skill": "AWS Cloud Services", "potential_gain": 7, "category": "Cloud"},
        {"skill": "Kubernetes Orchestration", "potential_gain": 4, "category": "Infrastructure"}
    ],
    "interview_hints": [
        "Expect in-depth questions comparing SQL relational storage with NoSQL document stores.",
        "Be prepared to whiteboard how you architect a resilient REST API with database transactions."
    ]
}
