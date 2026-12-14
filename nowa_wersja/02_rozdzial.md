# Część I. Struktura

# Rozdział 2. Klasyfikacja mechanizmów

W budowie maszyn występuje ogromna różnorodność mechanizmów – dlatego potrzebujemy ich systematycznego uporządkowania. Dobra klasyfikacja ma dwa praktyczne cele inżynierskie:

1. **Ułatwia i inspiruje dobór** odpowiedniego mechanizmu do konkretnego zadania roboczego.
2. **Pozwala uogólnić metody obliczeniowe** – zarówno analizy kinematycznej i dynamicznej, jak i syntezy nowych mechanizmów.

W praktyce nie powstała dotąd jedna uniwersalna klasyfikacja, która byłaby jednocześnie **naukowo uzasadniona**, **metodologicznie racjonalna** i **w pełni użyteczna dla konstruktora**. Dotychczasowe opracowania poszły więc dwiema głównymi drogami: **klasyfikacji funkcjonalnej** oraz **klasyfikacji strukturalnej** (uzupełnianych w praktyce prostym podziałem według rodzaju par kinematycznych).

---

## 2.1. Klasyfikacja funkcjonalna

### 1. O co tu chodzi

Najbardziej naturalny dla inżyniera odruch to szeregowanie mechanizmów „po tym, z czego są zbudowane i jak działają na pierwszy rzut oka”: ten ma koła zębate, tamten krzywkę, a inny pręty na przegubach. Tak właśnie działa **klasyfikacja funkcjonalna** – świetnie sprawdza się jako katalog dla konstruktora szukającego gotowego rozwiązania, ale zawodzi jako ścisły system naukowy i nie podpowiada, jakich narzędzi matematycznych użyć do obliczeń.

### 2. Konkretna teoria i wzory

- **Geneza:** podejście funkcjonalne zapoczątkował historyczny podział mechanizmów zaproponowany przez **F. Reuleaux (1875)**. Jego idea przewija się w kolejnych nowszych opracowaniach.
- **Przykładowy podział funkcjonalny** (za jedną z nowszych klasyfikacji cytowanych w podręczniku jako pozycja [2]) dzieli mechanizmy na siedem podstawowych grup przedstawionych na rys. 30:

| Grupa mechanizmów | Element charakterystyczny / zasada przekazywania ruchu |
| :--- | :--- |
| **Cierne** | Przekazywanie ruchu przez tarcie między dociskanymi powierzchniami kół lub tarcz |
| **Zębate** | Przekazywanie ruchu przez bezpośrednie zazębienie kół zębatych |
| **Cięgnowe** | Przekazywanie ruchu za pomocą giętkiego cięgna (pasa, łańcucha, liny) opasującego koła |
| **Krzywkowe** | Wymuszanie zadanego prawa ruchu popychacza przez wyprofilowany zarys krzywki |
| **Dźwigniowe** | Układy sztywnych członów (prętów/dźwigni) połączonych parami niższymi (np. czworobok przegubowy) |
| **Śrubowe** | Przekazywanie i zamiana ruchu z udziałem par śrubowych (śruba–nakrętka) |
| **Klinowe** | Przekazywanie ruchu i zwielokrotnianie siły przez przesuwające się względem siebie powierzchnie ukośne (kliny) |

> **[RYS. 30 – spójrz na str. 30 w oryginale]**  
> Przejrzyj siedem typowych grup mechanizmów (cierne, zębate, cięgnowe, krzywkowe po lewej oraz dźwigniowe, śrubowe, klinowe po prawej) – zauważ, że każda kategoria opiera się na innym dominującym elemencie konstrukcyjnym.

![Rys. 30. Przykład klasyfikacji funkcjonalnej](./obrazy/rys_2_1.png)

#### Dlaczego klasyfikacja funkcjonalna jest naukowo niedoskonała?

Podział funkcjonalny (zarówno z rys. 30, jak i inne klasyfikacje tego typu) **nie spełnia trzech podstawowych kryteriów każdej klasyfikacji naukowej**:

1. **Kryterium podziału według jednej zasady** – kategorie mieszają różne cechy (np. zjawisko fizyczne tarcia w mechanizmach ciernych, geometrię zarysu w krzywkowych, typ członu podatnego w cięgnowych).
2. **Kryterium wyłączności** – grupy nakładają się na siebie (wiele rzeczywistych mechanizmów zawiera jednocześnie np. przekładnię zębatą, układ dźwigniowy i śrubę, więc trudno przypisać je jednoznacznie do jednej szufladki).
3. **Kryterium zupełności** – podział nie obejmuje w sposób bezwyjątkowy wszystkich możliwych rozwiązań konstrukcyjnych.

**Dwa praktyczne skutki tych braków:**
- Mamy duży kłopot z jednoznacznym zakwalifikowaniem ogromnej liczby **mechanizmów bardziej złożonych** (mieszanych, np. jarzmowo-krzywkowych czy zębatych z siłownikami).
- Taki podział **nie sugeruje** podziału na wspólne, uogólnione metody analizy kinematycznej i dynamicznej.

### 3. Pułapki / na co uważać w zadaniach

- **Nie traktuj nazw z rys. 30 jako rozłącznych klas matematycznych.** W zadaniach z kinematyki często spotkasz mechanizmy hybrydowe (np. krzywkowy z rolką na dźwigni albo zębatkowo-dźwigniowy – jak w rozdz. 1 na rys. 16c i 20). Nazwa funkcjonalna służy do szybkiego porozumiewania się między inżynierami, a nie do ścisłego wyboru wzoru na ruchliwość.
- **Zapamiętaj wszystkie trzy kryteria klasyfikacji naukowej** (*jedna zasada podziału*, *wyłączność*, *zupełność*) – to klasyczne pytanie egzaminacyjne z teorii klasyfikacji mechanizmów.

### 4. Pytania kontrolne

1. Jakie dwa główne cele inżynierskie powinna spełniać dobrze opracowana klasyfikacja mechanizmów?
2. Wymień trzy podstawowe kryteria klasyfikacji naukowej, których nie spełnia klasyfikacja funkcjonalna (rys. 30).
3. Podaj przykład złożonego mechanizmu z życia lub z Rozdziału 1, który sprawiłby problem przy jednoznacznym przypisaniu do jednej kategorii z rys. 30, i wyjaśnij dlaczego.

---

## 2.2. Klasyfikacja strukturalna – rodziny mechanizmów

### 1. O co tu chodzi

Skoro wygląd zewnętrzny mechanizmu potrafi mylić, w **klasyfikacji strukturalnej** odrzucamy nazwy katalogowe i patrzymy wyłącznie na szkielet kinematyczny: **ile wspólnych stopni swobody odebrano wszystkim członom naraz** oraz **z jakich elementarnych „klocków” (grup)** da się ten mechanizm złożyć. Pierwszy poziom tego podziału to **rodziny mechanizmów** – czyli odpowiedź na pytanie, w jak bardzo ograniczonej przestrzeni ruchu pracuje cały układ.

### 2. Konkretna teoria i wzory

- **Geneza:** klasyfikację strukturalną zapoczątkował **L. W. Assur (1914)**, a następnie była ona kolejno uzupełniana i rozwijana (poniżej omawiamy jej podstawowe zasady na przykładzie opracowania **I. I. Artobolewskiego**).
- **Hierarchia klasyfikacji strukturalnej** (rys. 31) ma budowę drzewiastą i dzieli wszystkie mechanizmy na trzy kolejne poziomy:
  1. **Rodziny** ($0, 1, 2, 3, 4, 5$),
  2. **Klasy** ($1, 2, 3, \dots$ – w tekście zapisywane cyframi rzymskimi $\text{I}, \text{II}, \text{III}, \dots$),
  3. **Rzędy** ($1, 2, 3, \dots$).

> **[RYS. 31 – spójrz na str. 30 w oryginale]**  
> Prześledź schemat drzewa klasyfikacji strukturalnej: od wszystkich mechanizmów schodzimy kolejno w dół przez sześć rodzin ($0$–$5$), dalej w ramach wybranej rodziny na klasy, a w ramach klasy na rzędy.

![Rys. 31. Ilustracja klasyfikacji strukturalnej](./obrazy/rys_2_2.png)

#### Podział na rodziny – kryterium liczby ogólnych więzów

Kryterium podziału wszystkich mechanizmów na **rodziny** jest **liczba ogólnych więzów** (czyli liczba wspólnych stopni swobody odebranych jednocześnie wszystkim członom danego mechanizmu). Ponieważ swobodna bryła w przestrzeni 3D ma $6$ stopni swobody, a mechanizm musi zachować przynajmniej $1$ stopień swobody, istnieje dokładnie **sześć rodzin oznaczonych numerami od $0$ do $5$** (numer rodziny = liczba ogólnych więzów wspólnych dla wszystkich członów):

| Rodzina | Liczba ogólnych więzów | Liczba dostępnych stopni swobody dla członów | Przykład i charakterystyka na rys. 32 |
| :---: | :---: | :---: | :--- |
| **Rodzina 0** | $0$ | $6$ | **Rys. 32a:** mechanizmy przestrzenne, na które nie nałożono żadnych ogólnych ograniczeń ruchu. |
| **Rodzina 1** | $1$ | $5$ | **Rys. 32b:** wszystkie człony są pozbawione jednego (tego samego) stopnia swobody – w pokazanym mechanizmie żaden człon nie może wykonywać obrotu wokół osi prostopadłej do płaszczyzny rysunku. |
| **Rodzina 2** | $2$ | $4$ | **Rys. 32c:** członom odebrano generalnie $2$ wspólne stopnie swobody (na rysunku mechanizm przestrzenny z parą śrubową i członami w równoległych płaszczyznach). |
| **Rodzina 3** | $3$ | $3$ | **Rys. 32d:** należą tu m.in. **mechanizmy płaskie** (np. czworobok przegubowy), ponieważ wszystkim członom odebrano generalnie $3$ stopnie swobody (ruch odbywa się w płaszczyznach równoległych). |
| **Rodzina 4** | $4$ | $2$ | **Rys. 32e:** członom odebrano generalnie $4$ stopnie swobody (na rysunku płaski mechanizm klinowy realizujący wyłącznie dwa przesuwy prostoliniowe, bez obrotów). |
| **Rodzina 5** | $5$ | $1$ | **Rys. 32f:** członom odebrano aż $5$ wspólnych stopni swobody (na rysunku pojedynczy człon obrotowy połączony z podstawą jedną parą klasy I). |

> **[RYS. 32 – spójrz na str. 31 w oryginale]**  
> Porównaj sześć mechanizmów reprezentujących kolejne rodziny (a–f): im wyższy numer rodziny (od przestrzennego mechanizmu bez ograniczeń w `a` aż po pojedynczy człon obrotowy w `f`), tym więcej wspólnych ograniczeń ruchu nałożono na cały układ.

![Rys. 32. Przykłady mechanizmów z podziałem na rodziny](./obrazy/rys_2_3.png)

### 3. Pułapki / na co uważać w zadaniach

- **Nie myl numeru rodziny z liczbą stopni swobody!** Numer rodziny ($0, 1, 2, 3, 4, 5$) to liczba **odebranych** ogólnych stopni swobody (więzów wspólnych), a nie pozostałych. Dlatego:
  - mechanizm przestrzenny bez ograniczeń to **rodzina 0** ($0$ więzów ogólnych, $6$ stopni swobody w przestrzeni),
  - mechanizm płaski to **rodzina 3** ($3$ więzy ogólne, $3$ stopnie swobody w płaszczyźnie).
- **Ważny drobiazg z definicji rodziny 3:** autor precyzyjnie pisze, że do rodziny 3 należą **między innymi** mechanizmy płaskie – bo odebranie 3 stopni swobody nie musi zawsze oznaczać ruchu płaskiego ($T_x, T_y, R_z$); istnieją też np. mechanizmy sferyczne (3 obroty $R_x, R_y, R_z$ bez przesuwów), które również mają 3 więzy ogólne.
- **Zauważ różnicę między konwencją klas par u Millera a rodzinami u Artobolewskiego:** u Millera klasa pary kinematycznej oznacza *pozostałe* stopnie swobody, natomiast numer *rodziny* mechanizmu w klasyfikacji Artobolewskiego oznacza liczbę *odebranych* ogólnych stopni swobody.

### 4. Pytania kontrolne

1. Jakie kryterium decyduje o przynależności mechanizmu do konkretnej rodziny w klasyfikacji strukturalnej Assura–Artobolewskiego?
2. Do której rodziny należą płaskie mechanizmy dźwigniowe (takie jak czworobok przegubowy z rys. 32d) i dlaczego właśnie do tej?
3. Jakiego jednego stopnia swobody nie może wykonać żaden z członów mechanizmu z rodziny 1 pokazanego na rys. 32b?

---

## 2.2.1. Grupy Assura i podział mechanizmów na klasy

### 1. O co tu chodzi

Wyobraź sobie, że z dowolnego płaskiego mechanizmu dźwigniowego odłączasz człon napędzany (korbę z podstawą). To, co zostaje, można rozłożyć na elementarne „klocki” zwane **grupami Assura**. Każdy taki klocek ma magiczną własność: **gdy przykręcisz go wolnymi końcami do nieruchomej podstawy, zamienia się w sztywną konstrukcję ($W = 0$)**. Dzięki temu zamiast rozwiązywać cały mechanizm naraz, możemy wyznaczać jego kinematykę i siły po kolei – od napędu, dokładając kolejne grupy. Najbardziej skomplikowany klocek w mechanizmie decyduje o jego **klasie**.

### 2. Konkretna teoria i wzory

#### Definicja grupy Assura i równania strukturalne

W ramach każdej rodziny mechanizmy dzieli się na **klasy**, przy czym:

> **O klasie całego mechanizmu decyduje najwyższa klasa grupy Assura występującej w tym mechanizmie.**

**Grupa Assura** to łańcuch kinematyczny, w którym ruchowe połączenie jego wolnych członów z podstawą zamienia go w **układ sztywny** (czyli o zerowej ruchliwości $W = 0$).

**Skąd bierze się wzór strukturalny grupy Assura (dla układów płaskich – rodzina 3)?**  
Przypomnijmy wzór płaski (8) z Rozdziału 1: $W = 3(n - 1) - 2p_1 - p_2$. Gdy przyłączymy grupę złożoną z $k$ ruchomych członów do nieruchomej podstawy, liczba członów ruchomych wynosi $n - 1 = k$, a liczba par obejmuje wszystkie pary wewnętrzne grupy oraz pary zewnętrzne łączące ją z podstawą. Żądanie sztywności ($W = 0$) daje **równanie strukturalne grupy Assura**:

$$3k - 2p_1 - p_2 = 0 \tag{12}$$

Jeżeli w grupie występują wyłącznie pary kinematyczne I klasy ($p_2 = 0$, czyli typowy przypadek mechanizmów dźwigniowych z parami obrotowymi i postępowymi), równanie (12) upraszcza się do postaci:

$$3k = 2p_1 \tag{13}$$

gdzie:
- $k$ – liczba członów grupy (bez podstawy),
- $p_1$ – całkowita liczba par kinematycznych I klasy w grupie (zarówno wewnętrznych, jak i zewnętrznych),
- $p_2$ – liczba par kinematycznych II klasy w grupie (występująca w postaci ogólnej 12).

Z warunku $3k = 2p_1$ wynika natychmiast własność arytmetyczna: aby $k$ i $p_1$ były liczbami naturalnymi, **$k$ musi być parzyste ($k = 2, 4, 6, \dots$), a $p_1$ podzielne przez 3 ($p_1 = 3, 6, 9, \dots$)**. Na tej podstawie można wyznaczać formy strukturalne grup Assura kolejnych klas.

#### Najprostsza grupa: grupa II klasy (dwuczłonowa)

Podstawiając najmniejsze liczby spełniające warunek (13), otrzymujemy:

$$k = 2, \qquad p_1 = 3$$

- **Budowa (rys. 33a):** dwa człony dwuwęzłowe połączone jedną **parą wewnętrzną** ($B$) oraz wyposażone w dwie **pary zewnętrzne** ($A$ i $C$) służące do podłączenia grupy do innych członów lub podstawy.
- **Test sztywności (rys. 33b):** po podłączeniu dwuczłonu $ABC$ parami zewnętrznymi $A$ i $C$ do podstawy powstaje sztywny trójkąt:
  $$W = 3 \cdot 2 - 2 \cdot 3 = 0$$

> **[RYS. 33 – spójrz na str. 31 w oryginale]**  
> Zobacz dwuczłonową grupę Assura $ABC$ w wersji wolnej (a – para wewnętrzna $B$, pary zewnętrzne $A$ i $C$) oraz po podłączeniu par zewnętrznych $A$ i $C$ do podstawy (b – powstaje sztywny układ o $W = 0$).

![Rys. 33. Przykład grupy Assura: a) grupa ABC, b) grupa przyłączona do podstawy jest układem sztywnym](./obrazy/rys_2_4.png)

- **Postacie kinematyczne grupy II klasy (rys. 34):** jeden wspólny schemat strukturalny z trzema parami I klasy (rys. 34a) generuje całą rodzinę konkretnych postaci kinematycznych (rys. 34b). Otrzymujemy je, przypisując kolejno parom $A, B, C$ postać par **obrotowych** lub **postępowych**:
  1. **Postać 1:** trzy pary obrotowe (obrotowa–obrotowa–obrotowa).
  2. **Postać 2:** para postępowa zewnętrzna, para obrotowa wewnętrzna, para obrotowa zewnętrzna.
  3. **Postać 3:** dwie pary obrotowe zewnętrzne, para postępowa wewnętrzna.
  4. **Postać 4:** dwie pary postępowe zewnętrzne, para obrotowa wewnętrzna.
  5. **Postać 5:** para obrotowa zewnętrzna, para postępowa wewnętrzna, para postępowa zewnętrzna.
  6. **Postać 6 (zaznaczona linią przerywaną):** trzy pary postępowe (w układzie płaskim przypadek osobliwy, niewytwarzający poprawnej sztywnej grupy z powodu występowania więzu biernego).

> **[RYS. 34 – spójrz na str. 32 w oryginale]**  
> Porównaj jeden schemat strukturalny grupy II klasy (a) z sześcioma jego konkretnymi postaciami kinematycznymi (b, nr 1–6), uzyskanymi przez podmianę par I klasy na pary obrotowe i postępowe (zwróć uwagę na linię przerywaną w wariancie 6).

![Rys. 34. Dwuczłonowa grupa Assura: a) schemat strukturalny, b) schematy kinematyczne](./obrazy/rys_2_5.png)

#### Kolejna grupa: grupa III klasy (czteroczłonowa)

Kolejna para liczb spełniająca równanie (13) to:

$$k = 4, \qquad p_1 = 6$$

- **Budowa (rys. 35a):** jeden centralny **człon trójwęzłowy** (bazowy, o węzłach wewnętrznych $A, B, C$), do którego za pomocą trzech par wewnętrznych ($A, B, C$) przyłączono trzy człony dwuwęzłowe zakończone trzema **parami zewnętrznymi** ($D, E, F$).
- **Sprawdzenie warunku (13):** $3k = 3 \cdot 4 = 12$ oraz $2p_1 = 2 \cdot 6 = 12 \implies W = 0$.
- **Postacie kinematyczne (rys. 35b):** analogicznie jak dla grupy II klasy, rzeczywiste postacie kinematyczne otrzymujemy, rozpatrując wszystkie możliwe kombinacje par obrotowych i postępowych w węzłach $A, B, C, D, E, F$.

> **[RYS. 35 – spójrz na str. 33 w oryginale]**  
> Zwróć uwagę na strukturę grupy III klasy (a): centralny zakreskowany człon trójwęzłowy $ABC$ łączy się z trzema „ramionami” zakończonymi parami zewnętrznymi $D, E, F$; po prawej (b) pokazano przykładowe postacie z parami obrotowymi i parą postępową.

![Rys. 35. Przykład czteroczłonowej grupy Assura: a) schemat strukturalny, b) schematy kinematyczne](./obrazy/rys_2_6.png)

**Wniosek praktyczny:** te dwie najprostsze grupy – **II klasy** (rys. 34) oraz **III klasy** (rys. 35) – można wyróżnić i wydzielić z ogromnej większości mechanizmów dźwigniowych spotykanych w praktyce inżynierskiej.

#### Jak podzielić mechanizm na grupy Assura i określić jego klasę? (Przykłady z oryginału)

Procedura krok po kroku:
1. Zidentyfikuj **podstawę** (1) oraz **człon czynny** (napędzany) – ich połączenie tworzy tzw. **mechanizm I klasy** (o $W = 1$).
2. Wydziel (odłącz w myślach) człon czynny od reszty łańcucha.
3. Sprawdź, na jakie najmniejsze nierozkładalne grupy Assura ($3k = 2p_1$) rozpada się pozostała część mechanizmu.
4. **Klasa całego mechanizmu = najwyższa klasa wśród wydzielonych grup.**

**Przykład 1 – Mechanizm kruszarki do skał (rys. 36):**
- Na rys. 36a pokazano mechanizm kruszarki oparty na czworoboku przegubowym: podstawa (1), korba czynna (2), ruchoma szczęka/łącznik (3) oraz wahacz (4).
- **Krok 1:** Wydzielamy człon czynny (2) na podstawie (1) – stanowi on tzw. **mechanizm I klasy** (rys. 36b).
- **Krok 2:** Pozostały dwuczłon (3–4) ma $k = 2$ człony i $p_1 = 3$ pary obrotowe – jest więc typową **grupą II klasy pierwszej postaci** (rys. 36c; porównaj z rys. 34b, postać 1).
- **Wniosek:** Ponieważ najwyższa klasa występującej grupy wynosi II, mechanizm kruszarki zaliczamy do **II klasy**.

> **[RYS. 36 – spójrz na str. 33 w oryginale]**  
> Prześledź rozkład kruszarki szczękowej: cały czworobok (a) rozpada się na mechanizm I klasy złożony z podstawy (1) i korby czynnej (2) w wariancie (b) oraz pojedynczą dwuczłonową grupę Assura II klasy (człony 3 i 4) w wariancie (c).

![Rys. 36. Przykład podziału mechanizmu na grupy Assura: a) schemat kruszarki, b) człon czynny, c) grupa dwuczłonowa](./obrazy/rys_2_7.png)

**Przykład 2 – Mechanizm nożyc do cięcia blachy (rys. 37):**
- Na rys. 37a pokazano sześcioczłonowy mechanizm nożyc: podstawa (1), korba czynna (2), łącznik (3), człon trójwęzłowy (4), ramię (5) i dźwignia noża (6).
- **Krok 1:** Wydzielamy człon czynny (2) na podstawie (1) (rys. 37b).
- **Krok 2:** Pozostałe cztery człony – (4), (3), (5), (6) – połączone sześcioma parami obrotowymi nie dają się rozłożyć na mniejsze dwuczłony II klasy; tworzą jedną nierozkładalną **grupę czteroczłonową III klasy** (rys. 37c, oznaczoną `III kl`).
- **Wniosek:** O klasie mechanizmu decyduje ta czteroczłonowa grupa, więc mechanizm nożyc jest **mechanizmem III klasy**.

> **[RYS. 37 – spójrz na str. 34 w oryginale]**  
> Zobacz rozkład sześcioczłonowych nożyc do blachy (a): po odłączeniu korby czynnej (2) z (b) zostaje nierozkładalna czteroczłonowa grupa III klasy (c) oparta na centralnym trójkątnym członie bazowym (4) oraz trzech członach (3, 5, 6).

![Rys. 37. Przykład podziału mechanizmu na grupy Assura: a) schemat nożyc do blachy, b) człon czynny, c) grupa czteroczłonowa](./obrazy/rys_2_8.png)

#### Znaczenie i ograniczenia klasyfikacji strukturalnej

- **Znaczenie:** możliwość rozbicia dowolnego mechanizmu dźwigniowego na człon (lub człony) czynne oraz grupy Assura określonych klas ma duże znaczenie metodologiczne – daje szansę uogólnienia metod analizy i syntezy strukturalnej, kinematycznej oraz dynamicznej (każdą postać grupy analizuje się według jednego, powtarzalnego algorytmu).
- **Ważne zastrzeżenie autora (krytyka):** problem klasyfikacji nie jest jednak do końca rozwiązany. Przedstawiona klasyfikacja strukturalna dotyczy **wyłącznie mechanizmów dźwigniowych**, a jej szczegółowe zasady wciąż budzą wiele wątpliwości merytorycznych.

### 3. Pułapki / na co uważać w zadaniach

- **Nie zaliczaj podstawy do liczby członów $k$ grupy Assura!** W równaniach (12) i (13) litera $k$ oznacza wyłącznie liczbę członów *samej grupy*. Jeśli liczysz dwuczłon (człony 3 i 4 w kruszarce na rys. 36c), to $k = 2$, a liczba par $p_1 = 3$ obejmuje **zarówno parę wewnętrzną** (między 3 i 4), **jak i obie pary zewnętrzne** (którymi grupa podpina się do członu 2 i do podstawy 1).
- **Czteroczłonowy fragment to nie zawsze grupa III klasy!** Zawsze sprawdzaj, czy czterech członów nie da się rozłożyć na **dwie kolejne grupy II klasy** ($2 + 2$). Mechanizm złożony z korby + dwóch szeregowo dołączonych dwuczłonów nadal ma $k_{\text{razem}} = 4$ i $p_{1,\text{razem}} = 6$, ale jest mechanizmem **II klasy** (bo składa się z dwóch grup II klasy). O **III klasie** mówimy dopiero wtedy, gdy czteroczłon (taki jak w nożycach z rys. 37c z centralnym członem trójwęzłowym) jest **nierozkładalny** na dwuczłony!
- **Klasa mechanizmu zależy od tego, który człon jest czynny!** W tym samym sześcioczłonowym łańcuchu zamiana napędu z jednego członu na inny potrafi zmienić strukturę odłączanych grup (np. rozłożyć grupę III klasy na dwie grupy II klasy lub odwrotnie).
- **Wariant 6 na rys. 34b (trzy pary postępowe) jest narysowany linią przerywaną nie bez powodu.** W płaszczyźnie trzy pary postępowe nie blokują niezależnie trzech stopni swobody (żadna z nich nie daje niezależnego obrotu, więc pojawia się więz bierny i dodatkowa ruchliwość) – w praktyce grupa II klasy ma więc 5 poprawnych postaci kinematycznych (1–5).

### 4. Pytania kontrolne

1. Z równania strukturalnego (13) dla płaskich grup Assura z parami I klasy wykaż, dlaczego nie może istnieć grupa Assura złożona z nieparzystej liczby członów (np. $k = 3$).
2. Mechanizm płaski po odłączeniu członu czynnego składa się z dwóch kolejno przyłączonych dwuczłonów (każdy ma $k = 2$, $p_1 = 3$). Do jakiej klasy należy ten mechanizm – II czy III? Uzasadnij.
3. Na schemacie nożyc do blachy (rys. 37) wskaż, który człon pełni rolę członu czynnego (mechanizmu I klasy), a które człony wchodzą w skład grupy III klasy oraz który z nich jest członem trójwęzłowym (bazowym).

---

## 2.3. Podział mechanizmów według rodzaju par kinematycznych

### 1. O co tu chodzi

Ponieważ klasyfikacja funkcjonalna jest nieścisła, a klasyfikacja Assura obejmuje wyłącznie mechanizmy dźwigniowe, w praktyce inżynierskiej – zwłaszcza w **analizie kinematycznej** – bardzo często wystarczy najprostszy podział dwudzielny: **czy w mechanizmie występują wyłącznie pary niższe, czy pojawiają się też pary wyższe**. Od tej jednej cechy zależy bowiem wybór metod wyznaczania prędkości i przyspieszeń.

### 2. Konkretna teoria i wzory

W wielu zagadnieniach teorii maszyn i mechanizmów wszystkie mechanizmy dzieli się na **dwie podstawowe grupy** ze względu na rodzaj występujących w nich par kinematycznych:

1. **Mechanizmy z parami niższymi** (styk powierzchniowy elementów par):
   - typowymi i najpopularniejszymi przedstawicielami tej grupy są **mechanizmy dźwigniowe** (np. czworobok przegubowy, mechanizm korbowo-wodzikowy, mechanizmy kruszarki i nożyc z rys. 36–37).
2. **Mechanizmy z parami wyższymi** (styk liniowy lub punktowy w przynajmniej jednej parze):
   - typowymi przedstawicielami tej grupy są **mechanizmy krzywkowe** oraz **mechanizmy zębate**.

**Rola w dalszej części podręcznika:** dokładnie do tego dwudzielnego podziału odwołujemy się w Części II (*Kinematyka*) przy omawianiu metod analizy kinematycznej oraz w przeglądzie wybranych grup mechanizmów (rozdz. 6: osobno mechanizmy dźwigniowe, a osobno mechanizmy krzywkowe i zębate).

### 3. Pułapki / na co uważać w zadaniach

- **Wystarczy jedna para wyższa, żeby cały mechanizm trafił do grupy (b).** Przykładowo: mechanizm jarzmowo-krzywkowy (rys. 20 z Rozdziału 1) ma aż pięć par niższych klasy I i tylko jedną parę wyższą klasy II (styk krzywki), ale jego analiza wymaga już metod dla par wyższych (uwzględniających krzywiznę zarysów i poślizg w punkcie styku).
- **Mechanizm zębaty i krzywkowy mają inne równanie ruchliwości płaskiej niż czysty mechanizm dźwigniowy** – w czystym mechanizmie dźwigniowym $p_2 = 0$ (działa uproszczony warunek $3k = 2p_1$), a w mechanizmach z parami wyższymi pojawia się niezerowe $p_2$ (wracamy do pełnej postaci $3k - 2p_1 - p_2 = 0$ lub wzoru (8) z Rozdziału 1).

### 4. Pytania kontrolne

1. Podaj po dwa przykłady mechanizmów zaliczanych do grupy z parami niższymi oraz do grupy z parami wyższymi.
2. Dlaczego w praktyce analizy kinematycznej często wybiera się prosty podział na mechanizmy z parami niższymi i wyższymi zamiast rozbudowanej klasyfikacji Assura?
3. Do której z dwóch grup (a czy b) zaklasyfikujesz mechanizm krzywkowy z popychaczem wahliwym (rys. 30, lewy dolny róg) i która dokładnie para o tym decyduje?

---

## Podsumowanie rozdziału 2

| Podejście klasyfikacyjne | Główne kryterium podziału | Zalety | Ograniczenia |
| :--- | :--- | :--- | :--- |
| **Funkcjonalna** (Reuleaux i nowsze, rys. 30) | Rodzaj głównych elementów i sposób działania (cierne, zębate, cięgnowe, krzywkowe, dźwigniowe, śrubowe, klinowe) | Bardzo intuicyjna jako katalog konstrukcyjny | Nie spełnia 3 kryteriów naukowych (jednej zasady, wyłączności, zupełności); zawodzi dla układów złożonych i nie porządkuje metod analizy |
| **Strukturalna** (Assur–Artobolewski, rys. 31–37) | Liczba ogólnych więzów (**rodziny 0–5**) oraz najwyższa klasa wydzielonych grup Assura (**klasy I, II, III, …** i **rzędy**) | Umożliwia uogólnienie algorytmów analizy i syntezy kinematycznej oraz dynamicznej | Obejmuje wyłącznie mechanizmy dźwigniowe; szczegółowe zasady wciąż budzą wątpliwości merytoryczne |
| **Według rodzaju par** (podział dwudzielny) | Obecność wyłącznie par niższych (dźwigniowe) albo także par wyższych (krzywkowe, zębate) | Prosty, jednoznaczny i bezpośrednio powiązany z doborem metod analizy kinematycznej | Bardzo ogólny (tylko dwie szerokie grupy) |

---

<details>
<summary><strong>Rozwiązania i wskazówki do pytań kontrolnych (kliknij, aby rozwinąć)</strong></summary>

### 2.1. Klasyfikacja funkcjonalna
1. (1) Ułatwienie i inspirowanie **doboru mechanizmów** do określonych zastosowań oraz (2) umożliwienie opracowania możliwie **ogólnych metod analizy** (kinematycznej i dynamicznej) oraz **syntezy** nowych mechanizmów.
2. Są to: (a) **kryterium podziału według jednej zasady**, (b) **kryterium wyłączności** oraz (c) **kryterium zupełności**.
3. Np. **mechanizm jarzmowo-krzywkowy** (rys. 20 w rozdz. 1) lub **mechanizm zębaty z siłownikiem hydraulicznym** (rys. 16c w rozdz. 1) – łączą elementy z różnych kategorii z rys. 30 (krzywkowy + dźwigniowy albo zębaty + dźwigniowy/płynowy), więc łamią kryterium wyłączności i nie dają się jednoznacznie wpisać do jednej grupy.

### 2.2. Klasyfikacja strukturalna – rodziny mechanizmów
1. **Liczba ogólnych więzów** (odebranych wspólnych stopni swobody) nałożonych na wszystkie człony mechanizmu.
2. Do **rodziny 3**, ponieważ wszystkim członom płaskiego mechanizmu odebrano generalnie **3 stopnie swobody** (człony poruszają się wyłącznie w płaszczyznach równoległych).
3. Żaden z członów mechanizmu z rys. 32b nie może wykonywać **obrotu wokół osi prostopadłej do płaszczyzny rysunku**.

### 2.2.1. Grupy Assura i podział mechanizmów na klasy
1. Z równania $3k = 2p_1$ prawa strona $2p_1$ jest zawsze **parzysta** (bo $p_1 \in \mathbb{N}$). Aby iloczyn $3k$ był parzysty, liczba członów $k$ również musi być **parzysta** (dla $k = 3$ otrzymalibyśmy $p_1 = 4{,}5 \notin \mathbb{N}$, co jest fizycznie niemożliwe).
2. Do **II klasy**. O klasie mechanizmu decyduje **najwyższa klasa pojedynczej grupy Assura** występującej w mechanizmie (nie sumuje się klas kolejnych grup). Dwie grupy II klasy dają mechanizm II klasy.
3. **Człon czynny (mechanizm I klasy):** korba (2) na podstawie (1) (rys. 37b). **Grupa III klasy:** czteroczłon złożony z członów (3), (4), (5) i (6) (rys. 37c). **Człon trójwęzłowy (bazowy):** zakreskowany trójkątny człon (4).

### 2.3. Podział mechanizmów według rodzaju par kinematycznych
1. **Z parami niższymi:** np. czworobok przegubowy (kruszarka z rys. 36), mechanizm nożyc dźwigniowych (rys. 37) lub mechanizm korbowo-wodzikowy. **Z parami wyższymi:** mechanizmy krzywkowe oraz mechanizmy zębate.
2. Ponieważ klasyfikacja Assura dotyczy wyłącznie mechanizmów dźwigniowych, natomiast w analizie kinematycznej kluczowa różnica metod obliczeniowych przebiega właśnie pomiędzy mechanizmami z samymi parami niższymi a mechanizmami zawierającymi pary wyższe (krzywki, koła zębate).
3. Do grupy **(b) – mechanizmów z parami wyższymi**, ponieważ o zakwalifikowaniu decyduje obecność pary wyższej (klasy II) w miejscu styku zarysu krzywki z krążkiem/popychaczem.

</details>
