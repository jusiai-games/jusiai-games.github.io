// @ts-check

import { fileURLToPath } from 'node:url';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

const localImages = fileURLToPath(new URL('../blog-images-2026', import.meta.url)).replaceAll('\\', '/');

/** 개발 서버의 /blog-images-2026/ 요청을 로컬 이미지 저장소로 보낸다. @type {import('vite').Plugin} */
const localImagesPlugin = {
    name: 'local-blog-images',
    apply: 'serve',
    config: () => ({ server: { fs: { allow: ['.', localImages] } } }),
    configureServer(server) {
        server.middlewares.use((req, _res, next) => {
            if (req.url?.startsWith('/blog-images-2026/')) {
                req.url = req.url.replace('/blog-images-2026', `/@fs/${localImages.replace(/^\//, '')}`);
            }
            next();
        });
    },
};

// https://astro.build/config
export default defineConfig({
    site: 'https://jusiai-games.github.io',
    integrations: [mdx(), sitemap(), react()],
    vite: { plugins: [localImagesPlugin] }
});