/* Metiq — Contoh sebelum latihan ("Kenalan dulu").
 * Setiap subbab kelas 1–6 punya satu penjelasan singkat dan satu contoh soal yang dikerjakan bersama
 * sebelum anak mulai menjawab. Berkas ini dimuat untuk kedua bahasa.
 *
 * Satu baris: subbab|bibit|penjelasan Indonesia|penjelasan Inggris[|langkah Indonesia|langkah Inggris]
 * Langkah ditulis (dipisah ¶) hanya bila penjelasan bawaan soalnya terlalu singkat; angkanya harus cocok dengan bibitnya.
 * Contoh soalnya dibuat oleh pembuat soal latihan yang sama. "Bibit" membuat acakannya selalu sama, jadi soal
 * contohnya tetap dan bisa diperiksa. Setelah mengubah pembuat soal, jalankan: node tools/contoh/cek.js
 */
(function () {
  const en = window.METIQ_LANG === 'en';
  const DATA = `
A1|141|Membilang artinya menghitung satu per satu. Angka terakhir yang kamu sebut adalah jumlahnya.|Counting means pointing to things one by one. The last number you say is how many there are.
A2|1|Bingkai sepuluh punya 10 kotak. Satu baris berisi 5 kotak.|A ten frame has 10 boxes. One row has 5 boxes.
A3|61|Setiap angka punya nama. Angka 3 dibaca "tiga".|Every number has a name. We read 3 as "three".
A4|67|Hitung kedua kelompok. Yang angkanya lebih besar berarti lebih banyak.|Count both groups. The bigger number means more.
A5|1|Tanda <b>&gt;</b> artinya lebih besar. Tanda <b>&lt;</b> artinya lebih kecil. Bagian yang terbuka selalu menghadap bilangan yang lebih besar.|The sign <b>&gt;</b> means greater than. The sign <b>&lt;</b> means less than. The open side always faces the bigger number.
A6|3|"Ke-1, ke-2, ke-3" menunjukkan urutan. Mulailah menghitung dari bendera.|"1st, 2nd, 3rd" tell the order. Start counting from the flag.
B1|2|Satu bilangan bisa dipecah menjadi dua bagian. Kedua bagian digabung menjadi bilangan yang di atas.|A number can be split into two parts. The two parts join to make the number on top.
B2|2|Kita mencari teman yang membuat jumlahnya 10. Hitung kotak yang masih kosong.|We look for the partner that makes 10. Count the empty boxes.
B3|1|Satu bilangan bisa dibuat dengan banyak cara. Misalnya, 5 adalah 1 dan 4, atau 2 dan 3.|You can make a number in many ways. For example, 5 is 1 and 4, or 2 and 3.
C1|1|Tanda <b>+</b> dibaca "tambah". Artinya digabung.|We read <b>+</b> as "plus". It means put together.
C2|2|Menambah di garis bilangan berarti melompat ke kanan.|Adding on a number line means jumping to the right.
C3|1|Mulai dari bilangan yang lebih besar, lalu hitung maju sebanyak bilangan yang kecil.|Start at the bigger number, then count on by the smaller number.
C4|203|Baca ceritanya. Kalau ada yang datang atau diberi lagi, kita menambah.|Read the story. When more come or more are given, we add.
D1|1|Tanda <b>−</b> dibaca "kurang". Artinya ada yang diambil. Hitung yang tersisa.|We read <b>−</b> as "minus". It means some are taken away. Count what is left.
D2|8|Mengurangi di garis bilangan berarti melompat ke kiri.|Subtracting on a number line means jumping to the left.
D3|14|Mulai dari bilangan yang besar, lalu hitung mundur. Bisa juga pikirkan pasangannya.|Start at the bigger number, then count back. You can also think of its partner.
D4|13|Baca ceritanya. Kalau ada yang pergi, dimakan, atau diberikan, kita mengurangi.|Read the story. When some leave, are eaten, or are given away, we subtract.
D5|1|Tiga bilangan bisa membuat satu keluarga: dua penjumlahan dan dua pengurangan.|Three numbers can make one family: two additions and two subtractions.
E1|4|Bilangan 11 sampai 19 adalah satu sepuluh dan beberapa satuan. <b>Satuan</b> artinya satu-satu.|The numbers 11 to 19 are one ten and some ones. <b>Ones</b> are single things.
E2|7|Bilangan yang disebut lebih akhir saat membilang adalah yang lebih besar.|The number you say later when counting is the bigger one.
E3|1|Lihat dua bilangan yang bersebelahan. Cari berapa bedanya, lalu teruskan.|Look at two numbers next to each other. Find how much they change, then keep going.
F1|3|Dobel artinya bilangan yang sama dijumlahkan dua kali, seperti 4 + 4.|A double is the same number added twice, like 4 + 4.
F2|2|Buat 10 dulu supaya mudah. Ambil sedikit dari bilangan kedua.|Make 10 first to keep it easy. Take a little from the second number.
F3|1|Mulai dari bilangan yang lebih besar, lalu hitung maju.|Start at the bigger number, then count on.
F4|3|Bilangan belasan bisa dipecah menjadi 10 dan sisanya. Kurangi dari 10 dulu.|Split a teen number into 10 and some more. Subtract from the 10 first.
F5|3|Jumlahkan dua bilangan dulu, baru tambahkan bilangan ketiga.|Add two numbers first, then add the third.
F6|216|Batang menggambarkan banyaknya benda. Digabung berarti tambah. Dibandingkan berarti kurang.|The bars show how many. Joining means add. Comparing means subtract.
F7|7|Hitung dulu hasilnya. Lalu cocokkan dengan angka di kanan tanda <b>=</b>.|Work out the answer first. Then check it against the number after the <b>=</b> sign.
F8|6|Tanda tanya menyimpan satu bilangan. Cari bilangan yang membuat kalimatnya benar.|The question mark hides a number. Find the number that makes it true.
G1|1|<b>Satuan</b> artinya satu-satu. <b>Puluhan</b> artinya kumpulan 10. Bilangan dua angka dibuat dari puluhan dan satuan.|<b>Ones</b> are single things. <b>Tens</b> are groups of 10. A two-digit number is made of tens and ones.
G2|1|Letak angka menentukan nilainya. Angka kiri adalah <b>puluhan</b>, angka kanan adalah <b>satuan</b>.|Where a digit sits tells its value. The left digit is <b>tens</b>. The right digit is <b>ones</b>.
G3|1|Bandingkan puluhannya dulu. Kalau sama, bandingkan satuannya.|Compare the tens first. If they are the same, compare the ones.
G4|353|Lompat hitung artinya menambah bilangan yang sama terus-menerus, misalnya 5, 10, 15.|Skip counting means adding the same number again and again, like 5, 10, 15.
G5|3|Di tabel ratusan, ke kanan bertambah 1 dan ke bawah bertambah 10.|On a hundred chart, one step right adds 1 and one step down adds 10.
G6|3|Lihat puluhannya dulu. Kalau puluhannya sama, lihat satuannya.|Look at the tens first. If the tens are the same, look at the ones.
H1|1|50 adalah 5 puluhan. Jadi cukup hitung puluhannya, lalu tulis 0 di belakang.|50 is 5 tens. So just work with the tens, then write 0 at the end.
H2|2|Hitung satuannya saja. Puluhannya tetap.|Work with the ones only. The tens stay the same.|Kurangi satuannya: 5 − 4 = 1. ¶ Puluhannya tetap 8. ¶ 8 puluhan dan 1 satuan = 81.|Subtract the ones: 5 − 4 = 1. ¶ The tens stay 8. ¶ 8 tens and 1 one = 81.
H3|1|Jumlahkan satuan dengan satuan. Lalu jumlahkan puluhan dengan puluhan.|Add ones to ones. Then add tens to tens.|Satuan: 2 + 4 = 6. ¶ Puluhan: 5 + 2 = 7. ¶ 7 puluhan dan 6 satuan = 76.|Ones: 2 + 4 = 6. ¶ Tens: 5 + 2 = 7. ¶ 7 tens and 6 ones = 76.
H4|1|Kalau satuannya menjadi 10 atau lebih, 10 satuan ditukar menjadi 1 puluhan. Itu namanya <b>menyimpan</b>.|When the ones make 10 or more, trade 10 ones for 1 ten. This is called <b>regrouping</b>.|Satuan: 5 + 7 = 12. ¶ 12 = 1 puluhan dan 2 satuan. Tulis 2, simpan 1 puluhan. ¶ Puluhan: 5 + 1 = 6. ¶ 6 puluhan dan 2 satuan = 62.|Ones: 5 + 7 = 12. ¶ 12 = 1 ten and 2 ones. Write 2, carry 1 ten. ¶ Tens: 5 + 1 = 6. ¶ 6 tens and 2 ones = 62.
H5|2|Kurangi satuan dengan satuan. Lalu kurangi puluhan dengan puluhan.|Subtract ones from ones. Then subtract tens from tens.|Satuan: 7 − 4 = 3. ¶ Puluhan: 8 − 5 = 3. ¶ 3 puluhan dan 3 satuan = 33.|Ones: 7 − 4 = 3. ¶ Tens: 8 − 5 = 3. ¶ 3 tens and 3 ones = 33.
H6|365|Tanya dulu: digabung atau diambil? Digabung berarti tambah, diambil berarti kurang.|Ask first: joined or taken away? Joined means add. Taken away means subtract.
I1|17|Kalau setiap kelompok isinya sama, jumlahkan isinya berulang-ulang.|When every group has the same number, add that number again and again.
I2|5|Penjumlahan berulang artinya menambah bilangan yang sama. Satu bilangan untuk setiap kelompok.|Repeated addition means adding the same number. Write one number for each group.
I3|6|Berbagi sama rata artinya setiap anak mendapat sama banyak.|Sharing equally means everyone gets the same number.
J1|1|Bandingkan ujungnya. Yang paling jauh berarti paling panjang.|Compare the ends. The one that reaches farthest is the longest.
J2|1|Kita bisa mengukur panjang dengan klip. Hitung berapa klip dari ujung ke ujung.|We can measure length with paper clips. Count the clips from end to end.
J3|1|Penggaris mengukur dalam <b>sentimeter</b> (cm). Mulai dari 0, lalu baca angka di ujung benda.|A ruler measures in <b>centimeters</b> (cm). Start at 0, then read the number at the end.
J4|4|Pada timbangan, sisi yang turun lebih berat. Sisi yang naik lebih ringan.|On a balance, the side that goes down is heavier. The side that goes up is lighter.
K1|1|Jarum pendek menunjuk jam. Kalau jarum panjang di angka 12, waktunya tepat jam itu.|The short hand shows the hour. When the long hand is on 12, it is exactly that hour.
K2|3|Kalau jarum panjang di angka 6, waktunya lewat setengah jam, yaitu 30 menit.|When the long hand is on 6, it is half past. That is 30 minutes.
K3|6|Hari dan bulan selalu urut. Setelah hari terakhir, kembali ke hari pertama.|Days and months always go in order. After the last day, start again at the first.
L1|3|Setiap uang punya nilai. Nilainya tertulis di uang itu.|Every coin and note has a value. The value is written on it.
L2|35|Mulai dari uang yang nilainya paling besar, lalu tambahkan yang lain.|Start with the money worth the most, then add the rest.
L3|5|Hitung uangnya dulu. Cukup kalau uangnya sama dengan harga atau lebih.|Count the money first. It is enough if it equals the price or is more.
M1|7|Piktogram memakai gambar untuk menunjukkan jumlah. Hitung gambar di barisnya.|A picture graph uses pictures to show how many. Count the pictures in the row.
M2|34|Turus adalah garis untuk mencatat hitungan. Garis kelima dicoretkan, jadi satu ikat berarti 5.|Tally marks are lines that keep count. The fifth line crosses the others, so one bundle is 5.|Satu ikat turus berisi 5. ¶ Masih ada 3 garis lagi. ¶ 5 + 3 = 8.|One bundle of tally marks is 5. ¶ There are 3 more lines. ¶ 5 + 3 = 8.
M3|3|"Berapa lebih banyak" artinya mencari bedanya. Kurangi yang besar dengan yang kecil.|"How many more" means find the difference. Subtract the smaller number from the bigger one.
N1|3|Bangun datar dikenali dari sisinya. Segitiga punya 3 sisi, persegi punya 4 sisi, lingkaran tidak punya sisi lurus.|We know a shape by its sides. A triangle has 3 sides, a square has 4 sides, and a circle has no straight sides.
N2|5|<b>Sisi</b> adalah garis lurus di pinggir. <b>Sudut</b> adalah pojok tempat dua sisi bertemu.|A <b>side</b> is a straight line on the edge. A <b>corner</b> is where two sides meet.
N3|15|Bangun ruang bisa dipegang. Bola itu bulat, kubus seperti dadu, balok seperti kotak sepatu, tabung seperti kaleng.|You can hold a solid shape. A sphere is like a ball, a cube is like a toy block, a box shape is like a shoe box, and a cylinder is like a can.
N4|70|Pola adalah urutan yang berulang. Cari bagian yang berulang, lalu teruskan.|A pattern repeats. Find the part that repeats, then keep it going.
O1|3|<b>Setengah</b> artinya 1 dari 2 bagian yang sama besar. <b>Seperempat</b> artinya 1 dari 4 bagian yang sama besar.|<b>One half</b> is 1 of 2 equal parts. <b>One quarter</b> is 1 of 4 equal parts.
O2|3|Sama besar artinya semua bagian ukurannya sama. Tidak ada yang lebih besar.|Equal parts are all the same size. No part is bigger.
2A1|3|<b>Satuan</b> artinya satu-satu. <b>Puluhan</b> artinya kumpulan 10. <b>Ratusan</b> artinya kumpulan 100.|<b>Ones</b> are single things. <b>Tens</b> are groups of 10. <b>Hundreds</b> are groups of 100.|Hitung ratusannya: ada 3, jadi 300. ¶ Hitung puluhannya: ada 4, jadi 40. ¶ Hitung satuannya: ada 4, jadi 4. ¶ Gabungkan: 300 + 40 + 4 = 344.|Count the hundreds: there are 3, so 300. ¶ Count the tens: there are 4, so 40. ¶ Count the ones: there are 4, so 4. ¶ Put them together: 300 + 40 + 4 = 344.
2A2|3|Letak angka menentukan nilainya. Dari kanan: <b>satuan</b>, <b>puluhan</b>, <b>ratusan</b>.|Where a digit sits tells its value. From the right: <b>ones</b>, <b>tens</b>, <b>hundreds</b>.
2A3|3|Bentuk panjang memecah bilangan menurut nilainya: ratusan + puluhan + satuan.|Expanded form breaks a number into its values: hundreds + tens + ones.
2A4|30|Baca ratusannya dulu, lalu puluhan dan satuannya. 325 dibaca "tiga ratus dua puluh lima".|Read the hundreds first, then the tens and ones. We read 325 as "three hundred twenty-five".
2A5|1|Bandingkan ratusannya dulu. Kalau sama, lihat puluhannya, lalu satuannya.|Compare the hundreds first. If they are the same, look at the tens, then the ones.
2A6|1|Mengurutkan artinya menyusun dari kecil ke besar, atau dari besar ke kecil. Lihat ratusannya dulu.|Ordering means lining up from smallest to biggest, or biggest to smallest. Look at the hundreds first.
2A7|520|Lompat hitung artinya menambah atau mengurangi bilangan yang sama terus-menerus.|Skip counting means adding or subtracting the same number again and again.
2A8|3|Bilangan <b>genap</b> bisa dibagi berpasangan tanpa sisa. Bilangan <b>ganjil</b> selalu sisa satu.|<b>Even</b> numbers make pairs with none left over. <b>Odd</b> numbers always have one left over.
2A9|3|Cari dulu berapa nilai satu langkah di garis bilangan. Lalu hitung sampai ke panah.|First find how much one step on the number line is worth. Then count to the arrow.
2B1|1|Penjumlahan bisa membantu pengurangan. Untuk 12 − 5, pikirkan: 5 tambah berapa menjadi 12?|Addition can help you subtract. For 12 − 5, think: 5 plus what makes 12?|Pikirkan penjumlahan: 6 + ? = 14. ¶ 6 + 8 = 14. ¶ Jadi 14 − 6 = 8.|Think of addition: 6 + ? = 14. ¶ 6 + 8 = 14. ¶ So 14 − 6 = 8.
2B2|19|Tanda <b>=</b> seperti timbangan. Nilai di kiri dan di kanan harus sama.|The <b>=</b> sign is like a balance. Both sides must have the same value.
2B3|5|Setiap angka yang masuk diubah dengan aturan yang sama. Cari aturannya dulu.|Every number that goes in is changed by the same rule. Find the rule first.
2B4|164|Pilih dulu dua bilangan yang mudah, misalnya yang membuat 10. Lalu tambahkan sisanya.|Pick two easy numbers first, like two that make 10. Then add the rest.
2C1|1|Mulai dari satuan. Kalau hasilnya 10 atau lebih, simpan 1 puluhan ke kolom puluhan.|Start with the ones. If they make 10 or more, carry 1 ten to the tens column.|Satuan: 5 + 7 = 12. Tulis 2, simpan 1 puluhan. ¶ Puluhan: 2 + 4 + 1 = 7. ¶ 7 puluhan dan 2 satuan = 72.|Ones: 5 + 7 = 12. Write 2, carry 1 ten. ¶ Tens: 2 + 4 + 1 = 7. ¶ 7 tens and 2 ones = 72.
2C2|2|Mengurai artinya memecah bilangan. Pecah menjadi puluhan dan satuan, lalu tambahkan satu per satu.|You can break a number apart. Split it into tens and ones, then add each part.
2C3|7|Bilangan yang dekat dengan puluhan bisa dibulatkan dulu. Setelah itu, perbaiki hasilnya.|When a number is close to a ten, use the ten first. Then fix the answer.
2C4|49|Jumlahkan semua satuannya dulu, lalu semua puluhannya.|Add all the ones first, then all the tens.|Jumlahkan satuannya: 6 + 1 + 2 = 9. ¶ Jumlahkan puluhannya: 3 + 1 + 2 = 6. ¶ 6 puluhan dan 9 satuan = 69.|Add the ones: 6 + 1 + 2 = 9. ¶ Add the tens: 3 + 1 + 2 = 6. ¶ 6 tens and 9 ones = 69.
2C5|2|Kalau puluhannya berjumlah 10 atau lebih, 10 puluhan menjadi 1 ratusan.|When the tens make 10 or more, 10 tens become 1 hundred.|Satuan: 2 + 9 = 11. Tulis 1, simpan 1 puluhan. ¶ Puluhan: 9 + 5 + 1 = 15 puluhan. ¶ 15 puluhan = 1 ratusan dan 5 puluhan. Jadi 151.|Ones: 2 + 9 = 11. Write 1, carry 1 ten. ¶ Tens: 9 + 5 + 1 = 15 tens. ¶ 15 tens = 1 hundred and 5 tens. So 151.
2D1|1|Kalau satuan di atas tidak cukup, tukar 1 puluhan menjadi 10 satuan. Itu namanya <b>meminjam</b>.|If there are not enough ones on top, trade 1 ten for 10 ones. This is called <b>borrowing</b>.|4 lebih kecil dari 6, jadi pinjam 1 puluhan. ¶ Satuan: 14 − 6 = 8. ¶ Puluhan: 6 dipinjam 1, tinggal 5. ¶ 5 puluhan dan 8 satuan = 58.|4 is smaller than 6, so borrow 1 ten. ¶ Ones: 14 − 6 = 8. ¶ Tens: 6 gave away 1, so 5 are left. ¶ 5 tens and 8 ones = 58.
2D2|5|Mulai dari satuan. Kalau tidak cukup, pinjam 1 puluhan dulu.|Start with the ones. If there are not enough, borrow 1 ten first.
2D3|7|Mengurangi bisa dengan hitung maju: mulai dari bilangan kecil sampai ke bilangan besar.|You can subtract by counting up: start at the smaller number and go to the bigger one.
2D4|3|Penjumlahan dan pengurangan saling berkebalikan. Kalau 3 + 4 = 7, maka 7 − 4 = 3.|Addition and subtraction undo each other. If 3 + 4 = 7, then 7 − 4 = 3.
2E1|1|Menambah 10 hanya mengubah puluhan. Menambah 100 hanya mengubah ratusan. Hati-hati kalau angkanya 9 atau 0.|Adding 10 changes the tens. Adding 100 changes the hundreds. Be careful when the digit is 9 or 0.
2E2|5|Lihat bilangan yang ditambah atau dikurangi: puluhan atau ratusan? Ubah tempat itu saja.|Look at the number you add or take away: is it tens or hundreds? Change only that place.
2E3|1|Jumlahkan per kolom dari kanan. Kalau satu kolom 10 atau lebih, simpan 1 ke kolom di kirinya.|Add each column from the right. If a column makes 10 or more, carry 1 to the next column on the left.|Satuan: 9 + 4 = 13. Tulis 3, simpan 1. ¶ Puluhan: 7 + 9 + 1 = 17. Tulis 7, simpan 1. ¶ Ratusan: 4 + 2 + 1 = 7. ¶ Jadi 479 + 294 = 773.|Ones: 9 + 4 = 13. Write 3, carry 1. ¶ Tens: 7 + 9 + 1 = 17. Write 7, carry 1. ¶ Hundreds: 4 + 2 + 1 = 7. ¶ So 479 + 294 = 773.
2E4|5|Kurangi per kolom dari kanan. Kalau tidak cukup, pinjam 1 dari kolom di kirinya.|Subtract each column from the right. If there is not enough, borrow 1 from the column on the left.|Satuan: 3 tidak cukup dikurangi 8. Pinjam 1 puluhan: 13 − 8 = 5. ¶ Puluhan: 4 tidak cukup dikurangi 6. Pinjam 1 ratusan: 14 − 6 = 8. ¶ Ratusan: 3 − 3 = 0. ¶ Jadi 453 − 368 = 85.|Ones: 3 is not enough to take away 8. Borrow 1 ten: 13 − 8 = 5. ¶ Tens: 4 is not enough to take away 6. Borrow 1 hundred: 14 − 6 = 8. ¶ Hundreds: 3 − 3 = 0. ¶ So 453 − 368 = 85.
2E5|45|Angka 0 tidak bisa dipinjam. Pinjamlah dari ratusan: 1 ratusan menjadi 10 puluhan.|You cannot borrow from 0. Borrow from the hundreds: 1 hundred becomes 10 tens.|Puluhannya 0, jadi pinjam 1 ratusan. Sekarang ada 1 ratusan dan 10 puluhan. ¶ Pinjam 1 puluhan untuk satuan: 14 − 9 = 5. ¶ Puluhan tinggal 9: 9 − 8 = 1. Ratusan: 1 − 1 = 0. ¶ Jadi 204 − 189 = 15.|The tens digit is 0, so borrow 1 hundred. Now there is 1 hundred and 10 tens. ¶ Borrow 1 ten for the ones: 14 − 9 = 5. ¶ 9 tens are left: 9 − 8 = 1. Hundreds: 1 − 1 = 0. ¶ So 204 − 189 = 15.
2F1|71|Gambarkan ceritanya dengan batang. Kalau mencari seluruhnya, tambah. Kalau mencari satu bagian, kurang.|Draw the story with bars. To find the whole, add. To find one part, subtract.
2F2|18|Ada dua kejadian dalam ceritanya. Hitung yang pertama dulu, lalu pakai hasilnya untuk yang kedua.|Two things happen in the story. Work out the first, then use the answer for the second.
2F3|86|Membandingkan artinya melihat bedanya. Gambarkan dua batang, lalu lihat selisihnya.|Comparing means looking at the difference. Draw two bars and see the gap.
2G1|92|Benda yang disusun dalam baris bisa dihitung cepat: banyak baris × isi setiap baris.|You can count things in rows quickly: number of rows × number in each row.
2G2|3|Tanda <b>×</b> dibaca "kali". 3 × 5 artinya ada tiga kali angka 5: 5 + 5 + 5.|We read <b>×</b> as "times". 3 × 5 means three 5s: 5 + 5 + 5.
2G3|56|Perkalian bisa dijawab dengan lompat hitung. Untuk kali 5: 5, 10, 15, dan seterusnya.|You can multiply by skip counting. For times 5: 5, 10, 15, and so on.
2G4|30|Lompat hitung 3-an atau 4-an. Hitung berapa kali kamu melompat.|Skip count by 3s or 4s. Keep track of how many jumps you make.
2G5|62|Cari dua hal: ada berapa kelompok, dan berapa isi setiap kelompok. Lalu kalikan.|Find two things: how many groups, and how many in each group. Then multiply.
2H1|6|Tanda <b>÷</b> dibaca "bagi". Artinya dibagi sama banyak.|We read <b>÷</b> as "divided by". It means share equally.
2H2|52|Membagi juga berarti membuat kelompok yang isinya sama. Hitung ada berapa kelompok.|Dividing also means making groups of the same size. Count how many groups there are.|Buat kelompok berisi 3 apel. ¶ Hitung lompat 3: 3, 6. Itu 2 lompatan. ¶ Jadi 6 ÷ 3 = 2 kantong.|Make groups of 3 apples. ¶ Skip count by 3: 3, 6. That is 2 jumps. ¶ So 6 ÷ 3 = 2 bags.
2H3|12|Pembagian adalah kebalikan perkalian. Untuk 12 ÷ 3, pikirkan: 3 kali berapa menjadi 12?|Division is the opposite of multiplication. For 12 ÷ 3, think: 3 times what makes 12?
2H4|3|Tiga bilangan bisa membuat satu keluarga: dua perkalian dan dua pembagian.|Three numbers can make one family: two multiplications and two divisions.
2I1|5|Pecahan menunjukkan bagian dari satu benda utuh. 1/4 artinya 1 dari 4 bagian yang sama besar.|A fraction shows part of a whole. 1/4 means 1 of 4 equal parts.
2I2|5|Angka bawah (<b>penyebut</b>) adalah banyak semua bagian. Angka atas (<b>pembilang</b>) adalah bagian yang diwarnai.|The bottom number (<b>denominator</b>) is how many parts in all. The top number (<b>numerator</b>) is how many are shaded.
2I3|1|Semakin banyak potongannya, semakin kecil setiap potong. Jadi 1/8 lebih kecil dari 1/2.|The more pieces you cut, the smaller each piece is. So 1/8 is smaller than 1/2.
2I4|14|Satu utuh artinya semua bagian terisi. Hitung bagian yang belum diwarnai.|One whole means every part is filled. Count the parts that are not shaded yet.
2J1|1|Panjang benda adalah jarak dari ujung ke ujung. Kalau tidak mulai dari 0, kurangi angka akhir dengan angka awal.|Length is the distance from end to end. If it does not start at 0, subtract the start from the end.
2J2|15|<b>Sentimeter</b> (cm) untuk benda pendek, kira-kira selebar jarimu. <b>Meter</b> (m) untuk benda panjang, kira-kira satu langkah besar.|Use <b>centimeters</b> (cm) for short things, about as wide as your finger. Use <b>meters</b> (m) for long things, about one big step.
2J3|5|"Lebih panjang berapa" artinya mencari selisih. Kurangi yang panjang dengan yang pendek.|"How much longer" means find the difference. Subtract the shorter from the longer.
2J4|1|Disambung berarti tambah. Dipotong berarti kurang.|Joined means add. Cut off means subtract.
2K1|1|<b>Gram</b> (g) untuk benda ringan, seperti penjepit kertas. <b>Kilogram</b> (kg) untuk benda berat, seperti sekantong beras.|Use <b>grams</b> (g) for light things, like a paper clip. Use <b>kilograms</b> (kg) for heavy things, like a bag of rice.
2K2|24|Kalau timbangan seimbang, kedua sisi sama berat. Jumlahkan semua anak timbangannya.|When a balance is level, both sides weigh the same. Add up all the weights.
2K3|1|<b>Liter</b> dipakai untuk mengukur banyaknya air. Satu botol air besar kira-kira 1 liter.|<b>Liters</b> measure how much liquid there is. One big water bottle holds about 1 liter.
2L1|3|Setiap angka pada jam bernilai 5 menit untuk jarum panjang. Angka 1 berarti 5 menit, angka 2 berarti 10 menit.|For the long hand, each number on the clock is worth 5 minutes. The 1 means 5 minutes, the 2 means 10 minutes.
2L2|8|Satu hari punya 24 jam. Setelah pukul 12 siang, hitungannya lanjut ke 13, 14, 15.|A day has 24 hours. After 12 noon, the count goes on: 13, 14, 15.
2L3|1|Waktu punya satuan: 1 jam = 60 menit, 1 hari = 24 jam, 1 minggu = 7 hari, 1 tahun = 12 bulan.|Time has units: 1 hour = 60 minutes, 1 day = 24 hours, 1 week = 7 days, 1 year = 12 months.
2L4|45|Untuk mencari lama waktu, hitung maju dari jam mulai sampai jam selesai.|To find how long something takes, count on from the start time to the end time.
2L5|34|Sebulan punya 30 atau 31 hari. Hanya Februari yang punya 28 atau 29 hari.|A month has 30 or 31 days. Only February has 28 or 29 days.
2M1|26|Mulai dari uang yang paling besar, lalu tambahkan satu per satu.|Start with the biggest money, then add the rest one by one.
2M2|97|Kembalian adalah uang yang kamu terima lagi. Kurangi uang yang dibayar dengan harganya.|Change is the money you get back. Subtract the price from the money you pay.
2M3|10|Total artinya semuanya digabung. Jumlahkan harganya.|Total means everything together. Add the prices.
2M4|442|Kekurangan adalah uang yang masih kamu butuhkan. Kurangi harga dengan uang yang kamu punya.|This is the money you still need. Subtract the money you have from the price.
2N1|16|Satu gambar bisa mewakili lebih dari satu anak. Baca keterangannya, lalu kalikan.|One picture can stand for more than one child. Read the key, then multiply.
2N2|643|Semakin tinggi batangnya, semakin banyak jumlahnya. Baca angka di sebelah kiri.|The taller the bar, the bigger the number. Read the number on the left.
2N3|187|Baca dulu angka setiap batang. Digabung berarti tambah, dibandingkan berarti kurang.|Read the number for each bar first. Together means add. Compare means subtract.
2O1|6|Nama bangun mengikuti banyak sisinya: 3 sisi segitiga, 4 sisi segi empat, 5 sisi segi lima.|Shapes are named by their sides: 3 sides is a triangle, 4 sides is a quadrilateral, 5 sides is a pentagon.
2O2|1|<b>Sisi</b> adalah garis lurusnya. <b>Titik sudut</b> adalah pojoknya. Banyaknya selalu sama.|<b>Sides</b> are the straight lines. <b>Vertices</b> are the corners. There are always the same number of each.
2O3|12|<b>Sisi</b> adalah permukaannya, <b>rusuk</b> adalah garis pinggirnya, dan <b>titik sudut</b> adalah pojoknya.|<b>Faces</b> are the flat parts, <b>edges</b> are the lines where faces meet, and <b>vertices</b> are the corners.
2O4|6|<b>Luas</b> adalah banyaknya petak yang menutupi bangun. Kalikan banyak baris dengan isi setiap baris.|<b>Area</b> is how many squares cover the shape. Multiply the number of rows by the number in each row.
2O5|52|<b>Keliling</b> adalah jarak kalau kamu berjalan mengitari pinggirnya. Jumlahkan semua sisinya.|<b>Perimeter</b> is the distance all the way around the edge. Add all the sides.
2O6|447|Cari aturannya dari dua bilangan yang bersebelahan: bertambah atau berkurang berapa?|Find the rule from two numbers next to each other: how much do they go up or down?
2P1|2|Membulatkan artinya memilih puluhan yang paling dekat. Satuan 5 atau lebih naik, kurang dari 5 turun.|Rounding means choosing the nearest ten. Ones of 5 or more go up. Less than 5 go down.
2P2|1|Pilih ratusan yang paling dekat. Lihat puluhannya: 5 atau lebih naik, kurang dari 5 turun.|Choose the nearest hundred. Look at the tens: 5 or more go up, less than 5 go down.
2P3|3|Memperkirakan artinya mencari jawaban yang kira-kira. Bulatkan dulu, baru jumlahkan.|Estimating means finding an answer that is about right. Round first, then add.
3A1|3|Letak angka menentukan nilainya. Dari kanan: <b>satuan</b>, <b>puluhan</b>, <b>ratusan</b>, <b>ribuan</b>.|Where a digit sits tells its value. From the right: <b>ones</b>, <b>tens</b>, <b>hundreds</b>, <b>thousands</b>.
3A2|2|Bentuk panjang memecah bilangan menurut nilai setiap angkanya: ribuan + ratusan + puluhan + satuan.|Expanded form breaks a number into the value of each digit: thousands + hundreds + tens + ones.
3A3|1|Bandingkan dari kiri: ribuannya dulu. Kalau sama, lanjut ke ratusan, puluhan, lalu satuan.|Compare from the left: thousands first. If they are the same, go on to hundreds, tens, then ones.
3A4|15|Tempat paling kiri nilainya paling besar. Taruh angka terbesar di sana untuk membuat bilangan terbesar.|The place on the far left is worth the most. Put the biggest digit there to make the biggest number.
3B1|52|Membulatkan artinya memilih bilangan mudah yang dekat. Lihat angka tepat di kanannya: 5 atau lebih naik, kurang dari 5 turun.|Rounding means choosing a close, easy number. Look at the digit just to the right: 5 or more goes up, less than 5 goes down.
3B2|3|Memperkirakan artinya mencari jawaban yang kira-kira. Bulatkan kedua bilangan ke ratusan, lalu jumlahkan.|Estimating means finding an answer that is about right. Round both numbers to the nearest hundred, then add.
3B3|1|Bulatkan kedua bilangan ke ratusan terdekat dulu, lalu kurangi.|Round both numbers to the nearest hundred first, then subtract.
3C1|4|Jumlahkan per kolom dari kanan. Kalau satu kolom 10 atau lebih, simpan 1 ke kolom di kirinya.|Add each column from the right. If a column makes 10 or more, carry 1 to the next column on the left.|Satuan: 9 + 6 = 15. Tulis 5, simpan 1. ¶ Puluhan: 4 + 4 + 1 = 9. ¶ Ratusan: 7 + 1 = 8. ¶ Jadi 749 + 146 = 895.|Ones: 9 + 6 = 15. Write 5, carry 1. ¶ Tens: 4 + 4 + 1 = 9. ¶ Hundreds: 7 + 1 = 8. ¶ So 749 + 146 = 895.
3C2|4|Caranya sama seperti tiga angka, hanya bertambah satu kolom: ribuan.|It works like three-digit adding, with one more column: thousands.|Satuan: 4 + 9 = 13. Tulis 3, simpan 1. ¶ Puluhan: 8 + 2 + 1 = 11. Tulis 1, simpan 1. ¶ Ratusan: 7 + 3 + 1 = 11. Tulis 1, simpan 1. ¶ Ribuan: 7 + 1 + 1 = 9. Jadi 9.113.|Ones: 4 + 9 = 13. Write 3, carry 1. ¶ Tens: 8 + 2 + 1 = 11. Write 1, carry 1. ¶ Hundreds: 7 + 3 + 1 = 11. Write 1, carry 1. ¶ Thousands: 7 + 1 + 1 = 9. So 9,113.
3C3|5|Kurangi per kolom dari kanan. Kalau angka atas tidak cukup, pinjam 1 dari kolom di kirinya.|Subtract each column from the right. If the top digit is too small, borrow 1 from the column on the left.|Satuan: pinjam 1 puluhan, 13 − 7 = 6. ¶ Puluhan tinggal 2: pinjam 1 ratusan, 12 − 4 = 8. ¶ Ratusan tinggal 4: pinjam 1 ribuan, 14 − 9 = 5. ¶ Ribuan: 3 − 3 = 0. Jadi 586.|Ones: borrow 1 ten, 13 − 7 = 6. ¶ 2 tens are left: borrow 1 hundred, 12 − 4 = 8. ¶ 4 hundreds are left: borrow 1 thousand, 14 − 9 = 5. ¶ Thousands: 3 − 3 = 0. So 586.
3C4|151|Tanya dulu: mencari semuanya atau sisanya? Semuanya berarti tambah, sisa atau kurangnya berarti kurang.|Ask first: are you finding the total or what is left? Total means add. What is left or still needed means subtract.
3D1|21|Tanda × berarti kelompok yang sama banyak. Tulis banyak kelompoknya dulu, lalu isinya.|The × sign means equal groups. Write the number of groups first, then how many in each.
3D2|1|Perkalian punya aturan yang membantu: urutannya boleh ditukar, dikali 1 tetap, dan dikali 0 menjadi 0.|Multiplication has helpful rules: you can swap the order, times 1 stays the same, and times 0 makes 0.|Urutan perkalian boleh ditukar. ¶ 8 × 5 = 40 dan 5 × 8 = 40. ¶ Jadi 8 × 5 = 5 × 8.|You can swap the order when you multiply. ¶ 8 × 5 = 40 and 5 × 8 = 40. ¶ So 8 × 5 = 5 × 8.
3D3|3|Perkalian yang sulit bisa dipecah menjadi dua perkalian mudah. Lalu jumlahkan hasilnya.|Split a hard multiplication into two easy ones. Then add the answers.
3E1|2|Pakai perkalian 5 yang sudah kamu hafal, lalu tambahkan sisanya.|Use the times 5 facts you already know, then add the rest.|Pecah 6 menjadi 5 dan 1. ¶ 5 × 7 = 35 dan 1 × 7 = 7. ¶ 35 + 7 = 42.|Split 6 into 5 and 1. ¶ 5 × 7 = 35 and 1 × 7 = 7. ¶ 35 + 7 = 42.
3E2|1|Kali 9 itu dekat dengan kali 10. Hitung kali 10 dulu, lalu kurangi satu kelompok.|Times 9 is close to times 10. Do times 10 first, then take away one group.
3E3|1|Pilih cara yang paling mudah: lompat hitung, tukar urutannya, atau pecah menjadi dua.|Choose the easiest way: skip count, swap the order, or split it in two.
3E4|20|<b>Faktor</b> adalah bilangan yang dikalikan. Untuk mencari yang hilang, bagi hasilnya dengan faktor yang ada.|A <b>factor</b> is a number you multiply. To find the missing one, divide the answer by the factor you have.
3F1|6|Membagi artinya membuat kelompok yang sama banyak, atau berbagi sama rata.|Dividing means making equal groups or sharing equally.
3F2|16|Pakai perkalian untuk membagi. Cari bilangan yang kalau dikali menghasilkan angka itu.|Use multiplication to divide. Find the number that multiplies to give it.
3F3|3|<b>Sisa</b> adalah yang tidak cukup untuk satu kelompok lagi. Sisa selalu lebih kecil dari pembaginya.|The <b>remainder</b> is what is left when you cannot make another group. It is always smaller than the number you divide by.
3F4|2|Setelah membagi, pikirkan sisanya. Kadang sisanya butuh satu tempat lagi, kadang tidak dihitung.|After dividing, think about the remainder. Sometimes it needs one more place, and sometimes it does not count.
3G1|45|Pecah bilangan besar menjadi puluhan dan satuan. Kalikan satu per satu, lalu jumlahkan.|Split the big number into tens and ones. Multiply each part, then add.
3G2|62|Kalikan satuan, puluhan, lalu ratusan. Kalau hasilnya 10 atau lebih, simpan ke kolom berikutnya.|Multiply the ones, tens, then hundreds. If you get 10 or more, carry to the next column.|Satuan: 9 × 2 = 18. Tulis 8, simpan 1. ¶ Puluhan: 6 × 2 = 12, tambah 1 menjadi 13. Tulis 3, simpan 1. ¶ Ratusan: 2 × 2 = 4, tambah 1 menjadi 5. ¶ Jadi 269 × 2 = 538.|Ones: 9 × 2 = 18. Write 8, carry 1. ¶ Tens: 6 × 2 = 12, plus 1 makes 13. Write 3, carry 1. ¶ Hundreds: 2 × 2 = 4, plus 1 makes 5. ¶ So 269 × 2 = 538.
3G3|1|Pembagian bersusun mulai dari kiri: bagi puluhannya dulu, lalu satuannya.|Long division starts from the left: divide the tens first, then the ones.
3G4|17|Kalikan angka depannya dulu. Lalu tulis nol sebanyak nol pada bilangannya.|Multiply the front digits first. Then write as many zeros as the number has.
3H1|1|Ada dua langkah. Hitung yang bisa dihitung dulu, lalu pakai hasilnya untuk langkah berikutnya.|There are two steps. Work out what you can first, then use it for the next step.
3H2|2|Perkalian dan pembagian saling berkebalikan. Pakai yang satu untuk mencari bilangan yang hilang.|Multiplication and division undo each other. Use one to find the missing number.
3H3|584|"5 kali lebih banyak" artinya 5 batang yang sama panjang. Gambarkan batangnya, lalu kalikan.|"5 times as many" means 5 bars of the same length. Draw the bars, then multiply.
3I1|16|Angka bawah (<b>penyebut</b>) adalah banyak semuanya. Angka atas (<b>pembilang</b>) adalah banyak yang dicari.|The bottom number (<b>denominator</b>) is how many in all. The top number (<b>numerator</b>) is how many you want.
3I2|16|Jarak dari 0 ke 1 dibagi sama besar. Hitung bagiannya, lalu hitung langkah dari 0.|The space from 0 to 1 is cut into equal parts. Count the parts, then count the steps from 0.
3I3|5|Pecahan senilai angkanya beda, tetapi besarnya sama. 1/2 sama besar dengan 2/4.|Equivalent fractions have different numbers but the same size. 1/2 is the same size as 2/4.
3I4|3|Kalau semua bagian terisi, jadilah 1 utuh. 3/3 = 1, dan 6/3 = 2.|When every part is filled, it makes 1 whole. 3/3 = 1, and 6/3 = 2.
3J1|1|Penyebut sama berarti potongannya sama besar. Jadi cukup bandingkan pembilangnya.|The same denominator means pieces of the same size. So just compare the numerators.
3J2|1|Pembilang sama berarti banyak potongannya sama. Penyebut yang lebih besar berarti potongannya lebih kecil.|The same numerator means the same number of pieces. A bigger denominator means smaller pieces.
3J3|13|Lihat apa yang sama. Kalau penyebutnya sama, urutkan pembilangnya. Kalau pembilangnya sama, penyebut besar berarti pecahan kecil.|See what is the same. With the same denominator, order the numerators. With the same numerator, a bigger denominator means a smaller fraction.
3J4|1|Kalau penyebutnya sama, hitung pembilangnya saja. Penyebutnya tidak berubah.|When the denominators are the same, work with the numerators only. The denominator does not change.
3K1|6|<b>Luas</b> adalah banyaknya petak yang menutupi bangun.|<b>Area</b> is how many squares cover the shape.
3K2|21|Luas persegi panjang = panjang × lebar. Satuannya <b>cm²</b>, yaitu petak berukuran 1 cm.|Area of a rectangle = length × width. The unit is <b>cm²</b>, which means squares that are 1 cm wide.
3K3|1|<b>Keliling</b> adalah panjang seluruh pinggir bangun. Jumlahkan semua sisinya.|<b>Perimeter</b> is the length all the way around a shape. Add all the sides.
3K4|3|Mulai dari kelilingnya, lalu hitung mundur. Persegi punya 4 sisi yang sama panjang.|Start with the perimeter and work backward. A square has 4 equal sides.
3L1|2|Kenali segi empat dari sisi dan sudutnya. <b>Sejajar</b> artinya dua garis yang tidak pernah bertemu.|Know a four-sided shape by its sides and corners. <b>Parallel</b> means two lines that never meet.
3L2|3|<b>Sudut siku-siku</b> besarnya seperti pojok kertas. Bandingkan sudut lain dengan pojok kertas.|A <b>right angle</b> looks like the corner of a sheet of paper. Compare other angles with that corner.
3L3|3|Garis <b>sejajar</b> tidak pernah bertemu, seperti rel kereta. Garis <b>tegak lurus</b> berpotongan membentuk sudut siku-siku.|<b>Parallel</b> lines never meet, like train tracks. <b>Perpendicular</b> lines cross and make right angles.
3M1|12|Setiap garis kecil pada jam berarti 1 menit. Setiap angka berarti 5 menit.|Each small mark on the clock is 1 minute. Each number is 5 minutes.
3M2|296|Hitung maju dari jam mulai. Hitung jam penuhnya dulu, lalu menitnya.|Count on from the start time. Count the full hours first, then the minutes.
3M3|232|1 jam = 60 menit, dan 1 menit = 60 detik.|1 hour = 60 minutes, and 1 minute = 60 seconds.
3N1|17|Mengubah satuan tidak mengubah besarnya. Ingat: 1 cm = 10 mm, 1 m = 100 cm, 1 km = 1.000 m, 1 kg = 1.000 g, 1 L = 1.000 mL.|Changing the unit does not change the size. Remember: 1 cm = 10 mm, 1 m = 100 cm, 1 km = 1,000 m, 1 kg = 1,000 g, 1 L = 1,000 mL.
3N2|2|Benda kecil memakai satuan kecil, benda besar memakai satuan besar.|Small things use small units. Big things use big units.
3N3|14|Samakan satuannya dulu, baru hitung.|Make the units the same first, then work it out.
3O1|7|Lihat dulu berapa nilai satu garis di diagram. Lalu baca ujung batangnya.|First see how much one line on the graph is worth. Then read the top of the bar.
3O2|16|Satu gambar mewakili beberapa orang. Kalikan banyak gambar dengan nilai satu gambar.|One picture stands for several people. Multiply the number of pictures by the value of one.
3O3|5|Tabel menyimpan data dalam baris dan kolom. Cari barisnya, lalu baca angkanya.|A table keeps data in rows and columns. Find the row, then read the number.
3P1|2|Jumlahkan semua harga dulu. Lalu kurangi uang yang dibayar dengan jumlah itu.|Add all the prices first. Then subtract that total from the money paid.
3P2|33|Kalau semua barang harganya sama, kalikan banyak barang dengan harga satu barang.|When every item costs the same, multiply the number of items by the price of one.
4A1|8|Letak angka menentukan nilainya. Setelah ribuan ada <b>puluh ribuan</b> (10.000) dan <b>ratus ribuan</b> (100.000).|Where a digit sits tells its value. After thousands come <b>ten thousands</b> (10,000) and <b>hundred thousands</b> (100,000).
4A2|214|Titik memisahkan setiap tiga angka dari kanan. Baca bagian di kiri titik, sebut "ribu", lalu baca sisanya.|A comma separates every three digits from the right. Read the part before the comma, say "thousand", then read the rest.
4A3|52|Lihat satu angka tepat di kanan tempat yang dibulatkan: 5 atau lebih naik, kurang dari 5 turun.|Look at the one digit just to the right of the rounding place: 5 or more goes up, less than 5 goes down.
4A4|122|Bandingkan dari kiri, satu angka demi satu angka. Angka pertama yang berbeda menentukan jawabannya.|Compare from the left, one digit at a time. The first digit that is different decides.
4B1|2|Luruskan angkanya per kolom. Jumlahkan dari kanan dan jangan lupa simpanannya.|Line up the digits in columns. Add from the right and remember what you carry.|Satuan: 2 + 2 = 4. Puluhan: 7 + 7 = 14, tulis 4, simpan 1. ¶ Ratusan: 7 + 3 + 1 = 11, tulis 1, simpan 1. ¶ Ribuan: 2 + 6 + 1 = 9. Puluh ribuan: 5 + 2 = 7. ¶ Jadi 79.144.|Ones: 2 + 2 = 4. Tens: 7 + 7 = 14, write 4, carry 1. ¶ Hundreds: 7 + 3 + 1 = 11, write 1, carry 1. ¶ Thousands: 2 + 6 + 1 = 9. Ten thousands: 5 + 2 = 7. ¶ So 79,144.
4B2|15|Kurangi dari kanan. Kalau angka atas lebih kecil, pinjam 1 dari kolom di kirinya.|Subtract from the right. If the top digit is smaller, borrow 1 from the column on the left.|Satuan: pinjam 1, 13 − 5 = 8. Puluhan tinggal 3: 3 − 1 = 2. ¶ Ratusan: pinjam 1, 17 − 9 = 8. ¶ Ribuan tinggal 1: pinjam 1, 11 − 9 = 2. Puluh ribuan: 2 − 2 = 0. ¶ Jadi 2.828.|Ones: borrow 1, 13 − 5 = 8. 3 tens are left: 3 − 1 = 2. ¶ Hundreds: borrow 1, 17 − 9 = 8. ¶ 1 thousand is left: borrow 1, 11 − 9 = 2. Ten thousands: 2 − 2 = 0. ¶ So 2,828.
4B3|39|Cari kata kunci. "Jumlah" berarti tambah. "Sisa", "selisih", atau "masih" berarti kurang.|Look for key words. "Total" means add. "Left", "difference", or "still" means subtract.
4C1|45|<b>Faktor</b> adalah bilangan yang bisa membagi habis, tanpa sisa. Faktor 6 adalah 1, 2, 3, dan 6.|A <b>factor</b> divides a number with nothing left over. The factors of 6 are 1, 2, 3, and 6.
4C2|3|<b>Kelipatan</b> adalah hasil perkalian suatu bilangan. Kelipatan 4 adalah 4, 8, 12, 16, dan seterusnya.|A <b>multiple</b> is what you get when you multiply a number. The multiples of 4 are 4, 8, 12, 16, and so on.
4C3|123|Bilangan <b>prima</b> hanya punya dua faktor: 1 dan dirinya sendiri. Bilangan <b>komposit</b> punya lebih dari dua.|A <b>prime</b> number has only two factors: 1 and itself. A <b>composite</b> number has more than two.
4C4|113|<b>Persekutuan</b> artinya dimiliki bersama. Tulis daftar kedua bilangan, lalu cari yang sama.|<b>Common</b> means shared by both. List them for both numbers, then find the ones that match.
4D1|45|Kalikan setiap angka mulai dari satuan. Kalau hasilnya 10 atau lebih, simpan ke kolom berikutnya.|Multiply each digit, starting with the ones. If you get 10 or more, carry to the next column.|Satuan: 1 × 4 = 4. Puluhan: 6 × 4 = 24, tulis 4, simpan 2. ¶ Ratusan: 9 × 4 = 36, tambah 2 menjadi 38. Tulis 8, simpan 3. ¶ Ribuan: 1 × 4 = 4, tambah 3 menjadi 7. ¶ Jadi 7.844.|Ones: 1 × 4 = 4. Tens: 6 × 4 = 24, write 4, carry 2. ¶ Hundreds: 9 × 4 = 36, plus 2 makes 38. Write 8, carry 3. ¶ Thousands: 1 × 4 = 4, plus 3 makes 7. ¶ So 7,844.
4D2|73|Pecah bilangan kedua menjadi puluhan dan satuan. Kalikan dua kali, lalu jumlahkan.|Split the second number into tens and ones. Multiply twice, then add.
4D3|214|Dikali 10 tambah satu nol, dikali 100 tambah dua nol, dikali 1.000 tambah tiga nol.|Times 10 adds one zero, times 100 adds two zeros, and times 1,000 adds three zeros.|100 punya dua nol. ¶ Tulis 6, lalu tambahkan dua nol di belakangnya: 600.|100 has two zeros. ¶ Write 6, then add two zeros after it: 600.
4D4|6|Kalau setiap kelompok isinya sama, kalikan banyak kelompok dengan isinya.|When every group has the same number, multiply the number of groups by how many are in each.
4E1|59|Pembagian bersusun berjalan dari kiri ke kanan: bagi, kalikan, kurangi, lalu turunkan angka berikutnya.|Long division goes from left to right: divide, multiply, subtract, then bring down the next digit.
4E2|280|<b>Sisa</b> adalah yang tidak cukup dibagi lagi. Hasil bagi × pembagi + sisa = bilangan awal.|The <b>remainder</b> is what cannot be shared any more. Quotient × divisor + remainder = the starting number.
4E3|557|Dibagi 10 hapus satu nol, dibagi 100 hapus dua nol, dibagi 1.000 hapus tiga nol.|Dividing by 10 removes one zero, by 100 removes two zeros, and by 1,000 removes three zeros.|100 punya dua nol. ¶ Hapus dua nol di belakang 700: tinggal 7.|100 has two zeros. ¶ Remove two zeros from the end of 700: 7 is left.
4E4|41|Pikirkan arti sisanya. Kalau semua orang harus terangkut, tambah satu. Kalau hanya yang penuh, sisanya tidak dihitung.|Think about what the remainder means. If everyone must fit, add one more. If you only count full ones, ignore it.
4F1|57|Pecah ceritanya menjadi langkah-langkah kecil. Tulis hasil setiap langkah.|Break the story into small steps. Write the answer to each step.
4F2|580|Ada urutannya: kurung dulu, lalu kali dan bagi, terakhir tambah dan kurang.|There is an order: brackets first, then multiply and divide, and last add and subtract.
4G1|32|Cari aturan dari satu bilangan ke bilangan berikutnya. Periksa apakah aturan itu berlaku untuk semuanya.|Find the rule from one number to the next. Check that it works for all of them.|Lihat bilangan yang sudah ada: 1, 2, lalu 8, 16. ¶ 1 × 2 = 2 dan 8 × 2 = 16. Aturannya dikali 2. ¶ 2 × 2 = 4. ¶ Periksa: 4 × 2 = 8, cocok.|Look at the numbers we have: 1, 2, then 8, 16. ¶ 1 × 2 = 2 and 8 × 2 = 16. The rule is times 2. ¶ 2 × 2 = 4. ¶ Check: 4 × 2 = 8, it fits.
4G2|1|Kerjakan aturannya sesuai urutan: langkah pertama dulu, baru langkah kedua.|Follow the rule in order: do the first step, then the second.
4G3|62|<b>Suku</b> adalah bilangan dalam pola. Suku ke-5 artinya bilangan pada urutan kelima.|A <b>term</b> is a number in the pattern. The 5th term is the fifth number.
4H1|191|Kalikan atau bagi pembilang dan penyebut dengan bilangan yang sama. Besar pecahannya tetap.|Multiply or divide the top and bottom by the same number. The fraction stays the same size.
4H2|224|Menyederhanakan artinya memakai angka yang lebih kecil dengan nilai yang sama. Bagi atas dan bawah dengan bilangan yang sama.|Simplifying means using smaller numbers for the same value. Divide the top and bottom by the same number.
4H3|30|<b>Pecahan campuran</b> punya bilangan utuh dan pecahan, seperti 1 1/2. Nilainya sama dengan 3/2.|A <b>mixed number</b> has a whole number and a fraction, like 1 1/2. It is the same as 3/2.
4H4|62|Potongan yang ukurannya beda sulit dibandingkan. Samakan penyebutnya dulu.|Pieces of different sizes are hard to compare. Make the denominators the same first.
4I1|3|Penyebut sama berarti potongannya sama besar. Hitung pembilangnya saja, penyebutnya tetap.|The same denominator means pieces of the same size. Work with the numerators only. The denominator stays.
4I2|3|Samakan penyebutnya dulu. Setelah itu, baru jumlahkan pembilangnya.|Make the denominators the same first. After that, add the numerators.
4I3|226|3 × 1/4 artinya 1/4 + 1/4 + 1/4. Kalikan pembilangnya, penyebutnya tetap.|3 × 1/4 means 1/4 + 1/4 + 1/4. Multiply the numerator. The denominator stays.
4I4|34|Bagi jumlahnya sebanyak penyebut, lalu ambil sebanyak pembilang.|Divide the amount by the denominator, then take as many parts as the numerator.
4J1|32|Desimal adalah cara lain menulis pecahan per 10 atau per 100. 3/10 = 0,3 dan 3/100 = 0,03.|Decimals are another way to write tenths and hundredths. 3/10 = 0.3 and 3/100 = 0.03.
4J2|1|Di belakang koma, tempat pertama adalah <b>persepuluhan</b> dan tempat kedua adalah <b>perseratusan</b>.|After the decimal point, the first place is <b>tenths</b> and the second place is <b>hundredths</b>.
4J3|3|Samakan banyak angka di belakang koma dengan menambah nol. 0,3 sama dengan 0,30.|Make the number of decimal places the same by adding zeros. 0.3 is the same as 0.30.
4J4|86|Luruskan komanya ke bawah. Lalu hitung seperti biasa.|Line up the decimal points. Then work as usual.|Luruskan komanya, 6,7 di atas dan 2,6 di bawah. ¶ Persepuluhan: 7 + 6 = 13. Tulis 3, simpan 1. ¶ Satuan: 6 + 2 + 1 = 9. Jadi 9,3.|Line up the points, with 6.7 on top and 2.6 below. ¶ Tenths: 7 + 6 = 13. Write 3, carry 1. ¶ Ones: 6 + 2 + 1 = 9. So 9.3.
4K1|10|Setiap titik menunjukkan satu data. Lihat ke bawah untuk waktunya dan ke kiri untuk nilainya.|Each point shows one piece of data. Look down for the time and left for the value.
4K2|33|<b>Modus</b> paling sering muncul. <b>Median</b> ada di tengah setelah diurutkan. <b>Jangkauan</b> adalah terbesar dikurangi terkecil.|The <b>mode</b> appears most often. The <b>median</b> is in the middle once they are in order. The <b>range</b> is the biggest minus the smallest.
4L1|12|Jam 24 tidak memakai kata pagi atau malam. Setelah pukul 12 siang, tambahkan 12.|The 24-hour clock does not use a.m. or p.m. After 12 noon, add 12.
4L2|62|Hitung jam penuhnya dulu, lalu sisa menitnya. Ingat, 1 jam = 60 menit.|Count the full hours first, then the extra minutes. Remember, 1 hour = 60 minutes.
4L3|135|Ingat pasangannya: 1 km = 1.000 m, 1 m = 100 cm, 1 kg = 1.000 g, 1 L = 1.000 mL.|Remember the pairs: 1 km = 1,000 m, 1 m = 100 cm, 1 kg = 1,000 g, 1 L = 1,000 mL.
4L4|36|Ubah semua ke satuan yang sama dulu. Baru kerjakan ceritanya.|Change everything to the same unit first. Then solve the story.
4M1|118|<b>Luas</b> adalah besar daerah di dalam bangun. Kalikan panjang dengan lebar.|<b>Area</b> is the space inside a shape. Multiply the length by the width.
4M2|62|Lihat bangunnya sebagai persegi panjang besar yang pojoknya hilang. Kurangi bagian yang hilang.|See the shape as a big rectangle with a corner missing. Subtract the missing part.
4M3|1|Luas = panjang × lebar. Jadi sisi yang hilang bisa dicari dengan membagi.|Area = length × width. So you can find a missing side by dividing.
4M4|6|<b>Keliling</b> adalah panjang semua sisi luar. Cari dulu sisi yang belum tertulis.|<b>Perimeter</b> is the length of all the outer sides. Find the sides that are not labeled first.
4N1|3|Sudut <b>siku-siku</b> 90°. <b>Lancip</b> kurang dari 90°. <b>Tumpul</b> antara 90° dan 180°.|A <b>right</b> angle is 90°. <b>Acute</b> is less than 90°. <b>Obtuse</b> is between 90° and 180°.
4N2|3|Besar sudut diukur dalam <b>derajat</b> (°). Pakai 90° sebagai patokan: lebih kecil atau lebih besar?|Angles are measured in <b>degrees</b> (°). Use 90° as your guide: is it smaller or bigger?
4N3|2|Sudut siku-siku totalnya 90°, garis lurus totalnya 180°. Kurangi dengan sudut yang sudah diketahui.|A right angle is 90° in total and a straight line is 180°. Subtract the angle you know.
4N4|65|Ada 8 arah mata angin. Berputar 90° berarti pindah 2 arah, 45° berarti pindah 1 arah.|There are 8 compass directions. Turning 90° moves 2 directions, and 45° moves 1.
4O1|3|Nama segitiga dilihat dari sisi atau sudutnya. Sama sisi: 3 sisi sama. Sama kaki: 2 sisi sama. Siku-siku: ada sudut 90°.|Triangles are named by their sides or angles. Equilateral: 3 equal sides. Isosceles: 2 equal sides. Right: has a 90° angle.
4O2|2|Setiap segi empat punya 4 sisi dan 4 sudut. Jumlah semua sudutnya 360°.|Every quadrilateral has 4 sides and 4 angles. All its angles add up to 360°.|Sudut persegi adalah siku-siku, 90° setiap sudut. ¶ Ada 4 sudut: 4 × 90° = 360°. ¶ Semua segi empat lain jumlahnya juga 360°.|Each corner of a square is a right angle, 90°. ¶ There are 4 angles: 4 × 90° = 360°. ¶ All other quadrilaterals add up to 360° too.
4O3|15|<b>Sumbu simetri</b> adalah garis lipat yang membuat kedua sisinya pas sama.|A <b>line of symmetry</b> is a fold line that makes both sides match exactly.
4P1|3|Cari harga satu barang di setiap paket. Yang harga satuannya lebih kecil lebih murah.|Find the price of one item in each pack. The smaller price for one is the better deal.
4P2|306|Kalau menabung sama banyak setiap minggu, bagi harga barangnya dengan tabungan seminggu.|If you save the same amount each week, divide the total by what you save in a week.
5A1|8|Setelah ratus ribuan ada <b>jutaan</b> (1.000.000). Lihat letak angkanya untuk tahu nilainya.|After hundred thousands come <b>millions</b> (1,000,000). See where the digit sits to know its value.
5A2|2|Lihat satu angka tepat di kanan tempat yang dibulatkan: 5 atau lebih naik, kurang dari 5 turun.|Look at the one digit just to the right of the rounding place: 5 or more goes up, less than 5 goes down.|Angka jutaannya 5. Angka di kanannya 8. ¶ 8 itu 5 atau lebih, jadi naik ke 6. ¶ Angka di belakangnya menjadi 0: 6.000.000.|The millions digit is 5. The digit to its right is 8. ¶ 8 is 5 or more, so go up to 6. ¶ The digits after it become 0: 6,000,000.
5A3|12|<b>Pangkat</b> menunjukkan berapa kali 10 dikalikan. 10² = 10 × 10 = 100, jadi ada dua nol.|The <b>exponent</b> tells how many times 10 is multiplied. 10² = 10 × 10 = 100, so there are two zeros.
5B1|45|Pecah bilangan kedua menjadi puluhan dan satuan. Kalikan dua kali, lalu jumlahkan.|Split the second number into tens and ones. Multiply twice, then add.
5B2|17|Perkirakan dulu dengan puluhan. Lalu lihat sisanya dan bagi lagi.|Estimate with tens first. Then look at what is left and divide again.|Perkirakan: 17 × 50 = 850. ¶ Sisanya 884 − 850 = 34, dan 34 ÷ 17 = 2. ¶ Jadi 50 + 2 = 52.|Estimate: 17 × 50 = 850. ¶ What is left is 884 − 850 = 34, and 34 ÷ 17 = 2. ¶ So 50 + 2 = 52.
5B3|1|Mencari semuanya dari kelompok yang sama berarti kali. Membagi rata berarti bagi.|Finding the total of equal groups means multiply. Sharing equally means divide.
5C1|20|<b>FPB</b> adalah bilangan terbesar yang bisa membagi habis kedua bilangan.|The <b>GCF</b> is the biggest number that divides both numbers with nothing left over.
5C2|2|<b>KPK</b> adalah bilangan terkecil yang ada di daftar kelipatan kedua bilangan.|The <b>LCM</b> is the smallest number on both lists of multiples.
5C3|67|Membagi rata ke sebanyak-banyaknya kelompok memakai FPB. Kapan terjadi bersamaan lagi memakai KPK.|Sharing into as many equal groups as possible uses the GCF. When things happen together again uses the LCM.
5D1|367|Urutannya: kurung, lalu kali dan bagi dari kiri, terakhir tambah dan kurang dari kiri.|The order is: brackets, then multiply and divide from the left, and last add and subtract from the left.
5D2|3|<b>Ekspresi</b> adalah kalimat yang ditulis dengan angka dan tanda hitung. Beri kurung pada yang dikerjakan lebih dulu.|An <b>expression</b> is a sentence written with numbers and signs. Put brackets around what is done first.|Yang dikerjakan lebih dulu: jumlahkan 9 dan 4. ¶ Beri kurung supaya dihitung dulu: (9 + 4). ¶ Lalu bagi dengan 5: (9 + 4) ÷ 5.|What comes first: add 9 and 4. ¶ Put brackets so it is done first: (9 + 4). ¶ Then divide by 5: (9 + 4) ÷ 5.
5D3|123|Huruf seperti <b>n</b> menggantikan sebuah bilangan. Ganti hurufnya dengan angkanya, lalu hitung. 6n artinya 6 × n.|A letter like <b>n</b> stands for a number. Swap the letter for its number, then work it out. 6n means 6 × n.
5E1|169|Potongan yang ukurannya beda tidak bisa langsung dijumlahkan. Samakan penyebutnya dulu.|You cannot add pieces of different sizes right away. Make the denominators the same first.
5E2|269|Samakan penyebutnya dulu. Setelah itu, kurangi pembilangnya.|Make the denominators the same first. After that, subtract the numerators.
5E3|12|Pecahan campuran bisa diubah menjadi pecahan biasa dulu. Setelah dihitung, ubah kembali.|You can change mixed numbers to improper fractions first. After working it out, change back.
5E4|15|Tentukan dulu: digabung atau diambil? Lalu samakan penyebutnya sebelum menghitung.|Decide first: joined or taken away? Then make the denominators the same before you work it out.
5F1|403|1/2 × 1/3 artinya setengah dari sepertiga. Kalikan atas dengan atas, bawah dengan bawah.|1/2 × 1/3 means half of one third. Multiply top by top and bottom by bottom.
5F2|123|Ubah pecahan campuran menjadi pecahan biasa dulu, lalu kalikan pembilangnya.|Change the mixed number to an improper fraction first, then multiply the numerator.
5F3|62|2 ÷ 1/4 artinya: ada berapa potongan 1/4 di dalam 2? Setiap 1 utuh berisi 4 potong.|2 ÷ 1/4 asks: how many 1/4 pieces are in 2? Each whole has 4 pieces.
5F4|3|Garis pecahan juga berarti bagi. 3 ÷ 4 bisa ditulis 3/4.|The fraction bar also means divide. 3 ÷ 4 can be written 3/4.
5G1|3|Di belakang koma ada <b>persepuluhan</b>, <b>perseratusan</b>, lalu <b>perseribuan</b>.|After the decimal point come <b>tenths</b>, <b>hundredths</b>, then <b>thousandths</b>.
5G2|2|Angka di belakang koma yang lebih banyak belum tentu lebih besar. Samakan dulu banyak angkanya dengan menambah nol.|More decimal places does not mean bigger. Make them the same length first by adding zeros.
5G3|176|Lihat angka tepat di kanan tempat yang dibulatkan: 5 atau lebih naik, kurang dari 5 turun.|Look at the digit just to the right of the rounding place: 5 or more goes up, less than 5 goes down.|Bilangan bulatnya 7. Angka tepat di belakang koma adalah 8. ¶ 8 itu 5 atau lebih, jadi naik. ¶ 7,884 dibulatkan menjadi 8.|The whole number is 7. The digit right after the point is 8. ¶ 8 is 5 or more, so go up. ¶ 7.884 rounds to 8.
5G4|35|Desimal dan pecahan bisa menunjukkan nilai yang sama. Buat penyebutnya menjadi 10, 100, atau 1.000.|Decimals and fractions can show the same value. Make the denominator 10, 100, or 1,000.
5H1|184|Luruskan komanya. Isi tempat yang kosong dengan nol, lalu hitung seperti biasa.|Line up the decimal points. Fill empty places with zeros, then work as usual.|Tulis 2,9 sebagai 2,90 supaya sama panjang dengan 6,74. ¶ Luruskan komanya, lalu jumlahkan dari kanan. ¶ 6,74 + 2,90 = 9,64.|Write 2.9 as 2.90 so it is as long as 6.74. ¶ Line up the points, then add from the right. ¶ 6.74 + 2.90 = 9.64.
5H2|290|Kalikan tanpa koma dulu. Lalu pasang komanya kembali.|Multiply without the decimal point first. Then put the point back.|Kalikan tanpa koma: 225 × 4 = 900. ¶ 2,25 punya dua angka di belakang koma. ¶ Jadi hasilnya juga dua: 9,00, sama dengan 9.|Multiply without the point: 225 × 4 = 900. ¶ 2.25 has two decimal places. ¶ So the answer has two as well: 9.00, which is 9.
5H3|306|Dikali 10, koma pindah 1 tempat ke kanan. Dibagi 10, koma pindah 1 tempat ke kiri.|Times 10 moves the point 1 place right. Divided by 10 moves it 1 place left.|10 punya satu nol, jadi koma pindah 1 tempat ke kanan. ¶ 8,7 menjadi 87.|10 has one zero, so the point moves 1 place to the right. ¶ 8.7 becomes 87.
5H4|184|Bagi seperti biasa. Koma pada jawaban letaknya lurus dengan koma pada soal.|Divide as usual. The point in the answer lines up with the point in the question.|Bagi satuannya: 8 ÷ 2 = 4. ¶ Tulis koma di belakang 4. ¶ Bagi persepuluhannya: 6 ÷ 2 = 3. Jadi 4,3.|Divide the ones: 8 ÷ 2 = 4. ¶ Write the point after 4. ¶ Divide the tenths: 6 ÷ 2 = 3. So 4.3.
5I1|1|<b>Rasio</b> membandingkan dua jumlah. 3 : 2 artinya setiap 3 benda ini ada 2 benda itu. Urutannya penting.|A <b>ratio</b> compares two amounts. 3 : 2 means for every 3 of one there are 2 of the other. The order matters.
5I2|160|Bagi kedua bilangan dengan bilangan yang sama sampai tidak bisa dibagi lagi.|Divide both numbers by the same number until you cannot go any further.
5I3|491|Rasio menunjukkan banyak bagian. Cari dulu nilai satu bagian, lalu kalikan.|A ratio shows the number of parts. Find the value of one part first, then multiply.
5J1|8|<b>Persen</b> (%) artinya per seratus. 25% = 25/100 = 0,25.|<b>Percent</b> (%) means out of one hundred. 25% = 25/100 = 0.25.
5J2|73|Persen dari suatu bilangan artinya mengambil sebagian. Ubah persennya menjadi per seratus, lalu kalikan.|A percent of a number means taking part of it. Change the percent to hundredths, then multiply.
5J3|6|<b>Diskon</b> adalah potongan harga. Hitung potongannya dulu, lalu kurangi dari harga awal.|A <b>discount</b> is money taken off the price. Find the discount first, then subtract it from the price.
5K1|1|<b>Koordinat</b> adalah alamat titik. Angka pertama: jalan ke kanan. Angka kedua: naik ke atas.|<b>Coordinates</b> are the address of a point. First number: go right. Second number: go up.
5K2|1|Mulai dari 0. Jalan ke kanan sesuai angka pertama, lalu naik sesuai angka kedua.|Start at 0. Go right for the first number, then up for the second.
5L1|5|<b>Volume</b> adalah banyaknya kubus kecil yang mengisi bangun. Hitung satu lapis, lalu kalikan banyak lapisnya.|<b>Volume</b> is how many small cubes fill a shape. Count one layer, then multiply by the number of layers.
5L2|123|Volume balok = panjang × lebar × tinggi. Satuannya <b>cm³</b>.|Volume of a box = length × width × height. The unit is <b>cm³</b>.
5L3|41|Hitung mundur dari volumenya. Bagi dengan sisi-sisi yang sudah diketahui.|Work backward from the volume. Divide by the sides you know.
5L4|3|1 liter = 1.000 cm³. Jadi kotak 10 cm × 10 cm × 10 cm berisi tepat 1 liter.|1 liter = 1,000 cm³. So a box of 10 cm × 10 cm × 10 cm holds exactly 1 liter.
5M1|12|Segitiga adalah setengah dari persegi panjang. Jadi luasnya alas × tinggi ÷ 2.|A triangle is half of a rectangle. So its area is base × height ÷ 2.
5M2|1|Jumlah ketiga sudut segitiga selalu 180°. Kurangi dengan dua sudut yang diketahui.|The three angles of a triangle always add up to 180°. Subtract the two you know.
5M3|1|Garis lurus = 180°. Satu putaran penuh = 360°. Kurangi dengan sudut yang diketahui.|A straight line = 180°. A full turn = 360°. Subtract the angles you know.
5N1|260|<b>Rata-rata</b> artinya kalau semuanya dibuat sama banyak. Jumlahkan, lalu bagi dengan banyak datanya.|The <b>average</b> is what each would be if all were made equal. Add them, then divide by how many there are.
5N2|44|Jumlah semua data = rata-rata × banyak data. Ini kebalikan dari mencari rata-rata.|Total = average × how many. It is the reverse of finding an average.
5N3|1|Cari titik di atas harinya, lalu baca angkanya di kiri. Selisih berarti kurangi.|Find the point above the day, then read the number on the left. Difference means subtract.
5O1|213|Ke satuan yang lebih kecil dikali, ke satuan yang lebih besar dibagi. 1 m = 100 cm, 1 kg = 1.000 g.|Going to a smaller unit, multiply. Going to a bigger unit, divide. 1 m = 100 cm, 1 kg = 1,000 g.
5O2|122|Cari dulu harga atau jumlah untuk satu. Setelah itu, kalikan sesuai yang ditanya.|Find the price or amount for one first. Then multiply by how many you need.
5O3|33|1 hari = 24 jam dan 1 jam = 60 menit. Ubah dulu, baru jumlahkan.|1 day = 24 hours and 1 hour = 60 minutes. Change the units first, then add.
6A1|45|<b>Pangkat</b> menunjukkan berapa kali bilangan dikalikan dengan dirinya. 2³ = 2 × 2 × 2.|The <b>exponent</b> tells how many times a number is multiplied by itself. 2³ = 2 × 2 × 2.
6A2|3|<b>Kuadrat</b> artinya dikali dirinya sendiri. <b>Akar kuadrat</b> (√) adalah kebalikannya.|<b>Squared</b> means multiplied by itself. The <b>square root</b> (√) undoes it.
6A3|3|<b>Pangkat tiga</b> artinya dikalikan tiga kali. <b>Akar pangkat tiga</b> (∛) adalah kebalikannya.|<b>Cubed</b> means used three times in a multiplication. The <b>cube root</b> (∛) undoes it.
6A4|62|Urutannya: kurung, pangkat, kali dan bagi, terakhir tambah dan kurang.|The order is: brackets, exponents, multiply and divide, then add and subtract.
6B1|40|<b>Faktorisasi prima</b> memecah bilangan menjadi perkalian bilangan prima, seperti 2, 3, 5, dan 7.|<b>Prime factorization</b> breaks a number into a multiplication of primes, like 2, 3, 5, and 7.
6B2|4|<b>FPB</b> adalah faktor terbesar yang sama. <b>KPK</b> adalah kelipatan terkecil yang sama. Sekarang untuk tiga bilangan.|The <b>GCF</b> is the biggest shared factor. The <b>LCM</b> is the smallest shared multiple. Now use three numbers.|Lihat bilangan terbesar, yaitu 6. Kelipatannya: 6, 12, 18, … ¶ 6 tidak habis dibagi 4. ¶ 12 habis dibagi 4, 6, dan 2. Jadi KPK-nya 12.|Look at the biggest number, 6. Its multiples: 6, 12, 18, … ¶ 6 cannot be divided evenly by 4. ¶ 12 can be divided evenly by 4, 6, and 2. So the LCM is 12.
6B3|24|"Bersama lagi" berarti KPK. "Paket terbanyak yang isinya sama" berarti FPB.|"Together again" means LCM. "The most equal packs" means GCF.
6C1|161|Membagi dengan pecahan sama dengan mengalikan kebalikannya. Kebalikan 2/3 adalah 3/2.|Dividing by a fraction is the same as multiplying by its reciprocal. The reciprocal of 2/3 is 3/2.
6C2|123|Ubah ke pecahan biasa dulu. Lalu kalikan dengan kebalikan pembaginya.|Change to an improper fraction first. Then multiply by the reciprocal of the divisor.
6C3|294|Kalikan tanpa koma dulu. Lalu hitung semua angka di belakang koma untuk menaruh komanya.|Multiply without the points first. Then count all the decimal places to put the point back.|Kalikan tanpa koma: 72 × 25 = 1.800. ¶ 7,2 dan 2,5 punya dua angka di belakang koma kalau digabung. ¶ Jadi hasilnya 18,00, sama dengan 18.|Multiply without the points: 72 × 25 = 1,800. ¶ 7.2 and 2.5 have two decimal places together. ¶ So the answer is 18.00, which is 18.
6C4|62|Geser koma kedua bilangan sama jauh sampai pembaginya menjadi bilangan bulat. Hasilnya tidak berubah.|Move both decimal points the same distance until the divisor is a whole number. The answer does not change.
6D1|30|<b>Bilangan negatif</b> ada di kiri 0. Semakin ke kanan, semakin besar. Jadi −2 lebih besar dari −5.|<b>Negative numbers</b> are to the left of 0. The farther right, the bigger. So −2 is greater than −5.
6D2|46|Pakai garis bilangan. Menambah positif bergerak ke kanan, menambah negatif bergerak ke kiri.|Use a number line. Adding a positive moves right. Adding a negative moves left.|Mulai di −4 pada garis bilangan. ¶ Bergerak 4 langkah ke kanan, sampai di 0. ¶ Masih ada 3 langkah lagi: sampai di 3.|Start at −4 on the number line. ¶ Move 4 steps to the right to reach 0. ¶ There are 3 more steps: you land on 3.
6D3|50|Mengurangi sama dengan menambah lawannya. Lawan dari −3 adalah 3.|Subtracting is the same as adding the opposite. The opposite of −3 is 3.
6D4|34|Tanda yang sama hasilnya positif. Tanda yang berbeda hasilnya negatif.|Same signs give a positive answer. Different signs give a negative answer.
6D5|46|Di bawah nol ditulis dengan tanda minus. Naik berarti tambah, turun berarti kurang.|Below zero is written with a minus sign. Going up means add. Going down means subtract.
6E1|1|Angka pertama: kanan (+) atau kiri (−). Angka kedua: atas (+) atau bawah (−).|First number: right (+) or left (−). Second number: up (+) or down (−).
6E2|7|Kalau dua titik lurus sejajar, hitung langkah dari satu titik ke titik lainnya.|When two points are in a straight line across or up, count the steps from one to the other.
6F1|11|Rasio senilai didapat dengan mengalikan kedua angka dengan bilangan yang sama.|You get equal ratios by multiplying both numbers by the same number.
6F2|43|<b>Laju satuan</b> artinya untuk satu: satu botol, satu jam, atau satu kilogram. Caranya dibagi.|A <b>unit rate</b> is for one: one bottle, one hour, or one kilogram. You find it by dividing.
6F3|65|<b>Kecepatan</b> adalah jarak yang ditempuh dalam satu jam. Jarak = kecepatan × waktu.|<b>Speed</b> is how far you go in one hour. Distance = speed × time.
6F4|33|Kalau yang satu bertambah 3 kali, yang lain juga 3 kali. Cari dulu nilai untuk satu.|If one becomes 3 times as much, so does the other. Find the value for one first.
6G1|89|Bandingkan bagian dengan keseluruhan, lalu kalikan 100%.|Compare the part with the whole, then multiply by 100%.
6G2|52|Persen artinya per seratus. Kalikan bilangannya dengan persen per 100.|Percent means out of one hundred. Multiply the number by the percent over 100.
6G3|45|<b>Diskon</b> mengurangi harga. <b>Pajak</b> menambah harga. Hitung persennya dulu.|A <b>discount</b> lowers the price. <b>Tax</b> raises it. Work out the percent first.
6G4|55|Yang dicari adalah 100%. Lihat berapa kali persennya supaya menjadi 100%.|You are looking for 100%. See how many times the percent goes into 100%.
6H1|231|Huruf menggantikan bilangan. Ganti setiap huruf dengan nilainya, lalu hitung. 3x artinya 3 × x.|Letters stand for numbers. Swap each letter for its value, then work it out. 3x means 3 × x.
6H2|2|Ubah kata menjadi tanda hitung. Perhatikan mana yang dikerjakan lebih dulu.|Turn words into signs. Watch which part is done first.|"x dibagi 8" ditulis x ÷ 8. ¶ "Lalu ditambah 6" ditulis + 6 di belakangnya. ¶ Jadi x ÷ 8 + 6.|"x divided by 8" is written x ÷ 8. ¶ "Then plus 6" is written + 6 after it. ¶ So x ÷ 8 + 6.
6H3|1|<b>Suku sejenis</b> punya huruf yang sama. 2x + 3x seperti 2 apel + 3 apel, jadi 5x.|<b>Like terms</b> have the same letter. 2x + 3x is like 2 apples + 3 apples, so 5x.
6H4|65|Bilangan di depan kurung dikalikan ke semua yang ada di dalam kurung.|The number in front of the brackets multiplies everything inside.
6I1|62|<b>Persamaan</b> seperti timbangan. Lakukan hal yang sama di kedua sisi sampai x sendirian.|An <b>equation</b> is like a balance. Do the same to both sides until x is alone.
6I2|123|Hilangkan dulu bilangan yang ditambah atau dikurangi. Setelah itu, baru bagi.|First undo the number that is added or subtracted. After that, divide.
6I3|21|<b>Pertidaksamaan</b> punya banyak jawaban. x &gt; 3 artinya semua bilangan yang lebih besar dari 3.|An <b>inequality</b> has many answers. x &gt; 3 means every number greater than 3.
6I4|1|Aturan ini menghubungkan x dan y. Masukkan nilai x, lalu hitung y.|This rule links x and y. Put in the value of x, then work out y.
6J1|1|<b>Berpenyiku</b> berjumlah 90°. <b>Berpelurus</b> berjumlah 180°. Sudut <b>bertolak belakang</b> sama besar.|<b>Complementary</b> angles add to 90°. <b>Supplementary</b> angles add to 180°. <b>Vertical</b> angles are equal.
6J2|14|Sudut segitiga berjumlah 180°. Sudut segi empat berjumlah 360°.|The angles of a triangle add to 180°. The angles of a quadrilateral add to 360°.
6J3|52|<b>Diameter</b> melintasi lingkaran lewat pusat. <b>Jari-jari</b> setengahnya. Keliling = π × diameter, dan π kira-kira 3,14.|The <b>diameter</b> crosses the circle through the center. The <b>radius</b> is half of it. Circumference = π × diameter, and π is about 3.14.
6J4|7|Luas lingkaran = π × jari-jari × jari-jari. Kalau yang diketahui diameter, bagi 2 dulu.|Area of a circle = π × radius × radius. If you know the diameter, divide by 2 first.
6K1|43|Jajargenjang: alas × tinggi. Trapesium: jumlahkan kedua sisi sejajarnya, kali tinggi, lalu bagi 2.|Parallelogram: base × height. Trapezoid: add the two parallel sides, times the height, then divide by 2.
6K2|80|<b>Luas permukaan</b> adalah luas semua sisi luar, seperti kertas yang membungkus kado.|<b>Surface area</b> is the area of all the outside faces, like paper that wraps a gift.
6K3|5|Volume = panjang × lebar × tinggi. Ingat, 1.000 cm³ = 1 liter.|Volume = length × width × height. Remember, 1,000 cm³ = 1 liter.
6L1|323|<b>Mean</b> adalah rata-rata. Jumlahkan semua data, lalu bagi dengan banyak datanya.|The <b>mean</b> is the average. Add all the data, then divide by how many there are.
6L2|171|<b>Median</b> adalah nilai tengah. Urutkan dulu. Kalau ada dua di tengah, ambil rata-ratanya.|The <b>median</b> is the middle value. Put them in order first. If two are in the middle, take their average.
6L3|33|<b>Modus</b> adalah nilai yang paling sering muncul. <b>Jangkauan</b> adalah terbesar dikurangi terkecil.|The <b>mode</b> is the value that appears most often. The <b>range</b> is the biggest minus the smallest.
6L4|132|Satu lingkaran penuh adalah 100%. Setiap potong menunjukkan sebagian dari semuanya.|The full circle is 100%. Each slice shows part of the total.
6M1|3|<b>Pasti</b> berarti selalu terjadi. <b>Mustahil</b> berarti tidak akan terjadi. <b>Mungkin</b> ada di antaranya.|<b>Certain</b> means it always happens. <b>Impossible</b> means it never happens. <b>Possible</b> is in between.|Dadu biasa hanya punya angka 1 sampai 6. ¶ Angka 7 tidak ada di dadu. ¶ Jadi tidak akan pernah terjadi.|A regular die only has the numbers 1 to 6. ¶ There is no 7 on it. ¶ So it can never happen.
6M2|33|<b>Peluang</b> = banyak hasil yang diinginkan dibagi banyak semua kemungkinan.|<b>Probability</b> = the number of results you want divided by all possible results.
6M3|15|Dadu punya 6 kemungkinan: 1 sampai 6. Hitung berapa yang cocok, lalu tulis per 6.|A die has 6 possible results: 1 to 6. Count how many fit, then write it over 6.
6N1|169|<b>Bunga</b> adalah uang tambahan dari bank. Hitung bunga satu tahun dulu, lalu kalikan banyak tahunnya.|<b>Interest</b> is extra money from the bank. Find one year of interest first, then multiply by the years.
6N2|45|<b>Untung</b> kalau harga jual lebih tinggi dari harga beli. <b>Rugi</b> kalau lebih rendah.|You make a <b>profit</b> when you sell for more than you paid. You make a <b>loss</b> when you sell for less.
6N3|118|Cari harga satu barang di setiap kemasan. Pilih yang harga satuannya paling kecil.|Find the price of one item in each pack. Choose the smallest price for one.
`;
  const T = {};
  DATA.trim().split('\n').forEach((l) => { const [id, seed, a, b, sa, sb] = l.split('|'); T[id] = { seed: +seed, idea: en ? b : a, steps: sa ? (en ? sb : sa).split(' ¶ ') : null }; });

  // Selama membuat contoh, acakannya diganti urutan tetap lalu dikembalikan
  function seeded(seed, fn) {
    const real = Math.random; let s = (seed * 2654435761) >>> 0;
    Math.random = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    try { return fn(); } finally { Math.random = real; }
  }
  const plain = (s) => String(s == null ? '' : s).replace(/<\/?[a-z][^>]*>/gi, '').replace(/\s+/g, ' ').trim();
  // Penjelasan dipecah per kalimat, paling banyak 4 langkah. Kalimat "Jawabannya ..." tidak diulang: jawabannya tampil sendiri.
  function steps(q) {
    const open = (s) => (s.match(/<[a-z][^>]*>/gi) || []).filter((x) => !/^<br/i.test(x)).length !== (s.match(/<\/[a-z]+>/gi) || []).length;
    const out = []; let buf = '';
    String(q.explain || '').split(/(?<=[.!?])\s+(?=[A-Z0-9"(<−])|<br\s*\/?>/).forEach((p) => {
      if (!p) return;
      buf = buf ? buf + ' ' + p : p;
      if (open(buf) || (buf.match(/\(/g) || []).length !== (buf.match(/\)/g) || []).length || /(^|\s)(mis|vs|No)\.$/.test(buf)) return;
      out.push(buf); buf = '';
    });
    if (buf) out.push(buf);
    const ans = out.filter((s) => !/^(jawabannya|jadi jawabannya|the answer is|so the answer is)\b/i.test(plain(s)));
    const list = ans.length ? ans : out;
    while (list.length > 4) { const last = list.pop(); list[list.length - 1] += ' ' + last; }
    return list;
  }

  /* ---------- Gambar arti istilah ---------- */
  const L = (a, b) => (en ? b : a);
  const PV = [[1, 'satuan', 'ones'], [10, 'puluhan', 'tens'], [100, 'ratusan', 'hundreds'], [1000, 'ribuan', 'thousands'], [10000, 'puluh ribuan', 'ten thousands'], [100000, 'ratus ribuan', 'hundred thousands'], [1000000, 'jutaan', 'millions']];
  const num = (n) => n.toLocaleString(en ? 'en-US' : 'id-ID');
  const shape = { 1: '<div class="ones"><i></i></div>', 10: `<div class="rod">${'<i></i>'.repeat(10)}</div>`, 100: `<div class="flat">${'<i></i>'.repeat(100)}</div>` };
  const blocks = (n) => `<div class="ct-pv">${PV.slice(0, n).reverse().map(([v, a, b]) => `<figure><div class="ct-sh">${shape[v]}</div><figcaption><b>${v}</b>${L('1 ' + a, v === 1 ? '1 one' : '1 ' + b.slice(0, -1))}</figcaption></figure>`).join('')}</div>`;
  // Satu bilangan dengan nama tempat di bawah setiap angkanya
  const places = (s) => {
    const [w, d = ''] = s.split('.'), DEC = [['persepuluhan', 'tenths'], ['perseratusan', 'hundredths'], ['perseribuan', 'thousandths']];
    const cells = [...w].map((c, i) => [c, PV[w.length - 1 - i].slice(1)]).concat([...d].map((c, i) => [c, DEC[i]]));
    return `<div class="ct-tp">${cells.map(([c, n], i) => `${d && i === w.length ? `<b class="ct-dot">${L(',', '.')}</b>` : ''}<span><b>${c}</b><small>${L(n[0], n[1])}</small></span>`).join('')}</div>`;
  };
  const frac = () => `<div class="ct-fr"><svg viewBox="0 0 120 44" width="150" aria-hidden="true">${[0, 1, 2, 3].map((i) => `<rect x="${2 + i * 29}" y="4" width="29" height="36" fill="${i < 3 ? '#ff9f7a' : '#fff'}" stroke="#33525c" stroke-width="2.5"/>`).join('')}</svg><div class="ct-f"><b>3</b><i></i><b>4</b></div><div class="ct-fl"><span>${L('pembilang: 3 diwarnai', 'numerator: 3 shaded')}</span><span>${L('penyebut: 4 bagian', 'denominator: 4 parts')}</span></div></div>`;
  const PIC = {
    E1: () => blocks(2), G1: () => blocks(2), G2: () => places('47'), H4: () => blocks(2),
    '2A1': () => blocks(3), '2A2': () => places('352'), '2A3': () => blocks(3), '2E3': () => places('352'),
    '3A1': () => places('4628'), '3A2': () => places('4628'), '4A1': () => places('478615'), '5A1': () => places('9273561'),
    '4J2': () => places('73.26'), '5G1': () => places('2.895'),
    '2I2': frac, '3I1': frac,
  };

  window.METIQ_CONTOH = {
    has: (id) => !!T[id], ids: () => Object.keys(T), seeded, steps, plain,
    get(sk) {
      const t = T[sk.id]; if (!t) return null;
      const q = seeded(t.seed, () => sk.gen());
      return { idea: t.idea, pic: PIC[sk.id] ? PIC[sk.id]() : '', q, steps: t.steps || steps(q) };
    },
  };
})();
