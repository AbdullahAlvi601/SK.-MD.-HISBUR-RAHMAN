import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { portfolio } from './src/data/portfolio.js'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'portfolio-owner-metadata',
      transformIndexHtml(html) {
        const escapedName = portfolio.name.replace(/[&<>"']/g, (character) => ({
          '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
        })[character])
        return html.replaceAll('%%PORTFOLIO_OWNER%%', () => escapedName)
      },
    },
  ],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'motion-vendor',
              test: /node_modules[\\/](?:gsap|framer-motion|motion-dom|motion-utils)[\\/]/,
              priority: 10,
              includeDependenciesRecursively: true,
            },
          ],
        },
      },
    },
  },
})
