// Lista dos vídeos da página. Para trocar um vídeo, mude só "arquivo", "capa" e "dur".
// "id" é a chave no banco: não mude depois que as pessoas começarem a votar.
// Vários itens com o mesmo "reel" viram um bloco só, com abas de trilha.
const v = (id, reel, titulo, trilha, dur) => ({ id, reel, titulo, trilha, arquivo: `media/${id}.mp4`, capa: `media/${id}.jpg`, dur });
window.VIDEOS = [
  v('r01-a', 1, 'Novo demais', 'Trilha A', '0:36'),
  v('r01-b', 1, 'Novo demais', 'Trilha B', '0:36'),
  v('r06-a', 6, 'Vai viver aquilo', 'Trilha A', '0:46'),
  v('r06-b', 6, 'Vai viver aquilo', 'Trilha B', '0:46'),
  v('r07', 7, 'A vida de quem?', '', '0:27'),
  v('r08', 8, 'O que mudou', '', '0:34'),
  v('r09', 9, 'Pergunta de 2 mil anos', '', '0:32'),
  v('r11-percussao', 11, 'Filosofia também é isso', 'Percussão', '0:26'),
  v('r11-brasileira', 11, 'Filosofia também é isso', 'Brasileira', '0:26'),
  v('r11-cinema', 11, 'Filosofia também é isso', 'Cinema', '0:26'),
  v('r12', 12, 'Erros de gravação', '', '0:37'),
  v('r13', 13, 'Sucesso (xadrez)', '', '0:29'),
  v('r14', 14, 'Dentro dessa casa', '', '0:38'),
  v('r15-filme', 15, 'A carta não chegou', 'Com filme', '0:36'),
  v('r15-anuncio-violao', 15, 'A carta não chegou', 'Anúncio com violão', '0:38'),
  v('r15-anuncio-aventura', 15, 'A carta não chegou', 'Anúncio com aventura', '0:38'),
  v('r16', 16, 'Ninguém começa pronto', '', '0:33'),
  v('r17', 17, 'Tudo certo na lista', '', '0:30'),
  v('r18', 18, 'Vaga aberta', '', '0:32'),
  v('r23', 23, 'Quem você quer ser?', '', '0:33'),
  v('r24', 24, 'Qual caminho eu sigo?', '', '0:29'),
  v('r25', 25, 'Era só um monte de tábua', '', '0:35'),
  v('r26', 26, 'Daqui a um ano, quem é você?', '', '0:31'),
];
