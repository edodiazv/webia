import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import UseCases from './components/UseCases'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors duration-300 dark:bg-[#0f172a] dark:text-slate-100">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <Hero />
        <Features />
        <UseCases />
      </main>
      <Footer />
    </div>
  )
}

export default App
