/**
 * Mudanças Manu - Scripts do Cliente (PT-PT)
 * Desenvolvido para alta velocidade e taxas de conversão recorde no telemóvel.
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initFAQAccordion();
  initFormValidation();
  initLogoFallback();
  initModals();
});

/**
 * 1. Efeito de Scroll no Header
 * Adiciona uma classe ao cabeçalho quando o utilizador faz scroll para criar efeito glassmorphism premium.
 */
function initHeaderScroll() {
  const header = document.querySelector('header');
  if (!header) return;

  const checkScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Verifica no carregamento inicial
}

/**
 * 2. FAQ Acordeão Funcional
 * Controla a abertura e fecho das perguntas de forma fluida.
 */
function initFAQAccordion() {
  const faqHeaders = document.querySelectorAll('.faq-header');

  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const currentItem = header.parentElement;
      const isOpen = currentItem.classList.contains('active');

      // Fecha todos os outros itens para manter o ecrã organizado no telemóvel
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        const content = item.querySelector('.faq-content');
        if (content) {
          content.style.maxHeight = null;
        }
      });

      // Se o item atual não estava aberto, abre-o
      if (!isOpen) {
        currentItem.classList.add('active');
        const content = currentItem.querySelector('.faq-content');
        if (content) {
          // Define a altura máxima para animação suave em CSS
          content.style.maxHeight = content.scrollHeight + 'px';
        }
      }
    });
  });
}

/**
 * 3. Validação do Formulário & Redirecionamento para o WhatsApp
 * Valida os dados inseridos e abre o WhatsApp com mensagem pré-formatada.
 */
function initFormValidation() {
  const form = document.getElementById('leadForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Impede o envio tradicional

    // Recolha de dados
    const nameInput = document.getElementById('clientName');
    const phoneInput = document.getElementById('clientPhone');
    const originInput = document.getElementById('clientOrigin');
    const destInput = document.getElementById('clientDest');
    const serviceSelect = document.getElementById('clientService');

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const origin = originInput.value.trim();
    const dest = destInput.value.trim();
    const service = serviceSelect.options[serviceSelect.selectedIndex].text;

    // Validação de campos vazios
    if (!name || !phone || !origin || !dest || serviceSelect.value === "") {
      alert('Por favor, preencha todos os campos obrigatórios para receber o seu orçamento.');
      return;
    }

    // Validação simplificada de telemóvel de Portugal
    // Aceita formatos com ou sem +351, 9 dígitos normais (geralmente começam com 9, mas aceita 2 ou 3 fixos também)
    const phoneClean = phone.replace(/[\s\-\(\)]/g, '');
    const phoneRegex = /^(?:\+351)?(?:9[1236][0-9]{7}|2[0-9]{8}|30[0-9]{7})$/;
    
    // Fazemos um aviso suave se o número parecer inválido mas deixamos prosseguir se o utilizador insistir
    // para evitar bloqueios de conversão no site
    if (phoneClean.length < 9) {
      alert('Por favor, insira um número de telemóvel válido com pelo menos 9 dígitos.');
      phoneInput.focus();
      return;
    }

    // Criar a mensagem estruturada e altamente persuasiva para o WhatsApp
    const whatsappNumber = '351931155320'; // Número oficial da Mudanças Manu
    
    const message = `Olá Mudanças Manu!\nGostaria de solicitar um *Orçamento Sem Compromisso* para a minha mudança. Seguem os dados:\n\n` +
      `👤 *Nome:* ${name}\n` +
      `📞 *Telemóvel:* ${phone}\n` +
      `📍 *Origem:* ${origin}\n` +
      `🏁 *Destino:* ${dest}\n` +
      `📦 *Serviço Pretendido:* ${service}\n\n` +
      `Fico a aguardar a vossa estimativa de preço e disponibilidade. Obrigado!`;

    // Criar o link completo do WhatsApp
    // Para telemóveis, o wa.me funciona perfeitamente abrindo a aplicação ou o WhatsApp Web
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    // Redireciona o utilizador
    window.open(whatsappUrl, '_blank');
  });
}

/**
 * 4. Fallback Dinâmico de Logotipo
 * Caso o ficheiro public/logo.webp não exista ou falhe a carregar,
 * oculta o elemento de imagem e mostra o logotipo em vetor SVG.
 */
function initLogoFallback() {
  const logoImgs = document.querySelectorAll('.logo-img');
  
  logoImgs.forEach(img => {
    img.addEventListener('error', () => {
      const container = img.parentElement;
      if (!container) return;

      // Oculta a imagem com erro
      img.style.display = 'none';

      // Verifica se o fallback já foi criado para evitar duplicados
      if (container.querySelector('.logo-fallback')) return;

      // Cria a estrutura do logotipo de fallback (MANU MUDANÇAS) em texto e SVG
      const fallback = document.createElement('div');
      fallback.className = 'logo-fallback';
      fallback.innerHTML = `
        <div class="icon-box">M</div>
        <span>MANU <strong class="orange-text">MUDANÇAS</strong></span>
      `;
      
      container.appendChild(fallback);
    });
  });
}

/**
 * 5. Janelas Modais (Políticas de Privacidade e Termos de Uso)
 * Abre e fecha os modais informativos no rodapé.
 */
function initModals() {
  const modalLinks = document.querySelectorAll('[data-modal]');
  const closeButtons = document.querySelectorAll('.modal-close');
  const modals = document.querySelectorAll('.modal');

  modalLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('data-modal');
      const targetModal = document.getElementById(targetId);
      if (targetModal) {
        targetModal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Impede scroll ao fundo
      }
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      modals.forEach(modal => modal.classList.remove('open'));
      document.body.style.overflow = '';
    });
  });

  // Fecha clicando fora da caixa do modal
  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });
}
