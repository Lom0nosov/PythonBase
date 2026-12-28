/* Единственная точка регистрации разделов. Порядок здесь = порядок навигации. */
window.PythonBase = {
  content: {},
  libraries: {},
  activeTechnology: 'python',
  catalog: {
    title: 'QA Base',
    tracks: [
      { id: 'qa', title: 'QA', description: 'Основа ручного тестирования', status: 'planned' },
      { id: 'aqa', title: 'AQA', description: 'Автоматизация тестирования', status: 'ready', technologies: [
        { id: 'python', title: 'Python', description: 'Понятная база языка: от первой переменной до декораторов.', status: 'ready', categories: [
          { id: 'topics', title: 'Основы Python', description: 'Типы, коллекции, функции и работа с ошибками', mark: '01' },
          { id: 'classes', title: 'Классы', description: 'Объекты, атрибуты и методы', mark: '02' },
          { id: 'oop', title: 'ООП', description: 'Интерфейсы, наследование и композиция', mark: '03' },
          { id: 'decorators', title: 'Декораторы', description: 'Обёртки, аргументы и порядок вызовов', mark: '04' },
          { id: 'contexts', title: 'Контекстные менеджеры', description: 'with, ресурсы и гарантированная уборка', mark: '05' },
          { id: 'builtins', title: 'Функции и стандартная библиотека', description: 'Готовые инструменты для повседневных задач', mark: '06' },
          { id: 'methods', title: 'Методы коллекций', description: 'Что вызвать, что вернётся и что изменится', mark: '07' },
        ] },
        { id: 'pytest', title: 'pytest', description: 'Шпаргалка по запуску тестов, проверкам и настройке pytest.', status: 'ready', categories: [
          { id:'basics', mark:'01', title:'Запуск и проверки', description:'Запуск через терминал, выбор тестов и проверка результата' },
          { id:'fixtures', mark:'02', title:'Фикстуры', description:'Создание фикстур, область действия, очистка и общие данные' },
          { id:'params', mark:'03', title:'Параметризация', description:'Наборы данных для тестов и передача параметров в фикстуры' },
          { id:'marks', mark:'04', title:'Маркеры и статусы', description:'Отбор по меткам, skip, skipif и xfail' },
          { id:'extensions', mark:'05', title:'Настройки и расширения', description:'pytest.ini, опции запуска, хуки и плагины' },
        ] },
        { id: 'playwright', title: 'Playwright', description: 'Автоматизация браузера и UI-тесты', status: 'planned' },
      ] },
    ],
  },
};

// Каждый учебный раздел хранит свои категории и материалы отдельно.
window.PythonBase.libraries.python = window.PythonBase.content;

// Если пример продолжает шаблон, показываем только вызов и копируем оба фрагмента.
window.PythonBase.pythonTask = (id, action, api, hint, template, sample) => {
  const usage = sample.usage;
  const example = usage ? template + '\n\n' + usage : sample;
  return {id, action, api, title:action+' · '+api, paragraphs:[hint], template, example, usage,
    label:usage ? 'Пример · после шаблона' : 'Пример · Python'};
};
