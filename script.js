const btnTema = document.getElementById('btn-tema');

btnTema.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

const form = document.getElementById('form-contato');
const msgErro = document.getElementById('mensagem-erro');
const modal = document.getElementById('modal-sucesso');
const btnFechar = document.getElementById('btn-fechar');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  if (nome === '' || email === '' || mensagem === '') {
    msgErro.textContent = 'Por favor, preencha todos os campos.';
    return;
  }

  if (!email.includes('@') || !email.includes('.')) {
    msgErro.textContent = 'Digite um e-mail válido.';
    return;
  }

  msgErro.textContent = '';
  form.reset();
  modal.style.display = 'flex';
});

btnFechar.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
});