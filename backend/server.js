require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const fs = require('fs');
const db = require('./db');
const { analyzeResumeWithAI } = require('./analyzer');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: 'uploads/' });

app.post('/api/analyze', upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No resume file uploaded.' });
        }
        
        const { jobDescription } = req.body;
        if (!jobDescription) {
            return res.status(400).json({ error: 'Job description is required.' });
        }

        let resumeText = '';
        if (req.file.mimetype === 'application/pdf') {
            const dataBuffer = fs.readFileSync(req.file.path);
            const data = await pdfParse(dataBuffer);
            resumeText = data.text;
        } else {
            // For text or docx (simplified, assume text for mock purposes if not PDF)
            // In a real app, we'd use mammoth for docx
            resumeText = fs.readFileSync(req.file.path, 'utf8');
        }

        // Clean up uploaded file
        fs.unlinkSync(req.file.path);

        const analysisResult = await analyzeResumeWithAI(resumeText, jobDescription);
        
        // Save to DB
        db.run(`INSERT INTO analysis_history (fileName, jobDescription, analysisResult) VALUES (?, ?, ?)`,
            [req.file.originalname, jobDescription, JSON.stringify(analysisResult)],
            function(err) {
                if (err) {
                    console.error('Error saving to DB:', err);
                }
                res.json({ id: this.lastID, result: analysisResult });
            }
        );
        
    } catch (error) {
        console.error('Error analyzing resume:', error);
        res.status(500).json({ error: 'Failed to analyze resume.' });
    }
});

app.get('/api/history', (req, res) => {
    db.all(`SELECT id, fileName, createdAt FROM analysis_history ORDER BY createdAt DESC`, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: 'Failed to fetch history.' });
        }
        res.json(rows);
    });
});

app.get('/api/history/:id', (req, res) => {
    db.get(`SELECT * FROM analysis_history WHERE id = ?`, [req.params.id], (err, row) => {
        if (err || !row) {
            return res.status(404).json({ error: 'Analysis not found.' });
        }
        row.result = JSON.parse(row.analysisResult);
        delete row.analysisResult;
        res.json(row);
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
