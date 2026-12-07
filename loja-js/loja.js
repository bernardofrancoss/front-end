
const itens = [
  { nome: "Camiseta", preco: 49.90, qtd: 2 },  //  99,80
  { nome: "Calça",    preco: 159.90, qtd: 1 }, // 159,90
  { nome: "Meia",     preco: 15.50, qtd: 5 },  //  77,50
];                                             // = 337,20


function formatar(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}


function calcularSubtotal(itens) {
  let subtotal = 0;

  for (const item of itens) {
    const precoValido = typeof item.preco === "number" && item.preco > 0;
    const qtdValida = Number.isInteger(item.qtd) && item.qtd > 0;

    if (!item.nome || !precoValido || !qtdValida) {
      console.warn("Item inválido ignorado:", item);
      continue; // pula o item inválido
    }

    subtotal += item.preco * item.qtd;
  }

  return subtotal;
}


function aplicarCupom(valor, cupom) {
  if (cupom === "PROMO10") {
    return valor * 0.90; // 10% de desconto
  } else if (cupom === "PROMO20") {
    return valor * 0.80; // 20% de desconto
  } else {
    return valor;        // sem cupom ou cupom inválido
  }
}


function aplicarPagamento(valor, forma) {
  switch (forma) {
    case "pix":
      return valor * 0.95; // 5% de desconto no Pix
    case "cartao":
      return valor;        // preço normal
    case "boleto":
      return valor * 0.98; // 2% de desconto no boleto
    default:
      console.warn("Forma de pagamento inválida:", forma);
      return valor;
  }
}


function calcularFrete(valor) {
  return valor >= 200 ? 0 : 20; // frete grátis a partir de R$ 200
}


function fecharPedido(itens, cupom, forma) {
  const subtotal = calcularSubtotal(itens);
  const comCupom = aplicarCupom(subtotal, cupom);
  const comPagamento = aplicarPagamento(comCupom, forma);
  const frete = calcularFrete(subtotal);
  const total = comPagamento + frete;

  const resumo =
    "===== RESUMO DO PEDIDO =====\n" +
    "Subtotal:  " + formatar(subtotal) + "\n" +
    "Cupom:     " + (cupom || "nenhum") + "\n" +
    "Pagamento: " + forma + "\n" +
    "Frete:     " + formatar(frete) + "\n" +
    "Total:     " + formatar(total);

  console.log(resumo);

  // Se estiver rodando no navegador, escreve o resumo na página
  if (typeof document !== "undefined") {
    document.getElementById("resumo").textContent = resumo;
  }

  return total;
}

// Chamada de exemplo (precisa ser o último script carregado)
fecharPedido(itens, "PROMO10", "pix");
