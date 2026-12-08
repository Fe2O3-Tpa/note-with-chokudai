import { defineConfig } from "vite";
import monkey from "vite-plugin-monkey";

export default defineConfig({
    plugins: [
        monkey({
            entry: "src/main.ts",
            userscript: {
                name: "note with chokudai",
                namespace: "x.com/Chugakusei_man",
                author: "Prrapp",
                license: "MIT",
                version: "1.2.0",
                description: "you can view the notes you've created yourself with chokudai watching over you",
                match: [
                    "atcoder.jp/*",
                ],
                grant: [
                    "GM.getValue",
                    "GM.setValue",
                ],

            },
            build: {
                externalGlobals: {
                    marked: [
                        'marked',
                        (version) =>
                            `https://cdn.jsdelivr.net/npm/marked@${version}/lib/marked.umd.js`,
                    ],
                    dompurify: [
                        'DOMPurify',
                        (version) =>
                            `https://cdn.jsdelivr.net/npm/dompurify@${version}/dist/purify.min.js`,
                    ],
                    'marked-katex-extension': [
                        'markedKatex',
                        (version) =>
                            `https://cdn.jsdelivr.net/npm/marked-katex-extension@${version}/lib/index.umd.js`,
                    ],
                },
            },
        }),
    ],
});
