# +100 Atlas Visuais de Anestesiologia Veterinária

Projeto editável em React e Vite, com imagens reais do produto. Este pacote não contém dist, node_modules ou imagens originais pesadas.

## Editar

- src/App.jsx: estrutura da página, componentes e pop-up.
- src/content.js: textos, seções, galeria e bônus.
- src/comercial.js: preços, garantias e links dos três checkouts.
- src/styles.css: identidade visual e layout responsivo.
- public/assets: imagens WebP em três resoluções.
- public/fonts: fontes locais.

## Executar

Use Node.js 22.12 ou superior.

    npm install
    npm run dev

O comando npm run build gera dist somente quando você quiser preparar a hospedagem. npm run preview permite conferir essa versão.

## GitHub e Google AI Studio

Extraia o ZIP e envie os arquivos e pastas extraídos para a raiz do repositório, mantendo a estrutura. Não envie o ZIP como arquivo do projeto. O código fica disponível para importar ou fornecer ao Google AI Studio no fluxo de edição que você utilizar.

Os checkouts estão centralizados em src/comercial.js para preencher quando estiverem definidos. A seção de depoimentos permanece oculta enquanto não houver relatos reais autorizados.
