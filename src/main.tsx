import { createApp } from 'vue';
import App from './App';
import { router } from './router';
import { validateSession } from './lib/auth';
import './lib/style'; // applies the saved style before the first paint
import '../resources/css/app.css';
import 'flag-icons/css/flag-icons.min.css';

validateSession();
createApp(App).use(router).mount('#app');
