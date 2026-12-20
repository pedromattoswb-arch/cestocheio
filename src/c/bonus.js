// Cesto Cheio · bônus do Completo
// Tabela de tempo e temperatura: [alimento, °C, minutos, dica]
const TABELA = [
  ['Batata palito fresca', 200, '18–22', 'Sacuda a cada 5 min'], ['Batata palito congelada', 200, '15–18', 'Não descongele'], ['Batata-doce em palitos', 200, '18–20', 'Não empilhe'], ['Mandioca cozida', 200, '18–22', 'Seque antes'],
  ['Coxa e sobrecoxa', 190, '28–32', 'Termine com a pele para cima'], ['Asinha / drumet', 200, '20–24', 'Vire na metade'], ['Filé de peito', 200, '12–16', 'Abra para ficar fino'], ['Frango inteiro até 1,5 kg', 180, '50–60', 'Comece com o peito para baixo'],
  ['Picanha em fatias', 200, '14–18', 'Sal grosso só na hora'], ['Hambúrguer 150 g', 200, '10–12', 'Furo no meio'], ['Bife fino', 200, '6–8', 'Não precisa virar'], ['Linguiça toscana', 200, '15–18', 'Fure antes'], ['Bacon em fatias', 180, '7–9', 'Água no fundo'],
  ['Filé de tilápia', 200, '10–12', 'Papel-manteiga'], ['Salmão em posta', 190, '10–13', 'Pele para baixo'], ['Camarão', 200, '6–8', 'Não passe do ponto'],
  ['Ovo cozido', 150, '10–13', 'Banho gelado depois'], ['Pão de queijo congelado', 180, '15–18', 'Direto do freezer'], ['Nuggets congelados', 200, '10–12', 'Sacuda na metade'], ['Pastel cru', 190, '9–11', 'Borrife óleo'], ['Coxinha congelada', 200, '15–20', 'Borrife óleo'],
  ['Brócolis', 200, '8–10', 'Azeite e alho'], ['Legumes em cubos', 200, '15–20', 'Corte do mesmo tamanho'], ['Milho na espiga', 200, '12–15', 'Manteiga'], ['Abóbora em cubos', 190, '18–22', 'Com casca'],
  ['Pizza pronta (reaquecer)', 180, '4–6', 'Fica crocante de novo'], ['Pão francês amanhecido', 200, '3–4', 'Borrife água'], ['Bolo em forma pequena', 160, '25–35', 'Cubra com alumínio no início'], ['Cookies', 170, '9–11', 'Endurecem ao esfriar'], ['Brownie', 160, '22–28', 'Centro úmido']
];
// Conversor forno → air fryer: reduz 20 °C e ~25% do tempo
const MOLHOS = [
  ['Maionese de alho', 'Bata 1 ovo, 1 dente de alho e sal no mixer, adicione 1 xícara de óleo em fio até firmar e finalize com limão.'],
  ['Molho de mostarda e mel', '3 colheres de sopa de mostarda, 2 de mel, 1 de maionese e uma pitada de sal.'],
  ['Barbecue caseiro', '1/2 xícara de ketchup, 2 colheres de sopa de açúcar mascavo, 1 de vinagre, 1 de shoyu e páprica defumada. Ferva 5 min.'],
  ['Molho tártaro', '1/2 xícara de maionese, 1 colher de sopa de picles picado, 1 de cebola picada, salsinha e limão.'],
  ['Chimichurri', 'Salsinha, orégano seco, alho, pimenta calabresa, 1/2 xícara de azeite, 2 colheres de sopa de vinagre e sal.'],
  ['Vinagrete', 'Tomate, cebola e pimentão picados, cheiro-verde, azeite, vinagre e sal.'],
  ['Molho de iogurte com ervas', '1 pote de iogurte natural, alho, hortelã ou cebolinha, limão e sal.'],
  ['Molho de queijo (cheddar)', '1 xícara de leite, 1 colher de sopa de manteiga, 1 de farinha e 1 xícara de cheddar. Mexa até engrossar.'],
  ['Molho rosé', '3 colheres de sopa de maionese, 1 de ketchup e gotas de limão.'],
  ['Molho de tomate rápido', 'Refogue alho no azeite, junte 1 lata de tomate pelado, sal e manjericão. Cozinhe 10 min.'],
  ['Molho agridoce', '1/2 xícara de suco de abacaxi, 2 colheres de sopa de ketchup, 1 de açúcar, 1 de vinagre e 1 colher de chá de amido. Ferva até engrossar.'],
  ['Molho de alho e limão (para peixe)', '3 colheres de sopa de manteiga derretida, 2 dentes de alho, suco de 1 limão e salsinha.'],
  ['Pesto', 'Manjericão, 1/3 xícara de castanhas, 1/3 xícara de parmesão, 1 dente de alho e azeite até formar uma pasta.'],
  ['Molho de amendoim', '3 colheres de sopa de pasta de amendoim, 1 de shoyu, 1 de mel, limão e água até ficar cremoso.'],
  ['Molho de pimenta caseiro', 'Pimentas dedo-de-moça sem sementes, alho, vinagre, sal e um pouco de açúcar batidos.'],
  ['Guacamole', '1 abacate amassado, tomate, cebola roxa, coentro, limão e sal.'],
  ['Requeijão de corte rápido para gratinar', '1 xícara de leite, 1 colher de sopa de amido, 1 de manteiga e 1/2 xícara de queijo. Mexa até engrossar.'],
  ['Molho branco (bechamel)', '2 colheres de sopa de manteiga, 2 de farinha, 2 xícaras de leite, sal e noz-moscada.'],
  ['Shoyu adocicado (teriyaki)', '1/2 xícara de shoyu, 2 colheres de sopa de açúcar, 1 de mel, gengibre e 1 colher de chá de amido. Ferva.'],
  ['Molho de ervas para salada', 'Azeite, vinagre, mostarda, mel, sal e ervas secas. Chacoalhe num pote.'],
  ['Calda de chocolate', '1/2 xícara de chocolate em pó, 1/2 xícara de açúcar, 1/2 xícara de leite e 1 colher de sopa de manteiga. Ferva 3 min.'],
  ['Calda de caramelo', 'Derreta 1 xícara de açúcar até dourar e junte 1/2 xícara de água quente com cuidado.'],
  ['Doce de leite cremoso', 'Cozinhe 1 lata de leite condensado fechada na pressão por 25 min coberta de água. Espere esfriar antes de abrir.'],
  ['Cobertura de cream cheese', '150 g de cream cheese, 3 colheres de sopa de açúcar de confeiteiro e baunilha.']
];
const TEMPEROS = [
  ['Tempero para frango', 'Alho, sal, páprica doce, cúrcuma, limão e ervas secas.'], ['Tempero para carne', 'Sal grosso, alho, pimenta-do-reino e alecrim.'],
  ['Tempero para peixe', 'Sal, limão, alho, salsinha e pimenta-do-reino branca.'], ['Tempero para porco', 'Alho, limão, sal, cominho e mostarda.'],
  ['Tempero para batata', 'Azeite, sal, páprica defumada, alho em pó e alecrim.'], ['Tempero para legumes', 'Azeite, sal, orégano, alho e um fio de balsâmico.']
];
const LIMPEZA = [
  'Espere a air fryer esfriar e desligue da tomada.', 'Cesto e gaveta: água morna, detergente e esponja macia (nada de palha de aço).',
  'Gordura grudada: deixe de molho 15 min com água quente e bicarbonato.', 'Resistência: com a air fryer fria e de cabeça para baixo, passe uma escova macia seca.',
  'Por fora: pano úmido com detergente neutro.', 'Cheiro: asse 1 limão em rodelas com um pouco de água por 5 min a 180 °C.',
  'Fumaça ao assar bacon ou carne gorda: coloque 2 colheres de sopa de água no fundo da gaveta.', 'Papel-manteiga: só com comida em cima, nunca solto com a air fryer vazia.'
];
module.exports = { TABELA, MOLHOS, TEMPEROS, LIMPEZA };
