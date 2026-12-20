// Cesto Cheio · extras vendidos como order bump (liberados por cc_<k> = 'ativo')
// Itens: [nome, min, °C, ingredientes, preparo, dica] (lancheira e marmitas)
// Vendas: [nome, rende, custo aprox. do lote (R$), ingredientes, preparo, embalagem/validade]
const EXTRAS = {
  lanche: {
    n: 'Lancheira da Semana', i: '🎒', d: '30 lanches escolares na air fryer, sem ultraprocessados, com o cardápio de 4 semanas e a lista de compras.',
    itens: [
      ['Mini pão de queijo de cenoura', 12, 180, 'Polvilho, cenoura ralada, queijo, ovo, leite', 'Misture, faça bolinhas e asse.', 'Congela cru.'],
      ['Bolinho de banana e aveia', 12, 160, 'Banana, ovo, aveia, canela, fermento', 'Bata e asse em forminhas.', 'Sem açúcar.'],
      ['Nuggets de frango com legumes', 14, 200, 'Frango moído, cenoura, ovo, farinha de rosca', 'Modele, empane e asse.', 'Congele assados.'],
      ['Esfiha de queijo mini', 12, 180, 'Massa de pão, queijo, orégano', 'Recheie, feche e asse.', 'Aguenta até o recreio.'],
      ['Biscoito de polvilho caseiro', 18, 170, 'Polvilho, água, óleo, ovo, sal', 'Escalde, faça tirinhas e asse.', 'Guarde em pote fechado.'],
      ['Muffin de milho', 15, 160, 'Fubá, milho, ovo, leite, queijo, fermento', 'Bata e asse em forminhas.', 'Salgado e macio.'],
      ['Panqueca de banana enrolada', 8, 170, 'Banana, ovo, aveia', 'Asse fina e enrole com pasta de amendoim.', 'Embrulhe em papel-manteiga.'],
      ['Chips de maçã', 20, 150, 'Maçã em lâminas, canela', 'Asse até secar.', 'Crocante sem açúcar.'],
      ['Pão de batata com frango', 18, 170, 'Massa de batata, frango desfiado', 'Recheie e asse.', 'Faça no domingo.'],
      ['Bolinho de arroz com queijo', 15, 200, 'Arroz cozido, ovo, queijo, farinha', 'Modele e asse.', 'Usa sobra do almoço.'],
      ['Cookies de aveia', 10, 170, 'Aveia, banana, uva-passa, canela', 'Amasse, modele e asse.', 'Endurece ao esfriar.'],
      ['Mini pizza de pão sírio', 6, 180, 'Pão sírio pequeno, molho, queijo', 'Monte e asse.', 'Deixe esfriar antes de fechar o pote.'],
      ['Croquete de frango com batata-doce', 15, 200, 'Frango, batata-doce, cebolinha, aveia', 'Modele e asse.', 'Rende 2 semanas congelado.'],
      ['Bolo de cenoura de forminha', 15, 160, 'Cenoura, ovo, óleo, açúcar, farinha, fermento', 'Bata e asse em forminhas.', 'Sem cobertura não derrete.'],
      ['Grão-de-bico crocante', 18, 200, 'Grão-de-bico, azeite, sal', 'Seque, tempere e asse.', 'Substitui o salgadinho.'],
      ['Sanduíche natural tostado', 5, 180, 'Pão integral, frango, cenoura, requeijão', 'Monte e toste.', 'Leve com gelo reutilizável.'],
      ['Waffle de pão de queijo', 10, 190, 'Massa de pão de queijo', 'Achate e asse virando.', 'Recheie com requeijão.'],
      ['Bolinho de chuva de forno', 10, 180, 'Ovo, açúcar, leite, farinha, fermento', 'Asse em forminhas e passe na canela.', 'Uma vez por semana.'],
      ['Palitos de queijo', 12, 180, 'Massa folhada, queijo ralado', 'Corte em tiras, torça e asse.', 'Faça em quantidade.'],
      ['Coxinha de frango assada', 15, 200, 'Massa de coxinha, frango', 'Modele, empane e asse.', 'Congela crua.'],
      ['Mini omelete de forminha', 12, 170, 'Ovo, legumes, queijo', 'Asse em forminhas.', 'Coma em até 24 h.'],
      ['Pão de mel de cenoura', 18, 160, 'Cenoura, ovo, mel, aveia, cacau', 'Bata e asse.', 'Lanche doce mais leve.'],
      ['Batata-doce chips', 18, 180, 'Batata-doce, azeite, sal', 'Fatie fino e asse.', 'Pote bem fechado.'],
      ['Empadinha de liquidificador', 20, 170, 'Ovo, leite, óleo, farinha, recheio', 'Bata e asse em forminhas.', 'Recheio de frango ou palmito.'],
      ['Rosquinha de leite condensado', 15, 170, 'Leite condensado, ovo, farinha, fermento', 'Modele e asse.', 'Dura 1 semana.'],
      ['Bolinho de espinafre e queijo', 15, 190, 'Espinafre, ovo, queijo, farinha', 'Modele e asse.', 'Verde que criança come.'],
      ['Mini hambúrguer caseiro', 10, 200, 'Carne moída, sal', 'Modele mini discos e asse.', 'Pão pequeno e alface.'],
      ['Banana com aveia assada', 10, 180, 'Banana, aveia, canela', 'Corte e asse.', 'Em pote com tampa.'],
      ['Pipoca de frango', 12, 200, 'Peito de frango, ovo, panko', 'Empane e asse.', 'Molho à parte.'],
      ['Biscoito de maizena', 12, 160, 'Amido, açúcar, manteiga, gema', 'Modele e asse.', 'Dura 10 dias.']
    ],
    semanas: [['Seg: mini pão de queijo + fruta', 'Ter: bolinho de banana + suco', 'Qua: nuggets + cenoura palito', 'Qui: esfiha mini + fruta', 'Sex: cookies de aveia + iogurte'], ['Seg: muffin de milho + fruta', 'Ter: panqueca enrolada', 'Qua: pão de batata com frango', 'Qui: chips de maçã + queijo', 'Sex: mini pizza'], ['Seg: bolinho de arroz + tomate-cereja', 'Ter: bolo de cenoura de forminha', 'Qua: croquete de frango', 'Qui: grão-de-bico + fruta', 'Sex: waffle de pão de queijo'], ['Seg: sanduíche tostado', 'Ter: palitos de queijo + fruta', 'Qua: mini omelete', 'Qui: rosquinha + iogurte', 'Sex: pipoca de frango']]
  },
  marmita: {
    n: 'Marmitas da Semana', i: '🍱', d: '4 semanas de marmitas congeláveis feitas na air fryer em 2 horas, com lista de compras e guia de congelamento.',
    itens: [
      ['Frango com legumes assados', 25, 200, 'Frango em cubos, abobrinha, cenoura, cebola', 'Asse tudo junto e divida em 5 potes com arroz.', 'Congela 3 meses.'],
      ['Carne moída com abóbora', 20, 200, 'Carne moída, abóbora, cebola', 'Asse a carne, junte a abóbora e termine.', 'Reaqueça 6 min a 160 °C.'],
      ['Almôndegas ao sugo', 18, 190, 'Carne moída, ovo, farinha de rosca, molho', 'Asse as almôndegas e cubra com molho.', 'Vai com macarrão.'],
      ['Tilápia com batata-doce', 20, 200, 'Tilápia, batata-doce, limão', 'Asse a batata e depois o peixe.', 'Consuma em até 2 meses.'],
      ['Strogonoff de frango', 20, 180, 'Frango, creme de leite, ketchup, mostarda', 'Asse o frango e finalize o molho.', 'Creme de leite pode separar: mexa ao reaquecer.'],
      ['Picadinho com legumes', 25, 190, 'Patinho, batata, cenoura', 'Asse tudo junto, mexendo.', 'Marmita completa.'],
      ['Escondidinho de frango', 20, 190, 'Frango, purê de mandioca, queijo', 'Monte em potes de alumínio e asse.', 'Congela já montado.'],
      ['Frango xadrez', 18, 200, 'Frango, pimentões, cebola, shoyu', 'Asse o frango, junte os legumes.', 'Arroz à parte.'],
      ['Kibe assado', 20, 180, 'Trigo, carne moída, hortelã', 'Modele e asse.', 'Salada fresca no dia.'],
      ['Omelete de forno com legumes', 15, 170, 'Ovos, legumes, queijo', 'Asse em forma e corte em quadrados.', 'Café da manhã ou jantar.'],
      ['Feijão tropeiro', 12, 190, 'Feijão, bacon, ovo, farinha, couve', 'Asse e misture.', 'Couve fresca no dia.'],
      ['Hambúrguer de grão-de-bico', 15, 190, 'Grão-de-bico, cenoura, aveia', 'Modele e asse.', 'Opção sem carne.']
    ],
    semanas: [['Frango com legumes', 'Carne moída com abóbora', 'Tilápia com batata-doce', 'Strogonoff de frango', 'Kibe assado'], ['Almôndegas ao sugo', 'Picadinho com legumes', 'Escondidinho de frango', 'Frango xadrez', 'Omelete de forno'], ['Frango com legumes', 'Feijão tropeiro', 'Hambúrguer de grão-de-bico', 'Carne moída com abóbora', 'Tilápia com batata-doce'], ['Strogonoff de frango', 'Almôndegas ao sugo', 'Kibe assado', 'Picadinho com legumes', 'Escondidinho de frango']],
    congelar: ['Espere a comida esfriar antes de tampar.', 'Use potes de vidro ou plástico próprios para freezer, com etiqueta de data.', 'Arroz e feijão congelam bem; batata cozida inteira e folhas não.', 'Descongele na geladeira de um dia para o outro.', 'Reaqueça na air fryer a 160 °C por 6 a 8 min, em forma ou pote de alumínio.', 'Consuma em até 3 meses (peixe: 2 meses).']
  },
  salgados: {
    n: 'Salgados de Air Fryer para Vender', i: '🥟', d: '20 salgados assados com custo do lote, calculadora de preço e mensagens prontas para divulgar.', venda: true,
    itens: [
      ['Coxinha de frango assada', '50 unidades', 38, 'Frango, farinha, caldo, requeijão, farinha de rosca', 'Faça a massa no caldo, modele, empane e asse a 200 °C por 15 min.', 'Caixa com 25; geladeira 3 dias, congelada crua 3 meses.'],
      ['Kibe assado', '40 unidades', 32, 'Trigo para kibe, carne moída, cebola, hortelã', 'Misture, modele e asse a 180 °C por 20 min.', 'Caixa com 20; 3 dias na geladeira.'],
      ['Esfiha aberta de carne', '30 unidades', 30, 'Massa de pão, carne moída, tomate, cebola, limão', 'Cubra discos de massa com a carne crua e asse a 180 °C por 12 min.', 'Venda no dia.'],
      ['Empada de frango', '24 unidades', 34, 'Farinha, manteiga, ovo, frango, requeijão', 'Forre forminhas, recheie e asse a 180 °C por 20 min.', 'Forminha de alumínio; 4 dias na geladeira.'],
      ['Pão de batata com requeijão', '30 unidades', 26, 'Farinha, batata, ovo, leite, fermento, requeijão', 'Modele, deixe crescer e asse a 170 °C por 18 min.', 'Saquinho individual.'],
      ['Enroladinho de salsicha', '40 unidades', 28, 'Massa de pão, salsicha, gema', 'Enrole, pincele e asse a 180 °C por 12 min.', 'Para festas.'],
      ['Pastel assado de carne', '30 unidades', 30, 'Discos de pastel, carne moída temperada', 'Recheie, feche e asse a 190 °C por 10 min.', 'Venda quente.'],
      ['Bolinho de bacalhau', '40 unidades', 55, 'Bacalhau, batata, ovo, salsinha', 'Modele e asse a 200 °C por 15 min.', 'Ticket mais alto.'],
      ['Croquete de carne', '40 unidades', 32, 'Carne cozida, batata, ovo, farinha de rosca', 'Modele, empane e asse a 200 °C por 14 min.', 'Usa sobra de carne.'],
      ['Mini pizza', '30 unidades', 30, 'Massa, molho, mussarela, orégano', 'Monte e asse a 180 °C por 8 min.', 'Sabores: mussarela, calabresa, frango.'],
      ['Pão de queijo', '60 unidades', 30, 'Polvilho, queijo, ovo, leite, óleo', 'Faça bolinhas e asse a 180 °C por 12 min.', 'Venda congelado em pacotes de 1 kg.'],
      ['Esfiha fechada de queijo', '30 unidades', 28, 'Massa, mussarela, orégano', 'Recheie, feche e asse a 180 °C por 14 min.', 'Combina com caixa mista.'],
      ['Calzone mini', '20 unidades', 30, 'Massa de pizza, presunto, queijo', 'Recheie, feche e asse a 180 °C por 15 min.', 'Lanche de escritório.'],
      ['Salgado folhado de frango', '24 unidades', 32, 'Massa folhada, frango, requeijão', 'Corte, recheie e asse a 180 °C por 15 min.', 'Massa gelada cresce mais.'],
      ['Bolinha de queijo', '40 unidades', 30, 'Massa de batata, cubos de queijo, farinha de rosca', 'Recheie, empane e asse a 200 °C por 12 min.', 'Favorito de festa.'],
      ['Risole de presunto e queijo', '40 unidades', 30, 'Massa cozida, presunto, queijo, farinha de rosca', 'Recheie, empane e asse a 200 °C por 14 min.', 'Congela cru.'],
      ['Torta de frango (fatias)', '12 fatias', 28, 'Massa de liquidificador, frango', 'Asse a 170 °C por 30 min e corte.', 'Venda por fatia.'],
      ['Bolinho de aipim com carne seca', '30 unidades', 45, 'Aipim cozido, carne seca, queijo', 'Modele e asse a 200 °C por 15 min.', 'Sabor regional.'],
      ['Palitos de queijo folhado', '40 unidades', 24, 'Massa folhada, queijo ralado, gema', 'Corte, torça e asse a 180 °C por 12 min.', 'Saquinho de 10.'],
      ['Pãozinho de linguiça', '30 unidades', 30, 'Massa de pão, linguiça calabresa, queijo', 'Recheie e asse a 170 °C por 18 min.', 'Ótimo para encomenda.']
    ],
    msgs: ['Encomendas abertas! Salgados assados, sequinhos e crocantes. Cento a partir de R$ [preço]. Peça pelo WhatsApp.', 'Festa chegando? Monto sua caixa mista com coxinha, kibe, empada e mini pizza. Reserve com 2 dias de antecedência.', 'Hoje tem fornada saindo quentinha! Caixa com 10 por R$ [preço]. Entrega no bairro.', 'Pacote de pão de queijo congelado de 1 kg por R$ [preço]: é só colocar na air fryer.']
  },
  doces: {
    n: 'Doces de Pote e Brownies para Vender', i: '🧁', d: '16 doces feitos na air fryer com custo do lote, calculadora de preço e mensagens prontas.', venda: true,
    itens: [
      ['Brownie recheado', '12 pedaços', 28, 'Ovos, açúcar, manteiga, cacau, farinha, doce de leite', 'Asse a 160 °C por 25 min e corte frio.', 'Embalagem individual; 5 dias.'],
      ['Bolo de pote de cenoura', '8 potes', 30, 'Bolo de cenoura, brigadeiro', 'Asse, corte em discos e monte os potes.', 'Geladeira 4 dias.'],
      ['Bolo de pote de prestígio', '8 potes', 34, 'Bolo de chocolate, creme de coco, brigadeiro', 'Monte camadas nos potes.', 'Geladeira 4 dias.'],
      ['Cookies recheados', '15 cookies', 26, 'Manteiga, açúcar mascavo, ovo, farinha, chocolate, Nutella', 'Recheie a bolinha e asse a 170 °C por 11 min.', 'Saquinho individual.'],
      ['Pão de mel', '12 unidades', 30, 'Mel, ovo, leite, farinha, cacau, chocolate', 'Asse a 160 °C, recheie e banhe.', 'Dura 15 dias.'],
      ['Mini churros recheado', '30 unidades', 22, 'Massa de churros, doce de leite, açúcar e canela', 'Asse a 190 °C por 15 min e recheie.', 'Venda em copinho.'],
      ['Cheesecake de pote', '8 potes', 40, 'Biscoito, cream cheese, leite condensado, geleia', 'Asse as bases e monte.', 'Geladeira 4 dias.'],
      ['Pudim de copinho', '10 copinhos', 24, 'Leite condensado, leite, ovos, caramelo', 'Asse em banho-maria a 150 °C por 30 min.', 'Geladeira 4 dias.'],
      ['Cupcake de chocolate', '12 unidades', 28, 'Massa de chocolate, brigadeiro mole', 'Asse a 160 °C por 15 min e cubra.', 'Caixa com 6.'],
      ['Bolo de pote de ninho com morango', '8 potes', 38, 'Pão de ló, creme de ninho, morango', 'Monte camadas.', 'Morango fresco no dia.'],
      ['Biscoito amanteigado decorado', '30 biscoitos', 22, 'Manteiga, açúcar, gema, farinha', 'Asse a 160 °C por 12 min e decore.', 'Lembrancinha de festa.'],
      ['Brownie de pote', '8 potes', 32, 'Brownie, ganache, brigadeiro', 'Monte camadas.', 'Geladeira 5 dias.'],
      ['Torta de limão de pote', '8 potes', 26, 'Biscoito, leite condensado, limão, merengue', 'Monte e doure o merengue a 170 °C.', 'Geladeira 3 dias.'],
      ['Bolo de laranja em fatias', '10 fatias', 18, 'Laranja, ovos, óleo, açúcar, farinha', 'Asse a 160 °C por 30 min.', 'Venda por fatia.'],
      ['Croissant de chocolate', '12 unidades', 30, 'Massa folhada, chocolate, gema', 'Enrole e asse a 170 °C por 12 min.', 'Venda no dia.'],
      ['Banoffee de pote', '8 potes', 30, 'Biscoito, doce de leite, banana, chantili', 'Monte e decore com canela.', 'Geladeira 2 dias.']
    ],
    msgs: ['Chegaram os bolos de pote da semana! Cenoura com brigadeiro, prestígio e ninho com morango. R$ [preço] cada.', 'Brownie recheado saindo agora: R$ [preço] o pedaço. Reserve o seu.', 'Encomendas para aniversário: caixa com 12 doces variados por R$ [preço].', 'Kit café da tarde: 2 cookies + 1 bolo de pote por R$ [preço].']
  }
};
module.exports = { EXTRAS };
