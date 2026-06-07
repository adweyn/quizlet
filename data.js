// Physics Formula Database for NMT — 79 formulas
const physicsData = {
  topics: {
    mechanics: {
      name: "Механіка",
      color: "var(--color-mech)",
      subtopics: {
        kinematics: {
          name: "Кінематика",
          formulas: [
            {
              id: "k1", name: "Середня швидкість",
              formula: "v_{\\text{сер}} = \\frac{s}{t}",
              formulaText: "v = s / t",
              variables: [
                { symbol: "v_{\\text{сер}}", name: "середня швидкість", unit: "м/с" },
                { symbol: "s", name: "весь пройдений шлях", unit: "м" },
                { symbol: "t", name: "весь час руху", unit: "с" }
              ],
              description: "Швидкість, з якою тіло в середньому долає шлях.",
              pitfalls: "Середня швидкість — це НЕ середнє арифметичне швидкостей! Вона дорівнює повному шляху, поділеному на повний час. Середнє арифметичне правильне лише коли тіло рухалося однакові інтервали часу.",
              example: {
                question: "Автомобіль першу половину шляху їхав 60 км/год, другу — 90 км/год. Яка середня швидкість?",
                solution: "Нехай весь шлях $S$. $t_1 = \\frac{S/2}{60}$, $t_2 = \\frac{S/2}{90}$. $v_{\\text{сер}} = \\frac{S}{t_1+t_2} = \\frac{S}{\\frac{S}{120}+\\frac{S}{180}} = \\frac{1}{\\frac{1}{120}+\\frac{1}{180}} = \\frac{1}{\\frac{5}{360}} = 72$ км/год."
              }
            },
            {
              id: "k2", name: "Прискорення",
              formula: "\\vec{a} = \\frac{\\vec{v} - \\vec{v}_0}{t}",
              formulaText: "a = (v - v₀) / t",
              variables: [
                { symbol: "\\vec{a}", name: "прискорення", unit: "м/с²" },
                { symbol: "\\vec{v}", name: "кінцева швидкість", unit: "м/с" },
                { symbol: "\\vec{v}_0", name: "початкова швидкість", unit: "м/с" },
                { symbol: "t", name: "час", unit: "с" }
              ],
              description: "Показує, як швидко змінюється швидкість тіла за одиницю часу.",
              pitfalls: "Якщо тіло гальмує — прискорення напрямлене ПРОТИ руху. У проекціях підставляйте $a_x = -a$.",
              example: {
                question: "Автомобіль розганяється з 0 до 72 км/год за 10 с. Знайдіть прискорення.",
                solution: "$v = 72$ км/год $= 20$ м/с, $v_0 = 0$. $a = \\frac{v - v_0}{t} = \\frac{20 - 0}{10} = 2$ м/с²."
              }
            },
            {
              id: "k3", name: "Координата при рівномірному русі",
              formula: "x = x_0 + v_x t",
              formulaText: "x = x₀ + v·t",
              variables: [
                { symbol: "x", name: "координата в момент часу t", unit: "м" },
                { symbol: "x_0", name: "початкова координата", unit: "м" },
                { symbol: "v_x", name: "проекція швидкості на OX", unit: "м/с" },
                { symbol: "t", name: "час руху", unit: "с" }
              ],
              description: "Рівняння руху для рівномірного прямолінійного руху.",
              pitfalls: "Знак $v_x$ залежить від напрямку: якщо рухається вздовж OX — додатна, проти — від'ємна.",
              example: {
                question: "Рівняння руху: $x = -10 + 5t$. Визначте початкову координату та швидкість.",
                solution: "Порівнюємо з $x = x_0 + v_x t$: $x_0 = -10$ м, $v_x = 5$ м/с."
              }
            },
            {
              id: "k4", name: "Швидкість при рівноприскореному русі",
              formula: "v_x = v_{0x} + a_x t",
              formulaText: "v = v₀ + a·t",
              variables: [
                { symbol: "v_x", name: "кінцева швидкість", unit: "м/с" },
                { symbol: "v_{0x}", name: "початкова швидкість", unit: "м/с" },
                { symbol: "a_x", name: "прискорення", unit: "м/с²" },
                { symbol: "t", name: "час", unit: "с" }
              ],
              description: "Миттєва швидкість тіла при сталому прискоренні.",
              pitfalls: "Стежте за знаками проекцій! При гальмуванні $a_x < 0$.",
              example: {
                question: "$v_x = 4 - 2t$. Яка початкова швидкість і прискорення?",
                solution: "Порівнюємо: $v_{0x} = 4$ м/с, $a_x = -2$ м/с² (гальмує)."
              }
            },
            {
              id: "k5", name: "Переміщення при рівноприскореному русі",
              formula: "s_x = v_{0x} t + \\frac{a_x t^2}{2}",
              formulaText: "s = v₀·t + a·t²/2",
              variables: [
                { symbol: "s_x", name: "переміщення", unit: "м" },
                { symbol: "v_{0x}", name: "початкова швидкість", unit: "м/с" },
                { symbol: "a_x", name: "прискорення", unit: "м/с²" },
                { symbol: "t", name: "час", unit: "с" }
              ],
              description: "Шлях/переміщення при сталому прискоренні, коли відомий час.",
              pitfalls: "Якщо рух з місця спокою ($v_0 = 0$), формула спрощується до $s = \\frac{at^2}{2}$.",
              example: {
                question: "Автомобіль розганяється з місця з прискоренням 2 м/с². Який шлях за 10 с?",
                solution: "$s = 0 \\cdot 10 + \\frac{2 \\cdot 10^2}{2} = \\frac{200}{2} = 100$ м."
              }
            },
            {
              id: "k6", name: "Безчасова формула",
              formula: "v^2 = v_0^2 + 2 a s",
              formulaText: "v² = v₀² + 2·a·s",
              variables: [
                { symbol: "v", name: "кінцева швидкість", unit: "м/с" },
                { symbol: "v_0", name: "початкова швидкість", unit: "м/с" },
                { symbol: "a", name: "прискорення", unit: "м/с²" },
                { symbol: "s", name: "переміщення", unit: "м" }
              ],
              description: "Зв'язує переміщення, швидкості та прискорення без часу.",
              pitfalls: "Найкорисніша на НМТ, коли в умові немає часу. При гальмуванні: $v^2 = v_0^2 - 2as$.",
              example: {
                question: "Поїзд гальмує з 20 м/с з прискоренням 0.5 м/с². Знайдіть гальмівний шлях.",
                solution: "$0 = 20^2 - 2 \\cdot 0.5 \\cdot s \\Rightarrow s = \\frac{400}{1} = 400$ м."
              }
            },
            {
              id: "k7", name: "Висота вільного падіння",
              formula: "h = \\frac{g t^2}{2}",
              formulaText: "h = g·t²/2",
              variables: [
                { symbol: "h", name: "висота падіння", unit: "м" },
                { symbol: "g", name: "прискорення вільного падіння (≈10)", unit: "м/с²" },
                { symbol: "t", name: "час падіння", unit: "с" }
              ],
              description: "Відстань, яку пролетить тіло, падаючи без початкової швидкості.",
              pitfalls: "На НМТ $g = 10$ м/с². Швидкість при падінні: $v = gt$.",
              example: {
                question: "Камінь падав 3 с. Яка висота?",
                solution: "$h = \\frac{10 \\cdot 9}{2} = 45$ м."
              }
            },
            {
              id: "k8", name: "Максимальна висота підйому",
              formula: "h_{\\text{max}} = \\frac{v_0^2}{2g}",
              formulaText: "h = v₀²/(2g)",
              variables: [
                { symbol: "h_{\\text{max}}", name: "максимальна висота", unit: "м" },
                { symbol: "v_0", name: "початкова швидкість кидка", unit: "м/с" },
                { symbol: "g", name: "прискорення вільного падіння", unit: "м/с²" }
              ],
              description: "Найвища точка для тіла, кинутого вертикально вгору.",
              pitfalls: "У найвищій точці $v = 0$, але прискорення все одно $g$ вниз!",
              example: {
                question: "М'яч кинули вгору з 30 м/с. Максимальна висота?",
                solution: "$h = \\frac{30^2}{2 \\cdot 10} = \\frac{900}{20} = 45$ м."
              }
            },
            {
              id: "k9", name: "Час польоту при горизонтальному кидку",
              formula: "t = \\sqrt{\\frac{2h}{g}}",
              formulaText: "t = √(2h/g)",
              variables: [
                { symbol: "t", name: "час польоту", unit: "с" },
                { symbol: "h", name: "початкова висота", unit: "м" },
                { symbol: "g", name: "прискорення вільного падіння", unit: "м/с²" }
              ],
              description: "Час перебування у повітрі при горизонтальному кидку.",
              pitfalls: "Час НЕ залежить від горизонтальної швидкості $v_0$! Два тіла з різними $v_0$ падають одночасно.",
              example: {
                question: "З висоти 20 м горизонтально кинули м'яч. Час польоту?",
                solution: "$t = \\sqrt{\\frac{2 \\cdot 20}{10}} = \\sqrt{4} = 2$ с."
              }
            },
            {
              id: "k10", name: "Дальність горизонтального кидка",
              formula: "L = v_0 \\sqrt{\\frac{2h}{g}}",
              formulaText: "L = v₀·√(2h/g)",
              variables: [
                { symbol: "L", name: "дальність польоту", unit: "м" },
                { symbol: "v_0", name: "початкова горизонтальна швидкість", unit: "м/с" },
                { symbol: "h", name: "висота", unit: "м" },
                { symbol: "g", name: "прискорення вільного падіння", unit: "м/с²" }
              ],
              description: "Горизонтальна відстань, яку пролетить тіло, кинуте горизонтально.",
              pitfalls: "Це просто добуток горизонтальної швидкості на час падіння: $L = v_0 \\cdot t$.",
              example: {
                question: "З висоти 45 м кинули камінь горизонтально зі швидкістю 20 м/с. Дальність?",
                solution: "$t = \\sqrt{\\frac{2 \\cdot 45}{10}} = 3$ с. $L = 20 \\cdot 3 = 60$ м."
              }
            },
            {
              id: "k11", name: "Кутова швидкість",
              formula: "\\omega = \\frac{2\\pi}{T} = 2\\pi\\nu",
              formulaText: "ω = 2π/T = 2πν",
              variables: [
                { symbol: "\\omega", name: "кутова швидкість", unit: "рад/с" },
                { symbol: "T", name: "період обертання", unit: "с" },
                { symbol: "\\nu", name: "частота обертання", unit: "Гц" }
              ],
              description: "Кут повороту радіус-вектора за одиницю часу.",
              pitfalls: "Період $T$ (час 1 оберту) і частота $\\nu$ — обернені: $T = 1/\\nu$.",
              example: {
                question: "Колесо робить 5 обертів за секунду. Кутова швидкість?",
                solution: "$\\omega = 2\\pi \\cdot 5 = 10\\pi \\approx 31.4$ рад/с."
              }
            },
            {
              id: "k12", name: "Лінійна швидкість руху по колу",
              formula: "v = \\omega R = \\frac{2\\pi R}{T}",
              formulaText: "v = ωR = 2πR/T",
              variables: [
                { symbol: "v", name: "лінійна швидкість", unit: "м/с" },
                { symbol: "\\omega", name: "кутова швидкість", unit: "рад/с" },
                { symbol: "R", name: "радіус кола", unit: "м" },
                { symbol: "T", name: "період обертання", unit: "с" }
              ],
              description: "Швидкість матеріальної точки по коловій траєкторії.",
              pitfalls: "Всі точки диска мають однакову $\\omega$, але різну лінійну $v$ — чим далі від осі, тим більша.",
              example: {
                question: "Лінійна швидкість точки на ободі колеса R=0.4 м, T=0.2 с?",
                solution: "$v = \\frac{2\\pi \\cdot 0.4}{0.2} = 4\\pi \\approx 12.6$ м/с."
              }
            },
            {
              id: "k13", name: "Доцентрове прискорення",
              formula: "a_{\\text{ц}} = \\frac{v^2}{R} = \\omega^2 R",
              formulaText: "aц = v²/R = ω²R",
              variables: [
                { symbol: "a_{\\text{ц}}", name: "доцентрове прискорення", unit: "м/с²" },
                { symbol: "v", name: "лінійна швидкість", unit: "м/с" },
                { symbol: "R", name: "радіус кривизни", unit: "м" },
                { symbol: "\\omega", name: "кутова швидкість", unit: "рад/с" }
              ],
              description: "Прискорення, напрямлене до центру кола, змінює лише напрямок швидкості.",
              pitfalls: "Доцентрове прискорення ⊥ до швидкості, тому робота доцентрової сили = 0.",
              example: {
                question: "Автомобіль рухається по колу R=100 м, v=20 м/с. Доцентрове прискорення?",
                solution: "$a_{\\text{ц}} = \\frac{20^2}{100} = \\frac{400}{100} = 4$ м/с²."
              }
            }
          ]
        },
        physics_dynamics: {
          name: "Динаміка",
          formulas: [
            {
              id: "d1", name: "Другий закон Ньютона",
              formula: "\\vec{F} = m \\vec{a}",
              formulaText: "F = m·a",
              variables: [
                { symbol: "\\vec{F}", name: "рівнодійна всіх сил", unit: "Н" },
                { symbol: "m", name: "маса тіла", unit: "кг" },
                { symbol: "\\vec{a}", name: "прискорення", unit: "м/с²" }
              ],
              description: "Прискорення прямо пропорційне рівнодійній силі та обернено пропорційне масі.",
              pitfalls: "$F$ — це ВЕКТОРНА СУМА всіх сил (рівнодійна). Спочатку малюйте всі сили, потім проектуйте на осі.",
              example: {
                question: "На тіло 2 кг діють дві протилежні сили 10 Н і 4 Н. Прискорення?",
                solution: "$F = 10 - 4 = 6$ Н. $a = F/m = 6/2 = 3$ м/с²."
              }
            },
            {
              id: "d2", name: "Третій закон Ньютона",
              formula: "\\vec{F}_{12} = -\\vec{F}_{21}",
              formulaText: "F₁₂ = -F₂₁",
              variables: [
                { symbol: "\\vec{F}_{12}", name: "сила дії першого тіла на друге", unit: "Н" },
                { symbol: "\\vec{F}_{21}", name: "сила дії другого тіла на перше", unit: "Н" }
              ],
              description: "Тіла діють одне на одне з силами, рівними за модулем і протилежними за напрямком.",
              pitfalls: "Ці сили прикладені до РІЗНИХ тіл, тому вони НЕ компенсують одна одну!",
              example: {
                question: "Земля притягує яблуко з силою 1 Н. Яка сила діє на Землю з боку яблука?",
                solution: "За третім законом Ньютона: яблуко притягує Землю з тією самою силою $F = 1$ Н."
              }
            },
            {
              id: "d3", name: "Закон Гука (сила пружності)",
              formula: "F_{\\text{пруж}} = k \\Delta l",
              formulaText: "F = k·Δl",
              variables: [
                { symbol: "F_{\\text{пруж}}", name: "сила пружності", unit: "Н" },
                { symbol: "k", name: "жорсткість пружини", unit: "Н/м" },
                { symbol: "\\Delta l", name: "видовження (деформація)", unit: "м" }
              ],
              description: "Сила пружності пропорційна деформації тіла.",
              pitfalls: "$\\Delta l$ має бути в метрах! Переводьте з см або мм.",
              example: {
                question: "Пружину k=200 Н/м розтягнули на 5 см. Сила пружності?",
                solution: "$\\Delta l = 0.05$ м. $F = 200 \\cdot 0.05 = 10$ Н."
              }
            },
            {
              id: "d4", name: "Сила тертя ковзання",
              formula: "F_{\\text{тр}} = \\mu N",
              formulaText: "Fтр = μ·N",
              variables: [
                { symbol: "F_{\\text{тр}}", name: "сила тертя ковзання", unit: "Н" },
                { symbol: "\\mu", name: "коефіцієнт тертя", unit: "—" },
                { symbol: "N", name: "сила реакції опори", unit: "Н" }
              ],
              description: "Сила тертя пропорційна силі нормального тиску.",
              pitfalls: "$N \\neq mg$ завжди! На похилій площині $N = mg\\cos\\alpha$, при додатковому притисканні $N = mg + F\\sin\\alpha$.",
              example: {
                question: "Тіло 5 кг на горизонтальній поверхні, μ=0.2. Сила тертя?",
                solution: "$N = mg = 50$ Н. $F_{\\text{тр}} = 0.2 \\cdot 50 = 10$ Н."
              }
            },
            {
              id: "d5", name: "Закон всесвітнього тяжіння",
              formula: "F = G \\frac{m_1 m_2}{r^2}",
              formulaText: "F = G·m₁·m₂/r²",
              variables: [
                { symbol: "F", name: "сила гравітації", unit: "Н" },
                { symbol: "G", name: "гравітаційна стала (6.67·10⁻¹¹)", unit: "Н·м²/кг²" },
                { symbol: "m_1, m_2", name: "маси тіл", unit: "кг" },
                { symbol: "r", name: "відстань між центрами тіл", unit: "м" }
              ],
              description: "Сила притягання між двома тілами.",
              pitfalls: "$r$ у квадраті! Якщо відстань збільшити у 3 рази — сила зменшиться у 9 разів.",
              example: {
                question: "Як зміниться сила тяжіння, якщо відстань збільшити у 4 рази?",
                solution: "$F \\sim 1/r^2$, тому зменшиться у $4^2 = 16$ разів."
              }
            },
            {
              id: "d6", name: "Перша космічна швидкість",
              formula: "v_1 = \\sqrt{gR}",
              formulaText: "v₁ = √(g·R)",
              variables: [
                { symbol: "v_1", name: "перша космічна швидкість", unit: "м/с" },
                { symbol: "g", name: "прискорення вільного падіння", unit: "м/с²" },
                { symbol: "R", name: "радіус планети", unit: "м" }
              ],
              description: "Мінімальна швидкість для виведення тіла на орбіту навколо планети.",
              pitfalls: "Для Землі $v_1 \\approx 7.9$ км/с. Виводиться з рівності $mg = \\frac{mv^2}{R}$.",
              example: {
                question: "Знайдіть першу космічну швидкість для Землі (R=6400 км).",
                solution: "$v_1 = \\sqrt{10 \\cdot 6.4 \\cdot 10^6} = \\sqrt{6.4 \\cdot 10^7} \\approx 8000$ м/с $= 8$ км/с."
              }
            },
            {
              id: "d7", name: "Вага тіла в ліфті",
              formula: "P = m(g \\pm a)",
              formulaText: "P = m·(g ± a)",
              variables: [
                { symbol: "P", name: "вага тіла", unit: "Н" },
                { symbol: "m", name: "маса", unit: "кг" },
                { symbol: "g", name: "прискорення вільного падіння", unit: "м/с²" },
                { symbol: "a", name: "прискорення ліфта", unit: "м/с²" }
              ],
              description: "Вага тіла змінюється при русі з прискоренням: $g+a$ (вгору), $g-a$ (вниз).",
              pitfalls: "Вага — це сила дії тіла НА ОПОРУ (а не сила тяжіння на тіло!). При $a = g$ вниз — невагомість ($P=0$).",
              example: {
                question: "Людина 70 кг у ліфті, що рухається вгору з a=2 м/с². Вага?",
                solution: "$P = 70(10 + 2) = 70 \\cdot 12 = 840$ Н."
              }
            }
          ]
        },
        preservation_laws: {
          name: "Закони збереження",
          formulas: [
            {
              id: "z1", name: "Імпульс тіла",
              formula: "\\vec{p} = m \\vec{v}",
              formulaText: "p = m·v",
              variables: [
                { symbol: "\\vec{p}", name: "імпульс тіла", unit: "кг·м/с" },
                { symbol: "m", name: "маса", unit: "кг" },
                { symbol: "\\vec{v}", name: "швидкість", unit: "м/с" }
              ],
              description: "Міра механічного руху тіла — векторна величина.",
              pitfalls: "Імпульс — вектор! При додаванні враховуйте напрямки та проектуйте на осі.",
              example: {
                question: "Імпульс кулі 10 г зі швидкістю 400 м/с?",
                solution: "$p = 0.01 \\cdot 400 = 4$ кг·м/с."
              }
            },
            {
              id: "z2", name: "Імпульс сили",
              formula: "\\vec{F} \\cdot t = \\Delta \\vec{p} = m\\vec{v} - m\\vec{v}_0",
              formulaText: "F·t = Δp = mv - mv₀",
              variables: [
                { symbol: "\\vec{F}", name: "сила", unit: "Н" },
                { symbol: "t", name: "час дії сили", unit: "с" },
                { symbol: "\\Delta \\vec{p}", name: "зміна імпульсу", unit: "кг·м/с" }
              ],
              description: "Імпульс сили дорівнює зміні імпульсу тіла (другий закон Ньютона в імпульсній формі).",
              pitfalls: "Це найзагальніший вигляд другого закону Ньютона. Використовуйте, коли маса або швидкість змінюються.",
              example: {
                question: "М'яч 0.5 кг летів зі швидкістю 10 м/с, після удару полетів назад з 8 м/с. Імпульс сили?",
                solution: "$\\Delta p = m(v_2 - v_1) = 0.5 \\cdot (8 - (-10)) = 0.5 \\cdot 18 = 9$ кг·м/с."
              }
            },
            {
              id: "z3", name: "Закон збереження імпульсу",
              formula: "m_1\\vec{v}_1 + m_2\\vec{v}_2 = m_1\\vec{v}_1' + m_2\\vec{v}_2'",
              formulaText: "m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂'",
              variables: [
                { symbol: "m_1, m_2", name: "маси тіл", unit: "кг" },
                { symbol: "\\vec{v}_1, \\vec{v}_2", name: "швидкості до взаємодії", unit: "м/с" },
                { symbol: "\\vec{v}_1', \\vec{v}_2'", name: "швидкості після взаємодії", unit: "м/с" }
              ],
              description: "У замкненій системі сума імпульсів зберігається.",
              pitfalls: "Для абсолютно непружного удару (злипання): $m_1 v_1 + m_2 v_2 = (m_1 + m_2) v_c$.",
              example: {
                question: "Вагон 30 т зі швидкістю 2 м/с зчіплюється з нерухомим вагоном 20 т. Спільна швидкість?",
                solution: "$30000 \\cdot 2 = 50000 \\cdot v \\Rightarrow v = 1.2$ м/с."
              }
            },
            {
              id: "z4", name: "Робота сили",
              formula: "A = F s \\cos\\alpha",
              formulaText: "A = F·s·cos α",
              variables: [
                { symbol: "A", name: "робота", unit: "Дж" },
                { symbol: "F", name: "сила", unit: "Н" },
                { symbol: "s", name: "переміщення", unit: "м" },
                { symbol: "\\alpha", name: "кут між F і s", unit: "°" }
              ],
              description: "Робота — скалярний добуток сили на переміщення.",
              pitfalls: "Робота тертя від'ємна ($\\alpha = 180°, \\cos 180° = -1$). Робота сили тяжіння не залежить від траєкторії!",
              example: {
                question: "Сила 50 Н тягне тіло на 10 м під кутом 60° до горизонту. Робота?",
                solution: "$A = 50 \\cdot 10 \\cdot \\cos 60° = 500 \\cdot 0.5 = 250$ Дж."
              }
            },
            {
              id: "z5", name: "Потужність",
              formula: "N = \\frac{A}{t} = F v",
              formulaText: "N = A/t = F·v",
              variables: [
                { symbol: "N", name: "потужність", unit: "Вт" },
                { symbol: "A", name: "робота", unit: "Дж" },
                { symbol: "t", name: "час", unit: "с" },
                { symbol: "F", name: "сила", unit: "Н" },
                { symbol: "v", name: "швидкість", unit: "м/с" }
              ],
              description: "Швидкість виконання роботи.",
              pitfalls: "1 кВт = 1000 Вт. 1 к.с. ≈ 735 Вт. Формула $N = Fv$ — для рівномірного руху.",
              example: {
                question: "Кран піднімає 500 кг на висоту 20 м за 50 с. Потужність?",
                solution: "$A = mgh = 500 \\cdot 10 \\cdot 20 = 100000$ Дж. $N = 100000/50 = 2000$ Вт $= 2$ кВт."
              }
            },
            {
              id: "z6", name: "Коефіцієнт корисної дії (ККД)",
              formula: "\\eta = \\frac{A_{\\text{кор}}}{A_{\\text{затр}}} \\cdot 100\\%",
              formulaText: "η = Aкор/Aзатр · 100%",
              variables: [
                { symbol: "\\eta", name: "ККД", unit: "%" },
                { symbol: "A_{\\text{кор}}", name: "корисна робота", unit: "Дж" },
                { symbol: "A_{\\text{затр}}", name: "затрачена (повна) робота", unit: "Дж" }
              ],
              description: "Відношення корисної роботи до затраченої.",
              pitfalls: "ККД завжди < 100%. Для похилої площини: $\\eta = \\frac{mgh}{Fl}$, де $l$ — довжина площини.",
              example: {
                question: "Двигун виконав 8000 Дж роботи, з яких корисної — 6000 Дж. ККД?",
                solution: "$\\eta = \\frac{6000}{8000} \\cdot 100\\% = 75\\%$."
              }
            },
            {
              id: "z7", name: "Кінетична енергія",
              formula: "E_{\\text{к}} = \\frac{mv^2}{2}",
              formulaText: "Eк = mv²/2",
              variables: [
                { symbol: "E_{\\text{к}}", name: "кінетична енергія", unit: "Дж" },
                { symbol: "m", name: "маса", unit: "кг" },
                { symbol: "v", name: "швидкість", unit: "м/с" }
              ],
              description: "Енергія руху тіла.",
              pitfalls: "Завжди ≥ 0. Залежить від $v^2$: швидкість у 2 рази більше → енергія у 4 рази більше!",
              example: {
                question: "У скільки разів зросте Eк, якщо швидкість збільшити з 100 до 300 м/с?",
                solution: "Швидкість зросла у 3 рази, отже $E_{\\text{к}}$ зросте у $3^2 = 9$ разів."
              }
            },
            {
              id: "z8", name: "Потенціальна енергія тяжіння",
              formula: "E_{\\text{п}} = mgh",
              formulaText: "Eп = mgh",
              variables: [
                { symbol: "E_{\\text{п}}", name: "потенціальна енергія", unit: "Дж" },
                { symbol: "m", name: "маса", unit: "кг" },
                { symbol: "g", name: "прискорення вільного падіння", unit: "м/с²" },
                { symbol: "h", name: "висота", unit: "м" }
              ],
              description: "Енергія взаємодії тіла з Землею.",
              pitfalls: "Висота $h$ відраховується від нульового рівня, який ви обираєте самі.",
              example: {
                question: "Тіло 2 кг на висоті 15 м. Потенціальна енергія?",
                solution: "$E_{\\text{п}} = 2 \\cdot 10 \\cdot 15 = 300$ Дж."
              }
            },
            {
              id: "z9", name: "Потенціальна енергія пружини",
              formula: "E_{\\text{п}} = \\frac{k x^2}{2}",
              formulaText: "Eп = kx²/2",
              variables: [
                { symbol: "E_{\\text{п}}", name: "потенціальна енергія пружини", unit: "Дж" },
                { symbol: "k", name: "жорсткість пружини", unit: "Н/м" },
                { symbol: "x", name: "деформація (стиск або розтяг)", unit: "м" }
              ],
              description: "Енергія, запасена в деформованій пружині.",
              pitfalls: "Ця формула працює і для стиску, і для розтягу — $x$ підноситься до квадрату.",
              example: {
                question: "Пружина k=400 Н/м стиснута на 10 см. Енергія?",
                solution: "$E_{\\text{п}} = \\frac{400 \\cdot 0.1^2}{2} = \\frac{400 \\cdot 0.01}{2} = 2$ Дж."
              }
            },
            {
              id: "z10", name: "Закон збереження механічної енергії",
              formula: "E_{\\text{к1}} + E_{\\text{п1}} = E_{\\text{к2}} + E_{\\text{п2}}",
              formulaText: "Eк1 + Eп1 = Eк2 + Eп2",
              variables: [
                { symbol: "E_{\\text{к}}", name: "кінетична енергія", unit: "Дж" },
                { symbol: "E_{\\text{п}}", name: "потенціальна енергія", unit: "Дж" }
              ],
              description: "У системі без тертя повна механічна енергія зберігається.",
              pitfalls: "Працює ТІЛЬКИ за відсутності сил тертя! З тертям: $E_{\\text{к1}} + E_{\\text{п1}} = E_{\\text{к2}} + E_{\\text{п2}} + |A_{\\text{тр}}|$.",
              example: {
                question: "Тіло падає з висоти 20 м. Швидкість біля землі?",
                solution: "$mgh = \\frac{mv^2}{2} \\Rightarrow v = \\sqrt{2gh} = \\sqrt{2 \\cdot 10 \\cdot 20} = 20$ м/с."
              }
            }
          ]
        },
        statics_hydrostatics: {
          name: "Статика та Гідростатика",
          formulas: [
            {
              id: "s1", name: "Тиск",
              formula: "p = \\frac{F}{S}",
              formulaText: "p = F/S",
              variables: [
                { symbol: "p", name: "тиск", unit: "Па" },
                { symbol: "F", name: "сила тиску", unit: "Н" },
                { symbol: "S", name: "площа поверхні", unit: "м²" }
              ],
              description: "Відношення сили, що діє перпендикулярно до поверхні, до площі цієї поверхні.",
              pitfalls: "1 атм = 101325 Па ≈ 10⁵ Па. 1 мм рт. ст. = 133 Па.",
              example: {
                question: "Людина 70 кг стоїть на лижах площею 0.5 м². Тиск на сніг?",
                solution: "$p = \\frac{mg}{S} = \\frac{700}{0.5} = 1400$ Па."
              }
            },
            {
              id: "s2", name: "Гідростатичний тиск",
              formula: "p = \\rho g h",
              formulaText: "p = ρ·g·h",
              variables: [
                { symbol: "p", name: "гідростатичний тиск", unit: "Па" },
                { symbol: "\\rho", name: "густина рідини", unit: "кг/м³" },
                { symbol: "g", name: "прискорення вільного падіння", unit: "м/с²" },
                { symbol: "h", name: "глибина", unit: "м" }
              ],
              description: "Тиск стовпа рідини залежить тільки від густини та глибини.",
              pitfalls: "НЕ залежить від форми посудини та площі дна (гідростатичний парадокс)!",
              example: {
                question: "Тиск води на глибині 10 м? (ρ=1000 кг/м³)",
                solution: "$p = 1000 \\cdot 10 \\cdot 10 = 100000$ Па $= 100$ кПа."
              }
            },
            {
              id: "s3", name: "Закон Паскаля (гідравлічний прес)",
              formula: "\\frac{F_1}{S_1} = \\frac{F_2}{S_2}",
              formulaText: "F₁/S₁ = F₂/S₂",
              variables: [
                { symbol: "F_1, F_2", name: "сили на малому та великому поршнях", unit: "Н" },
                { symbol: "S_1, S_2", name: "площі поршнів", unit: "м²" }
              ],
              description: "Тиск, прикладений до рідини, передається однаково в усіх напрямках (закон Паскаля). Гідравлічний прес дає виграш у силі.",
              pitfalls: "Виграємо у силі — програємо у відстані! $S_1 h_1 = S_2 h_2$.",
              example: {
                question: "Малий поршень 10 см², великий 200 см². Яка сила на малому, щоб підняти 400 кг?",
                solution: "$F_2 = 400 \\cdot 10 = 4000$ Н. $F_1 = 4000 \\cdot \\frac{10}{200} = 200$ Н."
              }
            },
            {
              id: "s4", name: "Сила Архімеда",
              formula: "F_{\\text{А}} = \\rho_{\\text{р}} g V_{\\text{зан}}",
              formulaText: "FА = ρрід·g·Vзан",
              variables: [
                { symbol: "F_{\\text{А}}", name: "виштовхувальна сила", unit: "Н" },
                { symbol: "\\rho_{\\text{р}}", name: "густина рідини", unit: "кг/м³" },
                { symbol: "g", name: "прискорення вільного падіння", unit: "м/с²" },
                { symbol: "V_{\\text{зан}}", name: "об'єм зануреної частини", unit: "м³" }
              ],
              description: "Виштовхувальна сила дорівнює вазі рідини в об'ємі зануреної частини тіла.",
              pitfalls: "Підставляйте густину РІДИНИ, а не тіла! Це найчастіша помилка на НМТ.",
              example: {
                question: "Тіло V=0.002 м³ повністю занурили у воду. FA?",
                solution: "$F_{\\text{А}} = 1000 \\cdot 10 \\cdot 0.002 = 20$ Н."
              }
            },
            {
              id: "s5", name: "Умова плавання тіла",
              formula: "\\rho_{\\text{т}} V_{\\text{т}} = \\rho_{\\text{р}} V_{\\text{зан}}",
              formulaText: "ρтіла·Vтіла = ρрід·Vзан",
              variables: [
                { symbol: "\\rho_{\\text{т}}", name: "густина тіла", unit: "кг/м³" },
                { symbol: "V_{\\text{т}}", name: "повний об'єм тіла", unit: "м³" },
                { symbol: "\\rho_{\\text{р}}", name: "густина рідини", unit: "кг/м³" },
                { symbol: "V_{\\text{зан}}", name: "об'єм зануреної частини", unit: "м³" }
              ],
              description: "При плаванні сила тяжіння = сила Архімеда. Тіло плаває, якщо ρтіла < ρрідини.",
              pitfalls: "Якщо $\\rho_{\\text{т}} < \\rho_{\\text{р}}$ — плаває; $\\rho_{\\text{т}} = \\rho_{\\text{р}}$ — завислий стан; $\\rho_{\\text{т}} > \\rho_{\\text{р}}$ — тоне.",
              example: {
                question: "Яка частина дерев'яного бруска (ρ=600 кг/м³) занурена у воду?",
                solution: "$\\frac{V_{\\text{зан}}}{V_{\\text{т}}} = \\frac{\\rho_{\\text{т}}}{\\rho_{\\text{р}}} = \\frac{600}{1000} = 0.6$ — тобто 60%."
              }
            },
            {
              id: "s6", name: "Момент сили",
              formula: "M = F \\cdot d",
              formulaText: "M = F·d",
              variables: [
                { symbol: "M", name: "момент сили", unit: "Н·м" },
                { symbol: "F", name: "сила", unit: "Н" },
                { symbol: "d", name: "плече сили", unit: "м" }
              ],
              description: "Характеризує обертальну дію сили.",
              pitfalls: "Плече $d$ — це перпендикуляр від осі обертання до лінії дії сили, а не відстань до точки прикладання.",
              example: {
                question: "Рівновага важеля: ліве плече 20 см, F₁=10 Н, праве плече 40 см. F₂?",
                solution: "$F_1 d_1 = F_2 d_2 \\Rightarrow 10 \\cdot 0.2 = F_2 \\cdot 0.4 \\Rightarrow F_2 = 5$ Н."
              }
            },
            {
              id: "s7", name: "Умова рівноваги важеля",
              formula: "F_1 d_1 = F_2 d_2",
              formulaText: "F₁·d₁ = F₂·d₂",
              variables: [
                { symbol: "F_1, F_2", name: "сили, що діють на важіль", unit: "Н" },
                { symbol: "d_1, d_2", name: "плечі відповідних сил", unit: "м" }
              ],
              description: "Важіль у рівновазі, коли суми моментів за і проти годинникової стрілки рівні.",
              pitfalls: "Еквівалентна формулювання: $\\frac{F_1}{F_2} = \\frac{d_2}{d_1}$. Важіль дає виграш у силі, але програш у відстані.",
              example: {
                question: "Лом довжиною 1.2 м підважує камінь. Від каменя до опори 0.2 м. Виграш у силі?",
                solution: "$\\frac{F_2}{F_1} = \\frac{d_1}{d_2} = \\frac{1.0}{0.2} = 5$ разів."
              }
            }
          ]
        }
      }
    },
    thermodynamics: {
      name: "МКТ і Термодинаміка",
      color: "var(--color-therm)",
      subtopics: {
        mkt_basics: {
          name: "Молекулярно-кінетична теорія",
          formulas: [
            {
              id: "m1", name: "Кількість речовини",
              formula: "\\nu = \\frac{m}{M} = \\frac{N}{N_A}",
              formulaText: "ν = m/M = N/Nₐ",
              variables: [
                { symbol: "\\nu", name: "кількість речовини", unit: "моль" },
                { symbol: "m", name: "маса речовини", unit: "кг" },
                { symbol: "M", name: "молярна маса", unit: "кг/моль" },
                { symbol: "N", name: "число молекул", unit: "—" },
                { symbol: "N_A", name: "число Авогадро (6.02·10²³)", unit: "моль⁻¹" }
              ],
              description: "Міра кількості структурних одиниць у речовині.",
              pitfalls: "У таблиці Менделєєва M в г/моль → ділите на 1000 для кг/моль! Наприклад, для води: $M = 18$ г/моль $= 0.018$ кг/моль.",
              example: {
                question: "Кількість речовини в 36 г води?",
                solution: "$\\nu = \\frac{0.036}{0.018} = 2$ моль."
              }
            },
            {
              id: "m2", name: "Концентрація молекул",
              formula: "n = \\frac{N}{V}",
              formulaText: "n = N/V",
              variables: [
                { symbol: "n", name: "концентрація", unit: "м⁻³" },
                { symbol: "N", name: "кількість молекул", unit: "—" },
                { symbol: "V", name: "об'єм", unit: "м³" }
              ],
              description: "Кількість молекул в одиниці об'єму.",
              pitfalls: "1 л = 10⁻³ м³. Не забувайте переводити об'єм у м³!",
              example: {
                question: "В балоні 10 л — $3 \\cdot 10^{23}$ молекул. Концентрація?",
                solution: "$n = \\frac{3 \\cdot 10^{23}}{0.01} = 3 \\cdot 10^{25}$ м⁻³."
              }
            },
            {
              id: "m3", name: "Середня кінетична енергія молекул",
              formula: "E_{\\text{к}} = \\frac{3}{2} k T",
              formulaText: "Eк = 3/2 · k · T",
              variables: [
                { symbol: "E_{\\text{к}}", name: "середня кінетична енергія", unit: "Дж" },
                { symbol: "k", name: "стала Больцмана (1.38·10⁻²³)", unit: "Дж/К" },
                { symbol: "T", name: "абсолютна температура", unit: "К" }
              ],
              description: "Середня кінетична енергія хаотичного руху молекул ідеального одноатомного газу.",
              pitfalls: "Температура обов'язково в КЕЛЬВІНАХ! $T = t°C + 273$. Для одноатомного газу коефіцієнт $3/2$.",
              example: {
                question: "Середня кінетична енергія молекул при 27°C?",
                solution: "$T = 27 + 273 = 300$ К. $E = \\frac{3}{2} \\cdot 1.38 \\cdot 10^{-23} \\cdot 300 = 6.21 \\cdot 10^{-21}$ Дж."
              }
            },
            {
              id: "m4", name: "Основне рівняння МКТ",
              formula: "p = nkT = \\frac{1}{3} n m_0 \\overline{v^2}",
              formulaText: "p = nkT",
              variables: [
                { symbol: "p", name: "тиск газу", unit: "Па" },
                { symbol: "n", name: "концентрація молекул", unit: "м⁻³" },
                { symbol: "k", name: "стала Больцмана", unit: "Дж/К" },
                { symbol: "T", name: "температура", unit: "К" },
                { symbol: "m_0", name: "маса однієї молекули", unit: "кг" }
              ],
              description: "Зв'язує макроскопічні параметри газу (тиск, температура) з мікроскопічними (маса, швидкість молекул).",
              pitfalls: "Тиск зростає і з концентрацією, і з температурою.",
              example: {
                question: "Тиск газу при n=2.5·10²⁵ м⁻³ і T=300 К?",
                solution: "$p = 2.5 \\cdot 10^{25} \\cdot 1.38 \\cdot 10^{-23} \\cdot 300 = 103500$ Па ≈ 1 атм."
              }
            },
            {
              id: "m5", name: "Зв'язок температурних шкал",
              formula: "T = t + 273",
              formulaText: "T = t°C + 273",
              variables: [
                { symbol: "T", name: "температура в Кельвінах", unit: "К" },
                { symbol: "t", name: "температура в Цельсіях", unit: "°C" }
              ],
              description: "Переведення між шкалою Цельсія і абсолютною шкалою Кельвіна.",
              pitfalls: "В усіх формулах МКТ і термодинаміки використовується ТІЛЬКИ абсолютна температура в Кельвінах!",
              example: {
                question: "Переведіть -73°C в Кельвіни.",
                solution: "$T = -73 + 273 = 200$ К."
              }
            }
          ]
        },
        isoprocesses_gas_laws: {
          name: "Ізопроцеси та газові закони",
          formulas: [
            {
              id: "g1", name: "Рівняння Менделєєва-Клапейрона",
              formula: "pV = \\nu R T = \\frac{m}{M} RT",
              formulaText: "pV = νRT = (m/M)·RT",
              variables: [
                { symbol: "p", name: "тиск газу", unit: "Па" },
                { symbol: "V", name: "об'єм", unit: "м³" },
                { symbol: "\\nu", name: "кількість речовини", unit: "моль" },
                { symbol: "R", name: "універсальна газова стала (8.314)", unit: "Дж/(моль·К)" },
                { symbol: "T", name: "температура", unit: "К" }
              ],
              description: "Рівняння стану ідеального газу — зв'язує всі його параметри.",
              pitfalls: "$R = 8.314$ Дж/(моль·К). Тиск обов'язково в Па, об'єм в м³, T в К!",
              example: {
                question: "1 моль газу при 300 К і 1 атм. Об'єм?",
                solution: "$V = \\frac{\\nu RT}{p} = \\frac{1 \\cdot 8.314 \\cdot 300}{101325} \\approx 0.0246$ м³ ≈ 24.6 л."
              }
            },
            {
              id: "g2", name: "Ізотерма (закон Бойля-Маріотта)",
              formula: "p_1 V_1 = p_2 V_2",
              formulaText: "p₁V₁ = p₂V₂ (T=const)",
              variables: [
                { symbol: "p_1, p_2", name: "тиск у станах 1 і 2", unit: "Па" },
                { symbol: "V_1, V_2", name: "об'єм у станах 1 і 2", unit: "м³" }
              ],
              description: "При сталій температурі тиск і об'єм обернено пропорційні.",
              pitfalls: "Графік p(V) — гіпербола. Чим ближче до осей — тим вища T.",
              example: {
                question: "Газ 4 л при 2 атм стиснули до 1 л. Тиск?",
                solution: "$p_2 = \\frac{p_1 V_1}{V_2} = \\frac{2 \\cdot 4}{1} = 8$ атм."
              }
            },
            {
              id: "g3", name: "Ізобара (закон Гей-Люссака)",
              formula: "\\frac{V_1}{T_1} = \\frac{V_2}{T_2}",
              formulaText: "V₁/T₁ = V₂/T₂ (p=const)",
              variables: [
                { symbol: "V_1, V_2", name: "об'єм у станах 1 і 2", unit: "м³" },
                { symbol: "T_1, T_2", name: "температура у станах 1 і 2", unit: "К" }
              ],
              description: "При сталому тиску об'єм прямо пропорційний температурі.",
              pitfalls: "Графік V(T) — пряма, що проходить через початок координат (якщо T в К).",
              example: {
                question: "Газ при 300 К має V=6 л. Об'єм при 600 К?",
                solution: "$V_2 = V_1 \\cdot \\frac{T_2}{T_1} = 6 \\cdot \\frac{600}{300} = 12$ л."
              }
            },
            {
              id: "g4", name: "Ізохора (закон Шарля)",
              formula: "\\frac{p_1}{T_1} = \\frac{p_2}{T_2}",
              formulaText: "p₁/T₁ = p₂/T₂ (V=const)",
              variables: [
                { symbol: "p_1, p_2", name: "тиск у станах 1 і 2", unit: "Па" },
                { symbol: "T_1, T_2", name: "температура у станах 1 і 2", unit: "К" }
              ],
              description: "При сталому об'ємі тиск прямо пропорційний температурі.",
              pitfalls: "Графік p(T) — пряма через початок координат. Типова задача: газ у закритій посудині.",
              example: {
                question: "Тиск газу в балоні при 27°C = 3 атм. Тиск при 127°C?",
                solution: "$T_1 = 300$ К, $T_2 = 400$ К. $p_2 = 3 \\cdot \\frac{400}{300} = 4$ атм."
              }
            },
            {
              id: "g5", name: "Об'єднаний газовий закон",
              formula: "\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}",
              formulaText: "p₁V₁/T₁ = p₂V₂/T₂",
              variables: [
                { symbol: "p_1, p_2", name: "тиск", unit: "Па" },
                { symbol: "V_1, V_2", name: "об'єм", unit: "м³" },
                { symbol: "T_1, T_2", name: "температура", unit: "К" }
              ],
              description: "Зв'язує параметри газу у двох різних станах (для незмінної кількості газу).",
              pitfalls: "Всі три ізопроцеси є частковими випадками цього закону, коли один параметр = const.",
              example: {
                question: "Газ: p₁=2 атм, V₁=3 л, T₁=300 К. Знайти V₂ при p₂=3 атм, T₂=450 К.",
                solution: "$V_2 = \\frac{p_1 V_1 T_2}{T_1 p_2} = \\frac{2 \\cdot 3 \\cdot 450}{300 \\cdot 3} = 3$ л."
              }
            }
          ]
        },
        thermodynamics_laws: {
          name: "Термодинаміка",
          formulas: [
            {
              id: "t1", name: "Внутрішня енергія ідеального газу",
              formula: "U = \\frac{3}{2} \\nu R T",
              formulaText: "U = 3/2 · νRT",
              variables: [
                { symbol: "U", name: "внутрішня енергія", unit: "Дж" },
                { symbol: "\\nu", name: "кількість речовини", unit: "моль" },
                { symbol: "R", name: "газова стала (8.314)", unit: "Дж/(моль·К)" },
                { symbol: "T", name: "температура", unit: "К" }
              ],
              description: "Внутрішня енергія ідеального одноатомного газу залежить тільки від температури.",
              pitfalls: "При ізотермі ($T = const$) внутрішня енергія НЕ змінюється: $\\Delta U = 0$.",
              example: {
                question: "Як зміниться U, якщо T зросте вдвічі?",
                solution: "$U \\sim T$, тому U також зросте вдвічі."
              }
            },
            {
              id: "t2", name: "Перший закон термодинаміки",
              formula: "Q = \\Delta U + A",
              formulaText: "Q = ΔU + A",
              variables: [
                { symbol: "Q", name: "кількість теплоти, передана газу", unit: "Дж" },
                { symbol: "\\Delta U", name: "зміна внутрішньої енергії", unit: "Дж" },
                { symbol: "A", name: "робота газу", unit: "Дж" }
              ],
              description: "Теплота = зміна внутрішньої енергії + робота газу. Закон збереження енергії для тепло процесів.",
              pitfalls: "Ізотерма: $Q = A$ ($\\Delta U=0$). Ізохора: $Q = \\Delta U$ ($A=0$). Адіабата: $0 = \\Delta U + A$ ($Q=0$).",
              example: {
                question: "Газу передали 500 Дж. Він виконав роботу 200 Дж. Зміна внутрішньої енергії?",
                solution: "$\\Delta U = Q - A = 500 - 200 = 300$ Дж."
              }
            },
            {
              id: "t3", name: "Робота газу при ізобарному процесі",
              formula: "A = p \\Delta V",
              formulaText: "A = p·ΔV",
              variables: [
                { symbol: "A", name: "робота газу", unit: "Дж" },
                { symbol: "p", name: "тиск (сталий)", unit: "Па" },
                { symbol: "\\Delta V", name: "зміна об'єму", unit: "м³" }
              ],
              description: "Робота газу при сталому тиску дорівнює площі під графіком p(V).",
              pitfalls: "На графіку p(V) робота = площа під кривою. При розширенні A > 0, при стисканні A < 0.",
              example: {
                question: "Газ при p=10⁵ Па розширився з 2 до 5 л. Робота?",
                solution: "$A = 10^5 \\cdot (5-2) \\cdot 10^{-3} = 10^5 \\cdot 3 \\cdot 10^{-3} = 300$ Дж."
              }
            },
            {
              id: "t4", name: "Кількість теплоти нагрівання",
              formula: "Q = c m \\Delta t",
              formulaText: "Q = c·m·Δt",
              variables: [
                { symbol: "Q", name: "кількість теплоти", unit: "Дж" },
                { symbol: "c", name: "питома теплоємність речовини", unit: "Дж/(кг·°C)" },
                { symbol: "m", name: "маса", unit: "кг" },
                { symbol: "\\Delta t", name: "зміна температури", unit: "°C (або К)" }
              ],
              description: "Теплота, необхідна для нагрівання (або виділена при охолодженні) тіла.",
              pitfalls: "$c$ для води = 4200 Дж/(кг·°C) — найбільша серед звичайних речовин. $\\Delta t$ можна брати і в °C, і в К (різниця однакова).",
              example: {
                question: "Скільки теплоти для нагрівання 2 кг води від 20°C до 100°C?",
                solution: "$Q = 4200 \\cdot 2 \\cdot 80 = 672000$ Дж $= 672$ кДж."
              }
            },
            {
              id: "t5", name: "Кількість теплоти плавлення",
              formula: "Q = \\lambda m",
              formulaText: "Q = λ·m",
              variables: [
                { symbol: "Q", name: "теплота плавлення", unit: "Дж" },
                { symbol: "\\lambda", name: "питома теплота плавлення", unit: "Дж/кг" },
                { symbol: "m", name: "маса речовини", unit: "кг" }
              ],
              description: "Теплота, потрібна для перетворення твердого тіла в рідину при температурі плавлення.",
              pitfalls: "Під час плавлення/кристалізації температура НЕ змінюється! Для льоду $\\lambda = 330000$ Дж/кг.",
              example: {
                question: "Скільки теплоти для плавлення 0.5 кг льоду? (λ=330 кДж/кг)",
                solution: "$Q = 330000 \\cdot 0.5 = 165000$ Дж $= 165$ кДж."
              }
            },
            {
              id: "t6", name: "Кількість теплоти пароутворення",
              formula: "Q = L m",
              formulaText: "Q = L·m",
              variables: [
                { symbol: "Q", name: "теплота пароутворення", unit: "Дж" },
                { symbol: "L", name: "питома теплота пароутворення", unit: "Дж/кг" },
                { symbol: "m", name: "маса", unit: "кг" }
              ],
              description: "Теплота для перетворення рідини в пару при температурі кипіння.",
              pitfalls: "Для води $L = 2.3 \\cdot 10^6$ Дж/кг — дуже велика! Тому опіки парою небезпечніші за окріп.",
              example: {
                question: "Скільки теплоти для випаровування 0.2 кг води?",
                solution: "$Q = 2.3 \\cdot 10^6 \\cdot 0.2 = 460000$ Дж $= 460$ кДж."
              }
            },
            {
              id: "t7", name: "Кількість теплоти згоряння палива",
              formula: "Q = q m",
              formulaText: "Q = q·m",
              variables: [
                { symbol: "Q", name: "теплота згоряння", unit: "Дж" },
                { symbol: "q", name: "питома теплота згоряння", unit: "Дж/кг" },
                { symbol: "m", name: "маса палива", unit: "кг" }
              ],
              description: "Теплота, що виділяється при повному згорянні палива.",
              pitfalls: "Для бензину $q \\approx 46 \\cdot 10^6$ Дж/кг. Часто використовується в задачах про ККД двигунів.",
              example: {
                question: "Теплота при згорянні 10 кг вугілля (q=27 МДж/кг)?",
                solution: "$Q = 27 \\cdot 10^6 \\cdot 10 = 2.7 \\cdot 10^8$ Дж $= 270$ МДж."
              }
            },
            {
              id: "t8", name: "ККД теплового двигуна",
              formula: "\\eta = \\frac{Q_1 - Q_2}{Q_1} \\cdot 100\\%",
              formulaText: "η = (Q₁ - Q₂)/Q₁ · 100%",
              variables: [
                { symbol: "\\eta", name: "ККД двигуна", unit: "%" },
                { symbol: "Q_1", name: "теплота від нагрівача", unit: "Дж" },
                { symbol: "Q_2", name: "теплота, віддана холодильнику", unit: "Дж" }
              ],
              description: "Відношення корисної роботи до теплоти, отриманої від нагрівача.",
              pitfalls: "Також $\\eta = A/Q_1$, де $A = Q_1 - Q_2$ — корисна робота.",
              example: {
                question: "Двигун отримав 1000 Дж, віддав холодильнику 600 Дж. ККД?",
                solution: "$\\eta = \\frac{1000 - 600}{1000} \\cdot 100\\% = 40\\%$."
              }
            },
            {
              id: "t9", name: "ККД циклу Карно",
              formula: "\\eta_{\\text{max}} = \\frac{T_1 - T_2}{T_1} \\cdot 100\\%",
              formulaText: "ηmax = (T₁ - T₂)/T₁ · 100%",
              variables: [
                { symbol: "\\eta_{\\text{max}}", name: "максимальний ККД", unit: "%" },
                { symbol: "T_1", name: "температура нагрівача", unit: "К" },
                { symbol: "T_2", name: "температура холодильника", unit: "К" }
              ],
              description: "Максимально можливий ККД теплового двигуна між двома температурами.",
              pitfalls: "Температура обов'язково в КЕЛЬВІНАХ! Жоден реальний двигун не перевищує ККД Карно.",
              example: {
                question: "Нагрівач 227°C, холодильник 27°C. Макс. ККД?",
                solution: "$T_1 = 500$ К, $T_2 = 300$ К. $\\eta = \\frac{500 - 300}{500} = 0.4 = 40\\%$."
              }
            },
            {
              id: "t10", name: "Рівняння теплового балансу",
              formula: "Q_{\\text{відд}} = Q_{\\text{отр}}",
              formulaText: "Qвідд = Qотр",
              variables: [
                { symbol: "Q_{\\text{відд}}", name: "теплота, віддана гарячими тілами", unit: "Дж" },
                { symbol: "Q_{\\text{отр}}", name: "теплота, отримана холодними тілами", unit: "Дж" }
              ],
              description: "У замкненій системі теплота, віддана гарячими тілами, дорівнює теплоті, отриманій холодними.",
              pitfalls: "Не забувайте про фазові переходи! Якщо лід тане → спочатку $Q = \\lambda m$, потім $Q = cm\\Delta t$.",
              example: {
                question: "200 г води при 80°C змішали з 300 г при 20°C. Кінцева температура?",
                solution: "$c \\cdot 0.2 \\cdot (80-t) = c \\cdot 0.3 \\cdot (t-20)$. $16-0.2t = 0.3t-6$. $22 = 0.5t$. $t = 44°C$."
              }
            }
          ]
        },
        phase_transitions_humidity: {
          name: "Вологість та поверхневий натяг",
          formulas: [
            {
              id: "v1", name: "Відносна вологість повітря",
              formula: "\\varphi = \\frac{p}{p_0} \\cdot 100\\% = \\frac{\\rho}{\\rho_0} \\cdot 100\\%",
              formulaText: "φ = (p/p₀)·100%",
              variables: [
                { symbol: "\\varphi", name: "відносна вологість", unit: "%" },
                { symbol: "p", name: "парціальний тиск водяної пари", unit: "Па" },
                { symbol: "p_0", name: "тиск насиченої пари при даній T", unit: "Па" }
              ],
              description: "Відношення тиску водяної пари до тиску насиченої пари при тій самій температурі.",
              pitfalls: "При точці роси (100%) починається конденсація (туман, роса).",
              example: {
                question: "При 20°C тиск пари 1400 Па, тиск насиченої 2330 Па. Вологість?",
                solution: "$\\varphi = \\frac{1400}{2330} \\cdot 100\\% \\approx 60\\%$."
              }
            },
            {
              id: "v2", name: "Сила поверхневого натягу",
              formula: "F = \\sigma l",
              formulaText: "F = σ·l",
              variables: [
                { symbol: "F", name: "сила поверхневого натягу", unit: "Н" },
                { symbol: "\\sigma", name: "коефіцієнт поверхневого натягу", unit: "Н/м" },
                { symbol: "l", name: "довжина контуру", unit: "м" }
              ],
              description: "Сила, що намагається скоротити площу поверхні рідини.",
              pitfalls: "Мильна плівка має ДВІ поверхні, тому $F = 2\\sigma l$!",
              example: {
                question: "Дротяне кільце d=10 см відривають від води (σ=0.072 Н/м). Сила відриву?",
                solution: "$F = 2\\sigma \\pi d = 2 \\cdot 0.072 \\cdot 3.14 \\cdot 0.1 \\approx 0.045$ Н."
              }
            },
            {
              id: "v3", name: "Висота підняття рідини у капілярі",
              formula: "h = \\frac{2\\sigma}{\\rho g r}",
              formulaText: "h = 2σ/(ρgr)",
              variables: [
                { symbol: "h", name: "висота підняття", unit: "м" },
                { symbol: "\\sigma", name: "коефіцієнт поверхневого натягу", unit: "Н/м" },
                { symbol: "\\rho", name: "густина рідини", unit: "кг/м³" },
                { symbol: "r", name: "радіус капіляра", unit: "м" }
              ],
              description: "Висота підняття змочуючої рідини у тонкій трубці.",
              pitfalls: "Вода в склі піднімається ($h > 0$), ртуть у склі — опускається ($h < 0$).",
              example: {
                question: "Висота води у капілярі r=0.5 мм? (σ=0.073 Н/м)",
                solution: "$h = \\frac{2 \\cdot 0.073}{1000 \\cdot 10 \\cdot 0.0005} = \\frac{0.146}{5} = 0.029$ м ≈ 2.9 см."
              }
            }
          ]
        }
      }
    },
    electrodynamics: {
      name: "Електродинаміка (Теми 1-3)",
      color: "var(--color-elec)",
      subtopics: {
        electrostatics: {
          name: "Основи електростатики",
          formulas: [
            {
              id: "e1", name: "Закон Кулона",
              formula: "F = k \\frac{|q_1||q_2|}{r^2}",
              formulaText: "F = k·|q₁|·|q₂|/r²",
              variables: [
                { symbol: "F", name: "сила взаємодії зарядів", unit: "Н" },
                { symbol: "k", name: "коефіцієнт (9·10⁹)", unit: "Н·м²/Кл²" },
                { symbol: "q_1, q_2", name: "заряди", unit: "Кл" },
                { symbol: "r", name: "відстань між зарядами", unit: "м" }
              ],
              description: "Сила між двома точковими зарядами.",
              pitfalls: "У діелектрику сила зменшується у ε разів: $F = k\\frac{|q_1||q_2|}{\\varepsilon r^2}$.",
              example: {
                question: "Два заряди по 2 мкКл на відстані 0.3 м. Сила?",
                solution: "$F = 9 \\cdot 10^9 \\cdot \\frac{(2 \\cdot 10^{-6})^2}{0.09} = 9 \\cdot 10^9 \\cdot \\frac{4 \\cdot 10^{-12}}{0.09} = 0.4$ Н."
              }
            },
            {
              id: "e2", name: "Напруженість електричного поля",
              formula: "E = \\frac{F}{q} = k \\frac{|Q|}{r^2}",
              formulaText: "E = F/q = k·|Q|/r²",
              variables: [
                { symbol: "E", name: "напруженість", unit: "В/м" },
                { symbol: "F", name: "сила на пробний заряд", unit: "Н" },
                { symbol: "q", name: "пробний заряд", unit: "Кл" },
                { symbol: "Q", name: "заряд, що створює поле", unit: "Кл" }
              ],
              description: "Силова характеристика поля — не залежить від пробного заряду.",
              pitfalls: "Напруженість — вектор! Для кількох зарядів — принцип суперпозиції: $\\vec{E} = \\vec{E}_1 + \\vec{E}_2 + ...$",
              example: {
                question: "Напруженість поля заряду 8 нКл на відстані 2 м?",
                solution: "$E = 9 \\cdot 10^9 \\cdot \\frac{8 \\cdot 10^{-9}}{4} = 18$ В/м."
              }
            },
            {
              id: "e3", name: "Потенціал точки поля",
              formula: "\\varphi = \\frac{W}{q} = k \\frac{Q}{r}",
              formulaText: "φ = W/q = k·Q/r",
              variables: [
                { symbol: "\\varphi", name: "потенціал", unit: "В" },
                { symbol: "W", name: "потенціальна енергія заряду", unit: "Дж" },
                { symbol: "q", name: "заряд", unit: "Кл" },
                { symbol: "Q", name: "заряд-джерело поля", unit: "Кл" },
                { symbol: "r", name: "відстань", unit: "м" }
              ],
              description: "Енергетична характеристика електричного поля — скалярна величина.",
              pitfalls: "Потенціал може бути і додатнім (+Q), і від'ємним (-Q). Напруга $U = \\varphi_1 - \\varphi_2$.",
              example: {
                question: "Потенціал поля заряду 10 нКл на відстані 0.3 м?",
                solution: "$\\varphi = 9 \\cdot 10^9 \\cdot \\frac{10 \\cdot 10^{-9}}{0.3} = 300$ В."
              }
            },
            {
              id: "e4", name: "Робота електричного поля",
              formula: "A = qU = q(\\varphi_1 - \\varphi_2)",
              formulaText: "A = q·U = q·(φ₁ - φ₂)",
              variables: [
                { symbol: "A", name: "робота", unit: "Дж" },
                { symbol: "q", name: "заряд", unit: "Кл" },
                { symbol: "U", name: "напруга (різниця потенціалів)", unit: "В" }
              ],
              description: "Робота поля не залежить від траєкторії — тільки від початкової і кінцевої точок.",
              pitfalls: "Позитивний заряд рухається від більшого потенціалу до меншого (вздовж силових ліній).",
              example: {
                question: "Робота 0.06 Дж при переміщенні q=2·10⁻⁴ Кл. Знайти U.",
                solution: "$U = A/q = 0.06 / (2 \\cdot 10^{-4}) = 300$ В."
              }
            },
            {
              id: "e5", name: "Зв'язок напруженості і напруги",
              formula: "E = \\frac{U}{d}",
              formulaText: "E = U/d",
              variables: [
                { symbol: "E", name: "напруженість однорідного поля", unit: "В/м" },
                { symbol: "U", name: "напруга між пластинами", unit: "В" },
                { symbol: "d", name: "відстань між пластинами", unit: "м" }
              ],
              description: "Для однорідного поля (наприклад, між пластинами конденсатора).",
              pitfalls: "Ця формула справедлива ТІЛЬКИ для однорідного поля!",
              example: {
                question: "Між пластинами конденсатора U=200 В, d=0.02 м. Напруженість?",
                solution: "$E = 200 / 0.02 = 10000$ В/м."
              }
            },
            {
              id: "e6", name: "Електроємність конденсатора",
              formula: "C = \\frac{q}{U}",
              formulaText: "C = q/U",
              variables: [
                { symbol: "C", name: "електроємність", unit: "Ф" },
                { symbol: "q", name: "заряд на пластині", unit: "Кл" },
                { symbol: "U", name: "напруга", unit: "В" }
              ],
              description: "Здатність провідників накопичувати заряд.",
              pitfalls: "1 Ф — величезна ємність. Типові значення: мкФ (10⁻⁶), нФ (10⁻⁹), пФ (10⁻¹²).",
              example: {
                question: "Конденсатор 10 мкФ заряджений до 300 В. Заряд?",
                solution: "$q = CU = 10 \\cdot 10^{-6} \\cdot 300 = 3 \\cdot 10^{-3}$ Кл = 3 мКл."
              }
            },
            {
              id: "e7", name: "Ємність плоского конденсатора",
              formula: "C = \\frac{\\varepsilon \\varepsilon_0 S}{d}",
              formulaText: "C = ε·ε₀·S/d",
              variables: [
                { symbol: "C", name: "ємність", unit: "Ф" },
                { symbol: "\\varepsilon", name: "діелектрична проникність", unit: "—" },
                { symbol: "\\varepsilon_0", name: "електрична стала (8.85·10⁻¹²)", unit: "Ф/м" },
                { symbol: "S", name: "площа пластини", unit: "м²" },
                { symbol: "d", name: "відстань між пластинами", unit: "м" }
              ],
              description: "Ємність залежить тільки від геометрії та діелектрика.",
              pitfalls: "Ємність НЕ залежить від заряду чи напруги! Збільшення S або ε — збільшує C, збільшення d — зменшує.",
              example: {
                question: "Як зміниться C, якщо S подвоїти, d зменшити у 3 рази?",
                solution: "C зросте у $2 \\cdot 3 = 6$ разів."
              }
            },
            {
              id: "e8", name: "Енергія конденсатора",
              formula: "W = \\frac{CU^2}{2} = \\frac{qU}{2} = \\frac{q^2}{2C}",
              formulaText: "W = CU²/2",
              variables: [
                { symbol: "W", name: "енергія", unit: "Дж" },
                { symbol: "C", name: "ємність", unit: "Ф" },
                { symbol: "U", name: "напруга", unit: "В" },
                { symbol: "q", name: "заряд", unit: "Кл" }
              ],
              description: "Енергія електричного поля конденсатора.",
              pitfalls: "Якщо конденсатор відключений від джерела → $q = const$. Підключений → $U = const$.",
              example: {
                question: "C=10 мкФ, U=300 В. Енергія?",
                solution: "$W = \\frac{10 \\cdot 10^{-6} \\cdot 300^2}{2} = \\frac{10^{-5} \\cdot 90000}{2} = 0.45$ Дж."
              }
            }
          ]
        },
        dc_circuits: {
          name: "Закони постійного струму",
          formulas: [
            {
              id: "c1", name: "Сила струму",
              formula: "I = \\frac{q}{t}",
              formulaText: "I = q/t",
              variables: [
                { symbol: "I", name: "сила струму", unit: "А" },
                { symbol: "q", name: "заряд", unit: "Кл" },
                { symbol: "t", name: "час", unit: "с" }
              ],
              description: "Кількість заряду, що проходить через переріз за одиницю часу.",
              pitfalls: "Через число електронів: $q = Ne$, де $e = 1.6 \\cdot 10^{-19}$ Кл.",
              example: {
                question: "За 5 с пройшов заряд 10 Кл. Сила струму?",
                solution: "$I = 10/5 = 2$ А."
              }
            },
            {
              id: "c2", name: "Закон Ома для ділянки кола",
              formula: "I = \\frac{U}{R}",
              formulaText: "I = U/R",
              variables: [
                { symbol: "I", name: "сила струму", unit: "А" },
                { symbol: "U", name: "напруга на ділянці", unit: "В" },
                { symbol: "R", name: "опір ділянки", unit: "Ом" }
              ],
              description: "Сила струму прямо пропорційна напрузі і обернено пропорційна опору.",
              pitfalls: "Це найважливіша формула електрики! Також записують як $U = IR$ або $R = U/I$.",
              example: {
                question: "U=12 В, R=4 Ом. Сила струму?",
                solution: "$I = 12/4 = 3$ А."
              }
            },
            {
              id: "c3", name: "Опір провідника",
              formula: "R = \\rho \\frac{l}{S}",
              formulaText: "R = ρ·l/S",
              variables: [
                { symbol: "R", name: "опір", unit: "Ом" },
                { symbol: "\\rho", name: "питомий опір", unit: "Ом·м" },
                { symbol: "l", name: "довжина провідника", unit: "м" },
                { symbol: "S", name: "площа перерізу", unit: "м²" }
              ],
              description: "Опір залежить від матеріалу, довжини та перерізу провідника.",
              pitfalls: "Якщо ρ дано в Ом·мм²/м, а S в мм² — переводити не потрібно.",
              example: {
                question: "Мідний дріт 100 м, S=2 мм² (ρ=0.017 Ом·мм²/м). Опір?",
                solution: "$R = 0.017 \\cdot 100/2 = 0.85$ Ом."
              }
            },
            {
              id: "c4", name: "Залежність опору від температури",
              formula: "R = R_0 (1 + \\alpha \\Delta t)",
              formulaText: "R = R₀·(1 + α·Δt)",
              variables: [
                { symbol: "R", name: "опір при температурі t", unit: "Ом" },
                { symbol: "R_0", name: "опір при 0°C", unit: "Ом" },
                { symbol: "\\alpha", name: "температурний коефіцієнт", unit: "°C⁻¹" },
                { symbol: "\\Delta t", name: "зміна температури", unit: "°C" }
              ],
              description: "Опір металів зростає з температурою.",
              pitfalls: "У напівпровідників опір ЗМЕНШУЄТЬСЯ при нагріванні — популярне теоретичне питання на НМТ!",
              example: {
                question: "R₀=10 Ом, α=0.006 °C⁻¹. Опір при 100°C?",
                solution: "$R = 10(1 + 0.006 \\cdot 100) = 10 \\cdot 1.6 = 16$ Ом."
              }
            },
            {
              id: "c5", name: "Послідовне з'єднання",
              formula: "R = R_1 + R_2 + \\ldots",
              formulaText: "R = R₁ + R₂ + ...; I=const; U=U₁+U₂",
              variables: [
                { symbol: "R", name: "загальний опір", unit: "Ом" },
                { symbol: "R_1, R_2", name: "опори окремих резисторів", unit: "Ом" }
              ],
              description: "При послідовному з'єднанні: опори додаються, струм однаковий, напруги складаються.",
              pitfalls: "Головне: $I = const$ (однаковий через кожен резистор). Загальний опір БІЛЬШИЙ за найбільший.",
              example: {
                question: "Послідовно з'єднані 3 Ом і 5 Ом. Загальний опір? При I=2 А, напруга?",
                solution: "$R = 3 + 5 = 8$ Ом. $U = IR = 2 \\cdot 8 = 16$ В."
              }
            },
            {
              id: "c6", name: "Паралельне з'єднання",
              formula: "\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}",
              formulaText: "1/R = 1/R₁ + 1/R₂; U=const; I=I₁+I₂",
              variables: [
                { symbol: "R", name: "загальний опір", unit: "Ом" },
                { symbol: "R_1, R_2", name: "опори", unit: "Ом" }
              ],
              description: "При паралельному з'єднанні: напруга однакова, струми складаються, загальний опір менший.",
              pitfalls: "Для двох: $R = \\frac{R_1 R_2}{R_1 + R_2}$. N однакових: $R = R_0/N$.",
              example: {
                question: "Паралельно: 6 Ом і 3 Ом. Загальний опір?",
                solution: "$R = \\frac{6 \\cdot 3}{6 + 3} = \\frac{18}{9} = 2$ Ом."
              }
            },
            {
              id: "c7", name: "Закон Ома для повного кола",
              formula: "I = \\frac{\\varepsilon}{R + r}",
              formulaText: "I = ε/(R + r)",
              variables: [
                { symbol: "I", name: "сила струму", unit: "А" },
                { symbol: "\\varepsilon", name: "ЕРС джерела", unit: "В" },
                { symbol: "R", name: "зовнішній опір", unit: "Ом" },
                { symbol: "r", name: "внутрішній опір джерела", unit: "Ом" }
              ],
              description: "Струм у повному колі визначається ЕРС та повним опором.",
              pitfalls: "Напруга на клемах: $U = \\varepsilon - Ir$. При КЗ ($R=0$): $I_{\\text{кз}} = \\varepsilon/r$ — максимальний струм!",
              example: {
                question: "ε=12 В, r=1 Ом, R=5 Ом. Струм і напруга на R?",
                solution: "$I = 12/(5+1) = 2$ А. $U = IR = 2 \\cdot 5 = 10$ В."
              }
            },
            {
              id: "c8", name: "Потужність струму",
              formula: "P = UI = I^2 R = \\frac{U^2}{R}",
              formulaText: "P = U·I = I²R = U²/R",
              variables: [
                { symbol: "P", name: "потужність", unit: "Вт" },
                { symbol: "U", name: "напруга", unit: "В" },
                { symbol: "I", name: "сила струму", unit: "А" },
                { symbol: "R", name: "опір", unit: "Ом" }
              ],
              description: "Швидкість перетворення електричної енергії.",
              pitfalls: "$P = I^2R$ — для послідовного (однаковий I), $P = U^2/R$ — для паралельного (однакова U).",
              example: {
                question: "Лампочка 220 В, 100 Вт. Опір нитки?",
                solution: "$R = U^2/P = 220^2/100 = 484$ Ом."
              }
            },
            {
              id: "c9", name: "Закон Джоуля-Ленца",
              formula: "Q = I^2 R t",
              formulaText: "Q = I²·R·t",
              variables: [
                { symbol: "Q", name: "теплота", unit: "Дж" },
                { symbol: "I", name: "сила струму", unit: "А" },
                { symbol: "R", name: "опір", unit: "Ом" },
                { symbol: "t", name: "час", unit: "с" }
              ],
              description: "Кількість теплоти, що виділяється в провіднику зі струмом.",
              pitfalls: "Послідовне з'єднання → $Q = I^2Rt$ (I однаковий). Паралельне → $Q = U^2t/R$ (U однакове).",
              example: {
                question: "Два паралельні резистори 10 Ом і 20 Ом. У якому більше теплоти?",
                solution: "$Q = U^2t/R$. При однаковій U більше теплоти у меншому опорі (10 Ом) — вдвічі більше."
              }
            },
            {
              id: "c10", name: "ЕРС джерела струму",
              formula: "\\varepsilon = \\frac{A_{\\text{стор}}}{q}",
              formulaText: "ε = Aстор/q",
              variables: [
                { symbol: "\\varepsilon", name: "електрорушійна сила", unit: "В" },
                { symbol: "A_{\\text{стор}}", name: "робота сторонніх сил", unit: "Дж" },
                { symbol: "q", name: "заряд", unit: "Кл" }
              ],
              description: "ЕРС — робота сторонніх сил по переміщенню одиниці заряду по повному колу.",
              pitfalls: "ЕРС дорівнює напрузі на клемах, коли зовнішнє коло розімкнуте (I = 0).",
              example: {
                question: "Батарейка виконала роботу 24 Дж, перемістивши 2 Кл. ЕРС?",
                solution: "$\\varepsilon = 24/2 = 12$ В."
              }
            }
          ]
        },
        current_media: {
          name: "Струм у різних середовищах",
          formulas: [
            {
              id: "f1", name: "Закон електролізу Фарадея",
              formula: "m = kIt = \\frac{1}{F} \\cdot \\frac{M}{n} \\cdot It",
              formulaText: "m = k·I·t",
              variables: [
                { symbol: "m", name: "маса виділеної речовини", unit: "кг" },
                { symbol: "k", name: "електрохімічний еквівалент", unit: "кг/Кл" },
                { symbol: "I", name: "сила струму", unit: "А" },
                { symbol: "t", name: "час", unit: "с" },
                { symbol: "F", name: "стала Фарадея (96500)", unit: "Кл/моль" },
                { symbol: "M", name: "молярна маса", unit: "кг/моль" },
                { symbol: "n", name: "валентність іонів", unit: "—" }
              ],
              description: "Маса речовини на електроді пропорційна заряду, що пройшов через електроліт.",
              pitfalls: "Валентність $n$ = заряд іона (Cu²⁺ → n=2). Переводьте k з мг/Кл у кг/Кл!",
              example: {
                question: "Електроліз: I=2 А, t=10 хв, k(Cu)=0.329 мг/Кл. Маса міді?",
                solution: "$m = 0.329 \\cdot 10^{-6} \\cdot 2 \\cdot 600 = 3.95 \\cdot 10^{-4}$ кг ≈ 395 мг."
              }
            }
          ]
        },
        magnetic_field: {
          name: "Магнітне поле",
          formulas: [
            {
              id: "mg1", name: "Сила Ампера",
              formula: "F_A = B I l \\sin\\alpha",
              formulaText: "FA = B·I·l·sin α",
              variables: [
                { symbol: "F_A", name: "сила Ампера", unit: "Н" },
                { symbol: "B", name: "магнітна індукція", unit: "Тл" },
                { symbol: "I", name: "сила струму", unit: "А" },
                { symbol: "l", name: "довжина провідника", unit: "м" },
                { symbol: "\\alpha", name: "кут між B і I", unit: "°" }
              ],
              description: "Сила, що діє на провідник зі струмом у магнітному полі.",
              pitfalls: "Напрям — правило лівої руки: 4 пальці вздовж I, B входить у долоню, великий палець — напрям FA.",
              example: {
                question: "Провідник 0.5 м, I=4 А, B=0.2 Тл, α=90°. Сила Ампера?",
                solution: "$F_A = 0.2 \\cdot 4 \\cdot 0.5 \\cdot \\sin 90° = 0.4$ Н."
              }
            },
            {
              id: "mg2", name: "Сила Лоренца",
              formula: "F_L = q v B \\sin\\alpha",
              formulaText: "FL = q·v·B·sin α",
              variables: [
                { symbol: "F_L", name: "сила Лоренца", unit: "Н" },
                { symbol: "q", name: "заряд частинки", unit: "Кл" },
                { symbol: "v", name: "швидкість частинки", unit: "м/с" },
                { symbol: "B", name: "магнітна індукція", unit: "Тл" },
                { symbol: "\\alpha", name: "кут між v і B", unit: "°" }
              ],
              description: "Сила, що діє на рухому заряджену частинку в магнітному полі.",
              pitfalls: "Сила Лоренца ⊥ v, тому НЕ змінює модуль швидкості і НЕ виконує роботу! Частинка рухається по колу.",
              example: {
                question: "Протон (q=1.6·10⁻¹⁹ Кл) летить зі швидкістю 10⁷ м/с перпендикулярно B=0.1 Тл. Радіус кола?",
                solution: "$qvB = mv^2/R \\Rightarrow R = \\frac{mv}{qB} = \\frac{1.67 \\cdot 10^{-27} \\cdot 10^7}{1.6 \\cdot 10^{-19} \\cdot 0.1} = 1.04$ м."
              }
            },
            {
              id: "mg3", name: "Магнітний потік",
              formula: "\\Phi = B S \\cos\\alpha",
              formulaText: "Φ = B·S·cos α",
              variables: [
                { symbol: "\\Phi", name: "магнітний потік", unit: "Вб" },
                { symbol: "B", name: "магнітна індукція", unit: "Тл" },
                { symbol: "S", name: "площа контуру", unit: "м²" },
                { symbol: "\\alpha", name: "кут між B і нормаллю до S", unit: "°" }
              ],
              description: "Кількість ліній магнітної індукції, що пронизують контур.",
              pitfalls: "Максимальний потік при α=0° (B ⊥ площині). При α=90° потік = 0.",
              example: {
                question: "B=0.5 Тл, S=0.04 м², B ⊥ площині. Магнітний потік?",
                solution: "$\\Phi = 0.5 \\cdot 0.04 \\cdot \\cos 0° = 0.02$ Вб."
              }
            }
          ]
        },
        em_induction: {
          name: "Електромагнітна індукція",
          formulas: [
            {
              id: "ei1", name: "Закон електромагнітної індукції Фарадея",
              formula: "|\\varepsilon_i| = \\frac{|\\Delta \\Phi|}{\\Delta t}",
              formulaText: "|εі| = |ΔΦ|/Δt",
              variables: [
                { symbol: "\\varepsilon_i", name: "ЕРС індукції", unit: "В" },
                { symbol: "\\Delta \\Phi", name: "зміна магнітного потоку", unit: "Вб" },
                { symbol: "\\Delta t", name: "час зміни", unit: "с" }
              ],
              description: "ЕРС індукції дорівнює швидкості зміни магнітного потоку.",
              pitfalls: "Для котушки з N витків: $\\varepsilon_i = N \\cdot \\frac{|\\Delta\\Phi|}{\\Delta t}$. Напрям — за правилом Ленца.",
              example: {
                question: "Магнітний потік через котушку (100 витків) зменшився з 0.5 до 0.1 Вб за 0.2 с. ЕРС?",
                solution: "$\\varepsilon_i = 100 \\cdot \\frac{|0.1-0.5|}{0.2} = 100 \\cdot 2 = 200$ В."
              }
            },
            {
              id: "ei2", name: "ЕРС у рухомому провіднику",
              formula: "\\varepsilon_i = B l v \\sin\\alpha",
              formulaText: "εі = B·l·v·sin α",
              variables: [
                { symbol: "\\varepsilon_i", name: "ЕРС індукції", unit: "В" },
                { symbol: "B", name: "магнітна індукція", unit: "Тл" },
                { symbol: "l", name: "довжина провідника", unit: "м" },
                { symbol: "v", name: "швидкість руху", unit: "м/с" }
              ],
              description: "ЕРС виникає, коли провідник рухається в магнітному полі.",
              pitfalls: "Максимальна ЕРС коли v ⊥ B ⊥ l (α=90°).",
              example: {
                question: "Провідник 1 м рухається зі швидкістю 5 м/с ⊥ B=0.4 Тл. ЕРС?",
                solution: "$\\varepsilon_i = 0.4 \\cdot 1 \\cdot 5 = 2$ В."
              }
            },
            {
              id: "ei3", name: "Індуктивність та самоіндукція",
              formula: "\\varepsilon_{\\text{сі}} = -L \\frac{\\Delta I}{\\Delta t}",
              formulaText: "εсі = -L·ΔI/Δt",
              variables: [
                { symbol: "\\varepsilon_{\\text{сі}}", name: "ЕРС самоіндукції", unit: "В" },
                { symbol: "L", name: "індуктивність котушки", unit: "Гн" },
                { symbol: "\\Delta I", name: "зміна сили струму", unit: "А" },
                { symbol: "\\Delta t", name: "час зміни", unit: "с" }
              ],
              description: "ЕРС самоіндукції протидіє зміні струму в котушці.",
              pitfalls: "Знак «−» означає, що ЕРС самоіндукції ПРОТИДІЄ зміні струму (аналог інерції).",
              example: {
                question: "L=2 Гн, струм зменшився з 5 А до 1 А за 0.1 с. ЕРС самоіндукції?",
                solution: "$|\\varepsilon_{\\text{сі}}| = 2 \\cdot \\frac{|1-5|}{0.1} = 2 \\cdot 40 = 80$ В."
              }
            },
            {
              id: "ei4", name: "Енергія магнітного поля котушки",
              formula: "W = \\frac{LI^2}{2}",
              formulaText: "W = L·I²/2",
              variables: [
                { symbol: "W", name: "енергія магнітного поля", unit: "Дж" },
                { symbol: "L", name: "індуктивність", unit: "Гн" },
                { symbol: "I", name: "сила струму", unit: "А" }
              ],
              description: "Енергія, запасена в магнітному полі котушки зі струмом.",
              pitfalls: "Аналогічна формулі $W = \\frac{CU^2}{2}$ для конденсатора.",
              example: {
                question: "L=0.5 Гн, I=4 А. Енергія магнітного поля?",
                solution: "$W = \\frac{0.5 \\cdot 16}{2} = 4$ Дж."
              }
            }
          ]
        }
      }
    },
    oscillations_waves: {
      name: "Коливання, хвилі, оптика",
      color: "var(--color-waves)",
      subtopics: {
        mechanical_oscillations: {
          name: "Механічні коливання",
          formulas: [
            {
              id: "o1", name: "Період коливань пружинного маятника",
              formula: "T = 2\\pi \\sqrt{\\frac{m}{k}}",
              formulaText: "T = 2π·√(m/k)",
              variables: [
                { symbol: "T", name: "період коливань", unit: "с" },
                { symbol: "m", name: "маса вантажу", unit: "кг" },
                { symbol: "k", name: "жорсткість пружини", unit: "Н/м" }
              ],
              description: "Час одного повного коливання для вантажу на пружині.",
              pitfalls: "Період НЕ залежить від амплітуди! Залежить тільки від m і k.",
              example: {
                question: "m=0.4 кг, k=100 Н/м. Період коливань?",
                solution: "$T = 2\\pi \\sqrt{\\frac{0.4}{100}} = 2\\pi \\cdot 0.063 \\approx 0.4$ с."
              }
            },
            {
              id: "o2", name: "Період коливань математичного маятника",
              formula: "T = 2\\pi \\sqrt{\\frac{l}{g}}",
              formulaText: "T = 2π·√(l/g)",
              variables: [
                { symbol: "T", name: "період коливань", unit: "с" },
                { symbol: "l", name: "довжина нитки", unit: "м" },
                { symbol: "g", name: "прискорення вільного падіння", unit: "м/с²" }
              ],
              description: "Час одного повного коливання кульки на нитці.",
              pitfalls: "Період НЕ залежить від маси та амплітуди (при малих кутах)! На Місяці (g менше) маятник гойдається повільніше.",
              example: {
                question: "Маятник l=1 м. Період на Землі (g=10)?",
                solution: "$T = 2\\pi\\sqrt{\\frac{1}{10}} = 2\\pi \\cdot 0.316 \\approx 2$ с."
              }
            },
            {
              id: "o3", name: "Частота і період",
              formula: "\\nu = \\frac{1}{T}",
              formulaText: "ν = 1/T",
              variables: [
                { symbol: "\\nu", name: "частота", unit: "Гц" },
                { symbol: "T", name: "період", unit: "с" }
              ],
              description: "Частота — кількість повних коливань за 1 секунду.",
              pitfalls: "N коливань за час t: $\\nu = N/t$, $T = t/N$.",
              example: {
                question: "За 10 с маятник зробив 20 коливань. Частота і період?",
                solution: "$\\nu = 20/10 = 2$ Гц, $T = 1/2 = 0.5$ с."
              }
            },
            {
              id: "o4", name: "Період коливань у LC-контурі",
              formula: "T = 2\\pi \\sqrt{LC}",
              formulaText: "T = 2π·√(LC)",
              variables: [
                { symbol: "T", name: "період електромагнітних коливань", unit: "с" },
                { symbol: "L", name: "індуктивність котушки", unit: "Гн" },
                { symbol: "C", name: "ємність конденсатора", unit: "Ф" }
              ],
              description: "Формула Томсона — період вільних електромагнітних коливань у контурі.",
              pitfalls: "Енергія переходить між конденсатором ($W_E = CU^2/2$) і котушкою ($W_B = LI^2/2$).",
              example: {
                question: "L=0.1 Гн, C=10 мкФ. Період і частота коливань?",
                solution: "$T = 2\\pi\\sqrt{0.1 \\cdot 10^{-5}} = 2\\pi \\cdot 10^{-3} \\approx 6.28$ мс. $\\nu \\approx 159$ Гц."
              }
            }
          ]
        },
        waves: {
          name: "Хвилі",
          formulas: [
            {
              id: "w1", name: "Швидкість хвилі",
              formula: "v = \\lambda \\nu = \\frac{\\lambda}{T}",
              formulaText: "v = λ·ν = λ/T",
              variables: [
                { symbol: "v", name: "швидкість хвилі", unit: "м/с" },
                { symbol: "\\lambda", name: "довжина хвилі", unit: "м" },
                { symbol: "\\nu", name: "частота", unit: "Гц" },
                { symbol: "T", name: "період", unit: "с" }
              ],
              description: "Зв'язок між швидкістю, довжиною та частотою хвилі.",
              pitfalls: "Частота НЕ змінюється при переході хвилі з одного середовища в інше! Змінюються v і λ.",
              example: {
                question: "Довжина хвилі 0.5 м, частота 440 Гц. Швидкість?",
                solution: "$v = 0.5 \\cdot 440 = 220$ м/с."
              }
            },
            {
              id: "w2", name: "Швидкість електромагнітних хвиль",
              formula: "c = 3 \\cdot 10^8 \\text{ м/с}",
              formulaText: "c = 3·10⁸ м/с",
              variables: [
                { symbol: "c", name: "швидкість світла у вакуумі", unit: "м/с" }
              ],
              description: "Швидкість всіх електромагнітних хвиль у вакуумі однакова.",
              pitfalls: "Для ЕМ хвиль: $c = \\lambda \\nu$. Звук — НЕ ЕМ хвиля! Звук ~340 м/с у повітрі.",
              example: {
                question: "Радіостанція працює на частоті 100 МГц. Довжина хвилі?",
                solution: "$\\lambda = c/\\nu = 3 \\cdot 10^8 / (10^8) = 3$ м."
              }
            }
          ]
        },
        optics: {
          name: "Оптика",
          formulas: [
            {
              id: "op1", name: "Закон відбивання світла",
              formula: "\\alpha = \\beta",
              formulaText: "α = β",
              variables: [
                { symbol: "\\alpha", name: "кут падіння", unit: "°" },
                { symbol: "\\beta", name: "кут відбивання", unit: "°" }
              ],
              description: "Кут падіння дорівнює куту відбивання. Промені лежать в одній площині з нормаллю.",
              pitfalls: "Кути вимірюються від НОРМАЛІ до поверхні, а не від самої поверхні!",
              example: {
                question: "Промінь падає під кутом 30° до дзеркала. Кут відбивання від нормалі?",
                solution: "Кут падіння від нормалі = 90° - 30° = 60°. Кут відбивання = 60°."
              }
            },
            {
              id: "op2", name: "Закон заломлення (Снеліуса)",
              formula: "\\frac{\\sin \\alpha}{\\sin \\gamma} = n_{21} = \\frac{n_2}{n_1}",
              formulaText: "sin α / sin γ = n₂/n₁",
              variables: [
                { symbol: "\\alpha", name: "кут падіння", unit: "°" },
                { symbol: "\\gamma", name: "кут заломлення", unit: "°" },
                { symbol: "n_1, n_2", name: "показники заломлення середовищ", unit: "—" }
              ],
              description: "При переході з менш оптично густого середовища в більш густе — промінь наближається до нормалі.",
              pitfalls: "Повне внутрішнє відбивання: $\\sin \\alpha_{\\text{гр}} = \\frac{n_2}{n_1}$ (тільки з гущого в менш густе!).",
              example: {
                question: "Промінь із повітря (n=1) падає на скло (n=1.5) під кутом 30°. Кут заломлення?",
                solution: "$\\sin\\gamma = \\frac{n_1}{n_2}\\sin\\alpha = \\frac{1}{1.5}\\sin 30° = \\frac{0.5}{1.5} \\approx 0.333$. $\\gamma \\approx 19.5°$."
              }
            },
            {
              id: "op3", name: "Формула тонкої лінзи",
              formula: "\\frac{1}{F} = \\frac{1}{d} + \\frac{1}{f}",
              formulaText: "1/F = 1/d + 1/f",
              variables: [
                { symbol: "F", name: "фокусна відстань", unit: "м" },
                { symbol: "d", name: "відстань від предмета до лінзи", unit: "м" },
                { symbol: "f", name: "відстань від лінзи до зображення", unit: "м" }
              ],
              description: "Зв'язок між відстанями від предмета та зображення до лінзи.",
              pitfalls: "Оптична сила $D = 1/F$ [діоптрії]. Для розсіювальної лінзи F < 0.",
              example: {
                question: "Предмет на відстані 30 см від лінзи з F=20 см. Де зображення?",
                solution: "$\\frac{1}{f} = \\frac{1}{F} - \\frac{1}{d} = \\frac{1}{20} - \\frac{1}{30} = \\frac{1}{60}$. $f = 60$ см."
              }
            },
            {
              id: "op4", name: "Збільшення лінзи",
              formula: "\\Gamma = \\frac{H}{h} = \\frac{f}{d}",
              formulaText: "Γ = H/h = f/d",
              variables: [
                { symbol: "\\Gamma", name: "лінійне збільшення", unit: "—" },
                { symbol: "H", name: "висота зображення", unit: "м" },
                { symbol: "h", name: "висота предмета", unit: "м" },
                { symbol: "f", name: "відстань до зображення", unit: "м" },
                { symbol: "d", name: "відстань до предмета", unit: "м" }
              ],
              description: "Відношення розміру зображення до розміру предмета.",
              pitfalls: "Якщо Γ > 1 — збільшене зображення, Γ < 1 — зменшене.",
              example: {
                question: "Предмет 5 см, d=30 см, f=60 см. Розмір зображення?",
                solution: "$\\Gamma = f/d = 60/30 = 2$. $H = \\Gamma \\cdot h = 2 \\cdot 5 = 10$ см."
              }
            },
            {
              id: "op5", name: "Інтерференція: умова максимуму",
              formula: "\\Delta = k \\lambda",
              formulaText: "Δ = k·λ (k = 0, 1, 2, ...)",
              variables: [
                { symbol: "\\Delta", name: "різниця ходу", unit: "м" },
                { symbol: "k", name: "номер максимуму", unit: "—" },
                { symbol: "\\lambda", name: "довжина хвилі", unit: "м" }
              ],
              description: "Підсилення хвиль при різниці ходу, кратній цілій довжині хвилі.",
              pitfalls: "Мінімум (гасіння): $\\Delta = (2k+1)\\frac{\\lambda}{2}$.",
              example: {
                question: "λ=600 нм. Яка різниця ходу для 3-го максимуму?",
                solution: "$\\Delta = 3 \\cdot 600 = 1800$ нм = 1.8 мкм."
              }
            },
            {
              id: "op6", name: "Дифракційна ґратка",
              formula: "d \\sin \\varphi = k \\lambda",
              formulaText: "d·sin φ = k·λ",
              variables: [
                { symbol: "d", name: "період ґратки", unit: "м" },
                { symbol: "\\varphi", name: "кут дифракції", unit: "°" },
                { symbol: "k", name: "порядок максимуму", unit: "—" },
                { symbol: "\\lambda", name: "довжина хвилі", unit: "м" }
              ],
              description: "Умова головних максимумів при дифракції на ґратці.",
              pitfalls: "Період ґратки: $d = 1/N$, де N — число штрихів на 1 м. $\\sin\\varphi \\leq 1$!",
              example: {
                question: "Ґратка 100 штрихів/мм. Кут 1-го максимуму для λ=500 нм?",
                solution: "$d = 1/100000 = 10^{-5}$ м. $\\sin\\varphi = \\frac{\\lambda}{d} = \\frac{5 \\cdot 10^{-7}}{10^{-5}} = 0.05$. $\\varphi \\approx 2.87°$."
              }
            }
          ]
        }
      }
    },
    quantum_nuclear: {
      name: "Квантова та ядерна фізика",
      color: "var(--color-quantum)",
      subtopics: {
        quantum_optics: {
          name: "Квантова оптика",
          formulas: [
            {
              id: "q1", name: "Енергія фотона",
              formula: "E = h\\nu = \\frac{hc}{\\lambda}",
              formulaText: "E = h·ν = hc/λ",
              variables: [
                { symbol: "E", name: "енергія фотона", unit: "Дж або еВ" },
                { symbol: "h", name: "стала Планка (6.63·10⁻³⁴)", unit: "Дж·с" },
                { symbol: "\\nu", name: "частота", unit: "Гц" },
                { symbol: "\\lambda", name: "довжина хвилі", unit: "м" },
                { symbol: "c", name: "швидкість світла", unit: "м/с" }
              ],
              description: "Світло складається з квантів (фотонів) з дискретною енергією.",
              pitfalls: "1 еВ = 1.6·10⁻¹⁹ Дж. Червоне світло — менша енергія, фіолетове — більша.",
              example: {
                question: "Довжина хвилі 500 нм. Енергія фотона?",
                solution: "$E = \\frac{6.63 \\cdot 10^{-34} \\cdot 3 \\cdot 10^8}{5 \\cdot 10^{-7}} = 3.98 \\cdot 10^{-19}$ Дж $\\approx 2.49$ еВ."
              }
            },
            {
              id: "q2", name: "Рівняння Ейнштейна для фотоефекту",
              formula: "h\\nu = A_{\\text{вих}} + \\frac{m_e v^2_{\\text{max}}}{2}",
              formulaText: "hν = Aвих + Eк(max)",
              variables: [
                { symbol: "h\\nu", name: "енергія фотона", unit: "Дж" },
                { symbol: "A_{\\text{вих}}", name: "робота виходу", unit: "Дж або еВ" },
                { symbol: "\\frac{m_e v^2_{\\text{max}}}{2}", name: "максимальна кінетична енергія електрона", unit: "Дж" }
              ],
              description: "Енергія фотона витрачається на вирівання електрона та надання йому кінетичної енергії.",
              pitfalls: "Червона межа: $\\nu_{\\text{min}} = A_{\\text{вих}}/h$ або $\\lambda_{\\text{max}} = hc/A_{\\text{вих}}$. Нижче — фотоефекту немає!",
              example: {
                question: "Aвих = 2 еВ, hν = 5 еВ. Максимальна кінетична енергія e⁻?",
                solution: "$E_{\\text{к}} = h\\nu - A_{\\text{вих}} = 5 - 2 = 3$ еВ $= 4.8 \\cdot 10^{-19}$ Дж."
              }
            },
            {
              id: "q3", name: "Червона межа фотоефекту",
              formula: "\\nu_{\\text{min}} = \\frac{A_{\\text{вих}}}{h}, \\quad \\lambda_{\\text{max}} = \\frac{hc}{A_{\\text{вих}}}",
              formulaText: "νmin = Aвих/h; λmax = hc/Aвих",
              variables: [
                { symbol: "\\nu_{\\text{min}}", name: "мінімальна частота фотоефекту", unit: "Гц" },
                { symbol: "\\lambda_{\\text{max}}", name: "максимальна довжина хвилі", unit: "м" },
                { symbol: "A_{\\text{вих}}", name: "робота виходу", unit: "Дж" }
              ],
              description: "Мінімальна частота (максимальна довжина хвилі), при якій ще можливий фотоефект.",
              pitfalls: "При ν < νmin фотоефект НЕМОЖЛИВИЙ незалежно від інтенсивності світла!",
              example: {
                question: "Aвих = 4.5 еВ. Червона межа в нм?",
                solution: "$\\lambda_{\\text{max}} = \\frac{6.63 \\cdot 10^{-34} \\cdot 3 \\cdot 10^8}{4.5 \\cdot 1.6 \\cdot 10^{-19}} = 276$ нм (УФ)."
              }
            },
            {
              id: "q4", name: "Довжина хвилі де Бройля",
              formula: "\\lambda = \\frac{h}{mv} = \\frac{h}{p}",
              formulaText: "λ = h/(mv) = h/p",
              variables: [
                { symbol: "\\lambda", name: "довжина хвилі де Бройля", unit: "м" },
                { symbol: "h", name: "стала Планка", unit: "Дж·с" },
                { symbol: "m", name: "маса частинки", unit: "кг" },
                { symbol: "v", name: "швидкість частинки", unit: "м/с" }
              ],
              description: "Кожна рухома частинка має хвильові властивості.",
              pitfalls: "Чим більша маса або швидкість — тим менша λ. Для макротіл λ непомітно мала.",
              example: {
                question: "Електрон (m=9.1·10⁻³¹ кг) летить зі швидкістю 10⁶ м/с. Довжина хвилі?",
                solution: "$\\lambda = \\frac{6.63 \\cdot 10^{-34}}{9.1 \\cdot 10^{-31} \\cdot 10^6} = 7.3 \\cdot 10^{-10}$ м ≈ 0.73 нм."
              }
            }
          ]
        },
        nuclear_physics: {
          name: "Ядерна фізика",
          formulas: [
            {
              id: "n1", name: "Закон радіоактивного розпаду",
              formula: "N = N_0 \\cdot 2^{-t/T_{1/2}}",
              formulaText: "N = N₀ · 2^(-t/T½)",
              variables: [
                { symbol: "N", name: "кількість нерозпавшихся ядер", unit: "—" },
                { symbol: "N_0", name: "початкова кількість ядер", unit: "—" },
                { symbol: "t", name: "час", unit: "с" },
                { symbol: "T_{1/2}", name: "період напіврозпаду", unit: "с" }
              ],
              description: "Кількість радіоактивних ядер зменшується вдвічі за кожен період напіврозпаду.",
              pitfalls: "За 1 T½ залишається 1/2, за 2 — 1/4, за 3 — 1/8 і т.д. Також $m = m_0 \\cdot 2^{-t/T_{1/2}}$.",
              example: {
                question: "Період напіврозпаду 10 діб. Яка частка залишиться через 30 діб?",
                solution: "$N/N_0 = 2^{-30/10} = 2^{-3} = 1/8$ — залишиться 12.5%."
              }
            },
            {
              id: "n2", name: "Дефект мас та енергія зв'язку",
              formula: "E_{\\text{зв}} = \\Delta m \\cdot c^2",
              formulaText: "Eзв = Δm · c²",
              variables: [
                { symbol: "E_{\\text{зв}}", name: "енергія зв'язку", unit: "Дж або МеВ" },
                { symbol: "\\Delta m", name: "дефект мас", unit: "кг або а.о.м." },
                { symbol: "c", name: "швидкість світла", unit: "м/с" }
              ],
              description: "Маса ядра менша за суму мас нуклонів. Різниця — дефект мас, він визначає енергію зв'язку.",
              pitfalls: "1 а.о.м. = 931.5 МеВ/c². Чим більша питома енергія зв'язку — тим стабільніше ядро.",
              example: {
                question: "Дефект мас ядра гелію 0.03 а.о.м. Енергія зв'язку?",
                solution: "$E_{\\text{зв}} = 0.03 \\cdot 931.5 \\approx 28$ МеВ."
              }
            },
            {
              id: "n3", name: "Альфа-розпад",
              formula: "^A_Z X \\rightarrow ^{A-4}_{Z-2} Y + ^4_2 He",
              formulaText: "ᴬzX → ᴬ⁻⁴z₋₂Y + ⁴₂He",
              variables: [
                { symbol: "A", name: "масове число", unit: "—" },
                { symbol: "Z", name: "зарядове число (протони)", unit: "—" }
              ],
              description: "Ядро випускає альфа-частинку (ядро гелію): A зменшується на 4, Z — на 2.",
              pitfalls: "Альфа-частинка = ⁴₂He = 2 протони + 2 нейтрони.",
              example: {
                question: "²²⁶₈₈Ra → ? + ⁴₂He. Яке ядро утворюється?",
                solution: "A = 226-4 = 222, Z = 88-2 = 86. Утворюється ²²²₈₆Rn (радон)."
              }
            },
            {
              id: "n4", name: "Бета-розпад",
              formula: "^A_Z X \\rightarrow ^{A}_{Z+1} Y + ^{\\;\\;0}_{-1} e",
              formulaText: "ᴬzX → ᴬz₊₁Y + ⁰₋₁e",
              variables: [
                { symbol: "A", name: "масове число (не змінюється)", unit: "—" },
                { symbol: "Z", name: "зарядове число (збільшується на 1)", unit: "—" }
              ],
              description: "Нейтрон перетворюється на протон + електрон. A не змінюється, Z збільшується на 1.",
              pitfalls: "Також випускається антинейтрино. Бета-частинка — це електрон.",
              example: {
                question: "¹⁴₆C → ? + ⁰₋₁e. Яке ядро?",
                solution: "A = 14, Z = 6+1 = 7. Утворюється ¹⁴₇N (азот)."
              }
            },
            {
              id: "n5", name: "Енергія зв'язку: E = mc²",
              formula: "E = mc^2",
              formulaText: "E = m·c²",
              variables: [
                { symbol: "E", name: "енергія", unit: "Дж" },
                { symbol: "m", name: "маса", unit: "кг" },
                { symbol: "c", name: "швидкість світла (3·10⁸)", unit: "м/с" }
              ],
              description: "Фундаментальна формула СТВ: маса і енергія еквівалентні.",
              pitfalls: "Навіть невелика маса дає величезну енергію! 1 кг → 9·10¹⁶ Дж ≈ 21.5 Мт ТНТ.",
              example: {
                question: "Яка енергія 1 г речовини?",
                solution: "$E = 10^{-3} \\cdot (3 \\cdot 10^8)^2 = 9 \\cdot 10^{13}$ Дж = 90 ТДж."
              }
            }
          ]
        },
        stv: {
          name: "Спеціальна теорія відносності",
          formulas: [
            {
              id: "stv1", name: "Постулати Ейнштейна",
              formula: "c = \\text{const}",
              formulaText: "c = const для всіх інерціальних систем",
              variables: [
                { symbol: "c", name: "швидкість світла", unit: "м/с" }
              ],
              description: "1) Усі фізичні закони однакові в усіх ІСВ. 2) Швидкість світла у вакуумі однакова в усіх ІСВ.",
              pitfalls: "Швидкість тіла НЕ може перевищити c! При v→c маса зростає: $m = \\frac{m_0}{\\sqrt{1-v^2/c^2}}$.",
              example: {
                question: "Чому не можна розігнати тіло до швидкості світла?",
                solution: "При $v \\to c$ маса $m \\to \\infty$, тому потрібна нескінченна енергія."
              }
            }
          ]
        }
      }
    }
  }
};
