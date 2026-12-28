(() => {
 const task = (id, action, api, hint, template, example, file='test_example.py') =>
   ({id, action, api, title:action+' · '+api, paragraphs:[hint], template, example, label:'Пример · '+file});

 function topic(id, title, lead, page, related, ...sections) {
   const first = sections[0];
   return {id, title, lead, level:'Шпаргалка', related, sections,
     source:'https://docs.pytest.org/en/stable/'+page+'.html',
     quick:{summary:first.paragraphs[0], code:first.example, label:first.label}};
 }

 window.PythonBase.libraries.pytest = {
  basics:[
   topic("run", "Запустить тесты через терминал", "Откройте терминал в папке проекта. На macOS и Linux используйте python3, на Windows можно заменить его на py.",
    "how-to/usage", ["basics/assert", "marks/groups"],
    task("install", "Установить и проверить pytest", "pip",
     "Если у проекта есть виртуальное окружение, сначала активируйте его. Вторая команда покажет версию pytest.",
`python3 -m pip install pytest`,
`python3 -m pip install pytest
python3 -m pytest --version`, "Терминал"),
    task("first", "Создать файл с тестом", "test_*.py",
     "Сохраните пример в файле `test_example.py`. Начните имена файла и функции с `test_`.",
`def test_sum():
    actual = 2 + 2
    assert actual == 4`,
`def test_sum():
    assert 2 + 3 == 5`),
    task("collect", "Запустить все тесты", "pytest",
     "Перейдите в папку с тестами командой `cd`. Если вы уже там, выполните только последнюю строку. Для файла из шага 2 результат — `1 passed`.",
`python3 -m pytest`,
`cd ~/my_project  # замените на путь к проекту
python3 -m pytest`, "Терминал"),
    task("file", "Запустить папку или файл", "путь",
     "Укажите путь от текущей папки. В шаблоне запускается папка `tests`, в примере — файл из шага 2.",
`python3 -m pytest tests/`,
`python3 -m pytest test_example.py`, "Терминал"),
    task("single", "Запустить одну функцию", "::",
     "После имени файла через `::` напишите имя функции без скобок.",
`python3 -m pytest test_example.py::test_sum -v`,
`python3 -m pytest test_example.py::test_sum`, "Терминал"),
    task("select", "Найти тесты по имени", "-k",
     "Команда с `sum` выберет и `test_sum`, и `test_sum_zero`. Слова `and not` исключают совпадения.",
`python3 -m pytest -k "sum"`,
`python3 -m pytest -k "sum and not zero"`, "Терминал"),
    task("list", "Посмотреть список без запуска", "--collect-only",
     "Скопируйте нужную строку из списка и передайте её после `python3 -m pytest`.",
`python3 -m pytest --collect-only`,
`python3 -m pytest --collect-only -q test_example.py`, "Терминал"),
    task("report", "Увидеть имена тестов и вывод print", "-v, -s",
     "Флаг `-v` показывает результат каждого теста, `-s` выводит сообщения print. Для краткой сводки используйте `-q`.",
`python3 -m pytest -v`,
`python3 -m pytest -v -s test_example.py`, "Терминал"),
    task("stop", "Остановиться после ошибки", "-x, --maxfail",
     "Флаг `-x` останавливает запуск после первого сбоя. Число после `--maxfail` задаёт свой предел.",
`python3 -m pytest -x`,
`python3 -m pytest --maxfail=2`, "Терминал")),
   topic("assert", "Проверить результат теста", "Выберите, что нужно проверить — точное значение, ошибку или число с погрешностью.",
    "how-to/assert", ["basics/run", "fixtures/scope"],
    task("check", "Сравнить результат с ожидаемым", "assert",
     "Если сравнение ложно, тест упадёт. После запятой можно добавить своё сообщение.",
`def test_result():
    actual = 2 + 3
    expected = 5
    assert actual == expected`,
`def test_length():
    assert len("кот") == 3, "Ожидали три буквы"`),
    task("raises", "Проверить тип ошибки", "pytest.raises",
     "Тест пройдёт, если код внутри `with` вызовет указанное исключение.",
`import pytest

def test_error():
    with pytest.raises(ValueError):
        int("abc")`,
`import pytest

def test_division():
    with pytest.raises(ZeroDivisionError):
        1 / 0`),
    task("approx", "Сравнить дробные числа", "pytest.approx",
     "Параметр `abs` задаёт допустимую разницу. Здесь 0.01 позволяет округлить треть до 0.33.",
`import pytest

def test_total():
    assert 0.1 + 0.2 == pytest.approx(0.3)`,
`import pytest

def test_third():
    assert 1 / 3 == pytest.approx(0.33, abs=0.01)`)),
  ],
  fixtures:[
   topic("scope", "Создать и настроить фикстуру", "Фикстура готовит данные перед тестом. Укажите её имя в аргументах теста, чтобы получить результат.",
    "how-to/fixtures", ["fixtures/cleanup", "fixtures/shared", "params/indirect"],
    task("inject", "Передать данные в тест", "@pytest.fixture",
     "Имя аргумента совпадает с именем фикстуры. В примере `name` получит строку «Анна».",
`import pytest

@pytest.fixture
def number():
    return 5

def test_number(number):
    assert number == 5`,
`import pytest

@pytest.fixture
def name():
    return "Анна"

def test_name(name):
    assert len(name) == 4`),
    task("lifetime", "Выбрать, как часто создавать фикстуру", "scope",
     "`function` — для каждого теста по умолчанию, `class` — для класса, `module` — для файла, `package` — для пакета, `session` — для всего запуска.",
`import pytest

@pytest.fixture(scope="function")
def cart():
    return []`,
`import pytest

@pytest.fixture(scope="session")
def currency():
    return "₽"

def test_price(currency):
    assert f"10{currency}" == "10₽"`),
    task("order", "Передать одну фикстуру в другую", "аргумент фикстуры",
     "pytest сначала получит число из `number`, затем передаст его в `double`.",
`import pytest

@pytest.fixture
def number():
    return 3

@pytest.fixture
def double(number):
    return number * 2`,
`import pytest

@pytest.fixture
def number():
    return 3

@pytest.fixture
def double(number):
    return number * 2

def test_double(double):
    assert double == 6`),
    task("autouse", "Выполнять перед каждым тестом", "autouse=True",
     "Все тесты в этом файле получат подготовку автоматически. Для просмотра сообщений запустите `python3 -m pytest -s`.",
`import pytest

@pytest.fixture(autouse=True)
def setup():
    print("Подготовка")`,
`import pytest

@pytest.fixture(autouse=True)
def setup():
    print("Начало теста")

def test_sum():
    assert 2 + 3 == 5`),
    task("usefixtures", "Включить подготовку для выбранного теста", "usefixtures",
     "Укажите имя фикстуры в декораторе, если тесту не нужно её возвращаемое значение.",
`import pytest

@pytest.fixture
def setup():
    print("Подготовка")

@pytest.mark.usefixtures("setup")
def test_sum():
    assert 1 + 1 == 2`,
`import pytest

@pytest.fixture
def clear_cart():
    cart.clear()

cart = ["чай"]

@pytest.mark.usefixtures("clear_cart")
def test_empty_cart():
    assert cart == []`)),
   topic("cleanup", "Выполнить очистку после теста", "Используйте yield для обычной очистки или addfinalizer для регистрации отдельного действия.",
    "how-to/fixtures", ["fixtures/scope", "fixtures/tools"],
    task("yield", "Разделить подготовку и очистку", "yield",
     "Код до `yield` выполняется перед тестом, а после — даже если проверка упала. В примере после теста корзина очищается.",
`import pytest

@pytest.fixture
def data():
    print("До теста")
    yield 5
    print("После теста")`,
`import pytest

@pytest.fixture
def cart():
    items = []
    yield items
    items.clear()

def test_add(cart):
    cart.append("чай")
    assert cart == ["чай"]`),
    task("finalizer", "Назначить функцию очистки", "request.addfinalizer",
     "Передайте метод без скобок. pytest вызовет его после теста. В примере он удалит временный файл.",
`import pytest

@pytest.fixture
def cart(request):
    items = []
    request.addfinalizer(items.clear)
    return items`,
`import pytest

@pytest.fixture
def draft(request, tmp_path):
    path = tmp_path / "draft.txt"
    path.touch()
    request.addfinalizer(path.unlink)
    return path

def test_draft(draft):
    assert draft.exists()`)),
   topic("shared", "Использовать фикстуру в нескольких файлах", "Сохраните каждую часть в указанном файле. В шаблонах используется number, в примерах — role.",
    "reference/fixtures", ["fixtures/scope", "extensions/options"],
    task("lookup", "Создать общую фикстуру", "conftest.py",
     "Фикстура доступна тестам в этом каталоге и его подпапках.",
`import pytest

@pytest.fixture
def number():
    return 1`,
`import pytest

@pytest.fixture
def role():
    return "guest"`, "tests/conftest.py"),
    task("use", "Получить значение без импорта", "test_user.py",
     "Добавьте имя фикстуры из `tests/conftest.py` в аргументы теста.",
`def test_number(number):
    assert number == 1`,
`def test_guest(role):
    assert role == "guest"`, "tests/test_user.py"),
    task("override", "Поменять значение в подпапке", "admin/conftest.py",
     "Объявите фикстуру с тем же именем. Теперь только в `tests/admin` роль будет `admin`.",
`import pytest

@pytest.fixture
def number():
    return 2`,
`import pytest

@pytest.fixture
def role():
    return "admin"`, "tests/admin/conftest.py")),
   topic("tools", "Использовать встроенные фикстуры", "Укажите готовую фикстуру в аргументах теста. Создавать её самостоятельно не нужно.",
    "reference/fixtures", ["fixtures/cleanup", "extensions/options"],
    task("files", "Создать временный файл", "tmp_path",
     "pytest выделит тесту отдельную папку. Через `/` добавьте к пути имя файла.",
`def test_file(tmp_path):
    path = tmp_path / "file.txt"
    path.touch()
    assert path.exists()`,
`def test_file(tmp_path):
    path = tmp_path / "data.txt"
    path.write_text("ok")
    assert path.read_text() == "ok"`),
    task("capture", "Проверить текст из print", "capsys",
     "Читайте вывод через `.out`. Метод `strip()` убирает перевод строки после print.",
`def test_output(capsys):
    print(123)
    output = capsys.readouterr().out
    assert "123" in output`,
`def test_print(capsys):
    print("ok")
    assert capsys.readouterr().out.strip() == "ok"`),
    task("env", "Временно изменить переменную окружения", "monkeypatch",
     "После теста pytest вернёт прежнее значение.",
`import os

def test_language(monkeypatch):
    monkeypatch.setenv("LANG", "ru")
    assert os.getenv("LANG") == "ru"`,
`import os

def test_env(monkeypatch):
    monkeypatch.setenv("MODE", "dev")
    assert os.getenv("MODE") == "dev"`),
    task("logs", "Найти сообщение в логах", "caplog",
     "Список `caplog.messages` содержит тексты сообщений без даты и уровня.",
`import logging

def test_message(caplog):
    logging.warning("Ошибка")
    assert "Ошибка" in caplog.messages`,
`import logging

def test_log(caplog):
    logging.warning("Retry")
    assert "Retry" in caplog.messages`),
    task("warnings", "Проверить предупреждение", "recwarn",
     "Метод `pop` находит предупреждение указанного типа. В примере проверяем его текст.",
`import warnings

def test_warning(recwarn):
    warnings.warn("Проверьте данные")
    assert len(recwarn) == 1`,
`import warnings

def test_warning(recwarn):
    warnings.warn("Old API", UserWarning)
    assert str(recwarn.pop(UserWarning).message) == "Old API"`),
    task("config", "Прочитать параметры запуска", "pytestconfig",
     "Метод `getoption` читает параметр команды, а `getini` — настройку из файла pytest.ini.",
`def test_options(pytestconfig):
    limit = pytestconfig.getoption("maxfail")
    assert limit >= 0`,
`def test_project(pytestconfig):
    limit = pytestconfig.getoption("maxfail")
    assert isinstance(limit, int)`)),
   topic("request", "request — данные о тесте и фикстуре", "request — встроенная фикстура pytest. Добавьте её в аргументы теста или фикстуры, чтобы получить данные о текущем запуске, вызвать другую фикстуру или назначить очистку.",
    "reference/reference", ["fixtures/scope", "params/indirect", "fixtures/cleanup"],
    task("param", "Получить параметр фикстуры", "request.param",
     "Доступен внутри фикстуры, когда значение передано через `params` или `indirect`. В примере тест получит сначала 2, затем 4.",
`import pytest

@pytest.fixture(params=[1, 2])
def number(request):
    return request.param`,
`import pytest

@pytest.fixture(params=[1, 2])
def double(request):
    return request.param * 2

def test_double(double):
    assert double in [2, 4]`),
    task("name", "Узнать имя текущего теста", "request.node.name",
     "В тесте и в фикстуре с областью `function` это имя теста. В примере фикстура вернёт строку `test_sum`.",
`def test_name(request):
    assert request.node.name == "test_name"`,
`import pytest

@pytest.fixture
def current_name(request):
    return request.node.name

def test_sum(current_name):
    assert current_name == "test_sum"`),
    task("scope", "Проверить область действия фикстуры", "request.scope",
     "Возвращает название области действия. По умолчанию это `function`, а для общей фикстуры на весь запуск — `session`.",
`import pytest

@pytest.fixture
def current_scope(request):
    return request.scope`,
`import pytest

@pytest.fixture(scope="session")
def run_scope(request):
    return request.scope

def test_scope(run_scope):
    assert run_scope == "session"`),
    task("config", "Прочитать настройки запуска", "request.config",
     "Используйте `getini` для настроек pytest.ini и `getoption` для командной строки. С флагом `--maxfail=2` пример выведет 2. Добавьте `-s`, чтобы увидеть вывод.",
`def test_config(request):
    print(request.config.getini("testpaths"))`,
`def test_limit(request):
    limit = request.config.getoption("maxfail")
    print(limit)`),
    task("finalizer", "Назначить очистку после теста", "request.addfinalizer()",
     "Передайте функцию без скобок. Когда срок действия фикстуры закончится, pytest вызовет её. Здесь файл удалится после теста.",
`import pytest

@pytest.fixture
def cart(request):
    items = []
    request.addfinalizer(items.clear)
    return items`,
`import pytest

@pytest.fixture
def draft(request, tmp_path):
    file = tmp_path / "draft.txt"
    file.touch()
    request.addfinalizer(file.unlink)
    return file

def test_draft(draft):
    assert draft.exists()`),
    task("getfixturevalue", "Получить фикстуру по имени", "request.getfixturevalue()",
     "Передайте имя строкой, если оно известно только во время выполнения. Если имя известно заранее, проще указать фикстуру в аргументах теста.",
`def test_folder(request):
    folder = request.getfixturevalue("tmp_path")
    assert folder.is_dir()`,
`import pytest

@pytest.fixture
def guest():
    return "Гость"

@pytest.mark.parametrize("role", ["guest"])
def test_role(request, role):
    name = request.getfixturevalue(role)
    assert name == "Гость"`)),
  ],
  params:[
   topic("direct", "Параметризовать тест", "Каждый набор данных запускает тест отдельно. Для готовых пар используйте один декоратор, для всех комбинаций — два.",
    "how-to/parametrize", ["params/indirect", "marks/groups"],
    task("parametrize", "Передать один аргумент", "parametrize",
     "Имя в кавычках должно совпадать с аргументом функции. Для чисел 1, 2 и 3 будет три запуска.",
`import pytest

@pytest.mark.parametrize("value", [1, 2])
def test_value(value):
    assert value > 0`,
`import pytest

@pytest.mark.parametrize("number", [1, 2, 3])
def test_positive(number):
    assert number > 0`),
    task("pairs", "Передать вход и ожидаемый ответ", "parametrize",
     "Каждая пара — один запуск. В первом тесте проверяем 2 × 2 = 4, во втором — 3 × 2 = 6.",
`import pytest

@pytest.mark.parametrize("a, expected", [(1, 2), (2, 3)])
def test_add_one(a, expected):
    assert a + 1 == expected`,
`import pytest

@pytest.mark.parametrize("number, expected", [
    (2, 4),
    (3, 6),
])
def test_double(number, expected):
    assert number * 2 == expected`),
    task("product", "Получить все сочетания значений", "два parametrize",
     "pytest соединит каждое значение первого списка с каждым из второго. В примере получатся суммы 11, 12, 21 и 22.",
`import pytest

@pytest.mark.parametrize("a", [1, 2])
@pytest.mark.parametrize("b", [3, 4])
def test_pair(a, b):
    assert a < b`,
`import pytest

@pytest.mark.parametrize("a", [1, 2])
@pytest.mark.parametrize("b", [10, 20])
def test_sum(a, b):
    assert a + b in [11, 12, 21, 22]`),
    task("case", "Назвать каждый запуск", "ids",
     "Укажите по имени для каждого значения. Команда `python3 -m pytest -k zero` выберет случай с нулём.",
`import pytest

@pytest.mark.parametrize("n", [1, 2], ids=["one", "two"])
def test_number(n):
    assert n > 0`,
`import pytest

@pytest.mark.parametrize("n", [0, 1], ids=["zero", "one"])
def test_non_negative(n):
    assert n >= 0`),
    task("mark", "Пропустить один набор данных", "pytest.param",
     "Через `marks` назначьте метку только одному значению. Здесь тест для 2 пройдёт, а для 0 будет пропущен.",
`import pytest

@pytest.mark.parametrize("n", [1, pytest.param(2, id="two")])
def test_number(n):
    assert n > 0`,
`import pytest

@pytest.mark.parametrize("n", [
    2,
    pytest.param(0, marks=pytest.mark.skip(reason="Деление на ноль")),
])
def test_division(n):
    assert 10 / n > 0`)),
   topic("indirect", "Параметризовать фикстуру", "Если значения общие для всех тестов, задайте их в params. Если набор выбирает конкретный тест, используйте indirect.",
    "example/parametrize", ["params/direct", "fixtures/scope"],
    task("params", "Задать значения в самой фикстуре", "params",
     "Текущее значение доступно через `request.param`. В примере тест получит сначала 2, потом 4.",
`import pytest

@pytest.fixture(params=[1, 2])
def number(request):
    return request.param`,
`import pytest

@pytest.fixture(params=[1, 2])
def double(request):
    return request.param * 2

def test_double(double):
    assert double in [2, 4]`),
    task("choice", "Передать данные из теста в фикстуру", "indirect=True",
     "Имена в декораторе должны совпадать с именами фикстур. В примере фикстура получает 3, умножает на 2 и передаёт тесту 6.",
`import pytest

@pytest.fixture
def number(request):
    return request.param

@pytest.mark.parametrize("number", [1, 2], indirect=True)
def test_number(number):
    assert number > 0`,
`import pytest

@pytest.fixture
def double(request):
    return request.param * 2

@pytest.mark.parametrize("double", [3], indirect=True)
def test_double(double):
    assert double == 6`),
    task("selective", "Передать часть параметров в фикстуру", "indirect=[\"double\"]",
     "В списке укажите только имя фикстуры. Из пары `(3, 6)` число 3 идёт в `double`, а 6 сразу попадает в `expected`.",
`import pytest

@pytest.fixture
def number(request):
    return int(request.param)

@pytest.mark.parametrize("number, expected", [("2", 2)], indirect=["number"])
def test_number(number, expected):
    assert number == expected`,
`import pytest

@pytest.fixture
def double(request):
    return request.param * 2

@pytest.mark.parametrize(
    "double, expected", [(3, 6), (5, 10)], indirect=["double"]
)
def test_double(double, expected):
    assert double == expected`)),
  ],
  marks:[
   topic("groups", "Объединить тесты в группы", "Зарегистрируйте метку, поставьте её над тестом и используйте для запуска группы.",
    "how-to/mark", ["extensions/ini", "marks/skip"],
    task("register", "Объявить метки в настройках", "markers",
     "Добавьте по строке на метку в секцию `[pytest]` в корне проекта.",
`[pytest]
markers =
    smoke: основные проверки`,
`[pytest]
markers =
    smoke: основные проверки
    slow: долгие тесты`, "pytest.ini"),
    task("custom", "Пометить тест", "@pytest.mark",
     "Имя после `mark.` должно совпадать с именем из pytest.ini.",
`import pytest

@pytest.mark.smoke
def test_result():
    assert 1 + 1 == 2`,
`import pytest

@pytest.mark.smoke
def test_sum():
    assert 2 + 3 == 5`),
    task("filter", "Запустить группу по метке", "-m",
     "Первая команда выберет все тесты `smoke`. Вторая исключит из них тесты с меткой `slow`.",
`python3 -m pytest -m smoke`,
`python3 -m pytest -m "smoke and not slow"`, "Терминал")),
   topic("skip", "Пропустить тест или ожидать ошибку", "skip отменяет запуск теста. xfail запускает его и отмечает ожидаемую ошибку в отчёте.",
    "how-to/skipping", ["marks/groups", "params/direct"],
    task("skip", "Пропустить тест всегда", "skip",
     "Тест не выполнится. Чтобы увидеть причину пропуска, запустите `python3 -m pytest -rs`.",
`import pytest

@pytest.mark.skip(reason="Проверка отключена")
def test_sum():
    assert 1 + 1 == 2`,
`import pytest

@pytest.mark.skip(reason="Скидки временно отключены")
def test_discount():
    assert 100 - 10 == 90`),
    task("skipif", "Пропустить тест по условию", "skipif",
     "Если условие истинно, pytest пропустит тест. Здесь проверка выполняется только на Windows.",
`import pytest

debug = True

@pytest.mark.skipif(debug, reason="Включена отладка")
def test_sum():
    assert 2 + 2 == 4`,
`import pytest

import sys

@pytest.mark.skipif(sys.platform != "win32", reason="Только Windows")
def test_platform():
    assert sys.platform.startswith("win")`),
    task("xfail", "Отметить известную ошибку", "xfail",
     "В примере сумма считается вместо произведения. Пока проверка падает, статус — `XFAIL`. С `strict=True` неожиданный успех считается сбоем.",
`import pytest

@pytest.mark.xfail(reason="Известная ошибка", strict=True)
def test_result():
    assert 2 + 2 == 5`,
`import pytest

def multiply(a, b):
    return a + b  # Ошибка в функции

@pytest.mark.xfail(reason="Неверное умножение", strict=True)
def test_multiply():
    assert multiply(2, 3) == 6`)),
  ],
  extensions:[
   topic("ini", "Сохранить настройки в pytest.ini", "Создайте pytest.ini в корне проекта. При объединении примеров оставьте один заголовок [pytest].",
    "reference/customize", ["marks/groups", "extensions/options"],
    task("defaults", "Применять флаги при каждом запуске", "addopts",
     "Пример включает имена тестов и остановку после первого сбоя при обычном запуске `python3 -m pytest`.",
`[pytest]
addopts = -v`,
`[pytest]
addopts = -v -x`, "pytest.ini"),
    task("paths", "Выбрать папки для поиска тестов", "testpaths",
     "Без явного пути pytest ищет тесты в `tests`. В примере папка `archive` исключена из поиска.",
`[pytest]
testpaths = tests`,
`[pytest]
testpaths = tests
norecursedirs = archive`, "pytest.ini"),
    task("logs", "Показывать логи в терминале", "log_cli",
     "Включите вывод через `log_cli`. Уровень `INFO` покажет информационные сообщения, предупреждения и ошибки.",
`[pytest]
log_cli = true`,
`[pytest]
log_cli = true
log_cli_level = INFO`, "pytest.ini")),
   topic("options", "Добавить свою опцию в терминале", "Сохраните объявление и заголовок в conftest.py, а тест рядом. Запустите python3 -m pytest --price=50.",
    "example/simple", ["extensions/hooks", "fixtures/shared"],
    task("addoption", "Зарегистрировать опцию", "pytest_addoption",
     "Параметр `type=int` преобразует текст в число. Если опцию не передали, pytest возьмёт `default`.",
`def pytest_addoption(parser):
    parser.addoption("--number", type=int, default=1)`,
`def pytest_addoption(parser):
    parser.addoption("--price", type=int, default=10)`, "conftest.py"),
    task("value", "Получить значение в тесте", "getoption",
     "При запуске с `--price=50` тест проверит число 50. Без опции он проверит 10.",
`def test_number(pytestconfig):
    assert pytestconfig.getoption("--number") > 0`,
`def test_price(pytestconfig):
    price = pytestconfig.getoption("--price")
    assert price > 0`),
    task("header", "Показать значение в начале отчёта", "pytest_report_header",
     "При запуске с `--price=50` в заголовке появится строка «Цена 50».",
`def pytest_report_header(config):
    return str(config.getoption("--number"))`,
`def pytest_report_header(config):
    price = config.getoption("--price")
    return f"Цена {price}"`, "conftest.py")),
   topic("hooks", "Выполнить код на разных этапах запуска", "Добавьте функцию в conftest.py. pytest вызовет её сам. Чтобы увидеть print, используйте python3 -m pytest -s.",
    "reference/reference", ["extensions/options", "extensions/plugins"],
    task("session", "Отметить начало и конец запуска", "pytest_sessionstart / pytest_sessionfinish",
     "Первая функция срабатывает один раз до сбора тестов, вторая — перед выходом из pytest.",
`def pytest_sessionstart(session):
    print("Старт")`,
`def pytest_sessionstart(session):
    print("Начали тестирование")

def pytest_sessionfinish(session, exitstatus):
    print("Закончили тестирование")`, "conftest.py"),
    task("collection", "Изменить порядок тестов", "pytest_collection_modifyitems",
     "После сбора pytest передаёт список тестов в `items`. Шаблон меняет порядок на обратный, пример сортирует по имени.",
`def pytest_collection_modifyitems(items):
    items.reverse()`,
`def pytest_collection_modifyitems(items):
    items.sort(key=lambda test: test.name)`, "conftest.py"),
    task("runtime", "Вывести имя перед каждым тестом", "pytest_runtest_setup",
     "В `item.name` хранится имя теста, в `item.nodeid` — путь к файлу вместе с именем теста.",
`def pytest_runtest_setup(item):
    print(item.name)`,
`def pytest_runtest_setup(item):
    print("Запуск", item.nodeid)`, "conftest.py"),
    task("summary", "Вывести число сбоев в конце", "pytest_terminal_summary",
     "Список `failed` содержит упавшие проверки. Если все тесты прошли, пример выведет 0.",
`def pytest_terminal_summary(terminalreporter):
    terminalreporter.write_line("Проверка завершена")`,
`def pytest_terminal_summary(terminalreporter):
    failed = terminalreporter.stats.get("failed", [])
    terminalreporter.write_line(f"Сбоев: {len(failed)}")`, "conftest.py")),
   topic("plugins", "Подключить плагин", "Для внешнего плагина один раз выполните команду установки. Для своего плагина сохраните модуль рядом с тестами.",
    "how-to/plugins", ["extensions/hooks", "extensions/ini"],
    task("external", "Повторить упавший тест", "pytest-rerunfailures",
     "Число после `--reruns` задаёт количество дополнительных попыток. В примере их две.",
`python3 -m pytest --reruns 1`,
`python3 -m pip install pytest-rerunfailures
python3 -m pytest --reruns 2`, "Терминал"),
    task("more", "Запустить несколько процессов", "pytest-xdist",
     "Число после `-n` задаёт количество процессов. В примере тесты распределяются между четырьмя процессами.",
`python3 -m pytest -n 2`,
`python3 -m pip install pytest-xdist
python3 -m pytest -n 4`, "Терминал"),
    task("allure", "Сохранить результаты для Allure", "allure-pytest",
     "Флаг `--alluredir` задаёт папку с данными для построения отчёта.",
`python3 -m pytest --alluredir=results`,
`python3 -m pip install allure-pytest
python3 -m pytest --alluredir=allure-results`, "Терминал"),
    task("module", "Создать файл плагина", "myplugin.py",
     "Сохраните функцию в `myplugin.py`. При подключении она добавит строку в начало отчёта.",
`def pytest_report_header(config):
    return "Плагин подключён"`,
`def pytest_report_header(config):
    return "Тесты магазина"`, "myplugin.py"),
    task("local", "Загрузить свой плагин", "-p",
     "Запускайте из папки с `myplugin.py`. После `-p` укажите имя без расширения.",
`python3 -m pytest -p myplugin`,
`python3 -m pytest -p myplugin test_example.py`, "Терминал")),
  ],
 };
})();
