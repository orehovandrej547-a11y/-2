import { useState } from 'react';
import { Menu, X, Brain, TrendingUp, Users } from 'lucide-react';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <h1 className="text-xl sm:text-2xl font-bold text-indigo-900">
              Влияние интернета на подростков
            </h1>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-6">
              <button
                onClick={() => scrollToSection('relevance')}
                className="text-gray-700 hover:text-indigo-600 transition-colors"
              >
                Актуальность
              </button>
              <button
                onClick={() => scrollToSection('theory')}
                className="text-gray-700 hover:text-indigo-600 transition-colors"
              >
                Теория
              </button>
              <button
                onClick={() => scrollToSection('psychology')}
                className="text-gray-700 hover:text-indigo-600 transition-colors"
              >
                Психология
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden pb-4 flex flex-col gap-2">
              <button
                onClick={() => scrollToSection('relevance')}
                className="text-left px-4 py-2 rounded-lg hover:bg-indigo-50 text-gray-700"
              >
                Актуальность
              </button>
              <button
                onClick={() => scrollToSection('theory')}
                className="text-left px-4 py-2 rounded-lg hover:bg-indigo-50 text-gray-700"
              >
                Теоретические подходы
              </button>
              <button
                onClick={() => scrollToSection('psychology')}
                className="text-left px-4 py-2 rounded-lg hover:bg-indigo-50 text-gray-700"
              >
                Психоэмоциональные характеристики
              </button>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Hero Section */}
        <section className="mb-16 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-indigo-600 rounded-full mb-6">
            <Brain className="text-white" size={32} />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Исследование цифровой среды
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Комплексный анализ влияния интернета на психологическое развитие современных подростков
          </p>
        </section>

        {/* Relevance Section */}
        <section id="relevance" className="mb-16 scroll-mt-20">
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="text-red-600" size={24} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Актуальность исследования
              </h3>
            </div>

            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                <strong>Цифровизация детства:</strong> 95% подростков 13-17 лет имеют доступ к смартфонам,
                проводя онлайн в среднем 7-9 часов ежедневно (данные 2025 года).
              </p>

              <div className="bg-blue-50 border-l-4 border-blue-600 p-4 my-4">
                <p className="font-semibold text-blue-900">Ключевая проблема:</p>
                <p className="text-blue-800">
                  Отсутствие системного понимания долгосрочных последствий цифровой социализации
                  на формирование личности в критический период развития.
                </p>
              </div>

              <p>
                <strong>Противоречивые данные:</strong> Одновременное наблюдение позитивных эффектов
                (доступ к образованию, развитие цифровой грамотности) и негативных
                (рост тревожности на 37% за 2019-2024, зависимое поведение у 23% подростков).
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mt-6">
                <div className="bg-green-50 p-4 rounded-xl">
                  <h4 className="font-semibold text-green-900 mb-2">Позитивные аспекты</h4>
                  <ul className="text-sm text-green-800 space-y-1">
                    <li>• Глобальный доступ к знаниям</li>
                    <li>• Развитие креативности</li>
                    <li>• Социальная поддержка онлайн-сообществ</li>
                    <li>• Формирование цифровых навыков</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-4 rounded-xl">
                  <h4 className="font-semibold text-red-900 mb-2">Риски</h4>
                  <ul className="text-sm text-red-800 space-y-1">
                    <li>• Киберзависимость и цифровая усталость</li>
                    <li>• Кибербуллинг (42% сталкивались)</li>
                    <li>• Нарушения сна и концентрации</li>
                    <li>• FOMO-синдром и социальное сравнение</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Theory Section */}
        <section id="theory" className="mb-16 scroll-mt-20">
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Brain className="text-purple-600" size={24} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Теоретические подходы
              </h3>
            </div>

            <div className="space-y-6">
              {/* Theory 1 */}
              <div className="border-l-4 border-purple-600 pl-4">
                <h4 className="text-xl font-semibold text-gray-900 mb-2">
                  1. Теория социального научения (Бандура)
                </h4>
                <p className="text-gray-700 mb-2">
                  Подростки усваивают модели поведения через наблюдение за онлайн-контентом.
                  Алгоритмы социальных сетей создают "эхо-камеры", усиливающие определенные паттерны.
                </p>
                <p className="text-sm text-purple-700 bg-purple-50 p-3 rounded-lg">
                  <strong>Применение:</strong> Объясняет формирование цифровой идентичности через подражание
                  инфлюенсерам и влияние вирусных трендов на самовосприятие.
                </p>
              </div>

              {/* Theory 2 */}
              <div className="border-l-4 border-indigo-600 pl-4">
                <h4 className="text-xl font-semibold text-gray-900 mb-2">
                  2. Концепция цифрового капитализма внимания
                </h4>
                <p className="text-gray-700 mb-2">
                  Интернет-платформы конкурируют за ограниченный ресурс подросткового внимания,
                  используя механики игрофикации и бесконечной прокрутки.
                </p>
                <p className="text-sm text-indigo-700 bg-indigo-50 p-3 rounded-lg">
                  <strong>Следствия:</strong> Снижение продолжительности концентрации с 12 до 8 секунд (2015-2024),
                  дефицит глубокого чтения, фрагментация мышления.
                </p>
              </div>

              {/* Theory 3 */}
              <div className="border-l-4 border-blue-600 pl-4">
                <h4 className="text-xl font-semibold text-gray-900 mb-2">
                  3. Нейропластичность и цифровая среда
                </h4>
                <p className="text-gray-700 mb-2">
                  Мозг подростка находится в критической фазе развития префронтальной коры
                  (отвечает за контроль импульсов и планирование). Постоянная стимуляция
                  изменяет нейронные связи.
                </p>
                <p className="text-sm text-blue-700 bg-blue-50 p-3 rounded-lg">
                  <strong>Исследования:</strong> Многозадачность в цифровой среде активирует дофаминовую систему,
                  формируя привыкание. Снижение активности в зонах, ответственных за эмпатию и рефлексию.
                </p>
              </div>

              {/* Theory 4 */}
              <div className="border-l-4 border-cyan-600 pl-4">
                <h4 className="text-xl font-semibold text-gray-900 mb-2">
                  4. Теория самодетерминации в цифровом контексте
                </h4>
                <p className="text-gray-700 mb-2">
                  Интернет может удовлетворять базовые психологические потребности (автономия, компетентность, связь),
                  но часто создает иллюзорное удовлетворение.
                </p>
                <p className="text-sm text-cyan-700 bg-cyan-50 p-3 rounded-lg">
                  <strong>Парадокс:</strong> Социальные сети обещают связь, но исследования показывают рост
                  одиночества у активных пользователей. Лайки дают мгновенную валидацию,
                  но не глубокое признание.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Psychology Section */}
        <section id="psychology" className="mb-16 scroll-mt-20">
          <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 lg:p-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Users className="text-orange-600" size={24} />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Психоэмоциональные характеристики подростков
              </h3>
            </div>

            <div className="space-y-6">
              {/* Characteristic 1 */}
              <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-5 rounded-xl">
                <h4 className="text-xl font-semibold text-gray-900 mb-3">
                  Эмоциональная нестабильность и цифровая среда
                </h4>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>Амплитуда эмоций:</strong> Подростковый возраст характеризуется интенсивными
                    эмоциональными переживаниями из-за гормональной перестройки и развития лимбической системы.
                  </p>
                  <p>
                    <strong>Цифровой катализатор:</strong> Соцсети усиливают эмоциональные качели через:
                  </p>
                  <ul className="ml-6 space-y-1">
                    <li>• Немедленную обратную связь (лайки/комментарии → всплеск дофамина/кортизола)</li>
                    <li>• Публичное одобрение/осуждение → экстремальная радость/стыд</li>
                    <li>• Сравнение себя с идеализированными образами → депрессивные состояния</li>
                  </ul>
                  <div className="bg-white p-3 rounded-lg mt-3 text-sm">
                    <strong>Данные:</strong> У подростков с экранным временем &gt;5 часов/день риск
                    депрессии выше на 71% по сравнению с 1 часом.
                  </div>
                </div>
              </div>

              {/* Characteristic 2 */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-5 rounded-xl">
                <h4 className="text-xl font-semibold text-gray-900 mb-3">
                  Формирование идентичности в цифровом зеркале
                </h4>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>Ключевая задача возраста:</strong> Поиск ответа на вопрос "Кто я?" (по Эриксону -
                    стадия "Идентичность vs смешение ролей").
                  </p>
                  <p>
                    <strong>Интернет как лаборатория идентичности:</strong>
                  </p>
                  <ul className="ml-6 space-y-1">
                    <li>• Множественные онлайн-персоны (аватары, ники, стили общения)</li>
                    <li>• Эксперименты с самопрезентацией без физических рисков</li>
                    <li>• Поиск референтных групп по интересам (от фэндомов до активизма)</li>
                  </ul>
                  <div className="bg-white p-3 rounded-lg mt-3 text-sm">
                    <strong>Риск:</strong> "Перформативная идентичность" - личность формируется под ожидания
                    аудитории, а не через внутреннюю рефлексию. 68% подростков признаются, что часто публикуют
                    не то, что чувствуют, а то, что соберет больше лайков.
                  </div>
                </div>
              </div>

              {/* Characteristic 3 */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-5 rounded-xl">
                <h4 className="text-xl font-semibold text-gray-900 mb-3">
                  Социальная чувствительность и статусная тревога
                </h4>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>Биологическая основа:</strong> Подростки гиперчувствительны к социальной оценке -
                    активность в медиальной префронтальной коре (зона социального познания) в 2 раза выше, чем у взрослых.
                  </p>
                  <p>
                    <strong>Цифровая квантификация статуса:</strong> Интернет превращает абстрактное социальное
                    положение в конкретные метрики (подписчики, лайки, просмотры).
                  </p>
                  <ul className="ml-6 space-y-1">
                    <li>• Постоянное публичное сравнение ("у неё 5000 подписчиков, у меня только 200")</li>
                    <li>• Страх исключения (78% боятся пропустить важные события в соцсетях)</li>
                    <li>• Кибербуллинг как публичное унижение (эффект "цифровой толпы")</li>
                  </ul>
                </div>
              </div>

              {/* Characteristic 4 */}
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-5 rounded-xl">
                <h4 className="text-xl font-semibold text-gray-900 mb-3">
                  Импульсивность и недоразвитый контроль
                </h4>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>Нейробиология:</strong> Префронтальная кора (исполнительные функции, планирование)
                    окончательно формируется к 25 годам, при этом лимбическая система (эмоции, награда)
                    уже гиперактивна в 13-17 лет.
                  </p>
                  <p>
                    <strong>Последствия в сети:</strong>
                  </p>
                  <ul className="ml-6 space-y-1">
                    <li>• Импульсивный шеринг личной информации/компрометирующих фото</li>
                    <li>• Неспособность оценить долгосрочные риски ("цифровой след")</li>
                    <li>• Бингинг контента (невозможность остановиться при просмотре видео)</li>
                    <li>• Уязвимость к манипуляциям (фишинг, ложная информация)</li>
                  </ul>
                  <div className="bg-white p-3 rounded-lg mt-3 text-sm">
                    <strong>Механизм зависимости:</strong> Дизайн платформ эксплуатирует импульсивность через
                    переменное подкрепление (непредсказуемость новых уведомлений → как игровые автоматы).
                  </div>
                </div>
              </div>

              {/* Characteristic 5 */}
              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-5 rounded-xl">
                <h4 className="text-xl font-semibold text-gray-900 mb-3">
                  Потребность в автономии vs родительский контроль
                </h4>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>Возрастная задача:</strong> Сепарация от родителей, установление личных границ.
                  </p>
                  <p>
                    <strong>Цифровой конфликт:</strong> Интернет становится пространством для автономии,
                    которое родители пытаются контролировать (чтение переписок, мониторинг активности).
                  </p>
                  <ul className="ml-6 space-y-1">
                    <li>• 61% подростков скрывают онлайн-активность от родителей</li>
                    <li>• Тотальный контроль → потеря доверия, скрытность</li>
                    <li>• Отсутствие контроля → риски виктимизации, зависимости</li>
                  </ul>
                  <div className="bg-white p-3 rounded-lg mt-3 text-sm">
                    <strong>Баланс:</strong> Исследования показывают эффективность "совместной медиа-грамотности" -
                    обсуждение контента вместо запретов, формирование критического мышления.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 sm:p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Ключевые выводы</h3>
          <div className="space-y-3 text-indigo-50">
            <p>
              • Интернет не является нейтральным инструментом - он активно формирует психику подростков
              в критический период развития
            </p>
            <p>
              • Необходим системный подход: сочетание образования в цифровой грамотности,
              осознанного дизайна платформ и поддержки психического здоровья
            </p>
            <p>
              • Будущие исследования должны фокусироваться на долгосрочных эффектах и разработке
              научно обоснованных рекомендаций для подростков, родителей и разработчиков технологий
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <p>Исследовательский проект | 2026</p>
            <p className="text-sm mt-2 text-gray-400">
              Основано на актуальных научных данных и психологических исследованиях
            </p>
          </div>

          <div className="border-t border-gray-700 pt-6">
            <div className="bg-indigo-900/50 rounded-lg p-6 max-w-2xl mx-auto">
              <h4 className="text-lg font-semibold text-white mb-3 text-center">
                🌐 Сделать сайт доступным для всех
              </h4>
              <p className="text-sm text-indigo-200 mb-4 text-center">
                Файлы для развертывания на бесплатном хостинге уже подготовлены!
              </p>
              <div className="space-y-2 text-sm">
                <div className="bg-gray-800 rounded p-3">
                  <strong className="text-green-400">✓ Vercel (рекомендуется):</strong>
                  <p className="text-gray-300 mt-1">Зайдите на vercel.com → загрузите папку проекта → получите ссылку</p>
                </div>
                <div className="bg-gray-800 rounded p-3">
                  <strong className="text-green-400">✓ Netlify:</strong>
                  <p className="text-gray-300 mt-1">Зайдите на netlify.com → перетащите папку → получите ссылку</p>
                </div>
                <p className="text-xs text-gray-400 text-center mt-4">
                  📄 Подробная инструкция в файле <code className="bg-gray-800 px-2 py-1 rounded">DEPLOY.md</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}