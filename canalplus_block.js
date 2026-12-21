function get_url() {
    return window.location.hostname.toLowerCase();
}

function queryDeep(selector, root = document) {
    const found = root.querySelector(selector);
    if (found) { return found; }

    for (const el of root.querySelectorAll('*')) {
        if (el.shadowRoot) {
            const foundInShadow = queryDeep(selector, el.shadowRoot);
            if (foundInShadow) { return foundInShadow; }
        }
    }

    return null;
}

function is_visible(el) {
    if (!el) { return false; }
    return el.childElementCount > 0;
}

function get_pub() {
    const base_url = get_url();

    if (base_url.includes("canalplus.com")) {
        return queryDeep('[data-testid="webAdControls"]') != null;
    } else if (base_url.includes("youtube.com")) {
        return queryDeep('.ytp-ad-player-overlay-layout__ad-info-container') != null || queryDeep('[id^="skip-button:"]') != null || queryDeep('.ytp-ad-skip-button-modern.ytp-button.ytp-ad-skip-button-icon-delhi') != null;
    } else if (base_url.includes("disneyplus.com")) {
        return queryDeep('[data-qa="ad-badge-overlay.container"]') != null;
    }

    return false;
}

function play_video(video) {
    const base_url = get_url();
    if (base_url.includes("youtube.com")) {
        const play_button = queryDeep('.ytp-large-play-button.ytp-button');
        if (play_button != null) {
            play_button.click();
        }
    } else {
        video.play();
    }
}

function get_video() {
    const base_url = get_url();
    if (base_url.includes("disneyplus.com")) {
        return queryDeep('video[id^="hivePlayer"].hive-video');
    }

    return queryDeep("video");
}

function get_plage_disneyplus() {
    const video = get_video();
    if (!video || video.seekable.length === 0) { return null; }

    const start = video.seekable.start(0);
    const end = video.seekable.end(0);
    return { start, end };
}

function get_duration(video) {
    const base_url = get_url();
    if (base_url.includes("disneyplus.com")) {
        const plage = get_plage_disneyplus();
        if (plage == null) { return 0; }
        return plage.end;
    }

    return video.duration;
}

function is_valid_video(video) {
    if (video == null) { return false; }

    const base_url = get_url();
    if (base_url.includes("disneyplus.com")) {
        const plage = get_plage_disneyplus();
        if (plage == null) { return false; }
        return plage.start >= 0 && plage.end > 0;
    }

    const duration = get_duration(video);
    return Number.isFinite(duration) && duration > 0;
}

let cooldown = false;
function set_video_time(video, time) {
    if (cooldown) { return; }
    cooldown = true; setTimeout(() => { cooldown = false; }, 100);

    video.currentTime = time;
    play_video(video);
    console.log("Bypass pub");
}

function click_element(el) {
    if (el == null) { return; }
    const r = el.getBoundingClientRect();
    const o = { bubbles: true, cancelable: true, view: window, button: 0,
                clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 };
    ["pointerdown", "mousedown", "pointerup", "mouseup", "click"].forEach(t =>
        el.dispatchEvent(t.startsWith("pointer") ? new PointerEvent(t, o) : new MouseEvent(t, o)));
}

function bypass_pub() {
    const video = get_video();
    if (is_valid_video(video)) {
        video.currentTime = get_duration(video) - 0.1;
        video.play()?.catch(() => {});
        console.log("Bypass pub");
    }

    const skipYoutube = queryDeep('[id^="skip-button:"]')
        ?? queryDeep('.ytp-ad-skip-button-modern.ytp-button.ytp-ad-skip-button-icon-delhi');
    if (skipYoutube != null && is_visible(skipYoutube)) {
        skipYoutube.click();
        console.log("[YouTube] Skip pub");
    }
}

let lastSeek = 0;
function tick() {
    if (!get_pub()) { return; }

    const video = get_video();
    if (!is_valid_video(video)) { return; }
    if (video.currentTime >= get_duration(video) - 0.5) { return; }

    const now = Date.now();
    if (now - lastSeek < 350) { return; }
    lastSeek = now;

    bypass_pub();
}

setInterval(tick, 250);

console.log("No PUB extension loaded by Vitroze.");