(() => {
 const {pythonTask: task} = window.PythonBase;
 window.PythonBase.content.builtins = [
  {
   title: "len, type и isinstance",
   lead: "Длина объекта, его тип и проверка типа.",
   id: "inspection",
   related: ["builtins/conversion", "builtins/collections"],
   source: "https://docs.python.org/3/library/functions.html",
   sectionAliases: {"part-2": "part-1", "part-3": "part-1", "part-5": "part-4"},
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Посчитать элементы", "len",
     "Для строки результатом будет число символов, для словаря — число ключей.",
`items = [1, 2]
size = len(items)`,
`print(len("кот"))
print(len([10, 20]))`),
    task("part-4", "Узнать и проверить тип", "type, isinstance",
     "type возвращает класс объекта, isinstance проверяет принадлежность к типу с учётом наследования.",
`value = 1
kind = type(value)
ok = isinstance(value, int)`,
`print(type(25))

print(isinstance(25, int))`),
   ]
  },
  {
   title: "int, float, str и bool",
   lead: "Преобразование значения из одного типа в другой.",
   id: "conversion",
   related: ["builtins/inspection", "builtins/collections"],
   source: "https://docs.python.org/3/library/functions.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Получить целое число", "int",
     "Строка должна содержать запись целого числа.",
`n = int("42")`,
`print(int("10"))`),
    task("part-2", "Прочитать число в другой системе", "int(text, base)",
     "Второй аргумент задаёт основание системы счисления.",
`n = int("ff", 16)`,
`print(int("101", 2))`),
    task("part-3", "Получить дробное число", "float",
     "В строке используйте точку как десятичный разделитель.",
`n = float("2.5")`,
`print(float("1.5"))`),
    task("part-4", "Получить текст", "str",
     "Преобразуйте число в строку для объединения с текстом.",
`text = str(42)`,
`print(str(25) + " кг")`),
    task("part-5", "Проверить истинность значения", "bool",
     "Ноль, None и пустые коллекции дают False.",
`ok = bool([])`,
`print(bool(0))`),
    task("part-6", "Проверить строку с нулём", "bool(\"0\")",
     "Любая непустая строка даёт True, даже если содержит только ноль.",
`text = "0"
ok = bool(text)`,
`print(bool("0"))`),
   ]
  },
  {
   title: "list, tuple, set и dict",
   lead: "Конструкторы коллекций: собрать список, кортеж, множество или словарь.",
   id: "collections",
   related: ["builtins/inspection", "builtins/conversion"],
   source: "https://docs.python.org/3/library/functions.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Создать список", "list",
     "Каждый элемент исходной последовательности попадёт в список.",
`items = list(range(3))`,
`print(list("abc"))`),
    task("part-2", "Создать кортеж", "tuple",
     "Соберите неизменяемую последовательность из элементов списка.",
`items = tuple(["а", "б"])`,
`print(tuple([1, 2]))`),
    task("part-3", "Оставить уникальные значения", "set",
     "Одинаковые элементы попадут в множество один раз.",
`items = set("мама")`,
`print(set([1, 1, 2]))`),
    task("part-4", "Собрать словарь из пар", "dict",
     "Первый элемент пары станет ключом, второй — значением.",
`pairs = [("id", 1)]
data = dict(pairs)`,
`print(dict([("a", 1), ("b", 2)]))`),
   ]
  },
  {
   title: "abs, round и pow",
   lead: "Модуль, округление и возведение в степень.",
   id: "numbers",
   related: ["builtins/inspection", "builtins/conversion"],
   source: "https://docs.python.org/3/library/functions.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Получить модуль числа", "abs",
     "Отрицательное число станет положительным.",
`result = abs(-5)`,
`print(abs(-7))`),
    task("part-2", "Округлить число", "round",
     "Второй аргумент задаёт число знаков после точки.",
`result = round(2.75, 1)`,
`print(round(3.14159, 2))`),
    task("part-3", "Отбросить дробную часть", "int",
     "Преобразование идёт к нулю, поэтому из −3.9 получится −3.",
`result = int(-3.9)`,
`print(int(3.9))`),
    task("part-4", "Возвести в степень", "pow",
     "Второй аргумент задаёт степень.",
`result = pow(3, 2)`,
`print(pow(2, 10))`),
    task("part-5", "Получить остаток после возведения в степень", "pow(a, b, m)",
     "Третий аргумент задаёт делитель для вычисления остатка.",
`result = pow(2, 3, 5)`,
`print(pow(2, 10, 100))`),
   ]
  },
  {
   title: "min, max и sum",
   lead: "Найти крайние значения и сложить числа.",
   id: "aggregates",
   related: ["builtins/inspection", "builtins/conversion"],
   source: "https://docs.python.org/3/library/functions.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Найти минимум", "min",
     "Передайте коллекцию или несколько значений.",
`result = min([2, 1])`,
`nums = [3, 1, 8, 2]
print(min(nums))`),
    task("part-2", "Найти максимум", "max",
     "Для пустой коллекции можно задать запасное значение через default.",
`result = max([], default=0)`,
`print(max(3, 1, 8))`),
    task("part-3", "Сложить числа", "sum",
     "Для пустого списка сумма равна нулю.",
`result = sum([1, 2])`,
`print(sum([3, 1, 8, 2]))`),
    task("part-4", "Добавить начальное значение", "sum(items, start)",
     "Второй аргумент прибавляется к сумме.",
`result = sum([1, 2], 10)`,
`print(sum([3, 1, 8, 2], 100))`),
    task("part-5", "Найти кратчайшее слово", "min(key=len)",
     "Передайте len без скобок для сравнения по длине.",
`result = min(["кот", "я"], key=len)`,
`words = ["я", "питон", "код"]
print(min(words, key=len))`),
    task("part-6", "Найти самое длинное слово", "max(key=len)",
     "Функция вернёт само слово с максимальной длиной.",
`result = max(["кот", "я"], key=len)`,
`words = ["я", "питон", "код"]
print(max(words, key=len))`),
    task("all-any", "Проверить все или хотя бы одно", "all, any",
     "all требует истинности всех значений, any — хотя бы одного.",
`flags = [True, False]
ok = all(flags)
found = any(flags)`,
`nums = [1, -2]
print(all(n > 0 for n in nums))
print(any(n > 0 for n in nums))`),
   ]
  },
  {
   title: "sorted и reversed",
   lead: "Новый отсортированный список и обход в обратном порядке.",
   id: "sorting",
   related: ["builtins/inspection", "builtins/conversion"],
   source: "https://docs.python.org/3/library/functions.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Отсортировать копию", "sorted",
     "Исходный список не изменится.",
`result = sorted([2, 1])`,
`nums = [3, 1, 2]
print(sorted(nums))`),
    task("part-2", "Отсортировать по убыванию", "reverse=True",
     "Передайте флаг reverse в sorted.",
`result = sorted([1, 2], reverse=True)`,
`print(sorted([3, 1, 2], reverse=True))`),
    task("part-3", "Отсортировать по длине", "key=len",
     "Параметр key задаёт функцию для сравнения элементов.",
`result = sorted(["дом", "я"], key=len)`,
`print(sorted(["я", "питон", "код"], key=len))`),
    task("part-4", "Изменить порядок в исходном списке", "sort",
     "Метод изменяет список и возвращает None.",
`items = [2, 1]
items.sort()`,
`nums = [3, 1, 2]
nums.sort()
print(nums)`),
    task("part-5", "Развернуть список", "reversed",
     "Передайте обратный итератор в list для получения списка.",
`items = [1, 2]
result = list(reversed(items))`,
`print(list(reversed([1, 2, 3])))`),
    task("part-6", "Развернуть текст", "join, reversed",
     "Соедините символы в обратном порядке без разделителя.",
`text = "abc"
result = "".join(reversed(text))`,
`print("".join(reversed("кот")))`),
   ]
  },
  {
   title: "range, enumerate и zip",
   lead: "Числа для цикла, нумерация элементов и пары из двух коллекций.",
   id: "iteration",
   related: ["builtins/inspection", "builtins/conversion"],
   source: "https://docs.python.org/3/library/functions.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Создать диапазон", "range",
     "Отсчёт идёт от нуля до указанной границы, исключая её.",
`numbers = range(5)`,
`print(list(range(3)))`),
    task("part-2", "Изменить шаг", "range(start, stop, step)",
     "Укажите начало, границу и шаг. Отрицательный шаг даёт обратный отсчёт.",
`numbers = range(5, 0, -1)`,
`print(list(range(1, 8, 2)))`),
    task("part-3", "Пронумеровать элементы", "enumerate",
     "Задайте первый номер через start.",
`items = ["а", "б"]
pairs = list(enumerate(items, start=1))`,
`names = ["Анна", "Борис"]
for i, name in enumerate(names, start=1):
    print(i, name)`),
    task("part-4", "Объединить списки попарно", "zip",
     "По умолчанию обход заканчивается вместе с самым коротким списком.",
`pairs = list(zip(["а", "б"], [1, 2]))`,
`print(list(zip([1, 2, 3], ["a", "b"])))`),
   ]
  },
  {
   title: "map и filter",
   lead: "Пройти по коллекции: либо преобразовать каждый элемент, либо оставить только подходящие.",
   id: "map-filter",
   related: ["builtins/inspection", "builtins/conversion"],
   source: "https://docs.python.org/3/library/functions.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Применить функцию к элементам", "map",
     "Передайте функцию без скобок, затем коллекцию. Соберите результат через list.",
`items = ["1", "2"]
result = list(map(int, items))`,
`print(list(map(abs, [-2, 3])))`),
    task("part-2", "Преобразовать числа в строки", "map(str, items)",
     "Каждое число станет отдельной строкой.",
`result = list(map(str, [1, 2]))`,
`print(list(map(str, [10, 20])))`),
    task("part-3", "Умножить каждый элемент", "map, lambda",
     "Напишите правило преобразования в lambda.",
`result = list(map(lambda x: x * 2, [1, 2]))`,
`print(list(map(lambda x: x * 10, [1, 2, 3, 4])))`),
    task("part-4", "Прочитать пару чисел", "map(int, items)",
     "Введите два целых числа через пробел. Метод split разделит строку.",
`a, b = map(int, input().split())`,
`a, b = map(int, "3 7".split())
print(a + b)`),
    task("part-5", "Удалить неподходящие элементы", "filter",
     "Функция отбора должна вернуть истинное значение для нужных элементов.",
`result = list(filter(bool, [0, 1, 2]))`,
`print(list(filter(lambda x: x > 0, [-2, 0, 5])))`),
    task("part-6", "Оставить чётные числа", "filter, lambda",
     "Проверьте, что остаток от деления на два равен нулю.",
`even = lambda n: n % 2 == 0
result = list(filter(even, [1, 2]))`,
`print(list(filter(lambda x: x % 2 == 0, [1, 2, 3, 4])))`),
    task("part-7", "Записать отбор через условие", "for … if",
     "Условие после if определяет, какие элементы оставить.",
`result = [n for n in [1, 2] if n > 1]`,
`print([x for x in [1, 2, 3, 4] if x % 2 == 0])`),
   ]
  },
  {
   title: "functools.reduce",
   lead: "Свернуть коллекцию в одно значение: сумму, произведение, максимум.",
   id: "reduce",
   related: ["builtins/inspection", "builtins/conversion"],
   source: "https://docs.python.org/3/library/functions.html",
   sectionAliases: {"part-2": "part-1", "part-3": "part-1", "part-4": "part-1", "part-5": "part-1", "part-8": "part-1", "part-9": "part-1", "part-10": "part-1"},
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Объединить значения по очереди", "reduce",
     "Функция получает накопленный результат и следующий элемент.",
`from functools import reduce
from operator import add

result = reduce(add, [2, 3])`,
`from functools import reduce

print(reduce(lambda a, b: a + b, [1, 2, 3]))`),
    task("part-6", "Задать начальное значение", "reduce",
     "Начните подсчёт с третьего аргумента.",
`from functools import reduce
from operator import add

result = reduce(add, [2, 3], 5)`,
`from functools import reduce

print(reduce(lambda a, b: a + b, [1, 2, 3], 10))`),
    task("part-7", "Обработать пустой список", "reduce",
     "Для пустого списка вернётся начальное значение.",
`from functools import reduce
from operator import add

result = reduce(add, [], 5)`,
`from functools import reduce

print(reduce(lambda a, b: a + b, [], 0))`),
   ]
  },
 ];
})();
