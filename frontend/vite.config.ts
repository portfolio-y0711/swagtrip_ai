import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig(({ command }) => {
  const isProduction = command === 'build'
  
  const plugins = [react()]
  
  // 빌드 시에만 HTML 변환 플러그인 추가
  if (isProduction) {
    plugins.push({
      name: 'fix-html-structure',
      transformIndexHtml: {
        enforce: 'post',
        transform(html: string) {
          return html
            .replace(/type="module"/g, '')
            .replace(/crossorigin/g, '')
            .replace(/<link rel="icon"[^>]*>/g, '')
            .replace(/<script[^>]*src="[^"]*"[^>]*><\/script>/g, '')
            .replace('</body>', '    <script src="script.js"></script>\n  </body>')
            .replace(/href="\/styles\.css"/g, 'href="styles.css"')
        }
      }
    })
  }

  return {
    plugins,
    build: {
      cssCodeSplit: false,
      rollupOptions: {
        output: {
          format: 'iife',
          entryFileNames: 'script.js',
          assetFileNames: (assetInfo) => {
            if (assetInfo.name?.endsWith('.css')) {
              return 'styles.css'
            }
            return '[name].[ext]'
          }
        }
      }
    }
  }
})
