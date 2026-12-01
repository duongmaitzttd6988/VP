
// Modal Manager
const Modal = {
    create(id, content) {
        // Remove existing modal if present
        const existing = document.getElementById(id);
        if (existing) existing.remove();

        const html = `
            <div
                id="${id}"
                class="modal-overlay fixed inset-0 z-50
                       flex items-center justify-center
                       bg-black/40 hidden"
            >
                <div class="modal-panel">
                    <div class="modal-body">
                        ${content}
                    </div>
                </div>
            </div>
        `;

        document.getElementById('modalsContainer')
            .insertAdjacentHTML('beforeend', html);
    },

    open(id) {
        const modal = document.getElementById(id);
        if (!modal) return;

        modal.classList.remove('hidden');

        document.body.style.overflow = 'hidden';

        requestAnimationFrame(() => {
            const panel = modal.querySelector('.modal-panel');
            if (!panel) return;

            panel.classList.add('modal-visible');
        });
    },

    close(id) {
        const modal = document.getElementById(id);
        if (!modal) return;

        const panel = modal.querySelector('.modal-panel');
        if (!panel) {
            modal.remove();
            return;
        }

        panel.classList.remove('modal-visible');

        setTimeout(() => {
            modal.remove();

            // Restore page scrolling
            const openedModals = document.querySelectorAll(
                '.modal-overlay:not(.hidden)'
            );

            if (openedModals.length === 0) {
                document.body.style.overflow = '';
            }
        }, 200);
    }
};


// =====================================
// MODAL RESPONSIVE STYLES
// =====================================

if (!document.getElementById('modal-responsive-style')) {

    const style = document.createElement('style');

    style.id = 'modal-responsive-style';

    style.textContent = `

        /* Modal background */
        .modal-overlay {
            position: fixed !important;
            inset: 0 !important;

            display: flex;
            align-items: center;
            justify-content: center;

            width: 100%;
            height: 100%;
            height: 100dvh;

            padding: 8px;

            overflow-y: auto;
            overflow-x: hidden;

            -webkit-overflow-scrolling: touch;
            overscroll-behavior: contain;

            z-index: 99999;
        }


        /* Modal container */
        .modal-panel {
            position: relative;

            width: 100%;
            max-width: 480px;

            max-height: calc(100vh - 16px);
            max-height: calc(100dvh - 16px);

            height: auto;
            min-height: 0;

            margin: auto;

            display: flex;
            flex-direction: column;

            /* Pure white background */
            background: #ffffff !important;

            border-radius: 16px;

            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);

            overflow: hidden;

            opacity: 0;
            transform: scale(0.97);

            transition:
                opacity 0.2s ease,
                transform 0.2s ease;
        }


        /* Open animation */
        .modal-panel.modal-visible {
            opacity: 1;
            transform: scale(1);
        }


        /* Modal content */
        .modal-body {
            width: 100%;
            min-width: 0;
            min-height: 0;

            padding: 18px;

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


        /* Prevent horizontal overflow */
        .modal-panel,
        .modal-body,
        .modal-body * {
            box-sizing: border-box;
        }


        /* Mobile optimization */
        @media screen and (max-width: 600px) {

            .modal-overlay {
                padding: 6px;
            }

            .modal-panel {
                width: 100%;
                max-width: 480px;

                max-height: calc(100vh - 12px);
                max-height: calc(100dvh - 12px);

                border-radius: 16px;
            }

            .modal-body {
                padding: 12px;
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
