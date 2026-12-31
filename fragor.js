// Textfrågor per tema. En rad per fråga: fråga|rätt|fel|fel|kommentar (valfri). Stjärna först = passar barn.
const THEMES = [
 {id:'2026',n:'Året 2026',c:'#e6ff6b',i:'M4 6h16v14H4zM4 10.5h16M8 3v5M16 3v5M9 15.5l2 2 4-4'},
 {id:'flaggor',n:'Flaggor',c:'#ff8163',i:'M5 21V4c4.5-2.5 8 2.5 14 0v9.5c-6 2.5-9.5-2.500-14 0'},
 {id:'platser',n:'Platser',c:'#5fd3b5',i:'M12 21.500C8.500 17 5 13.500 5 9.500a7 7 0 0114 0c0 4-3.500 7.500-7 12zM12 12a2.500 2.500 0 100-5 2.500 2.500 0 000 5z'},
 {id:'huvudstader',n:'Huvudstäder',c:'#ffc94d',i:'M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200-5.600-3-5.600 3 1.200-6.200L3 9.500l6.300-.8z'},
 {id:'svstader',n:'Städer i Sverige',c:'#7cc4ff',i:'M3 11.500L12 4l9 7.500M5.500 9.500V20h13V9.500M10 20v-6h4v6'},
 {id:'varldsstader',n:'Städer i världen',c:'#a5e05b',i:'M2.500 21h19M4 21V11h5v10M9 21V4h6v17M15 21v-8h5v8M12 8v.01M12 12v.01M12 16v.01'},
 {id:'personer',n:'Kända personer',c:'#ffb48f',i:'M12 12a4.200 4.200 0 100-8.400 4.200 4.200 0 000 8.400zM4 21c.6-4.200 3.600-6 8-6s7.400 1.800 8 6'},
 {id:'aren',n:'Genom åren',c:'#e6cda0',i:'M6 3h12M6 21h12M7.500 3c0 5 4.500 6 4.500 9s-4.500 4-4.500 9M16.500 3c0 5-4.500 6-4.500 9s4.500 4 4.500 9'},
 {id:'bilar',n:'Bilmodeller',c:'#ff9fa0',i:'M5 16.500H3v-4l2.500-1.500 2-4.500h8L18.500 11l2.500 1.500v4h-2M9.500 16.500h5M5.500 11h13M7.200 18.500a2.200 2.200 0 100-4.400 2.200 2.200 0 000 4.400zM16.800 18.500a2.200 2.200 0 100-4.400 2.200 2.200 0 000 4.400z'},
 {id:'djur',n:'Djur',c:'#8ddc9a',i:'M12 12.500c-3 0-5.500 3.200-5.500 5.500 0 3 3.500 1.500 5.500 1.500s5.500 1.500 5.500-1.500c0-2.300-2.500-5.500-5.500-5.500zM5 12.500a1.700 2.200 0 100-4.400 1.700 2.200 0 000 4.400zM9.300 8.500a1.700 2.300 0 100-4.600 1.700 2.300 0 000 4.600zM14.700 8.500a1.700 2.300 0 100-4.600 1.700 2.300 0 000 4.600zM19 12.500a1.700 2.200 0 100-4.400 1.700 2.200 0 000 4.400z'},
 {id:'film',n:'Film och tv',c:'#f5a3d4',i:'M3.500 9.500h17V20h-17zM3.500 9.500V5h17v4.500M8.500 5L6.500 9.500M13.500 5l-2 4.500M18.500 5l-2 4.500'},
 {id:'musik',n:'Musik',c:'#ff8fb1',i:'M9 18V5.500L20 3.500V16M6 21a3 3 0 100-6 3 3 0 000 6zM17 19a3 3 0 100-6 3 3 0 000 6z'},
 {id:'sport',n:'Sport',c:'#ffe066',i:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 3v18M3 12h18M5.700 5.700c4 3.600 4 9 0 12.600M18.300 5.700c-4 3.600-4 9 0 12.600'},
 {id:'mat',n:'Mat och dryck',c:'#ffb347',i:'M5 3v5.500a3 3 0 006 0V3M8 3v18M18 21V3c-3.500 2-3.800 8.500 0 10'},
 {id:'rymd',n:'Rymd och vetenskap',c:'#a9bcff',i:'M12 17.500a5.500 5.500 0 100-11 5.500 5.500 0 000 11zM7 14.500c-3 2.300-4.600 4-4 4.900.9 1.300 5.700-1 10.700-5.300s8.300-8.700 7.300-9.800c-.7-.8-2.900.200-5.500 2'},
 {id:'historia',n:'Svensk historia',c:'#d3da9c',i:'M4.500 19h15M4.500 15.500L3 6.500l5 3.500 4-6 4 6 5-3.500-1.500 9z'}
];
// Bilder på temaknapparna som inte också är frågor
const COVERS = [
 {a:'Nyårsfyrverkeri i Sydney (Året 2026)',f:"New Year's Eve on Sydney Harbour.jpg",by:'Rob Chandler',li:'CC BY-SA 2.0'},
 {a:'Mona Lisa (Kända personer)',f:'Mona Lisa, by Leonardo da Vinci, from C2RMF retouched.jpg',by:'Leonardo da Vinci',li:'Public domain'},
 {a:'Titanic (Genom åren)',f:'RMS Titanic 3 (cropped to ship).jpg',by:'F.G.O. Stuart',li:'Public domain'},
 {a:'Popcorn (Film och tv)',f:'Cinema popcorn bucket.jpg',by:'مانفی',li:'CC BY-SA 4.0'},
 {a:'Mikrofon (Musik)',f:'Shure mikrofon 55S.jpg',by:'Holger.Ellgaard',li:'CC BY-SA 3.0'},
 {a:'Fotboll (Sport)',f:'Adidas soccer ball on a grass pitch (Unsplash).jpg',by:'Peter Glaser',li:'CC0'},
 {a:'Pizza (Mat och dryck)',f:'Pizza-3007395.jpg',by:'igorovsyannykov',li:'CC0'},
 {a:'Saturnus (Rymd och vetenskap)',f:'Saturn global view from Cassini, rings open Better Colour.png',by:'NASA, JPL-Caltech, SSI, Gordan Ugarkovic',li:'Public domain'},
 {a:'Regalskeppet Vasa (Svensk historia)',f:'The Vasa from the Bow.jpg',by:'JavierKohen',li:'CC BY-SA 3.0'}
];
const TEXT = {
'2026':`
*Vilket land vann fotbolls-VM för herrar 2026?|Spanien|Argentina|Frankrike|Spanien vann finalen med 1-0 efter förlängning
Vem avgjorde VM-finalen 2026?|Ferran Torres|Lamine Yamal|Mikel Merino|Målet kom i den 106:e minuten
*Vilket land slog ut Sverige ur fotbolls-VM 2026?|Frankrike|Nederländerna|Japan|Det slutade 3-0 i sextondelsfinalen
Hur många guld tog Sverige i vinter-OS 2026?|8|5|11|Totalt blev det 18 svenska medaljer
*I vilket land hölls vinter-OS 2026?|Italien|Frankrike|Kina|Milano och Cortina stod värd
Vem vann damernas femmil i OS 2026?|Ebba Andersson|Frida Karlsson|Jonna Sundling
*I vilken sport tog syskonen Wranå OS-guld tillsammans?|Curling|Konståkning|Skidskytte|Isabella och Rasmus Wranå vann mixeddubbeln
*Vem vann Melodifestivalen 2026?|Felicia|Medina|Greczula|Låten heter My System
*Vilket land vann Eurovision 2026?|Bulgarien|Israel|Finland|Dara vann med Bangaranga
*I vilken stad hölls Eurovision 2026?|Wien|Basel|Stockholm
*Vilket lag vann Allsvenskan för herrar 2026?|Sirius|Hammarby|Mjällby|Det var Uppsalaklubbens första SM-guld i fotboll
Vilket lag vann SM-guld i ishockey för herrar 2026?|Skellefteå|Rögle|Frölunda|Skellefteå slog Rögle med 4-1 i matcher
*Vilket land slog Sverige i finalen när juniorkronorna vann JVM-guld 2026?|Tjeckien|Kanada|Finland|Finalen slutade 4-2
*Vart flög astronauterna i Artemis II i april 2026?|Runt månen|Till Mars|Till rymdstationen ISS
Vilken film fick en Oscar för bästa film 2026?|One Battle After Another|Sinners|Hamnet
*Vem blev Norges kung 2026?|Haakon|Sverre Magnus|Olav|Han efterträdde sin far Harald
*I vilken månad var det riksdagsval i Sverige 2026?|September|Juni|November|Valdagen var den 13 september
*Vem valdes till statsminister den 30 november 2026?|Ulf Kristersson|Magdalena Andersson|Ebba Busch
Vilket parti gick in i regeringen med M, KD och L hösten 2026?|Centerpartiet|Sverigedemokraterna|Miljöpartiet
Vem fick Nobelpriset i litteratur 2026?|Anne Carson|Margaret Atwood|Haruki Murakami
Vem fick Nobels fredspris 2026?|Navi Pillay|Greta Thunberg|Malala Yousafzai
Vem vann Tour de France 2026, sin femte seger?|Tadej Pogačar|Jonas Vingegaard|Remco Evenepoel
Vem vann herrarnas Wimbledon 2026?|Jannik Sinner|Carlos Alcaraz|Alexander Zverev|Sinner slog Zverev i finalen
Vem blev Storbritanniens premiärminister i juli 2026?|Andy Burnham|Wes Streeting|Nigel Farage
Vem förlorade makten i Ungern när Péter Magyar vann valet i april 2026?|Viktor Orbán|Robert Fico|Andrej Babiš
Till vilken nivå sänktes matmomsen i Sverige den 1 april 2026?|6 procent|0 procent|10 procent|Tidigare var den 12 procent
*Vilket efterlängtat spel släpptes den 19 november 2026?|Grand Theft Auto VI|The Elder Scrolls VI|Half-Life 3
*Vad kunde man se på himlen över delar av Europa den 12 augusti 2026?|En total solförmörkelse|Två månar|En ny planet
Vem blev Formel 1:s yngsta världsmästare någonsin 2026?|Kimi Antonelli|Lando Norris|Oliver Bearman|Antonelli var 20 år
Sabastian Sawe skrev historia i London Marathon 2026. Vilken gräns sprang han under?|2 timmar|2 timmar och 5 minuter|1 timme och 50 minuter|Tiden blev 1.59.30`,
svstader:`
*Vilken stad är Sveriges huvudstad?|Stockholm|Göteborg|Uppsala
*I vilken stad ligger nöjesparken Liseberg?|Göteborg|Malmö|Stockholm
*I vilken stad ligger Gröna Lund?|Stockholm|Göteborg|Lund
*Vilken svensk stad är sammanbunden med Köpenhamn av Öresundsbron?|Malmö|Helsingborg|Trelleborg
*Vilken stad är störst på Gotland?|Visby|Slite|Klintehamn
*Vilken stad är känd för sin stora julbock av halm?|Gävle|Falun|Borås
*Vilken småländsk ort är känd för polkagrisar?|Gränna|Vimmerby|Eksjö
*I vilken stad växte Astrid Lindgren upp?|Vimmerby|Västervik|Växjö|Där ligger också Astrid Lindgrens Värld
*Vilken stad ligger närmast Kolmårdens djurpark?|Norrköping|Umeå|Karlstad
*Vilken stad ligger längst norrut?|Kiruna|Luleå|Umeå
*Vilken stad ligger längst söderut?|Trelleborg|Ystad|Malmö
Vilken svensk stad kallas Björkarnas stad?|Umeå|Luleå|Sundsvall
Vid vilken sjö ligger Jönköping?|Vättern|Vänern|Hjälmaren
Vilken stad ligger vid Storsjön?|Östersund|Mora|Leksand
Vilken stad brukar kallas Lilla London?|Göteborg|Helsingborg|Norrköping
I vilken stad ligger Sveriges äldsta universitet?|Uppsala|Lund|Stockholm|Uppsala universitet grundades 1477
I vilken stad ligger IKEA:s första varuhus?|Älmhult|Växjö|Ljungby|Det öppnade 1958
Vilken stad har en örlogsbas som är världsarv?|Karlskrona|Kalmar|Marstrand
Vilken stad är residensstad i Hallands län?|Halmstad|Varberg|Falkenberg
Vilken stad är residensstad i Västernorrlands län?|Härnösand|Sundsvall|Örnsköldsvik
Vilken stad är känd för sin textilhistoria och ligger vid Viskan?|Borås|Alingsås|Skövde
I vilken stad går Vasaloppet i mål?|Mora|Sälen|Leksand
Vilken stad brukar räknas som Sveriges äldsta?|Sigtuna|Visby|Skara
Vilken å rinner genom Uppsala?|Fyrisån|Svartån|Motala ström
I vilken stad ligger Saabs flygplansfabrik?|Linköping|Trollhättan|Nyköping
Vilken stad är centrum för Sveriges största kommun till ytan?|Kiruna|Jokkmokk|Östersund`,
varldsstader:`
*I vilken stad ligger Big Ben?|London|Dublin|New York
*Vilken stad kallas Det stora äpplet?|New York|Los Angeles|Chicago
*I vilken stad ligger Tivoli?|Köpenhamn|Oslo|Hamburg
*Vilken stad är känd för sina kanaler och gondoler?|Venedig|Rom|Paris
*I vilken stad finns Hollywoodskylten?|Los Angeles|Miami|Las Vegas
*I vilken stad står Den lilla sjöjungfrun?|Köpenhamn|Helsingfors|Bergen
*Vilken stad ligger på två världsdelar?|Istanbul|Kairo|Aten
*I vilket land ligger Barcelona?|Spanien|Italien|Portugal
*I vilket land ligger Toronto?|Kanada|USA|Australien
*I vilken stad ligger Colosseum?|Rom|Aten|Neapel
I vilken stad ligger konstmuseet Prado?|Madrid|Barcelona|Lissabon
I vilken stad ligger Eremitaget?|Sankt Petersburg|Moskva|Warszawa
Vilken flod rinner genom London?|Themsen|Severn|Mersey
Vilken flod rinner genom Paris?|Seine|Loire|Rhône
Vilken stad är störst i Australien?|Sydney|Canberra|Perth|Huvudstaden är Canberra
Vilken stad är störst i Kanada?|Toronto|Ottawa|Vancouver
Vilken stad är störst i Turkiet?|Istanbul|Ankara|Izmir
Vilken stad är störst i Brasilien?|São Paulo|Rio de Janeiro|Brasília
Vilken stad hette tidigare Saigon?|Ho Chi Minh-staden|Hanoi|Phnom Penh
Vilken stad är känd för jazz, Bourbon Street och Mardi Gras?|New Orleans|Nashville|Memphis
I vilken stad ligger Internationella domstolen?|Haag|Genève|Bryssel
I vilken stad ligger det titanklädda Guggenheimmuseet från 1997?|Bilbao|Valencia|Porto
I vilken stad ligger Europas största hamn?|Rotterdam|Hamburg|Antwerpen
Vilken stad är Skottlands huvudstad?|Edinburgh|Glasgow|Aberdeen`,
personer:`
*Vem skrev böckerna om Pippi Långstrump?|Astrid Lindgren|Tove Jansson|Elsa Beskow
*Vem var den första människan på månen?|Neil Armstrong|Buzz Aldrin|Jurij Gagarin|Han klev ut den 21 juli 1969 svensk tid
*Vem målade Mona Lisa?|Leonardo da Vinci|Vincent van Gogh|Pablo Picasso
*Vem ligger bakom Nobelpriset?|Alfred Nobel|Carl von Linné|Anders Celsius
*Vem kom på relativitetsteorin?|Albert Einstein|Isaac Newton|Galileo Galilei
*Vem skrev böckerna om Harry Potter?|J.K. Rowling|Roald Dahl|Suzanne Collins
*Vem hittade på Mumintrollen?|Tove Jansson|Astrid Lindgren|Gunilla Bergström
*Vilken sport är Zlatan Ibrahimović känd för?|Fotboll|Ishockey|Tennis
*Vilken sport är Björn Borg känd för?|Tennis|Golf|Bordtennis
*Vem grundade IKEA?|Ingvar Kamprad|Erling Persson|Gustaf Dalén|Kamprad var 17 år när han startade 1943
*Vem skrev Kalle och chokladfabriken?|Roald Dahl|J.K. Rowling|Sven Nordqvist
*Vilket land var Kleopatra drottning av?|Egypten|Grekland|Indien
*Vem skrev om Nils Holgerssons resa?|Selma Lagerlöf|Astrid Lindgren|August Strindberg
*Vem skrev böckerna om Alfons Åberg?|Gunilla Bergström|Barbro Lindgren|Inger Sandberg
*Vem blev Sveriges kung 1973?|Carl XVI Gustaf|Gustaf VI Adolf|Gustaf V
Vem var den första kvinnan som fick ett Nobelpris?|Marie Curie|Selma Lagerlöf|Bertha von Suttner|Hon delade fysikpriset 1903
Vem blev Sydafrikas första svarta president 1994?|Nelson Mandela|Desmond Tutu|Thabo Mbeki
Vem målade Guernica?|Pablo Picasso|Salvador Dalí|Joan Miró
Vem målade Stjärnenatt?|Vincent van Gogh|Claude Monet|Paul Gauguin
Vem var den första människan i rymden?|Jurij Gagarin|Alan Shepard|John Glenn|Den 12 april 1961
Vem var den första svensken i rymden?|Christer Fuglesang|Marcus Wandt|Jessica Meir|Den 10 december 2006
Vem höll talet I have a dream 1963?|Martin Luther King|Malcolm X|John F. Kennedy
Vem uppfann webben, World Wide Web?|Tim Berners-Lee|Bill Gates|Steve Jobs
Vilken kvinna flög först ensam över Atlanten?|Amelia Earhart|Bessie Coleman|Elsa Andersson
Vem skrev Romeo och Julia?|William Shakespeare|Charles Dickens|Oscar Wilde
Vem skrev en berömd dagbok gömd i Amsterdam under andra världskriget?|Anne Frank|Sophie Scholl|Edith Stein
Vem nådde Sydpolen först?|Roald Amundsen|Robert Scott|Ernest Shackleton|Den 14 december 1911
Vem besteg Mount Everest först tillsammans med Tenzing Norgay?|Edmund Hillary|Reinhold Messner|George Mallory
Vem uppfann trepunktsbältet hos Volvo?|Nils Bohlin|Håkan Lans|Baltzar von Platen
Vem upptäckte penicillinet?|Alexander Fleming|Louis Pasteur|Robert Koch
Vem blev Sveriges första kvinnliga statsminister?|Magdalena Andersson|Mona Sahlin|Anna Lindh
Vilken svensk var FN:s generalsekreterare 1953 till 1961?|Dag Hammarskjöld|Folke Bernadotte|Olof Palme
Vem uppfann dynamiten?|Alfred Nobel|John Ericsson|Lars Magnus Ericsson
Vem delade in växterna i ett system med latinska namn?|Carl von Linné|Charles Darwin|Gregor Mendel`,
aren:`
*Vilket stort skepp sjönk i Atlanten 1912?|Titanic|Vasa|Lusitania
*Vilket skepp sjönk i Stockholm på sin första resa 1628?|Vasa|Kronan|Götheborg
*Vad hände den 9 november 1989?|Berlinmuren öppnades|Titanic hittades|Euron infördes
*Vad gjorde människor för första gången 1969?|Gick på månen|Flög flygplan|Nådde Nordpolen
*Vilket folk byggde pyramiderna i Giza?|Egyptierna|Romarna|Vikingarna
*Vilka djur dog ut för 66 miljoner år sedan?|Dinosaurierna|Mammutarna|Sabeltandskatterna
*Vad uppfann bröderna Wright 1903?|Ett motorflygplan|Telefonen|Glödlampan
*Vilken vulkan begravde Pompeji?|Vesuvius|Etna|Hekla
*Vilken sjukdom orsakade pandemin som började 2020?|Covid-19|Vattkoppor|Kolera
*Vad började folk i Sverige göra i trafiken 1967?|Köra på höger sida|Köra på vänster sida|Använda trafikljus|Dagen H var den 3 september
*Vilket hav seglade Columbus över 1492?|Atlanten|Stilla havet|Indiska oceanen
*Vilka seglade i långskepp från Norden för tusen år sedan?|Vikingarna|Romarna|Piraterna
Vilket år föll Berlinmuren?|1989|1985|1991
Vilket år började första världskriget?|1914|1905|1918
Vilket år slutade andra världskriget?|1945|1943|1948
Vilket år inträffade olyckan i Tjernobyl?|1986|1979|1991
Vilket år gick Sverige med i EU?|1995|1991|2000
Vilket år röstade svenskarna nej till euron?|2003|1994|1999
Vilket år sjönk Estonia?|1994|1990|1998
Vilket år lanserades den första iPhonen?|2007|2004|2010
Vilket år var den franska revolutionen?|1789|1689|1848
Vilket år landade Columbus i Amerika?|1492|1392|1592
Vilket år mördades John F. Kennedy?|1963|1959|1968
Vilket år upplöstes Sovjetunionen?|1991|1985|1996
Vilket år skedde attackerna mot World Trade Center?|2001|1999|2004
Vilket år öppnade Öresundsbron?|2000|1996|2004
Vilket år började Rysslands fullskaliga invasion av Ukraina?|2022|2018|2020
Vilket år lämnade Storbritannien EU?|2020|2016|2022|Folkomröstningen hölls 2016
Vilket år blev Sverige medlem i Nato?|2024|2022|2023
Vilket år lanserades Facebook?|2004|2001|2008
Vilket år fick svenska kvinnor rösta i riksdagsval första gången?|1921|1909|1945
Vilket år mördades Olof Palme?|1986|1982|1990
Vilket år kollapsade banken Lehman Brothers?|2008|2001|2011
Vilket krig utkämpades mellan nord och syd i USA 1861 till 1865?|Amerikanska inbördeskriget|Frihetskriget|Koreakriget`,
bilar:`
*Vilket land kommer bilmärket Volvo från?|Sverige|Tyskland|Norge
*Vilket land kommer Ferrari från?|Italien|Spanien|Frankrike
*Vilket land kommer Toyota från?|Japan|Kina|Sydkorea
*Vilket djur finns på Ferraris märke?|En häst|En tjur|Ett lejon
*Vilket djur finns på Lamborghinis märke?|En tjur|En häst|En örn
*Vilket djur är Peugeots symbol?|Ett lejon|En tiger|En varg
*Hur många ringar har Audis märke?|Fyra|Tre|Fem
*Vad betyder ordet volvo på latin?|Jag rullar|Jag flyger|Jag vinner
Vilket märke tillverkar modellen Golf?|Volkswagen|Opel|Renault
Vilket märke tillverkar modellen Corolla?|Toyota|Honda|Nissan
Vilket märke tillverkar modellen Civic?|Honda|Mazda|Hyundai
Vad hette Teslas första bilmodell?|Roadster|Model S|Model 3
I vilken stad hade Saab sin stora bilfabrik?|Trollhättan|Göteborg|Södertälje
Var har Koenigsegg sin fabrik?|Ängelholm|Linköping|Västerås
Vilket år införde Volvo trepunktsbältet?|1959|1949|1972
Vilket land kommer Škoda från?|Tjeckien|Polen|Ungern
Vilket land kommer Dacia från?|Rumänien|Bulgarien|Turkiet
Vad står B:et i BMW för?|Bayerische|Berliner|Benz
I vilken stad har Volkswagen sitt huvudkontor?|Wolfsburg|Stuttgart|München
I vilken stad har Porsche sitt huvudkontor?|Stuttgart|Hannover|Köln
Vilken bil körde James Bond i Goldfinger?|Aston Martin DB5|Lotus Esprit|BMW Z3`,
djur:`
*Vilket är världens största djur?|Blåvalen|Elefanten|Valhajen
*Vilket landdjur springer snabbast?|Geparden|Lejonet|Hästen
*Vilket djur är högst i världen?|Giraffen|Elefanten|Strutsen
*Hur många ben har en spindel?|Åtta|Sex|Tio
*Hur många ben har en insekt?|Sex|Fyra|Åtta
*Vad kallas fårets unge?|Lamm|Kalv|Killing
*Vad kallas hästens unge?|Föl|Kalv|Kid
*Vad blir ett grodyngel när det växer upp?|En groda|En fisk|En ödla
*Vilken fågel är störst i världen?|Strutsen|Örnen|Pelikanen
*Vilket djur bygger dammar av träd?|Bävern|Uttern|Grävlingen
*Vad gör en björn på vintern?|Går i ide|Flyttar söderut|Byter till vit päls
Hur många hjärtan har en bläckfisk?|Tre|Ett|Fem
Vad kallas en grupp vargar?|En flock|En svärm|Ett stim
Vilket är det enda däggdjuret som kan flyga aktivt?|Fladdermusen|Flygekorren|Kolugon
Vilken fågel är Sveriges nationalfågel?|Koltrasten|Blåmesen|Talgoxen|Koltrasten röstades fram 2015
Vilket djur har längst dräktighet på land?|Elefanten|Kamelen|Noshörningen|Omkring 22 månader
Vad heter världens största ödla?|Komodovaran|Leguan|Gilaödla
Hur många pucklar har en dromedar?|En|Två|Ingen
Vad äter en jättepanda nästan bara?|Bambu|Eukalyptus|Gräs
Vilket djur kan vrida huvudet ungefär 270 grader?|Ugglan|Ormen|Surikaten`,
film:`
*Vad heter snögubben i Frost?|Olof|Sven|Kristoffer
*Vad är Nemo för djur i filmen Hitta Nemo?|En clownfisk|En delfin|En sjöhäst
*Vilken skola går Harry Potter på?|Hogwarts|Durmstrang|Beauxbatons
*Vad heter Pippi Långstrumps apa?|Herr Nilsson|Lilla gubben|Tjorven
*Vad heter gubben som bor med katten Findus?|Pettson|Gustavsson|Melker
*Vad heter lejonungen i Lejonkungen?|Simba|Scar|Mufasa
*Vilken färg har Shrek?|Grön|Blå|Lila
*I vilken film finns leksakerna Woody och Buzz?|Toy Story|Bilar|Monsters, Inc.
*Vad kallas de små gula figurerna i Dumma mej?|Minioner|Smurfer|Troll
*Vilken by bor Emil i?|Lönneberga|Bullerbyn|Körsbärsdalen
*Vad är Gandalf i Sagan om ringen?|En trollkarl|En hobbit|En alv
*Vilken film handlar om blå figurer på månen Pandora?|Avatar|Star Trek|Dune
Vem regisserade Hajen, E.T. och Jurassic Park?|Steven Spielberg|George Lucas|James Cameron
Vem regisserade Titanic?|James Cameron|Ridley Scott|Peter Jackson
Vem regisserade Det sjunde inseglet?|Ingmar Bergman|Bo Widerberg|Jan Troell
Vem spelade huvudrollen i Forrest Gump?|Tom Hanks|Tom Cruise|Robin Williams
Vem spelade Jack i filmen Titanic?|Leonardo DiCaprio|Brad Pitt|Matt Damon
Vem spelade Neo i The Matrix?|Keanu Reeves|Will Smith|Johnny Depp
I vilken stad utspelar sig Vänner?|New York|Boston|Los Angeles
Vilken serie handlar om kemiläraren Walter White?|Breaking Bad|Ozark|Dexter
Vilken serie utspelar sig i Westeros?|Game of Thrones|Vikings|The Witcher
Vad heter pappan i The Simpsons?|Homer|Bart|Ned
Vilken svensk skådespelerska spelade i Casablanca?|Ingrid Bergman|Greta Garbo|Anita Ekberg
Vem har gjort musiken till Star Wars?|John Williams|Hans Zimmer|Ennio Morricone
Vad heter rymdskeppet som Han Solo flyger?|Millennium Falcon|Enterprise|Nostromo
Vilken film vann elva Oscar 2004?|Sagan om konungens återkomst|Gladiator|Avatar
I vilken svensk stad utspelar sig Wallander?|Ystad|Lund|Kalmar
Vem spelade Lisbeth Salander i de svenska Millenniumfilmerna?|Noomi Rapace|Alicia Vikander|Rebecca Ferguson
Vilket år hade Star Wars premiär på bio?|1977|1971|1983
Vilken sydkoreansk film vann Oscar för bästa film 2020?|Parasit|Oldboy|Minari`,
musik:`
*Hur många strängar har en vanlig gitarr?|Sex|Fyra|Åtta
*Hur många strängar har en fiol?|Fyra|Sex|Tre
*Vilket instrument spelar man på med trumpinnar?|Trummor|Trumpet|Dragspel
*Vilket land kommer ABBA från?|Sverige|Danmark|Storbritannien
*Vad heter tävlingen där Sveriges bidrag till Eurovision väljs?|Melodifestivalen|Allsång på Skansen|Idol
*Vilken grupp hade medlemmarna Agnetha, Björn, Benny och Anni-Frid?|ABBA|Roxette|Ace of Base
*Vilket instrument har svarta och vita tangenter?|Piano|Harpa|Flöjt
*Vem kallas popens kung?|Michael Jackson|Elvis Presley|Prince
*Vilket land kommer The Beatles från?|England|USA|Australien
*Vad kallas den som leder en orkester?|Dirigent|Solist|Kompositör
*Vem har gjort Shake It Off?|Taylor Swift|Katy Perry|Ariana Grande
*Vilken låt vann ABBA Eurovision med 1974?|Waterloo|Dancing Queen|Mamma Mia
Vilken stad kommer The Beatles från?|Liverpool|Manchester|London
Vem sjöng i Queen?|Freddie Mercury|David Bowie|Elton John
Vem komponerade De fyra årstiderna?|Vivaldi|Bach|Händel
Vem komponerade Ödessymfonin?|Beethoven|Mozart|Brahms
Vem komponerade Trollflöjten?|Mozart|Haydn|Wagner
Vem kallas rockens kung?|Elvis Presley|Chuck Berry|Little Richard
Vilken svensk DJ gjorde Wake Me Up?|Avicii|Axwell|Eric Prydz
Vem vann Eurovision två gånger för Sverige?|Loreen|Carola|Charlotte Perrelli|2012 och 2023
Vilken låt vann Loreen Eurovision med 2012?|Euphoria|Tattoo|Statements
Vilken låt vann Måns Zelmerlöw Eurovision med 2015?|Heroes|Cara Mia|Hope & Glory
Vilken svensk duo gjorde The Look?|Roxette|Ace of Base|Europe
Vilket band gjorde The Final Countdown?|Europe|Roxette|Bon Jovi
Vem har gjort albumet 21?|Adele|Amy Winehouse|Duffy
Vilket band gjorde Bohemian Rhapsody?|Queen|Led Zeppelin|Pink Floyd
Vem var sångare i Nirvana?|Kurt Cobain|Eddie Vedder|Chris Cornell
Vem var sångare i Gyllene Tider?|Per Gessle|Tomas Ledin|Orup
Vilken svensk producent skrev Baby One More Time?|Max Martin|Denniz Pop|Shellback
Vilket land kommer U2 från?|Irland|Skottland|USA
Vem släppte albumet Thriller 1982?|Michael Jackson|Prince|Stevie Wonder
Vilken stil är Bob Marley mest känd för?|Reggae|Blues|Soul`,
sport:`
*Hur många spelare har ett fotbollslag på planen?|11|9|13
*Hur många utespelare har ett ishockeylag på isen?|5|6|7|Plus målvakten
*Hur ofta hålls sommar-OS?|Vart fjärde år|Varje år|Vart tionde år
*Hur många ringar har den olympiska symbolen?|Fem|Fyra|Sex
*Vad får den som kommer trea i OS?|Brons|Silver|Guld
*I vilken sport använder man en puck?|Ishockey|Bandy|Innebandy
*Hur långt är Vasaloppet?|9 mil|5 mil|12 mil
*I vilken sport slår man bollen i 18 hål?|Golf|Biljard|Krocket
*Vilket land kommer Tre Kronor från?|Sverige|Finland|Norge
*Vad heter det när man gör tre mål i en match?|Hattrick|Dubbel|Straff
*I vilken sport kan man göra en slam dunk?|Basket|Volleyboll|Handboll
*Vilken färg har ledartröjan i Tour de France?|Gul|Röd|Grön
*I vilken sport tävlar Armand Duplantis?|Stavhopp|Höjdhopp|Längdhopp
Hur långt är ett maraton?|42 195 meter|40 000 meter|45 000 meter
Hur många gånger vann Björn Borg Wimbledon?|Fem|Tre|Sju|Fem raka, 1976 till 1980
Vilken plats kom Sverige på i fotbolls-VM 1994?|Trea|Tvåa|Fyra
Vilket land har vunnit herrarnas fotbolls-VM flest gånger?|Brasilien|Tyskland|Italien|Fem gånger
Var hölls sommar-OS 2024?|Paris|Tokyo|Los Angeles
Var hölls sommar-OS 1912?|Stockholm|London|Berlin
Vem har världsrekordet på 100 meter, 9,58?|Usain Bolt|Carl Lewis|Tyson Gay
Vilken svensk alpin åkare vann 86 världscuptävlingar?|Ingemar Stenmark|Stig Strand|Pernilla Wiberg
Vilket lag spelar sina hemmamatcher på Anfield?|Liverpool|Everton|Manchester United
Vilket lag spelar sina hemmamatcher på Camp Nou?|Barcelona|Real Madrid|Valencia
Vem räddade två rumänska straffar i VM-kvartsfinalen 1994?|Thomas Ravelli|Ronnie Hellström|Andreas Isaksson
Vilken svensk simmare vann OS-guld på 100 meter fjäril 2016?|Sarah Sjöström|Therese Alshammar|Michelle Coleman
Vilken sport utövar Annika Sörenstam?|Golf|Tennis|Friidrott
Hur många poäng ger ett touchdown i amerikansk fotboll?|6|3|7
Vilken boxare hette från början Cassius Clay?|Muhammad Ali|Joe Frazier|George Foreman
I vilken gren vann Carolina Klüft OS-guld 2004?|Sjukamp|Längdhopp|Tresteg
I vilken gren vann Stefan Holm OS-guld 2004?|Höjdhopp|Tresteg|Stavhopp
Vilken svensk boxare blev världsmästare i tungvikt 1959?|Ingemar Johansson|Bo Högberg|Harry Persson
Hur lång är en olympisk simbassäng?|50 meter|25 meter|100 meter`,
mat:`
*Vilket land kommer sushi från?|Japan|Kina|Thailand
*Vilket land kommer pizza från?|Italien|Grekland|USA
*Vilket land kommer tacos från?|Mexiko|Spanien|Brasilien
*Vad gör man ost av?|Mjölk|Ägg|Mjöl
*Vad görs choklad av?|Kakaobönor|Kaffebönor|Kolanötter
*Vad gör bina som vi kan äta?|Honung|Sirap|Marmelad
*Vad är russin från början?|Vindruvor|Plommon|Blåbär
*Vad är pommes frites gjort av?|Potatis|Majs|Ris
*Vilken frukt är gul och böjd?|Banan|Citron|Ananas
*Vad äter man traditionellt på fettisdagen i Sverige?|Semla|Lussekatt|Prinsesstårta
*Vilken krydda ger lussekatten sin gula färg?|Saffran|Kanel|Curry
*Vad heter dagen den 4 oktober?|Kanelbullens dag|Våffeldagen|Semmeldagen
*När är det våffeldagen?|25 mars|13 december|6 juni
Vad är huvudingrediensen i guacamole?|Avokado|Gurka|Gröna ärtor
Vad är huvudingrediensen i hummus?|Kikärter|Linser|Vita bönor
Vad är tofu gjort av?|Sojabönor|Ris|Kikärter
Vilket land kommer fetaost från?|Grekland|Italien|Bulgarien
Vilket land kommer gouda från?|Nederländerna|Schweiz|Danmark
Vilket land kommer kimchi från?|Korea|Japan|Vietnam
Vilket land kommer croque monsieur från?|Frankrike|Belgien|Spanien
Vilket land kommer paella från?|Spanien|Portugal|Mexiko
Vilket land kommer gulasch från?|Ungern|Polen|Tjeckien
Vilken fisk är surströmming?|Strömming|Makrill|Torsk
Vad gör man sake av?|Ris|Vete|Plommon
Vad heter världens dyraste krydda räknat i vikt?|Saffran|Vanilj|Kardemumma
Vilket av länderna dricker mest kaffe per person?|Finland|Italien|Brasilien
Vilket land odlar mest kaffe?|Brasilien|Colombia|Etiopien
Vilken grön ört är basen i pesto genovese?|Basilika|Persilja|Koriander
Vilken stad har gett namn åt falukorven?|Falun|Falköping|Falkenberg
Vad är tahini gjort av?|Sesamfrön|Solrosfrön|Jordnötter
Vad kallas pasta som kokats så att den har lite tuggmotstånd?|Al dente|Al forno|Al pesto
Vad är huvudingrediensen i den franska rätten ratatouille?|Grönsaker|Fisk|Nötkött`,
rymd:`
*Vilken planet bor vi på?|Jorden|Mars|Venus
*Vilken är solsystemets största planet?|Jupiter|Saturnus|Jorden
*Vilken planet är känd för sina stora ringar?|Saturnus|Mars|Venus
*Vilken planet kallas den röda planeten?|Mars|Venus|Merkurius
*Hur många planeter finns i solsystemet?|Åtta|Sju|Tio
*Vad är solen?|En stjärna|En planet|En måne
*Vad kretsar runt jorden?|Månen|Solen|Mars
*Vad blir vatten när det fryser?|Is|Ånga|Snöflingor
*Vid vilken temperatur kokar vatten vid havsnivå?|100 grader|50 grader|200 grader
*Vad kallas en person som reser i rymden?|Astronaut|Astrolog|Pilot
*Vilken kraft gör att saker faller till marken?|Gravitation|Magnetism|Friktion
*Vilken gas tar växter upp för att växa?|Koldioxid|Syre|Helium
*Vilken planet ligger närmast solen?|Merkurius|Venus|Mars
Vilken gas finns det mest av i luften?|Kväve|Syre|Koldioxid
Vilket grundämne har beteckningen Au?|Guld|Silver|Aluminium
Vilket grundämne har beteckningen Fe?|Järn|Fluor|Bly
Vilket är det lättaste grundämnet?|Väte|Helium|Syre
Hur lång tid tar solljuset till jorden?|Drygt 8 minuter|En sekund|Ett dygn
Vad heter vår galax?|Vintergatan|Andromeda|Triangelgalaxen
Vad mäter man på Richterskalan?|Jordbävningar|Vindstyrka|Ljudnivå
Vilket är kroppens största organ?|Huden|Levern|Lungorna
Hur många ben har en vuxen människa ungefär?|206|106|306
Vad är DNA format som?|En dubbelspiral|En ring|En kub
Vad heter roboten som landade på Mars 2021?|Perseverance|Sojourner|Opportunity
Vilken måne tillhör Jupiter?|Europa|Titan|Triton
Vilket rymdteleskop sköts upp på juldagen 2021?|James Webb|Hubble|Kepler
Vad heter läran om jordens bergarter?|Geologi|Biologi|Meteorologi
Vilken svensk har gett namn åt en temperaturskala?|Anders Celsius|Carl Wilhelm Scheele|Svante Arrhenius
Vad har pH-värdet 7?|Rent vatten|Citronsaft|Tvållösning
Hur fort rör sig ljuset i vakuum ungefär?|300 000 km i sekunden|30 000 km i sekunden|3 000 km i sekunden
Vilken planet är varmast i solsystemet?|Venus|Merkurius|Mars
Vad heter dvärgplaneten som räknades som planet fram till 2006?|Pluto|Ceres|Eris`,
historia:`
*Vilket skepp kan man se på ett museum på Djurgården?|Vasa|Titanic|Mary Rose|Vasa sjönk 1628 och bärgades 1961
*Vilken dag är Sveriges nationaldag?|6 juni|17 maj|24 december
*Vad kallades stenarna som vikingarna ristade text på?|Runstenar|Gravstenar|Kullerstenar
*Vilken vikingagud hade en hammare?|Tor|Oden|Loke
*Vilken dag tänder vi ljus för Lucia?|13 december|6 december|24 december
*Hur många kronor finns i Sveriges lilla riksvapen?|Tre|Fem|Två
*Vilka färger har den svenska flaggan?|Blått och gult|Rött och vitt|Blått och vitt
*Vilken kung har Vasaloppet fått sitt namn efter?|Gustav Vasa|Karl XII|Gustav II Adolf
*Vad heter slottet där det svenska kungaparet bor?|Drottningholms slott|Gripsholms slott|Kalmar slott
*Vad hette vikingarnas viktiga handelsstad i Mälaren?|Birka|Sigtuna|Uppåkra
*Vilket land hörde ihop med Sverige fram till 1809?|Finland|Danmark|Island
*Vad heter Sveriges kronprinsessa?|Victoria|Madeleine|Estelle
Vilket år blev Gustav Vasa kung?|1523|1397|1611|Den 6 juni 1523
Vilken kung dog i slaget vid Lützen 1632?|Gustav II Adolf|Karl X Gustav|Karl XII
Vilken kung sköts vid Fredriksten 1718?|Karl XII|Karl XI|Gustav III
Vilken kung sköts på en maskeradbal 1792?|Gustav III|Gustav IV Adolf|Adolf Fredrik
Vilken drottning lämnade tronen 1654 och flyttade till Rom?|Kristina|Ulrika Eleonora|Lovisa Ulrika
I vilken fred blev Skåne svenskt 1658?|Freden i Roskilde|Westfaliska freden|Freden i Nystad
Med vilket land var Sverige i union 1814 till 1905?|Norge|Danmark|Finland
Vad hette den franske marskalk som blev svensk kung 1818?|Bernadotte|Murat|Ney
Vad kallas händelsen då Kristian II lät avrätta adelsmän och borgare 1520?|Stockholms blodbad|Kalmar blodbad|Stora ofreden
Vilken stad anlades 1621 av Gustav II Adolf?|Göteborg|Karlskrona|Malmö
Vem var statsminister 1946 till 1969?|Tage Erlander|Per Albin Hansson|Olof Palme
Vem talade om folkhemmet i riksdagen 1928?|Per Albin Hansson|Hjalmar Branting|Tage Erlander
Vart utvandrade flest svenskar under 1800-talet?|USA|Kanada|Tyskland
Vilket år infördes allmän folkskola i Sverige?|1842|1742|1919
Vad heter Sveriges äldsta tidning, grundad 1645?|Post- och Inrikes Tidningar|Aftonbladet|Dagens Nyheter
Vilket år utropades Kalmarunionen?|1397|1297|1523
Vilken ort förknippas med skotten mot demonstranter 1931?|Ådalen|Kiruna|Norberg
Vilket stort slag förlorade Karl XII 1709?|Poltava|Narva|Breitenfeld
Vilket år fick Sverige en ny regeringsform som tog bort kungens makt?|1974|1921|1809|Den började gälla 1975`
};
