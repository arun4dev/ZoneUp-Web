WebFont.load({
    google: {
        families: [
            "Lora:regular",
            "Geist:regular,500",
            "Source Serif 4:regular",
        ],
    },
});

!(function (o, c) {
    var n = c.documentElement,
        t = " w-mod-";
    (n.className += t + "js"),
        ("ontouchstart" in o ||
            (o.DocumentTouch && c instanceof DocumentTouch)) &&
        (n.className += t + "touch");
})(window, document);

(function () {
    const RESPECT_HASH = true; // keep true so #anchors still work

    // Run exactly once per page lifecycle
    if (window.__forceTopOnLoadRan) return;
    window.__forceTopOnLoadRan = true;

    try {
        history.scrollRestoration = "manual";
    } catch { }

    // If you want to ignore hash and ALWAYS top, set RESPECT_HASH = false
    if (RESPECT_HASH && location.hash) return;

    // Force top immediately, using native scroll (avoid Lenis side effects)
    window.scrollTo(0, 0);

    // Optional: if Lenis exists, sync it to 0 ONCE (not repeatedly)
    // This prevents Lenis from thinking you're somewhere else.
    requestAnimationFrame(() => {
        if (window.lenis && typeof window.lenis.scrollTo === "function") {
            window.lenis.scrollTo(0, { immediate: true, force: true });
        }
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
})();


document.addEventListener("DOMContentLoaded", function () {
    const button = document.getElementById("appDownloadBtn");

    const playStoreLink =
        "https://play.google.com/store/apps/details?id=com.zoneup12345.zoneup";

    const appStoreLink =
        "https://apps.apple.com/app/idXXXXXXXXX"; // Replace with your real iOS App ID

    const userAgent = navigator.userAgent || navigator.vendor || window.opera;

    if (/android/i.test(userAgent)) {
        button.href = playStoreLink;
    } else if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
        button.href = appStoreLink;
    } else {
        // fallback for desktop
        button.href = playStoreLink;
    }
});