import './styles/main.css';
const app = document.querySelector<HTMLDivElement>('#app')!;

app.innerHTML = `
  <div class="min-h-screen bg-slate-950 flex items-center justify-center p-4">
    <div class="glass-card max-w-md text-white shadow-2xl">
      <h1 class="text-3xl font-bold mb-4">TypeScript + CSS Maps</h1>
      <p class="text-slate-400 leading-relaxed">
        Investigate this card in DevTools. The styles originate from 
        Tailwind utilities, custom CSS variables, and nested PostCSS rules.
      </p>
      <button id="counter" class="mt-6 px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors">
        Click to Inspect
      </button>
    </div>
  </div>
`;