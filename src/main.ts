import { floatDistance, floatDuration, initialNote, linesChokudai } from "./const";
import { floatElement, prompt } from "./utils";
import stylesheet from "./style.css?raw";
import { GM } from "vite-plugin-monkey/dist/client"
import { marked } from "marked";
import DOMPurify from "dompurify"
import markedKatex from "marked-katex-extension";

marked.use(markedKatex());

(() => {
    const chokudai = document.createElement("div");
    const chokudaiPre = document.createElement("pre");
    const belowChokudai = document.createElement("div");
    chokudai.appendChild(chokudaiPre);
    chokudai.appendChild(belowChokudai);

    chokudai.className = "note-with-chokudai";

    chokudaiPre.textContent = `${[...linesChokudai].join("\n")}`;

    const reloadNote = async () => {
        const note: string = await GM.getValue("note") ?? (() => { GM.setValue("note", initialNote); return initialNote })();
        const parsed = await marked.parse(note);
        belowChokudai.innerHTML = DOMPurify.sanitize(parsed);
    };
    reloadNote();

    chokudaiPre.onclick = async () => {
        const result = await prompt("enter your note", chokudai);
        if (typeof result === "string") {
            GM.setValue("note", result);
            reloadNote();
        }
    };

    floatElement(chokudai, { distance: floatDistance, duration: floatDuration });

    // apply stylesheet
    const style = document.createElement("style");
    style.textContent = stylesheet;
    document.head.appendChild(style);

    // add chokudai div
    const body = document.body;
    const append = () => {
        if (body) {
            body.appendChild(chokudai);
        } else {
            setTimeout(append, 500);
        }
    };
    append();
})();
