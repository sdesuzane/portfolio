// Ícones da stack: logos do Simple Icons (via jsDelivr), pintados por máscara CSS.
// Cor da marca quando aparece bem nos dois temas; nas marcas escuras, a cor do texto.
const ICONS = {
  React: ['react', '#149eca'],
  'Next.js': ['nextdotjs'],
  'Vue.js': ['vuedotjs', '#42b883'],
  Angular: ['angular', '#dd0031'],
  TypeScript: ['typescript', '#3178c6'],
  JavaScript: ['javascript', '#d9b500'],
  HTML: ['html5', '#e34f26'],
  CSS: ['css3', '#2a8fd6'],
  'Tailwind CSS': ['tailwindcss', '#06b6d4'],
  'styled-components': ['styledcomponents', '#db7093'],
  PHP: ['php', '#777bb4'],
  WordPress: ['wordpress', '#2b8cbe'],
  Python: ['python', '#4b8bbe'],
  FastAPI: ['fastapi', '#009688'],
  'PostgreSQL / PostGIS': ['postgresql', '#5b8fc7'],
  Leaflet: ['leaflet', '#5f9e2f'],
  Jinja2: ['jinja'],
  'Git e GitHub': ['git', '#f05032'],
  'Git and GitHub': ['git', '#f05032'],
  Docker: ['docker', '#2496ed'],
  Postman: ['postman', '#ff6c37'],
  MySQL: ['mysql', '#4479a1'],
  'Google Ad Manager': ['googleads', '#4285f4'],
}

// pílula com logo + nome
export default function StackIcon({ name }) {
  const [slug, color] = ICONS[name] || []
  return (
    <li className="skill">
      {slug ? (
        <span
          className="skill-icon"
          aria-hidden="true"
          style={{ '--icon': `url(https://cdn.jsdelivr.net/npm/simple-icons@13/icons/${slug}.svg)`, color }}
        />
      ) : (
        // sem logo (ex.: design responsivo): desenho de tela + celular
        <svg className="skill-svg" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 4h14v4M3 4v11h9M7 19h5" />
          <rect x="15" y="10" width="7" height="11" rx="1.5" />
        </svg>
      )}
      {name}
    </li>
  )
}
