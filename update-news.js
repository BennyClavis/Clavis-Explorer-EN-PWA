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
 *     version: 'v1.0.5',
 *     title: 'Short Headline of the Update',
 *     changes: [
 *         'First improvement or new feature.',
 *         'Second bugfix or optimization.'
 *     ]
 * },
 */

window.CLAVIS_UPDATE_NEWS = [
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
