const form = document.getElementById('frmClb');
const resultBox = document.getElementById('ketQua');

const handleSubmit = (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const hoTen = document.getElementById('hoTen').value.trim();
  const maSv = document.getElementById('maSv').value.trim();
  const lop = document.getElementById('lop').value;
  const kyNangInput = form.querySelector('input[name="kn"]:checked');
  const kyNang = kyNangInput ? kyNangInput.value : '';

  resultBox.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
  resultBox.classList.remove('d-none');
};

const handleReset = () => {
  resultBox.textContent = '';
  resultBox.classList.add('d-none');
};

if (form && resultBox) {
  form.addEventListener('submit', handleSubmit);
  form.addEventListener('reset', handleReset);
}
