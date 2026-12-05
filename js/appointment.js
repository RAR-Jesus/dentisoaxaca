document.addEventListener('DOMContentLoaded', function () {
    const WHATSAPP_NUMBER = '529512431153'; // Número de la clínica en formato internacional (sin + ni espacios)

    const form = document.getElementById('appointmentForm');
    const submitBtn = document.getElementById('submitBtn');
    const whatsappBtn = document.getElementById('whatsappBtn');
    const statusEl = document.getElementById('formStatus');

    if (!form) return;

    // Envío por correo mediante FormSubmit (AJAX)
    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando solicitud...';
        statusEl.textContent = '';

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                statusEl.textContent = '¡Gracias! Tu solicitud de cita fue enviada por correo.';
                form.reset();
            } else {
                statusEl.textContent = 'No se pudo enviar la solicitud. Intenta nuevamente.';
            }
        } catch (error) {
            statusEl.textContent = 'Error de conexión. Revisa tu internet e intenta de nuevo.';
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Solicitar Cita por Correo';
        }
    });

    // Botón secundario para abrir WhatsApp con los datos rellenados
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function () {
            const servicio = document.getElementById('servicio')?.value || 'No especificado';
            const doctor = document.getElementById('doctor')?.value || 'No especificado';
            const nombre = document.getElementById('nombre')?.value.trim() || 'No especificado';
            const telefono = document.getElementById('telefono')?.value.trim() || 'No especificado';
            const fecha = document.getElementById('fecha')?.value.trim() || 'Por definir';
            const hora = document.getElementById('hora')?.value.trim() || 'Por definir';

            const mensaje = [
                'Hola, me gustaría solicitar una cita en la Clínica Dental:',
                `*Nombre:* ${nombre}`,
                `*Teléfono:* ${telefono}`,
                `*Servicio:* ${servicio}`,
                `*Doctor:* ${doctor}`,
                `*Fecha deseada:* ${fecha}`,
                `*Hora deseada:* ${hora}`
            ].join('\n');

            const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
            window.open(url, '_blank', 'noopener,noreferrer');
        });
    }
});