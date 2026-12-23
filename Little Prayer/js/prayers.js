// Data doa Little Prayer. Tanda Salib adalah ritus pembuka, tidak disimpan di sini.
const prayerCategories = [
  {id:"dasar", name:"Doa Dasar Katolik", description:"Doa-doa yang didoakan bersama seluruh Gereja."},
  {id:"harian", name:"Doa Sehari-hari", description:"Menemani harimu dari pagi sampai tidur."},
  {id:"terkasih", name:"Doa untuk Orang-orang Terkasih", description:"Mendoakan mereka yang kita sayangi."},
  {id:"natal", name:"Doa Natal", description:"Menyambut kelahiran Yesus."}
];

const P = (prayerId, categoryId, prayerType, prayerTitle, prayerText) =>
  ({prayerId, categoryId, prayerType, prayerTitle, prayerText});

const prayers = [
P("bapa-kami","dasar","traditional","Doa Bapa Kami",`Bapa kami yang ada di surga,
dimuliakanlah nama-Mu.
Datanglah kerajaan-Mu.
Jadilah kehendak-Mu
di atas bumi seperti di dalam surga.
Berilah kami rezeki pada hari ini,
dan ampunilah kesalahan kami,
seperti kami pun mengampuni
yang bersalah kepada kami.
Dan janganlah masukkan kami ke dalam pencobaan,
tetapi bebaskanlah kami dari yang jahat.
Amin.`),
P("salam-maria","dasar","traditional","Doa Salam Maria",`Salam Maria, penuh rahmat,
Tuhan sertamu,
terpujilah engkau di antara wanita,
dan terpujilah buah tubuhmu, Yesus.

Santa Maria, bunda Allah,
doakanlah kami yang berdosa ini
sekarang dan waktu kami mati.
Amin.`),
P("kemuliaan","dasar","traditional","Doa Kemuliaan",`Kemuliaan kepada Bapa
dan Putra dan Roh Kudus,
seperti pada permulaan,
sekarang, selalu,
dan sepanjang segala abad.
Amin.`),
P("aku-percaya","dasar","traditional","Doa Aku Percaya (Syahadat Para Rasul)",`Aku percaya akan Allah,
Bapa yang mahakuasa,
pencipta langit dan bumi.
Dan akan Yesus Kristus,
Putra-Nya yang tunggal, Tuhan kita.
Yang dikandung dari Roh Kudus,
dilahirkan oleh Perawan Maria.
Yang menderita sengsara
dalam pemerintahan Pontius Pilatus,
disalibkan, wafat, dan dimakamkan.
Yang turun ke tempat penantian,
pada hari ketiga bangkit
dari antara orang mati.
Yang naik ke surga,
duduk di sebelah kanan
Allah Bapa yang mahakuasa.
Dari situ Ia akan datang
mengadili orang hidup dan mati.
Aku percaya akan Roh Kudus,
Gereja Katolik yang kudus,
persekutuan para kudus,
pengampunan dosa,
kebangkitan badan,
kehidupan kekal.
Amin.`),
P("tobat","dasar","traditional","Doa Tobat",`Allah yang maharahim,
aku menyesal atas dosa-dosaku.
Aku sungguh patut Engkau hukum,
terutama karena aku telah tidak setia
kepada Engkau yang maha pengasih
dan mahabaik bagiku.
Aku benci akan segala dosaku,
dan berjanji dengan pertolongan rahmat-Mu
hendak memperbaiki hidupku
dan tidak akan berbuat dosa lagi.
Allah yang mahamurah,
ampunilah aku, orang berdosa.
Amin.`),
P("terpujilah","dasar","traditional","Doa Terpujilah",`Terpujilah nama Yesus, Maria, dan Yosef,
sekarang dan selama-lamanya.
Amin.`),

P("pagi","harian","original","Doa Pagi",`Tuhan Yesus yang baik,
Terima kasih karena hari ini aku boleh bangun dan memulai hari yang baru. Temani aku sepanjang hari ini. Bantu aku menjadi anak yang rajin, jujur, dan baik hati. Semoga aku bisa membawa sukacita bagi orang-orang di sekitarku.
Amin.`),
P("malam","harian","original","Doa Malam",`Tuhan Yesus,
Hari ini sudah kulewati bersama-Mu. Terima kasih untuk semua hal baik yang aku alami. Maafkan aku jika hari ini aku berbuat salah, menyakiti teman, atau tidak mendengarkan nasihat orang tua.

Bantu aku menjadi lebih baik esok hari. Jagalah aku sepanjang malam.
Amin.`),
P("sebelum-makan","harian","original","Doa Sebelum Makan",`Tuhan yang penuh kasih,
Terima kasih untuk makanan yang ada di hadapanku. Terima kasih untuk orang-orang yang telah menyiapkannya. Berkatilah makanan ini agar menjadi kekuatan bagi tubuhku.

Ingatlah juga teman-teman yang belum bisa menikmati makanan seperti aku. Semoga mereka juga mendapatkan makanan yang cukup.
Amin.`),
P("sesudah-makan","harian","original","Doa Sesudah Makan",`Tuhan Yesus,
Terima kasih atas makanan yang telah aku nikmati. Terima kasih karena Engkau selalu mencukupi kebutuhanku.

Bantu aku untuk tidak menyia-nyiakan makanan dan selalu ingat untuk berbagi dengan orang lain.
Amin.`),
P("sebelum-belajar","harian","original","Doa Sebelum Belajar",`Tuhan Yesus,
Sebentar lagi aku akan belajar. Bantu aku untuk fokus, memahami pelajaran, dan tidak mudah menyerah saat menemukan hal yang sulit.

Berkatilah guru yang mengajariku. Semoga aku bisa menggunakan ilmu yang kupelajari untuk melakukan hal-hal baik.
Amin.`),
P("sesudah-belajar","harian","original","Doa Sesudah Belajar",`Tuhan Yesus,
Terima kasih karena aku sudah selesai belajar hari ini. Terima kasih untuk pengetahuan baru yang aku dapatkan.

Jika masih ada yang belum kupahami, bantu aku agar tetap semangat untuk belajar lagi. Semoga ilmu yang kudapat bisa berguna bagi banyak orang.
Amin.`),
P("sebelum-tidur","harian","original","Doa Sebelum Tidur",`Tuhan Yesus yang terkasih,
Aku mau beristirahat sekarang. Terima kasih karena Engkau selalu menyertaiku.

Jagalah aku, ayah, ibu, dan keluargaku sepanjang malam. Semoga besok aku bangun dengan hati yang gembira dan siap menjalani hari baru bersama-Mu.
Amin.`),

P("ayah-ibu","terkasih","original","Doa untuk Ayah dan Ibu",`Tuhan Yesus,
Terima kasih untuk ayah dan ibu yang selalu menyayangiku. Berkatilah mereka dengan kesehatan, kekuatan, dan sukacita.

Saat mereka lelah, hiburlah mereka. Bantu aku untuk menjadi anak yang menghormati, menyayangi, dan tidak lupa berterima kasih kepada mereka.

Aku sayang ayah dan ibu.
Amin.`),
P("keluarga","terkasih","original","Doa untuk Keluarga",`Tuhan Yesus,
Terima kasih untuk keluargaku. Terima kasih karena kami bisa saling menyayangi dan menemani satu sama lain.

Bantu kami untuk selalu rukun, saling mendengarkan, dan saling memaafkan ketika ada yang berbuat salah. Semoga rumah kami selalu dipenuhi kasih, sukacita, dan damai-Mu.
Amin.`),
P("teman","terkasih","original","Doa untuk Teman",`Tuhan Yesus,
Terima kasih untuk teman-teman yang hadir dalam hidupku. Bantu aku menjadi teman yang baik, yang mau berbagi, mendengarkan, dan tidak mengejek orang lain.

Jika aku dan temanku bertengkar, ajarilah kami untuk saling memaafkan. Semoga tidak ada teman yang merasa sendirian atau tidak disayangi.
Amin.`),
P("guru","terkasih","original","Doa untuk Guru",`Tuhan Yesus,
Terima kasih untuk guru-guruku yang sabar mengajar dan membimbingku. Berkatilah mereka agar selalu sehat, kuat, dan penuh sukacita.

Bantu aku untuk menghormati guru, mendengarkan saat mereka mengajar, dan belajar dengan sungguh-sungguh.
Amin.`),
P("sakit","terkasih","original","Doa untuk Orang yang Sedang Sakit",`Tuhan Yesus yang penuh kasih,
Aku berdoa untuk orang-orang yang sedang sakit. Temani mereka saat merasa lemah dan sedih. Berikan mereka kekuatan dan penghiburan.

Berkatilah juga dokter, perawat, dan keluarga yang merawat mereka. Semoga mereka merasakan kasih dan kehadiran-Mu.
Amin.`),
P("meninggal","terkasih","original","Doa untuk Orang yang Telah Meninggal",`Tuhan Yesus,
Hari ini aku berdoa untuk orang-orang yang telah meninggal dunia, terutama mereka yang aku kasihi.

Terimalah mereka dalam kasih-Mu. Ampunilah dosa-dosa mereka dan berikanlah istirahat kekal dalam damai-Mu.

Semoga aku selalu mengenang mereka dengan penuh kasih.
Amin.`),

P("menyambut-natal","natal","original","Doa Menyambut Natal",`Tuhan Yesus,
Sebentar lagi kita merayakan hari kelahiran-Mu. Aku sangat bersukacita karena Engkau datang ke dunia untuk membawa kasih dan keselamatan.

Bantu aku mempersiapkan hatiku, bukan hanya rumah dan pohon Natal. Ajari aku untuk lebih sabar, mau berbagi, dan menyayangi sesama.

Selamat datang, Yesus, di hatiku.
Amin.`),
P("bayi-yesus","natal","original","Doa di Hadapan Bayi Yesus",`Yesus kecil yang terkasih,
Aku datang untuk menyambut-Mu dengan hati yang gembira. Engkau lahir dalam kesederhanaan, tetapi membawa kasih yang begitu besar bagi dunia.

Aku ingin belajar menjadi anak yang penuh kasih seperti-Mu. Bantu aku untuk menyayangi orang lain, bahkan ketika itu tidak mudah.

Aku mengasihi-Mu, Yesus.
Amin.`),
P("syukur-natal","natal","original","Doa Syukur atas Kelahiran Yesus",`Tuhan Yesus,
Terima kasih karena Engkau rela datang ke dunia dan menjadi dekat dengan kami. Kelahiran-Mu membawa harapan dan sukacita bagi semua orang.

Semoga Natal ini membuat hatiku semakin penuh kasih. Bantu aku untuk berbagi kebahagiaan dengan keluarga, teman, dan mereka yang membutuhkan.

Terima kasih, Yesus, atas hadiah kasih-Mu.
Amin.`)
];
