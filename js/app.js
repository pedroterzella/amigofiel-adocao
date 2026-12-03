/**
 * AmigoFiel — Script Principal de Interatividade e Acessibilidade
 * Cobre: Modo Claro/Escuro, Controle de Fonte, Painel de Leitura,
 * Carrossel Acessível, Filtro por Abas + Busca e Validação de Formulários.
 */

(function inicializarAplicacao() {
  'use strict';

  const CHAVES_STORAGE = Object.freeze({
    TEMA: 'amigofiel_tema',
    ESCALA_FONTE: 'amigofiel_escala_fonte',
    ESPACAMENTO: 'amigofiel_espacamento',
    PAUSAR_ANIMACAO: 'amigofiel_pausar_animacao',
  });

  const LIMITES_FONTE = Object.freeze({
    MIN: 90,
    PADRAO: 100,
    MAX: 125,
    PASSO: 10,
  });

  const temaUrl = new URLSearchParams(window.location.search).get('tema');

  const estado = {
    tema: temaUrl === 'dark' || temaUrl === 'light' ? temaUrl : (localStorage.getItem(CHAVES_STORAGE.TEMA) || 'light'),
    escalaFonte: Number(localStorage.getItem(CHAVES_STORAGE.ESCALA_FONTE)) || LIMITES_FONTE.PADRAO,
    espacamentoAmpliado: localStorage.getItem(CHAVES_STORAGE.ESPACAMENTO) === 'true',
    pausarAnimacao: localStorage.getItem(CHAVES_STORAGE.PAUSAR_ANIMACAO) === 'true',
    slideAtual: 0,
    categoriaAtiva: 'todos',
    termoBusca: '',
    intervaloCarrossel: null,
  };

  /* ========================================================================
     1. Acessibilidade: Tema Claro/Escuro, Escala de Fonte e Painel de Opções
     ======================================================================== */
  function aplicarTema(tema) {
    estado.tema = tema === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', estado.tema);
    localStorage.setItem(CHAVES_STORAGE.TEMA, estado.tema);

    const btnTema = document.getElementById('btn-tema');
    const iconeTema = document.getElementById('icone-tema');
    const textoTema = document.getElementById('texto-tema');

    if (!btnTema || !iconeTema || !textoTema) return;

    const modoEscuroAtivo = estado.tema === 'dark';
    btnTema.setAttribute('aria-pressed', String(modoEscuroAtivo));
    iconeTema.textContent = modoEscuroAtivo ? '☀️' : '🌙';
    textoTema.textContent = modoEscuroAtivo ? 'Modo Claro' : 'Modo Escuro';
  }

  function aplicarEscalaFonte(novaEscala) {
    const escalaLimitada = Math.min(LIMITES_FONTE.MAX, Math.max(LIMITES_FONTE.MIN, novaEscala));
    estado.escalaFonte = escalaLimitada;
    document.documentElement.style.setProperty('--escala-fonte', `${escalaLimitada}%`);
    localStorage.setItem(CHAVES_STORAGE.ESCALA_FONTE, String(escalaLimitada));
  }

  function inicializarAcessibilidade() {
    aplicarTema(estado.tema);
    aplicarEscalaFonte(estado.escalaFonte);

    const btnTema = document.getElementById('btn-tema');
    if (btnTema) {
      btnTema.addEventListener('click', () => {
        aplicarTema(estado.tema === 'dark' ? 'light' : 'dark');
      });
    }

    const btnDiminuir = document.getElementById('btn-fonte-diminuir');
    const btnPadrao = document.getElementById('btn-fonte-padrao');
    const btnAumentar = document.getElementById('btn-fonte-aumentar');

    if (btnDiminuir) {
      btnDiminuir.addEventListener('click', () => aplicarEscalaFonte(estado.escalaFonte - LIMITES_FONTE.PASSO));
    }
    if (btnPadrao) {
      btnPadrao.addEventListener('click', () => aplicarEscalaFonte(LIMITES_FONTE.PADRAO));
    }
    if (btnAumentar) {
      btnAumentar.addEventListener('click', () => aplicarEscalaFonte(estado.escalaFonte + LIMITES_FONTE.PASSO));
    }

    const btnPainel = document.getElementById('btn-painel-acessibilidade');
    const painel = document.getElementById('painel-acessibilidade');
    if (btnPainel && painel) {
      btnPainel.addEventListener('click', () => {
        const aberto = !painel.hidden;
        painel.hidden = aberto;
        btnPainel.setAttribute('aria-expanded', String(!aberto));
      });
    }

    const chkEspacamento = document.getElementById('chk-espacamento');
    if (chkEspacamento) {
      chkEspacamento.checked = estado.espacamentoAmpliado;
      document.body.classList.toggle('espacamento-ampliado', estado.espacamentoAmpliado);
      chkEspacamento.addEventListener('change', () => {
        estado.espacamentoAmpliado = chkEspacamento.checked;
        document.body.classList.toggle('espacamento-ampliado', estado.espacamentoAmpliado);
        localStorage.setItem(CHAVES_STORAGE.ESPACAMENTO, String(estado.espacamentoAmpliado));
      });
    }

    const chkSemAnimacao = document.getElementById('chk-sem-animacao');
    if (chkSemAnimacao) {
      chkSemAnimacao.checked = estado.pausarAnimacao;
      chkSemAnimacao.addEventListener('change', () => {
        estado.pausarAnimacao = chkSemAnimacao.checked;
        localStorage.setItem(CHAVES_STORAGE.PAUSAR_ANIMACAO, String(estado.pausarAnimacao));
        gerenciarRotacaoAutomatica();
      });
    }
  }

  /* ========================================================================
     2. Menu Responsivo Mobile
     ======================================================================== */
  function inicializarMenuMobile() {
    const btnMenu = document.getElementById('btn-menu-mobile');
    const menu = document.getElementById('menu-principal');
    if (!btnMenu || !menu) return;

    btnMenu.addEventListener('click', () => {
      const aberto = menu.classList.toggle('aberto');
      btnMenu.setAttribute('aria-expanded', String(aberto));
    });
  }

  /* ========================================================================
     3. Carrossel de Imagens e Campanhas
     ======================================================================== */
  function mostrarSlide(indice) {
    const slides = document.querySelectorAll('#carrossel-slides .slide');
    const indicadores = document.querySelectorAll('.carrossel-indicadores .indicador');
    if (slides.length === 0) return;

    const total = slides.length;
    estado.slideAtual = ((indice % total) + total) % total;

    slides.forEach((slide, idx) => {
      const ativo = idx === estado.slideAtual;
      slide.hidden = !ativo;
      slide.classList.toggle('ativo', ativo);
    });

    indicadores.forEach((ind, idx) => {
      const ativo = idx === estado.slideAtual;
      ind.classList.toggle('ativo', ativo);
      ind.setAttribute('aria-selected', String(ativo));
    });
  }

  function gerenciarRotacaoAutomatica() {
    if (estado.intervaloCarrossel) {
      clearInterval(estado.intervaloCarrossel);
      estado.intervaloCarrossel = null;
    }

    const prefereMovimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (estado.pausarAnimacao || prefereMovimentoReduzido) return;

    const slides = document.querySelectorAll('#carrossel-slides .slide');
    if (slides.length <= 1) return;

    estado.intervaloCarrossel = setInterval(() => {
      mostrarSlide(estado.slideAtual + 1);
    }, 6500);
  }

  function inicializarCarrossel() {
    const containerCarrossel = document.querySelector('.carrossel-wrapper');
    if (!containerCarrossel) return;

    const btnAnterior = document.getElementById('carrossel-anterior');
    const btnProximo = document.getElementById('carrossel-proximo');
    const indicadores = document.querySelectorAll('.carrossel-indicadores .indicador');

    if (btnAnterior) {
      btnAnterior.addEventListener('click', () => mostrarSlide(estado.slideAtual - 1));
    }
    if (btnProximo) {
      btnProximo.addEventListener('click', () => mostrarSlide(estado.slideAtual + 1));
    }

    indicadores.forEach((ind) => {
      ind.addEventListener('click', () => {
        const alvo = Number(ind.getAttribute('data-slide'));
        mostrarSlide(alvo);
      });
    });

    // Pausa rotação ao passar o mouse ou focar por teclado para garantir leitura tranquila (WCAG 2.2.2)
    containerCarrossel.addEventListener('mouseenter', () => clearInterval(estado.intervaloCarrossel));
    containerCarrossel.addEventListener('mouseleave', gerenciarRotacaoAutomatica);
    containerCarrossel.addEventListener('focusin', () => clearInterval(estado.intervaloCarrossel));
    containerCarrossel.addEventListener('focusout', gerenciarRotacaoAutomatica);

    gerenciarRotacaoAutomatica();
  }

  /* ========================================================================
     4. Abas de Pesquisa + Barra de Busca em Tempo Real + Seleção de Pet
     ======================================================================== */
  function normalizarTexto(texto) {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function filtrarCatalogo() {
    const cartoes = document.querySelectorAll('.cartao-pet');
    const statusPesquisa = document.getElementById('status-pesquisa');
    if (cartoes.length === 0) return;

    const termo = normalizarTexto(estado.termoBusca);
    let visiveis = 0;

    cartoes.forEach((cartao) => {
      const categoria = cartao.getAttribute('data-categoria');
      const ehFilhote = cartao.getAttribute('data-filhote') === 'sim';
      const textoIndexado = normalizarTexto(
        `${cartao.getAttribute('data-busca') || ''} ${cartao.textContent || ''}`
      );

      const bateCategoria =
        estado.categoriaAtiva === 'todos' ||
        (estado.categoriaAtiva === 'filhotes' && ehFilhote) ||
        categoria === estado.categoriaAtiva;

      const bateBusca = termo === '' || textoIndexado.includes(termo);
      const exibir = bateCategoria && bateBusca;

      cartao.hidden = !exibir;
      if (exibir) visiveis += 1;
    });

    if (statusPesquisa) {
      statusPesquisa.textContent =
        visiveis === 0
          ? 'Nenhum pet encontrado com esses filtros. Tente limpar a pesquisa ou trocar de aba.'
          : `Exibindo ${visiveis} ${visiveis === 1 ? 'animal disponível' : 'animais disponíveis'} para adoção.`;
    }
  }

  function inicializarPesquisaECartoes() {
    const abas = document.querySelectorAll('.aba-btn');
    const inputPesquisa = document.getElementById('input-pesquisa');
    const btnLimpar = document.getElementById('btn-limpar-pesquisa');

    abas.forEach((aba) => {
      aba.addEventListener('click', () => {
        estado.categoriaAtiva = aba.getAttribute('data-categoria') || 'todos';
        abas.forEach((item) => {
          const ativa = item === aba;
          item.classList.toggle('ativa', ativa);
          item.setAttribute('aria-selected', String(ativa));
        });
        filtrarCatalogo();
      });
    });

    if (inputPesquisa) {
      inputPesquisa.addEventListener('input', () => {
        estado.termoBusca = inputPesquisa.value;
        if (btnLimpar) btnLimpar.hidden = estado.termoBusca.trim() === '';
        filtrarCatalogo();
      });
    }

    if (btnLimpar && inputPesquisa) {
      btnLimpar.addEventListener('click', () => {
        inputPesquisa.value = '';
        estado.termoBusca = '';
        btnLimpar.hidden = true;
        filtrarCatalogo();
        inputPesquisa.focus();
      });
    }

    // Pré-seleciona o pet no formulário de contato quando o usuário clica em "Quero Adotar"
    const botoesAdotar = document.querySelectorAll('.btn-cartao[data-pet]');
    const selectAssunto = document.getElementById('assunto');
    botoesAdotar.forEach((botao) => {
      botao.addEventListener('click', () => {
        const nomePet = botao.getAttribute('data-pet');
        if (!selectAssunto || !nomePet) return;
        const valorDesejado = `Quero adotar: ${nomePet}`;
        Array.from(selectAssunto.options).forEach((opt) => {
          if (opt.value === valorDesejado) {
            selectAssunto.value = valorDesejado;
          }
        });
      });
    });
  }

  /* ========================================================================
     5. Validação Acessível de Formulários (Contato e Login)
     ======================================================================== */
  function definirErroCampo(campo, elementoErro, mensagem) {
    if (!campo || !elementoErro) return;
    if (mensagem) {
      campo.setAttribute('aria-invalid', 'true');
      elementoErro.textContent = mensagem;
      elementoErro.hidden = false;
    } else {
      campo.removeAttribute('aria-invalid');
      elementoErro.textContent = '';
      elementoErro.hidden = true;
    }
  }

  function emailValido(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim());
  }

  function inicializarFormularioContato() {
    const formContato = document.getElementById('form-contato');
    if (!formContato) return;

    formContato.addEventListener('submit', (evento) => {
      evento.preventDefault();

      const nome = document.getElementById('nome');
      const email = document.getElementById('email');
      const assunto = document.getElementById('assunto');
      const mensagem = document.getElementById('mensagem');
      const feedback = document.getElementById('feedback-contato');

      let valido = true;

      if (!nome.value.trim() || nome.value.trim().length < 3) {
        definirErroCampo(nome, document.getElementById('erro-nome'), 'Por favor, informe seu nome completo.');
        valido = false;
      } else {
        definirErroCampo(nome, document.getElementById('erro-nome'), '');
      }

      if (!emailValido(email.value)) {
        definirErroCampo(email, document.getElementById('erro-email'), 'Informe um endereço de e-mail válido (ex.: nome@dominio.com).');
        valido = false;
      } else {
        definirErroCampo(email, document.getElementById('erro-email'), '');
      }

      if (!assunto.value) {
        definirErroCampo(assunto, document.getElementById('erro-assunto'), 'Selecione um assunto ou pet de interesse.');
        valido = false;
      } else {
        definirErroCampo(assunto, document.getElementById('erro-assunto'), '');
      }

      if (!mensagem.value.trim() || mensagem.value.trim().length < 10) {
        definirErroCampo(mensagem, document.getElementById('erro-mensagem'), 'Escreva uma mensagem com pelo menos 10 caracteres.');
        valido = false;
      } else {
        definirErroCampo(mensagem, document.getElementById('erro-mensagem'), '');
      }

      if (!valido) {
        const primeiroInvalido = formContato.querySelector('[aria-invalid="true"]');
        if (primeiroInvalido) primeiroInvalido.focus();
        if (feedback) feedback.hidden = true;
        return;
      }

      if (feedback) {
        feedback.textContent = `Mensagem enviada com sucesso, ${nome.value.trim()}! Nossa equipe retornará pelo e-mail ${email.value.trim()} em até 24h.`;
        feedback.hidden = false;
      }
      formContato.reset();
    });
  }

  function inicializarFormularioLogin() {
    const formLogin = document.getElementById('form-login');
    const btnMostrarSenha = document.getElementById('btn-mostrar-senha');
    const campoSenha = document.getElementById('login-senha');

    if (btnMostrarSenha && campoSenha) {
      btnMostrarSenha.addEventListener('click', () => {
        const mostrando = campoSenha.type === 'text';
        campoSenha.type = mostrando ? 'password' : 'text';
        btnMostrarSenha.textContent = mostrando ? 'Mostrar' : 'Ocultar';
        btnMostrarSenha.setAttribute('aria-pressed', String(!mostrando));
      });
    }

    if (!formLogin) return;

    formLogin.addEventListener('submit', (evento) => {
      evento.preventDefault();

      const email = document.getElementById('login-email');
      const feedback = document.getElementById('feedback-login');
      let valido = true;

      if (!emailValido(email.value)) {
        definirErroCampo(email, document.getElementById('erro-login-email'), 'Digite um e-mail cadastrado válido.');
        valido = false;
      } else {
        definirErroCampo(email, document.getElementById('erro-login-email'), '');
      }

      if (!campoSenha.value || campoSenha.value.length < 6) {
        definirErroCampo(campoSenha, document.getElementById('erro-login-senha'), 'A senha deve conter no mínimo 6 caracteres.');
        valido = false;
      } else {
        definirErroCampo(campoSenha, document.getElementById('erro-login-senha'), '');
      }

      if (!valido) {
        const primeiroInvalido = formLogin.querySelector('[aria-invalid="true"]');
        if (primeiroInvalido) primeiroInvalido.focus();
        if (feedback) feedback.hidden = true;
        return;
      }

      if (feedback) {
        feedback.textContent = `Login realizado com sucesso! Bem-vindo(a), ${email.value.trim()}. Redirecionando para a página inicial...`;
        feedback.hidden = false;
      }

      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1800);
    });
  }

  inicializarAcessibilidade();
  inicializarMenuMobile();
  inicializarCarrossel();
  inicializarPesquisaECartoes();
  inicializarFormularioContato();
  inicializarFormularioLogin();
})();
