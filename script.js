//localStorage.clear();
let ls = localStorage.getItem('usuario');

function validTime(userData) {

    const loginDate = new Date(userData.loginDate);
    const now = new Date();

    // diferença em milissegundos
    const diffMs = now - loginDate;

    // 30 minutos em ms = 30 * 60 * 1000
    const thirtyMinutes = 30 * 60 * 1000;

    return diffMs <= thirtyMinutes;

}

function verifyLogin() {

    if (ls) {

        let vt = validTime(JSON.parse(ls));

        if (vt) {
            window.location.href = 'src/renda-informal/renda-informal.html';
        } else {
            window.location.href = 'src/login/login.html';
        }

    } else {
        window.location.href = 'src/login/login.html';
    }

}

setTimeout(() => {
    verifyLogin();
}, 5000); // 5 segundos