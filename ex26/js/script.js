const form = document.getElementById('frmClb');
const resultBox = document.getElementById('ketQua');
const hoTenInput = document.getElementById('hoTen');
const maSvInput = document.getElementById('maSv');
const lopSelect = document.getElementById('lop');

const validateTrimmedField = (input, message) => {
  if (!input) return;
  const trimmed = input.value.trim();
  input.setCustomValidity(trimmed.length === 0 ? message : '');
};

const handleSubmit = (event) => {
  event.preventDefault();

  validateTrimmedField(hoTenInput, 'Vui lòng nhập họ và tên hợp lệ.');
  validateTrimmedField(maSvInput, 'Vui lòng nhập mã sinh viên hợp lệ.');

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const hoTen = hoTenInput.value.trim();
  const maSv = maSvInput.value.trim();
  const lop = lopSelect.value;
  const kyNangInput = form.querySelector('input[name="kn"]:checked');
  const kyNang = kyNangInput ? kyNangInput.value : '';

  resultBox.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
  resultBox.classList.remove('d-none');
};

const handleReset = () => {
  hoTenInput?.setCustomValidity('');
  maSvInput?.setCustomValidity('');
  form.classList.remove('was-validated');
  resultBox.textContent = '';
  resultBox.classList.add('d-none');
};

if (form && resultBox) {
  hoTenInput?.addEventListener('input', () => hoTenInput.setCustomValidity(''));
  maSvInput?.addEventListener('input', () => maSvInput.setCustomValidity(''));
  form.addEventListener('submit', handleSubmit);
  form.addEventListener('reset', handleReset);
}
