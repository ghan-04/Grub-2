function buatTeh(input) {
  return new Promise((resolve, reject) => {
    console.log("Sedang merebus air...(tunggu 2 detik)");
    
    setTimeout(() => {
      if (input === "Gula Batu") {
        resolve("Teh Gula Batu Siap");
      } else {
        reject("Maaf, gula habis");
      }
    }, 2000); // 2000 ms = 2 detik
  });
}

// Contoh penggunaan
buatTeh("Gula Batu")
  .then(result => console.log(result))
  .catch(error => console.log(error));
