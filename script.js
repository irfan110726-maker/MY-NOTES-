
// Menampilkan catatan
document.getElementById("hasil").textContent =
    localStorage.getItem("catatan") || "Belum ada catatan.";

// Fungsi menyimpan
function simpan() {
    let data = document.getElementById("catatan").value;

    if (data === "") {
        alert("Catatan tidak boleh kosong!");
        return;
    }

    localStorage.setItem("catatan", data);

    document.getElementById("hasil").textContent = data;

    alert("Catatan berhasil disimpan!");
}

// Fungsi menghapus
function hapus() {
    localStorage.removeItem("catatan");

    document.getElementById("hasil").textContent =
        "Belum ada catatan.";

    document.getElementById("catatan").value = "";

    alert("Catatan berhasil dihapus!");
}
