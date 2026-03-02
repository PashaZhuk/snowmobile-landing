const TOURS = [
  {
    id: 1,
    name: 'Ледяной Бриз',
    price: '6 000',
    time: '1.5 часа',
    difficulty: 'Новичок',
    description: 'Легкая прогулка по заснеженному лесу. Идеально для первого знакомства со снегоходом и семейных фотосессий.',
    img: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 2,
    name: 'Путь Полярника',
    price: '12 500',
    time: '4 часа',
    difficulty: 'Средний',
    description: 'Экспедиция к замерзшим водопадам через перевалы. Настоящее зимнее приключение для тех, кто ищет масштаб.',
    img: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 3,
    name: 'Вертикальный Предел',
    price: '22 000',
    time: 'Весь день',
    difficulty: 'Профи',
    description: 'Горный фрирайд по глубокому пухляку. Только для опытных райдеров, готовых бросить вызов стихии.',
    img: 'https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?auto=format&fit=crop&q=80&w=1200'
  }
];

export const Catalog = () => {
  // Функция для плавного скролла к форме
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="catalog" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-gray-900">Наши направления</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {TOURS.map((tour) => (
            <div key={tour.id} className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={tour.img} 
                  alt={tour.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-gray-900 shadow-sm">
                  {tour.difficulty}
                </div>
              </div>
              
              <div className="p-8 flex flex-1 flex-col">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 transition-colors">
                  {tour.name}
                </h3>
                
                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1">
                  {tour.description}
                </p>

                <div className="flex justify-between items-center mb-6 pt-4 border-t border-gray-50">
                  <span className="text-gray-400 text-sm font-medium">⏱ {tour.time}</span>
                  <span className="font-black text-2xl text-gray-900">{tour.price} ₽</span>
                </div>

                {/* Добавили onClick сюда */}
                <button 
                  onClick={scrollToContact}
                  className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-blue-600 transition-all transform active:scale-95 shadow-lg hover:shadow-blue-500/20"
                >
                  Забронировать тур
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};