const skeletal = {
  id: "skeletal",
  name: "Hệ xương người",
  overview: `
Hệ xương là hệ cơ quan có chức năng nâng đỡ, bảo vệ cơ thể và phối hợp với hệ cơ để thực hiện vận động.
Ở người trưởng thành có khoảng 206 xương, được liên kết với nhau bằng các khớp.
Hệ xương còn là nơi dự trữ khoáng chất (đặc biệt là canxi, photpho) và là nơi diễn ra quá trình tạo máu.
`,

  totalBones: {
    adult: 206,
    note: "Ở trẻ sơ sinh có khoảng 270 xương, nhiều xương sau đó dính lại khi trưởng thành."
  },

  sections: [
    {
      title: "I. Phân chia hệ xương",
      content: [
        {
          name: "1. Xương đầu (xương sọ)",
          description: `
Xương đầu gồm các xương tạo nên hộp sọ và mặt.
Chức năng chính là bảo vệ não và tạo hình khuôn mặt.
`,
          details: {
            total: 29,
            skull: {
              count: 8,
              function: "Tạo hộp sọ bảo vệ não",
              bones: [
                "Xương trán",
                "2 xương đỉnh",
                "2 xương thái dương",
                "Xương chẩm",
                "Xương bướm",
                "Xương sàng"
              ]
            },
            face: {
              count: 14,
              function: "Tạo khung mặt, hốc mắt, hốc mũi, khoang miệng",
              bones: [
                "Xương mũi",
                "Xương gò má",
                "Xương hàm trên",
                "Xương hàm dưới",
                "Xương lệ",
                "Xương khẩu cái",
                "Xương xoăn mũi dưới"
              ]
            },
            ear: {
              count: 6,
              note: "Mỗi tai có 3 xương con",
              bones: ["Xương búa", "Xương đe", "Xương bàn đạp"]
            },
            hyoid: {
              count: 1,
              function: "Nâng đỡ lưỡi và liên quan đến phát âm, nuốt"
            }
          }
        },

        {
          name: "2. Xương thân",
          description: `
Xương thân tạo trụ chính cho cơ thể, bảo vệ các cơ quan quan trọng như tim, phổi, tủy sống.
`,
          details: {
            spine: {
              name: "Cột sống",
              total: 33,
              regions: [
                { name: "Đốt sống cổ", count: 7, function: "Nâng đỡ đầu, linh hoạt cổ" },
                { name: "Đốt sống ngực", count: 12, function: "Gắn với xương sườn" },
                { name: "Đốt sống thắt lưng", count: 5, function: "Chịu lực lớn của cơ thể" },
                { name: "Đốt sống cùng", count: 5, fused: true },
                { name: "Đốt sống cụt", count: 4, fused: true }
              ],
              function: `
Bảo vệ tủy sống, giữ thẳng cơ thể và là trục vận động.
`
            },
            ribCage: {
              ribs: 24,
              sternum: 1,
              function: "Bảo vệ tim, phổi; hỗ trợ hô hấp"
            }
          }
        },

        {
          name: "3. Xương chi",
          description: `
Xương chi giúp con người thực hiện các vận động như cầm nắm, đi lại, chạy nhảy.
`,
          details: {
            upperLimb: {
              total: 64,
              parts: {
                shoulder: ["Xương đòn", "Xương bả vai"],
                arm: ["Xương cánh tay"],
                forearm: ["Xương quay", "Xương trụ"],
                hand: {
                  wrist: 8,
                  palm: 5,
                  fingers: 14
                }
              }
            },
            lowerLimb: {
              total: 62,
              parts: {
                pelvis: ["Xương chậu"],
                thigh: ["Xương đùi"],
                leg: ["Xương chày", "Xương mác"],
                foot: {
                  ankle: 7,
                  sole: 5,
                  toes: 14
                }
              }
            }
          }
        }
      ]
    },

    {
      title: "II. Cấu tạo của xương",
      content: [
        {
          name: "1. Cấu tạo đại thể",
          description: `
Một xương dài điển hình gồm:
- Đầu xương
- Thân xương
- Màng xương
`,
          details: {
            periosteum: "Màng xương chứa mạch máu và thần kinh, giúp xương phát triển và liền khi gãy",
            compactBone: "Xương cứng chắc, chịu lực",
            spongyBone: "Xương xốp có nhiều khoang rỗng",
            marrow: {
              red: "Tạo tế bào máu",
              yellow: "Dự trữ mỡ"
            }
          }
        },

        {
          name: "2. Cấu tạo vi thể",
          description: `
Xương được cấu tạo từ các mô xương với đơn vị cơ bản là hệ thống Havers.
`,
          details: {
            cells: [
              {
                name: "Tạo cốt bào (Osteoblast)",
                function: "Tạo chất nền xương mới"
              },
              {
                name: "Cốt bào (Osteocyte)",
                function: "Duy trì cấu trúc xương"
              },
              {
                name: "Hủy cốt bào (Osteoclast)",
                function: "Phá hủy mô xương cũ"
              }
            ],
            minerals: [
              "Canxi photphat",
              "Canxi cacbonat"
            ]
          }
        }
      ]
    },

    {
      title: "III. Chức năng của hệ xương",
      content: [
        "Nâng đỡ và định hình cơ thể",
        "Bảo vệ các cơ quan quan trọng",
        "Phối hợp với cơ tạo vận động",
        "Tạo máu trong tủy đỏ",
        "Dự trữ khoáng chất"
      ]
    },

    {
      title: "IV. Ý nghĩa sinh học",
      content: [
        "Giúp con người đứng thẳng và lao động",
        "Là nền tảng cho vận động tinh vi",
        "Duy trì cân bằng khoáng chất trong cơ thể"
      ]
    }
  ]
};

export default skeletal;
