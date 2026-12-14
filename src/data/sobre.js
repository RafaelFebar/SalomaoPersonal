// Textos provisórios — substituir pelo material oficial do Pedro.
// No manifesto, a palavra entre *asteriscos* recebe o destaque em serifa itálica.

import { contatos } from './contatos'

export const sobre = {
  label: 'Sobre',
  manifesto: 'Eu não monto treinos. Eu construo *rotinas* que mudam a forma como você vive.',
  foto: null,
  legenda: contatos.cidade,
  paragrafos: [
    'Sou Pedro Salomão, personal trainer em São Paulo. Comecei no esporte cedo e transformei essa paixão em profissão ao entender que treinar bem não é sobre intensidade a qualquer custo, e sim sobre método, constância e acompanhamento de perto.',
    'Cada aluno chega com uma história, uma rotina e um objetivo diferentes. Meu trabalho é traduzir isso em um plano claro, ajustado semana a semana, para que o resultado venha com segurança e, principalmente, para ficar.',
  ],
  credenciais: [
    { titulo: 'Formação', valor: 'Bacharel em Educação Física pela *Unesp*' },
    { titulo: 'Registro', valor: contatos.cref },
    { titulo: 'Especialidade', valor: 'Força, hipertrofia e emagrecimento' },
    { titulo: 'Atendimento', valor: 'Presencial e online' },
  ],
  assinatura: 'Pedro Salomão',
  numeros: [
    { valor: 6, prefixo: '+', label: 'Anos de experiência' },
    { valor: 100, prefixo: '+', label: 'Alunos acompanhados' },
    { icone: 'halter', label: 'Treinos personalizados' },
  ],
}
