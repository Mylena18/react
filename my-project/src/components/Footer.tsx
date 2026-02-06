export default function Footer() {
  return (
    <footer className="bg-slate-800 text-white py-8 border-t border-slate-700 mt-12">
      <div className="max-w-6xl mx-auto px-4">
        <p className="mb-4 text-center text-sm">&copy; 2026 Meu Site. Todos os direitos reservados.</p>
        <div className="flex justify-center gap-6 flex-col md:flex-row items-center">
          <a href="#privacy" className="text-gray-300 hover:text-purple-400 transition-colors">Privacidade</a>
          <a href="#terms" className="text-gray-300 hover:text-purple-400 transition-colors">Termos</a>
          <a href="#support" className="text-gray-300 hover:text-purple-400 transition-colors">Suporte</a>
        </div>
      </div>
    </footer>
  )
}
