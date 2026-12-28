(() => {
 const {pythonTask: task} = window.PythonBase;
 window.PythonBase.content.contexts = [
  {
   title: "Как работает with",
   lead: "Взять вещь, поработать с ней и гарантированно вернуть на место.",
   id: "with",
   aliases: ["with"],
   related: ["contexts/files", "contexts/manager-class", "contexts/exceptions"],
   source: "https://docs.python.org/3/library/contextlib.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Закрыть ресурс при выходе", "with … as",
     "После блока поток закроется автоматически. StringIO работает с текстом в памяти.",
`from io import StringIO

with StringIO("Привет") as stream:
    text = stream.read()`,
{usage: `print(text)
print(stream.closed)`}),
    task("choose", "Создать временную папку", "TemporaryDirectory",
     "Папка и её содержимое удалятся при выходе из блока.",
`from tempfile import TemporaryDirectory
from pathlib import Path

with TemporaryDirectory() as folder:
    path = Path(folder)`,
`from tempfile import TemporaryDirectory
from pathlib import Path

with TemporaryDirectory() as folder:
    path = Path(folder)
    print(path.exists())
print(path.exists())`),
   ]
  },
  {
   title: "Файлы: чтение и запись",
   lead: "Прочитать или записать файл и не забыть его закрыть.",
   id: "files",
   aliases: ["files"],
   related: ["contexts/with", "topics/strings", "contexts/multiple"],
   source: "https://docs.python.org/3/library/contextlib.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Записать и прочитать текст", "open",
     "Режим w перезаписывает файл, r читает его. Пример работает во временной папке.",
`from tempfile import TemporaryFile

with TemporaryFile(mode="w+", encoding="utf-8") as file:
    file.write("Привет")
    file.seek(0)
    text = file.read()`,
`from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    path = Path(folder) / "note.txt"
    with open(path, "w", encoding="utf-8") as file:
        file.write("Привет")
    with open(path, "r", encoding="utf-8") as file:
        print(file.read())`),
    task("cursor", "Прочитать текст повторно", "seek(0)",
     "После чтения курсор находится в конце. Верните его в начало вызовом seek(0).",
`from io import StringIO

with StringIO("кот") as file:
    first = file.read()
    file.seek(0)
    second = file.read()`,
{usage: `print(first, second)`}),
   ]
  },
  {
   title: "Свой менеджер: класс",
   lead: "Сделать свой объект, который умеет работать с `with`.",
   id: "manager-class",
   aliases: ["manager-class"],
   related: ["contexts/with", "contexts/resource", "contexts/exceptions"],
   source: "https://docs.python.org/3/library/contextlib.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Определить вход и выход", "__enter__, __exit__",
     "Результат enter попадёт в переменную после as. Метод exit выполнится при выходе из блока.",
`class Session:
    def __enter__(self):
        return "Открыто"

    def __exit__(self, kind, error, trace):
        print("Закрыто")`,
{usage: `with Session() as status:
    print(status)`}),
    task("exit-arguments", "Получить тип ошибки", "__exit__",
     "Если в блоке возникло исключение, первый аргумент после self содержит его класс. При успехе там None.",
`class Report:
    def __enter__(self):
        return self

    def __exit__(self, kind, error, trace):
        if kind is not None:
            print(kind.__name__)`,
{usage: `try:
    with Report():
        int("x")
except ValueError:
    print("Ошибка обработана")`}),
   ]
  },
  {
   title: "Временное изменение и восстановление",
   lead: "Поменять настройку только на время блока, а потом вернуть как было.",
   id: "resource",
   aliases: ["resource"],
   related: ["contexts/manager-class", "contexts/multiple", "contexts/contextmanager"],
   source: "https://docs.python.org/3/library/contextlib.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Временно заменить настройку", "patch.dict",
     "Изменения словаря действуют только внутри блока.",
`from unittest.mock import patch

config = {"mode": "normal"}
with patch.dict(config, mode="test"):
    print(config["mode"])`,
`from unittest.mock import patch

config = {"mode": "normal"}
with patch.dict(config, mode="test"):
    print(config["mode"])
print(config["mode"])`),
    task("partial-entry", "Освободить ресурс при ошибке входа", "ExitStack",
     "Регистрируйте ресурсы по очереди. Если следующий шаг не удался, первый поток всё равно закроется.",
`from contextlib import ExitStack
from io import StringIO

with ExitStack() as stack:
    file = stack.enter_context(StringIO("текст"))`,
`from contextlib import ExitStack
from io import StringIO

try:
    with ExitStack() as stack:
        file = stack.enter_context(StringIO("текст"))
        int("x")
except ValueError:
    print(file.closed)`),
   ]
  },
  {
   title: "Ошибки внутри with",
   lead: "`with` закрывает ресурс при ошибке, но саму ошибку не прячет.",
   id: "exceptions",
   aliases: ["ошибка", "error", "traceback", "exceptions"],
   related: ["contexts/manager-class", "topics/exceptions", "contexts/contextmanager"],
   source: "https://docs.python.org/3/library/contextlib.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Поймать ошибку после закрытия", "try, with, except",
     "Поставьте обработчик снаружи блока with. Пока выполняется except, поток уже закрыт.",
`from io import StringIO

try:
    with StringIO("х") as file:
        number = int(file.read())
except ValueError:
    print("Нужно число")`,
`from io import StringIO

try:
    with StringIO("х") as file:
        number = int(file.read())
except ValueError:
    print("Нужно число")
    print(file.closed)`),
    task("suppress", "Пропустить ожидаемое исключение", "suppress",
     "Укажите только тот тип ошибки, после которого можно продолжить работу.",
`from contextlib import suppress

with suppress(ValueError):
    int("x")`,
`from contextlib import suppress

items = [1, 2]
with suppress(ValueError):
    items.remove(3)
print(items)`),
    task("entry-failure", "Обработать ошибку открытия", "FileNotFoundError",
     "Если открыть файл не удалось, тело with не выполнится. Оберните весь блок в try.",
`from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    path = Path(folder) / "missing.txt"
    try:
        with path.open() as file:
            text = file.read()
    except FileNotFoundError:
        text = ""`,
`from pathlib import Path
from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    path = Path(folder) / "missing.txt"
    try:
        with path.open() as file:
            text = file.read()
    except FileNotFoundError:
        text = ""
    print(len(text))`),
   ]
  },
  {
   title: "Несколько контекстов",
   lead: "Открыть несколько ресурсов в одном `with`.",
   id: "multiple",
   aliases: ["multiple"],
   related: ["contexts/with", "contexts/contextmanager", "contexts/files"],
   source: "https://docs.python.org/3/library/contextlib.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Открыть два потока", "with A, B",
     "Укажите оба ресурса через запятую. Закрываются они в обратном порядке.",
`from io import StringIO

with StringIO("А") as a, StringIO("Б") as b:
    text = a.read() + b.read()`,
{usage: `print(text)`}),
    task("exit-stack", "Открыть переменное число потоков", "ExitStack",
     "В цикле добавляйте ресурсы через enter_context. При выходе они закроются вместе.",
`from io import StringIO
from contextlib import ExitStack

with ExitStack() as stack:
    files = [stack.enter_context(StringIO(s)) for s in ["А", "Б"]]`,
`from io import StringIO
from contextlib import ExitStack

with ExitStack() as stack:
    files = [stack.enter_context(StringIO(s)) for s in ["А", "Б"]]
    for file in files:
        print(file.read())`),
   ]
  },
  {
   title: "Менеджер через @contextmanager",
   lead: "Сделать менеджер из обычной функции, без класса.",
   id: "contextmanager",
   aliases: ["contextmanager"],
   related: ["contexts/manager-class", "contexts/resource", "topics/generators"],
   source: "https://docs.python.org/3/library/contextlib.html",
   level: 'Шпаргалка',
   sections: [
    task("part-1", "Создать менеджер из функции", "@contextmanager",
     "До yield подготовьте значение для as. В finally выполните очистку.",
`from contextlib import contextmanager

@contextmanager
def session():
    print("Вход")
    try:
        yield 5
    finally:
        print("Выход")`,
{usage: `with session() as value:
    print(value)`}),
    task("error-path", "Выполнить очистку при ошибке", "try, finally",
     "Исключение из блока with возвращается в точку yield. Блок finally выполнится до обработчика.",
`from contextlib import contextmanager

@contextmanager
def session():
    try:
        yield "x"
    finally:
        print("Закрыто")`,
{usage: `try:
    with session() as text:
        int(text)
except ValueError:
    print("Нужно число")`}),
   ]
  },
 ];
})();
