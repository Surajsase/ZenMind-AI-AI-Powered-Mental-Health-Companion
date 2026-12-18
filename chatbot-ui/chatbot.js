// State management
let sessionId = "session_" + Math.random().toString(36).substr(2, 9);
let moodChart = null;

// DOM Elements
const chatWindow = document.getElementById('chat-window');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const themeToggle = document.getElementById('theme-toggle');
const voiceBtn = document.getElementById('voice-btn');
const personalitySelect = document.getElementById('personality-select');
const anonToggle = document.getElementById('anon-toggle');
const sentimentIndicator = document.getElementById('sentiment-indicator');
const breathCircle = document.getElementById('breath-circle');
const breathText = document.getElementById('breath-text');
const startBreathBtn = document.getElementById('start-breath');
const phqBtn = document.getElementById('phq-btn');
const phqModal = document.getElementById('phq-modal');

// --- Core Chat Logic ---
async function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;

    appendMessage('user', text);
    userInput.value = '';

    try {
        const response = await fetch('http://127.0.0.1:8000/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                session_id: sessionId,
                query: text,
                personality: personalitySelect.value,
                anonymous_mode: anonToggle.checked
            })
        });

        const data = await response.json();
        appendMessage('bot', data.response);
        updateSentiment(data.sentiment);
        updateMoodTracker();
    } catch (error) {
        appendMessage('bot', "I'm having trouble connecting to my server. Please make sure it's running.");
    }
}

function appendMessage(sender, text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}-message`;
    msgDiv.innerText = text;
    chatWindow.appendChild(msgDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

function updateSentiment(sentiment) {
    sentimentIndicator.innerText = sentiment;
    const colors = {
        'Positive': '#22c55e',
        'Negative': '#ef4444',
        'Neutral': '#94a3b8',
        'Crisis': '#7f1d1d'
    };
    sentimentIndicator.style.background = colors[sentiment] || '#f1f5f9';
    sentimentIndicator.style.color = 'white';
}

// --- Mood Tracker (Chart.js) ---
async function updateMoodTracker() {
    if (anonToggle.checked) return;

    try {
        const response = await fetch(`http://127.0.0.1:8000/mood-logs/${sessionId}`);
        const logs = await response.json();
        
        const labels = logs.map(l => new Date(l.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}));
        const dataPoints = logs.map(l => {
            if (l.sentiment === 'Positive') return 1;
            if (l.sentiment === 'Negative') return -1;
            return 0;
        });

        if (moodChart) moodChart.destroy();
        
        const ctx = document.getElementById('moodChart').getContext('2d');
        moodChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Mood Trend',
                    data: dataPoints,
                    borderColor: '#6366f1',
                    tension: 0.4,
                    fill: true,
                    backgroundColor: 'rgba(99, 102, 241, 0.1)'
                }]
            },
            options: {
                scales: { 
                    y: { min: -1.5, max: 1.5, display: false },
                    x: { display: false }
                },
                plugins: { legend: { display: false } }
            }
        });
    } catch (e) { console.error("Mood tracker error:", e); }
}

// --- Theme Toggle ---
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const icon = themeToggle.querySelector('i');
    icon.className = document.body.classList.contains('dark-mode') ? 'fas fa-sun' : 'fas fa-moon';
});

// --- Voice to Text ---
if ('webkitSpeechRecognition' in window) {
    const recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => voiceBtn.style.color = '#ef4444';
    recognition.onend = () => voiceBtn.style.color = '';
    recognition.onresult = (event) => {
        userInput.value = event.results[0][0].transcript;
        sendMessage();
    };

    voiceBtn.addEventListener('click', () => recognition.start());
} else {
    voiceBtn.style.display = 'none';
}

// --- Breathing Exercise ---
let breathing = false;
startBreathBtn.addEventListener('click', () => {
    breathing = !breathing;
    startBreathBtn.innerText = breathing ? "Stop" : "Start Exercise";
    if (breathing) runBreathingCycle();
});

function runBreathingCycle() {
    if (!breathing) return;
    
    breathCircle.classList.add('expand');
    breathText.innerText = "Breathe in...";
    
    setTimeout(() => {
        if (!breathing) return;
        breathText.innerText = "Hold...";
        setTimeout(() => {
            if (!breathing) return;
            breathCircle.classList.remove('expand');
            breathText.innerText = "Breathe out...";
            setTimeout(() => {
                if (breathing) runBreathingCycle();
            }, 4000);
        }, 2000);
    }, 4000);
}

// --- PHQ-9 Modal ---
const phqQuestions = [
    "Little interest or pleasure in doing things",
    "Feeling down, depressed, or hopeless",
    "Trouble falling or staying asleep, or sleeping too much",
    "Feeling tired or having little energy",
    "Poor appetite or overeating",
    "Feeling bad about yourself — or that you are a failure",
    "Trouble concentrating on things, such as reading the newspaper",
    "Moving or speaking so slowly that other people could have noticed",
    "Thoughts that you would be better off dead, or of hurting yourself"
];

phqBtn.addEventListener('click', () => {
    const container = document.getElementById('phq-questions');
    container.innerHTML = phqQuestions.map((q, i) => `
        <div style="margin-bottom: 15px;">
            <p>${i+1}. ${q}</p>
            <select id="phq-${i}" style="width: 100%;">
                <option value="0">Not at all</option>
                <option value="1">Several days</option>
                <option value="2">More than half the days</option>
                <option value="3">Nearly every day</option>
            </select>
        </div>
    `).join('');
    phqModal.style.display = 'flex';
});

document.getElementById('submit-phq').addEventListener('click', () => {
    let score = 0;
    phqQuestions.forEach((_, i) => score += parseInt(document.getElementById(`phq-${i}`).value));
    
    let result = "";
    if (score < 5) result = "Minimal depression";
    else if (score < 10) result = "Mild depression";
    else if (score < 15) result = "Moderate depression";
    else if (score < 20) result = "Moderately severe depression";
    else result = "Severe depression";

    phqModal.style.display = 'none';
    appendMessage('bot', `Your PHQ-9 score is ${score} (${result}). Remember, this is a screening tool, not a diagnosis. Please speak with a professional if you're concerned.`);
});

document.getElementById('close-phq').addEventListener('click', () => phqModal.style.display = 'none');

// --- Crisis Button ---
document.getElementById('crisis-btn').addEventListener('click', () => {
    appendMessage('bot', "Emergency Support Resources: \n\nIndia: 9152987821 (iCall)\nUSA: 988 (Suicide & Crisis Lifeline)\nUK: 116 123 (Samaritans)");
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
});

// Event Listeners
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });

// Initialize
updateMoodTracker();