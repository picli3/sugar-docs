import { defineConfig } from 'vitepress'
import { openSync, readSync, closeSync } from 'node:fs'
import navigation from './navigation.mjs'

function locale(en) {
  const index = en ? '/en/' : '/'
  const label = en ? 'User guides' : 'Guías de uso'
  return {
    label: en ? 'English' : 'Español',
    lang: en ? 'en' : 'es',
    description: en ? 'Build and troubleshoot diagrams in Sugar.' : 'Crea y revisa diagramas en Sugar.',
    themeConfig: {
      notFound: {
        title: en ? 'Guide not found' : 'Guía no encontrada',
        quote: en ? 'Check the address or search the guides by topic.' : 'Revisa la dirección o busca la guía por tema.',
        linkLabel: en ? 'Return to the guide index' : 'Volver al índice de guías',
        linkText: en ? 'Browse guides' : 'Ver las guías'
      },
      nav: [{ text: label, link: index }],
      sidebar: [
        { text: label, items: [{ text: en ? 'Overview' : 'Índice', link: index }] },
        ...navigation.map(([es, english, items]) => ({
          text: en ? english : es,
          collapsed: true,
          items: items.map(([key, spanish, title]) => ({ text: en ? title : spanish, link: index + key + '.html' }))
        }))
      ],
      ...(!en && {
        outline: { label: 'En esta página' },
        docFooter: { prev: 'Anterior', next: 'Siguiente' },
        sidebarMenuLabel: 'Menú',
        returnToTopLabel: 'Volver arriba',
        darkModeSwitchLabel: 'Tema',
        lightModeSwitchTitle: 'Usar tema claro',
        darkModeSwitchTitle: 'Usar tema oscuro',
        langMenuLabel: 'Cambiar idioma',
        skipToContentLabel: 'Saltar al contenido'
      })
    }
  }
}

// Screenshots are taken at 1.5x. Declaring their real size keeps them sharp and avoids layout shifts.
function screenshots(md) {
  const image = md.renderer.rules.image
  md.renderer.rules.image = (tokens, index, options, env, self) => {
    const token = tokens[index], src = token.attrGet('src')
    if (!src.startsWith('/images/')) return image(tokens, index, options, env, self)
    const header = Buffer.alloc(24), file = openSync(new URL('../public' + src, import.meta.url))
    readSync(file, header, 0, 24, 0)
    closeSync(file)
    token.attrSet('width', String(Math.round(header.readUInt32BE(16) / 1.5)))
    token.attrSet('height', String(Math.round(header.readUInt32BE(20) / 1.5)))
    token.attrSet('loading', 'lazy')
    return `<a class="screenshot" href="/docs${src}" target="_blank">${image(tokens, index, options, env, self)}</a>`
  }
}

export default defineConfig({
  markdown: { config: screenshots },
  title: 'Sugar',
  base: '/docs/',
  locales: { root: locale(false), en: locale(true) },
  themeConfig: {
    i18nRouting: true,
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
              modal: {
                noResultsText: 'Sin resultados para',
                resetButtonTitle: 'Limpiar búsqueda',
                displayDetails: 'Mostrar detalles',
                backButtonTitle: 'Volver',
                footer: { selectText: 'Seleccionar', navigateText: 'Navegar', closeText: 'Cerrar' }
              }
            }
          }
        }
      }
    }
  }
})
