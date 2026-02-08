const respiratory = {
  id: "respiratory",
  name: "Hệ hô hấp người",
  overview: `
Hệ hô hấp có chức năng trao đổi khí giữa cơ thể và môi trường,
đưa oxy vào máu và thải khí CO₂ ra ngoài.
`,

  sections: [
    {
      title: "I. Đường dẫn khí",
      content: [
        {
          name: "1. Mũi",
          description: `
Cửa ngõ của hệ hô hấp.
`,
          details: {
            functions: [
              "Lọc bụi",
              "Làm ấm không khí",
              "Làm ẩm không khí"
            ],
            structure: "Niêm mạc có lông mũi"
          }
        },

        {
          name: "2. Thanh quản",
          details: {
            function: [
              "Dẫn khí",
              "Phát âm"
            ],
            special: "Có nắp thanh quản"
          }
        },

        {
          name: "3. Khí quản",
          details: {
            length: "≈ 10 – 12 cm",
            structure: "Vòng sụn chữ C",
            function: "Dẫn khí vào phổi"
          }
        },

        {
          name: "4. Phế quản",
          details: {
            branches: "Chia nhỏ nhiều lần",
            function: "Phân phối không khí"
          }
        }
      ]
    },

    {
      title: "II. Phổi",
      content: [
        {
          name: "Cấu tạo phổi",
          description: `
Phổi là cơ quan chính của hô hấp.
`,
          details: {
            lungs: {
              left: "2 thùy",
              right: "3 thùy"
            },
            alveoli: {
              count: "≈ 300 triệu",
              function: "Trao đổi khí"
            },
            capillaries: "Bao quanh phế nang"
          }
        }
      ]
    },

    {
      title: "III. Cơ chế hô hấp",
      content: [
        {
          name: "Hít vào",
          description: `
Cơ hoành co → lồng ngực nở → không khí vào phổi
`
        },
        {
          name: "Thở ra",
          description: `
Cơ hoành giãn → lồng ngực thu → không khí ra ngoài
`
        }
      ]
    },

    {
      title: "IV. Chức năng hệ hô hấp",
      content: [
        "Cung cấp oxy cho tế bào",
        "Thải CO₂",
        "Góp phần điều hòa pH máu"
      ]
    }
  ]
};

export default respiratory;
