import { defineConfig, loadEnv } from 'vite';
import vueJsx from '@vitejs/plugin-vue-jsx';
import tailwindcss from '@tailwindcss/vite';

// Paths sent to the Python server. Everything else is served by Vite.
const API_PATHS = [
    'api',
    'id-card-ocr',
    'passport-ocr',
    'health',
    'requests',
    'stats',
];

export default defineConfig(({ command, mode }) => {
    const env = loadEnv(mode, '.', '');
    const target = env.VITE_API_URL || 'http://localhost:8001';

    return {
        publicDir: '../public',
        plugins: [vueJsx(), tailwindcss()],
        base: '/vue-tsx',
        server: {
            host: '0.0.0.0',
            port: 5176,
            proxy: {
                [`^/(${API_PATHS.join('|')})(/|$|\\?)`]: {
                    target,
                    changeOrigin: true,
                },
            },
        },
    };
});
