export function floatElement(element: HTMLElement, {
    distance = 30, // 左右の移動距離(px)
    duration = 2000, // 片道の時間(ms)
} = {}): void {
    const start = performance.now();

    function animate(now: number) {
        const elapsed = (now - start) % (duration * 2);
        const progress = elapsed / duration;

        // -1 ～ 1 の範囲で滑らかに往復
        const x = distance * Math.cos(progress * Math.PI);

        element.style.transform = `translateX(${x}px)`;

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
}

export async function prompt(question?: string, appendEl?: Node) {
    return new Promise((resolve, reject) => {
        if (document.querySelector(".note-with-chokudai-prompt")) {
            reject(new Error("The form has already been created."));
            return;
        }
        // prompt container setting
        const container = document.createElement("div");
        const inner = document.createElement("div");
        const input = document.createElement("input");
        const submitButton = document.createElement("button");

        container.className = "note-with-chokudai-prompt"
        input.type = "text";
        submitButton.textContent = "submit";

        (appendEl ?? document.body).appendChild(container);
        container.appendChild(new Text(question ?? ""));
        container.appendChild(inner);
        inner.appendChild(input);
        inner.appendChild(submitButton);

        submitButton.onclick = () => {
            resolve(input.value);
            container.remove();
        };
    });
}

export function log(message: string) {
    console.log(`[watching by chokudai] ${message}`);
}
