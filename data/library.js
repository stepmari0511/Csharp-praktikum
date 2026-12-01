window.TRAINER_LIBRARY = [
  {
    "slug": "tipy-dannyh",
    "category": "Шпаргалки",
    "title": "Типы данных",
    "summary": "Краткая таблица встроенных типов и типичных диапазонов.",
    "bodyHtml": "<p>Часто используемые типы:</p>\n<ul>\n<li><code>int</code> — целое 32 бита, примерно от −2·10^9 до 2·10^9.</li>\n<li><code>long</code> — целое 64 бита, когда <code>int</code> может не хватить.</li>\n<li><code>double</code> — вещественное, для большинства расчётов.</li>\n<li><code>decimal</code> — десятичная дробь, удобна для денег; литерал с суффиксом <code>m</code>.</li>\n<li><code>bool</code> — <code>true</code> или <code>false</code>.</li>\n<li><code>char</code> — один символ, в одинарных кавычках.</li>\n<li><code>string</code> — строка, в двойных кавычках.</li>\n</ul>\n<p>Целое деление <code>int / int</code> отбрасывает дробную часть. Чтобы получить дробь, пишите <code>(double)a / b</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">n</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mi\">5</span><span class=\"p\">;</span>\n<span class=\"kt\">double</span><span class=\"w\"> </span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mf\">3.14</span><span class=\"p\">;</span>\n<span class=\"kt\">decimal</span><span class=\"w\"> </span><span class=\"n\">price</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mf\">19.90m</span><span class=\"p\">;</span>\n<span class=\"kt\">bool</span><span class=\"w\"> </span><span class=\"n\">ok</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">n</span><span class=\"w\"> </span><span class=\"o\">&gt;</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">;</span>\n<span class=\"kt\">string</span><span class=\"w\"> </span><span class=\"n\">name</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"s\">\"Ира\"</span><span class=\"p\">;</span>\n</code></pre></div>",
    "order": 1
  },
  {
    "slug": "vetvleniya",
    "category": "Шпаргалки",
    "title": "Ветвления",
    "summary": "Заготовки if и switch, которые нужны в большинстве задач.",
    "bodyHtml": "<p>Пишите фигурные скобки даже у коротких веток. В <code>switch</code> после группы <code>case</code> нужен <code>break</code> или <code>return</code>. Несколько меток подряд дают общую ветку.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"k\">if</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"n\">n</span><span class=\"w\"> </span><span class=\"o\">&gt;</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">)</span><span class=\"w\"> </span><span class=\"p\">{</span>\n<span class=\"w\">    </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"s\">\"плюс\"</span><span class=\"p\">);</span>\n<span class=\"p\">}</span><span class=\"w\"> </span><span class=\"k\">else</span><span class=\"w\"> </span><span class=\"k\">if</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"n\">n</span><span class=\"w\"> </span><span class=\"o\">&lt;</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">)</span><span class=\"w\"> </span><span class=\"p\">{</span>\n<span class=\"w\">    </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"s\">\"минус\"</span><span class=\"p\">);</span>\n<span class=\"p\">}</span><span class=\"w\"> </span><span class=\"k\">else</span><span class=\"w\"> </span><span class=\"p\">{</span>\n<span class=\"w\">    </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"s\">\"ноль\"</span><span class=\"p\">);</span>\n<span class=\"p\">}</span>\n\n<span class=\"kt\">string</span><span class=\"w\"> </span><span class=\"n\">kind</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">day</span><span class=\"w\"> </span><span class=\"k\">switch</span><span class=\"w\"> </span><span class=\"p\">{</span>\n<span class=\"w\">    </span><span class=\"mi\">6</span><span class=\"w\"> </span><span class=\"k\">or</span><span class=\"w\"> </span><span class=\"mi\">7</span><span class=\"w\"> </span><span class=\"o\">=&gt;</span><span class=\"w\"> </span><span class=\"s\">\"выходной\"</span><span class=\"p\">,</span>\n<span class=\"w\">    </span><span class=\"o\">&gt;=</span><span class=\"w\"> </span><span class=\"mi\">1</span><span class=\"w\"> </span><span class=\"k\">and</span><span class=\"w\"> </span><span class=\"o\">&lt;=</span><span class=\"w\"> </span><span class=\"mi\">5</span><span class=\"w\"> </span><span class=\"o\">=&gt;</span><span class=\"w\"> </span><span class=\"s\">\"будни\"</span><span class=\"p\">,</span>\n<span class=\"w\">    </span><span class=\"n\">_</span><span class=\"w\"> </span><span class=\"o\">=&gt;</span><span class=\"w\"> </span><span class=\"s\">\"ошибка\"</span>\n<span class=\"p\">};</span>\n</code></pre></div>",
    "order": 2
  },
  {
    "slug": "cikly",
    "category": "Шпаргалки",
    "title": "Циклы",
    "summary": "for, while, foreach и выход из цикла.",
    "bodyHtml": "<p>Для массива из n элементов индексы 0 … n−1, условие обычно <code>i &lt; n</code>. <code>break</code> выходит из текущего цикла, <code>continue</code> переходит к следующей итерации.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"k\">for</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">i</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">;</span><span class=\"w\"> </span><span class=\"n\">i</span><span class=\"w\"> </span><span class=\"o\">&lt;</span><span class=\"w\"> </span><span class=\"n\">n</span><span class=\"p\">;</span><span class=\"w\"> </span><span class=\"n\">i</span><span class=\"o\">++</span><span class=\"p\">)</span><span class=\"w\"> </span><span class=\"p\">{</span><span class=\"w\"> </span><span class=\"cm\">/* ... */</span><span class=\"w\"> </span><span class=\"p\">}</span>\n<span class=\"k\">while</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">&gt;</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">)</span><span class=\"w\"> </span><span class=\"p\">{</span><span class=\"w\"> </span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">/=</span><span class=\"w\"> </span><span class=\"mi\">10</span><span class=\"p\">;</span><span class=\"w\"> </span><span class=\"p\">}</span>\n<span class=\"k\">foreach</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">v</span><span class=\"w\"> </span><span class=\"k\">in</span><span class=\"w\"> </span><span class=\"n\">list</span><span class=\"p\">)</span><span class=\"w\"> </span><span class=\"p\">{</span><span class=\"w\"> </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">v</span><span class=\"p\">);</span><span class=\"w\"> </span><span class=\"p\">}</span>\n</code></pre></div>",
    "order": 3
  },
  {
    "slug": "stroki-korotkaya-pamyatka",
    "category": "Шпаргалки",
    "title": "Строки: короткая памятка",
    "summary": "Length, Substring, IndexOf, Split, интерполяция.",
    "bodyHtml": "<p>Строка неизменяема: методы возвращают новый объект. <code>IndexOf</code> даёт −1, если фрагмент не найден. <code>==</code> сравнивает содержимое.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">string</span><span class=\"w\"> </span><span class=\"n\">s</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"s\">\"один два\"</span><span class=\"p\">;</span>\n<span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">n</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">s</span><span class=\"p\">.</span><span class=\"n\">Length</span><span class=\"p\">;</span>\n<span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">k</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">s</span><span class=\"p\">.</span><span class=\"n\">IndexOf</span><span class=\"p\">(</span><span class=\"sc\">' '</span><span class=\"p\">);</span>\n<span class=\"kt\">string</span><span class=\"w\"> </span><span class=\"n\">left</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">s</span><span class=\"p\">.</span><span class=\"n\">Substring</span><span class=\"p\">(</span><span class=\"mi\">0</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"n\">k</span><span class=\"p\">);</span>\n<span class=\"kt\">string</span><span class=\"p\">[]</span><span class=\"w\"> </span><span class=\"n\">w</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">s</span><span class=\"p\">.</span><span class=\"n\">Split</span><span class=\"p\">(</span><span class=\"sc\">' '</span><span class=\"p\">);</span>\n<span class=\"kt\">string</span><span class=\"w\"> </span><span class=\"n\">t</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"s\">$\"Ответ: {n}\"</span><span class=\"p\">;</span>\n</code></pre></div>",
    "order": 4
  },
  {
    "slug": "linq-korotkaya-pamyatka",
    "category": "Шпаргалки",
    "title": "LINQ: короткая памятка",
    "summary": "Where, Select, OrderBy, агрегаты и ToList.",
    "bodyHtml": "<p>Не забудьте <code>using System.Linq;</code>. <code>Where</code>/<code>Select</code> выполняются отложенно, <code>Count</code>/<code>Sum</code>/<code>ToList</code> — сразу.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">int</span><span class=\"p\">[]</span><span class=\"w\"> </span><span class=\"n\">a</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"p\">{</span><span class=\"w\"> </span><span class=\"mi\">5</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"mi\">1</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"mi\">4</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"mi\">2</span><span class=\"w\"> </span><span class=\"p\">};</span>\n<span class=\"kt\">var</span><span class=\"w\"> </span><span class=\"n\">q</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">a</span><span class=\"p\">.</span><span class=\"n\">Where</span><span class=\"p\">(</span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">=&gt;</span><span class=\"w\"> </span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">%</span><span class=\"w\"> </span><span class=\"mi\">2</span><span class=\"w\"> </span><span class=\"o\">==</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">)</span>\n<span class=\"w\">         </span><span class=\"p\">.</span><span class=\"n\">Select</span><span class=\"p\">(</span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">=&gt;</span><span class=\"w\"> </span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">*</span><span class=\"w\"> </span><span class=\"n\">x</span><span class=\"p\">)</span>\n<span class=\"w\">         </span><span class=\"p\">.</span><span class=\"n\">OrderBy</span><span class=\"p\">(</span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">=&gt;</span><span class=\"w\"> </span><span class=\"n\">x</span><span class=\"p\">)</span>\n<span class=\"w\">         </span><span class=\"p\">.</span><span class=\"n\">ToList</span><span class=\"p\">();</span>\n<span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">s</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">a</span><span class=\"p\">.</span><span class=\"n\">Sum</span><span class=\"p\">();</span>\n</code></pre></div>",
    "order": 5
  },
  {
    "slug": "format-vyvoda-chisel",
    "category": "Шпаргалки",
    "title": "Формат вывода чисел",
    "summary": "Как напечатать число с фиксированным числом знаков и с точкой.",
    "bodyHtml": "<p>В практикуме принята инвариантная культура: десятичный разделитель — точка. Формат <code>F2</code> даёт два знака после точки. Ширину поля можно задать в интерполяции.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">double</span><span class=\"w\"> </span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mf\">3.5</span><span class=\"p\">;</span>\n<span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">x</span><span class=\"p\">.</span><span class=\"n\">ToString</span><span class=\"p\">(</span><span class=\"s\">\"F2\"</span><span class=\"p\">));</span><span class=\"w\">      </span><span class=\"c1\">// 3.50</span>\n<span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"s\">$\"{x:F2}\"</span><span class=\"p\">);</span>\n<span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"s\">$\"{42,5}\"</span><span class=\"p\">);</span><span class=\"w\">             </span><span class=\"c1\">// выравнивание по ширине 5</span>\n</code></pre></div>",
    "order": 6
  },
  {
    "slug": "chtenie-vvoda-v-zadachah",
    "category": "Шпаргалки",
    "title": "Чтение ввода в задачах",
    "summary": "Типичные схемы: два числа в строке, массив, несколько строк.",
    "bodyHtml": "<p>Не печатайте приглашения вроде «Введите n». Читайте ровно то, что описано в условии, и выводите только ответ.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">string</span><span class=\"p\">[]</span><span class=\"w\"> </span><span class=\"n\">p</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">ReadLine</span><span class=\"p\">().</span><span class=\"n\">Split</span><span class=\"p\">();</span>\n<span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">a</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"kt\">int</span><span class=\"p\">.</span><span class=\"n\">Parse</span><span class=\"p\">(</span><span class=\"n\">p</span><span class=\"p\">[</span><span class=\"mi\">0</span><span class=\"p\">]);</span>\n<span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">b</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"kt\">int</span><span class=\"p\">.</span><span class=\"n\">Parse</span><span class=\"p\">(</span><span class=\"n\">p</span><span class=\"p\">[</span><span class=\"mi\">1</span><span class=\"p\">]);</span>\n\n<span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">n</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"kt\">int</span><span class=\"p\">.</span><span class=\"n\">Parse</span><span class=\"p\">(</span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">ReadLine</span><span class=\"p\">());</span>\n<span class=\"kt\">int</span><span class=\"p\">[]</span><span class=\"w\"> </span><span class=\"n\">arr</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">ReadLine</span><span class=\"p\">().</span><span class=\"n\">Split</span><span class=\"p\">().</span><span class=\"n\">Select</span><span class=\"p\">(</span><span class=\"kt\">int</span><span class=\"p\">.</span><span class=\"n\">Parse</span><span class=\"p\">).</span><span class=\"n\">ToArray</span><span class=\"p\">();</span>\n</code></pre></div>",
    "order": 7
  },
  {
    "slug": "using-i-namespace",
    "category": "Ключевые слова",
    "title": "using и namespace",
    "summary": "Подключение пространства имён и объявление своего.",
    "bodyHtml": "<p><code>using System;</code> позволяет писать <code>Console</code> вместо <code>System.Console</code>. Пространство имён группирует типы. В учебном проекте достаточно класса <code>Program</code> без своего namespace.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"k\">using</span><span class=\"w\"> </span><span class=\"nn\">System</span><span class=\"p\">;</span>\n<span class=\"k\">using</span><span class=\"w\"> </span><span class=\"nn\">System.Collections.Generic</span><span class=\"p\">;</span>\n\n<span class=\"k\">namespace</span><span class=\"w\"> </span><span class=\"nn\">Practice</span>\n<span class=\"p\">{</span>\n<span class=\"w\">    </span><span class=\"k\">class</span><span class=\"w\"> </span><span class=\"nc\">Program</span><span class=\"w\"> </span><span class=\"p\">{</span><span class=\"w\"> </span><span class=\"k\">static</span><span class=\"w\"> </span><span class=\"k\">void</span><span class=\"w\"> </span><span class=\"n\">Main</span><span class=\"p\">()</span><span class=\"w\"> </span><span class=\"p\">{}</span><span class=\"w\"> </span><span class=\"p\">}</span>\n<span class=\"p\">}</span>\n</code></pre></div>",
    "order": 8
  },
  {
    "slug": "var-new-this-base",
    "category": "Ключевые слова",
    "title": "var, new, this, base",
    "summary": "Выведение типа, создание объекта, ссылка на текущий экземпляр и на родителя.",
    "bodyHtml": "<p><code>var</code> не отменяет тип: его выводит компилятор из правой части. <code>new</code> создаёт объект или массив. <code>this</code> — текущий объект, <code>base</code> — члены родительского класса.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">var</span><span class=\"w\"> </span><span class=\"n\">list</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"k\">new</span><span class=\"w\"> </span><span class=\"n\">List</span><span class=\"o\">&lt;</span><span class=\"kt\">int</span><span class=\"o\">&gt;</span><span class=\"p\">();</span>\n<span class=\"kt\">var</span><span class=\"w\"> </span><span class=\"n\">student</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"k\">new</span><span class=\"w\"> </span><span class=\"n\">Student</span><span class=\"p\">(</span><span class=\"s\">\"Ира\"</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"mi\">80</span><span class=\"p\">);</span>\n<span class=\"c1\">// в конструкторе наследника:</span>\n<span class=\"c1\">// public Teacher(string name) : base(name) { }</span>\n</code></pre></div>",
    "order": 9
  },
  {
    "slug": "virtual-override-interface",
    "category": "Ключевые слова",
    "title": "virtual, override, interface",
    "summary": "Замена метода в наследнике и договор без реализации.",
    "bodyHtml": "<p>Метод с <code>virtual</code> можно переопределить в наследнике через <code>override</code>. Интерфейс описывает набор членов, класс пишет реализацию и перечисляет интерфейс после двоеточия.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"k\">class</span><span class=\"w\"> </span><span class=\"nc\">Animal</span><span class=\"w\"> </span><span class=\"p\">{</span>\n<span class=\"w\">    </span><span class=\"k\">public</span><span class=\"w\"> </span><span class=\"k\">virtual</span><span class=\"w\"> </span><span class=\"kt\">string</span><span class=\"w\"> </span><span class=\"nf\">Sound</span><span class=\"p\">()</span><span class=\"w\"> </span><span class=\"o\">=&gt;</span><span class=\"w\"> </span><span class=\"s\">\"?\"</span><span class=\"p\">;</span>\n<span class=\"p\">}</span>\n<span class=\"k\">class</span><span class=\"w\"> </span><span class=\"nc\">Dog</span><span class=\"w\"> </span><span class=\"p\">:</span><span class=\"w\"> </span><span class=\"n\">Animal</span><span class=\"w\"> </span><span class=\"p\">{</span>\n<span class=\"w\">    </span><span class=\"k\">public</span><span class=\"w\"> </span><span class=\"k\">override</span><span class=\"w\"> </span><span class=\"kt\">string</span><span class=\"w\"> </span><span class=\"nf\">Sound</span><span class=\"p\">()</span><span class=\"w\"> </span><span class=\"o\">=&gt;</span><span class=\"w\"> </span><span class=\"s\">\"гав\"</span><span class=\"p\">;</span>\n<span class=\"p\">}</span>\n</code></pre></div>",
    "order": 10
  },
  {
    "slug": "get-i-set",
    "category": "Ключевые слова",
    "title": "get и set",
    "summary": "Аксессоры свойства.",
    "bodyHtml": "<p>Свойство выглядит как поле снаружи, но при чтении и записи выполняются блоки <code>get</code> и <code>set</code>. Автосвойство <code>public int Score { get; set; }</code> заводит скрытое поле за вас. Сеттер можно сделать <code>private</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"k\">public</span><span class=\"w\"> </span><span class=\"kt\">string</span><span class=\"w\"> </span><span class=\"n\">Name</span><span class=\"w\"> </span><span class=\"p\">{</span><span class=\"w\"> </span><span class=\"k\">get</span><span class=\"p\">;</span><span class=\"w\"> </span><span class=\"k\">set</span><span class=\"p\">;</span><span class=\"w\"> </span><span class=\"p\">}</span>\n<span class=\"k\">public</span><span class=\"w\"> </span><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">Score</span><span class=\"w\"> </span><span class=\"p\">{</span><span class=\"w\"> </span><span class=\"k\">get</span><span class=\"p\">;</span><span class=\"w\"> </span><span class=\"k\">private</span><span class=\"w\"> </span><span class=\"k\">set</span><span class=\"p\">;</span><span class=\"w\"> </span><span class=\"p\">}</span>\n</code></pre></div>",
    "order": 11
  },
  {
    "slug": "try-catch-throw-finally",
    "category": "Ключевые слова",
    "title": "try, catch, throw, finally",
    "summary": "Ключевые слова обработки исключений.",
    "bodyHtml": "<p><code>try</code> отмечает опасный участок, <code>catch</code> перехватывает указанный тип, <code>throw</code> выбрасывает исключение, <code>finally</code> выполняется всегда при выходе из <code>try</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"k\">try</span><span class=\"w\"> </span><span class=\"p\">{</span>\n<span class=\"w\">    </span><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">n</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"kt\">int</span><span class=\"p\">.</span><span class=\"n\">Parse</span><span class=\"p\">(</span><span class=\"n\">line</span><span class=\"p\">);</span>\n<span class=\"p\">}</span><span class=\"w\"> </span><span class=\"k\">catch</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"n\">FormatException</span><span class=\"p\">)</span><span class=\"w\"> </span><span class=\"p\">{</span>\n<span class=\"w\">    </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"s\">\"не число\"</span><span class=\"p\">);</span>\n<span class=\"p\">}</span>\n</code></pre></div>",
    "order": 12
  },
  {
    "slug": "async-i-await",
    "category": "Ключевые слова",
    "title": "async и await",
    "summary": "Метки асинхронного метода и точки ожидания.",
    "bodyHtml": "<p>Метод с <code>async</code> обычно возвращает <code>Task</code> или <code>Task&lt;T&gt;</code>. <code>await</code> приостанавливает метод, пока задача не завершится, не блокируя поток впустую. В <code>Main</code> допустимо <code>static async Task Main()</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"k\">static</span><span class=\"w\"> </span><span class=\"k\">async</span><span class=\"w\"> </span><span class=\"n\">Task</span><span class=\"w\"> </span><span class=\"nf\">Example</span><span class=\"p\">()</span><span class=\"w\"> </span><span class=\"p\">{</span>\n<span class=\"w\">    </span><span class=\"k\">await</span><span class=\"w\"> </span><span class=\"n\">Task</span><span class=\"p\">.</span><span class=\"n\">Delay</span><span class=\"p\">(</span><span class=\"mi\">100</span><span class=\"p\">);</span>\n<span class=\"w\">    </span><span class=\"kt\">string</span><span class=\"w\"> </span><span class=\"n\">text</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"k\">await</span><span class=\"w\"> </span><span class=\"n\">File</span><span class=\"p\">.</span><span class=\"n\">ReadAllTextAsync</span><span class=\"p\">(</span><span class=\"s\">\"a.txt\"</span><span class=\"p\">);</span>\n<span class=\"p\">}</span>\n</code></pre></div>",
    "order": 13
  },
  {
    "slug": "arifmetika-i-ostatok",
    "category": "Операторы",
    "title": "Арифметика и остаток",
    "summary": "+, -, *, /, % и знак числа.",
    "bodyHtml": "<p>Для целых <code>/</code> — деление нацело, <code>%</code> — остаток. У отрицательных чисел остаток сохраняет знак делимого: <code>-10 % 3</code> равно <code>-1</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">a</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mi\">10</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"n\">b</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mi\">3</span><span class=\"p\">;</span>\n<span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">a</span><span class=\"w\"> </span><span class=\"o\">/</span><span class=\"w\"> </span><span class=\"n\">b</span><span class=\"p\">);</span><span class=\"w\">  </span><span class=\"c1\">// 3</span>\n<span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">a</span><span class=\"w\"> </span><span class=\"o\">%</span><span class=\"w\"> </span><span class=\"n\">b</span><span class=\"p\">);</span><span class=\"w\">  </span><span class=\"c1\">// 1</span>\n</code></pre></div>",
    "order": 14
  },
  {
    "slug": "sravnenie-i-logika",
    "category": "Операторы",
    "title": "Сравнение и логика",
    "summary": "==, !=, &&, ||, ! и сокращённое вычисление.",
    "bodyHtml": "<p><code>&amp;&amp;</code> и <code>||</code> не считают правую часть, если результат уже ясен. Этим пользуются в проверках вида <code>line != null &amp;&amp; line.Length &gt; 0</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"k\">if</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"n\">n</span><span class=\"w\"> </span><span class=\"o\">&gt;=</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"w\"> </span><span class=\"o\">&amp;&amp;</span><span class=\"w\"> </span><span class=\"n\">n</span><span class=\"w\"> </span><span class=\"o\">&lt;</span><span class=\"w\"> </span><span class=\"n\">a</span><span class=\"p\">.</span><span class=\"n\">Length</span><span class=\"p\">)</span>\n<span class=\"w\">    </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">a</span><span class=\"p\">[</span><span class=\"n\">n</span><span class=\"p\">]);</span>\n</code></pre></div>",
    "order": 15
  },
  {
    "slug": "null-uslovnyi-i-ternarnyi",
    "category": "Операторы",
    "title": "??, ?. и ?:",
    "summary": "Значение по умолчанию, условный доступ и тернарный выбор.",
    "bodyHtml": "<p><code>??</code> подставляет правое значение, если левое — <code>null</code>. <code>?.</code> вызывает член только у ненулевой ссылки. <code>?:</code> выбирает одно из двух выражений по условию.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">string</span><span class=\"w\"> </span><span class=\"n\">s</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">ReadLine</span><span class=\"p\">()</span><span class=\"w\"> </span><span class=\"o\">??</span><span class=\"w\"> </span><span class=\"s\">\"\"</span><span class=\"p\">;</span>\n<span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">len</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">s</span><span class=\"o\">?.</span><span class=\"n\">Length</span><span class=\"w\"> </span><span class=\"o\">??</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">;</span>\n<span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">max</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">a</span><span class=\"w\"> </span><span class=\"o\">&gt;</span><span class=\"w\"> </span><span class=\"n\">b</span><span class=\"w\"> </span><span class=\"o\">?</span><span class=\"w\"> </span><span class=\"n\">a</span><span class=\"w\"> </span><span class=\"p\">:</span><span class=\"w\"> </span><span class=\"n\">b</span><span class=\"p\">;</span>\n</code></pre></div>",
    "order": 16
  },
  {
    "slug": "lyambda-vyrazheniya",
    "category": "Операторы",
    "title": "=> и лямбда-выражения",
    "summary": "Короткое тело метода и безымянные функции для LINQ.",
    "bodyHtml": "<p>Стрелка в методе означает «вернуть выражение». В LINQ лямбда <code>x =&gt; x &gt; 0</code> — это условие или преобразование.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"k\">static</span><span class=\"w\"> </span><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"nf\">Sq</span><span class=\"p\">(</span><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">x</span><span class=\"p\">)</span><span class=\"w\"> </span><span class=\"o\">=&gt;</span><span class=\"w\"> </span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">*</span><span class=\"w\"> </span><span class=\"n\">x</span><span class=\"p\">;</span>\n<span class=\"kt\">var</span><span class=\"w\"> </span><span class=\"n\">pos</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">list</span><span class=\"p\">.</span><span class=\"n\">Where</span><span class=\"p\">(</span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">=&gt;</span><span class=\"w\"> </span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">&gt;</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">);</span>\n</code></pre></div>",
    "order": 17
  },
  {
    "slug": "is-i-as",
    "category": "Операторы",
    "title": "is и as",
    "summary": "Проверка типа и безопасное приведение.",
    "bodyHtml": "<p><code>is</code> проверяет, что объект имеет указанный тип (есть и шаблон <code>if (p is Teacher t)</code>). <code>as</code> пытается привести ссылку и даёт <code>null</code>, если тип не подходит, без исключения.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"k\">if</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"n\">person</span><span class=\"w\"> </span><span class=\"k\">is</span><span class=\"w\"> </span><span class=\"n\">Teacher</span><span class=\"w\"> </span><span class=\"n\">t</span><span class=\"p\">)</span>\n<span class=\"w\">    </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">t</span><span class=\"p\">.</span><span class=\"n\">Subject</span><span class=\"p\">);</span>\n<span class=\"n\">Teacher</span><span class=\"w\"> </span><span class=\"n\">t2</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">person</span><span class=\"w\"> </span><span class=\"k\">as</span><span class=\"w\"> </span><span class=\"n\">Teacher</span><span class=\"p\">;</span>\n</code></pre></div>",
    "order": 18
  },
  {
    "slug": "string",
    "category": "Стандартная библиотека",
    "title": "String",
    "summary": "Основные методы работы со строкой.",
    "bodyHtml": "<p>Полезные члены: <code>Length</code>, индекс <code>[i]</code>, <code>Contains</code>, <code>IndexOf</code>, <code>Substring</code>, <code>Replace</code>, <code>Split</code>, <code>Trim</code>, <code>ToLower</code>/<code>ToUpper</code>, <code>StartsWith</code>/<code>EndsWith</code>, статические <code>string.Join</code>, <code>string.IsNullOrEmpty</code>, <code>string.IsNullOrWhiteSpace</code>, <code>string.Equals</code> с указанием сравнения.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">string</span><span class=\"w\"> </span><span class=\"n\">s</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"s\">\"  А,Б  \"</span><span class=\"p\">.</span><span class=\"n\">Trim</span><span class=\"p\">();</span>\n<span class=\"kt\">string</span><span class=\"p\">[]</span><span class=\"w\"> </span><span class=\"n\">p</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">s</span><span class=\"p\">.</span><span class=\"n\">Split</span><span class=\"p\">(</span><span class=\"sc\">','</span><span class=\"p\">);</span>\n<span class=\"kt\">string</span><span class=\"w\"> </span><span class=\"n\">t</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"kt\">string</span><span class=\"p\">.</span><span class=\"n\">Join</span><span class=\"p\">(</span><span class=\"s\">\";\"</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"n\">p</span><span class=\"p\">);</span>\n<span class=\"kt\">bool</span><span class=\"w\"> </span><span class=\"n\">same</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"kt\">string</span><span class=\"p\">.</span><span class=\"n\">Equals</span><span class=\"p\">(</span><span class=\"n\">t</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"s\">\"А;Б\"</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"n\">StringComparison</span><span class=\"p\">.</span><span class=\"n\">Ordinal</span><span class=\"p\">);</span>\n</code></pre></div>",
    "order": 19
  },
  {
    "slug": "stringbuilder",
    "category": "Стандартная библиотека",
    "title": "StringBuilder",
    "summary": "Накопление текста без лишних копий.",
    "bodyHtml": "<p>Класс <code>System.Text.StringBuilder</code> удобен, когда строка собирается в цикле. Методы <code>Append</code>, <code>AppendLine</code>, в конце — <code>ToString()</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">var</span><span class=\"w\"> </span><span class=\"n\">sb</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"k\">new</span><span class=\"w\"> </span><span class=\"n\">StringBuilder</span><span class=\"p\">();</span>\n<span class=\"k\">for</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">i</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">;</span><span class=\"w\"> </span><span class=\"n\">i</span><span class=\"w\"> </span><span class=\"o\">&lt;</span><span class=\"w\"> </span><span class=\"n\">n</span><span class=\"p\">;</span><span class=\"w\"> </span><span class=\"n\">i</span><span class=\"o\">++</span><span class=\"p\">)</span><span class=\"w\"> </span><span class=\"p\">{</span>\n<span class=\"w\">    </span><span class=\"k\">if</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"n\">i</span><span class=\"w\"> </span><span class=\"o\">&gt;</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">)</span><span class=\"w\"> </span><span class=\"n\">sb</span><span class=\"p\">.</span><span class=\"n\">Append</span><span class=\"p\">(</span><span class=\"sc\">' '</span><span class=\"p\">);</span>\n<span class=\"w\">    </span><span class=\"n\">sb</span><span class=\"p\">.</span><span class=\"n\">Append</span><span class=\"p\">(</span><span class=\"n\">a</span><span class=\"p\">[</span><span class=\"n\">i</span><span class=\"p\">]);</span>\n<span class=\"p\">}</span>\n<span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">sb</span><span class=\"p\">.</span><span class=\"n\">ToString</span><span class=\"p\">());</span>\n</code></pre></div>",
    "order": 20
  },
  {
    "slug": "list-t",
    "category": "Стандартная библиотека",
    "title": "List<T>",
    "summary": "Динамический список: добавление, удаление, поиск.",
    "bodyHtml": "<p><code>Count</code> — число элементов, индекс как у массива. <code>Add</code>, <code>Insert</code>, <code>Remove</code>, <code>RemoveAt</code>, <code>Clear</code>, <code>Contains</code>, <code>IndexOf</code>, <code>Sort</code>, <code>ToArray</code>. Подключается <code>using System.Collections.Generic</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">var</span><span class=\"w\"> </span><span class=\"n\">list</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"k\">new</span><span class=\"w\"> </span><span class=\"n\">List</span><span class=\"o\">&lt;</span><span class=\"kt\">int</span><span class=\"o\">&gt;</span><span class=\"w\"> </span><span class=\"p\">{</span><span class=\"w\"> </span><span class=\"mi\">3</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"mi\">1</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"mi\">2</span><span class=\"w\"> </span><span class=\"p\">};</span>\n<span class=\"n\">list</span><span class=\"p\">.</span><span class=\"n\">Add</span><span class=\"p\">(</span><span class=\"mi\">4</span><span class=\"p\">);</span>\n<span class=\"n\">list</span><span class=\"p\">.</span><span class=\"n\">Sort</span><span class=\"p\">();</span>\n<span class=\"kt\">bool</span><span class=\"w\"> </span><span class=\"n\">has</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">list</span><span class=\"p\">.</span><span class=\"n\">Contains</span><span class=\"p\">(</span><span class=\"mi\">1</span><span class=\"p\">);</span>\n</code></pre></div>",
    "order": 21
  },
  {
    "slug": "dictionary-tkey-tvalue",
    "category": "Стандартная библиотека",
    "title": "Dictionary<TKey, TValue>",
    "summary": "Словарь: быстрый доступ по ключу.",
    "bodyHtml": "<p>Ключи уникальны. Чтение несуществующего ключа через <code>[]</code> даёт исключение, поэтому используют <code>ContainsKey</code> или <code>TryGetValue</code>. Перебор — <code>foreach (var pair in dict)</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">var</span><span class=\"w\"> </span><span class=\"n\">d</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"k\">new</span><span class=\"w\"> </span><span class=\"n\">Dictionary</span><span class=\"o\">&lt;</span><span class=\"kt\">string</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"kt\">int</span><span class=\"o\">&gt;</span><span class=\"p\">();</span>\n<span class=\"n\">d</span><span class=\"p\">[</span><span class=\"s\">\"я\"</span><span class=\"p\">]</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mi\">1</span><span class=\"p\">;</span>\n<span class=\"k\">if</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"n\">d</span><span class=\"p\">.</span><span class=\"n\">TryGetValue</span><span class=\"p\">(</span><span class=\"s\">\"я\"</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"k\">out</span><span class=\"w\"> </span><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">c</span><span class=\"p\">))</span>\n<span class=\"w\">    </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">c</span><span class=\"p\">);</span>\n</code></pre></div>",
    "order": 22
  },
  {
    "slug": "hashset-queue-stack",
    "category": "Стандартная библиотека",
    "title": "HashSet, Queue, Stack",
    "summary": "Множество, очередь и стек.",
    "bodyHtml": "<p><code>HashSet&lt;T&gt;</code> хранит уникальные значения и быстро отвечает на <code>Contains</code>. <code>Queue&lt;T&gt;</code>: <code>Enqueue</code>/<code>Dequeue</code>. <code>Stack&lt;T&gt;</code>: <code>Push</code>/<code>Pop</code>. У всех есть <code>Peek</code> и <code>Count</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">var</span><span class=\"w\"> </span><span class=\"k\">set</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"k\">new</span><span class=\"w\"> </span><span class=\"n\">HashSet</span><span class=\"o\">&lt;</span><span class=\"kt\">int</span><span class=\"o\">&gt;</span><span class=\"w\"> </span><span class=\"p\">{</span><span class=\"w\"> </span><span class=\"mi\">1</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"mi\">2</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"mi\">2</span><span class=\"w\"> </span><span class=\"p\">};</span>\n<span class=\"kt\">var</span><span class=\"w\"> </span><span class=\"n\">q</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"k\">new</span><span class=\"w\"> </span><span class=\"n\">Queue</span><span class=\"o\">&lt;</span><span class=\"kt\">int</span><span class=\"o\">&gt;</span><span class=\"p\">();</span><span class=\"w\"> </span><span class=\"n\">q</span><span class=\"p\">.</span><span class=\"n\">Enqueue</span><span class=\"p\">(</span><span class=\"mi\">1</span><span class=\"p\">);</span><span class=\"w\"> </span><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">q</span><span class=\"p\">.</span><span class=\"n\">Dequeue</span><span class=\"p\">();</span>\n<span class=\"kt\">var</span><span class=\"w\"> </span><span class=\"n\">st</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"k\">new</span><span class=\"w\"> </span><span class=\"n\">Stack</span><span class=\"o\">&lt;</span><span class=\"kt\">char</span><span class=\"o\">&gt;</span><span class=\"p\">();</span><span class=\"w\"> </span><span class=\"n\">st</span><span class=\"p\">.</span><span class=\"n\">Push</span><span class=\"p\">(</span><span class=\"sc\">'('</span><span class=\"p\">);</span><span class=\"w\"> </span><span class=\"kt\">char</span><span class=\"w\"> </span><span class=\"n\">c</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">st</span><span class=\"p\">.</span><span class=\"n\">Pop</span><span class=\"p\">();</span>\n</code></pre></div>",
    "order": 23
  },
  {
    "slug": "math",
    "category": "Стандартная библиотека",
    "title": "Math",
    "summary": "Математические функции и константы.",
    "bodyHtml": "<p><code>Math.Abs</code>, <code>Math.Max</code>, <code>Math.Min</code>, <code>Math.Sqrt</code>, <code>Math.Pow</code>, <code>Math.Floor</code>, <code>Math.Ceiling</code>, <code>Math.Round</code>, <code>Math.PI</code>, <code>Math.E</code>. <code>Pow</code> возвращает <code>double</code>. Для целой степени небольших чисел чаще надёжнее цикл, чтобы не упереться в погрешность.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">m</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">Math</span><span class=\"p\">.</span><span class=\"n\">Max</span><span class=\"p\">(</span><span class=\"n\">a</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"n\">b</span><span class=\"p\">);</span>\n<span class=\"kt\">double</span><span class=\"w\"> </span><span class=\"n\">h</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">Math</span><span class=\"p\">.</span><span class=\"n\">Sqrt</span><span class=\"p\">(</span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">*</span><span class=\"w\"> </span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">+</span><span class=\"w\"> </span><span class=\"n\">y</span><span class=\"w\"> </span><span class=\"o\">*</span><span class=\"w\"> </span><span class=\"n\">y</span><span class=\"p\">);</span>\n<span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">r</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"kt\">int</span><span class=\"p\">)</span><span class=\"n\">Math</span><span class=\"p\">.</span><span class=\"n\">Round</span><span class=\"p\">(</span><span class=\"mf\">3.6</span><span class=\"p\">);</span><span class=\"w\">  </span><span class=\"c1\">// 4</span>\n</code></pre></div>",
    "order": 24
  },
  {
    "slug": "datetime",
    "category": "Стандартная библиотека",
    "title": "DateTime",
    "summary": "Дата и время.",
    "bodyHtml": "<p><code>DateTime.Now</code> — текущие локальные дата и время, <code>DateTime.UtcNow</code> — UTC, <code>DateTime.Today</code> — сегодняшняя дата с временем 00:00. Разница двух дат даёт <code>TimeSpan</code> (<code>TotalDays</code>, <code>TotalHours</code>). Разбор строки: <code>DateTime.Parse</code> или <code>TryParse</code>. Формат: <code>dt.ToString(\"yyyy-MM-dd\")</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"n\">DateTime</span><span class=\"w\"> </span><span class=\"n\">d</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"k\">new</span><span class=\"w\"> </span><span class=\"n\">DateTime</span><span class=\"p\">(</span><span class=\"mi\">2026</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"mi\">12</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"mi\">1</span><span class=\"p\">);</span>\n<span class=\"n\">TimeSpan</span><span class=\"w\"> </span><span class=\"n\">age</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">DateTime</span><span class=\"p\">.</span><span class=\"n\">Today</span><span class=\"w\"> </span><span class=\"o\">-</span><span class=\"w\"> </span><span class=\"n\">d</span><span class=\"p\">;</span>\n<span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">d</span><span class=\"p\">.</span><span class=\"n\">ToString</span><span class=\"p\">(</span><span class=\"s\">\"yyyy-MM-dd\"</span><span class=\"p\">));</span>\n</code></pre></div>",
    "order": 25
  },
  {
    "slug": "file-i-path",
    "category": "Стандартная библиотека",
    "title": "File и Path",
    "summary": "Чтение и запись текстовых файлов, сборка пути.",
    "bodyHtml": "<p><code>File.ReadAllText</code>, <code>ReadAllLines</code>, <code>WriteAllText</code>, <code>WriteAllLines</code>, <code>AppendAllText</code>, <code>Exists</code>. Пути собирайте через <code>Path.Combine</code>. Закрытие потока удобно делать через <code>using</code> и <code>StreamReader</code>/<code>StreamWriter</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">string</span><span class=\"w\"> </span><span class=\"n\">path</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">Path</span><span class=\"p\">.</span><span class=\"n\">Combine</span><span class=\"p\">(</span><span class=\"s\">\"data\"</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"s\">\"in.txt\"</span><span class=\"p\">);</span>\n<span class=\"k\">if</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"n\">File</span><span class=\"p\">.</span><span class=\"n\">Exists</span><span class=\"p\">(</span><span class=\"n\">path</span><span class=\"p\">))</span><span class=\"w\"> </span><span class=\"p\">{</span>\n<span class=\"w\">    </span><span class=\"kt\">string</span><span class=\"p\">[]</span><span class=\"w\"> </span><span class=\"n\">lines</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">File</span><span class=\"p\">.</span><span class=\"n\">ReadAllLines</span><span class=\"p\">(</span><span class=\"n\">path</span><span class=\"p\">);</span>\n<span class=\"w\">    </span><span class=\"n\">File</span><span class=\"p\">.</span><span class=\"n\">WriteAllText</span><span class=\"p\">(</span><span class=\"s\">\"out.txt\"</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"n\">lines</span><span class=\"p\">.</span><span class=\"n\">Length</span><span class=\"p\">.</span><span class=\"n\">ToString</span><span class=\"p\">());</span>\n<span class=\"p\">}</span>\n</code></pre></div>",
    "order": 26
  },
  {
    "slug": "console-i-convert",
    "category": "Стандартная библиотека",
    "title": "Console и Convert",
    "summary": "Ввод-вывод и преобразования.",
    "bodyHtml": "<p><code>Console.ReadLine</code>, <code>Write</code>, <code>WriteLine</code>. <code>Convert.ToInt32</code> округляет вещественное к ближайшему, а <code>(int)x</code> отбрасывает дробную часть. Из строки надёжнее <code>int.Parse</code> / <code>int.TryParse</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">string</span><span class=\"w\"> </span><span class=\"n\">line</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">ReadLine</span><span class=\"p\">();</span>\n<span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">n</span><span class=\"p\">;</span>\n<span class=\"k\">if</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"kt\">int</span><span class=\"p\">.</span><span class=\"n\">TryParse</span><span class=\"p\">(</span><span class=\"n\">line</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"k\">out</span><span class=\"w\"> </span><span class=\"n\">n</span><span class=\"p\">))</span>\n<span class=\"w\">    </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">n</span><span class=\"p\">);</span>\n</code></pre></div>",
    "order": 27
  },
  {
    "slug": "linq-where-i-select",
    "category": "Стандартная библиотека",
    "title": "LINQ: Where и Select",
    "summary": "Отбор и преобразование элементов.",
    "bodyHtml": "<p><code>Where</code> оставляет элементы, для которых условие истинно. <code>Select</code> строит новую последовательность. Результат часто материализуют <code>ToList()</code> или <code>ToArray()</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">var</span><span class=\"w\"> </span><span class=\"n\">names</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">students</span>\n<span class=\"w\">    </span><span class=\"p\">.</span><span class=\"n\">Where</span><span class=\"p\">(</span><span class=\"n\">s</span><span class=\"w\"> </span><span class=\"o\">=&gt;</span><span class=\"w\"> </span><span class=\"n\">s</span><span class=\"p\">.</span><span class=\"n\">Score</span><span class=\"w\"> </span><span class=\"o\">&gt;=</span><span class=\"w\"> </span><span class=\"mi\">60</span><span class=\"p\">)</span>\n<span class=\"w\">    </span><span class=\"p\">.</span><span class=\"n\">Select</span><span class=\"p\">(</span><span class=\"n\">s</span><span class=\"w\"> </span><span class=\"o\">=&gt;</span><span class=\"w\"> </span><span class=\"n\">s</span><span class=\"p\">.</span><span class=\"n\">Name</span><span class=\"p\">)</span>\n<span class=\"w\">    </span><span class=\"p\">.</span><span class=\"n\">ToList</span><span class=\"p\">();</span>\n</code></pre></div>",
    "order": 28
  },
  {
    "slug": "linq-sortirovka-i-agregaty",
    "category": "Стандартная библиотека",
    "title": "LINQ: сортировка и агрегаты",
    "summary": "OrderBy, ThenBy, Sum, Average, Min, Max, Count, Any.",
    "bodyHtml": "<p>После <code>OrderBy</code> дополнительный ключ добавляют через <code>ThenBy</code>. <code>First</code> бросает исключение на пустой последовательности, <code>FirstOrDefault</code> возвращает значение по умолчанию.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">var</span><span class=\"w\"> </span><span class=\"n\">top</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">list</span><span class=\"p\">.</span><span class=\"n\">OrderByDescending</span><span class=\"p\">(</span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">=&gt;</span><span class=\"w\"> </span><span class=\"n\">x</span><span class=\"p\">).</span><span class=\"n\">First</span><span class=\"p\">();</span>\n<span class=\"kt\">bool</span><span class=\"w\"> </span><span class=\"n\">has</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">list</span><span class=\"p\">.</span><span class=\"n\">Any</span><span class=\"p\">(</span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">=&gt;</span><span class=\"w\"> </span><span class=\"n\">x</span><span class=\"w\"> </span><span class=\"o\">&lt;</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">);</span>\n<span class=\"kt\">double</span><span class=\"w\"> </span><span class=\"n\">avg</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">list</span><span class=\"p\">.</span><span class=\"n\">Average</span><span class=\"p\">();</span>\n</code></pre></div>",
    "order": 29
  },
  {
    "slug": "linq-groupby-i-distinct",
    "category": "Стандартная библиотека",
    "title": "LINQ: GroupBy и Distinct",
    "summary": "Группировка и уникальные значения.",
    "bodyHtml": "<p><code>GroupBy</code> даёт группы с ключом <code>Key</code> и элементами внутри. <code>Distinct</code> оставляет уникальные значения. Для своего класса равенство нужно определить отдельно, для чисел и строк достаточно стандартного.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"k\">foreach</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"kt\">var</span><span class=\"w\"> </span><span class=\"n\">g</span><span class=\"w\"> </span><span class=\"k\">in</span><span class=\"w\"> </span><span class=\"n\">list</span><span class=\"p\">.</span><span class=\"n\">GroupBy</span><span class=\"p\">(</span><span class=\"n\">s</span><span class=\"w\"> </span><span class=\"o\">=&gt;</span><span class=\"w\"> </span><span class=\"n\">s</span><span class=\"p\">.</span><span class=\"n\">Score</span><span class=\"p\">))</span>\n<span class=\"w\">    </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">g</span><span class=\"p\">.</span><span class=\"n\">Key</span><span class=\"w\"> </span><span class=\"o\">+</span><span class=\"w\"> </span><span class=\"s\">\" \"</span><span class=\"w\"> </span><span class=\"o\">+</span><span class=\"w\"> </span><span class=\"n\">g</span><span class=\"p\">.</span><span class=\"n\">Count</span><span class=\"p\">());</span>\n<span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">uniq</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">list</span><span class=\"p\">.</span><span class=\"n\">Distinct</span><span class=\"p\">().</span><span class=\"n\">Count</span><span class=\"p\">();</span>\n</code></pre></div>",
    "order": 30
  },
  {
    "slug": "propuschena-tochka-s-zapyatoi-ili-skobka",
    "category": "Типичные ошибки",
    "title": "Пропущена точка с запятой или скобка",
    "summary": "Ошибка компиляции CS1002 и похожие сообщения.",
    "bodyHtml": "<p>Каждый оператор в C# заканчивается точкой с запятой. Сообщение компилятора указывает файл и строку — смотрите первую ошибку: последующие часто «наведены» первой. Непарная <code>{</code> или <code>(</code> тоже даёт длинный список жалоб ниже по тексту.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">n</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mi\">5</span><span class=\"p\">;</span><span class=\"w\">          </span><span class=\"c1\">// нужна точка с запятой</span>\n<span class=\"k\">if</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"n\">n</span><span class=\"w\"> </span><span class=\"o\">&gt;</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">)</span><span class=\"w\"> </span><span class=\"p\">{</span>\n<span class=\"w\">    </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">n</span><span class=\"p\">);</span>\n<span class=\"p\">}</span>\n</code></pre></div>",
    "order": 31
  },
  {
    "slug": "ispolzovanie-peremennoi-do-prisvaivaniya",
    "category": "Типичные ошибки",
    "title": "Использование переменной до присваивания",
    "summary": "Компилятор не позволяет читать локальную переменную без значения.",
    "bodyHtml": "<p>Объявление <code>int n;</code> не даёт значения. Перед чтением переменной все ветки должны ей что-то присвоить. Проще сразу писать <code>int n = 0;</code> или присваивать в каждой ветке <code>if</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">n</span><span class=\"p\">;</span>\n<span class=\"k\">if</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"n\">ok</span><span class=\"p\">)</span><span class=\"w\"> </span><span class=\"n\">n</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mi\">1</span><span class=\"p\">;</span>\n<span class=\"k\">else</span><span class=\"w\"> </span><span class=\"n\">n</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">;</span>\n<span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">n</span><span class=\"p\">);</span>\n</code></pre></div>",
    "order": 32
  },
  {
    "slug": "vyhod-za-granicu-massiva-ili-stroki",
    "category": "Типичные ошибки",
    "title": "Выход за границу массива или строки",
    "summary": "IndexOutOfRangeException и промах на единицу.",
    "bodyHtml": "<p>Индексы идут от 0 до <code>Length - 1</code>. Условие <code>i &lt;= a.Length</code> при обращении к <code>a[i]</code> падает на последней итерации. Перед <code>Substring</code> проверяйте, что индекс и длина укладываются в строку.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"k\">for</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">i</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">;</span><span class=\"w\"> </span><span class=\"n\">i</span><span class=\"w\"> </span><span class=\"o\">&lt;</span><span class=\"w\"> </span><span class=\"n\">a</span><span class=\"p\">.</span><span class=\"n\">Length</span><span class=\"p\">;</span><span class=\"w\"> </span><span class=\"n\">i</span><span class=\"o\">++</span><span class=\"p\">)</span>\n<span class=\"w\">    </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">a</span><span class=\"p\">[</span><span class=\"n\">i</span><span class=\"p\">]);</span>\n<span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">last</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">a</span><span class=\"p\">[</span><span class=\"n\">a</span><span class=\"p\">.</span><span class=\"n\">Length</span><span class=\"w\"> </span><span class=\"o\">-</span><span class=\"w\"> </span><span class=\"mi\">1</span><span class=\"p\">];</span>\n</code></pre></div>",
    "order": 33
  },
  {
    "slug": "nullreferenceexception",
    "category": "Типичные ошибки",
    "title": "NullReferenceException",
    "summary": "Вызов члена у ссылки, которая равна null.",
    "bodyHtml": "<p>Частые причины: <code>ReadLine()</code> вернул <code>null</code> в конце ввода; поле класса не инициализировали; метод поиска ничего не нашёл. Проверяйте ссылку до обращения, для строк удобны <code>?? \"\"</code> и <code>string.IsNullOrEmpty</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">string</span><span class=\"w\"> </span><span class=\"n\">s</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">ReadLine</span><span class=\"p\">()</span><span class=\"w\"> </span><span class=\"o\">??</span><span class=\"w\"> </span><span class=\"s\">\"\"</span><span class=\"p\">;</span>\n<span class=\"k\">if</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"n\">person</span><span class=\"w\"> </span><span class=\"o\">!=</span><span class=\"w\"> </span><span class=\"k\">null</span><span class=\"p\">)</span>\n<span class=\"w\">    </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">person</span><span class=\"p\">.</span><span class=\"n\">Name</span><span class=\"p\">);</span>\n</code></pre></div>",
    "order": 34
  },
  {
    "slug": "formatexception-pri-razbore-chisla",
    "category": "Типичные ошибки",
    "title": "FormatException при разборе числа",
    "summary": "Parse не смог превратить строку в число.",
    "bodyHtml": "<p><code>int.Parse(\" 12\")</code> обычно проходит (пробелы по краям допустимы), а <code>int.Parse(\"12кг\")</code> и пустая строка — нет. Если вход может быть некорректным, используйте <code>TryParse</code>. В задачах практикума десятичная точка, не запятая.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"k\">if</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"kt\">int</span><span class=\"p\">.</span><span class=\"n\">TryParse</span><span class=\"p\">(</span><span class=\"n\">line</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"k\">out</span><span class=\"w\"> </span><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">n</span><span class=\"p\">))</span>\n<span class=\"w\">    </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"n\">n</span><span class=\"p\">);</span>\n<span class=\"k\">else</span>\n<span class=\"w\">    </span><span class=\"n\">Console</span><span class=\"p\">.</span><span class=\"n\">WriteLine</span><span class=\"p\">(</span><span class=\"s\">\"не число\"</span><span class=\"p\">);</span>\n</code></pre></div>",
    "order": 35
  },
  {
    "slug": "celoe-delenie-vmesto-veschestvennogo",
    "category": "Типичные ошибки",
    "title": "Целое деление вместо вещественного",
    "summary": "1/2 даёт 0, если оба операнда int.",
    "bodyHtml": "<p>Тип деления определяется типами операндов, а не переменной, в которую пишут результат. Нужна явная дробь: <code>(double)a / b</code> или <code>a / 2.0</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">a</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mi\">1</span><span class=\"p\">,</span><span class=\"w\"> </span><span class=\"n\">b</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mi\">2</span><span class=\"p\">;</span>\n<span class=\"kt\">double</span><span class=\"w\"> </span><span class=\"n\">wrong</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">a</span><span class=\"w\"> </span><span class=\"o\">/</span><span class=\"w\"> </span><span class=\"n\">b</span><span class=\"p\">;</span><span class=\"w\">           </span><span class=\"c1\">// 0</span>\n<span class=\"kt\">double</span><span class=\"w\"> </span><span class=\"n\">right</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"kt\">double</span><span class=\"p\">)</span><span class=\"n\">a</span><span class=\"w\"> </span><span class=\"o\">/</span><span class=\"w\"> </span><span class=\"n\">b</span><span class=\"p\">;</span><span class=\"w\">   </span><span class=\"c1\">// 0.5</span>\n</code></pre></div>",
    "order": 36
  },
  {
    "slug": "izmenenie-spiska-vo-vremya-foreach",
    "category": "Типичные ошибки",
    "title": "Изменение списка во время foreach",
    "summary": "InvalidOperationException при добавлении или удалении в переборе.",
    "bodyHtml": "<p><code>foreach</code> не допускает изменение перебираемой коллекции. Соберите то, что нужно удалить, во временный список и удалите после цикла, либо идите индексом с конца через <code>for</code>.</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"k\">for</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"kt\">int</span><span class=\"w\"> </span><span class=\"n\">i</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">list</span><span class=\"p\">.</span><span class=\"n\">Count</span><span class=\"w\"> </span><span class=\"o\">-</span><span class=\"w\"> </span><span class=\"mi\">1</span><span class=\"p\">;</span><span class=\"w\"> </span><span class=\"n\">i</span><span class=\"w\"> </span><span class=\"o\">&gt;=</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">;</span><span class=\"w\"> </span><span class=\"n\">i</span><span class=\"o\">--</span><span class=\"p\">)</span><span class=\"w\"> </span><span class=\"p\">{</span>\n<span class=\"w\">    </span><span class=\"k\">if</span><span class=\"w\"> </span><span class=\"p\">(</span><span class=\"n\">list</span><span class=\"p\">[</span><span class=\"n\">i</span><span class=\"p\">]</span><span class=\"w\"> </span><span class=\"o\">&lt;</span><span class=\"w\"> </span><span class=\"mi\">0</span><span class=\"p\">)</span><span class=\"w\"> </span><span class=\"n\">list</span><span class=\"p\">.</span><span class=\"n\">RemoveAt</span><span class=\"p\">(</span><span class=\"n\">i</span><span class=\"p\">);</span>\n<span class=\"p\">}</span>\n</code></pre></div>",
    "order": 37
  },
  {
    "slug": "sravnenie-double-cherez",
    "category": "Типичные ошибки",
    "title": "Сравнение double через ==",
    "summary": "Погрешность двоичной дроби.",
    "bodyHtml": "<p>Значения вроде <code>0.1 + 0.2</code> могут не совпасть с <code>0.3</code> в <code>double</code>. Для денег лучше <code>decimal</code>. Для обычного сравнения задайте допустимую разницу, либо, если возможно, считайте в целых (например, в копейках).</p>",
    "exampleHtml": "<div class=\"highlight\"><pre><span></span><code><span class=\"kt\">double</span><span class=\"w\"> </span><span class=\"n\">a</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"mf\">0.1</span><span class=\"w\"> </span><span class=\"o\">+</span><span class=\"w\"> </span><span class=\"mf\">0.2</span><span class=\"p\">;</span>\n<span class=\"kt\">bool</span><span class=\"w\"> </span><span class=\"n\">eq</span><span class=\"w\"> </span><span class=\"o\">=</span><span class=\"w\"> </span><span class=\"n\">Math</span><span class=\"p\">.</span><span class=\"n\">Abs</span><span class=\"p\">(</span><span class=\"n\">a</span><span class=\"w\"> </span><span class=\"o\">-</span><span class=\"w\"> </span><span class=\"mf\">0.3</span><span class=\"p\">)</span><span class=\"w\"> </span><span class=\"o\">&lt;</span><span class=\"w\"> </span><span class=\"mf\">1e-9</span><span class=\"p\">;</span>\n</code></pre></div>",
    "order": 38
  },
  {
    "slug": "clr-i-net",
    "category": "Глоссарий",
    "title": "CLR и .NET",
    "summary": "Среда выполнения и платформа, для которой компилируется C#.",
    "bodyHtml": "<p>CLR (Common Language Runtime) загружает сборки, исполняет промежуточный код IL, управляет памятью. .NET — платформа в целом: среда, библиотеки, инструменты SDK (<code>dotnet</code>). На этой платформе могут работать и другие языки, не только C#.</p>",
    "exampleHtml": "",
    "order": 39
  },
  {
    "slug": "sborka",
    "category": "Глоссарий",
    "title": "Сборка",
    "summary": "Результат компиляции: файл .dll или .exe.",
    "bodyHtml": "<p>Сборка (assembly) содержит метаданные и код IL. Проект SDK обычно собирается в dll и запускается средой <code>dotnet</code>. Несколько проектов можно связать ссылками на сборки.</p>",
    "exampleHtml": "",
    "order": 40
  },
  {
    "slug": "prostranstvo-imen",
    "category": "Глоссарий",
    "title": "Пространство имён",
    "summary": "Именованная область, в которой объявлены классы.",
    "bodyHtml": "<p>Полное имя типа выглядит как <code>System.Collections.Generic.List</code>. Директива <code>using</code> позволяет писать короткое имя. Два класса с одним именем могут сосуществовать в разных пространствах.</p>",
    "exampleHtml": "",
    "order": 41
  },
  {
    "slug": "sborka-musora",
    "category": "Глоссарий",
    "title": "Сборка мусора",
    "summary": "Автоматическое освобождение памяти от недостижимых объектов.",
    "bodyHtml": "<p>Вам не нужно явно удалять обычные объекты. Когда на объект не осталось ссылок, сборщик мусора освободит память позже. Файлы и другие внешние ресурсы всё равно закрывают (<code>using</code>, <code>Dispose</code>) — их сборщик сам не закроет вовремя.</p>",
    "exampleHtml": "",
    "order": 42
  },
  {
    "slug": "znachimyi-i-ssylochnyi-tip",
    "category": "Глоссарий",
    "title": "Значимый и ссылочный тип",
    "summary": "Где хранится значение и что копируется при присваивании.",
    "bodyHtml": "<p>Значимые типы (<code>int</code>, <code>bool</code>, структуры) копируют данные. Ссылочные (классы, массивы, строки) копируют ссылку на тот же объект. Строки при этом неизменяемы, поэтому присваивание <code>s = s + \"!\"</code> создаёт новую строку.</p>",
    "exampleHtml": "",
    "order": 43
  },
  {
    "slug": "inkapsulyaciya",
    "category": "Глоссарий",
    "title": "Инкапсуляция",
    "summary": "Сокрытие внутреннего устройства за понятным интерфейсом.",
    "bodyHtml": "<p>Поля делают закрытыми, снаружи оставляют методы и свойства. Так проще контролировать допустимые значения и менять реализацию, не ломая вызывающий код.</p>",
    "exampleHtml": "",
    "order": 44
  },
  {
    "slug": "nasledovanie",
    "category": "Глоссарий",
    "title": "Наследование",
    "summary": "Класс-наследник получает члены родителя и может их расширить.",
    "bodyHtml": "<p>Записывается как <code>class Teacher : Person</code>. У класса один прямой родитель. Общее «умение» из нескольких источников описывают интерфейсами.</p>",
    "exampleHtml": "",
    "order": 45
  },
  {
    "slug": "polimorfizm",
    "category": "Глоссарий",
    "title": "Полиморфизм",
    "summary": "Вызов метода по фактическому типу объекта, а не по типу переменной.",
    "bodyHtml": "<p>Переменная типа <code>Person</code> может ссылаться на <code>Teacher</code>. Если метод объявлен как <code>virtual</code> и переопределён, выполнится версия наследника. Это позволяет держать разные объекты в одном списке и обрабатывать их единообразно.</p>",
    "exampleHtml": "",
    "order": 46
  },
  {
    "slug": "interfeis",
    "category": "Глоссарий",
    "title": "Интерфейс",
    "summary": "Договор: набор методов и свойств без конкретной реализации (в учебном смысле).",
    "bodyHtml": "<p>Класс, указавший интерфейс, обязан реализовать его члены. Через интерфейс пишут код, которому не важно, какой именно класс передан, лишь бы умел, например, <code>Print()</code>.</p>",
    "exampleHtml": "",
    "order": 47
  },
  {
    "slug": "obobschenie",
    "category": "Глоссарий",
    "title": "Обобщение",
    "summary": "Тип или метод с параметром типа, например List<T>.",
    "bodyHtml": "<p>Параметр <code>T</code> подставляется при использовании: <code>List&lt;int&gt;</code>, <code>List&lt;Student&gt;</code>. Компилятор проверяет типы, в список целых нельзя случайно положить строку.</p>",
    "exampleHtml": "",
    "order": 48
  },
  {
    "slug": "delegat-i-sobytie",
    "category": "Глоссарий",
    "title": "Делегат и событие",
    "summary": "Ссылка на метод; оповещение подписчиков.",
    "bodyHtml": "<p>Делегат описывает сигнатуру метода и может хранить ссылку на подходящий метод (или лямбду). Событие на основе делегата позволяет одним объектам подписываться на извещения других. LINQ-методы принимают делегаты, обычно в виде лямбд.</p>",
    "exampleHtml": "",
    "order": 49
  },
  {
    "slug": "svoistvo-i-indeksator",
    "category": "Глоссарий",
    "title": "Свойство и индексатор",
    "summary": "Члены, которые выглядят как поле или как обращение по индексу.",
    "bodyHtml": "<p>Свойство — пара <code>get</code>/<code>set</code>. Индексатор позволяет писать <code>obj[i]</code>, как у списка и словаря. Свойство не обязано однозначно соответствовать одному полю.</p>",
    "exampleHtml": "",
    "order": 50
  },
  {
    "slug": "isklyuchenie",
    "category": "Глоссарий",
    "title": "Исключение",
    "summary": "Сигнал о том, что операцию нельзя завершить обычным путём.",
    "bodyHtml": "<p>Исключение «летит» вверх по вызовам, пока его не перехватит <code>catch</code>, иначе программа завершается. Не стоит ловить всё подряд и молча игнорировать.</p>",
    "exampleHtml": "",
    "order": 51
  },
  {
    "slug": "otlozhennoe-vypolnenie",
    "category": "Глоссарий",
    "title": "Отложенное выполнение",
    "summary": "Запрос LINQ выполняется в момент перебора, а не в момент описания.",
    "bodyHtml": "<p>Цепочка <code>Where</code>/<code>Select</code> сама по себе данные не читает. Перебор начинается в <code>foreach</code>, <code>ToList</code>, <code>Count</code> и подобных методах. Если исходную коллекцию изменить до перебора, результат это отразит.</p>",
    "exampleHtml": "",
    "order": 52
  },
  {
    "slug": "upakovka",
    "category": "Глоссарий",
    "title": "Упаковка",
    "summary": "Обёртывание значения значимого типа в объект.",
    "bodyHtml": "<p>Когда <code>int</code> передают туда, где ждут <code>object</code>, создаётся объект-обёртка (boxing). Обратное превращение — распаковка. В учебном коде с <code>List&lt;int&gt;</code> упаковки нет: обобщения как раз её избавляют.</p>",
    "exampleHtml": "",
    "order": 53
  }
];
