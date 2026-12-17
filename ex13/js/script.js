const chuSo = [
    document.getElementById("gio-hang-chuc"),
    document.getElementById("gio-hang-donvi"),
    document.getElementById("phut-hang-chuc"),
    document.getElementById("phut-hang-donvi"),
    document.getElementById("giay-hang-chuc"),
    document.getElementById("giay-hang-donvi")
];

const loiChao = document.getElementById("loi-chao");

function capNhapDongHo() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    const giaTri = [
        Math.floor(gio / 10),
        gio % 10,
        Math.floor(phut / 10),
        phut % 10,
        Math.floor(giay / 10),
        giay % 10
    ];

    giaTri.forEach(function (so, viTri) {
        chuSo[viTri].src = `images/${String(so).padStart(2, "0")}.gif`;
    });

    if (gio < 12) {
        loiChao.textContent = "Chào buổi sáng";
    } else if (gio < 18) {
        loiChao.textContent = "Chào buổi chiều";
    } else {
        loiChao.textContent = "Chào buổi tối";
    }
}

capNhapDongHo();
setInterval(capNhapDongHo, 1000);