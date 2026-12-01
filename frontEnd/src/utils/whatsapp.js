const conversaLoja = 'https://wa.me/5534996695900'

export function linkWhatsApp(mensagem = '') {
  return mensagem ? conversaLoja + '?text=' + encodeURIComponent(mensagem) : conversaLoja
}
