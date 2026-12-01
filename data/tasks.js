window.TRAINER_TASKS = [
  {
    "slug": "summa-dvuh",
    "title": "Сумма двух чисел",
    "level": "easy",
    "lesson": "vvedenie-i-net",
    "lessonTitle": "Введение и платформа .NET",
    "order": 1,
    "statementHtml": "<p>На вход подаются два целых числа, разделённые пробелом. Выведите их сумму.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "2 3\n",
        "stdout": "5\n",
        "hidden": false
      },
      {
        "stdin": "0 0\n",
        "stdout": "0\n",
        "hidden": false
      },
      {
        "stdin": "-5 8\n",
        "stdout": "3\n",
        "hidden": true
      },
      {
        "stdin": "-10 -15\n",
        "stdout": "-25\n",
        "hidden": true
      },
      {
        "stdin": "1000000 2000000\n",
        "stdout": "3000000\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "perimetr-pryamougolnika",
    "title": "Периметр прямоугольника",
    "level": "easy",
    "lesson": "peremennye-i-tipy",
    "lessonTitle": "Переменные и типы",
    "order": 2,
    "statementHtml": "<p>Даны два целых положительных числа — стороны прямоугольника a и b. Выведите периметр, то есть значение 2*(a+b). На вход: два числа через пробел.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "3 4\n",
        "stdout": "14\n",
        "hidden": false
      },
      {
        "stdin": "1 1\n",
        "stdout": "4\n",
        "hidden": false
      },
      {
        "stdin": "10 20\n",
        "stdout": "60\n",
        "hidden": true
      },
      {
        "stdin": "100 1\n",
        "stdout": "202\n",
        "hidden": true
      },
      {
        "stdin": "7 9\n",
        "stdout": "32\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "maksimum-iz-dvuh",
    "title": "Максимум из двух чисел",
    "level": "easy",
    "lesson": "operatory",
    "lessonTitle": "Операторы",
    "order": 3,
    "statementHtml": "<p>Даны два целых числа через пробел. Выведите большее из них. Если числа равны, выведите это число.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "7 4\n",
        "stdout": "7\n",
        "hidden": false
      },
      {
        "stdin": "3 9\n",
        "stdout": "9\n",
        "hidden": false
      },
      {
        "stdin": "5 5\n",
        "stdout": "5\n",
        "hidden": true
      },
      {
        "stdin": "-3 -8\n",
        "stdout": "-3\n",
        "hidden": true
      },
      {
        "stdin": "-1 0\n",
        "stdout": "0\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "chetnoe-ili-nechetnoe",
    "title": "Чётное или нечётное",
    "level": "easy",
    "lesson": "usloviya",
    "lessonTitle": "Условные конструкции",
    "order": 4,
    "statementHtml": "<p>Дано целое число. Если оно чётное, выведите слово «Чётное», иначе — «Нечётное». Слово пишите с заглавной буквы, в точности как в примере.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "8\n",
        "stdout": "Чётное\n",
        "hidden": false
      },
      {
        "stdin": "7\n",
        "stdout": "Нечётное\n",
        "hidden": false
      },
      {
        "stdin": "0\n",
        "stdout": "Чётное\n",
        "hidden": true
      },
      {
        "stdin": "-2\n",
        "stdout": "Чётное\n",
        "hidden": true
      },
      {
        "stdin": "-15\n",
        "stdout": "Нечётное\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "znak-chisla",
    "title": "Знак числа",
    "level": "easy",
    "lesson": "usloviya",
    "lessonTitle": "Условные конструкции",
    "order": 5,
    "statementHtml": "<p>Дано целое число. Выведите «Положительное», «Отрицательное» или «Ноль» — в точности этими словами.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "-3\n",
        "stdout": "Отрицательное\n",
        "hidden": false
      },
      {
        "stdin": "5\n",
        "stdout": "Положительное\n",
        "hidden": false
      },
      {
        "stdin": "0\n",
        "stdout": "Ноль\n",
        "hidden": false
      },
      {
        "stdin": "1\n",
        "stdout": "Положительное\n",
        "hidden": true
      },
      {
        "stdin": "-1\n",
        "stdout": "Отрицательное\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "summa-ot-1-do-n",
    "title": "Сумма чисел от 1 до N",
    "level": "easy",
    "lesson": "cikly",
    "lessonTitle": "Циклы",
    "order": 6,
    "statementHtml": "<p>Дано целое число N (1 ≤ N ≤ 10000). Выведите сумму всех целых чисел от 1 до N включительно.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "5\n",
        "stdout": "15\n",
        "hidden": false
      },
      {
        "stdin": "1\n",
        "stdout": "1\n",
        "hidden": false
      },
      {
        "stdin": "10\n",
        "stdout": "55\n",
        "hidden": true
      },
      {
        "stdin": "100\n",
        "stdout": "5050\n",
        "hidden": true
      },
      {
        "stdin": "10000\n",
        "stdout": "50005000\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "faktorial",
    "title": "Факториал",
    "level": "easy",
    "lesson": "cikly",
    "lessonTitle": "Циклы",
    "order": 7,
    "statementHtml": "<p>Дано целое число N (0 ≤ N ≤ 12). Выведите N!. Примите 0! = 1.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "5\n",
        "stdout": "120\n",
        "hidden": false
      },
      {
        "stdin": "0\n",
        "stdout": "1\n",
        "hidden": false
      },
      {
        "stdin": "1\n",
        "stdout": "1\n",
        "hidden": true
      },
      {
        "stdin": "7\n",
        "stdout": "5040\n",
        "hidden": true
      },
      {
        "stdin": "12\n",
        "stdout": "479001600\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "kolichestvo-cifr",
    "title": "Количество цифр",
    "level": "easy",
    "lesson": "cikly",
    "lessonTitle": "Циклы",
    "order": 8,
    "statementHtml": "<p>Дано целое число (по модулю не больше 2·10^9). Выведите количество цифр в его десятичной записи. Знак минус цифрой не считается. У числа 0 — одна цифра.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "1205\n",
        "stdout": "4\n",
        "hidden": false
      },
      {
        "stdin": "0\n",
        "stdout": "1\n",
        "hidden": false
      },
      {
        "stdin": "-7\n",
        "stdout": "1\n",
        "hidden": true
      },
      {
        "stdin": "-100\n",
        "stdout": "3\n",
        "hidden": true
      },
      {
        "stdin": "2000000000\n",
        "stdout": "10\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "perevorot-stroki",
    "title": "Переворот строки",
    "level": "easy",
    "lesson": "stroki",
    "lessonTitle": "Строки",
    "order": 9,
    "statementHtml": "<p>Дана одна строка. Выведите её символы в обратном порядке.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "практикум\n",
        "stdout": "мукиткарп\n",
        "hidden": false
      },
      {
        "stdin": "A\n",
        "stdout": "A\n",
        "hidden": false
      },
      {
        "stdin": "ab cd\n",
        "stdout": "dc ba\n",
        "hidden": true
      },
      {
        "stdin": "12345\n",
        "stdout": "54321\n",
        "hidden": true
      },
      {
        "stdin": "ЯзЫк\n",
        "stdout": "кЫзЯ\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "poisk-v-massive",
    "title": "Есть ли число в наборе",
    "level": "easy",
    "lesson": "massivy-i-spiski",
    "lessonTitle": "Массивы и списки",
    "order": 10,
    "statementHtml": "<p>В первой строке дано целое число N (1 ≤ N ≤ 1000). Во второй — N целых чисел через пробел. В третьей — число X. Выведите «Да», если X встречается среди этих чисел, иначе «Нет».</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "5\n3 8 1 8 4\n8\n",
        "stdout": "Да\n",
        "hidden": false
      },
      {
        "stdin": "3\n1 2 3\n4\n",
        "stdout": "Нет\n",
        "hidden": false
      },
      {
        "stdin": "1\n0\n0\n",
        "stdout": "Да\n",
        "hidden": true
      },
      {
        "stdin": "4\n-1 -2 -3 -4\n-3\n",
        "stdout": "Да\n",
        "hidden": true
      },
      {
        "stdin": "4\n5 5 5 5\n6\n",
        "stdout": "Нет\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "srednee-arifmeticheskoe",
    "title": "Среднее арифметическое",
    "level": "easy",
    "lesson": "massivy-i-spiski",
    "lessonTitle": "Массивы и списки",
    "order": 11,
    "statementHtml": "<p>В первой строке дано целое число N (1 ≤ N ≤ 1000). Во второй — N целых чисел. Выведите их среднее арифметическое с двумя знаками после точки, например 3.50. Десятичный разделитель — точка.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "4\n1 2 3 4\n",
        "stdout": "2.50\n",
        "hidden": false
      },
      {
        "stdin": "1\n5\n",
        "stdout": "5.00\n",
        "hidden": false
      },
      {
        "stdin": "3\n1 1 2\n",
        "stdout": "1.33\n",
        "hidden": true
      },
      {
        "stdin": "2\n-1 1\n",
        "stdout": "0.00\n",
        "hidden": true
      },
      {
        "stdin": "5\n10 10 10 10 11\n",
        "stdout": "10.20\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "kolichestvo-slov",
    "title": "Количество слов",
    "level": "easy",
    "lesson": "stroki",
    "lessonTitle": "Строки",
    "order": 12,
    "statementHtml": "<p>Дана одна строка, возможно с лишними пробелами в начале, в конце и между словами. Словом считайте любую непустую последовательность символов без пробелов и символов табуляции. Выведите количество слов. Пустая строка или строка из одних пробелов содержит 0 слов.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "  один   два три\n",
        "stdout": "3\n",
        "hidden": false
      },
      {
        "stdin": "слово\n",
        "stdout": "1\n",
        "hidden": false
      },
      {
        "stdin": "   \n",
        "stdout": "0\n",
        "hidden": true
      },
      {
        "stdin": "a\tb c\n",
        "stdout": "3\n",
        "hidden": true
      },
      {
        "stdin": "Hello, world!\n",
        "stdout": "2\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "chislo-fibonachchi",
    "title": "Число Фибоначчи",
    "level": "medium",
    "lesson": "cikly",
    "lessonTitle": "Циклы",
    "order": 13,
    "statementHtml": "<p>Числа Фибоначчи задаются так: F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2) при n ≥ 2. Дано целое число N (0 ≤ N ≤ 40). Выведите F(N).</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "6\n",
        "stdout": "8\n",
        "hidden": false
      },
      {
        "stdin": "0\n",
        "stdout": "0\n",
        "hidden": false
      },
      {
        "stdin": "1\n",
        "stdout": "1\n",
        "hidden": true
      },
      {
        "stdin": "10\n",
        "stdout": "55\n",
        "hidden": true
      },
      {
        "stdin": "40\n",
        "stdout": "102334155\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "prostoe-chislo",
    "title": "Простое число",
    "level": "medium",
    "lesson": "metody",
    "lessonTitle": "Методы",
    "order": 14,
    "statementHtml": "<p>Дано целое число N (1 ≤ N ≤ 10^7). Выведите «Да», если N простое, и «Нет» в противном случае. Число 1 простым не является.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "17\n",
        "stdout": "Да\n",
        "hidden": false
      },
      {
        "stdin": "1\n",
        "stdout": "Нет\n",
        "hidden": false
      },
      {
        "stdin": "2\n",
        "stdout": "Да\n",
        "hidden": true
      },
      {
        "stdin": "4\n",
        "stdout": "Нет\n",
        "hidden": true
      },
      {
        "stdin": "997\n",
        "stdout": "Да\n",
        "hidden": true
      },
      {
        "stdin": "10000000\n",
        "stdout": "Нет\n",
        "hidden": true
      },
      {
        "stdin": "9\n",
        "stdout": "Нет\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "nod",
    "title": "Наибольший общий делитель",
    "level": "medium",
    "lesson": "metody",
    "lessonTitle": "Методы",
    "order": 15,
    "statementHtml": "<p>Даны два целых положительных числа через пробел, каждое не больше 10^9. Выведите их наибольший общий делитель.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "24 18\n",
        "stdout": "6\n",
        "hidden": false
      },
      {
        "stdin": "7 5\n",
        "stdout": "1\n",
        "hidden": false
      },
      {
        "stdin": "100 10\n",
        "stdout": "10\n",
        "hidden": true
      },
      {
        "stdin": "1 1\n",
        "stdout": "1\n",
        "hidden": true
      },
      {
        "stdin": "1071 462\n",
        "stdout": "21\n",
        "hidden": true
      },
      {
        "stdin": "1000000000 999999999\n",
        "stdout": "1\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "palindrom",
    "title": "Палиндром",
    "level": "medium",
    "lesson": "stroki",
    "lessonTitle": "Строки",
    "order": 16,
    "statementHtml": "<p>Дана строка из латинских и/или русских букв, цифр и пробелов. Проверьте, является ли она палиндромом, если не учитывать регистр и пробелы. Выведите «Да» или «Нет».</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "А роза упала на лапу Азора\n",
        "stdout": "Да\n",
        "hidden": false
      },
      {
        "stdin": "практикум\n",
        "stdout": "Нет\n",
        "hidden": false
      },
      {
        "stdin": "abba\n",
        "stdout": "Да\n",
        "hidden": true
      },
      {
        "stdin": "a\n",
        "stdout": "Да\n",
        "hidden": true
      },
      {
        "stdin": "Ab Ba\n",
        "stdout": "Да\n",
        "hidden": true
      },
      {
        "stdin": "abc\n",
        "stdout": "Нет\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "podschet-glasnyh",
    "title": "Подсчёт гласных",
    "level": "medium",
    "lesson": "stroki",
    "lessonTitle": "Строки",
    "order": 17,
    "statementHtml": "<p>Дана одна строка. Посчитайте, сколько в ней гласных букв. Учитывайте русские гласные а, е, ё, и, о, у, ы, э, ю, я и латинские a, e, i, o, u (в любом регистре). Букву y гласной не считайте. Выведите одно число.</p>\n<p>В слове «Практикум» три гласные: а, и, у.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "Практикум\n",
        "stdout": "3\n",
        "hidden": false
      },
      {
        "stdin": "AEIOUя\n",
        "stdout": "6\n",
        "hidden": false
      },
      {
        "stdin": "bcd y Y\n",
        "stdout": "0\n",
        "hidden": true
      },
      {
        "stdin": "Ёлка\n",
        "stdout": "2\n",
        "hidden": true
      },
      {
        "stdin": "\n",
        "stdout": "0\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "vtoroy-maksimum",
    "title": "Второй максимум",
    "level": "medium",
    "lesson": "massivy-i-spiski",
    "lessonTitle": "Массивы и списки",
    "order": 18,
    "statementHtml": "<p>В первой строке дано целое число N (2 ≤ N ≤ 10000). Во второй — N целых чисел. Выведите второе по величине число среди них. Если максимальное значение встречается несколько раз, вторым максимумом считается это же значение (например, в наборе 5 5 3 ответ 5). Гарантируется, что в наборе есть как минимум два элемента.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "5\n1 7 3 7 2\n",
        "stdout": "7\n",
        "hidden": false
      },
      {
        "stdin": "3\n1 2 3\n",
        "stdout": "2\n",
        "hidden": false
      },
      {
        "stdin": "2\n-5 -5\n",
        "stdout": "-5\n",
        "hidden": true
      },
      {
        "stdin": "4\n9 1 8 2\n",
        "stdout": "8\n",
        "hidden": true
      },
      {
        "stdin": "3\n0 -1 -2\n",
        "stdout": "-1\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "chastota-cifr",
    "title": "Частота цифр",
    "level": "medium",
    "lesson": "massivy-i-spiski",
    "lessonTitle": "Массивы и списки",
    "order": 19,
    "statementHtml": "<p>Дана строка, состоящая только из цифр 0–9 (длина от 1 до 10000). Выведите 10 чисел через пробел: сколько раз встречаются цифры 0, 1, …, 9 (именно в таком порядке).</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "110223\n",
        "stdout": "1 2 2 1 0 0 0 0 0 0\n",
        "hidden": false
      },
      {
        "stdin": "0\n",
        "stdout": "1 0 0 0 0 0 0 0 0 0\n",
        "hidden": false
      },
      {
        "stdin": "99999\n",
        "stdout": "0 0 0 0 0 0 0 0 0 5\n",
        "hidden": true
      },
      {
        "stdin": "0123456789\n",
        "stdout": "1 1 1 1 1 1 1 1 1 1\n",
        "hidden": true
      },
      {
        "stdin": "1001\n",
        "stdout": "2 2 0 0 0 0 0 0 0 0\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "chastota-slov",
    "title": "Частота слов",
    "level": "medium",
    "lesson": "kollekcii-obobshcheniya",
    "lessonTitle": "Коллекции и обобщения",
    "order": 20,
    "statementHtml": "<p>В первой строке дано целое число N (1 ≤ N ≤ 1000) — количество слов. Во второй строке — N слов, разделённых пробелами. Слова состоят из латинских букв, регистр важен. Выведите пары «слово количество» по одной на строке, в алфавитном порядке слов (обычный порядок char, как в Ordinal).</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "6\ncat dog cat bird dog cat\n",
        "stdout": "bird 1\ncat 3\ndog 2\n",
        "hidden": false
      },
      {
        "stdin": "1\nalone\n",
        "stdout": "alone 1\n",
        "hidden": false
      },
      {
        "stdin": "3\na A aa\n",
        "stdout": "A 1\na 1\naa 1\n",
        "hidden": true
      },
      {
        "stdin": "4\none one one one\n",
        "stdout": "one 4\n",
        "hidden": true
      },
      {
        "stdin": "2\nB a\n",
        "stdout": "B 1\na 1\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "treugolnik",
    "title": "Существует ли треугольник",
    "level": "medium",
    "lesson": "metody",
    "lessonTitle": "Методы",
    "order": 21,
    "statementHtml": "<p>Даны три целых положительных числа — длины отрезков. Выведите «Да», если из них можно составить треугольник (строгое неравенство треугольника: сумма любых двух сторон больше третьей), иначе «Нет».</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "3 4 5\n",
        "stdout": "Да\n",
        "hidden": false
      },
      {
        "stdin": "1 2 3\n",
        "stdout": "Нет\n",
        "hidden": false
      },
      {
        "stdin": "5 5 5\n",
        "stdout": "Да\n",
        "hidden": true
      },
      {
        "stdin": "2 3 5\n",
        "stdout": "Нет\n",
        "hidden": true
      },
      {
        "stdin": "10 1 1\n",
        "stdout": "Нет\n",
        "hidden": true
      },
      {
        "stdin": "100 100 1\n",
        "stdout": "Да\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "kvadraty-chetnyh",
    "title": "Квадраты чётных",
    "level": "medium",
    "lesson": "metody",
    "lessonTitle": "Методы",
    "order": 22,
    "statementHtml": "<p>В первой строке дано целое число N (1 ≤ N ≤ 1000). Во второй — N целых чисел. Выведите квадраты чётных чисел из этого набора, в том же порядке, через пробел. Если чётных чисел нет, выведите пустую строку (то есть строку без символов, затем перевод строки не обязателен, достаточно «ничего» — проверяющая система примет пустой вывод).</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "6\n1 2 3 4 5 6\n",
        "stdout": "4 16 36\n",
        "hidden": false
      },
      {
        "stdin": "3\n1 3 5\n",
        "stdout": "\n",
        "hidden": false
      },
      {
        "stdin": "1\n2\n",
        "stdout": "4\n",
        "hidden": true
      },
      {
        "stdin": "4\n0 -2 3 8\n",
        "stdout": "0 4 64\n",
        "hidden": true
      },
      {
        "stdin": "2\n-1 1\n",
        "stdout": "\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "vyshe-srednego",
    "title": "Выше среднего",
    "level": "medium",
    "lesson": "linq",
    "lessonTitle": "LINQ",
    "order": 23,
    "statementHtml": "<p>В первой строке дано целое число N (1 ≤ N ≤ 10000). Во второй — N целых чисел. Выведите через пробел те из них, которые строго больше среднего арифметического всего набора, в исходном порядке. Если таких чисел нет, выведите пустую строку. Можно пользоваться LINQ.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "5\n1 2 3 4 5\n",
        "stdout": "4 5\n",
        "hidden": false
      },
      {
        "stdin": "1\n7\n",
        "stdout": "\n",
        "hidden": false
      },
      {
        "stdin": "4\n2 2 2 2\n",
        "stdout": "\n",
        "hidden": true
      },
      {
        "stdin": "3\n10 0 5\n",
        "stdout": "10\n",
        "hidden": true
      },
      {
        "stdin": "4\n-5 -1 0 6\n",
        "stdout": "6\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "bezopasnyy-summator",
    "title": "Безопасное сложение",
    "level": "medium",
    "lesson": "isklyucheniya",
    "lessonTitle": "Исключения",
    "order": 24,
    "statementHtml": "<p>В первой строке дано целое число N (1 ≤ N ≤ 100). В следующих N строках — текст, в каждой строке одно слово. Если строка является целым числом (возможно, со знаком), добавьте его к сумме, иначе пропустите. Выведите получившуюся сумму. Если ни одна строка не была числом, выведите 0.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "5\n10\nabc\n-3\n4x\n7\n",
        "stdout": "14\n",
        "hidden": false
      },
      {
        "stdin": "2\nok\nno\n",
        "stdout": "0\n",
        "hidden": false
      },
      {
        "stdin": "3\n0\n0\n0\n",
        "stdout": "0\n",
        "hidden": true
      },
      {
        "stdin": "4\n+5\n--1\n12\n-0\n",
        "stdout": "17\n",
        "hidden": true
      },
      {
        "stdin": "1\n-100\n",
        "stdout": "-100\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "skobki",
    "title": "Правильная скобочная последовательность",
    "level": "hard",
    "lesson": "kollekcii-obobshcheniya",
    "lessonTitle": "Коллекции и обобщения",
    "order": 25,
    "statementHtml": "<p>Дана строка, состоящая из скобок (), [] и {}. Выведите «Да», если последовательность правильная, иначе «Нет». Пустая строка считается правильной.</p>\n<p>Правильная последовательность строится так: пустая строка правильна; если A правильна, то (A), [A] и {A} правильны; если A и B правильны, то их конкатенация AB правильна.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "([]){}\n",
        "stdout": "Да\n",
        "hidden": false
      },
      {
        "stdin": "([)]\n",
        "stdout": "Нет\n",
        "hidden": false
      },
      {
        "stdin": "\n",
        "stdout": "Да\n",
        "hidden": true
      },
      {
        "stdin": "(\n",
        "stdout": "Нет\n",
        "hidden": true
      },
      {
        "stdin": "()\n",
        "stdout": "Да\n",
        "hidden": true
      },
      {
        "stdin": "((([[[{{{}}}]]])))\n",
        "stdout": "Да\n",
        "hidden": true
      },
      {
        "stdin": "{[}]\n",
        "stdout": "Нет\n",
        "hidden": true
      },
      {
        "stdin": "abc\n",
        "stdout": "Нет\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "szhatie-rle",
    "title": "Сжатие повторов",
    "level": "hard",
    "lesson": "stroki",
    "lessonTitle": "Строки",
    "order": 26,
    "statementHtml": "<p>Дана непустая строка из латинских букв. Сожмите её так: каждая группа одинаковых букв, идущих подряд, заменяется этой буквой и числом повторов, если повторов не меньше двух. Одиночная буква остаётся без числа. Регистр сохраняйте.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "aaabbc\n",
        "stdout": "a3b2c\n",
        "hidden": false
      },
      {
        "stdin": "abc\n",
        "stdout": "abc\n",
        "hidden": false
      },
      {
        "stdin": "aaaa\n",
        "stdout": "a4\n",
        "hidden": true
      },
      {
        "stdin": "a\n",
        "stdout": "a\n",
        "hidden": true
      },
      {
        "stdin": "AAaaBB\n",
        "stdout": "A2a2B2\n",
        "hidden": true
      },
      {
        "stdin": "abbbbaa\n",
        "stdout": "ab4a2\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "anagrammy",
    "title": "Анаграммы",
    "level": "hard",
    "lesson": "stroki",
    "lessonTitle": "Строки",
    "order": 27,
    "statementHtml": "<p>Даны две строки из латинских букв, по одной в строке. Выведите «Да», если они являются анаграммами (из одних и тех же букв с той же частотой), иначе «Нет». Регистр учитывать: A и a — разные символы. Пробелов во входе нет.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "listen\nsilent\n",
        "stdout": "Да\n",
        "hidden": false
      },
      {
        "stdin": "abc\nabd\n",
        "stdout": "Нет\n",
        "hidden": false
      },
      {
        "stdin": "a\na\n",
        "stdout": "Да\n",
        "hidden": true
      },
      {
        "stdin": "Aa\naA\n",
        "stdout": "Да\n",
        "hidden": true
      },
      {
        "stdin": "Aa\naa\n",
        "stdout": "Нет\n",
        "hidden": true
      },
      {
        "stdin": "abc\nabcc\n",
        "stdout": "Нет\n",
        "hidden": true
      },
      {
        "stdin": "aabb\nabab\n",
        "stdout": "Да\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "peresechenie",
    "title": "Пересечение наборов",
    "level": "hard",
    "lesson": "kollekcii-obobshcheniya",
    "lessonTitle": "Коллекции и обобщения",
    "order": 28,
    "statementHtml": "<p>В первой строке дано целое число N, во второй — N целых чисел. В третьей — число M, в четвёртой — M целых чисел (1 ≤ N, M ≤ 10000). Выведите в порядке возрастания и без повторов те числа, которые встречаются в обоих наборах, через пробел. Если пересечение пусто, выведите пустую строку.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "5\n1 3 5 3 2\n4\n3 8 2 2\n",
        "stdout": "2 3\n",
        "hidden": false
      },
      {
        "stdin": "2\n1 2\n2\n3 4\n",
        "stdout": "\n",
        "hidden": false
      },
      {
        "stdin": "1\n7\n1\n7\n",
        "stdout": "7\n",
        "hidden": true
      },
      {
        "stdin": "4\n5 4 3 2\n3\n2 4 6\n",
        "stdout": "2 4\n",
        "hidden": true
      },
      {
        "stdin": "3\n-1 0 1\n3\n1 0 -1\n",
        "stdout": "-1 0 1\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "gruppirovka-ocenok",
    "title": "Группировка оценок",
    "level": "hard",
    "lesson": "linq",
    "lessonTitle": "LINQ",
    "order": 29,
    "statementHtml": "<p>В первой строке дано целое число N (1 ≤ N ≤ 1000) — число студентов. В каждой из следующих N строк: фамилия без пробелов и целое число — оценка от 0 до 100, через пробел.</p>\n<p>Сгруппируйте студентов по оценке. Выведите группы в порядке убывания оценки. В каждой группе первая строка: оценка, затем двоеточие, пробел и число студентов в группе. Следующая строка — фамилии этой группы в алфавитном порядке через пробел. Можно пользоваться LINQ.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "5\nИванов 5\nПетров 4\nСидоров 5\nАлексеева 4\nКозлов 3\n",
        "stdout": "5: 2\nИванов Сидоров\n4: 2\nАлексеева Петров\n3: 1\nКозлов\n",
        "hidden": false
      },
      {
        "stdin": "1\nОдин 100\n",
        "stdout": "100: 1\nОдин\n",
        "hidden": false
      },
      {
        "stdin": "3\nB 1\nA 1\nC 2\n",
        "stdout": "2: 1\nC\n1: 2\nA B\n",
        "hidden": true
      },
      {
        "stdin": "2\nBeta 0\nAlpha 0\n",
        "stdout": "0: 2\nAlpha Beta\n",
        "hidden": true
      }
    ]
  },
  {
    "slug": "sortirovka-studentov",
    "title": "Сортировка студентов",
    "level": "hard",
    "lesson": "klassy-i-oop",
    "lessonTitle": "Классы и объектно-ориентированное программирование",
    "order": 30,
    "statementHtml": "<p>Оформите решение с классом студента (фамилия и балл). В первой строке дано целое число N (1 ≤ N ≤ 1000). В каждой из следующих N строк: фамилия без пробелов и целое число — балл.</p>\n<p>Выведите фамилии в порядке убывания балла; при равных баллах — по фамилии в алфавитном порядке (обычный порядок символов). По одной фамилии на строку.</p>",
    "starter": "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nclass Program\n{\n    static void Main()\n    {\n        \n    }\n}\n",
    "timeLimit": 2.0,
    "tests": [
      {
        "stdin": "4\nИванов 80\nПетров 90\nСидоров 80\nАлексеева 90\n",
        "stdout": "Алексеева\nПетров\nИванов\nСидоров\n",
        "hidden": false
      },
      {
        "stdin": "1\nОдин 10\n",
        "stdout": "Один\n",
        "hidden": false
      },
      {
        "stdin": "3\nC 1\nA 2\nB 1\n",
        "stdout": "A\nB\nC\n",
        "hidden": true
      },
      {
        "stdin": "2\nBeta 5\nAlpha 5\n",
        "stdout": "Alpha\nBeta\n",
        "hidden": true
      },
      {
        "stdin": "3\nZed 0\nAnn 100\nBob 50\n",
        "stdout": "Ann\nBob\nZed\n",
        "hidden": true
      }
    ]
  }
];
