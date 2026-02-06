export default function Main() {
  return (
    <main className="flex-1 max-w-6xl w-full mx-auto py-12 px-4">
      <section className="text-center mb-12 p-8 bg-white rounded-lg shadow">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Bem-vindo ao React</h2>
        <p className="text-lg text-gray-600">Uma interface simples e funcional com Header, Main e Footer</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-lg shadow hover:shadow-xl hover:-translate-y-1 transition-all">
          <h3 className="text-xl font-bold text-purple-600 mb-4">Seção 1</h3>
          <p className="text-gray-600 leading-relaxed">Este é um exemplo de conteúdo principal na página.</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow hover:shadow-xl hover:-translate-y-1 transition-all">
          <h3 className="text-xl font-bold text-purple-600 mb-4">Seção 2</h3>
          <p className="text-gray-600 leading-relaxed">Você pode adicionar mais conteúdo conforme necessário.</p>
        </div>
        <div className="bg-white p-8 rounded-lg shadow hover:shadow-xl hover:-translate-y-1 transition-all">
          <h3 className="text-xl font-bold text-purple-600 mb-4">Seção 3</h3>
          <p className="text-gray-600 leading-relaxed">A interface está dividida em três partes principais.</p>
        </div>
      </section>
    </main>
  )
}
