import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Services from './components/Services'
import HowIBuild from './components/HowIBuild'
import Projects from './components/Projects'
import Results from './components/Results'
import RecentWork from './components/RecentWork'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
    return (
        <div className="App min-h-screen bg-editorial-bg text-editorial-text selection:bg-editorial-accent selection:text-editorial-text">
            <Navigation />
            <main>
                <Hero />
                <About />
                <Experience />
                <Services />
                <HowIBuild />
                <Projects />
                <Results />
                <RecentWork />
                <Contact />
            </main>
            <Footer />
        </div>
    )
}

export default App
