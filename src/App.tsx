import { AppProvider } from './lib/ctx'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Results } from './components/Results'
import { Programs } from './components/Programs'
import { Branches } from './components/Branches'
import { LeadModal } from './components/LeadModal'
import { LeadSection, Mentors, Faq, Footer } from './components/Lower'

export default function App() {
  return (
    <AppProvider>
      <a href="#results" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-snow focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Results />
        <Programs />
        <Branches />
        <LeadSection />
        <Mentors />
        <Faq />
      </main>
      <Footer />
      <LeadModal />
    </AppProvider>
  )
}
