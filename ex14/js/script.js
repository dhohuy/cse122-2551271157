"use strict";

(function () {
    const WONDERS = [
        {
            id: 1,
            name: "Vịnh Hạ Long",
            description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
            image: "images/1-vinh-ha-long.jpg",
            alt: "Bãi biển và hàng dừa ở Vịnh Hạ Long",
            width: 404,
            height: 212
        },
        {
            id: 2,
            name: "Hang Sơn Đoòng",
            description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
            image: "images/2-son-doong.jpg",
            alt: "Cửa hang và rừng cây trong Hang Sơn Đoòng",
            width: 404,
            height: 212
        },
        {
            id: 3,
            name: "Thác Bản Giốc",
            description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
            image: "images/3-thac-ban-gioc.jpg",
            alt: "Thác Bản Giốc hùng vĩ giữa núi non Cao Bằng",
            width: 402,
            height: 212
        },
        {
            id: 4,
            name: "Fansipan",
            description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
            image: "images/4-fansipan.jpg",
            alt: "Biển mây trên đỉnh núi Fansipan Lào Cai",
            width: 404,
            height: 212
        },
        {
            id: 5,
            name: "Đồng bằng sông Cửu Long",
            description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
            image: "images/5-mekong.jpg",
            alt: "Thuyền trên sông nước Đồng bằng sông Cửu Long",
            width: 404,
            height: 212
        },
        {
            id: 6,
            name: "Động Phong Nha",
            description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
            image: "images/6-phong-nha.jpg",
            alt: "Thạch nhũ lung linh trong Động Phong Nha",
            width: 402,
            height: 212
        }
    ];

    function renderWonders() {
        const grid = document.getElementById("wonders-grid");
        if (!grid) {
            return;
        }

        const fragment = document.createDocumentFragment();

        WONDERS.forEach(function (item) {
            const card = document.createElement("article");
            card.className = "wonder-card";

            const img = document.createElement("img");
            img.className = "wonder-image";
            img.src = item.image;
            img.alt = item.alt;
            img.width = item.width;
            img.height = item.height;
            img.decoding = "async";

            const body = document.createElement("div");
            body.className = "wonder-body";

            const title = document.createElement("h2");
            title.className = "wonder-title";
            title.textContent = item.id + ". " + item.name;

            const desc = document.createElement("p");
            desc.className = "wonder-desc";
            desc.textContent = item.description;

            body.appendChild(title);
            body.appendChild(desc);
            card.appendChild(img);
            card.appendChild(body);
            fragment.appendChild(card);
        });

        grid.appendChild(fragment);
    }

    renderWonders();
})();
