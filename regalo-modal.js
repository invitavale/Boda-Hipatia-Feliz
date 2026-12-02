/* ===== Modal de Regalos (módulo reutilizable) =====
   Para usarlo en otra invitación:
   1) Copiar regalo-modal.css, regalo-modal.js y regalo-fondo.jpg a la carpeta.
   2) Enlazar regalo-modal.css en el head (etiqueta link).
   3) Cargar regalo-modal.js al final del body, despues de java2.js.
   4) El botón de regalos llama a openGiftModal()  (o showGifts()).
   5) Código de vestimenta: copiar codigo-vestimenta.jpg; el botón llama a
      openDressCodeModal()  (o showDressCode()). */
(function () {
    // Datos de regalo de Hipatia y Félix (solo datos bancarios, sin lista de regalos)
    const REGALO = {
        titulares: [
            {
                nombre: 'Hipatia &amp; Félix',
                cuentas: [
                    ['Asociación La Nacional de Ahorros y Préstamos', '1460893411']
                ],
                cedula: '02300802002',
                correo: ''
            }
        ]
    };

    function holder(h) {
        return '<div class="rg-holder"><div class="rg-holder-name">' + h.nombre + '</div>' +
            h.cuentas.map(function (c) { return row(c[0], c[1]); }).join('') +
            (h.cedula ? row('Cédula', h.cedula) : '') +
            (h.correo ? row('Correo', h.correo) : '') +
            '</div>';
    }

    const ICON_COPY = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
    const ICON_CHECK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

    function row(label, value) {
        return '<div class="rg-row"><div class="rg-row-text"><span class="rg-label">' + label +
            '</span><span class="rg-value">' + value + '</span></div>' +
            '<button type="button" class="rg-copy" data-copy="' + value + '" aria-label="Copiar ' + label + '">' + ICON_COPY + '</button></div>';
    }

    function build() {
        if (document.getElementById('rgOverlay')) return;
        const html =
            '<div id="rgOverlay" class="rg-overlay" role="dialog" aria-modal="true" aria-label="Regalos">' +
              '<div class="rg-sheet">' +
                '<button type="button" class="rg-close" data-rg="close" aria-label="Cerrar">&times;</button>' +
                '<div class="rg-bank" id="rgBank">' +
                  '<div class="rg-bank-card">' +
                    '<div class="rg-title">Datos Bancarios</div>' +
                    REGALO.titulares.map(holder).join('') +
                    '<p class="rg-note">¡Gracias por tu cariño!</p>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div id="rgToast" class="rg-toast">Copiado ✓</div>';
        document.body.insertAdjacentHTML('beforeend', html);

        const overlay = document.getElementById('rgOverlay');
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) return closeGiftModal();
            const btn = e.target.closest('[data-rg],[data-copy]');
            if (!btn) return;
            if (btn.dataset.copy !== undefined) return copyValue(btn);
            const a = btn.dataset.rg;
            if (a === 'close') closeGiftModal();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeGiftModal();
        });
    }

    function copyValue(btn) {
        const text = btn.dataset.copy;
        const done = function () {
            btn.classList.add('copied');
            btn.innerHTML = ICON_CHECK;
            const t = document.getElementById('rgToast');
            t.classList.add('show');
            setTimeout(function () {
                btn.classList.remove('copied');
                btn.innerHTML = ICON_COPY;
                t.classList.remove('show');
            }, 1600);
        };
        const fallback = function () {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            ta.setSelectionRange(0, text.length);
            try { document.execCommand('copy'); } catch (_) {}
            document.body.removeChild(ta);
            done();
        };
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(done, fallback);
        } else {
            fallback();
        }
    }

    function openGiftModal() {
        build();
        document.getElementById('rgOverlay').classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeGiftModal() {
        const o = document.getElementById('rgOverlay');
        if (!o) return;
        o.classList.remove('open');
        document.body.style.overflow = '';
    }

    window.openGiftModal = openGiftModal;
    window.closeGiftModal = closeGiftModal;
    window.showGifts = openGiftModal; // compatibilidad con onclick="showGifts()"
    /* ----- Código de vestimenta (tarjeta de texto) ----- */

    function buildDress() {
        if (document.getElementById('rgDressOverlay')) return;
        document.body.insertAdjacentHTML('beforeend',
            '<div id="rgDressOverlay" class="rg-overlay" role="dialog" aria-modal="true" aria-label="Código de vestimenta">' +
              '<div class="rg-sheet dress-texto">' +
                '<button type="button" class="rg-close" aria-label="Cerrar">&times;</button>' +
                '<div class="rg-title">Código de vestimenta</div>' +
                '<div class="dress-fila"><span class="dress-quien">Damas</span><span class="dress-que">Traje formal</span></div>' +
                '<div class="dress-fila"><span class="dress-quien">Caballeros</span><span class="dress-que">Chacabana blanca</span></div>' +
              '</div>' +
            '</div>');
        const o = document.getElementById('rgDressOverlay');
        o.addEventListener('click', function (e) {
            if (e.target === o || e.target.closest('.rg-close')) closeDressCodeModal();
        });
    }

    function openDressCodeModal() {
        buildDress();
        document.getElementById('rgDressOverlay').classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeDressCodeModal() {
        const o = document.getElementById('rgDressOverlay');
        if (!o) return;
        o.classList.remove('open');
        document.body.style.overflow = '';
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeDressCodeModal();
    });

    window.openDressCodeModal = openDressCodeModal;
    window.closeDressCodeModal = closeDressCodeModal;
    window.showDressCode = openDressCodeModal; // compatibilidad con onclick="showDressCode()"
})();
