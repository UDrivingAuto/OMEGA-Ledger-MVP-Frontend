const loginForm = document.getElementById('loginForm');
const username = document.getElementById('username');
const password = document.getElementById('password'); // Om3g4#
const erroLogin = document.getElementById('login-error');

loginForm.addEventListener('submit', async function (e) {

    e.preventDefault();

    erroLogin.style.display = 'none';
    erroLogin.textContent = '';

    if (!username.value.trim() || !password.value) {
        erroLogin.textContent = 'Preencha todos os campos.';
        erroLogin.style.display = 'block';
        return;
    }

    try {

        const response = await fetch('https://omega-ledger-mvp-backend.onrender.com/api/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userId: username.value.trim(),
                password: password.value
            })
        });

        const result = await response.json();

        if (!response.ok || result.code < 0) {
            erroLogin.textContent = result.status || 'Falha no login';
            erroLogin.style.display = 'block';
            return;
        }

        result.loginDate = new Date();

        // Se quiser armazenar o usuário ou token:
        localStorage.setItem('usuario', JSON.stringify(result));
        console.log(localStorage.getItem('usuario'));

        window.location.href = '../renda-informal/renda-informal.html';

    } catch (error) {
        erroLogin.textContent = 'Erro ao fazer login: ' + error.message;
        erroLogin.style.display = 'block';
    }

});