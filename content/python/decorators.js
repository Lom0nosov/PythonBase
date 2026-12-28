(() => {
 const {pythonTask: task} = window.PythonBase;
 window.PythonBase.content.decorators = [
  {
   title: "Простой декоратор",
   lead: "Добавить действие до и после функции, не меняя её саму.",
   id: "simple",
   aliases: ["decorator", "обертка", "wrapper", "декораторы", "simple"],
   related: ["decorators/universal", "decorators/parameterized", "topics/scope"],
   source: "https://docs.python.org/3/library/functools.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Добавить действие перед вызовом", "@decorator",
     "Обёртка выполняет дополнительный код и возвращает результат исходной функции.",
`def trace(func):
    def wrapper():
        print("Старт")
        return func()
    return wrapper`,
{usage: `@trace
def greet():
    return "Привет"

print(greet())`}),
    task("without-at", "Применить декоратор вручную", "f = decorator(f)",
     "Передайте функцию в декоратор и сохраните полученную обёртку под тем же именем.",
`def double(func):
    def wrapper():
        return func() * 2
    return wrapper`,
{usage: `def number():
    return 3

number = double(number)
print(number())`}),
   ]
  },
  {
   title: "Аргументы, return и wraps",
   lead: "Шаблон декоратора, который подходит для любой обычной функции.",
   id: "universal",
   aliases: ["universal"],
   related: ["topics/args-kwargs", "decorators/simple", "decorators/method"],
   source: "https://docs.python.org/3/library/functools.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Передать аргументы и вернуть результат", "*args, **kwargs",
     "Передайте все аргументы в исходную функцию через распаковку. Сохраните результат через return.",
`def trace(func):
    def wrapper(*args, **kwargs):
        print(func.__name__)
        return func(*args, **kwargs)
    return wrapper`,
{usage: `@trace
def add(a, b):
    return a + b

print(add(2, b=3))`}),
    task("limitations", "Сохранить имя функции", "@wraps",
     "Поставьте wraps над обёрткой, чтобы сохранить имя и документацию исходной функции.",
`from functools import wraps

def trace(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print("Старт")
        return func(*args, **kwargs)
    return wrapper`,
{usage: `@trace
def greet():
    return "Привет"

print(greet.__name__)`}),
   ]
  },
  {
   title: "Декоратор с параметрами",
   lead: "Передайте настройку при объявлении декоратора и используйте её в обёртке.",
   id: "parameterized",
   aliases: ["parameterized"],
   related: ["decorators/simple", "decorators/stateful", "decorators/retry"],
   source: "https://docs.python.org/3/library/functools.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Передать настройку декоратору", "@repeat(n)",
     "Внешняя функция получает число повторов и возвращает декоратор.",
`def repeat(n):
    def decorate(func):
        def wrapper():
            for _ in range(n):
                func()
        return wrapper
    return decorate`,
{usage: `@repeat(2)
def greet():
    print("Привет")

greet()`}),
    task("stacking", "Применить два декоратора", "@outer, @inner",
     "Ближайший к функции декоратор применяется первым. В примере сначала добавится Б, затем А.",
`def prefix(text):
    def decorate(func):
        return lambda: text + func()
    return decorate`,
{usage: `@prefix("А")
@prefix("Б")
def word():
    return "В"

print(word())`}),
   ]
  },
  {
   title: "Состояние в декораторе",
   lead: "Декоратор, который помнит что-то между вызовами: например, счётчик.",
   id: "stateful",
   aliases: ["stateful"],
   related: ["topics/scope", "decorators/cache", "decorators/method"],
   source: "https://docs.python.org/3/library/functools.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Посчитать вызовы", "nonlocal",
     "Храните счётчик во внешней функции, чтобы он сохранялся между вызовами.",
`def count(func):
    n = 0
    def wrapper():
        nonlocal n
        n += 1
        print(n)
        return func()
    return wrapper`,
{usage: `@count
def hello():
    print("Привет")

hello()
hello()`}),
    task("scope", "Вести отдельные счётчики", "wrapper.calls",
     "Каждая обёртка получает свой атрибут calls.",
`def count(func):
    def wrapper():
        wrapper.calls += 1
        return func()
    wrapper.calls = 0
    return wrapper`,
{usage: `a = count(int)
b = count(str)
a()
a()
b()
print(a.calls, b.calls)`}),
   ]
  },
  {
   title: "Кэширование результатов",
   lead: "Не считать заново то, что уже посчитано.",
   id: "cache",
   aliases: ["cache"],
   related: ["topics/references-copy", "decorators/stateful", "topics/tuples"],
   source: "https://docs.python.org/3/library/functools.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Запомнить результат функции", "@cache",
     "Повторный вызов с теми же аргументами получает сохранённое значение. Аргументы должны быть хешируемыми.",
`from functools import cache

@cache
def square(n):
    print("Вычисляем")
    return n * n`,
{usage: `print(square(3))
print(square(3))`}),
    task("mutable-result", "Защитить сохранённый результат от изменений", "tuple",
     "Храните в кэше кортеж и создавайте отдельный список перед изменениями.",
`from functools import cache

@cache
def numbers():
    return (1, 2)`,
{usage: `items = list(numbers())
items.append(3)
print(items, numbers())`}),
   ]
  },
  {
   title: "Логирование вызовов",
   lead: "Видеть, когда функция началась, закончилась или упала.",
   id: "logging",
   aliases: ["logging"],
   related: ["decorators/universal", "topics/exceptions", "decorators/timer"],
   source: "https://docs.python.org/3/library/functools.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Показать начало и конец вызова", "try, finally",
     "Сообщение в finally появится и при ошибке.",
`def log(func):
    def wrapper():
        print("Старт")
        try:
            return func()
        finally:
            print("Конец")
    return wrapper`,
{usage: `@log
def greet():
    print("Привет")

greet()`}),
    task("logging-module", "Записать имя функции в лог", "logging.info",
     "Включите уровень INFO, чтобы увидеть сообщение в терминале.",
`import logging

def log(func):
    def wrapper():
        logging.info(func.__name__)
        return func()
    return wrapper`,
{usage: `logging.basicConfig(level=logging.INFO)

@log
def total():
    return 5

print(total())`}),
   ]
  },
  {
   title: "Измерение времени",
   lead: "Узнать, сколько времени работала функция — даже если она упала.",
   id: "timer",
   aliases: ["timer"],
   related: ["topics/exceptions", "decorators/logging", "contexts/contextmanager"],
   source: "https://docs.python.org/3/library/functools.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Измерить время выполнения", "perf_counter",
     "Вычтите время старта из показания после вызова. Результат измеряется в секундах.",
`from time import perf_counter

def timed(func):
    def wrapper():
        start = perf_counter()
        result = func()
        print(perf_counter() - start)
        return result
    return wrapper`,
{usage: `@timed
def total():
    return sum(range(100))

print(total())`}),
    task("timing-errors", "Измерить время даже при ошибке", "finally",
     "Выведите длительность в finally. Исключение дойдёт до вызывающего кода.",
`from time import perf_counter

def timed(func):
    def wrapper():
        start = perf_counter()
        try:
            return func()
        finally:
            print(perf_counter() - start)
    return wrapper`,
{usage: `@timed
def parse():
    return int("х")

try:
    parse()
except ValueError:
    print("Ошибка ввода")`}),
   ]
  },
  {
   title: "Проверка аргументов",
   lead: "Проверить аргумент одинаково для `f(5)` и `f(n=5)`.",
   id: "validation",
   aliases: ["validation"],
   related: ["topics/args-kwargs", "topics/exceptions", "decorators/universal"],
   source: "https://docs.python.org/3/library/functools.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Проверить число до вызова", "@positive",
     "Явный параметр n принимает и позиционное, и именованное значение. Разрешаем только положительные целые числа.",
`def positive(func):
    def wrapper(n):
        if type(n) is not int or n <= 0:
            raise ValueError("Нужно целое число больше нуля")
        return func(n)
    return wrapper`,
{usage: `@positive
def scale(n):
    return n * 2

print(scale(5), scale(n=5))`}),
    task("named-parameter", "Проверить именованный аргумент", "*, name",
     "Звёздочка требует передать name по имени. Пустую строку отклоняем до вызова.",
`def required(func):
    def wrapper(*, name):
        if not name.strip():
            raise ValueError("Введите имя")
        return func(name=name)
    return wrapper`,
{usage: `@required
def greet(name):
    return "Привет, " + name

print(greet(name="Аня"))`}),
   ]
  },
  {
   title: "Повтор при временной ошибке",
   lead: "Повторить попытку при временном сбое — но не прятать настоящие ошибки.",
   id: "retry",
   aliases: ["повтор", "повторить", "ошибка соединения", "retry"],
   related: ["topics/exceptions", "decorators/parameterized", "decorators/logging"],
   source: "https://docs.python.org/3/library/functools.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Повторить вызов при сбое соединения", "except ConnectionError",
     "При временной ошибке сделайте до трёх попыток. Последнюю ошибку передайте дальше через raise.",
`def retry(func):
    def wrapper(*args, **kwargs):
        for attempt in range(3):
            try:
                return func(*args, **kwargs)
            except ConnectionError:
                if attempt == 2:
                    raise
    return wrapper`,
{usage: `ready = iter([False, True])

@retry
def load():
    if not next(ready):
        raise ConnectionError
    return "Готово"

print(load())`}),
    task("retry-boundaries", "Ограничить повтор одной попыткой", "try, except",
     "Повторяйте только безопасную операцию чтения. Ошибки проверки должны сразу выйти наружу.",
`def retry_once(func):
    def wrapper():
        try:
            return func()
        except ConnectionError:
            return func()
    return wrapper`,
{usage: `@retry_once
def read():
    return "Ответ"

print(read())`}),
   ]
  },
  {
   title: "Декоратор метода",
   lead: "Повесить декоратор на метод класса.",
   id: "method",
   aliases: ["method"],
   related: ["classes/self", "classes/classmethod", "decorators/universal"],
   source: "https://docs.python.org/3/library/functools.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Передать объект обёртке", "self",
     "Первым аргументом метода приходит объект. Передайте его в исходный метод.",
`def trace(func):
    def wrapper(self, *args, **kwargs):
        print(func.__name__)
        return func(self, *args, **kwargs)
    return wrapper`,
{usage: `class User:
    @trace
    def greet(self):
        return "Привет"

print(User().greet())`}),
    task("class-static", "Совместить с методом класса", "@classmethod, @staticmethod",
     "Поставьте classmethod или staticmethod выше собственного декоратора.",
`def trace(func):
    def wrapper(*args, **kwargs):
        print(func.__name__)
        return func(*args, **kwargs)
    return wrapper`,
{usage: `class Item:
    @classmethod
    @trace
    def label(cls):
        return cls.__name__

print(Item.label())`}),
   ]
  },
 ];
})();
