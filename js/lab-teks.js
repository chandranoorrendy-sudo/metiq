// Teks tiga Metiq Lab, dipakai js/lab.js (tulisan) dan tools/lab/buat-suara.py (rekaman). Setelah tanda = harus JSON murni.
// Baris bertanda [tulisan, ucapan]: ucapan dipakai untuk rekaman bila berbeda dari tulisan.
window.METIQ_LAB_TEXT = {
"id": {
  "ten": {
    "title": "Rahasia angka 10",
    "guess": "Kotak ini muat 10 telur. Sudah ada 7 telur. Berapa lagi supaya penuh?",
    "try": "Ayo buktikan! Isi 7 telur, lalu tekan Catat.",
    "more": "Bagus! Sekarang coba jumlah telur yang lain.",
    "find": "Lihat catatanmu. Kalau telurnya tambah 1, tempat kosongnya bagaimana?",
    "findNo": "Lihat gambarnya lagi. Satu telur baru mengisi satu tempat kosong.",
    "use": ["Rani punya 8 kelereng. Berapa lagi supaya jadi 10?", "Rani punya delapan kelereng. Berapa lagi supaya jadi sepuluh?"],
    "hint1": "Bayangkan kotak telur tadi. Kelereng Rani mengisi 8 tempat.",
    "hint2": "Mulai dari 8, lalu hitung maju sampai 10.",
    "hint3": "Lihat gambarnya. 8 tempat terisi. Hitung tempat yang kosong.",
    "done": "Kamu menemukannya! Yang terisi dan yang kosong selalu berjumlah 10."
  },
  "kali": {
    "title": "Baris yang diputar",
    "guess": "Kue cokelat disusun 4 baris, tiap baris 3. Kue keju disusun 3 baris, tiap baris 4. Mana yang lebih banyak?",
    "try": "Ayo buktikan! Putar loyang kuenya, lalu lihat jumlahnya.",
    "more": "Bagus! Ubah jumlah baris dan isi tiap baris, lalu putar lagi.",
    "find": "Lihat catatanmu. Kalau dua bilangannya ditukar, jumlah kuenya bagaimana?",
    "findNo": "Lihat catatanmu lagi. Bandingkan jumlah sebelum dan sesudah diputar.",
    "use": ["7 × 6 = 42. Jadi, berapa 6 × 7?", "Tujuh kali enam sama dengan empat puluh dua. Jadi, berapa enam kali tujuh?"],
    "hint1": "Ingat loyang yang diputar. Apa yang berubah, dan apa yang tetap?",
    "hint2": ["6 × 7 adalah 7 × 6 yang diputar.", "Enam kali tujuh adalah tujuh kali enam yang diputar."],
    "hint3": "Lihat gambarnya. Kuenya sama, hanya loyangnya yang diputar.",
    "done": "Kamu menemukannya! Dua bilangan boleh ditukar saat dikalikan. Hasilnya tetap sama."
  },
  "bagi": {
    "title": "Pecahan kembar",
    "guess": ["Adi makan 1/2 cokelat. Budi makan 2/4 cokelat yang sama besar. Siapa yang makan lebih banyak?", "Adi makan satu per dua cokelat. Budi makan dua per empat cokelat yang sama besar. Siapa yang makan lebih banyak?"],
    "try": ["Ayo buktikan! Warnai cokelat bawah sampai sama panjang dengan 1/2, lalu tekan Catat.", "Ayo buktikan! Warnai cokelat bawah sampai sama panjang dengan satu per dua, lalu tekan Catat."],
    "more": "Bagus! Ubah jumlah potongannya, lalu cari pecahan lain yang sama panjang.",
    "find": ["Lihat catatanmu. Bagaimana 1/2 berubah menjadi pecahan kembarnya?", "Lihat catatanmu. Bagaimana satu per dua berubah menjadi pecahan kembarnya?"],
    "findNo": ["Coba cek dengan 2/4. Dari 1 menjadi 2, dan dari 2 menjadi 4. Dikali berapa?", "Coba cek dengan dua per empat. Dari satu menjadi dua, dan dari dua menjadi empat. Dikali berapa?"],
    "use": ["1/3 kembar dengan berapa per 6?", "Satu per tiga kembar dengan berapa per enam?"],
    "hint1": ["Lihat angka bawahnya. Dari 3 menjadi 6, dikali berapa?", "Lihat angka bawahnya. Dari tiga menjadi enam, dikali berapa?"],
    "hint2": "Angka atas harus dikali bilangan yang sama.",
    "hint3": ["Lihat gambarnya. Hitung potongan per 6 yang sama panjang dengan 1/3.", "Lihat gambarnya. Hitung potongan per enam yang sama panjang dengan satu per tiga."],
    "done": "Kamu menemukannya! Kalau atas dan bawah dikali bilangan yang sama, nilai pecahannya tetap."
  },
  "all": {
    "saved": "Tebakanmu sudah disimpan. Yuk, kita coba!",
    "ok": "Tepat sekali!"
  }
},
"en": {
  "ten": {
    "title": "The secret of 10",
    "guess": "This box holds 10 eggs. There are 7 eggs in it. How many more to fill it?",
    "try": "Let's test it! Put in 7 eggs, then tap Record.",
    "more": "Nice! Now try a different number of eggs.",
    "find": "Look at your notes. When you add 1 egg, what happens to the empty spaces?",
    "findNo": "Look at the picture again. One new egg fills one empty space.",
    "use": ["Rani has 8 marbles. How many more to make 10?", "Rani has eight marbles. How many more to make ten?"],
    "hint1": "Think of the egg box. Rani's marbles fill 8 spaces.",
    "hint2": "Start at 8, then count up to 10.",
    "hint3": "Look at the picture. 8 spaces are full. Count the empty ones.",
    "done": "You found it! The full spaces and the empty spaces always make 10."
  },
  "kali": {
    "title": "Turn the tray",
    "guess": "The chocolate cakes are in 4 rows of 3. The cheese cakes are in 3 rows of 4. Which has more?",
    "try": "Let's test it! Turn the tray, then look at the total.",
    "more": "Nice! Change the rows and how many are in each row, then turn it again.",
    "find": "Look at your notes. When you swap the two numbers, what happens to the total?",
    "findNo": "Look at your notes again. Compare the total before and after turning.",
    "use": ["7 × 6 = 42. So what is 6 × 7?", "Seven times six equals forty-two. So what is six times seven?"],
    "hint1": "Remember the turned tray. What changed, and what stayed the same?",
    "hint2": ["6 × 7 is 7 × 6 turned around.", "Six times seven is seven times six turned around."],
    "hint3": "Look at the picture. The cakes are the same. Only the tray turned.",
    "done": "You found it! You can swap two numbers when you multiply. The answer stays the same."
  },
  "bagi": {
    "title": "Twin fractions",
    "guess": ["Adi eats 1/2 of a chocolate bar. Budi eats 2/4 of a bar the same size. Who eats more?", "Adi eats one half of a chocolate bar. Budi eats two fourths of a bar the same size. Who eats more?"],
    "try": ["Let's test it! Color the bottom bar until it is as long as 1/2, then tap Record.", "Let's test it! Color the bottom bar until it is as long as one half, then tap Record."],
    "more": "Nice! Change the number of pieces, then find another fraction that is just as long.",
    "find": ["Look at your notes. How does 1/2 turn into its twin fractions?", "Look at your notes. How does one half turn into its twin fractions?"],
    "findNo": ["Check it with 2/4. From 1 to 2, and from 2 to 4. Times what?", "Check it with two fourths. From one to two, and from two to four. Times what?"],
    "use": ["1/3 is the twin of how many sixths?", "One third is the twin of how many sixths?"],
    "hint1": ["Look at the bottom numbers. From 3 to 6 is times what?", "Look at the bottom numbers. From three to six is times what?"],
    "hint2": "Multiply the top number by the same number.",
    "hint3": ["Look at the picture. Count the sixths that are as long as 1/3.", "Look at the picture. Count the sixths that are as long as one third."],
    "done": "You found it! Multiply the top and bottom by the same number, and the fraction keeps its value."
  },
  "all": {
    "saved": "Your guess is saved. Let's try it out!",
    "ok": "That's right!"
  }
}
};
