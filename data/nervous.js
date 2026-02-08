const nervous = {
  id: "nervous",
  name: "Hệ thần kinh người",
  overview: `
Hệ thần kinh có vai trò điều khiển, điều hòa và phối hợp
mọi hoạt động của cơ thể.
Đây là hệ cơ quan hoạt động nhanh và chính xác nhất.
`,

  sections: [
    {
      title: "I. Phân chia hệ thần kinh",
      content: [
        {
          name: "1. Hệ thần kinh trung ương",
          description: `
Gồm não và tủy sống.
`,
          details: {
            brain: {
              parts: [
                {
                  name: "Đại não",
                  function: "Tư duy, trí nhớ, ý thức"
                },
                {
                  name: "Tiểu não",
                  function: "Phối hợp vận động, giữ thăng bằng"
                },
                {
                  name: "Trụ não",
                  function: "Điều khiển hô hấp, tim mạch"
                }
              ]
            },
            spinalCord: {
              function: [
                "Dẫn truyền xung thần kinh",
                "Trung khu phản xạ"
              ]
            }
          }
        },

        {
          name: "2. Hệ thần kinh ngoại biên",
          description: `
Gồm các dây thần kinh và hạch thần kinh.
`,
          details: {
            nerves: {
              cranial: 12,
              spinal: 31
            }
          }
        }
      ]
    },

    {
      title: "II. Cấu tạo tế bào thần kinh (Neuron)",
      content: [
        {
          name: "1. Thân neuron",
          description: `
Chứa nhân và bào quan.
`
        },
        {
          name: "2. Sợi nhánh",
          description: "Dẫn truyền xung thần kinh về thân"
        },
        {
          name: "3. Sợi trục",
          description: `
Dẫn truyền xung thần kinh đi xa,
có thể dài đến hơn 1m.
`
        }
      ]
    },

    {
      title: "III. Cung phản xạ",
      content: [
        {
          name: "Thành phần",
          items: [
            "Cơ quan thụ cảm",
            "Neuron hướng tâm",
            "Neuron trung gian",
            "Neuron li tâm",
            "Cơ quan đáp ứng"
          ]
        }
      ]
    },

    {
      title: "IV. Chức năng hệ thần kinh",
      content: [
        "Tiếp nhận kích thích",
        "Xử lý thông tin",
        "Điều khiển hoạt động cơ thể",
        "Tạo phản xạ"
      ]
    }
  ]
};

export default nervous;
