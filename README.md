# Site do TEM

Site oficial do app TEM: https://tem-oficial.com.br
HTML, CSS e um pouquinho de JavaScript, hospedado de graça no GitHub Pages. Não precisa instalar nem compilar nada.

| Arquivo | O que é |
|---|---|
| `index.html` | Página inicial |
| `privacy.html` | Política de Privacidade (link usado no Google Play Console) |
| `termos.html` | Termos de Uso |
| `404.html` | Página de endereço errado |
| `style.css` | Cores e visual (tema claro e escuro) |
| `demo.js` | Botões "Leite, Iogurte, Feijão, Chocolate" da página inicial |
| `img/` | Prints, ícones e imagem que aparece no WhatsApp (`og-image.png`, 1200×630) |
| `CNAME` | Domínio do site. **Não apague.** |

## Como atualizar pelo site do GitHub

1. Abra o repositório `tem-site` no github.com.
2. **Texto:** clique no arquivo, depois no lápis (**Edit this file**), mude e clique em **Commit changes...**
3. **Imagens:** entre na pasta `img`, clique em **Add file → Upload files**, arraste os arquivos e clique em **Commit changes**.
4. Espere de 1 a 10 minutos e recarregue a página.

## Trocar os prints

Tire o print no celular, na vertical, e salve em PNG com **exatamente o mesmo nome**. O site corta a parte de baixo se o celular for mais comprido.

- `img/print-1-inicio.png` (aparece também no topo da página)
- `img/print-2-despensa.png`
- `img/print-3-cardapio.png`
- `img/print-4-receita.png`
- `img/print-5-gastos.png`

Os prints atuais são telas reais do app com dados de exemplo.

## Colocar o link da Play Store

No `index.html`, procure por `BOTÃO DA GOOGLE PLAY`. Apague a linha que começa com `<span class="play soon">` e coloque no lugar:

```html
<a class="play" href="https://play.google.com/store/apps/details?id=br.com.tem.app">Baixar na Google Play</a>
```

## Política de Privacidade

Quando o app mudar, atualize o texto e a data em `privacy.html` (o texto veio de `docs/privacy.html`, no projeto do app).

## DNS no Registro.br

| Tipo | Nome | Dados |
|---|---|---|
| A | (vazio) | 185.199.108.153 |
| A | (vazio) | 185.199.109.153 |
| A | (vazio) | 185.199.110.153 |
| A | (vazio) | 185.199.111.153 |
| CNAME | www | temoficial.github.io |

A fonte Manrope é livre (licença em `fonts/LICENCA-MANROPE.txt`).
