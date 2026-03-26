import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";
import multer from "multer";
import { KnowledgeManager } from "./KnowledgeManager.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

// 📄 Upload document (PDF)
app.post("/upload-document", upload.single("file"), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: "No file uploaded" });
        
        await KnowledgeManager.addDocument(req.file.originalname, req.file.buffer);
        res.json({ message: "File processed and added to knowledge base" });
    } catch (error) {
        console.error("Upload error:", error);
        res.status(500).json({ error: "Failed to process document" });
    }
});

// 🔗 Add link for scraping
app.post("/add-link", async (req, res) => {
    try {
        const { url } = req.body;
        if (!url) return res.status(400).json({ error: "No URL provided" });

        await KnowledgeManager.addLink(url);
        res.json({ message: "Link processed and added to knowledge base" });
    } catch (error) {
        console.error("Link error:", error);
        res.status(500).json({ error: "Failed to scrape link" });
    }
});

// 📝 Add raw text
app.post("/add-text", async (req, res) => {
    try {
        const { label, content } = req.body;
        if (!content) return res.status(400).json({ error: "No content provided" });

        await KnowledgeManager.addText(label || "Manual Entry", content);
        res.json({ message: "Text added to knowledge base" });
    } catch (error) {
        res.status(500).json({ error: "Failed to save text" });
    }
});

// 💬 Chat with Local Knowledge Base (RAG)
app.post("/chat", async (req, res) => {
    try {
        const { message } = req.body;

        // 🔍 1. FETCH RELEVANT CONTEXT FROM LOCAL KNOWLEDGE
        const context = await KnowledgeManager.findRelevantContext(message);
        
        if (context) {
            res.json({ 
                response: `I've found the following information in your local knowledge base:\n\n${context}`, 
                usingContext: true,
                source: "Knowledge Base" 
            });
        } else {
            res.json({ 
                response: "I'm sorry, I couldn't find any relevant study material in your knowledge base regarding that topic. Please ensure you've indexed relevant documents or links.", 
                usingContext: false,
                source: "None" 
            });
        }

    } catch (error) {
        console.error("Chat Error:", error.message);
        res.status(500).json({ response: `Knowledge Base error: ${error.message}. Please check your server logs.` });
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});