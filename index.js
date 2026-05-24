 const REMOTE_URL = "https://sp1-impsw.onrender.com/";

        async function loadRemotePage() {
            const status = document.getElementById("status");
            const frame = document.getElementById("remote-frame");
            const loadBtn = document.getElementById("load-btn");
            const retryBtn = document.getElementById("retry-btn");
            const placeholder = document.getElementById("placeholder");

            loadBtn.disabled = true;
            retryBtn.classList.add("hidden");
            status.classList.remove("error");
            status.textContent = "Fetching remote page with GET...";

            try {
                const response = await fetch(REMOTE_URL, {
                    method: "GET",
                    headers: { Accept: "text/html" }
                });

                if (!response.ok) {
                    throw new Error("Server error: " + response.status);
                }
                
                const html = await response.text();
                const source = html.includes("<head>")
                ? html.replace("<head>", `<head><base href="${REMOTE_URL}">`)
                : `<!doctype html><html><head><base href="${REMOTE_URL}"></head><body>${html}</body></html>`;
                
                frame.srcdoc = source;
                placeholder.remove(); 

            } catch (err) {
                frame.removeAttribute("srcdoc");
                frame.src = REMOTE_URL;
                status.textContent = err.message + " Falling back to direct navigation inside the frame.";
                status.classList.add("error");
                retryBtn.classList.remove("hidden");
            } finally {
                loadBtn.disabled = false;
            }
        }

        loadRemotePage();

        