# Site do TEM

Site oficial do app TEM: https://tem-oficial.com.br
HTML, CSS e JavaScript simples, hospedado de graça no GitHub Pages. Não precisa instalar nem compilar nada.

| Arquivo | O que é |
|---|---|
| `config.js` | **Link da lista de espera.** É o único lugar para trocar |
| `index.html` | Página inicial, com todos os textos e as telas do app |
| `style.css` | Cores, layout e animações (tema claro e escuro) |
| `telas.css` | Visual das telas do app dentro dos celulares |
| `site.js` | Abas, demonstração, menu, contagem dos números e botões |
| `privacy.html` | Política de Privacidade (link usado no Google Play Console) |
| `termos.html` | Termos de Uso |
| `404.html` | Página de endereço errado |
| `img/` | Ícones e a imagem que aparece no WhatsApp (`og-image.png`, 1200×630) |
| `CNAME` | Domínio do site. **Não apague.** |

## Trocar o link da lista de espera

1. No github.com, abra o repositório `tem-site` e clique em `config.js`.
2. Clique no lápis (**Edit this file**).
3. Troque o endereço entre aspas na linha `var LISTA_DE_ESPERA = '...'`.
4. Clique em **Commit changes...** e espere de 1 a 10 minutos.

Todos os botões do site mudam juntos, em todas as páginas.

## Mudar textos

No `index.html`, cada parte tem um aviso, como `<!-- 4. O QUE FAZ -->`. Edite pelo lápis do GitHub, como acima.

- **Nome de exemplo e números das telas:** estão no `index.html`. A tela Início é escrita uma vez só, em `TELA INÍCIO`, e aparece sozinha nos dois lugares. Ao mudar um dado, mude também o texto em `aria-label` da mesma tela, que é lido para pessoas cegas.
- **Respostas da demonstração:** procure por `RESPOSTAS`.
- **Rodapé e cabeçalho:** existem em `index.html`, `privacy.html`, `termos.html` e `404.html`. Mude nos quatro.

## Colocar o link da Play Store

No `index.html`, procure por `SELO DA GOOGLE PLAY` e siga a instrução que está lá.

## Política de Privacidade

Quando o app mudar, atualize o texto e a data em `privacy.html`. O projeto do app tem uma cópia em `docs/privacy.html`: mude nos dois.

## Segurança

Cada página só carrega arquivos do próprio site (regra `Content-Security-Policy` no começo do HTML). Por isso, códigos de outros sites, contadores de visita e estilos escritos direto na tag (`style="..."`) não funcionam. Links externos usam `target="_blank" rel="noopener noreferrer"`.

## DNS no Registro.br

| Tipo | Nome | Dados |
|---|---|---|
| A | (vazio) | 185.199.108.153 |
| A | (vazio) | 185.199.109.153 |
| A | (vazio) | 185.199.110.153 |
| A | (vazio) | 185.199.111.153 |
| CNAME | www | temoficial.github.io |

A fonte Manrope é livre (licença em `fonts/LICENCA-MANROPE.txt`).
