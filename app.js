/**
 * PersonaAI Main Application Controller & UI Router
 * Instant Session Sync & Active Profile Module Orchestrator.
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Background Canvas Animation
    initCanvasAnimation();

    // 2. Navigation Tab Router
    initTabRouter();

    // 3. Upload & Profile Studio Manager
    initUploadManager();

    // 4. PersonaAI Chat Controller with TTS & Citations
    initChatController();

    // 5. Technical Project Explainer Controller
    initExplainerController();

    // 6. Interactive Interview Simulator Controller
    initInterviewController();

    // 7. Resume Bullet Optimizer Controller (Google X-Y-Z)
    initResumeOptimizerController();

    // 8. Career & Psychological SWOT Advisor Controller
    initAdvisorController();

    // 9. Salary & Offer Negotiator Controller
    initNegotiatorController();

    // 10. Elevator Pitch & LinkedIn Portfolio Controller
    initLinkedinController();

    // 11. Header Tone Selector Binding & Modals
    initToneAndModals();

    // Sync Initial Profile across all 9 modules
    updateActiveProfileUI();
});

/* ==========================================================================
   1. Canvas Background Neural Graph Animation
   ========================================================================== */
function initCanvasAnimation() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = 45;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            radius: Math.random() * 2 + 1,
            color: Math.random() > 0.5 ? 'rgba(0, 242, 254, ' : 'rgba(157, 78, 221, ',
            alpha: Math.random() * 0.5 + 0.2
        });
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particleCount; i++) {
            for (let j = i + 1; j < particleCount; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 140) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(0, 242, 254, ${0.12 * (1 - dist / 140)})`;
                    ctx.lineWidth = 0.8;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color + p.alpha + ')';
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color + '0.8)';
            ctx.fill();
        });

        requestAnimationFrame(animate);
    }

    animate();
}

/* ==========================================================================
   2. Tab Router Navigation
   ========================================================================== */
function initTabRouter() {
    const tabs = document.querySelectorAll('.nav-tab');
    const panes = document.querySelectorAll('.tab-pane');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetPaneId = tab.getAttribute('data-tab');

            tabs.forEach(t => t.classList.remove('active'));
            panes.forEach(p => p.classList.remove('active'));

            tab.classList.add('active');
            const targetPane = document.getElementById(targetPaneId);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   3. Upload Profile & Document Manager
   ========================================================================== */
function initUploadManager() {
    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('file-input');
    const pasteBtn = document.getElementById('parse-pasted-btn');
    const pasteInput = document.getElementById('paste-text-input');
    const saveManualBtn = document.getElementById('save-manual-profile-btn');
    const reindexBtn = document.getElementById('reindex-raw-text-btn');
    const rawEditor = document.getElementById('raw-extracted-text-editor');

    if (dropzone && fileInput) {
        ['dragenter', 'dragover'].forEach(eventName => {
            dropzone.addEventListener(eventName, (e) => {
                e.preventDefault();
                dropzone.classList.add('dragover');
            });
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, (e) => {
                e.preventDefault();
                dropzone.classList.remove('dragover');
            });
        });

        dropzone.addEventListener('drop', async (e) => {
            e.preventDefault();
            const files = e.dataTransfer.files;
            if (files.length > 0) handleFileUpload(files[0]);
        });

        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) handleFileUpload(e.target.files[0]);
        });
    }

    if (pasteBtn && pasteInput) {
        pasteBtn.addEventListener('click', async () => {
            const text = pasteInput.value;
            if (text.trim()) {
                await window.PersonaParser.parseRawText(text, 'Pasted Resume');
                updateActiveProfileUI();
                alert('Pasted profile text parsed successfully! Active session memory updated across all modules.');
            } else {
                alert('Please paste your profile or resume text into the text box first.');
            }
        });
    }

    if (reindexBtn && rawEditor) {
        reindexBtn.addEventListener('click', async () => {
            const editedText = rawEditor.value.trim();
            if (editedText) {
                await window.PersonaParser.parseRawText(editedText, 'Edited Raw Text');
                updateActiveProfileUI();
                alert('Digital Twin RAG memory re-indexed from edited raw text! Active session updated.');
            } else {
                alert('Please enter or upload document text first.');
            }
        });
    }

    if (saveManualBtn) {
        saveManualBtn.addEventListener('click', () => {
            const name = document.getElementById('edit-profile-name')?.value || 'Gudavalli Achyuth';
            const title = document.getElementById('edit-profile-title')?.value || 'Computer Science & AI Specialist';
            const summary = document.getElementById('edit-profile-bio')?.value || '';
            const skillsStr = document.getElementById('edit-profile-skills')?.value || '';
            const projName = document.getElementById('edit-profile-proj-name')?.value || 'EDU Visualizer';
            const projDesc = document.getElementById('edit-profile-proj-desc')?.value || '';

            const updatedProfile = {
                id: 'manual_' + Date.now(),
                name: name.trim(),
                title: title.trim(),
                summary: summary.trim() || 'Computer Science student specializing in AI & Full-Stack engineering.',
                contact: { email: 'gachyuth1@gmail.com', location: 'Vijayawada, India' },
                skills: skillsStr.split(',').map(s => s.trim()).filter(Boolean),
                projects: [
                    {
                        name: projName.trim(),
                        role: 'Full-Stack & AI Developer',
                        tech: skillsStr.split(',').slice(0, 4).map(s => s.trim()),
                        description: projDesc.trim() || 'Interactive AI learning and visualization platform.',
                        challenges: 'System optimization and model latency.',
                        impact: 'High student engagement and data clarity.'
                    }
                ],
                education: 'B.Tech in Computer Science & Engineering, Dhanekula Institute of Engineering & Technology'
            };

            window.PersonaParser.activeProfile = updatedProfile;
            localStorage.setItem('persona_active_session_profile', JSON.stringify(updatedProfile));
            window.PersonaParser.rebuildVectorChunks();
            updateActiveProfileUI();
            alert('Manual profile settings saved into active session memory!');
        });
    }

    const sampleCards = document.querySelectorAll('.sample-profile-card');
    sampleCards.forEach(card => {
        card.addEventListener('click', () => {
            sampleCards.forEach(c => {
                c.classList.remove('active');
                const badge = c.querySelector('.btn');
                if (badge) {
                    badge.className = 'btn btn-secondary';
                    badge.textContent = 'Load Profile';
                }
            });

            card.classList.add('active');
            const cardBadge = card.querySelector('.btn');
            if (cardBadge) {
                cardBadge.className = 'btn btn-outline-cyan';
                cardBadge.textContent = 'Active';
            }

            const profileId = card.getAttribute('data-profile-id');
            window.PersonaParser.loadSampleProfile(profileId);
            updateActiveProfileUI();
        });
    });
}

async function handleFileUpload(file) {
    const summaryContainer = document.getElementById('parsed-summary-content');
    if (summaryContainer) {
        summaryContainer.innerHTML = `<em>Parsing ${file.name}... Please wait.</em>`;
    }

    try {
        let profile = null;
        const fileNameLower = file.name.toLowerCase();

        if (fileNameLower.endsWith('.pdf')) {
            profile = await window.PersonaParser.parsePDFFile(file);
        } else if (fileNameLower.endsWith('.docx')) {
            profile = await window.PersonaParser.parseDocxFile(file);
        } else {
            const text = await file.text();
            profile = await window.PersonaParser.parseRawText(text, file.name);
        }

        updateActiveProfileUI();
        alert(`Successfully parsed "${file.name}"! Active session memory updated across all modules.`);
    } catch (err) {
        console.warn('Primary file parse error, attempting text fallback:', err);
        try {
            const text = await file.text();
            await window.PersonaParser.parseRawText(text, file.name);
            updateActiveProfileUI();
            alert(`Parsed "${file.name}" as text! Active session memory updated.`);
        } catch (err2) {
            alert(`Could not parse ${file.name}. You can paste your resume text in the box below.`);
        }
    }
}

function updateActiveProfileUI() {
    const p = window.PersonaParser.activeProfile;
    if (!p) return;

    // Header Badges
    const nameEl = document.getElementById('mini-profile-name');
    const avatarEl = document.getElementById('mini-avatar-text');
    if (nameEl) nameEl.textContent = `${p.name}`;
    if (avatarEl) avatarEl.textContent = p.name.charAt(0).toUpperCase();

    // Chat Sidebar Name
    const chatTwinName = document.getElementById('chat-twin-name');
    if (chatTwinName) chatTwinName.textContent = `${p.name} Twin`;

    // Render Parsed RAG Store Inspection Box
    const summaryBox = document.getElementById('parsed-summary-content');
    const chunks = window.PersonaParser.chunks || [];
    
    if (summaryBox) {
        let chunkBadges = chunks.map(c => `<span style="display:inline-block; margin:2px; padding:2px 8px; background:rgba(0,242,254,0.1); border:1px solid var(--border-neon-cyan); border-radius:4px; font-size:0.75rem; color:var(--color-cyan);">📦 ${c.type}</span>`).join(' ');

        summaryBox.innerHTML = `
            <div style="background:rgba(0,242,254,0.06); padding:0.6rem; border-radius:8px; margin-bottom:0.8rem; border:1px solid var(--border-neon-cyan); font-size:0.82rem; color:var(--color-cyan);">
                ⚡ <strong>Active Session Profile Loaded:</strong> ${p.sourceFile || 'Uploaded Resume / Form'}
            </div>
            <p style="margin-bottom:0.4rem;"><strong style="color:#ffffff;">Candidate Name:</strong> ${p.name}</p>
            <p style="margin-bottom:0.4rem;"><strong style="color:#ffffff;">Title:</strong> ${p.title}</p>
            <p style="margin-bottom:0.4rem;"><strong style="color:#ffffff;">Top Skills:</strong> ${p.skills.slice(0, 8).join(', ')}</p>
            <p style="margin-bottom:0.4rem;"><strong style="color:#ffffff;">Extracted Projects:</strong> ${p.projects.map(proj => proj.name).join('; ')}</p>
            <p style="margin-bottom:0.4rem;"><strong style="color:#ffffff;">Education:</strong> ${p.education}</p>
            
            <div style="margin-top:1rem; padding-top:0.8rem; border-top:1px dashed var(--border-glass);">
                <div style="font-size:0.8rem; font-weight:700; color:var(--color-cyan); margin-bottom:0.4rem;">PARSED VECTOR CHUNKS (${chunks.length} Chunks Indexed):</div>
                <div>${chunkBadges}</div>
            </div>
        `;
    }

    // Update Raw Text Editor box
    const rawEditor = document.getElementById('raw-extracted-text-editor');
    if (rawEditor && p.rawText) {
        rawEditor.value = p.rawText;
    }

    const editName = document.getElementById('edit-profile-name');
    const editTitle = document.getElementById('edit-profile-title');
    const editBio = document.getElementById('edit-profile-bio');
    const editSkills = document.getElementById('edit-profile-skills');
    const editProjName = document.getElementById('edit-profile-proj-name');
    const editProjDesc = document.getElementById('edit-profile-proj-desc');

    if (editName) editName.value = p.name;
    if (editTitle) editTitle.value = p.title;
    if (editBio) editBio.value = p.summary;
    if (editSkills) editSkills.value = p.skills.join(', ');
    if (editProjName && p.projects?.[0]) editProjName.value = p.projects[0].name;
    if (editProjDesc && p.projects?.[0]) editProjDesc.value = p.projects[0].description;

    syncExplainerDropdown();
}

/* ==========================================================================
   4. PersonaAI Chat Controller
   ========================================================================== */
function initChatController() {
    const sendBtn = document.getElementById('chat-send-btn');
    const inputField = document.getElementById('chat-user-input');
    const messagesContainer = document.getElementById('chat-messages-container');
    const clearBtn = document.getElementById('clear-chat-btn');

    if (messagesContainer && messagesContainer.children.length === 0) {
        const p = window.PersonaParser.activeProfile;
        addChatMessage('ai', `Hello! I am the AI Digital Twin for **${p ? p.name : 'Gudavalli Achyuth'}**. I understand your profile, projects, and skills. Ask me any question in first person ("Introduce yourself", "Explain my top project", "Why hire me?")!`);
    }

    if (sendBtn && inputField) {
        sendBtn.addEventListener('click', () => handleSendChatMessage());
        inputField.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleSendChatMessage();
            }
        });
    }

    const presetBtns = document.querySelectorAll('.preset-btn');
    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const promptText = btn.getAttribute('data-prompt');
            if (inputField) inputField.value = promptText;
            handleSendChatMessage();
        });
    });

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (messagesContainer) {
                messagesContainer.innerHTML = '';
                const p = window.PersonaParser.activeProfile;
                addChatMessage('ai', `Chat history cleared. How can I assist you as the Digital Twin for **${p ? p.name : 'Gudavalli Achyuth'}**?`);
            }
        });
    }
}

async function handleSendChatMessage() {
    const inputField = document.getElementById('chat-user-input');
    const userPrompt = inputField ? inputField.value.trim() : '';
    if (!userPrompt) return;

    inputField.value = '';
    addChatMessage('user', userPrompt);

    const typingBubble = addChatMessage('ai', '<em>Retrieving context chunks and generating response...</em>');

    const response = await window.PersonaAIEngine.generateResponse(userPrompt, 'chat');
    
    if (typingBubble) {
        let citationHTML = '';
        if (response.citations && response.citations.length > 0) {
            citationHTML = `<div style="margin-top:0.8rem;">${response.citations.map(c => `<span class="chat-citation-tag">📌 ${c}</span>`).join(' ')}</div>`;
        }

        const speakText = response.text.replace(/[*#`]/g, '').substring(0, 200);

        typingBubble.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                <div>${formatMarkdownText(response.text)}</div>
                <button class="tts-btn" onclick="speakText('${escapeHTML(speakText)}')" title="Listen to AI Twin Speech">🔊</button>
            </div>
            ${citationHTML}
        `;
        
        const container = document.getElementById('chat-messages-container');
        if (container) container.scrollTop = container.scrollHeight;
    }
}

function speakText(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        window.speechSynthesis.speak(utterance);
    } else {
        alert('Text-to-Speech is not supported in this browser.');
    }
}

function addChatMessage(role, text) {
    const container = document.getElementById('chat-messages-container');
    if (!container) return null;

    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${role}`;
    bubble.innerHTML = role === 'user' ? escapeHTML(text) : formatMarkdownText(text);

    container.appendChild(bubble);
    container.scrollTop = container.scrollHeight;
    return bubble;
}

/* ==========================================================================
   5. Project Explainer Controller
   ========================================================================== */
function syncExplainerDropdown() {
    const select = document.getElementById('explainer-project-select');
    if (!select) return;

    const p = window.PersonaParser.activeProfile;
    select.innerHTML = '';

    if (p && p.projects && p.projects.length > 0) {
        p.projects.forEach((proj, idx) => {
            const opt = document.createElement('option');
            opt.value = idx;
            opt.textContent = `${proj.name} (${proj.role || 'Lead Project'})`;
            select.appendChild(opt);
        });
    } else {
        const opt = document.createElement('option');
        opt.value = 0;
        opt.textContent = 'EDU Visualizer (AI-Powered DSA Learning Platform)';
        select.appendChild(opt);
    }
}

function initExplainerController() {
    const generateBtn = document.getElementById('generate-explainer-btn');
    const outputBox = document.getElementById('explainer-output-box');

    if (generateBtn) {
        generateBtn.addEventListener('click', async () => {
            outputBox.innerHTML = '<div style="text-align:center; padding:3rem;"><em>Generating technical project breakdown...</em></div>';

            const select = document.getElementById('explainer-project-select');
            const toneSelect = document.getElementById('explainer-tone-select');
            const projectIdx = select ? parseInt(select.value) || 0 : 0;
            const toneVal = toneSelect ? toneSelect.value : 'technical';
            const p = window.PersonaParser.activeProfile;
            const projectObj = p?.projects?.[projectIdx] || p?.projects?.[0] || { name: 'EDU Visualizer' };

            const response = await window.PersonaAIEngine.generateResponse(
                `Explain my project ${projectObj.name} in detail for a ${toneVal} interview.`,
                'explainer',
                { projectIdx: projectIdx, tone: toneVal }
            );

            outputBox.innerHTML = `
                ${formatMarkdownText(response.text)}
                <div style="margin-top:1.5rem; text-align:right;">
                    <button class="btn btn-secondary" onclick="navigator.clipboard.writeText(document.getElementById('explainer-output-box').innerText); alert('Technical project deep-dive copied to clipboard!');">
                        📋 Copy Deep-Dive
                    </button>
                </div>
            `;
        });
    }
}

/* ==========================================================================
   6. Mock Interview Simulator Controller
   ========================================================================== */
const interviewQuestions = [
    { round: 'Round 1: HR & Cultural Fit', question: "Tell me about yourself and why you chose computer science & AI." },
    { round: 'Round 2: Technical Deep-Dive', question: "Explain a complex engineering problem you solved in your project (like EDU Visualizer or AgroInsight) and your architecture choice." },
    { round: 'Round 3: System Design & Guardrails', question: "How do you handle model hallucinations, security, and low-latency API performance when building AI solutions?" },
    { round: 'Round 4: Behavioral & Problem Solving', question: "Describe a situation where a project deadline was at risk or sensors/APIs failed. What steps did you take?" }
];

let currentQuestionIndex = 0;

function initInterviewController() {
    const nextBtn = document.getElementById('next-interview-q-btn');
    const evalBtn = document.getElementById('evaluate-answer-btn');

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentQuestionIndex = (currentQuestionIndex + 1) % interviewQuestions.length;
            updateInterviewQuestion();
        });
    }

    if (evalBtn) {
        evalBtn.addEventListener('click', async () => {
            const answerInput = document.getElementById('interview-user-answer');
            const feedbackBox = document.getElementById('interview-feedback-box');
            const userAnswer = answerInput ? answerInput.value.trim() : '';

            if (!userAnswer) {
                alert('Please type or paste your answer before evaluating!');
                return;
            }

            feedbackBox.style.display = 'block';
            feedbackBox.innerHTML = '<div style="text-align:center; padding:2rem;"><em>Evaluating response using psychological & STAR scoring matrix...</em></div>';

            const qObj = interviewQuestions[currentQuestionIndex];
            const response = await window.PersonaAIEngine.generateResponse(
                `Question: "${qObj.question}"\nCandidate Answer: "${userAnswer}"`,
                'interview_feedback',
                { answer: userAnswer }
            );

            feedbackBox.innerHTML = formatMarkdownText(response.text);
        });
    }
}

function updateInterviewQuestion() {
    const qObj = interviewQuestions[currentQuestionIndex];
    const tagEl = document.getElementById('interview-round-tag');
    const questionEl = document.getElementById('interview-question-text');
    const answerInput = document.getElementById('interview-user-answer');
    const feedbackBox = document.getElementById('interview-feedback-box');

    if (tagEl) tagEl.textContent = qObj.round;
    if (questionEl) questionEl.textContent = `"${qObj.question}"`;
    if (answerInput) answerInput.value = '';
    if (feedbackBox) feedbackBox.style.display = 'none';
}

/* ==========================================================================
   7. Resume Bullet Optimizer Controller (Google X-Y-Z)
   ========================================================================== */
function initResumeOptimizerController() {
    const btn = document.getElementById('optimize-bullet-btn');
    const input = document.getElementById('resume-bullet-input');
    const output = document.getElementById('resume-bullet-output');

    if (btn && output) {
        btn.addEventListener('click', async () => {
            const text = input ? input.value.trim() : '';
            if (!text) {
                alert('Please enter a draft resume bullet point or project achievement.');
                return;
            }

            output.innerHTML = '<div style="text-align:center; padding:2rem;"><em>Applying Google X-Y-Z formula and metrics optimizer...</em></div>';

            const response = await window.PersonaAIEngine.generateResponse(
                text,
                'resume_optimizer',
                { bullet: text }
            );

            output.innerHTML = `
                <div class="glass-panel">
                    ${formatMarkdownText(response.text)}
                    <div style="margin-top:1rem; text-align:right;">
                        <button class="btn btn-secondary" onclick="navigator.clipboard.writeText(document.getElementById('resume-bullet-output').innerText); alert('Optimized bullets copied to clipboard!');">
                            📋 Copy Bullets
                        </button>
                    </div>
                </div>
            `;
        });
    }
}

/* ==========================================================================
   8. Career & Psychological SWOT Advisor Controller
   ========================================================================== */
function initAdvisorController() {
    const runAdvisorBtn = document.getElementById('run-advisor-btn');
    const advisorOutput = document.getElementById('advisor-output-box');

    if (runAdvisorBtn && advisorOutput) {
        runAdvisorBtn.addEventListener('click', async () => {
            advisorOutput.innerHTML = '<div style="text-align:center; padding:3rem;"><em>Generating Psychological SWOT Analysis & 30-60-90 Day Plan...</em></div>';
            const response = await window.PersonaAIEngine.generateResponse(
                'Generate psychological SWOT matrix and career roadmap.',
                'career_advisor'
            );
            advisorOutput.innerHTML = formatMarkdownText(response.text);
        });
    }
}

/* ==========================================================================
   9. Salary & Offer Negotiator Controller
   ========================================================================== */
function initNegotiatorController() {
    const btn = document.getElementById('generate-negotiator-btn');
    const input = document.getElementById('salary-target-input');
    const output = document.getElementById('negotiator-output-box');

    if (btn && output) {
        btn.addEventListener('click', async () => {
            const salary = input ? input.value.trim() : '';
            output.innerHTML = '<div style="text-align:center; padding:2rem;"><em>Formulating offer negotiation scripts & leverage checklist...</em></div>';

            const response = await window.PersonaAIEngine.generateResponse(
                'Generate offer negotiation strategy.',
                'salary_negotiator',
                { salary: salary || '$120,000 - $150,000' }
            );

            output.innerHTML = `
                <div class="glass-panel">
                    ${formatMarkdownText(response.text)}
                    <div style="margin-top:1rem; text-align:right;">
                        <button class="btn btn-primary" onclick="navigator.clipboard.writeText(document.getElementById('negotiator-output-box').innerText); alert('Negotiation scripts copied to clipboard!');">
                            📋 Copy Negotiation Scripts
                        </button>
                    </div>
                </div>
            `;
        });
    }
}

/* ==========================================================================
   10. Elevator Pitch & LinkedIn Portfolio Controller
   ========================================================================== */
function initLinkedinController() {
    const genLinkedinBtn = document.getElementById('generate-linkedin-btn');
    const linkedinOutput = document.getElementById('linkedin-output-box');

    if (genLinkedinBtn && linkedinOutput) {
        genLinkedinBtn.addEventListener('click', async () => {
            linkedinOutput.innerHTML = '<div style="text-align:center; padding:3rem;"><em>Generating 30-second elevator pitch, LinkedIn headline, and posts...</em></div>';
            const response = await window.PersonaAIEngine.generateResponse(
                'Generate elevator pitch and LinkedIn portfolio.',
                'linkedin'
            );
            
            const contentHTML = `
                ${formatMarkdownText(response.text)}
                <div style="margin-top:1.5rem; text-align:right;">
                    <button class="btn btn-primary" onclick="navigator.clipboard.writeText(document.getElementById('linkedin-output-box').innerText); alert('Elevator pitches & LinkedIn portfolio copied!');">
                        📋 Copy Elevator Pitch & Portfolio
                    </button>
                </div>
            `;
            linkedinOutput.innerHTML = contentHTML;
        });
    }
}

/* ==========================================================================
   11. Header Tone Selector & Modals
   ========================================================================== */
function initToneAndModals() {
    const toneSelector = document.getElementById('header-tone-selector');
    if (toneSelector) {
        toneSelector.addEventListener('change', (e) => {
            window.PersonaAIEngine.setTone(e.target.value);
        });
    }

    const openSettingsBtn = document.getElementById('open-settings-btn');
    const closeSettingsBtn = document.getElementById('close-settings-btn');
    const saveSettingsBtn = document.getElementById('save-settings-btn');
    const settingsModal = document.getElementById('settings-modal');
    const apiKeyInput = document.getElementById('api-key-input');

    if (openSettingsBtn && settingsModal) {
        openSettingsBtn.addEventListener('click', () => {
            if (apiKeyInput) apiKeyInput.value = window.PersonaAIEngine.apiKey || '';
            settingsModal.classList.add('open');
        });
    }

    if (closeSettingsBtn && settingsModal) {
        closeSettingsBtn.addEventListener('click', () => settingsModal.classList.remove('open'));
    }

    if (saveSettingsBtn && settingsModal) {
        saveSettingsBtn.addEventListener('click', () => {
            const key = apiKeyInput ? apiKeyInput.value : '';
            window.PersonaAIEngine.setApiKey(key);
            settingsModal.classList.remove('open');
            alert(key ? 'Gemini API Key saved! AI twin will now use live Gemini Flash responses.' : 'API Key cleared. Using built-in local Mini-RAG engine.');
        });
    }

    const viewArchBtn = document.getElementById('view-arch-btn');
    const closeArchBtn = document.getElementById('close-arch-btn');
    const archModal = document.getElementById('arch-modal');

    if (viewArchBtn && archModal) {
        viewArchBtn.addEventListener('click', () => archModal.classList.add('open'));
    }

    if (closeArchBtn && archModal) {
        closeArchBtn.addEventListener('click', () => archModal.classList.remove('open'));
    }
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

function formatMarkdownText(text) {
    if (!text) return '';

    const lines = text.split('\n');
    let html = '';
    let inList = false;

    lines.forEach(line => {
        let trimmed = line.trim();
        if (!trimmed) {
            if (inList) { html += '</ul>'; inList = false; }
            return;
        }

        if (trimmed.startsWith('### ')) {
            if (inList) { html += '</ul>'; inList = false; }
            const headingText = trimmed.replace('### ', '');
            html += `<h3 style="color:var(--color-cyan); font-family:var(--font-heading); font-size:1.3rem; margin-top:1.2rem; margin-bottom:0.6rem;">${headingText}</h3>`;
            return;
        }

        if (trimmed.startsWith('#### ')) {
            if (inList) { html += '</ul>'; inList = false; }
            const headingText = trimmed.replace('#### ', '');
            html += `<h4 style="color:#ffffff; font-family:var(--font-heading); font-size:1.05rem; margin-top:1rem; margin-bottom:0.4rem;">${headingText}</h4>`;
            return;
        }

        if (trimmed.startsWith('> ')) {
            if (inList) { html += '</ul>'; inList = false; }
            const quoteText = trimmed.replace('> ', '');
            html += `<blockquote style="background:rgba(0,242,254,0.06); border-left:3px solid var(--color-cyan); padding:0.8rem 1.2rem; border-radius:8px; color:var(--text-secondary); margin:0.8rem 0;">${inlineMarkdown(quoteText)}</blockquote>`;
            return;
        }

        if (trimmed.startsWith('- ') || trimmed.startsWith('• ') || trimmed.startsWith('* ')) {
            if (!inList) { html += '<ul style="margin-left:1.2rem; margin-bottom:0.8rem;">'; inList = true; }
            const itemText = trimmed.substring(2);
            html += `<li style="margin-bottom:0.4rem; color:var(--text-primary);">${inlineMarkdown(itemText)}</li>`;
            return;
        }

        if (inList) { html += '</ul>'; inList = false; }

        html += `<p style="margin-bottom:0.8rem; line-height:1.6; color:var(--text-primary);">${inlineMarkdown(trimmed)}</p>`;
    });

    if (inList) html += '</ul>';
    return html;
}

function inlineMarkdown(str) {
    return str
        .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#ffffff;">$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`([^`]+)`/g, '<code style="background:rgba(0,242,254,0.12); color:var(--color-cyan); padding:2px 6px; border-radius:4px;">$1</code>');
}
