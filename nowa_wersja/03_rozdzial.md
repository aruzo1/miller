# Część II. Kinematyka

# Rozdział 3. Metody graficzne

**Kinematyka** bada ruch mechanizmów przy dwóch podstawowych założeniach: **człony są sztywne** oraz **nie uwzględnia się ich mas ani działających sił**. Wyznaczamy w niej cztery grupy parametrów ruchu:

- położenia członów,
- trajektorie (tory) wybranych punktów,
- prędkości liniowe i kątowe,
- przyspieszenia liniowe i kątowe.

Do obliczeń stosuje się metody **graficzne**, **analityczne**, **numeryczne** oraz **kombinowane** (o wyborze decydują rodzaj problemu, wymagana szybkość oraz dokładność). Choć komputery faworyzują dziś metody analityczne i numeryczne, **metody graficzne** nadal mają ogromną wartość inżynierską: są bardzo poglądowe, budują intuicję kinematyczną, ułatwiają sformułowanie równań analitycznych i pozwalają błyskawicznie **zweryfikować poprawność wyników z komputera**. Ich podstawową wadą jest to, że pojedyncza konstrukcja daje wynik **dla jednego wybranego położenia mechanizmu** i ma ograniczoną dokładność rysunkową.

---

## 3.1. Podziałki

### 1. O co tu chodzi

Na kartce papieru lub na ekranie rysujemy odcinki w milimetrach, ale w maszynie mamy metry, sekundy, metry na sekundę i metry na sekundę kwadrat. **Podziałka $\kappa$** to po prostu przelicznik mówiący, **ile rzeczywistych jednostek fizycznych kryje się w jednym milimetrze odcinka na rysunku**. Bez jawnie zapisanych podziałek żaden rysunek kinematyczny nie ma wartości liczbowej.

### 2. Konkretna teoria i wzory

**Podziałka** to stosunek wartości wielkości rzeczywistej do odpowiadającej jej długości odcinka na rysunku:

$$\text{Podziałka} = \frac{\text{wartość wielkości rzeczywistej}}{\text{wartość wielkości rysunkowej}}$$

Zapis formalny:

$$\kappa_x = \frac{x}{(x)} \tag{14}$$

gdzie:
- $x$ – rzeczywista wartość wielkości fizycznej (np. czas $t$, długość/przemieszczenie $l$, prędkość $v$, przyspieszenie $a$),
- $(x)$ – długość odcinka reprezentującego tę wielkość na rysunku (najczęściej wyrażona w $\text{mm}$).

Stąd, mierząc odcinek $(x)$ na rysunku, odczytujemy wartość rzeczywistą przez proste mnożenie: $x = (x) \cdot \kappa_x$.

#### Jednostki typowych podziałek

Podziałce przypisuje się wymiar wynikający wprost ze stosunku jednostki wielkości rzeczywistej do jednostki rysunkowej ($\text{mm}$). Dla układu SI ($\text{s}$, $\text{m}$, $\text{m/s}$, $\text{m/s}^2$) oraz rysunku w $\text{mm}$ otrzymujemy:

$$\kappa_t = \frac{t}{(t)}\;\left[\frac{\text{s}}{\text{mm}}\right], \qquad \kappa_l = \frac{l}{(l)}\;\left[\frac{\text{m}}{\text{mm}}\right]$$

$$\kappa_v = \frac{v}{(v)}\;\left[\frac{\text{m}}{\text{s}\cdot\text{mm}}\right], \qquad \kappa_a = \frac{a}{(a)}\;\left[\frac{\text{m}}{\text{s}^2\cdot\text{mm}}\right]$$

#### Wpływ podziałki na dokładność

Podziałki można dobierać dowolnie (wygodnie jest wybierać „okrągłe” liczby typu $0{,}01$, $0{,}02$, $0{,}05$, $0{,}1$), ale **im mniejsza wartość podziałki $\kappa$, tym dłuższy odcinek na rysunku i tym większa dokładność odczytu**.

### 3. Pułapki / na co uważać w zadaniach

- **Nie myl podziałki $\kappa$ ze skalą rysunku technicznego!** Skala $1:10$ oznacza $1\;\text{mm}$ na rysunku = $10\;\text{mm}$ w rzeczywistości, czyli $\kappa_l = 0{,}01\;\text{m/mm}$. Zawsze zapisuj pełny wymiar podziałki (np. $\text{m/mm}$, a nie samo bezwymiarowe $0{,}01$).
- **Mniejsza podziałka $\kappa$ = większy rysunek!** Zmniejszenie $\kappa_v$ dwukrotnie (np. z $0{,}1$ na $0{,}05\;\text{m/(s}\cdot\text{mm)}$) powoduje, że wektory na planie prędkości są **dwa razy dłuższe**, więc błąd odczytu linijką ($0{,}5\;\text{mm}$) daje dwa razy mniejszy błąd fizyczny.
- **Konsekwentnie oznaczaj odcinki rysunkowe nawiasem $(x)$** – pozwala to odróżnić długość zmierzoną w milimetrach od rzeczywistej wartości fizycznej $x$.

### 4. Pytania kontrolne

1. Odcinek reprezentujący prędkość na planie ma długość $(v_B) = 45\;\text{mm}$, a przyjęta podziałka wynosi $\kappa_v = 0{,}04\;\text{m/(s}\cdot\text{mm)}$. Ile wynosi rzeczywista prędkość $v_B$?
2. Która podziałka zapewni większą dokładność wyznaczenia przyspieszenia na tym samym arkuszu: $\kappa_a = 0{,}5\;\text{m/(s}^2\cdot\text{mm)}$ czy $\kappa_a = 0{,}2\;\text{m/(s}^2\cdot\text{mm)}$? Uzasadnij.
3. Korba o długości rzeczywistej $l = 0{,}25\;\text{m}$ została narysowana jako odcinek $(l) = 50\;\text{mm}$. Oblicz podziałkę długości $\kappa_l$ wraz z jednostką.

---

## 3.2.1. Położenia

### 1. O co tu chodzi

Wyznaczenie kolejnego położenia całego mechanizmu po obrocie korby o zadany kąt sprowadza się do prostej geometrii wykreślnej: zamiast zgadywać układ wszystkich prętów naraz, **rozbijamy mechanizm na grupy Assura** (poznane w Rozdziale 2) i rysujemy nowe położenie każdej grupy po kolei – za pomocą przecięć łuków okręgów i prostych prowadnic.

### 2. Konkretna teoria i wzory

Podział mechanizmu na grupy Assura (każda po podłączeniu wolnymi półparami do podstawy jest sztywna) pozwala uogólnić wyznaczanie położeń na kilka elementarnych konstrukcji. Najczęściej spotykamy pięć odmian **dwuczłonowej grupy II klasy** (dwa człony typu $N_2$ i trzy pary I klasy) oraz **czteroczłonową grupę III klasy**.

#### Konstrukcja dla grup II klasy (wszystkie 5 odmian)

1. **Grupa II klasy z trzema parami obrotowymi $ABC$ (rys. 38):**  
   Po czasie $\Delta t$ znane są nowe położenia par zewnętrznych $A_1$ i $C_1$. Nowe położenie przegubu wewnętrznego $B_1$ leży na **przecięciu dwóch łuków** $k_B'$ i $k_B''$ zakreślonych z $A_1$ i $C_1$ promieniami równymi długościom członów $AB$ i $CB$.

> **[RYS. 38 – spójrz na str. 37 w oryginale]**  
> Zobacz bazową konstrukcję cyrklem dla dwuczłonu obrotowego: punkt $B_1$ powstaje na przecięciu okręgu $k_B'$ o środku $A_1$ (promień $AB$) i okręgu $k_B''$ o środku $C_1$ (promień $CB$).

![Rys. 38. Konstrukcja nowego położenia członów grupy II klasy z parami obrotowymi](./obrazy/rys_3_1.png)

2. **Grupa II klasy z zewnętrzną parą postępową (rys. 39):**  
   Po czasie $\Delta t$ znane jest nowe położenie punktu $A_1$ oraz nowe położenie prostej prowadnicy $c_1$. Punkt $B_1$ znajdujemy na **przecięciu łuku** $k_B'$ (zakreślonego z $A_1$ promieniem $AB$) **z prostą** $k_B''$ (równoległą do prowadnicy $c_1$ w odległości wynikającej z geometrii suwaka).

> **[RYS. 39 – spójrz na str. 38 w oryginale]**  
> Zwróć uwagę, że w porównaniu z rys. 38 drugi łuk zastąpiła prosta $k_B''$ określona przez nowe położenie prowadnicy $c_1$.

![Rys. 39. Konstrukcja nowego położenia członów grupy II klasy z zewnętrzną parą postępową](./obrazy/rys_3_2.png)

3. **Pozostałe odmiany grupy II klasy (rys. 40–42):**  
   Analogicznie elementarne konstrukcje geometryczne stosujemy dla:
   - dwuczłonu z **wewnętrzną parą postępową** (rys. 40 – prowadnica/jarzmo musi przejść przez nowe położenia obu przegubów zewnętrznych $A_1$ i $C_1$ przy zachowaniu stałego kąta/odsunięcia),
   - dwuczłonu z **zewnętrzną i wewnętrzną parą postępową** (rys. 41),
   - dwuczłonu z **dwiema zewnętrznymi parami postępowymi** (rys. 42 – punkt $B_1$ leży na przecięciu dwóch prostych równoległych do obu prowadnic $a_1$ i $c_1$).

> **[RYS. 40 – spójrz na str. 38 w oryginale]**  
> Prześledź wyznaczenie nowego położenia pary przesuwnej wewnętrznej: prosta osiowa członu przesuwnego łączy nowe położenia par zewnętrznych $A_1$ i $C_1$.

![Rys. 40. Konstrukcja nowego położenia członów II klasy z wewnętrzną parą postępową](./obrazy/rys_3_3.png)

> **[RYS. 41 – spójrz na str. 38 w oryginale]**  
> Zobacz konstrukcję dla układu z jedną zewnętrzną i jedną wewnętrzną parą postępową: położenie $B_1$ wynika z przecięcia prostej wyznaczonej przez $A_1$ (o zadanym kierunku względem prowadnicy) oraz prostej prowadnicy $c_1$.

![Rys. 41. Konstrukcja nowego położenia członów grupy II klasy z zewnętrzną i wewnętrzną parą postępową](./obrazy/rys_3_4.png)

> **[RYS. 42 – spójrz na str. 39 w oryginale]**  
> Zwróć uwagę na najprostszą konstrukcję z dwiema zewnętrznymi parami postępowymi: przegub $B_1$ wyznacza przecięcie dwóch prostych $k_B'$ i $k_B''$ wyznaczonych przez prowadnice $a_1$ i $c_1$.

![Rys. 42. Konstrukcja nowego położenia członów grupy II klasy z zewnętrznymi parami postępowymi](./obrazy/rys_3_5.png)

#### Konstrukcja dla grupy III klasy z parami obrotowymi (rys. 43)

Dla grupy czteroczłonowej (centralny człon trójwęzłowy $ABC$ + trzy ramiona $AD, BE, CF$) nie wystarczy już jedno przecięcie dwóch łuków – wykorzystuje się **pomocniczą trajektorię (tor próbny)** jednego z wierzchołków trójkąta (np. po rozpięciu jednego z ramion kreślimy krzywą $k_B'$ możliwych położeń punktu $B$ i przecinamy ją z łukiem $k_B''$ zakreślonym z $E_1$ promieniem $EB$).

> **[RYS. 43 – spójrz na str. 39 w oryginale]**  
> Zobacz, jak dla grupy III klasy wykreśla się pomocniczy tor punktu $B$ (przy zachowaniu więzów z $D_1$ i $F_1$), a następnie przecina go łukiem o środku $E_1$ i promieniu $BE$, aby znaleźć $B_1$.

![Rys. 43. Konstrukcja nowego położenia członów grupy III klasy](./obrazy/rys_3_6.png)

#### Przykłady rozwiązywania całych mechanizmów (rys. 44 i 45)

Mając opanowane konstrukcje dla pojedynczych grup, wyznaczamy nowe położenia całych mechanizmów kolejno od członu czynnego:

- **Mechanizm napędu listwy nożowej kosiarki (rys. 44):** przykład płaskiego mechanizmu złożonego z grup II klasy – po obrocie korby czynnej wyznaczamy kolejno nowe położenia dołączonych dwuczłonów.
- **Mechanizm wytrząsacza do słomy w kombajnie (rys. 45):** przykład mechanizmu z **grupą III klasy** – wykorzystuje metodę pomocniczej trajektorii do wyznaczenia nowego położenia złożonego członu wielowęzłowego.

> **[RYS. 44 – spójrz na str. 40 w oryginale]**  
> Prześledź kolejność przenoszenia nowego położenia od korby napędowej przez kolejne dwuczłony aż do suwaka listwy nożowej kosiarki.

![Rys. 44. Przykład konstrukcji nowego położenia mechanizmu](./obrazy/rys_3_7.png)

> **[RYS. 45 – spójrz na str. 40 w oryginale]**  
> Zobacz wyznaczenie nowego położenia wytrząsacza słomy z grupą III klasy za pomocą przecięcia pomocniczej krzywej trajektorii z łukiem okręgu.

![Rys. 45. Przykład konstrukcji nowego położenia mechanizmu (wytrząsacza do słomy) z grupą III klasy](./obrazy/rys_3_8.png)

### 3. Pułapki / na co uważać w zadaniach

- **Dwa punkty przecięcia łuków (konfiguracja „otwarta” vs „skrzyżowana”)!** Dwa okręgi $k_B'$ i $k_B''$ z rys. 38 przecinają się w **dwóch** punktach. Zawsze wybieraj to przecięcie, które odpowiada **ciągłości ruchu** względem położenia początkowego (człony nie przeskakują nagle na drugą stronę bez przejścia przez położenie martwe).
- **W grupie III klasy nie próbuj na siłę przecinać dwóch okręgów bezpośrednio** – każde z trzech zewnętrznych ramion daje osobny warunek, więc graficznie musisz zastosować tor próbny jednego wierzchołka (jak na rys. 43 i 45).

### 4. Pytania kontrolne

1. Jakie dwie figury geometryczne przecinamy, aby wyznaczyć nowe położenie przegubu $B_1$ w grupie II klasy z trzema parami obrotowymi (rys. 38), a jakie w grupie z zewnętrzną parą postępową (rys. 39)?
2. Dlaczego przy przecięciu dwóch łuków $k_B'$ i $k_B''$ musimy uważać na wybór właściwego punktu przecięcia?
3. Czym różni się wykreślne wyznaczanie nowego położenia grupy III klasy (rys. 43) od wyznaczania położenia grupy II klasy?

---

## 3.2.2. Trajektorie

### 1. O co tu chodzi

W wielu maszynach nie obchodzi nas samo położenie korby, lecz **kształt ścieżki (toru)**, po której porusza się końcówka robocza – np. ząb podajnika, ramię mieszadła czy chwytak. Gdy na taki tor naniesiemy punkty odpowiadające **równym odstępom czasu $\Delta t$**, otrzymujemy **tor ocechowany**, z którego od razu widać, gdzie punkt przyspiesza (duże odstępy między kropkami), a gdzie zwalnia (kropki gęsto zbite).

### 2. Konkretna teoria i wzory

**Trajektoria (tor) punktu** to miejsce geometryczne jego kolejnych położeń w przyjętym układzie odniesienia.

#### Dwie metody graficznego wykreślania trajektorii $k_M$

1. **Metoda geometryczna (rys. 46):** wyznaczamy szereg kolejnych położeń członu, do którego należy badany punkt $M$ (za pomocą konstrukcji z podrozdz. 3.2.1), a następnie łączymy otrzymane punkty $M_1, M_2, \dots$ gładką krzywą $k_M$.

> **[RYS. 46 – spójrz na str. 41 w oryginale]**  
> Zobacz, jak kolejne położenia łącznika $BC$ (wyznaczone dla kolejnych położeń korby) generują kolejne punkty krzywej łącznikowej $k_M$.

![Rys. 46. Wykreślanie trajektorii kM metodą geometryczną](./obrazy/rys_3_9.png)

2. **Metoda wzornikowa (rys. 47):** wycinamy z kalki lub kartonu sztywny szablon (wzornik) członu z zaznaczonymi przegubami (np. $B, C$) oraz szukanym punktem $M$. Przesuwamy wzornik tak, aby jego punkty bazowe $B, C$ leżały na znanych torach sąsiednich par (np. okręgu i prostej), i nakłuwamy kolejne położenia punktu $M$.

> **[RYS. 47 – spójrz na str. 41 w oryginale]**  
> Zwróć uwagę na ideę kalki/wzornika z trzema punktami $B, C, M$: szybkie przykładanie wzornika do torów punktów $B$ i $C$ pozwala wykreślić całą krzywą $k_M$ bez dziesiątek łuków cyrkla.

![Rys. 47. Wykreślanie trajektorii kM przy wykorzystaniu wzornika](./obrazy/rys_3_10.png)

#### Tor ocechowany (rys. 48)

Jeżeli na wykreślonej trajektorii punktu $M$ zaznaczymy kolejne położenia odpowiadające **jednakowym przedziałom czasu $\Delta t$**, otrzymujemy **tor ocechowany**.

- **Ułatwienie w praktyce:** najczęściej człon czynny (np. korba $AB$) obraca się ze **stałą prędkością kątową** ($\omega = \text{const}$). Wtedy równym przedziałom czasu $\Delta t$ odpowiadają **jednakowe kąty obrotu korby** $\Delta\varphi = \omega \Delta t$ (czyli równe podziały okręgu toru punktu $B$, jak na rys. 48).

> **[RYS. 48 – spójrz na str. 42 w oryginale]**  
> Zauważ podział okręgu korby na równe sektory czasowe (punkty $1, 2, \dots$) i odpowiadające im nierównomierne odstępy punktów na torze $k_M$ – od razu widać fazy szybkiego i wolnego ruchu punktu $M$.

![Rys. 48. Przykład toru ocechowanego](./obrazy/rys_3_11.png)

**Do czego służy znajomość trajektorii i toru ocechowanego?**
1. Czasem jest niezbędna do wyznaczenia kolejnych położeń samego mechanizmu (np. mechanizmy z grupą III klasy, rys. 45).
2. Często kształt trajektorii decyduje o istocie działania maszyny (tzw. mechanizmy prowadzące).
3. Tor ocechowany stanowi bazę do wyznaczania prędkości i przyspieszeń (metoda toru ocechowanego – podrozdz. 3.3.3, oraz metoda wykresów kinematycznych – podrozdz. 3.3.5).

### 3. Pułapki / na co uważać w zadaniach

- **Równe podziały okręgu korby = równe przedziały $\Delta t$ TYLKO wtedy, gdy $\omega_{\text{korby}} = \text{const}$!** Jeśli prędkość kątowa napędu jest zmienna w czasie, równe kąty $\Delta\varphi$ nie odpowiadają już równym czasom $\Delta t$.
- **Nie myl równych odstępów czasu z równymi odstępami drogi.** Na torze ocechowanym (rys. 48) odcinki łuku między kolejnymi numerami $1\text{–}2$, $2\text{–}3$ mają różne długości – właśnie ta różnica informuje o zmianie prędkości punktu $M$.

### 4. Pytania kontrolne

1. Czym różni się zwykła trajektoria punktu od toru ocechowanego?
2. Kiedy podział toru korby na równe łuki (kąty) pozwala bezpośrednio wyznaczyć tor ocechowany dowolnego punktu mechanizmu?
3. Na czym polega metoda wzornikowa wykreślania trajektorii (rys. 47) i kiedy jest szybsza od metody geometrycznej?

---

## 3.3.1. Środki obrotu

### 1. O co tu chodzi

Każdy, nawet najbardziej skomplikowany ruch płaski jednego członu względem drugiego można w danej chwili opisać jak **czysty obrót wokół jednego punktu** – tzw. **chwilowego środka obrotu $S_{kl}$**. W tej jednej sekundzie dwa pokrywające się punkty obu członów poruszają się dokładnie tak samo (ich prędkość względna wynosi zero). Znając środki obrotu, potrafimy błyskawicznie wskazać kierunki prędkości i policzyć przełożenia kątowe bez rysowania całego planu prędkości.

### 2. Konkretna teoria i wzory

#### Definicja środka obrotu $S_{kl}$ i liczba środków w układzie

Rozpatrzmy dwa człony $k$ i $l$ w płaskim ruchu względnym, ze sztywno związanymi płaszczyznami $\pi_k$ i $\pi_l$ (rys. 49). Zawsze można znaleźć na nich parę pokrywających się w danej chwili punktów $S_k \in \pi_k$ oraz $S_l \in \pi_l$, które mają identyczne prędkości liniowe:

$$\vec{v}_{S_k} = \vec{v}_{S_l} \iff \vec{v}_{S_k S_l} = \vec{0}$$

Punkt ten nazywamy **środkiem obrotu członu $k$ względem $l$** i oznaczamy symbolem **$S_{kl}$** (równoważnie $S_{lk}$).

> **[RYS. 49 – spójrz na str. 42 w oryginale]**  
> Zobacz dwie nakładające się płaszczyzny $\pi_k$ i $\pi_l$: w punkcie $S_{kl}$ prędkości obu członów są identyczne, więc z perspektywy jednego członu drugi w tej chwili obraca się wokół $S_{kl}$.

![Rys. 49. Ilustracja chwilowego środka obrotu członów k i l](./obrazy/rys_3_12.png)

Jeżeli w płaskim ruchu względnym znajduje się $n$ członów (wliczając podstawę), to całkowita liczba $i$ wszystkich środków obrotu jest równa liczbie 2-elementowych kombinacji z $n$:

$$i = \binom{n}{2} = \frac{n(n - 1)}{1 \cdot 2} \tag{15}$$

#### Trzy rodzaje środków obrotu (przykład czworoboku – rys. 50)

W czworoboku przegubowym (człony ruchome $1, 2, 3$ oraz podstawa $4$, czyli $n = 4$) ze wzoru (15) mamy:

$$i = \binom{4}{2} = \frac{4 \cdot 3}{1 \cdot 2} = 6$$

Wypisujemy je w uporządkowanej tablicy trójkątnej:

$$
\begin{matrix}
S_{12} & S_{13} & S_{14} \\
 & S_{23} & S_{24} \\
 & & S_{34}
\end{matrix}
$$

Dzielimy je na trzy kategorie:
1. **Środki stałe** ($S_{14}, S_{34}$) – przeguby łączące człony z podstawą (nie zmieniają położenia w przestrzeni).
2. **Środki trwałe** ($S_{12}, S_{23}$) – przeguby łączące dwa człony ruchome (przemieszczają się w układzie odniesienia, ale na obu członach są zawsze tym samym punktem konstrukcyjnym).
3. **Środki chwilowe** ($S_{13}, S_{24}$) – nie odpowiadają żadnemu przegubowi fizycznemu; w każdej chwili leżą w innym miejscu płaszczyzny.

> **[RYS. 50 – spójrz na str. 43 w oryginale]**  
> Prześledź na czworoboku przegubowym lokalizację wszystkich 6 środków: 2 stałe przy podstawie ($S_{14}, S_{34}$), 2 trwałe na końcach łącznika ($S_{12}, S_{23}$) oraz 2 chwilowe ($S_{13}$ na przecięciu prostych $b, d$ oraz $S_{24}$ na przecięciu prostych $a, c$).

![Rys. 50. Środki obrotu członów czworoboku przegubowego](./obrazy/rys_3_13.png)

#### Jak wyznaczać chwilowe środki obrotu? Twierdzenie o trzech środkach

Stałe i trwałe środki obrotu są dane wprost przez pary kinematyczne. **Chwilowe środki obrotu** wyznaczamy na dwa sposoby:
1. Z faktu, że środek leży na przecięciu prostych **prostopadłych do prędkości względnych** punktów jednego członu względem drugiego.
2. Z **twierdzenia o trzech środkach obrotu** (twierdzenia Arnholda–Kennedy'ego):

> **Przy trzech członach $k, l, m$ będących względem siebie w ruchu płaskim środki obrotu $S_{kl}$, $S_{km}$ oraz $S_{lm}$ leżą na jednej prostej.**

**Reguła indeksów (szybka sztuczka rachunkowa):** indeks szukanego środka powstaje z **niepowtarzających się cyfr** dwóch par znanych środków leżących na przecinających się prostych. Dla czworoboku z rys. 50 zapisujemy skrótowo:

- wyznaczenie $S_{13}$ jako przecięcia prostej $b$ ($S_{12}, S_{23}, S_{13}$) z prostą $d$ ($S_{14}, S_{34}, S_{13}$):
  $$S_{13} = (S_{12}\text{—}S_{23}) \cap (S_{14}\text{—}S_{34})$$
- wyznaczenie $S_{24}$ jako przecięcia prostej $a$ ($S_{14}, S_{12}, S_{24}$) z prostą $c$ ($S_{34}, S_{23}, S_{24}$):
  $$S_{24} = (S_{14}\text{—}S_{12}) \cap (S_{34}\text{—}S_{23})$$

#### Metoda grafu struktury dla mechanizmów wieloczłonowych (rys. 51)

W mechanizmie 6-członowym (rys. 51a) ze wzoru (15) mamy aż $i = \binom{6}{2} = 15$ środków obrotu. Aby nie pogubić się w kolejności ich wyznaczania:

1. Wypisujemy wszystkie 15 środków w tablicy trójkątnej i zakreślamy te, które wynikają wprost z par I klasy ($S_{12}, S_{23}, S_{34}, S_{14}, S_{45}, S_{56}, S_{16}$ – pamiętając, że dla pary postępowej $S_{23}$ leży w nieskończoności na kierunku prostopadłym do osi suwaka!).
2. Rysujemy pomocniczy **graf struktury** (rys. 51b): zaczernione wierzchołki to człony ($1\text{–}6$), a krawędzie łączące to **już znane** środki obrotu.
3. **Kluczowa zasada grafu:** bez trudu wyznaczymy każdy środek obrotu, którego odcinek (przekątna) **dzieli istniejący czworobok znanych krawędzi na dwa trójkąty**.
4. Na rys. 51b znane krawędzie tworzą dwa czworoboki: $1\text{–}2\text{–}3\text{–}4\text{–}1$ oraz $1\text{–}4\text{–}5\text{–}6\text{–}1$. W pierwszym z nich przekątna $2\text{–}4$ dzieli czworobok na dwa trójkąty ($1\text{–}2\text{–}4$ oraz $2\text{–}3\text{–}4$), co od razu podpowiada konstrukcję środka $S_{24}$:
   $$S_{24} = (S_{23}\text{—}S_{34}) \cap (S_{12}\text{—}S_{14})$$
   Przez $S_{34}$ prowadzimy prostą $a$ w kierunku środka $S_{23}$ (czyli prostopadłą do osi siłownika $2\text{–}3$), a przez $S_{12}$ i $S_{14}$ prostą $b$ – ich przecięcie daje $S_{24}$. Dodajemy krawędź $2\text{–}4$ do grafu i powtarzamy procedurę dla pozostałych środków ($S_{13}, S_{15}, S_{46}$ itd.).

> **[RYS. 51 – spójrz na str. 44 w oryginale]**  
> Porównaj mechanizm 6-członowy (a) z jego grafem struktury (b): przerywana przekątna $2\text{–}4$ w grafie natychmiast wskazuje dwa trójkąty $(1,2,4)$ i $(2,3,4)$, czyli proste $b\,(S_{12}\text{–}S_{14})$ i $a\,(S_{34}\text{–}S_{23}\to\infty)$ wyznaczające $S_{24}$.

![Rys. 51. Ilustracja metody wyznaczania środków obrotu członów układu w mechanizmach złożonych](./obrazy/rys_3_14.png)

### 3. Pułapki / na co uważać w zadaniach

- **Gdzie leży środek obrotu pary postępowej (suwaka)?** W nieskończoności ($\infty$), w kierunku **prostopadłym** do kierunku przesuwu (widać to na rys. 51a przy siłowniku 2–3: strzałka $S_{23}$ wskazuje kierunek prostopadły do osi tłoczyska, więc prosta $S_{34}\text{—}S_{23}$ to po prostu prosta przechodząca przez $S_{34}$ i prostopadła do osi tłoczyska!).
- **W $n$ we wzorze (15) ZAWSZE liczysz również podstawę!** Czworobok ma 3 człony ruchome + 1 podstawę $\implies n = 4 \implies i = 6$ (nie $3$!).
- **Równoległe proste przecinają się w nieskończoności:** jeśli dwie proste wyznaczające chwilowy środek obrotu są w danej chwili równoległe (np. w równoległoboku przegubowym), środek chwilowy leży w $\infty$, co oznacza, że człon wykonuje w tej chwili **ruch postępowy** ($\omega = 0$).

### 4. Pytania kontrolne

1. Oblicz ze wzoru (15) całkowitą liczbę środków obrotu w płaskim mechanizmie złożonym z $n = 8$ członów (razem z podstawą).
2. Wykorzystując regułę indeksów z twierdzenia o trzech środkach, zapisz dwie pary środków wyznaczających chwilowy środek $S_{46}$ w grafie z rys. 51b (czworobok $1\text{–}4\text{–}5\text{–}6\text{–}1$).
3. Jaka jest różnica między stałym, trwałym i chwilowym środkiem obrotu? Wskaż po jednym przykładzie z czworoboku na rys. 50.

---

## 3.3.2. Związki podstawowe analizy kinematycznej

### 1. O co tu chodzi

Każdy człon płaskiego mechanizmu wykonuje jeden z trzech ruchów: **postępowy**, **obrotowy** albo **płaski złożony** (który można rozbić na sumę postępowego i obrotowego). Do tego dochodzi ważny przypadek specjalny: **suwak ślizgający się po obracającej się prowadnicy**, gdzie pojawia się dodatkowe **przyspieszenie Coriolisa**. Ten podrozdział zbiera komplet wzorów wektorowych, z których buduje się wszystkie plany prędkości i przyspieszeń.

### 2. Konkretna teoria i wzory

#### 1. Ruch postępowy (rys. 52 i 53)

Człon wykonuje **ruch postępowy**, gdy dowolny odcinek $BC$ związany z tym członem pozostaje we wszystkich fazach ruchu **równoległy do swojego położenia początkowego** (nie obraca się: $\omega = 0$, $\varepsilon = 0$). Ruch postępowy nie musi być prostoliniowy – oprócz suwaka na prowadnicy realizuje go np. łącznik (3) równoległoboku przegubowego (rys. 52), którego punkty zakreślają jednakowe okręgi!

> **[RYS. 52 – spójrz na str. 45 w oryginale]**  
> Zwróć uwagę na łącznik (3) równoległoboku przegubowego: mimo że porusza się po okręgach, nie zmienia orientacji kątowej, więc wykonuje czysty ruch postępowy (krzywoliniowy).

![Rys. 52. Przykład mechanizmu z członem (3) w ruchu postępowym](./obrazy/rys_3_15.png)

Tory wszystkich punktów członu są jednakowe (przesunięte względem siebie – rys. 53a), a wektory prędkości (styczne do torów – rys. 53b) i przyspieszeń (zależne od krzywizny toru i parametrów ruchu – rys. 53c) są w danej chwili **identyczne dla wszystkich punktów członu**:

$$\vec{v}_B = \vec{v}_C = \vec{v}_i, \qquad \omega = 0 \tag{16}$$

$$\vec{a}_B = \vec{a}_C = \vec{a}_i, \qquad \varepsilon = 0 \tag{17}$$

> **[RYS. 53 – spójrz na str. 46 w oryginale]**  
> Zobacz rozkład wektorów wzdłuż członu $BC$ w ruchu postępowym: wszystkie tory (a), prędkości (b) i przyspieszenia (c) są równe i równoległe.

![Rys. 53. Tory, prędkości i przyspieszenia punktów członu BC w ruchu postępowym](./obrazy/rys_3_16.png)

#### 2. Ruch obrotowy (rys. 54)

W ruchu obrotowym członu $BC$ wokół stałego środka obrotu $O$ wszystkie punkty zakreślają współśrodkowe okręgi o promieniach $r_i$.

- **Prędkość liniowa punktu $I$:**

$$v_i = \omega r_i \qquad \text{lub wektorowo:} \qquad \vec{v}_i = \vec{\omega} \times \vec{r}_i \tag{18}$$

Wektory $\vec{v}_i$ są styczne do torów (prostopadłe do promieni $r_i$) i **widziane ze środka obrotu $O$ pod tym samym kątem** (rys. 54a):

$$\alpha_B = \alpha_C = \alpha_i$$

- **Przyspieszenie punktu $I$** rozkłada się na dwie wzajemnie prostopadłe składowe (rys. 54b):
  - **przyspieszenie normalne (dośrodkowe)** – wzdłuż promienia, ze zwrotem **do środka obrotu $O$**:
    $$a_i^n = \omega^2 \cdot r_i \qquad \text{lub} \qquad \vec{a}_i^n = \vec{\omega} \times (\vec{\omega} \times \vec{r}_i)$$
  - **przyspieszenie styczne** – prostopadłe do promienia, ze zwrotem zgodnym z przyspieszeniem kątowym $\varepsilon$:
    $$a_i^t = \varepsilon \cdot r_i \qquad \text{lub} \qquad \vec{a}_i^t = \vec{\varepsilon} \times \vec{r}_i$$

- **Przyspieszenie całkowite punktu $I$:**

$$\vec{a}_i = \vec{a}_i^n + \vec{a}_i^t \tag{19}$$

$$a_i = \sqrt{(a_i^n)^2 + (a_i^t)^2} = r_i \sqrt{\omega^4 + \varepsilon^2} \tag{19a}$$

Wektory przyspieszeń całkowitych tworzą z promieniami jednakowy kąt $\varphi$ i są widziane ze środka $O$ pod jednakowym kątem $\psi_B = \psi_C$. Przy stałej prędkości kątowej ($\omega = \text{const}$, $\varepsilon = 0$) przyspieszenie styczne znika i $\vec{a}_i = \vec{a}_i^n$.

> **[RYS. 54 – spójrz na str. 46 w oryginale]**  
> Porównaj proporcjonalny (trójkątny) rozkład prędkości (a – jednakowe kąty $\alpha_B = \alpha_C$) z rozkładem przyspieszeń (b – składowe $a^n$ do środka $O$, $a^t$ prostopadle do promienia, jednakowe kąty $\varphi$ i $\psi_B = \psi_C$).

![Rys. 54. Człon w ruchu obrotowym: a) rozkład prędkości, b) rozkład przyspieszeń](./obrazy/rys_3_17.png)

#### 3. Ruch złożony płaski (rys. 55–59)

Gdy dowolny odcinek $BC$ związany z członem przyjmuje w kolejnych chwilach położenia **nierównoległe** (rys. 55), mówimy o **ruchu płaskim złożonym**.

> **[RYS. 55 – spójrz na str. 47 w oryginale]**  
> Zobacz przemieszczenie członu $BC$ z położenia $B_1 C_1$ do nierównoległego położenia $B_2 C_2$ po krzywych torach $k_B$ i $k_C$.

![Rys. 55. Człon BC w ruchu płaskim złożonym](./obrazy/rys_3_18.png)

##### Interpretacja A – chwilowy obrót wokół bieguna $S$ (rys. 56)

W danej chwili ruch złożony można traktować jako czysty obrót wokół **chwilowego środka obrotu $S$** leżącego na przecięciu prostopadłych do prędkości $\vec{v}_B$ i $\vec{v}_C$. Wektory prędkości wszystkich punktów członu widać z punktu $S$ pod tym samym kątem $\alpha$, a prędkość kątowa członu wynosi:

$$\omega = \frac{v_C}{SC} = \frac{v_B}{SB} = \frac{v_I}{SI} \tag{20}$$

Pozwala to od razu wyznaczyć prędkość dowolnego punktu $I$ członu, gdy znamy prędkości dwóch innych punktów (albo jednego punktu i położenie $S$).

> **[RYS. 56 – spójrz na str. 47 w oryginale]**  
> Zauważ konstrukcję chwilowego środka obrotu $S$ na przecięciu prostopadłych do $\vec{v}_B$ i $\vec{v}_C$ oraz równość kątów $\alpha$, pod którymi widać wektory prędkości z punktu $S$.

![Rys. 56. Interpretacja ruchu złożonego członu BC za pomocą chwilowego środka obrotu](./obrazy/rys_3_19.png)

##### Interpretacja B – suma ruchu postępowego i obrotowego (prędkości, rys. 57)

Związek wektorowy między prędkościami dwóch punktów $B$ i $C$ należących do **tego samego sztywnego członu**:

$$\vec{v}_C = \vec{v}_B + \vec{v}_{CB} \qquad \text{lub} \qquad \vec{v}_B = \vec{v}_C + \vec{v}_{BC} \tag{21}$$

gdzie:
- $\vec{v}_{CB} = -\vec{v}_{BC}$ – prędkość względna punktu $C$ względem $B$,
- kierunek $\vec{v}_{CB}$ jest **prostopadły do odcinka $BC$**,
- moduł wynosi: $v_{CB} = \omega_{CB} l_{CB}$.

> **[RYS. 57 – spójrz na str. 48 w oryginale]**  
> Prześledź dwuetapowe przejście członu $B_1 C_1 \to B_2 C_2$: najpierw równoległe przesunięcie o $\vec{v}_B$ do położenia pośredniego $B_2 C_2^*$, a następnie czysty obrót wokół $B_2$ z prędkością względną $\vec{v}_{CB} \perp BC$.

![Rys. 57. Ruch złożony płaski członu BC jako suma ruchu postępowego i obrotowego](./obrazy/rys_3_20.png)

##### Chwilowy środek przyspieszeń $P$ (rys. 58)

Przez analogię do chwilowego środka obrotu $S$ wprowadzamy **chwilowy środek przyspieszeń $P$** – taki punkt związany z członem, którego przyspieszenie całkowite w danej chwili jest równe zeru ($\vec{a}_P = \vec{0}$). Położenie $P$ jest zazwyczaj **inne niż położenie $S$**. Wektory przyspieszeń $\vec{a}_B, \vec{a}_C$ tworzą z odcinkami $PB, PC$ jednakowe kąty $\varphi$ i są widziane z punktu $P$ pod jednakowym kątem $\psi$ ($\psi_B = \psi_C$).

> **[RYS. 58 – spójrz na str. 48 w oryginale]**  
> Zwróć uwagę na geometrię chwilowego środka przyspieszeń $P$: wszystkie wektory przyspieszeń są odchylone od promieni $PB, PC$ o ten sam kąt $\varphi$ i widziane z $P$ pod tym samym kątem $\psi$.

![Rys. 58. Człon BC w ruchu złożonym płaskim i jego chwilowy środek przyspieszeń](./obrazy/rys_3_21.png)

##### Przyspieszenia w ruchu złożonym jako suma ruchu postępowego i obrotowego (rys. 59)

Dla dwóch punktów $B$ i $C$ należących do **tego samego sztywnego członu** zachodzi:

$$\vec{a}_C = \vec{a}_B + \vec{a}_{CB} \tag{22}$$

gdzie przyspieszenie względne $\vec{a}_{CB} = \vec{a}_{CB}^n + \vec{a}_{CB}^t$ składa się z:
- **składowej normalnej** (kierunek wzdłuż $CB$, zwrot **od $C$ do $B$**):
  $$a_{CB}^n = \omega^2 \cdot l_{CB} = \frac{v_{CB}^2}{l_{CB}}$$
- **składowej stycznej** (kierunek **prostopadły do $CB$**, zwrot zgodny z $\vec{\varepsilon}$):
  $$\vec{a}_{CB}^t = \vec{\varepsilon} \times \vec{l}_{CB} \qquad (a_{CB}^t = \varepsilon \cdot l_{CB})$$

Po podstawieniu dostajemy podstawowe równanie przyspieszeń punktów jednego członu:

$$\vec{a}_C = \vec{a}_B + \vec{a}_{CB}^n + \vec{a}_{CB}^t \tag{23}$$

> **[RYS. 59 – spójrz na str. 49 w oryginale]**  
> Zobacz graficzny rozkład przyspieszenia punktu $C$ na unoszenie $\vec{a}_B$ oraz dwie prostopadłe składowe obrotu względnego wokół $B$: normalną $\vec{a}_{CB}^n$ (do $B$) i styczną $\vec{a}_{CB}^t$ ($\perp BC$).

![Rys. 59. Interpretacja przyspieszenia względnego aCB członu BC w ruchu złożonym płaskim](./obrazy/rys_3_22.png)

#### 4. Przypadek specjalny: suwak na ruchomej prowadnicy i przyspieszenie Coriolisa (rys. 60 i 61)

Rozpatrzmy suwak (2) ślizgający się po ruchomej (obracającej się z prędkością $\omega$) prowadnicy (1). Oznaczmy **dwa pokrywające się w danej chwili punkty należące do różnych członów**:
- punkt $B$ – związany z prowadnicą (1) (ruch unoszenia),
- punkt $C$ – pokrywający się z $B$, lecz należący do suwaka (2) (ruch bezwzględny).

- **Prędkość punktu $C$ (rys. 60):**

$$\vec{v}_C = \vec{v}_B + \vec{v}_{CB}$$

Tutaj prędkość względna $\vec{v}_{CB}$ ma kierunek **styczny do aktualnego położenia prowadnicy** (a nie prostopadły do odcinka między punktami!).

> **[RYS. 60 – spójrz na str. 49 w oryginale]**  
> Zwróć uwagę na kierunek $\vec{v}_{CB}$: ponieważ punkty $B$ (na prowadnicy 1) i $C$ (na suwaku 2) pokrywają się, wektor prędkości względnej $\vec{v}_{CB}$ jest styczny do prowadnicy (1).

![Rys. 60. Graficzny obraz związków między prędkościami wybranych punktów B i C należących do różnych członów](./obrazy/rys_3_23.png)

- **Przyspieszenie punktu $C$ (rys. 61):**

$$\vec{a}_C = \vec{a}_B + \vec{a}_{CB} \tag{24}$$

gdzie przyspieszenie względne w tym przypadku ma **trzy składowe**: normalną, styczną oraz **przyspieszenie Coriolisa**:

$$\vec{a}_{CB} = \vec{a}_{CB}^n + \vec{a}_{CB}^t + \vec{a}_{CB}^c \tag{25}$$

Poszczególne składowe wynoszą:
1. **Składowa normalna względna** (występuje **tylko na prowadnicy krzywoliniowej** o promieniu krzywizny $\rho$; skierowana wzdłuż $\rho$ **do środka krzywizny**):
   $$a_{CB}^n = \frac{v_{CB}^2}{\rho}$$
   Dla **prowadnicy prostoliniowej** ($\rho = \infty$):
   $$a_{CB}^n = \frac{v_{CB}^2}{\infty} = 0$$
2. **Składowa styczna względna** (równoległa do $\vec{v}_{CB}$, czyli styczna do prowadnicy):
   $$a_{CB}^t = \frac{\mathrm{d}v_{CB}}{\mathrm{d}t}$$
3. **Przyspieszenie Coriolisa:**
   $$\vec{a}_{CB}^c = 2\vec{\omega} \times \vec{v}_{CB} \qquad (a_{CB}^c = 2\omega v_{CB})$$
   **Szybka reguła graficzna kierunku i zwrotu:** obróć wektor prędkości względnej $\vec{v}_{CB}$ o **$90^\circ$ zgodnie ze zwrotem prędkości kątowej unoszenia $\omega$** (prowadnicy 1)!

Ostatecznie równanie przyspieszeń dla punktów pokrywających się w parze suwakowej ma postać:

$$\vec{a}_C = \vec{a}_B + \vec{a}_{CB}^n + \vec{a}_{CB}^t + \vec{a}_{CB}^c \tag{26}$$

> **[RYS. 61 – spójrz na str. 50 w oryginale]**  
> Prześledź wszystkie trzy składowe względne dla suwaka (2) na krzywoliniowej prowadnicy (1) obracającej się z prędkością $\omega$: $\vec{a}_{CB}^n$ do środka krzywizny, $\vec{a}_{CB}^t$ wzdłuż prowadnicy oraz $\vec{a}_{CB}^c$ obrócone o $90^\circ$ od $\vec{v}_{CB}$ zgodnie z $\omega$.

![Rys. 61. Składowe przyspieszenia względnego wybranych punktów B i C należących do członów (1) i (2)](./obrazy/rys_3_24.png)

### 3. Pułapki / na co uważać w zadaniach

- **Nigdy nie zapominaj o przyspieszeniu Coriolisa przy ruchomej (obracającej się) prowadnicy!** Jeśli prowadnica jest nieruchoma ($\omega = 0$) lub wykonuje tylko ruch postępowy ($\omega = 0$), wtedy $\vec{a}_{CB}^c = \vec{0}$. Ale jak tylko prowadnica się obraca (np. mechanizm jarzmowy / kulisowy), $\vec{a}_{CB}^c = 2\vec{\omega} \times \vec{v}_{CB}$ **zawsze istnieje** (o ile $v_{CB} \neq 0$)!
- **Uważaj na zwrot składowej normalnej $\vec{a}_{CB}^n$:** w równaniu $\vec{a}_C = \vec{a}_B + \vec{a}_{CB}^n + \vec{a}_{CB}^t$ wektor $\vec{a}_{CB}^n$ ma zawsze zwrot **od $C$ do $B$** (czyli od punktu szukanego do punktu odniesienia – łatwo zapamiętać po kolejności liter w indeksie $CB$: od $C$ do $B$!).
- **Chwilowy środek przyspieszeń $P$ to NIE jest chwilowy środek obrotu $S$!** Punkt o zerowej prędkości ($S$) zazwyczaj ma niezerowe przyspieszenie (np. dośrodkowe), a punkt o zerowym przyspieszeniu ($P$) porusza się z niezerową prędkością.

### 4. Pytania kontrolne

1. Z jakiej reguły graficznej najprościej wyznaczyć kierunek i zwrot przyspieszenia Coriolisa $\vec{a}_{CB}^c = 2\vec{\omega} \times \vec{v}_{CB}$ na rysunku płaskim?
2. Dlaczego w równaniu (26) składowa normalna $a_{CB}^n$ znika, gdy suwak porusza się po prostoliniowej obracającej się prowadnicy, ale przyspieszenie Coriolisa $\vec{a}_{CB}^c$ nadal nie znika?
3. Łącznik (3) równoległoboku przegubowego (rys. 52) porusza się po okręgach o promieniu $r$. Ile wynoszą jego prędkość kątowa $\omega$ i przyspieszenie kątowe $\varepsilon$, oraz jak mają się do siebie prędkości punktów $B$ i $C$?

---

## 3.3.3. Metoda toru ocechowanego

### 1. O co tu chodzi

Czasem mamy już wykreślony **tor ocechowany** punktu roboczego (np. z metody wzornikowej), ale nie chcemy budować całych planów prędkości i przyspieszeń dla wszystkich ogniw pośrednich. **Metoda toru ocechowanego** pozwala oszacować prędkość i przyspieszenie punktu bezpośrednio z trzech sąsiednich kropek na jego torze ($K-1$, $K$, $K+1$): łączymy skrajne kropki cięciwą (dostajemy prędkość), a odejmując wektorowo dwie kolejne cięciwy, dostajemy przyspieszenie.

### 2. Konkretna teoria i wzory

Niech będzie dany tor ocechowany $k_i$ punktu $I$ (rys. 62a), gdzie fragmenty drogi $p$ (między $K-1$ i $K$) oraz $q$ (między $K$ i $K+1$) odpowiadają równym przedziałom czasu $\Delta t$. Zastępujemy łuki $p$ i $q$ wektorami cięciw $\vec{a}$ oraz $\vec{b}$ (rys. 62b).

> **[RYS. 62 – spójrz na str. 51 w oryginale]**  
> Prześledź trzy kroki konstrukcji: (a) ocechowany tor $k_i$ z trzema kolejnymi punktami $K-1, K, K+1$, (b) zastąpienie łuków cięciwami $\vec{a}, \vec{b}$ i suma $\vec{c} = \vec{a} + \vec{b}$ wyznaczająca prędkość $\vec{v}_K$, (c) różnica $\vec{d} = \vec{b} - \vec{a}$ wyznaczająca przyspieszenie $\vec{a}_K$.

![Rys. 62. Wyznaczanie prędkości i przyspieszeń metodą toru ocechowanego](./obrazy/rys_3_25.png)

#### Wyznaczenie średniej prędkości w położeniu $K$

Średnią prędkość punktu $I$ w położeniu $K$ przybliżamy średnią arytmetyczną prędkości na sąsiednich odcinkach ($\vec{v}_a \cong \vec{a}/\Delta t$, $\vec{v}_b \cong \vec{b}/\Delta t$):

$$\vec{v}_K \cong \frac{\vec{v}_a + \vec{v}_b}{2} = \frac{\vec{a} + \vec{b}}{2\Delta t} \tag{27}$$

Oznaczając wypadkowy wektor cięciwy łączącej $(K-1)$ z $(K+1)$ jako $\vec{c} = \vec{a} + \vec{b}$:

$$\vec{v}_K \cong \frac{\vec{c}}{2\Delta t} \tag{27a}$$

Po uwzględnieniu podziałki przemieszczeń $\kappa_l\;[\text{m/mm}]$ (gdzie $(c)$ to długość odcinka na rysunku w $\text{mm}$):

$$\vec{v}_K \cong \frac{(\vec{c})\,\kappa_l}{2\Delta t} \tag{28}$$

#### Wyznaczenie średniego przyspieszenia w położeniu $K$

Średnie przyspieszenie przybliżamy ilorazem różnicy prędkości przez czas $\Delta t$:

$$\vec{a}_K \cong \frac{\vec{v}_b - \vec{v}_a}{\Delta t} = \frac{\vec{b} - \vec{a}}{\Delta t^2} \tag{29}$$

Oznaczając wektor różnicy $\vec{d} = \vec{b} - \vec{a}$ (wykreślany graficznie jako $\vec{b} + (-\vec{a})$ na rys. 62c):

$$\vec{a}_K \cong \frac{\vec{d}}{\Delta t^2}$$

Po uwzględnieniu podziałki przemieszczeń $\kappa_l$:

$$\vec{a}_K \cong \frac{(\vec{d})\,\kappa_l}{\Delta t^2} \tag{30}$$

#### Wzory dla ruchu cyklicznego mechanizmu

Mechanizmy pracują cyklicznie z okresem $T$. Jeżeli wykonują $n$ cykli (obrotów) na minutę, a cały okres $T$ podzielimy przy cechowaniu toru na $m$ równych przedziałów $\Delta t$, to:

$$T = m\Delta t \qquad \text{oraz} \qquad T = \frac{60}{n} \implies \Delta t = \frac{60}{m \cdot n}$$

Po podstawieniu $\Delta t$ do (28) i (30) dostajemy wygodne wzory robocze:

$$\vec{v}_K \cong (\vec{c}) \frac{\kappa_l \cdot m \cdot n}{120} \tag{31}$$

$$\vec{a}_K \cong (\vec{d}) \frac{\kappa_l \cdot m^2 \cdot n^2}{3600} \tag{32}$$

#### Dobór liczby przedziałów $m$ i szacowanie błędu

Większe $m$ zmniejsza błąd aproksymacji łuku cięciwą, ale skraca odcinki $\vec{a}, \vec{b}$, przez co gwałtownie rośnie wpływ błędów rysunkowych. Zalecenia praktyczne (za [11]):
- **$m = 18$** – gdy trajektoria mieści się w formacie **A6**,
- **$m = 24$** – gdy trajektoria mieści się w formacie **A4**.

Orientacyjne błędy samej metody przy takim doborze wynoszą:
- **6–4%** dla prędkości,
- **12–8%** dla przyspieszeń  
*(liczby te nie obejmują błędu wyznaczenia samych punktów toru ocechowanego).*

### 3. Pułapki / na co uważać w zadaniach

- **Uważaj na kolejność odejmowania w przyspieszeniu: $\vec{d} = \vec{b} - \vec{a}$ (nie $\vec{a} - \vec{b}$)!** Wektor $\vec{b}$ to krok *po* punkcie $K$, a $\vec{a}$ to krok *przed* punktem $K$. Odwrócenie różnicy da przeciwny zwrot przyspieszenia!
- **Nie zwiększaj $m$ w nieskończoność na kartce papieru.** Przy $m = 72$ na małym rysunku odcinki $\vec{a}$ i $\vec{b}$ miałyby po $2\;\text{mm}$, a ich różnica $\vec{d}$ utonęłaby w grubości linii ołówka (przyspieszenie jest proporcjonalne do $m^2$, więc błąd rysunkowy mnoży się przez $m^2$!).
- **Sprawdź jednostki $n$ we wzorach (31)–(32):** $n$ to liczba pełnych okresów (obrotów) **na minutę** ($\text{obr/min}$), bo w mianowniku użyto $60\;\text{s}$ ($2 \cdot 60 = 120$, $60^2 = 3600$).

### 4. Pytania kontrolne

1. Wyprowadź z zależności $\Delta t = \frac{60}{m\cdot n}$, skąd biorą się stałe $120$ we wzorze (31) oraz $3600$ we wzorze (32).
2. Dlaczego błędy wyznaczenia przyspieszeń metodą toru ocechowanego (12–8%) są dwukrotnie większe niż błędy prędkości (6–4%)?
3. Jaką liczbę przedziałów podziału okresu $m$ zaleca podręcznik, gdy trajektoria mieści się na formacie A4, a jaką dla formatu A6?

---

## 3.3.4. Metoda planów

### 1. O co tu chodzi

To **najważniejsza i najbardziej precyzyjna klasyczna metoda graficzna** w całej TMM. Zamiast rozrzucać wektory prędkości po całym schemacie mechanizmu, **przenosimy początki wszystkich wektorów do jednego wspólnego punktu – bieguna $\pi_v$** (dla prędkości) lub **$\pi_a$** (dla przyspieszeń). Dzięki temu równania wektorowe (21) i (23) zamieniają się w zgrabne, zamknięte wieloboki, a końce wektorów punktów jednego członu tworzą figurę **geometrycznie podobną do samego członu**!

### 2. Konkretna teoria i wzory

#### Plan prędkości członu i zasada podobieństwa (rys. 63)

Niech człon $BCM$ wykonuje ruch złożony płaski z prędkościami punktów $\vec{v}_B, \vec{v}_C, \vec{v}_M$ (rys. 63a). Rysując te wektory w podziałce $\kappa_v$ ze wspólnego **bieguna planu prędkości $\pi_v$**, otrzymujemy w ich końcach $b, c, m$ figurę $bcm$ – **plan prędkości członu** (rys. 63b).

> **[RYS. 63 – spójrz na str. 53 w oryginale]**  
> Porównaj trójkątny człon $BCM$ (a) z jego planem prędkości $bcm$ wykreślonym z bieguna $\pi_v$ (b): zwróć uwagę, że odcinki $bc, bm, cm$ są prostopadłe do odpowiednich boków członu i tworzą figurę podobną do $BCM$.

![Rys. 63. Plan prędkości: a) człon BCM w ruchu złożonym płaskim, b) plan prędkości członu BCM](./obrazy/rys_3_26.png)

Ze związków wektorowych typu (21):

$$\vec{v}_C = \vec{v}_B + \vec{v}_{CB}, \qquad \vec{v}_M = \vec{v}_B + \vec{v}_{MB}, \qquad \vec{v}_M = \vec{v}_C + \vec{v}_{MC}$$

wynika bezpośrednio, że boki figury $bcm$ reprezentują w podziałce $\kappa_v\;[\text{m/(s}\cdot\text{mm)}]$ odpowiednie prędkości względne:

$$v_{CB} = bc \cdot \kappa_v, \qquad v_{MB} = mb \cdot \kappa_v, \qquad v_{MC} = mc \cdot \kappa_v$$

Uwzględniając zwrot wektora ($\vec{v}_{kj} = -\vec{v}_{jk}$), odcinek skierowany od $c$ do $m$ daje prędkość punktu $M$ względem $C$ (a w zapisie ze str. 54 oryginału $\vec{v}_{CM} = \overrightarrow{cm} \cdot \kappa_v$ – uwaga na konwencję kolejności liter przy zwrocie wektora na rysunku!).

**Kluczowa zasada podobieństwa planu prędkości:**
> **Figura $bcm$ na planie prędkości jest geometrycznie podobna do członu $BCM$ i obrócona względem niego o $90^\circ$ zgodnie ze zwrotem prędkości kątowej $\omega$.**

Plany prędkości wszystkich kolejnych członów wykreślone ze **wspólnego bieguna $\pi_v$** tworzą **plan prędkości całego mechanizmu**.

#### Plan przyspieszeń członu i zasada podobieństwa (rys. 64)

Analogicznie odkładając wektory przyspieszeń punktów $B, C, M$ członu $BCM$ w podziałce $\kappa_a\;[\text{m/(s}^2\cdot\text{mm)}]$ ze wspólnego **bieguna planu przyspieszeń $\pi_a$** (rys. 64b), otrzymujemy figurę $bcm$ – **plan przyspieszeń członu**.

> **[RYS. 64 – spójrz na str. 54 w oryginale]**  
> Porównaj położenie członu $BCM$ i chwilowego środka przyspieszeń $P$ (a) z planem przyspieszeń $bcm$ z bieguna $\pi_a$ (b): widoczny jest też rozkład odcinka $cm$ na składową normalną $\vec{a}_{MC}^n$ ($cn$) i styczną $\vec{a}_{MC}^t$ ($nm$).

![Rys. 64. Plan przyspieszeń: a) człon BCM w ruchu złożonym płaskim, b) plan przyspieszeń członu BCM](./obrazy/rys_3_27.png)

**Zasada podobieństwa planu przyspieszeń:**
> **Plan przyspieszeń $bcm$ jest geometrycznie podobny do członu $BCM$ i obrócony względem niego o kąt $(180^\circ - \varphi)$ zgodnie ze zwrotem przyspieszenia kątowego $\varepsilon$, przy czym:**

$$\varphi = \operatorname{arctg}\frac{\varepsilon}{\omega^2}$$

Odcinki łączące końce wektorów na planie reprezentują całkowite przyspieszenia względne, np.:

$$\overrightarrow{cm} = \frac{\vec{a}_{MC}}{\kappa_a}, \qquad \vec{a}_{MC} = \vec{a}_{MC}^n + \vec{a}_{MC}^t \quad (\overrightarrow{cm} = \overrightarrow{cn} + \overrightarrow{nm})$$

gdzie:
- składowa normalna ma kierunek $MC$, zwrot od $M$ do $C$ i moduł:
  $$a_{MC}^n = \frac{v_{MC}^2}{l_{MC}}$$
  *(uwaga: w druku na str. 55 widnieje drobna literówka $a_{NC}^n$ zamiast $a_{MC}^n$)*,
- składowa styczna $a_{MC}^t = \varepsilon l_{MC}$ ma kierunek prostopadły do $MC$.

Plany przyspieszeń wszystkich członów wykreślone z jednego bieguna $\pi_a$ tworzą **plan przyspieszeń mechanizmu**.

#### Rozwiązywanie grupy II klasy z trzema parami obrotowymi (rys. 65)

Dane: grupa dwuczłonowa $ABC$ (rys. 65a) oraz wyznaczone wcześniej wektory $\vec{v}_A, \vec{a}_A$ punktu $A$ i $\vec{v}_C, \vec{a}_C$ punktu $C$. Szukamy $\vec{v}_B$ i $\vec{a}_B$.

**Konwencja podkreśleń w równaniach wektorowych:**
- **trzy kreski** ($\equiv$) – wektor w pełni znany (moduł, kierunek i zwrot),
- **jedna kreska** ($-$) – znany tylko kierunek wektora.

**Krok 1 – Plan prędkości (rys. 65b):** zapisujemy prędkość punktu $B$ raz od strony $A$, raz od strony $C$:

$$\vec{v}_B = \underset{\equiv}{\vec{v}_A} + \underset{-}{\vec{v}_{BA}} = \underset{\equiv}{\vec{v}_C} + \underset{-}{\vec{v}_{BC}} \tag{33}$$

- Kierunki $\vec{v}_{BA} \perp AB$ oraz $\vec{v}_{BC} \perp BC$ są znane.
- Z bieguna $\pi_v$ odkładamy $\vec{v}_A$ (koniec $a$) i $\vec{v}_C$ (koniec $c$), przez $a$ prowadzimy prostą $\perp AB$, przez $c$ prostą $\perp BC$ – ich przecięcie wyznacza punkt $b$, czyli szukany wektor $\vec{v}_B = \overrightarrow{\pi_v b} \cdot \kappa_v$.

**Krok 2 – Plan przyspieszeń (rys. 65c):** analogicznie dla przyspieszenia punktu $B$:

$$\vec{a}_B = \underset{\equiv}{\vec{a}_A} + \underset{\equiv}{\vec{a}_{BA}^n} + \underset{-}{\vec{a}_{BA}^t} = \underset{\equiv}{\vec{a}_C} + \underset{\equiv}{\vec{a}_{BC}^n} + \underset{-}{\vec{a}_{BC}^t} \tag{34}$$

gdzie składowe normalne obliczamy z już gotowego planu prędkości:

$$a_{BA}^n = \frac{v_{BA}^2}{l_{BA}}, \qquad a_{BC}^n = \frac{v_{BC}^2}{l_{BC}} \tag{35}$$

- Kierunki $\vec{a}_{BA}^n \parallel BA$ (zwrot $B \to A$) i $\vec{a}_{BC}^n \parallel BC$ (zwrot $B \to C$).
- Kierunki $\vec{a}_{BA}^t \perp BA$ oraz $\vec{a}_{BC}^t \perp BC$.
- Z bieguna $\pi_a$ odkładamy $\vec{a}_A$ i $\vec{a}_C$, doklejamy znane wektory $\vec{a}_{BA}^n$ i $\vec{a}_{BC}^n$, a przez ich końce prowadzimy prostopadłe kierunki składowych stycznych – przecięcie daje punkt $b$, czyli $\vec{a}_B = \overrightarrow{\pi_a b} \cdot \kappa_a$.

> **[RYS. 65 – spójrz na str. 56 w oryginale]**  
> Prześledź kompletne rozwiązanie grupy II klasy: schemat z kierunkami prędkości i przyspieszeń (a), zamknięty wielobok prędkości z bieguna $\pi_v$ (b) oraz wielobok przyspieszeń z bieguna $\pi_a$ z wyraźnymi kątami prostymi między składowymi $a^n$ i $a^t$ (c).

![Rys. 65. Plan prędkości i przyspieszeń grupy II klasy](./obrazy/rys_3_28.png)

#### Rozwiązywanie grupy III klasy (czteroczłonowej) – metoda punktów Assura (rys. 66 i 67)

Dla grupy czteroczłonowej z parami obrotowymi (centralny człon trójwęzłowy $ABC$ + ramiona $AD, BE, CF$, przy znanych prędkościach i przyspieszeniach punktów zewnętrznych $D, E, F$) nie da się od razu rozwiązać układu dwóch równań dla $A, B$ lub $C$. Stosujemy dlatego **punkty Assura** $R, S$ lub $T$ – są to pomocnicze punkty sztywno związane z członem trójwęzłowym $ABC$, leżące na przecięciu przedłużeń dwóch jego dwuwęzłowych ramion (np. $R = AD \cap BE$, rys. 66a).

**1. Plan prędkości grupy III klasy (rys. 66):**
Dla punktu Assura $R$ zapisujemy dwie drogi – od $D$ przez $A$ oraz od $E$ przez $B$:

$$\vec{v}_R = \vec{v}_A + \vec{v}_{RA} = \vec{v}_D + (\vec{v}_{AD} + \vec{v}_{RA}) \tag{36}$$

$$\vec{v}_R = \vec{v}_B + \vec{v}_{RB} = \vec{v}_E + (\vec{v}_{BE} + \vec{v}_{RB})$$

> **[DO SPRAWDZENIA W ORYGINALE - str. 57–58]**  
> W druku na str. 57 w drugim równaniu (36) pojawiła się drobna literówka `v_{RD}` zamiast `v_{RB}`, a w komentarzu na str. 58 powtórzono `v_{RD} oraz v_{RD}` zamiast `v_{RD} oraz v_{RE}`. Poniżej podano postać poprawną merytorycznie, zgodną z równaniami (37) i rys. 66.

Ponieważ $D, A, R$ leżą na jednej prostej, wektory $\vec{v}_{AD}$ i $\vec{v}_{RA}$ mają **ten sam kierunek** ($\perp RD$), więc można je zsumować w jeden wektor $\vec{v}_{RD}$ (i analogicznie $\vec{v}_{BE} + \vec{v}_{RB} = \vec{v}_{RE} \perp RE$). Dostajemy prosty układ dwóch równań:

$$\vec{v}_R = \underset{\equiv}{\vec{v}_D} + \underset{-}{\vec{v}_{RD}}, \qquad \vec{v}_R = \underset{\equiv}{\vec{v}_E} + \underset{-}{\vec{v}_{RE}} \tag{37}$$

- Odkładamy z $\pi_v$ znane wektory $\vec{v}_D, \vec{v}_E$ i przez ich końce $d, e$ prowadzimy prostopadłe do $RD$ i $RE$ – ich przecięcie daje punkt $r$ ($\vec{v}_R$, rys. 66b).
- Następnie wyznaczamy prędkość trzeciego wierzchołka $C$ z układu:

$$\vec{v}_C = \underset{\equiv}{\vec{v}_F} + \underset{-}{\vec{v}_{CF}}, \qquad \vec{v}_C = \underset{\equiv}{\vec{v}_R} + \underset{-}{\vec{v}_{CR}} \tag{38}$$

- Mając $r$ i $c$ (dwa punkty członu trójwęzłowego), wyznaczamy $a$ i $b$ z **zasady podobieństwa** planu prędkości do członu $ABCR$.

> **[RYS. 66 – spójrz na str. 59 w oryginale]**  
> Zobacz wyznaczenie punktów Assura $R, S, T$ na przedłużeniach ramion $DA, EB, FC$ (a) oraz dwuetapową budowę planu prędkości (b): najpierw punkt $r$ z przecięcia kierunków od $d$ i $e$, potem punkt $c$ z przecięcia kierunków od $f$ i $r$.

![Rys. 66. Przykład grupy III klasy i jej plan prędkości](./obrazy/rys_3_29.png)

**2. Plan przyspieszeń grupy III klasy (rys. 67):**
Tym samym punktem $R$ wyznaczamy najpierw $\vec{a}_R$:

$$\vec{a}_R = \vec{a}_A + \vec{a}_{RA}^n + \vec{a}_{RA}^t = \vec{a}_D + \vec{a}_{AD}^n + \vec{a}_{AD}^t + \vec{a}_{RA}^n + \vec{a}_{RA}^t \tag{39}$$

$$\vec{a}_R = \vec{a}_B + \vec{a}_{RB}^n + \vec{a}_{RB}^t = \vec{a}_E + \vec{a}_{BE}^n + \vec{a}_{BE}^t + \vec{a}_{RB}^n + \vec{a}_{RB}^t$$

gdzie wszystkie cztery składowe normalne znamy już z planu prędkości:

$$a_{RA}^n = \frac{v_{RA}^2}{l_{RA}}, \qquad a_{AD}^n = \frac{v_{AD}^2}{l_{AD}}, \qquad a_{RB}^n = \frac{v_{RB}^2}{l_{RB}}, \qquad a_{BE}^n = \frac{v_{BE}^2}{l_{BE}}$$

Grupując wektory równoległe ($\vec{a}_{RD}^n = \vec{a}_{AD}^n + \vec{a}_{RA}^n$, $\vec{a}_{RD}^t = \vec{a}_{AD}^t + \vec{a}_{RA}^t$ oraz analogicznie dla $RE$), upraszczamy układ (39) do postaci:

$$\vec{a}_R = \underset{\equiv}{\vec{a}_D} + \underset{\equiv}{\vec{a}_{RD}^n} + \underset{-}{\vec{a}_{RD}^t}, \qquad \vec{a}_R = \underset{\equiv}{\vec{a}_E} + \underset{\equiv}{\vec{a}_{RE}^n} + \underset{-}{\vec{a}_{RE}^t} \tag{40}$$

Po wyznaczeniu $r$ (rys. 67b) znajdujemy przyspieszenie punktu $C$ z układu:

$$\vec{a}_C = \underset{\equiv}{\vec{a}_R} + \underset{\equiv}{\vec{a}_{CR}^n} + \underset{-}{\vec{a}_{CR}^t}, \qquad \vec{a}_C = \underset{\equiv}{\vec{a}_F} + \underset{\equiv}{\vec{a}_{CF}^n} + \underset{-}{\vec{a}_{CF}^t} \tag{41}$$

gdzie:

$$a_{CR}^n = \frac{v_{CR}^2}{l_{CR}}, \qquad a_{CF}^n = \frac{v_{CF}^2}{l_{CF}}$$

Na koniec z zasady podobieństwa planu przyspieszeń do członu $ABCR$ odczytujemy punkty $a$ i $b$ (czyli $\vec{a}_A$ i $\vec{a}_B$).

> **[RYS. 67 – spójrz na str. 60 w oryginale]**  
> Prześledź na planie przyspieszeń (b) kolejność konstrukcji dla punktu $R$: z $\pi_a$ odkładamy $\vec{a}_D$ i $\vec{a}_E$, dodajemy zsumowane składowe normalne $\vec{a}_{RD}^n$ i $\vec{a}_{RE}^n$, przecinamy kierunki styczne w punkcie $r$, a następnie wyznaczamy $c$.

![Rys. 67. Przykład grupy III klasy i jej plan przyspieszeń](./obrazy/rys_3_30.png)

#### Jak wybór członu czynnego zmienia klasę mechanizmu i metodę analizy (rys. 68 i 69)

Dysponując procedurami dla grup II i III klasy, możemy przeanalizować niemal każdy mechanizm dźwigniowy – ale **zawsze zaczynamy od analizy strukturalnej**! Zobaczmy to na tym samym 6-członowym układzie $DABCMN$:

1. **Przypadek A (rys. 68) – członem czynnym jest korba (2) o zadanej $\omega_2$, szukamy $v_N = v_6$:**  
   Po odłączeniu korby (2) układ rozpada się na **dwie grupy II klasy**: najpierw grupa $3\text{–}4$ ($ABC$), potem grupa $5\text{–}6$ ($MNP$). To **mechanizm II klasy** – rozwiązujemy go kolejno prostą metodą dla grupy II klasy (rys. 65).

> **[RYS. 68 – spójrz na str. 62 w oryginale]**  
> Zwróć uwagę na rozkład mechanizmu przy napędzie od korby (2): dostajemy dwa osobne dwuczłony (3–4 oraz 5–6), które można rozwiązać po kolei bez punktów Assura.

![Rys. 68. Założenia do analizy kinematycznej mechanizmu: a) schemat mechanizmu II klasy, b) składowe grupy Assura](./obrazy/rys_3_31.png)

2. **Przypadek B (rys. 69) – ten sam układ, ale członem czynnym jest suwak (6) o zadanej $v_6$, szukamy $\omega_4$:**  
   Po odłączeniu suwaka (6) pozostałe człony ($2, 3, 4, 5$) tworzą jedną nierozkładalną **grupę III klasy**! Ten sam układ stał się teraz **mechanizmem III klasy** i do wyznaczenia $v_C$ (a stąd $\omega_4$) musimy użyć metody punktów Assura (rys. 66).

> **[RYS. 69 – spójrz na str. 63 w oryginale]**  
> Porównaj z rys. 68: przełożenie napędu na suwak (6) zamienia identyczny łańcuch 6-członowy w nierozkładalną grupę III klasy z centralnym trójkątem (3).

![Rys. 69. Założenia do analizy kinematycznej mechanizmu: a) schemat mechanizmu III klasy, b) składowe grupy Assura](./obrazy/rys_3_32.png)

### 3. Pułapki / na co uważać w zadaniach

- **Nie używaj różnych podziałek dla różnych członów na tym samym planie!** Cały plan prędkości mechanizmu musi mieć jedną wspólną podziałkę $\kappa_v$, a cały plan przyspieszeń – jedną wspólną podziałkę $\kappa_a$.
- **W metodzie punktów Assura (rys. 66–67) wektor $\vec{a}_{RD}^n$ to suma dwóch osobnych składowych normalnych!** Nie wolno liczyć go jednym wzorem $v_{RD}^2/l_{RD}$, bo $R$ i $D$ należą do *dwóch różnych* członów o różnych prędkościach kątowych – trzeba policzyć osobno $a_{AD}^n = v_{AD}^2/l_{AD}$ oraz $a_{RA}^n = v_{RA}^2/l_{RA}$ i dodać je wektorowo!
- **Kolejność liter na planie prędkości wyznacza zwrot!** Odcinek skierowany od $b$ do $c$ ($\overrightarrow{bc}$) odpowiada wektorowi $\vec{v}_{CB} = \vec{v}_C - \vec{v}_B$ (grot strzałki w $c$, ogon w $b$). Przekręcenie kierunku strzałki odwraca znak wyznaczonej prędkości kątowej $\omega$!

### 4. Pytania kontrolne

1. O jaki kąt i w którą stronę jest obrócony plan prędkości członu $bcm$ względem samego członu $BCM$, a o jaki kąt plan przyspieszeń?
2. Wyjaśnij, dlaczego w grupie III klasy (rys. 66) dla punktu Assura $R$ dwa nieznane wektory prędkości względnych $\vec{v}_{AD}$ i $\vec{v}_{RA}$ można złożyć w jeden wektor o znanym kierunku.
3. Na przykładzie rys. 68 i 69 wyjaśnij, jak zamiana członu czynnego w tym samym 6-członowym układzie zmienia metodę wyznaczania jego prędkości.

---

## 3.3.5. Metoda wykresów kinematycznych

*(Uwaga: w druku na str. 62 ten podrozdział omyłkowo ponumerowano jako „3.5.5.” zamiast „3.3.5.”, zgodnie ze spisem treści).*

### 1. O co tu chodzi

Plan prędkości daje tylko jedną „stopklatkę” z ruchu maszyny. Jeśli chcesz zobaczyć **cały przebieg prędkości $v(t)$ i przyspieszenia $a(t)$ przez pełny cykl pracy**, rysujesz **wykresy kinematyczne**. Gdy masz wykres przemieszczeń $s(t)$, potrafisz go **zróżniczkować graficznie** (przez prowadzenie stycznych), a gdy masz wykres prędkości $v(t)$, potrafisz go **scałkować graficznie**, aby odzyskać drogę $s(t)$ – dokładnie z zachowaniem ścisłych przeliczników podziałek.

### 2. Konkretna teoria i wzory

**Wykresy kinematyczne** przedstawiają graficznie zależność drogi $s$, prędkości $v$ i przyspieszenia $a$ (lub odpowiednio $\varphi, \omega, \varepsilon$) w funkcji czasu $t$ albo innej współrzędnej uogólnionej (np. kąta obrotu korby przy $\omega = \text{const}$). Podczas ich opracowania często wykonujemy operacje różniczkowania ($v = \mathrm{d}s/\mathrm{d}t$) lub całkowania ($v = \int a\,\mathrm{d}t$, $s = \int v\,\mathrm{d}t$).

#### 1. Różniczkowanie graficzne metodą stycznych (rys. 70)

Zadanie: dla znanej krzywej $s(t)$ (podziałki $\kappa_s, \kappa_t$) wyznaczyć krzywą prędkości $v(t)$ przy tej samej podziałce czasu $\kappa_t$ (układy umieszczone pionowo jeden pod drugim – rys. 70).

**Konstrukcja krok po kroku:**
1. Na krzywej $s(t)$ obieramy punkty $1s, 2s, 3s, \dots$ (np. co równy krok $\Delta t$) i kreślimy w nich **styczne** (nachylone pod kątami $\alpha_1, \alpha_2, \alpha_3, \dots$ do osi czasu).
2. Na ujemnej osi czasu dolnego układu $(v, t)$ przyjmujemy dowolny **biegun różniczkowania $H_v$** w odległości biegunowej **$e_v\;[\text{mm}]$** od początku układu.
3. Przez biegun $H_v$ prowadzimy **promienie równoległe do kolejnych stycznych** – na pionowej osi $(v)$ odcinają one długości $(v_1), (v_2), (v_3), \dots$ proporcjonalne do prędkości.
4. Rzutując poziomo te odcięte odcinki nad odpowiednie chwile $1, 2, 3, \dots$, dostajemy punkty $1v, 2v, 3v, \dots$, przez które prowadzimy krzywą $v(t)$.

> **[RYS. 70 – spójrz na str. 64 w oryginale]**  
> Prześledź przeniesienie kątów nachylenia stycznych $\alpha_1, \alpha_2, \alpha_3$ z wykresu $s(t)$ (a) na promienie wychodzące z bieguna $H_v$ w odległości $e_v$ (b) – im bardziej stroma styczna na $s(t)$, tym wyżej ląduje punkt na $v(t)$.

![Rys. 70. Przykład graficznej metody różniczkowania funkcji: a) krzywa s(t), b) rezultat różniczkowania v(t)](./obrazy/rys_3_33.png)

**Wyprowadzenie podziałki prędkości $\kappa_v$:**
Dla dowolnego punktu $I$:

$$v_i = \frac{\mathrm{d}s_i}{\mathrm{d}t} = \frac{\kappa_s}{\kappa_t} \frac{\mathrm{d}(s_i)}{\mathrm{d}(t)} = \frac{\kappa_s}{\kappa_t} \operatorname{tg}\alpha_i$$

Z trójkąta prostokątnego przy biegunie $H_v$ mamy z drugiej strony:

$$\operatorname{tg}\alpha_i = \frac{(v_i)}{e_v} \implies v_i = \frac{\kappa_s}{\kappa_t} \cdot \frac{(v_i)}{e_v}$$

Porównując to z definicją podziałki $v_i = (v_i)\,\kappa_v$, otrzymujemy **wzór na podziałkę krzywej zróżniczkowanej**:

$$\kappa_v = \frac{\kappa_s}{\kappa_t \cdot e_v} \tag{42}$$

Analogicznie, różniczkując wykres $v(t)$ z biegunem w odległości $e_a$, dostajemy podziałkę przyspieszeń:

$$\kappa_a = \frac{\kappa_v}{\kappa_t \cdot e_a}$$

**Ważne ograniczenie dokładności:** o ile jednokrotne różniczkowanie graficzne ($s \to v$) jest stosunkowo dokładne, o tyle **dwukrotne różniczkowanie graficzne ($s \to v \to a$) może prowadzić do istotnych błędów** (każde drobne zafalowanie stycznej wzmacnia się dwukrotnie).

#### 2. Całkowanie graficzne metodą stycznych (rys. 71)

To operacja dokładnie odwrotna do różniczkowania: z wykresu $v(t)$ wyznaczamy krzywą $s(t)$.

**Konstrukcja krok po kroku:**
1. Na danej krzywej $v(t)$ (rys. 71a) zaznaczamy punkty $1v, 2v, 3v, \dots$, a ich rzędne przenosimy poziomo na oś prędkości $(v)$.
2. Punkty na osi $(v)$ łączymy z dowolnie przyjętym na ujemnej osi czasu biegunem $H_v$ (w odległości $e_v$). Promienie te dają **kierunki stycznych** do szukanej krzywej $s(t)$ w chwilach $1, 2, 3, \dots$
3. W dolnym układzie $(s, t)$ (rys. 71b) zaznaczamy **punkt początkowy $1s$** wynikający z **warunków brzegowych** (ustala on stałą całkowania $(s_0)$).
4. Między kolejnymi chwilami ($1\text{–}2$, $2\text{–}3$, …) prowadzimy pionowe **linie podziału $l_{12}, l_{23}, \dots$** tak, aby **jednakowo zakreskowane pola** nad i pod stycznymi/krzywą w przedziale były sobie równe (rys. 71a).
5. Z punktu $1s$ prowadzimy pierwszą styczną aż do przecięcia z linią $l_{12}$ – dostajemy wierzchołek $L_{12}$ linii łamanej; od $L_{12}$ prowadzimy drugą styczną aż do $l_{23}$ (punkt $L_{23}$) itd. Otrzymana łamana $1s\text{–}L_{12}\text{–}L_{23}\text{–}\dots$ jest obwiednią stycznych, w którą wpisujemy gładką krzywą $s(t)$ przechodzącą przez punkty $1s, 2s, 3s, \dots$

> **[RYS. 71 – spójrz na str. 65 w oryginale]**  
> Zwróć uwagę na dwa kluczowe elementy całkowania: (a) wyznaczenie pionowych linii $l_{12}, l_{23}$ z warunku równości zakreskowanych pól oraz (b) budowę łamanej stycznych $1s\text{–}L_{12}\text{–}L_{23}$ opartej na punkcie początkowym $(s_0)$.

![Rys. 71. Przykład graficznej metody całkowania funkcji: a) krzywa v(t), b) rezultat całkowania s(t)](./obrazy/rys_3_34.png)

Z odwrotności operacji całkowania i wzoru (42) podziałka scałkowanego wykresu $s(t)$ wynosi:

$$\kappa_s = \kappa_v \cdot \kappa_t \cdot e_v \tag{43}$$

#### 3. Pełna analiza ruchu punktu $M$ i hodografy (rys. 72 i 73)

Gdy punkt $M$ porusza się po złożonym torze płaskim $k_M$ (rys. 72):
1. Rzutujemy tor ocechowany $k_M$ na osie układu $xy$, otrzymując osobne wykresy przemieszczeń $s_x(t)$ i $s_y(t)$.
2. Różniczkujemy je osobno, wyznaczając składowe prędkości $v_x(t), v_y(t)$ oraz przyspieszeń $a_x(t), a_y(t)$.
3. W dowolnym punkcie toru (np. w punkcie 6 na rys. 72) składamy składowe geometrycznie:
   $$\vec{v}_6 = \vec{v}_{x6} + \vec{v}_{y6}, \qquad \vec{a}_6 = \vec{a}_{x6} + \vec{a}_{y6}$$

> **[RYS. 72 – spójrz na str. 66 w oryginale]**  
> Zobacz kompletny arkusz analizy punktu $M$: rzutowanie toru $k_M$ w dół daje $s_x(t) \to v_x(t) \to a_x(t)$, a w prawo daje $s_y(t) \to v_y(t) \to a_y(t)$; na dole po prawej złożono wektorowo $\vec{v}_6$ i $\vec{a}_6$.

![Rys. 72. Analiza ruchu punktu M metodą wykresów kinematycznych](./obrazy/rys_3_35.png)

**Hodografy prędkości i przyspieszeń (rys. 73):**  
Odkładając wszystkie wyznaczone wektory prędkości $\vec{v}_1, \vec{v}_2, \dots$ ze wspólnego bieguna $\pi_v$ i łącząc ich końce, dostajemy **hodograf prędkości $k_v$** (analogicznie z bieguna $\pi_a$ dostajemy **hodograf przyspieszeń $k_a$**).

**Niezwykle użyteczna własność hodografu prędkości (do kontroli wyników!):**
- Wektor przyspieszenia $\vec{a}_i$ ma zawsze **kierunek stycznej do hodografu prędkości $k_v$ w punkcie $i$**.
- Moduł przyspieszenia $a_i$ jest równy **chwilowej prędkości poruszania się końca wektora $\vec{v}_i$ po krzywej $k_v$**.

> **[RYS. 73 – spójrz na str. 67 w oryginale]**  
> Porównaj obok siebie trzy krzywe dla punktu $M$: tor ocechowany $k_M$ (wektor $\vec{v}_6$ styczny do $k_M$), hodograf prędkości $k_v$ (wektor $\vec{a}_6$ styczny do $k_v$ w punkcie 6!) oraz hodograf przyspieszeń $k_a$.

![Rys. 73. Tor ocechowany, hodograf prędkości i przyspieszeń punktu M](./obrazy/rys_3_36.png)

### 3. Pułapki / na co uważać w zadaniach

- **Odległość biegunowa $e_v$ we wzorach (42) i (43) wstawiamy w milimetrach ($\text{mm}$)!** Sprawdź rachunek jednostek we wzorze (42): $\frac{[\text{m/mm}]}{[\text{s/mm}]\cdot[\text{mm}]} = \left[\frac{\text{m}}{\text{s}\cdot\text{mm}}\right]$ – idealnie zgadza się z jednostką $\kappa_v$!
- **Nie zapominaj o stałej całkowania $(s_0)$ przy całkowaniu graficznym!** Samo pole pod krzywą $v(t)$ wyznacza jedynie *przyrost* drogi $\Delta s$ – bez punktu startowego $1s$ (warunku brzegowego) krzywa $s(t)$ może być przesunięta pionowo o dowolną wartość.
- **Zawsze używaj hodografu prędkości $k_v$ jako darmowego testu poprawności:** jeśli w punkcie $6$ Twój wektor przyspieszenia $\vec{a}_6$ nie jest styczny do krzywej $k_v$, to gdzieś w różniczkowaniu $v_x$ lub $v_y$ popełniłeś błąd!

### 4. Pytania kontrolne

1. Wykres $s(t)$ ma podziałki $\kappa_s = 0{,}01\;\text{m/mm}$ oraz $\kappa_t = 0{,}02\;\text{s/mm}$. Różniczkujemy go graficznie przy odległości biegunowej $e_v = 25\;\text{mm}$. Oblicz podziałkę prędkości $\kappa_v$ wraz z jednostką.
2. Dlaczego podręcznik ostrzega przed dwukrotnym graficznym różniczkowaniem krzywej $s(t) \to v(t) \to a(t)$?
3. Jaką geometryczną relację spełnia wektor przyspieszenia $\vec{a}_i$ względem hodografu prędkości $k_v$ (rys. 73)?

---

## Podsumowanie rozdziału 3

| Metoda graficzna | Co wyznacza? | Główne narzędzie / wzór | Kiedy stosować? |
| :--- | :--- | :--- | :--- |
| **Podziałki (3.1)** | Przelicznik rysunek $\leftrightarrow$ rzeczywistość | $\kappa_x = x/(x)$ (14) | Zawsze jako pierwszy krok każdej metody graficznej |
| **Konstrukcja położeń i trajektorii (3.2)** | Położenia członów, krzywe $k_M$, tor ocechowany | Rozkład na grupy Assura, łuki/proste, wzornik | Wstępne wyznaczanie kinematyki i stref pracy mechanizmu |
| **Środki obrotu (3.3.1)** | Środki stałe, trwałe i chwilowe $S_{kl}$ | $i = \binom{n}{2}$ (15), tw. o 3 środkach, graf struktury | Szybkie określanie kierunków prędkości i przełożeń |
| **Metoda toru ocechowanego (3.3.3)** | Przybliżone $\vec{v}_K$ i $\vec{a}_K$ w punkcie $K$ | $\vec{v}_K \cong (\vec{c})\frac{\kappa_l m n}{120}$, $\vec{a}_K \cong (\vec{d})\frac{\kappa_l m^2 n^2}{3600}$ (31)–(32) | Szybkie oszacowanie ruchu jednego punktu bez analizy ogniw pośrednich |
| **Metoda planów (3.3.4)** | Dokładne $\vec{v}$ i $\vec{a}$ wszystkich punktów i $\omega, \varepsilon$ członów | Wieloboki z biegunów $\pi_v, \pi_a$, podobieństwo, punkty Assura | Dokładna analiza wybranego położenia mechanizmów II i III klasy |
| **Wykresy kinematyczne i hodografy (3.3.5)** | Pełne przebiegi $s(t), v(t), a(t)$ i krzywe $k_v, k_a$ | Różniczkowanie $\kappa_v = \frac{\kappa_s}{\kappa_t e_v}$ (42), całkowanie $\kappa_s = \kappa_v \kappa_t e_v$ (43) | Pełny obraz całego cyklu pracy mechanizmu |

---

<details>
<summary><strong>Rozwiązania i wskazówki do pytań kontrolnych (kliknij, aby rozwinąć)</strong></summary>

### 3.1. Podziałki
1. $v_B = (v_B) \cdot \kappa_v = 45\;\text{mm} \cdot 0{,}04\;\frac{\text{m}}{\text{s}\cdot\text{mm}} = 1{,}8\;\text{m/s}$.
2. **$\kappa_a = 0{,}2\;\text{m/(s}^2\cdot\text{mm)}$.** Mniejsza wartość podziałki oznacza dłuższy odcinek wektora na rysunku ($2{,}5$ razy dłuższy), a więc mniejszy błąd względny przy odczycie linijką.
3. $\kappa_l = \frac{l}{(l)} = \frac{0{,}25\;\text{m}}{50\;\text{mm}} = 0{,}005\;\text{m/mm}$ (czyli skala $1:5$).

### 3.2.1. Położenia
1. W grupie obrotowej (rys. 38): **dwa łuki okręgów** $k_B'$ i $k_B''$ zakreślone z $A_1$ i $C_1$. W grupie z zewnętrzną parą postępową (rys. 39): **łuk okręgu** $k_B'$ z $A_1$ oraz **prosta** $k_B''$ wyznaczona przez nowe położenie prowadnicy $c_1$.
2. Ponieważ dwa okręgi przecinają się w **dwóch punktach** odpowiadających dwóm różnym konfiguracjom montażowym dwuczłonu; trzeba wybrać punkt zachowujący ciągłość ruchu z poprzedniego położenia.
3. W grupie II klasy położenie przegubu wewnętrznego daje jedno bezpośrednie przecięcie dwóch linii/łuków, natomiast w nierozkładalnej grupie III klasy (rys. 43) trzeba najpierw wykreślić **pomocniczy tor próbny** jednego wierzchołka i dopiero go przeciąć łukiem trzeciego ramienia.

### 3.2.2. Trajektorie
1. Zwykła trajektoria to jedynie geometryczny kształt toru punktu, natomiast **tor ocechowany** ma dodatkowo zaznaczone kolejne położenia punktu odpowiadające **równym odstępom czasu $\Delta t$**.
2. Wtedy, gdy człon napędzający (korba) obraca się ze **stałą prędkością kątową** ($\omega = \text{const}$).
3. Polega na wycięciu z kalki/kartonu sztywnego szablonu członu z naniesionymi punktami bazowymi i punktem $M$, a następnie przykładaniu go w kolejnych położeniach do znanych torów punktów bazowych – eliminuje żmudne wielokrotne kreślenie łuków cyrklem.

### 3.3.1. Środki obrotu
1. Ze wzoru (15): $i = \binom{8}{2} = \frac{8 \cdot 7}{2} = 28$ środków obrotu.
2. Przekątna $4\text{–}6$ dzieli czworobok $1\text{–}4\text{–}5\text{–}6\text{–}1$ na trójkąty $(1, 4, 6)$ i $(4, 5, 6)$, zatem $S_{46} = (S_{14}\text{—}S_{16}) \cap (S_{45}\text{—}S_{56})$.
3. **Stałe** nie zmieniają położenia w przestrzeni (przeguby w podstawie, np. $S_{14}, S_{34}$); **trwałe** to przeguby ruchome wiążące te same punkty dwóch członów (np. $S_{12}, S_{23}$); **chwilowe** nie odpowiadają żadnemu fizycznemu przegubowi i w każdej chwili leżą w innym miejscu (np. $S_{13}, S_{24}$).

### 3.3.2. Związki podstawowe analizy kinematycznej
1. Należy obrócić wektor prędkości względnej $\vec{v}_{CB}$ o **$90^\circ$ zgodnie ze zwrotem prędkości kątowej unoszenia $\omega$** (czyli obrotu prowadnicy).
2. Dla prowadnicy prostoliniowej promień krzywizny $\rho = \infty$, więc $a_{CB}^n = v_{CB}^2/\infty = 0$. Natomiast przyspieszenie Coriolisa zależy wyłącznie od $\omega$ prowadnicy i prędkości poślizgu $v_{CB}$ ($\vec{a}_{CB}^c = 2\vec{\omega}\times\vec{v}_{CB}$), więc przy obracającej się prowadnicy i ruchu suwaka nie znika.
3. Ponieważ łącznik (3) nie zmienia orientacji kątowej, wykonuje ruch postępowy: $\omega = 0$, $\varepsilon = 0$, a prędkości wszystkich jego punktów są w danej chwili identyczne ($\vec{v}_B = \vec{v}_C$).

### 3.3.3. Metoda toru ocechowanego
1. Podstawiając $\Delta t = \frac{60}{mn}$ do (28): $\frac{1}{2\Delta t} = \frac{mn}{2 \cdot 60} = \frac{mn}{120}$ (stąd $120$ w 31). Podstawiając do (30): $\frac{1}{\Delta t^2} = \frac{m^2 n^2}{60^2} = \frac{m^2 n^2}{3600}$ (stąd $3600$ w 32).
2. Przyspieszenie wymaga wyznaczenia różnicy dwóch bardzo zbliżonych wektorów cięciw ($\vec{d} = \vec{b} - \vec{a}$), co zwielokrotnia względny błąd pomiaru odcinków, a ponadto jest dzielone przez kwadrat krótkiego czasu $\Delta t^2$ (czyli mnożone przez $m^2$).
3. Dla formatu **A4** zaleca się **$m = 24$**, a dla formatu **A6** – **$m = 18$**.

### 3.3.4. Metoda planów
1. **Plan prędkości** $bcm$: obrócony o **$90^\circ$ zgodnie z $\omega$**. **Plan przyspieszeń** $bcm$: obrócony o **$(180^\circ - \varphi)$ zgodnie z $\varepsilon$**, gdzie $\varphi = \operatorname{arctg}(\varepsilon/\omega^2)$.
2. Ponieważ punkt Assura $R$ leży na przedłużeniu ramienia $DA$, punkty $D, A, R$ są współliniowe – więc oba prostopadłe do prostej $DAR$ wektory $\vec{v}_{AD}$ i $\vec{v}_{RA}$ mają **dokładnie ten sam kierunek** i można zastąpić ich sumę jednym wektorem $\vec{v}_{RD} \perp RD$.
3. Przy napędzie od korby (2) (rys. 68) układ rozkłada się na **dwie grupy II klasy** (rozwiązywane kolejno bez punktów Assura), natomiast przy napędzie od suwaka (6) (rys. 69) pozostałe cztery człony tworzą jedną nierozkładalną **grupę III klasy**, wymagającą metody punktów Assura.

### 3.3.5. Metoda wykresów kinematycznych
1. Ze wzoru (42): $\kappa_v = \frac{\kappa_s}{\kappa_t \cdot e_v} = \frac{0{,}01}{0{,}02 \cdot 25} = \frac{0{,}01}{0{,}5} = 0{,}02\;\text{m/(s}\cdot\text{mm)}$.
2. Ponieważ każde graficzne prowadzenie stycznych wnosi niewielki błąd nachylenia; jednokrotne różniczkowanie ($s \to v$) jest akceptowalne, ale powtórzenie operacji na przybliżonej krzywej $v(t)$ drastycznie wzmacnia błędy na wykresie $a(t)$.
3. Wektor przyspieszenia $\vec{a}_i$ jest zawsze **styczny do krzywej hodografu prędkości $k_v$ w odpowiadającym mu punkcie $i$** (a jego moduł równa się chwilowej prędkości ruchu końca wektora $\vec{v}_i$ wzdłuż $k_v$).

</details>
