// script.js

const form = document.getElementById('formMahasiswa');
const tabel = document.getElementById('tabelMahasiswa');
const dataMahasiswa = [];

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nama = document.getElementById('nama').value.trim();
  const nim = document.getElementById('nim').value.trim();
  const semester = document.getElementById('semester').value.trim();
  const prodi = document.getElementById('prodi').value.trim();
  const email = document.getElementById('email').value.trim();

  const mahasiswa = { nama, nim, semester, prodi, email };
  dataMahasiswa.push(mahasiswa);

  console.log("Data Mahasiswa:", dataMahasiswa);
  tampilkanData();
  form.reset();
});

function tampilkanData() {
  tabel.innerHTML = dataMahasiswa.map((mhs, i) => `
    <tr class="border">
      <td class="border px-3 py-1 text-center">${i + 1}</td>
      <td class="border px-3 py-1">${mhs.nama}</td>
      <td class="border px-3 py-1">
        <div>Prodi: ${mhs.prodi}</div>
        <div>Semester: ${mhs.semester}</div>
      </td>
    </tr>
  `).join('');
}
