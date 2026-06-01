document.addEventListener('DOMContentLoaded', () => {
    
    // Menu Mobile Integrado
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Muda o ícone de barras para um "X" quando aberto
        const icon = mobileMenu.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Fecha o menu mobile ao clicar em algum link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileMenu.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // Manipulação do Formulário de Contato
    const form = document.getElementById('form-contato');
    const feedback = document.getElementById('form-feedback');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede a página de recarregar

        // Pega os dados digitados (pode ser usado para enviar para uma API futuramente)
        const nome = document.getElementById('nome').value;

        // Simula o envio bem-sucedido do projeto/mensagem
        feedback.textContent = `Obrigado pelo envio, ${nome}! Sua inscrição/mensagem para o Agrinho 2026 foi recebida com sucesso.`;
        feedback.classList.remove('hidden');

        // Limpa os campos do formulário
        form.reset();

        // Rola a página suavemente até a mensagem de sucesso
        feedback.scrollIntoView({ behavior: 'smooth' });
    });
});