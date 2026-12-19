# Portfólio · Suzane Nascimento

React + Vite, CSS puro. Deploy automático no GitHub Pages.

## Rodar local
```
npm install
npm run dev
```

## Editar conteúdo
Tudo está em `src/data.js` (perfil, experiência, stack, projetos, formação).

- **Projetos:** coloque imagens em `public/projects/` e use `image: 'projects/nome.png'` (sem `/` inicial).
- **GitHub e e-mail:** preencha `profile.links` em `src/data.js`.

## Publicar (GitHub Pages)
1. Crie o repositório `SEU_USUARIO.github.io` (site na raiz) ou qualquer outro nome.
2. Envie o código para a branch `main`.
3. Em **Settings → Pages → Source**, escolha **GitHub Actions**.
4. O workflow em `.github/workflows/deploy.yml` faz o build e publica a cada push.
