// CARDÁPIO: para mudar preço ou item, mexa só aqui. Preço com ponto: 29.90
// HORÁRIO (0 = domingo): [abre, fecha] ou null para fechado. É o mesmo do Empório.
const HORAS = {0:[9,20], 1:[14,20], 2:null, 3:null, 4:[14,20], 5:[14,21], 6:[9,21]};
const ADIC_BURGER = [['Bacon',5],['Ovo',2],['Queijo mussarela',3.5],['Queijo cheddar',3.5],['Molho extra',2]];
const ADIC_PAO = [['Mussarela',3.5],['Cheddar',3.5]];
const SALADA = {titulo:'Salada', itens:['Com salada','Sem salada']};
const CARDAPIO = [
  {id:'hamburgueres', nome:'Hambúrgueres', adicionais:ADIC_BURGER, itens:[
    {nome:'Ibituruna Smash', preco:29.9, foto:'smash.jpg', desc:'Pão brioche, blend artesanal 115\u00a0g, queijo mussarela, cheddar, salada e molho da casa.'},
    {nome:'Artesanal Bacon', preco:35, foto:'bacon.jpg', desc:'Pão brioche, blend artesanal 115\u00a0g, bacon defumado, queijo mussarela, cheddar, salada e molho da casa.'},
    {nome:'Ibituruna Defumado', preco:39.9, foto:'defumado.jpg', desc:'Pão brioche, blend artesanal 130\u00a0g, bacon e lombinho defumados, queijo mussarela, cheddar, salada e molho da casa.'},
    {nome:'Ibituruna Premium', preco:45, foto:'premium.jpg', desc:'Pão brioche, blend artesanal 150\u00a0g, bacon e lombinho defumados, queijo mussarela, cheddar extra, salada, ovo e molho da casa.'},
    {nome:'Vegetariano / Vegan', preco:38, desc:'Pão brioche vegano, bife vegano, queijo vegano, molho pesto vegano e salada.'}]},
  {id:'linguica', nome:'Pães com linguiça', capa:['linguica.jpg','Linguiça com bacon assando no espeto'], adicionais:ADIC_PAO, escolha:SALADA, itens:[
    {nome:'Pão com Linguiça Tradicional', preco:20, desc:'Pão francês, linguiça defumada e molho de alho.'},
    {nome:'Pão com Linguiça e Mussarela', preco:24.9, desc:'Pão francês, linguiça defumada, mussarela e molho de alho.'},
    {nome:'Pão com Linguiça, Mussarela e Lombinho', preco:29, desc:'Pão francês, linguiça defumada, lombinho defumado, mussarela e molho de alho.'},
    {nome:'Pão com Linguiça, Mussarela e Bacon', preco:30, desc:'Pão francês, linguiça defumada, bacon, mussarela e molho de alho.'},
    {nome:'Pão com Linguiça Completo', preco:35, desc:'Pão francês, linguiça defumada, bacon, lombinho, mussarela e molho de alho.'}]},
  {id:'simples', nome:'Opções simples', adicionais:ADIC_PAO, itens:[
    {nome:'Pão com Ovo', preco:6.5}, {nome:'Pão com Mussarela', preco:7.5},
    {nome:'Pão com Ovo e Lombinho ou Bacon', preco:10, escolha:{titulo:'Escolha um', itens:['Lombinho','Bacon']}},
    {nome:'Pão Completo', preco:18, desc:'Ovo, lombinho, bacon e mussarela.'}]},
  {id:'porcao', nome:'Porção', itens:[{nome:'Porçãozinha de Linguiça Defumada Acebolada', preco:28}]}
];
