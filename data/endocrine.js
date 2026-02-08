const endocrine = {
  id: "endocrine",
  name: "Hệ nội tiết người",
  overview: `
Hệ nội tiết là hệ cơ quan tiết hormone trực tiếp vào máu
để điều hòa hoạt động của các cơ quan trong cơ thể.
Hormone tác động chậm nhưng kéo dài, phối hợp chặt chẽ với hệ thần kinh
để duy trì cân bằng nội môi, tăng trưởng, phát triển và sinh sản.
`,

  sections: [
    {
      title: "I. Khái quát về hormone",
      content: [
        {
          name: "Hormone là gì?",
          description: `
Hormone là các chất hóa học do tuyến nội tiết tiết ra,
được vận chuyển theo máu đến cơ quan đích để điều hòa hoạt động.
`,
          details: {
            characteristics: [
              "Tác dụng với nồng độ rất nhỏ",
              "Đặc hiệu với cơ quan đích",
              "Tác dụng chậm nhưng kéo dài"
            ],
            regulation: "Hoạt động theo cơ chế phản hồi (feedback)"
          }
        }
      ]
    },

    {
      title: "II. Các tuyến nội tiết chính",
      content: [
        {
          name: "1. Tuyến yên",
          description: `
Tuyến yên là tuyến nội tiết quan trọng nhất,
được xem là 'tuyến chủ', điều khiển hoạt động của nhiều tuyến khác.
`,
          details: {
            location: "Dưới não, gắn với vùng dưới đồi",
            size: "≈ 1 cm",
            parts: {
              anterior: {
                name: "Thùy trước",
                hormones: [
                  { name: "GH", function: "Kích thích sinh trưởng" },
                  { name: "TSH", function: "Kích thích tuyến giáp" },
                  { name: "ACTH", function: "Kích thích tuyến thượng thận" },
                  { name: "FSH", function: "Kích thích sinh tinh và phát triển nang trứng" },
                  { name: "LH", function: "Rụng trứng, tiết testosterone" }
                ]
              },
              posterior: {
                name: "Thùy sau",
                hormones: [
                  { name: "ADH", function: "Điều hòa nước trong cơ thể" },
                  { name: "Oxytocin", function: "Co tử cung, tiết sữa" }
                ]
              }
            }
          }
        },

        {
          name: "2. Tuyến giáp",
          description: `
Tuyến giáp điều hòa trao đổi chất và sinh trưởng.
`,
          details: {
            location: "Trước cổ, dưới thanh quản",
            hormones: [
              {
                name: "Thyroxin (T4)",
                function: "Tăng cường trao đổi chất"
              },
              {
                name: "Triiodothyronin (T3)",
                function: "Tác dụng mạnh hơn T4"
              }
            ],
            disorders: [
              "Bướu cổ do thiếu i-ốt",
              "Cường giáp",
              "Suy giáp"
            ]
          }
        },

        {
          name: "3. Tuyến cận giáp",
          description: `
Tuyến nhỏ nằm phía sau tuyến giáp,
điều hòa chuyển hóa canxi và photpho.
`,
          details: {
            number: 4,
            hormone: {
              name: "Parathormone (PTH)",
              function: "Tăng canxi máu"
            }
          }
        },

        {
          name: "4. Tuyến thượng thận",
          description: `
Tuyến thượng thận nằm trên mỗi quả thận.
`,
          details: {
            structure: {
              cortex: {
                name: "Vỏ thượng thận",
                hormones: [
                  "Aldosterone",
                  "Cortisol"
                ],
                function: "Điều hòa nước, muối và chuyển hóa"
              },
              medulla: {
                name: "Tủy thượng thận",
                hormones: [
                  "Adrenaline",
                  "Noradrenaline"
                ],
                function: "Phản ứng stress, tăng nhịp tim"
              }
            }
          }
        },

        {
          name: "5. Tuyến tụy (nội tiết)",
          description: `
Tụy vừa là tuyến ngoại tiết vừa là tuyến nội tiết.
`,
          details: {
            islets: "Đảo Langerhans",
            hormones: [
              {
                name: "Insulin",
                function: "Giảm đường huyết"
              },
              {
                name: "Glucagon",
                function: "Tăng đường huyết"
              }
            ],
            disorder: "Đái tháo đường"
          }
        },

        {
          name: "6. Tuyến sinh dục",
          description: `
Là tuyến nội tiết kiêm sinh dục.
`,
          details: {
            male: {
              gland: "Tinh hoàn",
              hormone: "Testosterone",
              function: "Đặc điểm sinh dục nam"
            },
            female: {
              gland: "Buồng trứng",
              hormones: ["Estrogen", "Progesterone"],
              function: "Chu kỳ kinh nguyệt, thai kỳ"
            }
          }
        }
      ]
    },

    {
      title: "III. Mối liên hệ giữa hệ thần kinh và hệ nội tiết",
      content: [
        {
          name: "Điều hòa thần kinh – nội tiết",
          description: `
Hệ thần kinh điều khiển nhanh,
hệ nội tiết điều khiển lâu dài.
Hai hệ phối hợp giúp cơ thể thích nghi với môi trường.
`
        }
      ]
    },

    {
      title: "IV. Chức năng của hệ nội tiết",
      content: [
        "Điều hòa sinh trưởng và phát triển",
        "Điều hòa trao đổi chất",
        "Điều hòa sinh sản",
        "Duy trì cân bằng nội môi"
      ]
    }
  ]
};

export default endocrine;
