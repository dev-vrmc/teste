// Arquivo: geral/js/forget.js
// (MODIFICADO para redirecionar para a nova página)

import { supabase } from './supabase.js'; // Importa o supabase
import { showToast, showLoader} from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
    const forgetForm = document.getElementById('forgetForm');

    if (forgetForm) {
        forgetForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = forgetForm.querySelector('input[name="email"]').value;
            const submitButton = forgetForm.querySelector('button[type="submit"]');

            submitButton.disabled = true;
            submitButton.textContent = 'Enviando...';
            showLoader();

            try {
                // 1. Usamos signInWithOtp para enviar o código
                const { error } = await supabase.auth.signInWithOtp({
                    email: email,
                });

                if (error) {
                    showToast(`Erro ao enviar o código: ${error.message}`, 'error');
                    submitButton.disabled = false;
                    submitButton.textContent = 'Recuperar';
                } else {
                    // 2. Armazenamos o e-mail no sessionStorage
                    // (Isso é seguro e dura apenas enquanto a aba estiver aberta)
                    sessionStorage.setItem('recoveryEmail', email);

                    showToast('Código enviado! Redirecionando para validação...', 'success');
                    
                    // 3. Redirecionamos AUTOMATICAMENTE para a nova página
                    setTimeout(() => {
                        window.location.href = 'validate-token.html';
                    }, 1500); // Pequeno delay para o usuário ler o toast
                }
            } finally {
                // Não escondemos o loader, pois a página vai redirecionar
                // hideLoader(); // Opcional: pode manter
            }
        });
    }
});