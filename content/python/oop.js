(() => {
 const {pythonTask: task} = window.PythonBase;
 window.PythonBase.content.oop = [
  {
   title: "Инкапсуляция",
   lead: "Объект сам следит за своими данными и не даёт их испортить.",
   id: "encapsulation",
   related: ["oop/inheritance", "oop/multiple-inheritance"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Изменять данные через метод", "obj.add()",
     "Проверяйте входные данные до изменения состояния объекта.",
`class Counter:
    def __init__(self):
        self.value = 0

    def add(self, n):
        if n < 0:
            raise ValueError("Шаг меньше нуля")
        self.value += n`,
{usage: `counter = Counter()
counter.add(2)
print(counter.value)`}),
    task("part-2", "Обозначить внутренний атрибут", "_name",
     "Одно подчёркивание показывает, что атрибут предназначен для кода класса. Доступ остаётся открытым.",
`class Box:
    _size = 3

    def size(self):
        return self._size`,
{usage: `print(Box().size())`}),
    task("part-3", "Избежать совпадения имён в наследнике", "__name",
     "Python добавляет имя класса к атрибуту с двумя начальными подчёркиваниями.",
`class Base:
    __value = 1

    def read(self):
        return self.__value`,
{usage: `class Child(Base):
    __value = 2

print(Child().read())`}),
    task("part-4", "Открыть свойство только для чтения", "@property",
     "Объявите свойство без setter, чтобы запретить присваивание через это имя.",
`class Square:
    side = 3

    @property
    def area(self):
        return self.side ** 2`,
{usage: `print(Square().area)`}),
   ]
  },
  {
   title: "Наследование",
   lead: "Сделать новый класс на основе существующего и взять всё готовое.",
   id: "inheritance",
   related: ["oop/mro", "oop/polymorphism"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Унаследовать поведение", "class Child(Base)",
     "Укажите родителя в скобках после имени класса.",
`class Animal:
    def eat(self):
        return "Ем"

class Cat(Animal):
    name = "Барсик"`,
{usage: `print(Cat().eat())`}),
    task("part-2", "Заменить родительский метод", "def",
     "Определите в наследнике метод с тем же именем.",
`class Animal:
    def sound(self):
        return "Звук"

class Cat(Animal):
    def sound(self):
        return "Мяу"`,
{usage: `print(Cat().sound())`}),
    task("part-3", "Дополнить родительский метод", "super()",
     "Получите результат следующего метода по порядку наследования и добавьте свой текст.",
`class Base:
    def greet(self):
        return "Привет"

class User(Base):
    def greet(self):
        return super().greet() + ", Аня"`,
{usage: `print(User().greet())`}),
    task("part-4", "Проверить принадлежность к классу", "isinstance",
     "Проверка учитывает также родительские классы.",
`class Animal:
    alive = True

class Cat(Animal):
    sound = "Мяу"`,
{usage: `print(isinstance(Cat(), Animal))`}),
    task("part-5", "Хранить объект внутри другого", "композиция",
     "Передайте готовый объект в конструктор и сохраните как атрибут.",
`class Book:
    title = "Азбука"

class Shelf:
    def __init__(self, book):
        self.book = book`,
{usage: `shelf = Shelf(Book())
print(shelf.book.title)`}),
   ]
  },
  {
   title: "Множественное наследование",
   lead: "Класс с несколькими родителями. Продвинутая тема — встречается реже.",
   id: "multiple-inheritance",
   related: ["oop/encapsulation", "oop/inheritance"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Получить свойства двух классов", "class C(A, B)",
     "Перечислите родителей через запятую.",
`class A:
    x = 1

class B:
    y = 2

class C(A, B):
    z = 3`,
{usage: `print(C.x, C.y, C.z)`}),
    task("part-2", "Добавить общее действие", "Mixin",
     "Вынесите повторяемый метод в небольшой вспомогательный класс.",
`class NameMixin:
    def label(self):
        return self.name.upper()

class User(NameMixin):
    name = "Аня"`,
{usage: `print(User().label())`}),
    task("part-3", "Выбрать реализацию при совпадении имён", "MRO",
     "В этом примере первым будет найден метод класса A.",
`class A:
    def show(self):
        return "A"

class B:
    def show(self):
        return "B"

class C(A, B):
    name = "C"`,
{usage: `print(C().show())`}),
   ]
  },
  {
   title: "MRO",
   lead: "Порядок, в котором Python ищет метод у класса и его родителей. Продвинутая тема.",
   id: "mro",
   related: ["oop/encapsulation", "oop/inheritance"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Узнать порядок поиска методов", "mro()",
     "В списке сначала идёт сам класс, затем предки в порядке поиска.",
`class Base:
    x = 1

class Child(Base):
    y = 2`,
{usage: `print([c.__name__ for c in Child.mro()])`}),
    task("part-2", "Избежать конфликта порядка", "class C(Child, Base)",
     "Ставьте наследника перед его предком. Обратный порядок в этом примере вызвал бы TypeError.",
`class Base:
    x = 1

class Child(Base):
    x = 2

class C(Child, Base):
    y = 3`,
{usage: `print(C.x)`}),
    task("part-3", "Вызвать общий метод один раз", "super()",
     "Пусть каждый класс передаёт вызов дальше через super. Общий предок завершит цепочку.",
`class Root:
    def show(self):
        return "R"

class A(Root):
    def show(self):
        return "A" + super().show()

class B(Root):
    def show(self):
        return "B" + super().show()

class C(A, B):
    name = "C"`,
{usage: `print(C().show())`}),
   ]
  },
  {
   title: "Полиморфизм",
   lead: "Разные объекты отвечают на одну и ту же команду по-своему.",
   id: "polymorphism",
   related: ["oop/encapsulation", "oop/inheritance"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Применить одну операцию к разным типам", "len",
     "Одна функция работает со строками, списками и другими объектами с длиной.",
`def size(item):
    return len(item)`,
{usage: `print(size("кот"), size([1, 2]))`}),
    task("part-2", "Принять любой объект с нужным методом", "утиная типизация",
     "Вызовите метод без проверки конкретного класса объекта.",
`def speak(animal):
    return animal.sound()`,
{usage: `class Cat:
    def sound(self):
        return "Мяу"

print(speak(Cat()))`}),
    task("part-3", "Вызвать разные реализации в цикле", "наследование",
     "Каждый объект использует свою версию метода.",
`class Bird:
    def move(self):
        return "Лечу"

class Penguin(Bird):
    def move(self):
        return "Плыву"`,
{usage: `for bird in [Bird(), Penguin()]:
    print(bird.move())`}),
   ]
  },
  {
   title: "Абстракция",
   lead: "Показать снаружи только главное, а сложные детали спрятать внутри.",
   id: "abstraction",
   related: ["oop/encapsulation", "oop/inheritance"],
   source: "https://docs.python.org/3/tutorial/classes.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Скрыть детали за методом", "def",
     "Оставьте пользователю один вызов для вычисления результата.",
`class Cart:
    prices = (10, 20)

    def total(self):
        return sum(self.prices)`,
{usage: `print(Cart().total())`}),
    task("part-2", "Потребовать реализацию метода", "@abstractmethod",
     "Чтобы создать экземпляр наследника, реализуйте обязательный метод.",
`from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        raise NotImplementedError`,
{usage: `class Square(Shape):
    def area(self):
        return 3 * 3

print(Square().area())`}),
    task("part-3", "Объединить общий код и обязательный метод", "ABC",
     "Базовый класс форматирует ответ, наследник задаёт значение.",
`from abc import ABC, abstractmethod

class Animal(ABC):
    @abstractmethod
    def sound(self):
        raise NotImplementedError

    def speak(self):
        return self.sound() + "!"`,
{usage: `class Cat(Animal):
    def sound(self):
        return "Мяу"

print(Cat().speak())`}),
   ]
  },
 ];
})();
