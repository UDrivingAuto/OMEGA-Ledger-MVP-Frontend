const loginForm = document.getElementById('resetForm');
const username = document.getElementById('username');
const erroReset = document.getElementById('reset-error');

loginForm.addEventListener('submit', async function (e) {

    e.preventDefault();

    erroReset.style.display = 'none';
    erroReset.textContent = '';

    if (!username.value.trim()) {
        erroReset.textContent = 'Preencha o Id do Usuário.';
        erroReset.style.display = 'block';
        return;
    }

    try {
        // Faz a chamada para o backend (ajuste a URL conforme sua API)
        const response = await fetch(`https://omega-ledger-mvp-backend.onrender.com/api/users?userId=${encodeURIComponent(username.value.trim())}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        const data = await response.json();

        if (!response.ok) {
            erroReset.textContent = data.message;
            erroReset.style.display = 'block';
            throw new Error(data.message || 'Erro ao buscar usuário');
        }

        if (data.total === 0) {
            erroReset.textContent = 'Usuário não encontrado.';
            erroReset.style.display = 'block';
            return;
        }

        // Se achou, você pode usar os dados do usuário
        console.log('Usuário encontrado:', data.usuarios[0]);

        erroReset.textContent = 'Encontramos o seu ID (' + username.value.trim() + '). Entre em contato com o administrador para redefinir a senha.';
        erroReset.style.display = 'block';
        username.value = '';

        setTimeout(() => {
            window.location.href = '../login/login.html';
        }, 5000);

    } catch (err) {
        console.error('Erro na requisição:', err.message);
        erroReset.textContent = 'Erro ao conectar com o servidor.';
        erroReset.style.display = 'block';
    }

});