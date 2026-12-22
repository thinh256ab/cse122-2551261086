const formThemViec = document.getElementById("form-them-viec");
const oNhapViec = document.getElementById("o-nhap-viec");
const danhSachEl = document.getElementById("danh-sach-viec");
const thongKeEl = document.getElementById("thong-ke");
const nutTheme = document.getElementById("theme-toggle");

const danhSachViec = [];
let idTiepTheo = 1;
let themeToi = false;

function capNhatThongKe() {
  const soViecChuaXong = danhSachViec.filter((viec) => !viec.hoanThanh).length;
  thongKeEl.textContent = `Còn ${soViecChuaXong} việc chưa hoàn thành`;
}

function taoMucViec(viec) {
  const muc = document.createElement("li");
  muc.dataset.id = viec.id;
  muc.classList.toggle("done", viec.hoanThanh);

  const oKiem = document.createElement("button");
  oKiem.type = "button";
  oKiem.className = "o-kiem";
  oKiem.setAttribute("role", "checkbox");
  oKiem.setAttribute("aria-checked", String(viec.hoanThanh));
  oKiem.setAttribute(
    "aria-label",
    viec.hoanThanh ? `Đánh dấu chưa hoàn thành: ${viec.ten}` : `Đánh dấu hoàn thành: ${viec.ten}`,
  );

  const tenViec = document.createElement("span");
  tenViec.className = "ten-viec";
  tenViec.textContent = viec.ten;

  const nutXoa = document.createElement("button");
  nutXoa.type = "button";
  nutXoa.className = "nut-xoa";
  nutXoa.textContent = "Xoá";
  nutXoa.setAttribute("aria-label", `Xóa công việc: ${viec.ten}`);

  muc.append(oKiem, tenViec, nutXoa);
  return muc;
}

function hienThiDanhSach() {
  const fragment = document.createDocumentFragment();

  if (danhSachViec.length === 0) {
    const thongBao = document.createElement("li");
    thongBao.className = "danh-sach-trong";
    thongBao.textContent = "Chưa có công việc nào. Hãy thêm việc cần làm!";
    fragment.appendChild(thongBao);
  } else {
    danhSachViec.forEach((viec) => fragment.appendChild(taoMucViec(viec)));
  }

  danhSachEl.replaceChildren(fragment);
  capNhatThongKe();
}

function themViec(ten) {
  danhSachViec.push({
    id: idTiepTheo,
    ten,
    hoanThanh: false,
  });
  idTiepTheo += 1;
  hienThiDanhSach();
}

function xuLySubmit(event) {
  event.preventDefault();
  const tenViec = oNhapViec.value.trim();

  if (!tenViec) {
    oNhapViec.setCustomValidity("Vui lòng nhập tên công việc.");
    oNhapViec.reportValidity();
    oNhapViec.focus();
    return;
  }

  oNhapViec.setCustomValidity("");
  themViec(tenViec);
  formThemViec.reset();
  oNhapViec.focus();
}

function xuLyDanhSach(event) {
  const muc = event.target.closest("li[data-id]");
  if (!muc) return;

  const id = Number(muc.dataset.id);
  const viTri = danhSachViec.findIndex((viec) => viec.id === id);
  if (viTri === -1) return;

  if (event.target.closest(".nut-xoa")) {
    danhSachViec.splice(viTri, 1);
  } else {
    danhSachViec[viTri].hoanThanh = !danhSachViec[viTri].hoanThanh;
  }

  hienThiDanhSach();
}

function capNhatTheme() {
  document.documentElement.dataset.theme = themeToi ? "dark" : "light";
  nutTheme.setAttribute("aria-pressed", String(themeToi));
  nutTheme.querySelector(".theme-icon").textContent = themeToi ? "☀️" : "🌙";
  nutTheme.querySelector(".theme-label").textContent = themeToi ? "Sáng" : "Tối";
}

formThemViec.addEventListener("submit", xuLySubmit);
oNhapViec.addEventListener("input", () => oNhapViec.setCustomValidity(""));
danhSachEl.addEventListener("click", xuLyDanhSach);
nutTheme.addEventListener("click", () => {
  themeToi = !themeToi;
  capNhatTheme();
});

hienThiDanhSach();
capNhatTheme();