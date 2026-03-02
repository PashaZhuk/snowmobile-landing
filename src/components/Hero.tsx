export const Hero = () => {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-black">
      {/* Фоновое изображение с экспедиционным вайбом */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&q=80&w=2000" 
          alt="Снежная экспедиция на снегоходах" 
          className="w-full h-full object-cover opacity-70"
        />
        {/* Градиентная маска для лучшей читаемости текста */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-tighter mb-6 drop-shadow-2xl">
          Покори снежные <span className="text-blue-500">вершины</span>
        </h1>
        <p className="text-gray-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light drop-shadow-md">
          Экстремальные экспедиции и прокат топовой техники. Опыт не важен — драйв гарантирован в каждой поездке.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#catalog" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/20 text-center">
            Выбрать тур
          </a>
          <a href="#contact" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-full font-bold transition-all text-center">
            Связаться с нами
          </a>
        </div>
      </div>
    </section>
  );
};