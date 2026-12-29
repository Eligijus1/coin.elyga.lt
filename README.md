# coin.elyga.lt

Statinis tinklapis [coin.elyga.lt](https://coin.elyga.lt), talpinamas GitHub Pages. Pristato mokomąją kriptovaliutą „eLyga coin“ iš pranešimo „Blockchain in PHP“; PHP kodas yra [Eligijus1/Blockchain_in_PHP](https://github.com/Eligijus1/Blockchain_in_PHP).

- `index.html`: lietuviškas puslapis, `en/index.html`: angliškas.
- `404.html`: klaidos puslapis.
- `css/style.css`: stiliai.
- `js/elygacoin.js`: SHA-256, kasimas ir blokų tikrinimas (tas pats, ką daro `Pow.php`, `Block.php`, `Blockchain.php`).
- `js/demos.js`: šeši interaktyvūs pavyzdžiai, tekstai abiem kalbomis.
- `js/hero.js`: pradžios animacija ir moneta.
- `.nojekyll`: išjungia Jekyll, failai atiduodami tokie, kokie yra.

Kompiliavimo žingsnio ir išorinių resursų nėra. Diegimas: kiekvienas `push` į šaką `main` atnaujina tinklapį.

Peržiūra kompiuteryje: `python -m http.server 8145` šiame kataloge ir `http://localhost:8145/` (raktų pavyzdžiams reikia `localhost` arba HTTPS).
