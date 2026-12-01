
// Modal Manager
const Modal = {
    create(id, content) {
        const html = `
            <div id="${id}" 
                class="modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-3 py-4 hidden">

                <div class="modal-panel bg-white w-full max-w-lg shadow-lg p-5 rounded-2xl flex flex-col overflow-y-auto transform scale-95 opacity-0 transition-all duration-200">
                    ${content}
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

        requestAnimationFrame(() => {
            const content = modal.querySelector('.modal-panel');

            if (!content) return;

            content.classList.remove('scale-95', 'opacity-0');
            content.classList.add('scale-100', 'opacity-100');
        });
    },

    close(id) {
        const modal = document.getElementById(id);
        if (!modal) return;

        const content = modal.querySelector('.modal-panel');

        if (!content) {
            modal.remove();
            return;
        }

        content.classList.remove('scale-100', 'opacity-100');
        content.classList.add('scale-95', 'opacity-0');

        setTimeout(() => {
            modal.remove();
        }, 200);
    }
};
