/*
 * Clavis Explorer (EN) — Update News / Changelog
 * ==============================================
 * HOW TO ADD A NEW UPDATE ENTRY:
 * 1. Copy the template block below.
 * 2. Paste it at the VERY TOP of the window.CLAVIS_UPDATE_NEWS array (newest first!).
 * 3. Give it a unique "id" (e.g. '2026-12-20-short-name') — this automatically triggers
 *    the subtle "NEW" indicator & Update News banner for returning users.
 * 4. Remember to also increase CACHE_NAME in sw.js by 1 when publishing an update.
 *
 * TEMPLATE (copy & uncomment):
 * {
 *     id: '2026-12-20-short-name',
 *     date: '2026-12-20',
 *     version: 'v1.0.6',
 *     title: 'Short Headline of the Update',
 *     changes: [
 *         'First improvement or new feature.',
 *         'Second bugfix or optimization.'
 *     ]
 * },
 */

window.CLAVIS_UPDATE_NEWS = [
    {
        id: '2026-12-19-youtube-player-mode-toggle',
        date: '2026-12-19',
        version: 'v1.0.7',
        title: 'YouTube RSS Feed Widget: Privacy Mode & YouTube Account / Premium Toggle',
        changes: [
            'Added a new player mode toggle button ("🔒 Privacy" ↔ "▶ YT Account") right next to the Shorts filter in the YouTube RSS Feed Widget toolbar, synchronized with the Large View (Theater mode).',
            'In the default "🔒 Privacy" mode, the player continues to load in Privacy-Enhanced Mode via youtube-nocookie.com without setting tracking cookies beforehand.',
            'Switching to "▶ YT Account" uses the standard YouTube player (youtube.com) so your browser YouTube login and YouTube Premium subscription are recognized — ideal for watching videos ad-free with YouTube Premium. The setting is saved per widget and automatically resumes from the current playback position when toggling.'
        ]
    },
    {
        id: '2026-12-18-youtube-shuffle-autoplay-channel-id',
        date: '2026-12-18',
        version: 'v1.0.6',
        title: 'YouTube Shuffle & Autoplay + New YouTube Channel-ID Finder Widget',
        changes: [
            'Added Shuffle and Autoplay toggle buttons next to the trash icon in the YouTube RSS Feed Widget footer (and synced in the Large View / Theater player), complete with saved settings and smart playback history.',
            'Seamless video transitions via YouTube IFrame loadVideoById inside the active player so automatic next-video playback works smoothly without reloading the player — optimized for desktop and Android.',
            'Added the new standalone YouTube Channel-ID Finder widget (available via Tab menu → "Widget Templates"): paste any YouTube channel URL, @handle, or video link to look up its UC… Channel-ID, copy it to the clipboard with one click, and manage or clear your saved lookup history.'
        ]
    },
    {
        id: '2026-12-17-youtube-rss-widget',
        date: '2026-12-17',
        version: 'v1.0.5',
        title: 'New YouTube RSS Feed Widget with Built-in Player',
        changes: [
            'Added a dedicated standalone YouTube RSS Feed Widget (available via the tab menu under "Widget Templates"), keeping the existing RSS Feed Widget unchanged.',
            'Automatic RSS feed path detection for YouTube channels (@Handle, /channel/, /user/, /c/, video links, or UC ID) and playlists (playlist links or PL ID) right inside the feed manager, including drag & drop reordering and A–Z sorting.',
            'Built-in Inoreader-style YouTube player directly inside the widget (with seek bar and mouse-wheel volume control) plus a toggleable Large View (split-view with player, video description, and video list) including channel/playlist filter, sorting options, and Shorts filter.',
            'Familiar read-tracking workflow: videos can be crossed out (automatically on playback or manually via checkmark), hidden via the trash icon, and restored as unread at any time.'
        ]
    },
    {
        id: '2026-12-15-simultaneous-alarms',
        date: '2026-12-15',
        version: 'v1.0.4',
        title: 'Improved Simultaneous Alarms & Update News',
        changes: [
            'Timer, Calendar, and To-Do alarms now use multi-channel Web Audio playback so simultaneous alarms no longer interrupt or cancel each other.',
            'Improved HTML5 audio fallback and mobile background keep-alive coordination for greater reliability across desktop, Android, and iOS.',
            'Extended the Calendar alarm repeat interval to 6 seconds so the complete alarm tone plays without being cut off.',
            'Added the new Update News changelog in the main menu so changes and improvements are always easy to review.'
        ]
    },
    {
        id: '2026-11-28-release-v1-0',
        date: '2026-11-28',
        version: 'v1.0',
        title: 'Clavis Explorer RE v1.0 — Initial Release',
        changes: [
            'Customizable personal start page and installable PWA with flexible tabs, multi-column widget layouts, drag & drop, and offline support.',
            'Productivity widgets: Bookmarks, Notes, To-Do List with reminders, Calendar with appointments, Timers & Stopwatches, and Calculator.',
            'Media & information widgets: Web Radio (with local recording), TV/Video Player (HLS live streams & local videos), Slideshow, Weather, RSS News Ticker & Feeds, Wikipedia, Translator, and AI Assistant.',
            'Privacy-first design: all settings, layouts, and API keys stay locally on your device with JSON export/import backup.'
        ]
    }
];
