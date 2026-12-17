const formNgay = document.getElementById("form-ngay");
const oNgay = document.getElementById("ngay");
const oThang = document.getElementById("thang");
const oNam = document.getElementById("nam");

const hienThiNgay = document.getElementById("ngay-hien-thi");
const hienThiThang = document.getElementById("thang-hien-thi");
const hienThiNam = document.getElementById("nam-hien-thi");
const hienThiThu = document.getElementById("thu-hien-thi");
const loiChao = document.getElementById("loi-chao");

function chuanHoaThu(thu) {
    if (!thu) {
        return "";
    }
    return thu.charAt(0).toUpperCase() + thu.slice(1).toLowerCase();
}

function capNhatLich(ngay, thang, nam) {
    const ngayChon = new Date(nam, thang - 1, ngay);

    if (
        ngayChon.getFullYear() !== nam ||
        ngayChon.getMonth() !== thang - 1 ||
        ngayChon.getDate() !== ngay
    ) {
        loiChao.textContent = "Ngày không hợp lệ!";
        return false;
    }

    hienThiNgay.textContent = String(ngay);
    hienThiThang.textContent = `Tháng ${thang}`;
    hienThiNam.textContent = String(nam);

    const thu = ngayChon.toLocaleDateString("vi-VN", {
        weekday: "long"
    });
    hienThiThu.textContent = chuanHoaThu(thu);

    const gio = new Date().getHours();
    if (gio < 12) {
        loiChao.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChao.textContent = "Chào buổi chiều!";
    } else {
        loiChao.textContent = "Chào buổi tối!";
    }

    return true;
}

formNgay.addEventListener("submit", function (suKien) {
    suKien.preventDefault();
    capNhatLich(
        Number(oNgay.value),
        Number(oThang.value),
        Number(oNam.value)
    );
});

capNhatLich(
    Number(oNgay.value),
    Number(oThang.value),
    Number(oNam.value)
);