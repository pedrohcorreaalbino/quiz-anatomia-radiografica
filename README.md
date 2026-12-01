# Quiz de Anatomia Radiográfica — Imaginologia I

Aplicação web interativa para estudo de **Anatomia Radiográfica** (radiografias periapicais, oclusais e telerradiografia de perfil / cefalométrica), com interface em estilo **Liquid Glass** e negatoscópio integrado.

**Acesse online:** https://quiz-anatomia-radiografica.vercel.app

## Recursos

- **115 questões** divididas em 6 categorias:
  - Dentes e Periodonto
  - Maxila (Periapical)
  - Mandíbula (Periapical)
  - Radiografias Oclusais (Maxila e Mandíbula)
  - Exercícios da Aula (identificação por letras A–F)
  - Telerradiografia de Perfil (Cefalométrica)
- **3 modos de resposta:**
  - **Assinalar (Múltipla Escolha):** 4 alternativas da mesma região + atalhos `1–4` e `Enter`.
  - **Escrever (Dissertativo):** ignora acentos e artigos, aceita sinônimos, tolera pequenos erros de digitação e oferece sistema de dicas.
  - **Modo Misto:** alterna entre múltipla escolha e escrita.
- **Negatoscópio interativo:** zoom na imagem, ajuste de contraste, brilho, inversão de tons e alternância para destaque/referência radiográfica.
- **Revisão focada:** opção para refazer apenas as questões erradas ao final da sessão.
- **Atlas de Revisão:** visualização completa de todas as estruturas com busca, filtro por categoria e modo de ocultar nomes.

## Executar localmente

Basta abrir `index.html` no navegador ou servir a pasta com qualquer servidor estático:

```bash
python -m http.server 8765
```
