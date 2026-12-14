# Część I. Struktura

# Rozdział 1. Pojęcia podstawowe

---

## 1.1. Człon (ogniwo)

### 1. O co tu chodzi

Każda maszyna składa się z części, które poruszają się względem siebie. W analizie kinematycznej nie interesuje nas jeszcze, ile śrub trzyma dany element ani z jakiej jest stali – łączymy wszystkie sztywno skręcone ze sobą detale w jedną bryłę i nazywamy ją **członem** (lub **ogniwem**). Liczy się wyłącznie to, które bryły poruszają się względem siebie i w których punktach łączą się z sąsiadami.

### 2. Konkretna teoria i wzory

#### Definicja i rodzaje fizyczne członów

- **Człon (ogniwo)** to element składowy układu kinematycznego wykonujący ruch względny w stosunku do pozostałych elementów.
- **Człon jednoczęściowy vs wieloczęściowy:** członem może być jeden detal (np. jednolity łącznik) albo cały zespół kilku części połączonych ze sobą **sztywno** (np. śruba rzymska z dwiema końcówkami oczkowymi i przeciwnakrętkami). Jeśli między częściami nie ma ruchu względnego, w kinematyce tworzą one **jeden człon**.

> **[RYS. 1 – spójrz na str. 7 w oryginale]**  
> Zwróć uwagę na podział pompy rotacyjnej na trzy człony: nieruchomą obudowę (1) oraz dwa obracające się wirniki (2 i 3).

![Rys. 1. Mechanizm pompy rotacyjnej](./obrazy/strona_07_img_1.png)

> **[RYS. 2 – spójrz na str. 8 w oryginale]**  
> Porównaj widok rzeczywisty wysięgnika ładowarki hydraulicznej (a) ze schematem kinematycznym (b) – zobaczysz, jak skomplikowaną konstrukcję redukuje się do 9 ponumerowanych członów (1–9) połączonych prostymi symbolami przegubów i siłowników.

![Rys. 2. Układ wysięgnika ładowarki hydraulicznej](./obrazy/strona_08_img_1.png)

> **[RYS. 3 – spójrz na str. 8 w oryginale]**  
> Zobacz przejście od detalu do modelu: jednolity łącznik (a) i złożony, regulowany łącznik skręcany (b) redukują się do dokładnie takiego samego schematu członu dwuwęzłowego (c).

![Rys. 3. Przykłady członów dwuwęzłowych](./obrazy/strona_08_img_2.png)

- **Człony sztywne** – to przypadek podstawowy w TMM: ich odkształcenia pod obciążeniem są na tyle małe, że nie wpływają istotnie na przenoszony ruch. W tym podręczniku (poza rozdz. 15) skupiamy się właśnie na układach członów sztywnych.
- **Człony podatne i płynowe** – definicja członu obejmuje także elementy odkształcalne (cięgna, sprężyny, resory) oraz zamknięte objętości cieczy lub gazów, o ile uczestniczą w przekazywaniu ruchu.

> **[RYS. 4 – spójrz na str. 8 w oryginale]**  
> Zwróć uwagę na resor (4) w mechanizmie napędu młota – pełni on rolę członu sprężystego pośredniczącego w przekazywaniu ruchu między dźwignią a bijakiem (6).

![Rys. 4. Mechanizm napędu młota](./obrazy/strona_08_img_3.png)

> **[RYS. 5 – spójrz na str. 9 w oryginale]**  
> Popatrz na zamkniętą objętość cieczy (3) między dwoma tłokami prasy hydraulicznej (2 i 4) w korpusie (1) – ciecz przenosi tu ruch, więc kinematycznie traktujemy ją jako pełnoprawny człon.

![Rys. 5. Mechanizm napędu prasy hydraulicznej](./obrazy/strona_09_img_1.png)

#### Role członów w układzie

1. **Podstawa (ostoja)** – wybrany człon, względem którego opisujemy ruch wszystkich pozostałych członów. Zwykle jest nieruchomy (obudowa 1 pompy na rys. 1, rama 1 ładowarki na rys. 2, korpus młota na rys. 4 i prasy na rys. 5).
2. **Człony czynne (napędzające)** – człony, do których doprowadzony jest napęd układu.
3. **Człony bierne (napędzane)** – człony wykonujące ruch wynikowy (roboczy).
4. **Człony pośredniczące** – człony przekazujące ruch i siły między członami czynnymi a biernymi.

#### Nazwy członów ruchomych według charakteru ruchu

- **Korba** – człon wykonujący pełny obrót ($360^\circ$) wokół osi związanej z podstawą.
- **Wahacz** – człon wykonujący ruch obrotowo-zwrotny w granicach kąta niepełnego ($< 360^\circ$).
- **Suwak** – człon wykonujący ruch postępowy (prostoliniowy).

#### Schematyzacja i węzłowość członów

Przy analizie kinematycznej pomijamy kształt zewnętrzny, masę czy technologię wykonania członu. Zostawiamy wyłącznie **wymiary kinematyczne** określające wzajemne położenie miejsc, w których człon łączy się ruchowo z innymi członami.

- Każde takie miejsce połączenia na pojedynczym członie to **półpara** (lub **półwęzeł**).
- Według liczby półpar dzielimy człony na **2-węzłowe, 3-węzłowe, …, $n$-węzłowe** (widać to bezpośrednio na schematach z rys. 2b i 3c).
- **Oznaczenia:**
  - $N_2, N_3, \dots, N_n$ – typ (węzłowość) członu (odpowiednio człon 2-, 3-, …, $n$-węzłowy),
  - $n_2, n_3, \dots, n_n$ – liczba członów danego typu występujących w analizowanym układzie,
  - $b$ – liczba wszystkich krawędzi (odcinków) łączących poszczególne półwęzły danego członu między sobą,
  - $b_w$ – liczba krawędzi schodzących się w jednym półwęźle tego członu.

> **[RYS. 6 – spójrz na str. 10 w oryginale]**  
> Porównaj górny wiersz (układy płaskie – wielokąty zakreskowane dla $N_3, N_4, N_5$) z dolnym wierszem (układy przestrzenne – sztywne wielościany z zaznaczonymi przekątnymi łączącymi półwęzły).

![Rys. 6. Oznaczenia płaskich i przestrzennych członów wielowęzłowych](./obrazy/strona_10_img_1.png)

### 3. Pułapki / na co uważać w zadaniach

- **Nie licz każdej śruby ani tulejki jako osobnego członu.** Jeśli elementy są ze sobą sztywno połączone (spaw, śruby, wcisk, zablokowana śruba rzymska), stanowią **jeden** człon.
- **Nie zapominaj o podstawie!** Podstawa (ostoja) też jest członem i wlicza się do całkowitej liczby członów $n$. Nawet jeśli na schemacie kreskowanie podstawy pojawia się w trzech różnych miejscach (np. trzy osobne łożyska przykręcone do tej samej ramy), to wszystkie te punkty należą do **jednego** członu – podstawy (zwykle oznaczanej numerem $1$ lub $0$).
- **Siłownik hydrauliczny to dwa człony, a nie jeden** (cylinder + tłoczysko przesuwające się względem siebie, jak człony 2–3 oraz 8–9 na rys. 2b).

### 4. Pytania kontrolne

1. Czy korbowód silnika spalinowego, skręcony z trzonu, pokrywy stopy, dwóch śrub i dwóch półpanewek, liczymy w kinematyce jako 1 człon czy jako 6 członów? Uzasadnij.
2. Jaką węzłowość ($N_i$) ma korpus mechanizmu, w którym osadzono łożysko korby, łożysko wahacza oraz prostoliniową prowadnicę suwaka?
3. Czym w sensie kinematycznym różni się korba od wahacza?

---

## 1.2. Para kinematyczna (węzeł kinematyczny)

### 1. O co tu chodzi

Pojedyncze człony nic jeszcze nie robią – dopiero ich ruchome połączenia tworzą mechanizm. Takie połączenie dwóch członów to **para kinematyczna** (węzeł kinematyczny). Zamiast uczyć się setek konstrukcji łożysk i prowadnic na pamięć, klasyfikujemy pary według jednej prostej zasady: **ile niezależnych ruchów jeden człon może jeszcze wykonać względem drugiego** (czyli ile ma stopni swobody).

### 2. Konkretna teoria i wzory

#### Definicja i podstawowe podziały par

- **Para kinematyczna (węzeł kinematyczny)** – ruchowe połączenie **dwóch** członów umożliwiające ich wzajemny ruch względny (przykłady widać już w pompie na rys. 1 i ładowarce na rys. 2).
- **Podział geometryczny (ze względu na przestrzeń ruchu):** pary **przestrzenne** i **płaskie**.
- **Podział ze względu na rodzaj styku elementów tworzących parę:**
  - **Pary niższe** – człony stykają się **powierzchnią** (np. przegub kulisty – powierzchnia sferyczna, łożysko ślizgowe walcowe, prowadnica pryzmatyczna).
  - **Pary wyższe** – człony stykają się wzdłuż **linii** lub w **punkcie** (np. kula w stożkowym gnieździe, kula na płaszczyźnie, styk zębów kół zębatych, krzywka z popychaczem).

> **[RYS. 7 – spójrz na str. 10 w oryginale]**  
> Porównaj trzy sposoby podparcia kulistej końcówki członu (2) na członie (1): pełny styk powierzchniowy w czaszy kulistej (a – para niższa), styk po okręgu/linii w stożku (b – para wyższa) i styk punktowy na płaszczyźnie (c – para wyższa).

![Rys. 7. Przykłady podziału par ze względu na rodzaj styku](./obrazy/strona_10_img_2.png)

#### Stopnie swobody i podział par na klasy

Swobodna bryła sztywna w przestrzeni 3D ma dokładnie **6 stopni swobody**:

- trzy niezależne ruchy postępowe (translacje) wzdłuż wzajemnie prostopadłych osi $x, y, z$:
  $$T_x,\quad T_y,\quad T_z$$
- trzy niezależne ruchy obrotowe (rotacje) wokół tych samych osi:
  $$R_x,\quad R_y,\quad R_z$$

> **[RYS. 8 – spójrz na str. 11 w oryginale]**  
> Zapamiętaj konwencję graficzną strzałek: proste strzałki wzdłuż osi oznaczają translacje ($T_x, T_y, T_z$), a łukowe strzałki wokół osi – rotacje ($R_x, R_y, R_z$).

![Rys. 8. Stopnie swobody i ich oznaczenia](./obrazy/strona_11_img_1.png)

Łącząc dwa człony w parę kinematyczną, nakładamy na nie ograniczenia ruchu, czyli **więzy**. Odbierają one od $1$ do $5$ stopni swobody (bo $0$ więzów oznacza brak połączenia, a $6$ więzów oznacza połączenie sztywne – jeden człon).

W konwencji przyjętej przez Millera (za polską szkołą TMM) **klasa pary (oznaczana cyframi rzymskimi $\text{I}, \text{II}, \text{III}, \text{IV}, \text{V}$) jest równa liczbie pozostałych (posiadanych) stopni swobody** jednego członu względem drugiego:

- **Klasa I** – 1 stopień swobody (5 więzów odebranych),
- **Klasa II** – 2 stopnie swobody (4 więzy odebranych),
- **Klasa III** – 3 stopnie swobody (3 więzy odebranych), np. przegub kulisty z rys. 7a (3 obroty $R_x, R_y, R_z$),
- **Klasa IV** – 4 stopnie swobody (2 więzy odebranych),
- **Klasa V** – 5 stopni swobody (1 więz odebrany), np. kula na płaszczyźnie z rys. 7c.

*Uwaga metodologiczna z oryginału (przypis na str. 11):* w części literatury (zwłaszcza starszej szkoły rosyjskiej, np. Artobolewski, a także Olędzki) stosuje się **odwrotną** konwencję, w której numer klasy pary oznacza **liczbę odebranych stopni swobody** (więzów). Zawsze sprawdzaj, w której konwencji pracujesz! W całym podręczniku Millera obowiązuje: **klasa = liczba posiadanych stopni swobody**.

##### Zestawienie przykładów par wszystkich 5 klas (Tabela 1 – str. 12)

| Klasa pary | Pozostałe stopnie swobody (przykład z Tabeli 1) | Liczba więzów | Przykładowe rozwiązanie konstrukcyjne |
| :---: | :---: | :---: | :--- |
| **I** | $T_x$ | 5 | Prowadnica pryzmatyczna (suwak o przekroju prostokątnym) |
| **II** | $T_x, R_x$ | 4 | Para walcowa (trzpień okrągły w tulei – obrót i przesuw wzdłuż tej samej osi) |
| **III** | $T_x, T_y, R_z$ | 3 | Płaski suwak/płyta między dwiema równoległymi ściankami (ruch płaski) |
| **IV** | $T_x, T_y, R_x, R_z$ | 2 | Walec w prowadnicy szczelinowej (przesuw w dwóch osiach i dwa obroty) |
| **V** | $T_x, T_y, R_x, R_y, R_z$ | 1 | Kula między dwiema równoległymi płaszczyznami (jeden odebrany ruch: $T_z$) |

> **[RYS. Tabela 1 – spójrz na str. 12 w oryginale]**  
> Zobacz rysunki przestrzenne konstrukcji i symboliczne strzałki stopni swobody dla każdej z pięciu klas par (I–V).

![Tabela 1. Przykłady par kinematycznych klas I–V](./obrazy/strona_12_img_1.png)

#### Różnice kinematyczne wewnątrz tej samej klasy – rzędy i odmiany

Dwie pary należące do tej samej klasy mogą mieć zupełnie inne własności kinematyczne. Decydują o tym:

1. **Liczba i rodzaj możliwych ruchów** (ile translacji, ile rotacji).
2. **Wzajemne położenie osi tych ruchów** (równoległe, prostopadłe przecinające się, zwichrowane).

> **[RYS. 9 – spójrz na str. 11 w oryginale]**  
> Porównaj dwie pary II klasy o ruchach $(T, R)$: w wariancie (a) oś obrotu i kierunek przesuwu są równoległe (wałek w tulei), a w wariancie (b) są do siebie prostopadłe.

![Rys. 9. Przykłady par II klasy (obrót i przesuw)](./obrazy/strona_11_img_2.png)

> **[RYS. 10 – spójrz na str. 13 w oryginale]**  
> Porównaj dwie pary II klasy o dwóch obrotach $(R, R)$: w wariancie (a) osie obrotów przecinają się pod kątem prostym, natomiast w wariancie (b) są prostopadłe, lecz wzajemnie zwichrowane (nie przecinają się).

![Rys. 10. Przykłady par II klasy (dwa obroty)](./obrazy/strona_13_img_1.png)

3. **Powiązania funkcyjne między ruchami elementarnymi** – czasem jeden ruch wymusza ściśle drugi (albo kilka innych). Przykłady:
   - **Para śrubowa** (rys. 11a): obrót $R_x$ jednoznacznie wymusza przesuw $T_x = f(R_x)$.
   - **Prowadnica ukośna/krzywoliniowa** (rys. 11b): przesuw $T_x$ jednoznacznie wymusza przesuw $T_y$, czyli $T_x = f(T_y)$.

Aby odróżnić ruchy **zależne funkcyjnie** od ruchów niezależnych, wpisujemy ich symbole **we wspólnym nawiasie okrągłym**: np. $(T_x R_x)$ dla pary śrubowej oraz $(T_x T_y)$ dla pary z rys. 11b. W obu przypadkach cały ruch opisuje **jedna** zmienna niezależna, więc są to nadal pary o **1 stopniu swobody (klasy I)**.

> **[RYS. 11 – spójrz na str. 13 w oryginale]**  
> Zobacz dwa przykłady par I klasy z ruchami sprzężonymi funkcyjnie: śrubę w nakrętce (a – zależność $T_x = f(R_x)$) oraz suwak prowadzony po rowku skośnym (b – zależność $T_x = f(T_y)$).

![Rys. 11. Przykłady par I klasy o funkcyjnym powiązaniu ruchów](./obrazy/strona_13_img_2.png)

Z tego powodu każdą klasę dzieli się dalej na **rzędy** (według liczby ruchów elementarnych powiązanych funkcyjnie) i **odmiany**. Dla klasy I wszystkie możliwe kombinacje zestawia Tabela 2:

##### Odmiany par klasy I w podziale na rzędy 1–6 (Tabela 2 – str. 14)

| Klasa | Rząd 1 | Rząd 2 | Rząd 3 | Rząd 4 | Rząd 5 | Rząd 6 |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| **I** | $T_x$<br>$R_x$ | $(T_x T_y)$<br>$(T_x R_y)$<br>$(T_x R_x)$<br>$(R_x R_y)$ | $(T_x T_y T_z)$<br>$(T_x T_y R_z)$<br>$(T_x T_y R_x)$<br>$(T_x R_y R_x)$<br>$(T_x R_y R_z)$<br>$(R_x R_y R_z)$ | $(T_x T_y T_z R_x)$<br>$(T_x T_y R_x R_y)$<br>$(T_x T_y R_x R_z)$<br>$(T_x R_x R_y R_z)$ | $(T_x T_y T_z R_x R_y)$<br>$(T_x T_y R_x R_y R_z)$ | $(T_x T_y T_z R_x R_y R_z)$ |

> **[RYS. Tabela 2 – spójrz na str. 14 w oryginale]**  
> Sprawdź układ wszystkich 19 odmian par I klasy uporządkowanych od rzędu 1 (czysty przesuw lub obrót) do rzędu 6 (wszystkie sześć ruchów sprzężonych jedną zależnością funkcyjną).

![Tabela 2. Rzędy i odmiany par kinematycznych I klasy](./obrazy/strona_14_img_1.png)

#### Pary płaskie

W zdecydowanej większości mechanizmów wszystkie człony poruszają się w płaszczyznach wzajemnie równoległych – są to **układy płaskie**.

- Swobodny człon w płaszczyźnie ma już tylko **3 stopnie swobody**: dwa przesuwy ($T_x, T_y$) w płaszczyźnie ruchu oraz jeden obrót ($R_z$) wokół osi prostopadłej do tej płaszczyzny (lub ich kombinację).
- Wynika stąd kluczowy wniosek: **pary płaskie mogą należeć wyłącznie do klasy I (1 stopień swobody) lub klasy II (2 stopnie swobody)** – i to tylko do wybranych odmian.

##### Najczęstsze pary płaskie i ich symbole strukturalne (Tabela 3 – str. 15)

| Klasa | Przykłady par płaskich | Możliwe ruchy względne | Symbol strukturalny |
| :---: | :--- | :--- | :--- |
| **I** | Para **obrotowa** (przegub walcowy) | 1 obrót ($R_z$) | Człony 1 i 2 połączone kółkiem z cyfrą **I** |
| **I** | Para **postępowa** (suwak w prowadnicy) | 1 przesuw ($T_x$) | Człony 1 i 2 połączone kółkiem z cyfrą **I** |
| **II** | Para **krzywkowa** (styk wyższy profili) | 2 ruchy (np. toczenie z poślizgiem: obrót + przesuw wzdłuż stycznej) | Człony 1 i 2 połączone kółkiem z cyfrą **II** |
| **II** | Para **kulisowa** (trzpień w wycięciu/rowku) | 2 ruchy (obrót trzpienia + przesuw wzdłuż rowka) | Człony 1 i 2 połączone kółkiem z cyfrą **II** |

> **[RYS. Tabela 3 – spójrz na str. 15 w oryginale]**  
> Zwróć uwagę na schematy czterech najpopularniejszych par płaskich (obrotowa, postępowa, krzywkowa, kulisowa) oraz ich uproszczone symbole strukturalne z wpisaną klasą I lub II.

![Tabela 3. Przykłady par płaskich i symbole strukturalne](./obrazy/strona_15_img_1.png)

### 3. Pułapki / na co uważać w zadaniach

- **Pułapka konwencji klas (Miller vs inne książki)!** Jeśli na kolokwium pomylisz klasy Millera (klasa = **pozostałe** stopnie swobody) z konwencją Artobolewskiego (klasa = **odebrane** stopnie swobody), dostaniesz odwrotne liczby w równaniu ruchliwości (zamiast $p_1$ wpiszesz $p_5$!). W całym tym podręczniku: przegub obrotowy i suwak to **klasa I** ($p_1$), a styk krzywki z popychaczem bez rolki to **klasa II** ($p_2$).
- **Para śrubowa to klasa I, nie II!** Mimo że śruba jednocześnie się obraca i przesuwa, oba te ruchy są sztywno powiązane skokiem gwintu: $(T_x R_x)$ daje **1** stopień swobody.
- **Nie myl pary wyższej z wyższą klasą na ślepo.** W układzie płaskim pary I klasy (obrotowa, postępowa) są parami niższymi, a pary II klasy (krzywkowa, zębata, kulisowa z trzpieniem punktowym) to pary wyższe. W 3D jednak przegub kulisty (rys. 7a) ma aż III klasę (3 stopnie swobody), a mimo to jest **parą niższą** (styk powierzchniowy)!

### 4. Pytania kontrolne

1. Do jakiej klasy (według konwencji Millera) i do jakiego rodzaju styku (niższa/wyższa) należy przegub kulisty (rys. 7a), a do jakiej kula oparta na płaszczyźnie (rys. 7c)?
2. Dlaczego w układach płaskich nie występują pary klasy III, IV ani V?
3. Ile stopni swobody ma nakrętka na śrubie (para śrubowa) i jak zapiszemy symbol jej ruchów względnych, aby podkreślić ich sprzężenie?

---

## 1.3. Łańcuch kinematyczny

### 1. O co tu chodzi

Gdy połączymy kilka członów za pomocą par kinematycznych, dostajemy **łańcuch kinematyczny**. Zanim zaczniemy cokolwiek liczyć, musimy umieć rozpoznać trzy podstawowe cechy jego budowy: czy porusza się w płaszczyźnie czy w przestrzeni, czy zamyka się w pętlę oraz czy ruch jednego członu jednoznacznie wymusza ruch całej reszty.

### 2. Konkretna teoria i wzory

**Łańcuch kinematyczny** to szereg członów połączonych ze sobą ruchowo (za pomocą par kinematycznych).

Wyróżniamy trzy podstawowe kryteria podziału łańcuchów:

1. **Płaskie i przestrzenne:**
   - **Łańcuch płaski** – wszystkie jego człony poruszają się w płaszczyznach wzajemnie równoległych (rys. 12a, b, c).
   - **Łańcuch przestrzenny** – warunek równoległości płaszczyzn ruchu nie jest spełniony (rys. 12d).
2. **Otwarte i zamknięte:**
   - **Łańcuch otwarty** – zawiera przynajmniej jeden człon, który tworzy parę kinematyczną tylko z **jednym** innym członem (ma „wolny koniec”, jak ramię robota na rys. 12a).
   - **Łańcuch zamknięty** – każdy człon łączy się z co najmniej dwoma innymi członami, tworząc zamknięty obwód lub kilka obwodów (rys. 12b, c, d).

> **[RYS. 12 – spójrz na str. 15 w oryginale]**  
> Zwróć uwagę na cztery konfiguracje: płaski łańcuch otwarty (a), płaski zamknięty z parą kulisową (b), płaski zamknięty wieloobwodowy (c) oraz przestrzenny łańcuch zamknięty z przegubem kulistym i parami o nierównoległych osiach (d).

![Rys. 12. Przykłady łańcuchów kinematycznych](./obrazy/strona_15_img_2.png)

3. **Jednobieżne i niejednobieżne (wymuszoność ruchu):**
   - **Łańcuch jednobieżny** – zadanemu położeniu (ruchowi) członu czynnego względem podstawy odpowiadają **ściśle określone, jednoznaczne** położenia (ruchy) wszystkich pozostałych członów. Przykład: czteroczłonowy łańcuch korbowo-wodzikowy z rys. 13a – obrót korby (2) jednoznacznie wyznacza położenie korbowodu (3) i suwaka (4).
   - **Łańcuch niejednobieżny** – ruch jednego członu czynnego (2) względem podstawy (1) **nie wystarcza** do jednoznacznego ustalenia położeń pozostałych członów. Przykład: pięcioczłonowy układ z rys. 13b – przy unieruchomionej korbie (2) reszta ogniw (3, 4, 5) nadal może się swobodnie przemieszczać. Układ stanie się jednobieżny dopiero wtedy, gdy **jednocześnie** będziemy napędzać drugi człon (np. obracać korbą 2 i jednocześnie przesuwać suwak 5 wzdłuż prowadnicy).

> **[RYS. 13 – spójrz na str. 16 w oryginale]**  
> Porównaj układ 4-członowy (a), gdzie położeniu korby $AB_1$ odpowiada jednoznaczne położenie suwaka $C_1$, z układem 5-członowym (b), gdzie przy ustalonym członie 2 ogniwa 3–4–5 mają dodatkową swobodę ruchu.

![Rys. 13. Przykładowe łańcuchy kinematyczne: jednobieżny i niejednobieżny](./obrazy/strona_16_img_1.png)

**Wniosek fizyczny:** jednobieżność zależy jednocześnie od dwóch rzeczy – **struktury układu** (liczby członów i klas par) oraz **liczby członów czynnych** (napędów).

### 3. Pułapki / na co uważać w zadaniach

- **„Łańcuch otwarty” nie znaczy „bez mechaniki”.** Manipulatory przemysłowe (roboty ramieniowe) to klasyczne łańcuchy otwarte – działają precyzyjnie dlatego, że każdy ich przegub ma osobny napęd.
- **Nie myl łańcucha jednobieżnego z łańcuchem o $W = 1$.** Układ pięcioczłonowy z rys. 13b ($W = 2$) jest niejednobieżny przy **jednym** napędzie, ale staje się w pełni **jednobieżny**, gdy podłączysz do niego **dwa** niezależne napędy.

### 4. Pytania kontrolne

1. Jaką prostą cechę musi mieć łańcuch, żeby zaklasyfikować go jako otwarty?
2. Co trzeba zrobić z pięcioczłonowym układem z rys. 13b, aby uzyskać w nim jednoznaczne (ściśle określone) ruchy wszystkich członów?
3. Czy układ zamknięty może być jednocześnie łańcuchem przestrzennym? Podaj przykład z rys. 12.

---

## 1.3.1. Ruchliwość łańcucha

### 1. O co tu chodzi

**Ruchliwość $W$** mówi nam po prostu, **ile niezależnych napędów trzeba podłączyć do łańcucha, żeby w pełni opanować jego ruch** (albo odwrotnie: ile pojedynczych ruchów trzeba w nim zablokować, żeby cały układ zamienił się w sztywną kratownicę). To najważniejszy parametr strukturalny w całej analizie kinematycznej.

### 2. Konkretna teoria i wzory

- **Ruchliwość (stopień ruchliwości) $W$** – w sensie fizycznym określa (z pewnymi zastrzeżeniami omawianymi w podrozdz. 1.6–1.8) liczbę stopni swobody, jakimi dysponują ruchome człony łańcucha względem jednego wybranego członu (podstawy).
- **Definicja równoważna (przez usztywnienie):** $W$ to liczba ograniczeń ruchów prostych (dodatkowych więzów), które po nałożeniu na ruchome człony powodują, że układ staje się **sztywny** ($W = 0$).

Przykłady intuicyjne:

1. **Płaski czworobok przegubowy $ABCD$ (rys. 14a):** człony mają względem podstawy jeden stopień swobody ($W = 1$). Jeśli zablokujemy ruch względny choćby w jednym przegubie, np. w parze $C$ (rys. 14b), cały układ robi się sztywny ($W = 0$). Potrzebowaliśmy 1 blokady $\implies W = 1$.

> **[RYS. 14 – spójrz na str. 17 w oryginale]**  
> Zwróć uwagę na podwójną kreskę blokującą obrót w przegubie $C$ na rys. 14b – wystarczy jedno takie usztywnienie, aby z ruchomego czworoboku $ABCD$ (a) powstała sztywna rama (b).

![Rys. 14. Ilustracja pojęcia ruchliwości łańcucha kinematycznego (W = 1)](./obrazy/strona_17_img_1.png)

2. **Płaski pięciobok przegubowy $ABCDE$ (rys. 15a):** aby go całkowicie usztywnić, musimy zablokować ruch w **dwóch** parach, np. w $B$ i $E$ (rys. 15b). Potrzebowaliśmy 2 blokad $\implies W = 2$.

> **[RYS. 15 – spójrz na str. 17 w oryginale]**  
> Porównaj ruchomy pięciobok (a) z wersją usztywnioną (b), gdzie do unieruchomienia konstrukcji konieczne są dwie blokady (w przegubach $B$ oraz $E$).

![Rys. 15. Ilustracja pojęcia ruchliwości łańcucha kinematycznego (W = 2)](./obrazy/strona_17_img_2.png)

**Warunek jednobieżności układu:**

$$\text{liczba członów czynnych} = W$$

W prostych mechanizmach ruchliwość $W$ można wyczuć intuicyjnie, jednak dla układów złożonych lub przestrzennych należy liczyć ją formalnie ze **wzorów strukturalnych** (podrozdz. 1.5).

### 3. Pułapki / na co uważać w zadaniach

- **Zablokowanie niewłaściwego przegubu nie dowodzi, że $W=1$.** Gdy testujesz usztywnienie intuicyjnie, blokada musi odbierać niezależny stopień swobody (zablokowanie już sztywnego podukładu nic nie zmienia).
- **Ruchliwość $W > 1$ nie jest błędem projektowym** – np. koparka czy ramię robota celowo mają kilka stopni swobody i dokładnie tyle samo niezależnych siłowników/silników.

### 4. Pytania kontrolne

1. Ile niezależnych blokad przegubów wymaga usztywnienie czworoboku przegubowego $ABCD$, a ile pięcioboku $ABCDE$?
2. Jaki warunek musi spełniać liczba członów czynnych względem ruchliwości $W$, aby układ był jednobieżny?
3. Co oznacza fizycznie sytuacja, w której układ ma $W = 0$?

---

## 1.4. Mechanizm, układ, maszyna

### 1. O co tu chodzi

W języku potocznym słowa „mechanizm”, „układ” i „maszyna” bywają używane zamiennie. W inżynierii mają one precyzyjną hierarchię: **mechanizm** służy do celowego przenoszenia i zamiany ruchu, **układ mechaniczny** to pojęcie szersze (obejmuje też konstrukcje chwilowo sztywne albo bez stałej podstawy), a **maszyna** realizuje już proces energetyczny (wykonuje pracę użyteczną lub zamienia jeden rodzaj energii w inny) i zwykle składa się z kilku współpracujących mechanizmów.

### 2. Konkretna teoria i wzory

#### 1. Mechanizm

**Mechanizm** to zamknięty łańcuch kinematyczny spełniający jednocześnie dwa warunki:

- ma jeden człon pełniący rolę **podstawy**,
- liczba jego **członów czynnych jest równa jego ruchliwości $W$** (jest więc układem **jednobieżnym**).

Istotą mechanizmu jest **przekazywanie ruchu**, często z jednoczesną zamianą jego charakteru lub parametrów (choć oczywiście w praktyce uczestniczą w tym siły).

Przykłady z rys. 16:
- **Mechanizm jarzmowy (rys. 16a):** zamienia ruch obrotowy członu (2) względem podstawy (1) na ruch obrotowo-zwrotny (wahadłowy) członu (4) względem podstawy.
- **Mechanizm krzywkowy (rys. 16b):** zamienia ruch obrotowy krzywki (2) na ruch postępowy popychacza (3).
- **Mechanizm zębaty z siłownikiem (rys. 16c):** zamienia względny ruch postępowy w siłowniku hydraulicznym (człony 2–3; w tekście oryginału oznaczonym $AB$) na ruch obrotowy koła zębatego (5).

> **[RYS. 16 – spójrz na str. 18 w oryginale]**  
> Prześledź wejście i wyjście ruchu w trzech klasycznych mechanizmach: obrót $\omega_{21} \to$ wahanie $\omega_{41}$ (a), obrót krzywki $\omega_{21} \to$ ruch postępowy $v_{31}$ (b) oraz wysuw siłownika $v_{32} \to$ obrót koła $\omega_{51}$ (c).

![Rys. 16. Przykłady mechanizmów](./obrazy/strona_18_img_1.png)

#### 2. Układ mechaniczny (układ kinematyczny)

Pojęcie **szersze** niż mechanizm – obejmuje wszystkie mechanizmy oraz urządzenia zbudowane z łańcuchów kinematycznych, które **nie spełniają** któregoś z warunków definicji mechanizmu, np.:

- przenoszą siły jako **łańcuchy sztywne** w fazie pracy (ruch względny służy tylko do wcześniejszego ustawienia),
- są **niejednobieżne**,
- **nie mają wyraźnie wyróżnionej podstawy**.

Przykłady z rys. 17:
- **Urządzenie zaczepowe (rys. 17a):** przenosi siłę uciągu ciągnika na ramę maszyny roboczej praktycznie bez ruchu względnego członów podczas pracy; ruch potrzebny jest wyłącznie podczas wcześniejszego ustawiania zaczepu przed obciążeniem.
- **Zawiesie do ładunków paletowych (rys. 17b):** dzięki przeciwciężarom swobodnie wisi na haku i utrzymuje poziome położenie wideł (członu 2) względem ziemi. Nie ma tu nieruchomej podstawy ani nie chodzi o sam ruch względny ogniw, lecz o orientację członu (2) względem pionu/ziemi.

> **[RYS. 17 – spójrz na str. 19 w oryginale]**  
> Zobacz, dlaczego to są układy mechaniczne, a nie klasyczne mechanizmy: zaczep ciągnika (a) pracuje pod obciążeniem jako układ sztywny, a zawiesie paletowe (b) wisi swobodnie bez nieruchomej podstawy.

![Rys. 17. Przykłady układów mechanicznych](./obrazy/strona_19_img_1.png)

#### 3. Maszyna

**Maszyna** to urządzenie, w którym przy udziale ruchu mechanicznego zachodzi **proces energetyczny**: wykonywanie pracy użytecznej lub przekształcanie jednego rodzaju energii w inny (szersze ujęcie energetyczne pojawia się w rozdz. 12).

Podział maszyn:
1. **Maszyny robocze** – zamieniają dostarczoną energię w pracę mechaniczną (np. tokarka, prasa, koparka).
2. **Silniki i generatory** – przekształcają jeden rodzaj energii w inny (np. silnik spalinowy, generator prądu elektrycznego).

Kluczowa cecha konstrukcyjna: **maszyna zawiera co najmniej jeden, a zazwyczaj kilka współpracujących ze sobą mechanizmów.**

- **Przykład 1 – maszyna do seryjnego wytłaczania z taśmy (1) półwyrobu $x$ (rys. 18):** pracują w niej wspólnie mechanizmy:
  - zębaty – człony $(0, 4, 5)$,
  - cierny (podający taśmę) – człony $(0, 2, 1, 3)$,
  - maltański (skokowy) – człony $(0, 7, 6)$,
  - krzywkowy – człony $(0, 9, 10, 13)$,
  - dwa mechanizmy dźwigniowe korbowo-wodzikowe – człony $(0, 8, 11, 12)$ oraz $(0, 13, 14, 15)$.
- **Przykład 2 – silnik spalinowy:** zawiera m.in. mechanizm korbowo-tłokowy, mechanizm krzywkowy rozrządu oraz mechanizmy przekładni.

> **[RYS. 18 – spójrz na str. 19 w oryginale]**  
> Prześledź na schemacie prasy do wytłaczania, jak jeden wspólny korpus (0) łączy aż sześć osobnych mechanizmów składowych zsynchronizowanych w jedną maszynę.

![Rys. 18. Przykład maszyny do przeróbki plastycznej z mechanizmami składowymi](./obrazy/strona_19_img_2.png)

### 3. Pułapki / na co uważać w zadaniach

- **Każdy mechanizm jest układem kinematycznym, ale nie każdy układ kinematyczny jest mechanizmem.** Jeśli układ jest otwarty, niejednobieżny lub nie ma podstawy, nazywaj go precyzyjnie *układem kinematycznym*, nie *mechanizmem*.
- **W złożonej maszynie szukaj podziału na osobne mechanizmy.** Na rys. 18 człon `0` (korpus) jest wspólną podstawą dla każdego z 6 wyodrębnionych mechanizmów – zauważ, że jeden człon pośredni (np. 13) może być członem wyjściowym jednego mechanizmu (krzywkowego) i jednocześnie wejściowym następnego (korbowo-wodzikowego).

### 4. Pytania kontrolne

1. Jakie dwa kluczowe warunki musi spełniać zamknięty łańcuch kinematyczny, aby można go było nazwać mechanizmem?
2. Dlaczego zawiesie paletowe z rys. 17b zaliczamy do układów mechanicznych, a nie do mechanizmów?
3. Podaj po dwa przykłady maszyn roboczych oraz silników/generatorów i wskaż różnicę w zachodzącym w nich procesie energetycznym.

---

## 1.5. Wzory strukturalne

### 1. O co tu chodzi

Przy 4 członach ruchliwość można ocenić „na oko”. Przy 8 członach albo w mechanizmie przestrzennym intuicja zawodzi – łatwo pomylić sprawny mechanizm ze sztywną kratownicą. **Wzory strukturalne** zamieniają analizę geometrii na proste odejmowanie: bierzemy łączną liczbę stopni swobody wszystkich ruchomych członów, zanim je połączyliśmy, i odejmujemy wszystkie stopnie swobody zabrane przez pary kinematyczne.

### 2. Konkretna teoria i wzory

#### Związki między liczbą członów, półpar i par

Oznaczmy:
- $n$ – ogólna liczba wszystkich członów w układzie (razem z podstawą),
- $n_i$ – liczba członów typu $N_i$ (czyli $i$-węzłowych, dla $i = 2, 3, \dots, w$, gdzie $w$ to maksymalna węzłowość członu w układzie),
- $p$ – ogólna liczba par kinematycznych,
- $m$ – ogólna liczba półpar (półwęzłów) w układzie.

Suma wszystkich członów:

$$n = n_2 + n_3 + n_4 + \dots + n_w \tag{1}$$

Każda para kinematyczna składa się dokładnie z dwóch półpar, więc:

$$m = 2p \tag{2}$$

Z drugiej strony każdy człon $i$-węzłowy wnosi $i$ półpar. Zsumowanie półpar ze wszystkich członów daje:

$$m = 2n_2 + 3n_3 + 4n_4 + \dots + w \cdot n_w \tag{3}$$

> **[DO SPRAWDZENIA W ORYGINALE - str. 20]**  
> W druku na str. 20 we wzorach (3) i (4) ostatni wyraz zapisano bez współczynnika $w$, tj. jako `... + n_w` zamiast `... + w n_w` (ewidentna literówka składu, ponieważ człon $w$-węzłowy wnosi $w$ półpar, analogicznie do $2n_2, 3n_3, 4n_4$).

Porównując (2) i (3), dostajemy związek strukturalny między liczbą par a liczbą członów różnej węzłowości:

$$2p = 2n_2 + 3n_3 + 4n_4 + \dots + w \cdot n_w \tag{4}$$

#### Wyprowadzenie wzorów na ruchliwość $W$ (krok po kroku)

Rozważmy dowolny łańcuch złożony z $n$ członów (rys. 19):

> **[RYS. 19 – spójrz na str. 20 w oryginale]**  
> Zobacz ideę wyprowadzenia wzoru: najpierw rozpatrujemy $n-1$ swobodnych członów ruchomych unoszących się nad podstawą (a), a potem łączymy je parami w gotowy łańcuch (b), odejmując więzy wprowadzone przez każdą parę.

![Rys. 19. Rysunek pomocniczy do wyprowadzenia wzorów strukturalnych](./obrazy/strona_20_img_1.png)

**Krok 1 – Ile stopni swobody mają człony przed połączeniem?**  
Jeden człon to nieruchoma podstawa, więc członów ruchomych jest $n - 1$. W przestrzeni 3D każdy swobodny człon ma $6$ stopni swobody, zatem łącznie mamy:

$$x = 6(n - 1)$$

**Krok 2 – Ile stopni swobody odbierają pary kinematyczne?**  
Oznaczmy przez $p_i$ liczbę par $i$-tej klasy w układzie ($i = 1, 2, 3, 4, 5$). Ponieważ para $i$-tej klasy pozostawia $i$ stopni swobody, to odbiera $(6 - i)$ stopni swobody. Łączna liczba odebranych stopni swobody wynosi:

$$y = \sum_{i=1}^{5} (6 - i)\, p_i$$

**Krok 3 – Obliczamy ruchliwość $W = x - y$:**

- **Dla łańcuchów przestrzennych (wzór ogólny):**

$$W = 6(n - 1) - \sum_{i=1}^{5} (6 - i)\, p_i \tag{5}$$

Po rozpisaniu sumy:

$$W = 6(n - 1) - 5p_1 - 4p_2 - 3p_3 - 2p_4 - 1p_5 \tag{7}$$

*(Uwaga: w oryginale na str. 21 po wyrazie $-1p_5$ stoi wielokropek `...`, mimo że klas par jest dokładnie 5.)*

- **Dla łańcuchów płaskich** (każdy człon swobodny ma $3$ stopnie swobody, a para $i$-tej klasy odbiera $3 - i$ stopni swobody; występują tylko $i = 1, 2$):

$$W = 3(n - 1) - \sum_{i=1}^{2} (3 - i)\, p_i \tag{6}$$

Po rozpisaniu sumy (tzw. **wzór strukturalny dla układów płaskich**):

$$W = 3(n - 1) - 2p_1 - 1p_2 \tag{8}$$

#### Przykłady obliczeniowe z oryginału

**Przykład 1 – Płaski mechanizm jarzmowo-krzywkowy (rys. 20):**

> **[RYS. 20 – spójrz na str. 22 w oryginale]**  
> Porównaj schemat kinematyczny (a) ze schematem strukturalnym (b): policz 5 członów (podstawa 1, krzywka 2, popychacz/dźwignia 3, suwak 4, ramię 5), pięć par klasy I ($A, B, C, D, F$) i jedną parę wyższą klasy II ($E$ – styk krzywki).

![Rys. 20. Schematy mechanizmu jarzmowo-krzywkowego](./obrazy/strona_22_img_1.png)

- Dane: $n = 5$, $p_1 = 5$, $p_2 = 1$.
- Obliczenia ze wzoru (8):

$$W = 3(5 - 1) - 2 \cdot 5 - 1 \cdot 1 = 12 - 10 - 1 = 1$$

- Wniosek: przy jednym członie czynnym (krzywka 2) mechanizm jest **jednobieżny**.

**Przykład 2 – Złożony łańcuch przestrzenny (rys. 21):**

> **[RYS. 21 – spójrz na str. 22 w oryginale]**  
> Zwróć uwagę na klasy poszczególnych par wypisane przy węzłach: $A(\text{I})$ i $D(\text{I})$ – dwie pary klasy I, $E(\text{II})$ – jedna para klasy II, $B(\text{III})$ – przegub kulisty klasy III, $C(\text{V})$ – styk punktowy kuli klasy V; łącznie 4 człony (1–4).

![Rys. 21. Przykład przestrzennego złożonego łańcucha kinematycznego](./obrazy/strona_22_img_2.png)

- Dane: $n = 4$, $p_1 = 2$, $p_2 = 1$, $p_3 = 1$, $p_4 = 0$, $p_5 = 1$.
- Obliczenia ze wzoru (7):

$$W = 6(4 - 1) - 5 \cdot 2 - 4 \cdot 1 - 3 \cdot 1 - 2 \cdot 0 - 1 \cdot 1 = 18 - 10 - 4 - 3 - 0 - 1 = 0$$

- Wniosek: mimo obecności ruchomych przegubów $W = 0$ oznacza, że **układ jest sztywny** – nie da się nim poruszyć (co byłoby bardzo trudne do oceny „na oko” w 3D).

### 3. Pułapki / na co uważać w zadaniach

- **Nie wstawiaj układu płaskiego do wzoru przestrzennego (7)!** Jeśli wrzucisz płaski czworobok przegubowy ($n=4, p_1=4$) do wzoru przestrzennego (7), dostaniesz $W = 6(3) - 5(4) = -2$ (pozorne przesztywnienie!), bo w 3D równoległość osi wszystkich czterech przegubów tworzy 3 więzy bierne. Dla układów płaskich **zawsze** używaj wzoru (8).
- **Uważaj na węzły wielokrotne (przeguby wspólne dla 3 lub więcej członów).** Jeśli w jednym punkcie na wspólnym sworzniu schodzą się $k$ człony, to tworzą one **$k - 1$ par kinematycznych**, a nie jedną! (Np. 3 człony na jednym sworzniu = 2 pary klasy I).
- **W $n$ zawsze wliczaj podstawę.** Dopiero w samym wzorze odejmujemy jedynkę jako $(n - 1)$.

### 4. Pytania kontrolne

1. Oblicz ruchliwość $W$ płaskiego mechanizmu, który ma $n = 6$ członów (z podstawą), $p_1 = 7$ par klasy I i $p_2 = 0$ par klasy II. Ile napędów potrzebuje, żeby być jednobieżny?
2. Wyprowadź w pamięci, skąd biorą się współczynniki $5, 4, 3, 2, 1$ we wzorze przestrzennym (7) oraz $2, 1$ we wzorze płaskim (8).
3. Dlaczego łańcuch przestrzenny z rys. 21 jest sztywny, mimo że zawiera m.in. przegub kulisty (III klasa) i parę V klasy?

---

## 1.6. Ruchliwość lokalna

### 1. O co tu chodzi

Czasem wzór strukturalny daje wynik $W = 2$, chociaż gołym okiem widzisz, że jeden silnik w zupełności wystarcza do jednoznacznego napędu mechanizmu. Dzieje się tak wtedy, gdy jakiś element (np. rolka na końcu popychacza albo łącznik między dwoma przegubami kulistymi) może **kręcić się wokół własnej osi, nie zmieniając przy tym położenia reszty mechanizmu**. Ten „wewnętrzny luz obrotowy” nazywamy **ruchliwością lokalną $W_L$**.

### 2. Konkretna teoria i wzory

#### Przykład 1 – Układ płaski: mechanizm krzywkowy z krążkiem (rys. 22)

Rozpatrzmy mechanizm z rys. 22a: podstawa (1), krzywka (2) napędzana z zadaną prędkością kątową $\omega_2$, krążek/rolka (3) osadzony współosiowo na końcu wahliwego popychacza (4).

- Intuicyjnie: ruch popychacza (4) jest jednoznacznie określony przez obrót krzywki (2), więc spodziewamy się ruchliwości użytecznej $W_w = 1$.
- Liczymy formalnie ze wzoru płaskiego (8) dla $n = 4$, $p_1 = 3$ (przeguby 1–2, 1–4, 3–4), $p_2 = 1$ (styk wyższy 2–3):

$$W = 3(4 - 1) - 2 \cdot 3 - 1 \cdot 1 = 9 - 6 - 1 = 2$$

- **Skąd wzięła się nadwyżka $+1$?** Wzór poprawnie wykrył, że okrągły krążek (3) może obracać się wokół własnej osi (w praktyce po to, by zastąpić tarcie ślizgowe mniejszym tarciem tocznym), i ten obrót w żaden sposób nie wpływa na kąt wychylenia popychacza (4).
- Warunek geometryczny: wynika to z **kołowego kształtu** krążka (3) i jego **centrycznego ułożyskowania**. Gdy człon (3) nie jest okrągły lub jest ułożyskowany mimośrodowo (przypadek ogólny z rys. 22b), jego obrót zmienia już położenie popychacza – ruchliwość lokalna **znika** ($W_L = 0$, a układ naprawdę wymaga dwóch napędów).

> **[RYS. 22 – spójrz na str. 23 w oryginale]**  
> Porównaj (a) okrągły, centrycznie osadzony krążek 3 (ma ruchliwość lokalną $W_L = 1$, bo jego obrót nie zmienia położenia popychacza 4) z (b) nieokrągłym członem 3 (brak ruchliwości lokalnej – jego obrót przestawia popychacz 4).

![Rys. 22. Ilustracja pojęcia ruchliwości lokalnej](./obrazy/strona_23_img_1.png)

#### Przykład 2 – Układ przestrzenny z przegubami kulistymi (rys. 23)

Rozpatrzmy przestrzenny mechanizm 4-członowy: podstawa (1), człon czynny (2) z prędkością $\omega_2$, łącznik (3) połączony z członami (2) i (4) dwoma przegubami kulistymi (klasy III) oraz człon bierny (4).

- Dane: $n = 4$, dwie pary klasy I ($p_1 = 2$: osadzenie członów 2 i 4 w podstawie), dwie pary klasy III ($p_3 = 2$: dwa przeguby kuliste na końcach łącznika 3).
- Obliczenia ze wzoru (7):

$$W = 6(4 - 1) - 5 \cdot 2 - 3 \cdot 2 = 18 - 10 - 6 = 2$$

- **Skąd nadwyżka $+1$?** Łącznik (3) może obracać się wokół własnej osi podłużnej przechodzącej przez środki obu przegubów kulistych. Ten obrót nie wpływa na przekazywanie ruchu z (2) na (4), więc mamy $W_L = 1$ oraz ruchliwość wykorzystywaną $W_w = 1$.

> **[RYS. 23 – spójrz na str. 23 w oryginale]**  
> Zwróć uwagę na strzałkę $W_L$ wokół osi łącznika (3) rozpiętego między dwoma przegubami kulistymi – to właśnie ten obrót własny tworzy lokalny stopień swobody.

![Rys. 23. Przykład mechanizmu przestrzennego z ruchliwością lokalną](./obrazy/strona_23_img_2.png)

#### Definicja i wzór z uwzględnieniem ruchliwości lokalnej

**Ruchliwość lokalna $W_L$** to lokalne stopnie swobody pojedynczego członu lub pewnej grupy członów, których realizacja **nie zmienia ruchliwości ani położeń pozostałej części łańcucha**.

Wzór łączący ruchliwość formalną z wykorzystywaną:

$$W = W_w + W_L \tag{9}$$

gdzie:
- $W$ – ruchliwość całkowita obliczona ze wzorów strukturalnych (7) lub (8),
- $W_w$ – **ruchliwość wykorzystywana** (istotna dla pracy mechanizmu, równa potrzebnej liczbie napędów),
- $W_L$ – **ruchliwość lokalna** członu lub grupy członów.

**Ważne ograniczenie teorii:** nie istnieje jedna uniwersalna, prosta formuła algebraiczna na wyznaczenie $W_L$ – ruchliwość lokalną trzeba **zawsze rozpoznać geometrycznie i fizycznie** na schemacie!

### 3. Pułapki / na co uważać w zadaniach

- **Ruchliwość lokalna zależy od konkretnej geometrii, nie tylko od topologii.** Rys. 22a i 22b mają identyczną liczbę członów i par ($n=4, p_1=3, p_2=1$), ale tylko w (a) występuje $W_L = 1$.
- **Jak szybki test na kolokwium wykrywa $W_L$?** Zatrzymaj w myślach człon czynny (2) i człon bierny (4) – jeśli jakiś element pomiędzy nimi nadal może się obracać lub ruszać w miejscu (jak rolka na sworzniu czy drążek kierowniczy między dwoma sworzniami kulowymi), to masz właśnie ruchliwość lokalną!
- **Uważaj na liczbę napędów:** do układu z rys. 22a podłączasz **1** napęd ($W_w = W - W_L = 2 - 1 = 1$), a nie 2.

### 4. Pytania kontrolne

1. Zastosuj wzór (9) do przestrzennego mechanizmu z rys. 23: podaj wartości $W$, $W_L$ i $W_w$.
2. Dlaczego w układzie z rys. 22b nie występuje ruchliwość lokalna, mimo że ma on dokładnie tyle samo członów i par co układ z rys. 22a?
3. Czy istnieje ogólny wzór strukturalny pozwalający wyliczyć $W_L$ bez oglądania geometrii mechanizmu?

---

## 1.7. Ruchliwość zupełna i niezupełna

### 1. O co tu chodzi

Jedna liczba $W$ z wzoru strukturalnego potrafi oszukać, jeśli nie popatrzysz, **które** człony faktycznie mogą się ruszać. Czasem cały układ daje $W = 0$, mimo że jego lewa połowa swobodnie się porusza, a prawa jest przesztywnioną kratownicą ($+1 + (-1) = 0$!). Dlatego oprócz samej wartości $W$ oceniamy, czy ruch obejmuje **wszystkie** człony (ruchliwość zupełna vs niezupełna) oraz czy wszystkie człony ruchome mają **tyle samo** stopni swobody (ruchliwość jednorodna vs niejednorodna).

### 2. Konkretna teoria i wzory

Wynik $W$ ze wzorów (5)–(8) może oznaczać fizycznie cztery różne sytuacje:

1. **Wszystkie człony ruchome mają względem podstawy tyle samo stopni swobody $f = W$.**  
   Przykład: czworobok przegubowy z rys. 14a ($W = 1$) – każdy z członów 2, 3, 4 ma $f = 1$ stopień swobody względem podstawy.
2. **Ruchliwość $W$ odpowiada liczbie stopni swobody członu najbardziej „ruchliwego”.**  
   Przykład: układ z rys. 24 ($W = 3$). Poszczególne człony mają względem podstawy różną liczbę stopni swobody $f$:
   - człony (2) i (6): $f = 1$,
   - człony (3) i (5): $f = 2$,
   - człon (4): $f = 3$ (stąd $W = 3$).

> **[RYS. 24 – spójrz na str. 24 w oryginale]**  
> Prześledź przypisane przy każdym ogniwie wartości $f$: skrajne człony przy podstawie (2 i 6) mają $f=1$, kolejne (3 i 5) mają $f=2$, a środkowy łącznik (4) ma aż $f=3$ stopnie swobody.

![Rys. 24. Schemat układu kinematycznego ze stopniami swobody członów](./obrazy/strona_24_img_1.png)

3. **Wynik $W$ jest sumą algebraiczną podukładów ruchomych i przesztywnionych i nie opisuje żadnego z członów.**  
   Przykład: układ z rys. 25 daje ze wzoru (8) wynik $W = 0$. W rzeczywistości składa się z dwóch części połączonych z podstawą (1):
   - lewa część (człony 2, 3, 4): ruchliwość $W_{24} = 1$ (normalny ruchomy mechanizm),
   - prawa część (człony 5, 6, 7, 8, 9): ruchliwość $W_{59} = -1$ (przesztywniona kratownica).  
   Suma $W = W_{24} + W_{59} = 1 + (-1) = 0$ maskuje fakt, że lewa część wcale nie jest sztywna!

> **[RYS. 25 – spójrz na str. 24 w oryginale]**  
> Zwróć uwagę na podział na dwa obszary: po lewej stronie znajduje się ruchomy mechanizm ($W_{24} = 1$), a po prawej sztywna, przesztywniona struktura prętowa ($W_{59} = -1$).

![Rys. 25. Przykład układu kinematycznego o ruchliwości niezupełnej](./obrazy/strona_24_img_2.png)

4. **Ten sam wynik $W = 1$, ta sama liczba członów i par, ale różne zachowanie ruchowe.**  
   Przykład: porównanie rys. 26a i 26b – oba układy mają identyczne $n$, $p_1$, $p_2$ i oba dają $W = 1$:
   - na **rys. 26a** człony 1, 4, 5, 6, 7 tworzą **sztywną nieruchomą figurę**; ruszać mogą się wyłącznie człony (2) i (3),
   - na **rys. 26b** możliwością ruchu względem podstawy dysponują jednocześnie **wszystkie** człony ruchome (2–7).

> **[RYS. 26 – spójrz na str. 25 w oryginale]**  
> Porównaj miejsce podłączenia członu (2): w (a) trójkąty 4–5–6–7 są na sztywno oparte o podstawę 1 i nie drgną, natomiast w (b) przepięcie ogniwa uruchamia jednocześnie cały łańcuch.

![Rys. 26. Przykłady łańcuchów kinematycznych o W = 1](./obrazy/strona_25_img_1.png)

#### Klasyfikacja jakościowa ruchliwości

- **Ruchliwość zupełna** – wszystkie ruchome człony układu wykonują ruchy względem siebie i podstawy (nie ma w układzie „martwych”, sztywnych podukładów przywartych do podstawy).
  > **[DO SPRAWDZENIA W ORYGINALE - str. 24]**  
  > W tekście na str. 24 zapisano skrótowo *„Gdy ruchliwość $W = 1$, tzn. wszystkie człony układu wykonują ruchy względem siebie, wówczas mówimy o tzw. ruchliwości zupełnej”*, jednak już na str. 25 autor klasyfikuje układ z rys. 24 ($W = 3$) jako układ o ruchliwości **zupełnej**, lecz niejednorodnej. Z definicji i przykładów wynika więc warunek $W \ge 1$ (wszystkie człony ruchome mają $f \ge 1$).
- **Ruchliwość niezupełna** – część członów tworzy sztywną figurę nieruchomą względem podstawy (lub w układzie współistnieją podukłady ruchome i sztywne/przesztywnione).
- **Ruchliwość jednorodna** – dodatkowy warunek dla ruchliwości zupełnej: wszystkie ruchome człony mają względem podstawy **dokładnie taką samą** liczbę stopni swobody $f$.
- **Ruchliwość niejednorodna** – wszystkie człony ruchome mogą się poruszać (ruchliwość zupełna), ale mają różne liczby stopni swobody $f$.

#### Zestawienie przykładów z oryginału

| Rysunek | $W$ | Klasyfikacja ruchliwości | Dlaczego? |
| :--- | :---: | :--- | :--- |
| **Rys. 24** | $3$ | **Zupełna, niejednorodna** | Wszystkie człony ruchome się ruszają, ale mają różne $f$ ($1, 2, 3$). |
| **Rys. 25** | $0$ | **Niezupełna** | Prawa strona jest przesztywniona ($W_{59}=-1$), lewa jest ruchoma ($W_{24}=1$). |
| **Rys. 26a** | $1$ | **Niezupełna** | Człony 4, 5, 6, 7 tworzą z podstawą 1 sztywną kratownicę; ruszają się tylko 2 i 3. |
| **Rys. 26b** | $1$ | **Zupełna i jednorodna** | Wszystkie człony 2–7 poruszają się względem podstawy z takim samym $f = 1$. |

### 3. Pułapki / na co uważać w zadaniach

- **Nie ufaj ślepo samemu wynikowi $W = 0$ ani $W = 1$!** Zawsze sprawdź wzrokiem, czy w mechanizmie nie ukryła się sztywna kratownica (trójkąt prętów na podstawie) połączona z luźnym podukładem.
- **Jednorodność dotyczy wyłącznie ruchliwości zupełnej** – jeśli część mechanizmu stoi nieruchomo, układ z definicji ma ruchliwość niezupełną.

### 4. Pytania kontrolne

1. Jak to możliwe, że w układzie z rys. 25 wzór (8) daje $W = 0$, a mimo to lewa część mechanizmu normalnie się porusza?
2. Czym różni się ruchliwość zupełna jednorodna od zupełnej niejednorodnej? Wskaż po jednym przykładzie (rys. 24–26).
3. Dwa układy mają identyczne $n = 7$, $p_1 = 9$, $p_2 = 0$ (czyli $W = 1$). Czy gwarantuje to, że oba będą w pełni ruchome? Uzasadnij na przykładzie rys. 26.

---

## 1.8. Więzy bierne

### 1. O co tu chodzi

To sytuacja dokładnie odwrotna do ruchliwości lokalnej: wzór strukturalny krzyczy, że mechanizm jest **sztywny lub przesztywniony** ($W \le 0$), a mimo to zbudowany model **normalnie się rusza** ($W_{rz} > W$). Dzieje się tak tylko wtedy, gdy geometria części spełnia rygorystyczne warunki (np. idealnie równe długości ramion i idealna równoległość osi), przez co dodatkowe pręty lub podpory jedynie „dublują” już istniejące ograniczenia ruchu. Te zdublowane, kinematycznie zbędne ograniczenia nazywamy **więzami biernymi $R_b$**.

### 2. Konkretna teoria i wzory

#### Intuicja na przykładzie podwójnego równoległoboku (rys. 27)

Rozpatrzmy układ z rys. 27a: podstawa $ACE$ (człon 1), trzy korby $AB, CD, EF$ oraz wspólny łącznik $BDF$ (łącznie $n = 5$ członów, $p_1 = 6$ par obrotowych w punktach $A, B, C, D, E, F$).

- **Co mówi wzór płaski (8)?**

$$W = 3(5 - 1) - 2 \cdot 6 = 12 - 12 = 0$$

- **Co dzieje się fizycznie?**
  - W **przypadku ogólnym** (dowolne długości ramion, rys. 27b) wzór ma 100% racji – układ jest całkowicie sztywny.
  - Jeśli jednak **dokładnie** zachodzi warunek geometryczny:
    $$AB = CD = EF \quad \text{oraz} \quad AC = BD \quad \text{i} \quad CE = DF,$$
    to układ z rys. 27a **porusza się** i jednoznacznie przenosi obrót (w pewnych granicach) z członu $AB$ na $EF$, czyli ma ruchliwość rzeczywistą $W_{rz} = 1$.

> **[RYS. 27 – spójrz na str. 26 w oryginale]**  
> Porównaj cztery warianty: (a) układ z więzem biernym (działa tylko przy idealnych równościach długości), (b) przypadek ogólny – układ sztywny, oraz dwa sposoby usunięcia więzu biernego: (c) usunięcie zbędnego ramienia $CD$ lub (d) rozcięcie belki $BDF$ na dwa osobne łączniki $BD$ i $DF$ z dodatkowym przegubem w $D$.

![Rys. 27. Ilustracja pojęcia więzów biernych](./obrazy/strona_26_img_1.png)

#### Definicja i liczba więzów biernych $R_b$

**Więzy bierne** to dodatkowe, zbędne kinematycznie ograniczenia ruchu, które nie wpływają na ruchliwość układu tylko dlatego, że dzięki specjalnym warunkom geometrycznym powtarzają więzy już istniejące.

Liczbę więzów biernych $R_b$ (przy braku ruchliwości lokalnej) wyznaczamy jako różnicę między ruchliwością rzeczywistą $W_{rz}$ (realizowaną fizycznie) a teoretyczną $W$ ze wzoru strukturalnego (6)/(8):

$$R_b = W_{rz} - W \tag{10}$$

Dla przykładu z rys. 27a: $W_{rz} = 1$, $W = 0 \implies R_b = 1 - 0 = 1$.

#### Dlaczego więzy bierne są groźne w praktyce inżynierskiej?

Układy z $R_b \neq 0$ nazywa się **układami nieracjonalnymi**, ponieważ w rzeczywistej produkcji nigdy nie da się uzyskać absolutnej (zerowej tolerancji) dokładności wymiarowej. Skutki obecności więzów biernych to:

- trudności montażowe (części trzeba „wbijać na siłę”),
- pojawianie się dodatkowych **naprężeń wewnętrznych** w członach (układ staje się statycznie niewyznaczalny),
- przyspieszone **zużycie** elementów węzłów kinematycznych (łożysk, czopów, prowadnic),
- inne niekorzystne efekty (wzrost oporów ruchu, zacieranie).

**Jak usuwać więzy bierne?** Na rys. 27 pokazano dwie klasyczne metody:
1. Usunięcie zbędnego członu (np. rezygnacja ze środkowego ramienia $DC$ – rys. 27c).
2. Rozbicie członu wielowęzłowego / dodanie stopnia swobody (np. zastąpienie jednego sztywnego członu $BDF$ dwoma członami $BD$ i $DF$ – rys. 27d).

#### Kiedy więzy bierne stosuje się świadomie, a kiedy wynikają z błędu?

1. **Świadome, uzasadnione zastosowanie – przekładnia obiegowa (rys. 28):**  
   Do samego przeniesienia ruchu z koła (1) na jarzmo $J$ wystarczyłoby **jedno** koło satelitarne (2) (rys. 28a – brak więzów biernych). W praktyce montuje się jednak kilka satelitów (rys. 28b – wprowadzając więzy bierne), aby **rozłożyć naciski międzyzębne** i zrównoważyć siły promieniowe – płacąc za to wysokimi wymaganiami dokładności wykonania (lub stosując elementy podatne/pływające).

> **[RYS. 28 – spójrz na str. 27 w oryginale]**  
> Porównaj przekładnię planetarną z jednym satelitą (a – brak więzów biernych, niesymetryczne obciążenie) z konstrukcją czterosatelitową (b – dodatkowe satelity $2^{\text{I}}\text{–}2^{\text{IV}}$ wprowadzają więzy bierne, ale dzielą przenoszony moment).

![Rys. 28. Przykłady przekładni obiegowej (bez więzów biernych i z więzami biernymi)](./obrazy/strona_27_img_1.png)

2. **Błąd konstrukcyjny (nieuzasadnione przesztywnienie) – klinowy układ zaciskowy (rys. 29):**  
   Na rys. 29a dwa kliny (2 i 3) przesuwają się w prostopadłych prowadnicach pryzmatycznych korpusu (1) (dwie pary klasy I: $p_1 = 2$) i stykają się płaską powierzchnią ukośną (para płaska klasy III: $p_3 = 1$). Ze wzoru przestrzennego (7) dla $n = 3$:
   $$W = 6(3 - 1) - 5 \cdot 2 - 3 \cdot 1 = 12 - 10 - 3 = -1$$
   Układ jest **przesztywniony** ($R_b = W_{rz} - W = 1 - (-1) = 2$). Kliny będą się poprawnie stykać całą płaszczyzną wyłącznie przy idealnie dobranych kątach ścięcia ($\delta_2 = \delta_3 = \delta$) i idealnej prostopadłości prowadnic.  
   **Naprawa (rys. 29b):** wystarczy zamienić prowadnice pryzmatyczne (klasa I) na prowadnice **walcowe** (klasa II, umożliwiające dodatkowo niewielki obrót klinów wokół ich osi w parach 1–2 i 1–3). Wtedy kliny samoczynnie dopasują się całymi płaszczyznami styku niezależnie od odchyłek kątów ścięcia ($W = 6(3-1) - 4 \cdot 2 - 3 \cdot 1 = 12 - 8 - 3 = 1$, brak więzów biernych!).

> **[RYS. 29 – spójrz na str. 27 w oryginale]**  
> Zwróć uwagę na przekrój prowadnic: prostokątne prowadnice w (a) przesztywniają styk kątów $\delta_2, \delta_3$ ($W = -1$), a okrągłe prowadnice walcowe w (b) podnoszą klasę par 1–2 i 1–3 do II i całkowicie likwidują więzy bierne.

![Rys. 29. Mechanizm klinowy (z więzami biernymi i bez więzów biernych)](./obrazy/strona_27_img_2.png)

#### Przypadek ogólny: ruchliwość lokalna i więzy bierne jednocześnie

W rzeczywistym mechanizmie mogą występować jednocześnie zarówno ruchliwość lokalna $W_L$, jak i więzy bierne $R_b$.

> **[DO SPRAWDZENIA W ORYGINALE - str. 27]**  
> W oryginale (str. 27) wzór (11) jest wydrukowany ze znakiem **minus** przed $R_b$:
> $$W_{rz} = W - W_L - R_b \qquad \text{(zapis z druku oryginału, wzór 11)}$$
> Jest to **sprzeczne ze wzorem (10)** ze str. 25 ($R_b = W_{rz} - W \implies W_{rz} = W + R_b$, przy $W_L = 0$). Fizycznie więzy bierne zostały *niesłusznie odjęte* w teoretycznym wzorze na $W$, więc przy przejściu do ruchliwości rzeczywistej (wykorzystywanej) trzeba je **dodać** (a ruchliwość lokalną odjąć):
> $$W_{rz} = W - W_L + R_b \tag{11*}$$
> *Sprawdzenie na przykładzie z rys. 27a ($W = 0, W_L = 0, R_b = 1$):* postać (11*) daje $W_{rz} = 0 - 0 + 1 = 1$ (zgodnie z rzeczywistością i wzorem 10), podczas gdy zapis z druku (11) dałby błędnie $-1$.

### 3. Pułapki / na co uważać w zadaniach

- **Nie przepisuj bezrefleksyjnie znaku ze wzoru (11) ze str. 27!** Zawsze weryfikuj znak na prostym teście logicznym:
  - **ruchliwość lokalna $W_L$** zawyża teoretyczne $W$, więc trzeba ją **odjąć** ($-W_L$),
  - **więzy bierne $R_b$** zaniżają teoretyczne $W$, więc trzeba je **dodać** ($+R_b$).
- **Więzy bierne to nie zawsze błąd** – np. w przekładni planetarnej (rys. 28b) lub wielołożyskowym wale korbowym stosuje się je celowo dla nośności, ale kosztem drogiej, precyzyjnej obróbki.
- **Naprawa przesztywnienia (rys. 29b):** pamiętaj, że więzy bierne można usuwać nie tylko wyrzucając człony, ale też **podwyższając klasę par** (zamieniając parę klasy I na II lub III, aby dać elementowi możliwość samonastawienia).

### 4. Pytania kontrolne

1. Oblicz liczbę więzów biernych $R_b$ dla mechanizmu klinowego z rys. 29a ($W = -1$), wiedząc, że ma on realizować jednoznaczny ruch klinów ($W_{rz} = 1$, brak ruchliwości lokalnej).
2. Wymień co najmniej trzy negatywne skutki praktyczne wynikające z obecności więzów biernych w mechanizmie.
3. Podaj dwa różne sposoby wyeliminowania więzu biernego z podwójnego równoległoboku na rys. 27a.

---

## Podsumowanie rozdziału 1

Zestaw wzorów strukturalnych (5)–(11) wraz z analizą ruchliwości lokalnej, zupełnej, jednorodnej oraz więzów biernych pozwala:

1. **W analizie strukturalnej** – zweryfikować rachunkowo intuicyjne założenia co do ruchliwości i poprawności zaprojektowanego układu kinematycznego.
2. **W syntezie strukturalnej** – wspólnie ze związkami (1)–(4) systematycznie wygenerować (wyczerpać) wszystkie możliwe schematy strukturalne spełniające zadane wymagania ruchowe (sama synteza strukturalna nie jest przedmiotem dalszych rozdziałów podręcznika).

---

<details>
<summary><strong>Rozwiązania i wskazówki do pytań kontrolnych (kliknij, aby rozwinąć)</strong></summary>

### 1.1. Człon (ogniwo)
1. **Jako 1 człon.** Wszystkie wymienione detale są skręcone na sztywno i nie wykonują między sobą ruchu względnego, więc kinematycznie tworzą jeden człon złożony (jak na rys. 3b).
2. **Człon 3-węzłowy ($N_3$).** Ma trzy miejsca (półpary) wejścia w ruchowe połączenia z innymi członami: dwa łożyska obrotowe i jedną prowadnicę.
3. **Korba** wykonuje pełny obrót ($360^\circ$), natomiast **wahacz** wykonuje ruch obrotowo-zwrotny w granicach kąta niepełnego ($< 360^\circ$).

### 1.2. Para kinematyczna (węzeł kinematyczny)
1. **Przegub kulisty (rys. 7a):** klasa **III** (3 obroty $R_x, R_y, R_z$), **para niższa** (styk powierzchniowy). **Kula na płaszczyźnie (rys. 7c):** klasa **V** (5 stopni swobody, odebrane tylko $T_z$), **para wyższa** (styk punktowy).
2. Ponieważ swobodny człon w ruchu płaskim ma łącznie tylko **3 stopnie swobody** ($T_x, T_y, R_z$). Połączenie w parę musi odebrać co najmniej 1 stopień swobody (zostaje maks. 2 – klasa II) i pozostawić co najmniej 1 (min. 1 – klasa I).
3. Ma **1 stopień swobody** (klasa I). Zapis symboliczny to $(T_x R_x)$ – nawias okrągły oznacza funkcyjne powiązanie przesuwu i obrotu.

### 1.3. Łańcuch kinematyczny
1. Zawiera przynajmniej jeden człon, który tworzy parę kinematyczną tylko z **jednym** innym członem (nie tworzy zamkniętego obwodu).
2. Trzeba doprowadzić **dwa niezależne napędy** (dwa człony czynne), np. jednocześnie obracać korbą (2) i przesuwać suwak (5).
3. **Tak.** Przykładem jest łańcuch z rys. 12d (zamknięty obwód, w którym człony nie poruszają się w płaszczyznach równoległych).

### 1.3.1. Ruchliwość łańcucha
1. Czworobok $ABCD$: **1 blokada** ($W = 1$). Pięciobok $ABCDE$: **2 blokady** ($W = 2$).
2. Liczba członów czynnych musi być **równa** ruchliwości $W$ układu.
3. Układ jest **sztywny** – jego człony nie mogą wykonywać względem siebie ruchu (przy braku więzów biernych).

### 1.4. Mechanizm, układ, maszyna
1. Musi mieć jeden człon pełniący funkcję **podstawy (ostoi)** oraz liczbę członów czynnych **równą swojej ruchliwości $W$** (musi być układem jednobieżnym).
2. Ponieważ zawiesie wisi swobodnie i nie ma nieruchomej podstawy, a jego zadaniem nie jest realizacja określonego ruchu względnego członów, lecz utrzymanie poziomego położenia członu (2) względem ziemi.
3. **Maszyny robocze:** np. tokarka, prasa, koparka – zamieniają dostarczoną energię w pracę mechaniczną. **Silniki i generatory:** np. silnik spalinowy, generator prądu – przekształcają jeden rodzaj energii w inny.

### 1.5. Wzory strukturalne
1. Ze wzoru (8): $W = 3(6 - 1) - 2 \cdot 7 - 1 \cdot 0 = 15 - 14 = 1$. Do jednobieżności potrzebuje **1 napędu**.
2. W 3D człon swobodny ma 6 stopni swobody, więc para klasy $i$ odbiera $(6 - i)$ stopni: dla $i = 1, 2, 3, 4, 5$ daje to kolejno $5, 4, 3, 2, 1$. W 2D człon ma 3 stopnie swobody, więc para klasy $i \in \{1, 2\}$ odbiera $(3 - i)$, czyli odpowiednio $2$ i $1$.
3. Ponieważ łączna liczba więzów nałożonych przez wszystkie 5 par ($5\cdot 2 + 4\cdot 1 + 3\cdot 1 + 1\cdot 1 = 18$) dokładnie równoważy wszystkie stopnie swobody trzech ruchomych członów ($6\cdot(4-1) = 18$), dając $W = 0$.

### 1.6. Ruchliwość lokalna
1. $W = 2$ (ze wzoru 7), $W_L = 1$ (obrót własny łącznika 3 wokół osi przechodzącej przez środki przegubów kulistych), zatem $W_w = W - W_L = 1$.
2. Ponieważ człon (3) nie jest współosiowo ułożyskowanym kołem – jego obrót zmienia odległość między krzywką (2) a przegubem popychacza (4), więc wpływa na położenie pozostałej części układu.
3. **Nie.** Jak podkreśla autor, nie istnieje ogólna i prosta metoda analityczna wyznaczania $W_L$ – trzeba ją każdorazowo rozpoznać geometrycznie.

### 1.7. Ruchliwość zupełna i niezupełna
1. Ponieważ wzór (8) sumuje globalnie cały układ: ruchoma lewa strona wnosi $W_{24} = +1$, a przesztywniona prawa strona wnosi $W_{59} = -1$, co algebraicznie znosi się do $0$.
2. W obu przypadkach wszystkie ruchome człony mogą się poruszać, ale w **jednorodnej** (rys. 26b) każdy z nich ma taką samą liczbę stopni swobody $f$ względem podstawy, a w **niejednorodnej** (rys. 24) różne człony mają różne $f$.
3. **Nie.** Rys. 26a i 26b mają identyczne $n$ i $p_1$, ale w 26a cztery człony tworzą z podstawą sztywną kratownicę (ruchliwość niezupełna), a tylko w 26b porusza się cały układ.

### 1.8. Więzy bierne
1. Ze wzoru (10): $R_b = W_{rz} - W = 1 - (-1) = 2$ więzy bierne.
2. Np.: trudności montażowe, powstawanie dodatkowych naprężeń wewnętrznych w członach, przyspieszone zużycie elementów węzłów kinematycznych (oraz wzrost oporów ruchu).
3. (1) Usunięcie zbędnego członu $CD$ (rys. 27c) lub (2) rozdzielenie jednego członu $BDF$ na dwa osobne człony $BD$ i $DF$ połączone przegubem w $D$ (rys. 27d).

</details>
