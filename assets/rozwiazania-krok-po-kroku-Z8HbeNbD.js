const a={"MMAP-P0-100-2312-n26":{formula:"Objętość ostrosłupa: $V=\\frac{1}{3}\\cdot P_p\\cdot H$",steps:[`**Znajdź właściwy trójkąt**
To szary trójkąt prostokątny na rysunku. Jego boki to wysokość ostrosłupa $H$, połowa krawędzi podstawy $\\frac{a}{2}$ i szukana wysokość ściany bocznej $h_b$.`,`**Zapisz boki jedną niewiadomą**
$\\operatorname{tg}\\alpha=\\frac{H}{\\frac{a}{2}}=\\frac{4}{3}$
Możesz więc przyjąć $H=4x$ i $\\frac{a}{2}=3x$.
Cała krawędź podstawy to wtedy $a=6x$.`,`**Wstaw to do wzoru na objętość**
Podstawa jest kwadratem, więc:
$384=\\frac{1}{3}\\cdot(6x)^2\\cdot4x=48x^3$`,`**Oblicz x**
$x^3=384:48=8$, więc $x=2$.
Stąd $H=4\\cdot2=8$ i $\\frac{a}{2}=3\\cdot2=6$.`,`**Policz wysokość ściany z twierdzenia Pitagorasa**
$h_b^2=H^2+\\left(\\frac{a}{2}\\right)^2$
$h_b^2=8^2+6^2=64+36=100$
Stąd $h_b=10$.`],points:[0,0,1,2,3],result:"$h_b=10$",trap:"Wstawienie do wzoru na objętość połowy krawędzi, czyli $3x$ zamiast $6x$. Łatwo się pomylić, bo w szarym trójkącie widać właśnie połowę, a podstawą jest cały kwadrat o boku $6x$. Za rozwiązanie z tym jednym błędem CKE daje 1 pkt z 3."},"MMAP-R0-100-2505-n11":{formula:"Wzory Viète'a: $x_1+x_2=-\\frac{b}{a}$ oraz $x_1x_2=\\frac{c}{a}$. Wynika z nich, że $(x_1-x_2)^2=\\frac{\\Delta}{a^2}$.",steps:[`**Zapisz trzy warunki**
Dwa miejsca zerowe: $\\Delta>0$.
Ten sam znak: $x_1x_2>0$.
Warunek z treści: $(x_1-x_2)^2\\le180$.
Rozwiąż każdy osobno, a na końcu weź część wspólną.`,`**Pierwszy warunek: delta dodatnia**
$\\Delta=4(2m+1)^2-4(2-m)(m+8)$
$\\Delta=20m^2+40m-60$
$\\Delta=20(m-1)(m+3)$
Parabola ma ramiona w górę, więc $\\Delta>0$ dla:
$m\\in(-\\infty,-3)\\cup(1,+\\infty)$`,`**Drugi warunek: ten sam znak**
$x_1x_2=\\frac{c}{a}=\\frac{m+8}{2-m}>0$
Iloraz i iloczyn dwóch liczb mają ten sam znak, więc $(m+8)(2-m)>0$, czyli $m\\in(-8,2)$.`,`**Trzeci warunek: ułóż nierówność**
Deltę już masz, więc podstaw ją do $\\frac{\\Delta}{a^2}$:
$\\frac{20(m^2+2m-3)}{(2-m)^2}\\le180$
Podziel przez 20 i pomnóż przez $(2-m)^2$, które jest dodatnie:
$m^2+2m-3\\le9(2-m)^2$
$8m^2-38m+39\\ge0$`,`**Rozwiąż tę nierówność**
Jej delta to $38^2-4\\cdot8\\cdot39=196=14^2$.
Miejsca zerowe: $\\frac{38-14}{16}=\\frac{3}{2}$ oraz $\\frac{38+14}{16}=\\frac{13}{4}$.
Ramiona znów są w górę, więc:
$m\\in\\left(-\\infty,\\frac{3}{2}\\right]\\cup\\left[\\frac{13}{4},+\\infty\\right)$`,`**Weź część wspólną**
Zaznacz trzy zbiory na jednej osi. Wspólne dla wszystkich jest:
$m\\in(-8,-3)\\cup\\left(1,\\frac{3}{2}\\right]$`],points:[0,1,2,4,5,6],result:"$m\\in(-8,-3)\\cup\\left(1,\\frac{3}{2}\\right]$",trap:"Zapisanie $\\Delta\\ge0$ zamiast $\\Delta>0$. Kusi, bo przy zerowej delcie funkcja też ma miejsce zerowe, ale tylko jedno, a tu mają być dwa. CKE daje wtedy 0 pkt za ten warunek. Nie dopisuj też warunku $x_1+x_2>0$: „ten sam znak” oznacza również dwa miejsca zerowe ujemne."},"MMAP-P0-100-2605-n8":{steps:[`**Kiedy iloczyn jest zerem?**
Wtedy, gdy zerem jest któryś z nawiasów. Liczba 3 na początku nigdy nie jest zerem, więc nie daje żadnego rozwiązania.`,`**Przyrównaj każdy nawias do zera**
$x+3=0$ daje $x=-3$
$x-m=0$ daje $x=m$
$2x+4=0$ daje $x=-2$`,`**Użyj informacji o sumie**
$-3+m+(-2)=0$, więc $m=5$.`],result:"$m=5$",traps:{A:"$-7$ wychodzi, gdy za rozwiązania weźmiesz liczby prosto z nawiasów, czyli 3 i 4, bez zmiany znaku: $3+m+4=0$.",B:"$2$ wychodzi, gdy zgubisz rozwiązanie $x=-3$ i policzysz tylko $m-2=0$.",D:"$7$ wychodzi, gdy z $2x+4=0$ odczytasz $x=-4$, czyli zapomnisz podzielić przez 2: $-3+m-4=0$."}},"MMAP-P0-100-2308-n33":{formula:"Pierwsza współrzędna wierzchołka paraboli: $p=-\\frac{b}{2a}$",steps:[`**Zapisz, czym jest zysk**
Niech $x$ oznacza liczbę krzeseł z jednego dnia. Zysk $Z(x)$ w złotych to przychód minus koszt:
$Z(x)=P(x)-K(x)$`,`**Podstaw wzory i uprość**
Koszt weź w nawias, bo minus zmienia każdy znak:
$Z(x)=196x-(4x^2+4x+240)$
$Z(x)=196x-4x^2-4x-240$
$Z(x)=-4x^2+192x-240$`,`**Znajdź najlepszą liczbę krzeseł**
Tu $a=-4$ i $b=192$. Skoro $a<0$, parabola ma ramiona w dół i największą wartość ma w wierzchołku.
$p=-\\frac{192}{2\\cdot(-4)}=24$
Wolno produkować najwyżej 30 krzeseł, więc 24 pasuje.`,`**Oblicz największy zysk**
Podstaw $x=24$ do wzoru na zysk:
$Z(24)$
$=-4\\cdot24^2+192\\cdot24-240$
$Z(24)=-2304+4608-240$
$Z(24)=2064$`],points:[1,2,3,4],result:"24 krzesła dziennie, największy zysk to 2064 zł",trap:"Odjęcie kosztu bez nawiasu: $196x-4x^2+4x+240$. Kusi, bo przepisujesz koszt tak, jak stoi w treści. Minus dotyczy jednak całego kosztu. Z błędnego wzoru wychodzi 25 krzeseł i zły zysk."},"MMAP-P0-100-2505-n31":{formula:"Pole całkowite prostopadłościanu o krawędziach $a$, $b$, $c$: $P=2(ab+ac+bc)$",steps:[`**Zapisz trzecią krawędź przez x**
Z wierzchołka $B$ wychodzą trzy krawędzie: $AB$, $BC$ i $BF$. Ich suma to 15.
$x+4+|BF|=15$
$|BF|=11-x$`,`**Wyznacz dziedzinę**
Każda krawędź musi mieć długość większą od zera:
$x>0$ oraz $11-x>0$
Stąd $x\\in(0,11)$.`,`**Ułóż wzór na pole**
Krawędzie to $x$, $4$ i $11-x$.
$P(x)=2\\left(4x+x(11-x)+4(11-x)\\right)$
W nawiasie:
$4x+11x-x^2+44-4x$
$=-x^2+11x+44$
Po pomnożeniu przez 2:
$P(x)=-2x^2+22x+88$`,`**Znajdź wierzchołek paraboli**
Przed $x^2$ stoi liczba ujemna, więc największa wartość jest w wierzchołku:
$x=-\\frac{b}{2a}=-\\frac{22}{2\\cdot(-2)}$
$x=\\frac{11}{2}$
Ta liczba należy do dziedziny.`],points:[1,2,3,4],result:`$P(x)=-2x^2+22x+88$
$x\\in(0,11)$
Pole jest największe dla $x=\\frac{11}{2}$.`,trap:"Pominięcie dziedziny. Kusi, bo wzór i wierzchołek da się policzyć bez niej, więc zadanie wygląda na skończone. Polecenie wymaga jednak dziedziny. Za poprawny wzór i $x=\\frac{11}{2}$ bez dziedziny CKE daje 3 pkt z 4."},"MMAP-P0-100-2505-n12-1":{formula:"Postać kanoniczna: $f(x)=a(x-p)^2+q$, gdzie $(p,q)$ to wierzchołek",steps:[`**Wstaw wierzchołek do wzoru**
Wierzchołek to $(3,6)$, więc $p=3$ i $q=6$:
$f(x)=a(x-3)^2+6$
Brakuje tylko liczby $a$.`,`**Skorzystaj z drugiego punktu**
Wykres przechodzi przez $(0,3)$, więc $f(0)=3$. Wstaw 0 za $x$:
$a(0-3)^2+6=3$`,`**Oblicz a i zapisz wzór**
$9a+6=3$
$9a=-3$
$a=-\\frac{1}{3}$
Wpisz tę liczbę do wzoru:
$f(x)=-\\frac{1}{3}(x-3)^2+6$`],points:[1,1,2],result:"$f(x)=-\\frac{1}{3}(x-3)^2+6$",trap:"Zapisanie $(x+3)^2$ zamiast $(x-3)^2$. Kusi, bo przepisujesz 3 ze znakiem plus. Punkt $(0,3)$ tego nie wykryje, bo też wyjdzie $a=-\\frac{1}{3}$. Sprawdź wierzchołek: dla $x=3$ nawias musi być zerem."},"MMAP-P0-100-2506-n8":{steps:[`**Oznacz liczby drzew**
$x$ to liczba drzew posadzonych w pierwszym sadzie.
Razem było ich 1410, więc w drugim sadzie posadzono $1410-x$.`,`**Zapisz, ile drzew zostało**
W pierwszym uschło 20%, więc zostało 80%:
$0{,}8x$
W drugim uschło 15%, więc zostało 85%:
$0{,}85(1410-x)$`,`**Ułóż równanie**
To, co zostało w drugim sadzie, to 70% tego, co zostało w pierwszym:
$0{,}85(1410-x)=0{,}7\\cdot0{,}8x$`,`**Rozwiąż równanie**
Wymnóż nawias po lewej i liczby po prawej:
$1198{,}5-0{,}85x=0{,}56x$
$1198{,}5=1{,}41x$
$x=1198{,}5:1{,}41$
$x=850$`],points:[0,0,1,2],result:"W pierwszym sadzie posadzono 850 drzew.",trap:"Liczenie 70% od drzew posadzonych, czyli $0{,}7x$ zamiast $0{,}7\\cdot0{,}8x$. Kusi, bo $x$ to twoja niewiadoma. W treści chodzi jednak o drzewa, które pozostały. Z błędnego równania nie wychodzi liczba całkowita, więc od razu widać pomyłkę."},"MMAP-P0-100-2506-n22":{formula:"Równanie prostej: $y=ax+b$. Proste równoległe mają to samo $a$.",steps:[`**Odczytaj współczynnik kierunkowy**
Prosta $k$ to $y=5x+7$, więc jej $a=5$.
Prosta $l$ jest równoległa, więc też ma $a=5$.`,`**Zapisz równanie prostej l**
Prosta $l$ przecina oś $Oy$ w punkcie $(0,-4)$, więc $b=-4$:
$y=5x-4$`,`**Podstaw punkt z niewiadomą**
W punkcie $(p,2)$ pierwsza liczba to $x$, a druga to $y$:
$2=5p-4$`,`**Oblicz p**
$5p=6$
$p=\\frac{6}{5}$`],points:[0,1,1,2],result:"$p=\\frac{6}{5}$",trap:"Zamiana współrzędnych miejscami: $p=5\\cdot2-4$. Kusi, bo po wstawieniu 2 za $x$ od razu wychodzi liczba i nie trzeba rozwiązywać równania. W punkcie $(p,2)$ litera $p$ jest jednak na miejscu $x$, a $y=2$."},"MMAP-P0-100-2408-n7":{formula:"Różnica kwadratów: $a^2-b^2=(a-b)(a+b)$",steps:[`**Pogrupuj wyrazy parami**
Z dwóch pierwszych wyłącz $x^2$, a z dwóch ostatnich $-2$:
$x^2(x+5)-2(x+5)=0$`,`**Wyłącz wspólny nawias**
W obu częściach jest $(x+5)$:
$(x+5)(x^2-2)=0$`,`**Rozłóż drugi nawias**
Masz $2=(\\sqrt{2})^2$, więc użyj różnicy kwadratów:
$x^2-2=(x-\\sqrt{2})(x+\\sqrt{2})$
Równanie ma teraz postać:
$(x+5)(x-\\sqrt{2})(x+\\sqrt{2})=0$`,`**Przyrównaj każdy nawias do zera**
Iloczyn jest zerem, gdy któryś czynnik jest zerem.
$x+5=0$ daje $x=-5$
$x-\\sqrt{2}=0$ daje $x=\\sqrt{2}$
$x+\\sqrt{2}=0$ daje $x=-\\sqrt{2}$`],points:[0,1,2,3],result:"$x=-5$, $x=-\\sqrt{2}$ lub $x=\\sqrt{2}$",trap:"Podzielenie obu stron równania $x^2(x+5)=2(x+5)$ przez $x+5$. Kusi, bo ten sam nawias stoi po obu stronach. Gubisz wtedy $x=-5$. Bez założenia $x\\ne-5$, z samymi $\\sqrt{2}$ i $-\\sqrt{2}$, CKE daje 1 pkt z 3."},"MMAP-P0-100-2605-n14":{formula:"Postać kanoniczna: $f(x)=a(x-p)^2+q$, gdzie $(p,q)$ to wierzchołek",steps:[`**Wstaw wierzchołek do wzoru**
Wierzchołek to $W=(3,-2)$, więc:
$f(x)=a(x-3)^2-2$`,`**Znajdź miejsce zerowe funkcji f**
Liczba 0 to miejsce zerowe $g$, czyli $g(0)=0$.
Ze wzoru $g(x)=f(x+1)$ masz:
$g(0)=f(0+1)=f(1)$
Stąd $f(1)=0$.`,`**Oblicz a**
Wstaw $x=1$ do wzoru funkcji $f$:
$a(1-3)^2-2=0$
$4a=2$
$a=\\frac{1}{2}$`,`**Przejdź do postaci ogólnej**
$f(x)=\\frac{1}{2}(x-3)^2-2$
Użyj wzoru na kwadrat różnicy:
$f(x)=\\frac{1}{2}(x^2-6x+9)-2$
$f(x)=\\frac{1}{2}x^2-3x+\\frac{9}{2}-2$
$f(x)=\\frac{1}{2}x^2-3x+\\frac{5}{2}$`],points:[1,2,3,4],result:"$f(x)=\\frac{1}{2}x^2-3x+\\frac{5}{2}$",trap:"Uznanie, że miejscem zerowym $f$ jest $-1$ albo 0. Kusi, bo w $f(x+1)$ łatwo pomylić kierunek przesunięcia, a liczba 0 stoi w treści. Podstaw do wzoru: $g(0)=f(1)$. Za taki błąd CKE daje najwyżej 2 pkt z 4."},"MMAP-P0-100-2506-n27":{formula:"Prawdopodobieństwo klasyczne: $P(A)=\\frac{|A|}{|\\Omega|}$",steps:[`**Policz wszystkie pary**
Liczbę $x$ wybierasz na 6 sposobów, a liczbę $y$ na 4 sposoby.
Z reguły mnożenia:
$|\\Omega|=6\\cdot4=24$`,`**Sprawdź, kiedy iloczyn pasuje**
Warunek $x\\cdot y\\ge0$ jest spełniony, gdy:
obie liczby są ujemne,
obie liczby są dodatnie,
co najmniej jedna z nich to zero.`,`**Policz pary sprzyjające**
Dla $x\\in\\{-3,-2,-1\\}$ pasuje $y\\in\\{-2,-1,0\\}$:
$3\\cdot3=9$ par.
Dla $x=0$ pasuje każde $y$:
$4$ pary.
Dla $x\\in\\{1,2\\}$ pasuje $y\\in\\{0,1\\}$:
$2\\cdot2=4$ pary.
Razem:
$|A|=9+4+4=17$`,`**Oblicz prawdopodobieństwo**
Każda para jest tak samo prawdopodobna, więc dzielisz liczbę par sprzyjających przez liczbę wszystkich:
$P(A)=\\frac{17}{24}$`],points:[1,1,1,2],result:"$P(A)=\\frac{17}{24}$",trap:"Pominięcie par, w których iloczyn jest równy zero. Łatwo myśleć tylko o znakach plus i minus, a warunek $x\\cdot y\\ge0$ dopuszcza też zero. Wychodzi wtedy tylko 8 par zamiast 17."},"MMAP-P0-100-2412-n30":{formula:"Pole powierzchni całkowitej prostopadłościanu o krawędziach $a$, $b$, $c$: $P=2(ab+ac+bc)$",steps:[`**Powiąż długości krawędzi**
Masz $|AB|=x$ i $|AE|=3x$. Trzecią krawędź $|AD|$ oznacz przez $y$.
Prostopadłościan ma po 4 krawędzie każdej z tych długości, więc:
$4x+4y+4\\cdot3x=48$
Podziel przez 4:
$4x+y=12$
$y=12-4x$`,`**Wyznacz dziedzinę**
Każda krawędź musi być dłuższa od zera:
$x>0$
$12-4x>0$, czyli $x<3$.
Dziedzina to:
$x\\in(0,3)$`,`**Zapisz wzór na pole**
Dodaj pola trzech różnych ścian i pomnóż przez 2.
Pola tych ścian to:
$x\\cdot y=12x-4x^2$
$x\\cdot3x=3x^2$
$y\\cdot3x=36x-12x^2$
Ich suma to $48x-13x^2$, więc:
$P(x)=2\\cdot(48x-13x^2)$
$P(x)=-26x^2+96x$`,`**Znajdź wierzchołek paraboli**
Współczynnik przy $x^2$ jest ujemny, więc ramiona są w dół i największa wartość jest w wierzchołku.
Pierwsza współrzędna wierzchołka to $p=-\\frac{b}{2a}$:
$p=-\\frac{96}{2\\cdot(-26)}$
$p=\\frac{96}{52}=\\frac{24}{13}$
Ta liczba należy do $(0,3)$, więc $x=\\frac{24}{13}$.`],points:[1,2,3,4],result:"$P(x)=-26x^2+96x$, $x\\in(0,3)$, największe pole dla $x=\\frac{24}{13}$",trap:"Zapisanie $x+y+3x=48$, czyli policzenie każdej długości tylko raz. Kusi, bo w zadaniu są trzy różne długości. Liczba 48 to jednak suma wszystkich 12 krawędzi, a każda długość występuje 4 razy."},"ZBIOR-MMAP-P0-n6":{formula:"Okres drgań wahadła: $T=2\\pi\\sqrt{\\frac{l}{g}}$",steps:[`**Zapisz oba okresy**
Wahadło jest to samo, więc długość $l$ się nie zmienia. Zmienia się tylko $g$.
Na Księżycu:
$T_K=2\\pi\\sqrt{\\frac{l}{1{,}62}}$
Na Ziemi:
$T_Z=2\\pi\\sqrt{\\frac{l}{9{,}81}}$`,`**Ułóż stosunek okresów**
Podziel pierwszy okres przez drugi:
$\\frac{T_K}{T_Z}=\\frac{2\\pi\\sqrt{\\frac{l}{1{,}62}}}{2\\pi\\sqrt{\\frac{l}{9{,}81}}}$`,`**Skróć ułamek**
Skróć $2\\pi$ i wpisz wszystko pod jeden pierwiastek:
$\\frac{T_K}{T_Z}=\\sqrt{\\frac{l}{1{,}62}:\\frac{l}{9{,}81}}$
Dzielenie zamień na mnożenie przez odwrotność:
$\\frac{T_K}{T_Z}=\\sqrt{\\frac{l}{1{,}62}\\cdot\\frac{9{,}81}{l}}$
Długość $l$ się skraca:
$\\frac{T_K}{T_Z}=\\sqrt{\\frac{9{,}81}{1{,}62}}$`,`**Oblicz przybliżenie**
Podziel liczby, a potem wyciągnij pierwiastek:
$\\frac{9{,}81}{1{,}62}\\approx6{,}056$
$\\sqrt{6{,}056}\\approx2{,}46$
Na Księżycu jeden okres trwa więc około 2,46 raza dłużej niż na Ziemi.`],points:[0,1,1,2],result:"$\\frac{T_K}{T_Z}\\approx2{,}46$",trap:"Zapisanie $\\sqrt{\\frac{1{,}62}{9{,}81}}$, czyli przepisanie $g$ w tej samej kolejności co okresy. Kusi, bo po lewej stronie okres na Księżycu stoi w liczniku. Jednak $g$ stoi we wzorze w mianowniku, więc ułamek się odwraca. Wynik mniejszy od 1 znaczyłby, że na Księżycu okres jest krótszy, a przy słabszym przyciąganiu jest dłuższy."},"ZBIOR-MMAP-P0-n11":{formula:"Różnica kwadratów: $a^2-b^2=(a-b)(a+b)$",steps:[`**Rozłóż mianownik na czynniki**
W mianowniku stoi różnica kwadratów:
$a^2-b^2=(a-b)(a+b)$
Wspólny mianownik w pierwszym nawiasie to $(a-b)(a+b)$.`,`**Odejmij ułamki w nawiasie**
Pierwszy ułamek rozszerz przez $a-b$:
$\\frac{a(a-b)-a^2}{(a-b)(a+b)}$
W liczniku:
$a^2-ab-a^2=-ab$
Pierwszy nawias to więc:
$\\frac{-ab}{(a-b)(a+b)}$`,`**Zamień dzielenie na mnożenie**
Pomnóż przez odwrotność drugiego nawiasu:
$\\frac{-ab}{(a-b)(a+b)}\\cdot\\frac{(a-b)(a+b)}{a-b}$
Skróć $(a-b)(a+b)$. Zostaje:
$-\\frac{ab}{a-b}$`,`**Policz iloczyn i różnicę**
Podstaw podane $a$ i $b$, liczbę ujemną w nawiasie:
$ab=\\frac{2}{\\sqrt3}\\cdot\\left(-\\frac{1}{\\sqrt3}\\right)=-\\frac{2}{3}$
$a-b=\\frac{2}{\\sqrt3}-\\left(-\\frac{1}{\\sqrt3}\\right)$
$a-b=\\frac{3}{\\sqrt3}=\\sqrt3$`,`**Podstaw do prostej postaci**
Minus przed ułamkiem i minus z iloczynu dają plus:
$-\\frac{ab}{a-b}=\\frac{2}{3}:\\sqrt3$
$\\frac{2}{3}:\\sqrt3=\\frac{2}{3\\sqrt3}$
Usuń pierwiastek z mianownika, mnożąc licznik i mianownik przez $\\sqrt3$:
$\\frac{2}{3\\sqrt3}=\\frac{2\\sqrt3}{9}$`],points:[0,1,2,2,3],result:"$-\\frac{ab}{a-b}=\\frac{2\\sqrt{3}}{9}$",trap:"Zgubienie minusa przy $b$ i policzenie $a-b$ jako $\\frac{2}{\\sqrt3}-\\frac{1}{\\sqrt3}$. Kusi, bo minus od odejmowania i minus liczby $b$ zlewają się w jeden. Jeśli wcześniejsze przekształcenia masz dobrze, dostajesz wtedy 2 pkt z 3."},"ZBIOR-MMAP-P0-n14":{steps:[`**Zbierz x po jednej stronie**
Przenieś $\\sqrt5\\cdot x$ na lewą stronę i zmień jego znak:
$2x-\\sqrt5\\,x\\ge3\\sqrt5-6$
Wyłącz $x$ przed nawias:
$(2-\\sqrt5)\\,x\\ge3\\sqrt5-6$`,`**Podziel i odwróć znak**
$\\sqrt5\\approx2{,}24$, więc $2-\\sqrt5<0$.
Dzielisz przez liczbę ujemną, więc musisz odwrócić znak nierówności:
$x\\le\\frac{3\\sqrt5-6}{2-\\sqrt5}$`,`**Uprość ułamek**
W liczniku wyłącz $-3$ przed nawias:
$3\\sqrt5-6=-3\\,(2-\\sqrt5)$
Nawias skraca się z mianownikiem:
$x\\le-3$`,`**Odczytaj odpowiedź**
Rozwiązaniem są wszystkie liczby nie większe od $-3$:
$x\\in(-\\infty,-3]$
Nawias przy $-3$ jest domknięty, więc największa liczba całkowita z tego zbioru to $-3$.`],points:[0,1,1,2],result:"$x\\in(-\\infty,-3]$, największa liczba całkowita to $-3$",trap:"Zostawienie znaku $\\ge$ po dzieleniu przez $2-\\sqrt5$. Kusi, bo w tym wyrażeniu widać najpierw dodatnią dwójkę i nie widać, że całość jest ujemna. Nie dostajesz wtedy nawet punktu za przekształcenie, bo CKE daje go dopiero za nierówność z poprawnie odwróconym znakiem."},"ZBIOR-MMAP-P0-n23":{steps:[`**Wyznacz y z prostszego równania**
Równanie bez kwadratów to:
$2x-y-1=0$
Stąd:
$y=2x-1$`,`**Podstaw do drugiego równania**
W miejsce każdego $y$ wpisz $2x-1$ w nawiasie:
$x^2+(2x-1)^2-4x$
$+\\,4(2x-1)-17=0$
To jedno równanie, zapisane tu w dwóch liniach.`,`**Uporządkuj równanie**
Ze wzoru skróconego mnożenia:
$(2x-1)^2=4x^2-4x+1$
Po wymnożeniu drugiego nawiasu:
$4(2x-1)=8x-4$
Po dodaniu wyrazów podobnych wyrazy z $x$ się znoszą:
$5x^2-20=0$`,`**Rozwiąż równanie kwadratowe**
$5x^2=20$
$x^2=4$
Dwie liczby mają kwadrat równy 4:
$x=2$ lub $x=-2$`,`**Policz y i zapisz pary**
Skorzystaj z $y=2x-1$.
Dla $x=2$:
$y=2\\cdot2-1=3$
Dla $x=-2$:
$y=2\\cdot(-2)-1=-5$`],points:[1,2,2,3,4],result:"$x=2$ i $y=3$ lub $x=-2$ i $y=-5$",trap:"Zapisanie z $x^2=4$ tylko $x=2$. Kusi, bo $\\sqrt4=2$. Równanie ma jednak także rozwiązanie $-2$. Gubisz wtedy jedną parę i dostajesz 2 pkt z 4."},"ZBIOR-MMAP-P0-n34":{formula:"Dla kolejnych wyrazów $x$, $y$, $z$ ciągu geometrycznego: $y^2=x\\cdot z$",steps:[`**Oznacz liczby i zapisz sumę**
Niech $b$ to środkowa liczba, a $r$ to różnica ciągu arytmetycznego. Liczby to $b-r$, $b$, $b+r$.
Ich suma jest równa 24:
$(b-r)+b+(b+r)=24$`,`**Wyznacz środkową liczbę**
Liczby $-r$ i $r$ się znoszą:
$3b=24$
$b=8$
Szukane liczby to $8-r$, $8$, $8+r$.`,`**Zapisz warunek geometryczny**
Dodaj kolejno 4, 10 i 40. Dostajesz:
$12-r$, $18$, $48+r$
W ciągu geometrycznym kwadrat środkowego wyrazu to iloczyn sąsiednich:
$18^2=(12-r)(48+r)$`,`**Rozwiąż równanie kwadratowe**
Wymnóż nawiasy:
$324=576-36r-r^2$
Przenieś wszystko na lewą stronę:
$r^2+36r-252=0$
$\\Delta=36^2+4\\cdot252$
$\\Delta=2304=48^2$
$r=\\frac{-36-48}{2}=-42$ lub
$r=\\frac{-36+48}{2}=6$
Pierwsza liczba to $8-r$, czyli odpowiednio $50$ lub $2$.`,`**Zapisz oba ciągi**
Dla $r=-42$:
$(50,\\,8,\\,-34)$
Dla $r=6$:
$(2,\\,8,\\,14)$
Sprawdzenie: po dodaniu 4, 10, 40 masz $(54,18,6)$ oraz $(6,18,54)$. Oba ciągi są geometryczne.`],points:[1,2,2,3,4],result:"$(50,\\,8,\\,-34)$ lub $(2,\\,8,\\,14)$",trap:"Odrzucenie $r=-42$, bo jest ujemne. Kusi, bo ujemna różnica wygląda jak błąd. Ciąg arytmetyczny może jednak maleć, a w zadaniu nie ma warunku, że liczby są dodatnie. Z jednym ciągiem dostajesz 3 pkt z 4."},"INF-MMAP-P0-n14":{formula:"Różnica kwadratów: $(x-y)(x+y)=x^2-y^2$",steps:[`**Zamień dzielenie na mnożenie**
Najpierw uprość wyrażenie, liczby podstawisz na końcu. Dzielenie przez ułamek to mnożenie przez jego odwrotność:
$\\frac{a\\cdot b}{\\sqrt{a}+\\sqrt{b}}\\cdot\\frac{a-b}{\\sqrt{a}-\\sqrt{b}}$`,`**Skróć ułamki**
Iloczyn mianowników to różnica kwadratów:
$(\\sqrt{a}+\\sqrt{b})(\\sqrt{a}-\\sqrt{b})$
$=a-b$
Całe wyrażenie to więc:
$\\frac{a\\cdot b\\cdot(a-b)}{a-b}=a\\cdot b$`,`**Podstaw liczby**
Użyj tego samego wzoru jeszcze raz:
$a\\cdot b=(\\sqrt{5}-2)(\\sqrt{5}+2)$
$a\\cdot b=(\\sqrt{5})^2-2^2$
$a\\cdot b=5-4=1$`],points:[0,1,2],result:"$1$",trap:"Podstawienie liczb od razu. Kusi, bo $a$ i $b$ są podane na początku, ale dostajesz pierwiastki z pierwiastków, np. $\\sqrt{\\sqrt{5}-2}$, i łatwo utknąć. Po skróceniu zostaje tylko $a\\cdot b$."},"INF-MMAP-P0-n18":{formula:"Wyróżnik i pierwiastki: $\\Delta=b^2-4ac$, $x=\\frac{-b\\pm\\sqrt{\\Delta}}{2a}$",steps:[`**Wyznacz dziedzinę**
Mianownik nie może być zerem.
$2x+1\\neq0$, więc $x\\neq-\\frac{1}{2}$.
$x+2\\neq0$, więc $x\\neq-2$.`,`**Pomnóż na krzyż**
W dziedzinie oba mianowniki są różne od zera, więc możesz zapisać:
$2(x+2)=(2x+1)(x-1)$`,`**Uporządkuj równanie**
Wymnóż nawiasy po obu stronach:
$2x+4=2x^2-x-1$
Przenieś wszystko na jedną stronę:
$2x^2-3x-5=0$`,`**Policz deltę**
Tutaj $a=2$, $b=-3$, $c=-5$.
$\\Delta=(-3)^2-4\\cdot2\\cdot(-5)$
$\\Delta=9+40=49$
$\\sqrt{\\Delta}=7$`,`**Oblicz i sprawdź rozwiązania**
$x_1=\\frac{3-7}{4}=-1$
$x_2=\\frac{3+7}{4}=\\frac{5}{2}$
Żadna z tych liczb nie jest wykluczona z dziedziny, więc obie są rozwiązaniami.`],points:[1,2,2,2,3],result:"$x=-1$ lub $x=\\frac{5}{2}$, dziedzina: $x\\neq-\\frac{1}{2}$ i $x\\neq-2$",trap:"Rozwiązanie równania bez zapisania dziedziny. Kusi, bo oba wyniki i tak do niej należą. Dziedzina to jednak osobne polecenie: bez niej tracisz 1 pkt z 3."},"INF-MMAP-P0-n32-2":{formula:"Druga współrzędna wierzchołka paraboli: $q=-\\frac{\\Delta}{4a}$",steps:[`**Zauważ, czego szukasz**
Ramiona paraboli są skierowane w dół, więc najwyżej jest wierzchołek. Szukana wysokość to jego druga współrzędna $q$.
Z równania toru:
$a=-0{,}174$, $b=1{,}3$, $c=2{,}5$`,`**Policz deltę**
$\\Delta=b^2-4ac$
$\\Delta=1{,}3^2-4\\cdot(-0{,}174)\\cdot2{,}5$
$\\Delta=1{,}69+1{,}74=3{,}43$`,`**Podstaw do wzoru na q**
$q=-\\frac{\\Delta}{4a}$
$q=-\\frac{3{,}43}{4\\cdot(-0{,}174)}$
Dwa minusy dają plus:
$q=\\frac{3{,}43}{0{,}696}$`,`**Oblicz i zaokrąglij**
$q\\approx4{,}928$
Do dwóch miejsc po przecinku to $4{,}93$. Środek piłki wzniesie się na $4{,}93$ m.`],points:[0,0,1,2],result:"$4{,}93$ m",trap:"Podanie pierwszej współrzędnej wierzchołka $p=-\\frac{b}{2a}\\approx3{,}74$. Kusi, bo to też liczba z wierzchołka. Ona mówi jednak, jak daleko w poziomie piłka jest najwyżej, a nie jak wysoko."},"INF-MMAP-P0-n33-2":{formula:"Rozpad promieniotwórczy: $m(t)=m_0\\cdot\\left(\\frac{1}{2}\\right)^{\\frac{t}{T}}$",steps:[`**Zapisz równanie**
$m_0$ to masa węgla za życia organizmu, $t$ to wiek znaleziska w latach, $T=5700$ lat.
Zostało $\\frac{1}{16}$ początkowej masy:
$\\frac{1}{16}m_0=m_0\\cdot\\left(\\frac{1}{2}\\right)^{\\frac{t}{T}}$`,`**Pozbądź się masy**
Podziel obie strony przez $m_0$. Masa nie jest zerem, więc wolno:
$\\frac{1}{16}=\\left(\\frac{1}{2}\\right)^{\\frac{t}{T}}$`,`**Porównaj wykładniki**
Zapisz lewą stronę jako potęgę o tej samej podstawie:
$\\frac{1}{16}=\\left(\\frac{1}{2}\\right)^4$
Podstawy są równe, więc wykładniki też:
$\\frac{t}{T}=4$
Minęły 4 okresy połowicznego rozpadu.`,`**Oblicz wiek**
$t=4T$
$t=4\\cdot5700=22800$
Znalezisko ma około 22800 lat.`],points:[1,1,2,3],result:"około $22800$ lat",trap:"Obliczenie $16\\cdot5700=91200$. Kusi, bo w zadaniu widać liczbę 16. Masa nie maleje jednak za każdym razem o tyle samo: co 5700 lat spada o połowę, czyli $1\\to\\frac{1}{2}\\to\\frac{1}{4}\\to\\frac{1}{8}\\to\\frac{1}{16}$. To 4 okresy, nie 16."},"INF-MMAP-P0-n37":{formula:"Trzy kolejne wyrazy ciągu geometrycznego: $a_2^2=a_1\\cdot a_3$",steps:[`**Zapisz trzy wyrazy**
Wstaw $m$, 1 i 2 do wzoru $f(x)=\\frac{1}{x}$.
$a_1=f(m)=\\frac{1}{m}$
$a_2=f(1)=1$
$a_3=f(2)=\\frac{1}{2}$
Liczba $m$ nie może być zerem.`,`**Użyj własności ciągu**
W ciągu geometrycznym środkowy wyraz do kwadratu to iloczyn sąsiednich:
$1^2=\\frac{1}{m}\\cdot\\frac{1}{2}$`,`**Wyznacz m**
$1=\\frac{1}{2m}$
Pomnóż obie strony przez $2m$:
$2m=1$
$m=\\frac{1}{2}$
Sprawdzenie: ciąg to $2$, $1$, $\\frac{1}{2}$, każdy wyraz jest połową poprzedniego.`],points:[0,1,2],result:"$m=\\frac{1}{2}$",trap:"Użycie własności ciągu arytmetycznego: $2\\cdot1=\\frac{1}{m}+\\frac{1}{2}$, skąd $m=\\frac{2}{3}$. Kusi, bo oba wzory łączą środkowy wyraz z sąsiednimi. W ciągu geometrycznym mnożysz, a nie dodajesz. To niepoprawna metoda, za którą CKE daje 0 pkt."},"INF-MMAP-P0-n59-2":{formula:"Długość łuku wycinka: $\\frac{\\alpha}{360^\\circ}\\cdot2\\pi l$",steps:[`**Porównaj łuk z obwodem**
Po sklejeniu łuk $AB$ staje się okręgiem w podstawie stożka. Litera $\\alpha$ oznacza kąt $BSA$, a $r$ promień podstawy:
$\\frac{\\alpha}{360^\\circ}\\cdot2\\pi l=2\\pi r$`,`**Wyznacz kąt z równania**
Podziel obie strony przez $2\\pi l$:
$\\frac{\\alpha}{360^\\circ}=\\frac{r}{l}$
$\\alpha=\\frac{r}{l}\\cdot360^\\circ$`,`**Oblicz promień i tworzącą**
Promień to połowa średnicy:
$r=10$ cm
Wysokość to $H=25$ cm. Promień, wysokość i tworząca tworzą trójkąt prostokątny. Z twierdzenia Pitagorasa:
$l^2=r^2+H^2$
$l^2=10^2+25^2=725$
$l=\\sqrt{725}$`,`**Podstaw i zaokrąglij**
$\\alpha=\\frac{10}{\\sqrt{725}}\\cdot360^\\circ$
$\\sqrt{725}\\approx26{,}93$
$\\alpha\\approx133{,}7^\\circ$
Do jednego stopnia to $134^\\circ$.`],points:[1,1,2,3],result:"$|\\sphericalangle BSA|\\approx134^\\circ$",trap:"Wzięcie wysokości $H=25$ zamiast tworzącej $l$, co daje $\\frac{10}{25}\\cdot360^\\circ=144^\\circ$. Kusi, bo $H$ jest podane w treści, a $l$ trzeba dopiero obliczyć. Promieniem wycinka jest tworząca, czyli ukośny bok stożka."},"MMAP-P0-100-2412-n3":{formula:"Potęga potęgi: $(a^m)^n=a^{m\\cdot n}$",steps:[`**Zapisz wszystko jako potęgi dwójki**
$4=2^2$ i $16=2^4$, więc:
$4^{49}=(2^2)^{49}=2^{98}$
$16^{24}=(2^4)^{24}=2^{96}$
Nasza liczba to więc:
$2^{100}+2^{98}+2^{96}$`,`**Wyłącz przed nawias najmniejszą potęgę**
Najmniejsza z nich to $2^{96}$. Zauważ, że $2^{100}=2^{96}\\cdot2^4$ i $2^{98}=2^{96}\\cdot2^2$.
$2^{96}\\cdot(2^4+2^2+1)$
$=2^{96}\\cdot(16+4+1)$
$=2^{96}\\cdot21$`,`**Napisz wniosek**
Liczba $2^{96}$ jest naturalna.
Dana liczba to $21\\cdot2^{96}$, czyli $21$ razy liczba naturalna. Dlatego jest podzielna przez $21$, co należało wykazać.`],points:[1,2,2],result:"$2^{100}+4^{49}+16^{24}=21\\cdot2^{96}$, więc liczba jest podzielna przez $21$.",trap:"Dodawanie wykładników, na przykład zapisanie sumy $2^{100}+2^{98}+2^{96}$ jako jednej potęgi $2^{294}$. Kusi, bo wszystkie podstawy są takie same. Wykładniki dodaje się jednak tylko przy mnożeniu potęg, a przy dodawaniu trzeba wyłączyć wspólny czynnik przed nawias."},"MMAP-P0-100-2412-n8":{steps:[`**Zapisz założenie**
Mianownik nie może być zerem.
$x-1\\neq0$ oraz $2x-2\\neq0$
Oba warunki mówią to samo: $x\\neq1$.`,`**Pozbądź się ułamków**
Zauważ, że $2x-2=2(x-1)$. Pomnóż obie strony przez $2(x-1)$. Wolno to zrobić, bo przy $x\\neq1$ ta liczba nie jest zerem.
Po lewej skraca się $x-1$, a zostaje $2$. Po prawej skraca się cały mianownik.
$2(x+3)=x$`,`**Rozwiąż równanie i sprawdź założenie**
$2x+6=x$
$2x-x=-6$
$x=-6$
Liczba $-6$ jest różna od $1$, więc spełnia założenie.`],points:[1,2,3],result:"$x=-6$, przy założeniu $x\\neq1$",trap:"Pominięcie założenia $x\\neq1$. Kusi, bo wynik $-6$ wychodzi poprawnie także bez niego. Polecenie wymaga jednak założenia. Za równanie liniowe i $x=-6$ bez założenia CKE daje 2 pkt z 3."},"MMAP-P0-100-2412-n19":{formula:"Pole trapezu: $P=\\frac{a+b}{2}\\cdot h$",steps:[`**Znajdź dwa trójkąty podobne**
Podstawy $AB$ i $CD$ są równoległe, więc kąty $BAC$ i $ACD$ są równe.
Trójkąt $ABC$ ma kąt prosty przy $C$, a trójkąt $CAD$ przy $D$. Mają po dwa równe kąty, więc są podobne.
Przeciwprostokątna odpowiada przeciwprostokątnej:
$\\frac{|CD|}{|AC|}=\\frac{|AC|}{|AB|}$`,`**Oblicz krótszą podstawę**
$\\frac{|CD|}{6}=\\frac{6}{7{,}5}$
$|CD|=\\frac{6\\cdot6}{7{,}5}$
$|CD|=\\frac{36}{7{,}5}=4{,}8$`,`**Oblicz wysokość trapezu**
Wysokość to bok $AD$. W trójkącie $CAD$ użyj twierdzenia Pitagorasa:
$|AD|^2=6^2-4{,}8^2$
$|AD|^2=36-23{,}04$
$|AD|^2=12{,}96$
$|AD|=3{,}6$`,`**Policz pole trapezu**
$P=\\frac{7{,}5+4{,}8}{2}\\cdot3{,}6$
Najpierw podziel $3{,}6$ przez $2$:
$P=12{,}3\\cdot1{,}8$
$P=22{,}14$`],points:[1,2,3,4],result:"$P=22{,}14$",trap:"Źle dobrane pary boków w proporcji, na przykład porównanie $|CD|$ z $|AB|$ tylko dlatego, że to dwie podstawy. W trójkątach podobnych porównuje się boki leżące naprzeciw równych kątów. Jeśli błędna proporcja to jedyny błąd i doprowadzisz rachunki do końca, CKE daje najwyżej 2 pkt z 4."},"MMAP-P0-100-2412-n26":{formula:"Objętość stożka: $V=\\frac{1}{3}\\pi r^2H$",steps:[`**Oblicz kwadrat promienia**
Podstaw $V=8\\pi$ i $H=2$:
$8\\pi=\\frac{1}{3}\\pi r^2\\cdot2$
Podziel obie strony przez $\\pi$:
$8=\\frac{2}{3}r^2$
$r^2=8\\cdot\\frac{3}{2}=12$
Stąd $r=\\sqrt{12}=2\\sqrt{3}$.`,`**Oblicz połowę kąta rozwarcia**
Przekrój stożka przez oś to trójkąt równoramienny. Kąt rozwarcia leży przy wierzchołku stożka.
Wysokość dzieli go na dwie równe części. Nazwij jedną z nich $\\alpha$. Naprzeciw niej leży $r$, a przy niej $H$:
$\\operatorname{tg}\\alpha=\\frac{r}{H}$
$\\operatorname{tg}\\alpha=\\frac{2\\sqrt{3}}{2}=\\sqrt{3}$
Stąd $\\alpha=60^\\circ$.`,`**Podaj cały kąt rozwarcia**
Kąt rozwarcia to dwa razy $\\alpha$:
$2\\cdot60^\\circ=120^\\circ$`],points:[1,1,2],result:"$120^\\circ$",trap:"Zakończenie na $60^\\circ$. Kusi, bo to pierwszy kąt, który wychodzi z tangensa. To jednak tylko połowa kąta rozwarcia. Przy takiej odpowiedzi zostaje 1 pkt z 2, za obliczenie $r^2=12$."},"MMAP-P0-100-2412-n28":{formula:"Prawdopodobieństwo klasyczne: $P(A)=\\frac{|A|}{|\\Omega|}$",steps:[`**Policz wszystkie wyniki**
Wynik to para: liczba ze zbioru $C$ i liczba ze zbioru $D$.
W $C$ jest $6$ liczb, a w $D$ są $4$, więc:
$|\\Omega|=6\\cdot4=24$`,`**Wypisz pary sprzyjające**
Sprawdzaj po kolei liczby ze zbioru $D$. Iloczyn ma dzielić się przez $4$.
Dla $8$ pasuje każda liczba z $C$: $(1,8)$, $(2,8)$, $(3,8)$, $(4,8)$, $(5,8)$, $(6,8)$.
Dla $7$ tylko czwórka: $(4,7)$.
Dla $9$ tylko czwórka: $(4,9)$.
Dla $10$ liczby parzyste: $(2,10)$, $(4,10)$, $(6,10)$.
Razem $|A|=6+1+1+3=11$.`,`**Oblicz prawdopodobieństwo**
$P(A)=\\frac{|A|}{|\\Omega|}=\\frac{11}{24}$`],points:[1,1,2],result:"$P(A)=\\frac{11}{24}$",trap:"Liczenie tylko par, w których jedna z liczb to $4$ lub $8$. Wtedy giną pary $(2,10)$ i $(6,10)$. Obie liczby są w nich parzyste, więc iloczyn dzieli się przez $4$, choć żadna z nich sama nie dzieli się przez $4$."},"MMAP-P0-100-2408-n3":{formula:"Kwadrat sumy: $(a+b)^2=a^2+2ab+b^2$",steps:[`**Rozwiń kwadrat**
Zakładamy, że $n\\ge1$ jest liczbą naturalną.
$(2n+5)^2+3$
$=4n^2+20n+25+3$
$=4n^2+20n+28$`,`**Wyłącz czwórkę przed nawias**
Każdy składnik dzieli się przez $4$:
$4n^2+20n+28$
$=4(n^2+5n+7)$`,`**Napisz wniosek**
Liczba $n$ jest naturalna, więc $n^2+5n+7$ też jest liczbą naturalną.
Dana liczba to $4$ razy liczba naturalna. Dlatego jest podzielna przez $4$, co należało wykazać.`],points:[1,2,2],result:"$(2n+5)^2+3=4(n^2+5n+7)$, więc liczba jest podzielna przez $4$.",trap:"Sprawdzenie tylko kilku liczb, na przykład $n=1$, $2$ i $3$. Kusi, bo za każdym razem wychodzi liczba podzielna przez $4$. To nie dowodzi, że tak jest dla każdego $n$. Za takie rozwiązanie CKE daje 0 pkt."},"MMAP-P0-100-2408-n20":{formula:"Twierdzenie Pitagorasa: $a^2+b^2=c^2$",steps:[`**Znajdź trójkąty podobne**
Trójkąty $ABE$ i $DCE$ mają kąty proste przy $A$ i $D$. Kąty przy $E$ też są równe, więc te trójkąty są podobne.
Odpowiadające sobie przyprostokątne:
$\\frac{|AE|}{|DE|}=\\frac{|AB|}{|CD|}$
$\\frac{|AE|}{|DE|}=\\frac{12}{6}=2$`,`**Oblicz długość odcinka AE**
Z proporcji wynika $|AE|=2\\cdot|DE|$.
Cała wysokość to $24$. Oznacz $|DE|=x$:
$2x+x=24$
$x=8$
Stąd $|AE|=2\\cdot8=16$.`,`**Użyj twierdzenia Pitagorasa**
W trójkącie $ABE$ szukany odcinek $BE$ to przeciwprostokątna:
$|BE|^2=12^2+16^2$
$|BE|^2=144+256=400$
$|BE|=20$`],points:[0,1,2],result:"$|BE|=20$",trap:"Przyjęcie, że punkt $E$ leży w połowie wysokości, czyli $|AE|=12$. Kusi, bo równe kąty przy $E$ wyglądają na symetrię. Podstawy mają jednak różne długości, więc odcinek $AE$ jest dwa razy dłuższy niż $DE$."},"MMAP-P0-100-2408-n21":{formula:"Środek odcinka: $S=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$",steps:[`**Znajdź wierzchołek A**
Punkt $A$ leży na obu danych prostych, więc:
$\\frac{1}{2}x-1=2x-4$
$-\\frac{3}{2}x=-3$
$x=2$, a wtedy $y=2\\cdot2-4=0$.
$A=(2,0)$`,`**Znajdź wierzchołek C**
Przekątne równoległoboku dzielą się na połowy, więc $S=(9,11)$ to środek odcinka $AC$. Oznacz $C=(x_C,y_C)$:
$\\frac{2+x_C}{2}=9$, więc $x_C=16$.
$\\frac{0+y_C}{2}=11$, więc $y_C=22$.
$C=(16,22)$`,`**Wyznacz prostą BC**
Bok $BC$ jest równoległy do $AD$, więc ma ten sam współczynnik kierunkowy $2$:
$y=2x+b$
Podstaw punkt $C$:
$22=2\\cdot16+b$
$b=-10$
Prosta $BC$: $y=2x-10$.`,`**Przetnij prostą BC z prostą AB**
Punkt $B$ leży na obu tych prostych:
$\\frac{1}{2}x-1=2x-10$
$9=\\frac{3}{2}x$
$x=6$
$y=\\frac{1}{2}\\cdot6-1=2$
$B=(6,2)$`],points:[1,2,3,4],result:"$B=(6,2)$",trap:"Policzenie środka odcinka $AS$ zamiast punktu $C$. Kusi, bo wzór na środek chce się od razu zastosować do dwóch znanych punktów. Tutaj to $S$ jest środkiem, a niewiadomą jest koniec odcinka $C$."},"MMAP-P0-100-2408-n29":{formula:"Prawdopodobieństwo klasyczne: $P(A)=\\frac{|A|}{|\\Omega|}$",steps:[`**Policz wszystkie wyniki**
Wynik to para: liczba ze zbioru $C$ i liczba ze zbioru $D$.
W $C$ jest $5$ liczb, a w $D$ są $3$, więc:
$|\\Omega|=5\\cdot3=15$`,`**Wypisz pary sprzyjające**
Suma ma być większa od $9$, czyli co najmniej $10$.
Największa liczba z $D$ to $3$, więc z $C$ pasują tylko $7$ i $9$:
$(7,3)$
$(9,1)$, $(9,2)$, $(9,3)$
$|A|=4$`,`**Oblicz prawdopodobieństwo**
$P(A)=\\frac{|A|}{|\\Omega|}=\\frac{4}{15}$`],points:[1,1,2],result:"$P(A)=\\frac{4}{15}$",trap:"Zaliczenie pary $(7,2)$, której suma to dokładnie $9$. Kusi, bo łatwo przeczytać „większa od 9” jako „co najmniej 9”. Liczba $9$ nie jest większa od $9$."},"MMAP-P0-100-2408-n30":{formula:"Wierzchołek paraboli: $p=-\\frac{b}{2a}$",steps:[`**Zapisz wyrażenie z jedną zmienną**
$x+y=12$, więc $y=12-x$.
$f(x)=2x^2+(12-x)^2$
$f(x)=2x^2+144-24x+x^2$
$f(x)=3x^2-24x+144$
Liczby są nieujemne, więc $x\\ge0$ i $12-x\\ge0$. Dlatego $x\\in[0,12]$.`,`**Znajdź najmniejszą wartość funkcji**
Przed $x^2$ stoi liczba dodatnia, więc ramiona paraboli idą w górę. Najmniejsza wartość jest w wierzchołku:
$x=-\\frac{b}{2a}=\\frac{24}{2\\cdot3}=4$
Liczba $4$ należy do przedziału $[0,12]$.`,`**Oblicz y i najmniejszą wartość**
$y=12-4=8$
$2\\cdot4^2+8^2=32+64=96$`],points:[1,2,3],result:"$x=4$, $y=8$, najmniejsza wartość to $96$.",trap:"Sprawdzanie wybranych par, na przykład $x=y=6$, i wybranie najlepszej. Kusi, bo równe liczby wyglądają na naturalny wybór, ale dają $108$, a nie $96$. Za samo sprawdzanie par, bez wzoru z jedną zmienną, CKE daje 0 pkt."},"MMAP-P0-100-2406-n5":{formula:"Różnica kwadratów: $a^2-b^2=(a-b)(a+b)$",steps:[`**Rozłóż liczbę na czynniki**
Zakładamy, że $n\\ge1$ jest liczbą naturalną.
$5n^3-5n$
$=5n(n^2-1)$
$=5n(n-1)(n+1)$`,`**Zauważ trzy kolejne liczby**
$n-1$, $n$, $n+1$ to trzy kolejne liczby całkowite.
Co najmniej jedna z nich dzieli się przez $2$.
Dokładnie jedna z nich dzieli się przez $3$.`,`**Napisz wniosek**
Iloczyn $5n(n-1)(n+1)$ dzieli się przez $5$, bo ma czynnik $5$. Dzieli się też przez $2$ i przez $3$.
Liczby $2$, $3$ i $5$ nie mają wspólnych dzielników większych od $1$. Dlatego liczba $5n^3-5n$ jest podzielna przez $2\\cdot3\\cdot5=30$, co należało wykazać.`],points:[1,2,2],result:"$5n^3-5n=5(n-1)n(n+1)$, więc liczba jest podzielna przez $30$.",trap:"Sprawdzenie kilku liczb, na przykład $n=2$ i $n=3$, i uznanie dowodu za skończony. Kusi, bo wychodzą $30$ i $120$. Przykłady nie dowodzą, że tak jest dla każdego $n$. Za takie rozwiązanie CKE daje 0 pkt."},"MMAP-P0-100-2406-n10":{steps:[`**Pogrupuj wyrazy**
Z pierwszych dwóch wyrazów wyłącz $4x^2$, a z dwóch ostatnich $-1$:
$4x^3-12x^2-x+3=0$
$4x^2(x-3)-(x-3)=0$`,`**Zapisz lewą stronę jako iloczyn**
Teraz wyłącz przed nawias $(x-3)$:
$(x-3)(4x^2-1)=0$`,`**Przyrównaj pierwszy czynnik do zera**
Iloczyn jest zerem, gdy któryś czynnik jest zerem.
$x-3=0$
$x=3$`,`**Przyrównaj drugi czynnik do zera**
$4x^2-1=0$
$x^2=\\frac{1}{4}$
$x=\\frac{1}{2}$ lub $x=-\\frac{1}{2}$`],points:[0,1,2,3],result:"$x=-\\frac{1}{2}$, $x=\\frac{1}{2}$ lub $x=3$",trap:"Zapisanie z $x^2=\\frac{1}{4}$ tylko $x=\\frac{1}{2}$. Kusi, bo pierwiastek z $\\frac{1}{4}$ to $\\frac{1}{2}$. Kwadrat liczby $-\\frac{1}{2}$ też jest równy $\\frac{1}{4}$. Po zgubieniu tego rozwiązania zostają 2 pkt z 3."},"MMAP-P0-100-2406-n14":{formula:"Postać kanoniczna: $f(x)=a(x-p)^2+q$",steps:[`**Znajdź wierzchołek paraboli**
Punkt $M$ leży na osi $Oy$, a punkt $N$ na osi $Ox$. To jedyne punkty wspólne z osiami.
Parabola ma więc z osią $Ox$ tylko jeden punkt. Taki punkt jest jej wierzchołkiem.
Wierzchołek to $(3,0)$, więc:
$f(x)=a(x-3)^2$`,`**Oblicz współczynnik a**
Punkt $M=(0,18)$ leży na wykresie, więc $f(0)=18$:
$a(0-3)^2=18$
$9a=18$
$a=2$`,`**Zapisz wzór funkcji**
$f(x)=2(x-3)^2$`],points:[1,1,2],result:"$f(x)=2(x-3)^2$",trap:"Pominięcie litery $a$ i zapisanie $f(x)=(x-3)^2$. Kusi, bo wierzchołek już się zgadza. Sprawdź jednak drugi punkt: $(0-3)^2=9$, a ma wyjść $18$."},"MMAP-P0-100-2406-n22":{formula:"Pole trójkąta prostokątnego: $P=\\frac{1}{2}ab$ lub $P=\\frac{1}{2}ch$",steps:[`**Oblicz długość odcinka AS**
$S$ to środek boku $BC$, więc $|BS|=6$. Trójkąt $ABS$ ma kąt prosty przy $B$.
Z twierdzenia Pitagorasa:
$|AS|^2=12^2+6^2=180$
$|AS|=\\sqrt{180}=6\\sqrt{5}$`,`**Zapisz pole na dwa sposoby**
$BP$ jest prostopadły do $AS$, więc to wysokość trójkąta $ABS$ opuszczona na bok $AS$.
To samo pole możesz policzyć z przyprostokątnych albo z boku $AS$ i wysokości $BP$:
$\\frac{1}{2}\\cdot12\\cdot6$
$=\\frac{1}{2}\\cdot6\\sqrt{5}\\cdot|BP|$`,`**Oblicz długość odcinka BP**
Pomnóż obie strony przez $2$:
$72=6\\sqrt{5}\\cdot|BP|$
$|BP|=\\frac{12}{\\sqrt{5}}$
Usuń pierwiastek z mianownika, mnożąc licznik i mianownik przez $\\sqrt{5}$:
$|BP|=\\frac{12\\sqrt{5}}{5}$`],points:[1,1,2],result:"$|BP|=\\frac{12\\sqrt{5}}{5}$",trap:"Przyjęcie, że punkt $P$ leży w połowie odcinka $AS$. Kusi, bo $S$ też jest środkiem boku. Wysokość poprowadzona z kąta prostego trafia w środek przeciwprostokątnej tylko wtedy, gdy przyprostokątne są równe. Tu mają długości $12$ i $6$."},"MMAP-P0-100-2406-n24":{formula:"Proste prostopadłe: $a_1\\cdot a_2=-1$",steps:[`**Znajdź środek odcinka AB**
Symetralna przechodzi przez środek odcinka i jest do niego prostopadła.
$M=\\left(\\frac{2+10}{2},\\frac{8+2}{2}\\right)$
$M=(6,5)$`,`**Wyznacz równanie symetralnej**
Współczynnik kierunkowy prostej $AB$:
$a_{AB}=\\frac{2-8}{10-2}=-\\frac{3}{4}$
Prosta prostopadła ma współczynnik $\\frac{4}{3}$, bo $-\\frac{3}{4}\\cdot\\frac{4}{3}=-1$.
Przechodzi przez $M$:
$y=\\frac{4}{3}(x-6)+5$
$y=\\frac{4}{3}x-3$`,`**Znajdź punkt P na osi Ox**
Na osi $Ox$ druga współrzędna jest zerem:
$0=\\frac{4}{3}x-3$
$x=3\\cdot\\frac{3}{4}=\\frac{9}{4}$
$P=\\left(\\frac{9}{4},0\\right)$`,`**Oblicz długość odcinka AP**
Ze wzoru na odległość dwóch punktów:
$|AP|^2=\\left(\\frac{9}{4}-2\\right)^2+(0-8)^2$
$|AP|^2=\\frac{1}{16}+64$
$|AP|^2=\\frac{1025}{16}$
$1025=25\\cdot41$, więc:
$|AP|=\\frac{5\\sqrt{41}}{4}$`],points:[1,2,3,4],result:"$P=\\left(\\frac{9}{4},0\\right)$, $|AP|=\\frac{5\\sqrt{41}}{4}$",trap:"Zły współczynnik prostej prostopadłej, na przykład samo $\\frac{3}{4}$ albo $-\\frac{4}{3}$. Kusi, bo trzeba jednocześnie odwrócić ułamek i zmienić znak. Jeśli to jedyny błąd i doprowadzisz rachunki do końca, CKE daje najwyżej 2 pkt z 4."},"MMAP-P0-100-2406-n31":{formula:"Prawdopodobieństwo klasyczne: $P(A)=\\frac{|A|}{|\\Omega|}$",steps:[`**Policz wszystkie wyniki**
Wynik to para liczb: z pierwszego i z drugiego rzutu.
$|\\Omega|=6\\cdot6=36$`,`**Policz wyniki sprzyjające**
Pierwsza liczba ma być większa od drugiej. Licz według pierwszego rzutu.
Dla $1$ nie ma żadnej pary.
Dla $2$ jest $1$ para: $(2,1)$.
Dla $3$ są $2$ pary, dla $4$ są $3$, dla $5$ są $4$, a dla $6$ jest $5$ par.
$|A|=1+2+3+4+5=15$`,`**Oblicz prawdopodobieństwo**
$P(A)=\\frac{15}{36}=\\frac{5}{12}$`],points:[1,1,2],result:"$P(A)=\\frac{15}{36}=\\frac{5}{12}$",trap:"Odpowiedź $\\frac{1}{2}$. Kusi, bo oba rzuty wyglądają tak samo, więc „albo większy pierwszy, albo drugi”. Jest jeszcze $6$ wyników z dwiema równymi liczbami i one nie pasują."},"MMAP-P0-100-2405-n3":{formula:"Kwadrat sumy: $(a+b)^2=a^2+2ab+b^2$",steps:[`**Rozwiń nawiasy**
Zakładamy, że $n\\ge1$ jest liczbą naturalną.
$n^2+(n+1)^2+(n+2)^2$
$=n^2+n^2+2n+1$
$+\\,n^2+4n+4$
$=3n^2+6n+5$`,`**Wydziel wielokrotność trójki**
Zapisz $5$ jako $3+2$, bo reszta ma wyjść $2$:
$3n^2+6n+3+2$
$=3(n^2+2n+1)+2$`,`**Napisz wniosek**
Liczba $n$ jest naturalna, więc $n^2+2n+1$ też jest liczbą naturalną.
Dana suma to wielokrotność $3$ powiększona o $2$. Dlatego przy dzieleniu przez $3$ daje resztę $2$, co należało wykazać.`],points:[1,2,2],result:`$n^2+(n+1)^2+(n+2)^2$
$=3(n^2+2n+1)+2$
Reszta z dzielenia przez $3$ to $2$.`,trap:"Sprawdzenie tylko kilku liczb, na przykład $n=1$ i $n=2$. Kusi, bo sumy $14$ i $29$ rzeczywiście dają resztę $2$. To nie dowodzi, że tak jest zawsze. Za takie rozwiązanie CKE daje 0 pkt."},"MMAP-P0-100-2405-n9":{steps:[`**Pogrupuj wyrazy**
Z pierwszych dwóch wyrazów wyłącz $x^2$, a z dwóch ostatnich $-3$:
$x^3-2x^2-3x+6=0$
$x^2(x-2)-3(x-2)=0$`,`**Zapisz lewą stronę jako iloczyn**
Wyłącz przed nawias $(x-2)$:
$(x-2)(x^2-3)=0$`,`**Przyrównaj pierwszy czynnik do zera**
Iloczyn jest zerem, gdy któryś czynnik jest zerem.
$x-2=0$
$x=2$`,`**Przyrównaj drugi czynnik do zera**
$x^2-3=0$
$x^2=3$
$x=\\sqrt{3}$ lub $x=-\\sqrt{3}$`],points:[0,1,2,3],result:"$x=-\\sqrt{3}$, $x=\\sqrt{3}$ lub $x=2$",trap:"Zapisanie z $x^2=3$ tylko $x=\\sqrt{3}$. Kusi, bo wystarczy „wyciągnąć pierwiastek”. Kwadrat liczby $-\\sqrt{3}$ też jest równy $3$. Po zgubieniu tego rozwiązania zostają 2 pkt z 3."},"MMAP-P0-100-2405-n17":{formula:"Suma ciągu arytmetycznego: $S_n=\\frac{2a_1+(n-1)r}{2}\\cdot n$",steps:[`**Zapisz trzeci wyraz**
Ze wzoru $a_n=a_1+(n-1)r$ dla $n=3$:
$a_1+2r=-1$`,`**Zapisz sumę piętnastu wyrazów**
Suma $15$ wyrazów to $-165$:
$\\frac{2a_1+14r}{2}\\cdot15=-165$
Skróć ułamek przez $2$:
$(a_1+7r)\\cdot15=-165$
Podziel obie strony przez $15$:
$a_1+7r=-11$`,`**Oblicz różnicę ciągu**
Od drugiego równania odejmij pierwsze:
$(a_1+7r)-(a_1+2r)$
$=-11-(-1)$
$5r=-10$
$r=-2$`],points:[0,1,2],result:"$r=-2$",trap:"Potraktowanie liczby $-165$ jako piętnastego wyrazu i zapisanie $a_1+14r=-165$. Kusi, bo w treści obok siebie stoją „piętnaście” i $-165$. To jednak suma piętnastu wyrazów. Za takie rozwiązanie CKE daje 0 pkt."},"MMAP-P0-100-2405-n24":{formula:"Długość odcinka: $|BC|=\\sqrt{(x_C-x_B)^2+(y_C-y_B)^2}$",steps:[`**Zauważ, że P jest środkiem AC**
Przekątne równoległoboku dzielą się na połowy. Dlatego $P=(6,7)$ to środek odcinka $AC$.
Do długości $BC$ potrzebujesz więc punktu $C$.`,`**Znajdź wierzchołek C**
Oznacz $C=(x_C,y_C)$ i użyj wzoru na środek odcinka:
$\\frac{-2+x_C}{2}=6$, więc $x_C=14$.
$\\frac{6+y_C}{2}=7$, więc $y_C=8$.
$C=(14,8)$`,`**Oblicz długość boku BC**
$B=(10,2)$ i $C=(14,8)$, więc:
$|BC|^2=(14-10)^2+(8-2)^2$
$|BC|^2=16+36=52$
$|BC|=\\sqrt{52}=2\\sqrt{13}$`],points:[0,1,2],result:"$|BC|=2\\sqrt{13}$",trap:"Policzenie długości odcinka $BP$ zamiast boku $BC$. Kusi, bo oba punkty są dane i od razu można podstawić je do wzoru. $BP$ to jednak połowa przekątnej, a nie bok."},"MMAP-P0-100-2405-n30":{formula:"Prawdopodobieństwo klasyczne: $P(A)=\\frac{|A|}{|\\Omega|}$",steps:[`**Policz wszystkie wyniki**
Wynik to para liczb. Losujesz ze zwracaniem, więc za drugim razem znów masz $5$ liczb:
$|\\Omega|=5\\cdot5=25$`,`**Policz pary o parzystej sumie**
Suma jest parzysta, gdy obie liczby są parzyste albo obie nieparzyste.
Parzyste: $6$, $8$. To $2$ liczby.
Nieparzyste: $5$, $7$, $9$. To $3$ liczby.
$|A|=2\\cdot2+3\\cdot3=13$`,`**Oblicz prawdopodobieństwo**
$P(A)=\\frac{|A|}{|\\Omega|}=\\frac{13}{25}$`],points:[1,1,2],result:"$P(A)=\\frac{13}{25}$",trap:"Losowanie bez zwracania, czyli $5\\cdot4=20$ par. Kusi, bo wiele zadań tak właśnie wygląda. Tutaj liczba wraca do zbioru i może się powtórzyć. Za rozwiązanie bez zwracania CKE daje 0 pkt."},"MMAP-P0-100-2405-n31":{formula:"Wierzchołek paraboli: $p=-\\frac{b}{2a}$",steps:[`**Policz odcinki siatki na rysunku**
Siatka to $4$ odcinki długości $x$ (dwa zewnętrzne i dwa wewnętrzne) oraz $6$ odcinków długości $y$ (trzy u góry i trzy na dole).
Liczby $x$ i $y$ są w metrach:
$4x+6y=36$
Stąd $6y=36-4x$, czyli:
$y=6-\\frac{2}{3}x$`,`**Zapisz sumę pól jako funkcję**
Trzy prostokąty o bokach $x$ i $y$ mają razem pole $3xy$:
$P(x)=3x\\left(6-\\frac{2}{3}x\\right)$
$P(x)=-2x^2+18x$
Długości są dodatnie, więc $x>0$ i $6-\\frac{2}{3}x>0$. Stąd $x\\in(0,9)$.`,`**Znajdź x dla największego pola**
Przed $x^2$ stoi liczba ujemna, więc największa wartość jest w wierzchołku:
$x=-\\frac{b}{2a}=-\\frac{18}{2\\cdot(-2)}$
$x=4{,}5$
Ta liczba należy do przedziału $(0,9)$.`,`**Oblicz y**
$y=6-\\frac{2}{3}\\cdot4{,}5$
$y=6-3=3$`],points:[1,2,3,4],result:"$x=4{,}5$ m i $y=3$ m",trap:"Liczenie każdego wybiegu osobno, czyli $6x+6y=36$. Kusi, bo trzy prostokąty mają po dwa boki $x$. Ściany wewnętrzne są jednak wspólne i siatkę stawia się tam raz. Po takim błędzie, nawet z dobrymi dalszymi rachunkami, CKE daje najwyżej 3 pkt z 4."},"MMAP-P0-100-2312-n5":{formula:"Liczba nieparzysta: $n=2k+1$, gdzie $k$ jest liczbą całkowitą",steps:[`**Podstaw liczbę nieparzystą**
Zakładamy, że $n=2k+1$, gdzie $k$ jest liczbą całkowitą.
$3(2k+1)^2+4(2k+1)+1$
$=3(4k^2+4k+1)$
$+\\,8k+4+1$
$=12k^2+20k+8$`,`**Wyłącz czwórkę przed nawias**
Każdy składnik dzieli się przez $4$:
$12k^2+20k+8$
$=4(3k^2+5k+2)$`,`**Napisz wniosek**
Liczba $k$ jest całkowita, więc $3k^2+5k+2$ też jest liczbą całkowitą.
Dana liczba to $4$ razy liczba całkowita. Dlatego dla każdej nieparzystej $n$ jest podzielna przez $4$, co należało wykazać.`],points:[1,2,2],result:"$3n^2+4n+1=4(3k^2+5k+2)$ dla $n=2k+1$, więc liczba jest podzielna przez $4$.",trap:"Sprawdzenie tylko kilku liczb, na przykład $n=1$, $3$ i $5$. Kusi, bo za każdym razem wychodzi liczba podzielna przez $4$. To nie dowodzi, że tak jest dla każdej liczby nieparzystej. Za takie rozwiązanie CKE daje 0 pkt."},"MMAP-P0-100-2312-n9":{steps:[`**Przenieś wszystko i pogrupuj**
Po prawej ma zostać zero:
$2x^3+3x^2-10x-15=0$
Z pierwszych dwóch wyrazów wyłącz $x^2$, a z dwóch ostatnich $-5$:
$x^2(2x+3)-5(2x+3)=0$`,`**Zapisz lewą stronę jako iloczyn**
Wyłącz przed nawias $(2x+3)$:
$(2x+3)(x^2-5)=0$`,`**Przyrównaj pierwszy czynnik do zera**
Iloczyn jest zerem, gdy któryś czynnik jest zerem.
$2x+3=0$
$x=-\\frac{3}{2}$`,`**Przyrównaj drugi czynnik do zera**
$x^2-5=0$
$x^2=5$
$x=\\sqrt{5}$ lub $x=-\\sqrt{5}$`],points:[0,1,2,3],result:"$x=-\\frac{3}{2}$, $x=-\\sqrt{5}$ lub $x=\\sqrt{5}$",trap:"Podzielenie obu stron przez $2x+3$ po zapisaniu $x^2(2x+3)=5(2x+3)$. Kusi, bo ten sam nawias stoi po obu stronach. Ginie wtedy rozwiązanie $x=-\\frac{3}{2}$, przy którym nawias jest zerem. Za dzielenie bez założenia i same $\\pm\\sqrt{5}$ CKE daje 1 pkt z 3."},"MMAP-P0-100-2312-n24":{formula:"Twierdzenie o przecinających się cięciwach: $|PA|\\cdot|PB|=|PC|\\cdot|PD|$",steps:[`**Znajdź trójkąty podobne**
Trójkąty $APC$ i $DPB$ mają równe kąty przy $P$, bo to kąty wierzchołkowe.
Kąty przy $A$ i $D$ też są równe, bo to kąty wpisane oparte na łuku $BC$.
Te trójkąty są więc podobne. Stąd:
$\\frac{|PA|}{|PD|}=\\frac{|PC|}{|PB|}$`,`**Oblicz długość odcinka PA**
$\\frac{|PA|}{5}=\\frac{8}{4}$
$|PA|=5\\cdot2=10$`,`**Oblicz średnicę i promień**
$AB$ to średnica i składa się z odcinków $PA$ i $PB$:
$|AB|=10+4=14$
Promień to połowa średnicy:
$r=14:2=7$`],points:[1,1,2],result:"$r=7$",trap:"Zapisanie proporcji z pomieszanymi bokami, na przykład $|PA|\\cdot|PC|=|PB|\\cdot|PD|$. Kusi, bo te odcinki leżą obok siebie na rysunku. Mnoży się dwie części tej samej cięciwy: $PA$ z $PB$ oraz $PC$ z $PD$."},"MMAP-P0-100-2312-n27":{formula:"Reguła mnożenia: liczby możliwości kolejnych wyborów mnoży się",steps:[`**Ustal trzy pierwsze cyfry**
Każda następna cyfra jest o $3$ mniejsza. Cyfry to liczby od $0$ do $9$.
Pasują tylko:
$(9,6,3)$, $(8,5,2)$
$(7,4,1)$, $(6,3,0)$
To $4$ możliwości.`,`**Policz trzy ostatnie cyfry**
Wszystkie cyfry mają być różne. Z $10$ cyfr trzy są już użyte, więc zostaje $7$.
Czwartą wybierasz na $7$ sposobów, piątą na $6$, a szóstą na $5$:
$7\\cdot6\\cdot5=210$`,`**Pomnóż liczby możliwości**
$4\\cdot210=840$`],points:[1,1,2],result:"$840$",trap:"Przyjęcie, że w numerze nie może być cyfry $0$. Kusi, bo zwykła liczba sześciocyfrowa nie zaczyna się od zera. Numer CAN może jednak zawierać zero, a ciąg $(6,3,0)$ też pasuje. Za wynik policzony konsekwentnie bez zera CKE daje 1 pkt z 2."},"MMAP-P0-100-2312-n30":{formula:"Pole trapezu: $P=\\frac{a+b}{2}\\cdot h$",steps:[`**Zapisz związek i wzór na pole**
Oznacz krótszą podstawę $b$, a wysokość $h$ (obie w dm). Z treści:
$b+h=18$, więc $h=18-b$
Dłuższa podstawa to $12$, więc:
$P=\\frac{12+b}{2}\\cdot h$`,`**Zapisz pole jedną zmienną**
$P(b)=\\frac{1}{2}(12+b)(18-b)$
$P(b)=-\\frac{1}{2}b^2+3b+108$
Musi być $b>0$. Krótsza podstawa jest mniejsza niż $12$, więc $b\\in(0,12)$.`,`**Znajdź najlepszą długość podstawy**
Przed $b^2$ stoi liczba ujemna, więc największa wartość jest w wierzchołku paraboli:
$p=-\\frac{3}{2\\cdot\\left(-\\frac{1}{2}\\right)}=3$
Liczba $3$ należy do przedziału $(0,12)$, więc $b=3$.`,`**Oblicz największe pole**
$h=18-3=15$
$P=\\frac{12+3}{2}\\cdot15$
$P=7{,}5\\cdot15=112{,}5$`],points:[1,2,3,4],result:"$b=3$ dm, $P=112{,}5$ dm$^2$",trap:"Sprawdzanie pola dla kilku wybranych długości i wybranie największego. Kusi, bo rachunki są łatwe. To nie dowodzi, że dla żadnej innej długości pole nie jest większe. Za same takie próby, bez wzoru z jedną zmienną, CKE daje 0 pkt."},"MMAP-P0-100-2308-n4":{steps:[`**Zapisz liczbę jako iloczyn**
Zakładamy, że $n\\ge1$ jest liczbą naturalną.
$3n^3+18n^2+15n$
$=3n(n^2+6n+5)$
Trójmian $n^2+6n+5$ ma pierwiastki $-1$ i $-5$, więc:
$=3n(n+1)(n+5)$`,`**Uzasadnij podzielność przez 3 i 2**
Iloczyn ma czynnik $3$, więc dzieli się przez $3$.
$n$ i $n+1$ to dwie kolejne liczby naturalne. Jedna z nich jest parzysta, więc iloczyn dzieli się też przez $2$.`,`**Napisz wniosek**
Liczba dzieli się przez $2$ i przez $3$, a te liczby nie mają wspólnych dzielników większych od $1$.
Dlatego $3n^3+18n^2+15n$ jest podzielna przez $6$, co należało wykazać.`],points:[1,2,2],result:`$3n^3+18n^2+15n$
$=3n(n+1)(n+5)$
Liczba jest podzielna przez $6$.`,trap:"Sprawdzenie kilku liczb, na przykład $n=1$ i $n=2$, i uznanie dowodu za skończony. Kusi, bo wychodzą $36$ i $126$, obie podzielne przez $6$. Przykłady nie dowodzą, że tak jest zawsze. Za takie rozwiązanie CKE daje 0 pkt."},"MMAP-P0-100-2308-n9":{steps:[`**Pogrupuj wyrazy**
Z pierwszych dwóch wyrazów wyłącz $x^2$, a z dwóch ostatnich $-1$:
$3x^3-2x^2-3x+2=0$
$x^2(3x-2)-(3x-2)=0$`,`**Zapisz lewą stronę jako iloczyn**
Wyłącz przed nawias $(3x-2)$:
$(3x-2)(x^2-1)=0$`,`**Przyrównaj pierwszy czynnik do zera**
Iloczyn jest zerem, gdy któryś czynnik jest zerem.
$3x-2=0$
$x=\\frac{2}{3}$`,`**Przyrównaj drugi czynnik do zera**
$x^2-1=0$
$x^2=1$
$x=1$ lub $x=-1$`],points:[0,1,2,3],result:"$x=-1$, $x=\\frac{2}{3}$ lub $x=1$",trap:"Zapisanie z $x^2=1$ tylko $x=1$. Kusi, bo $1$ widać od razu. Kwadrat liczby $-1$ też jest równy $1$. Po zgubieniu tego rozwiązania zostają 2 pkt z 3."},"MMAP-P0-100-2308-n18":{formula:"Ciąg arytmetyczny $(a,b,c)$: $b=\\frac{a+c}{2}$",steps:[`**Zapisz warunek ciągu**
Środkowy wyraz jest średnią dwóch sąsiednich:
$x^2=\\frac{(3x^2+5x)+(20-x^2)}{2}$`,`**Uprość równanie**
Pomnóż obie strony przez $2$:
$2x^2=3x^2+5x+20-x^2$
$2x^2=2x^2+5x+20$`,`**Oblicz x**
Od obu stron odejmij $2x^2$:
$0=5x+20$
$x=-4$
Dla sprawdzenia: wyrazy to $28$, $16$, $4$. Każdy następny jest o $12$ mniejszy.`],points:[1,1,2],result:"$x=-4$",trap:"Zapisanie różnicy bez nawiasu: $x^2-3x^2+5x$ zamiast $x^2-(3x^2+5x)$. Kusi, bo nawias wygląda na zbędny. Minus zmienia jednak znak także przy $5x$. Za konsekwentne rozwiązanie z tym błędem CKE daje 1 pkt z 2."},"MMAP-P0-100-2308-n24":{formula:"Pole trapezu: $P=\\frac{a+b}{2}\\cdot h$",steps:[`**Opuść wysokości na podstawę**
Poprowadź z $D$ i $C$ wysokości $DE$ i $CF$ na podstawę $AB$.
W trójkącie $AED$ kąt przy $A$ ma $60^\\circ$, a przeciwprostokątna $AD$ ma długość $4$.
$|AE|=4\\cdot\\cos60^\\circ=4\\cdot\\frac{1}{2}=2$`,`**Oblicz wysokość i dolną podstawę**
$h=4\\cdot\\sin60^\\circ$
$h=4\\cdot\\frac{\\sqrt{3}}{2}=2\\sqrt{3}$
Trapez jest równoramienny, więc $|FB|=|AE|=2$.
$|AB|=2+6+2=10$`,`**Policz pole trapezu**
$P=\\frac{10+6}{2}\\cdot2\\sqrt{3}$
$P=8\\cdot2\\sqrt{3}=16\\sqrt{3}$`],points:[1,1,2],result:"$P=16\\sqrt{3}$",trap:"Zamiana miejscami sinusa i cosinusa, czyli $|AE|=2\\sqrt{3}$ i $h=2$. Kusi, bo obie liczby pochodzą z tego samego trójkąta. Zapamiętaj, że naprzeciw kąta $30^\\circ$ leży krótszy bok, równy połowie przeciwprostokątnej. Za błędne związki w tym trójkącie CKE daje 0 pkt."},"MMAP-P0-100-2308-n31":{formula:"Prawdopodobieństwo klasyczne: $P(A)=\\frac{|A|}{|\\Omega|}$",steps:[`**Policz wszystkie wyniki**
Wynik to para liczb w kolejności losowania. Losujesz bez zwracania, więc za drugim razem zostają $4$ liczby:
$|\\Omega|=5\\cdot4=20$`,`**Wypisz pary sprzyjające**
Liczby nieparzyste to $1$, $3$ i $5$. Obie wylosowane liczby muszą być z tych trzech i różne:
$(1,3)$, $(1,5)$
$(3,1)$, $(3,5)$
$(5,1)$, $(5,3)$
$|A|=6$`,`**Oblicz prawdopodobieństwo**
$P(A)=\\frac{6}{20}=\\frac{3}{10}$`],points:[1,1,2],result:"$P(A)=\\frac{3}{10}$",trap:"Losowanie ze zwracaniem, czyli $\\frac{9}{25}$. Kusi, bo liczy się wtedy pary takie jak $(1,1)$ i wygląda to naturalnie. Bez zwracania wylosowana liczba nie może się powtórzyć."},"MMAP-P0-100-2305-n3":{formula:"Kwadrat sumy: $(a+b)^2=a^2+2ab+b^2$",steps:[`**Rozwiń i zapisz jako iloczyn**
Zakładamy, że $n\\ge1$ jest liczbą naturalną.
$(2n+1)^2-1$
$=4n^2+4n+1-1$
$=4n^2+4n$
$=4n(n+1)$`,`**Zauważ liczbę parzystą**
$n$ i $n+1$ to dwie kolejne liczby naturalne. Jedna z nich jest parzysta.
Dlatego $n(n+1)=2m$ dla pewnej liczby naturalnej $m$.`,`**Napisz wniosek**
$4n(n+1)=4\\cdot2m=8m$
Dana liczba to $8$ razy liczba naturalna. Dlatego jest podzielna przez $8$, co należało wykazać.`],points:[1,2,2],result:`$(2n+1)^2-1=4n(n+1)$
Liczba jest podzielna przez $8$.`,trap:"Zakończenie na $4n(n+1)$ ze stwierdzeniem, że widać podzielność przez $8$. Kusi, bo czwórka już stoi przed nawiasem. Trzeba jeszcze napisać, że $n(n+1)$ jest liczbą parzystą. Bez tego zostaje 1 pkt z 2."},"MMAP-P0-100-2305-n9":{steps:[`**Pogrupuj wyrazy**
Z pierwszych dwóch wyrazów wyłącz $x^2$, a z dwóch ostatnich $-4$:
$3x^3-2x^2-12x+8=0$
$x^2(3x-2)-4(3x-2)=0$`,`**Zapisz lewą stronę jako iloczyn**
Wyłącz przed nawias $(3x-2)$:
$(3x-2)(x^2-4)=0$`,`**Przyrównaj pierwszy czynnik do zera**
Iloczyn jest zerem, gdy któryś czynnik jest zerem.
$3x-2=0$
$x=\\frac{2}{3}$`,`**Przyrównaj drugi czynnik do zera**
$x^2-4=0$
$x^2=4$
$x=2$ lub $x=-2$`],points:[0,1,2,3],result:"$x=-2$, $x=\\frac{2}{3}$ lub $x=2$",trap:"Zapisanie z $x^2=4$ tylko $x=2$. Kusi, bo $\\sqrt{4}=2$. Kwadrat liczby $-2$ też jest równy $4$. Po zgubieniu tego rozwiązania zostają 2 pkt z 3."},"MMAP-P0-100-2305-n17":{formula:"Suma ciągu arytmetycznego: $S_n=\\frac{2a_1+(n-1)r}{2}\\cdot n$",steps:[`**Rozpoznaj ciąg arytmetyczny**
Raty tworzą ciąg arytmetyczny. Każda jest o $30$ zł mniejsza, więc $r=-30$.
Rat jest $18$, a razem dają $8910$ zł:
$n=18$, $S_{18}=8910$
$a_1$ to pierwsza rata w złotych.`,`**Ułóż równanie**
$\\frac{2a_1+17\\cdot(-30)}{2}\\cdot18=8910$
Skróć $18$ z dwójką w mianowniku:
$(2a_1-510)\\cdot9=8910$`,`**Oblicz pierwszą ratę**
$2a_1-510=990$
$2a_1=1500$
$a_1=750$`],points:[0,1,2],result:"$750$ zł",trap:"Przyjęcie $r=30$ zamiast $r=-30$. Kusi, bo w treści stoi liczba $30$, a słowo „mniejsza” łatwo pominąć. Wychodzi wtedy $240$ zł, czyli ostatnia rata. Jeśli nie zauważysz, że to ostatnia rata, CKE daje najwyżej 1 pkt z 2."},"MMAP-P0-100-2305-n22":{formula:"Skala podobieństwa $k$: boki rosną $k$ razy, a pole $k^2$ razy",steps:[`**Oblicz przeciwprostokątną małego trójkąta**
Dla trójkąta $T_1$ użyj twierdzenia Pitagorasa:
$c^2=5^2+12^2=169$
$c=13$`,`**Oblicz skalę i boki dużego trójkąta**
Porównaj przeciwprostokątne:
$k=\\frac{26}{13}=2$
Przyprostokątne trójkąta $T_2$ są więc dwa razy dłuższe:
$2\\cdot5=10$ oraz $2\\cdot12=24$`,`**Policz pole trójkąta**
W trójkącie prostokątnym pole to połowa iloczynu przyprostokątnych:
$P=\\frac{1}{2}\\cdot10\\cdot24=120$`],points:[0,1,2],result:"$P=120$",trap:"Pomnożenie pola trójkąta $T_1$, równego $30$, przez samą skalę: $30\\cdot2=60$. Kusi, bo boki rosną dwa razy. Pole rośnie wtedy $2^2=4$ razy, czyli $30\\cdot4=120$."},"MMAP-P0-100-2305-n26":{formula:"Objętość ostrosłupa: $V=\\frac{1}{3}\\cdot P_p\\cdot H$",steps:[`**Oblicz wysokość ostrosłupa**
Patrz na szary trójkąt prostokątny. Jego przeciwprostokątna to wysokość ściany bocznej, równa $6$.
Wysokość ostrosłupa $H$ leży naprzeciw kąta $30^\\circ$:
$H=6\\cdot\\sin30^\\circ$
$H=6\\cdot\\frac{1}{2}=3$`,`**Oblicz krawędź podstawy**
Oznacz krawędź podstawy literą $a$. Drugi bok szarego trójkąta, przy kącie $30^\\circ$, to połowa tej krawędzi:
$\\frac{a}{2}=6\\cdot\\cos30^\\circ$
$\\frac{a}{2}=6\\cdot\\frac{\\sqrt{3}}{2}=3\\sqrt{3}$
$a=6\\sqrt{3}$`,`**Oblicz objętość**
Podstawa jest kwadratem:
$P_p=a^2=(6\\sqrt{3})^2=108$
$V=\\frac{1}{3}\\cdot108\\cdot3=108$`,`**Oblicz pole całkowite**
Pole całkowite to podstawa i cztery jednakowe trójkąty. Każdy ma podstawę $a$ i wysokość $6$:
$P_c=108+4\\cdot\\frac{1}{2}\\cdot6\\sqrt{3}\\cdot6$
$P_c=108+72\\sqrt{3}$`],points:[1,2,3,4],result:"$V=108$, $P_c=108+72\\sqrt{3}$",trap:"Zamiana sinusa z cosinusem, czyli $H=3\\sqrt{3}$ i $\\frac{a}{2}=3$. Kusi, bo obie liczby pochodzą z tego samego trójkąta. Naprzeciw kąta $30^\\circ$ leży krótszy bok. Jeśli to jedyny błąd i doprowadzisz rachunki do końca, CKE daje najwyżej 2 pkt z 4."},"MMAP-P0-100-2305-n30":{formula:"Prawdopodobieństwo klasyczne: $P(A)=\\frac{|A|}{|\\Omega|}$",steps:[`**Policz wszystkie wyniki**
Wynik to para liczb. Losujesz ze zwracaniem, więc za każdym razem masz $8$ liczb:
$|\\Omega|=8\\cdot8=64$`,`**Wypisz pary sprzyjające**
Iloczyn dzieli się przez $15$, gdy dzieli się przez $3$ i przez $5$.
Przez $5$ dzieli się tu tylko liczba $5$, więc jedna z liczb to $5$.
Druga musi dzielić się przez $3$, czyli to $3$, $6$ albo $9$. Liczy się kolejność:
$(5,3)$, $(5,6)$, $(5,9)$
$(3,5)$, $(6,5)$, $(9,5)$
$|A|=6$`,`**Oblicz prawdopodobieństwo**
$P(A)=\\frac{|A|}{|\\Omega|}=\\frac{6}{64}$`],points:[1,1,2],result:"$P(A)=\\frac{6}{64}$",trap:"Policzenie każdej pary tylko raz, czyli $|A|=3$. Kusi, bo iloczyn $3\\cdot5$ i $5\\cdot3$ jest taki sam. To jednak dwa różne wyniki losowania. Tak samo osobno są policzone w liczbie $64$."},"MMAP-P0-100-2305-n31-2":{formula:"Wierzchołek paraboli: $p=-\\frac{b}{2a}$",steps:[`**Zauważ, gdzie funkcja jest największa**
$L(n)=-n^2+22n+279$
Przed $n^2$ stoi liczba ujemna, więc ramiona paraboli idą w dół. Największa wartość jest w wierzchołku.`,`**Znajdź numer dnia**
$p=-\\frac{b}{2a}=-\\frac{22}{2\\cdot(-1)}=11$
Liczba $11$ jest naturalna i mieści się od $1$ do $30$. To jedenasty dzień.`,`**Oblicz liczbę klientów**
$L(11)=-11^2+22\\cdot11+279$
$L(11)=-121+242+279$
$L(11)=400$`],points:[0,1,2],result:"Jedenastego dnia, $400$ klientów.",trap:"Zapisanie $-11^2$ jako $+121$. Kusi, bo kwadrat kojarzy się z liczbą dodatnią. Minus stoi jednak przed potęgą i nie jest do niej podnoszony: $-11^2=-121$."},"MMAP-P0-100-2608-n5":{formula:"Kwadrat sumy: $(a+b)^2=a^2+2ab+b^2$",steps:[`**Zapisz nieparzystą liczbę n**
Liczba $n$ jest nieparzysta, więc ma postać:
$n=2k+1$
Tutaj $k$ jest liczbą całkowitą.`,`**Podstaw do wyrażenia**
W miejsce $n$ wpisz $2k+1$:
$3(2k+1)^2+6(2k+1)+15$
Kwadrat sumy rozpisz ze wzoru $(a+b)^2=a^2+2ab+b^2$:
$=3(4k^2+4k+1)$
$\\quad+6(2k+1)+15$`,`**Uporządkuj i wyłącz 12**
Wymnóż nawiasy:
$12k^2+12k+3$
$\\quad+12k+6+15$
Dodaj wyrazy podobne:
$12k^2+24k+24$
Każdy wyraz dzieli się przez 12, więc:
$=12(k^2+2k+2)$`,`**Zapisz wniosek**
Liczba $k$ jest całkowita, więc $k^2+2k+2$ też jest całkowita.
Dane wyrażenie to 12 razy liczba całkowita.
Dlatego dla każdej nieparzystej liczby całkowitej $n$ liczba $3n^2+6n+15$ jest podzielna przez 12.`],points:[0,1,1,2],result:"Liczba $3n^2+6n+15$ to $12(k^2+2k+2)$, więc dzieli się przez 12.",trap:"Sprawdzenie tylko kilku liczb, np. $n=1$, $n=3$ i $n=5$. Kusi, bo za każdym razem wynik dzieli się przez 12. To jednak nie jest dowód dla każdej liczby nieparzystej i CKE daje za to 0 pkt."},"MMAP-P0-100-2608-n10":{steps:[`**Zapisz układ dwóch równań**
$x$ to cena czekolady, a $y$ to cena batona, obie w złotych.
Zakupy Piotra: $8x+4y=82$
Zakupy Natalii: $3x+9y=60$`,`**Wyznacz y z pierwszego równania**
$4y=82-8x$
Podziel przez 4:
$y=20{,}5-2x$`,`**Podstaw do drugiego równania**
$3x+9(20{,}5-2x)=60$
$3x+184{,}5-18x=60$
$-15x=60-184{,}5$
$-15x=-124{,}5$
$x=8{,}3$`],points:[1,1,2],result:"Czekolada kosztuje $x=8{,}30$ zł.",trap:"Podanie ceny batona, czyli $y=3{,}90$ zł, zamiast ceny czekolady. Kusi, bo po rozwiązaniu układu masz dwie liczby. Polecenie pyta o $x$, czyli o czekoladę."},"MMAP-P0-100-2608-n12":{formula:"Kwadrat sumy: $(a+b)^2=a^2+2ab+b^2$",steps:[`**Odczytaj warunek z punktu**
Punkt $(0,-9)$ leży na wykresie.
To znaczy, że dla argumentu 0 funkcja ma wartość $-9$:
$f(0)=-9$`,`**Zapisz równanie z niewiadomą m**
Podstaw $x=0$ do wzoru funkcji:
$5\\cdot0+m^2+6m=-9$
$m^2+6m=-9$`,`**Rozwiąż równanie**
Przenieś $-9$ na lewą stronę:
$m^2+6m+9=0$
Po lewej jest kwadrat sumy:
$(m+3)^2=0$
$m+3=0$
$m=-3$`],points:[0,1,2],result:"$m=-3$",trap:"Zamiana współrzędnych, czyli wstawienie $x=-9$ i wartości 0. Kusi, bo w punkcie $(0,-9)$ są dwie liczby i łatwo je przestawić. Pierwsza liczba to zawsze $x$, a druga to wartość funkcji."},"MMAP-P0-100-2608-n15":{formula:"Suma ciągu arytmetycznego: $S_n=\\frac{2a_1+(n-1)r}{2}\\cdot n$",steps:[`**Zapisz równanie z sumy**
$a_1$ to pierwszy wyraz, a $r$ to różnica ciągu.
Ze wzoru na sumę dla $n=10$:
$\\frac{2a_1+9r}{2}\\cdot10=90$
$(2a_1+9r)\\cdot5=90$
$2a_1+9r=18$`,`**Zapisz równanie ze średniej**
Średnia trzech liczb to ich suma podzielona przez 3:
$\\frac{a_1+a_7+a_8}{3}=10$
Wiesz, że $a_7=a_1+6r$ oraz $a_8=a_1+7r$.
$a_1+a_1+6r+a_1+7r=30$
$3a_1+13r=30$`,`**Oblicz różnicę r**
Pierwsze równanie pomnóż przez 3, a drugie przez 2:
$6a_1+27r=54$
$6a_1+26r=60$
Odejmij drugie od pierwszego:
$r=-6$`,`**Oblicz pierwszy wyraz**
Wstaw $r=-6$ do pierwszego równania:
$2a_1+9\\cdot(-6)=18$
$2a_1-54=18$
$2a_1=72$
$a_1=36$`],points:[1,2,2,3],result:"$a_1=36$, $r=-6$",trap:"Podzielenie sumy $a_1+a_7+a_8$ przez 2 zamiast przez 3. Kusi, bo średnią często liczy się z dwóch liczb. Tu są trzy wyrazy. Z takim równaniem CKE daje najwyżej 1 pkt z 3."},"MMAP-P0-100-2608-n19":{formula:"Twierdzenie Pitagorasa: $a^2+b^2=c^2$",steps:[`**Narysuj wysokość z punktu D**
$E$ to spodek wysokości z $D$ na podstawę $AB$.
W trapezie równoramiennym odcinek $AE$ to połowa różnicy podstaw:
$|AE|=\\frac{40}{2}=20$`,`**Oblicz odcinek EB**
Trójkąt $EBD$ jest prostokątny, a $BD$ to jego przeciwprostokątna.
$\\cos\\alpha=\\frac{|EB|}{|BD|}$
$\\frac{|EB|}{39}=\\frac{12}{13}$
$|EB|=39\\cdot\\frac{12}{13}=36$`,`**Oblicz wysokość trapezu**
Użyj twierdzenia Pitagorasa w trójkącie $EBD$:
$|DE|^2=39^2-36^2$
$|DE|^2=1521-1296=225$
$|DE|=15$`,`**Oblicz ramię AD**
Trójkąt $AED$ też jest prostokątny:
$|AD|^2=20^2+15^2$
$|AD|^2=400+225=625$
$|AD|=25$`],points:[1,2,3,4],result:"$|AD|=25$",trap:"Przyjęcie, że $|AE|=40$. Kusi, bo 40 to różnica podstaw podana w treści. Ta różnica dzieli się na dwa równe kawałki, po jednym z każdej strony trapezu."},"MMAP-P0-100-2608-n30":{formula:"Pole powierzchni bocznej walca: $P_b=2\\pi rH$",steps:[`**Zapisz zależność między r i H**
$H$ to wysokość walca, a średnica podstawy to $2r$.
Ich suma to 10:
$2r+H=10$
$H=10-2r$`,`**Wyznacz dziedzinę**
Promień i wysokość muszą być większe od zera:
$r>0$
$10-2r>0$, czyli $r<5$
Dlatego $r\\in(0,5)$.`,`**Ułóż wzór funkcji**
Pole boczne walca to $2\\pi rH$.
Wstaw $H=10-2r$:
$P(r)=2\\pi r(10-2r)$
Po wymnożeniu:
$P(r)=-4\\pi r^2+20\\pi r$`,`**Znajdź wierzchołek paraboli**
Przed $r^2$ stoi liczba ujemna, więc największa wartość jest w wierzchołku:
$r=-\\frac{b}{2a}$
$r=-\\frac{20\\pi}{2\\cdot(-4\\pi)}$
$r=\\frac{5}{2}$
Ta liczba należy do dziedziny.`],points:[1,2,3,4],result:`$P(r)=2\\pi r(10-2r)$
$r\\in(0,5)$
Pole boczne jest największe dla $r=\\frac{5}{2}$.`,trap:"Zapisanie $r+H=10$. Kusi, bo w zadaniach o walcu zwykle używa się promienia. Tu do wysokości dodajesz średnicę, czyli $2r$. Z tym błędem CKE daje najwyżej 2 pkt z 4."},"MMAP-P0-100-2606-n5":{formula:"Mnożenie potęg: $a^m\\cdot a^k=a^{m+k}$",steps:[`**Rozpisz potęgi**
Gdy mnożysz potęgi o tej samej podstawie, dodajesz wykładniki. Dlatego:
$7^{n+1}=7^n\\cdot7$
$7^{n+2}=7^n\\cdot7^2$`,`**Wyłącz wspólny czynnik**
W każdym składniku jest $7^n$, więc wyłącz je przed nawias:
$7^n+7^n\\cdot7+7^n\\cdot7^2$
$=7^n(1+7+7^2)$`,`**Zapisz wniosek**
W nawiasie jest:
$1+7+49=57=19\\cdot3$
Cała liczba to więc $19\\cdot3\\cdot7^n$.
Dla $n\\ge0$ liczba $3\\cdot7^n$ jest całkowita.
Dlatego dla każdej liczby całkowitej $n\\ge0$ liczba $7^n+7^{n+1}+7^{n+2}$ jest podzielna przez 19.`],points:[0,1,2],result:`$19\\cdot3\\cdot7^n$
Ta liczba jest podzielna przez 19.`,trap:"Sprawdzenie tylko kilku liczb, np. $n=0$ i $n=1$. Kusi, bo od razu widać, że wynik dzieli się przez 19. To jednak nie jest dowód dla każdego $n$ i CKE daje za to 0 pkt."},"MMAP-P0-100-2606-n8":{formula:"Wzory na pierwiastki: $x=\\frac{-b\\pm\\sqrt{\\Delta}}{2a}$",steps:[`**Pomnóż na krzyż**
Mianowniki nie są zerami, bo $x\\ne0$ i $x\\ne1$. Licznik z jednej strony pomnóż przez mianownik z drugiej:
$3x(3x+4)=(x-1)(x+3)$`,`**Uporządkuj równanie**
Wymnóż nawiasy:
$9x^2+12x=x^2+2x-3$
Przenieś wszystko na lewą stronę:
$8x^2+10x+3=0$`,`**Rozwiąż równanie kwadratowe**
$\\Delta=b^2-4ac$
$\\Delta=10^2-4\\cdot8\\cdot3=4$
$\\sqrt{\\Delta}=2$
$x_1=\\frac{-10-2}{16}=-\\frac{3}{4}$
$x_2=\\frac{-10+2}{16}=-\\frac{1}{2}$`,`**Wybierz liczbę z przedziału**
Do przedziału należą liczby mniejsze od $-\\frac{2}{3}$.
Masz $-\\frac{3}{4}=-0{,}75$, więc ta liczba należy.
Masz $-\\frac{1}{2}=-0{,}5$, więc ta liczba nie należy.
Zostaje $x=-\\frac{3}{4}$.`],points:[1,1,2,3],result:"$x=-\\frac{3}{4}$",trap:"Mnożenie po tej samej wysokości, czyli licznik przez licznik i mianownik przez mianownik: $(3x+4)(x+3)=(x-1)\\cdot3x$. Kusi, bo te wyrażenia stoją obok siebie. Za taką metodę CKE daje 0 pkt."},"MMAP-P0-100-2606-n15":{formula:"Wyraz ciągu arytmetycznego: $a_n=a_1+(n-1)r$",steps:[`**Zapisz wyrazy przez r**
$r$ to różnica ciągu. Każdy następny wyraz jest o $r$ większy:
$a_2=7+r$
$a_3=7+2r$
$a_4=7+3r$`,`**Zapisz sumę i oblicz r**
$7+(7+r)+(7+2r)$
$\\quad+(7+3r)=54$
$28+6r=54$
$6r=26$
$r=\\frac{13}{3}$`,`**Oblicz drugi wyraz**
$a_2=7+r=7+\\frac{13}{3}$
$a_2=\\frac{21}{3}+\\frac{13}{3}=\\frac{34}{3}$`],points:[0,1,2],result:"$a_2=\\frac{34}{3}$",trap:"Zakończenie na $r=\\frac{13}{3}$. Kusi, bo to pierwsza liczba, którą liczysz, i wygląda jak wynik. Polecenie pyta o drugi wyraz, więc trzeba jeszcze dodać 7."},"MMAP-P0-100-2606-n20":{steps:[`**Oznacz kąt i użyj DB = DE**
Oznacz $|\\sphericalangle ABE|=\\beta$.
Z założenia $|DB|=|DE|$, więc trójkąt $DBE$ jest równoramienny. Kąty przy podstawie $BE$ są równe:
$|\\sphericalangle BED|=|\\sphericalangle DBE|=\\beta$`,`**Oblicz kąt ADE**
Suma kątów w trójkącie $DBE$ to $180^\\circ$:
$|\\sphericalangle EDB|=180^\\circ-2\\beta$
Kąty $ADE$ i $EDB$ razem tworzą kąt półpełny, więc:
$|\\sphericalangle ADE|=2\\beta$`,`**Pokaż, że AE = DE**
$BE$ jest środkową, więc $E$ to środek boku $AC$.
$CD$ jest wysokością, więc trójkąt $ADC$ ma kąt prosty przy $D$.
Środek przeciwprostokątnej jest równo oddalony od trzech wierzchołków. Dlatego:
$|AE|=|DE|$`,`**Zakończ dowód**
W trójkącie $ADE$ dwa boki są równe, więc równe są też kąty przy podstawie $AD$:
$|\\sphericalangle CAB|=|\\sphericalangle ADE|$
Wiesz już, że $|\\sphericalangle ADE|=2\\beta$.
Dlatego $|\\sphericalangle CAB|=2\\cdot|\\sphericalangle ABE|$, co należało wykazać.`],points:[1,1,1,2],result:"$|\\sphericalangle CAB|=2\\cdot|\\sphericalangle ABE|$",trap:"Zapisanie $|AE|=|DE|$ bez powodu, bo tak wygląda na rysunku. Kusi, bo te odcinki naprawdę wydają się równe. W dowodzie podaj oba fakty: $E$ jest środkiem $AC$ i kąt $ADC$ jest prosty."},"MMAP-P0-100-2606-n22":{formula:"Środek odcinka: $S=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$",steps:[`**Znajdź punkt A**
$A$ to punkt wspólny prostych $AB$ i $AD$, więc porównaj ich prawe strony:
$\\frac{1}{2}x+9=4x-5$
$14=\\frac{7}{2}x$
$x=4$
Wtedy $y=4\\cdot4-5=11$.
$A=(4,11)$`,`**Znajdź punkt B**
$K=(10,14)$ to środek odcinka $AB$. Środek ma współrzędne równe średniej z końców:
$\\frac{4+x_B}{2}=10$, więc $x_B=16$
$\\frac{11+y_B}{2}=14$, więc $y_B=17$
$B=(16,17)$`,`**Znajdź punkt S**
Przekątne równoległoboku dzielą się na połowy. Dlatego $S$ to środek przekątnej $BD$:
$x_S=\\frac{16+6}{2}=11$
$y_S=\\frac{17+19}{2}=18$`],points:[1,2,3],result:"$S=(11,18)$",trap:"Odejmowanie współrzędnych zamiast dodawania we wzorze na środek odcinka. Kusi, bo we wzorze na długość odcinka jest odejmowanie. Gdy to jedyny błąd, CKE daje najwyżej 1 pkt z 3."},"MMAP-P0-100-2606-n27":{steps:[`**Oblicz wysokość walca**
Trójkąt $ABD$ ma kąt prosty przy $A$. $H=|AD|$ leży naprzeciw kąta $30^\\circ$:
$\\sin30^\\circ=\\frac{H}{4\\sqrt{3}}$
$H=4\\sqrt{3}\\cdot\\frac{1}{2}=2\\sqrt{3}$`,`**Oblicz promień**
$r$ to promień, więc $|AB|=2r$. Ten bok leży przy kącie $30^\\circ$:
$\\cos30^\\circ=\\frac{2r}{4\\sqrt{3}}$
$2r=4\\sqrt{3}\\cdot\\frac{\\sqrt{3}}{2}=6$
$r=3$`,`**Oblicz objętość**
$V=\\pi r^2H$
$V=\\pi\\cdot9\\cdot2\\sqrt{3}$
$V=18\\sqrt{3}\\pi$`,`**Oblicz pole całkowite**
Pole całkowite to dwa koła i powierzchnia boczna:
$P_c=2\\pi r^2+2\\pi rH$
$2\\pi r^2=18\\pi$
$2\\pi rH=12\\sqrt{3}\\pi$
$P_c=18\\pi+12\\sqrt{3}\\pi$`],points:[1,2,3,4],result:`$V=18\\sqrt{3}\\pi$
$P_c=18\\pi+12\\sqrt{3}\\pi$`,trap:"Zamiana boków w trójkącie: średnica $2\\sqrt{3}$ i wysokość 6. Kusi, bo łatwo pomylić sinus z cosinusem. Gdy to jedyny błąd, CKE daje najwyżej 2 pkt z 4."},"MMAP-P0-100-2606-n31":{formula:"Prawdopodobieństwo: $P(A)=\\frac{|A|}{|\\Omega|}$",steps:[`**Policz wszystkie wyniki**
Losujesz dwa razy bez zwracania, a kolejność ma znaczenie.
Pierwszą liczbę wybierasz na 6 sposobów, a drugą na 5:
$|\\Omega|=6\\cdot5=30$`,`**Wypisz pary sprzyjające**
Pierwsza liczba ma być parzysta, a iloczyn większy od 16.
Dla 2 nie ma takiej pary, bo $2\\cdot7=14$.
Dla 4: $(4,5)$, $(4,6)$, $(4,7)$.
Dla 6: $(6,3)$, $(6,4)$, $(6,5)$, $(6,7)$.
Razem $|A|=7$.`,`**Oblicz prawdopodobieństwo**
Podziel liczbę par sprzyjających przez liczbę wszystkich par:
$P(A)=\\frac{|A|}{|\\Omega|}=\\frac{7}{30}$`],points:[1,1,2],result:"$P(A)=\\frac{7}{30}$",trap:"Liczenie $6\\cdot6=36$ wyników, czyli tak, jakby liczba wracała do zbioru. Kusi, bo przy dwóch rzutach kostką jest właśnie 36 wyników. Tu losujesz bez zwracania i za losowanie ze zwracaniem CKE daje 0 pkt."},"MMAP-P0-100-2606-n32":{formula:"Pole trójkąta prostokątnego: $P=\\frac{1}{2}ab$",steps:[`**Zapisz potrzebne odcinki**
$|CF|=x$, a to połowa $|EB|$, więc $|EB|=2x$.
Bok kwadratu ma długość 4, więc:
$|AE|=4-2x$
$|BF|=4-x$`,`**Zapisz pola trzech trójkątów**
Trójkąt $DEF$ to kwadrat bez trzech trójkątów prostokątnych:
$P_{EBF}=\\frac{1}{2}\\cdot2x\\cdot(4-x)$
$P_{EBF}=4x-x^2$
$P_{FCD}=\\frac{1}{2}\\cdot4\\cdot x=2x$
$P_{DAE}=\\frac{1}{2}\\cdot4\\cdot(4-2x)$
$P_{DAE}=8-4x$`,`**Ułóż wzór funkcji**
Od pola kwadratu odejmij te trzy pola:
$P(x)=16-(4x-x^2)$
$\\quad-2x-(8-4x)$
Zmień znaki w nawiasach i zredukuj:
$P(x)=x^2-2x+8$`,`**Znajdź najmniejszą wartość**
Przed $x^2$ stoi liczba dodatnia, więc najmniejsza wartość jest w wierzchołku:
$x=-\\frac{b}{2a}=-\\frac{-2}{2\\cdot1}=1$
Liczba 1 należy do przedziału $(0,2)$.`],points:[0,1,2,3],result:`$P(x)=x^2-2x+8$
Pole jest najmniejsze dla $x=1$.`,trap:"Przyjęcie, że $|EB|=x$ albo $|EB|=\\frac{x}{2}$. Kusi, bo we wzorze $|CF|=\\frac{1}{2}\\cdot|EB|$ stoi połówka. To $CF$ jest połową $EB$, więc $EB$ jest dwa razy dłuższy, czyli $2x$."},"MMAP-P0-100-2605-n7":{steps:[`**Wyłącz 7n przed nawias**
Oba składniki dzielą się przez $7n$:
$7n^2+21n=7n(n+3)$`,`**Zbadaj parzystość**
Liczby $n$ i $n+3$ różnią się o 3, czyli o liczbę nieparzystą.
Dlatego jedna z nich jest parzysta, a druga nieparzysta.
Iloczyn z liczbą parzystą jest parzysty, więc:
$n(n+3)=2k$
Tutaj $k$ jest liczbą całkowitą.`,`**Zapisz wniosek**
$7n^2+21n=7\\cdot2k=14k$
Liczba $k$ jest całkowita.
Dlatego dla każdej liczby całkowitej $n$ liczba $7n^2+21n$ jest podzielna przez 14.`],points:[1,1,2],result:`$7n^2+21n=14k$
Ta liczba jest podzielna przez 14.`,trap:"Sprawdzenie tylko kilku liczb, np. $n=1$ i $n=2$. Kusi, bo za każdym razem wynik dzieli się przez 14. To jednak nie jest dowód dla każdej liczby całkowitej i CKE daje za to 0 pkt."},"MMAP-P0-100-2605-n11":{steps:[`**Ułóż równanie**
$y$ to liczba biletów ulgowych. Normalnych jest wtedy $200-y$.
Po kosztach zostało 75% wpływów, czyli $0{,}75$ całości:
$0{,}75\\cdot\\left(35(200-y)+25y\\right)$
$=4665$`,`**Oblicz całe wpływy**
Podziel obie strony przez $0{,}75$:
$35(200-y)+25y=6220$`,`**Rozwiąż równanie**
$7000-35y+25y=6220$
$-10y=6220-7000$
$-10y=-780$
$y=78$`],points:[1,1,2],result:"Sprzedano 78 biletów ulgowych.",trap:"Dodanie 25% do kwoty 4665 zł, żeby odtworzyć wpływy. Kusi, bo koszty to 25%. Te procenty liczy się jednak od całych wpływów, a 4665 zł to 75% z nich. Dlatego dzielisz przez $0{,}75$."},"MMAP-P0-100-2605-n15":{steps:[`**Oblicz dwa pierwsze wyrazy**
Podstaw $n=1$ i $n=9$ do wzoru $a_n=3n+5$:
$a_1=3\\cdot1+5=8$
$a_9=3\\cdot9+5=32$`,`**Znajdź trzeci wyraz**
W ciągu geometrycznym każdy wyraz powstaje z poprzedniego przez pomnożenie przez iloraz $q$:
$q=\\frac{32}{8}=4$
$a_k=32\\cdot4=128$`,`**Oblicz k**
Wyraz $a_k$ też spełnia wzór ciągu:
$3k+5=128$
$3k=123$
$k=41$`],points:[1,2,3],result:"$k=41$",trap:"Potraktowanie ciągu $(a_1,a_9,a_k)$ jak arytmetycznego i dodanie $32-8=24$. Kusi, bo ciąg $a_n=3n+5$ jest arytmetyczny. Trzy wybrane wyrazy mają jednak tworzyć ciąg geometryczny, więc mnożysz przez 4."},"MMAP-P0-100-2605-n21":{formula:"Pole trójkąta: $P=\\frac{1}{2}ab\\sin\\gamma$",steps:[`**Oznacz równe kąty**
Dwusieczna dzieli kąt $LMK$ na dwie równe części. Oznacz je:
$|\\sphericalangle KMN|=\\alpha$
$|\\sphericalangle NML|=\\alpha$`,`**Zapisz pola obu trójkątów**
Użyj wzoru z sinusem kąta między dwoma bokami.
$P_{KNM}=\\frac{1}{2}\\cdot a\\cdot|MN|\\cdot\\sin\\alpha$
$P_{NLM}=\\frac{1}{2}\\cdot b\\cdot|MN|\\cdot\\sin\\alpha$`,`**Podziel pola**
$\\frac{P_{KNM}}{P_{NLM}}=\\frac{\\frac{1}{2}a\\cdot|MN|\\sin\\alpha}{\\frac{1}{2}b\\cdot|MN|\\sin\\alpha}$
Czynniki $\\frac{1}{2}$, $|MN|$ i $\\sin\\alpha$ się skracają:
$\\frac{P_{KNM}}{P_{NLM}}=\\frac{a}{b}$
Stosunek pól tych trójkątów jest więc równy $\\frac{a}{b}$, co należało wykazać.`],points:[0,1,2],result:"$\\frac{P_{KNM}}{P_{NLM}}=\\frac{a}{b}$",trap:"Napisanie od razu $\\frac{\\frac{1}{2}ah}{\\frac{1}{2}bh}=\\frac{a}{b}$ bez słowa o tym, czym jest $h$. Kusi, bo wynik wychodzi w jednej linijce. Bez określenia wysokości CKE daje 0 pkt, a bez uzasadnienia, że obie wysokości są równe, najwyżej 1 pkt."},"MMAP-P0-100-2605-n27":{formula:"Objętość ostrosłupa: $V=\\frac{1}{3}\\cdot P_p\\cdot H$",steps:[`**Znajdź trójkąt z kątem 30°**
Spodek wysokości $O$ to środek podstawy. Trójkąt z wysokością $H$, połową przekątnej i krawędzią boczną ma kąt prosty przy $O$.
Połowa przekątnej to:
$|OB|=4\\sqrt{3}$`,`**Oblicz wysokość ostrosłupa**
$\\operatorname{tg}30^\\circ=\\frac{H}{4\\sqrt{3}}$
$H=4\\sqrt{3}\\cdot\\frac{\\sqrt{3}}{3}$
$H=4$`,`**Oblicz objętość**
Pole kwadratu to połowa kwadratu przekątnej:
$P_p=\\frac{1}{2}\\cdot(8\\sqrt{3})^2=96$
Objętość ostrosłupa:
$V=\\frac{1}{3}\\cdot P_p\\cdot H$
$V=\\frac{1}{3}\\cdot96\\cdot4=128$`],points:[0,1,2],result:"$V=128$",trap:"Wstawienie do trójkąta całej przekątnej $8\\sqrt{3}$, przez co wychodzi $H=8$. Kusi, bo ta liczba jest w treści. Wysokość spada na środek podstawy, więc w trójkącie leży tylko połowa przekątnej."},"MMAP-P0-100-2605-n30":{formula:"Prawdopodobieństwo: $P(A)=\\frac{|A|}{|\\Omega|}$",steps:[`**Policz wszystkie liczby**
Cyfrę dziesiątek wybierasz na 5 sposobów i cyfrę jedności też na 5:
$|\\Omega|=5\\cdot5=25$`,`**Zapisz warunek podzielności**
Liczba dzieli się przez 6, gdy dzieli się przez 2 i przez 3.
Cyfra jedności jest z $Y$, więc liczba zawsze jest parzysta.
Wystarczy, że suma cyfr dzieli się przez 3.`,`**Wypisz liczby i oblicz**
Z sumą cyfr podzielną przez 3 są:
12, 18, 30, 36, 54,
72, 78, 90, 96
Jest ich 9, więc $|A|=9$.
$P(A)=\\frac{9}{25}$`],points:[1,1,2],result:"$P(A)=\\frac{9}{25}$",trap:"Pominięcie liczb z zerem na końcu, czyli 30 i 90. Kusi, bo zera łatwo nie zauważyć przy wypisywaniu. Zero należy do zbioru $Y$, a 30 i 90 dzielą się przez 6."},"MMAP-P0-100-2603-n5":{formula:"Różnica kwadratów: $a^2-b^2=(a-b)(a+b)$",steps:[`**Zapisz jako różnicę kwadratów**
Czwarta potęga to kwadrat kwadratu. Użyj wzoru na różnicę kwadratów:
$2501^4-2499^4$
$=(2501^2-2499^2)$
$\\quad\\cdot(2501^2+2499^2)$`,`**Rozłóż pierwszy nawias**
Pierwszy nawias to znowu różnica kwadratów:
$2501^2-2499^2$
$=(2501-2499)(2501+2499)$
$=2\\cdot5000=10000$`,`**Zapisz wniosek**
Całe wyrażenie ma więc postać:
$10000\\cdot(2501^2+2499^2)$
W nawiasie jest liczba całkowita.
Dlatego liczba $2501^4-2499^4$ jest podzielna przez 10000.`],points:[1,1,2],result:`$10000\\cdot(2501^2+2499^2)$
Ta liczba jest podzielna przez 10000.`,trap:"Zapisanie, że $2501^4-2499^4$ to $(2501-2499)^4=16$. Kusi, bo obie potęgi mają ten sam wykładnik. Potęgi różnicy i różnicy potęg to jednak dwie różne rzeczy, więc użyj wzoru na różnicę kwadratów."},"MMAP-P0-100-2603-n12":{formula:"Wierzchołek paraboli: $q=-\\frac{\\Delta}{4a}$",steps:[`**Oblicz miejsca zerowe**
$\\Delta=40^2-4\\cdot(-16)\\cdot11$
$\\Delta=1600+704=2304$
$\\sqrt{\\Delta}=48$
$x_1=\\frac{-40-48}{-32}=\\frac{11}{4}$
$x_2=\\frac{-40+48}{-32}=-\\frac{1}{4}$`,`**Oblicz wysokość trójkąta**
Wysokość z punktu $C$ to druga współrzędna wierzchołka paraboli:
$q=-\\frac{\\Delta}{4a}$
$q=-\\frac{2304}{4\\cdot(-16)}=36$`,`**Oblicz pole trójkąta**
Podstawa to odległość między miejscami zerowymi:
$|AB|=\\frac{11}{4}-\\left(-\\frac{1}{4}\\right)=3$
Pole:
$P=\\frac{1}{2}\\cdot3\\cdot36=54$`],points:[1,2,3],result:"$P_{ABC}=54$",trap:"Dodanie miejsc zerowych zamiast odjęcia, czyli $|AB|=\\frac{5}{2}$. Kusi, bo jedno miejsce zerowe jest ujemne i łatwo zgubić minus. Długość odcinka na osi to większa liczba minus mniejsza."},"MMAP-P0-100-2603-n14":{formula:"Własność ciągu arytmetycznego: $b=\\frac{a+c}{2}$",steps:[`**Oblicz piąty wyraz**
Podstaw $n=5$ do wzoru ciągu:
$a_5=\\frac{3\\cdot5+9}{5+1}=\\frac{24}{6}=4$`,`**Użyj własności ciągu**
W ciągu arytmetycznym środkowy wyraz to średnia sąsiednich:
$2x^2=\\frac{4+3x^2+5}{2}$`,`**Rozwiąż równanie**
Pomnóż obie strony przez 2:
$4x^2=3x^2+9$
$x^2=9$
Dwie liczby mają kwadrat równy 9:
$x=-3$ lub $x=3$`],points:[1,2,3],result:"$x=-3$ lub $x=3$",trap:"Podanie tylko $x=3$. Kusi, bo pierwiastek z 9 to 3. Równanie $x^2=9$ ma jednak dwa rozwiązania, a polecenie pyta o wszystkie."},"MMAP-P0-100-2603-n17":{formula:"Jedynka trygonometryczna: $\\sin^2\\alpha+\\cos^2\\alpha=1$",steps:[`**Oblicz cosinus**
Użyj jedynki trygonometrycznej:
$\\sin^2\\alpha+\\cos^2\\alpha=1$
$\\frac{1}{3}+\\cos^2\\alpha=1$
$\\cos^2\\alpha=\\frac{2}{3}$
Kąt jest rozwarty, więc cosinus jest ujemny:
$\\cos\\alpha=-\\sqrt{\\frac{2}{3}}=-\\frac{\\sqrt{6}}{3}$`,`**Uprość wyrażenie**
Tangens to $\\operatorname{tg}\\alpha=\\frac{\\sin\\alpha}{\\cos\\alpha}$.
Dzielenie przez ułamek to mnożenie przez jego odwrotność:
$\\frac{3\\sin\\alpha}{\\operatorname{tg}\\alpha}=3\\sin\\alpha\\cdot\\frac{\\cos\\alpha}{\\sin\\alpha}$
$=3\\cos\\alpha$`,`**Podstaw cosinus**
$3\\cos\\alpha=3\\cdot\\left(-\\frac{\\sqrt{6}}{3}\\right)$
$=-\\sqrt{6}$`],points:[1,1,2],result:"$-\\sqrt{6}$",trap:"Przyjęcie dodatniego cosinusa i wynik $\\sqrt{6}$. Kusi, bo pierwiastek z $\\frac{2}{3}$ sam wychodzi ze znakiem plus. Kąt rozwarty ma jednak cosinus ujemny."},"MMAP-P0-100-2603-n21":{steps:[`**Oznacz boki i kąty**
Oznacz $|CD|=a$, więc $|AB|=2a$.
Przekątna $AC$ leży na dwusiecznej, więc:
$|\\sphericalangle DAC|=|\\sphericalangle CAB|=\\alpha$
Wtedy $|\\sphericalangle DAB|=2\\alpha$.`,`**Znajdź długość ramienia**
$AB\\parallel CD$, więc kąty naprzemianległe są równe:
$|\\sphericalangle ACD|=|\\sphericalangle CAB|=\\alpha$
Trójkąt $ACD$ ma dwa kąty $\\alpha$, więc jest równoramienny:
$|AD|=|CD|=a$
Trapez jest równoramienny, więc $|BC|=a$.`,`**Narysuj wysokość z punktu C**
$E$ to spodek wysokości z $C$ na $AB$.
W trapezie równoramiennym odcinek $EB$ to połowa różnicy podstaw:
$|EB|=\\frac{2a-a}{2}=\\frac{a}{2}$`,`**Oblicz kąt i zakończ dowód**
Kąty przy podstawie są równe, więc $|\\sphericalangle ABC|=2\\alpha$.
W trójkącie prostokątnym $EBC$:
$\\cos2\\alpha=\\frac{|EB|}{|BC|}=\\frac{1}{2}$
Kąt jest ostry, więc $2\\alpha=60^\\circ$.
Dlatego $|\\sphericalangle DAB|=60^\\circ$, co należało wykazać.`],points:[0,1,2,3],result:"$|\\sphericalangle DAB|=60^\\circ$",trap:"Przyjęcie na początku, że kąt $DAB$ ma $60^\\circ$, i sprawdzanie, czy wszystko się zgadza. Kusi, bo odpowiedź jest podana w treści. W dowodzie wychodzisz od tego, co dane, a $60^\\circ$ pojawia się dopiero na końcu."},"MMAP-P0-100-2603-n24":{formula:"Równanie okręgu: $(x-a)^2+(y-b)^2=r^2$",steps:[`**Odbij końce przekątnej**
W symetrii względem osi $Oy$ pierwsza współrzędna zmienia znak, a druga zostaje:
$A'=(3,0)$
$C'=(-5,6)$`,`**Znajdź środek okręgu**
Przekątna kwadratu to średnica okręgu opisanego. Środek okręgu to środek $A'C'$:
$S'=\\left(\\frac{3-5}{2},\\frac{0+6}{2}\\right)$
$S'=(-1,3)$`,`**Oblicz promień**
Długość przekątnej:
$|A'C'|=\\sqrt{(-5-3)^2+(6-0)^2}$
$=\\sqrt{64+36}=10$
Promień to połowa średnicy:
$r=5$`,`**Zapisz równanie okręgu**
Okrąg o środku $(a,b)$ ma równanie:
$(x-a)^2+(y-b)^2=r^2$
Po podstawieniu:
$(x+1)^2+(y-3)^2=25$`],points:[1,2,3,4],result:"$(x+1)^2+(y-3)^2=25$",trap:"Wzięcie całej przekątnej za promień, czyli 100 po prawej stronie równania. Kusi, bo przekątną liczysz jako pierwszą. Ona jest średnicą okręgu, więc przed podniesieniem do kwadratu podziel ją przez 2."},"MMAP-P0-100-2603-n26":{formula:"Objętość ostrosłupa: $V=\\frac{1}{3}\\cdot P_p\\cdot H$",steps:[`**Znajdź trójkąt z kątem 30°**
$O$ to środek podstawy, a $E$ to środek krawędzi $AB$. Kąt ściany z podstawą to kąt przy $E$ w trójkącie $SOE$. Ten trójkąt ma kąt prosty przy $O$.
$|OE|=\\frac{12}{2}=6$`,`**Oblicz wysokość ostrosłupa**
$\\operatorname{tg}30^\\circ=\\frac{H}{6}$
$H=6\\cdot\\frac{\\sqrt{3}}{3}=2\\sqrt{3}$`,`**Oblicz objętość**
Podstawa to kwadrat, więc $P_p=12^2=144$.
$V=\\frac{1}{3}\\cdot144\\cdot2\\sqrt{3}$
$V=96\\sqrt{3}$`],points:[0,1,2],result:"$V=96\\sqrt{3}$",trap:"Wzięcie połowy przekątnej $6\\sqrt{2}$ zamiast odcinka $OE=6$. Kusi, bo połowa przekątnej pasuje do kąta krawędzi bocznej z podstawą. Tu dany jest kąt ściany bocznej, więc prowadzisz odcinek do środka krawędzi."},"MMAP-P0-100-2508-n5":{formula:"Potęga potęgi: $(a^m)^k=a^{m\\cdot k}$",steps:[`**Zapisz potęgę o podstawie 2**
$8=2^3$, a przy potędze potęgi mnożysz wykładniki:
$8^{50}=(2^3)^{50}=2^{150}$
Liczba z zadania to więc $2^{150}-2^{145}$.`,`**Wyłącz wspólny czynnik**
Masz $2^{150}=2^{145}\\cdot2^5$, więc:
$2^{150}-2^{145}$
$=2^{145}\\cdot(2^5-1)$
$=2^{145}\\cdot31$`,`**Zapisz wniosek**
Liczba $2^{145}$ jest całkowita.
Dana liczba to 31 razy liczba całkowita.
Dlatego liczba $8^{50}-2^{145}$ jest podzielna przez 31.`],points:[1,1,2],result:`$8^{50}-2^{145}=31\\cdot2^{145}$
Ta liczba jest podzielna przez 31.`,trap:"Odjęcie wykładników: $2^{150}-2^{145}=2^5$. Kusi, bo przy dzieleniu potęg wykładniki się odejmuje. Przy odejmowaniu potęg nie ma takiej reguły, trzeba wyłączyć czynnik przed nawias."},"MMAP-P0-100-2508-n8":{formula:"Wzory na pierwiastki: $x=\\frac{-b\\pm\\sqrt{\\Delta}}{2a}$",steps:[`**Pomnóż na krzyż**
Mianowniki nie są zerami, bo $x\\ne\\frac{7}{3}$ i $x\\ne8$. Pomnóż na krzyż:
$3(x-8)=5x(3x-7)$`,`**Uporządkuj równanie**
$3x-24=15x^2-35x$
Przenieś wszystko na jedną stronę:
$15x^2-38x+24=0$`,`**Rozwiąż równanie kwadratowe**
$\\Delta=b^2-4ac$
$\\Delta=(-38)^2-4\\cdot15\\cdot24$
$\\Delta=1444-1440=4$
$\\sqrt{\\Delta}=2$
$x_1=\\frac{38-2}{30}=\\frac{6}{5}$
$x_2=\\frac{38+2}{30}=\\frac{4}{3}$`,`**Wybierz liczbę z przedziału**
Do przedziału należą liczby większe od $\\frac{5}{4}=1{,}25$.
Masz $\\frac{6}{5}=1{,}2$, więc ta liczba nie należy.
Masz $\\frac{4}{3}\\approx1{,}33$, więc ta liczba należy.
Zostaje $x=\\frac{4}{3}$.`],points:[1,1,2,3],result:"$x=\\frac{4}{3}$",trap:"Mnożenie po tej samej wysokości: $15x=(3x-7)(x-8)$. Kusi, bo liczniki i mianowniki stoją obok siebie. Na krzyż oznacza licznik razy mianownik z drugiej strony. Za błędną metodę CKE daje 0 pkt."},"MMAP-P0-100-2508-n11":{steps:[`**Ułóż równanie**
$x$ to liczba kilogramów pomidorów malinowych. Cherry jest wtedy $75-x$ kilogramów.
Koszt obu rodzajów to razem:
$11x+7{,}98(75-x)$
$=752{,}52$`,`**Wymnóż nawias**
$11x+598{,}5-7{,}98x$
$=752{,}52$`,`**Oblicz x**
$3{,}02x=752{,}52-598{,}5$
$3{,}02x=154{,}02$
$x=51$`],points:[1,1,2],result:"Właściciel kupił $x=51$ kg pomidorów malinowych.",trap:"Zaokrąglenie ceny 7,98 zł do 8 zł, żeby łatwiej liczyć. Kusi, bo różnica to tylko 2 grosze. Wynik przestaje wtedy być równy 51 i CKE daje najwyżej 1 pkt z 2."},"MMAP-P0-100-2508-n26":{formula:"Trójkąt równoboczny: $h=\\frac{a\\sqrt{3}}{2}$, $P=\\frac{a^2\\sqrt{3}}{4}$",steps:[`**Oblicz krawędź podstawy**
Podstawa to trójkąt równoboczny o boku $a$. Jego wysokość to $\\frac{a\\sqrt{3}}{2}$:
$\\frac{a\\sqrt{3}}{2}=2\\sqrt{3}$
$a=4$`,`**Oblicz wysokość bryły**
$H=|BE|$, a trójkąt $ABE$ ma kąt prosty przy $B$.
$\\operatorname{tg}60^\\circ=\\frac{H}{a}$
$H=4\\cdot\\sqrt{3}=4\\sqrt{3}$`,`**Oblicz objętość**
Pole podstawy:
$P_p=\\frac{a^2\\sqrt{3}}{4}=4\\sqrt{3}$
Objętość:
$V=P_p\\cdot H$
$V=4\\sqrt{3}\\cdot4\\sqrt{3}=48$`,`**Oblicz pole całkowite**
Są dwie podstawy i trzy prostokąty $4$ na $4\\sqrt{3}$:
$P_c=2P_p+3\\cdot a\\cdot H$
$P_c=8\\sqrt{3}+48\\sqrt{3}$
$P_c=56\\sqrt{3}$`],points:[1,2,3,4],result:`$V=48$
$P_c=56\\sqrt{3}$`,trap:"Wzięcie wysokości podstawy $2\\sqrt{3}$ za jej bok. Kusi, bo to jedyna długość podana na rysunku. Bok trójkąta równobocznego jest dłuższy od jego wysokości, więc najpierw policz $a$."},"MMAP-P0-100-2508-n29":{formula:"Prawdopodobieństwo: $P(A)=\\frac{|A|}{|\\Omega|}$",steps:[`**Policz wszystkie liczby**
Każdy z dwóch rzutów ma 6 wyników:
$|\\Omega|=6\\cdot6=36$`,`**Wypisz liczby sprzyjające**
Liczba jest nieparzysta, gdy druga cyfra to 1, 3 lub 5. Dzieli się przez 3, gdy suma cyfr dzieli się przez 3.
Pasują: 15, 21, 33, 45, 51, 63.
Stąd $|A|=6$.`,`**Oblicz prawdopodobieństwo**
$P(A)=\\frac{|A|}{|\\Omega|}=\\frac{6}{36}=\\frac{1}{6}$`],points:[1,1,2],result:"$P(A)=\\frac{6}{36}=\\frac{1}{6}$",trap:"Wypisanie wszystkich liczb podzielnych przez 3, także parzystych, np. 12 i 24. Kusi, bo o nieparzystości łatwo zapomnieć przy wypisywaniu. Zdarzenie $A$ wymaga obu warunków naraz."},"MMAP-P0-100-2508-n31":{formula:"Wierzchołek paraboli: $p=\\frac{x_1+x_2}{2}$",steps:[`**Znajdź miejsca zerowe**
Iloczyn jest zerem, gdy jeden z nawiasów jest zerem:
$80-x=0$ daje $x=80$
$120+5x=0$ daje $x=-24$`,`**Znajdź wierzchołek paraboli**
Ramiona paraboli są skierowane w dół, więc największa wartość jest w wierzchołku. Leży on w połowie między miejscami zerowymi:
$x=\\frac{80+(-24)}{2}=28$
Liczba 28 jest całkowita i mieści się od 0 do 80.`,`**Oblicz cenę pokoju**
$x$ to liczba podwyżek po 5 zł:
$120+5\\cdot28=260$`],points:[0,1,2],result:"Cena za dobę powinna wynosić 260 zł.",trap:"Podanie 28 jako odpowiedzi. Kusi, bo to wynik z wierzchołka paraboli. Liczba 28 mówi tylko, ile razy podnieść cenę o 5 zł, a polecenie pyta o cenę pokoju."},"MMAP-P0-100-2506-n5":{formula:"Kwadrat sumy: $(a+b)^2=a^2+2ab+b^2$",steps:[`**Zapisz liczby a i b**
Liczba z resztą z dzielenia przez 5 to wielokrotność 5 plus ta reszta:
$a=5k+1$
$b=5l+4$
Tutaj $k$ i $l$ są liczbami całkowitymi.`,`**Rozpisz różnicę kwadratów**
$a^2-b^2$
$=(5k+1)^2-(5l+4)^2$
Użyj wzoru na kwadrat sumy:
$=25k^2+10k+1$
$\\quad-(25l^2+40l+16)$
$=25k^2+10k-25l^2$
$\\quad-40l-15$`,`**Wyłącz 5 i zapisz wniosek**
Każdy wyraz dzieli się przez 5:
$a^2-b^2=5m$
Tutaj:
$m=5k^2+2k$
$\\quad-5l^2-8l-3$
Liczba $m$ jest całkowita.
Dlatego dla takich liczb $a$ i $b$ liczba $a^2-b^2$ jest podzielna przez 5.`],points:[1,2,3],result:"Liczba $a^2-b^2$ jest podzielna przez 5.",trap:"Użycie tej samej litery w obu liczbach: $a=5k+1$ i $b=5k+4$. Kusi, bo obie dzielisz przez 5. Wtedy sprawdzasz tylko wybrane pary liczb i CKE daje 1 pkt z 3."},"MMAP-P0-100-2506-n13":{steps:[`**Znajdź drugie miejsce zerowe**
Miejsca zerowe leżą po obu stronach osi symetrii $x=-1$, w równej odległości.
Liczba 1 jest o 2 na prawo od $-1$, więc druga liczba jest o 2 na lewo:
$x_2=-3$`,`**Zapisz postać iloczynową**
$f(x)=a(x-x_1)(x-x_2)$
$f(x)=a(x-1)(x+3)$`,`**Oblicz współczynnik a**
Punkt $(2,15)$ leży na wykresie, więc $f(2)=15$:
$a(2-1)(2+3)=15$
$5a=15$
$a=3$`,`**Przejdź do postaci kanonicznej**
Postać kanoniczna to $f(x)=a(x-p)^2+q$.
Oś symetrii daje $p=-1$. Liczba $q$ to wartość w tym punkcie:
$q=f(-1)=3\\cdot(-2)\\cdot2=-12$
$f(x)=3(x+1)^2-12$`],points:[0,1,2,3],result:"$f(x)=3(x+1)^2-12$",trap:"Zakończenie na $f(x)=3(x-1)(x+3)$. Kusi, bo wzór jest poprawny i opisuje tę samą funkcję. Polecenie wymaga postaci kanonicznej, więc trzeba jeszcze policzyć wierzchołek."},"MMAP-P0-100-2506-n24":{formula:"Pole całkowite: $P=2(ab+ac+bc)$",steps:[`**Zapisz krawędzie jedną literą**
Iloraz ciągu to 4, więc każda następna krawędź jest 4 razy dłuższa:
$a$, $4a$, $16a$`,`**Zapisz równanie na pole**
$2(a\\cdot4a+a\\cdot16a+4a\\cdot16a)$
$=94{,}5$
W nawiasie jest $84a^2$, więc:
$168a^2=94{,}5$`,`**Oblicz krawędź a**
$a^2=\\frac{94{,}5}{168}=\\frac{9}{16}$
Długość jest dodatnia, więc:
$a=\\frac{3}{4}$`,`**Oblicz objętość**
$V=a\\cdot4a\\cdot16a=64a^3$
$V=64\\cdot\\left(\\frac{3}{4}\\right)^3$
$V=64\\cdot\\frac{27}{64}=27$`],points:[1,2,3,4],result:"$V=27$",trap:"Pominięcie dwójki we wzorze na pole całkowite. Kusi, bo z jednego wierzchołka widać tylko trzy ściany. Prostopadłościan ma ich sześć, po dwie takie same. Z tym błędem CKE daje najwyżej 2 pkt z 4."},"MMAP-P0-100-2505-n5":{formula:"Kwadrat sumy: $(a+b)^2=a^2+2ab+b^2$",steps:[`**Zapisz liczbę nieparzystą**
Liczba nieparzysta to liczba parzysta plus 1:
$n=2l+1$
Tutaj $l$ jest liczbą całkowitą, $l\\ge0$.`,`**Podstaw i rozpisz wyrażenie**
$3(2l+1)^2+2(2l+1)+7$
$=3(4l^2+4l+1)+4l+9$
$=12l^2+12l+3+4l+9$
$=12l^2+16l+12$`,`**Wyłącz 4 i zapisz wniosek**
$12l^2+16l+12$
$=4(3l^2+4l+3)$
W nawiasie jest liczba całkowita.
Dlatego dla każdej nieparzystej liczby naturalnej $n$ liczba $3n^2+2n+7$ jest podzielna przez 4.`],points:[0,1,2],result:"Liczba $3n^2+2n+7$ jest podzielna przez 4.",trap:"Sprawdzenie tylko kilku liczb, np. 1, 3 i 5. Kusi, bo dla każdej wychodzi liczba podzielna przez 4. Przykłady nie dowodzą, że tak jest zawsze, i CKE daje za to 0 pkt."},"MMAP-P0-100-2505-n9":{steps:[`**Ułóż układ równań**
$x$ to kwota dla zespołu A, a $y$ dla zespołu B.
Razem przyznano:
$x+y=1\\,200\\,000$
Razem wydano:
$0{,}13x+0{,}11y=146\\,700$`,`**Zostaw jedną niewiadomą**
$y=1\\,200\\,000-x$
Podstaw do drugiego równania:
$0{,}13x+132\\,000$
$\\quad-0{,}11x=146\\,700$`,`**Oblicz kwotę zespołu A**
$0{,}02x=14\\,700$
$x=\\frac{14\\,700}{0{,}02}=735\\,000$`],points:[1,1,2],result:"Zespołowi A przyznano $735\\,000$ zł.",trap:"Dodanie procentów: $13\\%+11\\%=24\\%$ całej kwoty. Kusi, bo obie liczby dotyczą tego samego półrocza. Każdy procent liczy się od innej kwoty, czyli od pieniędzy danego zespołu."},"MMAP-P0-100-2505-n15":{formula:"Ciąg arytmetyczny $(a,b,c)$: $b=\\frac{a+c}{2}$",steps:[`**Użyj własności ciągu**
W ciągu arytmetycznym środkowy wyraz to średnia sąsiednich:
$m^2+3=\\frac{(2m+11)+(5-m)}{2}$`,`**Rozwiąż równanie kwadratowe**
Pomnóż obie strony przez 2:
$2m^2+6=m+16$
$2m^2-m-10=0$
$\\Delta=1+80=81$
$m=\\frac{1-9}{4}=-2$
$m=\\frac{1+9}{4}=\\frac{5}{2}$`,`**Wybierz ciąg malejący**
Dla $m=-2$ wyrazy to 7, 7, 7. Ten ciąg jest stały, więc nie pasuje.
Dla $m=\\frac{5}{2}$ wyrazy to:
$16,\\ \\frac{37}{4},\\ \\frac{5}{2}$
Każdy następny jest mniejszy.`],points:[1,2,3],result:"$m=\\frac{5}{2}$",trap:"Podanie obu rozwiązań równania. Kusi, bo dla obu liczb ciąg jest arytmetyczny. Zadanie wymaga też, żeby był malejący, więc trzeba sprawdzić wyrazy dla każdej wartości $m$."},"MMAP-P0-100-2505-n25":{formula:"Objętość stożka: $V=\\frac{1}{3}\\pi r^2H$",steps:[`**Oblicz wysokość stożka**
Wysokość dzieli kąt rozwarcia na połowy, po $60^\\circ$. Tworząca 8 jest przeciwprostokątną:
$\\cos60^\\circ=\\frac{H}{8}$
$H=8\\cdot\\frac{1}{2}=4$`,`**Oblicz promień podstawy**
Promień leży naprzeciw kąta $60^\\circ$:
$\\sin60^\\circ=\\frac{r}{8}$
$r=8\\cdot\\frac{\\sqrt{3}}{2}=4\\sqrt{3}$`,`**Oblicz objętość**
$V=\\frac{1}{3}\\pi r^2H$
$V=\\frac{1}{3}\\pi\\cdot48\\cdot4$
$V=64\\pi$`],points:[1,2,3],result:"$V=64\\pi$",trap:"Użycie kąta $120^\\circ$ w trójkącie z wysokością. Kusi, bo to jedyny kąt z treści. Kąt rozwarcia leży między dwiema tworzącymi, a między tworzącą i wysokością jest tylko jego połowa."},"MMAP-R0-100-2605-n1":{formula:"Symbol Newtona: $\\binom{n}{k}=\\frac{n!}{k!\\,(n-k)!}$",steps:[`**Uprość symbol Newtona**
$\\binom{n+2}{n-1}=\\frac{(n+2)!}{(n-1)!\\cdot3!}$
Skróć $(n-1)!$. Zostają trzy ostatnie czynniki:
$\\binom{n+2}{n-1}=\\frac{n(n+1)(n+2)}{6}$`,`**Wstaw do ułamka i wymnóż**
Licznik to teraz:
$\\frac{n^3+3n^2+2n}{6}$
Licznik i mianownik są więc stopnia trzeciego.`,`**Podziel przez najwyższą potęgę**
Podziel licznik i mianownik przez $n^3$:
$\\frac{\\frac{1}{6}\\left(1+\\frac{3}{n}+\\frac{2}{n^2}\\right)}{\\frac{1}{2}-\\frac{4}{n^2}+\\frac{7}{n^3}}$
Ułamki z $n$ w mianowniku dążą do zera, więc granica to:
$\\frac{1}{6}:\\frac{1}{2}=\\frac{1}{3}$`],points:[1,1,2],result:"$\\frac{1}{3}$",trap:"Zapisanie symbolu Newtona jako $\\frac{n(n+1)(n+2)}{3}$, czyli dzielenie przez $3$ zamiast przez $3!$. Kusi, bo na dole stoi trójka. Dostajesz wtedy $1$ pkt z $2$, o ile dalej poprawnie policzysz granicę."},"MMAP-R0-100-2605-n2":{formula:"Prawdopodobieństwo klasyczne: $P(A)=\\frac{|A|}{|\\Omega|}$",steps:[`**Policz wszystkie ciągi**
Losujesz wszystkie osiem liczb bez zwracania, więc każdy wynik to inne ustawienie ośmiu liczb.
$|\\Omega|=8!$`,`**Zobacz, czego wymaga warunek**
Iloczyn dzieli się przez $3$, gdy któryś czynnik dzieli się przez $3$.
W zbiorze są tylko dwie takie liczby: $3$ i $6$.
Trójki na miejscach $1,2,3$ oraz $6,7,8$ nie mają wspólnych miejsc.
W każdej z nich stoi więc dokładnie jedna z liczb $3$, $6$.`,`**Ustal miejsca trójki i szóstki**
Miejsca $4$ i $5$ nie mają już liczby podzielnej przez $3$.
Trójka miejsc $3,4,5$ wymusza taką liczbę na miejscu $3$.
Trójka miejsc $4,5,6$ wymusza ją na miejscu $6$.
Takie ustawienie spełnia wszystkie warunki.`,`**Policz ciągi sprzyjające**
Liczby $3$ i $6$ stawiasz na miejscach $3$ i $6$ na $2$ sposoby.
Pozostałe sześć liczb ustawiasz na $6!$ sposobów.
$|A|=2\\cdot6!$`,`**Podziel**
$P(A)=\\frac{2\\cdot6!}{8!}$
$P(A)=\\frac{2}{7\\cdot8}=\\frac{1}{28}$`],points:[1,1,1,2,3],result:"$P(A)=\\frac{1}{28}$",trap:"Przyjęcie $|A|=6!$, bez mnożenia przez $2$. Kusi, bo miejsca są już ustalone i łatwo zapomnieć, że $3$ i $6$ mogą się na nich zamienić. Za takie rozwiązanie doprowadzone do końca możesz dostać najwyżej $2$ pkt z $3$."},"MMAP-R0-100-2605-n3":{formula:"Suma sześcianów: $x^3+y^3=(x+y)(x^2-xy+y^2)$",steps:[`**Pomnóż przez wspólny mianownik**
Z założenia $x>0$ i $y>0$, więc $x^2y^2>0$.
Po pomnożeniu znak nierówności się nie zmienia:
$xy^2+x^2y\\le x^3+y^3$
Przenieś wszystko na jedną stronę:
$x^3+y^3-x^2y-xy^2\\ge0$`,`**Wyłącz wspólny czynnik**
$x^3+y^3=(x+y)(x^2-xy+y^2)$
$x^2y+xy^2=(x+y)\\cdot xy$
Po wyłączeniu $x+y$ przed nawias:
$(x+y)(x^2-2xy+y^2)\\ge0$
$(x+y)(x-y)^2\\ge0$`,`**Uzasadnij i wyciągnij wniosek**
Suma $x+y$ jest dodatnia, bo obie liczby są dodatnie.
Kwadrat $(x-y)^2$ jest nieujemny.
Iloczyn takich liczb jest nieujemny, więc ostatnia nierówność jest prawdziwa.
Wszystkie przekształcenia były równoważne, więc prawdziwa jest też nierówność z zadania.`],points:[1,2,3],result:"Nierówność jest prawdziwa dla wszystkich dodatnich $x$ i $y$, co należało wykazać.",trap:"Sprawdzenie nierówności na kilku wybranych liczbach. Kusi, bo każda próba się zgadza. To nie jest dowód i daje $0$ pkt za całe zadanie."},"MMAP-R0-100-2605-n4":{formula:"Odległość punktów: $|PQ|=\\sqrt{(x_Q-x_P)^2+(y_Q-y_P)^2}$",steps:[`**Ułóż układ i pokaż kąt prosty**
Niech $A=(0,0)$, $B=(a,0)$, $D=(0,a)$.
Wtedy $K=\\left(\\frac{a}{2},0\\right)$ i $L=\\left(a,\\frac{a}{2}\\right)$.
Prosta $AL$: $y=\\frac{1}{2}x$
Prosta $DK$: $y=-2x+a$
Iloczyn współczynników to $-1$, więc $AL\\perp DK$.`,`**Wyznacz punkt M**
Proste $KM$ i $AL$ są prostopadłe do $DK$, więc są równoległe.
Prosta $KM$: $y=\\frac{1}{2}\\left(x-\\frac{a}{2}\\right)$
Punkt $M$ leży na boku $BC$, więc $x=a$:
$M=\\left(a,\\frac{a}{4}\\right)$`,`**Wyznacz punkt P**
$P$ to przecięcie prostych $AL$ i $DK$:
$\\frac{1}{2}x=-2x+a$
$x=\\frac{2}{5}a$
$P=\\left(\\frac{2}{5}a,\\frac{1}{5}a\\right)$`,`**Wyznacz punkt Q**
Prosta $DM$: $y=-\\frac{3}{4}x+a$
Przetnij ją z prostą $AL$:
$\\frac{1}{2}x=-\\frac{3}{4}x+a$
$x=\\frac{4}{5}a$
$Q=\\left(\\frac{4}{5}a,\\frac{2}{5}a\\right)$`,`**Policz długość odcinka**
$|PQ|=\\sqrt{\\left(\\frac{2}{5}a\\right)^2+\\left(\\frac{1}{5}a\\right)^2}$
$|PQ|=\\sqrt{\\frac{5a^2}{25}}$
$|PQ|=\\frac{\\sqrt{5}}{5}a$
To właśnie należało wykazać.`],points:[1,1,1,2,3],result:"$|PQ|=\\frac{\\sqrt{5}}{5}a$",trap:"Przyjęcie z rysunku, że $AL\\perp DK$, bez uzasadnienia. Kusi, bo kąt wygląda na prosty. Nawet z dobrym wynikiem możesz wtedy dostać najwyżej $2$ pkt z $3$."},"MMAP-R0-100-2605-n5":{formula:"Wartość bezwzględna iloczynu: $|a\\cdot b|=|a|\\cdot|b|$",steps:[`**Rozłóż wyrażenia pod modułami**
$2x-6=2(x-3)$
$x^2-9=(x-3)(x+3)$
Nierówność ma więc postać:
$2|x-3|-|x-3|\\cdot|x+3|<0$`,`**Wyłącz wspólny moduł**
$|x-3|\\cdot(2-|x+3|)<0$`,`**Przeanalizuj znaki czynników**
Czynnik $|x-3|$ nigdy nie jest ujemny.
Dla $x=3$ lewa strona to $0$, więc $3$ nie spełnia nierówności.
Dla $x\\ne3$ czynnik jest dodatni, więc potrzeba:
$2-|x+3|<0$`,`**Rozwiąż prostą nierówność**
$|x+3|>2$
$x+3<-2$ lub $x+3>2$
$x<-5$ lub $x>-1$`,`**Uwzględnij warunek i zapisz wynik**
Z przedziału $(-1,+\\infty)$ usuń liczbę $3$:
$x\\in(-\\infty,-5)\\cup$
$\\cup\\,(-1,3)\\cup(3,+\\infty)$`],points:[1,2,3,3,4],result:`$x\\in(-\\infty,-5)\\cup$
$\\cup\\,(-1,3)\\cup(3,+\\infty)$`,trap:"Skrócenie przez $|x-3|$ i zapomnienie, że $x\\ne3$. Kusi, bo po skróceniu zostaje bardzo prosta nierówność. W wyniku zostaje wtedy liczba $3$ i tracisz ostatni punkt."},"MMAP-R0-100-2605-n6":{formula:"Wyraz ciągu arytmetycznego: $a_n=a_1+(n-1)r$",steps:[`**Zapisz wyrazy przez różnicę**
$a_2=1+r$
$a_3=1+2r$
$a_6=1+5r$
W ciągu geometrycznym kwadrat środkowego wyrazu to iloczyn sąsiednich:
$(1+2r)^2=(1+r)(1+5r)$`,`**Oblicz różnicę**
$4r^2+4r+1=5r^2+6r+1$
$r^2+2r=0$
$r=0$ lub $r=-2$`,`**Odrzuć zbędne rozwiązanie**
Dla $r=0$ wszystkie wyrazy są równe $1$, a ostatni ma być równy $-2025$.
Zostaje więc $r=-2$.`,`**Policz liczbę wyrazów**
$1+(n-1)\\cdot(-2)=-2025$
$n-1=1013$
$n=1014$
To więcej niż $6$, więc się zgadza.`,`**Oblicz sumę**
$S_n=\\frac{a_1+a_n}{2}\\cdot n$
$S_{1014}=\\frac{1-2025}{2}\\cdot1014$
$S_{1014}=-1\\,026\\,168$`],points:[1,2,2,3,4],result:"$S_{1014}=-1\\,026\\,168$",trap:"Zapisanie ostatniego wyrazu jako $1+n\\cdot r$. Kusi, bo wzór z $n-1$ łatwo przekręcić. Wychodzi wtedy zła liczba wyrazów, a za całe zadanie możesz dostać najwyżej $2$ pkt z $4$."},"MMAP-R0-100-2605-n7":{formula:`Różnica sinusów:
$\\sin\\alpha-\\sin\\beta=$
$=2\\cos\\frac{\\alpha+\\beta}{2}\\sin\\frac{\\alpha-\\beta}{2}$`,steps:[`**Rozdziel i użyj wzoru na różnicę**
Zapisz $2\\sin 2x$ jako dwa osobne sinusy:
$(\\sin 6x-\\sin 2x)-\\sin 2x=0$
$2\\cos 4x\\sin 2x-\\sin 2x=0$`,`**Wyłącz wspólny czynnik**
$\\sin 2x\\cdot(2\\cos 4x-1)=0$
Stąd dwa przypadki:
$\\sin 2x=0$ lub $\\cos 4x=\\frac{1}{2}$`,`**Rozwiąż pierwsze równanie**
$\\sin 2x=0$
$2x=k\\pi$
$x=\\frac{k\\pi}{2}$, gdzie $k\\in\\mathbb{Z}$.`,`**Rozwiąż drugie równanie**
$\\cos 4x=\\frac{1}{2}$
$4x=-\\frac{\\pi}{3}+2k\\pi$ lub $4x=\\frac{\\pi}{3}+2k\\pi$
$x=-\\frac{\\pi}{12}+\\frac{k\\pi}{2}$ lub
$x=\\frac{\\pi}{12}+\\frac{k\\pi}{2}$, gdzie $k\\in\\mathbb{Z}$.`],points:[1,2,3,4],result:`$x=\\frac{k\\pi}{2}$ lub
$x=-\\frac{\\pi}{12}+\\frac{k\\pi}{2}$ lub
$x=\\frac{\\pi}{12}+\\frac{k\\pi}{2}$,
gdzie $k\\in\\mathbb{Z}$.`,trap:"Podzielenie obu stron przez $\\sin 2x$. Kusi, bo równanie od razu się upraszcza. Gubisz wtedy całą serię $x=\\frac{k\\pi}{2}$ i nie dostaniesz pełnych punktów."},"MMAP-R0-100-2605-n8":{formula:`Twierdzenie cosinusów:
$a^2=b^2+c^2-2bc\\cos\\alpha$`,steps:[`**Oblicz krawędź podstawy**
$2\\pi R=6\\sqrt{2}\\,\\pi$, więc $R=3\\sqrt{2}$.
W trójkącie równobocznym $a=R\\sqrt{3}$:
$a=3\\sqrt{6}$`,`**Oblicz krawędź boczną**
W trójkącie $BSC$ niech $\\alpha$ to kąt przy $S$, a $b$ to krawędź boczna:
$a^2=b^2+b^2-2b^2\\cdot\\frac{5}{9}$
$54=\\frac{8}{9}b^2$
$b=\\frac{9\\sqrt{3}}{2}$`,`**Opuść wysokość na krawędź boczną**
Z punktu $B$ poprowadź wysokość $BE$ na krawędź $SC$. Wysokość $AE$ trafia w ten sam punkt.
$\\sin\\alpha=\\sqrt{1-\\frac{25}{81}}=\\frac{2\\sqrt{14}}{9}$
$|BE|=b\\sin\\alpha=\\sqrt{42}$`,`**Znajdź kąt między ścianami**
Szukany kąt $\\beta=\\angle AEB$, bo oba ramiona są prostopadłe do $SC$.
$a^2=42+42-2\\cdot42\\cos\\beta$
$54=84-84\\cos\\beta$
$\\cos\\beta=\\frac{30}{84}=\\frac{5}{14}$`],points:[1,2,3,4],result:"$a=3\\sqrt{6}$ oraz $\\cos\\beta=\\frac{5}{14}$",trap:"Poprowadzenie ramion kąta do środka krawędzi $SC$. Kusi, bo przy krawędzi podstawy środek zwykle działa. Tu trójkąt $BSC$ ma równe boki $SB$ i $SC$, więc wysokość z $B$ nie trafia w środek $SC$ i cosinus wychodzi zły."},"MMAP-R0-100-2605-n9":{formula:`Okrąg o środku $(a,b)$:
$(x-a)^2+(y-b)^2=r^2$`,steps:[`**Ustal, które ramię dane jest równaniem**
Punkt $B=(4,0)$ spełnia $x+2y-4=0$, a punkt $A$ go nie spełnia.
Ta prosta zawiera więc ramię $BC$.`,`**Wyznacz symetralną podstawy**
Skoro $|CA|=|CB|$, punkt $C$ leży na symetralnej odcinka $AB$.
Środek $AB$ to $\\left(\\frac{5}{2},-\\frac{1}{2}\\right)$, a $\\overrightarrow{AB}=[3,1]$.
$3\\left(x-\\frac{5}{2}\\right)+\\left(y+\\frac{1}{2}\\right)=0$
$3x+y-7=0$`,`**Wyznacz punkt C**
Rozwiąż układ:
$x+2y-4=0$ oraz $3x+y-7=0$
$C=(2,1)$`,`**Wyznacz punkt M**
$|AM|$ to jedna piąta odcinka $AC$:
$\\overrightarrow{AM}=\\frac{1}{5}\\overrightarrow{AC}=\\left[\\frac{1}{5},\\frac{2}{5}\\right]$
$M=\\left(\\frac{6}{5},-\\frac{3}{5}\\right)$`,`**Zapisz równanie okręgu**
Promieniem jest odcinek $MC$:
$r^2=\\left(\\frac{4}{5}\\right)^2+\\left(\\frac{8}{5}\\right)^2$
$r^2=\\frac{16}{5}$`],points:[0,1,3,4,5],result:`$\\left(x-\\frac{6}{5}\\right)^2+$
$+\\left(y+\\frac{3}{5}\\right)^2=\\frac{16}{5}$`,trap:"Przyjęcie $|AM|:|MC|=4:1$, czyli odłożenie czterech części od strony $A$. Kusi, gdy czytasz proporcję w pośpiechu. Nawet z resztą poprawną możesz wtedy dostać najwyżej $4$ pkt z $5$."},"MMAP-R0-100-2605-n10":{formula:`Wierzchołek paraboli i delta:
$p=-\\frac{b}{2a}$
$\\Delta=b^2-4ac$`,steps:[`**Zapisz wszystkie warunki**
Dla $m\\ne0$ współczynnik $m^2$ jest dodatni, ramiona idą w górę.
Potrzebujesz:
$\\Delta>0$,
$-2<p<2$,
$f(-2)>0$ oraz $f(2)>0$.`,`**Delta dodatnia**
$\\Delta=4m^2-4m^2(1-m)$
$\\Delta=4m^3>0$
$m>0$`,`**Wierzchołek w przedziale**
$p=\\frac{2m}{2m^2}=\\frac{1}{m}$
$-2<\\frac{1}{m}<2$
Skoro $m>0$, lewa nierówność zawsze zachodzi, a prawa daje:
$m>\\frac{1}{2}$`,`**Wartość w lewym końcu**
$f(-2)=4m^2+3m+1>0$
Delta tego trójmianu to $9-16<0$, więc warunek zachodzi dla każdego $m$.`,`**Wartość w prawym końcu**
$f(2)=4m^2-5m+1>0$
$4\\left(m-\\frac{1}{4}\\right)(m-1)>0$
$m\\in\\left(-\\infty,\\frac{1}{4}\\right)\\cup(1,+\\infty)$`,`**Wyznacz część wspólną**
Masz jednocześnie $m>0$, $m>\\frac{1}{2}$ i ostatni zbiór.
Wspólne jest tylko $m>1$.`],points:[1,1,2,3,4,5],result:"$m\\in(1,+\\infty)$",trap:"Zapisanie $\\Delta\\ge0$ zamiast $\\Delta>0$. Kusi, bo przy zerowej delcie miejsce zerowe też istnieje, ale tylko jedno. Za rozwiązanie takiego warunku dostajesz $0$ pkt."},"MMAP-R0-100-2605-n11":{formula:`Czworokąt opisany na okręgu: $a+c=b+d$
Czworokąt wpisany w okrąg:
$\\angle A+\\angle C=180^\\circ$`,steps:[`**Użyj okręgu wpisanego**
Sumy przeciwległych boków są równe:
$9+|CD|=10+|BC|$
Oznacz $|BC|=x$, wtedy $|CD|=x+1$.`,`**Oblicz przekątną BD**
Z twierdzenia cosinusów w trójkącie $ABD$:
$|BD|^2=9^2+10^2-$
$-\\,2\\cdot9\\cdot10\\cdot\\cos 60^\\circ$
$|BD|^2=91$`,`**Użyj okręgu opisanego**
$\\angle BCD=180^\\circ-60^\\circ=120^\\circ$`,`**Ułóż równanie**
W trójkącie $BCD$, gdzie $\\cos 120^\\circ=-\\frac{1}{2}$:
$91=x^2+(x+1)^2+x(x+1)$
$x^2+x-30=0$`,`**Oblicz boki**
$x=5$ lub $x=-6$
Długość jest dodatnia, więc:
$|BC|=5$ i $|CD|=6$`,`**Dodaj pola dwóch trójkątów**
$P_{ABD}=\\frac{1}{2}\\cdot9\\cdot10\\cdot\\sin 60^\\circ$
$P_{ABD}=\\frac{45\\sqrt{3}}{2}$
$P_{BCD}=\\frac{1}{2}\\cdot5\\cdot6\\cdot\\sin 120^\\circ$
$P_{BCD}=\\frac{15\\sqrt{3}}{2}$
$P=30\\sqrt{3}$`],points:[1,2,3,4,5,6],result:`$|BC|=5$, $|CD|=6$,
$P=30\\sqrt{3}$`,trap:"Złe dobranie par boków, na przykład $10+|CD|=9+|BC|$. Kusi, bo łatwo połączyć boki sąsiednie zamiast przeciwległych. Jeśli to jedyny błąd, możesz dostać najwyżej $4$ pkt z $6$."},"MMAP-R0-100-2605-n12-1":{formula:`Tangens kąta podwojonego:
$\\operatorname{tg}2\\alpha=\\frac{2\\operatorname{tg}\\alpha}{1-\\operatorname{tg}^2\\alpha}$`,steps:[`**Użyj dwusiecznej kąta przy podstawie**
Promień fontanny to $2$. Środek koła leży na dwusiecznej kąta przy podstawie i nad środkiem podstawy.
Niech $2\\alpha$ to kąt przy podstawie:
$\\operatorname{tg}\\alpha=\\frac{2}{\\frac{x}{2}}=\\frac{4}{x}$`,`**Oblicz tangens całego kąta**
$\\operatorname{tg}2\\alpha=\\frac{\\frac{8}{x}}{1-\\frac{16}{x^2}}$
$\\operatorname{tg}2\\alpha=\\frac{8x}{x^2-16}$
Kąt $2\\alpha$ jest ostry, więc $x>4$.`,`**Wyznacz wysokość trójkąta**
Wysokość $h$ dzieli podstawę na połowy:
$h=\\frac{x}{2}\\cdot\\operatorname{tg}2\\alpha$
$h=\\frac{4x^2}{x^2-16}$`,`**Zapisz pole**
$P(x)=\\frac{1}{2}\\cdot x\\cdot h$
$P(x)=\\frac{2x^3}{x^2-16}$
To właśnie należało wykazać.`],points:[1,2,2,3],result:"Pole kwietnika opisuje wzór podany w zadaniu, co należało wykazać.",trap:"Przyjęcie promienia $4$, czyli średnicy zamiast promienia. Kusi, bo w treści widać tylko czwórkę. Nie dojdziesz wtedy do wzoru z zadania, więc możesz dostać najwyżej $2$ pkt z $3$."},"MMAP-R0-100-2605-n12-2":{formula:`Pochodna ilorazu:
$\\left(\\frac{f}{g}\\right)'=\\frac{f'g-fg'}{g^2}$`,steps:[`**Policz pochodną**
$P'(x)=\\frac{6x^2(x^2-16)-2x^3\\cdot2x}{(x^2-16)^2}$
$P'(x)=\\frac{2x^2(x^2-48)}{(x^2-16)^2}$
Dziedzina to $x\\in(4,10]$.`,`**Znajdź miejsce zerowe pochodnej**
W dziedzinie $x\\ne0$, więc:
$x^2=48$
$x=4\\sqrt{3}$
Liczba ta leży w przedziale $(4,10]$.`,`**Zbadaj znak i wskaż minimum**
O znaku decyduje $x^2-48$.
Dla $x\\in(4,4\\sqrt{3})$ pochodna jest ujemna, więc $P$ maleje.
Dla $x\\in(4\\sqrt{3},10]$ pochodna jest dodatnia, więc $P$ rośnie.
Dlatego dla $x=4\\sqrt{3}$ funkcja ma wartość najmniejszą.`,`**Oblicz najmniejsze pole**
$P(4\\sqrt{3})=\\frac{2\\cdot192\\sqrt{3}}{48-16}$
$P(4\\sqrt{3})=12\\sqrt{3}$`],points:[1,2,3,4],result:`$x=4\\sqrt{3}$ m,
$P=12\\sqrt{3}$ m²`,trap:"Policzenie pochodnej jako ilorazu pochodnych: $\\frac{6x^2}{2x}$. Kusi, bo jest dużo krótsze. Za całe zadanie dostajesz wtedy $0$ pkt."},"MMAP-R0-100-2505-n1":{formula:"Model wykładniczy: $N(t)=N_0\\cdot k^t$",steps:[`**Ułóż równanie z dwiema danymi**
Na początku jest $N_0=10\\,000$, a po dwóch godzinach $15\\,625$:
$15\\,625=10\\,000\\cdot k^2$`,`**Oblicz mnożnik godzinowy**
$k^2=1{,}5625$
Stała $k$ jest dodatnia, więc:
$k=1{,}25$`,`**Zamień mnożnik na procent**
Co godzinę liczebność mnoży się przez $1{,}25$, czyli przez $125\\%$.
Przyrost to:
$125\\%-100\\%=25\\%$`],points:[1,1,2],result:"Liczebność rosła o $25\\%$ w ciągu każdej godziny.",trap:"Podzielenie przyrostu z dwóch godzin, czyli $56{,}25\\%$, na pół. Kusi, bo to szybkie. Wzrost procentowy składa się jak procent składany, więc wynik jest zły i nie dostaniesz $2$ pkt."},"MMAP-R0-100-2505-n2":{formula:`Sześcian sumy:
$(x+y)^3=$
$=x^3+3x^2y+3xy^2+y^3$`,steps:[`**Rozwiń i pogrupuj**
$a^3+6a^2b+12ab^2+8b^3>$
$>8a^2b+16ab^2$
Przenieś wszystko na lewą stronę:
$a^3-2a^2b-4ab^2+8b^3>0$
$a^2(a-2b)-4b^2(a-2b)>0$`,`**Rozłóż na czynniki**
$(a-2b)(a^2-4b^2)>0$
$(a-2b)^2(a+2b)>0$`,`**Uzasadnij i wyciągnij wniosek**
Liczby $a$ i $b$ są dodatnie, więc $a+2b>0$.
Z warunku $b\\ne\\frac{1}{2}a$ wynika $a-2b\\ne0$, więc $(a-2b)^2>0$.
Iloczyn dwóch liczb dodatnich jest dodatni.
Przekształcenia były równoważne, więc nierówność z zadania jest prawdziwa.`],points:[1,2,3],result:"Nierówność jest prawdziwa dla wszystkich $a$ i $b$ z zadania, co należało wykazać.",trap:"Napisanie tylko, że kwadrat jest nieujemny. Kusi, bo to znany fakt. Tu nierówność jest ostra, więc musisz wskazać, że $a-2b\\ne0$, i że $a+2b>0$. Bez tego nie dostaniesz $3$ pkt."},"MMAP-R0-100-2505-n3":{formula:`Pole trójkąta:
$P=\\frac{1}{2}bc\\sin\\alpha$`,steps:[`**Zapisz stosunek pól przez kąty**
Niech $\\alpha=\\angle DAC$. Wtedy $\\angle BAD=60^\\circ-\\alpha$.
Boki $AB$ i $AC$ są równe, a $AD$ jest wspólny. W stosunku pól zostają same sinusy:
$\\frac{\\sin(60^\\circ-\\alpha)}{\\sin\\alpha}=\\frac{\\sqrt{3}-1}{2}$`,`**Rozpisz sinus różnicy**
$\\sin(60^\\circ-\\alpha)=$
$=\\frac{\\sqrt{3}}{2}\\cos\\alpha-\\frac{1}{2}\\sin\\alpha$
Po podzieleniu przez $\\sin\\alpha$:
$\\frac{\\sqrt{3}}{2}\\cdot\\frac{\\cos\\alpha}{\\sin\\alpha}-\\frac{1}{2}=\\frac{\\sqrt{3}}{2}-\\frac{1}{2}$`,`**Wyznacz kąt**
$\\frac{\\cos\\alpha}{\\sin\\alpha}=1$
Kąt $\\alpha$ leży między $0^\\circ$ a $60^\\circ$, więc:
$\\alpha=45^\\circ$`],points:[1,2,3],result:"$\\angle DAC=45^\\circ$",trap:"Podzielenie kąta $60^\\circ$ w takim samym stosunku jak pola. Kusi, bo pola zależą od kątów. Zależą jednak od sinusów, a nie od samych kątów, więc to błędna metoda i nie daje punktów."},"MMAP-R0-100-2505-n4":{formula:`Prawdopodobieństwo warunkowe:
$P(A|B)=\\frac{|A\\cap B|}{|B|}$`,steps:[`**Policz wyniki z dwiema piątkami**
Zdarzenie $B$ to dokładnie dwie piątki.
Wybierasz dla nich dwa rzuty z czterech, a w pozostałych dwóch wypada nie piątka:
$|B|=\\binom{4}{2}\\cdot5\\cdot5=150$`,`**Dołóż warunek z szóstką**
W dwóch pozostałych rzutach ma być co najmniej jedna szóstka.
Od wszystkich $25$ par odejmij $16$ par bez szóstki:
$25-16=9$
$|A\\cap B|=\\binom{4}{2}\\cdot9=54$`,`**Oblicz prawdopodobieństwo**
$P(A|B)=\\frac{54}{150}$
$P(A|B)=\\frac{9}{25}$`],points:[1,2,3],result:"$P(A|B)=\\frac{9}{25}$",trap:"Policzenie par z szóstką jako $2\\cdot5=10$. Kusi, bo szóstka może paść w jednym z dwóch rzutów. Para z dwiema szóstkami jest wtedy liczona dwa razy, a za złe $|A\\cap B|$ tracisz punkty."},"MMAP-R0-100-2505-n5":{formula:`Wartość bezwzględna:
$|a|=a$ dla $a\\ge0$
$|a|=-a$ dla $a<0$`,steps:[`**Podziel oś i opuść moduły**
Miejsca zmiany znaku to $-3$ i $2$.
Dla $x<-3$:
$-(x-2)+2(x+3)<-2$
Dla $-3\\le x<2$:
$-(x-2)-2(x+3)<-2$
Dla $x\\ge2$:
$(x-2)-2(x+3)<-2$`,`**Pierwszy przedział**
Dla $x<-3$ dostajesz $x+8<-2$, czyli $x<-10$.
W tym przedziale zostaje $(-\\infty,-10)$.`,`**Drugi przedział**
Dla $-3\\le x<2$ dostajesz $-3x-4<-2$, czyli $x>-\\frac{2}{3}$.
W tym przedziale zostaje $\\left(-\\frac{2}{3},2\\right)$.`,`**Trzeci przedział**
Dla $x\\ge2$ dostajesz $-x-8<-2$, czyli $x>-6$.
Zachodzi to dla każdego $x\\ge2$, więc zostaje $[2,+\\infty)$.`,`**Połącz rozwiązania**
Weź sumę trzech zbiorów:
$x\\in(-\\infty,-10)\\cup$
$\\cup\\left(-\\frac{2}{3},+\\infty\\right)$`],points:[2,2,3,3,4],result:`$x\\in(-\\infty,-10)\\cup$
$\\cup\\left(-\\frac{2}{3},+\\infty\\right)$`,trap:"Pominięcie części wspólnej z przedziałem. Kusi, bo wynik $x>-6$ wygląda jak gotowa odpowiedź, a liczy się tylko dla $x\\ge2$. Wtedy zbiór jest zły i nie dostaniesz $4$ pkt."},"MMAP-R0-100-2505-n6":{formula:`Suma szeregu geometrycznego:
$S=\\frac{a_1}{1-q}$ dla $|q|<1$`,steps:[`**Ułóż równanie z jedną niewiadomą**
Z pierwszego warunku $a_3=20-a_1$.
Wstaw to do drugiego:
$a_1^2+(20-a_1)^2=328$`,`**Rozwiąż je**
$a_1^2-20a_1+36=0$
$a_1=2$ lub $a_1=18$
Wtedy odpowiednio $a_3=18$ lub $a_3=2$.`,`**Wyznacz iloraz**
$q^2=\\frac{a_3}{a_1}$
Dla $a_1=2$: $q^2=9$.
Dla $a_1=18$: $q^2=\\frac{1}{9}$.`,`**Zostaw ciąg zbieżny**
Ciąg ma być zbieżny, więc przy $a_1\\ne0$ potrzeba $-1<q\\le1$.
Przypadek $q^2=9$ odpada.
Zostaje $a_1=18$ oraz:
$q=\\frac{1}{3}$ lub $q=-\\frac{1}{3}$`,`**Oblicz obie sumy**
Dla $q=\\frac{1}{3}$:
$S=\\frac{18}{1-\\frac{1}{3}}=27$
Dla $q=-\\frac{1}{3}$:
$S=\\frac{18}{1+\\frac{1}{3}}=\\frac{27}{2}$`],points:[1,2,3,3,4],result:"$S=27$ lub $S=\\frac{27}{2}$",trap:"Wzięcie tylko $q=\\frac{1}{3}$. Kusi, bo przy pierwiastkowaniu łatwo zgubić liczbę ujemną. Masz wtedy jedną sumę z dwóch i tracisz ostatni punkt."},"MMAP-R0-100-2505-n7":{formula:`Pole trapezu:
$P=\\frac{a+b}{2}\\cdot h$`,steps:[`**Zapisz długość odcinka EF**
Niech $|AB|=a$, $|CD|=b$, a $h$ to wysokość trapezu.
Odcinek $EF$ łączy środki ramion, więc:
$|EF|=\\frac{a+b}{2}$`,`**Zapisz pola obu części**
Oznacz $m=|EF|$. Obie części mają wysokość $\\frac{h}{2}$.
$P_{EFCD}=\\frac{b+m}{2}\\cdot\\frac{h}{2}$
$P_{ABFE}=\\frac{a+m}{2}\\cdot\\frac{h}{2}$`,`**Wykorzystaj stosunek pól**
Czynniki z $h$ się skracają:
$\\frac{b+m}{a+m}=\\frac{1}{2}$
$2b+2m=a+m$
$m=a-2b$`,`**Dokończ dowód**
Wstaw długość odcinka $EF$:
$\\frac{a+b}{2}=a-2b$
$a+b=2a-4b$
$a=5b$
Stąd $\\frac{|CD|}{|AB|}=\\frac{b}{a}=\\frac{1}{5}$, co należało wykazać.`],points:[1,1,2,4],result:"$\\frac{|CD|}{|AB|}=\\frac{1}{5}$",trap:"Uznanie, że trapezy $ABFE$ i $EFCD$ są podobne. Kusi, bo mają równe wysokości i wspólny bok. Nie są podobne, a za takie rozwiązanie możesz dostać najwyżej $1$ pkt."},"MMAP-R0-100-2505-n8":{formula:`Współrzędne wektora:
$\\overrightarrow{PQ}=[x_Q-x_P,\\;y_Q-y_P]$`,steps:[`**Odejmij równania okręgów**
Po rozwinięciu:
$x^2+y^2-2x+6y+5=0$
$x^2+y^2-4x-8y-25=0$
Po odjęciu stronami zostaje prosta $AB$:
$2x+14y+30=0$
$x=-7y-15$`,`**Wstaw do równania okręgu**
Użyj pierwszego okręgu:
$(-7y-16)^2+(y+3)^2=5$
$5y^2+23y+26=0$`,`**Wyznacz punkty A i B**
$y=-\\frac{13}{5}$ lub $y=-2$
Z $x=-7y-15$ i warunku, że $A$ ma $x>0$:
$A=\\left(\\frac{16}{5},-\\frac{13}{5}\\right)$
$B=(-1,-2)$`,`**Zapisz warunek dla punktu M**
Niech $M=(x,y)$. Z $\\overrightarrow{AM}=-2\\cdot\\overrightarrow{BM}$:
$x-\\frac{16}{5}=-2(x+1)$
$y+\\frac{13}{5}=-2(y+2)$`,`**Oblicz współrzędne M**
$3x=\\frac{6}{5}$, więc $x=\\frac{2}{5}$.
$3y=-\\frac{33}{5}$, więc $y=-\\frac{11}{5}$.`],points:[1,2,3,4,5],result:`$A=\\left(\\frac{16}{5},-\\frac{13}{5}\\right)$,
$B=(-1,-2)$,
$M=\\left(\\frac{2}{5},-\\frac{11}{5}\\right)$`,trap:"Zamiana punktów, czyli przyjęcie $A=(-1,-2)$. Kusi, gdy nie sprawdzisz warunku o dodatniej pierwszej współrzędnej. Punkt $M$ wychodzi wtedy inny i możesz dostać najwyżej $4$ pkt z $5$."},"MMAP-R0-100-2505-n9":{formula:`Sinus kąta podwojonego:
$\\sin 2x=2\\sin x\\cos x$`,steps:[`**Sprawdź, czy można dzielić**
Równanie ma postać:
$3\\cos^2x+2\\sqrt{3}\\sin x\\cos x-$
$-\\,3\\sin^2x=0$
Gdyby $\\cos x=0$, to $\\sin^2x=1$ i lewa strona to $-3$.
Zatem $\\cos x\\ne0$.`,`**Przejdź na tangens**
Podziel przez $\\cos^2x$ i oznacz $t=\\operatorname{tg}x$:
$-3t^2+2\\sqrt{3}\\,t+3=0$`,`**Rozwiąż równanie kwadratowe**
$\\Delta=48$, a $\\sqrt{\\Delta}=4\\sqrt{3}$.
$t=\\sqrt{3}$ lub $t=-\\frac{\\sqrt{3}}{3}$`,`**Pierwszy przypadek w przedziale**
$\\operatorname{tg}x=\\sqrt{3}$ i $x\\in[-\\pi,\\pi]$:
$x=\\frac{\\pi}{3}$ lub $x=-\\frac{2\\pi}{3}$`,`**Drugi przypadek w przedziale**
$\\operatorname{tg}x=-\\frac{\\sqrt{3}}{3}$ i $x\\in[-\\pi,\\pi]$:
$x=-\\frac{\\pi}{6}$ lub $x=\\frac{5\\pi}{6}$`],points:[1,2,2,4,5],result:`$x\\in\\left\\{-\\frac{2\\pi}{3},-\\frac{\\pi}{6},\\right.$
$\\left.\\frac{\\pi}{3},\\frac{5\\pi}{6}\\right\\}$`,trap:"Dzielenie przez $\\cos^2x$ bez sprawdzenia, że $\\cos x\\ne0$. Kusi, bo wynik i tak wychodzi dobry. To uzasadnienie jest wymagane w kryteriach za wyższą liczbę punktów, więc możesz je stracić."},"MMAP-R0-100-2505-n10":{formula:`Twierdzenie cosinusów:
$c^2=a^2+b^2-2ab\\cos\\gamma$`,steps:[`**Zaznacz kąt między ścianami**
Poprowadź $BE\\perp SC$. Wtedy także $DE\\perp SC$ i $|BE|=|DE|=x$, a $\\angle BED=\\beta$.
Przekątna kwadratu to $|BD|=a\\sqrt{2}$, gdzie $a=3\\sqrt{34}$:
$612=x^2+x^2-2x^2\\cdot\\left(-\\frac{9}{25}\\right)$`,`**Oblicz wysokość BE**
$612=\\frac{68}{25}x^2$
$x^2=225$, więc $x=15$.`,`**Użyj trójkąta BCE**
$|CE|=\\sqrt{306-225}=9$
Krawędź $BC$ jest prostopadła do $AB$ i do $SA$, więc trójkąt $SBC$ ma kąt prosty przy $B$.`,`**Oblicz krawędź SC**
W tym trójkącie $BE$ jest wysokością na przeciwprostokątną:
$|BC|^2=|CE|\\cdot|SC|$
$|SC|=\\frac{306}{9}=34$`,`**Oblicz krawędzie SB i SA**
$|SB|=\\sqrt{34^2-306}=5\\sqrt{34}$
$|SA|=\\sqrt{850-306}=4\\sqrt{34}$`,`**Dodaj pola czterech ścian**
Ściany $SAB$ i $SAD$:
$2\\cdot\\frac{1}{2}\\cdot3\\sqrt{34}\\cdot4\\sqrt{34}=408$
Ściany $SBC$ i $SCD$:
$2\\cdot\\frac{1}{2}\\cdot3\\sqrt{34}\\cdot5\\sqrt{34}=510$
$P_b=918$`],points:[1,2,2,4,4,5],result:"$P_b=918$",trap:"Uznanie, że kąt między ścianami to $\\angle BSD$. Kusi, bo oba ramiona wychodzą z wierzchołka. Ramiona muszą być prostopadłe do $SC$, a za taki błąd możesz dostać najwyżej $1$ pkt."},"MMAP-R0-100-2505-n12-1":{formula:`Objętość stożka:
$V=\\frac{1}{3}\\pi r^2h$`,steps:[`**Zapisz pole trójkąta na dwa sposoby**
Weź połowę przekroju osiowego: trójkąt prostokątny z przyprostokątnymi $r$ i $h$.
Odcinek długości $5$ to jego wysokość na przeciwprostokątną:
$\\frac{1}{2}rh=\\frac{1}{2}\\cdot5\\cdot\\sqrt{r^2+h^2}$`,`**Wyznacz kwadrat promienia**
$r^2h^2=25r^2+25h^2$
$r^2(h^2-25)=25h^2$
Z założenia $h>5$, więc:
$r^2=\\frac{25h^2}{h^2-25}$`,`**Wstaw do wzoru na objętość**
$V(h)=\\frac{\\pi}{3}\\cdot r^2\\cdot h$
$V(h)=\\frac{\\pi}{3}\\cdot\\frac{25h^3}{h^2-25}$
To właśnie należało wykazać.`],points:[1,1,2],result:"Objętość stożka wyraża się wzorem z zadania, co należało wykazać.",trap:"Potraktowanie liczby $5$ jako promienia podstawy. Kusi, bo to jedyna dana długość. To odległość środka od tworzącej, więc metoda jest wtedy błędna i nie daje punktów."},"MMAP-R0-100-2505-n12-2":{formula:`Pochodna ilorazu:
$\\left(\\frac{f}{g}\\right)'=\\frac{f'g-fg'}{g^2}$`,steps:[`**Policz pochodną**
$V'(h)=$
$=\\frac{25\\pi}{3}\\cdot\\frac{3h^2(h^2-25)-2h^4}{(h^2-25)^2}$
$V'(h)=\\frac{25\\pi}{3}\\cdot\\frac{h^2(h^2-75)}{(h^2-25)^2}$
Dziedzina to $h>5$.`,`**Znajdź miejsce zerowe pochodnej**
W dziedzinie $h\\ne0$, więc:
$h^2=75$
$h=5\\sqrt{3}$`,`**Zbadaj znak i wskaż minimum**
O znaku decyduje $h^2-75$.
Dla $h\\in(5,5\\sqrt{3})$ pochodna jest ujemna, więc $V$ maleje.
Dla $h\\in(5\\sqrt{3},+\\infty)$ pochodna jest dodatnia, więc $V$ rośnie.
Dlatego dla $h=5\\sqrt{3}$ objętość jest najmniejsza.`,`**Oblicz najmniejszą objętość**
$V(5\\sqrt{3})=\\frac{\\pi}{3}\\cdot\\frac{25\\cdot375\\sqrt{3}}{75-25}$
$V(5\\sqrt{3})=\\frac{125\\sqrt{3}\\,\\pi}{2}$`],points:[1,2,3,4],result:`$h=5\\sqrt{3}$,
$V=\\frac{125\\sqrt{3}\\,\\pi}{2}$`,trap:"Policzenie pochodnej jako ilorazu pochodnych. Kusi, bo jest dużo krótsze. Za całe zadanie dostajesz wtedy $0$ pkt."},"MMAP-R0-100-2412-n1":{formula:"Potęga o wykładniku ujemnym: $\\beta^{-t}=\\left(\\frac{1}{\\beta}\\right)^{t}$",steps:[`**Zapisz oba warunki**
Podstaw $t=4$ oraz $t=6$ do wzoru:
$2=Q_0\\cdot\\beta^{-4}$
$18=Q_0\\cdot\\beta^{-6}$`,`**Wyznacz stałą β**
Podziel pierwsze równanie przez drugie. $Q_0$ się skróci:
$\\frac{2}{18}=\\frac{\\beta^{-4}}{\\beta^{-6}}$
$\\frac{1}{9}=\\beta^{2}$
Stała $\\beta$ jest dodatnia, więc $\\beta=\\frac{1}{3}$.`,`**Wyznacz ładunek początkowy**
Skoro $\\beta=\\frac{1}{3}$, to $\\beta^{-t}=3^{t}$.
Z pierwszego warunku:
$2=Q_0\\cdot3^{4}$
$Q_0=\\frac{2}{81}$`,`**Policz ładunek po 5 sekundach**
$Q(5)=\\frac{2}{81}\\cdot3^{5}$
$Q(5)=2\\cdot3=6$`],points:[0,1,1,2],result:"$6$ milikulombów",trap:"Policzenie średniej: $\\frac{2+18}{2}=10$. Kusi, bo $5$ leży w połowie między $4$ i $6$. Ładunek nie rośnie jednak o stałą liczbę, tylko tyle samo razy w każdej sekundzie. Taka metoda jest niepoprawna i daje $0$ pkt."},"MMAP-R0-100-2412-n2":{formula:"Styczna i sieczna z jednego punktu: $|AD|^2=|AM|\\cdot|AN|$",steps:[`**Oznacz punkty styczności**
Niech okrąg dotyka boku $AC$ w punkcie $D$, a boku $BC$ w punkcie $E$.
Odcinki stycznych z jednego punktu są równe, więc:
$|CD|=|CE|$`,`**Użyj twierdzenia o siecznej**
Z punktu $A$ wychodzi styczna $AD$ i sieczna $AB$:
$|AD|^2=|AM|\\cdot|AN|$
Z punktu $B$ wychodzi styczna $BE$ i sieczna $BA$:
$|BE|^2=|BN|\\cdot|BM|$`,`**Porównaj oba iloczyny**
Z założenia $|AM|=|BN|$. Wtedy:
$|AN|=|AB|-|BN|$
$|BM|=|AB|-|AM|$
Stąd $|AN|=|BM|$.
Oba iloczyny są równe, więc $|AD|=|BE|$.`,`**Złóż boki trójkąta**
$|AC|=|AD|+|DC|$
$|BC|=|BE|+|EC|$
Składniki po prawej stronie są parami równe.
Zatem $|AC|=|BC|$.`],points:[1,1,1,2],result:"$|AC|=|BC|$, więc trójkąt $ABC$ jest równoramienny, co należało wykazać.",trap:"Przyjęcie z rysunku, że $|AD|=|BE|$, bez uzasadnienia. Kusi, bo na symetrycznym rysunku to widać. Równość trzeba wyprowadzić z założenia $|AM|=|BN|$, inaczej dowód jest niepełny."},"MMAP-R0-100-2412-n3":{formula:"Walec: $V=\\pi r^2h$ oraz $P_c=2\\pi r^2+2\\pi rh$",steps:[`**Zapisz dwa równania**
$r$ to promień podstawy, $h$ to wysokość walca.
Średnica to $2r$, więc:
$2r\\cdot h=12\\sqrt{3}$
Z pola powierzchni całkowitej:
$2\\pi r^2+2\\pi rh=12\\pi(\\sqrt{3}+1)$`,`**Wstaw iloczyn do drugiego równania**
Z pierwszego równania $2rh=12\\sqrt{3}$, więc:
$2\\pi r^2+12\\sqrt{3}\\,\\pi=$
$=12\\sqrt{3}\\,\\pi+12\\pi$
Po odjęciu $12\\sqrt{3}\\,\\pi$:
$2\\pi r^2=12\\pi$
$r^2=6$, czyli $r=\\sqrt{6}$.`,`**Wyznacz wysokość**
$h=\\frac{12\\sqrt{3}}{2r}=\\frac{6\\sqrt{3}}{\\sqrt{6}}$
$h=\\frac{6}{\\sqrt{2}}=3\\sqrt{2}$`,`**Policz objętość**
$V=\\pi\\cdot6\\cdot3\\sqrt{2}$
$V=18\\sqrt{2}\\,\\pi$`],points:[1,1,2,3],result:"$V=18\\sqrt{2}\\,\\pi$",trap:"Potraktowanie $12\\sqrt{3}$ jako iloczynu promienia i wysokości, czyli $r\\cdot h=12\\sqrt{3}$. Kusi, bo we wzorach walca występuje promień, a w treści jest średnica $2r$. Wychodzą wtedy złe równania i nie dostajesz punktu nawet za ich zapisanie."},"MMAP-R0-100-2412-n4":{formula:"Zamiana podstawy logarytmu: $\\frac{1}{\\log_a b}=\\log_b a$",steps:[`**Zamień pierwszy mianownik**
Jedynkę zapisz jako $\\log_2 2$:
$\\log_2 35+1=$
$=\\log_2 35+\\log_2 2=\\log_2 70$`,`**Zamień pozostałe mianowniki**
Różnica logarytmów to logarytm ilorazu:
$\\log_7 140-\\log_7 2=\\log_7 70$
W trzecim mianowniku $1=\\log_5 5$:
$\\log_5 7+\\log_5 2+\\log_5 5=$
$=\\log_5 70$
Lewa strona ma teraz postać:
$\\frac{1}{\\log_2 70}+\\frac{1}{\\log_7 70}+\\frac{1}{\\log_5 70}$`,`**Odwróć logarytmy**
Zastosuj wzór na zamianę podstawy do każdego ułamka:
$\\log_{70}2+\\log_{70}7+\\log_{70}5$`,`**Zsumuj i zakończ dowód**
Suma logarytmów to logarytm iloczynu:
$\\log_{70}(2\\cdot7\\cdot5)=$
$=\\log_{70}70=1$
Lewa strona równa się prawej.`],points:[0,1,2,3],result:"Lewa strona równości jest równa $1$, co należało wykazać.",trap:"Potraktowanie $+1$ jak części liczby logarytmowanej, czyli $\\log_2 35+1=\\log_2 36$. Kusi, bo wygląda to na zwykłe dodawanie. Jedynkę trzeba najpierw zapisać jako logarytm, a potem pomnożyć liczby logarytmowane."},"MMAP-R0-100-2412-n5":{formula:"Wzór Bayesa: $P(B|A)=\\frac{P(A|B)\\cdot P(B)}{P(A)}$",steps:[`**Nazwij zdarzenia**
$A$: osoba dobrze włada niemieckim.
$B$: osoba ma wyższe wykształcenie.
$B'$: osoba nie ma wyższego wykształcenia.
$P(B)=0{,}35$ oraz $P(B')=0{,}65$
$P(A|B)=0{,}7$ oraz $P(A|B')=0{,}4$`,`**Policz szansę znajomości niemieckiego**
Ze wzoru na prawdopodobieństwo całkowite:
$P(A)=0{,}7\\cdot0{,}35+0{,}4\\cdot0{,}65$
$P(A)=0{,}245+0{,}26=0{,}505$`,`**Zastosuj wzór Bayesa**
Szukasz $P(B|A)$:
$P(B|A)=\\frac{0{,}245}{0{,}505}$`,`**Zaokrąglij wynik**
$\\frac{0{,}245}{0{,}505}=\\frac{49}{101}\\approx0{,}485$
Dokładniej jest to $0{,}4851\\ldots$, więc po zaokrągleniu do części setnych: $0{,}49$.`],points:[1,1,2,3],result:"$P(B|A)\\approx0{,}49$",trap:"Podanie $0{,}7$ jako odpowiedzi. Kusi, bo ta liczba łączy wykształcenie i niemiecki. To jest jednak $P(A|B)$, a pytanie dotyczy $P(B|A)$. Sam zapis danych z treści daje $1$ pkt z $3$."},"MMAP-R0-100-2412-n6":{formula:"Moduł liczby przeciwnej: $|2-x|=|x-2|$",steps:[`**Uprość równanie**
$|4x-8|=4|x-2|$
$|2-x|=|x-2|$
Po odjęciu $|x-2|$ od obu stron:
$4|x-2|=|x+2|+4$`,`**Podziel oś na przedziały**
Moduły zerują się dla $x=-2$ i $x=2$.
Sprawdzasz osobno przedziały:
$(-\\infty,-2)$, $[-2,2)$, $[2,\\infty)$
W każdym zapisz równanie bez modułów.`,`**Rozwiąż dla x mniejszych od -2**
Oba wyrażenia pod modułami są ujemne:
$-4x+8=-x-2+4$
$-3x=-6$, czyli $x=2$.
Liczba $2$ nie należy do $(-\\infty,-2)$, więc ją odrzuć.`,`**Rozwiąż dla x od -2 do 2**
$x-2$ jest ujemne, a $x+2$ nieujemne:
$-4x+8=x+2+4$
$-5x=-2$, czyli $x=\\frac{2}{5}$.
Ta liczba należy do $[-2,2)$.`,`**Rozwiąż dla x od 2 w górę**
Oba wyrażenia są nieujemne:
$4x-8=x+2+4$
$3x=14$, czyli $x=\\frac{14}{3}$.
Ta liczba należy do $[2,\\infty)$.`],points:[1,1,1,3,4],result:"$x=\\frac{2}{5}$ lub $x=\\frac{14}{3}$",trap:"Niesprawdzenie, czy wynik należy do przedziału, i dopisanie $x=2$ z pierwszego przypadku. Kusi, bo równanie dało konkretną liczbę. Liczba $2$ nie spełnia równania, więc tracisz ostatni punkt."},"MMAP-R0-100-2412-n7":{formula:"Punkt równo odległy od $A$ i $B$ leży na symetralnej odcinka $AB$",steps:[`**Policz nachylenie prostej AB**
Skoro $|AC|=|BC|$, to $C$ leży na symetralnej odcinka $AB$.
$a_{AB}=\\frac{8-4}{-6-6}=-\\frac{1}{3}$`,`**Wyznacz symetralną**
Symetralna jest prostopadła do $AB$, więc jej współczynnik to $3$.
Przechodzi przez środek odcinka $AB$:
$M=\\left(\\frac{6-6}{2},\\frac{4+8}{2}\\right)=(0,6)$
Jej równanie to:
$y=3x+6$`,`**Wstaw prostą do okręgu**
W równaniu okręgu zastąp $y$ przez $3x+6$:
$(x+1)^2+(3x+3)^2=50$`,`**Rozwiąż i podaj oba punkty**
Zauważ, że $3x+3=3(x+1)$:
$10(x+1)^2=50$
$(x+1)^2=5$
$x=-1+\\sqrt{5}$ lub $x=-1-\\sqrt{5}$
Z równania $y=3x+6$ liczysz drugie współrzędne:
$y=3+3\\sqrt{5}$ lub $y=3-3\\sqrt{5}$`],points:[1,2,3,4],result:`$C=(-1+\\sqrt{5},\\,3+3\\sqrt{5})$
lub
$C=(-1-\\sqrt{5},\\,3-3\\sqrt{5})$`,trap:"Wzięcie tylko dodatniego pierwiastka z $(x+1)^2=5$. Kusi, bo jeden punkt wygląda na pełną odpowiedź. Prosta przecina okrąg w dwóch punktach, a bez drugiego tracisz ostatni punkt."},"MMAP-R0-100-2412-n8":{formula:"Suma ciągu arytmetycznego: $S_k=\\frac{a_1+a_k}{2}\\cdot k$",steps:[`**Policz liczbę składników**
Liczby $1,3,5,\\ldots,2n+1$ tworzą ciąg arytmetyczny z różnicą $2$.
Niech $k$ to liczba składników:
$2n+1=1+(k-1)\\cdot2$
$k=n+1$`,`**Policz sumę w liczniku**
$S=\\frac{1+(2n+1)}{2}\\cdot(n+1)$
$S=(n+1)^2$`,`**Zapisz symbol Newtona**
$\\binom{n}{2}=\\frac{n(n-1)}{2}$`,`**Oblicz granicę**
Dzielenie przez ułamek to mnożenie przez jego odwrotność:
$\\frac{2(n+1)^2}{n(n-1)}=\\frac{2n^2+4n+2}{n^2-n}$
Podziel licznik i mianownik przez $n^2$:
$\\frac{2+\\frac{4}{n}+\\frac{2}{n^2}}{1-\\frac{1}{n}}$
Ułamki z $n$ w mianowniku dążą do zera, więc granica to $2$.`],points:[1,2,3,4],result:"$2$",trap:"Przyjęcie, że suma ma $n$ składników, bo ostatnia liczba to $2n+1$. Kusi, bo zwykle suma „do $n$” ma $n$ wyrazów. Tutaj jest ich $n+1$. Nawet z dobrym dalszym rachunkiem dostajesz wtedy $2$ pkt z $4$."},"MMAP-R0-100-2412-n9":{formula:"Jedynka trygonometryczna i $\\sin 2x=2\\sin x\\cos x$",steps:[`**Przekształć sumę czwartych potęg**
Przenieś $\\cos^4x$ na lewą stronę:
$\\sin^4x+\\cos^4x=\\sin x\\cos x$
Lewą stronę zapisz z jedynki:
$(\\sin^2x+\\cos^2x)^2-$
$-2\\sin^2x\\cos^2x=\\sin x\\cos x$
Pierwszy nawias jest równy $1$.`,`**Przejdź na sinus kąta 2x**
Niech $t=\\sin 2x$. Wtedy $\\sin x\\cos x=\\frac{t}{2}$.
Równanie ma postać:
$1-2\\cdot\\frac{t^2}{4}=\\frac{t}{2}$
$t^2+t-2=0$
$t=1$ lub $t=-2$
Sinus należy do $[-1,1]$, więc $\\sin 2x=-2$ nie ma rozwiązań.`,`**Rozwiąż równanie sin 2x = 1**
$2x=\\frac{\\pi}{2}+2k\\pi$
$x=\\frac{\\pi}{4}+k\\pi$, gdzie $k$ jest liczbą całkowitą.`,`**Wybierz rozwiązania z przedziału**
W przedziale $[-\\pi,2\\pi]$ mieszczą się wartości dla $k=-1,0,1$:
$x=-\\frac{3\\pi}{4}$, $x=\\frac{\\pi}{4}$, $x=\\frac{5\\pi}{4}$`],points:[1,2,3,4],result:"$x\\in\\left\\{-\\frac{3\\pi}{4},\\ \\frac{\\pi}{4},\\ \\frac{5\\pi}{4}\\right\\}$",trap:"Dopisanie okresu $2k\\pi$ do $x$ zamiast do $2x$, czyli $x=\\frac{\\pi}{4}+2k\\pi$. Kusi, bo sinus ma okres $2\\pi$. Po podzieleniu przez $2$ okres to $\\pi$, inaczej gubisz dwa rozwiązania i kończysz najwyżej na $2$ pkt."},"MMAP-R0-100-2412-n10":{formula:"W ciągu geometrycznym $(x,y,z)$ zachodzi $y^2=x\\cdot z$",steps:[`**Wyznacz czwarty wyraz**
W ciągu arytmetycznym $a_4$ to średnia z $a_3$ i $a_5$:
$a_4=\\frac{a_3+a_5}{2}=\\frac{10}{2}=5$`,`**Ułóż równanie z różnicą r**
$r$ to różnica ciągu arytmetycznego. Wtedy:
$a_1=5-3r$ oraz $a_7=5+3r$
Wyrazy ciągu geometrycznego to:
$14-6r$, $4$, $-\\frac{1}{8}(5+3r)$
Z własności ciągu geometrycznego:
$16=-\\frac{1}{8}(5+3r)(14-6r)$`,`**Rozwiąż równanie kwadratowe**
Pomnóż przez $-8$:
$-128=(5+3r)(14-6r)$
$-128=70+12r-18r^2$
Po uporządkowaniu i podzieleniu przez $6$:
$3r^2-2r-33=0$
$\\Delta=400$
$r=-3$ lub $r=\\frac{11}{3}$`,`**Wybierz r i policz wyrazy**
Ciąg jest malejący, więc $r<0$, czyli $r=-3$.
$a_1=14$, $a_7=-4$
Pierwszy wyraz: $2\\cdot14+4=32$
Drugi wyraz: $5-1=4$
Trzeci wyraz: $-\\frac{1}{8}\\cdot(-4)=\\frac{1}{2}$`],points:[1,3,4,5],result:"$\\left(32,\\ 4,\\ \\frac{1}{2}\\right)$",trap:"Zostawienie obu ciągów, także $(-8,4,-2)$ dla $r=\\frac{11}{3}$. Kusi, bo oba są geometryczne. Zadanie mówi o ciągu malejącym, więc dodatnie $r$ trzeba odrzucić. Bez tego dostajesz $4$ pkt z $5$."},"MMAP-R0-100-2412-n11":{formula:"Wzory Viète'a: $x_1+x_2=-\\frac{b}{a}$",steps:[`**Zapewnij dwa miejsca zerowe**
Potrzeba $\\Delta>0$:
$\\Delta=9-4(-m^2+m+3)$
$\\Delta=4m^2-4m-3$
Miejsca zerowe tego trójmianu to $-\\frac{1}{2}$ i $\\frac{3}{2}$, więc:
$m\\in\\left(-\\infty,-\\frac{1}{2}\\right)\\cup\\left(\\frac{3}{2},\\infty\\right)$`,`**Rozłóż różnicę kwadratów**
$|x_1^2-x_2^2|=$
$=|x_1+x_2|\\cdot|x_1-x_2|$
Ze wzoru Viète'a $x_1+x_2=3$, więc:
$3\\cdot|x_1-x_2|\\le12$
$|x_1-x_2|\\le4$`,`**Przejdź na nierówność z m**
Różnica pierwiastków to $|x_1-x_2|=\\sqrt{\\Delta}$, bo $a=1$.
Stąd $\\sqrt{\\Delta}\\le4$, czyli $\\Delta\\le16$:
$4m^2-4m-3\\le16$
$4m^2-4m-19\\le0$`,`**Rozwiąż tę nierówność**
Wyróżnik tego trójmianu to $320$, a $\\sqrt{320}=8\\sqrt{5}$.
Pierwiastki to:
$m=\\frac{1-2\\sqrt{5}}{2}$ oraz $m=\\frac{1+2\\sqrt{5}}{2}$
Ramiona paraboli idą w górę, więc $m$ leży między nimi.`,`**Weź część wspólną**
Połącz oba warunki. Liczby $-\\frac{1}{2}$ i $\\frac{3}{2}$ są wykluczone:
$m\\in\\left[\\frac{1-2\\sqrt{5}}{2},-\\frac{1}{2}\\right)\\cup$
$\\cup\\left(\\frac{3}{2},\\frac{1+2\\sqrt{5}}{2}\\right]$`],points:[1,2,3,4,5],result:`$m\\in\\left[\\frac{1-2\\sqrt{5}}{2},-\\frac{1}{2}\\right)\\cup$
$\\cup\\left(\\frac{3}{2},\\frac{1+2\\sqrt{5}}{2}\\right]$`,trap:"Zapisanie warunku $\\Delta\\ge0$ zamiast $\\Delta>0$. Kusi, bo często wystarcza istnienie miejsc zerowych. Tu mają być różne. Za pierwszy etap dostajesz wtedy $0$ pkt."},"MMAP-R0-100-2412-n12":{formula:"Tangens i sinus w trójkącie prostokątnym",steps:[`**Poprowadź wysokość z C**
Niech $E$ to spodek wysokości z $C$ na bok $AB$, a $h=|CE|$. Oznacz $b=|AC|$.
$\\sin 2\\alpha=\\frac{h}{b}$
$\\operatorname{tg}\\beta=\\frac{h}{|DE|}$
Po podzieleniu $h$ się skraca:
$\\frac{\\operatorname{tg}\\beta}{\\sin 2\\alpha}=\\frac{b}{|DE|}$`,`**Wyznacz dwie części boku AB**
Niech $c=|AB|$.
$|AE|=b\\cos 2\\alpha$
W trójkącie $EBC$:
$|EB|=\\frac{h}{\\operatorname{tg}\\alpha}$
Wstaw $h=b\\sin 2\\alpha=2b\\sin\\alpha\\cos\\alpha$:
$|EB|=2b\\cos^2\\alpha$`,`**Wyraź bok AB przez b**
Ze wzoru $\\cos 2\\alpha=2\\cos^2\\alpha-1$ masz:
$2\\cos^2\\alpha=1+\\cos 2\\alpha$
Zatem:
$c=|AE|+|EB|$
$c=b+2b\\cos 2\\alpha$`,`**Policz odcinek DE**
$D$ to środek boku $AB$, więc $|AD|=\\frac{c}{2}$.
$|DE|=|AD|-|AE|$
$|DE|=\\frac{b}{2}+b\\cos 2\\alpha-b\\cos 2\\alpha$
$|DE|=\\frac{b}{2}$`,`**Podziel**
$\\frac{\\operatorname{tg}\\beta}{\\sin 2\\alpha}=\\frac{b}{\\frac{b}{2}}=2$`],points:[1,1,3,4,5],result:"$\\frac{\\operatorname{tg}\\beta}{\\sin 2\\alpha}=2$",trap:"Uznanie, że $CD$ dzieli kąt $C$ na pół albo że $\\beta=2\\alpha$. Kusi, bo $D$ jest środkiem boku. Środkowa na ogół nie ma takiej własności, więc cała metoda jest wtedy błędna."},"MMAP-R0-100-2412-n13-1":{formula:"Pole czworokąta to suma pól dwóch trójkątów",steps:[`**Znajdź punkty B, D i C**
$B$ leży na osi $Ox$, więc $12x-84=0$:
$B=(7,0)$
$D$ to punkt dla $x=0$:
$f(0)=\\frac{-84}{-8}=\\frac{21}{2}$
$D=\\left(0,\\frac{21}{2}\\right)$
Punkt $C$ leży na wykresie:
$C=\\left(x,\\frac{12x-84}{x-8}\\right)$`,`**Podziel czworokąt przekątną OC**
Trójkąt $OCD$ ma podstawę $OD$ i wysokość $x$:
$P_1=\\frac{1}{2}\\cdot\\frac{21}{2}\\cdot x=\\frac{21}{4}x$
Trójkąt $OBC$ ma podstawę $7$ i wysokość $f(x)$:
$P_2=\\frac{7}{2}\\cdot\\frac{12x-84}{x-8}=\\frac{42(x-7)}{x-8}$`,`**Dodaj pola i uprość**
Po wyłączeniu $\\frac{21}{4}$ przed nawias:
$P=\\frac{21}{4}\\left(x+\\frac{8x-56}{x-8}\\right)$
Sprowadź do wspólnego mianownika:
$P(x)=\\frac{21}{4}\\cdot\\frac{x^2-56}{x-8}$
To należało wykazać. Tu $x\\in(0,7)$.`],points:[1,1,2],result:"$P(x)=\\frac{21}{4}\\cdot\\frac{x^2-56}{x-8}$",trap:"Wzięcie za wysokość trójkąta $OCD$ drugiej współrzędnej punktu $C$. Kusi, bo „wysokość” kojarzy się z $y$. Podstawa $OD$ jest pionowa, więc wysokość jest pozioma i równa $x$."},"MMAP-R0-100-2412-n13-2":{formula:"Pochodna ilorazu: $\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}$",steps:[`**Policz pochodną**
Licznik ze wzoru na pochodną ilorazu:
$2x(x-8)-(x^2-56)$
Po uproszczeniu:
$P'(x)=\\frac{21}{4}\\cdot\\frac{x^2-16x+56}{(x-8)^2}$`,`**Znajdź miejsce zerowe pochodnej**
Licznik ma być równy zero:
$x^2-16x+56=0$
$\\Delta=32$
$\\sqrt{32}=4\\sqrt{2}$, więc:
$x=\\frac{16\\pm4\\sqrt{2}}{2}=8\\pm2\\sqrt{2}$
W przedziale $(0,7)$ leży tylko $8-2\\sqrt{2}$.`,`**Uzasadnij, że to maksimum**
Mianownik jest dodatni, więc o znaku decyduje $x^2-16x+56$.
Parabola ma ramiona w górę, więc:
dla $x\\in(0,\\,8-2\\sqrt{2})$ jest $P'(x)>0$, funkcja rośnie,
dla $x\\in(8-2\\sqrt{2},\\,7)$ jest $P'(x)<0$, funkcja maleje.
Dla $x=8-2\\sqrt{2}$ pole jest więc największe.`,`**Policz drugą współrzędną C**
Wygodnie zapisać $f(x)=12+\\frac{12}{x-8}$.
$x-8=-2\\sqrt{2}$, więc:
$y=12-\\frac{12}{2\\sqrt{2}}=12-3\\sqrt{2}$`],points:[1,2,3,4],result:"$C=(8-2\\sqrt{2},\\ 12-3\\sqrt{2})$",trap:"Podanie punktu bez sprawdzenia znaku pochodnej. Kusi, bo w przedziale jest tylko jedno miejsce zerowe. Bez uzasadnienia, że to maksimum, możesz dostać najwyżej $3$ pkt z $4$."},"MMAP-R0-100-2406-n1":{formula:"Gdy $t\\to\\infty$, to $2^{-0{,}05t}\\to0$",steps:[`**Odczytaj b ze stanu równowagi**
Po długim czasie potęga $2^{-0{,}05t}$ dąży do zera. Masa dąży więc do $b$:
$b=\\frac{1}{9}m_0$`,`**Wyznacz a z masy początkowej**
Dla $t=0$ masz $2^0=1$, więc:
$a+b=m_0$
$a=\\frac{8}{9}m_0$`,`**Zapisz, ile masy zostało**
Przereagowało $87{,}5\\%$, więc zostało $12{,}5\\%$, czyli $\\frac{1}{8}m_0$:
$\\frac{1}{8}m_0=\\frac{8}{9}m_0\\cdot2^{-0{,}05t}+\\frac{1}{9}m_0$`,`**Rozwiąż równanie**
Podziel przez $m_0$ i odejmij $\\frac{1}{9}$:
$\\frac{1}{72}=\\frac{8}{9}\\cdot2^{-0{,}05t}$
$2^{-0{,}05t}=\\frac{1}{64}$
$2^{-0{,}05t}=2^{-6}$
$0{,}05t=6$
$t=120$`],points:[1,1,1,2],result:"po $120$ sekundach",trap:"Wstawienie do wzoru $87{,}5\\%$ masy zamiast $12{,}5\\%$. Kusi, bo ta liczba jest w treści. Wzór $m(t)$ opisuje masę, która została, a nie tę, która przereagowała."},"MMAP-R0-100-2406-n2":{formula:"Dla $x<3$ mamy $|x-3|=-(x-3)$",steps:[`**Opuść wartość bezwzględną**
$x$ dąży do $3$ z lewej strony, więc $x-3<0$:
$|x-3|=-(x-3)$`,`**Skróć ułamek**
Ze wzoru na różnicę kwadratów:
$x^2-9=(x-3)(x+3)$
Dlatego dla $x\\in(-3,3)$:
$\\frac{-(x-3)}{(x-3)(x+3)}=\\frac{-1}{x+3}$`,`**Podstaw granicę**
Gdy $x\\to3^-$, to $x+3\\to6$.
Granica jest równa $-\\frac{1}{6}$.`],points:[0,1,2],result:"$-\\frac{1}{6}$",trap:"Opuszczenie modułu bez minusa, czyli $|x-3|=x-3$. Kusi, bo wtedy ułamek skraca się od razu. Wynik $\\frac{1}{6}$ ma zły znak, bo liczysz granicę z lewej strony. To błąd metody."},"MMAP-R0-100-2406-n3":{formula:"Styczna: $y=f'(x_0)(x-x_0)+f(x_0)$",steps:[`**Znajdź x punktu P**
Punkt leży na wykresie, więc $f(x_0)=5$:
$\\frac{2x_0+1}{x_0-4}=5$
$2x_0+1=5x_0-20$
$x_0=7$`,`**Policz pochodną**
Użyj wzoru na pochodną ilorazu.
Licznik:
$2(x-4)-(2x+1)=-9$
Mianownik to $(x-4)^2$:
$f'(x)=\\frac{-9}{(x-4)^2}$`,`**Zapisz równanie stycznej**
Współczynnik kierunkowy to:
$f'(7)=\\frac{-9}{9}=-1$
$y=-(x-7)+5$
$y=-x+12$`],points:[1,2,3],result:"$x_0=7$, styczna: $y=-x+12$",trap:"Policzenie pochodnej ilorazu jako ilorazu pochodnych, czyli $\\frac{2}{1}$. Kusi, bo tak działa to przy sumie. Za zły wzór na pochodną ilorazu możesz dostać najwyżej $1$ pkt z $3$."},"MMAP-R0-100-2406-n4":{formula:"Prawdopodobieństwo warunkowe: $P(A|B)=\\frac{|A\\cap B|}{|B|}$",steps:[`**Nazwij zdarzenia**
$B$: orzeł wypadł dokładnie $3$ razy. To jest warunek.
$A$: trzy orły wypadły pod rząd.`,`**Policz wyniki sprzyjające B**
Wybierasz $3$ rzuty z $10$, w których jest orzeł:
$|B|=\\binom{10}{3}=120$`,`**Policz wyniki z trójką pod rząd**
Blok trzech orłów może się zacząć w rzucie od $1$ do $8$:
$|A\\cap B|=8$`,`**Podziel**
$P(A|B)=\\frac{8}{120}=\\frac{1}{15}$`],points:[0,1,2,3],result:"$\\frac{1}{15}$",trap:"Dzielenie przez wszystkie wyniki, czyli $\\frac{8}{1024}$. Kusi, bo tak liczy się zwykłe prawdopodobieństwo. Wiadomo już, że orły były trzy, więc liczysz tylko spośród $120$ wyników."},"MMAP-R0-100-2406-n5":{formula:"Kwadrat liczby jest nieujemny: $(2a-1)^2\\ge0$",steps:[`**Użyj warunku a + b = 1**
$2a+b=a+(a+b)=a+1$
$a+2b=(a+b)+b=1+b$
Masz więc pokazać, że:
$\\frac{1}{1+a}+\\frac{1}{1+b}\\ge\\frac{4}{3}$`,`**Dodaj ułamki**
Licznik po dodaniu to $2+a+b=3$.
Mianownik:
$(1+a)(1+b)=$
$=1+a+b+ab=2+ab$
Nierówność ma postać:
$\\frac{3}{2+ab}\\ge\\frac{4}{3}$`,`**Pozbądź się ułamków**
Mianowniki są dodatnie, więc pomnóż na krzyż:
$9\\ge4(2+ab)$
$4ab\\le1$`,`**Udowodnij ostatnią nierówność**
Podstaw $b=1-a$:
$1-4a(1-a)\\ge0$
$4a^2-4a+1\\ge0$
$(2a-1)^2\\ge0$
To zawsze prawda. Przekształcenia były równoważne, więc nierówność z zadania też jest prawdziwa.`],points:[0,1,1,3],result:"Nierówność jest prawdziwa dla dodatnich $a$, $b$ z warunkiem $a+b=1$, co należało wykazać.",trap:"Sprawdzenie tylko $a=b=\\frac{1}{2}$. Kusi, bo wychodzi równość i wygląda to na potwierdzenie. Jeden przykład nie jest dowodem i nie daje punktów."},"MMAP-R0-100-2406-n6":{formula:"Trapez opisany na okręgu: sumy przeciwległych boków są równe",steps:[`**Wyznacz ramię i kawałek podstawy**
$c$ to długość ramienia. Okrąg jest wpisany, więc:
$2c=a+b$, czyli $c=\\frac{a+b}{2}$
Wysokość z końca krótszej podstawy odcina od dłuższej odcinek $\\frac{a-b}{2}$.`,`**Użyj twierdzenia Pitagorasa**
$h$ to wysokość trapezu:
$h^2+\\left(\\frac{a-b}{2}\\right)^2=\\left(\\frac{a+b}{2}\\right)^2$
Po odjęciu i wymnożeniu:
$h^2=ab$, czyli $h=\\sqrt{ab}$`,`**Zapisz pole**
$P=\\frac{a+b}{2}\\cdot\\sqrt{ab}$`,`**Porównaj z iloczynem ab**
Liczby $a$ i $b$ są różne, więc:
$(\\sqrt{a}-\\sqrt{b})^2>0$
$a+b>2\\sqrt{ab}$
$\\frac{a+b}{2}>\\sqrt{ab}$
Pomnóż przez $\\sqrt{ab}>0$:
$P>\\sqrt{ab}\\cdot\\sqrt{ab}=ab$`],points:[0,1,2,3],result:"$P=\\frac{a+b}{2}\\sqrt{ab}>ab$, co należało wykazać.",trap:"Przyjęcie, że ramię jest równe wysokości. Kusi, bo na rysunku ramiona bywają prawie pionowe. Skoro $a>b$, ramię jest ukośne i jest dłuższe od wysokości."},"MMAP-R0-100-2406-n7":{formula:"Suma szeregu geometrycznego: $S=\\frac{a_1}{1-q}$ dla $|q|<1$",steps:[`**Zapisz warunek z ilorazem q**
$q$ to iloraz ciągu. Wtedy $a_2=a_1q$ i $a_3=a_1q^2$:
$a_1+a_1q^2=\\frac{5}{2}a_1q$`,`**Rozwiąż równanie**
$a_1\\ne0$, bo suma wyrazów to $16$. Podziel przez $a_1$ i pomnóż przez $2$:
$2q^2-5q+2=0$
$q=\\frac{1}{2}$ lub $q=2$`,`**Użyj sumy wyrazów nieparzystych**
Wyrazy $a_1,a_3,a_5,\\ldots$ mają iloraz $q^2$.
Suma istnieje, gdy $q^2<1$, więc $q=2$ odpada.
Dla $q=\\frac{1}{2}$:
$\\frac{a_1}{1-\\frac{1}{4}}=16$`,`**Zapisz wzór ogólny**
$a_1=16\\cdot\\frac{3}{4}=12$
$a_n=12\\cdot\\left(\\frac{1}{2}\\right)^{n-1}$`],points:[1,2,3,4],result:"$a_n=12\\cdot\\left(\\frac{1}{2}\\right)^{n-1}$",trap:"Użycie w sumie ilorazu $q$ zamiast $q^2$, czyli $\\frac{a_1}{1-q}=16$. Kusi, bo to znany wzór dla całego ciągu. Tu dodajesz co drugi wyraz. Z tym błędem dostaniesz najwyżej $3$ pkt z $4$."},"MMAP-R0-100-2406-n8":{formula:"Twierdzenie sinusów: $\\frac{a}{\\sin\\alpha}=2R$",steps:[`**Zastosuj twierdzenie sinusów**
Bok $BC$ leży naprzeciw kąta $BAC$:
$\\frac{4\\sqrt{3}}{\\sin\\angle BAC}=8$
$\\sin\\angle BAC=\\frac{\\sqrt{3}}{2}$`,`**Wybierz właściwy kąt**
Możliwe są $60^\\circ$ i $120^\\circ$.
$BC$ jest najdłuższy, więc kąt $A$ jest największy.
Gdyby miał $60^\\circ$, wszystkie kąty miałyby po $60^\\circ$. To niemożliwe, bo $6\\ne4\\sqrt{3}$.
Zatem $|\\angle BAC|=120^\\circ$.`,`**Zapisz twierdzenie cosinusów**
Oznacz $x=|AC|$. Wiesz, że $\\cos120^\\circ=-\\frac{1}{2}$:
$(4\\sqrt{3})^2=x^2+6^2+6x$`,`**Rozwiąż równanie**
$x^2+6x-12=0$
$\\Delta=84$
$x=-3+\\sqrt{21}$ lub $x=-3-\\sqrt{21}$
Długość jest dodatnia, więc $x=\\sqrt{21}-3$.`],points:[1,2,3,4],result:"$|AC|=\\sqrt{21}-3$",trap:"Przyjęcie kąta $60^\\circ$, bo to pierwsza wartość, która przychodzi do głowy przy $\\sin=\\frac{\\sqrt{3}}{2}$. Wtedy wychodzi $3+\\sqrt{21}$, czyli bok dłuższy od $BC$. To przeczy treści zadania."},"MMAP-R0-100-2406-n9":{formula:`Suma sinusów: $\\sin\\alpha+\\sin\\beta=$
$=2\\sin\\frac{\\alpha+\\beta}{2}\\cos\\frac{\\alpha-\\beta}{2}$`,steps:[`**Zsumuj dwa skrajne sinusy**
Średnia kątów $6x$ i $4x$ to $5x$, a połowa różnicy to $x$:
$\\sin6x+\\sin4x=2\\sin5x\\cos x$
Równanie ma postać:
$2\\sin5x\\cos x+\\sqrt{3}\\sin5x=0$`,`**Wyłącz sin 5x przed nawias**
$\\sin5x\\cdot(2\\cos x+\\sqrt{3})=0$
Stąd $\\sin5x=0$ lub $\\cos x=-\\frac{\\sqrt{3}}{2}$.`,`**Rozwiąż sin 5x = 0**
$5x=k\\pi$
$x=\\frac{k\\pi}{5}$, gdzie $k$ jest liczbą całkowitą.`,`**Rozwiąż równanie z cosinusem**
$\\cos x=-\\frac{\\sqrt{3}}{2}$ ma dwie serie:
$x=\\frac{5\\pi}{6}+2k\\pi$
$x=-\\frac{5\\pi}{6}+2k\\pi$`],points:[1,2,3,4],result:`$x=\\frac{k\\pi}{5}$ lub $x=\\frac{5\\pi}{6}+2k\\pi$
lub $x=-\\frac{5\\pi}{6}+2k\\pi$, $k\\in\\mathbb{Z}$`,trap:"Podzielenie obu stron przez $\\sin5x$. Kusi, bo ten czynnik stoi w obu składnikach po przekształceniu. Gubisz wtedy wszystkie rozwiązania $x=\\frac{k\\pi}{5}$. Wyłącz go przed nawias."},"MMAP-R0-100-2406-n10":{formula:"Twierdzenie cosinusów: $c^2=a^2+b^2-2ab\\cos\\gamma$",steps:[`**Policz cosinus kąta**
Kąt $\\alpha$ między przekątnymi jest ostry, bo leży naprzeciw krótszego boku $a$.
$\\cos^2\\alpha=1-\\frac{11}{36}=\\frac{25}{36}$
$\\cos\\alpha=\\frac{5}{6}$`,`**Zapisz trójkąt z przekątnymi**
$d$ to przekątna ściany bocznej. Obie przekątne z jednego wierzchołka mają długość $d$, a trzeci bok to $a$:
$a^2=d^2+d^2-2d^2\\cdot\\frac{5}{6}$
$H$ to wysokość graniastosłupa, więc $d^2=a^2+H^2$.`,`**Wyznacz wysokość**
Z równania wychodzi:
$a^2=\\frac{d^2}{3}$, czyli $d^2=3a^2$
$a^2+H^2=3a^2$
$H=a\\sqrt{2}$`,`**Policz pole całkowite**
Dwie podstawy to trójkąty równoboczne, a ściany boczne to trzy prostokąty:
$P=2\\cdot\\frac{a^2\\sqrt{3}}{4}+3\\cdot a\\cdot a\\sqrt{2}$
$P=\\frac{\\sqrt{3}}{2}a^2+3\\sqrt{2}a^2$`],points:[1,2,3,4],result:"$P=\\frac{\\sqrt{3}}{2}a^2+3\\sqrt{2}a^2$",trap:"Przyjęcie, że kąt między przekątnymi to kąt trójkąta w podstawie, czyli $60^\\circ$. Kusi, bo przekątne wychodzą z jednego wierzchołka tak jak krawędzie. Przekątne leżą w ścianach bocznych, więc kąt jest inny."},"MMAP-R0-100-2406-n11":{formula:"Odległość punktu od prostej: $d=\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$",steps:[`**Przetnij prostą z parabolą**
Z równania prostej $y=-3x-2$. Wstaw do paraboli:
$x^2-2x-8=-3x-2$
$x^2+x-6=0$`,`**Wyznacz punkty A i B**
$x=-3$ lub $x=2$
$A$ ma ujemną pierwszą współrzędną, więc:
$A=(-3,7)$
$B=(2,-8)$`,`**Zapisz punkt C**
$C$ leży na prostej $y=-\\frac{1}{2}x+1$. Oznacz jego $x$ przez $c$, gdzie $c>0$:
$C=\\left(c,\\,-\\frac{1}{2}c+1\\right)$`,`**Użyj odległości od prostej AB**
Prosta $AB$ to $3x+y+2=0$:
$\\frac{\\left|3c-\\frac{1}{2}c+1+2\\right|}{\\sqrt{10}}=\\frac{9\\sqrt{10}}{5}$`,`**Wyznacz punkt C**
Pomnóż przez $\\sqrt{10}$:
$\\left|\\frac{5}{2}c+3\\right|=18$
$\\frac{5}{2}c+3=18$ lub $\\frac{5}{2}c+3=-18$
$c=6$ lub $c=-\\frac{42}{5}$
Warunek $c>0$ daje $C=(6,-2)$.`,`**Policz długość BC**
$|BC|=\\sqrt{(6-2)^2+(-2+8)^2}$
$|BC|=\\sqrt{52}=2\\sqrt{13}$`],points:[1,2,3,4,5,6],result:"$|BC|=2\\sqrt{13}$",trap:"Zamienienie punktów $A$ i $B$. Kusi, bo oba leżą na tej samej prostej i wyglądają podobnie. Treść mówi, że $A$ ma ujemne $x$. Po zamianie liczysz $|AC|$ zamiast $|BC|$ i tracisz ostatni punkt."},"MMAP-R0-100-2406-n12":{formula:"Wzory Viète'a: $x_1+x_2=-\\frac{b}{a}$, $x_1x_2=\\frac{c}{a}$",steps:[`**Zapewnij dwa rozwiązania**
Potrzeba $3-m\\ne0$ oraz $\\Delta>0$:
$\\Delta=(m+1)^2+$
$+4(3-m)(m+1)^2$
$\\Delta=(m+1)^2(13-4m)$
Stąd $m\\ne-1$ i $m<\\frac{13}{4}$, a także $m\\ne3$.`,`**Przekształć warunek**
$x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$
Warunek ma więc postać:
$(x_1+x_2)^2-3x_1x_2-7=0$`,`**Wstaw wzory Viète'a**
$x_1+x_2=-\\frac{m+1}{3-m}$
$x_1x_2=-\\frac{(m+1)^2}{3-m}$
$\\frac{(m+1)^2}{(3-m)^2}+\\frac{3(m+1)^2}{3-m}-7=0$`,`**Sprowadź do wielomianu**
Pomnóż przez $(3-m)^2$:
$(m+1)^2(10-3m)-7(3-m)^2=0$
Po wymnożeniu i zmianie znaków:
$3m^3+3m^2-59m+53=0$
Liczba $m=1$ go zeruje. Po podzieleniu przez $m-1$:
$(m-1)(3m^2+6m-53)=0$`,`**Rozwiąż równanie**
$m=1$ lub $3m^2+6m-53=0$
$\\Delta_m=672$, a $\\sqrt{672}=4\\sqrt{42}$.
$m=\\frac{-3-2\\sqrt{42}}{3}$ lub $m=\\frac{-3+2\\sqrt{42}}{3}$`,`**Sprawdź warunki**
$\\sqrt{42}\\approx6{,}48$, więc
$\\frac{-3+2\\sqrt{42}}{3}\\approx3{,}32$
To więcej niż $\\frac{13}{4}=3{,}25$, więc ta liczba odpada.
Pozostałe dwie spełniają wszystkie warunki.`],points:[1,2,3,4,5,6],result:"$m=1$ lub $m=\\frac{-3-2\\sqrt{42}}{3}$",trap:"Niesprawdzenie warunku $\\Delta>0$ na końcu i podanie trzech liczb. Kusi, bo wszystkie trzy spełniają równanie z $m$. Dla jednej z nich pierwiastków $x$ nie ma, więc tracisz punkt za trzeci etap."},"MMAP-R0-100-2406-n13-1":{formula:"Objętość ostrosłupa: $V=\\frac{1}{3}P_p\\cdot H$",steps:[`**Wyraź krawędź przez R**
Podstawa to trójkąt równoboczny o boku $a$:
$R=\\frac{a\\sqrt{3}}{3}$, więc $a=R\\sqrt{3}$`,`**Wyraź pole podstawy przez R**
$P_p=\\frac{a^2\\sqrt{3}}{4}$
$P_p=\\frac{3\\sqrt{3}}{4}R^2$`,`**Wstaw do wzoru na objętość**
Z treści $H+R=6$, więc $H=6-R$.
$V=\\frac{1}{3}\\cdot\\frac{3\\sqrt{3}}{4}R^2\\cdot(6-R)$
$V=\\frac{\\sqrt{3}}{4}(6R^2-R^3)$
To należało wykazać.`],points:[0,1,2],result:"$V(R)=\\frac{\\sqrt{3}}{4}(6R^2-R^3)$",trap:"Przyjęcie, że $R$ to dwie trzecie boku trójkąta. Kusi, bo dwie trzecie pojawiają się przy promieniu. To są dwie trzecie wysokości trójkąta, nie boku."},"MMAP-R0-100-2406-n13-2":{formula:"Największa wartość: miejsce zerowe i znak pochodnej",steps:[`**Policz pochodną**
$V'(R)=\\frac{\\sqrt{3}}{4}(12R-3R^2)$
Rozważasz $R\\in(0,6)$.`,`**Znajdź miejsce zerowe**
$12R-3R^2=0$
$3R(4-R)=0$
W przedziale $(0,6)$ leży tylko $R=4$.`,`**Uzasadnij, że to maksimum**
Dla $R\\in(0,4)$ jest $V'(R)>0$, więc $V$ rośnie.
Dla $R\\in(4,6)$ jest $V'(R)<0$, więc $V$ maleje.
Zatem dla $R=4$ objętość jest największa.`,`**Policz największą objętość**
$V(4)=\\frac{\\sqrt{3}}{4}(6\\cdot16-64)$
$V(4)=\\frac{\\sqrt{3}}{4}\\cdot32=8\\sqrt{3}$`],points:[1,2,3,4],result:"$R=4$, a największa objętość to $8\\sqrt{3}$",trap:"Policzenie $V(4)$ bez uzasadnienia, że to największa wartość. Kusi, bo pochodna zeruje się tylko raz w przedziale. Bez żadnego uzasadnienia możesz dostać najwyżej $2$ pkt z $4$."},"MMAP-R0-100-2606-n1":{formula:"Zmiana podstawy: $\\log_a b=\\frac{\\log_c b}{\\log_c a}$",steps:[`**Oblicz liczbę a**
Zapisz $16=4^2$ i pomnóż wykładniki:
$a=4^{\\log_4 36-4\\log_4 3}$
Ze wzoru $r\\log_a x=\\log_a x^r$:
$4\\log_4 3=\\log_4 81$
Różnica logarytmów to logarytm ilorazu:
$a=4^{\\log_4\\frac{36}{81}}$
$a=\\frac{36}{81}=\\frac{4}{9}$`,`**Oblicz liczbę b**
Sprowadź wszystkie logarytmy do podstawy $3$:
$\\log_2 9=\\frac{\\log_3 9}{\\log_3 2}=\\frac{2}{\\log_3 2}$
$\\log_5 8=\\frac{\\log_3 8}{\\log_3 5}$
Po pomnożeniu $\\log_3 5$ się skraca:
$b=\\frac{2\\log_3 8}{\\log_3 2}$
Ponieważ $\\log_3 8=3\\log_3 2$:
$b=2\\cdot3=6$`,`**Oblicz iloraz**
W mianowniku jest $2b=12$.
$\\frac{a}{2b}=\\frac{4}{9}:12$
$=\\frac{4}{108}=\\frac{1}{27}$
$=3^{-3}$`],points:[1,1,2],result:"$\\frac{a}{2b}=3^{-3}$",trap:"Zapisanie $16^{\\frac12\\log_4 36}$ jako $36$. Kusi, bo $\\frac12$ z wykładnika wygląda na potrzebną do skrócenia z $16$. Tymczasem $16^{\\frac12}=4$, więc całe $\\frac12\\log_4 36-2\\log_4 3$ musisz pomnożyć przez $2$."},"MMAP-R0-100-2606-n2":{formula:"Liczba wyborów miejsc: $\\binom{n}{k}=\\frac{n!}{k!\\,(n-k)!}$",steps:[`**Wybierz miejsca dla czwórek**
Na pierwszym miejscu stoi $2$, więc zostaje $8$ miejsc.
Czwórki zajmują $3$ z nich, a kolejność czwórek nic nie zmienia:
$\\binom{8}{3}=\\frac{8\\cdot7\\cdot6}{3\\cdot2\\cdot1}=56$`,`**Wybierz miejsca dla ósemek**
Zostało $5$ wolnych miejsc. Ósemki zajmują $2$ z nich:
$\\binom{5}{2}=\\frac{5\\cdot4}{2\\cdot1}=10$`,`**Wstaw różne cyfry nieparzyste**
Zostały $3$ miejsca. Cyfr nieparzystych jest $5$: $1,3,5,7,9$.
Cyfry mają być różne i ich kolejność się liczy.
Na pierwsze wolne miejsce masz $5$ cyfr, na drugie $4$, na trzecie $3$:
$5\\cdot4\\cdot3=60$
Liczba kodów to więc:
$\\binom{8}{3}\\cdot\\binom{5}{2}\\cdot5\\cdot4\\cdot3$`,`**Pomnóż**
Wybory są niezależne od siebie, więc mnożysz:
$56\\cdot10\\cdot60=33\\ 600$`],points:[0,1,2,3],result:"$33\\ 600$ kodów",trap:"Użycie $\\binom{5}{3}$ zamiast $5\\cdot4\\cdot3$ dla cyfr nieparzystych. Kusi, bo przy czwórkach i ósemkach liczył się tylko wybór miejsc. Tu cyfry są różne, więc ich ustawienie w innej kolejności daje inny kod."},"MMAP-R0-100-2606-n3":{formula:"Pochodna ilorazu: $\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}$",steps:[`**Policz pochodną funkcji**
Licznik to $u=ax^2+x$, mianownik $v=x-1$.
Pochodne: $u'=2ax+1$ oraz $v'=1$.
$f'(x)=\\frac{(2ax+1)(x-1)-(ax^2+x)}{(x-1)^2}$
W liczniku po wymnożeniu zostaje:
$f'(x)=\\frac{ax^2-2ax-1}{(x-1)^2}$`,`**Zapisz warunek w punkcie a**
Funkcja nie istnieje dla $x=1$, więc $a\\ne1$.
Podstaw $x=a$ do pochodnej i przyrównaj:
$\\frac{a^3-2a^2-1}{(a-1)^2}=-\\frac{1}{2}a$`,`**Uporządkuj równanie**
Pomnóż przez $2(a-1)^2$:
$2a^3-4a^2-2=-a(a-1)^2$
Po prawej masz:
$-a^3+2a^2-a$
Przenieś wszystko na lewo:
$3a^3-6a^2+a-2=0$`,`**Rozłóż na czynniki**
Pogrupuj wyrazy po dwa:
$3a^2(a-2)+(a-2)=0$
$(a-2)(3a^2+1)=0$
Liczba $3a^2+1$ jest zawsze dodatnia, więc nie daje zera.
Zostaje $a=2$, a ta liczba jest różna od $1$.`],points:[1,2,2,3],result:"$a=2$",trap:"Podstawienie $x=a$ do wzoru funkcji przed policzeniem pochodnej. Kusi, bo liczba $a$ występuje i we wzorze, i jako punkt. Najpierw licz pochodną względem $x$, traktując $a$ jak zwykłą liczbę, a dopiero potem podstawiaj."},"MMAP-R0-100-2606-n4":{formula:"Kwadrat różnicy: $(p-q)^2=p^2-2pq+q^2$",steps:[`**Pomnóż nierówność przez dwa**
Mnożysz przez liczbę dodatnią, więc znak zostaje:
$2xy+2x+2y$
$\\le 2x^2+2y^2+2$`,`**Przenieś wszystko na prawo**
Rozbij $2x^2$ na $x^2+x^2$, a $2$ na $1+1$. Ułóż wyrazy w trójki:
$0\\le (x^2-2xy+y^2)$
$\\quad+(x^2-2x+1)$
$\\quad+(y^2-2y+1)$`,`**Zwiń w kwadraty i zakończ**
Każda trójka to kwadrat różnicy:
$0\\le (x-y)^2$
$\\quad+(x-1)^2+(y-1)^2$
Kwadrat liczby rzeczywistej nie jest ujemny, więc suma trzech kwadratów też nie.
Nierówność jest prawdziwa. Wszystkie przekształcenia były równoważne, więc prawdziwa jest też nierówność z zadania, co należało wykazać.`],points:[0,2,3],result:"Nierówność jest prawdziwa dla wszystkich liczb rzeczywistych $x$ i $y$, co należało wykazać.",trap:"Sprawdzenie nierówności na kilku liczbach i uznanie jej za udowodnioną. Kusi, bo każda próba się zgadza. Dowód musi działać dla wszystkich liczb, więc same przykłady dają $0$ pkt."},"MMAP-R0-100-2606-n5":{formula:"Na czworokącie można opisać okrąg, gdy sumy przeciwległych kątów są równe $180^\\circ$",steps:[`**Zrób rysunek i oznacz punkty**
Narysuj trójkąt $ABC$ z podstawą $AB$ i wysokością $CD$.
Na boku $BC$ zaznacz $L$. Przez $L$ poprowadź prostą prostopadłą do $BC$.
Przecina ona $CD$ w punkcie $K$. Połącz $K$ z $A$ i z $B$, a $D$ z $L$.`,`**Skorzystaj z osi symetrii**
Trójkąt jest równoramienny, więc wysokość $CD$ jest jego osią symetrii.
Punkt $K$ leży na tej osi, a $A$ i $B$ są swoimi odbiciami. Dlatego:
$|\\angle CAK|=|\\angle CBK|$`,`**Znajdź okrąg**
Wysokość daje $|\\angle KDB|=90^\\circ$.
Prosta $KL$ jest prostopadła do $BC$, więc $|\\angle KLB|=90^\\circ$.
Te kąty leżą naprzeciw siebie w czworokącie $DBLK$ i razem mają $180^\\circ$.
Na czworokącie $DBLK$ można więc opisać okrąg.`,`**Porównaj kąty wpisane**
Kąty $KDL$ i $KBL$ są oparte na tym samym łuku $KL$, więc:
$|\\angle KDL|=|\\angle KBL|$
Kąt $KBL$ to ten sam kąt co $CBK$, bo $L$ leży na boku $BC$. Stąd:
$|\\angle CAK|=|\\angle KDL|$`],points:[0,1,2,3],result:"$|\\angle CAK|=|\\angle KDL|$, co należało wykazać.",trap:"Napisanie, że na $DBLK$ da się opisać okrąg, bez podania dwóch kątów prostych. Kusi, bo na rysunku to widać. CKE daje punkt za okrąg tylko wtedy, gdy zapiszesz uzasadnienie."},"MMAP-R0-100-2606-n6":{formula:"Wzór Bayesa: $P(A_1|B)=\\frac{P(A_1)\\cdot P(B|A_1)}{P(B)}$",steps:[`**Opisz zdarzenia i piekarnie**
$A_1,A_2,A_3$: bochenek pochodzi z piekarni nr $1$, $2$ lub $3$.
$B$: bochenek jest razowy.
Stosunek $2:3:4$ to razem $9$ części:
$P(A_1)=\\frac{2}{9}$
$P(A_2)=\\frac{3}{9}$
$P(A_3)=\\frac{4}{9}$`,`**Zapisz udział razowych**
To prawdopodobieństwa razowego chleba, gdy znasz piekarnię:
$P(B|A_1)=\\frac{10}{100}$
$P(B|A_2)=\\frac{12}{100}$
$P(B|A_3)=\\frac{15}{100}$`,`**Oblicz szansę na razowy**
Ze wzoru na prawdopodobieństwo całkowite mnożysz udział piekarni przez udział razowych i dodajesz:
$P(B)=\\frac{2}{9}\\cdot\\frac{10}{100}$
$\\quad+\\frac{3}{9}\\cdot\\frac{12}{100}$
$\\quad+\\frac{4}{9}\\cdot\\frac{15}{100}$
$P(B)=\\frac{20+36+60}{900}$
$P(B)=\\frac{116}{900}$`,`**Użyj wzoru Bayesa**
Wiesz już, że chleb jest razowy. Pytasz, jaka część razowych jest z pierwszej piekarni:
$P(A_1|B)=\\frac{20}{900}:\\frac{116}{900}$
$=\\frac{20}{116}=\\frac{5}{29}$`],points:[1,2,3,4],result:"$P(A_1|B)=\\frac{5}{29}$",trap:"Podanie $\\frac{10}{100}$ jako odpowiedzi. Kusi, bo to liczba o pierwszej piekarni z treści zadania. To jednak udział razowych w tej piekarni, a pytanie jest odwrotne: z której piekarni pochodzi chleb, który już jest razowy."},"MMAP-R0-100-2606-n7":{formula:"Suma ciągu geometrycznego: $S=\\frac{a_1}{1-q}$ dla $|q|<1$",steps:[`**Wykorzystaj sumę ciągu**
$q$ to iloraz ciągu. Suma wszystkich wyrazów istnieje, więc $|q|<1$.
$\\frac{a_1}{1-q}=14$
$a_1=14(1-q)$`,`**Zapisz sumę sześcianów**
Sześciany wyrazów też tworzą ciąg geometryczny. Ma pierwszy wyraz $a_1^3$ i iloraz $q^3$.
$\\frac{a_1^3}{1-q^3}=392$
Podstaw $a_1$:
$\\frac{14^3(1-q)^3}{1-q^3}=392$`,`**Rozwiąż równanie**
$14^3=2744$, a $2744:392=7$. Po podzieleniu przez $392$:
$\\frac{7(1-q)^3}{1-q^3}=1$
Wzór: $1-q^3=(1-q)(1+q+q^2)$.
Skróć $1-q$ i pomnóż:
$7(1-q)^2=1+q+q^2$
$6q^2-15q+6=0$
$\\Delta=225-144=81$
$q=\\frac{15-9}{12}=\\frac{1}{2}$ lub $q=\\frac{15+9}{12}=2$
Warunek $|q|<1$ spełnia tylko $q=\\frac{1}{2}$.`,`**Zapisz wzór ogólny**
$a_1=14\\left(1-\\frac{1}{2}\\right)=7$
Wzór na wyraz ciągu geometrycznego:
$a_n=a_1q^{n-1}$
$a_n=7\\cdot\\left(\\frac{1}{2}\\right)^{n-1}$`],points:[1,2,3,4],result:"$a_n=7\\cdot\\left(\\frac{1}{2}\\right)^{n-1}$",trap:"Zostawienie $q=2$ jako drugiego rozwiązania. Kusi, bo ta liczba spełnia równanie. Suma nieskończonego ciągu istnieje tylko dla $|q|<1$, więc $q=2$ musisz odrzucić."},"MMAP-R0-100-2606-n8":{formula:"Ciąg geometryczny: $b^2=ac$. Ciąg arytmetyczny: $y=x+r$",steps:[`**Opisz wyrazy przez r**
$r$ to różnica ciągu arytmetycznego $(x,y,z-4)$. Wtedy:
$y=x+r$
$z-4=x+2r$
czyli $z=x+2r+4$.`,`**Użyj pierwszego ciągu geometrycznego**
Dla $(x,y,z)$ kwadrat środkowego wyrazu to iloczyn skrajnych:
$(x+r)^2=x(x+2r+4)$
Po wymnożeniu $x^2$ i $2xr$ się skracają:
$r^2=4x$`,`**Użyj drugiego ciągu geometrycznego**
Po zmniejszeniu o $1$ drugiego i trzeciego wyrazu ciągu arytmetycznego masz:
$(x,\\ x+r-1,\\ x+2r-1)$
Zatem:
$(x+r-1)^2=x(x+2r-1)$
Po wymnożeniu i skróceniu:
$x=r^2-2r+1$
czyli $x=(r-1)^2$.`,`**Oblicz r i wyrazy**
Wstaw $x$ do $r^2=4x$:
$r^2=4(r-1)^2$
$r=2(r-1)$ lub $r=-2(r-1)$
$r=2$ lub $r=\\frac{2}{3}$
Dla $r=2$: $x=1$, $y=3$, $z=9$.
Dla $r=\\frac{2}{3}$:
$x=\\frac{1}{9}$, $y=\\frac{7}{9}$, $z=\\frac{49}{9}$`],points:[0,0,1,4],result:"$(x,y,z)=(1,3,9)$ lub $(x,y,z)=\\left(\\frac{1}{9},\\frac{7}{9},\\frac{49}{9}\\right)$",trap:"Wyciągnięcie pierwiastka z $r^2=4(r-1)^2$ tylko ze znakiem plus. Kusi, bo wtedy od razu wychodzi ładna trójka $1,3,9$. Gubisz drugie rozwiązanie, a CKE wymaga obu."},"MMAP-R0-100-2606-n9":{formula:"Kąt wpisany oparty na średnicy jest prosty",steps:[`**Znajdź drugi trójkąt prostokątny**
Kąt przy $B$ jest prosty, więc przekątna $AC$ jest średnicą okręgu.
Kąt przy $D$ też opiera się na tej średnicy, więc jest prosty.
Pole $ABC$:
$\\frac{1}{2}\\cdot4\\cdot7=14$
Pole $ACD$:
$18-14=4$`,`**Ułóż układ równań**
$c=|CD|$ i $d=|AD|$ to przyprostokątne trójkąta $ACD$.
Z pola:
$\\frac{1}{2}cd=4$, czyli $cd=8$
Z twierdzenia Pitagorasa w obu trójkątach:
$c^2+d^2=4^2+7^2=65$`,`**Oblicz sumę boków**
Do obwodu wystarczy suma $c+d$. Wzór:
$(c+d)^2=c^2+d^2+2cd$
$=65+16=81$
Długości są dodatnie, więc $c+d=9$.`,`**Dodaj wszystkie boki**
Obwód to $|AB|+|BC|+c+d$:
$4+7+9=20$
Boki $CD$ i $AD$ to $1$ i $8$ lub $8$ i $1$. Obwód w obu przypadkach jest taki sam.`],points:[1,2,3,4],result:"Obwód jest równy $20$.",trap:"Uznanie, że trójkąt $ACD$ jest równoramienny albo że czworokąt jest prostokątem. Kusi, bo na szybkim rysunku tak wygląda. Z treści wynika tylko kąt prosty przy $B$, a z niego kąt prosty przy $D$."},"MMAP-R0-100-2606-n10":{formula:"Sinus podwojonego kąta: $\\sin2x=2\\sin x\\cos x$",steps:[`**Zastosuj wzór na sin 2x**
$\\sin x+2\\sin x\\cos x-\\cos x=\\frac{1}{2}$
Przenieś wszystko na lewą stronę:
$\\sin x+2\\sin x\\cos x$
$\\quad-\\cos x-\\frac{1}{2}=0$`,`**Rozłóż na iloczyn**
Z dwóch pierwszych wyrazów wyłącz $\\sin x$:
$\\sin x\\,(1+2\\cos x)$
Z dwóch ostatnich wyłącz $-\\frac{1}{2}$:
$-\\frac{1}{2}(2\\cos x+1)$
Wspólny nawias daje:
$\\left(\\sin x-\\frac{1}{2}\\right)(2\\cos x+1)=0$
Stąd $\\sin x=\\frac{1}{2}$ lub $\\cos x=-\\frac{1}{2}$.`,`**Rozwiąż równanie z sinusem**
Poniżej $k$ to dowolna liczba całkowita.
$\\sin x=\\frac{1}{2}$ daje:
$x=\\frac{\\pi}{6}+2k\\pi$
lub
$x=\\frac{5\\pi}{6}+2k\\pi$`,`**Rozwiąż równanie z cosinusem**
$\\cos x=-\\frac{1}{2}$ daje:
$x=\\frac{2\\pi}{3}+2k\\pi$
lub
$x=-\\frac{2\\pi}{3}+2k\\pi$`],points:[1,2,3,4],result:`$x=\\frac{\\pi}{6}+2k\\pi$, $x=\\frac{5\\pi}{6}+2k\\pi$,
$x=\\frac{2\\pi}{3}+2k\\pi$, $x=-\\frac{2\\pi}{3}+2k\\pi$,
gdzie $k\\in\\mathbb{Z}$`,trap:"Podzielenie równania przez $2\\cos x+1$. Kusi, bo ten nawias pojawia się dwa razy. Wtedy giną wszystkie rozwiązania z $\\cos x=-\\frac{1}{2}$, więc zamiast dzielić, wyłącz go przed nawias."},"MMAP-R0-100-2606-n11":{formula:"Wzory Viète'a: $x_1+x_2=-\\frac{b}{a}$, $x_1x_2=\\frac{c}{a}$",steps:[`**Sprawdź, kiedy są dwa rozwiązania**
Dwa różne rozwiązania są, gdy $\\Delta>0$:
$\\Delta=m^2-4m$
$m(m-4)>0$
Parabola ma ramiona w górę i zera $0$ oraz $4$, więc:
$m\\in(-\\infty,0)\\cup(4,+\\infty)$`,`**Przekształć lewą stronę**
Oznacz $s=x_1+x_2$ oraz $p=x_1x_2$.
$x_1^4+x_2^4$
$=(x_1^2+x_2^2)^2-2p^2$
$=(s^2-2p)^2-2p^2$
Drugi składnik to $4x_1^3x_2^3=4p^3$.`,`**Wstaw wzory Viète'a**
Tu $s=-m$ oraz $p=m$:
$(m^2-2m)^2-2m^2+4m^3\\ge3$
Po rozwinięciu wyrazy z $m^3$ się skracają:
$m^4+2m^2-3\\ge0$`,`**Rozwiąż nierówność**
Rozłóż na czynniki:
$(m^2-1)(m^2+3)\\ge0$
Liczba $m^2+3$ jest dodatnia, więc:
$m^2-1\\ge0$
$m\\in(-\\infty,-1]\\cup[1,+\\infty)$`,`**Weź część wspólną**
Muszą zachodzić oba warunki naraz: $\\Delta>0$ i nierówność.
Po lewej stronie osi zostaje $m\\le-1$. Po prawej nierówność daje $m\\ge1$, ale $\\Delta>0$ dopiero $m>4$.
$m\\in(-\\infty,-1]\\cup(4,+\\infty)$`],points:[1,2,3,4,5],result:"$m\\in(-\\infty,-1]\\cup(4,+\\infty)$",trap:"Użycie $\\Delta\\ge0$ zamiast $\\Delta>0$. Kusi, bo wtedy też są rozwiązania rzeczywiste. Zadanie wymaga dwóch różnych, a za warunek $\\Delta\\ge0$ CKE nie daje punktu za ten etap."},"MMAP-R0-100-2606-n12":{formula:"Objętość ostrosłupa: $V=\\frac{1}{3}P_p H$",steps:[`**Narysuj przekrój pomocniczy**
$a$ to krawędź podstawy, $H$ to wysokość ostrosłupa.
Punkty: $P$ to środek $KL$, $Q$ to środek $CD$, $R$ to środek $MN$.
Spójrz na trójkąt $SPQ$. $P$ jest środkiem podstawy, więc kąt przy $P$ jest prosty i $PQ=\\frac{a}{2}$.
Płaszczyzna $\\gamma$ jest prostopadła do ściany $CDS$, więc $PR\\perp SQ$, a kąt $RPQ$ ma $30^\\circ$.`,`**Zapisz wysokość przez a**
W trójkącie prostokątnym $PRQ$ kąt przy $Q$ ma:
$90^\\circ-30^\\circ=60^\\circ$
W trójkącie $SPQ$:
$H=PQ\\cdot\\operatorname{tg}60^\\circ$
$H=\\frac{a\\sqrt{3}}{2}$`,`**Oblicz krawędź podstawy**
$\\frac{1}{3}\\cdot a^2\\cdot\\frac{a\\sqrt{3}}{2}=36\\sqrt{3}$
$\\frac{a^3}{6}=36$
$a^3=216$
$a=6$`,`**Oblicz wysokość trapezu**
Wysokość trapezu to $PR$, a $PQ=3$:
$PR=PQ\\cdot\\cos30^\\circ$
$PR=\\frac{3\\sqrt{3}}{2}$`,`**Oblicz krótszą podstawę**
$SQ=\\frac{PQ}{\\cos60^\\circ}=6$
$RQ=PQ\\cdot\\sin30^\\circ=\\frac{3}{2}$
$SR=6-\\frac{3}{2}=\\frac{9}{2}$
Trójkąty $SMN$ i $SCD$ są podobne:
$\\frac{MN}{CD}=\\frac{SR}{SQ}=\\frac{3}{4}$
$MN=\\frac{3}{4}\\cdot6=\\frac{9}{2}$`,`**Oblicz pole trapezu**
Dłuższa podstawa to $KL=a=6$.
$P=\\frac{KL+MN}{2}\\cdot PR$
$P=\\frac{6+\\frac{9}{2}}{2}\\cdot\\frac{3\\sqrt{3}}{2}$
$=\\frac{21}{4}\\cdot\\frac{3\\sqrt{3}}{2}$
$=\\frac{63\\sqrt{3}}{8}$`],points:[0,1,2,3,4,5],result:"$P_{KLMN}=\\frac{63\\sqrt{3}}{8}$",trap:"Uznanie, że kąt $30^\\circ$ to kąt między ścianą boczną a podstawą. Kusi, bo to częsty kąt w zadaniach o ostrosłupach. Tu $30^\\circ$ tworzy z podstawą płaszczyzna przekroju, a ściana boczna jest do niej prostopadła i ma nachylenie $60^\\circ$."},"MMAP-R0-100-2606-n13-1":{formula:"Prosta o współczynniku $a$ przez punkt: $y=a(x-x_0)+y_0$",steps:[`**Zapisz równanie prostej AB**
Prosta przechodzi przez $K=(1,2)$:
$y=a(x-1)+2$
czyli $y=ax+2-a$.`,`**Wyznacz punkty A i B**
$B$ leży na osi $Oy$, więc $x=0$:
$y_B=2-a$
$A$ leży na osi $Ox$, więc $y=0$:
$0=ax+2-a$
$x_A=\\frac{a-2}{a}$
Oba punkty leżą na dodatnich półosiach, dlatego $x_A>0$ i $y_B>0$. Stąd $a<0$.`,`**Oblicz pole**
Przyprostokątne to $x_A$ i $y_B$:
$P=\\frac{1}{2}\\cdot\\frac{a-2}{a}\\cdot(2-a)$
$P=\\frac{(a-2)(2-a)}{2a}$
W liczniku:
$(a-2)(2-a)=-a^2+4a-4$
$P(a)=\\frac{-a^2+4a-4}{2a}$
co należało wykazać.`],points:[0,1,2],result:"$P(a)=\\frac{-a^2+4a-4}{2a}$, co należało wykazać.",trap:"Przyjęcie punktu $A$ z konkretnymi liczbami, na przykład dla $a=-2$, i sprawdzenie, że wzór pasuje. Kusi, bo wychodzi zgodnie. Wzór masz wykazać dla każdego $a<0$, więc musisz liczyć na literach."},"MMAP-R0-100-2606-n13-2":{formula:"Pochodna ilorazu: $\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}$",steps:[`**Policz pochodną pola**
Licznik $u=-a^2+4a-4$, mianownik $v=2a$.
$u'=-2a+4$, $v'=2$
Licznik pochodnej:
$(-2a+4)\\cdot2a$
$-2(-a^2+4a-4)$
$=-2a^2+8$
Po skróceniu przez $2$:
$P'(a)=\\frac{4-a^2}{2a^2}$`,`**Znajdź miejsce zerowe**
Pochodna jest równa zero, gdy:
$4-a^2=0$
$a=-2$ lub $a=2$
Z treści $a<0$, więc zostaje $a=-2$.`,`**Zbadaj znak pochodnej**
Mianownik jest dodatni, więc znak daje $4-a^2$.
Dla $a<-2$ pochodna jest ujemna, funkcja maleje.
Dla $-2<a<0$ pochodna jest dodatnia, funkcja rośnie.
Dlatego dla $a=-2$ pole jest najmniejsze.`,`**Zapisz równanie prostej**
Z zadania $13.1$: $y=ax+2-a$.
Dla $a=-2$:
$y=-2x+4$`],points:[1,2,3,4],result:"$y=-2x+4$",trap:"Zakończenie na $a=-2$ bez sprawdzenia znaku pochodnej. Kusi, bo miejsce zerowe jest jedno. Bez uzasadnienia, że to minimum, CKE daje najwyżej $2$ pkt z $4$."},"MMAP-R0-100-2506-n1":{formula:"Schemat Bernoulliego: $P(k)=\\binom{n}{k}p^k q^{n-k}$",steps:[`**Określ sukces i porażkę**
Sukcesem nazwij uszkodzenie pralki.
$p=0{,}02$
Porażka to brak uszkodzenia:
$q=1-0{,}02=0{,}98$
Prób jest $n=10$.`,`**Dodaj dwa przypadki**
Co najwyżej jedna to zero albo jedna uszkodzona pralka:
$P(A)=P(0)+P(1)$
$P(0)=0{,}98^{10}$
$P(1)=10\\cdot0{,}02\\cdot0{,}98^{9}$`,`**Policz i zaokrąglij**
Wyłącz $0{,}98^{9}$ przed nawias:
$P(A)=0{,}98^{9}\\cdot(0{,}98+0{,}2)$
$=0{,}98^{9}\\cdot1{,}18$
$\\approx0{,}8337\\cdot1{,}18$
$\\approx0{,}984$`],points:[1,2,3],result:"$P(A)\\approx0{,}984$",trap:"Policzenie tylko przypadku z jedną uszkodzoną pralką. Kusi, bo w treści pada słowo jedna. Co najwyżej jedna obejmuje też sytuację, w której żadna się nie uszkodzi."},"MMAP-R0-100-2506-n2":{formula:"Zamiana podstawy: $\\log_a b=\\frac{\\log_c b}{\\log_c a}$",steps:[`**Zmień podstawę na dwa**
Liczba $a$ ma podstawę $2$, więc do niej sprowadź wszystko:
$\\log_7 54=\\frac{\\log_2 54}{\\log_2 7}$`,`**Wyraź liczby przez a i b**
Mianownik:
$a=\\log_2(2\\cdot7)=1+\\log_2 7$
$\\log_2 7=a-1$
Ponieważ $\\sqrt2=2^{\\frac12}$:
$b=\\log_{\\sqrt2}27=2\\log_2 27$
$\\log_2 27=\\frac{b}{2}$`,`**Złóż ułamek**
$\\log_2 54=\\log_2 27+\\log_2 2$
$=\\frac{b}{2}+1=\\frac{b+2}{2}$
Stąd:
$\\log_7 54=\\frac{b+2}{2}:(a-1)$
$=\\frac{b+2}{2a-2}$
co należało wykazać.`],points:[1,2,3],result:"$\\log_7 54=\\frac{b+2}{2a-2}$, co należało wykazać.",trap:"Zapisanie $b=\\frac{1}{2}\\log_2 27$. Kusi, bo w podstawie jest pierwiastek, czyli potęga $\\frac12$. Wykładnik z podstawy wychodzi przed logarytm jako odwrotność, więc $b=2\\log_2 27$."},"MMAP-R0-100-2506-n3":{formula:"Liczba wyborów miejsc: $\\binom{n}{k}=\\frac{n!}{k!\\,(n-k)!}$",steps:[`**Policz liczby z iloczynem 0**
Parzyste iloczyny mniejsze od $5$ to $0$, $2$ i $4$.
Iloczyn $0$ daje liczba, która ma co najmniej jedno zero.
Wszystkich liczb sześciocyfrowych jest $9\\cdot10^5=900\\ 000$.
Liczb bez zera jest $9^6=531\\ 441$.
Liczb z zerem jest więc:
$900\\ 000-531\\ 441=368\\ 559$`,`**Policz liczby z iloczynem 2**
Potrzebna jest jedna dwójka i pięć jedynek.
Dwójka może stać na jednym z $6$ miejsc, więc takich liczb jest $6$.`,`**Policz liczby z iloczynem 4**
Są dwie możliwości.
Jedna czwórka i pięć jedynek: $6$ liczb.
Dwie dwójki i cztery jedynki:
$\\binom{6}{2}=15$
Razem:
$6+15=21$`,`**Dodaj wyniki**
Te przypadki się nie powtarzają, więc dodajesz:
$368\\ 559+6+21=368\\ 586$`],points:[1,1,2,3],result:"$368\\ 586$ liczb",trap:"Zapomnienie o zerze jako parzystym iloczynie. Kusi, bo od razu myślisz o dwójkach i czwórkach. Liczby z zerem to prawie cały wynik."},"MMAP-R0-100-2506-n4":{formula:"Stosunek pól trójkątów podobnych to kwadrat skali: $k^2$",steps:[`**Pokaż podobieństwo trójkątów**
Kąty przy $M$ i $L$ są proste, więc $MN\\parallel KL$.
Także $CD\\parallel AB$. Dlatego:
$|\\angle DMN|=|\\angle BKL|$
Kąty przy $D$ i $B$ są proste. Trójkąty $MDN$ i $KBL$ są więc podobne, a bokowi $DN$ odpowiada bok $BL$.`,`**Wyraź LB przez DM**
$a=|AD|$, $x=|DM|$. Wtedy $|AB|=2a$.
$ML\\parallel BD$, więc trójkąt $MCL$ jest podobny do $DCB$:
$|CL|=\\frac{1}{2}|CM|$
$|CL|=\\frac{2a-x}{2}=a-\\frac{x}{2}$
$|LB|=a-|CL|=\\frac{x}{2}$`,`**Znajdź DN i skalę**
$MN\\perp ML$, więc także $MN\\perp BD$.
Stąd $|\\angle DNM|=|\\angle CDB|$, bo oba dopełniają kąt $ADB$ do $90^\\circ$.
Trójkąt $MDN$ jest więc podobny do $BCD$:
$|DN|=2|DM|=2x$
Skala podobieństwa:
$k=\\frac{|DN|}{|BL|}=2x:\\frac{x}{2}=4$
Stosunek pól to $k^2=16$, co należało wykazać.`],points:[1,2,3],result:"$\\frac{P_{MDN}}{P_{KBL}}=16$, co należało wykazać.",trap:"Napisanie, że stosunek pól to $4$, bo taka jest skala. Kusi, bo czwórka wychodzi na końcu rachunku. Pola rosną z kwadratem skali, więc trzeba podnieść ją do kwadratu."},"MMAP-R0-100-2506-n5":{formula:"Wzory Viète'a: $x_1+x_2=-\\frac{b}{a}$, $x_1x_2=\\frac{c}{a}$",steps:[`**Sprawdź dwa rozwiązania**
$\\Delta=4m^2-4(2m-1)$
$=4(m-1)^2$
Musi być $\\Delta>0$, więc $m\\ne1$.`,`**Użyj wzorów Viète'a**
Suma kwadratów:
$x_1^2+x_2^2$
$=(x_1+x_2)^2-2x_1x_2$
Tu:
$x_1+x_2=-2m$
$x_1x_2=2m-1$`,`**Zapisz równanie z m**
$m\\,(4m^2-4m+2)$
$=3m(2m-1)+2$
Po przeniesieniu na lewo:
$4m^3-10m^2+5m-2=0$`,`**Rozwiąż równanie**
Liczba $2$ zeruje lewą stronę, więc wyłącz $m-2$:
$(m-2)(4m^2-2m+1)=0$
Dla drugiego nawiasu $\\Delta=4-16<0$, więc nie ma on zer.
Zostaje $m=2$. Spełnia warunek $m\\ne1$.`],points:[1,2,3,4],result:"$m=2$",trap:"Zapisanie $x_1^2+x_2^2=(x_1+x_2)^2$. Kusi, bo wygląda jak zwykły kwadrat sumy. Brakuje $-2x_1x_2$, a za takie rozwiązanie CKE daje najwyżej $2$ pkt."},"MMAP-R0-100-2506-n6":{formula:`Suma cosinusów:
$\\cos\\alpha+\\cos\\beta$
$=2\\cos\\frac{\\alpha+\\beta}{2}\\cos\\frac{\\alpha-\\beta}{2}$`,steps:[`**Zamień sumę na iloczyn**
Do $\\cos4x+\\cos2x$ użyj wzoru:
$\\cos4x+\\cos2x=2\\cos3x\\cos x$
Równanie to teraz:
$2\\cos3x\\cos x+2\\cos^2 3x=0$
$2\\cos3x\\,(\\cos x+\\cos3x)=0$`,`**Zamień drugą sumę**
Ten sam wzór:
$\\cos3x+\\cos x=2\\cos2x\\cos x$
Zostaje:
$4\\cos3x\\cos2x\\cos x=0$
Stąd $\\cos3x=0$ lub $\\cos2x=0$ lub $\\cos x=0$.`,`**Rozwiąż cos 3x = 0**
$3x=\\frac{\\pi}{2}+k\\pi$
$x=\\frac{\\pi}{6}+\\frac{k\\pi}{3}$
W przedziale $[0,\\pi]$:
$\\frac{\\pi}{6},\\ \\frac{\\pi}{2},\\ \\frac{5\\pi}{6}$`,`**Rozwiąż pozostałe równania**
$\\cos2x=0$ daje w przedziale:
$x=\\frac{\\pi}{4}$ lub $x=\\frac{3\\pi}{4}$
$\\cos x=0$ daje $x=\\frac{\\pi}{2}$, a tę liczbę już masz.`],points:[1,2,3,4],result:"$x\\in\\left\\{\\frac{\\pi}{6},\\frac{\\pi}{4},\\frac{\\pi}{2},\\frac{3\\pi}{4},\\frac{5\\pi}{6}\\right\\}$",trap:"Podzielenie równania przez $\\cos3x$. Kusi, bo ten czynnik jest w obu składnikach sumy. Wtedy gubisz wszystkie rozwiązania równania $\\cos3x=0$."},"MMAP-R0-100-2506-n7":{formula:"Twierdzenie cosinusów: $c^2=a^2+b^2-2ab\\cos\\gamma$",steps:[`**Zapisz przekątną z trójkąta ABD**
$d=|BD|$ i $\\alpha=|\\angle BAD|$.
$d^2=3^2+8^2-2\\cdot3\\cdot8\\cos\\alpha$
$d^2=73-48\\cos\\alpha$
W czworokącie wpisanym w okrąg przeciwległe kąty dają razem $180^\\circ$, więc kąt przy $C$ to:
$180^\\circ-\\alpha$`,`**Zapisz ją z trójkąta BCD**
$\\cos(180^\\circ-\\alpha)=-\\cos\\alpha$, więc:
$d^2=3^2+5^2+2\\cdot3\\cdot5\\cos\\alpha$
$d^2=34+30\\cos\\alpha$`,`**Oblicz kąt i przekątną**
Porównaj oba wzory:
$73-48\\cos\\alpha=34+30\\cos\\alpha$
$\\cos\\alpha=\\frac{39}{78}=\\frac{1}{2}$
Stąd $\\alpha=60^\\circ$.
$d^2=73-24=49$
$d=7$`,`**Oblicz promień**
Okrąg opisany na czworokącie jest też opisany na trójkącie $ABD$.
Twierdzenie sinusów:
$\\frac{d}{\\sin\\alpha}=2R$
$R=\\frac{7}{2\\sin60^\\circ}$
$R=\\frac{7}{\\sqrt{3}}=\\frac{7\\sqrt{3}}{3}$`],points:[1,2,3,4],result:"$R=\\frac{7\\sqrt{3}}{3}$",trap:"Przyjęcie, że najdłuższy bok $DA=8$ jest średnicą, więc $R=4$. Kusi, bo czworokąt wygląda wtedy jak połowa koła. Nic w treści nie mówi, że któryś kąt jest prosty, więc promień trzeba policzyć."},"MMAP-R0-100-2506-n8":{formula:"Styczna w punkcie $x_0$ ma współczynnik kierunkowy $f'(x_0)$",steps:[`**Oblicz nachylenie stycznej**
$-2$ jest miejscem zerowym, więc $A=(-2,0)$.
Styczna przechodzi przez $A$ i $P=(1,9)$:
$\\frac{9-0}{1-(-2)}=3$
Dlatego $f'(-2)=3$.`,`**Wyraź b i c przez a**
$f'(x)=3x^2+2ax+b$
$f'(-2)=12-4a+b=3$
$b=4a-9$
Warunek $f(-2)=0$:
$-8+4a-2b+c=0$
$c=4a-10$`,`**Wykorzystaj punkt P**
Punkt $P$ leży na wykresie, więc $f(1)=9$:
$1+a+b+c=9$
$1+a+(4a-9)$
$\\quad+(4a-10)=9$`,`**Oblicz współczynniki**
$9a-18=9$
$a=3$
$b=4\\cdot3-9=3$
$c=4\\cdot3-10=2$`],points:[1,2,3,4],result:"$f(x)=x^3+3x^2+3x+2$",trap:"Uznanie, że punkt $P$ jest punktem styczności. Kusi, bo ma obie współrzędne podane. Styczna dotyka wykresu w $A$, a w $P$ go tylko przecina, więc pochodną liczysz dla $-2$."},"MMAP-R0-100-2506-n9":{formula:"Ciąg arytmetyczny: $a_n=a_m+(n-m)r$",steps:[`**Zapisz wyrazy przez r**
$r$ to różnica ciągu $(a_n)$. Licz od $a_6=15$:
$a_3=15-3r$
$a_8=15+2r$
$a_{15}=15+9r$`,`**Ułóż równanie**
$a_{15}=a_3\\cdot(a_8-6)$
$15+9r=(15-3r)(9+2r)$
Po wymnożeniu i przeniesieniu:
$6r^2+6r-120=0$
$r^2+r-20=0$`,`**Wybierz właściwe r**
$\\Delta=1+80=81$
$r=\\frac{-1-9}{2}=-5$ lub $r=\\frac{-1+9}{2}=4$
Ciąg jest rosnący, więc $r=4$.`,`**Wyznacz ciąg geometryczny**
$b_1=a_{11}=15+5\\cdot4=35$
$b_2=a_6=15$
Iloraz:
$q=\\frac{15}{35}=\\frac{3}{7}$`,`**Oblicz sumę wszystkich wyrazów**
$|q|<1$, więc suma istnieje:
$S=\\frac{b_1}{1-q}$
$S=35:\\frac{4}{7}$
$S=\\frac{245}{4}$`],points:[0,2,3,4,5],result:"$S=\\frac{245}{4}$",trap:"Policzenie $a_{11}$ jako $a_6+11r$. Kusi, bo w numerze widać $11$. Od szóstego do jedenastego wyrazu jest tylko $5$ różnic."},"MMAP-R0-100-2506-n10":{formula:"Trójkąt równoboczny o boku $a$: $P=\\frac{a^2\\sqrt{3}}{4}$",steps:[`**Znajdź wysokość ściany bocznej**
Przyjmij $|CE|=3x$ i $|DE|=11x$, gdzie $x>0$.
Wtedy $|CD|=14x$, a $|BD|=14x$, bo krawędzie boczne są równe.
Płaszczyzna jest prostopadła do $CD$, więc $BE\\perp CD$.
Z Pitagorasa w trójkącie $BED$:
$BE^2=196x^2-121x^2=75x^2$
$BE=5\\sqrt{3}\\,x$`,`**Oblicz krawędź podstawy**
Z Pitagorasa w trójkącie $BEC$:
$BC^2=(3x)^2+75x^2=84x^2$`,`**Oblicz pole podstawy**
Podstawa to trójkąt równoboczny:
$P_p=\\frac{84x^2\\sqrt{3}}{4}$
$P_p=21\\sqrt{3}\\,x^2$`,`**Oblicz pole boczne**
Ściana $BCD$ ma podstawę $CD$ i wysokość $BE$:
$P=\\frac{1}{2}\\cdot14x\\cdot5\\sqrt{3}\\,x$
$P=35\\sqrt{3}\\,x^2$
Są $3$ takie ściany:
$P_b=105\\sqrt{3}\\,x^2$`,`**Podziel pola**
Pole całkowite to suma:
$P_c=21\\sqrt{3}x^2+105\\sqrt{3}x^2$
$P_c=126\\sqrt{3}\\,x^2$
$\\frac{P_c}{P_p}=\\frac{126}{21}=6$`],points:[1,2,3,4,5],result:"$\\frac{P_c}{P_p}=6$",trap:"Podzielenie przez pole podstawy samego pola bocznego i podanie $5$. Kusi, bo pole boczne liczysz na końcu. Pole całkowite obejmuje też podstawę."},"MMAP-R0-100-2506-n11":{formula:"Odległość punktu od prostej: $d=\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$",steps:[`**Znajdź wierzchołki B i C**
$M$ to środek obu przekątnych, $AC$ i $BD$.
$B=(2x_M-x_D,\\ 2y_M-y_D)$
$B=(4,-7)$
$C=(2x_M-x_A,\\ 2y_M-y_A)$
$C=(-1,3)$`,`**Zapisz proste AB i BC**
Przez $A=(-8,-1)$ i $B$ przechodzi:
$y=-\\frac{1}{2}x-5$
czyli $x+2y+10=0$.
Przez $B$ i $C$ przechodzi:
$y=-2x+1$
czyli $2x+y-1=0$.`,`**Zapisz warunek styczności**
$S=(p,q)$ to środek okręgu. Obie proste są styczne, więc $S$ jest od nich tak samo daleko. Mianowniki to $\\sqrt5$ w obu wzorach, więc:
$|p+2q+10|=|2p+q-1|$`,`**Wybierz dwusieczną**
Okrąg nie przecina stycznych, więc $S$ leży po tej samej stronie każdej prostej co punkt $(0,0)$.
Dla $(0,0)$ pierwsze wyrażenie jest dodatnie ($10$), a drugie ujemne ($-1$). Zatem:
$p+2q+10=-(2p+q-1)$
$q=-p-3$`,`**Ułóż równanie z p**
Promień to odległość od $AB$ i od punktu $(0,0)$:
$\\frac{(4-p)^2}{5}=p^2+(-p-3)^2$
Po pomnożeniu przez $5$ i uporządkowaniu:
$9p^2+38p+29=0$`,`**Wybierz środek i zapisz okrąg**
$\\Delta=1444-1044=400$
$p=\\frac{-38+20}{18}=-1$ lub $p=\\frac{-38-20}{18}=-\\frac{29}{9}$
Dla $p=-1$: $q=-2$.
Dla $p=-\\frac{29}{9}$: $q=\\frac{2}{9}>0$, więc odpada.
$r^2=\\frac{(4+1)^2}{5}=5$`],points:[1,2,3,4,5,6],result:"$(x+1)^2+(y+2)^2=5$",trap:"Zostawienie obu rozwiązań równania kwadratowego. Kusi, bo oba okręgi są styczne do prostych i przechodzą przez $(0,0)$. Warunek z treści o ujemnej drugiej współrzędnej środka zostawia tylko jeden."},"MMAP-R0-100-2506-n12-1":{formula:"Objętość graniastosłupa: $V=P_p\\cdot H$",steps:[`**Zapisz pole całkowite**
$a$ to krawędź podstawy, $H$ to wysokość.
Są dwie podstawy (trójkąty równoboczne) i trzy prostokąty:
$2\\cdot\\frac{a^2\\sqrt{3}}{4}+3aH=24\\sqrt{3}$`,`**Wyznacz wysokość**
$\\frac{a^2\\sqrt{3}}{2}+3aH=24\\sqrt{3}$
Pomnóż przez $2$:
$a^2\\sqrt{3}+6aH=48\\sqrt{3}$
$H=\\frac{\\sqrt{3}\\,(48-a^2)}{6a}$`,`**Oblicz objętość**
$V=\\frac{a^2\\sqrt{3}}{4}\\cdot H$
$V=\\frac{a^2\\sqrt{3}}{4}\\cdot\\frac{\\sqrt{3}\\,(48-a^2)}{6a}$
Ponieważ $\\sqrt3\\cdot\\sqrt3=3$:
$V=\\frac{a\\,(48-a^2)}{8}$
$V(a)=6a-\\frac{1}{8}a^3$
co należało wykazać.`],points:[0,1,2],result:"$V(a)=6a-\\frac{1}{8}a^3$, co należało wykazać.",trap:"Liczenie tylko jednej podstawy w polu całkowitym. Kusi, bo do objętości potrzebna jest jedna. Graniastosłup ma dwie podstawy, a z jedną wzór nie wyjdzie."},"MMAP-R0-100-2506-n12-2":{formula:"Pochodna potęgi: $(x^n)'=nx^{n-1}$",steps:[`**Policz pochodną objętości**
$V(a)=6a-\\frac{1}{8}a^3$
$V'(a)=6-\\frac{3}{8}a^2$`,`**Znajdź miejsce zerowe**
$6-\\frac{3}{8}a^2=0$
$a^2=16$
$a=4$ lub $a=-4$
Z dziedziny $a\\in(0,4\\sqrt{3})$ zostaje $a=4$.`,`**Zbadaj znak pochodnej**
Dla $0<a<4$ pochodna jest dodatnia, funkcja rośnie.
Dla $4<a<4\\sqrt{3}$ pochodna jest ujemna, funkcja maleje.
Dlatego dla $a=4$ objętość jest największa.`,`**Oblicz największą objętość**
$V(4)=24-\\frac{64}{8}=16$`],points:[1,2,3,4],result:"$a=4$, $V_{\\max}=16$",trap:"Zapisanie $a=4$ i $V=16$ od razu po przyrównaniu pochodnej do zera. Kusi, bo wynik już się zgadza. Bez sprawdzenia znaku pochodnej CKE daje najwyżej $2$ pkt z $4$."},"MMAP-P0-100-2212-n7-1":{formula:"Wierzchołek paraboli: $W=(p,q)$",steps:[`**Odczytaj wierzchołek**
Zbiór wartości to wszystkie liczby $y$, które funkcja przyjmuje.
Wierzchołek paraboli to $W=(5,-3)$.`,`**Sprawdź kierunek ramion**
Ramiona są skierowane do góry. Wierzchołek jest więc najniższym punktem wykresu i najmniejsza wartość to $-3$.
Ramiona idą w górę bez końca, więc wartości mogą być dowolnie duże.`,`**Zapisz przedział**
Wartość $-3$ jest osiągana, więc nawias przy niej jest domknięty:
$[-3,\\infty)$`],points:[0,0,1],result:"$[-3,\\infty)$",trap:"Zapisanie dziedziny zamiast zbioru wartości albo nawiasu otwartego przy $-3$. Kusi, bo wykres widać tylko w wąskim pasie. Zadanie jest za 1 pkt, więc taki błąd daje 0 pkt."},"MMAP-P0-100-2212-n7-2":{formula:"Postać kanoniczna: $f(x)=a(x-p)^2+q$",steps:[`**Wstaw wierzchołek**
Wierzchołek to $(5,-3)$, więc $p=5$ i $q=-3$:
$f(x)=a(x-5)^2-3$`,`**Podstaw punkt z wykresu**
Punkt $(4,0)$ leży na paraboli, więc $f(4)=0$:
$0=a(4-5)^2-3$
$0=a\\cdot1-3$`,`**Wyznacz a i zapisz wzór**
$a=3$
Wstaw $a$ do wzoru:
$f(x)=3(x-5)^2-3$`],points:[1,1,2],result:"$f(x)=3(x-5)^2-3$",trap:"Wpisanie $(x+5)^2$, bo wierzchołek ma pierwszą współrzędną $5$. We wzorze stoi $x-p$, więc dla $p=5$ jest $(x-5)^2$. Z błędnym wierzchołkiem metoda nie jest poprawna."},"MMAP-P0-100-2212-n14":{steps:[`**Wyłącz wspólny czynnik**
$5n^2+15n=5n(n+3)$
Iloczyn ma czynnik $5$, więc liczba dzieli się przez $5$.`,`**Sprawdź parzystość**
Liczby $n$ i $n+3$ różnią się o $3$, czyli o liczbę nieparzystą.
Gdy $n$ jest parzyste, pierwszy czynnik $n$ dzieli się przez $2$.
Gdy $n$ jest nieparzyste, $n+3$ jest parzyste.
W obu przypadkach $n(n+3)$ dzieli się przez $2$.`,`**Zapisz wniosek**
Liczba $5n(n+3)$ dzieli się przez $5$ i przez $2$.
Zatem dzieli się przez $10$, co należało wykazać.`],points:[1,1,2],result:"$5n^2+15n=5n(n+3)$ dzieli się przez $5$ i przez $2$, więc przez $10$.",trap:"Sprawdzenie kilku liczb, np. $n=1$ i $n=2$, zamiast dowodu. Kusi, bo wyniki $20$ i $50$ dzielą się przez $10$. Przykłady nie dowodzą niczego dla każdego $n$."},"MMAP-P0-100-2212-n20":{formula:"Wierzchołek paraboli: $p=\\frac{-b}{2a}$",steps:[`**Zapisz długość liny**
Lina tworzy trzy boki: dwa boki $a$ i jeden bok $b$ (w metrach). Czwarty bok to plaża.
$2a+b=200$
$b=200-2a$`,`**Zapisz pole jako funkcję**
Pole prostokąta to $a\\cdot b$:
$P(a)=a(200-2a)$
$P(a)=-2a^2+200a$`,`**Ustal dziedzinę**
Oba boki muszą być dodatnie:
$a>0$
$200-2a>0$, czyli $a<100$
Zatem $a\\in(0,100)$.`,`**Znajdź wierzchołek**
Ramiona paraboli są w dół, bo przy $a^2$ stoi $-2$. Największa wartość jest w wierzchołku:
$a_w=\\frac{-200}{2\\cdot(-2)}=50$
Liczba $50$ należy do przedziału $(0,100)$.`,`**Oblicz drugi wymiar**
$b=200-2\\cdot50=100$
Kąpielisko ma wymiary $a=50$ m i $b=100$ m.`],points:[1,2,2,3,4],result:"$a=50$ m, $b=100$ m",trap:"Zapisanie $2a+2b=200$, jak dla całego obwodu. Kusi, bo prostokąt ma cztery boki. Czwarty bok leży na brzegu i nie ma tam liny, więc ze złym związkiem nie dostaniesz punktów za dalsze obliczenia."},"MMAP-P0-100-2212-n23":{formula:"Cecha kąt, kąt, kąt podobieństwa trójkątów",steps:[`**Oznacz bok rombu**
Niech $x$ to długość boku rombu.
$EF\\parallel BD$, więc trójkąt $AFE$ jest podobny do $ABD$:
$\\frac{|AF|}{|AB|}=\\frac{x}{12}$`,`**Użyj drugiej przekątnej**
$FG\\parallel AC$, więc trójkąt $FBG$ jest podobny do $ABC$:
$\\frac{|FB|}{|AB|}=\\frac{x}{16}$`,`**Dodaj proporcje**
Punkt $F$ leży na boku $AB$, więc $|AF|+|FB|=|AB|$.
Dlatego oba ułamki dają razem $1$:
$\\frac{x}{12}+\\frac{x}{16}=1$`,`**Rozwiąż równanie**
Pomnóż obie strony przez $48$:
$4x+3x=48$
$7x=48$
$x=\\frac{48}{7}$`],points:[1,1,1,2],result:"$\\frac{48}{7}$",trap:"Przyjęcie, że $F$ to środek boku $AB$, więc bok rombu to połowa przekątnej. Kusi, bo tak wygląda rysunek. Przekątne są różne ($16$ i $12$), więc boki rombu nie mogłyby być równe $8$ i $6$ jednocześnie."},"MMAP-P0-100-2212-n24":{formula:"Pole trójkąta: $P=\\frac12 bc\\sin\\alpha$",steps:[`**Zapisz wzór na pole**
Znasz dwa boki, $3$ i $4$, oraz kąt $\\alpha$ między nimi. Potrzebujesz jeszcze $\\sin\\alpha$.`,`**Oblicz sinus**
Z jedynki trygonometrycznej:
$\\sin^2\\alpha=1-\\left(\\frac45\\right)^2$
$\\sin^2\\alpha=1-\\frac{16}{25}=\\frac{9}{25}$
Kąt w trójkącie ma sinus dodatni, więc $\\sin\\alpha=\\frac35$.`,`**Oblicz pole**
$P=\\frac12\\cdot3\\cdot4\\cdot\\frac35$
$P=\\frac{18}{5}$`],points:[0,1,2],result:"$\\frac{18}{5}$",trap:"Wstawienie $\\cos\\alpha=\\frac45$ do wzoru na pole zamiast sinusa. Kusi, bo ta liczba jest dana w zadaniu. Metoda jest wtedy błędna i dostajesz 0 pkt."},"MMAP-P0-100-2212-n30-2":{formula:"Twierdzenie Pitagorasa: $a^2+b^2=c^2$",steps:[`**Znajdź potrzebny kąt**
Niech $O$ to środek podstawy. Rzutem krawędzi $AW$ na podstawę jest odcinek $AO$, więc szukany kąt to $WAO$.
Wysokość $OW$ jest równa krawędzi sześcianu, czyli $9$.`,`**Oblicz odcinek AO**
$AO$ to połowa przekątnej kwadratu o boku $9$:
$|AC|=9\\sqrt2$
$|AO|=\\frac{9\\sqrt2}{2}$`,`**Oblicz krawędź AW**
W trójkącie prostokątnym $AOW$:
$|AW|^2=|AO|^2+|OW|^2$
$|AW|^2=\\frac{81}{2}+81$
$|AW|^2=\\frac{243}{2}$
$|AW|=\\frac{9\\sqrt6}{2}$`,`**Oblicz cosinus**
Cosinus to przyprostokątna przy kącie przez przeciwprostokątną:
$\\cos\\alpha=\\frac{|AO|}{|AW|}$
$\\cos\\alpha=\\frac{\\sqrt2}{\\sqrt6}=\\frac{\\sqrt3}{3}$`],points:[0,1,1,2],result:"$\\frac{\\sqrt3}{3}$",trap:"Wzięcie całej przekątnej $AC$ zamiast połowy. Kusi, bo łatwo ją policzyć. Spodek wysokości leży w środku kwadratu, więc bok trójkąta to tylko $AO$."},"MMAP-P0-100-2212-n33":{formula:"Średnia: $\\bar{x}=\\frac{x_1+x_2+\\ldots+x_n}{n}$",steps:[`**Oblicz średnią**
$133+140+119+147+161$
$=700$
$\\bar{x}=\\frac{700}{5}=140$`,`**Wyznacz przedział**
Jedno odchylenie od średniej to przedział od $\\bar{x}-14$ do $\\bar{x}+14$:
$140-14=126$
$140+14=154$`,`**Wybierz donice**
Od $126$ do $154$ mieszczą się liczby $133$, $140$ i $147$. To donice I, II i IV.
Liczba $119$ jest za mała, a $161$ za duża.`],points:[1,1,2],result:"Przedział od $126$ do $154$: donice I, II i IV.",trap:"Podanie samych numerów donic bez obliczenia końców przedziału. Kusi, bo numery widać po chwili. Zadanie wymaga obliczeń, a pełne punkty są za przedział i numery."},"MMAP-P0-100-2209-n6":{formula:"Rozkład na czynniki przez grupowanie wyrazów",steps:[`**Pogrupuj wyrazy**
Połącz dwa pierwsze i dwa ostatnie wyrazy:
$3x^2(x-2)-27(x-2)=0$`,`**Wyłącz wspólny nawias**
$(x-2)(3x^2-27)=0$
$3(x-2)(x^2-9)=0$`,`**Rozwiąż równania**
Iloczyn jest zerem, gdy któryś czynnik jest zerem:
$x-2=0$ lub $x^2-9=0$
Pierwsze daje $x=2$.`,`**Dokończ drugie równanie**
$x^2=9$
$x=3$ lub $x=-3$`],points:[0,1,2,3],result:"$x=-3$ lub $x=2$ lub $x=3$",trap:"Zapisanie z $x^2=9$ tylko $x=3$. Kusi, bo pierwiastek z $9$ to $3$. Ujemna liczba $-3$ też spełnia równanie, a bez niej nie dostaniesz pełnych 3 pkt."},"MMAP-P0-100-2209-n12-2":{formula:"Funkcja liniowa: $y=ax+b$",steps:[`**Oblicz b**
Przy płytszym brzegu $x=0$, a głębokość to $1{,}2$ m:
$a\\cdot0+b=1{,}2$
$b=1{,}2$`,`**Oblicz głębokość dla 15 m**
Dla $x=15$ obie części dna się łączą, więc użyj drugiego wzoru:
$y=0{,}18\\cdot15-0{,}9$
$y=1{,}8$`,`**Oblicz a**
Pierwszy wzór też musi dać $1{,}8$:
$15a+1{,}2=1{,}8$
$15a=0{,}6$
$a=0{,}04$`],points:[1,1,2],result:"$a=0{,}04$, $b=1{,}2$",trap:"Wzięcie $b=-0{,}9$ z drugiego wzoru. Kusi, bo ta liczba stoi tuż obok. Drugi wzór opisuje dno dopiero od $15$ m."},"MMAP-P0-100-2209-n23":{formula:"Wierzchołek paraboli: $p=\\frac{-b}{2a}$",steps:[`**Zapisz zysk**
Zysk to przychód minus koszt:
$Z(x)=P(x)-K(x)$`,`**Uprość wzór**
$Z(x)=251x-(x^2+21x+170)$
Znak minus zmienia wszystkie znaki w nawiasie:
$Z(x)=-x^2+230x-170$`,`**Ustal dziedzinę i wierzchołek**
$x$ to liczba wiatraków, więc jest całkowita i $x\\in[0,150]$.
Ramiona paraboli są w dół, więc największy zysk jest w wierzchołku:
$x_w=\\frac{-230}{2\\cdot(-1)}=115$
Liczba $115$ należy do dziedziny.`,`**Oblicz największy zysk**
$Z(115)=$
$=-115^2+230\\cdot115-170$
$=-13225+26450-170$
$=13055$`],points:[1,2,3,4],result:"$115$ wiatraków, zysk $13055$ zł",trap:"Zapisanie $251x-x^2+21x+170$ bez nawiasu. Kusi, bo tak przepisuje się oba wzory. Wzór na zysk jest wtedy błędny i tracisz punkty za dalsze kroki."},"MMAP-P0-100-2209-n25":{formula:"Promień okręgu opisanego na trójkącie równobocznym: $R=\\frac{a\\sqrt3}{3}$",steps:[`**Gdzie spada wysokość**
Wszystkie krawędzie boczne są równe, więc spodek wysokości to środek okręgu opisanego na podstawie.`,`**Oblicz promień**
Podstawa to trójkąt równoboczny o boku $a=10\\sqrt3$:
$R=\\frac{10\\sqrt3\\cdot\\sqrt3}{3}$
$R=\\frac{30}{3}=10$`,`**Zastosuj Pitagorasa**
Wysokość $H$, promień $R$ i krawędź boczna $15$ tworzą trójkąt prostokątny:
$H^2+10^2=15^2$`,`**Oblicz wysokość**
$H^2=225-100=125$
$H=\\sqrt{125}=5\\sqrt5$`],points:[0,1,2,3],result:"$H=5\\sqrt5$",trap:"Wzięcie wysokości podstawy lub promienia okręgu wpisanego zamiast $R$. Kusi, bo te wzory wyglądają podobnie. Od wierzchołka podstawy do spodka wysokości jest $\\frac23$ wysokości trójkąta."},"MMAP-P0-100-2209-n26":{steps:[`**Rozbij wyraz wolny**
Chcesz wyłączyć $5$. Zapisz $8$ jako $5+3$:
$10n^2+30n+8$
$=10n^2+30n+5+3$`,`**Wyłącz 5 przed nawias**
$=5(2n^2+6n+1)+3$`,`**Zapisz wniosek**
Liczba $2n^2+6n+1$ jest całkowita, bo $n$ jest naturalne.
Cała liczba to wielokrotność $5$ plus $3$, więc przy dzieleniu przez $5$ daje resztę $3$.`],points:[0,1,2],result:`$10n^2+30n+8$
$=5(2n^2+6n+1)+3$
Reszta z dzielenia przez $5$ to $3$.`,trap:"Zapisanie przekształcenia bez słowa, że liczba w nawiasie jest całkowita. Kusi, bo to wydaje się oczywiste. Bez tego zdania dostajesz 1 pkt z 2."},"MMAP-P0-100-2203-n9":{formula:"Wzór skróconego mnożenia: $(a+b)^2=a^2+2ab+b^2$",steps:[`**Zapisz liczbę nieparzystą**
Każdą liczbę nieparzystą można zapisać jako $n=2k+1$, gdzie $k$ jest całkowite.`,`**Podstaw i uprość**
$n^2+2023=(2k+1)^2+2023$
$=4k^2+4k+1+2023$
$=4k(k+1)+2024$`,`**Uzasadnij podzielność**
$k$ i $k+1$ to kolejne liczby, więc jedna jest parzysta. Dlatego $4k(k+1)$ dzieli się przez $8$.
$2024=8\\cdot253$ też dzieli się przez $8$.
Suma dzieli się więc przez $8$, co należało wykazać.`],points:[0,1,2],result:"$n^2+2023=4k(k+1)+8\\cdot253$ dzieli się przez $8$.",trap:"Sprawdzenie kilku liczb, np. $n=1$ i $n=3$, zamiast dowodu. Kusi, bo obliczenia są szybkie. CKE daje za to 0 pkt."},"MMAP-P0-100-2203-n10-3":{formula:"Postać kanoniczna: $f(x)=a(x-p)^2+q$",steps:[`**Odczytaj wierzchołek**
Wierzchołek paraboli to $(1,8)$, więc:
$f(x)=a(x-1)^2+8$`,`**Podstaw miejsce zerowe**
Wykres przecina oś $x$ w punkcie $(-1,0)$:
$0=a(-1-1)^2+8$
$0=4a+8$`,`**Wyznacz a i zapisz wzór**
$4a=-8$
$a=-2$
$f(x)=-2(x-1)^2+8$`],points:[1,2,3],result:"$f(x)=-2(x-1)^2+8$",trap:"Dodatni współczynnik $a$ albo $(x+1)^2$ zamiast $(x-1)^2$. Kusi, bo znaki łatwo pomylić. Ramiona są w dół, więc $a$ musi być ujemne, a dla $p=1$ w nawiasie stoi $x-1$."},"MMAP-P0-100-2203-n13-2":{formula:"Suma ciągu geometrycznego: $S_n=a_1\\cdot\\frac{1-q^n}{1-q}$",steps:[`**Policz czas każdej dawki**
Jedenastą dawkę pacjent bierze po $10\\cdot4=40$ dniach. Do tej chwili przyjął $10$ dawek.
Co $4$ dni masa każdej dawki spada o połowę.`,`**Zapisz, co zostało**
Z ostatniej, dziesiątej dawki zostało $100\\cdot\\frac12=50$ mg.
Z dziewiątej $100\\cdot\\left(\\frac12\\right)^2$, i tak dalej.
Z pierwszej zostało $100\\cdot\\left(\\frac12\\right)^{10}$.`,`**Zapisz sumę**
To ciąg geometryczny: $a_1=50$, $q=\\frac12$, $n=10$:
$S_{10}=50\\cdot\\frac{1-\\left(\\frac12\\right)^{10}}{1-\\frac12}$`,`**Oblicz i zaokrąglij**
$S_{10}=100\\cdot\\left(1-\\frac{1}{1024}\\right)$
$S_{10}=\\frac{25575}{256}$
$S_{10}\\approx99{,}9$ mg`],points:[0,1,2,3],result:"Około $99{,}9$ mg",trap:"Doliczenie jedenastej dawki, czyli dodanie $100$ mg. Kusi, bo pytanie mówi o jedenastej dawce. Pytają o chwilę tuż przed nią, więc liczysz tylko dziesięć dawek. Z taką pomyłką najwyżej 2 pkt z 3."},"MMAP-P0-100-2203-n18":{formula:"Cecha kąt, kąt, kąt podobieństwa trójkątów",steps:[`**Pokaż podobieństwo**
Kąty przy $O$ są wierzchołkowe, czyli równe. Kąty przy $A$ i $C$ są równe z treści.
Trójkąty $ABO$ i $CDO$ są więc podobne.`,`**Dopasuj boki**
Bok $AO$ odpowiada bokowi $CO$, a bok $BO$ bokowi $DO$:
$\\frac{|OD|}{|OB|}=\\frac{|OC|}{|OA|}$`,`**Oblicz OD**
$\\frac{|OD|}{3}=\\frac{10}{5}$
$|OD|=2\\cdot3=6$`],points:[0,0,1],result:"$|OD|=6$",trap:"Zapisanie $\\frac{|OD|}{5}=\\frac{10}{3}$. Kusi, bo rysunek sugeruje, że $AO$ odpowiada $OD$, skoro leżą na jednej prostej. O parach boków decydują równe kąty, a z tym błędem dostajesz 0 pkt."},"MMAP-P0-100-2203-n28":{formula:"Prawdopodobieństwo klasyczne: $P(A)=\\frac{|A|}{|\\Omega|}$",steps:[`**Policz wszystkie losy**
Liczby od $1000$ do $9999$:
$|\\Omega|=9999-999=9000$`,`**Rozpisz sumę cyfr 3**
Pierwsza cyfra to $1$, $2$ lub $3$, bo nie może być zerem.
Dla $1$: $1002$, $1020$, $1200$, $1011$, $1101$, $1110$.
Dla $2$: $2001$, $2010$, $2100$.
Dla $3$: $3000$.`,`**Policz losy wygrywające**
$|A|=6+3+1=10$`,`**Oblicz prawdopodobieństwo**
$P(A)=\\frac{10}{9000}$
$P(A)=\\frac{1}{900}$`],points:[1,1,2,3],result:"$\\frac{10}{9000}=\\frac{1}{900}$",trap:"Zgubienie części liczb, np. tych z dwiema jedynkami jak $1101$. Kusi, bo pierwsze przychodzą do głowy liczby z cyfrą $2$ lub $3$. Bez wszystkich $10$ losów wynik jest zły i nie ma pełnych punktów."},"MMAP-P0-100-2203-n29":{formula:"Pole równoległoboku: $P=a\\cdot b\\cdot\\sin\\alpha$",steps:[`**Zapisz obwód**
Boki to $x$ i $b$:
$2x+2b=200$
$b=100-x$`,`**Zapisz funkcję pola**
$\\sin30^\\circ=\\frac12$, więc:
$P(x)=x(100-x)\\cdot\\frac12$
$P(x)=-\\frac12x^2+50x$`,`**Dziedzina i wierzchołek**
Oba boki są dodatnie: $x>0$ i $100-x>0$, więc $x\\in(0,100)$.
Ramiona paraboli są w dół, więc największe pole jest w wierzchołku:
$x_w=\\frac{-50}{2\\cdot\\left(-\\frac12\\right)}=50$`,`**Oblicz wymiary i pole**
$b=100-50=50$
$P(50)=50\\cdot50\\cdot\\frac12=1250$`],points:[1,2,3,4],result:`$P(x)=-\\frac{1}{2}x^2+50x$, $x\\in(0,100)$.
Boki $50$ i $50$, pole $1250$.`,trap:"Pominięcie $\\sin30^\\circ$ i wzór jak dla prostokąta. Kusi, bo równoległobok wygląda jak pochylony prostokąt. Pole wychodzi wtedy dwa razy za duże."},"ZBIOR-MMAP-P0-n1":{steps:[`**Oznacz trzy liczby**
Kolejne liczby całkowite różnią się o $1$. Niech to będą:
$n$, $n+1$, $n+2$
Tu $n$ jest liczbą całkowitą.`,`**Dodaj je**
$n+(n+1)+(n+2)$
$=3n+3$
$=3(n+1)$`,`**Zapisz wniosek**
Liczba $n+1$ jest całkowita, więc $3(n+1)$ dzieli się przez $3$, co należało wykazać.`],points:[0,1,2],result:"Suma to $3(n+1)$, więc dzieli się przez $3$.",trap:"Sprawdzenie przykładu, np. $1+2+3=6$. Kusi, bo wynik od razu dzieli się przez $3$. Przykład nie dowodzi niczego dla wszystkich liczb."},"ZBIOR-MMAP-P0-n2":{formula:"Kwadrat sumy: $(a+b)^2=a^2+2ab+b^2$",steps:[`**Zastosuj wzór**
$a=(\\sqrt2)^2+2\\sqrt2\\cdot\\sqrt7+(\\sqrt7)^2$`,`**Uprość**
$(\\sqrt2)^2=2$ i $(\\sqrt7)^2=7$
$\\sqrt2\\cdot\\sqrt7=\\sqrt{14}$
$a=9+2\\sqrt{14}$`,`**Odczytaj x i y**
Porównaj z $x+y\\sqrt{14}$:
$x=9$, $y=2$`],points:[0,0,1],result:"$x=9$, $y=2$",trap:"Zapisanie $(\\sqrt2+\\sqrt7)^2=2+7$. Kusi, bo kwadrat usuwa pierwiastki. Brakuje wtedy wyrazu $2ab$ i dostajesz 0 pkt."},"ZBIOR-MMAP-P0-n3":{steps:[`**Wyznacz stosunek a do b**
$a\\sqrt2=-b\\sqrt3$
$\\frac{a}{b}=-\\frac{\\sqrt3}{\\sqrt2}$`,`**Zapisz drugi ułamek**
To odwrotność pierwszego:
$\\frac{b}{a}=-\\frac{\\sqrt2}{\\sqrt3}$
Wyrażenie to suma:
$-\\frac{\\sqrt3}{\\sqrt2}-\\frac{\\sqrt2}{\\sqrt3}$`,`**Usuń niewymierność**
$\\frac{\\sqrt3}{\\sqrt2}=\\frac{\\sqrt6}{2}$
$\\frac{\\sqrt2}{\\sqrt3}=\\frac{\\sqrt6}{3}$`,`**Dodaj ułamki**
$-\\frac{\\sqrt6}{2}-\\frac{\\sqrt6}{3}$
$=-\\frac{3\\sqrt6}{6}-\\frac{2\\sqrt6}{6}$
$=-\\frac{5\\sqrt6}{6}$`],points:[1,2,2,3],result:"$-\\frac{5\\sqrt6}{6}$",trap:"Zgubienie minusa przy przenoszeniu $b\\sqrt3$ na drugą stronę. Kusi, bo obie liczby wyglądają na dodatnie. Liczby $a$ i $b$ mają różne znaki, więc oba ułamki są ujemne."},"ZBIOR-MMAP-P0-n4":{formula:"Różnica kwadratów: $(a+b)(a-b)=a^2-b^2$",steps:[`**Usuń pierwszą niewymierność**
Pomnóż licznik i mianownik przez różnicę pierwiastków:
$\\frac{1}{1+\\sqrt2}=\\frac{\\sqrt2-1}{2-1}$
$=\\sqrt2-1$`,`**Zrób to samo z resztą**
Mianowniki też dają $1$:
$\\frac{1}{\\sqrt2+\\sqrt3}=\\sqrt3-\\sqrt2$
$\\frac{1}{\\sqrt3+\\sqrt4}=\\sqrt4-\\sqrt3$`,`**Dodaj i zapisz wniosek**
$a=\\sqrt2-1+\\sqrt3-\\sqrt2$
$\\quad+\\sqrt4-\\sqrt3$
$a=\\sqrt4-1=1$
Liczba $1$ jest całkowita.`],points:[0,1,2],result:"$a=1$, więc $a$ jest liczbą całkowitą.",trap:"Obliczenie przybliżeń z kalkulatora i zaokrąglenie do $1$. Kusi, bo wynik wychodzi bliski $1$. Przybliżenia nie są dowodem."},"ZBIOR-MMAP-P0-n12":{formula:"Sprowadzanie do wspólnego mianownika",steps:[`**Zapisz 5 jako ułamek**
Wspólny mianownik to $x-3$:
$5=\\frac{5(x-3)}{x-3}$`,`**Dodaj ułamki**
$\\frac{2+5(x-3)}{x-3}$
$=\\frac{5x-13}{x-3}$`,`**Odczytaj współczynniki**
Porównaj z $\\frac{ax+b}{cx+d}$:
$a=5$, $b=-13$
$c=1$, $d=-3$`],points:[0,1,2],result:"$a=5$, $b=-13$, $c=1$, $d=-3$",trap:"Dodanie $5$ do licznika: $\\frac{7}{x-3}$. Kusi, bo to szybkie. Liczbę $5$ trzeba najpierw zapisać z mianownikiem $x-3$, inaczej dostajesz 0 pkt."},"ZBIOR-MMAP-P0-n15":{formula:"Rozkład na czynniki przez grupowanie wyrazów",steps:[`**Pogrupuj wyrazy**
$-x^2(2x-1)+9(2x-1)=0$`,`**Zapisz iloczyn**
$(2x-1)(9-x^2)=0$
$(2x-1)(3-x)(3+x)=0$`,`**Rozwiąż**
Każdy czynnik przyrównaj do zera:
$x=\\frac12$ lub $x=3$ lub $x=-3$`],points:[0,1,2],result:"$x=-3$ lub $x=\\frac{1}{2}$ lub $x=3$",trap:"Zapisanie $+9(2x+1)$ po wyłączeniu z $18x-9$. Kusi, bo łatwo zgubić znak. Nawiasy muszą być takie same, inaczej nie da się ich wyłączyć."},"ZBIOR-MMAP-P0-n16":{formula:"Rozkład na czynniki przez grupowanie wyrazów",steps:[`**Rozbij wyraz 13x**
Zapisz $13x=x+12x$:
$-x^3+x+12x-12=0$
$-x(x^2-1)+12(x-1)=0$`,`**Wyłącz nawias x minus 1**
$x^2-1=(x-1)(x+1)$
$(x-1)(-x^2-x+12)=0$`,`**Rozdziel równanie**
$x-1=0$ lub $-x^2-x+12=0$`,`**Rozwiąż oba**
Z pierwszego $x=1$.
W drugim $\\Delta=1+48=49$:
$x=\\frac{1+7}{-2}=-4$
$x=\\frac{1-7}{-2}=3$`],points:[0,1,2,3],result:"$x=-4$ lub $x=1$ lub $x=3$",trap:"Zgadnięcie tylko $x=1$. Kusi, bo łatwo zauważyć, że ta liczba pasuje. Równanie trzeciego stopnia ma tu trzy rozwiązania, więc nie dostaniesz pełnych punktów."},"ZBIOR-MMAP-P0-n17":{formula:"Liczba zadań = liczba dni razy zadania na dzień",steps:[`**Zapisz pierwszy plan**
Zostało $3697-97=3600$ zadań. Niech $m$ to liczba dni, a $n$ to liczba zadań dziennie:
$m\\cdot n=3600$`,`**Zapisz drugi plan**
Dni jest o $10$ mniej, a zadań dziennie o $5$ więcej:
$(m-10)(n+5)=3600$
Wymnóż i odejmij $mn=3600$:
$5m-10n-50=0$
$n=\\frac12m-5$`,`**Zapisz jedną niewiadomą**
Wstaw $n$ do $mn=3600$:
$m\\left(\\frac12m-5\\right)=3600$
$m^2-10m-7200=0$`,`**Rozwiąż równanie**
$\\Delta=100+28800=28900$
$\\sqrt{\\Delta}=170$
$m=\\frac{10+170}{2}=90$
Drugie rozwiązanie $-80$ odrzuć, bo liczba dni jest dodatnia.`],points:[1,2,3,4],result:"$90$ dni",trap:"Podanie $40$ jako odpowiedzi. Kusi, bo to też wynik obliczeń. $40$ to liczba zadań dziennie, a pytanie jest o liczbę dni."},"ZBIOR-MMAP-P0-n19":{steps:[`**Zapisz równanie**
Ułamek po zmianie ma tę samą wartość:
$\\frac{m+6}{n+15}=\\frac{m}{n}$`,`**Pomnóż na krzyż**
$n(m+6)=m(n+15)$
$mn+6n=mn+15m$
$6n=15m$`,`**Skróć i odczytaj**
$\\frac{m}{n}=\\frac{6}{15}=\\frac25$
Ułamek $\\frac25$ jest nieskracalny, więc $m=2$, $n=5$.`],points:[1,1,2],result:"$m=2$, $n=5$",trap:"Zostawienie $m=6$, $n=15$. Kusi, bo te liczby spełniają równanie. Ułamek $\\frac{6}{15}$ da się skrócić, a w treści ma być nieskracalny."},"ZBIOR-MMAP-P0-n20":{steps:[`**Oznacz cyfry**
$x$ to cyfra dziesiątek, $y$ to cyfra jedności. Liczba to $10x+y$, a po zamianie $10y+x$.
Suma cyfr:
$x+y=14$`,`**Zapisz drugie równanie**
Nowa liczba jest o $18$ mniejsza:
$10x+y-18=10y+x$
$9x-9y=18$
$x-y=2$`,`**Rozwiąż układ**
Dodaj równania $x+y=14$ i $x-y=2$:
$2x=16$
$x=8$, $y=6$
$a=86$`],points:[1,1,2],result:"$a=86$",trap:"Napisanie liczby jako $x+y$ zamiast $10x+y$. Kusi, bo cyfry stoją obok siebie. Cyfra dziesiątek jest warta dziesięć razy więcej."},"ZBIOR-MMAP-P0-n21":{steps:[`**Porównaj ruch w jednym cyklu**
Cykl to czas, w którym pies skacze $2$ razy, a lis $3$ razy.
Pies pokonuje $2\\cdot2=4$ m, a lis $3\\cdot1=3$ m.
Odległość maleje o $4-3=1$ m.`,`**Policz liczbę cykli**
Pies musi odrobić $30$ m, po $1$ m na cykl:
$30:1=30$ cykli`,`**Oblicz dystans psa**
W każdym cyklu pies biegnie $4$ m:
$30\\cdot4=120$ m`],points:[1,2,3],result:"$120$ m",trap:"Porównanie samych długości skoków: pies $2$ m, lis $1$ m. Kusi, bo pomija się, że w tym samym czasie lis skacze częściej. Liczyć trzeba cały cykl, czyli dwa skoki psa i trzy lisa."},"ZBIOR-MMAP-P0-n22":{formula:"Procent liczby: $p\\%$ z $a$ to $\\frac{p}{100}\\cdot a$",steps:[`**Zapisz układ równań**
Suma liczb to $527$, a $8\\%$ z $a$ równa się $7{,}5\\%$ z $b$:
$a+b=527$
$0{,}08a=0{,}075b$`,`**Podstaw b**
$b=527-a$
$0{,}08a=0{,}075(527-a)$
$0{,}08a=39{,}525-0{,}075a$
$0{,}155a=39{,}525$`,`**Oblicz obie liczby**
$a=255$
$b=527-255=272$`],points:[1,1,2],result:"$a=255$, $b=272$",trap:"Zapisanie $7{,}5\\%$ jako $0{,}75$ zamiast $0{,}075$. Kusi, bo przecinek łatwo przesunąć. Ze złym układem nie dostajesz punktów."},"ZBIOR-MMAP-P0-n26-2":{formula:"Funkcja liniowa: $f(x)=ax+b$",steps:[`**Zapisz pierwsze równanie**
Na wysokości $1000$ m jest $13^\\circ$C:
$1000a+b=13$`,`**Znajdź drugi punkt**
Na $1500$ m jest o $500$ m wyżej, czyli o $5\\cdot0{,}6=3$ stopnie chłodniej:
$1500a+b=10$`,`**Rozwiąż układ**
Odejmij pierwsze równanie od drugiego:
$500a=-3$
$a=-0{,}006$
$b=13-1000\\cdot(-0{,}006)=19$`],points:[0,1,2],result:"$a=-0{,}006$, $b=19$",trap:"Przyjęcie $a=-0{,}6$. Kusi, bo ta liczba stoi w treści. Spadek o $0{,}6$ stopnia jest na $100$ m, a $x$ liczysz w metrach."},"ZBIOR-MMAP-P0-n28":{formula:"Postać iloczynowa: $f(x)=a(x-x_1)(x-x_2)$",steps:[`**Znajdź drugie miejsce zerowe**
Oś symetrii $x=4$ leży w połowie między miejscami zerowymi:
$\\frac{2+x_2}{2}=4$
$x_2=6$`,`**Podstaw punkt**
Punkt $(0,8)$ należy do wykresu:
$8=a(0-2)(0-6)$
$8=12a$`,`**Zapisz wzór**
$a=\\frac23$
$f(x)=\\frac23(x-2)(x-6)$`],points:[1,1,2],result:"$f(x)=\\frac{2}{3}(x-2)(x-6)$",trap:"Zapisanie $f(x)=(x-2)(x-6)$ bez $a$. Kusi, bo miejsca zerowe się zgadzają. Wtedy $f(0)=12$ zamiast $8$ i dostajesz najwyżej 1 pkt."},"ZBIOR-MMAP-P0-n31":{formula:"Wyraz ciągu arytmetycznego: $a_n=a_1+(n-1)r$",steps:[`**Zapisz obie sumy**
Pierwsze pięć wyrazów:
$S=5a_1+10r$
Następne pięć, od $a_6$ do $a_{10}$:
$T=5a_1+35r$`,`**Zapisz warunek**
Pierwsza suma jest trzy razy mniejsza, więc druga jest trzy razy większa:
$5a_1+35r=3(5a_1+10r)$`,`**Wstaw r i rozwiąż**
Dla $r=4$:
$5a_1+140=15a_1+120$
$10a_1=20$
$a_1=2$`],points:[0,1,2],result:"$a_1=2$",trap:"Pomnożenie przez $3$ złej strony. Kusi, bo zdanie mówi, że suma jest mniejsza. To większa suma jest równa trzem mniejszym."},"ZBIOR-MMAP-P0-n32":{formula:"Suma ciągu geometrycznego: $S_n=a_1\\cdot\\frac{1-q^n}{1-q}$",steps:[`**Oblicz pierwszy wyraz**
$a_3=a_1q^2$
$\\frac19=a_1\\cdot\\frac19$
$a_1=1$`,`**Zapisz równanie na sumę**
$\\frac{364}{243}=1\\cdot\\frac{1-\\left(\\frac13\\right)^n}{1-\\frac13}$`,`**Wyznacz potęgę**
Mianownik to $\\frac23$. Pomnóż obie strony przez $\\frac23$:
$1-\\left(\\frac13\\right)^n=\\frac{728}{729}$
$\\left(\\frac13\\right)^n=\\frac{1}{729}$`,`**Odczytaj n**
$729=3^6$, więc $n=6$.`],points:[1,2,2,3],result:"Ciąg ma $6$ wyrazów.",trap:"Przyjęcie, że trzeci wyraz to $a_1$. Kusi, bo w treści jest tylko ta jedna wartość wyrazu. Trzeci wyraz to $a_1q^2$, a ze złym $a_1$ równanie na sumę jest błędne."},"ZBIOR-MMAP-P0-n33":{formula:"Trzy wyrazy ciągu geometrycznego: $y^2=x\\cdot z$",steps:[`**Zapisz liczby przez a i r**
$x=a_1$, $y=a_1+3r$,
$z=a_1+24r$
Suma to $114$:
$3a_1+27r=114$`,`**Dodaj warunek geometryczny**
$(a_1+3r)^2=a_1(a_1+24r)$
Po wymnożeniu:
$9r^2=18a_1r$`,`**Oblicz różnicę r**
Z sumy: $a_1=38-9r$.
$9r^2=18r(38-9r)$
$171r^2=684r$
$r=0$ lub $r=4$`,`**Wypisz oba rozwiązania**
Dla $r=0$: $x=y=z=38$.
Dla $r=4$: $a_1=2$, więc $x=2$, $y=14$, $z=98$.`],points:[1,2,3,4],result:`$x=y=z=38$ albo
$x=2$, $y=14$, $z=98$`,trap:"Podzielenie przez $r$ i zgubienie przypadku $r=0$. Kusi, bo równanie od razu się upraszcza. Ciąg stały też spełnia warunki, a bez niego nie dostaniesz 4 pkt."},"ZBIOR-MMAP-P0-n35-1":{formula:"Wyraz ciągu arytmetycznego: $a_n=a_1+(n-1)r$",steps:[`**Ustal, o który wyraz chodzi**
Wpłaty tworzą ciąg: $a_1=300$, $r=25$. Od czerwca 2020 do czerwca 2022 mijają $24$ miesiące.`,`**Ustal numer wpłaty**
Czerwiec 2020 to wpłata nr $1$, więc czerwiec 2022 to wpłata nr $25$.`,`**Oblicz**
$a_{25}=300+24\\cdot25$
$a_{25}=900$ zł`],points:[0,0,1],result:"$900$ zł",trap:"Przyjęcie numeru $24$. Kusi, bo minęły dwa lata. Pierwsza wpłata też się liczy, więc to $25.$ wpłata. Za $875$ zł dostajesz 0 pkt."},"ZBIOR-MMAP-P0-n35-2":{formula:"Suma ciągu arytmetycznego: $S_n=\\frac{2a_1+(n-1)r}{2}\\cdot n$",steps:[`**Policz liczbę wpłat**
Od czerwca 2020 do czerwca 2025 mija $60$ miesięcy, więc wpłat jest $n=61$.`,`**Zapisz równanie**
Teraz $r$ jest niewiadomą:
$\\frac{600+60r}{2}\\cdot61=76860$`,`**Rozwiąż**
$(300+30r)\\cdot61=76860$
$300+30r=1260$
$30r=960$
$r=32$`],points:[0,1,2],result:"O $32$ zł więcej niż w poprzednim miesiącu.",trap:"Wzięcie $60$ wpłat zamiast $61$. Kusi, bo pięć lat to $60$ miesięcy. Wpłata z czerwca 2025 też się liczy, więc ze $60$ wynik jest zły."},"ZBIOR-MMAP-P0-n36":{formula:"Tangens: $\\mathrm{tg}\\,\\alpha=\\frac{\\text{przyprostokątna naprzeciw}}{\\text{przyprostokątna przy kącie}}$",steps:[`**Znajdź kąt w trójkącie**
Linia pozioma przez $K$ jest równoległa do płyty lotniska, więc kąt przy $S$ w trójkącie $WSK$ też ma $38^\\circ$ (kąty naprzemianległe).`,`**Zapisz równanie**
Naprzeciw kąta leży wysokość $136$ m, a przy kącie odległość $x$:
$\\mathrm{tg}\\,38^\\circ=\\frac{136}{x}$
Z tablic:
$\\mathrm{tg}\\,38^\\circ=0{,}7813$`,`**Oblicz x**
$x=\\frac{136}{0{,}7813}$
$x\\approx174$ m`],points:[1,2,3],result:"$x\\approx174$ m",trap:"Pomnożenie $136\\cdot0{,}7813$ zamiast dzielenia. Kusi, bo mnożenie jest łatwiejsze. Niewiadoma $x$ stoi w mianowniku, więc trzeba dzielić przez tangens."},"ZBIOR-MMAP-P0-n37-1":{formula:"Pole trójkąta: $P=\\frac12 ab\\sin\\alpha$",steps:[`**Porównaj pola**
Oba trójkąty mają ten sam kąt $\\alpha$ przy $A$:
$\\frac12|AD|\\cdot|AE|\\sin\\alpha$
$=2\\cdot\\frac12\\cdot24\\cdot10\\cdot\\sin\\alpha$`,`**Zapisz iloczyn boków**
Po skróceniu:
$|AD|\\cdot|AE|=480$`,`**Użyj twierdzenia o dwusiecznej**
$AP$ dzieli bok $DE$ tak, jak mają się do siebie boki przy kącie $A$:
$\\frac{|AD|}{|AE|}=\\frac34$
$|AD|=\\frac34|AE|$`,`**Rozwiąż równanie**
$\\frac34|AE|^2=480$
$|AE|^2=640$
$|AE|=8\\sqrt{10}$
$|AD|=\\frac34\\cdot8\\sqrt{10}=6\\sqrt{10}$`],points:[0,1,1,2],result:"$|AD|=6\\sqrt{10}$, $|AE|=8\\sqrt{10}$",trap:"Odwrócenie proporcji na $\\frac{|AD|}{|AE|}=\\frac43$. Kusi, bo łatwo pomylić, który odcinek leży przy którym boku. $DP$ styka się z $D$, więc odpowiada bokowi $AD$."},"ZBIOR-MMAP-P0-n37-2":{formula:"Twierdzenie cosinusów: $a^2=b^2+c^2-2bc\\cos\\alpha$",steps:[`**Oblicz sinus kąta A**
$\\frac12\\cdot24\\cdot10\\cdot\\sin\\alpha=72$
$120\\sin\\alpha=72$
$\\sin\\alpha=\\frac35$`,`**Oblicz cosinus**
Kąt jest ostry, więc cosinus jest dodatni:
$\\cos\\alpha=\\sqrt{1-\\frac{9}{25}}=\\frac45$`,`**Użyj twierdzenia cosinusów**
$|BC|^2=24^2+10^2-2\\cdot240\\cdot\\frac45$
$|BC|^2=676-384=292$`,`**Wyciągnij pierwiastek**
$292=4\\cdot73$
$|BC|=2\\sqrt{73}$`],points:[1,1,2,3],result:"$|BC|=2\\sqrt{73}$",trap:"Wstawienie $\\sin\\alpha=\\frac35$ do twierdzenia cosinusów zamiast cosinusa. Kusi, bo sinus jest już policzony. Najpierw trzeba wyznaczyć $\\cos\\alpha$."},"ZBIOR-MMAP-P0-n41":{steps:[`**Znajdź QR i SR**
$PQ$ to średnica, więc $|PQ|=2$.
$\\frac{2}{|QR|}=\\frac23$, czyli $|QR|=3$.
$|SR|=|SQ|+|QR|=1+3=4$`,`**Oblicz TR z Pitagorasa**
Promień $ST$ jest prostopadły do stycznej:
$1^2+|TR|^2=4^2$
$|TR|=\\sqrt{15}$`,`**Użyj twierdzenia Talesa**
Proste $QU$ i $ST$ są równoległe:
$\\frac{|TU|}{|TR|}=\\frac{|SQ|}{|SR|}=\\frac14$`,`**Oblicz TU**
$|TU|=\\frac{\\sqrt{15}}{4}$`],points:[0,1,1,2],result:"$|TU|=\\frac{\\sqrt{15}}{4}$",trap:"Przyjęcie $|PQ|=1$, czyli promienia zamiast średnicy. Kusi, bo w treści stoi $r=1$. Odcinek $PQ$ przechodzi przez środek, więc ma długość $2$."},"ZBIOR-MMAP-P0-n42":{formula:"Pole wycinka: $P=\\frac{\\alpha}{360^\\circ}\\cdot\\pi r^2$",steps:[`**Opisz boki przez x**
Niech $x$ to bok kwadratu. Trójkąt $SAD$ ma kąty $45^\\circ$ i $90^\\circ$, więc jest równoramienny: $|SA|=x$.
Zatem $|SB|=2x$.`,`**Znajdź promień**
$SC$ to promień. W trójkącie $SBC$:
$r^2=(2x)^2+x^2=5x^2$`,`**Oblicz pole wycinka**
Kąt $45^\\circ$ to $\\frac18$ koła:
$P=\\frac18\\pi\\cdot5x^2=\\frac58\\pi x^2$`,`**Podziel pola**
$x^2:\\frac58\\pi x^2=\\frac{8}{5\\pi}$`],points:[1,2,2,3],result:"$\\frac{8}{5\\pi}$",trap:"Przyjęcie, że promień to $2x$. Kusi, bo tyle ma odcinek $SB$. Na łuku leży punkt $C$, więc promieniem jest $SC$."},"ZBIOR-MMAP-P0-n43":{formula:"Pola figur podobnych: skala $k$ zmienia długości $k$ razy",steps:[`**Oblicz podstawy i wysokość**
Trójkąt $ABD$ ma kąty $30^\\circ$, $60^\\circ$, $90^\\circ$, więc $|AB|=2\\cdot6=12$.
Wysokość z $D$ odcina na $AB$ odcinek $3$:
$H=3\\sqrt3$
$|CD|=12-2\\cdot3=6$`,`**Wyznacz skalę**
Dolne podstawy podobnych trapezów to $CD$ i $AB$:
$k=\\frac{6}{12}=\\frac12$`,`**Oblicz wymiary małego trapezu**
$|FG|=\\frac12\\cdot6=3$
$h=\\frac12\\cdot3\\sqrt3=\\frac{3\\sqrt3}{2}$`,`**Oblicz pole**
$P=\\frac{6+3}{2}\\cdot\\frac{3\\sqrt3}{2}$
$P=\\frac{27\\sqrt3}{4}$`],points:[1,2,3,4],result:"$P=\\frac{27\\sqrt{3}}{4}$",trap:"Podzielenie pola dużego trapezu przez $2$. Kusi, bo skala to $\\frac12$. Pole zmienia się w skali $k^2$, czyli jest cztery razy mniejsze."},"ZBIOR-MMAP-P0-n44":{formula:"Pole trójkąta równobocznego: $P=\\frac{a^2\\sqrt3}{4}$",steps:[`**Rozłóż trapezy na trójkąty**
Każdy odcinek równoległy do boku odcina trójkąt równoboczny. Trapez to różnica dwóch takich trójkątów.`,`**Zapisz pole większego trapezu**
$P_1=\\frac{a^2\\sqrt3}{4}-\\frac{b^2\\sqrt3}{4}$
$P_1=\\frac{(a^2-b^2)\\sqrt3}{4}$`,`**Zapisz pole mniejszego trapezu**
$P_2=\\frac{(b^2-c^2)\\sqrt3}{4}$`,`**Oblicz stosunek**
Po skróceniu $\\frac{\\sqrt3}{4}$:
$\\frac{P_2}{P_1}=\\frac{b^2-c^2}{a^2-b^2}$
To należało wykazać.`],points:[0,1,1,2],result:"$\\frac{P_2}{P_1}=\\frac{b^2-c^2}{a^2-b^2}$",trap:"Zapisanie pola trapezu jako trójkąta o boku $a-b$. Kusi, bo tyle różnią się boki. Odejmuje się pola, czyli $a^2-b^2$, a nie boki."},"ZBIOR-MMAP-P0-n46-1":{formula:"Długość odcinka: $d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$",steps:[`**Oblicz bok AB**
$|AB|=\\sqrt{9^2+12^2}=\\sqrt{225}$`,`**Oblicz boki BC i AC**
$|BC|=\\sqrt{13^2+9^2}=\\sqrt{250}$
$|AC|=\\sqrt{4^2+3^2}=\\sqrt{25}$`,`**Sprawdź twierdzenie Pitagorasa**
Najdłuższy bok to $BC$:
$|AB|^2+|AC|^2$
$=225+25=250$
$|BC|^2=250$`,`**Zapisz wniosek**
Równość zachodzi, więc z twierdzenia odwrotnego do Pitagorasa kąt przy $A$ jest prosty.`],points:[0,1,2,2],result:"Trójkąt $ABC$ jest prostokątny, bo $225+25=250$.",trap:"Skończenie na obliczeniu boków. Kusi, bo liczby już są. Bez sprawdzenia równości Pitagorasa dostajesz tylko 1 pkt."},"ZBIOR-MMAP-P0-n46-2":{formula:"Środek odcinka: $S=\\left(\\frac{x_1+x_2}{2},\\frac{y_1+y_2}{2}\\right)$",steps:[`**Znajdź środek przekątnej AC**
$S=\\left(\\frac{-15-19}{2},\\frac{-8-5}{2}\\right)$
$S=(-17;\\,-6{,}5)$`,`**Użyj drugiej przekątnej**
Przekątne równoległoboku przecinają się w połowie, więc $S$ to też środek $BD$:
$\\frac{-6+x_D}{2}=-17$
$\\frac{4+y_D}{2}=-6{,}5$`,`**Oblicz współrzędne D**
$x_D=-34+6=-28$
$y_D=-13-4=-17$`],points:[1,2,3],result:"$D=(-28,\\,-17)$",trap:"Policzenie środka boku $AB$ zamiast przekątnej $AC$. Kusi, bo to pierwsze dwie litery. Przekątne to $AC$ i $BD$."},"ZBIOR-MMAP-P0-n46-3":{formula:"Środek ciężkości: $S=\\left(\\frac{x_A+x_B+x_C}{3},\\frac{y_A+y_B+y_C}{3}\\right)$",steps:[`**Dodaj pierwsze współrzędne**
$-15-6-19=-40$`,`**Dodaj drugie współrzędne**
$-8+4-5=-9$`,`**Podziel przez 3**
$S=\\left(-\\frac{40}{3},-3\\right)$`],points:[0,0,1],result:"$S=\\left(-\\frac{40}{3},\\,-3\\right)$",trap:"Podzielenie sum przez $2$. Kusi, bo tak liczy się środek odcinka. Trójkąt ma trzy wierzchołki, więc dzielisz przez $3$, inaczej 0 pkt."},"ZBIOR-MMAP-P0-n47":{formula:"Okrąg o środku $(0,0)$: $x^2+y^2=r^2$",steps:[`**Odczytaj promień**
$r^2=2$, więc $r=\\sqrt2$. Środek to $(0,0)$.`,`**Zrozum położenie prostej**
Prosta $y=m$ jest pozioma. Jej odległość od środka to $|m|$.`,`**Zapisz warunek**
Dwa punkty wspólne są wtedy, gdy odległość jest mniejsza niż promień:
$|m|<\\sqrt2$
$m\\in(-\\sqrt2,\\sqrt2)$`],points:[0,0,1],result:"$m\\in(-\\sqrt{2},\\,\\sqrt{2})$",trap:"Domknięcie przedziału. Kusi, bo dla $m=\\sqrt2$ prosta dotyka okręgu. To tylko jeden punkt wspólny, więc z domkniętym przedziałem dostajesz 0 pkt."},"ZBIOR-MMAP-P0-n48":{formula:"Odległość punktu od prostej: $d=\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$",steps:[`**Znajdź punkty A i B**
$A$ leży na osi $Oy$, więc $x=0$: $A=(0,6)$.
$B$ leży na osi $Ox$, więc $y=0$: $B=(2,0)$.`,`**Oblicz długość AB**
$|AB|=\\sqrt{2^2+6^2}=\\sqrt{40}$
$|AB|=2\\sqrt{10}$`,`**Oblicz wysokość z punktu C**
Prosta $AB$: $3x+y-6=0$.
$d=\\frac{|3\\cdot3+7-6|}{\\sqrt{3^2+1^2}}$
$d=\\frac{10}{\\sqrt{10}}=\\sqrt{10}$`,`**Oblicz pole**
$P=\\frac12\\cdot2\\sqrt{10}\\cdot\\sqrt{10}$
$P=10$`],points:[1,2,3,4],result:"$P=10$",trap:"Zgubienie $\\frac12$ we wzorze na pole. Kusi, bo $2\\sqrt{10}\\cdot\\sqrt{10}$ daje ładne $20$. Pole trójkąta to połowa iloczynu podstawy i wysokości."},"ZBIOR-MMAP-P0-n49":{formula:"Długość odcinka: $d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$",steps:[`**Zapisz środek z jedną niewiadomą**
Środek leży na prostej $y=4x+2$:
$S=(x,\\,4x+2)$`,`**Przyrównaj dwie odległości**
$|AS|=|BS|$, bo to promienie. Po podniesieniu do kwadratu:
$(x+8)^2+(4x-10)^2$
$=(x+2)^2+(4x-2)^2$`,`**Oblicz środek**
Po wymnożeniu i redukcji:
$-64x+164=-12x+8$
$-52x=-156$
$x=3$, więc $S=(3,14)$`,`**Oblicz promień**
$r=|AS|=\\sqrt{11^2+2^2}$
$r=\\sqrt{125}=5\\sqrt5$`],points:[1,2,3,4],result:"$S=(3,\\,14)$, $r=5\\sqrt{5}$",trap:"Przyjęcie, że środkiem okręgu jest środek cięciwy $AB$. Kusi, bo łatwo go policzyć. Tak jest tylko dla średnicy, a tu mowa o cięciwie."},"ZBIOR-MMAP-P0-n50":{formula:"Wyróżnik: $\\Delta=b^2-4ac$",steps:[`**Przyrównaj wzory**
W punktach przecięcia $f(x)=g(x)$:
$-x+5=-x^2+2x+3$`,`**Rozwiąż równanie**
$x^2-3x+2=0$
$\\Delta=9-8=1$
$x_1=1$, $x_2=2$`,`**Oblicz drugie współrzędne**
$y_1=-1+5=4$
$y_2=-2+5=3$
Punkty: $(1,4)$ i $(2,3)$.`],points:[1,2,3],result:"$(1,\\,4)$ i $(2,\\,3)$",trap:"Skończenie na $x_1=1$, $x_2=2$. Kusi, bo równanie jest już rozwiązane. Pytanie dotyczy punktów, a bez drugich współrzędnych dostajesz najwyżej 2 pkt."},"ZBIOR-MMAP-P0-n51":{formula:"Pole trójkąta: $P=\\frac12\\cdot a\\cdot h$",steps:[`**Oblicz bok DE**
$D$ i $E$ to środki boków, więc:
$|DE|=\\frac12a$`,`**Oblicz boki SD i SE**
To wysokości ścian, czyli trójkątów równobocznych o boku $a$:
$|SD|=|SE|=\\frac{a\\sqrt3}{2}$`,`**Oblicz wysokość trójkąta DES**
Trójkąt jest równoramienny, więc wysokość z $S$ dzieli $DE$ na połowy po $\\frac a4$:
$h^2=\\frac{3a^2}{4}-\\frac{a^2}{16}=\\frac{11a^2}{16}$
$h=\\frac{a\\sqrt{11}}{4}$`,`**Oblicz pole**
$P=\\frac12\\cdot\\frac a2\\cdot\\frac{a\\sqrt{11}}{4}$
$P=\\frac{a^2\\sqrt{11}}{16}$`],points:[0,1,1,2],result:"$P=\\frac{a^{2}\\sqrt{11}}{16}$",trap:"Uznanie $\\frac{a\\sqrt3}{2}$ za wysokość trójkąta $DES$. Kusi, bo to wysokość ściany. W trójkącie $DES$ jest to jego ramię, a wysokość trzeba policzyć z Pitagorasa."},"ZBIOR-MMAP-P0-n52":{formula:"Pole trójkąta równobocznego: $P=\\frac{b^2\\sqrt3}{4}$",steps:[`**Rozpoznaj ściany**
Ściany $ABD$, $ABE$ i $ADE$ to trójkąty prostokątne o przyprostokątnych $a$.
Ściana $BDE$ jest równoboczna.`,`**Policz trzy trójkąty prostokątne**
$3\\cdot\\frac12a^2=\\frac32a^2$`,`**Policz trójkąt równoboczny**
Jego bok to przekątna kwadratu $a\\sqrt2$:
$\\frac{(a\\sqrt2)^2\\sqrt3}{4}=\\frac{a^2\\sqrt3}{2}$`,`**Dodaj pola**
$P=\\frac32a^2+\\frac{a^2\\sqrt3}{2}$
$P=\\frac{a^2(3+\\sqrt3)}{2}$`],points:[1,1,1,2],result:"$P=\\frac{a^{2}(3+\\sqrt{3})}{2}$",trap:"Przyjęcie, że $BDE$ ma bok $a$. Kusi, bo to sześcian o krawędzi $a$. Boki $BD$, $DE$ i $EB$ to przekątne ścian, czyli $a\\sqrt2$."},"ZBIOR-MMAP-P0-n66":{formula:"Wierzchołek paraboli: $x_w=\\frac{-b}{2a}$",steps:[`**Zapisz wzór na przychód**
Przychód to cena razy liczba sztuk:
$P(x)=x(2400-15x)$
$P(x)=-15x^2+2400x$`,`**Znajdź najlepszą cenę**
Ramiona paraboli idą w dół, więc największa wartość jest w wierzchołku:
$x_w=\\frac{-2400}{2\\cdot(-15)}=80$`,`**Oblicz największy przychód**
$P(80)=80\\cdot(2400-15\\cdot80)$
$P(80)=80\\cdot1200=96000$ zł`],points:[1,2,3],result:"Cena $80$ zł, przychód $96000$ zł",trap:"Szukanie największej wartości samej funkcji $f$. Kusi, bo jest podana w treści. Ona liczy sztuki, a przychód to sztuki razy cena."},"ZBIOR-MMAP-P0-n67":{formula:"Wierzchołek paraboli: $x_w=\\frac{-b}{2a}$",steps:[`**Odejmij narożne trójkąty**
Są dwie pary takich samych trójkątów prostokątnych:
$P=60-x(6-x)-x(10-x)$`,`**Uprość wzór**
$P(x)=60-6x+x^2-10x+x^2$
$P(x)=2x^2-16x+60$`,`**Ustal dziedzinę i wierzchołek**
Z treści $x\\ge3$ oraz $x<6$, więc $x\\in\\langle3,6)$.
$x_w=\\frac{16}{4}=4$
Liczba $4$ należy do dziedziny.`,`**Oblicz najmniejsze pole**
$P(4)=32-64+60=28$`],points:[1,2,3,4],result:"$x=4$, $P=28$",trap:"Policzenie każdego trójkąta tylko raz. Kusi, bo na rysunku powtarzają się te same długości. Trójkątów jest cztery: dwa o bokach $x$ i $6-x$ oraz dwa o bokach $x$ i $10-x$."},"ZBIOR-MMAP-P0-n68":{formula:"Wierzchołek paraboli: $x_w=\\frac{-b}{2a}$",steps:[`**Powiąż boki z podobieństwa**
$x$ to bok na przyprostokątnej $3$, a $y$ na przyprostokątnej $4$. Mały trójkąt u góry jest podobny do dużego:
$\\frac{3-x}{y}=\\frac34$`,`**Zapisz pole**
$y=4-\\frac43x$
$P(x)=x\\cdot y$
$P(x)=-\\frac43x^2+4x$, gdzie $x\\in(0,3)$`,`**Znajdź wierzchołek**
Ramiona idą w dół, więc pole jest największe w wierzchołku:
$x_w=\\frac{-4}{2\\cdot\\left(-\\frac43\\right)}=\\frac32$`,`**Oblicz drugi bok i pole**
$y=4-\\frac43\\cdot\\frac32=2$
$P=\\frac32\\cdot2=3$`],points:[1,2,3,4],result:"Wymiary $\\frac{3}{2}$ i $2$, pole $3$",trap:"Napisanie $\\frac{x}{y}=\\frac34$. Kusi, bo tak mają się boki dużego trójkąta. Prostokąt nie jest do niego podobny, podobny jest mały trójkąt o bokach $3-x$ i $y$."},"MMAP-P0-100-2209-n10-1":{steps:[`**Ustal, czego szukasz**
Zbiór wartości to wszystkie liczby $y$, które osiąga wykres. Patrzysz na oś pionową.`,`**Znajdź najniższy i najwyższy punkt**
Najniższy punkt wykresu ma $y=-4$.
Najwyższy punkt wykresu ma $y=4$.`,`**Zapisz przedział**
Wykres jest ciągły i oba punkty są zaznaczone pełną kropką, więc wynik to:
$[-4,4]$`],points:[0,0,1],result:"$[-4,\\,4]$",trap:"Zapisanie dziedziny $[-5,4)$ zamiast zbioru wartości. Kusi, bo ten przedział stoi w treści. Dziedzina to liczby na osi poziomej, a zadanie pyta o oś pionową, więc dostajesz 0 pkt."},"MMAP-P0-100-2209-n21":{formula:"Twierdzenie cosinusów: $c^2=a^2+b^2-2ab\\cos\\alpha$",steps:[`**Znajdź największy kąt**
Największy kąt leży naprzeciw najdłuższego boku, czyli boku o długości $8$. Oznacz go $\\alpha$.`,`**Zapisz twierdzenie cosinusów**
Po lewej stoi bok naprzeciw kąta $\\alpha$:
$8^2=6^2+7^2-2\\cdot6\\cdot7\\cdot\\cos\\alpha$`,`**Wylicz cosinus**
$64=36+49-84\\cos\\alpha$
$64=85-84\\cos\\alpha$
$84\\cos\\alpha=21$
$\\cos\\alpha=\\frac14$`],points:[0,1,2],result:"$\\cos\\alpha=\\frac{1}{4}$",trap:"Postawienie po lewej stronie innego boku niż $8$. Kusi, bo boki można wpisać w dowolnej kolejności. Liczysz wtedy cosinus innego kąta i nie odpowiadasz na pytanie zadania."},"MMAP-P0-100-2203-n10-2":{steps:[`**Znajdź miejsca zerowe**
Wykres przecina oś $x$ w punktach $x=-1$ i $x=3$.`,`**Wybierz część pod osią**
$f(x)\\le0$ oznacza wykres na osi $x$ lub pod nią. Tak jest na lewo od $-1$ i na prawo od $3$.`,`**Zapisz przedziały**
Znak $\\le$ włącza miejsca zerowe:
$x\\in(-\\infty,-1]\\cup[3,\\infty)$`],points:[0,0,1],result:"$(-\\infty,\\,-1]\\cup[3,\\,\\infty)$",trap:"Zapisanie przedziału $[-1,3]$. Kusi, bo to kawałek między miejscami zerowymi. Tam wykres leży nad osią, więc to rozwiązanie $f(x)\\ge0$ i dostajesz 0 pkt."},"ZBIOR-MMAP-P0-n25-3":{steps:[`**Zrozum nierówność**
$g(x)>h(x)$ oznacza, że wykres $g$ leży wyżej niż wykres $h$.`,`**Znajdź punkty przecięcia**
Wykresy $g$ i $h$ przecinają się dla $x=1$ i $x=6$.`,`**Zapisz przedział**
Między tymi punktami prosta leży nad hiperbolą. W samych punktach wartości są równe, więc je wyłączasz:
$(1,6)$`],points:[0,0,1],result:"$(1,\\,6)$",trap:"Domknięcie przedziału w $1$ i $6$. Kusi, bo to punkty przecięcia. Znak $>$ jest ostry, więc z nawiasem domkniętym dostajesz 0 pkt."},"MMAP-R0-100-2405-n1":{formula:"Stygnięcie kawy: $T(t)=(T_p-T_z)\\cdot k^{-t}+T_z$",steps:[`**Wyznacz stałą z pomiaru**
Temperatura początkowa to $T_p=80$, a otoczenia $T_z=20$.
Po $10$ minutach kawa ma $65$ stopni:
$65=(80-20)\\cdot k^{-10}+20$
$45=60\\cdot k^{-10}$
$k^{-10}=\\frac{45}{60}=\\frac{3}{4}$`,`**Zapisz temperaturę po kwadransie**
Następne pięć minut to chwila $t=15$.
$k^{-15}=\\left(k^{-10}\\right)^{1{,}5}$
$T(15)=60\\cdot\\left(\\frac{3}{4}\\right)^{1{,}5}+20$`,`**Oblicz i zaokrąglij**
Wykładnik $1{,}5$ to $1+\\frac{1}{2}$, więc mnożysz liczbę przez jej pierwiastek:
$\\left(\\frac{3}{4}\\right)^{1{,}5}=\\frac{3}{4}\\cdot\\frac{\\sqrt3}{2}=\\frac{3\\sqrt3}{8}$
$T(15)=60\\cdot\\frac{3\\sqrt3}{8}+20$
$T(15)=\\frac{45\\sqrt3}{2}+20\\approx58{,}97$
Do jedności to $59$.`],points:[1,1,2],result:"Około $59$ stopni Celsjusza.",trap:"Podstawienie $t=5$, bo pytanie mówi o następnych pięciu minutach. Kusi, ale czas $t$ liczysz od chwili początkowej, więc potrzebne jest $t=10+5=15$."},"MMAP-R0-100-2405-n2":{formula:"Różnica sześcianów: $a^3-b^3=(a-b)(a^2+ab+b^2)$",steps:[`**Rozłóż licznik na czynniki**
Po wstawieniu $x=2$ licznik i mianownik są równe $0$, więc najpierw przekształć ułamek.
$x^3-8=(x-2)(x^2+2x+4)$`,`**Skróć ułamek**
Dla $x\\neq2$:
$\\frac{(x-2)(x^2+2x+4)}{(x-2)^2}$
$=\\frac{x^2+2x+4}{x-2}$`,`**Sprawdź licznik i mianownik**
Licznik dąży do liczby dodatniej:
$x^2+2x+4\\to 4+4+4=12$
Piszesz $x\\to2^-$, więc $x$ jest trochę mniejsze od $2$. Wtedy $x-2$ jest ujemne i dąży do $0$.
Liczba bliska $12$ dzielona przez bardzo małą liczbę ujemną daje:
$\\lim_{x\\to2^-}\\frac{x^3-8}{(x-2)^2}=-\\infty$`],points:[0,1,2],result:"Granica jest równa $-\\infty$.",trap:"Wpisanie $+\\infty$. Kusi, bo w pierwotnym mianowniku stoi kwadrat, który jest dodatni. Licznik $x^3-8$ też dąży jednak do zera i jest ujemny, dlatego o znaku decydujesz dopiero po skróceniu."},"MMAP-R0-100-2405-n3":{formula:"Schemat Bernoulliego: $P(k)=\\binom{n}{k}p^kq^{n-k}$",steps:[`**Określ sukces i porażkę**
Sukces to opakowanie, które ma mniej niż $36\\%$ tłuszczu.
$p=0{,}01$
$q=1-p=0{,}99$
Liczba prób to $n=10$.`,`**Zapisz szukane prawdopodobieństwo**
Co najwyżej jedno to zero albo jeden sukces.
$P=P(0)+P(1)$
$P=\\binom{10}{0}\\cdot0{,}99^{10}+$
$+\\binom{10}{1}\\cdot0{,}01\\cdot0{,}99^{9}$`,`**Policz i zaokrąglij**
$\\binom{10}{0}=1$ oraz $\\binom{10}{1}=10$
$P=0{,}99^{10}+0{,}1\\cdot0{,}99^{9}$
Wyłącz $0{,}99^9$ przed nawias:
$P=0{,}99^9\\cdot(0{,}99+0{,}1)$
$P=0{,}99^9\\cdot1{,}09\\approx0{,}996$`],points:[1,2,3],result:"$P\\approx0{,}996$",trap:"Policzenie tylko przypadku z jednym takim opakowaniem. Kusi, bo w treści pada słowo jedno. Zwrot co najwyżej jedno obejmuje też zero, więc musisz dodać oba prawdopodobieństwa."},"MMAP-R0-100-2405-n4":{formula:"Styczna w punkcie: $a=f'(x_0)$",steps:[`**Uprość wzór i policz pochodną**
Podziel każdy wyraz licznika przez $x$:
$f(x)=x^2-3+\\frac{2}{x}$
Pochodna $\\frac{1}{x}$ to $-\\frac{1}{x^2}$, więc:
$f'(x)=2x-\\frac{2}{x^2}$`,`**Oblicz współczynnik kierunkowy**
Punkt styczności ma $x=2$.
$a=f'(2)=2\\cdot2-\\frac{2}{2^2}$
$a=4-\\frac{1}{2}=\\frac{7}{2}$`,`**Wyznacz drugi współczynnik**
Punkt $P$ leży na wykresie:
$f(2)=4-3+1=2$
Leży też na stycznej $y=ax+b$:
$2=\\frac{7}{2}\\cdot2+b$
$2=7+b$
$b=-5$`],points:[1,2,3],result:"$a=\\frac{7}{2}$ oraz $b=-5$",trap:"Przyjęcie, że $b=f(2)$. Kusi, bo to jedyna wartość funkcji w zadaniu. Liczba $f(2)=2$ to druga współrzędna punktu $P$, a $b$ wyliczasz dopiero z równania stycznej."},"MMAP-R0-100-2405-n5":{formula:"Zmiana podstawy: $\\log_a b=\\frac{\\log_c b}{\\log_c a}$",steps:[`**Zmień podstawę logarytmu**
W założeniu jest $\\log_4 3$, więc przejdź na podstawę $4$:
$\\log_{12}80=\\frac{\\log_4 80}{\\log_4 12}$`,`**Rozbij na sumy**
Zapisz $80=16\\cdot5$ oraz $12=4\\cdot3$.
Logarytm iloczynu to suma logarytmów.
$\\log_4 80=\\log_4 16+\\log_4 5$
$\\log_4 12=\\log_4 4+\\log_4 3$
$\\log_{12}80=\\frac{2+\\log_4 5}{1+\\log_4 3}$`,`**Wyraź brakujący logarytm**
Zamień podstawę na $5$:
$\\log_4 5=\\frac{\\log_5 5}{\\log_5 4}$
$\\log_5 5=1$ oraz $\\log_5 4=a$, więc:
$\\log_4 5=\\frac{1}{a}$`,`**Podstaw i dokończ dowód**
$\\log_4 3=b$
$\\log_{12}80=\\frac{2+\\frac{1}{a}}{1+b}$
Pomnóż licznik i mianownik przez $a$:
$\\log_{12}80=\\frac{2a+1}{a(1+b)}$
To należało wykazać.`],points:[1,2,2,3],result:"$\\log_{12}80=\\frac{2a+1}{a(1+b)}$, co należało wykazać.",trap:"Zapisanie $\\log_4 5=a$. Kusi, bo $\\log_5 4=a$ wygląda bardzo podobnie. Podstawa i liczba są tu zamienione miejscami, więc $\\log_4 5=\\frac{1}{a}$."},"MMAP-R0-100-2405-n6":{formula:"Liczba ustawień $n$ różnych elementów: $n!$",steps:[`**Policz wszystkie układy cyfr**
Cyfry nieparzyste to $1,3,5,7,9$. Parzyste to $0,2,4,6,8$.
Wybierasz $3$ nieparzyste i $2$ parzyste. Potem ustawiasz $5$ różnych cyfr:
$\\binom{5}{3}\\cdot\\binom{5}{2}\\cdot5!$
$=10\\cdot10\\cdot120=12000$
Są tu też układy z zerem na początku.`,`**Policz układy z zerem na początku**
Taki układ nie jest liczbą pięciocyfrową.
Zero stoi na pierwszym miejscu i jest jedną z dwóch cyfr parzystych.
Wybierasz $3$ nieparzyste i $1$ parzystą z $2,4,6,8$, a potem ustawiasz $4$ cyfry:
$\\binom{5}{3}\\cdot\\binom{4}{1}\\cdot4!$
$=10\\cdot4\\cdot24=960$`,`**Odejmij niepoprawne układy**
$12000-960=11040$`],points:[1,2,3],result:"Takich liczb jest $11040$.",trap:"Zostawienie wyniku $12000$. Kusi, bo wybór cyfr i ich ustawienie wyglądają na komplet. Liczba nie może jednak zaczynać się od zera, więc te układy trzeba odjąć."},"MMAP-R0-100-2405-n7":{formula:"Ciąg geometryczny $(x,y,z)$: $y^2=x\\cdot z$",steps:[`**Użyj ciągu arytmetycznego**
$r$ to różnica ciągu arytmetycznego. Pierwszy wyraz to $x$, drugi $y$, a szósty $z$.
$y=x+r$
$z=x+5r$
Suma wyrazów jest równa $105$:
$x+(x+r)+(x+5r)=105$`,`**Zapisz wszystko przez różnicę**
$3x+6r=105$
$x=35-2r$
$y=x+r=35-r$
$z=x+5r=35+3r$`,`**Użyj ciągu geometrycznego**
$y^2=x\\cdot z$
$(35-r)^2=(35-2r)(35+3r)$
$1225-70r+r^2=$
$=1225+35r-6r^2$
$7r^2-105r=0$`,`**Wybierz właściwą różnicę**
$7r(r-15)=0$
$r=0$ lub $r=15$
Dla $r=0$ wszystkie wyrazy są równe, a ciąg ma być rosnący. Zostaje $r=15$.
$x=35-30=5$
$y=35-15=20$
$z=35+45=80$`],points:[1,2,3,4],result:"$x=5$, $y=20$, $z=80$",trap:"Przyjęcie, że $z=x+2r$, bo $z$ jest trzecią liczbą w trójce. W ciągu arytmetycznym $z$ to szósty wyraz, więc $z=x+5r$."},"MMAP-R0-100-2405-n8":{steps:[`**Poprowadź dwusieczną kąta**
Oznacz $a=|BC|$, $b=|AC|$, $c=|AB|$ oraz $\\alpha=|\\angle BAC|$. Wtedy $|\\angle ABC|=2\\alpha$.
Dwusieczna kąta $ABC$ przecina bok $AC$ w punkcie $D$.
$|\\angle CBD|=\\alpha=|\\angle BAC|$
Trójkąty $CBD$ i $CAB$ mają też wspólny kąt $C$, więc są podobne.`,`**Zapisz pierwszą proporcję**
Porównaj odpowiednie boki:
$\\frac{|CD|}{|BC|}=\\frac{|BC|}{|AC|}$
$\\frac{|CD|}{a}=\\frac{a}{b}$
$|CD|=\\frac{a^2}{b}$`,`**Wyznacz drugi kawałek boku**
Z tego samego podobieństwa:
$\\frac{|BD|}{|AB|}=\\frac{|BC|}{|AC|}$
$|BD|=\\frac{ac}{b}$
W trójkącie $ABD$ kąty przy $A$ i przy $B$ mają miarę $\\alpha$. To trójkąt równoramienny, więc:
$|AD|=|BD|=\\frac{ac}{b}$`,`**Dodaj kawałki boku**
Punkt $D$ dzieli bok $AC$:
$|AD|+|CD|=|AC|$
$\\frac{ac}{b}+\\frac{a^2}{b}=b$
Pomnóż przez $b$:
$ac+a^2=b^2$
Czyli $|AC|^2=|BC|^2+|AB|\\cdot|BC|$. To należało wykazać.`],points:[1,2,3,4],result:"$|AC|^2=|BC|^2+|AB|\\cdot|BC|$, co należało wykazać.",trap:"Sprawdzenie wzoru na jednym trójkącie, na przykład o kątach $30$, $60$ i $90$ stopni. Kusi, bo rachunek wychodzi od razu. To tylko przykład, a dowód musi działać dla każdego takiego trójkąta."},"MMAP-R0-100-2405-n9":{formula:"Środkowe trójkąta dzielą się w stosunku $2:1$, licząc od wierzchołka",steps:[`**Znajdź podział przekątnej**
$G$ to punkt przecięcia przekątnych, więc jest środkiem $AC$ i $BD$.
W trójkącie $ACD$ odcinki $AE$ i $DG$ to środkowe. Przecinają się w $F$.
Dlatego:
$|DF|:|FG|=2:1$`,`**Oblicz odcinek na przekątnej**
Przekątna kwadratu ma długość $a\\sqrt2$.
$|DG|=\\frac{a\\sqrt2}{2}$
$|FG|=\\frac{1}{3}|DG|=\\frac{a\\sqrt2}{6}$`,`**Oblicz pole trójkąta**
Przekątne kwadratu są prostopadłe, więc trójkąt $AGF$ ma kąt prosty przy $G$.
$|AG|=\\frac{a\\sqrt2}{2}$
$P_{AGF}=\\frac{1}{2}\\cdot|AG|\\cdot|FG|$
$P_{AGF}=\\frac{1}{2}\\cdot\\frac{a\\sqrt2}{2}\\cdot\\frac{a\\sqrt2}{6}$
$P_{AGF}=\\frac{a^2}{12}$`,`**Oblicz pole czworokąta**
$E$ to środek $CD$, więc $|CE|=\\frac{a}{2}$. Wysokość trójkąta $ACE$ z $A$ to $a$.
$P_{ACE}=\\frac{1}{2}\\cdot\\frac{a}{2}\\cdot a=\\frac{a^2}{4}$
Od tego pola odejmij trójkąt $AGF$:
$P_{CEFG}=\\frac{a^2}{4}-\\frac{a^2}{12}$
$P_{CEFG}=\\frac{a^2}{6}$`],points:[1,2,3,4],result:"$P_{AGF}=\\frac{a^2}{12}$ oraz $P_{CEFG}=\\frac{a^2}{6}$",trap:"Przyjęcie, że $F$ dzieli przekątną na inne części, na przykład na połowy, bo tak wygląda na rysunku. Gdy całe rozwiązanie opiera się na złym stosunku, CKE daje $0$ pkt."},"MMAP-R0-100-2405-n10":{formula:"Sinus kąta podwojonego: $\\sin 2\\alpha=2\\sin\\alpha\\cos\\alpha$",steps:[`**Zmień lewą stronę**
Zastosuj wzór dla $\\alpha=2x$:
$\\sin4x=2\\sin2x\\cos2x$
Równanie ma teraz postać:
$2\\sin2x\\cos2x-\\sin2x=$
$=4\\cos^2x-3$`,`**Zmień prawą stronę**
Ze wzoru $\\cos2x=2\\cos^2x-1$ masz:
$4\\cos^2x=2\\cos2x+2$
$4\\cos^2x-3=2\\cos2x-1$
Po wyłączeniu $\\sin2x$ po lewej:
$\\sin2x(2\\cos2x-1)=$
$=2\\cos2x-1$`,`**Zapisz iloczyn**
Przenieś wszystko na lewo. Nie dziel przez nawias, bo może być równy $0$.
$\\sin2x(2\\cos2x-1)-$
$-(2\\cos2x-1)=0$
$(2\\cos2x-1)(\\sin2x-1)=0$`,`**Rozwiąż równanie z sinusem**
$\\sin2x=1$
$2x=\\frac{\\pi}{2}+2k\\pi$
$x=\\frac{\\pi}{4}+k\\pi$
Liczba $k$ jest całkowita. W przedziale $[0,2\\pi]$ leżą:
$x=\\frac{\\pi}{4}$ i $x=\\frac{5\\pi}{4}$`,`**Rozwiąż równanie z cosinusem**
$\\cos2x=\\frac{1}{2}$
$2x=\\frac{\\pi}{3}+2k\\pi$ lub
$2x=-\\frac{\\pi}{3}+2k\\pi$
$x=\\frac{\\pi}{6}+k\\pi$ lub $x=-\\frac{\\pi}{6}+k\\pi$
W przedziale $[0,2\\pi]$ leżą:
$\\frac{\\pi}{6}$, $\\frac{5\\pi}{6}$, $\\frac{7\\pi}{6}$, $\\frac{11\\pi}{6}$`],points:[1,2,3,4,5],result:"$x\\in\\left\\{\\frac{\\pi}{6},\\frac{\\pi}{4},\\frac{5\\pi}{6},\\frac{7\\pi}{6},\\frac{5\\pi}{4},\\frac{11\\pi}{6}\\right\\}$",trap:"Podzielenie obu stron przez $2\\cos2x-1$. Kusi, bo ten nawias stoi po obu stronach. Wtedy gubisz cztery rozwiązania z równania $\\cos2x=\\frac{1}{2}$."},"MMAP-R0-100-2405-n11":{formula:"Odległość punktów: $d^2=(x_2-x_1)^2+(y_2-y_1)^2$",steps:[`**Zapisz środek i pole czworokąta**
$S$ leży na prostej $y=x+1$, więc $S=(x,x+1)$.
Promień do punktu styczności jest prostopadły do stycznej. Trójkąty $ABS$ i $ACS$ są prostokątne i przystające.
Oznacz $m=|AB|$. Wtedy:
$P_{ABSC}=2\\cdot\\frac{1}{2}\\cdot m\\cdot\\sqrt5=m\\sqrt5$`,`**Oblicz długość stycznej**
$m\\sqrt5=15$
$m=\\frac{15}{\\sqrt5}=3\\sqrt5$`,`**Ułóż równanie na odległość**
W trójkącie prostokątnym $ABS$:
$|AS|^2=m^2+(\\sqrt5)^2$
$|AS|^2=45+5=50$
Punkt $A=(1,2)$, więc:
$(x-1)^2+(x+1-2)^2=50$`,`**Rozwiąż równanie**
Oba nawiasy to $x-1$.
$2(x-1)^2=50$
$(x-1)^2=25$
$x-1=5$ lub $x-1=-5$
$x=6$ lub $x=-4$`,`**Zapisz oba punkty**
Druga współrzędna to $x+1$.
$S=(6,7)$ lub $S=(-4,-3)$`],points:[1,2,3,4,5],result:"$S=(6,7)$ lub $S=(-4,-3)$",trap:"Zapisanie tylko $S=(6,7)$. Kusi, bo z równania $(x-1)^2=25$ łatwo wziąć sam dodatni pierwiastek. Zadanie każe rozważyć wszystkie przypadki: za jeden punkt z obiema współrzędnymi dostajesz $4$ pkt z $5$."},"MMAP-R0-100-2405-n12":{formula:"Wzory Viète'a: $x_1+x_2=-\\frac{b}{a}$, $x_1x_2=\\frac{c}{a}$",steps:[`**Zapewnij dwa różne rozwiązania**
Potrzebujesz $\\Delta>0$.
$\\Delta=(3m+1)^2-$
$-4(2m^2+m+1)$
$\\Delta=m^2+2m-3$
$\\Delta=(m-1)(m+3)>0$
$m\\in(-\\infty,-3)\\cup(1,\\infty)$`,`**Przekształć warunek**
Oznacz $s=x_1+x_2$ oraz $p=x_1x_2$.
$x_1^3+x_2^3=s^3-3ps$
Lewa strona warunku to:
$s^3-3ps+3p(s-3)$
$=s^3-9p$`,`**Wstaw wzory Viète'a**
$s=3m+1$
$p=2m^2+m+1$
Nierówność ma postać:
$(3m+1)^3-9(2m^2+m+1)\\le$
$\\le 3m-7$`,`**Rozłóż na czynniki**
Po rozwinięciu i przeniesieniu na lewo:
$27m^3+9m^2-3m-1\\le0$
Grupuj wyrazy:
$9m^2(3m+1)-(3m+1)\\le0$
$(3m+1)(9m^2-1)\\le0$
$(3m+1)^2(3m-1)\\le0$`,`**Rozwiąż nierówność**
Kwadrat nie jest ujemny. Dla $m=-\\frac{1}{3}$ lewa strona jest równa $0$.
Poza tym o znaku decyduje $3m-1\\le0$.
$m\\in\\left(-\\infty,\\frac{1}{3}\\right]$`,`**Połącz oba warunki**
Bierzesz część wspólną zbiorów:
$(-\\infty,-3)\\cup(1,\\infty)$
$\\left(-\\infty,\\frac{1}{3}\\right]$
Zostaje $m\\in(-\\infty,-3)$.`],points:[1,2,3,4,5,6],result:"$m\\in(-\\infty,-3)$",trap:"Zapisanie $\\Delta\\ge0$. Kusi, bo równanie z $\\Delta=0$ też ma rozwiązanie. Zadanie wymaga dwóch różnych rozwiązań, a za warunek $\\Delta\\ge0$ etap z deltą daje $0$ pkt."},"MMAP-R0-100-2405-n13-1":{formula:"Objętość graniastosłupa: $V=P_p\\cdot H$",steps:[`**Wyznacz wysokość z objętości**
Podstawą jest trójkąt równoboczny o boku $a$:
$P_p=\\frac{a^2\\sqrt3}{4}$
$H$ to wysokość graniastosłupa.
$3456=\\frac{a^2\\sqrt3}{4}\\cdot H$
$H=\\frac{13824}{a^2\\sqrt3}=\\frac{4608\\sqrt3}{a^2}$`,`**Zapisz pole powierzchni**
Są dwie podstawy i trzy prostokątne ściany boczne o bokach $a$ i $H$.
$P=2\\cdot\\frac{a^2\\sqrt3}{4}+3aH$`,`**Podstaw wysokość**
$P=\\frac{a^2\\sqrt3}{2}+3a\\cdot\\frac{4608\\sqrt3}{a^2}$
Skróć $a$ i pomnóż $3\\cdot4608=13824$:
$P(a)=\\frac{a^2\\sqrt3}{2}+\\frac{13824\\sqrt3}{a}$
To należało wykazać.`],points:[1,1,2],result:"$P(a)=\\frac{a^2\\sqrt3}{2}+\\frac{13824\\sqrt3}{a}$, co należało wykazać.",trap:"Sprawdzenie wzoru tylko dla $a=8\\sqrt3$, bo ta liczba jest w treści. Kusi, bo rachunek robi się na samych liczbach. Wzór ma działać dla każdej długości $a$, a za sam ten przypadek CKE daje $0$ pkt."},"MMAP-R0-100-2405-n13-2":{formula:"Pochodne: $(a^2)'=2a$ oraz $\\left(\\frac{1}{a}\\right)'=-\\frac{1}{a^2}$",steps:[`**Policz pochodną pola**
Liczby z pierwiastkiem traktuj jak zwykłe stałe.
$P'(a)=a\\sqrt3-\\frac{13824\\sqrt3}{a^2}$`,`**Znajdź miejsce zerowe**
$a\\sqrt3-\\frac{13824\\sqrt3}{a^2}=0$
Pomnóż przez $a^2$ i podziel przez $\\sqrt3$:
$a^3=13824$
$a=24$
Dziedzina to $\\left(0,8\\sqrt3\\right]$, a $8\\sqrt3\\approx13{,}86$. Liczba $24$ do niej nie należy.`,`**Zbadaj znak pochodnej**
Zapisz pochodną jako jeden ułamek:
$P'(a)=\\frac{\\sqrt3(a^3-13824)}{a^2}$
W dziedzinie $a<24$, więc $a^3<13824$ i $P'(a)<0$.
Funkcja maleje w całym przedziale. Najmniejszą wartość ma na prawym końcu, dla $a=8\\sqrt3$.`,`**Oblicz najmniejsze pole**
$a^2=64\\cdot3=192$
$P(8\\sqrt3)=\\frac{192\\sqrt3}{2}+\\frac{13824\\sqrt3}{8\\sqrt3}$
$P(8\\sqrt3)=96\\sqrt3+1728$`],points:[1,2,3,4],result:"$a=8\\sqrt3$, a najmniejsze pole to $96\\sqrt3+1728$.",trap:"Podanie $a=24$ jako odpowiedzi. Kusi, bo tu zeruje się pochodna. Ta liczba nie należy do dziedziny, więc najmniejszej wartości szukasz na końcu przedziału."},"MMAP-R0-100-2306-n1":{formula:"Własność logarytmu: $a^{\\log_a b}=b$",steps:[`**Oblicz pierwszą liczbę**
Zapisz $4$ jako $2^2$:
$a=4^{\\log_2 45}=\\left(2^{\\log_2 45}\\right)^2$
$a=45^2=2025$`,`**Oblicz drugą liczbę**
Zamień podstawę $9$ na $3$:
$\\log_9 2023=\\frac{\\log_3 2023}{\\log_3 9}$
$\\log_3 9=2$, więc:
$\\log_9 2023=\\frac{\\log_3 2023}{2}$
$b=\\log_3 2023:\\frac{\\log_3 2023}{2}=2$`,`**Odejmij liczby**
$a-b=2025-2=2023$`],points:[1,1,2],result:"$a-b=2023$",trap:"Zapisanie $a=2\\cdot45=90$. Kusi, bo liczba $4$ kojarzy się z dwukrotnością liczby $2$. Dwójka z $4=2^2$ trafia do wykładnika, więc $45$ trzeba podnieść do kwadratu."},"MMAP-R0-100-2306-n2":{formula:"Liczba ustawień $n$ osób w kolejce: $n!$",steps:[`**Policz wszystkie ustawienia**
$n$ różnych osób możesz ustawić na $n!$ sposobów.`,`**Policz ustawienia z trójką obok siebie**
Potraktuj Anię i dwoje znajomych jak jedną osobę. Ustawiasz wtedy $n-2$ „osoby”:
$(n-2)!$
W środku trójki możliwych kolejności jest $3!=6$. Razem:
$6\\cdot(n-2)!$`,`**Ułóż równanie**
Wszystkich ustawień jest $12$ razy więcej:
$n!=12\\cdot6\\cdot(n-2)!$`,`**Rozwiąż równanie**
$n!=(n-2)!\\cdot(n-1)\\cdot n$
Podziel obie strony przez $(n-2)!$:
$n(n-1)=72$
$n^2-n-72=0$
$(n-9)(n+8)=0$
Liczba osób jest dodatnia, więc $n=9$.`],points:[1,1,2,3],result:"$n=9$",trap:"Pominięcie czynnika $3!$. Kusi, bo trójkę traktujesz jak jedną osobę i na tym kończysz. Te trzy osoby mogą jeszcze zamieniać się miejscami między sobą."},"MMAP-R0-100-2306-n3":{formula:"Schemat Bernoulliego: $P(k)=\\binom{n}{k}p^kq^{n-k}$",steps:[`**Określ dane**
Sukces to dzień z awarią.
$n=7$, $p=0{,}1$, $q=0{,}9$
Co najwyżej dwa takie dni to $k=0$, $1$ lub $2$.`,`**Zapisz sumę prawdopodobieństw**
$P(A)=P(0)+P(1)+P(2)$
$P(0)=0{,}9^7$
$P(1)=\\binom{7}{1}\\cdot0{,}1\\cdot0{,}9^6$
$P(2)=\\binom{7}{2}\\cdot0{,}1^2\\cdot0{,}9^5$`,`**Policz i zaokrąglij**
$\\binom{7}{1}=7$ oraz $\\binom{7}{2}=21$
Wyłącz $0{,}9^5$ przed nawias:
$P(A)=0{,}9^5\\cdot$
$\\cdot(0{,}81+0{,}63+0{,}21)$
$P(A)=0{,}9^5\\cdot1{,}65$
$P(A)\\approx0{,}97$`],points:[1,2,3],result:"$P(A)\\approx0{,}97$",trap:"Policzenie tylko $P(2)$. Kusi, bo w treści pada liczba dwa. Co najwyżej dwa dni to także brak awarii i jeden dzień z awarią."},"MMAP-R0-100-2306-n4":{formula:"Styczna: $y=f'(x_0)(x-x_0)+f(x_0)$",steps:[`**Oblicz pierwszą współrzędną punktu**
Punkt $P$ leży na wykresie, więc $f(x_0)=18$:
$2x_0^3-4x_0^2+9x_0-18=0$
Grupuj wyrazy:
$2x_0^2(x_0-2)+9(x_0-2)=0$
$(x_0-2)(2x_0^2+9)=0$
Drugi nawias jest zawsze dodatni, więc $x_0=2$.`,`**Policz pochodną**
$f'(x)=6x^2-8x+9$`,`**Zapisz równanie stycznej**
Współczynnik kierunkowy:
$f'(2)=24-16+9=17$
Styczna przechodzi przez $P=(2,18)$:
$y=17(x-2)+18$
$y=17x-16$`],points:[1,2,3],result:"$x_0=2$, a styczna to $y=17x-16$.",trap:"Podstawienie $18$ w miejsce $x$, czyli liczenie $f(18)$. Kusi, bo to jedyna liczba podana przy punkcie. Liczba $18$ to wartość funkcji, więc rozwiązujesz równanie $f(x_0)=18$."},"MMAP-R0-100-2306-n5":{steps:[`**Przenieś wszystko na jedną stronę**
$a^2+\\frac{16}{a}-12\\ge0$
Sprowadź do wspólnego mianownika $a$:
$\\frac{a^3-12a+16}{a}\\ge0$`,`**Rozłóż licznik na czynniki**
Dla $a=2$ licznik jest równy $0$, bo $8-24+16=0$.
Dzielisz go więc przez $a-2$:
$a^3-12a+16=$
$=(a-2)(a^2+2a-8)$
$=(a-2)^2(a+4)$
Nierówność ma postać:
$\\frac{(a-2)^2(a+4)}{a}\\ge0$`,`**Uzasadnij znak ułamka**
Z założenia $a>0$.
Kwadrat $(a-2)^2$ nie jest ujemny.
Liczba $a+4$ jest dodatnia i mianownik $a$ też.
Ułamek nie jest więc ujemny. To dowodzi, że $a^2+\\frac{16}{a}\\ge12$.`],points:[1,2,3],result:"$a^2+\\frac{16}{a}\\ge12$ dla każdego $a>0$, co należało wykazać.",trap:"Pominięcie słów o tym, że $a>0$. Kusi, bo postać z kwadratem wygląda jak gotowy dowód. Znak $a+4$ i mianownika wynika właśnie z założenia i bez niego nie masz trzeciego punktu."},"MMAP-R0-100-2306-n6":{formula:"Odcinki stycznych z jednego punktu do okręgu są równe",steps:[`**Oznacz najkrótszy odcinek**
$x=|BP|$
Z punktu $B$ wychodzą styczne do punktów $P$ i $D$, więc:
$|BD|=|BP|=x$`,`**Wyraź pozostałe odcinki**
$|CD|=2\\cdot|BD|=2x$
Z punktu $C$: $|CQ|=|CD|=2x$
$|AQ|=5\\cdot|BP|=5x$
Z punktu $A$: $|AP|=|AQ|=5x$`,`**Porównaj dwa boki trójkąta**
$|AC|=|AQ|-|CQ|$
$|AC|=5x-2x=3x$
$|BC|=|BD|+|CD|$
$|BC|=x+2x=3x$
Czyli $|AC|=|BC|$, więc trójkąt $ABC$ jest równoramienny. To należało wykazać.`],points:[1,2,3],result:"$|AC|=|BC|$, więc trójkąt $ABC$ jest równoramienny.",trap:"Uznanie, że trójkąt jest równoramienny, bo tak wygląda na rysunku. Kusi, bo boki $AC$ i $BC$ wydają się równe. Rysunek nie jest dowodem: musisz obliczyć obie długości i wskazać, że korzystasz z równości odcinków stycznych."},"MMAP-R0-100-2306-n7":{formula:"Suma szeregu geometrycznego: $S=\\frac{a_1}{1-q}$ dla $|q|<1$",steps:[`**Znajdź iloraz szeregu**
Pierwszy wyraz to $a_1=2x$. Iloraz to drugi wyraz podzielony przez pierwszy:
$q=-\\frac{6x}{x-1}:2x$
$q=-\\frac{3}{x-1}$`,`**Zapisz warunek istnienia sumy**
Potrzebujesz $|q|<1$:
$\\frac{3}{|x-1|}<1$
$|x-1|>3$
$x-1<-3$ lub $x-1>3$
$x\\in(-\\infty,-2)\\cup(4,\\infty)$`,`**Ułóż równanie na sumę**
$\\frac{2x}{1+\\frac{3}{x-1}}=\\frac{15}{2}$
Mianownik to $\\frac{x+2}{x-1}$, więc:
$\\frac{2x(x-1)}{x+2}=\\frac{15}{2}$`,`**Rozwiąż i sprawdź warunek**
Pomnóż na krzyż:
$4x(x-1)=15(x+2)$
$4x^2-19x-30=0$
$\\Delta=361+480=841$
$\\sqrt\\Delta=29$
$x=\\frac{19-29}{8}=-\\frac{5}{4}$ lub $x=6$
Liczba $-\\frac{5}{4}$ nie należy do znalezionego zbioru. Zostaje $x=6$.`],points:[1,2,3,4],result:"$x=6$",trap:"Zostawienie obu pierwiastków równania. Kusi, bo oba wychodzą z poprawnego rachunku. Dla $x=-\\frac{5}{4}$ masz $|q|>1$ i suma nie istnieje, a bez warunku zbieżności dostajesz najwyżej $2$ pkt."},"MMAP-R0-100-2306-n8":{formula:"Wzór redukcyjny: $\\cos x=\\sin\\left(\\frac{\\pi}{2}-x\\right)$",steps:[`**Zostaw jedną funkcję**
Zamień cosinus na sinus:
$\\sin5x+\\sin\\left(\\frac{\\pi}{2}-x\\right)=0$`,`**Zapisz równość sinusów**
Masz $\\sin5x=-\\sin\\left(\\frac{\\pi}{2}-x\\right)$.
Sinus jest nieparzysty: $-\\sin t=\\sin(-t)$.
$\\sin5x=\\sin\\left(x-\\frac{\\pi}{2}\\right)$`,`**Rozwiąż równanie**
Sinusy są równe, gdy kąty różnią się o $2k\\pi$ albo sumują się do $\\pi+2k\\pi$. Liczba $k$ jest całkowita.
Pierwszy przypadek:
$5x=x-\\frac{\\pi}{2}+2k\\pi$
$x=-\\frac{\\pi}{8}+\\frac{k\\pi}{2}$
Drugi przypadek:
$5x=\\pi-x+\\frac{\\pi}{2}+2k\\pi$
$x=\\frac{\\pi}{4}+\\frac{k\\pi}{3}$`,`**Wybierz liczby z przedziału**
Przedział to $\\left[-\\frac{\\pi}{2},\\frac{\\pi}{2}\\right]$.
Z pierwszej serii:
$-\\frac{\\pi}{8}$, $\\frac{3\\pi}{8}$
Z drugiej serii:
$-\\frac{5\\pi}{12}$, $-\\frac{\\pi}{12}$, $\\frac{\\pi}{4}$`],points:[1,2,3,4],result:"$x\\in\\left\\{-\\frac{5\\pi}{12},-\\frac{\\pi}{8},-\\frac{\\pi}{12},\\frac{\\pi}{4},\\frac{3\\pi}{8}\\right\\}$",trap:"Zapisanie tylko pierwszego przypadku, czyli równości kątów. Kusi, bo równe sinusy kojarzą się z równymi kątami. Gubisz wtedy całą serię $\\frac{\\pi}{4}+\\frac{k\\pi}{3}$."},"MMAP-R0-100-2306-n9":{formula:"Wysokość z kąta prostego: $|CD|^2=|AD|\\cdot|DB|$",steps:[`**Sprawdź, czym jest bok trójkąta**
Środek okręgu to $S=(1,2)$, a promień to $5$.
Wstaw $S$ do równania prostej:
$4\\cdot1-3\\cdot2+2=0$
Prosta $AB$ przechodzi przez środek, więc $AB$ jest średnicą i $|AB|=10$.`,`**Podziel bok w podanym stosunku**
$|AD|=4\\cdot|DB|$
$|AD|+|DB|=10$
$5\\cdot|DB|=10$
$|DB|=2$ i $|AD|=8$`,`**Oblicz wysokość**
Kąt $ACB$ jest oparty na średnicy, więc ma $90^\\circ$.
$|CD|^2=8\\cdot2=16$
$|CD|=4$`,`**Oblicz pole**
$P=\\frac{1}{2}\\cdot|AB|\\cdot|CD|$
$P=\\frac{1}{2}\\cdot10\\cdot4=20$`],points:[1,2,3,4],result:"$P=20$",trap:"Przyjęcie, że $|AD|=4$ i $|DB|=1$, bo w treści jest stosunek $4$ do $1$. Kusi, ale cały bok ma długość $10$, więc dzielisz go na pięć równych części po $2$."},"MMAP-R0-100-2306-n10":{formula:"Wzory Viète'a: $x_1+x_2=-\\frac{b}{a}$, $x_1x_2=\\frac{c}{a}$",steps:[`**Zapewnij dwa różne rozwiązania**
Równanie ma być kwadratowe, więc $m\\neq0$. Do tego $\\Delta>0$.
$\\Delta=(m+1)^2-4m(3-2m)$
$\\Delta=9m^2-10m+1$
$\\Delta=(m-1)(9m-1)>0$
$m\\in\\left(-\\infty,\\frac{1}{9}\\right)\\cup(1,\\infty)$`,`**Przekształć warunek**
$\\frac{1}{x_1^2}+\\frac{1}{x_2^2}=\\frac{x_1^2+x_2^2}{(x_1x_2)^2}$
Oznacz $s=x_1+x_2$ i $p=x_1x_2$:
$\\frac{s^2-2p}{p^2}<1$
Pierwiastki są różne od zera, więc $p\\neq0$ i $p^2>0$:
$s^2-2p<p^2$`,`**Wstaw wzory Viète'a**
$s=\\frac{m+1}{m}$
$p=\\frac{3-2m}{m}$
Warunek $p\\neq0$ daje $m\\neq\\frac{3}{2}$.
Po pomnożeniu przez $m^2>0$:
$(m+1)^2-2m(3-2m)<$
$<(3-2m)^2$`,`**Rozwiąż nierówność**
Po uporządkowaniu:
$m^2+8m-8<0$
$\\Delta_m=64+32=96$
$\\sqrt{96}=4\\sqrt6$
$m\\in(-4-2\\sqrt6,-4+2\\sqrt6)$`,`**Połącz wszystkie warunki**
$-4+2\\sqrt6\\approx0{,}9$, więc ta liczba leży między $\\frac{1}{9}$ a $1$.
Bierzesz część wspólną i usuwasz $m=0$:
$m\\in(-4-2\\sqrt6,0)\\cup\\left(0,\\frac{1}{9}\\right)$`],points:[1,2,3,4,5],result:"$m\\in(-4-2\\sqrt6,0)\\cup\\left(0,\\frac{1}{9}\\right)$",trap:"Zapomnienie o $m\\neq0$. Kusi, bo $0$ leży w środku rozwiązania obu nierówności. Dla $m=0$ równanie jest liniowe i ma tylko jedno rozwiązanie, a bez tego warunku dostajesz najwyżej $4$ pkt z $5$."},"MMAP-R0-100-2306-n11":{formula:"Ciąg geometryczny: $b^2=ac$. Arytmetyczny: środkowy wyraz to średnia sąsiednich",steps:[`**Użyj ciągu arytmetycznego**
Z warunku $c-b=6$ masz $c=b+6$.
W ciągu $(2a,2b,c+1)$:
$2\\cdot2b=2a+c+1$
$4b=2a+b+7$`,`**Zapisz wszystko przez jedną literę**
$b=\\frac{2a+7}{3}$
$c=b+6=\\frac{2a+25}{3}$`,`**Użyj ciągu geometrycznego**
$b^2=ac$
$\\left(\\frac{2a+7}{3}\\right)^2=a\\cdot\\frac{2a+25}{3}$
Pomnóż przez $9$:
$(2a+7)^2=3a(2a+25)$`,`**Rozwiąż równanie**
$4a^2+28a+49=6a^2+75a$
$2a^2+47a-49=0$
$\\Delta=2209+392=2601$
$\\sqrt\\Delta=51$
$a=1$ lub $a=-\\frac{49}{2}$`,`**Wybierz wyrazy dodatnie**
Wyrazy mają być dodatnie, więc $a=1$.
$b=\\frac{2+7}{3}=3$
$c=3+6=9$`],points:[1,2,3,4,5],result:"$a=1$, $b=3$, $c=9$",trap:"Napisanie $2b=\\frac{a+c}{2}$ dla drugiego ciągu. Kusi, bo litery $a$, $b$, $c$ są te same. Wyrazy ciągu arytmetycznego to $2a$, $2b$ i $c+1$, więc $2b=\\frac{2a+c+1}{2}$."},"MMAP-R0-100-2306-n12":{formula:"Przecinające się cięciwy: $|AE|\\cdot|CE|=|BE|\\cdot|DE|$",steps:[`**Oblicz odcinki na średnicy**
Kąt $BAD$ jest prosty, więc $BD$ jest średnicą:
$|BD|=2\\cdot4=8$
$|BE|=3\\cdot|DE|$, więc $|DE|=2$ i $|BE|=6$.
$|AE|=\\frac{|BD|}{2}=4$`,`**Poprowadź wysokość**
$S$ to środek okręgu, więc $|SD|=|SA|=4$ i $|ES|=4-2=2$.
W trójkącie $AES$ masz $|AE|=|AS|=4$. Wysokość $AP$ dzieli więc $ES$ na połowy:
$|EP|=|PS|=1$
$|AP|^2=4^2-1^2=15$`,`**Oblicz dwa pierwsze boki**
$|PB|=6-1=5$
$|PD|=2+1=3$
$|AB|^2=15+25=40$
$|AB|=2\\sqrt{10}$
$|AD|^2=15+9=24$
$|AD|=2\\sqrt6$`,`**Oblicz drugą część przekątnej**
Dla przecinających się cięciw:
$4\\cdot|CE|=6\\cdot2$
$|CE|=3$`,`**Użyj podobieństwa trójkątów**
Kąty przy $E$ są wierzchołkowe, a kąty wpisane na tym samym łuku są równe.
Trójkąty $DEC$ i $AEB$ są podobne:
$\\frac{|CD|}{|AB|}=\\frac{|DE|}{|AE|}=\\frac{1}{2}$
$|CD|=\\sqrt{10}$
Trójkąty $BEC$ i $AED$ też są podobne:
$\\frac{|BC|}{|AD|}=\\frac{|BE|}{|AE|}=\\frac{3}{2}$
$|BC|=3\\sqrt6$`],points:[1,2,3,4,5],result:"$|AB|=2\\sqrt{10}$, $|BC|=3\\sqrt6$, $|CD|=\\sqrt{10}$, $|AD|=2\\sqrt6$",trap:"Przyjęcie, że $|DE|=1$, bo $|BE|$ jest trzy razy dłuższy. Kusi, ale cała przekątna ma długość $8$, więc $|DE|=2$. Z takim błędem dostajesz najwyżej $3$ pkt z $5$."},"MMAP-R0-100-2306-n13":{formula:"Objętość graniastosłupa: $V=P_p\\cdot H$",steps:[`**Powiąż krawędź z wysokością**
$a$ to krawędź podstawy, $h$ to wysokość.
$|OD|$ to połowa przekątnej kwadratu:
$|OD|=\\frac{a\\sqrt2}{2}$
Trójkąt $ODH$ jest prostokątny:
$d^2=h^2+|OD|^2$
$d^2=h^2+\\frac{a^2}{2}$
$a=\\sqrt{2(d^2-h^2)}$`,`**Zapisz objętość**
$V=a^2\\cdot h$
$V(h)=2(d^2-h^2)\\cdot h$
$V(h)=2d^2h-2h^3$`,`**Określ dziedzinę**
Wysokość jest dodatnia. Jest też krótsza od przeciwprostokątnej $d$.
$h\\in(0,d)$`,`**Policz pochodną**
Liczba $d$ jest tu stałą, a zmienną jest $h$.
$V'(h)=2d^2-6h^2$`,`**Znajdź miejsce zerowe**
$2d^2-6h^2=0$
$h^2=\\frac{d^2}{3}$
W dziedzinie leży tylko:
$h=\\frac{d}{\\sqrt3}=\\frac{d\\sqrt3}{3}$`,`**Uzasadnij, że to maksimum**
$V'(h)>0$ dla $h\\in\\left(0,\\frac{d\\sqrt3}{3}\\right)$
$V'(h)<0$ dla $h\\in\\left(\\frac{d\\sqrt3}{3},d\\right)$
Funkcja najpierw rośnie, potem maleje. Największą wartość ma więc dla $h=\\frac{d\\sqrt3}{3}$.`],points:[1,2,3,4,5,6],result:"$V(h)=2(d^2-h^2)h$ dla $h\\in(0,d)$. Objętość jest największa dla $h=\\frac{d\\sqrt3}{3}$.",trap:"Zakończenie na miejscu zerowym pochodnej. Kusi, bo wychodzi tylko jedna liczba i wygląda na gotową odpowiedź. Bez zbadania znaku pochodnej nie masz uzasadnienia, że to największa objętość, i tracisz ostatni punkt."},"MMAP-R0-100-2305-n1":{formula:"Ciąg geometryczny: $m(t)=m(0)\\cdot q^t$",steps:[`**Znajdź, ile masy zostaje**
Po każdej dobie ubywa $19\\%$ masy z poprzedniego dnia.
Zostaje więc $81\\%$, czyli mnożysz przez $q=0{,}81$.`,`**Zapisz wzór funkcji**
Na początku masa to $4$ gramy.
Po $t$ dobach mnożysz przez $0{,}81$ dokładnie $t$ razy:
$m(t)=4\\cdot 0{,}81^t$`,`**Sprawdzaj kolejne doby**
Liczysz kolejne wartości, aż masa spadnie poniżej $1{,}5$ g.
$m(1)=3{,}24$
$m(2)\\approx 2{,}62$
$m(3)\\approx 2{,}13$
$m(4)\\approx 1{,}72$, to więcej niż $1{,}5$
$m(5)\\approx 1{,}39$, to mniej niż $1{,}5$
Masa stale maleje, więc pierwszy raz dzieje się to po $5$ dobach.`],points:[0,1,2],result:"$m(t)=4\\cdot 0{,}81^t$, po $5$ dobach",trap:"Zapisanie $m(t)=4\\cdot 0{,}19^t$. Kusi, bo w treści stoi $19\\%$. To jednak część, która ubywa, a wzór opisuje to, co zostaje: $81\\%$."},"MMAP-R0-100-2305-n2":{formula:"Schemat Bernoulliego: $P(k)=\\binom{n}{k}p^kq^{n-k}$",steps:[`**Określ sukces i porażkę**
Sukces to wygrana Tomka w jednej partii:
$p=\\frac14$
Porażka to każdy inny wynik:
$q=1-\\frac14=\\frac34$
Partii jest $n=5$.`,`**Zapisz szukane prawdopodobieństwo**
Co najmniej cztery wygrane to dokładnie $4$ albo dokładnie $5$.
$P=P(4)+P(5)$
$P=\\binom54\\left(\\frac14\\right)^4\\cdot\\frac34$
$+\\binom55\\left(\\frac14\\right)^5$`,`**Oblicz wynik**
$\\binom54=5$ oraz $\\binom55=1$, a $4^5=1024$.
$P(4)=5\\cdot\\frac{3}{1024}=\\frac{15}{1024}$
$P(5)=\\frac{1}{1024}$
$P=\\frac{16}{1024}=\\frac{1}{64}$`],points:[1,2,3],result:"$P=\\frac{1}{64}$",trap:"Liczenie tylko dokładnie czterech wygranych. Kusi, bo w treści pada liczba cztery. Słowa „co najmniej” oznaczają, że pięć wygranych też się liczy, więc musisz dodać oba przypadki."},"MMAP-R0-100-2305-n3":{formula:"Styczna w punkcie: $y=f'(x_0)(x-x_0)+f(x_0)$",steps:[`**Oblicz odciętą punktu P**
Punkt $P$ leży na wykresie, więc $f(x_0)=3$:
$\\frac{3x_0^2-2x_0}{x_0^2+2x_0+8}=3$
Mianownik jest zawsze dodatni, więc mnożysz przez niego:
$3x_0^2-2x_0$
$=3x_0^2+6x_0+24$
$-8x_0=24$
$x_0=-3$`,`**Wyznacz pochodną**
Wzór na pochodną ilorazu:
$\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}$
Tu $u=3x^2-2x$, więc $u'=6x-2$.
$v=x^2+2x+8$, więc $v'=2x+2$.
Licznik pochodnej:
$(6x-2)(x^2+2x+8)$
$-(3x^2-2x)(2x+2)$
Mianownik: $(x^2+2x+8)^2$.`,`**Oblicz współczynnik kierunkowy**
Podstaw $x=-3$. Wtedy $u=33$, $v=11$, $u'=-20$, $v'=-4$.
$f'(-3)=\\frac{-20\\cdot 11-33\\cdot(-4)}{11^2}$
$=\\frac{-88}{121}$
$=-\\frac{8}{11}$`,`**Zapisz równanie stycznej**
Styczna przechodzi przez $P=(-3,3)$:
$y=-\\frac{8}{11}(x+3)+3$
$y=-\\frac{8}{11}x-\\frac{24}{11}+\\frac{33}{11}$
$y=-\\frac{8}{11}x+\\frac{9}{11}$`],points:[1,2,2,3],result:"$x_0=-3$, $y=-\\frac{8}{11}x+\\frac{9}{11}$",trap:"Liczenie pochodnej ilorazu jako $\\frac{u'}{v'}$. Kusi, bo wygląda prosto. Pochodna ilorazu ma inny wzór, a za błędny wzór dostajesz najwyżej $1$ punkt za całe zadanie."},"MMAP-R0-100-2305-n4":{formula:"Wyłączanie przed nawias: $a\\cdot c-b\\cdot c=(a-b)\\cdot c$",steps:[`**Przenieś wszystko na lewo**
$x^3-x^2y-xy^2+y^3\\le 0$
Z dwóch pierwszych wyrazów wyłącz $x^2$, z dwóch ostatnich $-y^2$:
$x^2(x-y)-y^2(x-y)\\le 0$
$(x-y)(x^2-y^2)\\le 0$`,`**Rozłóż i ustal znak**
Ze wzoru na różnicę kwadratów:
$x^2-y^2=(x-y)(x+y)$
Nierówność ma więc postać:
$(x-y)^2(x+y)\\le 0$
Z założenia $x+y=4$, czyli:
$4(x-y)^2\\le 0$`,`**Wyciągnij wniosek**
Kwadrat liczby nie może być ujemny, a tu nie może też być dodatni.
Zostaje tylko:
$(x-y)^2=0$
$x=y$
Skoro $x+y=4$, to $2x=4$.
$x=2$ oraz $y=2$
To należało wykazać.`],points:[1,2,3],result:"$x=2$ oraz $y=2$",trap:"Sprawdzenie, że liczby $x=2$ i $y=2$ pasują, i uznanie tego za dowód. Kusi, bo wynik jest podany w treści. To nie pokazuje, że inne liczby nie pasują, a za samo podstawianie konkretnych liczb jest $0$ punktów."},"MMAP-R0-100-2305-n5":{formula:"Pole trójkąta: $P=\\frac12 ab\\sin\\gamma$",steps:[`**Oblicz wysokość BD**
Trójkąt $ADB$ ma kąty $90^\\circ$, $60^\\circ$ i $30^\\circ$.
Bok $AD=2$ leży naprzeciw kąta $30^\\circ$.
Bok naprzeciw kąta $60^\\circ$ jest $\\sqrt3$ razy dłuższy:
$|BD|=2\\sqrt3$
Przy wierzchołku $B$ masz:
$|\\angle ABD|=30^\\circ$
$|\\angle DBC|=90^\\circ-30^\\circ=60^\\circ$`,`**Ułóż równanie z polami**
Niech $x=|BN|$.
Odcinek $BN$ dzieli trójkąt $KBL$ na trójkąty $KBN$ i $NBL$.
Pole $KBL$ to $\\frac12\\cdot1\\cdot1=\\frac12$.
Suma pól mniejszych trójkątów daje:
$\\frac12\\cdot1\\cdot x\\cdot\\sin30^\\circ$
$+\\frac12\\cdot x\\cdot1\\cdot\\sin60^\\circ=\\frac12$`,`**Oblicz BN**
Pomnóż przez $2$ i wstaw sinusy:
$\\frac{x}{2}+\\frac{x\\sqrt3}{2}=1$
$x(1+\\sqrt3)=2$
$x=\\frac{2}{\\sqrt3+1}$
Usuń pierwiastek z mianownika, mnożąc przez $\\sqrt3-1$:
$x=\\frac{2(\\sqrt3-1)}{3-1}=\\sqrt3-1$`,`**Oblicz ND**
Punkt $N$ leży na odcinku $BD$, więc:
$|ND|=|BD|-|BN|$
$=2\\sqrt3-(\\sqrt3-1)$
$=\\sqrt3+1$
To należało wykazać.`],points:[1,2,2,3],result:"$|ND|=\\sqrt3+1$",trap:"Liczenie na przybliżeniach, na przykład $\\sqrt3\\approx1{,}73$. Kusi, bo łatwiej się liczy. W dowodzie potrzebna jest dokładna równość, a CKE nie przyjmuje tu przybliżeń dziesiętnych."},"MMAP-R0-100-2305-n6":{formula:"$2\\sin\\alpha\\cos\\beta=$ $\\sin(\\alpha+\\beta)+\\sin(\\alpha-\\beta)$",steps:[`**Zamień iloczyn na sumę**
Po lewej stronie masz $\\alpha=4x$ i $\\beta=6x$:
$4\\sin4x\\cos6x$
$=2(\\sin10x+\\sin(-2x))$
Sinus jest nieparzysty, czyli $\\sin(-2x)=-\\sin2x$:
$=2\\sin10x-2\\sin2x$`,`**Uprość równanie**
$2\\sin10x-2\\sin2x$
$=2\\sin10x+1$
Po obu stronach skraca się $2\\sin10x$:
$-2\\sin2x=1$
$\\sin2x=-\\frac12$`,`**Znajdź wartości 2x**
Sinus równa się $-\\frac12$ w trzeciej i czwartej ćwiartce.
$2x=\\frac76\\pi+2k\\pi$
lub
$2x=\\frac{11}{6}\\pi+2k\\pi$
gdzie $k$ to liczba całkowita.`,`**Podziel przez 2**
Dzielisz całą prawą stronę, także okres:
$x=\\frac{7}{12}\\pi+k\\pi$
lub
$x=\\frac{11}{12}\\pi+k\\pi$`],points:[1,2,2,3],result:"$x=\\frac{7}{12}\\pi+k\\pi$ lub $x=\\frac{11}{12}\\pi+k\\pi$, $k\\in\\mathbb{Z}$",trap:"Podanie tylko jednej serii rozwiązań. Kusi, bo kalkulatorowy odczyt daje jeden kąt. Sinus przyjmuje tę samą wartość dwa razy w okresie. Gdy przez błąd rachunkowy zostaje jedna seria, dostajesz najwyżej $1$ punkt."},"MMAP-R0-100-2305-n7":{formula:"Trójkąty podobne: odpowiednie boki są proporcjonalne",steps:[`**Oblicz boki HS i HB**
$AH$ to przekątna ściany o boku $6$:
$|AH|=6\\sqrt2$
$S$ dzieli ją na połowy:
$|HS|=3\\sqrt2$
$HB$ to przekątna sześcianu:
$|HB|=6\\sqrt3$`,`**Ułóż proporcję**
Niech $P$ będzie spodkiem wysokości z punktu $S$ na bok $HB$.
Krawędź $AB$ jest prostopadła do ściany $ADHE$, więc w trójkącie $HAB$ kąt przy $A$ jest prosty.
Trójkąty $HPS$ i $HAB$ mają kąt prosty i wspólny kąt przy $H$. Są więc podobne:
$\\frac{|SP|}{|AB|}=\\frac{|HS|}{|HB|}$
$\\frac{|SP|}{6}=\\frac{3\\sqrt2}{6\\sqrt3}$`,`**Oblicz wysokość**
Pomnóż obie strony przez $6$:
$|SP|=\\frac{3\\sqrt2}{\\sqrt3}$
Pomnóż licznik i mianownik przez $\\sqrt3$:
$|SP|=\\frac{3\\sqrt6}{3}=\\sqrt6$`],points:[1,3,4],result:"$|SP|=\\sqrt6$",trap:"Przyjęcie, że spodek wysokości dzieli bok $HB$ w stosunku widocznym „na oko”, na przykład $|HP|=\\frac13|HB|$. Kusi, bo upraszcza rachunki. Bez uzasadnienia dostajesz wtedy najwyżej $2$ punkty."},"MMAP-R0-100-2305-n8":{formula:"Czworokąt opisany na okręgu: $a+c=b+d$",steps:[`**Zapisz twierdzenie sinusów**
Weź trójkąt $ABC$ i oznacz $\\alpha=|\\angle BAC|$.
Bok $AB$ leży naprzeciw kąta $60^\\circ$, a bok $BC$ naprzeciw kąta $\\alpha$:
$\\frac{|AB|}{\\sin60^\\circ}=\\frac{|BC|}{\\sin\\alpha}$`,`**Oblicz bok AB**
Wstaw $\\sin60^\\circ=\\frac{\\sqrt3}{2}$, $|BC|=4$ i $\\sin\\alpha=\\frac14$:
$|AB|=\\frac{\\sqrt3}{2}\\cdot\\frac{4}{\\frac14}$
$|AB|=\\frac{\\sqrt3}{2}\\cdot16$
$|AB|=8\\sqrt3$`,`**Użyj własności okręgu**
Czworokąt jest opisany na okręgu, więc sumy przeciwległych boków są równe:
$|AB|+|CD|=|BC|+|AD|$
Obwód to dwie takie sumy:
$L=2\\cdot(|AB|+|CD|)$`,`**Oblicz obwód**
$L=2\\cdot(8\\sqrt3+5)$
$L=16\\sqrt3+10$`],points:[1,2,3,4],result:"$L=16\\sqrt3+10$",trap:"Dodanie $|AB|+|BC|$ zamiast boków przeciwległych. Kusi, bo te dwa boki już znasz. Równe sumy dają boki leżące naprzeciw siebie: $AB$ z $CD$ oraz $BC$ z $AD$."},"MMAP-R0-100-2305-n9":{formula:"$\\sqrt{a^2}=|a|$",steps:[`**Zamień pierwiastki na moduły**
Pod pierwiastkami są kwadraty:
$x^2+4x+4=(x+2)^2$
$x^2-6x+9=(x-3)^2$
Po przeniesieniu modułu na lewo:
$|x+2|+|x-3|<\\frac{25}{3}$`,`**Podziel oś na przedziały**
Moduły zmieniają wzór w punktach $-2$ i $3$.
Dla $x<-2$:
$-(x+2)-(x-3)<\\frac{25}{3}$
Dla $x\\in[-2,3)$:
$(x+2)-(x-3)<\\frac{25}{3}$
Dla $x\\ge3$:
$(x+2)+(x-3)<\\frac{25}{3}$`,`**Rozwiąż dwa pierwsze przypadki**
Dla $x<-2$:
$-2x+1<\\frac{25}{3}$
$-2x<\\frac{22}{3}$
Dzielisz przez liczbę ujemną, więc znak się odwraca:
$x>-\\frac{11}{3}$
Zostaje $x\\in\\left(-\\frac{11}{3},-2\\right)$.
Dla $x\\in[-2,3)$ wychodzi $5<\\frac{25}{3}$, czyli prawda.
Pasuje cały przedział $[-2,3)$.`,`**Rozwiąż trzeci i połącz**
Dla $x\\ge3$:
$2x-1<\\frac{25}{3}$
$x<\\frac{14}{3}$
Zostaje $x\\in\\left[3,\\frac{14}{3}\\right)$.
Suma trzech zbiorów:
$x\\in\\left(-\\frac{11}{3},\\frac{14}{3}\\right)$`],points:[1,2,3,4],result:"$x\\in\\left(-\\frac{11}{3},\\frac{14}{3}\\right)$",trap:"Zastąpienie $\\sqrt{(x-3)^2}$ przez $x-3$. Kusi, bo pierwiastek wydaje się kasować kwadrat. Dla $x<3$ wyrażenie $x-3$ jest ujemne, a pierwiastek nie może być ujemny. Potrzebny jest moduł."},"MMAP-R0-100-2305-n10":{formula:"Suma szeregu geometrycznego: $S=\\frac{a_1}{1-q}$, gdy $|q|<1$",steps:[`**Oblicz bok drugiego kwadratu**
Wierzchołek dzieli bok $K_1$ na części $\\frac14a$ i $\\frac34a$.
Bok $a_2$ to przeciwprostokątna w narożnym trójkącie:
$a_2^2=\\left(\\frac14a\\right)^2+\\left(\\frac34a\\right)^2$
$a_2^2=\\frac{10}{16}a^2$
$a_2=\\frac{\\sqrt{10}}{4}a$`,`**Wyznacz iloraz**
Każdy następny kwadrat powstaje tak samo, więc bok maleje w tej samej skali:
$q=\\frac{a_2}{a}=\\frac{\\sqrt{10}}{4}$
Obwody są $4$ razy większe od boków, więc mają ten sam iloraz.`,`**Zapisz sumę obwodów**
Pierwszy obwód to $4a$.
$L=4a\\left(1+q+q^2+\\dots\\right)$
$\\sqrt{10}<4$, więc $0<q<1$ i suma istnieje.`,`**Oblicz sumę**
$L=\\frac{4a}{1-\\frac{\\sqrt{10}}{4}}$
$L=\\frac{16a}{4-\\sqrt{10}}$
Pomnóż licznik i mianownik przez $4+\\sqrt{10}$. W mianowniku jest $16-10=6$:
$L=\\frac{16a(4+\\sqrt{10})}{6}$
$L=\\frac{8(4+\\sqrt{10})a}{3}$`],points:[1,2,3,4],result:"$L=\\frac{8(4+\\sqrt{10})a}{3}$",trap:"Zsumowanie boków zamiast obwodów. Kusi, bo liczysz głównie boki kwadratów. Ciąg w zadaniu to obwody, więc pierwszy wyraz to $4a$. Za sumę samych boków są najwyżej $3$ punkty."},"MMAP-R0-100-2305-n11":{formula:"$x_1^3+x_2^3=$ $(x_1+x_2)^3-3x_1x_2(x_1+x_2)$",steps:[`**Zapewnij dwa rozwiązania**
Potrzebujesz $\\Delta>0$:
$\\Delta=16+4\\cdot\\frac{m-3}{m-2}$
$\\Delta=\\frac{20m-44}{m-2}$
Znak ułamka jest taki jak znak iloczynu:
$(20m-44)(m-2)>0$
$m\\in(-\\infty,2)\\cup\\left(\\frac{11}{5},+\\infty\\right)$`,`**Użyj wzorów Viète'a**
$x_1+x_2=-4$
$x_1x_2=-\\frac{m-3}{m-2}$
Sumę sześcianów zapisz przez sumę i iloczyn:
$x_1^3+x_2^3$
$=(x_1+x_2)^3$
$-3x_1x_2(x_1+x_2)$`,`**Zapisz nierówność z m**
$(-4)^3-3x_1x_2\\cdot(-4)>-28$
$-64+12x_1x_2>-28$
$-64-12\\cdot\\frac{m-3}{m-2}>-28$`,`**Rozwiąż nierówność**
$-12\\cdot\\frac{m-3}{m-2}>36$
Dzielisz przez $-12$, więc znak się odwraca:
$\\frac{m-3}{m-2}<-3$
$\\frac{m-3}{m-2}+3<0$
$\\frac{4m-9}{m-2}<0$
$(4m-9)(m-2)<0$
$m\\in\\left(2,\\frac{9}{4}\\right)$`,`**Weź część wspólną**
Muszą być spełnione oba warunki naraz.
$\\frac{11}{5}=2{,}2$ oraz $\\frac{9}{4}=2{,}25$
$m\\in\\left(\\frac{11}{5},\\frac{9}{4}\\right)$`],points:[1,2,3,4,5],result:"$m\\in\\left(\\frac{11}{5},\\frac{9}{4}\\right)$",trap:"Mnożenie nierówności przez $m-2$. Kusi, bo ułamek od razu znika. Nie znasz znaku $m-2$, więc nie wiesz, czy zwrot nierówności się zmienia. Przenieś wszystko na jedną stronę i zbadaj znak ułamka."},"MMAP-R0-100-2305-n12-1":{formula:"$a^{\\log_a b}=b$",steps:[`**Uprość pierwszy składnik**
$81=3^4$, więc:
$81^{\\log_3 x}=\\left(3^{\\log_3 x}\\right)^4$
$=x^4$`,`**Uprość logarytm z pierwiastka**
$\\sqrt{27}=3^{\\frac32}$, więc:
$\\log_2\\sqrt{27}=\\frac32\\log_2 3$`,`**Uprość ułamek**
$\\frac{2\\cdot\\frac32\\log_2 3\\cdot\\log_3 2}{3}$
$=\\log_2 3\\cdot\\log_3 2$
Ze wzoru na zamianę podstawy:
$\\log_3 2=\\frac{1}{\\log_2 3}$
Ten iloczyn to $1$. Całe wyrażenie ma więc postać:
$x^4+x^2-6x$
To należało wykazać.`],points:[1,1,2],result:"$x^4+x^2-6x$",trap:"Zapisanie $81^{\\log_3 x}$ jako $x$. Kusi, bo wzór $a^{\\log_a b}=b$ wygląda znajomo. Działa on tylko przy zgodnych podstawach, a $81=3^4$, więc zostaje $x^4$."},"MMAP-R0-100-2305-n12-2":{formula:"Pochodna potęgi: $(x^n)'=nx^{n-1}$",steps:[`**Policz pochodną**
Dla $x>0$ masz $f(x)=x^4+x^2-6x$.
$f'(x)=4x^3+2x-6$`,`**Znajdź miejsce zerowe pochodnej**
$4x^3+2x-6=0$
Podziel przez $2$:
$2x^3+x-3=0$
Dla $x=1$ lewa strona to $0$, więc dzielisz przez $x-1$:
$(x-1)(2x^2+2x+3)=0$
Drugi nawias ma $\\Delta=4-24<0$, więc nie ma miejsc zerowych.
Zostaje $x=1$.`,`**Sprawdź znak pochodnej**
$2x^2+2x+3>0$, więc o znaku decyduje $x-1$.
Dla $x\\in(0,1)$ jest $f'(x)<0$, funkcja maleje.
Dla $x>1$ jest $f'(x)>0$, funkcja rośnie.
W $x=1$ jest więc najmniejsza wartość.`,`**Oblicz wartość**
$f(1)=1+1-6$
$f(1)=-4$`],points:[1,2,3,4],result:"Najmniejsza wartość to $f(1)=-4$",trap:"Obliczenie $f(1)$ bez sprawdzenia znaku pochodnej. Kusi, bo jedyne miejsce zerowe wygląda od razu na minimum. Bez żadnego uzasadnienia dostajesz najwyżej $2$ punkty."},"MMAP-R0-100-2305-n13":{formula:"$\\operatorname{tg}(\\alpha+\\beta)=$ $\\frac{\\operatorname{tg}\\alpha+\\operatorname{tg}\\beta}{1-\\operatorname{tg}\\alpha\\operatorname{tg}\\beta}$",steps:[`**Wyznacz punkty A i B**
Prosta to $y=x-2$. Przyrównaj ją do paraboli:
$4x^2-7x+1=x-2$
$4x^2-8x+3=0$
$\\Delta=64-48=16$
$x=\\frac12$ lub $x=\\frac32$
Z rysunku:
$A=\\left(\\frac12,-\\frac32\\right)$
$B=\\left(\\frac32,-\\frac12\\right)$`,`**Oblicz nachylenie prostej AC**
Prosta $l$ ma współczynnik $1$, więc tworzy z osią $x$ kąt $45^\\circ$.
Prosta $AC$ biegnie nad nią, pod kątem $45^\\circ+\\alpha$:
$a=\\operatorname{tg}(45^\\circ+\\alpha)$
$a=\\frac{1+\\frac13}{1-\\frac13}=2$`,`**Zapisz równanie prostej AC**
Prosta przechodzi przez $A$:
$y=2\\left(x-\\frac12\\right)-\\frac32$
$y=2x-\\frac52$`,`**Zapisz równanie okręgu**
Środek to środek odcinka $AB$:
$S=(1,-1)$
Promień to odległość $SA$:
$r^2=\\left(\\frac12\\right)^2+\\left(\\frac12\\right)^2=\\frac12$
$(x-1)^2+(y+1)^2=\\frac12$`,`**Rozwiąż układ równań**
Wstaw $y=2x-\\frac52$:
$(x-1)^2+\\left(2x-\\frac32\\right)^2=\\frac12$
$5x^2-8x+\\frac{11}{4}=0$
$20x^2-32x+11=0$
$\\Delta=1024-880=144$
$x=\\frac{32-12}{40}=\\frac12$ to punkt $A$.
$x=\\frac{32+12}{40}=\\frac{11}{10}$
$y=\\frac{22}{10}-\\frac{25}{10}=-\\frac{3}{10}$`],points:[2,3,4,5,6],result:"$C=\\left(\\frac{11}{10},-\\frac{3}{10}\\right)$",trap:"Przyjęcie, że prosta $AC$ ma współczynnik $\\frac13$. Kusi, bo w treści stoi $\\operatorname{tg}\\alpha=\\frac13$. Kąt $\\alpha$ jest jednak mierzony od prostej $AB$, a nie od osi $x$. Trzeba jeszcze dodać $45^\\circ$."},"MMAP-R0-100-2203-n1":{formula:"Zmiana podstawy: $\\log_a b=\\frac{\\log_c b}{\\log_c a}$",steps:[`**Zmień podstawę na 3**
Liczba $b$ ma podstawę $3$, więc przejdź na nią:
$\\log_4 49=\\frac{\\log_3 49}{\\log_3 4}$
$49=7^2$, więc:
$\\log_3 49=2\\log_3 7=2b$`,`**Zapisz mianownik przez a**
$\\log_3 4=2\\log_3 2$
Ze wzoru na zmianę podstawy:
$\\log_3 2=\\frac{1}{\\log_2 3}=\\frac1a$
Czyli:
$\\log_3 4=\\frac{2}{a}$`,`**Złóż wynik**
$\\log_4 49=2b:\\frac{2}{a}$
$=2b\\cdot\\frac{a}{2}$
$=ab$`],points:[1,2,3],result:"$\\log_4 49=a\\cdot b$",trap:"Zapisanie $\\log_3 2=a$. Kusi, bo w obu są liczby $2$ i $3$. Liczba $a=\\log_2 3$ ma je zamienione miejscami, więc $\\log_3 2=\\frac1a$."},"MMAP-R0-100-2203-n2":{formula:"Styczna w punkcie: $y=f'(x_0)(x-x_0)+f(x_0)$",steps:[`**Wyznacz pochodną**
Wzór na pochodną ilorazu:
$\\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}$
Tu $u=x^2+3$ i $v=x-1$:
$f'(x)=\\frac{2x(x-1)-(x^2+3)}{(x-1)^2}$
$f'(x)=\\frac{x^2-2x-3}{(x-1)^2}$`,`**Oblicz współczynnik kierunkowy**
Współczynnik stycznej to $f'(-3)$:
$f'(-3)=\\frac{9+6-3}{(-4)^2}$
$f'(-3)=\\frac{12}{16}=\\frac34$`,`**Zapisz równanie stycznej**
Styczna przechodzi przez $P=(-3,-3)$:
$y=\\frac34(x+3)-3$
$y=\\frac34x+\\frac94-3$
$y=\\frac34x-\\frac34$`],points:[1,2,3],result:"$y=\\frac{3}{4}x-\\frac{3}{4}$",trap:"Liczenie pochodnej ilorazu jako $\\frac{u'}{v'}$, czyli $\\frac{2x}{1}$. Kusi, bo jest krótkie. Pochodna ilorazu ma inny wzór, z kwadratem mianownika."},"MMAP-R0-100-2203-n3":{formula:"$S=\\frac{a_1}{1-q}$ oraz $S_n=S(1-q^n)$",steps:[`**Ułóż równanie na iloraz**
Suma całego ciągu istnieje, więc $|q|<1$.
Suma $n$ wyrazów to:
$S_n=a_1\\cdot\\frac{1-q^n}{1-q}$
$S_n=S(1-q^n)$
Dla trzech wyrazów:
$7=8(1-q^3)$`,`**Oblicz iloraz**
$1-q^3=\\frac78$
$q^3=\\frac18$
$q=\\frac12$`,`**Uprość nierówność**
$\\frac{S-S_n}{S_n}=\\frac{Sq^n}{S(1-q^n)}$
$=\\frac{q^n}{1-q^n}$
Dla $q=\\frac12$ jest $1-q^n>0$, więc ułamek jest dodatni i moduł można pominąć.
Pomnóż licznik i mianownik przez $2^n$:
$\\frac{1}{2^n-1}<0{,}001$`,`**Znajdź n**
$2^n-1>0$, więc po przekształceniu:
$2^n-1>1000$
$2^n>1001$
$2^9=512$ to za mało, a $2^{10}=1024$ wystarcza.
Liczba $2^n$ rośnie, więc pasuje każde $n\\ge10$.`],points:[1,2,3,4],result:"$n\\ge 10$, $n\\in\\mathbb{N}$",trap:"Podanie tylko $n=10$. Kusi, bo to pierwsza liczba, która działa. Zadanie pyta o wszystkie wartości $n$, a nierówność spełnia każda liczba naturalna od $10$ wzwyż."},"MMAP-R0-100-2203-n4":{formula:"Wzory Viète'a: $x_1+x_2=-\\frac{b}{a}$, $x_1x_2=\\frac{c}{a}$",steps:[`**Przeanalizuj pierwszy czynnik**
Jedno rozwiązanie to $x=6$, liczba dodatnia.
Nawias musi więc dać dwa różne rozwiązania dodatnie, inne niż $6$.`,`**Zapisz warunki**
Dla $m=2$ nawias to $-20x+3=0$. Ma jedno rozwiązanie, więc $m=2$ odpada.
Dla $m\\ne2$ potrzebujesz:
$\\Delta>0$
$x_1x_2>0$
$x_1+x_2>0$
oraz $6$ nie może być pierwiastkiem nawiasu.`,`**Rozwiąż trzy nierówności**
$\\Delta=16(m+3)^2$
$-4(m-2)(m+1)$
$=12m^2+100m+152$
$\\Delta>0$ dla $m<-\\frac{19}{3}$ lub $m>-2$.
Iloczyn $\\frac{m+1}{m-2}>0$ dla $m<-1$ lub $m>2$.
Suma $\\frac{4(m+3)}{m-2}>0$ dla $m<-3$ lub $m>2$.`,`**Wyklucz pierwiastek 6**
Wstaw $x=6$ do nawiasu:
$36(m-2)-24(m+3)+m+1$
$=13m-143$
To ma być różne od zera:
$m\\ne11$`,`**Weź część wspólną**
Trzy nierówności naraz spełniają:
$m<-\\frac{19}{3}$ lub $m>2$
Usuń jeszcze $m=11$:
$m\\in\\left(-\\infty,-\\frac{19}{3}\\right)$
$\\cup(2,11)\\cup(11,+\\infty)$`],points:[1,2,3,4,5],result:"$m\\in\\left(-\\infty,-\\frac{19}{3}\\right)\\cup$ $(2,11)\\cup(11,+\\infty)$",trap:"Pominięcie warunku, że nawias nie może mieć pierwiastka $6$. Kusi, bo czynnik $x-6$ wygląda na załatwiony. Dla $m=11$ liczba $6$ powtarza się i równanie nie ma trzech różnych rozwiązań."},"MMAP-R0-100-2203-n5":{formula:"$(a-1)^3+a^3+(a+1)^3=$ $3a(a^2+2)$",steps:[`**Nazwij trzy liczby**
Trzy kolejne liczby bez wielokrotności $4$ to te między dwiema wielokrotnościami $4$.
Oznacz je $a-1$, $a$, $a+1$.
Środkowa ma postać $a=4k+2$, więc jest parzysta.`,`**Uprość sumę i sprawdź 4**
$(a-1)^3+a^3+(a+1)^3$
$=3a^3+6a$
$=3a(a^2+2)$
Liczba $a$ jest parzysta, więc $a^2+2$ też.
Iloczyn dwóch liczb parzystych dzieli się przez $4$.`,`**Sprawdź podzielność przez 9**
Rozpisz:
$a(a^2+2)$
$=a^3-a+3a$
$=(a-1)a(a+1)+3a$
Wśród trzech kolejnych liczb jedna dzieli się przez $3$. Całe wyrażenie dzieli się więc przez $3$.
Z czynnikiem $3$ z przodu suma dzieli się przez $9$.
$4$ i $9$ nie mają wspólnego dzielnika większego od $1$, więc suma dzieli się przez $36$.`],points:[1,2,3],result:"Suma dzieli się przez $36$",trap:"Sprawdzenie na przykładzie $1$, $2$, $3$, że suma wynosi $36$. Kusi, bo wychodzi od razu. Przykład nie jest dowodem: trzeba to pokazać dla każdej takiej trójki."},"MMAP-R0-100-2203-n6-1":{formula:"Odległość punktów: $\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}$",steps:[`**Zapisz odległość PR**
Punkt $R$ leży na wykresie $g$, więc $R=(x,g(x))$.
$P=(-1,1)$, więc:
$|PR|^2=(x+1)^2+(g(x)-1)^2$`,`**Rozwiń oba kwadraty**
Najpierw uprość:
$g(x)-1=-\\frac12x^2+\\frac12x+\\frac{23}{8}$
Kwadrat sumy trzech składników:
$(g(x)-1)^2=\\frac14x^4-\\frac12x^3$
$-\\frac{21}{8}x^2+\\frac{23}{8}x+\\frac{529}{64}$
Drugi nawias:
$(x+1)^2=x^2+2x+1$`,`**Dodaj wyrażenia**
$|PR|^2=\\frac14x^4-\\frac12x^3$
$-\\frac{13}{8}x^2+\\frac{39}{8}x+\\frac{593}{64}$
Po spierwiastkowaniu dostajesz wzór z treści zadania. To należało wykazać.`],points:[1,1,2],result:"Długość $|PR|$ wyraża się wzorem z treści zadania",trap:"Zgubienie $-1$ i podniesienie do kwadratu samego $g(x)$. Kusi, bo $g(x)$ jest podane wzorem. W odległości potrzebna jest różnica drugich współrzędnych, czyli $g(x)-1$."},"MMAP-R0-100-2203-n6-2":{formula:"Pochodna potęgi: $(x^n)'=nx^{n-1}$",steps:[`**Wybierz właściwy brzeg**
Niech $A$ i $B$ to punkty przecięcia parabol, $B$ po prawej.
Dla punktu $C$ z dolnego brzegu (wykres $f$) obie różnice współrzędnych względem $P$ są co do wartości nie większe niż dla $B$.
Stąd $|PC|\\le|PB|$.
$B$ leży na wykresie $g$, więc $K$ szukaj na wykresie $g$.`,`**Wyznacz dziedzinę**
Przyrównaj $f(x)=g(x)$:
$x^2=-\\frac12\\left(x-\\frac12\\right)^2+4$
$12x^2-4x-31=0$
$x=\\frac{1\\pm\\sqrt{94}}{6}$
Stąd:
$x\\in\\left[\\frac{1-\\sqrt{94}}{6},\\frac{1+\\sqrt{94}}{6}\\right]$`,`**Policz pochodną**
Odległość jest największa, gdy największe jest wyrażenie pod pierwiastkiem. Nazwij je $k(x)$.
$k'(x)=x^3-\\frac32x^2$
$-\\frac{13}{4}x+\\frac{39}{8}$`,`**Znajdź miejsce zerowe**
Pogrupuj wyrazy:
$x^2\\left(x-\\frac32\\right)-\\frac{13}{4}\\left(x-\\frac32\\right)$
$k'(x)=\\left(x-\\frac32\\right)\\left(x^2-\\frac{13}{4}\\right)$
Liczby $\\pm\\frac{\\sqrt{13}}{2}\\approx\\pm1{,}80$ są poza dziedziną, bo ona to około $[-1{,}45;\\,1{,}78]$.
Zostaje $x=\\frac32$.`,`**Sprawdź, że to maksimum**
W dziedzinie jest $x^2-\\frac{13}{4}<0$.
Dla $x<\\frac32$ oba nawiasy są ujemne, więc $k'(x)>0$.
Dla $x>\\frac32$ jest $k'(x)<0$.
Funkcja rośnie, potem maleje, więc w $x=\\frac32$ ma największą wartość.`,`**Oblicz K i długość toru**
$g\\left(\\frac32\\right)=-\\frac12+4=\\frac72$
$K=\\left(\\frac32,\\frac72\\right)$
$|PK|=\\sqrt{\\left(\\frac52\\right)^2+\\left(\\frac52\\right)^2}$
$|PK|=\\frac{5\\sqrt2}{2}$`],points:[1,2,3,4,5,6],result:"$K=\\left(\\frac{3}{2},\\frac{7}{2}\\right)$, $|PK|=\\frac{5\\sqrt2}{2}$",trap:"Szukanie maksimum bez sprawdzenia dziedziny i brzegu jeziora. Kusi, bo sama pochodna wydaje się wystarczać. Bez uzasadnienia, że $K$ leży na wykresie $g$, nie dostaniesz kompletu punktów."},"MMAP-R0-100-2203-n7":{formula:"$\\sin3x=3\\sin x-4\\sin^3x$",steps:[`**Zapisz sinus 3x przez sinus x**
$\\sin3x=\\sin(2x+x)$
$=\\sin2x\\cos x+\\cos2x\\sin x$
Wstaw $\\sin2x=2\\sin x\\cos x$ oraz $\\cos2x=1-2\\sin^2x$:
$=2\\sin x\\cos^2x$
$+(1-2\\sin^2x)\\sin x$
Zamień $\\cos^2x$ na $1-\\sin^2x$:
$\\sin3x=3\\sin x-4\\sin^3x$`,`**Rozłóż na czynniki**
$3\\sin x-4\\sin^3x=2\\sin x$
$\\sin x-4\\sin^3x=0$
$\\sin x\\,(1-4\\sin^2x)=0$
Stąd:
$\\sin x=0$ lub $\\sin^2x=\\frac14$`,`**Rozwiąż przypadki z połówką**
Masz $\\sin x=\\frac12$ lub $\\sin x=-\\frac12$.
Na przedziale $[0,\\pi]$ sinus nie jest ujemny, więc $-\\frac12$ odpada.
$\\sin x=\\frac12$ daje:
$x=\\frac{\\pi}{6}$ lub $x=\\frac56\\pi$`,`**Dodaj zera sinusa**
$\\sin x=0$ na $[0,\\pi]$ daje:
$x=0$ lub $x=\\pi$
Razem są cztery rozwiązania.`],points:[1,2,3,4],result:"$x\\in\\left\\{0,\\frac{\\pi}{6},\\frac{5}{6}\\pi,\\pi\\right\\}$",trap:"Podzielenie obu stron przez $\\sin x$. Kusi, bo równanie od razu się skraca. Gubisz wtedy rozwiązania $0$ i $\\pi$. Zamiast dzielić, wyłącz $\\sin x$ przed nawias."},"MMAP-R0-100-2203-n8":{formula:"Twierdzenie sinusów: $\\frac{a}{\\sin\\alpha}=2R$",steps:[`**Oblicz ramię trapezu**
Oznacz: $a=|AB|$, $b=|CD|$, $c$ to ramię.
Obwód to:
$l=a+b+2c$
Trapez jest opisany na okręgu, więc:
$a+b=2c$
Stąd $l=4c$, czyli $c=\\frac l4$.`,`**Oblicz wysokość**
Poprowadź wysokość $CE$ na $AB$. W trapezie równoramiennym:
$|AE|=\\frac{a+b}{2}=c$
Z twierdzenia Pitagorasa w trójkącie $AEC$:
$h^2=d^2-\\left(\\frac l4\\right)^2$
$h=\\frac{\\sqrt{16d^2-l^2}}{4}$`,`**Zastosuj twierdzenie sinusów**
Oznacz $\\alpha=|\\angle ABC|$. W trójkącie $EBC$:
$\\sin\\alpha=\\frac hc=\\frac{\\sqrt{16d^2-l^2}}{l}$
Okrąg opisany na trapezie jest też opisany na trójkącie $ABC$. Bok $AC=d$ leży naprzeciw kąta $\\alpha$:
$2R=\\frac{d}{\\sin\\alpha}$`,`**Wyznacz promień**
$R=\\frac{d}{2\\sin\\alpha}$
$R=\\frac{d\\cdot l}{2\\sqrt{16d^2-l^2}}$
To należało wykazać.`],points:[1,2,3,4],result:"$R=\\frac{d\\cdot l}{2\\sqrt{16d^2-l^2}}$",trap:"Przyjęcie, że przekątna $d$ jest średnicą okręgu opisanego. Kusi, bo na rysunku to długi odcinek. Średnicą byłaby tylko wtedy, gdyby kąt $ABC$ był prosty, a w trapezie o różnych podstawach tak nie jest."},"MMAP-R0-100-2203-n9":{formula:"Odległość od prostej: $\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$",steps:[`**Zapisz proste przez punkt A**
Boki $AB$ i $AC$ to styczne do okręgu poprowadzone z $A$.
Środek okręgu to $S=(8,4)$, a promień $4$.
Prosta $x=9$ jest o $1$ od środka, więc nie jest styczna. Szukasz więc:
$y=a(x-9)+12$
$ax-y+12-9a=0$`,`**Zapisz warunek styczności**
Odległość środka od stycznej równa się promieniowi:
$\\frac{|8a-4+12-9a|}{\\sqrt{a^2+1}}=4$
$|8-a|=4\\sqrt{a^2+1}$`,`**Wyznacz obie styczne**
Podnieś do kwadratu:
$64-16a+a^2=16a^2+16$
$15a^2+16a-48=0$
$\\Delta=3136=56^2$
$a=\\frac43$ lub $a=-\\frac{12}{5}$
Styczne to:
$y=\\frac43x$
$y=-\\frac{12}{5}x+\\frac{168}{5}$`,`**Znajdź punkt B**
$B$ leży na prostej $k$. Załóż, że bok $AB$ leży na $y=\\frac43x$:
$\\frac43x=\\frac12x$
$x=0$
$B=(0,0)$`,`**Odrzuć drugą możliwość**
Druga styczna przecina $k$ w punkcie:
$B'=\\left(\\frac{336}{29},\\frac{168}{29}\\right)$
W trójkącie $AB'S$:
$|AS|^2=65$
$|AB'|^2\\approx45{,}2$
$|B'S|^2\\approx16{,}1$
Suma dwóch ostatnich jest mniejsza niż $65$, więc kąt przy $B'$ jest rozwarty. Kąt trójkąta przy $B'$ byłby dwa razy większy, ponad $180^\\circ$. To niemożliwe.`,`**Wyznacz bok BC i punkt styczności**
$BC$ to druga styczna z punktu $B=(0,0)$.
Środek okręgu leży $4$ nad osią $x$, więc styczną jest oś $x$:
$y=0$
Punkt styczności leży pod środkiem:
$(8,0)$`],points:[1,2,3,4,5,6],result:"$(8,0)$",trap:"Wzięcie prostej $y=\\frac43x$ za szukany bok $BC$. Kusi, bo przechodzi przez $B$ i jest styczna. Ta prosta przechodzi też przez $A$, więc to bok $AB$. Bok $BC$ to druga styczna z punktu $B$."},"MMAP-R0-100-2203-n10":{formula:"Objętość ostrosłupa: $V=\\frac13 a^2H$",steps:[`**Zapisz pole boczne**
Niech $a$ to krawędź podstawy, a $h$ to wysokość ściany bocznej.
$P=4\\cdot\\frac12ah=2ah$
$h=\\frac{P}{2a}$`,`**Użyj kąta między wysokościami**
$E$ i $F$ to środki sąsiednich krawędzi podstawy.
$|SE|=|SF|=h$
$|EF|=\\frac{a\\sqrt2}{2}$
Wysokość trójkąta $EFS$ z punktu $S$ dzieli kąt $2\\alpha$ i bok $EF$ na połowy:
$\\sin\\alpha=\\frac{a\\sqrt2}{4h}$`,`**Oblicz kwadrat krawędzi**
Wstaw $h=\\frac{P}{2a}$:
$\\sin\\alpha=\\frac{a\\sqrt2\\cdot 2a}{4P}$
$\\sin\\alpha=\\frac{a^2\\sqrt2}{2P}$
$a^2=\\sqrt2\\,P\\sin\\alpha$`,`**Oblicz kwadrat wysokości ściany**
$h^2=\\frac{P^2}{4a^2}$
$h^2=\\frac{P}{4\\sqrt2\\sin\\alpha}$`,`**Oblicz wysokość ostrosłupa**
Z twierdzenia Pitagorasa:
$H^2=h^2-\\left(\\frac a2\\right)^2$
$H^2=\\frac{P}{4\\sqrt2\\sin\\alpha}$
$-\\frac{\\sqrt2\\,P\\sin\\alpha}{4}$
Po sprowadzeniu do wspólnego mianownika:
$H^2=\\frac{P(1-2\\sin^2\\alpha)}{4\\sqrt2\\sin\\alpha}$
Ponieważ $1-2\\sin^2\\alpha=\\cos2\\alpha$:
$H^2=\\frac{P\\cos2\\alpha}{4\\sqrt2\\sin\\alpha}$`,`**Oblicz objętość i k**
Najłatwiej policzyć $V^2$:
$V^2=\\frac19\\left(a^2\\right)^2H^2$
$a^4=2P^2\\sin^2\\alpha$
Po wstawieniu i skróceniu:
$V^2=\\frac{\\sqrt2}{36}P^3\\sin\\alpha\\cos2\\alpha$
W treści $V^2$ to $k\\cdot P^3\\sin\\alpha\\cos2\\alpha$, więc $k=\\frac{\\sqrt2}{36}$.`],points:[1,2,3,4,5,6],result:"$k=\\frac{\\sqrt2}{36}$",trap:"Przyjęcie, że $2\\alpha$ to kąt między krawędziami bocznymi. Kusi, bo to też kąt przy wierzchołku $S$. W zadaniu to kąt między wysokościami ścian, więc ramiona trójkąta mają długość $h$, a podstawa łączy środki krawędzi."},"MMAP-R0-100-2203-n11":{formula:"Schemat Bernoulliego: $P(k)=\\binom{n}{k}p^kq^{n-k}$",steps:[`**Określ sukces i porażkę**
Sukces to poprawna odpowiedź w jednym zadaniu:
$p=\\frac14$
Porażka to błędna odpowiedź:
$q=\\frac34$
Prób jest $n=15$.`,`**Ustal, kiedy student zdaje**
Zdaje, gdy ma $11$, $12$, $13$, $14$ albo $15$ sukcesów.
Te przypadki się wykluczają:
$P=P(11)+P(12)+P(13)$
$+P(14)+P(15)$`,`**Zastosuj schemat Bernoulliego**
Każdy składnik ma mianownik $4^{15}$. W liczniku zostaje symbol Newtona razy potęga $3$:
$\\binom{15}{11}\\cdot3^4=1365\\cdot81$
$\\binom{15}{12}\\cdot3^3=455\\cdot27$
$\\binom{15}{13}\\cdot3^2=105\\cdot9$
$\\binom{15}{14}\\cdot3=15\\cdot3$
$\\binom{15}{15}=1$`,`**Dodaj i zapisz wynik**
$110565+12285+945$
$+45+1=123841$
$P=\\frac{123841}{4^{15}}$
$P\\approx0{,}00012$`],points:[1,2,3,4],result:"$P=\\frac{123841}{4^{15}}$",trap:"Policzenie tylko $P(11)$. Kusi, bo w treści pada liczba $11$. Słowa „co najmniej” oznaczają, że trzeba dodać wszystkie przypadki od $11$ do $15$."}};export{a as default};
