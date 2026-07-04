export const projectFilters = [
    "All",
    "Featured",
    "Production",
    "Backend",
    "AI",
    "Infrastructure",
    "API",
    "Telegram",
    "Pet Project",
    "Frontend",
];

const media = (id: string) => ({
    heroImage: `/projects/${id}/hero.webp`,
    demoVideo: `/projects/${id}/demo.mp4`,
    screenshots: [
        { title: "Main screen", image: `/projects/${id}/screen-1.webp` },
        { title: "Workflow", image: `/projects/${id}/screen-2.webp` },
        { title: "Architecture", image: `/projects/${id}/screen-3.webp` },
        { title: "Result", image: `/projects/${id}/screen-4.webp` },
    ],
});

export const projects = [
    {
        id: "ai-ustaz",
        title: "AI Ustaz",
        subtitle: "Production AI Tutor",
        category: "AI",
        status: "Production",
        featured: true,
        tags: ["Featured", "Production", "AI", "Telegram", "Backend"],
        stack: [
            "Go",
            "PostgreSQL",
            "Gemini",
            "OpenAI STT",
            "Docker",
            "Prometheus",
            "Railway",
        ],
        github: "https://github.com/cobrich/ai-tutor-bot",

        overview:
            "Production-ready educational Telegram bot that helps students solve problems from text, images, and voice messages.",
        goal: "Build an AI tutor that explains school subjects step by step instead of simply giving final answers.",
        solution:
            "Implemented a Go backend with Telegram handlers, AI provider abstraction, PostgreSQL storage, conversation history, rate limits, analytics, feedback and monitoring.",

        architecture: [
            "Telegram User",
            "Telegram Bot API",
            "Go Telegram Handler",
            "Tutor Service",
            "Subject Detection",
            "Gemini / OpenAI STT",
            "PostgreSQL",
            "Prometheus Metrics",
            "Railway Deployment",
        ],

        features: [
            "Text, image and voice questions",
            "Google Gemini integration",
            "OpenAI speech-to-text",
            "Conversation memory",
            "Subject detection",
            "Feedback system",
            "Daily rate limiting",
            "Prometheus metrics",
            "Health check",
            "Docker/Railway deployment",
        ],

        challenges: [
            "Handling different input pipelines for text, image and voice",
            "Telegram markdown formatting and message length limits",
            "Designing subject-aware prompts",
            "Storing conversation history safely",
            "Adding production monitoring and graceful shutdown",
        ],

        learned: [
            "Go project architecture",
            "AI integrations",
            "PostgreSQL schema design",
            "Telegram Bot API",
            "Prometheus metrics",
            "Docker deployment",
        ],

        metrics: [
            { label: "Input Types", value: "3" },
            { label: "AI Providers", value: "2" },
            { label: "Storage", value: "Postgres" },
            { label: "Deployment", value: "Railway" },
        ],

        timeline: [
            {
                title: "Architecture Design",
                description:
                    "Separated Telegram handlers, business logic, AI clients, storage, metrics and configuration.",
            },
            {
                title: "AI Integration",
                description:
                    "Integrated Gemini for answers and OpenAI Speech-to-Text for voice messages.",
            },
            {
                title: "Persistence",
                description:
                    "Added PostgreSQL storage for users, history, limits, feedback and analytics.",
            },
            {
                title: "Production Readiness",
                description:
                    "Added Docker, health checks, Prometheus metrics and graceful shutdown.",
            },
        ],

        apiRequest: `Telegram message:
{
  "type": "voice | image | text",
  "content": "student question"
}`,

        apiResponse: `AI Tutor response:
{
  "subject": "Mathematics",
  "answer": "Step-by-step explanation",
  "history_saved": true,
  "feedback_enabled": true
}`,

        ...media("ai-ustaz"),
    },

    {
        id: "scam-checker",
        title: "Scam Checker API",
        subtitle: "Threat Intelligence Backend",
        category: "Backend",
        status: "Featured",
        featured: true,
        tags: ["Featured", "Backend", "API"],
        stack: [
            "Go",
            "Fiber",
            "Redis",
            "PostgreSQL",
            "Docker",
            "WHOIS",
            "DNS",
            "SSL",
        ],
        github: "https://github.com/cobrich/scam-checker-api",

        overview:
            "Threat intelligence API for detecting phishing, scam URLs, suspicious domains and risky infrastructure.",
        goal: "Create a backend service that analyzes URLs and returns a clear risk score with technical signals.",
        solution:
            "Built a modular scanning pipeline with whitelist checks, Redis cache, PostgreSQL threat feeds, heuristic analysis and infrastructure scanning.",

        architecture: [
            "Client",
            "Fiber REST API",
            "Checker Service",
            "Redis Cache",
            "PostgreSQL Threat DB",
            "DNS / SSL / WHOIS / HTTP Scan",
            "Risk Scoring Engine",
            "JSON Response",
        ],

        features: [
            "Threat feed aggregation",
            "Redis-backed cache",
            "DNS analysis",
            "SSL/TLS checks",
            "WHOIS analysis",
            "HTTP content scan",
            "Risk score from 0 to 100",
            "Docker Compose setup",
        ],

        challenges: [
            "Combining multiple signals into one verdict",
            "Reducing false positives",
            "Caching repeated checks",
            "Designing concurrent network scanning",
            "Normalizing threat intelligence data",
        ],

        learned: [
            "Concurrent backend pipelines",
            "Redis caching",
            "Security-focused backend design",
            "PostgreSQL optimization",
            "REST API design",
        ],

        metrics: [
            { label: "Risk Score", value: "0-100" },
            { label: "Cache", value: "Redis" },
            { label: "Scans", value: "DNS/SSL" },
            { label: "Storage", value: "Postgres" },
        ],

        timeline: [
            {
                title: "Threat Feed Layer",
                description:
                    "Added public phishing and malware threat sources.",
            },
            {
                title: "Scanning Pipeline",
                description: "Implemented DNS, SSL, WHOIS and HTTP checks.",
            },
            {
                title: "Risk Engine",
                description:
                    "Combined heuristic and infrastructure signals into one score.",
            },
            {
                title: "Caching",
                description: "Added Redis cache to speed up repeated checks.",
            },
        ],

        apiRequest: `GET /api/check?url=http://secure-login-apple.com&full=true`,

        apiResponse: `{
  "target": "http://secure-login-apple.com",
  "verdict": "Dangerous",
  "risk_score": 100,
  "signals": ["Typosquatting", "Brand Injection", "No HTTPS"]
}`,

        ...media("scam-checker"),
    },

    {
        id: "netcfg-backup",
        title: "Netcfg Backup",
        subtitle: "Network Automation Platform",
        category: "Infrastructure",
        status: "Infrastructure",
        featured: true,
        tags: ["Featured", "Infrastructure", "Backend"],
        stack: [
            "Go",
            "SSH",
            "Telnet",
            "SQLite",
            "Prometheus",
            "Grafana",
            "Docker",
        ],
        github: "https://github.com/cobrich/netcfg-backup",

        overview:
            "Network configuration backup system with Web UI, CLI, concurrent backups and observability stack.",
        goal: "Automate network device configuration backups and provide monitoring for backup status and device health.",
        solution:
            "Built a Go application with worker pool, SSH/Telnet connectors, SQLite storage, Web UI, CLI, Prometheus metrics and Grafana dashboards.",

        architecture: [
            "Web UI / CLI",
            "Backup Service",
            "Concurrent Worker Pool",
            "SSH / Telnet Connectors",
            "Network Devices",
            "SQLite Storage",
            "Prometheus",
            "Grafana",
        ],

        features: [
            "Device inventory management",
            "Concurrent backup execution",
            "SSH and Telnet support",
            "CLI commands",
            "Backup history browser",
            "Prometheus metrics",
            "Grafana dashboards",
            "Docker Compose stack",
        ],

        challenges: [
            "Running parallel backups safely",
            "Handling remote command execution",
            "Designing CLI and Web UI around the same core logic",
            "Adding useful monitoring metrics",
        ],

        learned: [
            "Worker pools in Go",
            "SSH/Telnet automation",
            "CLI development",
            "Monitoring with Prometheus",
            "Grafana dashboards",
        ],

        metrics: [
            { label: "Interfaces", value: "Web + CLI" },
            { label: "Protocols", value: "SSH/Telnet" },
            { label: "Monitoring", value: "Grafana" },
            { label: "Workers", value: "Pool" },
        ],

        timeline: [
            {
                title: "Core Backup Engine",
                description:
                    "Implemented device backup logic with SSH and Telnet connectors.",
            },
            {
                title: "Worker Pool",
                description:
                    "Added concurrent processing for multiple network devices.",
            },
            {
                title: "Interfaces",
                description:
                    "Built Web UI and CLI around the same backend logic.",
            },
            {
                title: "Observability",
                description: "Added Prometheus metrics and Grafana dashboards.",
            },
        ],

        apiRequest: `CLI:
netcfg-backup run`,

        apiResponse: `Backup completed:
{
  "devices_processed": 12,
  "successful": 12,
  "failed": 0
}`,

        ...media("netcfg-backup"),
    },

    {
        id: "order-service",
        title: "Order Service",
        subtitle: "Event-Driven Order Backend",
        category: "Backend",
        status: "Distributed Systems",
        featured: true,
        tags: ["Featured", "Backend", "API"],
        stack: ["Go", "Kafka", "PostgreSQL", "Prometheus", "Zap", "Docker"],
        github: "https://github.com/cobrich/order-service",

        overview:
            "Production-inspired asynchronous order management system built with Go, Kafka and PostgreSQL.",
        goal: "Demonstrate event-driven backend architecture where API requests are decoupled from background processing.",
        solution:
            "Implemented REST API, Kafka producer, Kafka consumer, background worker, PostgreSQL persistence, structured logging and Prometheus metrics.",

        architecture: [
            "Client",
            "REST API",
            "Kafka Producer",
            "Kafka Topic",
            "Kafka Consumer",
            "Worker",
            "PostgreSQL",
            "Prometheus",
        ],

        features: [
            "REST API",
            "Kafka producer/consumer",
            "Background worker",
            "PostgreSQL persistence",
            "Prometheus metrics",
            "Structured logging",
            "Request ID middleware",
            "Dockerized environment",
        ],

        challenges: [
            "Designing asynchronous request flow",
            "Separating API and worker responsibilities",
            "Handling message processing",
            "Keeping clean architecture boundaries",
        ],

        learned: [
            "Event-driven architecture",
            "Kafka messaging",
            "Background workers",
            "Clean Architecture",
            "Prometheus monitoring",
        ],

        metrics: [
            { label: "Messaging", value: "Kafka" },
            { label: "Workers", value: "Async" },
            { label: "Logging", value: "Zap" },
            { label: "Metrics", value: "Prometheus" },
        ],

        timeline: [
            {
                title: "REST API",
                description:
                    "Built order creation endpoint and request validation.",
            },
            {
                title: "Kafka Producer",
                description: "Published order events asynchronously.",
            },
            {
                title: "Kafka Consumer",
                description:
                    "Consumed order events in a separate worker process.",
            },
            {
                title: "Monitoring",
                description:
                    "Added structured logging, request IDs and Prometheus metrics.",
            },
        ],

        apiRequest: `POST /orders
Content-Type: application/json

{
  "customer_id": 42,
  "items": [
    { "product_id": 1, "quantity": 2 }
  ]
}`,

        apiResponse: `{
  "status": "queued",
  "message": "order published to Kafka"
}`,

        ...media("order-service"),
    },

    {
        id: "youtube-audio-looper",
        title: "YouTube Audio Looper",
        subtitle: "Media Processing API + Telegram Bot",
        category: "API",
        status: "API + Bot",
        featured: true,
        tags: ["Featured", "API", "Telegram"],
        stack: ["Go", "Gin", "FFmpeg", "yt-dlp", "Telegram Bot API", "Docker"],
        github: "https://github.com/cobrich/youtube-audio-looper",

        overview:
            "REST API and Telegram bot for generating looped MP3 clips from selected YouTube video segments.",
        goal: "Let users quickly create repeated audio loops without manually downloading and editing files.",
        solution:
            "Built a Gin API that downloads audio with yt-dlp, cuts segments with FFmpeg, loops them to target duration and returns MP3 output. Added Telegram bot flow.",

        architecture: [
            "Telegram User",
            "Telegram Bot",
            "Gin REST API",
            "Validator",
            "Job Manager",
            "yt-dlp",
            "FFmpeg Cutter",
            "FFmpeg Looper",
            "MP3 Result",
        ],

        features: [
            "YouTube audio download",
            "Segment extraction",
            "Audio looping",
            "MP3 output",
            "REST API",
            "Telegram bot flow",
            "Request validation",
            "Job-based temporary files",
            "Docker support",
        ],

        challenges: [
            "Running external processes from Go",
            "Handling temporary job directories",
            "Validating timestamps and durations",
            "Working around YouTube anti-bot restrictions",
        ],

        learned: [
            "Media processing with FFmpeg",
            "External command execution",
            "Telegram state machine",
            "File handling in Go",
            "Docker runtime setup",
        ],

        metrics: [
            { label: "Format", value: "MP3" },
            { label: "Processing", value: "FFmpeg" },
            { label: "API", value: "Gin" },
            { label: "Bot", value: "Telegram" },
        ],

        timeline: [
            {
                title: "API Pipeline",
                description:
                    "Created endpoint for YouTube URL, timestamps and target duration.",
            },
            {
                title: "Downloader",
                description: "Integrated yt-dlp for audio extraction.",
            },
            {
                title: "Processor",
                description:
                    "Used FFmpeg to cut and loop selected audio segments.",
            },
            {
                title: "Telegram Bot",
                description:
                    "Added step-by-step bot flow for non-technical users.",
            },
        ],

        apiRequest: `POST /api/v1/audio/loop
Content-Type: application/json

{
  "youtube_url": "https://youtube.com/watch?v=jNQXAC9IVRw",
  "start": "00:00",
  "end": "00:05",
  "duration": "00:30"
}`,

        apiResponse: `Response:
Binary MP3 file

Headers:
Content-Type: audio/mpeg
Content-Disposition: attachment; filename="looped-audio.mp3"`,

        ...media("youtube-audio-looper"),
    },

    {
        id: "go2study",
        title: "Go2Study",
        subtitle: "Adaptive Learning Telegram Platform",
        category: "AI",
        status: "Production",
        featured: false,
        tags: ["Production", "AI", "Telegram"],
        stack: [
            "Python",
            "PostgreSQL",
            "Gemini",
            "Docker",
            "Railway",
            "Telegram",
        ],
        github: "https://github.com/cobrich/Go2StudyTelegramChatBot",

        overview:
            "Telegram-based adaptive learning platform for NIS entrance exam preparation with admin panel and AI-generated questions.",
        goal: "Help students practice weak topics using adaptive tests and AI-generated questions.",
        solution:
            "Implemented student analytics, adaptive testing, PDF question import, admin management, whitelist access and Railway deployment.",

        architecture: [
            "Telegram",
            "Bot Handlers",
            "Question Service",
            "Adaptive Algorithm",
            "Gemini",
            "Database Facade",
            "PostgreSQL",
            "Admin Panel",
        ],

        features: [
            "Adaptive testing",
            "AI question generation",
            "Student analytics",
            "Admin panel",
            "PDF import",
            "Whitelist access",
            "Bilingual UI",
            "Railway deployment",
        ],

        challenges: [
            "Designing adaptive question selection",
            "Handling PDF import",
            "Managing admin workflows in Telegram",
            "Tracking student mistakes and progress",
        ],

        learned: [
            "Telegram bot architecture",
            "PostgreSQL design",
            "AI prompt engineering",
            "Adaptive learning logic",
            "Production debugging",
        ],

        metrics: [
            { label: "Mode", value: "Adaptive" },
            { label: "AI", value: "Gemini" },
            { label: "Admin", value: "Panel" },
            { label: "Deploy", value: "Railway" },
        ],

        timeline: [
            {
                title: "Question System",
                description:
                    "Created topic-based testing and question bank logic.",
            },
            {
                title: "Adaptive Algorithm",
                description: "Added mistake-based question prioritization.",
            },
            {
                title: "Admin Panel",
                description:
                    "Built Telegram-based management for students, topics and questions.",
            },
            {
                title: "Production",
                description: "Deployed with Docker, PostgreSQL and Railway.",
            },
        ],

        apiRequest: `Telegram command:
/start`,

        apiResponse: `Bot response:
Main menu with topics, tests, language selection and admin options.`,

        ...media("go2study"),
    },

    {
        id: "italy-guide-bot",
        title: "Italy Admission Funnel Bot",
        subtitle: "Lead Generation and Automation Bot",
        category: "Telegram",
        status: "Production",
        featured: false,
        tags: ["Production", "Telegram"],
        stack: ["Go", "Telebot", "GORM", "SQLite", "Google Sheets API"],
        github: "https://github.com/cobrich/italy-guide-bot",

        overview:
            "Telegram bot for student lead generation, qualification and automated 14-day nurturing funnel.",
        goal: "Automate student onboarding and lead qualification for applicants interested in studying in Italy.",
        solution:
            "Built FSM-like questionnaire flow, Google Sheets export, lead segmentation, admin panel, media management and scheduled funnel messages.",

        architecture: [
            "Telegram User",
            "Bot Layer",
            "Questionnaire Flow",
            "Service Layer",
            "SQLite / GORM",
            "Google Sheets",
            "Background Worker",
            "14-Day Funnel",
        ],

        features: [
            "Lead qualification",
            "Google Sheets integration",
            "14-day automated funnel",
            "Admin panel",
            "Broadcast system",
            "Media management",
            "SQLite persistence",
        ],

        challenges: [
            "Designing multi-step Telegram flow",
            "Exporting structured leads to Google Sheets",
            "Scheduling automated messages",
            "Building admin actions inside Telegram",
        ],

        learned: [
            "FSM design",
            "Google Sheets API",
            "Telegram automation",
            "Background workers",
            "Lead funnel logic",
        ],

        metrics: [
            { label: "Funnel", value: "14 days" },
            { label: "Storage", value: "SQLite" },
            { label: "CRM", value: "Sheets" },
            { label: "Bot", value: "Go" },
        ],

        timeline: [
            {
                title: "Questionnaire",
                description: "Created FSM-like user qualification flow.",
            },
            {
                title: "Lead Export",
                description: "Integrated Google Sheets for manager access.",
            },
            {
                title: "Automation",
                description: "Added scheduled 14-day funnel messages.",
            },
            {
                title: "Admin Tools",
                description: "Built media management and broadcast system.",
            },
        ],

        apiRequest: `Telegram:
/start`,

        apiResponse: `Lead is qualified, segmented and exported to Google Sheets.`,

        ...media("italy-guide-bot"),
    },

    {
        id: "url-shortener",
        title: "URL Shortener",
        subtitle: "Short Link Backend API",
        category: "Backend",
        status: "Pet Project",
        featured: false,
        tags: ["Pet Project", "Backend", "API"],
        stack: ["Go", "REST API", "Database", "Docker"],
        github: "https://github.com/cobrich/url-shortener",

        overview: "Backend service for creating and resolving short URLs.",
        goal: "Practice backend API design, redirect handling, persistence and clean service structure.",
        solution:
            "Built a URL shortening API with link creation, redirect flow and backend persistence.",

        architecture: [
            "Client",
            "REST API",
            "URL Service",
            "Repository",
            "Database",
            "Redirect Response",
        ],
        features: [
            "Create short links",
            "Redirect original URLs",
            "REST endpoints",
            "Persistence layer",
            "Backend project structure",
        ],
        challenges: [
            "Generating unique short codes",
            "Handling redirects correctly",
            "Separating API and storage logic",
        ],
        learned: [
            "REST API design",
            "Repository pattern",
            "HTTP redirects",
            "Backend project organization",
        ],

        metrics: [
            { label: "Type", value: "API" },
            { label: "Pattern", value: "Repo" },
            { label: "HTTP", value: "Redirect" },
            { label: "Project", value: "Pet" },
        ],

        timeline: [
            {
                title: "API Design",
                description:
                    "Designed endpoint for URL creation and redirecting.",
            },
            {
                title: "Storage",
                description: "Added persistence layer for short links.",
            },
            {
                title: "Redirect Flow",
                description:
                    "Implemented short-code resolution and HTTP redirect.",
            },
        ],

        apiRequest: `POST /shorten
{
  "url": "https://example.com/long/path"
}`,

        apiResponse: `{
  "short_url": "http://localhost:8080/abc123"
}`,

        ...media("url-shortener"),
    },

    {
        id: "bookstore-api",
        title: "BookStore API",
        subtitle: "Layered REST API",
        category: "Pet Project",
        status: "Pet Project",
        featured: false,
        tags: ["Pet Project", "API", "Backend"],
        stack: ["Go", "PostgreSQL", "Gorilla Mux", "Swagger", "Docker"],
        github: "https://github.com/cobrich/bookstore-api",

        overview:
            "REST API for managing books built with Go, PostgreSQL, Swagger and Docker.",
        goal: "Practice layered backend architecture, CRUD operations, PostgreSQL integration and API documentation.",
        solution:
            "Implemented handler-service-repository architecture with DTOs, PostgreSQL persistence, Swagger documentation and Docker setup.",

        architecture: [
            "Client",
            "Router",
            "Handler",
            "Service",
            "Repository",
            "PostgreSQL",
            "Swagger",
        ],
        features: [
            "CRUD API",
            "PostgreSQL storage",
            "Layered architecture",
            "DTO layer",
            "Swagger documentation",
            "Docker deployment",
        ],
        challenges: [
            "Separating layers correctly",
            "Designing DTOs",
            "Adding Swagger documentation",
            "Connecting API with PostgreSQL in Docker",
        ],
        learned: [
            "REST API development",
            "Repository pattern",
            "PostgreSQL integration",
            "Swagger",
            "Docker",
        ],

        metrics: [
            { label: "Pattern", value: "Layered" },
            { label: "Docs", value: "Swagger" },
            { label: "Storage", value: "Postgres" },
            { label: "Type", value: "CRUD" },
        ],

        timeline: [
            {
                title: "CRUD API",
                description: "Built basic book management endpoints.",
            },
            {
                title: "Layers",
                description: "Separated handlers, services and repositories.",
            },
            {
                title: "Documentation",
                description: "Added Swagger documentation and Docker setup.",
            },
        ],

        apiRequest: `POST /books
{
  "title": "Clean Architecture",
  "author": "Robert C. Martin"
}`,

        apiResponse: `{
  "id": 1,
  "title": "Clean Architecture",
  "author": "Robert C. Martin"
}`,

        ...media("bookstore-api"),
    },

    {
        id: "online-course",
        title: "Online Course",
        subtitle: "Course Platform Project",
        category: "Pet Project",
        status: "Pet Project",
        featured: false,
        tags: ["Pet Project", "Backend"],
        stack: ["Backend", "Web", "Database"],
        github: "https://github.com/cobrich/online-course",

        overview:
            "Online course platform project for practicing web application structure and course-related domain logic.",
        goal: "Build a course-management project and practice application architecture.",
        solution:
            "Implemented core course platform functionality with structured project organization.",

        architecture: [
            "User",
            "Web App",
            "Course Module",
            "Service Layer",
            "Database",
        ],
        features: [
            "Course management",
            "User-facing web flow",
            "Structured application layers",
            "Database-backed content",
        ],
        challenges: [
            "Designing course domain models",
            "Organizing application modules",
            "Connecting UI flow with backend logic",
        ],
        learned: [
            "Web app structure",
            "Domain modeling",
            "Database-backed application design",
        ],

        metrics: [
            { label: "Domain", value: "Courses" },
            { label: "Type", value: "Web" },
            { label: "Project", value: "Pet" },
            { label: "Focus", value: "Domain" },
        ],

        timeline: [
            {
                title: "Domain Design",
                description: "Modeled course-related entities and flows.",
            },
            {
                title: "Application Structure",
                description: "Organized project modules and data layer.",
            },
        ],

        apiRequest: `GET /courses`,
        apiResponse: `[
  {
    "id": 1,
    "title": "Backend Development"
  }
]`,

        ...media("online-course"),
    },

    {
        id: "chart-app",
        title: "Chart App",
        subtitle: "Data Visualization Project",
        category: "Frontend",
        status: "Pet Project",
        featured: false,
        tags: ["Pet Project", "Frontend"],
        stack: ["Frontend", "Charts", "UI"],
        github: "https://github.com/cobrich/chart-app",

        overview:
            "Data visualization project focused on displaying chart-based information through a user interface.",
        goal: "Practice building visual UI components and presenting data clearly.",
        solution:
            "Implemented chart-focused interface for displaying structured data visually.",

        architecture: [
            "User",
            "Frontend UI",
            "Chart Components",
            "Data Layer",
            "Rendered Visualization",
        ],
        features: [
            "Chart UI",
            "Data presentation",
            "Reusable visual components",
            "Frontend practice",
        ],
        challenges: [
            "Designing readable charts",
            "Structuring UI components",
            "Presenting data clearly",
        ],
        learned: [
            "Frontend component structure",
            "Data visualization basics",
            "UI clarity",
        ],

        metrics: [
            { label: "Type", value: "Frontend" },
            { label: "Focus", value: "Charts" },
            { label: "UI", value: "Visual" },
            { label: "Project", value: "Pet" },
        ],

        timeline: [
            {
                title: "Chart UI",
                description: "Built visual chart components.",
            },
            {
                title: "Data Display",
                description: "Focused on clear data presentation.",
            },
        ],

        apiRequest: `const data = [
  { label: "Go", value: 80 },
  { label: "Python", value: 60 }
];`,

        apiResponse: `Rendered chart visualization`,

        ...media("chart-app"),
    },
];
