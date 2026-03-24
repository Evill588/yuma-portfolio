import Contact from "./components/contact"
import Footer from "./components/footer"
import Hero from "./components/hero"
import NavBar from "./components/navBar"
import Resume from "./components/resume"
import Service from "./components/Service"

function App () {
  return (
    <>
      <header className="w-full h-screen bg-blue-100">
        <NavBar />
        <Hero />
      </header>
      <main className="w-full">
        <Resume />
        <Service />
        <Contact />
      </main>
      <footer className="w-full bg-gray-800 text-white">
        <Footer />
      </footer>
    </>
  )
}

export default App