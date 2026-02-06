export default function Header() {
  return (
    <header className="bg-gradient-to-r from-purple-500 to-purple-700 text-white py-4 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Meu Site</h1>
        <nav className="flex gap-6">
          <a href="#home" className="hover:opacity-80 transition-opacity">Home</a>
          <a href="#about" className="hover:opacity-80 transition-opacity">Sobre</a>
          <a href="#services" className="hover:opacity-80 transition-opacity">Serviços</a>
          <a href="#contact" className="hover:opacity-80 transition-opacity">Contato</a>
        </nav>
      </div>
    </header>
  )
}
