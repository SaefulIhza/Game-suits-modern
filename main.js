const pilihan = ["gunting", "kertas", "batu"];
let skorPemain = 0;
let skorKomputer = 0;
let ronde = 1;
let totalRonde = 3;

while(ronde <= totalRonde) {
   let inputUser = prompt(`===== Ronde ${ronde} ===== \n \n silahkan masukkan salah satu dari : gunting, batu, dan kertas`)
 

   if(inputUser === null) {
    if(confirm(`apakah anda ingin berhenti bermain?`)) {
        alert(`terimakasih sudah bermain, see you next time !!`);
        break;
    } else {
        continue;
    }
   }

   inputUser = inputUser.toLowerCase().trim();

   if(!pilihan.includes(inputUser)) {
    alert(`kamu hanya boleh memasukkan gunting, batu, dan kertas. Tidak boleh memasukkan ${inputUser}`);
    continue;
   }

   const inputKomputer = pilihan[Math.floor(Math.random() * 3)];

   let hasil = "";
   let detailPertandingan = `kamu memilih : ${inputUser} \n komputer memilih : ${inputKomputer} \n \n Info Hasil : ` 

   if(inputKomputer === inputKomputer) {
    hasil += 'jawaban kamu dan komputer sama'
    detailPertandingan += hasil
   } else if (
       (inputUser === "gunting" && inputKomputer === "kertas") ||
       (inputUser === "batu" && inputKomputer === "gunting") ||
       (inputUser === "kertas" && inputKomputer === "batu")
   ) {
    hasil += 'Kamu Menang dan Komputer kalah';
    detailPertandingan += hasil;
    skorPemain++
   } else {
    hasil += 'Kamu Kalah dan Komputer menang';
    detailPertandingan += hasil
    skorKomputer++
   }

   alert(detailPertandingan);

   const rondeSekarang = totalRonde - ronde;
   
   if(skorPemain > skorKomputer + rondeSekarang) {
    alert(`Permainan Berakhir Karena Pemain Sudah Unggul ${skorPemain} dari komputer`)
    break;
   } else if(skorKomputer > skorPemain+ rondeSekarang) {
    alert(`Permainan Berakhir Karena Komputer Sudah Unggul ${skorKomputer} dari pemain`)
    break;
}  
    ronde++
}

let hasilAkhir = `
====================
    Hasil Akhir
====================

Skor Pemain : ${skorPemain},
Skor Komputer : ${skorKomputer} \n
`

if(skorPemain > skorKomputer) {
    hasilAkhir += `Selamat Pemain Kamu Pemenangnya dengan skor unggul ${skorPemain}`
   
} else if (skorKomputer > skorPemain) {
    hasilAkhir `Selamat Komputer Kamu Pemenangnya dengan skor unggul ${skorKomputer}`
} else  {
    hasilAkhir += `Selamat Pemain dan Komputer dengan skor imbang`
}

alert(hasilAkhir)
