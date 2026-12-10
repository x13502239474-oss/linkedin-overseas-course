import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const BASE_PATH = '/linkedin-overseas-course/';

export default defineConfig({
  base: BASE_PATH,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.svg',
        'apple-touch-icon.png',
        'pwa-192x192.png',
        'pwa-512x512.png',
        'pwa-maskable-512x512.png',
      ],
      manifest: {
        id: BASE_PATH,
        name: 'LinkedIn 海外 B2B 精准获客实战课程',
        short_name: '领英 B2B 实战',
        description:
          '基于《LinkedIn 海外高客单 B2B 精准获客实战手册》构建的零基础学习 PWA：防封基建、Sales Navigator 找决策人、Give First 破冰、Thought Leader & ABM 广告投放、大厂 RFQ 成交与 90 天双实盘复盘。',
        display: 'standalone',
        orientation: 'portrait-primary',
        start_url: BASE_PATH,
        scope: BASE_PATH,
        background_color: '#f3f2ef',
        theme_color: '#ffffff',
        lang: 'zh-CN',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
});
