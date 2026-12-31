# Blixtkoll

Frågespel med 18 teman som går att blanda fritt, bland annat Året 2026. 1 669 frågor med tre svarsalternativ, mot klockan, för 1 till 6 spelare.

Spela: https://kjs-spec.github.io/Meridian/

- `index.html` sidan och utseendet
- `app.js` spelets logik
- `data.js` frågor med bild och flaggor
- `fragor.js` teman och textfrågor, en rad per fråga
- `flags.js` flaggorna
- `img/` fotona, `tema/` bilderna på temaknapparna

Fotona kommer från Wikimedia Commons och är beskurna och förminskade. Fotograf, licens och originalfil för varje bild står i `data.js` och i spelet under "Om bild och musik". Flaggorna bygger på Twemoji (CC BY 4.0).

Varje 100 poäng ger ett guldmynt. Mynten sparas per namn i webbläsaren och lyfter spelaren genom tolv nivåer, från Nybörjare till Odödlig. Rankningen nollställs under Rankning.

## Musik

Låtarna i 90-tals eurodance spelas i YouTubes egen inbäddade spelare. Vid "Vilket år kom låten?" hörs låten direkt. Vid "Vad heter låten?" kommer den efter svaret, eftersom videon visar namnet. Video per låt står i `VIDEO` i `euro.js`.
