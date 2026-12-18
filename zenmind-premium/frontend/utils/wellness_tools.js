export function initBreathing(container) {
    container.innerHTML = `
        <div class="breathing-overlay">
            <div class="breathing-circle" id="breath-circle"></div>
            <h2 id="breath-text">Get Ready...</h2>
            <button class="btn-primary" onclick="window.location.reload()">Exit Session</button>
        </div>
    `;
    
    let state = 0; // 0: Inhale, 1: Hold, 2: Exhale, 3: Hold
    const texts = ["Inhale...", "Hold...", "Exhale...", "Hold..."];
    const circle = document.getElementById('breath-circle');
    const textEl = document.getElementById('breath-text');
    
    function cycle() {
        textEl.innerText = texts[state];
        if (state === 0) circle.style.transform = "scale(1.5)";
        if (state === 2) circle.style.transform = "scale(1.0)";
        
        state = (state + 1) % 4;
        setTimeout(cycle, 4000);
    }
    
    cycle();
}
