import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
    plugins: [tailwindcss(), reactRouter(), tsconfigPaths()],
    server: {
        proxy: {
            // 后端 API 代理（注意：必须是 http，后端没开 SSL）
            '/api': {
                target: 'http://localhost:8010',
                changeOrigin: true,
            },
            // 有道翻译 API 代理
            '/youdao-api': {
                target: 'https://openapi.youdao.com',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/youdao-api/, ''),
            },
        },
    },
});
