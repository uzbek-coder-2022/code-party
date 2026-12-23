// [question in en, uz, ru], correct, wrong...
const QUIZ=`Which keyword declares a constant in JavaScript?|Qaysi kalit so‘z JavaScriptda o‘zgarmas e’lon qiladi?|Какое слово объявляет константу в JavaScript?|const|var|let|static
Which structure is first in, first out?|Qaysi tuzilmada birinchi kirgan birinchi chiqadi?|Какая структура работает по принципу FIFO?|Queue|Stack|Tree|Set
Which structure is last in, first out?|Qaysi tuzilmada oxirgi kirgan birinchi chiqadi?|Какая структура работает по принципу LIFO?|Stack|Queue|Array|Graph
Time complexity of binary search?|Ikkilik qidiruv murakkabligi?|Сложность бинарного поиска?|O(log n)|O(n)|O(n²)|O(1)
Which symbol starts a comment in Python?|Pythonda izoh qaysi belgidan boshlanadi?|С какого знака начинается комментарий в Python?|#|//|--|**
What does typeof [] return?|typeof [] nima qaytaradi?|Что вернёт typeof []?|"object"|"array"|"list"|"undefined"
Which CSS property changes text color?|Matn rangini qaysi CSS xususiyati o‘zgartiradi?|Какое CSS-свойство меняет цвет текста?|color|font-color|text-color|foreground
Which command saves staged changes?|Tayyorlangan o‘zgarishlarni qaysi buyruq saqlaydi?|Какая команда сохраняет подготовленные изменения?|git commit|git push|git add|git save
Which HTTP status means Not Found?|Qaysi HTTP kodi “topilmadi” degani?|Какой HTTP-код значит «не найдено»?|404|200|500|301
A function that calls itself is using…|O‘zini chaqiruvchi funksiya bu…|Функция, вызывающая себя, это…|Recursion|Iteration|Inheritance|Compilation
Which type is immutable in Python?|Pythonda qaysi tur o‘zgarmaydi?|Какой тип в Python неизменяемый?|tuple|list|dict|set
Which SQL command reads data?|Ma’lumotni qaysi SQL buyrug‘i o‘qiydi?|Какая команда SQL читает данные?|SELECT|UPDATE|INSERT|DROP
What is the first array index?|Massivning birinchi indeksi?|Первый индекс массива?|0|1|-1|any
Which tag creates a link in HTML?|HTMLda havola qaysi teg bilan yaratiladi?|Каким тегом создают ссылку в HTML?|<a>|<link>|<href>|<url>
Binary 1010 equals…|Ikkilik 1010 nechaga teng?|Двоичное 1010 равно…|10|8|12|5
Which is NOT a programming language?|Qaysi biri dasturlash tili EMAS?|Что НЕ является языком программирования?|HTML|Java|Rust|Go
Which operator checks strict equality in JS?|JSda qat’iy tenglik operatori?|Оператор строгого равенства в JS?|===|==|=|!=
Worst case of quicksort?|Tez saralashning eng yomon holati?|Худший случай быстрой сортировки?|O(n²)|O(n)|O(log n)|O(1)`.split('\n').map(l=>{const a=l.split('|');return [a.slice(0,3),...a.slice(3)]});
// Solve: code, answer
const SOLVE=[['x = 5\nx = x * 2 + 1\nprint(x)','11'],['print(17 % 5)','2'],['s = 0\nfor i in range(4):\n    s += i\nprint(s)','6'],['a = [3, 1, 4]\nprint(a[-1] + len(a))','7'],['print("ha" * 3)','hahaha'],['n = 1\nwhile n < 20:\n    n *= 3\nprint(n)','27'],['def f(n):\n    return 1 if n < 2 else n * f(n-1)\nprint(f(4))','24'],['print(10 // 3)','3'],['print(2 ** 5)','32'],['print(len("code"))','4'],['a = [1, 2, 3]\nprint(sum(a) * 2)','12'],['x = 4\nif x % 2 == 0:\n    x += 3\nprint(x)','7'],['print("Python"[1])','y'],['print(max(3, 9, 2) - min(3, 9, 2))','7'],['s = "abc"\nprint(s[::-1])','cba'],['print(list(range(2, 9, 3))[-1])','8']];
// Mini game A: tap lines in the right order
const ORDER=[['def add(a, b):','    total = a + b','    return total','print(add(2, 3))'],['i = 0','while i < 3:','    print(i)','    i += 1'],['x = 10','if x > 5:','    x -= 5','print(x)'],['names = []','names.append("Ali")','names.append("Vali")','print(len(names))'],['nums = [5, 2, 8]','nums.sort()','biggest = nums[-1]','print(biggest)']];
// Mini game B: find the buggy line (index)
const BUG=[[['name = "Ali"','print("Hi " + nme)'],1],[['for i in range(3)','    print(i)'],0],[['function f(a) {','  retrun a;','}'],1],[['total = 0','for n in [1, 2, 3]:','    total =+ n','print(total)'],2],[['age = 18','if age = 18:','    print("adult")'],1],[['const list = [1, 2];','for (let i = 0; i <= list.length; i++)','  console.log(list[i]);'],1],[['def square(x):','    x * x','print(square(3))'],1]];

const MATH={
quiz:[['7 × 8 = ?','56','54','63','48'],['15% × 200 = ?','30','15','20','35'],['√144 = ?','12','14','11','72'],['2⁵ = ?','32','10','25','16'],['3/4 + 1/8 = ?','7/8','4/12','1/2','5/8'],['180° − 65° − 45° = ?','70°','80°','60°','90°'],['π ≈ ?','3.14','2.72','1.62','3.41'],['5! = ?','120','25','60','100'],['(−3) × (−4) = ?','12','−12','−7','7'],['LCM(4, 6) = ?','12','24','2','10']],
solve:[['12 + 5 × 3 = ?','27'],['3x + 4 = 19, x = ?','5'],['144 ÷ 12 + 9 = ?','21'],['x² = 81, x > 0','9'],['(8 + 4) × (7 − 2) = ?','60'],['2, 4, 8, 16, ?','32'],['1 + 2 + … + 10 = ?','55'],['GCD(48, 18) = ?','6'],['5x − 7 = 3x + 9, x = ?','8'],['25% × 64 = ?','16']],
order:[['2x + 6 = 14','2x = 14 − 6','2x = 8','x = 4'],['(3 + 5) × 2²','8 × 2²','8 × 4','32']],
bug:[[['3(x + 2) = 15','3x + 2 = 15','3x = 13'],1],[['10 − 2 × 3','= 8 × 3','= 24'],1],[['x/2 = 8','x = 4'],1]]};
const PROG={quiz:QUIZ,solve:SOLVE,order:ORDER,bug:BUG};
// Custom questions: imported from a JSON file and kept in this browser
function fromJSON(j){const list=k=>Array.isArray(j[k])?j[k]:[],str=String;
const b={name:str(j.name||'Custom'),quiz:list('quiz').filter(x=>x&&x.question&&x.correct!=null&&Array.isArray(x.wrong)&&x.wrong.length&&!x.wrong.map(str).includes(str(x.correct))).map(x=>[str(x.question),str(x.correct),...x.wrong.map(str)]),
solve:list('solve').filter(x=>x&&x.task&&x.answer!=null).map(x=>[str(x.task),str(x.answer)]),
order:list('order').filter(x=>Array.isArray(x)&&x.length>1).map(x=>x.map(str)),
bug:list('bug').filter(x=>x&&Array.isArray(x.lines)&&x.lines[x.wrongLine-1]!=null).map(x=>[x.lines.map(str),x.wrongLine-1])};
if(!b.quiz.length&&!b.solve.length&&!b.order.length&&!b.bug.length)throw new Error('No valid questions');return b}
const toJSON=(b,name)=>({name,quiz:b.quiz.map(([q,correct,...wrong])=>({question:Array.isArray(q)?q[LG]:q,correct,wrong})),solve:b.solve.map(([task,answer])=>({task,answer})),order:b.order,bug:b.bug.map(([lines,k])=>({lines,wrongLine:k+1}))});
const TEMPLATE={name:'My subject',quiz:[{question:'Capital of France?',correct:'Paris',wrong:['Rome','Berlin','Madrid']}],solve:[{task:'9 × 9 = ?',answer:'81'}],order:[['first step','second step','third step']],bug:[{lines:['2 + 2 = 4','3 + 3 = 7'],wrongLine:2}]};
