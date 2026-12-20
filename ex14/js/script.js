const danhSachKyQuan = [
    {
        ten: "Vịnh Hạ Long",
        moTa: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        anh: "images/1-vinh-ha-long.jpg"
    },
    {
        ten: "Hang Sơn Đoòng",
        moTa: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        anh: "images/2-son-doong.jpg"
    },
    {
        ten: "Thác Bản Giốc",
        moTa: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        anh: "images/3-thac-ban-gioc.jpg"
    },
    {
        ten: "Fansipan",
        moTa: "“Nóc nhà Đông Dương”, cao 3.147 m, thuộc tỉnh Lào Cai.",
        anh: "images/4-fansipan.jpg"
    },
    {
        ten: "Đồng bằng sông Cửu Long",
        moTa: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        anh: "images/5-mekong.jpg"
    },
    {
        ten: "Động Phong Nha",
        moTa: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        anh: "images/6-phongnha.jpg"
    }
];

const luoi = document.getElementById("luoi-kỳ-quan");

luoi.innerHTML = danhSachKyQuan.map(function (kyQuan, viTri) {
    return `
        <figure class="the-kỳ-quan">
            <img src="${kyQuan.anh}" alt="${kyQuan.ten}">
            <figcaption>
                <strong>${viTri + 1}. ${kyQuan.ten}</strong>
                <span>${kyQuan.moTa}</span>
            </figcaption>
        </figure>
    `;
}).join("");