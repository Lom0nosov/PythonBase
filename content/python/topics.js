(() => {
 const {pythonTask: task} = window.PythonBase;
 window.PythonBase.content.topics = [
  {
   title: "Значения, типы и переменные",
   lead: "Что такое данные в программе и как дать им имя.",
   id: "values",
   related: ["topics/input-output", "topics/operators"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Узнать тип значения", "type",
     "Передайте значение или переменную в `type()`. Для целого числа получите `int`.",
`value = "abc"
print(type(value))`,
`print(type(25))`),
    task("part-2", "Задать число", "int, float",
     "Для дробной части используйте точку.",
`count = 2
price = 1.5`,
`price = 2.5
print(price * 2)`),
    task("part-3", "Сохранить текст", "str",
     "Заключите текст в одинарные или двойные кавычки.",
`text = "Привет"`,
`name = "Анна"
print(name)`),
    task("part-4", "Записать результат проверки", "bool",
     "Сравнение возвращает `True` или `False`.",
`ready = False`,
`ok = 3 > 2
print(ok)`),
    task("part-5", "Обозначить отсутствие значения", "None",
     "Проверяйте отсутствие значения через `is None`.",
`result = None`,
`name = None
print(name is None)`),
    task("part-6", "Изменить значение переменной", "=",
     "Повторное присваивание связывает имя с новым значением.",
`value = 1
value = 2`,
`age = 25
age = age + 1
print(age)`),
    task("part-7", "Присвоить несколько значений", "a, b",
     "Слева перечислите имена, справа — значения в том же порядке.",
`a, b = 1, 2`,
`x, y = 10, 20
print(x, y)`),
    task("part-8", "Поменять значения местами", "b, a",
     "Справа укажите переменные в обратном порядке.",
`a, b = 1, 2
a, b = b, a`,
`x, y = 10, 20
x, y = y, x
print(x, y)`),
   ]
  },
  {
   title: "Ввод, вывод и преобразование типов",
   lead: "Как напечатать ответ, прочитать строку и превратить её в число.",
   id: "input-output",
   related: ["topics/values", "topics/operators"],
   source: "https://docs.python.org/3/tutorial/",
   sectionAliases: {"part-2": "part-1", "part-3": "part-1", "part-4": "part-1", "part-6": "part-5", "part-7": "part-5", "part-8": "part-5", "part-9": "part-5", "part-12": "part-10", "part-11": "part-10"},
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Вывести несколько значений", "print",
     "Параметр `sep` задаёт разделитель, `end` — символ после вывода.",
`print("А", "Б", sep=" ", end="!")`,
`print(10, 30, sep=":")`),
    task("part-5", "Прочитать число с клавиатуры", "input, int",
     "Функция `input()` возвращает строку. Введите 5, чтобы получить 6.",
`text = input("Введите текст: ")
print(text)`,
`n = int(input("Число: "))
print(n + 1)`),
    task("part-10", "Разобрать два числа через пробел", "split, map",
     "Введите `3 7`. Метод split разделит строку, а map применит int к обеим частям.",
`a, b = map(int, input().split())`,
`a, b = map(int, "3 7".split())
print(a + b)`),
   ]
  },
  {
   title: "Выражения и операторы",
   lead: "Сложение, деление, остаток, степень и сравнения.",
   id: "operators",
   related: ["topics/values", "topics/input-output"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Сложить числа", "+",
     "Сложите значения двух переменных или чисел.",
`a, b = 7, 2
result = a + b`,
`print(10 + 4)`),
    task("part-2", "Умножить числа", "*",
     "Умножьте цену на количество, чтобы получить стоимость.",
`a, b = 7, 2
result = a * b`,
`print(3 * 5)`),
    task("part-3", "Возвести в степень", "**",
     "Справа укажите показатель степени.",
`a, b = 7, 2
result = a ** b`,
`print(2 ** 10)`),
    task("part-4", "Разделить числа", "/",
     "Результат деления целых чисел имеет тип float.",
`a, b = 7, 2
result = a / b`,
`print(17 / 5)`),
    task("part-5", "Получить целую часть частного", "//",
     "Результат округляется вниз до целого.",
`a, b = 7, 2
result = a // b`,
`print(17 // 5)`),
    task("part-6", "Получить остаток", "%",
     "Нулевой остаток от деления на 2 означает, что число чётное.",
`a, b = 7, 2
result = a % b`,
`print(17 % 5)`),
    task("part-7", "Разделить отрицательное число", "//",
     "Результат −2.5 округляется вниз до −3.",
`a, b = -7, 2
result = a // b`,
`print(-5 // 2)`),
    task("part-8", "Сравнить значения", "==, !=, <, >",
     "Равенство проверяют через `==`, различие через `!=`. Для границ используйте `<=` и `>=`.",
`a, b = 7, 2
result = a == b`,
`print(7 > 3)`),
    task("part-9", "Изменить порядок вычислений", "( )",
     "Сначала вычисляется выражение в скобках.",
`a, b = 7, 2
result = (a + b) * 2`,
`print(2 + 2 * 2)
print((2 + 2) * 2)`),
   ]
  },
  {
   title: "Условия",
   lead: "Как выбрать одну из веток кода: if, elif, else.",
   id: "conditions",
   related: ["topics/operators", "topics/exceptions"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Выбрать одну из веток", "if, elif, else",
     "Python выполнит первую подходящую ветку. Если все условия ложны, сработает `else`.",
`n = 1
if n > 0:
    print("+")
elif n < 0:
    print("-")
else:
    print(0)`,
`age = 20
if age >= 18:
    print("Доступ разрешён")
elif age >= 14:
    print("Нужен взрослый")
else:
    print("Доступ запрещён")`),
    task("part-2", "Проверить оба условия", "and",
     "Для входа в ветку оба условия должны быть истинны.",
`a, b = True, False
if a and b:
    print("Да")`,
`age, city = 20, "Казань"
if age >= 18 and city == "Казань":
    print("подойдёт")`),
    task("part-3", "Проверить хотя бы одно условие", "or",
     "Достаточно одного истинного условия.",
`a, b = True, False
if a or b:
    print("Да")`,
`age = 70
if age < 14 or age > 65:
    print("другой тариф")`),
    task("part-4", "Проверить наличие элементов", "if items",
     "Пустой список считается ложным.",
`items = [1]
if items:
    print(items[0])`,
`cart = []
if not cart:
    print("Корзина пуста")`),
    task("part-5", "Проверить непустую строку", "if text",
     "Строка `\"0\"` содержит символ и считается истинной.",
`text = "abc"
if text:
    print(text)`,
`if "0":
    print("напечатается")`),
    task("part-6", "Выбрать одно из двух значений", "if … else",
     "Первое значение используется при истинном условии, второе — при ложном.",
`n = 3
result = "да" if n > 0 else "нет"`,
`age = 20
label = "взрослый" if age >= 18 else "ребёнок"
print(label)`),
   ]
  },
  {
   title: "Строки",
   lead: "Текст: создание, индексы, срезы и неизменяемость.",
   id: "strings",
   related: ["topics/lists", "builtins/conversion"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Создать строку", "str",
     "Выберите кавычки, которых нет внутри текста.",
`text = 'Привет'`,
`s = "Python"
print(s)`),
    task("part-2", "Преобразовать число в текст", "str()",
     "Преобразуйте число перед объединением с другой строкой.",
`text = str(42)`,
`print(str(5) + " яблок")`),
    task("part-3", "Соединить строки", "+",
     "Пробел между словами добавляйте явно.",
`text = "А" + "Б"`,
`name = "Анна"
print("Привет, " + name)`),
    task("part-4", "Повторить строку", "*",
     "Справа укажите количество повторений.",
`line = "-" * 5`,
`print("ha" * 3)`),
    task("part-5", "Взять первый символ", "[0]",
     "Нумерация начинается с нуля. Строка должна быть непустой.",
`text = "да"
first = text[0]`,
`word = "Python"
print(word[0])`),
    task("part-6", "Взять последний символ", "[-1]",
     "Отрицательный индекс отсчитывает символы с конца.",
`text = "да"
last = text[-1]`,
`word = "Python"
print(word[-1])`),
    task("part-7", "Вырезать часть строки", "[start:stop]",
     "Правая граница не входит в результат.",
`text = "abcd"
part = text[1:3]`,
`word = "Python"
print(word[1:4])`),
    task("part-8", "Выбрать каждый второй символ", "[::2]",
     "Третье число задаёт шаг среза.",
`text = "abcd"
part = text[::2]`,
`word = "Python"
print(word[0:6:2])`),
    task("part-9", "Развернуть строку", "[::-1]",
     "Отрицательный шаг меняет направление обхода.",
`text = "abc"
result = text[::-1]`,
`word = "Python"
print(word[::-1])`),
    task("part-10", "Заменить первый символ", "[1:]",
     "Строка неизменяема. Соедините новый символ с остатком строки.",
`text = "дом"
text = "с" + text[1:]`,
`word = "кот"
print("р" + word[1:])`),
    task("part-11", "Заменить фрагмент", "replace",
     "Укажите старый и новый фрагменты. Метод возвращает новую строку.",
`text = "мама"
result = text.replace("а", "о")`,
`word = "дом"
print(word.replace("д", "с"))`),
    task("part-12", "Вставить значение в текст", "f-строка",
     "Перед кавычками поставьте `f`, а переменную заключите в фигурные скобки.",
`name = "Аня"
text = f"Привет, {name}"`,
`age = 25
print(f"Возраст: {age}")`),
    task("part-13", "Перенести текст на новую строку", "\\n",
     "Последовательность `\\n` внутри строки создаёт перевод строки.",
`text = "А\\nБ"`,
`print("раз\\nдва")`),
   ]
  },
  {
   title: "Списки",
   lead: "Как создать список всеми обычными способами и как его менять.",
   id: "lists",
   related: ["topics/references-copy", "topics/comprehensions"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Создать пустой список", "[]",
     "Используйте пустой список для накопления значений.",
`items = []`,
`names = []
names.append("Аня")
print(names)`),
    task("part-2", "Перечислить элементы", "[a, b]",
     "Разделяйте элементы запятыми. Порядок сохраняется.",
`items = [1, 2]`,
`a = [10, 20, 30]
print(a[0])`),
    task("part-3", "Разбить строку на символы", "list",
     "Каждый символ станет отдельным элементом.",
`items = list("abc")`,
`print(list("кот"))`),
    task("part-4", "Создать список чисел", "list(range())",
     "Верхняя граница диапазона исключается.",
`items = list(range(5))`,
`print(list(range(1, 4)))`),
    task("part-5", "Заполнить список нулями", "[0] * n",
     "Укажите нужное количество элементов после звёздочки.",
`n = 3
items = [0] * n`,
`print([0] * 4)`),
    task("part-6", "Разделить строку на слова", "split",
     "Без аргументов метод разделяет строку по пробельным символам.",
`items = "чай кофе".split()`,
`print("1 2 3".split())`),
    task("part-7", "Взять элемент по индексу", "[i]",
     "Первый элемент имеет индекс 0.",
`items = [1, 2]
value = items[1]`,
`nums = [10, 20, 30, 40]
print(nums[0])`),
    task("part-8", "Взять последний элемент", "[-1]",
     "Используйте для непустого списка.",
`items = [1, 2]
last = items[-1]`,
`nums = [10, 20, 30, 40]
print(nums[-1])`),
    task("part-9", "Взять часть списка", "[start:stop]",
     "Срез создаёт новый список без элемента на правой границе.",
`items = [1, 2, 3]
part = items[:2]`,
`nums = [10, 20, 30, 40]
print(nums[1:3])`),
    task("part-10", "Задать шаг среза", "[::2]",
     "Шаг 2 выбирает элементы с индексами 0, 2, 4 и далее.",
`items = [1, 2, 3]
part = items[::2]`,
`nums = [10, 20, 30, 40]
print(nums[0:4:2])`),
    task("part-11", "Добавить элемент в конец", "append",
     "Метод изменяет исходный список.",
`items = []
items.append(1)`,
`nums = [10, 20, 30]
nums.append(40)
print(nums)`),
    task("part-12", "Заменить элемент", "[i] =",
     "Укажите индекс существующего элемента слева от знака равенства.",
`items = [1, 2]
items[0] = 5`,
`nums = [10, 20, 30]
nums[1] = 99
print(nums)`),
    task("part-13", "Извлечь последний элемент", "pop",
     "Метод удаляет элемент и возвращает его значение.",
`items = [1, 2]
last = items.pop()`,
`nums = [10, 20, 30]
last = nums.pop()
print(last)
print(nums)`),
   ]
  },
  {
   title: "Кортежи",
   lead: "Неизменяемая последовательность: зачем нужна и как её создать.",
   id: "tuples",
   related: ["topics/lists", "topics/references-copy"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Создать кортеж", "(a, b)",
     "Используйте кортеж для значений, которые не нужно заменять по индексу.",
`pair = (1, 2)`,
`point = (3, 5)
print(point[0])`),
    task("part-2", "Собрать кортеж из одного элемента", "(x,)",
     "После единственного элемента нужна запятая.",
`item = (1,)`,
`print(len((42,)))`),
    task("part-3", "Преобразовать список в кортеж", "tuple",
     "Порядок элементов сохранится.",
`items = tuple([1, 2])`,
`print(tuple([10, 20]))`),
    task("part-4", "Распаковать пару", "a, b",
     "Количество переменных должно совпадать с количеством элементов.",
`x, y = (3, 4)`,
`lo, hi = (1, 8)
print(lo, hi)`),
    task("part-5", "Вернуть пару из функции", "return",
     "Перечислите результаты через запятую и распакуйте при вызове.",
`def pair():
    return 1, 2
a, b = pair()`,
`def stats(nums):
    return min(nums), max(nums)

lo, hi = stats([3, 1, 8])
print(lo, hi)`),
   ]
  },
  {
   title: "Словари",
   lead: "Пары «ключ → значение»: создание, чтение и безопасный доступ.",
   id: "dictionaries",
   related: ["topics/sets", "topics/comprehensions"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Создать пустой словарь", "{}",
     "Используйте словарь для хранения значений по ключу.",
`data = {}`,
`prices = {}
prices["чай"] = 50
print(prices)`),
    task("part-2", "Задать пары ключей и значений", "{key: value}",
     "После каждого ключа поставьте двоеточие и значение.",
`data = {"id": 1}`,
`user = {"name": "Анна", "age": 25}
print(user["name"])`),
    task("part-3", "Создать словарь по именам", "dict",
     "Имена аргументов станут строковыми ключами.",
`data = dict(name="Аня")`,
`d = dict(x=10, y=20)
print(d)`),
    task("part-4", "Прочитать по ключу", "[key]",
     "Для отсутствующего ключа возникнет `KeyError`.",
`data = {"id": 1}
value = data["id"]`,
`user = {"name": "Анна"}
print(user["name"])`),
    task("part-5", "Задать запасное значение", "get",
     "Второй аргумент возвращается, если ключа нет.",
`data = {}
value = data.get("id", 0)`,
`user = {"name": "Анна"}
print(user.get("city", "нет"))`),
    task("part-6", "Добавить или изменить значение", "[key] =",
     "Присваивание создаёт ключ или заменяет старое значение.",
`data = {}
data["id"] = 1`,
`user = {"name": "Анна"}
user["city"] = "Казань"
print(user["city"])`),
    task("part-7", "Проверить наличие ключа", "in",
     "Оператор проверяет ключи словаря.",
`data = {"id": 1}
found = "id" in data`,
`user = {"name": "Анна"}
print("age" in user)`),
   ]
  },
  {
   title: "Множества",
   lead: "Уникальные элементы без порядка и без индексов.",
   id: "sets",
   aliases: ["уникальные", "дубликаты", "убрать дубли", "set"],
   related: ["topics/dictionaries", "topics/comprehensions"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Создать пустое множество", "set()",
     "Пустые фигурные скобки создают словарь. Для множества вызовите set().",
`items = set()`,
`tags = set()
tags.add("api")
print(tags)`),
    task("part-2", "Указать уникальные элементы", "{a, b}",
     "Повторяющиеся значения хранятся один раз.",
`items = {1, 2}`,
`print(len({1, 2, 2, 2}))`),
    task("part-3", "Удалить повторы", "set",
     "Порядок элементов множества не гарантирован.",
`items = set([2, 2, 3])`,
`print(set([1, 1, 2]))`),
    task("part-4", "Объединить множества", "|",
     "Соберите элементы из обоих множеств.",
`a, b = {1}, {2}
result = a | b`,
`a, b = {1, 2, 3}, {3, 4, 5}
print(a | b)`),
    task("part-5", "Найти общие элементы", "&",
     "Останутся значения, которые есть в обоих множествах.",
`a, b = {1, 2}, {2}
result = a & b`,
`a, b = {1, 2, 3}, {3, 4, 5}
print(a & b)`),
    task("part-6", "Исключить элементы второго множества", "-",
     "Останутся только значения первого множества, которых нет во втором.",
`a, b = {1, 2}, {2}
result = a - b`,
`a, b = {1, 2, 3}, {3, 4, 5}
print(a - b)`),
   ]
  },
  {
   title: "Цикл while",
   lead: "Повторять код, пока условие истинно.",
   id: "while",
   related: ["topics/for-range", "topics/loop-control"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Повторять по условию", "while",
     "Меняйте значение счётчика, чтобы условие стало ложным.",
`n = 3
while n > 0:
    n -= 1`,
`count = 1
while count <= 5:
    print(count)
    count += 1`),
    task("part-2", "Перебрать цифры справа налево", "% 10, // 10",
     "Остаток даёт последнюю цифру, целочисленное деление убирает её.",
`n = 42
while n > 0:
    digit = n % 10
    n //= 10`,
`n = 123
while n > 0:
    print(n % 10)
    n //= 10`),
    task("part-3", "Остановить цикл по условию", "break",
     "Внутри бесконечного цикла явно задайте условие выхода.",
`n = 0
while True:
    n += 1
    if n == 3:
        break`,
`items = [1, 2]
while True:
    if not items:
        break
    print(items.pop())`),
   ]
  },
  {
   title: "Цикл for и range",
   lead: "Перебор элементов коллекции и последовательности чисел.",
   id: "for-range",
   related: ["topics/loop-control", "builtins/iteration"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Перебрать список", "for",
     "Переменная по очереди получает каждый элемент списка.",
`items = [1, 2]
for item in items:
    print(item)`,
`for name in ["Анна", "Борис"]:
    print(name)`),
    task("part-2", "Перебрать символы", "for",
     "Строка отдаёт по одному символу за шаг.",
`text = "abc"
for char in text:
    print(char)`,
`for letter in "кот":
    print(letter)`),
    task("part-3", "Повторить действие несколько раз", "range(n)",
     "Если номер шага не нужен, назовите переменную `_`.",
`n = 2
for _ in range(n):
    print("Да")`,
`for i in range(3):
    print("привет")`),
    task("part-4", "Начать отсчёт с нуля", "range(stop)",
     "Последнее число на единицу меньше границы.",
`numbers = range(3)`,
`print(list(range(5)))`),
    task("part-5", "Указать начало и конец", "range(start, stop)",
     "Начальная граница включается, конечная исключается.",
`numbers = range(2, 5)`,
`print(list(range(1, 6)))`),
    task("part-6", "Задать шаг", "range(start, stop, step)",
     "Третий аргумент определяет, сколько прибавлять на каждом шаге.",
`numbers = range(0, 10, 2)`,
`print(list(range(1, 8, 2)))`),
    task("part-7", "Получить номер и элемент", "enumerate",
     "Укажите `start=1`, чтобы начать нумерацию с единицы.",
`for i, value in enumerate(["а", "б"]):
    print(i, value)`,
`names = ["Анна", "Борис"]
for i, name in enumerate(names, start=1):
    print(i, name)`),
   ]
  },
  {
   title: "break, continue и else у цикла",
   lead: "Выйти из цикла, пропустить круг или узнать, что break не случился.",
   id: "loop-control",
   related: ["topics/for-range", "topics/while"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Пропустить шаг или выйти", "continue, break",
     "Оператор continue переходит к следующему элементу, break завершает цикл.",
`for n in [0, 1, 2]:
    if n == 0:
        continue
    if n == 2:
        break
    print(n)`,
`for n in [1, 2, 3]:
    if n % 2 == 0:
        continue    # двойку пропускаем
    print(n)`),
    task("part-2", "Обработать отсутствие совпадений", "for … else",
     "Ветка else сработает, если цикл завершился без break.",
`for n in [1, 2]:
    if n == 3:
        break
else:
    print("Нет")`,
`for n in [1, 3, 5]:
    if n % 2 == 0:
        print("нашли чётное")
        break
else:
    print("Чётных нет")`),
   ]
  },
  {
   title: "Функции и return",
   lead: "Как объявить функцию, передать аргументы и вернуть результат.",
   id: "functions",
   related: ["topics/args-kwargs", "topics/scope", "decorators/simple"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Вызвать функцию без аргументов", "def",
     "Опишите действие внутри функции. Для вызова поставьте скобки после имени.",
`def greet():
    print("Привет")
greet()`,
`def show_total():
    print(2 + 3)
show_total()`),
    task("part-2", "Принять один аргумент", "def f(x)",
     "Имя параметра доступно в теле функции.",
`def double(x):
    return x * 2`,
`def square(x):
    return x * x

print(square(4))`),
    task("part-3", "Принять два аргумента", "def f(a, b)",
     "Передавайте значения в порядке объявления параметров.",
`def multiply(a, b):
    return a * b`,
`def add(a, b):
    return a + b

print(add(2, 3))`),
    task("part-4", "Сохранить результат вызова", "return",
     "Оператор return завершает функцию и передаёт результат вызывающему коду.",
`def value():
    return 5
result = value()`,
`def square(n):
    return n * n
area = square(3)
print(area)`),
    task("part-5", "Вернуть два значения", "return a, b",
     "Распакуйте результат в две переменные.",
`def bounds():
    return 0, 10
low, high = bounds()`,
`def pair():
    return 1, 2

x, y = pair()
print(x, y)`),
    task("part-6", "Передать необязательный аргумент", "b=0",
     "Значение при вызове заменит значение по умолчанию.",
`def add(a, b=0):
    return a + b
result = add(1, b=2)`,
`def add(a, b=0):
    return a + b

print(add(2, 3))`),
    task("part-7", "Использовать значение по умолчанию", "f(a)",
     "Пропустите аргумент, чтобы использовать значение из определения функции.",
`def greet(name="Аня"):
    return name
result = greet()`,
`def add(a, b=0):
    return a + b

print(add(2))`),
   ]
  },
  {
   title: "*args и **kwargs",
   lead: "Неизвестное число позиционных и именованных аргументов.",
   id: "args-kwargs",
   related: ["topics/functions", "decorators/universal"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Принять любое число значений", "*args",
     "Позиционные аргументы собираются в кортеж.",
`def collect(*args):
    return args`,
`def total(*nums):
    return sum(nums)

print(total(1, 2, 3))`),
    task("part-2", "Принять именованные аргументы", "**kwargs",
     "Имена и значения собираются в словарь.",
`def collect(**kwargs):
    return kwargs`,
`def greet(name, **info):
    print(name, info)

greet("Анна", city="Казань", age=25)`),
    task("part-3", "Распаковать список при вызове", "*items",
     "Звёздочка передаёт элементы как отдельные аргументы.",
`items = [1, 2]
print(*items)`,
`def total(*nums):
    return sum(nums)

args = [1, 2, 3]
print(total(*args))`),
    task("part-4", "Передать список целиком", "f(items)",
     "Без звёздочки список занимает одно место среди аргументов.",
`items = [1, 2]
print(items)`,
`def count(*args):
    return len(args)
print(count([1, 2]))
print(count(*[1, 2]))`),
   ]
  },
  {
   title: "lambda",
   lead: "Короткая функция в одну строку: слева аргументы, справа то, что вернуть.",
   id: "lambda",
   related: ["topics/functions", "builtins/sorting"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Создать короткую функцию", "lambda",
     "После двоеточия укажите выражение для результата.",
`increment = lambda x: x + 1`,
`f = lambda x: x * 2
print(f(5))`),
    task("part-2", "Записать то же через def", "def",
     "Для нескольких действий внутри функции используйте def.",
`def increment(x):
    return x + 1`,
`def double(x):
    return x * 2

print(double(5))`),
    task("part-3", "Обработать один аргумент", "lambda x",
     "Результат выражения возвращается автоматически.",
`double = lambda x: x * 2`,
`square = lambda x: x ** 2
print(square(4))`),
    task("part-4", "Объединить два аргумента", "lambda a, b",
     "Имена перечислите через запятую.",
`product = lambda a, b: a * b`,
`add = lambda a, b: a + b
print(add(2, 3))`),
    task("part-5", "Создать функцию без параметров", "lambda:",
     "Оставьте место перед двоеточием пустым.",
`default = lambda: 0`,
`hi = lambda: "привет"
print(hi())`),
   ]
  },
  {
   title: "Включения: list, dict и set",
   lead: "Собрать список, словарь или множество в одну строку.",
   id: "comprehensions",
   aliases: ["генераторы коллекций", "list comprehension"],
   related: ["topics/for-range", "topics/generators"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Собрать список", "[x for x in items]",
     "Выражение слева вычисляется для каждого элемента.",
`items = [1, 2]
result = [x * 2 for x in items]`,
`squares = [x ** 2 for x in range(1, 6)]
print(squares)`),
    task("part-2", "Отобрать элементы", "for … if",
     "Условие в конце определяет, какие элементы попадут в список.",
`items = [-1, 2]
result = [x for x in items if x > 0]`,
`even = [x for x in range(10) if x % 2 == 0]
print(even)`),
    task("part-3", "Собрать словарь", "{k: v for …}",
     "Перед циклом задайте ключ и значение через двоеточие.",
`result = {x: x * 2 for x in [1, 2]}`,
`squares = {x: x ** 2 for x in range(4)}
print(squares)`),
    task("part-4", "Собрать множество", "{x for …}",
     "Фигурные скобки без двоеточия оставляют уникальные значения.",
`result = {x * 2 for x in [1, 1, 2]}`,
`letters = {ch.lower() for ch in "AbA"}
print(sorted(letters))`),
    task("part-5", "Накопить результат в цикле", "for",
     "Для подсчёта одного результата можно обойтись без промежуточного списка.",
`total = 0
for x in [2, 3]:
    total += x`,
`total = 0
for x in [1, 2, 3]:
    total += x
print(total)`),
   ]
  },
  {
   title: "Исключения",
   lead: "Как поймать ошибку и не дать программе упасть.",
   id: "exceptions",
   aliases: ["ошибка", "error", "traceback"],
   related: ["contexts/exceptions", "topics/assertions"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Обработать ошибку и завершить работу", "try, except, else, finally",
     "Ветка else выполняется при успехе, finally — при любом исходе.",
`try:
    n = int("2")
except ValueError:
    print("Ошибка")
else:
    print(n)
finally:
    print("Конец")`,
`try:
    n = int("10")
except ValueError as error:
    print("не число", error)
else:
    print("получилось", n)
finally:
    print("конец попытки")`),
    task("part-2", "Перехватить несколько ошибок", "except",
     "Укажите типы исключений в кортеже, если обработка одинакова.",
`try:
    print(1 / int("0"))
except (ValueError, ZeroDivisionError):
    print("Проверьте число")`,
`try:
    print(10 / int("abc"))
except ValueError:
    print("Нужно число")
except ZeroDivisionError:
    print("Нужен делитель больше нуля")`),
    task("part-3", "Обработать неверное значение", "ValueError",
     "Тип подходит, но значение нельзя преобразовать.",
`try:
    result = int("x")
except ValueError as error:
    print(error)`,
`try:
    int("abc")
except ValueError:
    print("не число")`),
    task("part-4", "Обработать деление на ноль", "ZeroDivisionError",
     "Проверьте делитель перед повторной попыткой.",
`try:
    result = 5 / 0
except ZeroDivisionError as error:
    print(error)`,
`try:
    print(1 / 0)
except ZeroDivisionError:
    print("на ноль нельзя")`),
    task("part-5", "Обработать выход за границы", "IndexError",
     "В последовательности нет элемента с таким индексом.",
`try:
    result = [][0]
except IndexError as error:
    print(error)`,
`try:
    print([1, 2][5])
except IndexError:
    print("нет такого индекса")`),
    task("part-6", "Обработать отсутствие ключа", "KeyError",
     "При обращении через квадратные скобки ключ должен существовать.",
`try:
    result = {}["id"]
except KeyError as error:
    print(error)`,
`try:
    print({"a": 1}["b"])
except KeyError:
    print("нет такого ключа")`),
    task("part-7", "Обработать неподходящий тип", "TypeError",
     "Операция не поддерживает переданный тип.",
`try:
    result = 1 + "2"
except TypeError as error:
    print(error)`,
`try:
    print(len(25))
except TypeError:
    print("у числа нет длины")`),
    task("part-8", "Обнаружить неизвестное имя", "NameError",
     "Проверьте написание имени и место его объявления.",
`try:
    result = missing_name
except NameError as error:
    print(error)`,
`try:
    print(unknown)
except NameError:
    print("имя не определено")`),
    task("part-9", "Выполнить код при успехе", "else",
     "Поставьте else после обработчиков ошибок.",
`try:
    n = int("5")
except ValueError:
    print("Ошибка")
else:
    print(n)`,
`try:
    n = int("10")
except ValueError:
    print("не число")
else:
    print("получилось", n)`),
    task("part-10", "Выполнить завершающее действие", "finally",
     "Блок выполняется и при выходе из функции через return.",
`try:
    print("Старт")
finally:
    print("Конец")`,
`try:
    n = int("10")
finally:
    print("конец попытки")`),
    task("part-11", "Сообщить о неверных данных", "raise",
     "Создайте исключение с сообщением о причине.",
`def check(n):
    if n < 0:
        raise ValueError("Нужно положительное число или ноль")`,
`def check_age(age):
    if age < 0:
        raise ValueError("Возраст меньше нуля")

try:
    check_age(-1)
except ValueError as error:
    print(error)`),
   ]
  },
  {
   id: "references-copy",
   title: "Ссылки и копирование",
   lead: "Почему изменение одной переменной иногда меняет и другую, и как сделать настоящую копию.",
   aliases: ["копия", "copy", "deepcopy", "мутабельность", "изменяемость"],
   related: ["topics/values", "topics/input-output"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("explanation", "Дать объекту второе имя", "=",
     "Изменения через одно имя видны через другое.",
`a = [1]
b = a`,
`a = [1, 2, 3]
b = a
b.append(4)
print(a)
print(a is b)`),
    task("shallow-copy", "Скопировать внешний список", "copy",
     "Вложенные объекты останутся общими.",
`items = [[1]]
other = items.copy()`,
`a = [[1]]
b = a.copy()
b[0].append(2)
print(a)`),
    task("deep-copy", "Скопировать вложенные данные", "deepcopy",
     "Изменение вложенного списка в копии не затронет исходный список.",
`from copy import deepcopy
items = [[1]]
other = deepcopy(items)`,
`from copy import deepcopy
a = [[1]]
b = deepcopy(a)
b[0].append(2)
print(a)`),
   ]
  },
  {
   id: "scope",
   title: "Области видимости и замыкания",
   lead: "Где «видна» переменная и почему функция не всегда может её поменять.",
   related: ["topics/values", "topics/input-output"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("explanation", "Создать локальную переменную", "def",
     "Переменная внутри функции доступна в этой функции.",
`def get_total():
    total = 2 + 3
    return total`,
`greeting = "Привет"

def say(name):
    message = f"{greeting}, {name}!"
    return message

print(say("Анна"))`),
    task("closure", "Запомнить значение между вызовами", "nonlocal",
     "Вложенная функция может менять переменную из внешней функции.",
`def counter():
    n = 0
    def step():
        nonlocal n
        n += 1
        return n
    return step`,
`def counter():
    value = 0
    def next_value():
        nonlocal value
        value += 1
        return value
    return next_value

count = counter()
print(count(), count(), count())`),
   ]
  },
  {
   id: "generators",
   title: "Итераторы и yield",
   lead: "Функция, которая выдаёт значения по одному, а не все сразу.",
   related: ["topics/values", "topics/input-output"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("explanation", "Выдавать значения по одному", "yield",
     "Каждый вызов next продолжает выполнение до следующего yield.",
`def numbers():
    yield 1
    yield 2`,
{usage: `items = numbers()
print(next(items))
print(list(items))
print(list(items))`}),
    task("generator-expression", "Вычислять значения без списка", "(x for x in items)",
     "Передайте генератор в sum, чтобы сразу сложить результаты.",
`items = [1, 2]
values = (x * 2 for x in items)`,
`print(sum(x * 2 for x in [1, 2, 3]))`),
   ]
  },
  {
   id: "modules",
   title: "Модули и импорты",
   lead: "Как подключить готовый код из другого файла или библиотеки.",
   related: ["topics/values", "topics/input-output"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("explanation", "Подключить модуль или функцию", "import, from",
     "После import используйте имя модуля, после from можно вызвать функцию напрямую.",
`import math
from math import sqrt`,
`import math
from math import sqrt
print(math.ceil(2.1))
print(sqrt(9))`),
    task("main-guard", "Запустить код только при прямом вызове", "__main__",
     "При импорте модуля блок внутри условия не выполнится.",
`if __name__ == "__main__":
    print("Старт")`,
`def main():
    print("Запущено как программа")

if __name__ == "__main__":
    main()`),
   ]
  },
  {
   id: "assertions",
   title: "assert и проверка результата",
   lead: "Проверьте условие и задайте сообщение для случая, когда оно ложно.",
   related: ["topics/values", "topics/input-output"],
   source: "https://docs.python.org/3/tutorial/",
   level: 'Шпаргалка',
   sections: [
    task("explanation", "Проверить ожидаемый результат", "assert",
     "Если условие ложно, Python вызовет AssertionError с указанным сообщением.",
`actual = 2 + 2
assert actual == 4, "Ошибка суммы"`,
`name = "Аня"
assert len(name) == 3
print("Проверка прошла")`),
    task("assert-failure", "Увидеть причину сбоя", "AssertionError",
     "В примере перехватываем ошибку для вывода текста. В тесте дайте ей дойти до pytest.",
`try:
    assert 1 == 2, "Числа разные"
except AssertionError as error:
    print(error)`,
`status = 500
try:
    assert status == 200, f"Ожидали 200, получили {status}"
except AssertionError as error:
    print(error)`),
   ]
  },
 ];
})();
