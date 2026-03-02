export const ContactForm = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Остались вопросы?</h2>
        <p className="text-gray-500 mb-10">Оставьте номер, и мы подберем тур под ваш уровень подготовки.</p>
        <form className="space-y-4">
          <input 
            type="text" 
            placeholder="Ваше имя" 
            className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:border-blue-500 focus:bg-white focus:ring-0 transition-all outline-none"
          />
          <input 
            type="tel" 
            placeholder="+7 (___) ___-__-__" 
            className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:border-blue-500 focus:bg-white focus:ring-0 transition-all outline-none"
          />
          <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition-all">
            Жду звонка
          </button>
        </form>
      </div>
    </section>
  );
};