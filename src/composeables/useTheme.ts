import { ref, onMounted } from 'vue'

const THEME_KEY = 'theme'
const defaultTheme = 'dark-solarized'

export function useTheme() {
  const theme = ref<string>(defaultTheme)

  const apply = (t: string) => {
    theme.value = t
    document.documentElement.setAttribute('data-theme', t)
    localStorage.setItem(THEME_KEY, t)
  }

  const toggle = () => {
    apply(theme.value === 'dark-solarized' ? 'light' : 'dark-solarized')
  }

  onMounted(() => {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved) apply(saved)
    else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      apply(prefersDark ? 'dark-solarized' : 'light')
    }
  })

  return { theme, apply, toggle }
}