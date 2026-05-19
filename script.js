document.addEventListener('DOMContentLoaded', () => {
    const toastEl = document.getElementById('liveToast');
    const toast = new bootstrap.Toast(toastEl);
    const toastMessage = document.getElementById('toast-message');
  
    function showToast(message) {
      toastMessage.textContent = message;
      toast.show();
    }
  
    // Lógica dos botões de produtos
    document.querySelectorAll('.btn-soldout').forEach(btn => {
      btn.addEventListener('click', () => {
        showToast(`️ "${btn.dataset.product}" está esgotado.`);
      });
    });
  
    // Lógica do carrinho
    document.getElementById('cart-btn').addEventListener('click', () => {
      showToast('🛒 Carrinho vazio. Cadastre-se para avisos.');
    });
  
    // Lógica do formulário
    document.getElementById('notify-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.querySelector('input[type="email"]');
      if(emailInput.value) {
        showToast(`✅ ${emailInput.value} cadastrado com sucesso.`);
        emailInput.value = '';
      }
    });
  
    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          window.scrollTo({
            top: target.getBoundingClientRect().top + window.scrollY - 90,
            behavior: 'smooth'
          });
        }
      });
    });
  });