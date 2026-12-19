import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
    {
        id: 1,
        title: "Multimodal Agentic RAG Assistant",
        description:
            "A RAG application that processes documents containing text, images, and tables with hybrid retrieval and MCP tools.",
        category: "AI / ML",
        technologies: [
            "Python",
            "Streamlit",
            "Groq",
            "ChromaDB",
            "MCP",
        ],
        githubUrl:
            "https://github.com/812anuj/multimodal-agentic-rag-assistant",
        featured: true,
    },
    {
        id: 2,
        title: "AI Real-Time Chat App",
        description:
            "A real-time messaging application with private and group chats, online status, typing indicators, and read receipts.",
        category: "Full Stack",
        technologies: [
            "FastAPI",
            "Next.js",
            "PostgreSQL",
            "WebSockets",
        ],
        githubUrl: "https://github.com/812anuj",
        featured: true,
    },
    {
        id: 3,
        title: "Finance Tracker PWA",
        description:
            "A personal finance application for tracking income, expenses, and categories with visual reports.",
        category: "Full Stack",
        technologies: [
            "Python",
            "Django",
            "MySQL",
            "JavaScript",
        ],
        githubUrl: "https://github.com/812anuj/Finance_Tracker-PWA.git",
        liveUrl: "https://finance-tracker-pwa.onrender.com",
        featured: true,
    },
    {
        id: 4,
        title: "Graph RAG Assistant",
        description:
            "A document question-answering application that uses a knowledge graph to support contextual retrieval.",
        category: "AI / ML",
        technologies: [
            "Python",
            "Neo4j",
            "Groq",
            "Streamlit",
        ],
        githubUrl: "https://github.com/812anuj/graph-rag-assistant.git",
        liveUrl: "https://graph-rag-assistant-5x84cwdjgzazda7n7k2ium.streamlit.app/",
        featured: false,
    },
    {
        id: 5,
        title: "HangSeng Sentiment Price Prediction Agent",
        description:
            "A Python-based sentiment analysis and next-day stock price prediction pipeline using social media and financial news.",
        category: "AI / ML",
        technologies: [
            "Python",
            "Scikit-learn",
            "yfinance",
            "Matplotlib",
            "FinBERT",
        ],
        githubUrl: "https://github.com/812anuj/hangseng-sentiment-agent.git",
        featured: false,
    },
];