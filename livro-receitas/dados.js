// Conteúdo da semana piloto. Os PDFs são gerados por gerar.js.
const receitas = [
 {id:'carne', dia:'Segunda', nome:'Carne de panela com molho encorpado', rende:'6 porções', tempo:'1h15 (15 min de trabalho)',
  panela:'Seleção manual · pressão Alta · 30 min', soltar:'Espere 15 min e só então gire a válvula',
  ing:['1,1 kg de acém sem osso, em cubos de 4 cm','1 cebola grande picada','5 dentes de alho picados','2 tomates picados','1 sachê de molho de tomate (300 g)','200 ml de água','1 colher (chá) de colorau','1 folha de louro','1 colher (sopa) rasa de sal','1 colher (sopa) de óleo'],
  passos:['No programa Refogar, com a tampa aberta, aqueça o óleo e doure a cebola e o alho por 3 min.','Junte a carne, o sal e o colorau. Mexa por 5 min, até perder a cor de crua.','Ponha a água e raspe bem o fundo com a colher de plástico, para nada ficar grudado.','Coloque o tomate, o louro e, por cima, o molho de tomate. Não misture.','Feche e cozinhe: pressão Alta, 30 min. Espere 15 min antes de soltar o vapor.','Se o molho estiver ralo, ligue Refogar com a tampa aberta por 5 a 10 min.'],
  guardar:'Reaqueça com um pouquinho de água. No dia seguinte o molho fica mais grosso.',
  fonte:'Adaptada da carne de panela da @paulinhaboque, sem o pimentão.', link:'https://www.tiktok.com/@paulinhaboque/video/7309164059943767302'},
 {id:'frango', dia:'Segunda', nome:'Frango no creme de milho', rende:'6 porções', tempo:'35 min',
  fogao:'Fogão, panela larga. Dá para fazer enquanto a carne está na pressão.',
  ing:['1 kg de peito de frango em cubos','2 latas de milho escorrido','300 ml de leite','1 colher (sopa) de amido de milho','1 caixinha de creme de leite (200 g)','1 cebola picada','3 dentes de alho picados','2 colheres (sopa) de óleo','1 e ½ colher (chá) de sal','Cheiro-verde a gosto'],
  passos:['Bata no liquidificador 1 lata e meia de milho, o leite e o amido.','Aqueça o óleo em fogo alto e doure o frango em duas levas, uns 5 min cada. Reserve.','Na mesma panela, em fogo médio, refogue a cebola e o alho por 3 min.','Volte o frango, ponha o sal e o creme batido. Mexa por uns 5 min depois de ferver, até engrossar e o frango ficar sem partes rosadas.','Desligue. Misture o creme de leite, o resto do milho e o cheiro-verde.'],
  guardar:'Reaqueça em fogo baixo ou em potência média, com 1 a 2 colheres de leite.',
  fonte:'Ideia do frango com creme de milho da @cozinhadawilza. As medidas são minhas, não as dela.'},
 {id:'feijao', dia:'Quarta', nome:'Feijão branco cremoso com linguiça', rende:'7 porções', tempo:'1h20 (20 min de trabalho)',
  panela:'Seleção manual · pressão Alta · 25 min', soltar:'Espere 20 min. Feijão espuma: não solte o vapor logo',
  ing:['350 g de feijão branco, de molho desde terça à noite','1,1 litro de água para cozinhar','1 folha de louro','70 g de bacon picado','1 calabresa defumada (200 g), sem pele, em rodelas','1 cebola picada','3 dentes de alho picados','1 cenoura em rodelas finas','1 colher (sopa) de extrato de tomate','1 colher (chá) de páprica defumada doce','Sal (prove antes) e salsinha'],
  passos:['Descarte a água do molho e lave o feijão.','Na panela de pressão: feijão, louro e 1,1 litro de água. O total não pode passar da metade da cuba.','Cozinhe: pressão Alta, 25 min. Espere 20 min antes de soltar o vapor.','No fogão, em panela grande, doure o bacon e a calabresa. Junte a cebola e o alho, 3 min.','Junte a cenoura, o extrato, a páprica e o feijão com o caldo. Ferva destampado por 10 a 15 min.','Amasse 2 conchas de feijão contra a panela para engrossar. Prove o sal e ponha a salsinha.'],
  guardar:'Engrossa na geladeira. Reaqueça com um pouco de água.',
  fonte:'Adaptada do feijão branco da @teiagastronomia, em quantidade menor.', link:'https://www.tiktok.com/@teiagastronomia/video/7332445691920305413'},
 {id:'moida', dia:'Quarta', nome:'Carne moída cremosa com abóbora', rende:'6 porções', tempo:'35 min',
  fogao:'Fogão, uma panela só. Dá para fazer enquanto o feijão está na pressão.',
  ing:['1 kg de patinho moído','700 g de abóbora cabotiá sem casca, em cubos de 2 cm','1 cebola picada','3 dentes de alho picados','1 sachê de molho de tomate (300 g)','150 ml de água','1 copo de requeijão (200 g)','1 colher (sopa) de óleo','2 colheres (chá) rasas de sal','Cheiro-verde a gosto'],
  passos:['Em fogo alto, doure a carne no óleo por 8 min, soltando os grumos, até secar a água.','Junte a cebola, o alho e o sal. Refogue por 3 min.','Ponha a abóbora, o molho de tomate e a água. Tampe e cozinhe em fogo baixo por 15 min.','Amasse parte da abóbora com a colher: é ela que deixa o molho cremoso.','Desligue, misture o requeijão e finalize com cheiro-verde.'],
  guardar:'Sobrou pouco? Serve de recheio para a crepioca do fim de semana, se for comida até sábado.',
  fonte:'Receita montada por mim para o gosto de vocês.'},
];
const acomp = [
 {nome:'Arroz branco', quando:'Segunda e quarta', txt:'3 xícaras (600 g) de arroz, 2 dentes de alho, 6 xícaras de água quente e 2 colheres (chá) rasas de sal. Refogue o alho e o arroz, junte a água e o sal e cozinhe em fogo baixo, com a tampa entreaberta, por uns 15 min. Descanse 5 min tampado.'},
 {nome:'Cenoura e abobrinha na airfryer', quando:'Segunda', txt:'3 cenouras em palitos e 3 abobrinhas em meia-lua grossa, azeite e sal. Airfryer a 200 °C: cenoura por 8 min; junte a abobrinha e deixe mais 10 min. Não amontoe: use duas prateleiras e troque-as de lugar na metade.'},
 {nome:'Couve refogada', quando:'Quarta', txt:'2 maços de couve em tiras finas, 2 dentes de alho e azeite. Refogue por 3 min em fogo alto e ponha sal no fim.'},
 {nome:'Salada', quando:'Na hora', txt:'Alface e tomate. Lave e seque a alface na segunda; tempere só no prato.'},
];
const lanches = [
 {nome:'Crepioca de queijo', rende:'3 unidades · cerca de 13 g de proteína cada', txt:'Para cada uma: bata 1 ovo com 2 colheres (sopa) de goma de tapioca e uma pitada de sal. Frigideira antiaderente, fogo baixo, 2 min de cada lado. Recheie com 30 g de muçarela e dobre.'},
 {nome:'Creme gelado de iogurte e cacau', rende:'2 porções · cerca de 20 g de proteína cada (veja os rótulos)', txt:'Misture 340 g de iogurte grego natural, 1 scoop (30 g) de whey de chocolate e 1 colher (sopa) de cacau. Gele por 1 h e sirva com banana. Para a criança, separe uma parte do iogurte antes do whey e misture com banana amassada e cacau.'},
];
const cardapio = [
 ['Seg','Carne de panela (2)','Frango no creme de milho (3)'],
 ['Ter','Frango no creme de milho (2)','Carne de panela (3)'],
 ['Qua','O que restou dos dois (2)','Carne moída com abóbora (3)'],
 ['Qui','Feijão branco (2)','Feijão branco (3)'],
 ['Sex','Carne moída com abóbora (2)','O que restou dos dois (3)'],
];
const ordem = {
 'Domingo':['Compras. Congele a carne moída aberta em camada fina: ela só será usada na quarta e assim descongela mais rápido.'],
 'Segunda de manhã':['Pique cebola, alho e tomate de tudo.','Comece pela carne na panela de pressão.','Com ela na pressão: frango no fogão e arroz em outra boca.','Legumes na airfryer.','Divida em potes rasos e guarde na geladeira em até 2 h.'],
 'Terça à noite':['Feijão branco de molho em bastante água, na geladeira.','Passe a carne moída do freezer para a geladeira.'],
 'Quarta à tarde':['Comece pelo feijão na panela de pressão.','Com ele na pressão: carne moída e arroz no fogão.','Refogue a couve e termine o feijão.','Divida em potes rasos e guarde na geladeira em até 2 h.'],
};
const compras = [
 ['Hortifruti',[['Cebola','4 grandes'],['Alho','2 cabeças'],['Tomate','6'],['Cenoura','4'],['Abobrinha','3'],['Abóbora cabotiá','700 g já sem casca, ou 1 kg com casca'],['Couve','2 maços'],['Alface','1 pé'],['Cheiro-verde','1 maço grande'],['Banana','3']]],
 ['Açougue e frios',[['Acém sem osso, em cubos','1,1 kg'],['Peito de frango','1 kg'],['Patinho moído','1 kg (congelar)'],['Bacon','70 g'],['Calabresa defumada','1 (200 g)'],['Muçarela','90 g']]],
 ['Laticínios e ovos',[['Leite','300 ml, mais um pouco para reaquecer'],['Creme de leite','1 caixinha (200 g)'],['Requeijão','1 copo (200 g)'],['Iogurte grego natural','340 g (2 potes)'],['Ovos','3']]],
 ['Mercearia',[['Arroz','1,2 kg'],['Feijão branco','350 g'],['Milho em lata','2 latas'],['Molho de tomate','2 sachês (300 g)'],['Extrato de tomate','1 pequeno'],['Goma de tapioca','6 colheres (sopa)']]],
 ['Confira se tem em casa',[['Óleo e azeite',''],['Sal',''],['Amido de milho','1 colher (sopa)'],['Colorau','1 colher (chá)'],['Páprica defumada doce','1 colher (chá)'],['Louro','2 folhas'],['Cacau em pó','2 colheres (sopa)'],['Whey de chocolate','30 g']]],
];
module.exports={receitas,acomp,lanches,cardapio,ordem,compras};
