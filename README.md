# Portfólio · Suzane Nascimento

React + Vite, CSS puro. Deploy automático no GitHub Pages.

## Rodar local
```
npm install
npm run dev
```

## Editar conteúdo
Tudo está em `src/data.js` (perfil, experiência, stack, projetos, formação).

- **Projetos:** coloque imagens em `public/projects/` (de preferência WebP) e use `image: 'projects/nome.webp'` (sem `/` inicial). Os que têm `carousel: true` aparecem no carrossel; os demais ficam em "Ver todos".
- **Inglês:** os textos ficam em `src/data.en.js`, ligados aos projetos pelo título em português.
- **LinkedIn e GitHub:** `profile.links` em `src/data.js`.

## Formulário de contato
Envia pelo [Formspree](https://formspree.io). A URL fica em `profile.links.formEndpoint`; o e-mail de destino é configurado no painel do Formspree, não no código. Antes de enviar, o site confere o formato do e-mail e se o domínio recebe mensagens (`src/email.js`).

## Publicar (GitHub Pages)
1. Crie o repositório `SEU_USUARIO.github.io` (site na raiz) ou qualquer outro nome.
2. Envie o código para a branch `main`.
3. Em **Settings → Pages → Source**, escolha **GitHub Actions**.
4. O workflow em `.github/workflows/deploy.yml` faz o build e publica a cada push.
