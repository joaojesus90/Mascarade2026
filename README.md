# Mascarade

Jogos de festa para a passagem de ano. O tablet é o ecrã central e os telemóveis entram por QR code.

- `content.js`: todas as perguntas, frases e temas. As listas terminadas em 2 são picantes, em 3 sem filtros. Para acrescentar uma, junta uma linha.
- `app.js`: ecrãs e regras dos jogos.
- `masks.js`: as máscaras.
- `fx.js`: fogo de artifício, pó de ouro e anel de fogo.
- `net.js`: ligação entre tablet e telemóveis, cifrada com o código da sala. Usa servidores MQTT públicos e, se as regras de `firestore.rules` estiverem publicadas, também o Firestore.
- `sw.js`: guarda uma cópia para os jogos de tablet abrirem sem internet.
