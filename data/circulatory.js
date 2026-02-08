const circulatory = {
  id: "circulatory",
  name: "Hệ tuần hoàn người",
  overview: `
Hệ tuần hoàn có chức năng vận chuyển máu, oxy, chất dinh dưỡng,
hormone và các chất thải trong cơ thể.
Hệ này gồm tim, máu và hệ mạch (động mạch, tĩnh mạch, mao mạch).
`,

  bloodVolume: {
    adult: "4,5 – 5,5 lít",
    note: "Phụ thuộc giới tính, cân nặng và thể trạng"
  },

  sections: [
    {
      title: "I. Tim",
      content: [
        {
          name: "1. Vị trí và hình dạng",
          description: `
Tim nằm trong lồng ngực, hơi lệch sang trái,
giữa hai phổi, phía trên cơ hoành.
`,
          details: {
            size: "Xấp xỉ nắm tay người",
            weight: "250–300g"
          }
        },
        {
          name: "2. Cấu tạo tim",
          description: `
Tim gồm 4 ngăn, được chia bởi vách tim.
`,
          details: {
            chambers: [
              { name: "Tâm nhĩ phải", function: "Nhận máu từ tĩnh mạch chủ" },
              { name: "Tâm nhĩ trái", function: "Nhận máu từ phổi" },
              { name: "Tâm thất phải", function: "Bơm máu lên phổi" },
              { name: "Tâm thất trái", function: "Bơm máu đi toàn cơ thể" }
            ],
            valves: [
              "Van hai lá",
              "Van ba lá",
              "Van động mạch phổi",
              "Van động mạch chủ"
            ],
            wall: {
              epicardium: "Ngoại tâm mạc",
              myocardium: "Cơ tim – lớp dày nhất",
              endocardium: "Nội tâm mạc"
            }
          }
        }
      ]
    },

    {
      title: "II. Mạch máu",
      content: [
        {
          name: "1. Động mạch",
          description: `
Đưa máu từ tim đi nuôi cơ thể.
`,
          details: {
            structure: [
              "Thành dày",
              "Đàn hồi tốt",
              "Không có van"
            ],
            example: "Động mạch chủ"
          }
        },
        {
          name: "2. Tĩnh mạch",
          description: `
Đưa máu từ các cơ quan về tim.
`,
          details: {
            structure: [
              "Thành mỏng hơn động mạch",
              "Có van một chiều"
            ],
            example: "Tĩnh mạch chủ trên, dưới"
          }
        },
        {
          name: "3. Mao mạch",
          description: `
Mạch máu nhỏ nhất, nơi trao đổi chất.
`,
          details: {
            wall: "Chỉ gồm 1 lớp tế bào",
            function: "Trao đổi oxy, CO₂, chất dinh dưỡng"
          }
        }
      ]
    },

    {
      title: "III. Máu",
      content: [
        {
          name: "1. Huyết tương",
          description: `
Chiếm khoảng 55% thể tích máu.
`,
          details: {
            components: [
              "Nước (~90%)",
              "Protein",
              "Muối khoáng",
              "Hormone"
            ]
          }
        },
        {
          name: "2. Các tế bào máu",
          details: {
            redCells: {
              name: "Hồng cầu",
              count: "≈ 5 triệu/mm³",
              function: "Vận chuyển oxy"
            },
            whiteCells: {
              name: "Bạch cầu",
              function: "Bảo vệ cơ thể"
            },
            platelets: {
              name: "Tiểu cầu",
              function: "Đông máu"
            }
          }
        }
      ]
    },

    {
      title: "IV. Chức năng hệ tuần hoàn",
      content: [
        "Vận chuyển oxy và chất dinh dưỡng",
        "Đưa chất thải đến cơ quan bài tiết",
        "Điều hòa thân nhiệt",
        "Bảo vệ cơ thể"
      ]
    }
  ]
};

export default circulatory;
