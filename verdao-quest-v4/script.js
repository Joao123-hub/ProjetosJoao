// Banco completo com bastante missões por atleta e campeonato
const bancoAtletas = {
    goleiro: {
        nome: 'Weverton',
        posicao: 'GOLEIRO • CAMISA 21',
        avatar: '🧤',
        punicoes: [
            { motivo: 'Cartão Amarelo (Cera)', desconto: 30 }
        ],
        missoes: [
            { id: 1, camp: 'brasileirao', campNome: 'BRASILEIRÃO', titulo: 'Realizar saída de bola limpa sob pressão', dificuldade: 'Fácil', xp: 80, validada: false },
            { id: 2, camp: 'brasileirao', campNome: 'BRASILEIRÃO', titulo: 'Terminar o jogo sem sofrer gols (Clean Sheet)', dificuldade: 'Média', xp: 150, validada: false },
            { id: 3, camp: 'brasileirao', campNome: 'BRASILEIRÃO', titulo: 'Fazer pelo menos 4 defesas difíceis na partida', dificuldade: 'Média', xp: 160, validada: false },
            { id: 4, camp: 'libertadores', campNome: 'LIBERTADORES', titulo: 'Defender uma cobrança de pênalti', dificuldade: 'Difícil', xp: 350, validada: false },
            { id: 5, camp: 'libertadores', campNome: 'LIBERTADORES', titulo: 'Manter 100% de aproveitamento nas bolas aéreas', dificuldade: 'Média', xp: 180, validada: false },
            { id: 6, camp: 'libertadores', campNome: 'LIBERTADORES', titulo: 'Não sofrer gols jogando fora de casa', dificuldade: 'Difícil', xp: 290, validada: false },
            { id: 7, camp: 'copadobrasil', campNome: 'COPA DO BRASIL', titulo: 'Acertar 85% dos lançamentos longos', dificuldade: 'Fácil', xp: 90, validada: false },
            { id: 8, camp: 'copadobrasil', campNome: 'COPA DO BRASIL', titulo: 'Ser eleito o melhor em campo na classificação', dificuldade: 'Difícil', xp: 320, validada: false }
        ]
    },
    zagueiro: {
        nome: 'Gustavo Gómez',
        posicao: 'ZAGUEIRO • CAPITÃO',
        avatar: '🛡️',
        punicoes: [
            { motivo: 'Cartão Amarelo (Falta tática)', desconto: 30 },
            { motivo: 'Cartão Vermelho (Libertadores)', desconto: 90 }
        ],
        missoes: [
            { id: 9, camp: 'brasileirao', campNome: 'BRASILEIRÃO', titulo: 'Vencer 6 duelos aéreos defensivos', dificuldade: 'Fácil', xp: 90, validada: false },
            { id: 10, camp: 'brasileirao', campNome: 'BRASILEIRÃO', titulo: 'Terminar a partida sem cometer nenhuma falta', dificuldade: 'Média', xp: 160, validada: false },
            { id: 11, camp: 'brasileirao', campNome: 'BRASILEIRÃO', titulo: 'Acertar 92% dos passes na construção', dificuldade: 'Fácil', xp: 85, validada: false },
            { id: 12, camp: 'libertadores', campNome: 'LIBERTADORES', titulo: 'Marcar um gol de cabeça em escanteio', dificuldade: 'Difícil', xp: 330, validada: false },
            { id: 13, camp: 'libertadores', campNome: 'LIBERTADORES', titulo: 'Bloquear 3 finalizações dentro da área', dificuldade: 'Média', xp: 190, validada: false },
            { id: 14, camp: 'copadobrasil', campNome: 'COPA DO BRASIL', titulo: 'Realizar 5 desarmes limpos no jogo', dificuldade: 'Média', xp: 150, validada: false },
            { id: 15, camp: 'copadobrasil', campNome: 'COPA DO BRASIL', titulo: 'Garantir classificação sem sofrer gols', dificuldade: 'Difícil', xp: 280, validada: false }
        ]
    },
    meia: {
        nome: 'Raphael Veiga',
        posicao: 'MEIA-ATACANTE • CAMISA 23',
        avatar: '🎯',
        punicoes: [],
        missoes: [
            { id: 16, camp: 'brasileirao', campNome: 'BRASILEIRÃO', titulo: 'Criar 3 chances claras de gol na partida', dificuldade: 'Média', xp: 150, validada: false },
            { id: 17, camp: 'brasileirao', campNome: 'BRASILEIRÃO', titulo: 'Converter cobrança de pênalti', dificuldade: 'Fácil', xp: 100, validada: false },
            { id: 18, camp: 'brasileirao', campNome: 'BRASILEIRÃO', titulo: 'Marcar 1 gol e dar 1 assistência no mesmo jogo', dificuldade: 'Difícil', xp: 340, validada: false },
            { id: 19, camp: 'libertadores', campNome: 'LIBERTADORES', titulo: 'Marcar um gol de falta ou de fora da área', dificuldade: 'Difícil', xp: 360, validada: false },
            { id: 20, camp: 'libertadores', campNome: 'LIBERTADORES', titulo: 'Dar 2 assistências na fase de grupos', dificuldade: 'Média', xp: 210, validada: false },
            { id: 21, camp: 'copadobrasil', campNome: 'COPA DO BRASIL', titulo: 'Acertar 90% dos passes no terço final', dificuldade: 'Fácil', xp: 95, validada: false },
            { id: 22, camp: 'copadobrasil', campNome: 'COPA DO BRASIL', titulo: 'Marcar gol decisivo no mata-mata', dificuldade: 'Difícil', xp: 310, validada: false }
        ]
    },
    atacante: {
        nome: 'Estêvão',
        posicao: 'ATACANTE • CAMISA 41',
        avatar: '⚽',
        punicoes: [
            { motivo: 'Cartão Amarelo (Reclamação)', desconto: 30 }
        ],
        missoes: [
            { id: 23, camp: 'brasileirao', campNome: 'BRASILEIRÃO', titulo: 'Finalizar 4 vezes no alvo', dificuldade: 'Fácil', xp: 95, validada: false },
            { id: 24, camp: 'brasileirao', campNome: 'BRASILEIRÃO', titulo: 'Fazer 2 gols (Doblete) no Allianz Parque', dificuldade: 'Difícil', xp: 360, validada: false },
            { id: 25, camp: 'brasileirao', campNome: 'BRASILEIRÃO', titulo: 'Completar 6 dribles certos na partida', dificuldade: 'Média', xp: 160, validada: false },
            { id: 26, camp: 'libertadores', campNome: 'LIBERTADORES', titulo: 'Decidir partida eliminatória com gol ou assistência', dificuldade: 'Difícil', xp: 400, validada: false },
            { id: 27, camp: 'libertadores', campNome: 'LIBERTADORES', titulo: 'Sofrer um pênalti em jogada individual', dificuldade: 'Média', xp: 180, validada: false },
            { id: 28, camp: 'copadobrasil', campNome: 'COPA DO BRASIL', titulo: 'Fazer 1 gol nos primeiros 20 minutos de jogo', dificuldade: 'Média', xp: 190, validada: false },
            { id: 29, camp: 'copadobrasil', campNome: 'COPA DO BRASIL', titulo: 'Participar diretamente de 3 gols na eliminatória', dificuldade: 'Difícil', xp: 380, validada: false }
        ]
    }
};

// Banco de clubes interessados divididos por faixa de nível/experiência
const clubesPorFaixa = {
    iniciante: [ // Níveis 1 a 3 (Ferro)
        { nome: 'Guarani FC', liga: 'Série B' },
        { nome: 'Ponte Preta', liga: 'Série B' },
        { nome: 'Novorizontino', liga: 'Série B' },
        { nome: 'Mirassol', liga: 'Série A' },
        { nome: 'Ituano', liga: 'Série C' }
    ],
    intermediario: [ // Níveis 4 a 6 (Bronze / Prata)
        { nome: 'Red Bull Bragantino', liga: 'Série A' },
        { nome: 'Athletico-PR', liga: 'Série A' },
        { nome: 'Bahia', liga: 'Série A' },
        { nome: 'Sporting CP', liga: 'Portugal' },
        { nome: 'Benfica', liga: 'Portugal' }
    ],
    avancado: [ // Níveis 7 a 10 (Ouro / Platina)
        { nome: 'West Ham', liga: 'Premier League' },
        { nome: 'Brighton', liga: 'Premier League' },
        { nome: 'Real Betis', liga: 'La Liga' },
        { nome: 'Atalanta', liga: 'Serie A Itália' },
        { nome: 'Monaco', liga: 'Ligue 1' }
    ],
    elite: [ // Nível 11+ (Diamante ao Radiante)
        { nome: 'Real Madrid', liga: 'La Liga' },
        { nome: 'Manchester City', liga: 'Premier League' },
        { nome: 'Chelsea', liga: 'Premier League' },
        { nome: 'Arsenal', liga: 'Premier League' },
        { nome: 'Bayern de Munique', liga: 'Bundesliga' }
    ]
};

let atletaAtual = 'goleiro';
let campeonatoFiltro = 'todos';

// Elos estilo Valorant
const obterEloValorant = (nivel) => {
    const elos = [
        'FERRO I', 'FERRO II', 'FERRO III',
        'BRONZE I', 'BRONZE II', 'BRONZE III',
        'PRATA I', 'PRATA II', 'PRATA III',
        'OURO I', 'OURO II', 'OURO III',
        'PLATINA I', 'PLATINA II', 'PLATINA III',
        'DIAMANTE I', 'DIAMANTE II', 'DIAMANTE III',
        'ASCENDENTE I', 'ASCENDENTE II', 'ASCENDENTE III',
        'IMORTAL I', 'IMORTAL II', 'IMORTAL III',
        'RADIANTE'
    ];
    return elos[Math.min(nivel - 1, elos.length - 1)];
};

// XP crescente por nível
const calcularNivelProgressivo = (xpLiquido) => {
    const xpSeguro = Math.max(0, xpLiquido);
    let nivel = 1;
    let xpRestante = xpSeguro;
    let custoProximoNivel = 100;

    while (xpRestante >= custoProximoNivel) {
        xpRestante -= custoProximoNivel;
        nivel++;
        custoProximoNivel += 75;
    }

    return { nivel, xpNoNivel: xpRestante, custoProximoNivel, xpSeguro };
};

// Sorteia 3 clubes interessados com base no nível atual do jogador
const atualizarClubesInteressados = (nivel) => {
    let pool = clubesPorFaixa.iniciante;
    if (nivel >= 4 && nivel <= 6) pool = clubesPorFaixa.intermediario;
    else if (nivel >= 7 && nivel <= 10) pool = clubesPorFaixa.avancado;
    else if (nivel >= 11) pool = clubesPorFaixa.elite;

    // Embaralha e pega 3 clubes aleatórios
    const embaralhado = [...pool].sort(() => Math.random() - 0.5).slice(0, 3);

    const listaClubesEl = document.getElementById('lista-clubes');
    listaClubesEl.innerHTML = '';

    embaralhado.forEach(clube => {
        const div = document.createElement('div');
        div.className = 'clube-item';
        div.innerHTML = `
            <span>🏟️ <strong>${clube.nome}</strong></span>
            <span class="clube-liga">${clube.liga}</span>
        `;
        listaClubesEl.appendChild(div);
    });
};

// Login
const telaLogin = document.getElementById('tela-login');
const painelPrincipal = document.getElementById('painel-principal');
const formLogin = document.getElementById('form-login');
const seletorLoginAtleta = document.getElementById('login-atleta');
const btnSair = document.getElementById('btn-sair');

const entrarNoSistema = () => {
    atletaAtual = seletorLoginAtleta.value;
    campeonatoFiltro = 'todos';

    document.querySelectorAll('.btn-filtro').forEach(b => b.classList.remove('ativo'));
    document.querySelector('.btn-filtro[data-camp="todos"]').classList.add('ativo');

    telaLogin.classList.add('oculto');
    painelPrincipal.classList.remove('oculto');
    atualizarPainel();
};

formLogin.addEventListener('submit', (e) => {
    e.preventDefault();
    entrarNoSistema();
});

window.entrarRapido = () => {
    entrarNoSistema();
};

btnSair.addEventListener('click', () => {
    painelPrincipal.classList.add('oculto');
    telaLogin.classList.remove('oculto');
});

// Atualiza interface
const atualizarPainel = () => {
    const dados = bancoAtletas[atletaAtual];

    document.getElementById('avatar-jogador').textContent = dados.avatar;
    document.getElementById('nome-atleta-exibicao').textContent = dados.nome;
    document.getElementById('posicao-atleta-exibicao').textContent = dados.posicao;

    let totalGeral = dados.missoes.length;
    let validadasGeral = 0;
    let xpBruto = 0;

    dados.missoes.forEach(m => {
        if (m.validada) {
            validadasGeral++;
            xpBruto += m.xp;
        }
    });

    // Punições
    let totalDescontos = 0;
    const listaPunicoesEl = document.getElementById('lista-punicoes-atleta');
    listaPunicoesEl.innerHTML = '';

    if (dados.punicoes.length === 0) {
        listaPunicoesEl.innerHTML = '<p class="sem-registro">Nenhuma infração registrada.</p>';
    } else {
        dados.punicoes.forEach(p => {
            totalDescontos += p.desconto;
            const div = document.createElement('div');
            div.className = 'item-sumula';
            div.innerHTML = `<span>${p.motivo}</span><strong>-${p.desconto} XP</strong>`;
            listaPunicoesEl.appendChild(div);
        });
    }

    const xpLiquido = Math.max(0, xpBruto - totalDescontos);

    document.getElementById('cont-total').textContent = totalGeral;
    document.getElementById('cont-concluidas').textContent = validadasGeral;
    document.getElementById('cont-pendentes').textContent = totalGeral - validadasGeral;

    const prog = calcularNivelProgressivo(xpLiquido);
    document.getElementById('nivel-atual').textContent = prog.nivel;
    document.getElementById('elo-atual').textContent = obterEloValorant(prog.nivel);
    document.getElementById('xp-atual').textContent = prog.xpNoNivel;
    document.getElementById('xp-necessario').textContent = prog.custoProximoNivel;
    document.getElementById('xp-total-geral').textContent = prog.xpSeguro;

    const porcentagem = Math.min(100, Math.round((prog.xpNoNivel / prog.custoProximoNivel) * 100));
    document.getElementById('barra-xp').style.width = `${porcentagem}%`;

    // Atualiza clubes interessados conforme o nível
    atualizarClubesInteressados(prog.nivel);

    // Renderiza missões
    const listaEl = document.getElementById('lista-missoes');
    listaEl.innerHTML = '';

    const missoesFiltradas = campeonatoFiltro === 'todos'
        ? dados.missoes
        : dados.missoes.filter(m => m.camp === campeonatoFiltro);

    missoesFiltradas.forEach(missao => {
        const div = document.createElement('div');
        div.className = `missao-item ${missao.validada ? 'validada' : ''}`;

        div.innerHTML = `
            <div>
                <div class="missao-topo">
                    <span class="missao-camp">${missao.campNome}</span>
                    <span class="missao-xp">+${missao.xp} XP</span>
                </div>
                <p class="missao-desc">${missao.titulo}</p>
                <p class="missao-dif">Dificuldade: ${missao.dificuldade}</p>
            </div>
            <button 
                class="btn-concluir ${missao.validada ? 'feito' : ''}" 
                ${missao.validada ? 'disabled' : `onclick="iniciarAnalise(${missao.id})"`}>
                ${missao.validada ? 'VALIDADO COM SUCESSO' : 'CONCLUIR MISSÃO'}
            </button>
        `;

        listaEl.appendChild(div);
    });
};

// Modal de Análise
const modalAnalise = document.getElementById('modal-analise');
const estadoCarregando = document.getElementById('estado-carregando');
const estadoValidado = document.getElementById('estado-validado');
const badgeXpGanho = document.getElementById('badge-xp-ganho');
const btnFecharModal = document.getElementById('btn-fechar-modal');

window.iniciarAnalise = (idMissao) => {
    const missao = bancoAtletas[atletaAtual].missoes.find(m => m.id === idMissao);
    if (!missao || missao.validada) return;

    estadoCarregando.classList.remove('oculto');
    estadoValidado.classList.add('oculto');
    modalAnalise.classList.remove('oculto');

    setTimeout(() => {
        missao.validada = true;
        estadoCarregando.classList.add('oculto');
        badgeXpGanho.textContent = `+${missao.xp} XP`;
        estadoValidado.classList.remove('oculto');
        atualizarPainel();
    }, 1400);
};

btnFecharModal.addEventListener('click', () => {
    modalAnalise.classList.add('oculto');
});

// Filtros de campeonato
document.querySelectorAll('.btn-filtro').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.btn-filtro').forEach(b => b.classList.remove('ativo'));
        btn.classList.add('ativo');
        campeonatoFiltro = btn.dataset.camp;
        atualizarPainel();
    });
});
