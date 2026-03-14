let habits = [];
let selectedCategory = 'personal';
let selectedType = 'weekly';

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('btn-' + pageId).classList.add('active');
    updateUI();
}

function selectCat(cat, el) {
    selectedCategory = cat;
    document.querySelectorAll('.cat-option').forEach(opt => opt.classList.remove('active'));
    el.classList.add('active');
}

function selectType(type) {
    selectedType = type;
    document.querySelectorAll('.type-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById('type' + type.charAt(0).toUpperCase() + type.slice(1)).classList.add('active');
}

function toggleDarkMode() {
    const isDark = document.getElementById('themeToggle').checked;
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    document.getElementById('modeText').innerText = isDark ? "Dark Mode" : "Light Mode";
}

function createNewHabit() {
    const name = document.getElementById('habitInput').value;
    if (!name) return alert("Please enter a habit name!");

    habits.push({ id: Date.now(), name, cat: selectedCategory, type: selectedType, completions: [] });
    updateUI();
    document.getElementById('habitInput').value = "";
    alert("New Habit Launched! 🚀");
}

function toggleCheck(habitId, day, el) {
    const habit = habits.find(h => h.id === habitId);
    el.classList.toggle('active');
    if (el.classList.contains('active')) habit.completions.push(day);
    else habit.completions = habit.completions.filter(d => d !== day);
    updateStats();
}

function updateUI() {
    const weekly = document.getElementById('weeklyContainer');
    const monthly = document.getElementById('monthlyContainer');
    
    // Always show titles even when empty
    weekly.innerHTML = "<h2>Weekly Goals</h2>";
    monthly.innerHTML = "<h2>Monthly Goals</h2>";

    if (habits.length === 0) {
        const hint = "<p style='opacity:0.5; margin-top:20px;'>No habits added yet. Go to Dashboard to start!</p>";
        weekly.innerHTML += hint;
        monthly.innerHTML += hint;
    }

    habits.forEach(h => {
        const div = document.createElement('div');
        div.className = "glass habit-row";
        
        if (h.type === 'weekly') {
            let table = `<table><thead><tr><th>${h.name}</th><th>M</th><th>T</th><th>W</th><th>T</th><th>F</th><th>S</th><th>S</th></tr></thead><tbody><tr><td>Status</td>`;
            for(let i=1; i<=7; i++) {
                const active = h.completions.includes(i) ? 'active' : '';
                table += `<td><div class="day-box ${active}" onclick="toggleCheck(${h.id}, ${i}, this)"></div></td>`;
            }
            table += `</tr></tbody></table>`;
            div.innerHTML = table;
            weekly.appendChild(div);
        } else {
            let grid = `<div style="margin-bottom:15px"><strong>${h.name}</strong></div><div style="display:grid; grid-template-columns: repeat(10, 1fr); gap:10px;">`;
            for(let i=1; i<=30; i++) {
                const active = h.completions.includes(i) ? 'active' : '';
                grid += `<div class="day-box ${active}" onclick="toggleCheck(${h.id}, ${i}, this)" style="width:30px; height:30px; font-size:10px; display:flex; align-items:center; justify-content:center">${i}</div>`;
            }
            grid += `</div>`;
            div.innerHTML = grid;
            monthly.appendChild(div);
        }
    });
    updateStats();
}

function updateStats() {
    ['personal', 'academic', 'health', 'rest'].forEach(c => {
        const catHabits = habits.filter(h => h.cat === c);
        const total = catHabits.reduce((acc, h) => acc + (h.type === 'weekly' ? 7 : 30), 0);
        const done = catHabits.reduce((acc, h) => acc + h.completions.length, 0);
        const pct = total > 0 ? Math.round((done / total) * 100) : 0;
        document.getElementById(`bar-${c}`).style.width = pct + "%";
        document.getElementById(`txt-${c}`).innerText = pct + "%";
    });
}

function sendComplaint() {
    const text = document.getElementById('complaintInput').value;
    if(!text) return alert("Please enter your feedback.");
    alert("FocusFlow Support: Message received!");
    document.getElementById('complaintInput').value = "";
}

// Initialize on load
window.onload = updateUI;