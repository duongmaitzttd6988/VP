
// Modal Manager - Vanilla JavaScript

const Modal = {

    // Create Modal
    create(id, content, options = {}) {

        const existing = document.getElementById(id);
        if (existing) existing.remove();

        const {
            title = "",
            isClosable = true,
            heightFull = false
        } = options;

        const safeTitle = String(title).replace(
            /[&<>"']/g,
            char => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[char]
        );

        const html = `
            <div
                id="${id}"
                class="modal-overlay"
                role="dialog"
                aria-modal="true"
            >

                <div class="modal-panel ${heightFull ? 'modal-full-height' : ''}">

                    ${(title || isClosable) ? `
                        <div class="modal-header">

                            <h2 class="modal-title">
                                ${safeTitle}
                            </h2>

                            ${isClosable ? `
                                <button
                                    type="button"
                                    class="modal-close"
                                    data-modal-close="${id}"
                                    aria-label="Close modal"
                                >
                                    <img
                                        src="/images/modal/close.svg"
                                        alt=""
                                    >
                                </button>
                            ` : ''}

                        </div>
                    ` : ''}

                    <div class="modal-content-body">
                        ${content}
                    </div>

                </div>

            </div>
        `;

        document.getElementById("modalsContainer")
            .insertAdjacentHTML("beforeend", html);

        const modal = document.getElementById(id);

        // Close button
        const closeButton = modal.querySelector("[data-modal-close]");

        if (closeButton) {
            closeButton.addEventListener("click", () => {
                Modal.close(id);
            });
        }

        return modal;
    },


    // Open Modal
    open(id) {

        const modal = document.getElementById(id);
        if (!modal) return;

        modal.classList.add("modal-active");

        document.body.style.overflow = "hidden";

        requestAnimationFrame(() => {

            const panel = modal.querySelector(".modal-panel");

            if (panel) {
                panel.classList.add("modal-visible");
            }

        });
    },


    // Close Modal
    close(id) {

        const modal = document.getElementById(id);
        if (!modal) return;

        const panel = modal.querySelector(".modal-panel");

        if (panel) {
            panel.classList.remove("modal-visible");
        }

        modal.classList.remove("modal-active");

        setTimeout(() => {

            modal.remove();

            const openedModals = document.querySelectorAll(
                ".modal-overlay.modal-active"
            );

            if (openedModals.length === 0) {
                document.body.style.overflow = "";
            }

        }, 200);
    }

};


// ========================================
// MODAL CSS
// ========================================

if (!document.getElementById("modal-style")) {

    const style = document.createElement("style");

    style.id = "modal-style";

    style.textContent = `

        .modal-overlay {
            position: fixed;
            inset: 0;
            z-index: 99999;

            display: none;
            align-items: center;
            justify-content: center;

            padding: 12px;

            background: rgba(0, 0, 0, 0.4);

            overflow-y: auto;
            overflow-x: hidden;

            -webkit-overflow-scrolling: touch;
            overscroll-behavior: contain;
        }

        .modal-overlay.modal-active {
            display: flex;
        }

        .modal-panel {
            width: 100%;
            max-width: 512px;

            max-height: 85vh;
            max-height: 85dvh;

            margin: auto;

            display: flex;
            flex-direction: column;

            background: #ffffff !important;

            border-radius: 16px;

            padding: 15px;

            box-shadow: 0 10px 30px rgba(0,0,0,.12);

            overflow: hidden;

            opacity: 0;
            transform: scale(.96);

            transition:
                opacity .15s ease,
                transform .15s ease;
        }

        .modal-panel.modal-visible {
            opacity: 1;
            transform: scale(1);
        }

        .modal-panel.modal-full-height {
            height: 100%;
            max-height: 100%;
        }

        .modal-header {
            display: flex;
            align-items: center;
            justify-content: space-between;

            flex-shrink: 0;
            margin-bottom: 10px;
        }

        .modal-title {
            margin: 0;
            font-size: 15px;
            font-weight: 700;
            color: #0A1317;
        }

        .modal-close {
            width: 30px;
            height: 30px;

            display: flex;
            align-items: center;
            justify-content: center;

            padding: 0;
            border: none;
            background: transparent;

            cursor: pointer;
            opacity: .6;
        }

        .modal-close:hover {
            opacity: 1;
        }

        .modal-close img {
            width: 18px;
            height: 18px;
        }

        .modal-content-body {
            flex: 1;
            min-height: 0;
            min-width: 0;

            overflow-y: auto;
            overflow-x: hidden;

            -webkit-overflow-scrolling: touch;
            overscroll-behavior: contain;
        }

        /* Prevent automatic zoom on mobile */

        .modal-panel input,
        .modal-panel select,
        .modal-panel textarea {
            font-size: 16px !important;
            line-height: 1.4 !important;
            max-width: 100%;
            box-sizing: border-box;
        }

        @media screen and (max-width: 600px) {

            .modal-overlay {
                padding: 8px;
            }

            .modal-panel {
                width: 100%;
                max-width: 512px;
                max-height: 85vh;
                max-height: 85dvh;

                padding: 15px;
                border-radius: 16px;
            }

            .modal-panel input,
            .modal-panel select,
            .modal-panel textarea {
                font-size: 16px !important;
            }

        }

    `;

    document.head.appendChild(style);
}
