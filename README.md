# Mascarade

Jogos de festa para a passagem de ano. O tablet é o ecrã central e os telemóveis entram por QR code.

- `content.js`: todas as perguntas, frases e temas. Para acrescentar uma, junta uma linha.
- `app.js`: ecrãs e regras dos jogos.
- `masks.js`: as máscaras.
- `net.js`: ligação entre tablet e telemóveis, cifrada com o código da sala. Usa servidores MQTT públicos e, se as regras de `firestore.rules` estiverem publicadas, também o Firestore.
- `sw.js`: guarda uma cópia para os jogos de tablet abrirem sem internet.
