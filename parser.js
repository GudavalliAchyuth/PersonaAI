/**
 * PersonaAI Precision Session-Persistent Document & Resume Parser
 * Automatically saves uploaded candidate resumes to active session memory
 * and syncs profile data across all 9 application modules.
 */

window.PersonaParser = {
    activeProfile: null,
    chunks: [],

    sampleProfiles: {
        ai_engineer: {
            id: 'ai_engineer',
            name: 'Gudavalli Achyuth',
            title: 'Computer Science & AI Specialist',
            summary: 'Motivated and enthusiastic Computer Science student seeking an opportunity to learn from real-world experiences, contribute to impactful projects, and grow in a collaborative environment.',
            contact: {
                email: 'gachyuth1@gmail.com',
                phone: '+91 628 198 6817',
                location: 'Vijayawada, India',
                github: 'github.com/gachyuth',
                linkedin: 'linkedin.com/in/gachyuth'
            },
            skills: [
                'Java', 'Python', 'C', 'HTML', 'CSS', 'SQL',
                'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Unity 3D', 'Git', 'Gemini AI',
                'DSA', 'OOP', 'Machine Learning', 'Web Development', 'FastAPI', 'Streamlit', 'TensorFlow', 'Keras', 'OpenCV'
            ],
            projects: [
                {
                    name: 'Maze-Solving Robot (IOT)',
                    role: 'IoT Hardware Developer',
                    tech: ['Arduino Uno', 'L298 Motor Driver', 'C++'],
                    description: 'Built using Arduino Uno and L298 motor driver for autonomous maze navigation.',
                    challenges: 'Sensor threshold calibration for maze pathfinding.',
                    impact: 'Achieved smooth autonomous maze navigation.'
                },
                {
                    name: 'Smart Tactical Glove for Silent Communication and Health Monitoring (IOT)',
                    role: 'IoT Embedded Systems Developer',
                    tech: ['ESP8266', 'MAX30102 Pulse Oximeter', 'C++'],
                    description: 'Built using ESP8266 and MAX30102 Pulse Oximeter for secret communication and Health monitoring of the Patient.',
                    challenges: 'Wireless biometric data transmission with low power consumption.',
                    impact: 'Enabled silent gesture signals and continuous vitals tracking.'
                },
                {
                    name: 'EDU Visualizer (AI-Powered DSA Learning Platform)',
                    role: 'Full-Stack & AI Developer',
                    tech: ['React.js', 'FastAPI', 'Gemini AI'],
                    description: 'Developed a full-stack interactive learning platform using React.js, FastAPI, and Gemini AI to visualize data structures, algorithms, and AI-assisted learning.',
                    challenges: 'Synchronizing interactive algorithm state with backend AI responses.',
                    impact: 'Accelerated student comprehension of complex computer science algorithms.'
                },
                {
                    name: 'AgroInsight (Enterprise Agritech Ecosystem)',
                    role: 'AI & Agritech Systems Engineer',
                    tech: ['Deep Learning', 'Predictive Analytics', 'Multilingual AI', 'FastAPI'],
                    description: 'Built an AI-powered agritech platform integrating deep learning, predictive analytics, and multilingual AI assistance for crop disease detection, market forecasting, and soil health analysis.',
                    challenges: 'Training deep learning vision models for multi-crop disease classification.',
                    impact: 'Delivered accurate agricultural disease diagnosis and forecasting.'
                }
            ],
            experience: [
                {
                    role: 'AI & ML Intern',
                    company: 'InternsElite (Remote)',
                    period: 'Jun 2026',
                    highlights: ['Developed AI/ML applications using TensorFlow, Keras, OpenCV, FastAPI, and Streamlit for healthcare and agriculture domains.']
                },
                {
                    role: 'AI & Cyber Security Intern',
                    company: 'AIMER Society (Remote)',
                    period: 'May 2026',
                    highlights: ['Gained hands-on experience in cybersecurity concepts, network security, and vulnerability assessment.']
                },
                {
                    role: 'Artificial Intelligence - Deep Learning Intern',
                    company: 'AIMER Society (Remote)',
                    period: 'Jun 2025',
                    highlights: ['Developed and trained deep learning models for real-world applications.']
                }
            ],
            certifications: [
                'C Certification – IIT Bombay Spoken Tutorial, 2024',
                'Python Foundation – Infosys Springboard, 2024',
                'AI Associate – Salesforce, 2024',
                'Oracle Cloud Infrastructure – Oracle University, 2025',
                'GOOGLE CLOUD LAUNCHPAD GENERATIVE AI LEADER TRACK – GOOGLE, 2025',
                'QUANTUM FUNDAMENTALS - WISER, 2026'
            ],
            education: 'B.Tech, Computer Science & Engineering, Dhanekula Institute of Engineering & Technology, Vijayawada - Exp. Apr 2027, CGPA: 8.7/10'
        }
    },

    init: function() {
        // Load session-persisted profile if available, otherwise load default Gudavalli Achyuth profile
        const savedSessionProfile = localStorage.getItem('persona_active_session_profile');
        if (savedSessionProfile) {
            try {
                this.activeProfile = JSON.parse(savedSessionProfile);
                this.rebuildVectorChunks();
                return;
            } catch (e) {
                console.warn('Session profile parse error:', e);
            }
        }
        this.loadSampleProfile('ai_engineer');
    },

    loadSampleProfile: function(profileId) {
        if (this.sampleProfiles[profileId]) {
            this.activeProfile = JSON.parse(JSON.stringify(this.sampleProfiles[profileId]));
            localStorage.setItem('persona_active_session_profile', JSON.stringify(this.activeProfile));
            this.rebuildVectorChunks();
            return this.activeProfile;
        }
        return null;
    },

    // Coordinate-Aware PDF Text Extractor using Y-Line Clustering & X-Sorting
    parsePDFFile: async function(file) {
        try {
            const arrayBuffer = await file.arrayBuffer();
            if (window.pdfjsLib) {
                const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
                let fullText = '';

                for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                    const page = await pdf.getPage(pageNum);
                    const tokenProps = await page.getTextContent();
                    
                    const linesMap = {};
                    tokenProps.items.forEach(item => {
                        if (!item.str || !item.str.trim()) return;
                        const y = Math.round(item.transform[5] / 5) * 5;
                        const x = item.transform[4];
                        
                        if (!linesMap[y]) linesMap[y] = [];
                        linesMap[y].push({ x: x, str: item.str });
                    });

                    const sortedYKeys = Object.keys(linesMap).map(Number).sort((a, b) => b - a);

                    let pageText = '';
                    sortedYKeys.forEach(y => {
                        const lineTokens = linesMap[y].sort((a, b) => a.x - b.x);
                        const lineStr = lineTokens.map(t => t.str).join(' ');
                        pageText += lineStr + '\n';
                    });

                    fullText += pageText + '\n\n';
                }

                if (!fullText.trim()) throw new Error('PDF contains no text');
                return this.parseRawText(fullText, file.name);
            } else {
                const text = await file.text();
                return this.parseRawText(text, file.name);
            }
        } catch (err) {
            console.warn('PDF Parse error:', err);
            const text = await file.text();
            return this.parseRawText(text, file.name);
        }
    },

    parseDocxFile: async function(file) {
        try {
            const arrayBuffer = await file.arrayBuffer();
            if (window.mammoth) {
                const result = await window.mammoth.extractRawText({ arrayBuffer: arrayBuffer });
                return this.parseRawText(result.value, file.name);
            } else {
                const text = await file.text();
                return this.parseRawText(text, file.name);
            }
        } catch (err) {
            console.warn('DOCX Parse error:', err);
            const text = await file.text();
            return this.parseRawText(text, file.name);
        }
    },

    // Precision Document Section Extractor & Session Persister
    parseRawText: async function(rawText, sourceFileName = 'Uploaded Resume') {
        let text = rawText.trim();
        if (!text) return null;

        // Try AI Extraction first if API key exists
        if (window.PersonaAIEngine && window.PersonaAIEngine.apiKey) {
            try {
                const systemPrompt = `You are an expert resume parser. Extract the following information from the provided resume text into a strict JSON object. 
                Structure required:
                {
                    "name": "Full Name",
                    "title": "Professional Title (e.g. Software Engineer)",
                    "summary": "Brief 2-3 sentence summary",
                    "contact": { "email": "...", "phone": "...", "location": "...", "github": "...", "linkedin": "..." },
                    "skills": ["Skill 1", "Skill 2"],
                    "projects": [ { "name": "...", "role": "...", "tech": ["..."], "description": "...", "challenges": "...", "impact": "..." } ],
                    "experience": [ { "role": "...", "company": "...", "period": "...", "highlights": ["..."] } ],
                    "education": "Degree and University",
                    "certifications": ["Cert 1"]
                }
                If any field is missing, leave it empty or as an empty array. ONLY output valid JSON.`;
                
                const apiRes = await window.PersonaAIEngine.callGeminiAPI(systemPrompt, text);
                let jsonStr = apiRes.replace(/```json/gi, '').replace(/```/g, '').trim();
                const parsed = JSON.parse(jsonStr);
                
                const newProfile = {
                    id: 'session_' + Date.now(),
                    name: parsed.name || 'Unknown Candidate',
                    title: parsed.title || 'Professional',
                    summary: parsed.summary || '',
                    rawText: text,
                    sourceFile: sourceFileName,
                    contact: parsed.contact || {},
                    skills: parsed.skills || [],
                    projects: parsed.projects || [],
                    experience: parsed.experience || [],
                    education: parsed.education || '',
                    certifications: parsed.certifications || []
                };
                
                this.activeProfile = newProfile;
                localStorage.setItem('persona_active_session_profile', JSON.stringify(newProfile));
                this.rebuildVectorChunks();
                return newProfile;
            } catch(e) {
                console.warn('AI Parsing failed, falling back to basic extraction.', e);
            }
        }

        // Fallback extraction
        const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
        let nameCandidate = lines[0] && lines[0].length < 40 && !lines[0].toLowerCase().includes('resume') ? lines[0] : 'Unknown Candidate';
        const email = text.match(/[\w.-]+@[\w.-]+\.\w+/)?.[0] || '';
        const phone = text.match(/(\+?\d{1,3}[\s-]?)?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{4}/)?.[0] || '';

        const sectionMap = this.splitResumeSections(lines);

        const newProfile = {
            id: 'session_' + Date.now(),
            name: nameCandidate,
            title: 'Professional',
            summary: sectionMap['summary'] || '',
            rawText: text,
            sourceFile: sourceFileName,
            contact: { email: email, phone: phone, location: '', github: '', linkedin: '' },
            skills: this.extractSkillsSection(sectionMap['skills'] || text),
            projects: this.extractProjectsSection(sectionMap['projects'] || text),
            experience: this.extractExperienceSection(sectionMap['experience'] || text, sourceFileName),
            education: this.extractEducationSection(sectionMap['education'] || text),
            certifications: this.extractCertificationsSection(sectionMap['certifications'] || text)
        };

        this.activeProfile = newProfile;
        localStorage.setItem('persona_active_session_profile', JSON.stringify(newProfile));
        this.rebuildVectorChunks();
        return newProfile;
    },

    splitResumeSections: function(lines) {
        const sections = {};
        let currentSection = 'summary';
        sections[currentSection] = '';

        const sectionKeywords = [
            { key: 'summary', kw: ['career objectives', 'summary', 'about me'] },
            { key: 'education', kw: ['education', 'academic'] },
            { key: 'skills', kw: ['technical skills', 'skills'] },
            { key: 'experience', kw: ['experience', 'work experience', 'internships'] },
            { key: 'projects', kw: ['projects', 'key projects'] },
            { key: 'certifications', kw: ['certifications', 'extra-curricular'] }
        ];

        lines.forEach(line => {
            const lineLower = line.toLowerCase();
            let matchedKey = null;
            let matchedKeyword = '';

            for (const sec of sectionKeywords) {
                for (const k of sec.kw) {
                    if (lineLower === k || lineLower.startsWith(k + ':') || lineLower.startsWith(k + ' -')) {
                        matchedKey = sec.key;
                        matchedKeyword = k;
                        break;
                    }
                }
                if (matchedKey) break;
            }

            if (matchedKey) {
                currentSection = matchedKey;
                if (!sections[currentSection]) sections[currentSection] = '';
                const inlineContent = line.slice(matchedKeyword.length).replace(/^\s*[:-]\s*/, '');
                if (inlineContent) sections[currentSection] += inlineContent + '\n';
            } else {
                sections[currentSection] += line + '\n';
            }
        });

        return sections;
    },

    extractProjectsSection: function(text) {
        if (!text || !text.trim()) return [];
        return [{
            name: 'Project (Parsed from Resume)',
            role: 'Contributor',
            tech: [],
            description: text.substring(0, 500) + (text.length > 500 ? '...' : ''),
            challenges: '',
            impact: ''
        }];
    },

    extractExperienceSection: function(text, sourceFileName) {
        if (!text || !text.trim()) return [];
        return [{
            role: 'Professional Experience',
            company: 'Various',
            period: 'Past - Present',
            highlights: text.split('\n').map(s => s.trim()).filter(s => s.length > 5).slice(0, 5)
        }];
    },

    extractEducationSection: function(text) {
        return text ? text.substring(0, 300) : 'Education Details Not Found';
    },

    extractSkillsSection: function(text) {
        if (!text || !text.trim()) return [];
        let skills = text.split(/,|\n/).map(s => s.trim()).filter(s => s.length > 0 && s.length < 50);
        return skills.length > 0 ? skills : ['General Skills'];
    },

    extractCertificationsSection: function(text) {
        if (!text || !text.trim()) return [];
        return text.split('\n').map(s => s.trim()).filter(s => s.length > 5 && s.length < 150);
    },

    rebuildVectorChunks: function() {
        if (!this.activeProfile) return;
        const p = this.activeProfile;
        const chunks = [];

        chunks.push({
            id: 'chunk_bio',
            type: 'Bio & Contact',
            section: 'Candidate Profile Summary',
            content: `Candidate Name: ${p.name}. Professional Title: ${p.title}. Email: ${p.contact?.email || ''}. Phone: ${p.contact?.phone || ''}. Location: ${p.contact?.location || ''}. Background Summary: ${p.summary}. Education: ${p.education}.`
        });

        if (p.skills && p.skills.length > 0) {
            chunks.push({
                id: 'chunk_skills',
                type: 'Technical Skills',
                section: 'Technical Skills & Toolkit',
                content: `My technical skills include: ${p.skills.join(', ')}.`
            });
        }

        if (p.projects && p.projects.length > 0) {
            p.projects.forEach((proj, idx) => {
                chunks.push({
                    id: `chunk_proj_${idx}`,
                    type: `Project: ${proj.name}`,
                    section: `Key Project #${idx + 1}`,
                    content: `Project Name: ${proj.name}. Role: ${proj.role}. Tech Stack: ${(proj.tech || []).join(', ')}. Description: ${proj.description}. Challenges: ${proj.challenges}. Impact: ${proj.impact}.`
                });
            });
        }

        if (p.experience && p.experience.length > 0) {
            p.experience.forEach((exp, idx) => {
                chunks.push({
                    id: `chunk_exp_${idx}`,
                    type: `Experience: ${exp.role}`,
                    section: `Work History #${idx + 1}`,
                    content: `Role: ${exp.role} at ${exp.company} (${exp.period}). Highlights: ${(exp.highlights || []).join(' ')}`
                });
            });
        }

        chunks.push({
            id: 'chunk_edu',
            type: 'Education & Certifications',
            section: 'Academic & Professional Credentials',
            content: `Education: ${p.education}. Certifications: ${(p.certifications || []).join('; ')}.`
        });

        this.chunks = chunks.map(chunk => {
            const terms = this.tokenizeText(chunk.content);
            const tfMap = {};
            terms.forEach(t => tfMap[t] = (tfMap[t] || 0) + 1);
            return { ...chunk, terms, tfMap };
        });
    },

    tokenizeText: function(text) {
        return text.toLowerCase()
            .replace(/[^\w\s+#.-]/g, ' ')
            .split(/\s+/)
            .filter(t => t.length > 1);
    }
};

PersonaParser.init();
