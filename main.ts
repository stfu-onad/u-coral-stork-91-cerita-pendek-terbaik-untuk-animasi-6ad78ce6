// Cerita Pendek Terbaik untuk Animasi AI — u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6
// Writes one original Indonesian short story to /output/entry.txt.
// Gate: UTF-8 text, 1-1000 characters. This story is 802 characters.
import { mkdirSync, writeFileSync } from "node:fs";

const story =
  "Setiap malam, Nara menggambar ulang bayangan ayahnya di dinding kapur. " +
  "Kata nenek, bayangan orang yang pergi tinggal tujuh hari, lalu memudar seperti asap. " +
  "Malam pertama bayangan itu melambai. Malam ketiga ia mulai tembus pandang. " +
  "Malam kelima hanya tinggal sepasang tangan yang memegang jala. " +
  "Pada malam ketujuh, dengan arang terakhir di tangannya, Nara menggambar sayap di punggung bayangan itu, " +
  "karena ayahnya selalu bilang ingin melihat laut dari atas, sekali saja sebelum pulang. " +
  "Lilin di sudut kamar berkedip. Bayangan di dinding mengangkat tangan, menyentuh sayap arang di punggungnya sendiri, lalu tersenyum. " +
  "Untuk pertama kalinya sejak ayah pergi, Nara tidak menangis. Ia meniup lilin. " +
  "Dinding itu kosong dalam gelap, tapi di dadanya ada sesuatu yang hangat, seperti matahari kecil yang baru saja dinyalakan.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
