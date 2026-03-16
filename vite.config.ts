import { defineConfig } from 'vite';

export default defineConfig({
    css: {
        devSourcemap: true,
    },
    build: {
        sourcemap: true, // should generate both .js.map and .css.map
    },
});