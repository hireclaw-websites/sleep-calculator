/**
 * SleepCalc - Sleep Calculator Logic
 * Calculates optimal sleep times based on 90-minute sleep cycles
 * Accounts for 15 minutes to fall asleep
 */

const CYCLE_DURATION = 90; // minutes
const FALL_ASLEEP_TIME = 15; // minutes

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Set default bed time to current time
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    document.getElementById('bedTime').value = `${hours}:${minutes}`;
});

/**
 * Calculate bedtimes based on desired wake time
 */
function calculateBedtime() {
    const wakeTimeInput = document.getElementById('wakeTime').value;
    
    if (!wakeTimeInput) {
        alert('Please enter a wake-up time');
        return;
    }
    
    const [hours, minutes] = wakeTimeInput.split(':').map(Number);
    const wakeTime = new Date();
    wakeTime.setHours(hours, minutes, 0, 0);
    
    // If wake time is earlier than now, assume it's tomorrow
    const now = new Date();
    if (wakeTime < now) {
        wakeTime.setDate(wakeTime.getDate() + 1);
    }
    
    // Calculate bedtimes (subtract sleep cycles + fall asleep time)
    const bedtimes = [];
    const cycles = [6, 5, 4, 3]; // 9, 7.5, 6, 4.5 hours of sleep
    
    cycles.forEach(cycleCount => {
        const totalMinutes = (cycleCount * CYCLE_DURATION) + FALL_ASLEEP_TIME;
        const bedtime = new Date(wakeTime.getTime() - (totalMinutes * 60 * 1000));
        
        bedtimes.push({
            time: formatTime(bedtime),
            cycles: cycleCount,
            hours: (cycleCount * CYCLE_DURATION) / 60,
            recommended: cycleCount === 5 // 7.5 hours is typically recommended
        });
    });
    
    displayBedtimeResults(bedtimes);
}

/**
 * Calculate wake times based on bedtime
 */
function calculateWakeTime() {
    const bedTimeInput = document.getElementById('bedTime').value;
    
    if (!bedTimeInput) {
        alert('Please enter a bedtime');
        return;
    }
    
    const [hours, minutes] = bedTimeInput.split(':').map(Number);
    const bedTime = new Date();
    bedTime.setHours(hours, minutes, 0, 0);
    
    // If bedtime is earlier than now, assume it's for tonight
    const now = new Date();
    if (bedTime < now && bedTime.getHours() < 12) {
        bedTime.setDate(bedTime.getDate() + 1);
    }
    
    // Add fall asleep time
    const sleepStartTime = new Date(bedTime.getTime() + (FALL_ASLEEP_TIME * 60 * 1000));
    
    // Calculate wake times (add sleep cycles)
    const wakeTimes = [];
    const cycles = [3, 4, 5, 6]; // 4.5, 6, 7.5, 9 hours of sleep
    
    cycles.forEach(cycleCount => {
        const totalMinutes = cycleCount * CYCLE_DURATION;
        const wakeTime = new Date(sleepStartTime.getTime() + (totalMinutes * 60 * 1000));
        
        wakeTimes.push({
            time: formatTime(wakeTime),
            cycles: cycleCount,
            hours: totalMinutes / 60,
            recommended: cycleCount === 5 // 7.5 hours is typically recommended
        });
    });
    
    displayWakeResults(wakeTimes);
}

/**
 * Format time for display
 */
function formatTime(date) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
}

/**
 * Display bedtime calculation results
 */
function displayBedtimeResults(bedtimes) {
    const resultsDiv = document.getElementById('bedtimeResults');
    const listDiv = document.getElementById('bedtimeList');
    
    listDiv.innerHTML = '';
    
    bedtimes.forEach(item => {
        const timeItem = document.createElement('div');
        timeItem.className = `time-item ${item.recommended ? 'recommended' : ''}`;
        
        const label = item.recommended ? '<span class="label">Recommended</span>' : '';
        
        timeItem.innerHTML = `
            <span class="time">${item.time} ${label}</span>
            <span class="cycles">${item.cycles} cycles · ${item.hours} hrs</span>
        `;
        
        listDiv.appendChild(timeItem);
    });
    
    resultsDiv.classList.remove('hidden');
    
    // Smooth scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * Display wake time calculation results
 */
function displayWakeResults(wakeTimes) {
    const resultsDiv = document.getElementById('wakeResults');
    const listDiv = document.getElementById('wakeList');
    
    listDiv.innerHTML = '';
    
    wakeTimes.forEach(item => {
        const timeItem = document.createElement('div');
        timeItem.className = `time-item ${item.recommended ? 'recommended' : ''}`;
        
        const label = item.recommended ? '<span class="label">Recommended</span>' : '';
        
        timeItem.innerHTML = `
            <span class="time">${item.time} ${label}</span>
            <span class="cycles">${item.cycles} cycles · ${item.hours} hrs</span>
        `;
        
        listDiv.appendChild(timeItem);
    });
    
    resultsDiv.classList.remove('hidden');
    
    // Smooth scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Allow Enter key to trigger calculations
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('wakeTime').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') calculateBedtime();
    });
    
    document.getElementById('bedTime').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') calculateWakeTime();
    });
});
