const muscular = {
  id: "muscular",
  name: "Hệ cơ người",
  overview: `
Hệ cơ là hệ cơ quan đảm nhiệm chức năng vận động của cơ thể.
Ở người có hơn 600 cơ, chiếm khoảng 40–45% khối lượng cơ thể.
Hệ cơ phối hợp chặt chẽ với hệ xương và hệ thần kinh để tạo ra các cử động từ đơn giản đến phức tạp.
`,

  totalMuscles: {
    approximate: 600,
    note: "Số lượng cơ có thể thay đổi nhẹ tùy cách phân loại."
  },

  sections: [
    {
      title: "I. Phân loại hệ cơ",
      content: [
        {
          name: "1. Cơ vân (cơ xương)",
          description: `
Cơ vân là loại cơ bám vào xương, hoạt động theo ý muốn.
Sợi cơ có vân ngang rõ rệt khi quan sát dưới kính hiển vi.
`,
          details: {
            control: "Hoạt động theo ý muốn",
            location: "Bám vào xương thông qua gân",
            function: [
              "Vận động cơ thể",
              "Giữ tư thế",
              "Sinh nhiệt cho cơ thể"
            ],
            examples: [
              "Cơ nhị đầu cánh tay",
              "Cơ tam đầu cánh tay",
              "Cơ đùi",
              "Cơ bụng"
            ]
          }
        },

        {
          name: "2. Cơ trơn",
          description: `
Cơ trơn là loại cơ không có vân ngang, hoạt động không theo ý muốn.
Thường nằm trong thành các cơ quan nội tạng.
`,
          details: {
            control: "Không theo ý muốn",
            location: [
              "Thành ruột",
              "Thành dạ dày",
              "Mạch máu",
              "Tử cung",
              "Bàng quang"
            ],
            function: [
              "Đẩy thức ăn trong ống tiêu hóa",
              "Điều hòa đường kính mạch máu",
              "Tham gia bài tiết và sinh sản"
            ]
          }
        },

        {
          name: "3. Cơ tim",
          description: `
Cơ tim là loại cơ đặc biệt chỉ có ở tim.
Có vân ngang nhưng hoạt động không theo ý muốn.
`,
          details: {
            control: "Không theo ý muốn",
            location: "Thành tim",
            function: [
              "Co bóp nhịp nhàng để bơm máu",
              "Duy trì tuần hoàn máu suốt đời"
            ],
            special: [
              "Hoạt động tự động",
              "Không mệt mỏi",
              "Có đĩa xen kẽ"
            ]
          }
        }
      ]
    },

    {
      title: "II. Cấu tạo của cơ",
      content: [
        {
          name: "1. Cấu tạo đại thể của cơ vân",
          description: `
Một cơ vân điển hình gồm:
- Thân cơ
- Gân cơ
`,
          details: {
            muscleBody: "Phần phình to, chứa các sợi cơ",
            tendon: "Mô liên kết chắc, bám cơ vào xương",
            coverings: [
              "Mạc ngoài cơ",
              "Mạc bó cơ",
              "Mạc sợi cơ"
            ]
          }
        },

        {
          name: "2. Cấu tạo vi thể của sợi cơ",
          description: `
Sợi cơ là một tế bào cơ dài, chứa nhiều nhân.
Bên trong có các tơ cơ tạo nên vân ngang.
`,
          details: {
            cellStructure: [
              "Màng sợi cơ (sarcolemma)",
              "Bào tương (sarcoplasm)",
              "Nhiều nhân nằm sát màng"
            ],
            myofibrils: {
              description: "Các sợi tơ cơ nằm song song",
              components: [
                "Actin (tơ mảnh)",
                "Myosin (tơ dày)"
              ]
            },
            sarcomere: `
Đơn vị cấu trúc và chức năng của sợi cơ,
giới hạn bởi hai vạch Z.
`
          }
        }
      ]
    },

    {
      title: "III. Cơ chế co cơ",
      content: [
        {
          name: "1. Nguyên lý co cơ",
          description: `
Cơ co được là do sự trượt lên nhau của các sợi actin và myosin.
`,
          details: {
            steps: [
              "Xung thần kinh truyền đến cơ",
              "Giải phóng ion Ca²⁺",
              "Actin trượt lên myosin",
              "Sarcomere ngắn lại → cơ co"
            ],
            energy: "Năng lượng cho co cơ lấy từ ATP"
          }
        },

        {
          name: "2. Sự mệt cơ",
          description: `
Mệt cơ xảy ra khi cơ hoạt động kéo dài.
`,
          details: {
            causes: [
              "Thiếu oxy",
              "Tích tụ axit lactic",
              "Cạn kiệt ATP"
            ],
            recovery: "Nghỉ ngơi giúp cơ hồi phục"
          }
        }
      ]
    },

    {
      title: "IV. Các nhóm cơ chính trong cơ thể",
      content: [
        {
          name: "1. Cơ đầu và cổ",
          items: [
            "Cơ nhai",
            "Cơ thái dương",
            "Cơ cổ"
          ]
        },
        {
          name: "2. Cơ thân",
          items: [
            "Cơ ngực",
            "Cơ lưng",
            "Cơ bụng",
            "Cơ hoành"
          ]
        },
        {
          name: "3. Cơ chi",
          items: [
            "Cơ cánh tay",
            "Cơ cẳng tay",
            "Cơ đùi",
            "Cơ cẳng chân"
          ]
        }
      ]
    },

    {
      title: "V. Chức năng của hệ cơ",
      content: [
        "Vận động cơ thể",
        "Giữ tư thế và dáng đứng",
        "Bảo vệ các cơ quan nội tạng",
        "Sinh nhiệt duy trì thân nhiệt"
      ]
    },

    {
      title: "VI. Ý nghĩa sinh học",
      content: [
        "Giúp con người lao động và sinh hoạt",
        "Cho phép vận động tinh vi",
        "Phối hợp với hệ thần kinh tạo phản xạ"
      ]
    }
  ]
};

export default muscular;
