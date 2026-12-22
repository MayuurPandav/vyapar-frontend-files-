import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const DEFAULT_CONSENTBRIDGE_SDK_URL =
  'http://localhost:8000/api/v1/sdk/v1/banner.js?sdk_key=cb_live_fcbdab1f8cf046599bf878960df02850';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const consentBridgeSdkUrl =
    (env.VITE_CONSENTBRIDGE_SDK_URL || '').trim() || DEFAULT_CONSENTBRIDGE_SDK_URL;

  return {
    plugins: [
      react(),
      {
        name: 'consentbridge-sdk-url',
        transformIndexHtml: {
          order: 'pre',
          handler(html) {
            return html.replace(DEFAULT_CONSENTBRIDGE_SDK_URL, consentBridgeSdkUrl);
          }
        }
      }
    ],
    server: {
      port: 5173,
      watch: {
        ignored: ['**/*.zip', '**/node_modules/**']
      },
      proxy: {
        '/api': {
          target: 'http://127.0.0.1:5000',
          changeOrigin: true,
          secure: false
        },
        '/socket.io': {
          target: 'http://127.0.0.1:5000',
          ws: true,
          changeOrigin: true,
          secure: false
        }
      }
    }
  };
});
