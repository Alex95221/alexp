# Rancho Caipira — Site estático

Site estático simples criado para o restaurante *Rancho Caipira* (Altamira - PA).

Arquivos:
- `index.html` — página principal
- `styles.css` — estilos
- `script.js` — pequenas interações (menu mobile, formulário de contato)
- `images/` — coloque aqui as fotos reais

Como usar:
1. Edite `index.html` para atualizar telefone, horários e cardápio.
2. Substitua as imagens da galeria por imagens reais na pasta `images/` e atualize os src no HTML.
3. Para testes locais, rode um servidor simples (recomendado) e abra `http://localhost:8000/rancho-caipira/index.html`. No Windows você pode executar o script `preview.bat` na raiz do projeto, ou executar `python -m http.server 8000` e abrir o link.

## Formulário
- Netlify Forms: deixe `data-netlify="true"` no `<form>` e publique no Netlify; ele captura as submissões automaticamente.
- Formspree: crie uma conta em https://formspree.io/, copie seu endpoint (ex.: `https://formspree.io/f/XXXXX`) e cole no atributo `action` do formulário (`index.html`).

Substitua também as imagens em `images/` e atualize os `src` em `index.html` para usar fotos reais.

## Deploy no Netlify (configuração rápida)
1. Acesse https://app.netlify.com/sites/new e conecte este repositório (GitHub).
2. Configure o diretório de publicação como `rancho-caipira` e deixe o comando de build vazio (site estático).
3. Ative o deploy automático e publique. O Netlify detectará `data-netlify="true"` no formulário e receberá submissões automaticamente.

## Formulário (Formspree)
- Se preferir o Formspree, crie um endpoint em https://formspree.io/ e cole o link no atributo `action` do formulário em `index.html` (substitua `PLACEHOLDER`).

---

Se quiser, eu posso criar um branch e abrir um PR com essas mudanças prontas para revisão (adicionando o `netlify.toml` e as instruções).

Deploy:
- Netlify/Vercel: crie um novo projeto apontando para esse repositório; esses serviços detectam SPA/HTML estático automaticamente.

Personalização rápida:
- Mude cores em `styles.css` nas variáveis :root.
- Para formulário funcional, integre com um serviço como Formspree, Netlify Forms ou implemente backend.

Precisa que eu personalize o cardápio, horários, telefone e as fotos agora? 😊