import './App.css';
// Импортируем наши новые компоненты
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { ContactForm } from './components/ContactForm';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased selection:bg-blue-500 selection:text-white">
      {/* Шапка (опционально, можно вынести в отдельный файл) */}
      <nav className="fixed top-0 w-full z-50 bg-black/10 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-white">
          <div className="text-2xl font-black tracking-tighter uppercase">Snow<span className="text-blue-500">Drive</span></div>
          <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest">
            <a href="#catalog" className="hover:text-blue-400 transition-colors">Туры</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Контакты</a>
          </div>
        </div>
      </nav>

      <main>
        {/* Главный экран с призывом к действию */}
        <Hero />

        {/* Сетка с турами и ценами */}
        <Catalog />

        {/* Форма захвата контактов для Supabase */}
        <ContactForm />
      </main>

      {/* Простой футер */}
      <footer className="bg-gray-900 py-12 text-center text-gray-500 text-sm">
        <p>&copy; 2026 SnowDrive. Все права защищены. Разработано для теста спроса.</p>
      </footer>
    </div>
  );
}

export default App;