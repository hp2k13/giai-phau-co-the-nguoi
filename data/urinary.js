const urinary = {
  id: "urinary",
  name: "Hệ bài tiết (hệ tiết niệu)",
  overview: `
Hệ bài tiết có chức năng lọc máu, loại bỏ các chất thải chuyển hóa,
điều hòa nước, muối khoáng và duy trì cân bằng nội môi.
Hệ này gồm thận, niệu quản, bàng quang và niệu đạo.
`,

  sections: [
    {
      title: "I. Thận",
      content: [
        {
          name: "1. Vị trí và hình dạng",
          description: `
Thận là cơ quan chính của hệ bài tiết,
nằm ở hai bên cột sống thắt lưng.
`,
          details: {
            number: 2,
            shape: "Hình hạt đậu",
            size: "≈ 10–12 cm",
            weight: "≈ 120–170 g"
          }
        },
        {
          name: "2. Cấu tạo đại thể của thận",
          details: {
            parts: [
              "Vỏ thận",
              "Tủy thận",
              "Bể thận"
            ],
            function: {
              cortex: "Chứa cầu thận và ống lượn",
              medulla: "Chứa quai Henle và ống góp",
              pelvis: "Thu nước tiểu"
            }
          }
        },
        {
          name: "3. Cấu tạo vi thể – nephron",
          description: `
Nephron là đơn vị cấu trúc và chức năng của thận.
`,
          details: {
            count: "≈ 1 triệu nephron / thận",
            components: [
              "Cầu thận",
              "Bao Bowman",
              "Ống lượn gần",
              "Quai Henle",
              "Ống lượn xa",
              "Ống góp"
            ],
            function: [
              "Lọc máu",
              "Tái hấp thu",
              "Bài tiết"
            ]
          }
        }
      ]
    },

    {
      title: "II. Đường dẫn nước tiểu",
      content: [
        {
          name: "1. Niệu quản",
          details: {
            number: 2,
            length: "≈ 25–30 cm",
            function: "Dẫn nước tiểu từ thận xuống bàng quang"
          }
        },
        {
          name: "2. Bàng quang",
          details: {
            structure: "Túi cơ trơn",
            capacity: "≈ 300–500 ml",
            function: "Chứa nước tiểu tạm thời"
          }
        },
        {
          name: "3. Niệu đạo",
          details: {
            function: "Dẫn nước tiểu ra ngoài",
            note: "Chiều dài khác nhau giữa nam và nữ"
          }
        }
      ]
    },

    {
      title: "III. Chức năng hệ bài tiết",
      content: [
        "Loại bỏ chất thải nitơ (urê)",
        "Điều hòa nước và muối khoáng",
        "Duy trì cân bằng pH",
        "Ổn định huyết áp"
      ]
    }
  ]
};

export default urinary;
