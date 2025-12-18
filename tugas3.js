async function getTodo() {
    console.log("Sedang mengambil data ...");
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data = await response.json();
    console.log("Judul Todo:", data.title);
  } catch (error) {
    console.log("Terjadi kesalahan:", error);
  }
  console.log("-----Proses Selesai------");
}

// Panggil fungsi
getTodo();
