function isNomeValido(nome) {
  if (!nome || typeof nome !== 'string') return false;

  const palavras = nome.trim().split(/\s+/);

  if (palavras.length < 2) return false;

  return palavras.every((palavra) => palavra.length >= 3);
}

module.exports = { isNomeValido };
