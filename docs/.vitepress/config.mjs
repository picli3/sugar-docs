import { defineConfig } from 'vitepress'

function locale(en) {
  const index = en ? '/en/' : '/'
  const label = en ? 'User guides' : 'Guías de uso'
  return {
    label: en ? 'English' : 'Español',
    lang: en ? 'en' : 'es',
    description: en ? 'Build and troubleshoot diagrams in Sugar.' : 'Crea y revisa diagramas en Sugar.',
    themeConfig: {
      nav: [{ text: label, link: index }],
      sidebar: [{ text: label, items: [
        { text: en ? 'Overview' : 'Índice', link: index },
        { text: en ? 'GPIO without power' : 'GPIO sin alimentación', link: index + 'gpio.html' }
      ] }],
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

export default defineConfig({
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
