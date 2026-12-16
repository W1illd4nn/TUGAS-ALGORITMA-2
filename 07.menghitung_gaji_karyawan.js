const prompt = require(`prompt-sync`)()
let jumlahKaryawan = Number(prompt("Masukkan jumlah karyawan :"))

let totalGaji = 0

for (let i = 1; i <= jumlahKaryawan; i++) {
    let jamKerja = Number(prompt(`Jam kerja karyawan ${i} :`))
    let gaji = 0

    if (jamKerja > 7) {
        let jamLembur = jamKerja - 7

        gaji = (7 * 10000) + (jamLembur * 15000)
    } else {
        gaji = jamKerja * 10000
    }

    console.log(`Total Gaji: Rp${gaji.toLocaleString("id-ID")}`)
    totalGaji = totalGaji + gaji
}

console.log("---------------------------------")
console.log(`Total Gaji karyawan: Rp${totalGaji.toLocaleString("id-ID")}`)