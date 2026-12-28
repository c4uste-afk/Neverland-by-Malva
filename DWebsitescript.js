
/* -------------------------------------------------------------
   WORK SESSION AUTOMATION / IDLE DETECTOR / REMINDER SYSTEM
   Tracks coding activity and gently reminds to get back to work
   or take a break after sustained effort.
   ------------------------------------------------------------- */

// ----- Configuration -------------------------------------------------
const IDLE_TIMEOUT_MIN = 55;      // how long no activity → session "done"
const COMMIT_MARKER_AGE_MAX_MIN = 5; // only remind if last commit >5min old

// ----- State ---------------------------------------------------------
let idleCount = 0;
let lastActivity = Date.now();
let reminderTimeout = null;

// ----- Listen for mouse / keyboard activity -------------------------
const activityEvents = [
    'mousemove', 'keydown', 'keypress', 'scroll', 'click',
    'touchmove', 'touchstart'
];

function resetIdleCounter() {
    idleCount = 0;
    lastActivity = Date.now();
    clearTimeout(reminderTimeout);
    reminderTimeout = null;
}

activityEvents.forEach(ev => window.addEventListener(ev, resetIdleCounter));

// ----- Detect idle --------------------------------------------------
function idleTimer() {
    const now = Date.now();
    const elapsedMin = (now - lastActivity) / 60_000;

    if (elapsedMin >= IDLE_TIMEOUT_MIN) {
        checkAndRemind();
    } else {
        idleCount = Math.floor(elapsedMin);
    }
}

// run every ~30s
setInterval(idleTimer, 30_000);

// ----- Read the git commit marker -----------------------------------
async function readCommitMarker() {
    // Try File System Access API first
    try {
        const handle = await window.showOpenFilePicker({
            types: [{ description: 'Text file', accept: { 'text/plain': ['.txt'] } }],
            multiple: false,
        });
        const file = await handle[0].getFile();
        const text = await file.text();
        return text.trim(); // e.g. "a1b2c3d 2026-01-07T12:34:56Z"
    } catch (e) {
        // Fallback: try fetching from root (if served by local static server)
        try {
            const resp = await fetch('/.lastcommit.txt', { cache: 'no-store' });
            if (resp.ok) {
                const text = await resp.text();
                return text.trim();
            }
        } catch (e2) {
            // APIs not available
        }
        return null;
    }
}

// ----- Core: decide whether to show reminder -----------------------
async function checkAndRemind() {
    const markerText = await readCommitMarker();
    if (!markerText) {
        // No marker yet – show generic reminder after idle
        showReminder('Time to get to work! 🎨');
        return;
    }

    // Parse marker: "sha timestamp"
    const parts = markerText.split(' ');
    if (parts.length < 2) {
        showReminder('Time to get to work! 🎨');
        return;
    }

    const commitTS = parts[1];
    const commitDate = new Date(commitTS).getTime();
    const now = Date.now();
    const ageMin = (now - commitDate) / 60_000;

    // If commit is newer than grace period, wait longer before reminding
    if (ageMin <= COMMIT_MARKER_AGE_MAX_MIN) {
        // Still within grace period – schedule another check later
        reminderTimeout = setTimeout(checkAndRemind, 60_000);
        return;
    }

    // Commit old enough → show reminder
    showReminder('Back to work! 🚀');
}

// ----- Show the toast/notification ---------------------------------
function showReminder(message) {
    // Avoid duplicate toasts
    if (document.getElementById('work-reminder-toast')) return;

    const toast = document.createElement('div');
    toast.id = 'work-reminder-toast';
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: var(--burgundy);
        color: var(--text-light);
        padding: 1.5rem 2rem;
        border-radius: var(--radius-sm);
        box-shadow: 0 6px 20px rgba(45,0,75,0.15);
        z-index: 9999;
        font-family: var(--font-caps);
        font-size: 0.85rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        animation: slideIn 0.3s ease;
        border: 2px solid var(--gold);
    `;

    toast.textContent = message;
    document.body.appendChild(toast);

    // Auto-remove after 8s, or on click
    const cleanup = () => {
        toast.remove();
    };
    setTimeout(cleanup, 8_000);
    toast.addEventListener('click', cleanup);

    // Add keyframes if not already present
    if (!document.getElementById('slide-in-style')) {
        const style = document.createElement('style');
        style.id = 'slide-in-style';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to   { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
}

// ----- Initial check on load ----------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    // Run initial check after a short delay to let activity events fire
    setTimeout(checkAndRemind, 10_000);
});

// ================================================================
// COMPREHENSIVE WORK SESSION AUTOMATION / IDLE DETECTOR / REMINDER
// Tracks coding activity, checks git commit markers, and gently
// reminds the user to "get to work" or "take a break" after
// sustained periods of focused effort.
// ================================================================

// ----- Configuration -------------------------------------------------
const IDLE_TIMEOUT_MIN = 55;      // how long no activity → session "done"
const COMMIT_MARKER_AGE_MAX_MIN = 5; // only remind if last commit >5min old

// ----- State ---------------------------------------------------------
let idleCount = 0;
let lastActivity = Date.now();
let reminderTimeout = null;

// ----- Listen for mouse / keyboard activity -------------------------
const activityEvents = [
    'mousemove', 'keydown', 'keypress', 'scroll', 'click',
    'touchmove', 'touchstart'
];

function resetIdleCounter() {
    idleCount = 0;
    lastActivity = Date.now();
    clearTimeout(reminderTimeout);
    reminderTimeout = null;
}

activityEvents.forEach(ev => window.addEventListener(ev, resetIdleCounter));

// ----- Detect idle --------------------------------------------------
function idleTimer() {
    const now = Date.now();
    const elapsedMin = (now - lastActivity) / 60_000;

    if (elapsedMin >= IDLE_TIMEOUT_MIN) {
        checkAndRemind();
    } else {
        idleCount = Math.floor(elapsedMin);
    }
}

// run every ~30s
setInterval(idleTimer, 30_000);

// ----- Read the git commit marker (File System Access or fetch) -----
async function readCommitMarker() {
    // Try File System Access API first
    try {
        const handle = await window.showOpenFilePicker({
            types: [{ description: 'Text file', accept: { 'text/plain': ['.txt'] } }],
            multiple: false,
        });
        const file = await handle[0].getFile();
        const text = await file.text();
        return text.trim(); // e.g. "a1b2c3d 2026-01-07T12:34:56Z"
    } catch (e) {
        // Fallback: try fetching from root (if served by local static server)
        try {
            const resp = await fetch('/.lastcommit.txt', { cache: 'no-store' });
            if (resp.ok) {
                const text = await resp.text();
                return text.trim();
            }
        } catch (e2) {
            // APIs not available
        }
    }
    return null;
}

// ----- Core: decide whether to show reminder -----------------------
async function checkAndRemind() {
    const markerText = await readCommitMarker();
    if (!markerText) {
        // No marker yet – show generic reminder after idle
        showReminder('Time to get to work! 🎨');
        return;
    }

    // Parse marker: "sha timestamp"
    const parts = markerText.split(' ');
    if (parts.length < 2) {
        showReminder('Time to get to work! 🎨');
        return;
    }

    const commitTS = parts[1];
    const commitDate = new Date(commitTS).getTime();
    const now = Date.now();
    const ageMin = (now - commitDate) / 60_000;

    // If commit is newer than grace period, wait longer before reminding
    if (ageMin <= COMMIT_MARKER_AGE_MAX_MIN) {
        // Too recent – schedule another check in 60s
        reminderTimeout = setTimeout(checkAndRemind, 60_000);
        return;
    }

    // Commit old enough → show reminder
    showReminder('Back to work! 🚀');
}

// ----- Show the toast/notification ---------------------------------
function showReminder(message) {
    // Avoid duplicate toasts
    if (document.getElementById('work-reminder-toast')) return;

    const toast = document.createElement('div');
    toast.id = 'work-reminder-toast';
    toast.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: var(--burgundy);
        color: var(--text-light);
        padding: 1.5rem 2rem;
        border-radius: var(--radius-sm);
        box-shadow: 0 6px 20px rgba(45,0,75,0.15);
        z-index: 9999;
        font-family: var(--font-caps);
        font-size: 0.85rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        animation: slideIn 0.3s ease;
        border: 2px solid var(--gold);
    `;

    // Optional desktop notification (if permission granted)
    let notify = null;
    if (Notification.permission === 'granted') {
        notify = new Notification('Get back to work', { body: message });
    } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(perm => {
            if (perm === 'granted') {
                notify = new Notification('Get back to work', { body: message });
            }
        });
    }

    toast.textContent = message;
    document.body.appendChild(toast);

    // Auto-remove after 8s, or on click
    const cleanup = () => {
        toast.remove();
        if (notify) notify.close();
    };
    setTimeout(cleanup, 8_000);
    toast.addEventListener('click', cleanup);

    // Add keyframes if not already present
    if (!document.getElementById('slide-in-style')) {
        const style = document.createElement('style');
        style.id = 'slide-in-style';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to   { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
}

// ----- Initial check on load ----------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    // Run initial check after a short delay to let activity events fire
    setTimeout(checkAndRemind, 10_000);
});
