// Arquivo: geral/js/validate-token.js
// (NOVO - Lógica para a página de validação de token)

import { supabase } from './supabase.js';
import { showToast, showLoader, hideLoader } from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
    const tokenForm = document.getElementById('tokenForm');
    
    // 1. Pega o e-mail que salvamos na etapa anterior
    const userEmail = sessionStorage.getItem('recoveryEmail');

    // Se não houver e-mail, o fluxo foi quebrado. Volta ao início.
    if (!userEmail) {
        showToast('Ocorreu um erro. Por favor, inicie a recuperação novamente.', 'error');
        setTimeout(() => window.location.href = 'forget.html', 2000);
        return;
    }

    if (tokenForm) {
        tokenForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const token = tokenForm.querySelector('input[name="token"]').value;
            const submitButton = tokenForm.querySelector('button[type="submit"]');

            submitButton.disabled = true;
            submitButton.textContent = 'Validando...';
            showLoader();

            try {
                // 2. Verifica o token usando o e-mail e o código
                const { data, error } = await supabase.auth.verifyOtp({
                    email: userEmail,
                    token: token,
                    type: 'email', // 'email' é o tipo para signInWithOtp
                });

                if (error) {
                    showToast('Token inválido ou expirado. Tente novamente.', 'error');
                    submitButton.disabled = false;
                    submitButton.textContent = 'Validar Código';
                } else {
                    // SUCESSO! O usuário está logado temporariamente.
                    showToast('Código validado! Redirecionando para redefinir a senha...', 'success');
                    
                    // Limpamos o e-mail da sessão, pois não é mais necessário
                    sessionStorage.removeItem('recoveryEmail');

                    // 3. Redirecionamos para a sua página de reset JÁ EXISTENTE
                    setTimeout(() => {
                        window.location.href = 'password-reset.html';
                    }, 1500);
                }
            } finally {
                hideLoader();
            }
        });
    }
});