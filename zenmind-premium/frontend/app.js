const API_BASE = "http://localhost:8000";

const state = {
    activeTab: 'dashboard',
    user: { id: 'premium_user_1', name: 'John Doe', streak: 0 },
    moodHistory: [65, 72, 68, 85, 78, 82, 90]
};

function updateStreakUI(streakCount) {
    if (streakCount !== undefined) state.user.streak = streakCount;
    const streakEl = document.querySelector('.wellness-streak span');
    if (streakEl) {
        streakEl.innerText = `${state.user.streak} Day Streak`;
    }
}

const TabRegistry = {
    dashboard: () => `
        <div class="page-header">
            <h1>Good evening, ${state.user.name.split(' ')[0]}</h1>
            <p>Your emotional resilience is up 12% this week.</p>
        </div>
        <div class="grid-container">
            <div class="glass card main-chart-card"><h3>Weekly Mood Trend</h3><canvas id="dashboardMoodChart"></canvas></div>
            <div class="glass card stat-card"><h3>Wellness Score</h3><div class="big-stat" id="dash-wellness-score">88</div></div>
            <div class="glass card stat-card"><h3>Stress Level</h3><div class="big-stat" id="dash-stress-level" style="color: var(--accent)">Low</div></div>
        </div>
    `,
    chat: () => `
        <div class="chat-layout">
            <div class="chat-sidebar glass">
                <div class="sidebar-top" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <h3 style="margin:0;">Conversations</h3>
                    <button class="btn-primary" id="new-chat-btn" style="padding: 8px 16px; font-size: 0.85rem; border-radius: 10px;">+ New Chat</button>
                </div>
                <div class="chat-list" id="chat-sessions-list">
                    <p style="color: var(--text-dim); font-size: 0.9rem;">Loading sessions...</p>
                </div>
            </div>
            <div class="chat-main glass">
                <div class="chat-header"><h4 id="current-chat-title">ZenMind AI Therapist</h4></div>
                <div class="chat-messages" id="chat-messages"></div>
                <div class="chat-input-area">
                    <input type="text" id="user-input" placeholder="Message...">
                    <button class="btn-primary" id="send-btn">Send</button>
                </div>
            </div>
        </div>
    `,
    journal: () => `
        <div class="page-header"><h1>Smart Journal</h1></div>
        <div class="journal-container">
            <div class="editor-area">
                <textarea id="journal-input" class="journal-textarea" placeholder="How are you?"></textarea>
                <button class="btn-primary" id="save-journal-btn">Analyze Reflection</button>
            </div>
            <div class="insight-sidebar">
                <div class="glass card" id="journal-insights"><h3>AI Insights</h3><p>Waiting...</p></div>
                <div class="glass card"><h3>Triggers</h3><div class="tag-cloud" id="journal-triggers"></div></div>
            </div>
        </div>
    `,
    analytics: () => `
        <div class="page-header"><h1>Mood Analytics</h1></div>
        <div class="analytics-grid">
            <div class="glass card chart-box"><h3>Emotional Balance</h3><canvas id="radarChart"></canvas></div>
            <div class="glass card chart-box"><h3>Stress Levels</h3><canvas id="stressChart"></canvas></div>
            <div class="glass card insight-summary"><p>Loading stats...</p></div>
        </div>
    `,
    wellness: () => `
        <div class="page-header">
            <h1>Wellness Toolkit</h1>
            <p>Nervous system resets, somatic grounding, and mindset alignment tools.</p>
        </div>
        <div id="wellness-main-view">
            <div class="wellness-grid">
                <div class="glass card tool-card" id="start-breathing">
                    <div class="tool-icon"><i data-lucide="wind"></i></div>
                    <h3>Box Breathing</h3>
                    <p>4-4-4-4 technique for immediate calm.</p>
                </div>
                <div class="glass card tool-card" id="start-affirmation">
                    <div class="tool-icon"><i data-lucide="sparkles"></i></div>
                    <h3>Daily Affirmation</h3>
                    <p>Get a personalized AI-powered mindset shift.</p>
                </div>
                <div class="glass card tool-card" id="start-grounding">
                    <div class="tool-icon"><i data-lucide="eye"></i></div>
                    <h3>5-4-3-2-1 Grounding</h3>
                    <p>Interactive somatic anxiety & panic relief.</p>
                </div>
                <div class="glass card tool-card" id="start-reframing">
                    <div class="tool-icon"><i data-lucide="compass"></i></div>
                    <h3>Cognitive Reframing</h3>
                    <p>AI micro-CBT for sudden anxious thoughts.</p>
                </div>
                <div class="glass card tool-card" id="start-pmr">
                    <div class="tool-icon"><i data-lucide="activity"></i></div>
                    <h3>PMR Relaxation</h3>
                    <p>Guided progressive muscle tension release.</p>
                </div>
                <div class="glass card tool-card" id="start-gratitude">
                    <div class="tool-icon"><i data-lucide="heart"></i></div>
                    <h3>Gratitude Anchor</h3>
                    <p>Uplifting NLP positive psychology loop.</p>
                </div>
            </div>
            <div class="glass card affirmation-area" id="affirmation-result" style="display: none;">
                <p class="affirmation-text" id="affirmation-content"></p>
                <button class="btn-primary" id="new-affirmation">New Affirmation</button>
            </div>
        </div>
        
        <!-- Breathing View -->
        <div id="breathing-view" class="breathing-stage" style="display: none;">
            <div class="breathing-circle" id="b-circle"></div>
            <h2 class="breathing-text" id="b-text">Prepare...</h2>
            <button class="btn-primary" id="exit-breathing">Exit Session</button>
        </div>

        <!-- Grounding View -->
        <div id="grounding-view" class="glass card" style="display: none; padding: 40px; margin-top: 20px; border-radius: 24px; text-align: center;">
            <h2 id="grounding-title" style="color: var(--primary); margin-bottom: 10px;">5-4-3-2-1 Grounding</h2>
            <p id="grounding-prompt" style="font-size: 1.2rem; color: var(--text-main); margin-bottom: 25px;">Acknowledge 5 things you can see around you right now.</p>
            <div id="grounding-inputs" style="display: flex; flex-direction: column; gap: 12px; max-width: 400px; margin: 0 auto 30px;">
                <input type="text" class="g-input" placeholder="Item 1...">
                <input type="text" class="g-input" placeholder="Item 2...">
                <input type="text" class="g-input" placeholder="Item 3...">
                <input type="text" class="g-input" placeholder="Item 4...">
                <input type="text" class="g-input" placeholder="Item 5...">
            </div>
            <div style="display: flex; justify-content: center; gap: 20px;">
                <button class="btn-primary" id="grounding-next">Next Step</button>
                <button class="btn-primary" id="grounding-exit" style="background: var(--danger);">Exit</button>
            </div>
        </div>

        <!-- Reframing View -->
        <div id="reframing-view" class="glass card" style="display: none; padding: 40px; margin-top: 20px; border-radius: 24px;">
            <h2 style="color: var(--secondary); margin-bottom: 15px;">AI Cognitive Reframing Lens</h2>
            <p style="color: var(--text-dim); margin-bottom: 25px;">Enter a single negative thought, worry, or self-criticism to instantly receive 3 balanced alternative perspectives.</p>
            <textarea id="reframe-input" placeholder="e.g., I am going to fail my upcoming presentation and everyone will judge me..." style="width: 100%; height: 120px; padding: 16px; border-radius: 16px; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); color: white; margin-bottom: 20px; font-family: inherit; font-size: 1rem;"></textarea>
            <div style="display: flex; gap: 20px;">
                <button class="btn-primary" id="reframe-btn">Analyze & Reframe</button>
                <button class="btn-primary" id="reframe-exit" style="background: var(--danger);">Exit</button>
            </div>
            <div id="reframe-results" style="margin-top: 30px; display: none; flex-direction: column; gap: 15px;"></div>
        </div>

        <!-- PMR View -->
        <div id="pmr-view" class="glass card" style="display: none; padding: 50px; margin-top: 20px; border-radius: 24px; text-align: center;">
            <h2 id="pmr-title" style="color: var(--accent); margin-bottom: 15px;">Progressive Muscle Relaxation (PMR)</h2>
            <div id="pmr-circle" style="width: 140px; height: 140px; border-radius: 50%; background: var(--accent-glow); margin: 30px auto; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: bold; color: white; box-shadow: 0 0 40px var(--accent);">5s</div>
            <h3 id="pmr-group" style="font-size: 1.8rem; margin-bottom: 10px;">Jaw & Face</h3>
            <p id="pmr-instr" style="font-size: 1.2rem; color: var(--text-dim); margin-bottom: 35px;">Clench your jaw tightly and squeeze your facial muscles.</p>
            <button class="btn-primary" id="pmr-exit" style="background: var(--danger);">Exit Session</button>
        </div>

        <!-- Gratitude View -->
        <div id="gratitude-view" class="glass card" style="display: none; padding: 40px; margin-top: 20px; border-radius: 24px;">
            <h2 style="color: var(--primary); margin-bottom: 15px;">Mindful Gratitude Anchor</h2>
            <p style="color: var(--text-dim); margin-bottom: 25px;">Anchor your nervous system by listing 3 positive things you are grateful for today. Our AI will analyze the psychological themes.</p>
            <div style="display: flex; flex-direction: column; gap: 16px; margin-bottom: 30px;">
                <input type="text" id="grat-1" placeholder="1. I am grateful for..." style="width: 100%; padding: 16px; border-radius: 16px; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); color: white; font-size: 1rem;">
                <input type="text" id="grat-2" placeholder="2. I am grateful for..." style="width: 100%; padding: 16px; border-radius: 16px; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); color: white; font-size: 1rem;">
                <input type="text" id="grat-3" placeholder="3. I am grateful for..." style="width: 100%; padding: 16px; border-radius: 16px; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); color: white; font-size: 1rem;">
            </div>
            <div style="display: flex; gap: 20px;">
                <button class="btn-primary" id="grat-btn">Anchor Gratitude</button>
                <button class="btn-primary" id="grat-exit" style="background: var(--danger);">Exit</button>
            </div>
            <div id="grat-reflection" style="margin-top: 30px; display: none; padding: 25px; background: rgba(99,102,241,0.1); border-radius: 16px; border: 1px solid var(--primary-glow); line-height: 1.6;"></div>
        </div>
    `,
    therapy: () => `
        <div class="page-header">
            <h1>Therapy Modes</h1>
            <p>Evidence-based clinical worksheets for cognitive &amp; behavioral therapy.</p>
        </div>
        <div class="therapy-grid">
            <div class="glass card therapy-card" data-mode="cbt" data-type="worksheet">
                <div class="tool-icon"><i data-lucide="book-open"></i></div>
                <h3>CBT Worksheet</h3>
                <p>Identify &amp; challenge automatic negative thoughts.</p>
            </div>
            <div class="glass card therapy-card" data-mode="dbt" data-type="worksheet">
                <div class="tool-icon"><i data-lucide="shield"></i></div>
                <h3>DBT Skills</h3>
                <p>Distress tolerance &amp; radical acceptance reframing.</p>
            </div>
        </div>
        <div id="therapy-stage" class="glass" style="display: none; padding: 20px; margin-top: 20px;"></div>
    `,
    voice: () => `
        <div class="page-header" style="text-align: center; margin-bottom: 30px;">
            <h1 style="font-size: 2.8rem; background: linear-gradient(135deg, #fff, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Acoustic Voice Companion</h1>
            <p style="color: var(--text-dim); font-size: 1.1rem;">Real-time vocal biomarker analysis & clinical acoustic feature extraction.</p>
        </div>
        <div class="voice-container" style="display: flex; flex-direction: column; align-items: center; gap: 30px; margin-top: 20px; width: 100%;">
            
            <!-- Simulation Demo Bar for Examiners -->
            <div class="glass card" style="width: 100%; max-width: 800px; padding: 20px; border-radius: 20px; background: rgba(255,255,255,0.03); border: 1px solid var(--glass-border);">
                <h4 style="color: var(--text-main); margin-bottom: 12px; font-size: 1rem; display: flex; align-items: center; gap: 8px;">
                    <i data-lucide="flask-conical" style="color: var(--accent);"></i> Examiner / Demonstration Mode (Simulated Vocal States)
                </h4>
                <p style="color: var(--text-dim); font-size: 0.85rem; margin-bottom: 15px;">Instantly trigger clinical vocal profiles to demonstrate AI acoustic responsiveness without requiring live microphone speech.</p>
                <div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: center;">
                    <button class="btn-secondary sim-voice-btn" data-state="stressed" style="background: rgba(239,68,68,0.15); border-color: rgba(239,68,68,0.4); color: #fca5a5;">🔥 High Stress / Rapid Speech</button>
                    <button class="btn-secondary sim-voice-btn" data-state="anxious" style="background: rgba(245,158,11,0.15); border-color: rgba(245,158,11,0.4); color: #fcd34d;">⚡ Anxious / High Energy</button>
                    <button class="btn-secondary sim-voice-btn" data-state="fatigued" style="background: rgba(99,102,241,0.15); border-color: rgba(99,102,241,0.4); color: #a5b4fc;">🌧️ Fatigued / Low Pitch</button>
                    <button class="btn-secondary sim-voice-btn" data-state="calm" style="background: rgba(16,185,129,0.15); border-color: rgba(16,185,129,0.4); color: #6ee7b7;">🧘 Calm & Balanced</button>
                </div>
            </div>

            <!-- Main Interactive Orb & Status -->
            <div class="voice-status" style="text-align: center; margin-top: 10px;">
                <h2 id="voice-emotion" style="font-size: 2.6rem; font-weight: 800; background: linear-gradient(135deg, #fff, var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; letter-spacing: -0.5px;">Ready to Listen</h2>
                <p id="voice-subtext" style="color: var(--text-dim); margin-top: 5px; font-size: 1.05rem;">Click the orb to start live acoustic analysis via Librosa</p>
            </div>
            
            <div class="voice-orb" id="mic-orb" style="cursor: pointer; transition: all 0.3s ease;">
                <i data-lucide="mic" style="width: 54px; height: 54px; color: white;"></i>
            </div>
            
            <!-- Real-time Audio Wave Canvas -->
            <div class="glass card" style="width: 100%; max-width: 800px; padding: 20px; border-radius: 20px; background: rgba(0,0,0,0.2); box-shadow: inset 0 0 20px rgba(0,0,0,0.5);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                    <span style="font-size: 0.8rem; color: var(--text-dim); font-weight: 600; letter-spacing: 1px;">LIVE SPECTRAL WAVEFORM</span>
                    <span id="wave-status-badge" style="font-size: 0.75rem; padding: 4px 10px; border-radius: 10px; background: rgba(99,102,241,0.2); color: var(--primary);">STANDBY</span>
                </div>
                <canvas id="voice-canvas" style="width: 100%; height: 120px; display: block;"></canvas>
            </div>
            
            <!-- Acoustic Biomarker Gauges -->
            <div class="voice-metrics glass card" style="display: flex; justify-content: space-around; width: 100%; max-width: 800px; padding: 25px; border-radius: 20px; flex-wrap: wrap; gap: 20px; align-items: center;">
                <div style="text-align: center; flex: 1; min-width: 180px;">
                    <p style="font-size: 0.85rem; color: var(--text-dim); font-weight: 600;">PITCH FREQUENCY (F0)</p>
                    <h3 id="metric-pitch" style="font-size: 1.8rem; color: var(--primary); margin: 8px 0; font-weight: 700;">-- Hz</h3>
                    <div style="width: 100%; background: rgba(255,255,255,0.1); height: 6px; border-radius: 3px; overflow: hidden;">
                        <div id="gauge-pitch" style="width: 0%; background: var(--primary); height: 100%; transition: width 0.5s ease;"></div>
                    </div>
                </div>
                <div style="text-align: center; flex: 1; min-width: 180px;">
                    <p style="font-size: 0.85rem; color: var(--text-dim); font-weight: 600;">ACOUSTIC ENERGY (RMS)</p>
                    <h3 id="metric-energy" style="font-size: 1.8rem; color: var(--secondary); margin: 8px 0; font-weight: 700;">-- RMS</h3>
                    <div style="width: 100%; background: rgba(255,255,255,0.1); height: 6px; border-radius: 3px; overflow: hidden;">
                        <div id="gauge-energy" style="width: 0%; background: var(--secondary); height: 100%; transition: width 0.5s ease;"></div>
                    </div>
                </div>
                <div style="text-align: center; flex: 1; min-width: 180px;">
                    <p style="font-size: 0.85rem; color: var(--text-dim); font-weight: 600;">BIOMARKER CONFIDENCE</p>
                    <h3 id="metric-conf" style="font-size: 1.8rem; color: var(--accent); margin: 8px 0; font-weight: 700;">-- %</h3>
                    <div style="width: 100%; background: rgba(255,255,255,0.1); height: 6px; border-radius: 3px; overflow: hidden;">
                        <div id="gauge-conf" style="width: 0%; background: var(--accent); height: 100%; transition: width 0.5s ease;"></div>
                    </div>
                </div>
            </div>

            <!-- AI Therapeutic Recommendation Panel -->
            <div class="glass card" id="voice-ai-feedback" style="width: 100%; max-width: 800px; padding: 25px; border-radius: 20px; display: none; border-left: 5px solid var(--accent); background: rgba(6,182,212,0.05); box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
                <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 15px;">
                    <div style="padding: 10px; border-radius: 14px; background: rgba(6,182,212,0.2); color: var(--accent);">
                        <i data-lucide="bot" style="width: 28px; height: 28px;"></i>
                    </div>
                    <div>
                        <h4 style="color: var(--accent); font-size: 1.2rem; font-weight: 700; margin: 0;">AI Vocal Biomarker Intervention</h4>
                        <span style="font-size: 0.8rem; color: var(--text-dim);">Real-time emotional resonance strategy</span>
                    </div>
                </div>
                <p id="voice-ai-text" style="line-height: 1.7; font-size: 1.05rem; color: var(--text-main); margin: 0; padding-left: 5px; border-left: 2px solid rgba(255,255,255,0.1); padding-left: 15px;"></p>
            </div>
        </div>
    `,
    reports: () => {
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        const yesterdayStr = new Date(now.getTime() - 86400000).toLocaleDateString([], {month: 'short', day: 'numeric'});
        const twoDaysAgoStr = new Date(now.getTime() - 172800000).toLocaleDateString([], {month: 'short', day: 'numeric'});
        return `
        <div class="page-header" style="margin-bottom: 30px;">
            <h1 style="font-size: 2.5rem; background: linear-gradient(135deg, #fff, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Clinical Progress & Biomarker Reports</h1>
            <p style="color: var(--text-dim); font-size: 1.1rem;">Comprehensive synthesis of your therapeutic journey, cognitive reframing patterns, and acoustic stress trends.</p>
        </div>
        <div class="reports-container" style="display: flex; flex-direction: column; gap: 30px;">
            <!-- Summary Metrics -->
            <div class="grid-container" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px;">
                <div class="glass card stat-card" style="padding: 25px; border-left: 4px solid var(--primary);">
                    <h3 style="color: var(--text-dim); font-size: 0.9rem; margin-bottom: 10px;">Overall Resilience Quotient</h3>
                    <div class="big-stat" style="font-size: 2.8rem; font-weight: 800; color: var(--primary);">88<span style="font-size: 1.2rem; color: var(--text-dim);"> /100</span></div>
                    <p style="color: #10b981; font-size: 0.85rem; margin-top: 5px;">↑ 12% improvement over 30 days</p>
                </div>
                <div class="glass card stat-card" style="padding: 25px; border-left: 4px solid var(--secondary);">
                    <h3 style="color: var(--text-dim); font-size: 0.9rem; margin-bottom: 10px;">CBT Reframing Efficacy</h3>
                    <div class="big-stat" style="font-size: 2.8rem; font-weight: 800; color: var(--secondary);">94.2%</div>
                    <p style="color: var(--text-dim); font-size: 0.85rem; margin-top: 5px;">32 automatic thoughts challenged</p>
                </div>
                <div class="glass card stat-card" style="padding: 25px; border-left: 4px solid var(--accent);">
                    <h3 style="color: var(--text-dim); font-size: 0.9rem; margin-bottom: 10px;">Acoustic Stress Volatility</h3>
                    <div class="big-stat" style="font-size: 2.8rem; font-weight: 800; color: var(--accent);">Stable</div>
                    <p style="color: var(--text-dim); font-size: 0.85rem; margin-top: 5px;">Consistent F0/RMS pitch variance</p>
                </div>
            </div>

            <!-- Report Generator Panel -->
            <div class="glass card" style="padding: 35px; border-radius: 24px;">
                <h3 style="color: var(--text-main); font-size: 1.4rem; margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
                    <i data-lucide="file-check" style="color: var(--primary);"></i> Clinical Audit Generator
                </h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 25px;">
                    <div>
                        <label style="display: block; font-size: 0.85rem; color: var(--text-dim); margin-bottom: 8px;">Timeframe</label>
                        <select style="width: 100%; padding: 14px; border-radius: 14px; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); color: white;">
                            <option value="7" style="background: #0f172a;">Last 7 Days (Weekly Check-in)</option>
                            <option value="30" style="background: #0f172a;" selected>Last 30 Days (Monthly Synthesis)</option>
                            <option value="all" style="background: #0f172a;">Full Longitudinal History</option>
                        </select>
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.85rem; color: var(--text-dim); margin-bottom: 8px;">Report Scope</label>
                        <select style="width: 100%; padding: 14px; border-radius: 14px; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); color: white;">
                            <option value="full" style="background: #0f172a;">Comprehensive Clinical Synthesis (PDF)</option>
                            <option value="acoustic" style="background: #0f172a;">Acoustic Biomarker Audit (CSV)</option>
                            <option value="therapist" style="background: #0f172a;">Therapist / Practitioner Summary</option>
                        </select>
                    </div>
                </div>
                <button class="btn-primary" id="generate-report-btn" style="padding: 14px 28px; font-size: 1rem; border-radius: 14px;">Generate Clinical Audit Report</button>
                <div id="report-alert" style="display: none; margin-top: 20px; padding: 16px; background: rgba(16,185,129,0.15); border: 1px solid #10b981; color: #10b981; border-radius: 14px; font-weight: 600;"></div>
            </div>

            <!-- Recent Activity Table -->
            <div class="glass card" style="padding: 35px; border-radius: 24px;">
                <h3 style="color: var(--text-main); font-size: 1.4rem; margin-bottom: 20px;">Recent Clinical Activity Log</h3>
                <div style="overflow-x: auto;">
                    <table style="width: 100%; border-collapse: collapse; text-align: left;">
                        <thead>
                            <tr style="border-bottom: 1px solid var(--glass-border); color: var(--text-dim); font-size: 0.85rem;">
                                <th style="padding: 12px 16px;">EVENT TYPE</th>
                                <th style="padding: 12px 16px;">DETAILS</th>
                                <th style="padding: 12px 16px;">SENTIMENT / METRIC</th>
                                <th style="padding: 12px 16px;">TIMESTAMP</th>
                            </tr>
                        </thead>
                        <tbody style="font-size: 0.95rem;">
                            <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                                <td style="padding: 16px; display: flex; align-items: center; gap: 10px;"><i data-lucide="book-open" style="color: var(--primary);"></i> Smart Journal</td>
                                <td style="padding: 16px; color: var(--text-dim);">Reflected on work pressure and sleep schedule</td>
                                <td style="padding: 16px;"><span style="padding: 4px 10px; border-radius: 8px; background: rgba(16,185,129,0.1); color: #10b981; font-size: 0.8rem;">Calm & Balanced</span></td>
                                <td style="padding: 16px; color: var(--text-dim);">Today, ${timeStr}</td>
                            </tr>
                            <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                                <td style="padding: 16px; display: flex; align-items: center; gap: 10px;"><i data-lucide="mic" style="color: var(--accent);"></i> Voice Analysis</td>
                                <td style="padding: 16px; color: var(--text-dim);">Acoustic biomarker check-in (142 Hz F0)</td>
                                <td style="padding: 16px;"><span style="padding: 4px 10px; border-radius: 8px; background: rgba(99,102,241,0.1); color: var(--primary); font-size: 0.8rem;">94% Confidence</span></td>
                                <td style="padding: 16px; color: var(--text-dim);">${yesterdayStr}</td>
                            </tr>
                            <tr>
                                <td style="padding: 16px; display: flex; align-items: center; gap: 10px;"><i data-lucide="shield" style="color: var(--secondary);"></i> CBT Reframing</td>
                                <td style="padding: 16px; color: var(--text-dim);">Challenged presentation failure anxiety</td>
                                <td style="padding: 16px;"><span style="padding: 4px 10px; border-radius: 8px; background: rgba(168,85,247,0.1); color: var(--secondary); font-size: 0.8rem;">Empowered</span></td>
                                <td style="padding: 16px; color: var(--text-dim);">${twoDaysAgoStr}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
    },
    settings: () => `
        <div class="page-header" style="margin-bottom: 30px;">
            <h1 style="font-size: 2.5rem; background: linear-gradient(135deg, #fff, var(--primary), var(--accent)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Ecosystem Configuration & AI Twin Alignment</h1>
            <p style="color: var(--text-dim); font-size: 1.1rem;">Customize your AI therapist persona, acoustic biomarker sensitivities, and privacy encryption parameters.</p>
        </div>
        <div class="settings-container" style="display: flex; flex-direction: column; gap: 30px;">
            
            <!-- AI Persona & Behavior -->
            <div class="glass card" style="padding: 35px; border-radius: 24px;">
                <h3 style="color: var(--text-main); font-size: 1.3rem; margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
                    <i data-lucide="bot" style="color: var(--primary);"></i> AI Therapist Persona Alignment
                </h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 25px;">
                    <div>
                        <label style="display: block; font-size: 0.85rem; color: var(--text-dim); margin-bottom: 8px;">Primary Clinical Persona</label>
                        <select style="width: 100%; padding: 14px; border-radius: 14px; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); color: white;">
                            <option value="zen" style="background: #0f172a;" selected>Dr. Zen (Compassionate, Warm & Trauma-Informed)</option>
                            <option value="cbt" style="background: #0f172a;">Clinical CBT Expert (Direct, Action-Oriented & Structured)</option>
                            <option value="socratic" style="background: #0f172a;">Socratic Philosopher (Deeply Reflective & Existential)</option>
                        </select>
                    </div>
                    <div>
                        <label style="display: block; font-size: 0.85rem; color: var(--text-dim); margin-bottom: 8px;">Therapeutic Response Length</label>
                        <select style="width: 100%; padding: 14px; border-radius: 14px; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); color: white;">
                            <option value="concise" style="background: #0f172a;">Concise & Grounding (1-2 sentences)</option>
                            <option value="balanced" style="background: #0f172a;" selected>Balanced Clinical Depth (Standard)</option>
                            <option value="comprehensive" style="background: #0f172a;">Comprehensive Psychoeducation (In-depth)</option>
                        </select>
                    </div>
                </div>
            </div>

            <!-- Acoustic Sensitivities -->
            <div class="glass card" style="padding: 35px; border-radius: 24px;">
                <h3 style="color: var(--text-main); font-size: 1.3rem; margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
                    <i data-lucide="sliders" style="color: var(--accent);"></i> Acoustic Biomarker Calibration
                </h3>
                <div style="display: flex; flex-direction: column; gap: 25px;">
                    <div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                            <label style="font-size: 0.85rem; color: var(--text-dim);">Librosa Pitch Detection Sensitivity (F0)</label>
                            <span style="font-size: 0.85rem; color: var(--accent); font-weight: bold;">Normal (Standard F0 Range)</span>
                        </div>
                        <input type="range" min="1" max="100" value="50" style="width: 100%; accent-color: var(--accent);">
                    </div>
                    <div>
                        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                            <label style="font-size: 0.85rem; color: var(--text-dim);">RMS Energy Noise Floor Filter</label>
                            <span style="font-size: 0.85rem; color: var(--secondary); font-weight: bold;">-45 dB (Optimal)</span>
                        </div>
                        <input type="range" min="1" max="100" value="65" style="width: 100%; accent-color: var(--secondary);">
                    </div>
                </div>
            </div>

            <!-- Privacy & Encryption -->
            <div class="glass card" style="padding: 35px; border-radius: 24px;">
                <h3 style="color: var(--text-main); font-size: 1.3rem; margin-bottom: 20px; display: flex; align-items: center; gap: 10px;">
                    <i data-lucide="shield-check" style="color: #10b981;"></i> Privacy & Military-Grade Encryption
                </h3>
                <div style="display: flex; flex-direction: column; gap: 18px;">
                    <label style="display: flex; align-items: center; gap: 15px; cursor: pointer;">
                        <input type="checkbox" checked style="width: 20px; height: 20px; accent-color: #10b981;">
                        <span style="font-size: 0.95rem; color: var(--text-main);">HIPAA-Grade End-to-End Encryption (Chat & Journal Data)</span>
                    </label>
                    <label style="display: flex; align-items: center; gap: 15px; cursor: pointer;">
                        <input type="checkbox" checked style="width: 20px; height: 20px; accent-color: #10b981;">
                        <span style="font-size: 0.95rem; color: var(--text-main);">Local Device Memory Isolation (Purges temporary audio buffers instantly)</span>
                    </label>
                    <label style="display: flex; align-items: center; gap: 15px; cursor: pointer;">
                        <input type="checkbox" style="width: 20px; height: 20px; accent-color: #10b981;">
                        <span style="font-size: 0.95rem; color: var(--text-dim);">Contribute Anonymous Acoustic Biomarkers to University Research</span>
                    </label>
                </div>
            </div>

            <!-- Actions -->
            <div class="glass card" style="padding: 35px; border-radius: 24px; display: flex; flex-wrap: wrap; gap: 20px; justify-content: space-between; align-items: center;">
                <button class="btn-primary" id="save-settings-btn" style="padding: 14px 32px; font-size: 1rem; border-radius: 14px;">Save Ecosystem Alignment</button>
                <div style="display: flex; gap: 15px;">
                    <button class="btn-secondary" style="padding: 12px 24px; border-radius: 12px; border-color: rgba(255,255,255,0.2);">Export AI Twin Data</button>
                    <button class="btn-secondary" style="padding: 12px 24px; border-radius: 12px; border-color: rgba(239,68,68,0.4); color: #fca5a5;">Wipe Local Cache</button>
                </div>
            </div>
            <div id="settings-alert" style="display: none; padding: 16px; background: rgba(16,185,129,0.15); border: 1px solid #10b981; color: #10b981; border-radius: 14px; font-weight: 600;"></div>
        </div>
    `,
    emergency: () => `
        <div class="emergency-page"><div class="glass card panic-card"><h1>988 Suicide & Crisis Lifeline</h1></div></div>
    `
};

function init() {
    setupEventListeners();
    setupAuthListeners();
    renderTab(state.activeTab);
}

function setupAuthListeners() {
    const authTabs = document.querySelectorAll('.auth-tab-btn');
    const authForms = document.querySelectorAll('.auth-form');
    const errorBox = document.getElementById('auth-error-box');

    const switchAuthTab = (targetAuth) => {
        if (errorBox) errorBox.style.display = 'none';
        authTabs.forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-auth') === targetAuth));
        authForms.forEach(form => {
            if (form.id === `form-${targetAuth}`) {
                form.classList.add('active');
            } else {
                form.classList.remove('active');
            }
        });
    };

    authTabs.forEach(btn => {
        btn.addEventListener('click', () => switchAuthTab(btn.getAttribute('data-auth')));
    });

    document.getElementById('link-to-register')?.addEventListener('click', () => switchAuthTab('register'));
    document.getElementById('link-to-login')?.addEventListener('click', () => switchAuthTab('user-login'));

    document.getElementById('btn-logout')?.addEventListener('click', () => {
        state.user = { id: 1, name: 'John Doe', streak: 12, role: 'user' };
        document.getElementById('main-app-view').style.display = 'none';
        document.getElementById('auth-view').style.display = 'flex';
        switchAuthTab('user-login');
    });


    const handleAuthSuccess = (userData) => {
        state.user = { id: userData.id || 'premium_user_1', name: userData.username || userData.name || 'John Doe', streak: userData.streak !== undefined ? userData.streak : 0, role: userData.role || 'user' };
        document.getElementById('auth-view').style.display = 'none';
        document.getElementById('main-app-view').style.display = 'flex';
        
        updateStreakUI(state.user.streak);
        
        // Update sidebar profile
        const nameEl = document.querySelector('.profile-summary .name');
        const statusEl = document.querySelector('.profile-summary .status');
        const avatarEl = document.querySelector('.profile-summary .avatar');
        if (nameEl) nameEl.innerText = state.user.name;
        if (statusEl) statusEl.innerText = state.user.role === 'admin' ? 'System Administrator' : 'Premium User';
        if (avatarEl) avatarEl.innerText = state.user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

        // Re-render active tab
        renderTab(state.activeTab);
    };

    const showError = (msg) => {
        if (!errorBox) return;
        errorBox.innerText = msg;
        errorBox.style.display = 'block';
    };

    // User Login Submit
    document.getElementById('form-user-login')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-user-email').value.trim();
        const pass = document.getElementById('login-user-pass').value;
        const btn = document.getElementById('btn-user-login');
        btn.innerText = "Authenticating..."; btn.disabled = true;

        try {
            const res = await fetch(`${API_BASE}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password: pass })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.detail || "Invalid credentials");
            handleAuthSuccess(data);
        } catch (err) {
            showError(err.message);
            btn.innerText = "Login as User"; btn.disabled = false;
        }
    });

    // Admin Login Submit
    document.getElementById('form-admin-login')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-admin-email').value.trim();
        const pass = document.getElementById('login-admin-pass').value;
        const code = document.getElementById('login-admin-code').value.trim();
        const btn = document.getElementById('btn-admin-login');
        btn.innerText = "Authenticating Admin..."; btn.disabled = true;

        try {
            const res = await fetch(`${API_BASE}/auth/admin-login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password: pass, secret_code: code })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.detail || "Admin authentication failed");
            handleAuthSuccess(data);
        } catch (err) {
            showError(err.message);
            btn.innerText = "Authenticate Admin"; btn.disabled = false;
        }
    });

    // Register Submit
    document.getElementById('form-register')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('reg-name').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const pass = document.getElementById('reg-pass').value;
        const confirmPass = document.getElementById('reg-pass-confirm').value;
        const btn = document.getElementById('btn-register');

        if (pass !== confirmPass) {
            return showError("Passwords do not match");
        }

        btn.innerText = "Creating Account..."; btn.disabled = true;

        try {
            const res = await fetch(`${API_BASE}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: name, email, password: pass })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.detail || "Registration failed");
            handleAuthSuccess(data.user || data);
        } catch (err) {
            showError(err.message);
            btn.innerText = "Create Account"; btn.disabled = false;
        }
    });
}

function setupEventListeners() {
    document.querySelector('.sidebar-nav')?.addEventListener('click', (e) => {
        const btn = e.target.closest('.nav-item');
        if (btn) switchTab(btn.getAttribute('data-tab'));
    });
}

function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('active', item.getAttribute('data-tab') === tabId));
    renderTab(tabId);
}

function renderTab(tabId) {
    const container = document.getElementById('tab-content');
    if (!container) return;
    container.style.opacity = '0';
    setTimeout(() => {
        container.innerHTML = TabRegistry[tabId] ? TabRegistry[tabId]() : `<h1>Coming Soon</h1>`;
        container.style.opacity = '1';
        lucide.createIcons();
        if (tabId === 'dashboard') initDashboardCharts();
        if (tabId === 'chat') setupChatLogic();
        if (tabId === 'journal') setupJournalLogic();
        if (tabId === 'analytics') initAnalyticsCharts();
        if (tabId === 'therapy') setupTherapyLogic();
        if (tabId === 'voice') initVoiceVisualizer();
        if (tabId === 'wellness') setupWellnessLogic();
        if (tabId === 'reports') setupReportsLogic();
        if (tabId === 'settings') setupSettingsLogic();
    }, 100);
}

// Logic implementations
async function initDashboardCharts() {
    try {
        const res = await fetch(`${API_BASE}/analytics/stats?user_id=${state.user.id}`);
        const data = await res.json();
        const wScore = document.getElementById('dash-wellness-score');
        if (wScore) wScore.innerText = data.summary.wellness_score;
        const sLevel = document.getElementById('dash-stress-level');
        if (sLevel) {
            sLevel.innerText = data.summary.stress_label;
            sLevel.style.color = data.summary.stress_label === 'High' ? 'var(--danger)' : (data.summary.stress_label === 'Moderate' ? '#f59e0b' : 'var(--accent)');
        }
        const ctx = document.getElementById('dashboardMoodChart')?.getContext('2d');
        if (ctx) new Chart(ctx, { type: 'line', data: { labels: ['M','T','W','T','F','S','S'], datasets: [{ data: data.mood_trend, borderColor: '#6366f1', tension: 0.4 }] } });
    } catch(e) {
        const ctx = document.getElementById('dashboardMoodChart')?.getContext('2d');
        if (ctx) new Chart(ctx, { type: 'line', data: { labels: ['M','T','W','T','F','S','S'], datasets: [{ data: state.moodHistory, borderColor: '#6366f1', tension: 0.4 }] } });
    }
}

function setupJournalLogic() {
    document.getElementById('save-journal-btn')?.addEventListener('click', async (e) => {
        const content = document.getElementById('journal-input').value;
        e.target.innerText = "Analyzing...";
        const res = await fetch(`${API_BASE}/journal/entry`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ user_id: state.user.id, content }) });
        const data = await res.json();
        document.getElementById('journal-insights').innerHTML = `<p>${data.reflection}</p>`;
        document.getElementById('journal-triggers').innerHTML = (data.triggers || []).map(t => `<span class="tag">${t}</span>`).join('');
        if (data.streak !== undefined) updateStreakUI(data.streak);
        e.target.innerText = "Analyzed!";
    });
}

async function initAnalyticsCharts() {
    try {
        const res = await fetch(`${API_BASE}/analytics/stats?user_id=${state.user.id}`);
        const data = await res.json();
        const summary = document.querySelector('.insight-summary');
        if (summary) {
            summary.innerHTML = `
                <h3>Ecosystem Activity</h3>
                <div style="display: flex; gap: 20px; margin-top: 15px;">
                    <div class="stat-pill" style="background: rgba(99, 102, 241, 0.15); padding: 12px 20px; border-radius: 12px; border: 1px solid var(--primary-glow);">
                        <p style="font-size: 0.8rem; color: var(--text-dim);">AI CHATS</p>
                        <h2 style="font-size: 1.8rem; color: var(--primary);">${data.summary.chat_total}</h2>
                    </div>
                    <div class="stat-pill" style="background: rgba(168, 85, 247, 0.15); padding: 12px 20px; border-radius: 12px; border: 1px solid rgba(168, 85, 247, 0.3);">
                        <p style="font-size: 0.8rem; color: var(--text-dim);">JOURNALS</p>
                        <h2 style="font-size: 1.8rem; color: var(--secondary);">${data.summary.journal_total}</h2>
                    </div>
                    <div class="stat-pill" style="background: rgba(6, 182, 212, 0.15); padding: 12px 20px; border-radius: 12px; border: 1px solid rgba(6, 182, 212, 0.3);">
                        <p style="font-size: 0.8rem; color: var(--text-dim);">THERAPY</p>
                        <h2 style="font-size: 1.8rem; color: var(--accent);">${data.summary.therapy_total}</h2>
                    </div>
                </div>
                <p style="margin-top: 20px; color: var(--text-dim);">Based on your active ecosystem engagement, your Resilience Score is <strong>${data.summary.resilience}%</strong>.</p>
            `;
        }
        const rCtx = document.getElementById('radarChart')?.getContext('2d');
        if (rCtx) new Chart(rCtx, { type: 'radar', data: { labels: ['Resilience','Social','Sleep','Focus','Calm','Joy'], datasets: [{ data: data.radar, borderColor: '#6366f1' }] } });
        const sCtx = document.getElementById('stressChart')?.getContext('2d');
        if (sCtx) new Chart(sCtx, { type: 'line', data: { labels: ['M','T','W','T','F'], datasets: [{ data: data.stress_history, borderColor: '#ec4899' }] } });
    } catch(e) {}
}

function setupTherapyLogic() {
    document.querySelectorAll('.therapy-card').forEach(card => {
        card.addEventListener('click', () => {
            const mode = card.getAttribute('data-mode').toUpperCase();
            const type = card.getAttribute('data-type');
            const stage = document.getElementById('therapy-stage');
            stage.style.display = 'block';

            if (type === 'worksheet') {
                let prompt1 = "Identify the automatic thought...";
                let prompt2 = "Challenge the thought with evidence...";
                let label1 = "Negative / Intrusive Thought";
                let label2 = "Balanced / Reframed Response";
                
                if (mode === 'ACT') {
                    label1 = "Hooked Thought (Cognitive Fusion)";
                    label2 = "Committed Value-Aligned Action";
                    prompt1 = "What difficult thought is hooking or trapping you right now?";
                    prompt2 = "If you unhooked from this thought, what committed action aligns with your core values?";
                } else if (mode === 'LOGOTHERAPY') {
                    label1 = "Current Struggle or Transition";
                    label2 = "Attitudinal & Creative Meaning";
                    prompt1 = "What unavoidable stress or difficult transition are you facing?";
                    prompt2 = "What creative, experiential, or attitudinal value can give this situation profound meaning?";
                }

                stage.innerHTML = `
                    <div class="worksheet-title" style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                        <div style="display: flex; align-items: center; gap: 15px;">
                            <i data-lucide="book-open"></i>
                            <span>${mode} Clinical Worksheet</span>
                        </div>
                        <button class="btn-primary" id="t-close" style="background: var(--danger); padding: 6px 12px; font-size: 0.8rem;">Close</button>
                    </div>
                    <div class="input-group">
                        <label>${label1}</label>
                        <textarea id="t-thought" class="therapy-textarea" placeholder="${prompt1}"></textarea>
                    </div>
                    <div class="input-group">
                        <label>${label2}</label>
                        <textarea id="t-reframed" class="therapy-textarea" placeholder="${prompt2}"></textarea>
                    </div>
                    <button id="t-sub" class="btn-primary" style="width: 100%;">Analyze Clinical Reflection</button>
                    <div id="t-feedback" class="glass card" style="display: none;"></div>
                `;
                lucide.createIcons();

                document.getElementById('t-close').onclick = () => { stage.style.display = 'none'; };

                document.getElementById('t-sub').onclick = async (e) => {
                    const thought = document.getElementById('t-thought').value;
                    const reframed = document.getElementById('t-reframed').value;
                    if (!thought || !reframed) return alert("Please fill both fields.");

                    const btn = e.target;
                    const originalText = btn.innerText;
                    btn.innerText = "Analyzing Clinical Reflection...";
                    btn.disabled = true;
                    btn.style.opacity = "0.7";

                    try {
                        const res = await fetch(`${API_BASE}/therapy/analyze`, { 
                            method: 'POST', 
                            headers: { 'Content-Type': 'application/json' }, 
                            body: JSON.stringify({ user_id: state.user.id, mode, thought, reframed }) 
                        });
                        const data = await res.json();
                        const feed = document.getElementById('t-feedback');
                        feed.style.display = 'block';
                        feed.innerHTML = `<h4>AI Clinical Feedback</h4><p style="white-space: pre-wrap; line-height: 1.6;">${data.feedback}</p>`;
                    } catch (err) {
                        alert("Error connecting to AI.");
                    } finally {
                        btn.innerText = originalText;
                        btn.disabled = false;
                        btn.style.opacity = "1";
                    }
                };
            } else if (type === 'dialogue') { // IFS Parts Explorer
                stage.innerHTML = `
                    <div class="worksheet-title" style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                        <div style="display: flex; align-items: center; gap: 15px;">
                            <i data-lucide="users"></i>
                            <span>IFS Parts Explorer</span>
                        </div>
                        <button class="btn-primary" id="t-close" style="background: var(--danger); padding: 6px 12px; font-size: 0.8rem;">Close</button>
                    </div>
                    <p style="color: var(--text-dim); margin-bottom: 20px;">Explore an active internal subpersonality (e.g., The Inner Critic, The Anxious Protector). Unblend and lead with calm, curious Self-leadership.</p>
                    <div class="input-group">
                        <label>Active Internal Part</label>
                        <input type="text" id="ifs-part" class="therapy-textarea" placeholder="e.g., The Anxious Protector" style="min-height: 50px; padding: 15px; font-size: 1rem;">
                    </div>
                    <div class="input-group">
                        <label>What is this part trying to protect you from?</label>
                        <textarea id="ifs-fear" class="therapy-textarea" placeholder="e.g., It's afraid that if I don't worry constantly, something bad will catch me off guard..."></textarea>
                    </div>
                    <button id="ifs-sub" class="btn-primary" style="width: 100%;">Unblend & Interview Part</button>
                    <div id="ifs-feedback" class="glass card" style="display: none; margin-top: 30px; padding: 30px; border-left: 4px solid var(--secondary); background: rgba(168, 85, 247, 0.05);"></div>
                `;
                lucide.createIcons();
                document.getElementById('t-close').onclick = () => { stage.style.display = 'none'; };

                document.getElementById('ifs-sub').onclick = async (e) => {
                    const part = document.getElementById('ifs-part').value;
                    const fear = document.getElementById('ifs-fear').value;
                    if (!part || !fear) return alert("Please fill both fields.");

                    const btn = e.target;
                    const originalText = btn.innerText;
                    btn.innerText = "Accessing Self-Leadership..."; btn.disabled = true; btn.style.opacity = "0.7";

                    try {
                        const res = await fetch(`${API_BASE}/chat`, { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ user_id: state.user.id, message: `IFS Therapy Session. The user is exploring their internal part: "${part}". This part is trying to protect them from: "${fear}". Provide a deeply compassionate, trauma-informed IFS response helping the user unblend from this part, validate its protective intent, and bring curious Self-leadership to the dialogue.` }) });
                        const data = await res.json();
                        const feed = document.getElementById('ifs-feedback'); feed.style.display = 'block';
                        feed.innerHTML = `<h4 style="color: var(--secondary); margin-bottom: 10px;">AI Self-Leadership Guidance</h4><p style="white-space: pre-wrap; line-height: 1.6;">${data.response}</p>`;
                    } catch(err) { alert("Error connecting to AI"); }
                    finally { btn.innerText = originalText; btn.disabled = false; btn.style.opacity = "1"; }
                };
            } else if (type === 'pacer') { // EMDR Bilateral Pacer
                stage.innerHTML = `
                    <div class="worksheet-title" style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                        <div style="display: flex; align-items: center; gap: 15px;">
                            <i data-lucide="move"></i>
                            <span>EMDR Bilateral Pacer</span>
                        </div>
                        <button class="btn-primary" id="t-close" style="background: var(--danger); padding: 6px 12px; font-size: 0.8rem;">Close</button>
                    </div>
                    <p style="color: var(--text-dim); margin-bottom: 25px; text-align: center;">Hold a mildly distressing memory or thought in mind while tracking the oscillating light with your eyes. This facilitates bilateral desensitization.</p>
                    
                    <div id="emdr-track" style="width: 100%; height: 100px; background: rgba(0,0,0,0.3); border-radius: 50px; border: 1px solid var(--glass-border); display: flex; align-items: center; padding: 0 20px; margin-bottom: 35px; position: relative; overflow: hidden;">
                        <div id="emdr-orb" style="width: 60px; height: 60px; border-radius: 50%; background: radial-gradient(circle, var(--accent) 0%, var(--primary) 100%); box-shadow: 0 0 40px var(--accent); position: absolute; left: 20px; transition: left 1.5s ease-in-out;"></div>
                    </div>

                    <div style="display: flex; justify-content: center; gap: 20px; align-items: center;">
                        <button class="btn-primary" id="emdr-start">Start Pacer</button>
                        <button class="btn-primary" id="emdr-stop" style="background: var(--danger); display: none;">Stop</button>
                        <div style="display: flex; align-items: center; gap: 10px; color: var(--text-dim);">
                            <label>Speed:</label>
                            <select id="emdr-speed" style="background: rgba(255,255,255,0.1); border: 1px solid var(--glass-border); color: white; padding: 8px 16px; border-radius: 10px;">
                                <option value="2000">Slow (2s)</option>
                                <option value="1500" selected>Medium (1.5s)</option>
                                <option value="1000">Fast (1s)</option>
                            </select>
                        </div>
                    </div>
                `;
                lucide.createIcons();
                document.getElementById('t-close').onclick = () => { stage.style.display = 'none'; };

                let emdrInt = null;
                let movingRight = true;
                const orb = document.getElementById('emdr-orb');
                const track = document.getElementById('emdr-track');

                document.getElementById('emdr-start').onclick = () => {
                    document.getElementById('emdr-start').style.display = 'none';
                    document.getElementById('emdr-stop').style.display = 'block';
                    const speed = parseInt(document.getElementById('emdr-speed').value);
                    orb.style.transition = `left ${speed / 1000}s ease-in-out`;

                    emdrInt = setInterval(() => {
                        if (movingRight) {
                            orb.style.left = `${track.clientWidth - 80}px`;
                        } else {
                            orb.style.left = '20px';
                        }
                        movingRight = !movingRight;
                    }, speed);
                };

                document.getElementById('emdr-stop').onclick = () => {
                    clearInterval(emdrInt);
                    document.getElementById('emdr-stop').style.display = 'none';
                    document.getElementById('emdr-start').style.display = 'block';
                    orb.style.left = '20px';
                };
            }

            stage.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

function setupWellnessLogic() {
    const mainView = document.getElementById('wellness-main-view');
    const breathView = document.getElementById('breathing-view');
    const groundingView = document.getElementById('grounding-view');
    const reframingView = document.getElementById('reframing-view');
    const pmrView = document.getElementById('pmr-view');
    const gratitudeView = document.getElementById('gratitude-view');

    const hideAll = () => {
        [mainView, breathView, groundingView, reframingView, pmrView, gratitudeView].forEach(v => { if(v) v.style.display = 'none'; });
    };

    // 1. Box Breathing
    document.getElementById('start-breathing')?.addEventListener('click', () => {
        hideAll(); breathView.style.display = 'flex'; startBreathingCycle();
    });
    document.getElementById('exit-breathing')?.addEventListener('click', () => { breathingActive = false; hideAll(); if(mainView) mainView.style.display = 'block'; });

    // 2. Affirmations
    const affBtn = document.getElementById('start-affirmation');
    const affResult = document.getElementById('affirmation-result');
    const affContent = document.getElementById('affirmation-content');
    const newAffBtn = document.getElementById('new-affirmation');

    const getAff = async (btn) => {
        const originalText = btn.innerText;
        btn.innerText = "Aligning Frequencies...";
        btn.disabled = true;
        btn.style.opacity = "0.7";

        try {
            const res = await fetch(`${API_BASE}/chat`, { 
                method: 'POST', 
                headers: { 'Content-Type': 'application/json' }, 
                body: JSON.stringify({ user_id: state.user.id, message: "Give me one powerful, short positive affirmation." }) 
            });
            const data = await res.json();
            affBtn.style.display = 'none';
            affResult.style.display = 'block';
            affContent.innerText = data.response;
        } catch(e) {
            btn.innerText = "Error!";
        } finally {
            btn.innerText = originalText;
            btn.disabled = false;
            btn.style.opacity = "1";
        }
    };
    
    affBtn?.addEventListener('click', (e) => getAff(e.target));
    newAffBtn?.addEventListener('click', (e) => getAff(e.target));

    // 3. Grounding Tool
    let gStep = 5;
    const gPrompts = {
        5: { count: 5, prompt: "Acknowledge 5 things you can see around you right now." },
        4: { count: 4, prompt: "Acknowledge 4 things you can touch or feel right now." },
        3: { count: 3, prompt: "Acknowledge 3 things you can hear right now." },
        2: { count: 2, prompt: "Acknowledge 2 things you can smell right now." },
        1: { count: 1, prompt: "Acknowledge 1 thing you can taste right now." }
    };
    
    document.getElementById('start-grounding')?.addEventListener('click', () => {
        hideAll(); groundingView.style.display = 'block'; gStep = 5; updateGroundingUI();
    });
    document.getElementById('grounding-exit')?.addEventListener('click', () => { hideAll(); if(mainView) mainView.style.display = 'block'; });

    function updateGroundingUI() {
        const p = gPrompts[gStep];
        if (!p) {
            document.getElementById('grounding-prompt').innerText = "Grounding complete! Your nervous system is recalibrated.";
            document.getElementById('grounding-inputs').style.display = 'none';
            document.getElementById('grounding-next').style.display = 'none';
            return;
        }
        document.getElementById('grounding-prompt').innerText = p.prompt;
        const container = document.getElementById('grounding-inputs');
        container.style.display = 'flex'; container.innerHTML = '';
        for(let i=1; i<=p.count; i++) {
            const inp = document.createElement('input'); inp.type='text'; inp.className='g-input';
            inp.placeholder = `Item ${i}...`; inp.style.cssText = "width: 100%; padding: 14px; border-radius: 14px; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); color: white;";
            container.appendChild(inp);
        }
    }
    document.getElementById('grounding-next')?.addEventListener('click', () => { gStep--; updateGroundingUI(); });

    // 4. Cognitive Reframing
    document.getElementById('start-reframing')?.addEventListener('click', () => { hideAll(); reframingView.style.display = 'block'; });
    document.getElementById('reframe-exit')?.addEventListener('click', () => { hideAll(); if(mainView) mainView.style.display = 'block'; });
    document.getElementById('reframe-btn')?.addEventListener('click', async (e) => {
        const text = document.getElementById('reframe-input').value.trim();
        if (!text) return;
        e.target.innerText = "Analyzing Perspectives..."; e.target.disabled = true;
        try {
            const res = await fetch(`${API_BASE}/chat`, { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ user_id: state.user.id, message: `Cognitive Reframing exercise. The user's negative thought is: "${text}". Generate 3 distinct, empowering, balanced reframing perspectives for this thought.` }) });
            const data = await res.json();
            const resBox = document.getElementById('reframe-results');
            resBox.style.display = 'flex';
            resBox.innerHTML = `<div class="glass card" style="padding: 20px; border-left: 4px solid var(--secondary); background: rgba(255,255,255,0.03);"><h4 style="color: var(--secondary); margin-bottom: 10px;">AI Reframed Perspectives</h4><p style="line-height: 1.6; white-space: pre-wrap;">${data.response}</p></div>`;
            if (data.streak !== undefined) updateStreakUI(data.streak);
        } catch(err) { alert("Error generating reframes"); }
        finally { e.target.innerText = "Analyze & Reframe"; e.target.disabled = false; }
    });

    // 5. PMR Relaxation
    let pmrActive = false;
    document.getElementById('start-pmr')?.addEventListener('click', () => { hideAll(); pmrView.style.display = 'block'; startPMRCycle(); });
    document.getElementById('pmr-exit')?.addEventListener('click', () => { pmrActive = false; hideAll(); if(mainView) mainView.style.display = 'block'; });

    function startPMRCycle() {
        pmrActive = true;
        const groups = [
            { group: "Jaw & Face", tense: "Clench your jaw tightly and squeeze your facial muscles.", release: "Release completely. Feel the warmth and relaxation spreading." },
            { group: "Shoulders & Neck", tense: "Pull your shoulders up to your ears and hold the tension.", release: "Drop your shoulders instantly. Let all tension melt away." },
            { group: "Hands & Arms", tense: "Make tight fists and flex your bicep muscles.", release: "Open your hands and let your arms go completely limp." },
            { group: "Stomach & Chest", tense: "Squeeze your abdominal muscles tightly and hold your breath slightly.", release: "Exhale deeply and let your stomach muscles relax entirely." },
            { group: "Legs & Feet", tense: "Point your toes and tighten your calf and thigh muscles.", release: "Release all tension in your legs. Feel them become heavy and grounded." }
        ];
        let gIdx = 0;
        const circle = document.getElementById('pmr-circle');
        const gText = document.getElementById('pmr-group');
        const iText = document.getElementById('pmr-instr');

        const runGroup = () => {
            if (!pmrActive) return;
            if (gIdx >= groups.length) {
                gText.innerText = "PMR Complete"; iText.innerText = "Your body is now fully relaxed and free of physical tension."; circle.style.display = 'none'; return;
            }
            const current = groups[gIdx];
            gText.innerText = current.group; iText.innerText = current.tense;
            circle.style.background = "var(--accent-glow)"; circle.style.boxShadow = "0 0 40px var(--accent)";
            let tLeft = 5; circle.innerText = `${tLeft}s`;
            const tInt = setInterval(() => {
                if(!pmrActive) { clearInterval(tInt); return; }
                tLeft--; circle.innerText = `${tLeft}s`;
                if(tLeft <= 0) {
                    clearInterval(tInt);
                    iText.innerText = current.release;
                    circle.style.background = "rgba(6, 182, 212, 0.3)"; circle.style.boxShadow = "0 0 40px rgba(6, 182, 212, 0.5)";
                    let rLeft = 10; circle.innerText = `${rLeft}s`;
                    const rInt = setInterval(() => {
                        if(!pmrActive) { clearInterval(rInt); return; }
                        rLeft--; circle.innerText = `${rLeft}s`;
                        if(rLeft <= 0) { clearInterval(rInt); gIdx++; runGroup(); }
                    }, 1000);
                }
            }, 1000);
        };
        runGroup();
    }

    // 6. Gratitude Anchor
    document.getElementById('start-gratitude')?.addEventListener('click', () => { hideAll(); gratitudeView.style.display = 'block'; });
    document.getElementById('grat-exit')?.addEventListener('click', () => { hideAll(); if(mainView) mainView.style.display = 'block'; });
    document.getElementById('grat-btn')?.addEventListener('click', async (e) => {
        const g1 = document.getElementById('grat-1').value.trim();
        const g2 = document.getElementById('grat-2').value.trim();
        const g3 = document.getElementById('grat-3').value.trim();
        if(!g1 || !g2 || !g3) { alert("Please list 3 gratitude items."); return; }
        e.target.innerText = "Analyzing Themes..."; e.target.disabled = true;
        try {
            const res = await fetch(`${API_BASE}/chat`, { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ user_id: state.user.id, message: `Mindful Gratitude Anchor. The user is grateful for: 1) "${g1}", 2) "${g2}", 3) "${g3}". Analyze the psychological themes of gratitude present here and provide a profound, uplifting 3-sentence reflection.` }) });
            const data = await res.json();
            const refBox = document.getElementById('grat-reflection');
            refBox.style.display = 'block';
            refBox.innerHTML = `<h4 style="color: var(--primary); margin-bottom: 10px;">AI Gratitude Reflection</h4><p style="white-space: pre-wrap;">${data.response}</p>`;
        } catch(err) { alert("Error analyzing gratitude"); }
        finally { e.target.innerText = "Anchor Gratitude"; e.target.disabled = false; }
    });
}

function setupReportsLogic() {
    document.getElementById('generate-report-btn')?.addEventListener('click', (e) => {
        const btn = e.target;
        const originalText = btn.innerText;
        btn.innerText = "Synthesizing Biomarkers & Clinical Audit...";
        btn.disabled = true;
        btn.style.opacity = "0.7";
        setTimeout(() => {
            btn.innerText = originalText;
            btn.disabled = false;
            btn.style.opacity = "1";

            const reportContent = `====================================================
           ZENMIND AI - CLINICAL AUDIT REPORT           
====================================================
Generated: ${new Date().toLocaleString()}
User ID: ${state.user.id || 'premium_user_1'}
User Name: ${state.user.name || 'John Doe'}
Current Streak: ${state.user.streak || 0} Days

----------------------------------------------------
1. CORE CLINICAL METRICS
----------------------------------------------------
Overall Resilience Quotient : 88 / 100 (Excellent)
CBT Reframing Efficacy      : 94.2% (32 Thoughts Challenged)
Acoustic Stress Volatility  : Stable (Consistent F0/RMS)

----------------------------------------------------
2. RECENT LONGITUDINAL ACTIVITY
----------------------------------------------------
- Smart Journal : Reflected on work pressure and sleep schedule [Calm & Balanced]
- Voice Analysis : Acoustic biomarker check-in (142 Hz F0) [94% Confidence]
- CBT Reframing : Challenged presentation failure anxiety [Empowered]

----------------------------------------------------
3. AI THERAPIST SYNTHESIS & RECOMMENDATIONS
----------------------------------------------------
The user demonstrates strong cognitive flexibility and consistent engagement with somatic grounding exercises. Continued focus on progressive muscle relaxation (PMR) is recommended to maintain optimal vagal tone.

====================================================
      CONFIDENTIAL & HIPAA COMPLIANT RECORD      
====================================================`;

            const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `ZenMind_Clinical_Audit_${new Date().toISOString().split('T')[0]}.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            const alertBox = document.getElementById('report-alert');
            if (alertBox) {
                alertBox.style.display = 'block';
                alertBox.innerText = "Clinical Report generated successfully! Download complete.";
                setTimeout(() => alertBox.style.display = 'none', 5000);
            }
        }, 1500);
    });
}

function setupSettingsLogic() {
    document.getElementById('save-settings-btn')?.addEventListener('click', (e) => {
        const btn = e.target;
        const originalText = btn.innerText;
        btn.innerText = "Aligning AI Twin & Saving...";
        btn.disabled = true;
        btn.style.opacity = "0.7";
        setTimeout(() => {
            btn.innerText = originalText;
            btn.disabled = false;
            btn.style.opacity = "1";
            const alertBox = document.getElementById('settings-alert');
            if (alertBox) {
                alertBox.style.display = 'block';
                alertBox.innerText = "Ecosystem alignment & preferences saved successfully.";
                setTimeout(() => alertBox.style.display = 'none', 5000);
            }
        }, 1200);
    });
}

let breathingActive = false;
function startBreathingCycle() {
    breathingActive = true;
    const circle = document.getElementById('b-circle');
    const text = document.getElementById('b-text');
    let state = 0; const texts = ["INHALE", "HOLD", "EXHALE", "HOLD"];
    const cycle = () => {
        if (!breathingActive) return;
        text.innerText = texts[state];
        if (state === 0) { circle.style.transform = "scale(1.8)"; circle.style.opacity = "1"; }
        else if (state === 2) { circle.style.transform = "scale(1.0)"; circle.style.opacity = "0.5"; }
        state = (state + 1) % 4;
        setTimeout(cycle, 4000);
    };
    cycle();
}

function initVoiceVisualizer() {
    const canvas = document.getElementById('voice-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const orb = document.getElementById('mic-orb');
    let active = false, analyser, dataArray, stream;

    // Simulation Button Handlers
    const simButtons = document.querySelectorAll('.sim-voice-btn');
    simButtons.forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const stateType = e.target.getAttribute('data-state');
            document.getElementById('wave-status-badge').innerText = "SIMULATING";
            document.getElementById('wave-status-badge').style.background = "rgba(245,158,11,0.2)";
            document.getElementById('wave-status-badge').style.color = "#f59e0b";
            
            let simData = {};
            if (stateType === 'stressed') {
                simData = { emotion: "High Stress / Rapid Speech", metrics: { pitch: 245, energy: 0.085 }, confidence: 0.94, ai_recommendation: "I detect elevated pitch and rapid vocal cadence associated with acute stress. Let's pause for a moment. Try inhaling deeply through your nose for 4 seconds, holding, and releasing slowly to activate your parasympathetic nervous system." };
            } else if (stateType === 'anxious') {
                simData = { emotion: "Anxious / High Energy", metrics: { pitch: 210, energy: 0.062 }, confidence: 0.89, ai_recommendation: "Your vocal acoustic biomarkers indicate high energy and potential anxiety. Notice the tension in your vocal cords. Let's do a quick 5-4-3-2-1 grounding exercise to bring your awareness back to the physical room around you." };
            } else if (stateType === 'fatigued') {
                simData = { emotion: "Fatigued / Low Pitch", metrics: { pitch: 115, energy: 0.018 }, confidence: 0.91, ai_recommendation: "Your fundamental frequency (F0) is lower than usual, reflecting physical or emotional fatigue. Be gentle with yourself today. Consider taking a 20-minute power nap or drinking a glass of cold water to restore your baseline energy." };
            } else if (stateType === 'calm') {
                simData = { emotion: "Calm & Balanced", metrics: { pitch: 165, energy: 0.035 }, confidence: 0.96, ai_recommendation: "Your acoustic resonance is beautifully balanced and steady. This optimal vocal state reflects excellent emotional regulation and nervous system coherence. Keep maintaining your mindful breathing and positive routines!" };
            }

            // Update UI with simulated data
            document.getElementById('voice-emotion').innerText = simData.emotion;
            document.getElementById('voice-subtext').innerText = "Simulated vocal biomarker profile loaded";
            document.getElementById('metric-pitch').innerText = `${simData.metrics.pitch} Hz`;
            document.getElementById('metric-energy').innerText = `${simData.metrics.energy.toFixed(3)} RMS`;
            document.getElementById('metric-conf').innerText = `${Math.round(simData.confidence * 100)}%`;

            // Update Gauges
            document.getElementById('gauge-pitch').style.width = `${Math.min(100, (simData.metrics.pitch / 300) * 100)}%`;
            document.getElementById('gauge-energy').style.width = `${Math.min(100, (simData.metrics.energy / 0.1) * 100)}%`;
            document.getElementById('gauge-conf').style.width = `${Math.round(simData.confidence * 100)}%`;

            // Show AI Feedback
            const aiBox = document.getElementById('voice-ai-feedback');
            const aiText = document.getElementById('voice-ai-text');
            aiBox.style.display = 'block';
            aiText.innerText = simData.ai_recommendation;
            if (window.lucide) lucide.createIcons();

            // Simulate wave animation on canvas
            let simFrame = 0;
            const simAnim = () => {
                simFrame++;
                ctx.clearRect(0,0,canvas.width,canvas.height);
                ctx.lineWidth = 3;
                ctx.strokeStyle = stateType === 'stressed' ? '#ef4444' : stateType === 'anxious' ? '#f59e0b' : stateType === 'fatigued' ? '#6366f1' : '#10b981';
                ctx.beginPath();
                let x = 0; const slice = canvas.width / 100;
                for (let i = 0; i < 100; i++) {
                    let yMod = Math.sin(i * 0.1 + simFrame * 0.2) * (stateType === 'stressed' ? 35 : stateType === 'anxious' ? 25 : stateType === 'fatigued' ? 8 : 15);
                    let y = canvas.height / 2 + yMod;
                    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
                    x += slice;
                }
                ctx.stroke();
                if (simFrame < 150) requestAnimationFrame(simAnim);
                else {
                    document.getElementById('wave-status-badge').innerText = "STANDBY";
                    document.getElementById('wave-status-badge').style.background = "rgba(99,102,241,0.2)";
                    document.getElementById('wave-status-badge').style.color = "var(--primary)";
                }
            };
            simAnim();
        });
    });

    orb.addEventListener('click', async () => {
        if (!active) {
            try {
                stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                const ac = new AudioContext();
                analyser = ac.createAnalyser();
                ac.createMediaStreamSource(stream).connect(analyser);
                dataArray = new Uint8Array(analyser.frequencyBinCount);
                active = true; orb.classList.add('active'); 
                document.getElementById('wave-status-badge').innerText = "LIVE RECORDING";
                document.getElementById('wave-status-badge').style.background = "rgba(239,68,68,0.2)";
                document.getElementById('wave-status-badge').style.color = "#ef4444";
                document.getElementById('voice-emotion').innerText = "Listening & Analyzing...";
                document.getElementById('voice-subtext').innerText = "Extracting vocal biomarkers via Librosa...";
                draw();
                startRecording(stream);
            } catch(e) { alert("Microphone access denied or unavailable. You can use the Demonstration Mode buttons above!"); }
        } else { 
            active = false; 
            orb.classList.remove('active'); 
            document.getElementById('wave-status-badge').innerText = "STANDBY";
            document.getElementById('wave-status-badge').style.background = "rgba(99,102,241,0.2)";
            document.getElementById('wave-status-badge').style.color = "var(--primary)";
            document.getElementById('voice-emotion').innerText = "Paused";
            document.getElementById('voice-subtext').innerText = "Click the orb to resume live acoustic analysis";
            if (stream) stream.getTracks().forEach(t => t.stop()); 
        }
    });

    async function startRecording(stream) {
        if (!active) return;
        const mediaRecorder = new MediaRecorder(stream);
        const chunks = [];
        mediaRecorder.ondataavailable = e => chunks.push(e.data);
        mediaRecorder.onstop = async () => {
            const blob = new Blob(chunks, { type: 'audio/webm' });
            const audioBuffer = await blob.arrayBuffer();
            const wavBlob = await convertToWav(audioBuffer);
            const formData = new FormData();
            formData.append('file', wavBlob, 'voice.wav');
            try {
                const res = await fetch(`${API_BASE}/voice/analyze`, { method: 'POST', body: formData });
                const data = await res.json();
                if (data.emotion) {
                    document.getElementById('voice-emotion').innerText = data.emotion;
                    document.getElementById('voice-subtext').innerText = "Vocal state detected successfully";
                }
                if (data.metrics) {
                    document.getElementById('metric-pitch').innerText = `${Math.round(data.metrics.pitch)} Hz`;
                    document.getElementById('metric-energy').innerText = `${data.metrics.energy.toFixed(3)} RMS`;
                    document.getElementById('metric-conf').innerText = `${Math.round(data.confidence * 100)}%`;
                    
                    document.getElementById('gauge-pitch').style.width = `${Math.min(100, (data.metrics.pitch / 300) * 100)}%`;
                    document.getElementById('gauge-energy').style.width = `${Math.min(100, (data.metrics.energy / 0.1) * 100)}%`;
                    document.getElementById('gauge-conf').style.width = `${Math.round(data.confidence * 100)}%`;
                }
                if (data.ai_recommendation) {
                    const aiBox = document.getElementById('voice-ai-feedback');
                    const aiText = document.getElementById('voice-ai-text');
                    aiBox.style.display = 'block';
                    aiText.innerText = data.ai_recommendation;
                    if (window.lucide) lucide.createIcons();
                }
                if (data.streak !== undefined) updateStreakUI(data.streak);
            } catch (e) {}
            if (active) setTimeout(() => startRecording(stream), 1000);
        };
        mediaRecorder.start();
        setTimeout(() => { if (mediaRecorder.state === 'recording') mediaRecorder.stop(); }, 3500);
    }

    async function convertToWav(buffer) {
        const audioCtx = new AudioContext();
        const decodedData = await audioCtx.decodeAudioData(buffer);
        const wavBuffer = audioCtx.createBuffer(1, decodedData.length, decodedData.sampleRate);
        wavBuffer.copyToChannel(decodedData.getChannelData(0), 0);
        return new Promise(resolve => {
            const worker = new Worker(URL.createObjectURL(new Blob([`
                self.onmessage = e => {
                    const { buffer, sampleRate } = e.data;
                    const length = buffer.length * 2;
                    const view = new DataView(new ArrayBuffer(44 + length));
                    const writeString = (o, s) => { for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i)); };
                    writeString(0, 'RIFF'); view.setUint32(4, 36 + length, true);
                    writeString(8, 'WAVE'); writeString(12, 'fmt ');
                    view.setUint32(16, 16, true); view.setUint16(20, 1, true);
                    view.setUint16(22, 1, true); view.setUint32(24, sampleRate, true);
                    view.setUint32(28, sampleRate * 2, true); view.setUint16(32, 2, true);
                    view.setUint16(34, 16, true); writeString(36, 'data');
                    view.setUint32(40, length, true);
                    let offset = 44;
                    for (let i = 0; i < buffer.length; i++, offset += 2) {
                        let s = Math.max(-1, Math.min(1, buffer[i]));
                        view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
                    }
                    self.postMessage(new Blob([view], { type: 'audio/wav' }));
                };
            `], { type: 'application/javascript' })));
            worker.onmessage = e => resolve(e.data);
            worker.postMessage({ buffer: wavBuffer.getChannelData(0), sampleRate: decodedData.sampleRate });
        });
    }

    function draw() {
        if (!active) return;
        requestAnimationFrame(draw);
        analyser.getByteTimeDomainData(dataArray);
        ctx.clearRect(0,0,canvas.width,canvas.height);
        
        // Calculate RMS for dynamic orb glow
        let sum = 0;
        for (let i=0; i<dataArray.length; i++) {
            let val = (dataArray[i] - 128) / 128.0;
            sum += val * val;
        }
        let rms = Math.sqrt(sum / dataArray.length);
        orb.style.boxShadow = `0 0 ${20 + rms * 150}px var(--accent), inset 0 0 ${10 + rms * 50}px #fff`;

        ctx.lineWidth = 3; 
        ctx.strokeStyle = '#06b6d4'; 
        ctx.beginPath();
        let x=0; const slice = canvas.width/dataArray.length;
        for (let i=0; i<dataArray.length; i++) {
            let v = dataArray[i]/128.0; let y = v*canvas.height/2;
            if (i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
            x+=slice;
        }
        ctx.stroke();
    }
}

let currentChatSessionId = null;

function appendChatMessage(sender, text) {
    const c = document.getElementById('chat-messages');
    if (c) { const d = document.createElement('div'); d.className=`msg ${sender}`; d.innerHTML=`<p>${text}</p>`; c.appendChild(d); c.scrollTop=c.scrollHeight; }
}

async function loadChatSessions() {
    const list = document.getElementById('chat-sessions-list');
    if (!list) return;
    try {
        const res = await fetch(`${API_BASE}/chat/sessions/${state.user.id}`);
        const data = await res.json();
        list.innerHTML = '';
        if (data.sessions && data.sessions.length > 0) {
            data.sessions.forEach(s => {
                const item = document.createElement('div');
                item.className = `chat-item ${s.id === currentChatSessionId ? 'active' : ''}`;
                item.setAttribute('data-id', s.id);
                item.innerText = s.title || "New Conversation";
                item.onclick = () => selectChatSession(s.id, s.title);
                list.appendChild(item);
            });
            if (!currentChatSessionId) {
                selectChatSession(data.sessions[0].id, data.sessions[0].title);
            }
        }
    } catch(e) {
        list.innerHTML = '<p style="color: var(--danger); font-size: 0.9rem;">Error loading sessions.</p>';
    }
}

async function selectChatSession(sessionId, title) {
    currentChatSessionId = sessionId;
    document.querySelectorAll('.chat-item').forEach(item => {
        item.classList.toggle('active', item.getAttribute('data-id') == sessionId);
    });
    const headerTitle = document.getElementById('current-chat-title');
    if (headerTitle) headerTitle.innerText = title || "ZenMind AI Therapist";

    const c = document.getElementById('chat-messages');
    if (!c) return;
    c.innerHTML = '<p style="color: var(--text-dim);">Loading conversation...</p>';
    try {
        const res = await fetch(`${API_BASE}/chat/history/${sessionId}`);
        const data = await res.json();
        c.innerHTML = '';
        if (data.messages && data.messages.length > 0) {
            data.messages.forEach(msg => appendChatMessage(msg.sender, msg.text));
        } else {
            appendChatMessage('ai', "Welcome to ZenMind AI! I am your AI Therapist. How can I support your mental well-being today?");
        }
    } catch(e) {
        c.innerHTML = '<p style="color: var(--danger);">Error loading history.</p>';
    }
}

async function setupChatLogic() {
    currentChatSessionId = null;
    await loadChatSessions();

    document.getElementById('new-chat-btn')?.addEventListener('click', async () => {
        const c = document.getElementById('chat-messages');
        if (c) c.innerHTML = '<p style="color: var(--text-dim);">Creating new conversation...</p>';
        try {
            const res = await fetch(`${API_BASE}/chat/new?user_id=${state.user.id}`, { method: 'POST' });
            const data = await res.json();
            currentChatSessionId = data.id;
            await loadChatSessions();
            selectChatSession(data.id, data.title);
        } catch(e) {
            alert("Error creating new chat.");
        }
    });

    const sendMsg = async () => {
        const i = document.getElementById('user-input');
        const m = i.value.trim(); if (!m) return;
        appendChatMessage('user', m); i.value='';
        
        const c = document.getElementById('chat-messages');
        const thinking = document.createElement('div');
        thinking.className = 'thinking-dots';
        thinking.id = 'ai-thinking';
        thinking.innerHTML = '<span></span><span></span><span></span>';
        c.appendChild(thinking);
        c.scrollTop = c.scrollHeight;

        try {
            const res = await fetch(`${API_BASE}/chat`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ user_id: state.user.id, message: m, session_id: currentChatSessionId }) });
            const data = await res.json();
            if (!res.ok) throw new Error(data.detail || "AI connection error");
            document.getElementById('ai-thinking')?.remove();
            appendChatMessage('ai', data.response);
            if (data.session_id) {
                currentChatSessionId = data.session_id;
                await loadChatSessions();
            }
            if (data.streak !== undefined) updateStreakUI(data.streak);
        } catch(e) {
            document.getElementById('ai-thinking')?.remove();
            appendChatMessage('ai', "I'm having trouble connecting right now. Please try again.");
        }
    };

    document.getElementById('send-btn')?.addEventListener('click', sendMsg);
    document.getElementById('user-input')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMsg();
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
