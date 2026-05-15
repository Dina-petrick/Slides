import { ThemeProvider } from './context/ThemeContext'
import SlideDeck from './components/SlideDeck'

export default function App() {
  return (
    <ThemeProvider>
      <SlideDeck />
    </ThemeProvider>
  )
}
