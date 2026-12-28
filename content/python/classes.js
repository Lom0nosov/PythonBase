(() => {
 const {pythonTask: task} = window.PythonBase;
 window.PythonBase.content.classes = [
  {
   title: "Класс",
   lead: "Класс — это чертёж: он описывает, какие данные хранит объект и что умеет делать.",
   id: "class",
   related: ["classes/instance", "classes/init"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Объявить класс", "class",
     "Запишите общие свойства и методы внутри класса с отступом.",
`class Item:
    price = 10`,
`class Cat:
    sound = "Мяу"

print(Cat.sound)`),
    task("part-2", "Создать объект класса", "Class()",
     "Скобки после имени класса создают экземпляр. Через точку прочитайте его свойство.",
`class Item:
    price = 10

item = Item()`,
`class Cat:
    sound = "Мяу"

cat = Cat()
print(cat.sound)`),
   ]
  },
  {
   title: "Объект (экземпляр)",
   lead: "Объект (экземпляр) — конкретная вещь, созданная по классу, со своими данными.",
   id: "instance",
   related: ["classes/class", "classes/self"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Хранить разные значения у двух объектов", "__init__",
     "Каждый вызов класса создаёт отдельный объект со своим значением.",
`class User:
    def __init__(self, name):
        self.name = name`,
{usage: `a = User("Аня")
b = User("Ира")
print(a.name, b.name)`}),
   ]
  },
  {
   title: "self",
   lead: "`self` — это «я сам»: объект, у которого сейчас вызвали метод.",
   id: "self",
   aliases: ["забыть self"],
   related: ["classes/class", "classes/instance"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Обратиться к текущему объекту", "self",
     "Первый аргумент метода получает сам объект. При вызове через точку Python передаёт его автоматически.",
`class Item:
    price = 5

    def total(self, count):
        return self.price * count`,
{usage: `item = Item()
print(item.total(3))`}),
   ]
  },
  {
   title: "Конструктор __init__",
   lead: "`__init__` задаёт новому объекту стартовые данные.",
   id: "init",
   related: ["classes/class", "classes/instance"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Задать начальные значения", "__init__",
     "Сохраните аргументы в атрибутах через self. Метод вызывается при создании экземпляра.",
`class Book:
    def __init__(self, title):
        self.title = title`,
{usage: `book = Book("Азбука")
print(book.title)`}),
   ]
  },
  {
   title: "Атрибуты класса и экземпляра",
   lead: "Данные объекта бывают личные (у каждого свои) и общие (одни на весь класс).",
   id: "attributes",
   related: ["classes/class", "classes/instance"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Разделить общие и личные данные", "Class.attr, self.attr",
     "Валюта задана для всего класса. Цена хранится в каждом объекте отдельно.",
`class Item:
    currency = "₽"

    def __init__(self, price):
        self.price = price`,
{usage: `tea = Item(50)
print(tea.price, Item.currency)`}),
   ]
  },
  {
   title: "Методы экземпляра",
   lead: "Метод — это действие, которое умеет делать объект.",
   id: "instance-methods",
   related: ["classes/class", "classes/instance"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Изменить состояние объекта", "obj.method()",
     "Определите действие внутри класса и вызовите его через точку.",
`class Counter:
    def __init__(self):
        self.value = 0

    def add(self):
        self.value += 1`,
{usage: `counter = Counter()
counter.add()
print(counter.value)`}),
   ]
  },
  {
   title: "Магические методы",
   lead: "Специальные методы с двумя подчёркиваниями учат объект работать с `print`, `==`, `len`, `+` и другими.",
   id: "magic-methods",
   related: ["classes/class", "classes/instance"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Сравнить два объекта по значению", "__eq__",
     "Оператор == вызывает метод сравнения. Для незнакомого типа верните NotImplemented.",
`class Item:
    def __init__(self, price):
        self.price = price

    def __eq__(self, other):
        if not isinstance(other, Item):
            return NotImplemented
        return self.price == other.price`,
{usage: `print(Item(5) == Item(5))`}),
    task("part-2", "Настроить текстовое представление", "__str__, __repr__",
     "Первый метод задаёт вывод для пользователя, второй — для отладки.",
`class Cat:
    def __str__(self):
        return "Кот"

    def __repr__(self):
        return "Cat()"`,
{usage: `cat = Cat()
print(cat)
print(repr(cat))`}),
    task("part-3", "Добавить длину, перебор и поиск", "__len__, __iter__, __contains__",
     "Передайте операции встроенному списку или кортежу внутри объекта.",
`class Box:
    items = (1, 2)

    def __len__(self):
        return len(self.items)

    def __iter__(self):
        return iter(self.items)

    def __contains__(self, item):
        return item in self.items`,
{usage: `box = Box()
print(len(box), list(box), 2 in box)`}),
    task("part-4", "Определить сложение и сравнение", "__add__, __lt__",
     "Для двух объектов одного класса задайте поведение операторов + и <.",
`class Score:
    def __init__(self, n):
        self.n = n

    def __add__(self, other):
        return Score(self.n + other.n)

    def __lt__(self, other):
        return self.n < other.n`,
{usage: `a, b = Score(2), Score(3)
print((a + b).n, a < b)`}),
   ]
  },
  {
   title: "@property",
   lead: "`@property` позволяет проверять значение, когда его записывают через точку.",
   id: "property",
   related: ["classes/class", "classes/instance"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Проверить значение при записи", "@property, @price.setter",
     "Чтение вызывает метод под property, присваивание — метод под setter.",
`class Item:
    _price = 0

    @property
    def price(self):
        return self._price

    @price.setter
    def price(self, value):
        if value < 0:
            raise ValueError("Цена меньше нуля")
        self._price = value`,
{usage: `tea = Item()
tea.price = 50
print(tea.price)`}),
   ]
  },
  {
   title: "@classmethod",
   lead: "`@classmethod` — метод класса. Чаще всего это «другой способ создать объект».",
   id: "classmethod",
   related: ["classes/class", "classes/instance"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Создать объект из строки", "@classmethod",
     "Параметр cls получает класс. Вызов cls(...) создаёт его экземпляр.",
`class Number:
    def __init__(self, value):
        self.value = value

    @classmethod
    def from_text(cls, text):
        return cls(int(text))`,
{usage: `number = Number.from_text("42")
print(number.value)`}),
   ]
  },
  {
   title: "@staticmethod",
   lead: "`@staticmethod` — обычная функция, которую положили в класс, потому что она с ним связана.",
   id: "staticmethod",
   related: ["classes/class", "classes/instance"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Вызвать функцию через класс", "@staticmethod",
     "Используйте для функции, которой достаточно переданных аргументов.",
`class Math:
    @staticmethod
    def double(n):
        return n * 2`,
{usage: `print(Math.double(3))`}),
   ]
  },
 ];
})();
