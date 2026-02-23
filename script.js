const passwordInput = document.getElementById('password');
const toggleBtn = document.getElementById('togglePassword');
const eyeOpen = document.getElementById('eye-open');
const eyeClosed = document.getElementById('eye-closed');
const strengthText = document.getElementById('strength-text');
const progress = document.getElementById('progress');

// 1. Mostrar/Esconder Senha com Troca de Ícone
toggleBtn.addEventListener('click', () => {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    
    // Alterna os ícones SVG
    eyeOpen.classList.toggle('hidden');
    eyeClosed.classList.toggle('hidden');
});

// 2. Regras de Validação (Regex)
const requirements = [
    { regex: /.{8,}/, index: 'length' },
    { regex: /[A-Z]/, index: 'uppercase' },
    { regex: /[0-9]/, index: 'number' },
    { regex: /[^A-Za-z0-9]/, index: 'special' },
];

passwordInput.addEventListener('input', () => {
    const value = passwordInput.value;
    let passedTests = 0;

    requirements.forEach(item => {
        const isValid = item.regex.test(value);
        const element = document.getElementById(item.index);

        if (isValid) {
            element.classList.add('valid');
            passedTests++;
        } else {
            element.classList.remove('valid');
        }
    });

    // Design System de Cores e Labels
    const config = [
        { color: "#e74c3c", label: "Muito Fraca" }, // 0 acertos
        { color: "#e67e22", label: "Fraca" },       // 1 acerto
        { color: "#f1c40f", label: "Média" },       // 2 acertos
        { color: "#3498db", label: "Forte" },       // 3 acertos
        { color: "#2ecc71", label: "Excelente" }    // 4 acertos
    ];
    
    const result = config[passedTests];
    
    // Atualiza barra, texto e cores
    progress.style.width = (passedTests / 4) * 100 + "%";
    progress.style.backgroundColor = result.color;
    strengthText.innerText = result.label;
    strengthText.style.color = result.color;
});