const reproductive = {
  id: "reproductive",
  name: "Hệ sinh dục người",
  overview: `
Hệ sinh dục có chức năng sinh sản, duy trì nòi giống
và sản xuất hormone sinh dục.
Hệ sinh dục nam và nữ có cấu tạo và chức năng khác nhau.
`,

  sections: [
    {
      title: "I. Hệ sinh dục nam",
      content: [
        {
          name: "1. Tinh hoàn",
          description: `
Tinh hoàn là tuyến sinh dục nam.
`,
          details: {
            number: 2,
            location: "Bìu",
            structure: [
              "Ống sinh tinh",
              "Mô kẽ"
            ],
            function: [
              "Sản xuất tinh trùng",
              "Tiết testosterone"
            ]
          }
        },
        {
          name: "2. Đường dẫn tinh",
          details: {
            parts: [
              "Mào tinh",
              "Ống dẫn tinh",
              "Niệu đạo"
            ],
            function: "Dẫn tinh trùng ra ngoài"
          }
        },
        {
          name: "3. Các tuyến phụ",
          details: {
            glands: [
              "Túi tinh",
              "Tuyến tiền liệt",
              "Tuyến hành niệu đạo"
            ],
            function: "Tiết dịch tạo tinh dịch"
          }
        }
      ]
    },

    {
      title: "II. Hệ sinh dục nữ",
      content: [
        {
          name: "1. Buồng trứng",
          description: `
Buồng trứng là tuyến sinh dục nữ.
`,
          details: {
            number: 2,
            function: [
              "Sản xuất trứng",
              "Tiết estrogen và progesterone"
            ]
          }
        },
        {
          name: "2. Đường sinh dục",
          details: {
            parts: [
              "Ống dẫn trứng",
              "Tử cung",
              "Âm đạo"
            ],
            functions: {
              uterus: "Nơi thai phát triển",
              oviduct: "Nơi thụ tinh",
              vagina: "Đường sinh sản và sinh con"
            }
          }
        },
        {
          name: "3. Cơ quan sinh dục ngoài",
          details: {
            parts: [
              "Môi lớn",
              "Môi bé",
              "Âm vật"
            ],
            function: "Bảo vệ cơ quan sinh dục trong"
          }
        }
      ]
    },

    {
      title: "III. Chức năng hệ sinh dục",
      content: [
        "Sinh sản",
        "Duy trì nòi giống",
        "Tiết hormone sinh dục",
        "Ảnh hưởng đến đặc điểm sinh dục thứ cấp"
      ]
    }
  ]
};

export default reproductive;
