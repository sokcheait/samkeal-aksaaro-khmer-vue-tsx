import { ref } from 'vue';

export const LANGS = [
    { id: 'km', label: 'ខ្មែរ', flag: 'kh' },
    { id: 'en', label: 'English', flag: 'us' },
] as const;
export type LangId = (typeof LANGS)[number]['id'];

const en = {
    'nav.tools': 'Tools', 'nav.api': 'API', 'nav.start': 'Start',
    'nav.signIn': 'Sign in', 'nav.signUp': 'Create account',
    'menu.dashboard': 'Dashboard', 'menu.signOut': 'Sign out', 'menu.account': 'Account menu',
    'shell.footer': 'The first request after a pause can take longer while the models load.',

    'status.checking': 'Checking the server', 'status.ok': 'Server is online', 'status.down': 'Server is not reachable',
    'hero.text': 'Read Khmer ID cards and passports from a photo. You get the text, the card fields, and the box where each line was found.',
    'hero.cta': 'Create an account', 'hero.api': 'See the API',

    'stat.tools': 'Document tools', 'stat.langs': 'Languages: Khmer and Latin', 'stat.json': 'Text, fields and boxes',

    'tools.kicker': 'What it reads', 'tools.title': 'Built for identity documents',
    'api.kicker': 'Reference', 'api.title': 'Try the API',
    'api.id': 'ID card', 'api.passport': 'Passport', 'api.face': 'Face compare', 'api.health': 'Health',
    'api.copy': 'Copy', 'api.copied': 'Copied',

    'steps.kicker': 'Quick start', 'steps.title': 'Three steps',
    'steps.1.t': 'Create an account', 'steps.1.d': 'Sign up with your name and email.',
    'steps.2.t': 'Sign in', 'steps.2.d': 'The API returns a short-lived access token.',
    'steps.3.t': 'Send the image', 'steps.3.d': 'Post the photo with the token in the header.',

    'cta.title': 'Ready to read your first card?', 'cta.text': 'Create an account and get your access token in a minute.',

    'nav.features': 'Features', 'nav.faq': 'FAQ', 'nav.menu': 'Menu',
    'feat.kicker': 'Features', 'feat.title': 'Everything you need to read a document',
    'feat.1.t': 'Made for Khmer script', 'feat.1.d': 'Khmer text is read well, with Latin text read alongside it.',
    'feat.2.t': 'A box for every line', 'feat.2.d': 'Each line comes with its position on the image.',
    'feat.3.t': 'Card fields as JSON', 'feat.3.d': 'Name, number and dates come back as clean, named fields.',
    'feat.4.t': 'Face compare', 'feat.4.d': 'Check an ID photo against a selfie.',
    'feat.5.t': 'Token access', 'feat.5.d': 'Short-lived tokens keep your account safe.',
    'feat.6.t': 'A simple API', 'feat.6.d': 'One request, one JSON answer.',
    'faq.kicker': 'Questions', 'faq.title': 'Frequently asked questions',
    'faq.1.q': 'Which documents can it read?', 'faq.1.a': 'Khmer ID cards and the data page of a passport.',
    'faq.2.q': 'What should the photo look like?', 'faq.2.a': 'A sharp, well-lit photo of the whole document, as JPG, PNG or WebP.',
    'faq.3.q': 'Why is the first request slow?', 'faq.3.a': 'The models load again after a pause, so the first request can take longer.',
    'faq.4.q': 'Do I need an account?', 'faq.4.a': 'Yes. Create an account, sign in, and send the access token with your requests.',
    'foot.product': 'Product', 'foot.account': 'Account', 'foot.top': 'Back to top', 'foot.rights': 'All rights reserved.',
    'sample.title': 'Sample result', 'sample.hint': 'Hover a box to see its field. The values are an example.',
    'sample.alt': 'Sample Khmer ID card', 'sample.face': 'Face', 'sample.id': 'ID number',
    'sample.nameKm': 'Name (Khmer)', 'sample.nameEn': 'Name (Latin)', 'sample.dob': 'Date of birth',
    'sample.pob': 'Place of birth', 'sample.address': 'Address', 'sample.validity': 'Valid', 'sample.mrz': 'MRZ',
    'sample.passportNo': 'Passport number', 'sample.expiry': 'Expiry date',
    'sample.altPassport': 'Sample Cambodian passport page', 'sample.surname': 'Surname', 'sample.givenNames': 'Given names',
    'sample.nationality': 'Nationality', 'sample.sex': 'Sex', 'sample.issue': 'Date of issue',
    'sample.idPhoto': 'ID photo', 'sample.selfie': 'Selfie', 'sample.score': 'Similarity', 'sample.match': 'Same person',
    'lang.label': 'Language',
};

const km: Record<keyof typeof en, string> = {
    'nav.tools': 'ឧបករណ៍', 'nav.api': 'API', 'nav.start': 'ចាប់ផ្តើម',
    'nav.signIn': 'ចូលគណនី', 'nav.signUp': 'បង្កើតគណនី',
    'menu.dashboard': 'ផ្ទាំងគ្រប់គ្រង', 'menu.signOut': 'ចាកចេញ', 'menu.account': 'ម៉ឺនុយគណនី',
    'shell.footer': 'ការស្នើសុំដំបូងក្រោយពេលផ្អាកអាចចំណាយពេលយូរជាងធម្មតា ខណៈម៉ូដែលកំពុងផ្ទុក។',

    'status.checking': 'កំពុងពិនិត្យម៉ាស៊ីនមេ', 'status.ok': 'ម៉ាស៊ីនមេដំណើរការ', 'status.down': 'មិនអាចភ្ជាប់ម៉ាស៊ីនមេបាន',
    'hero.text': 'អានអត្តសញ្ញាណប័ណ្ណ និងលិខិតឆ្លងដែនខ្មែរពីរូបថត។ អ្នកទទួលបានអត្ថបទ ព័ត៌មានលើប័ណ្ណ និងប្រអប់ដែលបង្ហាញទីតាំងនៃបន្ទាត់នីមួយៗ។',
    'hero.cta': 'បង្កើតគណនី', 'hero.api': 'មើល API',

    'stat.tools': 'ឧបករណ៍ឯកសារ', 'stat.langs': 'ភាសា៖ ខ្មែរ និងឡាតាំង', 'stat.json': 'អត្ថបទ ព័ត៌មាន និងប្រអប់',

    'tools.kicker': 'អ្វីដែលវាអាន', 'tools.title': 'សម្រាប់ឯកសារអត្តសញ្ញាណ',
    'api.kicker': 'ឯកសារយោង', 'api.title': 'សាកល្បង API',
    'api.id': 'អត្តសញ្ញាណប័ណ្ណ', 'api.passport': 'លិខិតឆ្លងដែន', 'api.face': 'ប្រៀបធៀបមុខ', 'api.health': 'សុខភាពម៉ាស៊ីន',
    'api.copy': 'ចម្លង', 'api.copied': 'បានចម្លង',

    'steps.kicker': 'ចាប់ផ្តើមរហ័ស', 'steps.title': 'បីជំហាន',
    'steps.1.t': 'បង្កើតគណនី', 'steps.1.d': 'ចុះឈ្មោះជាមួយឈ្មោះ និងអ៊ីមែលរបស់អ្នក។',
    'steps.2.t': 'ចូលគណនី', 'steps.2.d': 'API ផ្តល់ថូខឹនចូលប្រើដែលមានអាយុកាលខ្លី។',
    'steps.3.t': 'ផ្ញើរូបភាព', 'steps.3.d': 'ផ្ញើរូបថតជាមួយថូខឹនក្នុងបឋមកថា។',

    'cta.title': 'ត្រៀមអានប័ណ្ណដំបូងរបស់អ្នកហើយឬនៅ?', 'cta.text': 'បង្កើតគណនី ហើយទទួលបានថូខឹនក្នុងរយៈពេលមួយនាទី។',

    'nav.features': 'លក្ខណៈពិសេស', 'nav.faq': 'សំណួរញឹកញាប់', 'nav.menu': 'ម៉ឺនុយ',
    'feat.kicker': 'លក្ខណៈពិសេស', 'feat.title': 'អ្វីៗទាំងអស់ដែលអ្នកត្រូវការដើម្បីអានឯកសារ',
    'feat.1.t': 'ធ្វើឡើងសម្រាប់អក្សរខ្មែរ', 'feat.1.d': 'អានអក្សរខ្មែរបានល្អ ព្រមទាំងអក្សរឡាតាំងនៅជាមួយគ្នា។',
    'feat.2.t': 'ប្រអប់សម្រាប់បន្ទាត់នីមួយៗ', 'feat.2.d': 'បន្ទាត់នីមួយៗមកជាមួយទីតាំងរបស់វាលើរូបភាព។',
    'feat.3.t': 'ព័ត៌មានលើប័ណ្ណជា JSON', 'feat.3.d': 'ឈ្មោះ លេខ និងកាលបរិច្ឆេទ ត្រឡប់មកជាវាលដែលមានឈ្មោះច្បាស់លាស់។',
    'feat.4.t': 'ប្រៀបធៀបមុខ', 'feat.4.d': 'ពិនិត្យរូបថតលើប័ណ្ណជាមួយរូបសែលហ្វី។',
    'feat.5.t': 'ចូលប្រើដោយថូខឹន', 'feat.5.d': 'ថូខឹនអាយុកាលខ្លីជួយរក្សាសុវត្ថិភាពគណនីរបស់អ្នក។',
    'feat.6.t': 'API សាមញ្ញ', 'feat.6.d': 'សំណើមួយ ចម្លើយ JSON មួយ។',
    'faq.kicker': 'សំណួរ', 'faq.title': 'សំណួរដែលសួរញឹកញាប់',
    'faq.1.q': 'តើអាចអានឯកសារអ្វីខ្លះ?', 'faq.1.a': 'អត្តសញ្ញាណប័ណ្ណខ្មែរ និងទំព័រព័ត៌មាននៃលិខិតឆ្លងដែន។',
    'faq.2.q': 'រូបថតគួរមានលក្ខណៈយ៉ាងណា?', 'faq.2.a': 'រូបថតច្បាស់ មានពន្លឺល្អ ឃើញឯកសារទាំងមូល ជាប្រភេទ JPG, PNG ឬ WebP។',
    'faq.3.q': 'ហេតុអ្វីសំណើដំបូងយឺត?', 'faq.3.a': 'ម៉ូដែលត្រូវផ្ទុកឡើងវិញក្រោយពេលផ្អាក ដូច្នេះសំណើដំបូងអាចចំណាយពេលយូរជាងធម្មតា។',
    'faq.4.q': 'តើត្រូវមានគណនីទេ?', 'faq.4.a': 'ត្រូវ។ បង្កើតគណនី ចូលគណនី ហើយផ្ញើថូខឹនជាមួយសំណើរបស់អ្នក។',
    'foot.product': 'ផលិតផល', 'foot.account': 'គណនី', 'foot.top': 'ត្រឡប់ទៅលើ', 'foot.rights': 'រក្សាសិទ្ធិគ្រប់យ៉ាង។',
    'sample.title': 'លទ្ធផលគំរូ', 'sample.hint': 'ដាក់ទស្សន៍ទ្រនិចលើប្រអប់ ដើម្បីមើលវាល។ តម្លៃទាំងនេះគ្រាន់តែជាគំរូ។',
    'sample.alt': 'អត្តសញ្ញាណប័ណ្ណខ្មែរគំរូ', 'sample.face': 'មុខ', 'sample.id': 'លេខអត្តសញ្ញាណ',
    'sample.nameKm': 'ឈ្មោះ (ខ្មែរ)', 'sample.nameEn': 'ឈ្មោះ (ឡាតាំង)', 'sample.dob': 'ថ្ងៃខែឆ្នាំកំណើត',
    'sample.pob': 'ទីកន្លែងកំណើត', 'sample.address': 'អាសយដ្ឋាន', 'sample.validity': 'សុពលភាព', 'sample.mrz': 'MRZ',
    'sample.passportNo': 'លេខលិខិតឆ្លងដែន', 'sample.expiry': 'ថ្ងៃផុតកំណត់',
    'sample.altPassport': 'ទំព័រលិខិតឆ្លងដែនកម្ពុជាគំរូ', 'sample.surname': 'នាមត្រកូល', 'sample.givenNames': 'នាមខ្លួន',
    'sample.nationality': 'សញ្ជាតិ', 'sample.sex': 'ភេទ', 'sample.issue': 'ថ្ងៃចេញលិខិត',
    'sample.idPhoto': 'រូបថតលើប័ណ្ណ', 'sample.selfie': 'រូបសែលហ្វី', 'sample.score': 'ភាពស្រដៀងគ្នា', 'sample.match': 'មនុស្សតែមួយ',
    'lang.label': 'ភាសា',
};

export type Key = keyof typeof en;
const DICT: Record<LangId, Record<Key, string>> = { en, km };

const KEY = 'ocr_lang';
const isLang = (v: unknown): v is LangId => LANGS.some((l) => l.id === v);
function load(): LangId {
    try {
        const v = localStorage.getItem(KEY);
        if (isLang(v)) return v;
    } catch { /* ignore */ }
    return navigator.language?.toLowerCase().startsWith('km') ? 'km' : 'en';
}

export const lang = ref<LangId>(load());
document.documentElement.lang = lang.value;

export function setLang(next: LangId) {
    lang.value = next;
    document.documentElement.lang = next;
    try { localStorage.setItem(KEY, next); } catch { /* ignore */ }
}

// reads lang.value, so any render function that calls t() updates when the language changes
export const t = (key: Key): string => DICT[lang.value][key] ?? en[key];

// helpers for the nav data, which carries both languages
export const placeName = (p: { en: string; km: string }) => (lang.value === 'km' ? p.km : p.en);
export const placeDesc = (p: { desc: string; descKm: string }) => (lang.value === 'km' ? p.descKm : p.desc);