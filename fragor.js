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
 {id:'historia',n:'Svensk historia',c:'#d3da9c',i:'M4.500 19h15M4.500 15.500L3 6.500l5 3.500 4-6 4 6 5-3.500-1.500 9z'},
 {id:'flygbolag',n:'Flygbolag',c:'#8fd8ef',i:'M12 2.500c-1 0-1.600 1.400-1.600 3v4.200L3 14.200v2l7.400-2.200v4L8 19.800v1.700l4-1 4 1v-1.700L13.600 18v-4l7.400 2.200v-2l-7.400-4.500V5.500c0-1.600-.6-3-1.600-3z'},
 {id:'eurodance',n:'90-tals eurodance',c:'#ff7ad1',i:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 14.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5zM12 6.500a5.500 5.500 0 015.500 5.500M6.500 12a5.500 5.500 0 005.500 5.500'},
 {id:'mina',n:'Mina låtar',c:'#ffd24a',i:'M9 18V5.500L20 3.500V16M6 21a3 3 0 100-6 3 3 0 000 6zM17 19a3 3 0 100-6 3 3 0 000 6z'}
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
platser:`
*Vilket är världens högsta berg?|Mount Everest|Kilimanjaro|Mont Blanc|8 849 meter över havet
*Vilken är världens största ocean?|Stilla havet|Atlanten|Indiska oceanen
*Vilken världsdel är störst?|Asien|Afrika|Europa
*Vilken världsdel är kallast?|Antarktis|Nordamerika|Europa
*Vilken är världens största varma öken?|Sahara|Gobi|Kalahari
*Vad heter Sveriges största sjö?|Vänern|Vättern|Mälaren
*Vad heter Sveriges högsta berg?|Kebnekaise|Sarek|Åreskutan
*I vilket land ligger Lofoten?|Norge|Island|Finland
*I vilken världsdel ligger Egypten?|Afrika|Asien|Europa
*Vilket land har formen av en stövel?|Italien|Grekland|Portugal
*I vilket land ligger Legoland i Billund?|Danmark|Tyskland|Nederländerna
*Vilken ö är Sveriges största?|Gotland|Öland|Orust
Vilken flod rinner genom flest länder i Europa?|Donau|Rhen|Volga|Donau passerar tio länder
Vilken är Europas längsta flod?|Volga|Donau|Rhen
Vilket är världens djupaste insjö?|Bajkalsjön|Tanganyikasjön|Kaspiska havet|Drygt 1 600 meter djup
*Vilken är världens största ö?|Grönland|Nya Guinea|Borneo
Vad heter världens djupaste havsgrav?|Marianergraven|Tongagraven|Puerto Rico-graven
*Vilket är världens minsta land?|Vatikanstaten|Monaco|San Marino
*Vilket är världens största land till ytan?|Ryssland|Kanada|Kina
*Vilken kanal binder ihop Medelhavet och Röda havet?|Suezkanalen|Panamakanalen|Korintkanalen
Vilken bergskedja ligger mellan Frankrike och Spanien?|Pyrenéerna|Alperna|Apenninerna
Vad heter Afrikas högsta berg?|Kilimanjaro|Mount Kenya|Atlasbergen
Vad heter Sydamerikas högsta berg?|Aconcagua|Chimborazo|Huascarán
I vilket land ligger ruinstaden Efesos?|Turkiet|Grekland|Libanon
I vilket land ligger Transsylvanien?|Rumänien|Ungern|Bulgarien
Till vilket land hör Galápagosöarna?|Ecuador|Chile|Peru
*Till vilket land hör Kanarieöarna?|Spanien|Portugal|Marocko
Till vilket land hör Azorerna?|Portugal|Spanien|Brasilien
Vilket sund skiljer Spanien från Marocko?|Gibraltar sund|Bosporen|Engelska kanalen
Vilken amerikansk delstat är störst?|Alaska|Texas|Kalifornien
Vilket land har flest tidszoner, räknat med områden i andra världsdelar?|Frankrike|Ryssland|USA
Vilket land har flest grannländer tillsammans med Ryssland?|Kina|Brasilien|Indien|De gränsar till 14 länder var
Vilket land ligger helt inuti Sydafrika?|Lesotho|Eswatini|Botswana
Vad heter världens högsta vattenfall?|Angelfallet|Victoriafallen|Iguazúfallen|Det ligger i Venezuela
Vilken öken breder ut sig i Mongoliet och norra Kina?|Gobi|Karakum|Thar
Vilka två länder omges bara av länder som själva saknar kust?|Liechtenstein och Uzbekistan|Schweiz och Österrike|Nepal och Bhutan
Till vilket land hör Påskön?|Chile|Peru|Ecuador
Vilket sund skiljer Asien från Nordamerika?|Berings sund|Magellans sund|Davis sund
Vilken är Asiens längsta flod?|Yangtze|Mekong|Ganges
I vilket land ligger Atacamaöknen?|Chile|Namibia|Mexiko
Vilket land har flest öar i världen?|Sverige|Indonesien|Filippinerna|Omkring 267 000 öar
Vad heter sjön på gränsen mellan Peru och Bolivia?|Titicacasjön|Poopósjön|Maracaibosjön
I vilket hav ligger ögruppen Tuamotu?|Stilla havet|Indiska oceanen|Atlanten`,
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
*Vid vilken sjö ligger Jönköping?|Vättern|Vänern|Hjälmaren
Vilken stad ligger vid Storsjön?|Östersund|Mora|Leksand
Vilken stad brukar kallas Lilla London?|Göteborg|Helsingborg|Norrköping
*I vilken stad ligger Sveriges äldsta universitet?|Uppsala|Lund|Stockholm|Uppsala universitet grundades 1477
I vilken stad ligger IKEA:s första varuhus?|Älmhult|Växjö|Ljungby|Det öppnade 1958
Vilken stad har en örlogsbas som är världsarv?|Karlskrona|Kalmar|Marstrand
Vilken stad är residensstad i Hallands län?|Halmstad|Varberg|Falkenberg
Vilken stad är residensstad i Västernorrlands län?|Härnösand|Sundsvall|Örnsköldsvik
Vilken stad är känd för sin textilhistoria och ligger vid Viskan?|Borås|Alingsås|Skövde
*I vilken stad går Vasaloppet i mål?|Mora|Sälen|Leksand
Vilken stad brukar räknas som Sveriges äldsta?|Sigtuna|Visby|Skara
Vilken å rinner genom Uppsala?|Fyrisån|Svartån|Motala ström
I vilken stad ligger Saabs flygplansfabrik?|Linköping|Trollhättan|Nyköping
Vilken stad är centrum för Sveriges största kommun till ytan?|Kiruna|Jokkmokk|Östersund
*I vilken stad ligger Kungliga slottet?|Stockholm|Göteborg|Örebro
*I vilken stad ligger djurparken Skansen?|Stockholm|Malmö|Eskilstuna
*I vilken stad spelar fotbollslaget IFK Göteborg?|Göteborg|Malmö|Norrköping
*I vilken stad spelar ishockeylaget Frölunda?|Göteborg|Jönköping|Karlstad
*I vilken stad ligger Universeum?|Göteborg|Stockholm|Malmö
*Vilken stad ligger närmast High Chaparral?|Värnamo|Luleå|Uppsala
*Vilken stad ligger vid Öresund mitt emot danska Helsingör?|Helsingborg|Malmö|Ystad
*Vilken stad ligger närmast Ishotellet i Jukkasjärvi?|Kiruna|Östersund|Sundsvall
*Vilken stad är störst i Sverige efter Stockholm?|Göteborg|Malmö|Uppsala
*Vilket landskap ligger Malmö i?|Skåne|Småland|Halland
*Vilket landskap ligger Kiruna i?|Lappland|Dalarna|Värmland
*Vid vilket hav ligger Göteborg?|Västerhavet|Östersjön|Bottenviken
*Vilken stad är känd som tändstickornas stad?|Jönköping|Eskilstuna|Nässjö
Vilken stad brukar kallas Peking?|Norrköping|Linköping|Södertälje
I vilken stad ligger Rademachersmedjorna?|Eskilstuna|Sala|Köping
I vilken stad ligger museet Gustavianum?|Uppsala|Lund|Stockholm
I vilken stad hade Asea sitt huvudkontor?|Västerås|Ludvika|Örebro
I vilken stad har Scania sitt huvudkontor?|Södertälje|Oskarshamn|Göteborg
I vilken stad ligger Tom Tits Experiment?|Södertälje|Uppsala|Norrköping
I vilken stad spelar ishockeylaget HV71?|Jönköping|Växjö|Linköping
*I vilken stad spelar ishockeylaget Färjestad?|Karlstad|Örebro|Gävle
I vilken stad spelar ishockeylaget Brynäs?|Gävle|Sundsvall|Falun
I vilken stad spelar fotbollslaget Elfsborg?|Borås|Halmstad|Kalmar
Vilken stad är residensstad i Kronobergs län?|Växjö|Ljungby|Kalmar
Vilken stad är residensstad i Dalarnas län?|Falun|Borlänge|Mora
Vilken stad är residensstad i Blekinge län?|Karlskrona|Karlshamn|Ronneby
Vilken stad i Västergötland är känd för skidor på Lassalyckan?|Ulricehamn|Falköping|Lidköping
Vid vilken stad ligger Läckö slott?|Lidköping|Mariestad|Karlstad
I vilket landskap ligger Örebro?|Närke|Södermanland|Östergötland
I vilket landskap ligger Gävle?|Gästrikland|Hälsingland|Uppland
Vilken stad är residensstad i Södermanlands län?|Nyköping|Eskilstuna|Strängnäs
Vilken stad anlades 1680 som bas för flottan?|Karlskrona|Karlshamn|Landskrona
I vilken stad ligger Gripsholms slott?|Mariefred|Strängnäs|Enköping
Vilken å rinner genom Örebro?|Svartån|Fyrisån|Nissan
Vilket vattendrag rinner genom Norrköping?|Motala ström|Stångån|Svartån
Vid vilken stad ligger Gammelstads kyrkstad?|Luleå|Piteå|Skellefteå|Kyrkstaden är ett världsarv
I vilken stad ligger Rörstrands museum?|Lidköping|Höganäs|Nybro
I vilket landskap ligger Norrtälje?|Uppland|Södermanland|Gästrikland
I vilket landskap ligger Motala?|Östergötland|Närke|Småland
I vilket landskap ligger Sundsvall?|Medelpad|Ångermanland|Hälsingland
I vilket landskap ligger Örnsköldsvik?|Ångermanland|Medelpad|Västerbotten
I vilket landskap ligger Oskarshamn?|Småland|Blekinge|Östergötland
Vilken svensk stad ligger vid gränsen mot finska Torneå?|Haparanda|Kalix|Pajala`,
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
*Vilken flod rinner genom London?|Themsen|Severn|Mersey
*Vilken flod rinner genom Paris?|Seine|Loire|Rhône
Vilken stad är störst i Australien?|Sydney|Canberra|Perth|Huvudstaden är Canberra
Vilken stad är störst i Kanada?|Toronto|Ottawa|Vancouver
Vilken stad är störst i Turkiet?|Istanbul|Ankara|Izmir
Vilken stad är störst i Brasilien?|São Paulo|Rio de Janeiro|Brasília
Vilken stad hette tidigare Saigon?|Ho Chi Minh-staden|Hanoi|Phnom Penh
Vilken stad är känd för jazz, Bourbon Street och Mardi Gras?|New Orleans|Nashville|Memphis
I vilken stad ligger Internationella domstolen?|Haag|Genève|Bryssel
I vilken stad ligger det titanklädda Guggenheimmuseet från 1997?|Bilbao|Valencia|Porto
I vilken stad ligger Europas största hamn?|Rotterdam|Hamburg|Antwerpen
Vilken stad är Skottlands huvudstad?|Edinburgh|Glasgow|Aberdeen
*I vilken stad ligger Eiffeltornet?|Paris|Rom|London
*I vilken stad står Frihetsgudinnan?|New York|Washington D.C.|Chicago
*Vilken stad är Danmarks huvudstad?|Köpenhamn|Århus|Odense
*Vilken stad är känd för sina kasinon mitt i öknen?|Las Vegas|Miami|Boston
*I vilket land ligger Dubai?|Förenade Arabemiraten|Egypten|Indien
*I vilket land ligger Venedig?|Italien|Spanien|Grekland
*I vilket land ligger Hamburg?|Tyskland|Polen|Danmark
*I vilket land ligger Bangkok?|Thailand|Vietnam|Japan
*I vilket land ligger Manchester?|England|Irland|USA
*I vilken stad finns det ett kungaslott som heter Buckingham Palace?|London|Oslo|Amsterdam
*Vilken stad i Nederländerna är mest känd för cyklar och kanaler?|Amsterdam|Rotterdam|Haag
*I vilket land ligger Marbella?|Spanien|Italien|Turkiet
*I vilken stad ligger Louvren?|Paris|Bryssel|Lyon
*I vilken stad ligger Sixtinska kapellet?|Vatikanstaten|Florens|Milano
I vilken stad ligger Uffizierna?|Florens|Venedig|Turin
*I vilken stad ligger Wall Street?|New York|Boston|Philadelphia
I vilken stad ligger universitetet Harvard?|Cambridge i USA|New York|Cambridge i England
Vilken stad är känd för bilindustri och kallas Motor City?|Detroit|Cleveland|Pittsburgh
*Vilken stad är känd för karnevalen i februari och stranden Copacabana?|Rio de Janeiro|Salvador|Buenos Aires
*Vilken stad är känd för oktoberfesten?|München|Berlin|Köln
Vilken stad är Bayerns huvudstad?|München|Nürnberg|Stuttgart
Vilken flod rinner genom Wien?|Donau|Elbe|Rhen
*Vilken flod rinner genom Kairo?|Nilen|Eufrat|Kongofloden
*Vilken stad hette tidigare Konstantinopel?|Istanbul|Ankara|Aten
Vilken stad hette tidigare Leningrad?|Sankt Petersburg|Volgograd|Moskva
Vilken stad hette Edo fram till 1868?|Tokyo|Kyoto|Osaka
Vilken stad är störst i Schweiz?|Zürich|Genève|Bern
Vilken stad är störst i Nya Zeeland?|Auckland|Wellington|Christchurch
Vilken av de här indiska städerna är störst?|Mumbai|Kolkata|Chennai
I vilken stad har Internationella olympiska kommittén sitt säte?|Lausanne|Genève|Aten
Vilken stad hette tidigare Batavia?|Jakarta|Manila|Kuala Lumpur
Vilken stad hette tidigare Kristiania?|Oslo|Bergen|Trondheim
I vilken stad ligger Rijksmuseum?|Amsterdam|Haag|Antwerpen
I vilken stad ligger Pergamonmuseet?|Berlin|Aten|Wien
Vilken flod mynnar vid Lissabon?|Tejo|Douro|Ebro
Vilken flod rinner genom Rom?|Tibern|Arno|Po
Vilken flod rinner genom Prag?|Moldau|Donau|Oder
Vilken flod rinner genom Bagdad?|Tigris|Eufrat|Jordan
Vilken stad är störst i Marocko?|Casablanca|Marrakech|Rabat
Vilken stad är störst i Kazakstan?|Almaty|Astana|Karaganda
Vilken stad ligger vid Taffelberget?|Kapstaden|Durban|Pretoria
I vilken stad har Interpol sitt huvudkontor?|Lyon|Geneve|Bryssel
Vilken stad fick 1896 det europeiska fastlandets första tunnelbana?|Budapest|Paris|Berlin`,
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
*Vem var den första människan i rymden?|Jurij Gagarin|Alan Shepard|John Glenn|Den 12 april 1961
Vem var den första svensken i rymden?|Christer Fuglesang|Marcus Wandt|Jessica Meir|Den 10 december 2006
*Vem höll talet I have a dream 1963?|Martin Luther King|Malcolm X|John F. Kennedy
Vem uppfann webben, World Wide Web?|Tim Berners-Lee|Bill Gates|Steve Jobs
Vilken kvinna flög först ensam över Atlanten?|Amelia Earhart|Bessie Coleman|Elsa Andersson
*Vem skrev Romeo och Julia?|William Shakespeare|Charles Dickens|Oscar Wilde
*Vem skrev en berömd dagbok gömd i Amsterdam under andra världskriget?|Anne Frank|Sophie Scholl|Edith Stein
Vem nådde Sydpolen först?|Roald Amundsen|Robert Scott|Ernest Shackleton|Den 14 december 1911
Vem besteg Mount Everest först tillsammans med Tenzing Norgay?|Edmund Hillary|Reinhold Messner|George Mallory
Vem uppfann trepunktsbältet hos Volvo?|Nils Bohlin|Håkan Lans|Baltzar von Platen
Vem upptäckte penicillinet?|Alexander Fleming|Louis Pasteur|Robert Koch
Vem blev Sveriges första kvinnliga statsminister?|Magdalena Andersson|Mona Sahlin|Anna Lindh
Vilken svensk var FN:s generalsekreterare 1953 till 1961?|Dag Hammarskjöld|Folke Bernadotte|Olof Palme
*Vem uppfann dynamiten?|Alfred Nobel|John Ericsson|Lars Magnus Ericsson
Vem delade in växterna i ett system med latinska namn?|Carl von Linné|Charles Darwin|Gregor Mendel
*Vem är känd för att ha seglat till Vinland omkring år 1000?|Leif Eriksson|Erik den helige|Harald Blåtand
*Vem skrev sagan om Den fula ankungen?|H.C. Andersen|Bröderna Grimm|Astrid Lindgren
*Vad är Leonardo da Vinci mest känd som?|Konstnär|Kung|Fotbollsspelare
*Vilken sport är Lionel Messi känd för?|Fotboll|Basket|Tennis
*Vilken sport är Serena Williams känd för?|Tennis|Golf|Simning
*Vilken sport är Charlotte Kalla känd för?|Längdskidor|Skridskor|Simning
*Vilken sport är Michael Jordan känd för?|Basket|Baseboll|Boxning
*Vem är känd för musiken i Trollflöjten och började komponera som femåring?|Mozart|Beethoven|Bach
*Vem skrev böckerna om Pettson och Findus?|Sven Nordqvist|Gunilla Bergström|Jan Lööf
*Vem är Sveriges drottning, gift med Carl XVI Gustaf?|Silvia|Sofia|Margrethe
*Vad är Christer Fuglesang känd som?|Astronaut|Kock|Sångare
*Vem uppfann glödlampan som blev en succé 1879?|Thomas Edison|Alexander Graham Bell|James Watt
*Vem skrev böckerna om Narnia?|C.S. Lewis|J.R.R. Tolkien|Roald Dahl
Vem skrev Sagan om ringen?|J.R.R. Tolkien|C.S. Lewis|George R.R. Martin
Vem skrev Fröken Julie?|August Strindberg|Henrik Ibsen|Hjalmar Söderberg
Vem skrev Ett dockhem?|Henrik Ibsen|August Strindberg|Knut Hamsun
Vem skrev Den gamle och havet?|Ernest Hemingway|John Steinbeck|Mark Twain
Vem skrev om detektiven Hercule Poirot?|Agatha Christie|Arthur Conan Doyle|Dorothy Sayers
*Vem skrev om Sherlock Holmes?|Arthur Conan Doyle|Agatha Christie|Edgar Allan Poe
Vem skrev Millenniumtrilogin?|Stieg Larsson|Henning Mankell|Jan Guillou
*Vem målade Skriet?|Edvard Munch|Gustav Klimt|Anders Zorn
Vem målade Midsommardans?|Anders Zorn|Carl Larsson|Bruno Liljefors
Vem målade Näckrosor i sin trädgård i Giverny?|Claude Monet|Pierre-Auguste Renoir|Edgar Degas
Vem skulpterade David i Florens?|Michelangelo|Donatello|Rafael
Vem formulerade evolutionsteorin i Om arternas uppkomst?|Charles Darwin|Gregor Mendel|Carl von Linné
Vem formulerade lagen om gravitationen 1687?|Isaac Newton|Galileo Galilei|Johannes Kepler
Vem var Storbritanniens premiärminister under större delen av andra världskriget?|Winston Churchill|Neville Chamberlain|Clement Attlee
*Vem var USA:s förste president?|George Washington|Abraham Lincoln|Thomas Jefferson
Vem var USA:s president under inbördeskriget?|Abraham Lincoln|Ulysses S. Grant|Andrew Jackson
Vem ledde Indiens fredliga kamp för självständighet?|Mahatma Gandhi|Jawaharlal Nehru|Indira Gandhi
Vem grundade H&M?|Erling Persson|Ingvar Kamprad|Ruben Rausing
Vem uppfann AGA-fyren och fick Nobelpriset 1912?|Gustaf Dalén|John Ericsson|Alfred Nobel
Vem blev känd som sjuksköterskan som reformerade vården under Krimkriget?|Florence Nightingale|Clara Barton|Edith Cavell
Vem uppfann separatorn?|Gustaf de Laval|Lars Magnus Ericsson|John Ericsson
Vem tog 1892 patent på den moderna skiftnyckeln?|Johan Petter Johansson|Gustaf de Laval|Gideon Sundbäck
Vem skrev Doktor Glas?|Hjalmar Söderberg|August Strindberg|Pär Lagerkvist
Vem skrev Utvandrarna?|Vilhelm Moberg|Harry Martinson|Ivar Lo-Johansson
Vem skrev Brott och straff?|Fjodor Dostojevskij|Lev Tolstoj|Anton Tjechov
Vem skrev Hundra år av ensamhet?|Gabriel García Márquez|Isabel Allende|Mario Vargas Llosa
Vem skrev Processen?|Franz Kafka|Thomas Mann|Hermann Hesse
Vem målade Las Meninas?|Diego Velázquez|Francisco de Goya|El Greco
Vem målade Flicka med pärlörhänge?|Johannes Vermeer|Rembrandt|Frans Hals
Vem målade den gyllene Kyssen 1908?|Gustav Klimt|Egon Schiele|Alfons Mucha
Vilken kemist i Köping upptäckte syre på 1770-talet?|Carl Wilhelm Scheele|Jöns Jacob Berzelius|Torbern Bergman
Vem blev världens första kvinnliga premiärminister 1960?|Sirimavo Bandaranaike|Indira Gandhi|Golda Meir
Vem var FN:s generalsekreterare 1997 till 2006?|Kofi Annan|Ban Ki-moon|Boutros Boutros-Ghali`,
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
*Vilket år slutade andra världskriget?|1945|1943|1948
Vilket år inträffade olyckan i Tjernobyl?|1986|1979|1991
Vilket år gick Sverige med i EU?|1995|1991|2000
Vilket år röstade svenskarna nej till euron?|2003|1994|1999
Vilket år sjönk Estonia?|1994|1990|1998
Vilket år lanserades den första iPhonen?|2007|2004|2010
Vilket år var den franska revolutionen?|1789|1689|1848
Vilket år landade Columbus i Amerika?|1492|1392|1592
Vilket år mördades John F. Kennedy?|1963|1959|1968
Vilket år upplöstes Sovjetunionen?|1991|1985|1996
*Vilket år skedde attackerna mot World Trade Center?|2001|1999|2004
Vilket år öppnade Öresundsbron?|2000|1996|2004
Vilket år började Rysslands fullskaliga invasion av Ukraina?|2022|2018|2020
Vilket år lämnade Storbritannien EU?|2020|2016|2022|Folkomröstningen hölls 2016
Vilket år blev Sverige medlem i Nato?|2024|2022|2023
Vilket år lanserades Facebook?|2004|2001|2008
Vilket år fick svenska kvinnor rösta i riksdagsval första gången?|1921|1909|1945
Vilket år mördades Olof Palme?|1986|1982|1990
Vilket år kollapsade banken Lehman Brothers?|2008|2001|2011
Vilket krig utkämpades mellan nord och syd i USA 1861 till 1865?|Amerikanska inbördeskriget|Frihetskriget|Koreakriget
*Vad hade riddarna på sig som skydd?|Rustning|Regnrock|Fjäderdräkt
*Vad hette romarnas stora arena för gladiatorspel?|Colosseum|Akropolis|Pantheon
*Vad skrev de gamla egyptierna med?|Hieroglyfer|Runor|Alfabetet
*Vad kallas de gamla egyptiska kungarna?|Faraoner|Kejsare|Sultaner
*Vad använde människor under stenåldern till verktyg?|Sten|Järn|Plast
*Vad drev de första tågen?|Ånga|Elektricitet|Bensin
*Vilken uppfinning gjorde det möjligt att trycka böcker snabbt på 1400-talet?|Tryckpressen|Skrivmaskinen|Datorn
*Vilket land byggde en över 800 mil lång mur mot norr?|Kina|Indien|Japan
*Vad letade folk efter i Kalifornien omkring 1849?|Guld|Olja|Diamanter
*Vad var Lajka, som sköts upp i rymden 1957?|En hund|En apa|En katt
*Vad firar vi när vi går från 31 december till 1 januari?|Nyår|Midsommar|Påsk
*Vilket transportmedel var Concorde?|Ett flygplan|Ett tåg|En båt
Vilket år blev Berlinmuren byggd?|1961|1949|1972
*Vilket år landade människan på månen?|1969|1965|1972
Vilket år dog prinsessan Diana?|1997|1995|1999
Vilket år vann ABBA Eurovision?|1974|1972|1977
Vilket år hölls fotbolls-EM för herrar i Sverige?|1992|1988|1996
Vilket år hade Titanic sin jungfruresa?|1912|1905|1920
Vilket år lanserades Google?|1998|1994|2002
Vilket år lanserades YouTube?|2005|2002|2008
Vilket år lanserades Spotify för allmänheten?|2008|2004|2011
Vilket år invaderade USA Irak och störtade Saddam Hussein?|2003|1999|2006
Vilket år drabbades Thailand av den stora tsunamin?|2004|2001|2006
Vilket år rasade börsen i New York och inledde den stora depressionen?|1929|1919|1939
Vilket år landsteg de allierade i Normandie?|1944|1942|1945
Vilket år grundades FN?|1945|1919|1955
Vilket år infördes eurosedlar och mynt?|2002|1999|2005
Vilket år avskaffades apartheid genom fria val i Sydafrika?|1994|1989|1999
Vilket år blev Barack Obama vald till president första gången?|2008|2004|2012
Vilket år abdikerade Kinas siste kejsare?|1912|1900|1949
Vilken epidemi drabbade Europa hårt på 1340-talet?|Digerdöden|Spanska sjukan|Kolera
*Vad kallas perioden från ungefär 800 till 1050 i Norden?|Vikingatiden|Bronsåldern|Medeltiden
Vilket år stod slaget vid Waterloo?|1815|1805|1821
Vilket år var Suezkrisen?|1956|1951|1967
Vilket år var Kubakrisen?|1962|1959|1965
Vilket år undertecknades Magna Carta?|1215|1066|1314
Vilket år stod slaget vid Hastings?|1066|1016|1215
Vilket år föll Konstantinopel för osmanerna?|1453|1204|1529
Vilket år antogs USA:s självständighetsförklaring?|1776|1783|1789
Vilket år var ryska revolutionen, då bolsjevikerna tog makten?|1917|1905|1922
Vilket år var Falklandskriget?|1982|1978|1986
Vilket år öppnade Suezkanalen?|1869|1849|1889
Vilket år folkomröstade Sverige om kärnkraften?|1980|1976|1986
Vilket år bildades Tjeckien och Slovakien som egna stater?|1993|1989|1996
Vilket år återlämnades Hongkong till Kina?|1997|1994|1999
Vilket år inträffade branden på Scandinavian Star?|1990|1987|1994`,
bilar:`
*Vilket land kommer bilmärket Volvo från?|Sverige|Tyskland|Norge
*Vilket land kommer Ferrari från?|Italien|Spanien|Frankrike
*Vilket land kommer Toyota från?|Japan|Kina|Sydkorea
*Vilket djur finns på Ferraris märke?|En häst|En tjur|Ett lejon
*Vilket djur finns på Lamborghinis märke?|En tjur|En häst|En örn
*Vilket djur är Peugeots symbol?|Ett lejon|En tiger|En varg
*Hur många ringar har Audis märke?|Fyra|Tre|Fem
*Vad betyder ordet volvo på latin?|Jag rullar|Jag flyger|Jag vinner
*Vilket märke tillverkar modellen Golf?|Volkswagen|Opel|Renault
*Vilket märke tillverkar modellen Corolla?|Toyota|Honda|Nissan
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
Vilken bil körde James Bond i Goldfinger?|Aston Martin DB5|Lotus Esprit|BMW Z3
*Vilket land kommer Porsche från?|Tyskland|Italien|Sverige
*Vilket land kommer Ford från?|USA|England|Kanada
*Vilket land kommer Renault från?|Frankrike|Spanien|Belgien
*Vilket land kommer BMW från?|Tyskland|Österrike|USA
*Vilket land kommer Fiat från?|Italien|Portugal|Frankrike
*Vad driver en Tesla?|El|Diesel|Bensin
*Hur många uddar har Mercedes stjärna?|Tre|Fem|Fyra
*Vad kallas en bil med nedfällbart tak?|Cabriolet|Kombi|Skåpbil
*Vilken bil är störst av de här?|Lastbil|Personbil|Moped
*Vad sitter små barn i när de åker bil?|Bilbarnstol|Pall|Kudde
*Vad betyder rött ljus i trafiken?|Stanna|Kör|Tuta
*Vad heter tävlingen där bilarna kör i 24 timmar i Frankrike?|Le Mans|Monaco|Indianapolis
*Vilket land kommer Hyundai från?|Sydkorea|Japan|Kina
Vilket land kommer Seat från?|Spanien|Italien|Portugal
*Vilket land kommer Jaguar från?|Storbritannien|USA|Italien
Vilket land kommer elbilsmärket BYD från?|Kina|Sydkorea|Japan
Vilket land kommer elbilsmärket Rimac från?|Kroatien|Slovenien|Tjeckien
Vilket märke tillverkar modellen Octavia?|Škoda|Seat|Opel
*Vilket märke tillverkar modellen Clio?|Renault|Peugeot|Citroën
Vilket märke tillverkar modellen Qashqai?|Nissan|Toyota|Mitsubishi
*Vilket märke tillverkar modellen Fiesta?|Ford|Opel|Fiat
Vilket märke tillverkar modellen Huracán?|Lamborghini|Ferrari|Maserati
Vilket märke tillverkar modellen Cayenne?|Porsche|Audi|BMW
Vilket märke tillverkar modellen Phantom?|Rolls-Royce|Bentley|Jaguar
Vilket märke tillverkar modellen Impreza?|Subaru|Mazda|Honda
Vad står SUV för på engelska?|Sport Utility Vehicle|Super Urban Van|Safe Universal Vehicle
Vad står GT ofta för i bilnamn?|Gran Turismo|Grand Tempo|Great Torque
Vad hette Volvos allra första bilmodell, som i folkmun kallas Jakob?|ÖV4|PV444|P1800|Den rullade ut 1927
Vilket år rullade den första serietillverkade Volvobilen ut?|1927|1917|1937
Vad mäter man i hästkrafter?|Effekt|Vikt|Bränsleförbrukning
Vilken del renar bilens avgaser?|Katalysatorn|Förgasaren|Generatorn
Vad står T:et i Fiat för?|Torino|Turbo|Trasporto
Vilket land kommer märket Genesis från?|Sydkorea|Japan|USA
Vilken koncern köpte Volvo Personvagnar 2010?|Geely|SAIC|Tata
Vilken koncern äger Lamborghini?|Volkswagen|Stellantis|BMW
Vilken koncern äger Rolls-Royce bilar?|BMW|Volkswagen|Mercedes-Benz
Vilket indiskt bolag äger Jaguar och Land Rover?|Tata|Mahindra|Maruti
Vilket märke tillverkade rallybilen Stratos?|Lancia|Alfa Romeo|Fiat
Vilket märke tillverkade modellen Miura?|Lamborghini|Maserati|Ferrari
Vilket märke tillverkade modellen Kadett?|Opel|Ford|Audi
Vilket märke är mest känt för wankelmotorer?|Mazda|Honda|Subaru
Vem ritade Volvo P1800?|Pelle Petterson|Sixten Sason|Jan Wilsgaard
Vad hette Saabs första serietillverkade bil?|Saab 92|Saab 96|Saab 95
Vad betyder audi på latin?|Hör|Kör|Fyra
Vilket märke gjorde sportbilen 240Z?|Datsun|Toyota|Mitsubishi`,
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
*Vad kallas en grupp vargar?|En flock|En svärm|Ett stim
*Vilket är det enda däggdjuret som kan flyga aktivt?|Fladdermusen|Flygekorren|Kolugon
Vilken fågel är Sveriges nationalfågel?|Koltrasten|Blåmesen|Talgoxen|Koltrasten röstades fram 2015
Vilket djur har längst dräktighet på land?|Elefanten|Kamelen|Noshörningen|Omkring 22 månader
Vad heter världens största ödla?|Komodovaran|Leguan|Gilaödla
*Hur många pucklar har en dromedar?|En|Två|Ingen
*Vad äter en jättepanda nästan bara?|Bambu|Eukalyptus|Gräs
*Vilket djur kan vrida huvudet ungefär 270 grader?|Ugglan|Ormen|Surikaten
*Vad heter hanen hos höns?|Tupp|Tjur|Hingst
*Vad kallas kons unge?|Kalv|Föl|Lamm
*Vad kallas grisens unge?|Kulting|Kid|Valp
*Vad kallas hundens unge?|Valp|Killing|Kalv
*Vilket djur säger mu?|Kon|Fåret|Hästen
*Vilket djur har en lång snabel?|Elefanten|Noshörningen|Myrkotten
*Vilket djur har svarta och vita ränder?|Zebran|Giraffen|Leoparden
*Vad äter en ko mest?|Gräs|Kött|Fisk
*Var bor en känguruunge när den är liten?|I mammans pung|I ett bo|I en grotta
*Vilket djur kallas djungelns konung?|Lejonet|Tigern|Gorillan
*Vad gör bin av nektar?|Honung|Mjölk|Silke
*Vilket djur bär sitt hus på ryggen?|Snigeln|Masken|Myran
*Vad har fåglar på kroppen men inga andra djur i dag?|Fjädrar|Päls|Fjäll
*Vilket djur kan byta färg?|Kameleonten|Kaninen|Kon
*Vilket är världens största rovdjur på land?|Isbjörnen|Tigern|Lejonet
*Vilken är världens minsta fågel?|Bikolibrin|Kungsfågeln|Gärdsmygen
Vilken fågel flyger längst varje år när den flyttar?|Silvertärnan|Svalan|Tranan
*Vilken är världens största fisk?|Valhajen|Vithajen|Blåvalen
Vad kallas läran om fåglar?|Ornitologi|Entomologi|Zoologi
Vad kallas läran om insekter?|Entomologi|Ornitologi|Herpetologi
*Vilken är Sveriges enda giftorm?|Huggormen|Snoken|Hasselsnoken
Vilken av fåglarna har störst vingspann?|Havsörnen|Kungsörnen|Tranan
Vilka är de stora rovdjuren i Sverige utöver björn, varg och lodjur?|Järv och kungsörn|Räv och grävling|Mård och utter
Vad heter delfinens nära släkting som lever i Östersjön?|Tumlaren|Narvalen|Vikaren
Vilket djur föder sina ungar ur hanens ficka?|Sjöhästen|Sjöstjärnan|Bläckfisken
Vad är en salamander?|Ett groddjur|Ett kräldjur|En fisk
*Vad är en val?|Ett däggdjur|En fisk|Ett groddjur
*Vad jagar en myrslok?|Myror och termiter|Fisk|Fåglar
Var lever lemurer vilt?|Madagaskar|Borneo|Australien
Var lever komodovaranen?|Indonesien|Filippinerna|Nya Zeeland
Vilken är Sydamerikas enda björnart?|Glasögonbjörnen|Kragbjörnen|Läppbjörnen
*Vilket djur är Australiens nationalsymbol tillsammans med emun?|Kängurun|Koalan|Näbbdjuret
Vad kallas läran om fiskar?|Iktyologi|Herpetologi|Malakologi
Vad kallas läran om grod- och kräldjur?|Herpetologi|Iktyologi|Entomologi
Vilket djur lämnar kubformad spillning?|Vombaten|Bävern|Tapiren
Vilket ryggradsdjur kan bli flera hundra år gammalt?|Grönlandshajen|Elefanten|Alligatorn
Till vilken familj hör järven?|Mårddjuren|Björndjuren|Hunddjuren
Vilka däggdjur lägger ägg, förutom näbbdjuret?|Myrpiggsvin|Bältdjur|Sengångare
Vilket djur heter Alces alces på latin?|Älg|Kronhjort|Ren
Vilket djur heter Meles meles på latin?|Grävling|Mård|Utter
Vilket djur heter Gulo gulo på latin?|Järv|Lodjur|Varg
Var lever rovdjuret fossa?|Madagaskar|Borneo|Tasmanien
Vilken är Sveriges minsta fågel?|Kungsfågeln|Gärdsmygen|Talltitan
Vilken färg har bläckfiskens blod?|Blått|Grönt|Genomskinligt|Det innehåller koppar i stället för järn
Vilket är okapins närmaste nu levande släkting?|Giraffen|Zebran|Antilopen`,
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
*Vem spelade Jack i filmen Titanic?|Leonardo DiCaprio|Brad Pitt|Matt Damon
Vem spelade Neo i The Matrix?|Keanu Reeves|Will Smith|Johnny Depp
*I vilken stad utspelar sig Vänner?|New York|Boston|Los Angeles
Vilken serie handlar om kemiläraren Walter White?|Breaking Bad|Ozark|Dexter
Vilken serie utspelar sig i Westeros?|Game of Thrones|Vikings|The Witcher
*Vad heter pappan i The Simpsons?|Homer|Bart|Ned
Vilken svensk skådespelerska spelade i Casablanca?|Ingrid Bergman|Greta Garbo|Anita Ekberg
Vem har gjort musiken till Star Wars?|John Williams|Hans Zimmer|Ennio Morricone
*Vad heter rymdskeppet som Han Solo flyger?|Millennium Falcon|Enterprise|Nostromo
Vilken film vann elva Oscar 2004?|Sagan om konungens återkomst|Gladiator|Avatar
I vilken svensk stad utspelar sig Wallander?|Ystad|Lund|Kalmar
Vem spelade Lisbeth Salander i de svenska Millenniumfilmerna?|Noomi Rapace|Alicia Vikander|Rebecca Ferguson
Vilket år hade Star Wars premiär på bio?|1977|1971|1983
Vilken sydkoreansk film vann Oscar för bästa film 2020?|Parasit|Oldboy|Minari
*Vad heter prinsessan som är Elsas syster i Frost?|Anna|Belle|Ariel
*Vilket djur är Bamse?|En björn|En hund|En katt
*Vad blir Bamse stark av?|Dunderhonung|Spenat|Kanelbullar
*Vilka är Bamses bästa vänner?|Skalman och Lille Skutt|Knatte och Fnatte|Pettson och Findus
*Vad blir Karl-Alfred stark av?|Spenat|Morötter|Honung
*Var bor Karlsson?|På taket|I skogen|I en båt
*Vad heter Pippis häst?|Lilla gubben|Herr Nilsson|Mjölner
*Vad heter Emils lillasyster?|Ida|Lina|Lotta
*Vad heter Harry Potters bästa kompis med rött hår?|Ron|Draco|Neville
*Vad heter Harry Potters uggla?|Hedwig|Fawkes|Crookshanks
*Vad heter snälla dinosaurien i filmen Den gode dinosaurien?|Arlo|Rex|Littlefoot
*Vad är Paddington för djur?|En björn|En räv|En hare
*Vilken superhjälte kan klättra på väggar?|Spider-Man|Batman|Hulken
*Vad heter Batmans medhjälpare?|Robin|Jokern|Pingvinen
*Vad heter den gröna läraren i Star Wars?|Yoda|Chewbacca|R2-D2
*Vad heter Ronja Rövardotters vän?|Birk|Tjorven|Lasse
*Vad heter flickan med hunden Båtsman på Saltkråkan?|Tjorven|Ronja|Madicken
Vem spelar Jack Sparrow i Pirates of the Caribbean?|Johnny Depp|Orlando Bloom|Geoffrey Rush
Vem spelade kapten Kirk i originalserien Star Trek?|William Shatner|Leonard Nimoy|Patrick Stewart
Vem regisserade Pulp Fiction?|Quentin Tarantino|Martin Scorsese|David Fincher
Vem regisserade Inception?|Christopher Nolan|Ridley Scott|Denis Villeneuve
Vem regisserade Psycho?|Alfred Hitchcock|Stanley Kubrick|Orson Welles
Vem regisserade Fucking Åmål?|Lukas Moodysson|Josef Fares|Ruben Östlund
Vem regisserade Triangle of Sadness?|Ruben Östlund|Lukas Moodysson|Tomas Alfredson
Vem spelade Gudfadern Vito Corleone i filmen från 1972?|Marlon Brando|Al Pacino|Robert De Niro
Vem spelade den första James Bond på bio?|Sean Connery|Roger Moore|George Lazenby
Vem spelade Terminator?|Arnold Schwarzenegger|Sylvester Stallone|Bruce Willis
Vilken dansk serie handlar om politikern Birgitte Nyborg?|Borgen|Brottet|Arvingarna
Vilken dansk-svensk serie börjar med ett fynd mitt på Öresundsbron?|Bron|Brottet|Wallander
I vilken stad utspelar sig Peaky Blinders?|Birmingham|Manchester|Liverpool
Vad heter fiktiva pappersföretaget i amerikanska The Office?|Dunder Mifflin|Wernham Hogg|Initech
*Vad heter kaféet i Vänner?|Central Perk|Monk's|MacLaren's
Vilken film vann flest Oscar 1998, med Kate Winslet i huvudrollen?|Titanic|L.A. konfidentiellt|Den engelske patienten
Vilket år hade den första Harry Potter-filmen premiär?|2001|1998|2004
*Vilken sydkoreansk serie handlar om dödliga barnlekar?|Squid Game|Kingdom|Hellbound
Vem regisserade Låt den rätte komma in?|Tomas Alfredson|Daniel Espinosa|Mikael Håfström
Vem regisserade Mitt liv som hund?|Lasse Hallström|Bo Widerberg|Kay Pollak
Vem regisserade filmen Utvandrarna från 1971?|Jan Troell|Bo Widerberg|Vilgot Sjöman
Vem regisserade Jägarna?|Kjell Sundvall|Colin Nutley|Lukas Moodysson
Vem regisserade 2001: Ett rymdäventyr?|Stanley Kubrick|Ridley Scott|Andrej Tarkovskij
Vem regisserade den första Blade Runner?|Ridley Scott|James Cameron|Denis Villeneuve
Vem regisserade Taxi Driver?|Martin Scorsese|Francis Ford Coppola|Brian De Palma
Vem regisserade De sju samurajerna?|Akira Kurosawa|Yasujiro Ozu|Takeshi Kitano
Vem regisserade Spirited Away?|Hayao Miyazaki|Isao Takahata|Mamoru Hosoda
Vem regisserade La dolce vita?|Federico Fellini|Vittorio De Sica|Sergio Leone
Vem regisserade och spelade huvudrollen i Citizen Kane?|Orson Welles|John Huston|Charlie Chaplin
Vem skrev musiken till Den gode, den onde, den fule?|Ennio Morricone|Nino Rota|John Barry
Vem spelade Tony Soprano?|James Gandolfini|Steve Buscemi|Michael Imperioli
Vem spelar Döden i Det sjunde inseglet?|Bengt Ekerot|Max von Sydow|Gunnar Björnstrand`,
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
*Vem sjöng i Queen?|Freddie Mercury|David Bowie|Elton John
Vem komponerade De fyra årstiderna?|Vivaldi|Bach|Händel
Vem komponerade Ödessymfonin?|Beethoven|Mozart|Brahms
Vem komponerade Trollflöjten?|Mozart|Haydn|Wagner
*Vem kallas rockens kung?|Elvis Presley|Chuck Berry|Little Richard
Vilken svensk DJ gjorde Wake Me Up?|Avicii|Axwell|Eric Prydz
*Vem vann Eurovision två gånger för Sverige?|Loreen|Carola|Charlotte Perrelli|2012 och 2023
*Vilken låt vann Loreen Eurovision med 2012?|Euphoria|Tattoo|Statements
Vilken låt vann Måns Zelmerlöw Eurovision med 2015?|Heroes|Cara Mia|Hope & Glory
Vilken svensk duo gjorde The Look?|Roxette|Ace of Base|Europe
Vilket band gjorde The Final Countdown?|Europe|Roxette|Bon Jovi
Vem har gjort albumet 21?|Adele|Amy Winehouse|Duffy
*Vilket band gjorde Bohemian Rhapsody?|Queen|Led Zeppelin|Pink Floyd
Vem var sångare i Nirvana?|Kurt Cobain|Eddie Vedder|Chris Cornell
Vem var sångare i Gyllene Tider?|Per Gessle|Tomas Ledin|Orup
Vilken svensk producent skrev Baby One More Time?|Max Martin|Denniz Pop|Shellback
Vilket land kommer U2 från?|Irland|Skottland|USA
Vem släppte albumet Thriller 1982?|Michael Jackson|Prince|Stevie Wonder
*Vilken stil är Bob Marley mest känd för?|Reggae|Blues|Soul
*Vad blåser man i?|Trumpet|Fiol|Trumma
*Vad kallas fyra personer som sjunger tillsammans?|Kvartett|Duett|Trio
*Vad kallas två personer som sjunger tillsammans?|Duett|Kör|Solo
*Vad kallas en stor grupp som sjunger tillsammans?|Kör|Trio|Band
*Vilket instrument spelar man på med stråke?|Fiol|Gitarr|Piano
*Vilket instrument är störst?|Kontrabas|Fiol|Ukulele
*Vilket program sänds på somrarna från Skansen?|Allsång på Skansen|Så mycket bättre|På spåret
*Vilket land kommer Justin Bieber från?|Kanada|USA|England
*Vad kallas den som sjunger längst fram i ett band?|Sångare|Trummis|Basist
*Vad kallas det när en person spelar eller sjunger ensam?|Solo|Duett|Kör
*Vilken högtid sjunger vi Nu är det jul igen på?|Jul|Påsk|Midsommar
*Vilken form finns i Eurovisions logga?|Ett hjärta|En stjärna|En cirkel
Vilken svensk artist gjorde Dancing On My Own?|Robyn|Tove Lo|Zara Larsson
Vilken svensk artist gjorde Lush Life?|Zara Larsson|Robyn|Agnes
Vilken svensk grupp gjorde All That She Wants?|Ace of Base|Roxette|The Cardigans
Vilken svensk grupp gjorde Lovefool?|The Cardigans|Kent|Eagle-Eye Cherry
Vem var sångare i Kent?|Joakim Berg|Håkan Hellström|Thåström
Vem gjorde Känn ingen sorg för mig Göteborg?|Håkan Hellström|Joel Alme|Markus Krunegård
Vem gjorde Sommartider?|Gyllene Tider|Noice|Lustans Lakejer
Vem gjorde albumet Back to Black?|Amy Winehouse|Adele|Lily Allen
Vem gjorde Purple Rain?|Prince|Michael Jackson|Stevie Wonder
Vem gjorde Born in the U.S.A.?|Bruce Springsteen|Bob Dylan|Tom Petty
Vem gjorde Like a Virgin?|Madonna|Cyndi Lauper|Whitney Houston
Vem sjöng I Will Always Love You i filmen Bodyguard?|Whitney Houston|Mariah Carey|Celine Dion|Låten är skriven av Dolly Parton
Vem sjöng ledmotivet till filmen Titanic?|Celine Dion|Mariah Carey|Shania Twain
Vem har kallats Queen of Soul?|Aretha Franklin|Tina Turner|Diana Ross
Vilket band gjorde albumet The Dark Side of the Moon?|Pink Floyd|Genesis|Led Zeppelin
Vilket band gjorde Smells Like Teen Spirit?|Nirvana|Pearl Jam|Soundgarden
Vilket band gjorde Wonderwall?|Oasis|Blur|Radiohead
Vilket band leds av Mick Jagger?|The Rolling Stones|The Who|The Kinks
Vem fick Nobelpriset i litteratur 2016 som låtskrivare?|Bob Dylan|Leonard Cohen|Paul Simon
Vem komponerade Svansjön?|Tjajkovskij|Stravinskij|Rachmaninov
Vem komponerade Peer Gynt-musiken?|Edvard Grieg|Jean Sibelius|Hugo Alfvén
Vem komponerade Finlandia?|Jean Sibelius|Edvard Grieg|Carl Nielsen
Vem komponerade Rigoletto?|Giuseppe Verdi|Giacomo Puccini|Gioachino Rossini
Vem komponerade Tosca?|Giacomo Puccini|Giuseppe Verdi|Vincenzo Bellini
Vem komponerade Våroffer?|Igor Stravinskij|Sergej Prokofjev|Dmitrij Sjostakovitj
Vem komponerade Boléro?|Maurice Ravel|Claude Debussy|Erik Satie
Vem komponerade Carmen?|Georges Bizet|Charles Gounod|Jacques Offenbach
Vem komponerade Carmina Burana?|Carl Orff|Richard Strauss|Gustav Mahler
Vem komponerade Vinterresa?|Franz Schubert|Robert Schumann|Johannes Brahms
Vem komponerade orkestersviten Planeterna?|Gustav Holst|Edward Elgar|Benjamin Britten
Vem gjorde albumet Kind of Blue?|Miles Davis|John Coltrane|Chet Baker
Vilket band gjorde Pet Sounds?|The Beach Boys|The Byrds|The Kinks
Vilket band gjorde OK Computer?|Radiohead|Blur|Muse
Vilket band gjorde albumet Rumours?|Fleetwood Mac|Eagles|Heart
Vilket band gjorde Unknown Pleasures?|Joy Division|The Cure|Bauhaus
Vem var trummis i Led Zeppelin?|John Bonham|Keith Moon|Ginger Baker`,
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
*Vilket land har vunnit herrarnas fotbolls-VM flest gånger?|Brasilien|Tyskland|Italien|Fem gånger
Var hölls sommar-OS 2024?|Paris|Tokyo|Los Angeles
Var hölls sommar-OS 1912?|Stockholm|London|Berlin
Vem har världsrekordet på 100 meter, 9,58?|Usain Bolt|Carl Lewis|Tyson Gay
Vilken svensk alpin åkare vann 86 världscuptävlingar?|Ingemar Stenmark|Stig Strand|Pernilla Wiberg
Vilket lag spelar sina hemmamatcher på Anfield?|Liverpool|Everton|Manchester United
*Vilket lag spelar sina hemmamatcher på Camp Nou?|Barcelona|Real Madrid|Valencia
Vem räddade två rumänska straffar i VM-kvartsfinalen 1994?|Thomas Ravelli|Ronnie Hellström|Andreas Isaksson
Vilken svensk simmare vann OS-guld på 100 meter fjäril 2016?|Sarah Sjöström|Therese Alshammar|Michelle Coleman
*Vilken sport utövar Annika Sörenstam?|Golf|Tennis|Friidrott
Hur många poäng ger ett touchdown i amerikansk fotboll?|6|3|7
Vilken boxare hette från början Cassius Clay?|Muhammad Ali|Joe Frazier|George Foreman
I vilken gren vann Carolina Klüft OS-guld 2004?|Sjukamp|Längdhopp|Tresteg
I vilken gren vann Stefan Holm OS-guld 2004?|Höjdhopp|Tresteg|Stavhopp
Vilken svensk boxare blev världsmästare i tungvikt 1959?|Ingemar Johansson|Bo Högberg|Harry Persson
Hur lång är en olympisk simbassäng?|50 meter|25 meter|100 meter
*Vad får den som vinner i OS?|Guldmedalj|Bronsmedalj|Silvermedalj
*Vilket kort ger domaren när en fotbollsspelare blir utvisad?|Rött|Gult|Blått
*Vilken färg har kortet som betyder varning i fotboll?|Gult|Rött|Grönt
*Hur många perioder är det i en ishockeymatch?|Tre|Två|Fyra
*Hur många halvlekar är det i en fotbollsmatch?|Två|Tre|Fyra
*I vilken sport använder man racket och en fjäderboll?|Badminton|Tennis|Squash
*I vilken sport kastar man en boll i en korg?|Basket|Handboll|Volleyboll
*I vilken sport rullar man klot mot tio käglor?|Bowling|Boule|Curling
*I vilken sport sopar man isen framför en sten?|Curling|Bandy|Konståkning
*Var tar man simmärket Baddaren?|I vattnet|På isen|På gräset
*Vad tar man på fötterna när man spelar ishockey?|Skridskor|Skidor|Stövlar
*Vad kallas den som vaktar målet?|Målvakt|Back|Domare
*Vilket djur rider man på i hoppning?|Häst|Kamel|Åsna
*Vad kallas domarens signalinstrument?|Visselpipa|Trumpet|Klocka
Hur många spelare har ett handbollslag på planen inklusive målvakt?|Sju|Sex|Elva
Hur många spelare har ett innebandylag på planen inklusive målvakt?|Sex|Fem|Sju
*Hur många spelare har ett basketlag på planen?|Fem|Sex|Sju
Hur många spelare har ett volleybollag på planen?|Sex|Fem|Sju
Hur många spelare har ett bandylag på isen?|Elva|Nio|Sju
*Hur många grenar ingår i tiokamp?|Tio|Sju|Fem
*Vilka två grenar ingår i skidskytte?|Längdskidor och skytte|Backhoppning och skytte|Slalom och skytte
*Hur många hål spelar man på en full golfrunda?|18|9|27
*Vad heter tennisturneringen som spelas på gräs i London?|Wimbledon|US Open|Queen's Masters
På vilket underlag spelas Franska öppna?|Grus|Gräs|Hardcourt
*Vilken stad stod värd för sommar-OS 2012?|London|Peking|Rio de Janeiro
Vilken stad stod värd för sommar-OS 2016?|Rio de Janeiro|Tokyo|London
Vilken stad stod värd för sommar-OS 2000?|Sydney|Aten|Atlanta
*Var hölls fotbolls-VM för herrar 2022?|Qatar|Ryssland|Brasilien|Argentina vann
Vilket land vann fotbolls-VM för herrar 2018?|Frankrike|Kroatien|Belgien
Vilket land vann fotbolls-EM för herrar 2024?|Spanien|England|Frankrike
Vilket lag vann fotbolls-EM för herrar 1992 i Sverige?|Danmark|Tyskland|Nederländerna
Vem gjorde Guds hand-målet i VM 1986?|Diego Maradona|Pelé|Jorge Valdano
Vem har vunnit flest Grand Slam-titlar i singel på herrsidan i tennis?|Novak Djokovic|Rafael Nadal|Roger Federer
Vilken svensk vann OS-guld i slalom 2006?|Anja Pärson|Pernilla Wiberg|Frida Hansdotter
Vilken svensk ishockeyspelare avgjorde OS-finalen 1994 med sin straff?|Peter Forsberg|Mats Sundin|Håkan Loob
Vilket NHL-lag spelade Börje Salming längst i?|Toronto Maple Leafs|Detroit Red Wings|New York Rangers
Var hölls sommar-OS 1968?|Mexico City|Tokyo|München
Var hölls sommar-OS 1980?|Moskva|Montréal|Los Angeles
Vilket land vann den första fotbolls-VM-turneringen 1930?|Uruguay|Argentina|Brasilien
Vem gjorde 13 mål i fotbolls-VM 1958?|Just Fontaine|Pelé|Kurt Hamrin
Hur många VM-titlar i speedway vann Tony Rickardsson?|Sex|Fyra|Åtta
Hur mycket väger herrarnas kula i friidrott?|7,26 kg|6,35 kg|8,14 kg
Hur högt sitter en basketkorg?|3,05 meter|2,85 meter|3,25 meter
Vem har vunnit Franska öppna 14 gånger i singel?|Rafael Nadal|Novak Djokovic|Björn Borg
Vilka två klubbar delar på San Siro?|Inter och Milan|Roma och Lazio|Juventus och Torino
Vilket lag har vunnit Stanley Cup flest gånger?|Montreal Canadiens|Toronto Maple Leafs|Detroit Red Wings
Vem blev första svensk att lyfta Stanley Cup som lagkapten?|Nicklas Lidström|Mats Sundin|Daniel Alfredsson
Vilken svensk förare blev tvåa i Formel 1-VM 1971 och 1978?|Ronnie Peterson|Jo Bonnier|Gunnar Nilsson
Hur många meter är det mellan stolparna i ett fotbollsmål?|7,32|6,90|7,80`,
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
*Vad är huvudingrediensen i guacamole?|Avokado|Gurka|Gröna ärtor
*Vad är huvudingrediensen i hummus?|Kikärter|Linser|Vita bönor
Vad är tofu gjort av?|Sojabönor|Ris|Kikärter
*Vilket land kommer fetaost från?|Grekland|Italien|Bulgarien
Vilket land kommer gouda från?|Nederländerna|Schweiz|Danmark
Vilket land kommer kimchi från?|Korea|Japan|Vietnam
Vilket land kommer croque monsieur från?|Frankrike|Belgien|Spanien
*Vilket land kommer paella från?|Spanien|Portugal|Mexiko
Vilket land kommer gulasch från?|Ungern|Polen|Tjeckien
Vilken fisk är surströmming?|Strömming|Makrill|Torsk
Vad gör man sake av?|Ris|Vete|Plommon
Vad heter världens dyraste krydda räknat i vikt?|Saffran|Vanilj|Kardemumma
Vilket av länderna dricker mest kaffe per person?|Finland|Italien|Brasilien
Vilket land odlar mest kaffe?|Brasilien|Colombia|Etiopien
Vilken grön ört är basen i pesto genovese?|Basilika|Persilja|Koriander
*Vilken stad har gett namn åt falukorven?|Falun|Falköping|Falkenberg
Vad är tahini gjort av?|Sesamfrön|Solrosfrön|Jordnötter
Vad kallas pasta som kokats så att den har lite tuggmotstånd?|Al dente|Al forno|Al pesto
Vad är huvudingrediensen i den franska rätten ratatouille?|Grönsaker|Fisk|Nötkött
*Vilken färg får man om man blandar blåbär i yoghurt?|Lila|Grön|Orange
*Vad äter man ofta till köttbullar i Sverige?|Potatis och lingon|Ris och soja|Bröd och oliver
*Vad gör man popcorn av?|Majs|Ris|Potatis
*Vad gör man ketchup av?|Tomater|Morötter|Paprika
*Vad gör man bröd av?|Mjöl|Socker|Ost
*Vad är sirap mest?|Socker|Salt|Fett
*Vad är makaroner för något?|Pasta|Ris|Potatis
*Vilket djur ger oss bacon?|Grisen|Kon|Hönan
*Vad heter det lilla runda gröna som växer i skida?|Ärta|Druva|Oliv
*Vilken grönsak får en att gråta när man skär den?|Lök|Gurka|Morot
*Vad äter man ofta på midsommar?|Sill och jordgubbar|Lutfisk|Semlor
*Vad äter man ofta på torsdagar enligt svensk tradition?|Ärtsoppa och pannkakor|Pizza|Sushi
*Vad kallas maten man äter på morgonen?|Frukost|Lunch|Middag
Vilket land kommer croissanten i sin moderna form från?|Frankrike|Belgien|Italien
Vilket land kommer tzatziki från?|Grekland|Turkiet|Libanon
*Vilket land kommer pad thai från?|Thailand|Vietnam|Malaysia
Vilket land kommer pho från?|Vietnam|Thailand|Kina
*Vilket land kommer ramen i sin moderna form från?|Japan|Korea|Vietnam
*Vilket land kommer fish and chips från?|England|USA|Australien
Vilket land förknippas moussaka mest med?|Grekland|Italien|Spanien
Vilket land har feijoada som nationalrätt?|Brasilien|Argentina|Mexiko
Vilket land kommer manchego från?|Spanien|Italien|Schweiz
Vilket land kommer emmentaler från?|Schweiz|Österrike|Frankrike
*Vad är brie för något?|En mjuk ost|Ett bröd|Ett vin
Vad är mozzarella di bufala gjord på?|Buffelmjölk|Fårmjölk|Getmjölk
*Vad är huvudingrediensen i risotto?|Ris|Pasta|Bulgur
*Vad är huvudingrediensen i falafel?|Kikärter|Linser|Kött
Vad är huvudingrediensen i miso?|Sojabönor|Alger|Fisk
Vad är äkta kaviar?|Rom från stör|Rom från lax|Musslor
Vad är calamares?|Bläckfisk|Räkor|Musslor
Vad gör man marsipan av?|Mandel och socker|Hasselnöt och choklad|Kokos och ägg
*Vad får en deg att jäsa?|Jäst|Salt|Smör
*Vad heter drycken espresso med mycket ångad mjölk?|Caffè latte|Macchiato|Americano
Vilken frukt innehåller mest vatten av de här?|Vattenmelon|Banan|Avokado
*Vad gör prinsesstårtan grön?|Marsipan|Pistagekräm|Lime
Vilken spritsort ingår i en negroni?|Gin|Vodka|Rom
Vilken druva görs Barolo på?|Nebbiolo|Sangiovese|Barbera
Vilken druva görs Chablis på?|Chardonnay|Sauvignon Blanc|Riesling
Vad är seitan gjort av?|Vetegluten|Sojabönor|Ärtprotein
Vad består en roux av?|Smör och mjöl|Ägg och olja|Grädde och vin
Vilken ört ger bearnaisesås sin smak?|Dragon|Timjan|Salvia
Vad heter porcini på svenska?|Karljohansvamp|Kantarell|Trattkantarell
Vilket land kommer halloumi från?|Cypern|Turkiet|Libanon
Vilket kött används i äkta wienerschnitzel?|Kalv|Fläsk|Kyckling
Vad görs bulgur av?|Vete|Korn|Hirs
Vilket kött ingår traditionellt i carbonara i Rom?|Guanciale|Prosciutto|Salsiccia
Vilken växt är absint känd för?|Malört|Enbär|Kvanne
Vad mäts på Scovilleskalan?|Styrkan i chili|Beskan i öl|Fetthalten i ost
Vilket hav kommer fleur de sel från Guérande från?|Atlanten|Medelhavet|Nordsjön`,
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
*Vilket grundämne har beteckningen Au?|Guld|Silver|Aluminium
Vilket grundämne har beteckningen Fe?|Järn|Fluor|Bly
Vilket är det lättaste grundämnet?|Väte|Helium|Syre
Hur lång tid tar solljuset till jorden?|Drygt 8 minuter|En sekund|Ett dygn
*Vad heter vår galax?|Vintergatan|Andromeda|Triangelgalaxen
*Vad mäter man på Richterskalan?|Jordbävningar|Vindstyrka|Ljudnivå
*Vilket är kroppens största organ?|Huden|Levern|Lungorna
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
*Vad heter dvärgplaneten som räknades som planet fram till 2006?|Pluto|Ceres|Eris
*Vad heter vår närmaste stjärna?|Solen|Polstjärnan|Sirius
*Hur många dagar är det på ett vanligt år?|365|360|400
*Hur många timmar är det på ett dygn?|24|12|20
*Vad kallas det när månen är helt rund och lyser?|Fullmåne|Nymåne|Halvmåne
*Vad använder man för att se stjärnor på nära håll?|Teleskop|Mikroskop|Periskop
*Vad använder man för att se jättesmå saker?|Mikroskop|Teleskop|Kikare
*Vad kallas vatten när det blir gas?|Ånga|Is|Dagg
*Hur många sinnen brukar man säga att människan har?|Fem|Tre|Åtta
*Vad pumpar blod i kroppen?|Hjärtat|Lungorna|Magen
*Vad andas vi med?|Lungorna|Levern|Njurarna
*Vilken metall dras till en magnet?|Järn|Guld|Koppar
*Vad visar en termometer?|Temperatur|Vikt|Tid
*Vad heter regnbågens yttersta färg?|Röd|Lila|Grön
*Vad händer med is i solen?|Den smälter|Den växer|Den brinner
*Vilken planet har den stora röda fläcken?|Jupiter|Mars|Saturnus
*Vilken planet ligger längst från solen?|Neptunus|Uranus|Saturnus
Vilken planet snurrar nästan liggande på sidan?|Uranus|Neptunus|Venus
Hur många månar har Mars?|Två|En|Ingen
Vilken är Saturnus största måne?|Titan|Europa|Ganymedes
*Vad heter galaxen närmast Vintergatan av de stora?|Andromedagalaxen|Virvelgalaxen|Sombrerogalaxen
Vilket år sköts den första satelliten Sputnik upp?|1957|1961|1949
Vilken farkost landade på Mars 1976?|Viking 1|Voyager 1|Apollo 8
*Vilket grundämne har beteckningen Ag?|Silver|Guld|Argon
Vilket grundämne har beteckningen Na?|Natrium|Kväve|Nickel
Vilket grundämne har beteckningen Pb?|Bly|Platina|Fosfor
Vilket grundämne finns i alla organiska föreningar?|Kol|Järn|Svavel
*Vad består vatten av?|Väte och syre|Väte och kväve|Syre och kol
Vad består diamanter av?|Kol|Kisel|Kvarts
Vad heter enheten för elektrisk ström?|Ampere|Volt|Watt
Vad heter enheten för elektrisk spänning?|Volt|Ohm|Ampere
Vad heter enheten för kraft?|Newton|Joule|Pascal
Vilken del av cellen innehåller DNA?|Cellkärnan|Cellmembranet|Cellväggen
Hur många kromosomer har en människocell normalt?|46|23|48
Vilket organ gör insulin?|Bukspottkörteln|Levern|Mjälten
Vad heter kroppens längsta ben?|Lårbenet|Skenbenet|Överarmsbenet
Vilken vitamin bildas i huden av solljus?|D-vitamin|C-vitamin|B12
*Vad heter processen när växter gör socker av ljus?|Fotosyntes|Cellandning|Jäsning
*Vad kallas det när månen täcker solen?|Solförmörkelse|Månförmörkelse|Norrsken
Vilket grundämne har beteckningen W?|Volfram|Vanadin|Vismut
Vilket grundämne har beteckningen K?|Kalium|Krypton|Kalcium
Vilket grundämne har beteckningen Sn?|Tenn|Antimon|Selen
Vilken svensk by har gett namn åt fyra grundämnen?|Ytterby|Bastnäs|Långban|Yttrium, ytterbium, terbium och erbium
Vid vilken temperatur ligger absoluta nollpunkten?|−273 °C|−196 °C|−312 °C
Vad heter enheten för tryck?|Pascal|Joule|Tesla
Vilken är den tredje vanligaste gasen i luften?|Argon|Koldioxid|Neon
Vilken av Saturnus månar sprutar ut vatten i rymden?|Enceladus|Mimas|Rhea
Vad heter solsystemets högsta vulkan?|Olympus Mons|Maxwell Montes|Mauna Kea|Den ligger på Mars
Vem var den senaste att lämna månens yta 1972?|Eugene Cernan|Buzz Aldrin|Alan Shepard
Vad heter kroppens minsta ben?|Stigbygeln|Hammaren|Städet
Vilken blodgrupp kan ges till nästan alla?|0 negativ|AB positiv|A negativ
Vilket organ bildar galla?|Levern|Gallblåsan|Mjälten
Vilket är det största primtalet under 100?|97|91|99`,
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
*Med vilket land var Sverige i union 1814 till 1905?|Norge|Danmark|Finland
Vad hette den franske marskalk som blev svensk kung 1818?|Bernadotte|Murat|Ney
Vad kallas händelsen då Kristian II lät avrätta adelsmän och borgare 1520?|Stockholms blodbad|Kalmar blodbad|Stora ofreden
Vilken stad anlades 1621 av Gustav II Adolf?|Göteborg|Karlskrona|Malmö
Vem var statsminister 1946 till 1969?|Tage Erlander|Per Albin Hansson|Olof Palme
Vem talade om folkhemmet i riksdagen 1928?|Per Albin Hansson|Hjalmar Branting|Tage Erlander
*Vart utvandrade flest svenskar under 1800-talet?|USA|Kanada|Tyskland
Vilket år infördes allmän folkskola i Sverige?|1842|1742|1919
Vad heter Sveriges äldsta tidning, grundad 1645?|Post- och Inrikes Tidningar|Aftonbladet|Dagens Nyheter
Vilket år utropades Kalmarunionen?|1397|1297|1523
Vilken ort förknippas med skotten mot demonstranter 1931?|Ådalen|Kiruna|Norberg
Vilket stort slag förlorade Karl XII 1709?|Poltava|Narva|Breitenfeld
Vilket år fick Sverige en ny regeringsform som tog bort kungens makt?|1974|1921|1809|Den började gälla 1975
*Vad heter Sveriges parlament?|Riksdagen|Stortinget|Folketinget
*Vad heter Sveriges valuta?|Krona|Euro|Daler
*Vad heter kronprinsessan Victorias dotter?|Estelle|Leonore|Adrienne
*Vad heter kronprinsessan Victorias man?|Daniel|Chris|Carl Philip
*Vad var ett vikingaskepp oftast gjort av?|Trä|Järn|Plast
*Vad hette vikingarnas främste gud med ett öga?|Oden|Tor|Balder
*Vad hette Odens häst med åtta ben?|Sleipner|Fenrir|Grane
*Vad hette platsen dit stupade vikingar kom enligt sagorna?|Valhall|Midgård|Jotunheim
*Vad kallas stången vi dansar runt på sommaren?|Midsommarstång|Flaggstång|Totempåle
*Vad kallas natten den 30 april när vi tänder eldar?|Valborg|Lucia|Advent
*Vem delar ut Nobelpriset i Stockholm?|Kungen|Statsministern|Ärkebiskopen
*Vilken dag delas Nobelpriset ut?|10 december|6 juni|1 maj
*Hur gammal måste man vara för att rösta i Sverige?|18 år|16 år|21 år
Vad heter tiden 1611 till 1721 då Sverige var en av Europas stormakter?|Stormaktstiden|Frihetstiden|Vasatiden
Vad heter tiden 1718 till 1772 då riksdagen styrde?|Frihetstiden|Gustavianska tiden|Stormaktstiden
Vem var far till Karl XII?|Karl XI|Karl X Gustav|Gustav II Adolf
Vem var far till drottning Kristina?|Gustav II Adolf|Karl IX|Johan III
Vilken av Gustav Vasas söner blev kung först?|Erik XIV|Johan III|Karl IX
Med vad sägs Erik XIV ha blivit förgiftad?|Ärtsoppa|Vin|Äpplen
Vem ledde bondeupproret på 1430-talet?|Engelbrekt|Nils Dacke|Gustav Vasa
Vem ledde upproret i Småland på 1540-talet?|Nils Dacke|Engelbrekt|Sten Sture
Vem grundade Vadstena kloster och helgonförklarades 1391?|Heliga Birgitta|Heliga Katarina|Drottning Margareta
Vilken drottning samlade Norden i Kalmarunionen?|Margareta|Kristina|Filippa
Vem slog danskarna vid Brunkeberg 1471?|Sten Sture den äldre|Engelbrekt|Karl Knutsson Bonde
Vad hette freden 1809 där Sverige förlorade Finland?|Freden i Fredrikshamn|Freden i Roskilde|Freden i Kiel
Vilket år utkämpade Sverige sitt senaste krig, mot Norge?|1814|1864|1905
Vilket år upplöstes unionen med Norge fredligt?|1905|1814|1918
Vilket år grundade Gustav III Svenska Akademien?|1786|1766|1809
Vilket år avskaffades dödsstraffet i fredstid i Sverige?|1921|1865|1973
Vilket år infördes fem veckors semester i Sverige?|1978|1963|1991
Vilket år blev pappaledigheten möjlig genom föräldraförsäkringen?|1974|1962|1989
Vilket år blev aga mot barn förbjuden i Sverige?|1979|1966|1990
Vad heter den svenska diplomat som räddade judar i Budapest 1944?|Raoul Wallenberg|Folke Bernadotte|Harald Edelstam
Vad hette Sveriges ostindiska handelsskepp som sjönk utanför Göteborg 1745?|Götheborg|Vasa|Kronan
*Vad heter Sveriges nationalsång?|Du gamla, du fria|Kungssången|Sverige
Vem styrde Sverige när drottning Kristina var barn?|Axel Oxenstierna|Per Brahe|Magnus Gabriel De la Gardie
Vem sköt Gustav III?|Jacob Johan Anckarström|Axel von Fersen|Adolph Ribbing
Vad fick Sverige i freden i Brömsebro 1645?|Jämtland och Gotland|Skåne och Blekinge|Bohuslän och Dalsland
Vilken fred avslutade stora nordiska kriget med Ryssland 1721?|Nystad|Stolbova|Teusina
Vem blev Sveriges första statsminister 1876?|Louis De Geer|Arvid Posse|Hjalmar Branting
Vem blev Sveriges första socialdemokratiska statsminister?|Hjalmar Branting|Per Albin Hansson|Rickard Sandler
Under vilken kung skedde Sturemorden 1567?|Erik XIV|Johan III|Karl IX
Vilket år fick Sverige enkammarriksdag?|1971|1953|1983
Vilken karibisk ö var svensk 1784 till 1878?|Saint-Barthélemy|Saint Lucia|Curaçao
Vid vilken flod låg kolonin Nya Sverige i Amerika?|Delawarefloden|Hudsonfloden|Potomacfloden
Vilket land besegrade Karl XII vid Narva 1700?|Ryssland|Danmark|Polen
Vem blev Sveriges första kvinnliga statsråd 1947?|Karin Kock|Ulla Lindström|Alva Myrdal
Vilken godsägare blev känd för enskiftet i Skåne?|Rutger Macklean|Jonas Alströmer|Carl Piper
Vilket år avskaffades ståndsriksdagen?|1866|1809|1889`,
flygbolag:`
*Från vilket land kommer Ryanair?|Irland|England|Spanien|Bolaget grundades 1984
*Från vilket land kommer Lufthansa?|Tyskland|Österrike|Schweiz
*Vilket djur finns på Qantas flygplan?|Känguru|Koala|Struts|Qantas är från Australien
*Vilken färg förknippas easyJet med?|Orange|Grön|Lila
*I vilken stad har Emirates sin bas?|Dubai|Doha|Kairo
*I vilken stad har Finnair sin bas?|Helsingfors|Tallinn|Oslo
*Vilken färg har flygplanets svarta låda?|Orange|Svart|Vit|Färgen gör den lättare att hitta
*Vad heter Sveriges största flygplats?|Arlanda|Landvetter|Bromma
*Vilken stad ligger flygplatsen Landvetter vid?|Göteborg|Malmö|Umeå
*Vem bestämmer ombord på flygplanet?|Kaptenen|Flygledaren|Kabinpersonalen
*Vilket instrument finns i Ryanairs märke?|Harpa|Gitarr|Säckpipa
*Vilket smeknamn har Boeing 747?|Jumbojet|Stålfågeln|Silverpilen
*Vilket är världens största passagerarplan?|Airbus A380|Boeing 737|Airbus A320|Det har två hela våningar
*Från vilket land kommer Norwegian?|Norge|Danmark|Sverige
*Vad betyder S i SAS?|Scandinavian|Svenska|Star|Scandinavian Airlines System
*Vad kallas platsen där piloterna sitter?|Cockpit|Kajuta|Kabyss
*Vilket land kommer Icelandair ifrån?|Island|Irland|Grönland
Vilket bolag är äldst av dem som har kvar sitt första namn?|KLM|Qantas|Finnair|KLM grundades 1919
Vad står Q i Qantas för?|Queensland|Queen|Quality|Queensland and Northern Territory Aerial Services
Vilken fågel finns i Lufthansas märke?|Trana|Örn|Svala
Vilken allians gick SAS med i 2024?|Skyteam|Oneworld|Star Alliance|SAS lämnade då Star Alliance
Vilken allians tillhör British Airways?|Oneworld|Skyteam|Star Alliance
Vilken allians tillhör Lufthansa?|Star Alliance|Skyteam|Oneworld|Alliansen bildades 1997
Vilket bolags flygnummer börjar med SK?|SAS|Swiss|Singapore Airlines
Vilket bolags flygnummer börjar med AY?|Finnair|Air France|Alaska Airlines
Vilket bolags flygnummer börjar med FR?|Ryanair|Air France|Finnair
Vilka två bolag flög Concorde i reguljär trafik?|British Airways och Air France|Lufthansa och KLM|Pan Am och Delta
Vilket år gjorde Concorde sin sista flygning?|2003|1995|2010
I vilken stad har Airbus sitt huvudkontor?|Toulouse|Hamburg|Madrid
Från vilket land kommer flygplanstillverkaren Embraer?|Brasilien|Italien|Kanada
Från vilket land kommer Wizz Air?|Ungern|Polen|Rumänien
Från vilket land kommer flygbolaget TAP?|Portugal|Spanien|Tunisien
Från vilket land kommer flygbolaget LOT?|Polen|Lettland|Tjeckien
Från vilket land kommer Iberia?|Spanien|Portugal|Argentina
Från vilket land kommer Garuda?|Indonesien|Indien|Malaysia
Från vilket land kommer Avianca?|Colombia|Argentina|Mexiko
Från vilket land kommer Aegean Airlines?|Grekland|Turkiet|Cypern
Från vilket land kommer flygbolaget ANA?|Japan|Angola|Thailand|All Nippon Airways
I vilken stad har Qatar Airways sin bas?|Doha|Dubai|Muskat
I vilken stad har Etihad sin bas?|Abu Dhabi|Dubai|Riyadh
I vilken stad har Cathay Pacific sin bas?|Hongkong|Singapore|Taipei
I vilken stad har airBaltic sin bas?|Riga|Vilnius|Gdansk
Vilket djur har Qatar Airways som symbol?|Oryx|Falk|Kamel
Vilket bolag tog över efter Alitalia 2021?|ITA Airways|Air Dolomiti|Volare
Vilket klassiskt amerikanskt bolag gick i konkurs 1991?|Pan Am|Delta|United
Vilket svenskt inrikesbolag gick upp i SAS 1993?|Linjeflyg|Transwede|Skyways
Vilket år grundades SAS?|1946|1926|1966
Vem grundade easyJet?|Stelios Haji-Ioannou|Richard Branson|Michael O'Leary|Bolaget började flyga 1995
Vem grundade Virgin Atlantic?|Richard Branson|Freddie Laker|Howard Hughes
Vilket bolag har flest Airbus A380 i världen?|Emirates|Singapore Airlines|Qantas
Vad har Norwegian brukat ha på stjärtfenorna?|Porträtt av kända personer|Nordiska flaggor|Norska fjordar`
};
