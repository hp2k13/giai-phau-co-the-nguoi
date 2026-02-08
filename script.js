// =========================
// IMPORT DỮ LIỆU CÁC HỆ CƠ QUAN
// =========================
import skeletal from "./data/skeletal.js";
import muscular from "./data/muscular.js";
import circulatory from "./data/circulatory.js";
import nervous from "./data/nervous.js";
import digestive from "./data/digestive.js";
import respiratory from "./data/respiratory.js";
import urinary from "./data/urinary.js";
import reproductive from "./data/reproductive.js";
import endocrine from "./data/endocrine.js";

// Danh sách hệ cơ quan
const danhSachHe = [
  skeletal,
  muscular,
  circulatory,
  nervous,
  digestive,
  respiratory,
  urinary,
  reproductive,
  endocrine
];

// Lấy phần tử HTML
const menu = document.getElementById("menu");
const content = document.getElementById("content");

/* =========================
   TỪ ĐIỂN HIỂN THỊ TIẾNG VIỆT
========================= */
const tuDien = {
  structure: "Cấu tạo",
  function: "Chức năng",
  description: "Mô tả",
  items: "Thành phần",
  note: "Ghi chú",
  role: "Vai trò",
  location: "Vị trí",
  example: "Ví dụ",
  process: "Quá trình",
  importance: "Ý nghĩa",
  type: "Phân loại"
};

/* =========================
   HÀM HỖ TRỢ
========================= */

// Hiển thị danh sách
function hienThiDanhSach(tieuDe, mang) {
  let html = `<p><strong>${tieuDe}</strong></p><ul>`;
  mang.forEach(v => {
    html += `<li>${v}</li>`;
  });
  html += `</ul>`;
  return html;
}

// Hiển thị object chi tiết (KHÔNG BAO GIỜ LỘ KEY)
function hienThiChiTiet(doiTuong) {
  let html = `<ul>`;

  for (const khoa in doiTuong) {
    // Nếu không có trong từ điển → dùng nhãn chung
    const tieuDe = tuDien[khoa] || "Thông tin";

    const giaTri = doiTuong[khoa];

    if (typeof giaTri === "string" || typeof giaTri === "number") {
      html += `<li><strong>${tieuDe}:</strong> ${giaTri}</li>`;
    }
    else if (Array.isArray(giaTri)) {
      html += `<li><strong>${tieuDe}:</strong><ul>`;
      giaTri.forEach(v => {
        html += `<li>${v}</li>`;
      });
      html += `</ul></li>`;
    }
  }

  html += `</ul>`;
  return html;
}

/* =========================
   HIỂN THỊ HỆ CƠ QUAN
========================= */

function hienThiHe(he) {
  let html = "";

  // Tên hệ
  html += `<h1>${he.name}</h1>`;
  if (he.overview) {
    html += `<p class="overview">${he.overview}</p>`;
  }

  he.sections.forEach(muc => {
    html += `
      <div class="section">
        <h2>${muc.title}</h2>
    `;

    muc.content.forEach(noiDung => {
      html += `<div class="card">`;

      if (typeof noiDung === "string") {
        html += `<p>${noiDung}</p>`;
      } 
      else {
        if (noiDung.name) {
          html += `<h3>${noiDung.name}</h3>`;
        }

        if (noiDung.description) {
          html += `<p>${noiDung.description}</p>`;
        }

        if (Array.isArray(noiDung.structure)) {
          html += hienThiDanhSach("Cấu tạo", noiDung.structure);
        }

        if (Array.isArray(noiDung.function)) {
          html += hienThiDanhSach("Chức năng", noiDung.function);
        }

        if (Array.isArray(noiDung.items)) {
          html += hienThiDanhSach("Thành phần", noiDung.items);
        }

        if (noiDung.details && typeof noiDung.details === "object") {
          html += hienThiChiTiet(noiDung.details);
        }

        if (noiDung.note) {
          html += `<p><em>${noiDung.note}</em></p>`;
        }
      }

      html += `</div>`;
    });

    html += `</div>`;
  });

  content.innerHTML = html;
}

/* =========================
   MENU
========================= */

danhSachHe.forEach(he => {
  const nut = document.createElement("button");
  nut.textContent = he.name;
  nut.onclick = () => hienThiHe(he);
  menu.appendChild(nut);
});

// Mặc định
hienThiHe(skeletal);
