function esc(s) {
    return String(s == null ? "" : s)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

async function api(path, opts) {
    const res = await fetch(path, Object.assign({ headers: { "Content-Type": "application/json" } }, opts));
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ok === false) throw new Error(data.error || ("HTTP " + res.status));
    return data;
}

function showToast(msg) {
    let t = document.getElementById("toast");
    if (!t) {
        t = document.createElement("div");
        t.id = "toast";
        t.className = "toast";
        document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.display = "block";
    clearTimeout(t._h);
    t._h = setTimeout(() => { t.style.display = "none"; }, 2600);
}

function fmtTime(iso) {
    if (!iso) return "-";
    const d = new Date(iso);
    return isNaN(d) ? iso : d.toLocaleString();
}

function timeAgo(iso) {
    if (!iso) return "-";
    const d = new Date(iso).getTime();
    if (isNaN(d)) return "-";
    const s = Math.max(0, Math.floor((Date.now() - d) / 1000));
    if (s < 5) return "just now";
    if (s < 60) return s + "s ago";
    if (s < 3600) return Math.floor(s / 60) + "m ago";
    if (s < 86400) return Math.floor(s / 3600) + "h ago";
    return Math.floor(s / 86400) + "d ago";
}

const PERM_NAMES = {
    "android.permission.READ_SMS": "SMS Read",
    "android.permission.RECEIVE_SMS": "SMS Receive",
    "android.permission.SEND_SMS": "SMS Send",
    "android.permission.READ_CONTACTS": "Contacts",
    "android.permission.READ_CALL_LOG": "Call Log",
    "android.permission.READ_PHONE_STATE": "Phone State",
    "android.permission.ACCESS_FINE_LOCATION": "GPS Location",
    "android.permission.ACCESS_COARSE_LOCATION": "Coarse Location",
    "android.permission.ACCESS_BACKGROUND_LOCATION": "Background Location",
    "android.permission.CAMERA": "Camera",
    "android.permission.RECORD_AUDIO": "Microphone",
    "android.permission.VIBRATE": "Vibrate",
    "android.permission.WAKE_LOCK": "Wake Lock",
    "android.permission.INTERNET": "Internet",
    "android.permission.ACCESS_NETWORK_STATE": "Network State",
    "android.permission.ACCESS_WIFI_STATE": "WiFi State",
    "android.permission.POST_NOTIFICATIONS": "Notifications",
    "android.permission.RECEIVE_BOOT_COMPLETED": "Boot Autostart",
    "android.permission.FOREGROUND_SERVICE": "Foreground Service",
    "android.permission.QUERY_ALL_PACKAGES": "App List",
    "android.permission.WRITE_EXTERNAL_STORAGE": "Storage (legacy)",
    "android.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS": "Battery Exemption"
};

function permName(p) { return PERM_NAMES[p] || p.replace("android.permission.", ""); }

function prettyJson(obj) {
    try { return JSON.stringify(typeof obj === "string" ? JSON.parse(obj) : obj, null, 2); }
    catch (e) { return String(obj); }
}

function copyText(txt) {
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(() => showToast("Copied"));
    else showToast("Copy failed");
}
