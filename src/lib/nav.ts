// the four places in the app, with their Khmer names
export const PLACES = [
    { to: '/dashboard',    en: 'Dashboard',    km: 'ផ្ទាំងគ្រប់គ្រង',        desc: 'Your recent scans and how they went.' },
    { to: '/id-card',      en: 'ID card',      km: 'អត្តសញ្ញាណប័ណ្ណ',      desc: 'Read the text and fields from a Khmer ID card photo.' },
    { to: '/passport',     en: 'Passport',     km: 'លិខិតឆ្លងដែន',          desc: 'Read the data page of a passport.' },
    { to: '/face-compare', en: 'Face compare', km: 'ប្រៀបធៀបមុខ',           desc: 'Check that an ID photo and a selfie show the same person.' },
] as const;
export const TOOLS = PLACES.slice(1);
