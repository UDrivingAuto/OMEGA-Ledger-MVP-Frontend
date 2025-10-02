// Função para logout
function logout() {
    localStorage.removeItem("usuario"); // apaga o registro
    window.location.href = "../login/login.html";  // redireciona para tela de login
}

// Tempo de inatividade em ms (2 minutos = 120000 ms)
const INACTIVITY_LIMIT = 120 * 1000;

let inactivityTimer;

function resetInactivityTimer() {

    clearTimeout(inactivityTimer);

    inactivityTimer = setTimeout(() => {
        logout();
    }, INACTIVITY_LIMIT);

}

// Eventos que contam como atividade do usuário
["click", "mousemove", "keydown", "scroll", "touchstart"].forEach(evt => {
    document.addEventListener(evt, resetInactivityTimer);
});

// Inicia o timer ao carregar a página
window.onload = () => {
    resetInactivityTimer();
};
