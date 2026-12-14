// Planos e preços provisórios — substituir pelos valores reais do Pedro.

export const planos = {
  label: 'Planos',
  titulo: 'Escolha seu *plano*',
  intro: 'Presencial ou online. Escolha a frequência que cabe na sua rotina.',
  nota: 'Todos os planos começam com uma conversa e uma avaliação física.',
  botao: 'Escolher plano',
  selecionado: 'Plano selecionado',
  modalidades: [
    {
      id: 'presencial',
      nome: 'Presencial',
      planos: [
        {
          id: 'presencial-inicio',
          nome: 'Início',
          frequencia: '2x por semana',
          valor: 400,
          beneficios: [
            'Treino feito para você',
            'Avaliação física inicial',
            'Acompanhamento em todas as aulas',
            'Suporte pelo WhatsApp',
          ],
        },
        {
          id: 'presencial-consistencia',
          nome: 'Consistência',
          frequencia: '3x por semana',
          valor: 560,
          destaque: true,
          beneficios: [
            'Tudo do plano Início',
            'Nova avaliação a cada 2 meses',
            'Ajustes no treino toda semana',
            'Orientação de rotina e hábitos',
          ],
        },
        {
          id: 'presencial-performance',
          nome: 'Performance',
          frequencia: '4x por semana',
          valor: 700,
          beneficios: [
            'Tudo do plano Consistência',
            'Evolução mais rápida',
            'Relatório mensal de progresso',
            'Prioridade nos horários',
          ],
        },
        {
          id: 'presencial-evolucao',
          nome: 'Evolução máxima',
          frequencia: '5x por semana',
          valor: 820,
          beneficios: [
            'Tudo do plano Performance',
            'Acompanhamento quase diário',
            'Nova avaliação todo mês',
            'Atenção total ao seu objetivo',
          ],
        },
      ],
    },
    {
      id: 'online',
      nome: 'Online',
      planos: [
        {
          id: 'online-mensal',
          nome: 'Mensal',
          frequencia: 'Plano de 1 mês',
          valor: 150,
          beneficios: [
            'Treino feito para você',
            'Vídeos de cada exercício',
            'Novo treino todo mês',
            'Suporte pelo WhatsApp',
          ],
        },
        {
          id: 'online-trimestral',
          nome: 'Trimestral',
          frequencia: 'Plano de 3 meses',
          valor: 130,
          destaque: true,
          beneficios: [
            'Tudo do plano Mensal',
            'Check-in toda semana',
            'Avaliação online todo mês',
            'Economia de R$ 60',
          ],
        },
        {
          id: 'online-semestral',
          nome: 'Semestral',
          frequencia: 'Plano de 6 meses',
          valor: 120,
          beneficios: [
            'Tudo do plano Trimestral',
            'Acompanhamento de longo prazo',
            'Prioridade no suporte',
            'Economia de R$ 180',
          ],
        },
      ],
    },
  ],
}
