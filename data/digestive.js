const digestive = {
  id: "digestive",
  name: "Hệ tiêu hóa người",
  overview: `
Hệ tiêu hóa có chức năng tiếp nhận thức ăn, biến đổi thức ăn
thành các chất dinh dưỡng đơn giản để cơ thể hấp thụ,
đồng thời thải bỏ các chất không tiêu hóa được.
Hệ tiêu hóa gồm ống tiêu hóa và các tuyến tiêu hóa.
`,

  sections: [
    {
      title: "I. Ống tiêu hóa",
      content: [
        {
          name: "1. Khoang miệng",
          description: `
Là nơi bắt đầu của quá trình tiêu hóa.
`,
          details: {
            teeth: {
              total: 32,
              types: [
                "Răng cửa (cắt thức ăn)",
                "Răng nanh (xé)",
                "Răng hàm nhỏ và lớn (nghiền)"
              ]
            },
            tongue: {
              structure: "Cơ vân",
              function: [
                "Đảo trộn thức ăn",
                "Giúp nuốt",
                "Vị giác"
              ]
            },
            saliva: {
              gland: "Tuyến nước bọt",
              enzyme: "Amylase",
              function: "Tiêu hóa tinh bột"
            }
          }
        },

        {
          name: "2. Thực quản",
          description: `
Ống cơ nối khoang miệng với dạ dày.
`,
          details: {
            length: "≈ 25 cm",
            function: "Đưa thức ăn xuống dạ dày nhờ nhu động"
          }
        },

        {
          name: "3. Dạ dày",
          description: `
Là túi cơ lớn, nơi tiêu hóa protein chủ yếu.
`,
          details: {
            structure: [
              "Lớp cơ trơn dày",
              "Niêm mạc có tuyến vị"
            ],
            gastricJuice: {
              enzyme: "Pepsin",
              acid: "HCl",
              function: [
                "Diệt vi khuẩn",
                "Hoạt hóa enzyme"
              ]
            }
          }
        },

        {
          name: "4. Ruột non",
          description: `
Nơi tiêu hóa hoàn toàn và hấp thụ chất dinh dưỡng.
`,
          details: {
            length: "≈ 6 – 7 m",
            parts: ["Tá tràng", "Hỗng tràng", "Hồi tràng"],
            villi: {
              structure: "Lông ruột",
              function: "Tăng diện tích hấp thụ"
            }
          }
        },

        {
          name: "5. Ruột già",
          description: `
Nơi hấp thụ nước và tạo phân.
`,
          details: {
            length: "≈ 1,5 m",
            parts: [
              "Manh tràng",
              "Đại tràng",
              "Trực tràng"
            ]
          }
        }
      ]
    },

    {
      title: "II. Các tuyến tiêu hóa",
      content: [
        {
          name: "1. Gan",
          details: {
            weight: "≈ 1,2 – 1,5 kg",
            bile: "Mật",
            function: [
              "Nhũ tương hóa lipid",
              "Khử độc",
              "Dự trữ glycogen"
            ]
          }
        },
        {
          name: "2. Tụy",
          details: {
            juice: "Dịch tụy",
            enzymes: [
              "Amylase",
              "Trypsin",
              "Lipase"
            ],
            function: "Tiêu hóa glucid, protein, lipid"
          }
        }
      ]
    },

    {
      title: "III. Chức năng hệ tiêu hóa",
      content: [
        "Tiếp nhận thức ăn",
        "Tiêu hóa cơ học và hóa học",
        "Hấp thụ chất dinh dưỡng",
        "Thải bã"
      ]
    }
  ]
};

export default digestive;
