// the four places in the app, with their Khmer names
export const PLACES = [
    { to: '/dashboard',    en: 'Dashboard',    km: 'ផ្ទាំងគ្រប់គ្រង',        desc: 'Your recent scans and how they went.', descKm: 'ការស្កេនថ្មីៗរបស់អ្នក និងលទ្ធផល។' },
    { to: '/id-card',      en: 'ID card',      km: 'អត្តសញ្ញាណប័ណ្ណ',      desc: 'Read the text and fields from a Khmer ID card photo.', descKm: 'អានអត្ថបទ និងព័ត៌មានពីរូបថតអត្តសញ្ញាណប័ណ្ណខ្មែរ។' },
    { to: '/passport',     en: 'Passport',     km: 'លិខិតឆ្លងដែន',          desc: 'Read the data page of a passport.', descKm: 'អានទិន្នន័យលើទំព័រព័ត៌មាននៃលិខិតឆ្លងដែន។' },
    { to: '/face-compare', en: 'Face compare', km: 'ប្រៀបធៀបមុខ',           desc: 'Check that an ID photo and a selfie show the same person.', descKm: 'ពិនិត្យថារូបថតលើប័ណ្ណ និងរូបសែលហ្វីជាមនុស្សតែមួយឬអត់។' },
] as const;
export const TOOLS = PLACES.slice(1);