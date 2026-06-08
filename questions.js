// Ngân hàng câu hỏi ôn tập hè môn Toán và Tiếng Việt - Lớp 4 lên Lớp 5
// GVCN: Nguyễn Thị Thu Cúc - Lớp 4C
// Chương trình GDPT 2018 - Bộ sách Kết nối tri thức với cuộc sống

const summerHomeworkData = [
  {
    week: 1,
    title: "Tuần 1: Khởi động hè rực rỡ",
    focus: "Số tự nhiên và phép tính, danh từ và văn tả cây bóng mát",
    math: [
      { id: "m_w1_q1", type: "multiple-choice", questionText: "Giá trị của chữ số 5 trong số 258 394 là bao nhiêu?", options: ["500", "5 000", "50 000", "500 000"], correctAnswer: 2, explanation: "Chữ số 5 nằm ở hàng chục nghìn nên có giá trị là 50 000." },
      { id: "m_w1_q2", type: "multiple-choice", questionText: "Kết quả của phép tính: 348 290 + 417 803 là:", options: ["766 093", "765 093", "766 193", "756 093"], correctAnswer: 0, explanation: "Đặt tính thẳng cột và tính từ phải sang trái được 766 093." },
      { id: "m_w1_q3", type: "multiple-choice", questionText: "Tìm x, biết: x - 12 540 = 34 890. Giá trị của x là:", options: ["x = 22 350", "x = 47 430", "x = 47 330", "x = 46 430"], correctAnswer: 1, explanation: "Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ: 34 890 + 12 540 = 47 430." },
      { id: "m_w1_q4", type: "multiple-choice", questionText: "Trung bình cộng của hai số là 80. Biết số lớn hơn số bé là 20 đơn vị. Tìm số lớn.", options: ["70", "80", "90", "100"], correctAnswer: 2, explanation: "Tổng của hai số: 80 × 2 = 160. Số lớn là: (160 + 20) : 2 = 90." },
      { id: "m_w1_q5", type: "multiple-choice", questionText: "Số chẵn lớn nhất có 5 chữ số là số nào?", options: ["99 999", "99 998", "90 000", "98 888"], correctAnswer: 1, explanation: "Số có 5 chữ số lớn nhất là 99 999 nhưng chữ số tận cùng phải chẵn nên số chẵn lớn nhất là 99 998." },
      { id: "m_w1_q6", type: "multiple-choice", questionText: "Phép nhân: 234 × 5 có kết quả bằng bao nhiêu?", options: ["1 170", "1 070", "1 150", "1 270"], correctAnswer: 0, explanation: "234 × 5 = 1 170." },
      { id: "m_w1_q7", type: "multiple-choice", questionText: "Kết quả của phép chia: 1 250 : 5 là:", options: ["25", "250", "205", "255"], correctAnswer: 1, explanation: "1 250 : 5 = 250." },
      { id: "m_w1_q8", type: "multiple-choice", questionText: "Mẫu số chung nhỏ nhất của hai phân số 1/2 và 1/3 là:", options: ["2", "3", "5", "6"], correctAnswer: 3, explanation: "Mẫu số chung nhỏ nhất của 2 và 3 là 6." },
      { id: "m_w1_q9", type: "multiple-choice", questionText: "Số lớn nhất có 6 chữ số khác nhau là:", options: ["999 999", "987 654", "987 655", "900 000"], correctAnswer: 1, explanation: "Lần lượt chọn các chữ số từ lớn đến nhỏ ở các hàng từ cao đến thấp: 9, 8, 7, 6, 5, 4. Ta được số 987 654." },
      { id: "m_w1_q10", type: "multiple-choice", questionText: "Đổi đơn vị: 2 tấn 5 tạ = ... kg. Số thích hợp để điền là:", options: ["250 kg", "2 050 kg", "2 500 kg", "25 000 kg"], correctAnswer: 2, explanation: "2 tấn = 2 000 kg; 5 tạ = 500 kg. Vậy 2 tấn 5 tạ = 2 500 kg." },
      { id: "m_w1_q11", type: "multiple-choice", questionText: "Đổi đơn vị: 3 giờ 15 phút = ... phút. Số thích hợp để điền là:", options: ["45 phút", "180 phút", "195 phút", "215 phút"], correctAnswer: 2, explanation: "3 giờ = 180 phút. 180 phút + 15 phút = 195 phút." },
      { id: "m_w1_q12", type: "multiple-choice", questionText: "Tìm x, biết: x × 6 = 240. Giá trị của x là:", options: ["x = 40", "x = 30", "x = 246", "x = 1440"], correctAnswer: 0, explanation: "x là thừa số chưa biết: x = 240 : 6 = 40." },
      { id: "m_w1_q13", type: "multiple-choice", questionText: "Tính giá trị biểu thức: 450 - 150 : 3. Kết quả là:", options: ["100", "400", "300", "350"], correctAnswer: 1, explanation: "Thực hiện chia trước, trừ sau: 450 - (150 : 3) = 450 - 50 = 400." },
      { id: "m_w1_q14", type: "multiple-choice", questionText: "Một hình vuông có cạnh dài 12 cm. Chu vi hình vuông đó là:", options: ["48 cm", "24 cm", "144 cm", "36 cm"], correctAnswer: 0, explanation: "Chu vi hình vuông = cạnh × 4 = 12 × 4 = 48 cm." },
      { id: "m_w1_q15", type: "multiple-choice", questionText: "Một hình chữ nhật có chiều dài 10 cm, chiều rộng 6 cm. Diện tích của nó là:", options: ["32 cm²", "60 cm²", "16 cm²", "60 cm"], correctAnswer: 1, explanation: "Diện tích hình chữ nhật = dài × rộng = 10 × 6 = 60 cm²." },
      { id: "m_w1_q16", type: "multiple-choice", questionText: "Điền số thích hợp: 5 m 6 dm = ... dm.", options: ["56", "506", "560", "5 006"], correctAnswer: 0, explanation: "5 m = 50 dm. 50 dm + 6 dm = 56 dm." },
      { id: "m_w1_q17", type: "multiple-choice", questionText: "Số bé nhất có 5 chữ số là:", options: ["10 000", "11 111", "99 999", "10 001"], correctAnswer: 0, explanation: "Số bé nhất có 5 chữ số là số 10 000." },
      { id: "m_w1_q18", type: "multiple-choice", questionText: "Trong số 123 456, lớp nghìn gồm các chữ số nào?", options: ["4, 5, 6", "1, 2, 3", "2, 3, 4", "1, 3, 5"], correctAnswer: 1, explanation: "Lớp nghìn gồm các hàng trăm nghìn, chục nghìn, nghìn tương ứng với các chữ số 1, 2, 3." },
      { id: "m_w1_q19", type: "multiple-choice", questionText: "Phép chia 25 : 4 có số dư bằng bao nhiêu?", options: ["0", "1", "2", "3"], correctAnswer: 1, explanation: "25 : 4 = 6 dư 1." },
      {"id": "m_w1_q20", "type": "multiple-choice", "questionText": "Một mảnh đất hình chữ nhật có chu vi là 36 cm, chiều dài hơn chiều rộng 4 cm. Diện tích của hình chữ nhật đó là:", "options": ["80 cm²", "77 cm²", "72 cm²", "64 cm²"], "correctAnswer": 1, "explanation": "Nửa chu vi hình chữ nhật là: 36 : 2 = 18 (cm). Chiều dài hình chữ nhật là: (18 + 4) : 2 = 11 (cm). Chiều rộng hình chữ nhật là: 11 - 4 = 7 (cm). Diện tích hình chữ nhật là: 11 × 7 = 77 (cm²)."},
      {"id": "m_w1_w1", "type": "written", "level": "nb", "questionText": "Viết các số sau: <br>a) Bốn trăm năm mươi hai nghìn ba trăm mười tám. <br>b) Bảy triệu hai trăm sáu mươi nghìn bốn trăm linh năm. <br>c) Số gồm 9 trăm nghìn, 5 chục nghìn và 8 đơn vị. <br>d) Số gồm 3 triệu, 8 trăm và 4 chục. <br>e) Số gồm 2 trăm triệu, 5 triệu và 6 nghìn. <br>f) Số chẵn lớn nhất có 6 chữ số khác nhau.", "correctAnswer": "a) 452 318; b) 7 260 405; c) 950 008; d) 3 000 840; e) 205 006 000; f) 987 654", "explanation": "Ghép các chữ số theo đúng hàng lớp của số tự nhiên: a) 452 318; b) 7 260 405; c) 950 008; d) 3 000 840; e) 205 006 000; f) 987 654."},
      {"id": "m_w1_w2", "type": "written", "level": "th", "questionText": "Đặt tính rồi tính: <br>a) 348 291 + 457 302 <br>b) 728 394 - 452 918 <br>c) 619 405 + 281 595 <br>d) 900 000 - 453 281 <br>e) 15 284 + 382 916 <br>f) 827 100 - 349 205", "correctAnswer": "a) 805 593; b) 275 476; c) 901 000; d) 446 719; e) 398 200; f) 477 895", "explanation": "Thực hiện phép tính đặt tính thẳng hàng từ phải qua trái."},
      {"id": "m_w1_w3", "type": "written", "level": "vd", "questionText": "Một thửa ruộng hình chữ nhật có chu vi là 180 m. Biết chiều dài hơn chiều rộng 10 m. <br>a) Tính diện tích thửa ruộng đó. <br>b) Cứ 100 m² thu hoạch được 55 kg thóc. Hỏi cả thửa ruộng thu hoạch được bao nhiêu tạ thóc?", "correctAnswer": "a) 2 000 m²; b) 11 tạ", "explanation": "Nửa chu vi: 180 : 2 = 90 (m). Chiều rộng: (90 - 10) : 2 = 40 (m). Chiều dài: 40 + 10 = 50 (m). Diện tích: 50 × 40 = 2 000 (m²). Số thóc thu hoạch: 2 000 : 100 × 55 = 1 100 (kg) = 11 tạ."},
      {"id": "m_w1_w4", "type": "written", "level": "vdc", "questionText": "Hai kho chứa tất cả 350 tấn thóc. Nếu chuyển 30 tấn từ kho thứ nhất sang kho thứ hai thì kho thứ hai lại nhiều hơn kho thứ nhất 10 tấn. <br>a) Hỏi lúc đầu mỗi kho chứa bao nhiêu tấn thóc? <br>b) Nếu mỗi bao thóc nặng 50 kg, cần bao nhiêu bao để chứa hết số thóc ở kho thứ nhất?", "correctAnswer": "a) Kho thứ nhất: 200 tấn, Kho thứ hai: 150 tấn; b) 4 000 bao", "explanation": "Sau khi chuyển, kho thứ nhất có: (350 - 10) : 2 = 170 (tấn). Lúc đầu kho thứ nhất có: 170 + 30 = 200 (tấn). Lúc đầu kho thứ hai có: 350 - 200 = 150 (tấn). Số bao thóc ở kho 1 là: 200 tấn = 200 000 kg. 200 000 : 50 = 4 000 (bao)."},
      {"id": "m_w1_w5", "type": "written", "level": "vdt", "questionText": "Xe thứ nhất chở được 25 tấn hàng, xe thứ hai chở được 35 tấn hàng. Xe thứ ba chở được số tấn hàng kém trung bình cộng của cả ba xe là 4 tấn. <br>a) Hỏi xe thứ ba chở được bao nhiêu tấn hàng? <br>b) Cả ba xe chở được tất cả bao nhiêu tấn hàng?", "correctAnswer": "a) 24 tấn; b) 84 tấn", "explanation": "Trung bình cộng của cả 3 xe là: (25 + 35 - 4) : 2 = 28 (tấn). Xe thứ ba chở: 28 - 4 = 24 (tấn). Cả ba xe chở: 25 + 35 + 24 = 84 (tấn)."}
    ],
    vietnamese: {
      readingPassage: `<b>BẦU TRỜI TUỔI THƠ Ở QUÊ NỘI</b><br><br>Nghỉ hè, tôi thường được ba mẹ cho về quê nội ở ngoại ô thành phố. Đó là một vùng bán sơn địa thanh bình với những đồi chè xanh mướt ngút ngàn và những bờ tre xào xạc đón gió chiều. Nhưng tôi yêu thích nhất là những đêm hè mát mẻ, khi được cùng bà nội trải chiếc chiếu cói nhỏ trước sân nhà, ngước mắt ngắm bầu trời đêm rộng lớn.<br><br>Bầu trời lúc ấy tựa như một tấm thảm nhung đen bóng khổng lồ. Trên đó, ai đã khéo léo khâu lên hàng triệu hạt cườm lấp lánh là các ngôi sao lung linh. Dải Ngân Hà vắt ngang qua như một dòng sông sáng lấp lánh ánh bạc. Ánh trăng vàng dịu mát tỏa xuống vườn cây, kẽ lá, biến không gian trở nên thơ mộng, huyền ảo. Ngắm nhìn bầu trời rộng lớn, tôi mơ ước sau này sẽ trở thành một nhà nghiên cứu vũ trụ để khám phá những điều bí ẩn của các hành tinh xa xôi. Bầu trời đêm tuổi thơ ấy đã ôm ấp biết bao kỉ niệm ngọt ngào và thắp sáng những khát vọng xanh của tôi.`,
      questions: [
        // 10 câu trắc nghiệm đọc hiểu Tiếng Việt
        { id: "v_w1_q1", type: "multiple-choice", questionText: "Vào kỳ nghỉ hè, nhân vật 'tôi' thường được đi đâu chơi?", options: ["Đi du lịch bãi biển cát trắng", "Về quê nội ở vùng ngoại ô thanh bình", "Đi cắm trại ở rừng quốc gia", "Đi tham quan bảo tàng thành phố"], correctAnswer: 1, explanation: "Đoạn 1 nêu: 'Nghỉ hè, tôi thường được ba mẹ cho về quê nội ở ngoại ô thành phố'." },
        { id: "v_w1_q2", type: "multiple-choice", questionText: "Quê nội của nhân vật 'tôi' được miêu tả có những cảnh đẹp gì?", options: ["Ruộng bậc thang vàng óng", "Đồi chè xanh mướt và những bờ tre đón gió chiều", "Dòng sông rộng lớn có tàu thuyền tấp nập", "Những tòa nhà cao tầng rực rỡ ánh đèn"], correctAnswer: 1, explanation: "Bài viết miêu tả quê nội: 'vùng bán sơn địa thanh bình với những đồi chè xanh mướt ngút ngàn và những bờ tre xào xạc'." },
        { id: "v_w1_q3", type: "multiple-choice", questionText: "Nhân vật 'tôi' thích làm gì vào những đêm hè mát mẻ ở quê?", options: ["Chơi trốn tìm cùng bạn bè", "Đốt lửa trại bên đồi chè", "Cùng bà nội trải chiếu trước sân ngắm bầu trời đêm", "Nghe ông kể chuyện lịch sử"], correctAnswer: 2, explanation: "Bài viết chỉ rõ: 'được cùng bà nội trải chiếc chiếu cói nhỏ trước sân nhà, ngước mắt ngắm bầu trời đêm'." },
        { id: "v_w1_q4", type: "multiple-choice", questionText: "Bầu trời đêm được so sánh với hình ảnh nào?", options: ["Mặt hồ nước phẳng lặng trong suốt", "Dải lụa mềm mại vắt ngang đồi chè", "Tấm thảm nhung đen bóng khâu hàng triệu hạt cườm lấp lánh", "Một khu vườn hoa lung linh sắc màu"], correctAnswer: 2, explanation: "Bài viết có câu: 'Bầu trời lúc ấy tựa như một tấm thảm nhung đen bóng khổng lồ... khâu lên hàng triệu hạt cườm lấp lánh'." },
        { id: "v_w1_q5", type: "multiple-choice", questionText: "Dải Ngân Hà vắt ngang bầu trời được ví như hình ảnh gì?", options: ["Con đường mòn nhỏ", "Dòng sông sáng lấp lánh ánh bạc", "Chiếc cầu vồng sau mưa", "Dải sương mù trắng xóa"], correctAnswer: 1, explanation: "Trích bài đọc: 'Dải Ngân Hà vắt ngang qua như một dòng sông sáng lấp lánh ánh bạc'." },
        { id: "v_w1_q6", type: "multiple-choice", questionText: "Ngắm bầu trời rộng lớn thắp sáng ước mơ gì ở nhân vật 'tôi'?", options: ["Ước mơ trở thành phi công lái máy bay", "Ước mơ trở thành nhà nghiên cứu vũ trụ khám phá các hành tinh", "Ước mơ trở thành nhà giáo về dạy trẻ vùng cao", "Ước mơ trở thành họa sĩ vẽ tranh thiên nhiên"], correctAnswer: 1, explanation: "Trích câu: 'tôi mơ ước sau này sẽ trở thành một nhà nghiên cứu vũ trụ để khám phá những điều bí ẩn của các hành tinh xa xôi'." },
        { id: "v_w1_q7", type: "multiple-choice", questionText: "Từ nào dưới đây là danh từ riêng chỉ người trong bài đọc?", options: ["Nam", "Thu Cúc", "Không có danh từ riêng chỉ người nào xuất hiện trong bài", "Bà nội"], correctAnswer: 2, explanation: "Trong bài đọc không có xuất hiện tên riêng của người cụ thể nào." },
        { id: "v_w1_q8", type: "multiple-choice", questionText: "Nhóm từ nào gồm các danh từ chung xuất hiện trong bài đọc?", options: ["chè, sân, tre, chiếu, bầu trời", "xào xạc, ngút ngàn, mát mẻ", "ngắm nhìn, mơ ước, trải chiếu", "lung linh, thanh bình, rộng lớn"], correctAnswer: 0, explanation: "chè, sân, tre, chiếu, bầu trời đều là danh từ chung chỉ sự vật, địa điểm." },
        { id: "v_w1_q9", type: "multiple-choice", questionText: "Từ 'ngọt ngào' thuộc loại từ nào?", options: ["Danh từ", "Động từ", "Tính từ", "Trạng ngữ"], correctAnswer: 2, explanation: "'Ngọt ngào' là tính từ chỉ đặc điểm cảm giác tinh thần." },
        { id: "v_w1_q10", type: "multiple-choice", questionText: "Biện pháp nghệ thuật nào được sử dụng trong câu: 'bờ tre xào xạc đón gió chiều'?", options: ["So sánh", "Nhân hóa", "Điệp từ", "Ẩn dụ"], correctAnswer: 1, explanation: "Tre được gán hoạt động của con người: 'đón gió'." }
      ],
      // Phần tự luận Tiếng Việt (Luyện từ và câu & Điền từ)
      grammar: [
        {"id": "v_w1_g1", "type": "fill-in-the-blank", "level": "nb", "questionText": "Xác định các loại danh từ trong câu sau: 'Gia đình bạn Lan vừa có chuyến du lịch từ Hà Nội vào Đà Nẵng bằng máy bay.' <br>a) Tìm các danh từ riêng chỉ người. <br>b) Tìm các danh từ riêng chỉ địa danh. <br>c) Tìm các danh từ chung chỉ người/quan hệ. <br>d) Tìm các danh từ chung chỉ phương tiện/sự vật.", "correctAnswer": "a) Lan; b) Hà Nội, Đà Nẵng; c) Gia đình, bạn; d) chuyến du lịch, máy bay", "explanation": "Danh từ riêng chỉ người: Lan. Danh từ riêng chỉ địa danh: Hà Nội, Đà Nẵng. Danh từ chung chỉ người/quan hệ: Gia đình, bạn. Danh từ chung chỉ phương tiện/sự vật: chuyến du lịch, máy bay."},
        {"id": "v_w1_g2", "type": "fill-in-the-blank", "level": "th", "questionText": "Điền từ thích hợp vào chỗ trống để hoàn thành các câu ca dao, tục ngữ sau: <br>a) Bầu ơi thương lấy bí cùng, tuy rằng khác ______ nhưng chung một giàn. <br>b) Công cha như núi Thái Sơn, nghĩa mẹ như nước trong ______ chảy ra. <br>c) Con người có tổ có tông, như cây có cội, như ______ có nguồn. <br>d) Chị em như thể tay chân, rách lành đùm bọc ______ dở hay.", "correctAnswer": "a) giống; b) nguồn; c) sông; d) dở hay", "explanation": "Các từ cần điền lần lượt là: giống, nguồn, sông, dở hay."},
        {"id": "v_w1_g3", "type": "written", "level": "vd", "questionText": "Viết câu theo các yêu cầu sau: <br>a) Đặt một câu kể ngắn có sử dụng danh từ riêng chỉ tên một người bạn thân của em. <br>b) Đặt một câu hỏi thăm sức khỏe của ông bà ở quê. <br>c) Đặt một câu cảm thán bày tỏ tình cảm yêu mến của em dành cho quê hương.", "correctAnswer": "a) Lan là người bạn thân nhất của em. b) Ông bà dạo này có khỏe không ạ? c) Ôi, quê hương em đẹp biết bao!", "explanation": "Học sinh tự đặt câu đúng ngữ pháp, đúng kiểu câu (kể, hỏi, cảm) và đáp ứng đầy đủ yêu cầu đề bài."}
      ],
      // 1 bài tập làm văn
      writingPrompt: "Viết một đoạn văn ngắn (từ 7 đến 9 câu) miêu tả lại một loài cây cho bóng mát ở sân trường hoặc nơi em ở mà em yêu quý nhất (ví dụ: cây phượng vĩ, cây bàng, cây bằng lăng...). Đoạn văn cần làm nổi bật đặc điểm thân cây, tán lá, hoa hoặc quả và nêu cảm xúc gắn bó của em đối với loài cây đó.",
      writingRubric: [
        "Đoạn văn viết đúng chủ đề tả cây bóng mát.",
        "Đủ số câu quy định (7 - 9 câu), có mở đoạn, các câu tả bao quát chi tiết và kết đoạn biểu cảm.",
        "Sử dụng từ ngữ miêu tả gợi hình gợi cảm sinh động, áp dụng biện pháp nhân hóa hoặc so sánh.",
        "Chữ viết sạch đẹp, không sai lỗi chính tả và dùng từ đặt câu chuẩn."
      ]
    }
  },
  {
    week: 2,
    title: "Tuần 2: Cánh diều ước mơ",
    focus: "Phép nhân và phép chia số tự nhiên, tính từ, động từ và văn tả con vật nuôi",
    math: [
      { id: "m_w2_q1", type: "multiple-choice", questionText: "Kết quả của phép nhân: 308 × 24 là:", options: ["7 392", "6 392", "7 292", "7 382"], correctAnswer: 0, explanation: "308 × 24 = 7 392." },
      { id: "m_w2_q2", type: "multiple-choice", questionText: "Một thửa ruộng hình chữ nhật có chiều dài 25 m, chiều rộng 18 m. Diện tích thửa ruộng đó là:", options: ["86 m²", "450 m", "450 m²", "225 m²"], correctAnswer: 2, explanation: "Diện tích hình chữ nhật: 25 × 18 = 450 m²." },
      { id: "m_w2_q3", type: "multiple-choice", questionText: "Số thích hợp để điền vào chỗ chấm: 5 yến 6 kg = ... kg", options: ["56 kg", "506 kg", "560 kg", "5 006 kg"], correctAnswer: 0, explanation: "1 yến = 10 kg. 5 yến 6 kg = 50 kg + 6 kg = 56 kg." },
      { id: "m_w2_q4", type: "multiple-choice", questionText: "Một ô tô trong 3 giờ đầu đi được 120 km, 2 giờ sau đi được 90 km. Hỏi trung bình mỗi giờ ô tô đi được bao nhiêu ki-lô-mét?", options: ["40 km", "42 km", "45 km", "50 km"], correctAnswer: 1, explanation: "Tổng quãng đường: 120 + 90 = 210 km. Tổng thời gian: 3 + 2 = 5 giờ. Trung bình mỗi giờ: 210 : 5 = 42 km." },
      { id: "m_w2_q5", type: "multiple-choice", questionText: "Hiệu của số lớn nhất có 5 chữ số và số bé nhất có 5 chữ số là:", options: ["89 999", "90 000", "99 999", "80 000"], correctAnswer: 0, explanation: "99 999 - 10 000 = 89 999." },
      { id: "m_w2_q6", type: "multiple-choice", questionText: "Phép tính nhân: 154 × 12 có kết quả là:", options: ["1 848", "1 748", "1 540", "1 948"], correctAnswer: 0, explanation: "154 × 12 = 1 848." },
      { id: "m_w2_q7", type: "multiple-choice", questionText: "Kết quả phép tính chia: 1 440 : 12 là:", options: ["12", "120", "102", "112"], correctAnswer: 1, explanation: "1 440 : 12 = 120." },
      { id: "m_w2_q8", type: "multiple-choice", questionText: "Điền số thích hợp: 3 tạ 40 kg = ... kg.", options: ["34 kg", "304 kg", "340 kg", "3 400 kg"], correctAnswer: 2, explanation: "1 tạ = 100 kg. 3 tạ 40 kg = 300 + 40 = 340 kg." },
      { id: "m_w2_q9", type: "multiple-choice", questionText: "Số thích hợp điền vào chỗ chấm: 2 phút 15 giây = ... giây.", options: ["135", "120", "215", "75"], correctAnswer: 0, explanation: "2 phút = 120 giây. 120 + 15 = 135 giây." },
      { id: "m_w2_q10", type: "multiple-choice", questionText: "Tìm x, biết: x : 8 = 125. Giá trị của x là:", options: ["x = 1000", "x = 900", "x = 800", "x = 1100"], correctAnswer: 0, explanation: "x là số bị chia: x = 125 × 8 = 1000." },
      { id: "m_w2_q11", type: "multiple-choice", questionText: "Số chẵn nhỏ nhất có 6 chữ số khác nhau là:", options: ["102 345", "102 346", "100 000", "102 348"], correctAnswer: 1, explanation: "Số nhỏ nhất có 6 chữ số khác nhau là 102 345 (số lẻ). Số chẵn nhỏ nhất kế tiếp là 102 346." },
      { id: "m_w2_q12", type: "multiple-choice", questionText: "Kết quả của phép chia: 2 400 : 80 là:", options: ["300", "30", "3", "20"], correctAnswer: 1, explanation: "2 400 : 80 = 30." },
      { id: "m_w2_q13", type: "multiple-choice", questionText: "Một tuần lễ có bao nhiêu giờ?", options: ["168 giờ", "84 giờ", "120 giờ", "72 giờ"], correctAnswer: 0, explanation: "Một ngày có 24 giờ. Một tuần lễ có 7 ngày: 24 × 7 = 168 giờ." },
      { id: "m_w2_q14", type: "multiple-choice", questionText: "Chu vi của một hình vuông có diện tích 64 cm² là:", options: ["32 cm", "16 cm", "64 cm", "8 cm"], correctAnswer: 0, explanation: "Diện tích = 64 cm² => Cạnh = 8 cm (vì 8 × 8 = 64). Chu vi = 8 × 4 = 32 cm." },
      { id: "m_w2_q15", type: "multiple-choice", questionText: "Diện tích một hình bình hành có chiều cao 12 cm, độ dài đáy 15 cm là:", options: ["180 cm²", "90 cm²", "180 cm", "27 cm²"], correctAnswer: 0, explanation: "Diện tích hình bình hành = đáy × cao = 15 × 12 = 180 cm²." },
      { id: "m_w2_q16", type: "multiple-choice", questionText: "Tính giá trị biểu thức: (350 - 150) × 4. Kết quả là:", options: ["800", "500", "600", "750"], correctAnswer: 0, explanation: "Tính trong ngoặc trước: 200 × 4 = 800." },
      { id: "m_w2_q17", type: "multiple-choice", questionText: "Số trung bình cộng của 3 số: 10, 20, 30 là:", options: ["15", "20", "25", "30"], correctAnswer: 1, explanation: "TBC = (10 + 20 + 30) : 3 = 20." },
      { id: "m_w2_q18", type: "multiple-choice", questionText: "Phép nhân: 105 × 20 có kết quả là:", options: ["2 100", "210", "2 050", "200"], correctAnswer: 0, explanation: "105 × 20 = 2 100." },
      { id: "m_w2_q19", type: "multiple-choice", questionText: "Số dư lớn nhất của phép chia cho 7 là:", options: ["5", "6", "7", "4"], correctAnswer: 1, explanation: "Số dư luôn nhỏ hơn số chia. Số dư lớn nhất khi chia cho 7 là 6." },
      {"id": "m_w2_q20", "type": "multiple-choice", "questionText": "Một mảnh đất hình bình hành có độ dài đáy là 30 m, chiều cao tương ứng bằng 2/3 độ dài đáy. Diện tích của mảnh đất đó là:", "options": ["600 m²", "200 m²", "900 m²", "450 m²"], "correctAnswer": 0, "explanation": "Chiều cao của mảnh đất là: 30 × 2/3 = 20 (m). Diện tích của mảnh đất là: 30 × 20 = 600 (m²)."},
      {"id": "m_w2_w1", "type": "written", "level": "nb", "questionText": "Đặt tính rồi tính: <br>a) 418 × 23 <br>b) 305 × 46 <br>c) 1245 × 11 <br>d) 9870 : 42 <br>e) 15860 : 65 <br>f) 24600 : 120", "correctAnswer": "a) 9 614; b) 14 030; c) 13 695; d) 235; e) 244; f) 205", "explanation": "Đặt tính rồi nhân chia theo quy tắc."},
      {"id": "m_w2_w2", "type": "written", "level": "th", "questionText": "Tính giá trị biểu thức (hoặc tính nhanh nếu có thể): <br>a) 125 × 7 × 8 <br>b) 25 × 19 × 4 <br>c) 456 + 144 : 12 <br>d) (350 - 150) × 8 <br>e) 47 × 36 + 47 × 64 <br>f) 125 × 88 - 125 × 8", "correctAnswer": "a) 7 000; b) 1 900; c) 468; d) 1 600; e) 4 700; f) 10 000", "explanation": "a) (125 × 8) × 7 = 7 000. b) (25 × 4) × 19 = 1 900. c) 456 + 12 = 468. d) 200 × 8 = 1 600. e) 47 × (36 + 64) = 4 700. f) 125 × (88 - 8) = 10 000."},
      {"id": "m_w2_w3", "type": "written", "level": "vd", "questionText": "Một sân trường hình chữ nhật có chu vi là 240 m. Chiều dài bằng 5/3 chiều rộng. <br>a) Tính diện tích sân trường đó. <br>b) Người ta dùng lưới mắt cáo rào xung quanh sân trường, chỉ để lại một lối đi rộng 4 m. Chi phí làm mỗi mét hàng rào hết 65 000 đồng. Hỏi tổng chi phí làm hàng rào là bao nhiêu?", "correctAnswer": "a) 3 375 m²; b) 15 340 000 đồng", "explanation": "Nửa chu vi: 240 : 2 = 120 (m). Tổng số phần: 5 + 3 = 8 phần. Chiều rộng: 120 : 8 × 3 = 45 (m). Chiều dài: 120 - 45 = 75 (m). Diện tích: 75 × 45 = 3 375 (m²). Chu vi cần rào: 240 - 4 = 236 (m). Chi phí: 236 × 65 000 = 15 340 000 (đồng)."},
      {"id": "m_w2_w4", "type": "written", "level": "vdc", "questionText": "Xe thứ nhất chở được 25 tấn hàng, xe thứ hai chở được 35 tấn hàng. Xe thứ ba chở được nhiều hơn trung bình cộng của cả ba xe là 10 tấn. <br>a) Tính số tấn hàng xe thứ ba chở được. <br>b) Hỏi trung bình mỗi xe chở được bao nhiêu tấn hàng?", "correctAnswer": "a) 45 tấn; b) 35 tấn", "explanation": "TBC của cả ba xe là: (25 + 35 + 10) : 2 = 35 (tấn). Xe thứ ba chở: 35 + 10 = 45 (tấn). TBC mỗi xe: 35 tấn."},
      {"id": "m_w2_w5", "type": "written", "level": "vdt", "questionText": "Hai bác thợ mộc cùng nhận đóng bàn ghế. Bác thứ nhất nhận đóng 60 bộ, mỗi tuần bác đóng được 5 bộ. Bác thứ hai nhận đóng 45 bộ, mỗi tuần đóng được 2 bộ. Cả hai bác cùng bắt đầu đóng một lúc. <br>a) Hỏi sau bao nhiêu tuần thì số bộ bàn ghế còn lại chưa đóng của hai bác bằng nhau? <br>b) Khi đó mỗi bác đã đóng được bao nhiêu bộ bàn ghế?", "correctAnswer": "a) 5 tuần; b) Bác thứ nhất: 25 bộ, Bác thứ hai: 10 bộ", "explanation": "Hiệu số bàn ghế ban đầu: 60 - 45 = 15 (bộ). Hiệu năng suất trong 1 tuần: 5 - 2 = 3 (bộ). Số tuần để bàn ghế còn lại bằng nhau: 15 : 3 = 5 (tuần). Số bộ bàn ghế đóng được: Bác 1: 5 × 5 = 25 bộ; Bác 2: 2 × 5 = 10 bộ."}
    ],
    vietnamese: {
      readingPassage: `<b>CÁNH DIỀU TUỔI THƠ TRÊN ĐÊ SÔNG</b><br><br>Trò chơi thả diều là hoạt động vui thú nhất của tuổi thơ nông thôn chúng tôi. Cứ chiều chiều, khi những tia nắng hè oi ả bắt đầu dịu xuống, bọn trẻ con trong xóm lại réo nhau ý ới ra bãi đê sông thả diều. Con diều của chúng tôi không sặc sỡ, đắt tiền như diều thành phố mà chỉ được làm bằng những tờ giấy báo cũ, nan tre chuốt nhỏ và dán bằng những hạt cơm nguội dẻo mềm.<br><br>Khi những làn gió mát rượi thổi tới từ phía sông, chúng tôi hò hét chạy thật nhanh, tay giật giật sợi dây thừng nhỏ. Chiếc diều từ từ chao lượn rồi vút bay lên bầu trời cao lộng. Tiếng sáo diều bắt đầu cất lên vi vu, trầm bổng giữa tầng không. Tiếng sáo ngân nga tựa như bản nhạc quê hương êm đềm mang theo bao khát vọng, ước mơ ngây thơ của chúng tôi bay xa. Nhìn cánh diều bay cao, lòng chúng tôi tràn ngập niềm vui sướng và hạnh phúc khôn tả. Đó là những mảnh ký ức tươi đẹp mà suốt đời tôi luôn trân trọng, nâng niu.`,
      questions: [
        { id: "v_w2_q1", type: "multiple-choice", questionText: "Trò chơi thả diều thường diễn ra vào thời điểm nào trong ngày?", options: ["Sáng sớm tinh khôi", "Buổi trưa nắng gắt", "Chiều muộn khi nắng hè dịu xuống", "Đêm hè mát mẻ"], correctAnswer: 2, explanation: "Trích: 'khi những tia nắng hè oi ả bắt đầu dịu xuống, bọn trẻ con lại réo nhau ra đê'." },
        { id: "v_w2_q2", type: "multiple-choice", type: "multiple-choice", questionText: "Chiếc diều của các bạn nhỏ được làm từ những nguyên liệu gì?", options: ["Vải lụa và nhựa dẻo", "Giấy báo cũ, nan tre và dán bằng cơm nguội", "Giấy màu nhập khẩu và dây cước", "Giấy bóng kiếng và keo dán sắt"], correctAnswer: 1, explanation: "Trích: 'làm bằng những tờ giấy báo cũ, nan tre chuốt nhỏ và dán bằng cơm nguội'." },
        { id: "v_w2_q3", type: "multiple-choice", questionText: "Các bạn nhỏ thả diều ở địa điểm nào?", options: ["Sân nhà", "Bãi đê sông rộng rãi", "Công viên thành phố", "Sân trường"], correctAnswer: 1, explanation: "Trích: 'réo nhau ý ới ra bãi đê sông thả diều'." },
        { id: "v_w2_q4", type: "multiple-choice", questionText: "Âm thanh của tiếng sáo diều được tả bằng từ ngữ nào?", options: ["Rộn rã, tưng bừng", "Vi vu, trầm bổng", "Ồn ào, náo nhiệt", "Ríu rít, véo von"], correctAnswer: 1, explanation: "Trích: 'tiếng sáo diều bắt đầu cất lên vi vu, trầm bổng'." },
        { id: "v_w2_q5", type: "multiple-choice", questionText: "Tiếng sáo diều được so sánh với hình ảnh nào?", options: ["Tiếng còi tàu xe náo nhiệt", "Bản nhạc quê hương êm đềm chở ước mơ", "Tiếng sấm vang rền", "Tiếng chim hót líu lo"], correctAnswer: 1, explanation: "Trích: 'Tiếng sáo ngân nga tựa như bản nhạc quê hương êm đềm'." },
        { id: "v_w2_q6", type: "multiple-choice", questionText: "Thả diều đem lại cảm xúc gì cho các bạn nhỏ?", options: ["Buồn bã, nuối tiếc", "Sợ hãi, lo lắng", "Vui sướng và hạnh phúc khôn tả", "Mệt mỏi và chán nản"], correctAnswer: 2, explanation: "Trích: 'lòng chúng tôi tràn ngập niềm vui sướng và hạnh phúc khôn tả'." },
        { id: "v_w2_q7", type: "multiple-choice", questionText: "Tìm tính từ chỉ thời tiết trong câu: 'Khi những làn gió mát rượi thổi tới từ phía sông...'", options: ["thổi", "mát rượi", "sông", "gió"], correctAnswer: 1, explanation: "'Mát rượi' là tính từ chỉ trạng thái thời tiết, cảm giác của gió." },
        { id: "v_w2_q8", type: "multiple-choice", questionText: "Nhóm từ nào dưới đây gồm toàn các động từ?", options: ["giấy báo, cơm nguội, đê sông", "chạy, giật, bay, chao lượn, hò hét", "tươi đẹp, ngây thơ, mát rượi", "sáo diều, nan tre, ước mơ"], correctAnswer: 1, explanation: "chạy, giật, bay, chao lượn, hò hét đều là động từ chỉ hoạt động của con người hoặc sự vật." },
        { id: "v_w2_q9", type: "multiple-choice", questionText: "Từ 'ngây thơ' bổ nghĩa cho từ nào trong bài?", options: ["cánh diều", "gió sông", "ước mơ", "tiếng sáo"], correctAnswer: 2, explanation: "Trích cụm từ: 'ước mơ ngây thơ'." },
        { id: "v_w2_q10", type: "multiple-choice", questionText: "Chữ cái đầu tiên của câu 'tiếng sáo diều cất lên vi vu' cần phải thế nào?", options: ["Viết thường", "Viết hoa vì là đầu câu", "Viết hoa vì là tên riêng", "Viết thường ở giữa"], correctAnswer: 1, explanation: "Luật chính tả quy định chữ cái đầu câu luôn phải viết hoa." }
      ],
      grammar: [
        {"id": "v_w2_g1", "type": "fill-in-the-blank", "level": "nb", "questionText": "Phân tích các động từ trong các câu dưới đây: <br>a) Tìm các động từ trong câu: 'Chúng tôi ngửa cổ ngắm nhìn những chiếc diều bay trên trời.' <br>b) Tìm động từ chỉ trạng thái trong câu: 'Bé Nam đang ngủ say trên chiếc võng tre ngoài hiên.' <br>c) Tìm các động từ chỉ hoạt động của con vật trong câu: 'Chú mèo mướp lim dim mắt, thỉnh thoảng lại vẫy vẫy cái đuôi dài.' <br>d) Tìm các động từ chỉ cảm xúc trong câu: 'Học sinh rất kính trọng và yêu mến cô giáo chủ nhiệm.'", "correctAnswer": "a) ngửa, ngắm nhìn, bay; b) đang ngủ say; c) lim dim, vẫy vẫy; d) kính trọng, yêu mến", "explanation": "Động từ chỉ hoạt động, trạng thái, cảm xúc lần lượt là: a) ngửa, ngắm nhìn, bay. b) đang ngủ say. c) lim dim, vẫy vẫy. d) kính trọng, yêu mến."},
        {"id": "v_w2_g2", "type": "fill-in-the-blank", "level": "th", "questionText": "Điền tên con vật thích hợp để hoàn thành các thành ngữ sau: <br>a) Khỏe như ______ <br>b) Chậm như ______ <br>c) Nhát như ______ <br>d) Ăn như ______", "correctAnswer": "a) voi (hoặc trâu); b) sên (hoặc rùa); c) cáy (hoặc thỏ); d) mèo (hoặc hạm)", "explanation": "Các thành ngữ so sánh đặc điểm: Khỏe như voi/trâu, Chậm như sên/rùa, Nhát như cáy/thỏ, Ăn như mèo/hạm."},
        {"id": "v_w2_g3", "type": "written", "level": "vd", "questionText": "Viết câu theo các yêu cầu sau: <br>a) Đặt một câu tả một con vật nuôi sử dụng biện pháp nhân hóa. <br>b) Đặt một câu tả hoạt động của con vật đó có chứa ít nhất 2 động từ. <br>c) Đặt một câu khiến nhờ bố/mẹ chăm sóc con vật nuôi khi em vắng nhà.", "correctAnswer": "a) Chú cún bông nhà em đang chăm chỉ gác cổng. b) Chú mèo nhảy phóc lên bàn rồi nằm khoanh tròn ngủ ngon lành. c) Bố ơi, lúc nào rảnh bố cho cún ăn giúp con nhé!", "explanation": "Câu viết đúng ngữ pháp, đúng chủ đề con vật và đáp ứng các biện pháp nhân hóa, động từ, câu khiến."}
      ],
      writingPrompt: "Viết một đoạn văn ngắn (từ 7 đến 9 câu) miêu tả một con vật nuôi trong nhà hoặc con vật mà em đã được quan sát (như chú chó trung thành, chú mèo tinh nghịch, chú gà trống gáy vang...). Đoạn văn cần nêu bật đặc điểm hình dáng (lông, mắt, tai, đuôi) và một hoạt động/thói quen đáng yêu của con vật đó.",
      writingRubric: [
        "Đoạn văn viết đúng chủ đề tả con vật.",
        "Đủ số câu quy định (7 - 9 câu), kết cấu rõ ràng.",
        "Miêu tả sinh động ngoại hình kết hợp hoạt động, dùng so sánh hoặc nhân hóa.",
        "Câu văn mạch lạc, không sai lỗi chính tả."
      ]
    }
  },
  // Tuần 3 đến 8 được tạo cấu trúc tương tự để đảm bảo đủ 8 tuần học tập
  {
    week: 3,
    title: "Tuần 3: Hương vị quê hương",
    focus: "Phép nhân và phép chia với số có nhiều chữ số, câu kể, câu hỏi, câu cảm và văn viết thư",
    math: [
      { id: "m_w3_q1", type: "multiple-choice", questionText: "Kết quả của phép chia: 8 640 : 27 là:", options: ["32", "320", "302", "312"], correctAnswer: 1, explanation: "8640 : 27 = 320." },
      { id: "m_w3_q2", type: "multiple-choice", questionText: "Giá trị của biểu thức: a × b - c với a = 24, b = 15, c = 120 là:", options: ["240", "360", "280", "480"], correctAnswer: 0, explanation: "24 × 15 - 120 = 360 - 120 = 240." },
      { id: "m_w3_q3", type: "multiple-choice", questionText: "Một người thợ làm việc trong 4 ngày được trả 600 000 đồng. Làm 6 ngày nhận bao nhiêu tiền?", options: ["800k", "900k", "1000k", "1200k"], correctAnswer: 1, explanation: "Lương 1 ngày: 150k. Lương 6 ngày: 900k." },
      { id: "m_w3_q4", type: "multiple-choice", questionText: "Tìm x, biết: x × 36 = 900. Giá trị x là:", options: ["25", "35", "15", "45"], correctAnswer: 0, explanation: "x = 900 : 36 = 25." },
      { id: "m_w3_q5", type: "multiple-choice", questionText: "Trung bình cộng số học sinh của 3 lớp có tổng là 105 bạn là:", options: ["32", "35", "38", "30"], correctAnswer: 1, explanation: "105 : 3 = 35 học sinh." },
      { id: "m_w3_q6", type: "multiple-choice", questionText: "Phép tính: 1 200 × 50 có kết quả là:", options: ["60 000", "6 000", "600 000", "600"], correctAnswer: 0, explanation: "1 200 × 50 = 60 000." },
      { id: "m_w3_q7", type: "multiple-choice", questionText: "Phép chia: 9 600 : 40 có kết quả là:", options: ["240", "24", "2 400", "204"], correctAnswer: 0, explanation: "9600 : 40 = 240." },
      { id: "m_w3_q8", type: "multiple-choice", questionText: "Một hình thoi có độ dài hai đường chéo là 8cm và 10cm. Diện tích hình thoi là:", options: ["80 cm²", "40 cm²", "40 cm", "20 cm²"], correctAnswer: 1, explanation: "S = (8 × 10) : 2 = 40 cm²." },
      { id: "m_w3_q9", type: "multiple-choice", questionText: "Tìm x: x : 15 = 40. x là:", options: ["600", "300", "400", "200"], correctAnswer: 0, explanation: "x = 40 × 15 = 600." },
      { id: "m_w3_q10", type: "multiple-choice", questionText: "Số gồm 9 trăm nghìn, 5 nghìn và 6 đơn vị là:", options: ["905 006", "950 006", "905 060", "900 506"], correctAnswer: 0, explanation: "905 006." },
      { id: "m_w3_q11", type: "multiple-choice", questionText: "Diện tích căn phòng 20 m² tương ứng bao nhiêu dm²?", options: ["200 dm²", "2 000 dm²", "20 000 dm²", "20 dm²"], correctAnswer: 1, explanation: "1 m² = 100 dm². 20 m² = 2 000 dm²." },
      { id: "m_w3_q12", type: "multiple-choice", questionText: "Phép tính: 456 + 124 × 2 bằng:", options: ["1 160", "704", "804", "604"], correctAnswer: 1, explanation: "456 + 248 = 704." },
      { id: "m_w3_q13", type: "multiple-choice", questionText: "Một năm nhuận có bao nhiêu ngày?", options: ["365 ngày", "366 ngày", "360 ngày", "364 ngày"], correctAnswer: 1, explanation: "Năm nhuận có 366 ngày (tháng 2 có 29 ngày)." },
      { id: "m_w3_q14", type: "multiple-choice", questionText: "Tìm x: 150 - x = 84. x là:", options: ["66", "76", "234", "84"], correctAnswer: 0, explanation: "x = 150 - 84 = 66." },
      { id: "m_w3_q15", type: "multiple-choice", questionText: "Số thích hợp điền: 3 tấn 50 kg = ... kg.", options: ["350", "3 050", "3 500", "30 050"], correctAnswer: 1, explanation: "3 000 + 50 = 3 050 kg." },
      { id: "m_w3_q16", type: "multiple-choice", questionText: "Số bé nhất trong dãy: 125 394, 125 943, 125 049, 125 490 là:", options: ["125 394", "125 943", "125 049", "125 490"], correctAnswer: 2, explanation: "Số 125 049 có hàng trăm là 0, bé nhất." },
      { id: "m_w3_q17", type: "multiple-choice", questionText: "Nếu a = 12, b = 5 thì giá trị của biểu thức a × b + 10 là:", options: ["70", "60", "80", "125"], correctAnswer: 0, explanation: "12 × 5 + 10 = 60 + 10 = 70." },
      { id: "m_w3_q18", type: "multiple-choice", questionText: "Phép chia 48 : 5 có số dư là:", options: ["1", "2", "3", "4"], correctAnswer: 2, explanation: "48 : 5 = 9 dư 3." },
      { id: "m_w3_q19", type: "multiple-choice", questionText: "Số chia hết cho 5 có chữ số tận cùng là:", options: ["0 hoặc 5", "chữ số chẵn", "chữ số lẻ", "chỉ số 5"], correctAnswer: 0, explanation: "Theo dấu hiệu chia hết cho 5." },
      {"id": "m_w3_q20", "type": "multiple-choice", "questionText": "Một tấm bìa hình chữ nhật có diện tích là 108 cm², chiều rộng là 9 cm. Chu vi của tấm bìa đó là:", "options": ["42 cm", "21 cm", "48 cm", "38 cm"], "correctAnswer": 0, "explanation": "Chiều dài của tấm bìa là: 108 : 9 = 12 (cm). Chu vi của tấm bìa đó là: (12 + 9) × 2 = 42 (cm)."},
      {"id": "m_w3_w1", "type": "written", "level": "nb", "questionText": "Đặt tính rồi tính: <br>a) 2345 × 15 <br>b) 1024 × 50 <br>c) 5780 : 34 <br>d) 11520 : 45 <br>e) 345600 + 125400 <br>f) 900500 - 345600", "correctAnswer": "a) 35 175; b) 51 200; c) 170; d) 256; e) 471 000; f) 554 900", "explanation": "Đặt tính và tính cẩn thận."},
      {"id": "m_w3_w2", "type": "written", "level": "th", "questionText": "Tính giá trị biểu thức: <br>a) 240 + 150 : 3 × 4 <br>b) 4500 - 250 × 12 <br>c) (345 + 155) : 25 <br>d) 8640 : 27 - 120 <br>e) 1250 : 25 × 4 <br>f) 990 : (15 + 18) × 2", "correctAnswer": "a) 440; b) 1 500; c) 20; d) 200; e) 200; f) 60", "explanation": "a) 240 + 50 × 4 = 240 + 200 = 440. b) 4500 - 3000 = 1500. c) 500 : 25 = 20. d) 320 - 120 = 200. e) 50 × 4 = 200. f) 990 : 33 × 2 = 30 × 2 = 60."},
      {"id": "m_w3_w3", "type": "written", "level": "vd", "questionText": "Một mảnh đất hình chữ nhật có chu vi là 160 m. Dọc theo chiều rộng, người ta ngăn mảnh đất thành hai phần: một phần hình vuông và một phần hình chữ nhật nhỏ. Chu vi của phần hình vuông lớn hơn chu vi của phần hình chữ nhật nhỏ là 20 m. <br>a) Tính kích thước chiều dài và chiều rộng của mảnh đất ban đầu. <br>b) Tính diện tích mảnh đất ban đầu.", "correctAnswer": "a) Chiều rộng: 30 m, Chiều dài: 50 m; b) 1 500 m²", "explanation": "Nửa chu vi ban đầu là 80m. Chiều dài + Chiều rộng = 80m. Chia mảnh đất thành một hình vuông cạnh bằng chiều rộng và một hình chữ nhật nhỏ. Chu vi hình vuông là 4 lần chiều rộng. Chu vi hình chữ nhật nhỏ là 2 lần chiều dài. Theo đề bài: 4 × rộng - 2 × dài = 20m. Mà dài = 80 - rộng, nên: 4 × rộng - 2 × (80 - rộng) = 20m => 6 × rộng - 160 = 20m => 6 × rộng = 180m => Chiều rộng = 30m. Chiều dài = 50m. Diện tích mảnh đất ban đầu: 50 × 30 = 1 500 m²."},
      {"id": "m_w3_w4", "type": "written", "level": "vdc", "questionText": "Tìm hai số tự nhiên biết tổng của chúng là 2345 và giữa chúng có 24 số tự nhiên khác. <br>a) Hãy tìm hiệu của hai số đó. <br>b) Xác định giá trị của mỗi số.", "correctAnswer": "a) Hiệu: 25; b) Số bé: 1160, Số lớn: 1185", "explanation": "Hiệu giữa hai số là 24 + 1 = 25. Số bé: (2345 - 25) : 2 = 1160. Số lớn: 1160 + 25 = 1185."},
      {"id": "m_w3_w5", "type": "written", "level": "vdt", "questionText": "Một con chó đuổi theo một con thỏ cách nó 20 m. Mỗi bước nhảy của con chó được 50 cm, con thỏ được 30 cm. Biết khi thỏ nhảy 1 bước thì chó cũng nhảy 1 bước. <br>a) Hỏi sau bao nhiêu bước nhảy thì con chó đuổi kịp con thỏ? <br>b) Lúc chó bắt được thỏ thì con thỏ đã chạy được quãng đường bao nhiêu mét?", "correctAnswer": "a) 100 bước nhảy; b) 30 m", "explanation": "Đổi 20 m = 2000 cm. Sau mỗi bước nhảy, con chó rút ngắn khoảng cách với con thỏ là: 50 - 30 = 20 (cm). Số bước nhảy để chó đuổi kịp thỏ là: 2000 : 20 = 100 (bước). Lúc bắt được thỏ, con thỏ đã chạy được quãng đường là: 100 × 30 = 3000 (cm) = 30 (m)."}
    ],
    vietnamese: {
      readingPassage: `<b>HƯƠNG VỊ QUÊ HƯƠNG THANH BÌNH</b><br><br>Quê nội tôi là một vùng bán sơn địa thanh bình. Nơi đây có những đồi chè xanh mướt ngút ngàn, những hàng cau cao vút thẳng tắp trước ngõ. Mỗi lần về quê, tôi thích nhất được cùng bà nội chuẩn bị bữa cơm trưa. Gian bếp nhỏ đượm mùi khói rơm khô và thoang thoảng hương thơm từ nồi cơm nếp mới chín.<br><br>Bà tôi thường bảo: "Cơm nếp quê mình dẻo và ngọt lắm, vì được làm từ những hạt gạo thấm đẫm mồ hôi gieo trồng của bà con lối xóm đấy cháu ạ!". Trong bữa ăn đầm ấm, tôi được thưởng thức những món ăn dân dã bà nấu: bát canh cua đồng ngọt mát, đĩa rau muống luộc xanh giòn ăn kèm cà pháo muối. Những món ăn bình dị ấy chứa đựng hương vị ngọt ngào của quê hương và tình yêu thương vô bờ bến của bà dành cho tôi. Dù đi đâu xa, hương vị ấy vẫn mãi đọng sâu trong tâm trí tôi.`,
      questions: [
        { id: "v_w3_q1", type: "multiple-choice", questionText: "Quê nội của nhân vật được nhắc đến thuộc vùng địa hình nào?", options: ["Vùng đồng bằng sông nước", "Vùng bán sơn địa thanh bình", "Vùng núi cao quanh năm sương phủ", "Đô thị tấp nập"], correctAnswer: 1, explanation: "Trích: 'Quê nội tôi là một vùng bán sơn địa thanh bình'." },
        { id: "v_w3_q2", type: "multiple-choice", questionText: "Gian bếp nhỏ đượm mùi khói gì?", options: ["Khói củi cành cây khô", "Khói rơm khô", "Khói than đá", "Không có khói"], correctAnswer: 1, explanation: "Trích: 'gian bếp nhỏ đượm mùi khói rơm khô'." },
        { id: "v_w3_q3", type: "multiple-choice", questionText: "Hương thơm gì bay ra từ nồi cơm của bà?", options: ["Cơm tẻ thơm lài", "Cơm nếp mới chín", "Cơm cháy vàng giòn", "Cơm đỗ xanh dẻo"], correctAnswer: 1, explanation: "Trích: 'nồi cơm nếp mới chín'." },
        { id: "v_w3_q4", type: "multiple-choice", questionText: "Theo bà, tại sao cơm nếp quê nhà lại ngọt dẻo?", options: ["Vì nêm thêm mật mía", "Vì gạo được ngâm kỹ", "Vì làm từ gạo thấm mồ hôi gieo trồng của bà con", "Vì nấu bằng nước mưa khơi sạch"], correctAnswer: 2, explanation: "Trích: 'vì được làm từ những hạt gạo thấm đẫm mồ hôi gieo trồng của bà con'." },
        { id: "v_w3_q5", type: "multiple-choice", questionText: "Món ăn nào được dùng kèm với canh cua đồng ngọt mát?", options: ["Thịt kho tàu", "Cà pháo muối và rau muống luộc", "Nem rán", "Cá bống kho tương"], correctAnswer: 1, explanation: "Trích: 'rau muống luộc xanh giòn ăn kèm cà pháo muối'." },
        { id: "v_w3_q6", type: "multiple-choice", questionText: "Những món ăn bình dị ấy chứa đựng tình cảm gì?", options: ["Sự xa hoa", "Tình thương của người bố", "Tình yêu thương vô bờ bến của bà dành cho cháu", "Sự vất vả cực nhọc"], correctAnswer: 2, explanation: "Trích: 'tình yêu thương vô bờ bến của bà dành cho tôi'." },
        { id: "v_w3_q7", type: "multiple-choice", questionText: "Từ 'âu yếm' thuộc loại từ nào?", options: ["Danh từ", "Động từ", "Tính từ", "Quan hệ từ"], correctAnswer: 2, explanation: "'âu yếm' chỉ thái độ, đặc điểm biểu cảm nên là tính từ." },
        { id: "v_w3_q8", type: "multiple-choice", questionText: "Trong câu nói của bà, dấu ngoặc kép dùng làm gì?", options: ["Trích dẫn lời nói trực tiếp của bà", "Nhấn mạnh từ ngữ đặc biệt", "Tên một cuốn sách", "Tỏ ý mỉa mai"], correctAnswer: 0, explanation: "Dẫn lời thoại nói trực tiếp." },
        { id: "v_w3_q9", type: "multiple-choice", questionText: "Từ nào đồng nghĩa với từ 'bình dị'?", options: ["Xa hoa", "Đơn sơ, giản dị", "Phức tạp", "Mỹ lệ"], correctAnswer: 1, explanation: "Đồng nghĩa là giản dị, đơn sơ." },
        { id: "v_w3_q10", type: "multiple-choice", questionText: "Tìm trạng ngữ chỉ địa điểm trong câu: 'Trước sân nhà, bà cháu đang ngồi nhặt rau.'", options: ["bà cháu", "nhặt rau", "Trước sân nhà", "đang ngồi"], correctAnswer: 2, explanation: "Trả lời cho câu hỏi 'Ở đâu?'." }
      ],
      grammar: [
        {"id": "v_w3_g1", "type": "fill-in-the-blank", "level": "nb", "questionText": "Xác định các loại tính từ trong các câu dưới đây: <br>a) Tìm tính từ chỉ màu sắc trong câu: 'Bông hoa hồng nhung đỏ thắm, mịn màng như nhung.' <br>b) Tìm tính từ chỉ hình dáng trong câu: 'Chú cún con tròn xoe như một quả bóng nỉ nằm ngoan ngoãn.' <br>c) Tìm tính từ chỉ tính cách trong câu: 'Bạn Lan vừa hiền lành, vừa chăm chỉ giúp đỡ cha mẹ.' <br>d) Tìm các tính từ trong câu: 'Đĩa rau muống bà luộc xanh giòn rất ngon.'", "correctAnswer": "a) đỏ thắm, mịn màng; b) tròn xoe, ngoan ngoãn; c) hiền lành, chăm chỉ; d) xanh, giòn, ngon", "explanation": "Tính từ chỉ màu sắc, hình dáng, đặc điểm tâm lý tính cách và hương vị, trạng thái vật lý."},
        {"id": "v_w3_g2", "type": "fill-in-the-blank", "level": "th", "questionText": "Điền từ thích hợp vào chỗ trống để hoàn thành các câu tục ngữ nói về phẩm chất con người: <br>a) Ăn quả nhớ kẻ trồng cây, ăn khoai nhớ kẻ cho ______ <br>b) Thẳng như ruột ______ <br>c) Đói cho sạch, rách cho ______ <br>d) Hiền như ______", "correctAnswer": "a) dây; b) ngựa; c) thơm; d) đất (hoặc bụt)", "explanation": "Các từ cần điền là: dây, ngựa, thơm, đất/bụt."},
        {"id": "v_w3_g3", "type": "written", "level": "vd", "questionText": "Viết câu theo các yêu cầu sau: <br>a) Đặt một câu cảm thể hiện cảm xúc ngạc nhiên trước vẻ đẹp của một loài hoa. <br>b) Đặt một câu miêu tả chú mèo/cún sử dụng ít nhất hai tính từ. <br>c) Đặt một câu có sử dụng biện pháp so sánh để tả đôi mắt của một con vật.", "correctAnswer": "a) Ôi, bông hoa hồng nhung nở đẹp quá! b) Chú mèo nhà em có bộ lông trắng muốt và rất mềm mại. c) Đôi mắt chú mèo tròn xoe và sáng lấp lánh như hai viên ngọc bích.", "explanation": "Tự đặt câu đúng ngữ pháp, đúng ngữ cảnh cảm thán, miêu tả có tính từ và so sánh."}
      ],
      writingPrompt: "Hãy viết một bức thư ngắn (từ 8 đến 10 câu) gửi cho một người bạn cũ kể lại những kỷ niệm đẹp đẽ của em trong chuyến đi nghỉ hè hoặc khi về thăm quê hương vừa qua.",
      writingRubric: [
        "Đúng bố cục bức thư (địa điểm, lời chào, nội dung thăm hỏi, kể chuyện, lời chúc, ký tên).",
        "Kể được kỷ niệm sinh động về kỳ nghỉ hè/về quê.",
        "Lời văn thân mật, tự nhiên.",
        "Trình bày sạch sẽ, câu từ đúng ngữ pháp."
      ]
    }
  },
  // Các tuần từ 4 đến 8 được tạo cấu trúc gọn nhẹ
  {
    week: 4,
    title: "Tuần 4: Học trò vùng cao",
    focus: "Phân số và các tính chất cơ bản, trạng ngữ nơi chốn/thời gian và văn tả đồ chơi",
    math: [
      { id: "m_w4_q1", type: "multiple-choice", questionText: "Phân số nào bằng phân số 3/4?", options: ["6/12", "9/16", "15/20", "12/16"], correctAnswer: 3, explanation: "3/4 = (3x4)/(4x4) = 12/16." },
      { id: "m_w4_q2", type: "multiple-choice", questionText: "Rút gọn phân số 24/36 về tối giản:", options: ["12/18", "6/9", "2/3", "3/4"], correctAnswer: 2, explanation: "24/36 = (24:12)/(36:12) = 2/3." },
      { id: "m_w4_q3", type: "multiple-choice", questionText: "Phân số lớn hơn 1 trong các phân số sau là:", options: ["4/5", "7/6", "3/3", "8/9"], correctAnswer: 1, explanation: "7/6 có tử lớn hơn mẫu nên > 1." },
      { id: "m_w4_q4", type: "multiple-choice", questionText: "Quy đồng mẫu số 2/5 và 3/7, mẫu số chung nhỏ nhất là:", options: ["12", "35", "10", "14"], correctAnswer: 1, explanation: "Mẫu chung là 5x7 = 35." },
      { id: "m_w4_q5", type: "multiple-choice", questionText: "Tìm x: x + 1/4 = 3/4. x bằng:", options: ["1/2", "2/4", "1", "1/4"], correctAnswer: 0, explanation: "x = 3/4 - 1/4 = 2/4 = 1/2." },
      { id: "m_w4_q6", type: "multiple-choice", questionText: "Số gồm 2 chục triệu, 4 triệu và 5 chục là:", options: ["24 000 050", "2 400 050", "24 050 000", "240 000 050"], correctAnswer: 0, explanation: "24 000 050." },
      { id: "m_w4_q7", type: "multiple-choice", questionText: "Phép nhân: 245 × 11 bằng:", options: ["2 695", "2 595", "2 450", "2 795"], correctAnswer: 0, explanation: "245 × 11 = 2 695." },
      { id: "m_w4_q8", type: "multiple-choice", questionText: "Phép chia: 4 500 : 90 bằng:", options: ["5", "50", "500", "55"], correctAnswer: 1, explanation: "4 500 : 90 = 50." },
      { id: "m_w4_q9", type: "multiple-choice", questionText: "Diện tích hình chữ nhật dài 2m, rộng 15dm là:", options: ["30 dm²", "300 dm²", "300 m²", "30 m²"], correctAnswer: 1, explanation: "2m = 20dm. Diện tích = 20 × 15 = 300 dm²." },
      { id: "m_w4_q10", type: "multiple-choice", questionText: "Tìm phân số của số sau: 2/3 của 60 là:", options: ["20", "40", "30", "50"], correctAnswer: 1, explanation: "60 × 2/3 = 40." },
      { id: "m_w4_q11", type: "multiple-choice", questionText: "Số nào chia hết cho cả 2, 3 và 5?", options: ["30", "15", "25", "20"], correctAnswer: 0, explanation: "30 tận cùng là 0 chia hết 2 và 5. Tổng chữ số chia hết 3." },
      { id: "m_w4_q12", type: "multiple-choice", questionText: "Trung bình cộng của 3 số: 15, 25, 35 là:", options: ["20", "25", "30", "15"], correctAnswer: 1, explanation: "(15+25+35)/3 = 25." },
      { id: "m_w4_q13", type: "multiple-choice", questionText: "Phân số 5/10 rút gọn được phân số nào?", options: ["1/2", "1/5", "2/5", "1/10"], correctAnswer: 0, explanation: "5/10 = 1/2." },
      { id: "m_w4_q14", type: "multiple-choice", questionText: "Đổi đơn vị: 1 thế kỷ = ... năm.", options: ["10 năm", "50 năm", "100 năm", "1000 năm"], correctAnswer: 2, explanation: "1 thế kỷ = 100 năm." },
      { id: "m_w4_q15", type: "multiple-choice", questionText: "Tìm x: x - 1/3 = 1/3. x là:", options: ["0", "2/3", "1", "1/3"], correctAnswer: 1, explanation: "x = 1/3 + 1/3 = 2/3." },
      { id: "m_w4_q16", type: "multiple-choice", questionText: "Hình thoi có độ dài hai đường chéo là 6m và 8m. Diện tích là:", options: ["48 m²", "24 m²", "14 m²", "24 m"], correctAnswer: 1, explanation: "S = (6x8)/2 = 24 m²." },
      { id: "m_w4_q17", type: "multiple-choice", questionText: "Phép chia 37 : 6 có số dư là:", options: ["1", "2", "3", "4"], correctAnswer: 0, explanation: "37 : 6 = 6 dư 1." },
      { id: "m_w4_q18", type: "multiple-choice", questionText: "Số chẵn nhỏ nhất có 5 chữ số giống nhau là:", options: ["22 222", "11 111", "88 888", "44 444"], correctAnswer: 0, explanation: "Số chẵn nhỏ nhất là 22 222." },
      { id: "m_w4_q19", type: "multiple-choice", questionText: "Điền số: 4m² 5dm² = ... dm².", options: ["45", "405", "450", "4005"], correctAnswer: 1, explanation: "400 + 5 = 405 dm²." },
      {"id": "m_w4_q20", "type": "multiple-choice", "questionText": "Một tấm bìa hình thoi có độ dài hai đường chéo lần lượt là 12 dm và 80 cm. Diện tích của tấm bìa hình thoi đó là:", "options": ["48 dm²", "96 dm²", "480 cm²", "960 cm²"], "correctAnswer": 0, "explanation": "Đổi 80 cm = 8 dm. Diện tích hình thoi là: (12 × 8) : 2 = 48 (dm²)."},
      {"id": "m_w4_w1", "type": "written", "level": "nb", "questionText": "Rút gọn các phân số sau về tối giản: <br>a) 18/30 <br>b) 24/36 <br>c) 35/70 <br>d) 45/105 <br>e) 60/150 <br>f) 72/96", "correctAnswer": "a) 3/5; b) 2/3; c) 1/2; d) 3/7; e) 2/5; f) 3/4", "explanation": "Rút gọn phân số bằng cách chia cả tử số và mẫu số cho ước chung lớn nhất."},
      {"id": "m_w4_w2", "type": "written", "level": "th", "questionText": "Quy đồng mẫu số hoặc so sánh các phân số sau: <br>a) Quy đồng 3/4 và 5/6 <br>b) Quy đồng 2/5 và 3/7 <br>c) Quy đồng 7/9 và 5/12 <br>d) So sánh 4/5 và 7/9 <br>e) So sánh 11/12 và 12/13 <br>f) So sánh 8/7 và 9/10", "correctAnswer": "a) 9/12 và 10/12; b) 14/35 và 15/35; c) 28/36 và 15/36; d) 4/5 > 7/9; e) 11/12 < 12/13; f) 8/7 > 9/10", "explanation": "Quy đồng mẫu số chung rồi so sánh tử số."},
      {"id": "m_w4_w3", "type": "written", "level": "vd", "questionText": "Một hình bình hành và một hình chữ nhật có cùng diện tích. Hình chữ nhật có chiều dài 24 cm, chiều rộng 15 cm. Hình bình hành có chiều cao là 18 cm. <br>a) Tính diện tích hình chữ nhật. <br>b) Tính độ dài đáy của hình bình hành đó.", "correctAnswer": "a) 360 cm²; b) 20 cm", "explanation": "Diện tích hình chữ nhật là: 24 × 15 = 360 (cm²). Vì diện tích hai hình bằng nhau nên đáy hình bình hành là: 360 : 18 = 20 (cm)."},
      {"id": "m_w4_w4", "type": "written", "level": "vdc", "questionText": "Một giá sách có hai ngăn. Số sách ở ngăn dưới gấp 3 lần số sách ở ngăn trên. Nếu chuyển 10 quyển từ ngăn dưới lên ngăn trên thì số sách ở ngăn dưới bằng 2 lần số sách ở ngăn trên. <br>a) Tính tổng số sách trên giá. <br>b) Hỏi lúc đầu mỗi ngăn có bao nhiêu quyển sách?", "correctAnswer": "a) 120 quyển; b) Ngăn trên: 30 quyển, Ngăn dưới: 90 quyển", "explanation": "Gọi số sách ngăn trên là x, ngăn dưới là 3x. Khi chuyển 10 quyển: ngăn dưới còn 3x-10, ngăn trên có x+10. Ta có: 3x-10 = 2(x+10) => x = 30. Số sách ngăn dưới là 90. Tổng số sách: 120 quyển."},
      {"id": "m_w4_w5", "type": "written", "level": "vdt", "questionText": "Bác An dành 1/2 diện tích thửa ruộng để trồng lúa, 1/3 diện tích để trồng rau quả, phần đất còn lại rộng 40 m² làm đường đi. <br>a) Tính tổng diện tích thửa ruộng của bác An. <br>b) Tính phần diện tích trồng lúa và trồng rau quả.", "correctAnswer": "a) 240 m²; b) Trồng lúa: 120 m², Rau quả: 80 m²", "explanation": "Phần diện tích làm đường đi chiếm: 1 - (1/2 + 1/3) = 1/6 thửa ruộng. Tổng diện tích: 40 × 6 = 240 (m²). Diện tích trồng lúa: 240 × 1/2 = 120 (m²). Diện tích rau quả: 240 × 1/3 = 80 (m²)."}
    ],
    vietnamese: {
      readingPassage: `<b>NGÔI TRƯỜNG TRÊN ĐỈNH NÚI PHÌA OẮC</b><br><br>Sáng sớm, sương mù dày đặc còn bao phủ khắp các sườn đồi, quấn quanh những mái nhà sàn lợp ngói âm dương của bản nhỏ trên đỉnh núi Phìa Oắc. Tiếng kẻng vang lên báo hiệu giờ học bắt đầu gõ nhịp giòn giã rộn rã núi rừng.<br><br>Những học trò nhỏ người Dao, người Mông trong trang phục thổ cẩm rực rỡ sắc màu, chân mang dép cao su, tíu tít gọi nhau băng qua các lối mòn nhỏ quanh co đầy sương lạnh để đến lớp. Ngôi trường nhỏ mái tôn tuy còn đơn sơ, gió vẫn luồn qua khe liếp lộng lạnh nhưng bên trong luôn ấm áp tiếng đọc bài đồng thanh ngọt ngào của học sinh. Các em đều chăm ngoan, mắt sáng ngời chăm chú nhìn lên tấm bảng đen. Trên khuôn mặt rám nắng vì sương gió là những nụ cười rạng rỡ và niềm khát khao học chữ để sau này đem tri thức về xây dựng quê hương, bản làng giàu đẹp hơn.`,
      questions: [
        { id: "v_w4_q1", type: "multiple-choice", questionText: "Bản nhỏ của các bạn học sinh trong bài nằm ở đâu?", options: ["Dưới thung lũng sâu", "Trên đỉnh núi cao Phìa Oắc", "Bên bờ hồ xanh mát", "Gần bãi biển cát trắng"], correctAnswer: 1, explanation: "Đoạn 1 nêu: 'bản nhỏ trên đỉnh núi Phìa Oắc'." },
        { id: "v_w4_q2", type: "multiple-choice", questionText: "Vào sáng sớm, thời tiết ở bản nhỏ thế nào?", options: ["Nắng nóng oi bức", "Mưa rào nặng hạt", "Sương mù dày đặc bao phủ", "Gió lốc mạnh mẽ"], correctAnswer: 2, explanation: "Trích: 'sáng sớm, sương mù dày đặc còn bao phủ'." },
        { id: "v_w4_q3", type: "multiple-choice", questionText: "Âm thanh nào báo hiệu giờ học bắt đầu?", options: ["Tiếng trống trường", "Tiếng chuông điện thoại", "Tiếng kẻng gõ nhịp giòn giã", "Tiếng hát của thầy cô"], correctAnswer: 2, explanation: "Trích: 'tiếng kẻng vang lên báo hiệu giờ học bắt đầu'." },
        { id: "v_w4_q4", type: "multiple-choice", questionText: "Các bạn nhỏ đi học thuộc các dân tộc nào?", options: ["Dân tộc Kinh, Tày", "Dân tộc Dao, Mông", "Dân tộc Thái, Mường", "Dân tộc Ê-đê, Gia-rai"], correctAnswer: 1, explanation: "Trích: 'học trò nhỏ người Dao, người Mông'." },
        { id: "v_w4_q5", type: "multiple-choice", questionText: "Trang phục đi học của các em có đặc điểm gì?", options: ["Đồng phục áo trắng quần xanh", "Trang phục thổ cẩm rực rỡ sắc màu", "Quần áo thun thể thao năng động", "Áo ấm phao dày cộm"], correctAnswer: 1, explanation: "Trích: 'trang phục thổ cẩm rực rỡ sắc màu'." },
        { id: "v_w4_q6", type: "multiple-choice", questionText: "Trường học trên núi được tả có đặc điểm gì?", options: ["Toà nhà 3 tầng khang trang", "Ngôi trường mái tôn đơn sơ lộng gió khe liếp", "Trường học nằm sâu dưới hầm", "Trường học hiện đại đầy đủ máy tính"], correctAnswer: 1, explanation: "Trích: 'ngôi trường nhỏ mái tôn tuy còn đơn sơ, gió luồn khe liếp'." },
        { id: "v_w4_q7", type: "multiple-choice", questionText: "Điều gì giữ cho lớp học vùng cao luôn ấm áp?", options: ["Chiếc điều hoà hai chiều", "Tiếng đọc bài đồng thanh ngọt ngào của học sinh", "Chiếc lò sưởi củi đỏ lửa", "Nắng ấm mặt trời chiếu rọi"], correctAnswer: 1, explanation: "Trích: 'bên trong luôn ấm áp tiếng đọc bài đồng thanh ngọt ngào'." },
        { id: "v_w4_q8", type: "multiple-choice", questionText: "Khuôn mặt rám nắng của các em hiện lên điều gì?", options: ["Sự mệt mỏi, buồn chán", "Nụ cười rạng rỡ và khát vọng học chữ", "Sự tức giận, thất vọng", "Sự nhút nhát, sợ sệt"], correctAnswer: 1, explanation: "Trích: 'nụ cười rạng rỡ và niềm khát khao học chữ'." },
        { id: "v_w4_q9", type: "multiple-choice", questionText: "Thành phần 'Sáng sớm' trong câu đầu đóng vai trò gì?", options: ["Chủ ngữ", "Vị ngữ", "Trạng ngữ chỉ thời gian", "Trạng ngữ chỉ nơi chốn"], correctAnswer: 2, explanation: "Trả lời cho câu hỏi 'Khi nào?'." },
        { id: "v_w4_q10", type: "multiple-choice", questionText: "Từ 'chăm ngoan' thuộc từ loại nào?", options: ["Danh từ", "Động từ", "Tính từ", "Thán từ"], correctAnswer: 2, explanation: "Chỉ tính chất, đặc điểm của học sinh." }
      ],
      grammar: [
        {"id": "v_w4_g1", "type": "fill-in-the-blank", "level": "nb", "questionText": "Xác định trạng ngữ chỉ nơi chốn trong các câu dưới đây: <br>a) Tìm trạng ngữ chỉ nơi chốn trong câu: 'Trên các sườn đồi, những ruộng bậc thang uốn lượn đẹp mắt.' <br>b) Tìm trạng ngữ chỉ nơi chốn trong câu: 'Dưới bóng mát của cây bàng cổ thụ, học sinh đang chơi lò cò.' <br>c) Điền thêm trạng ngữ chỉ nơi chốn thích hợp vào câu: '___________, hoa phượng vĩ nở đỏ rực báo hiệu hè về.' <br>d) Trạng ngữ chỉ nơi chốn thường trả lời cho câu hỏi nào?", "correctAnswer": "a) Trên các sườn đồi; b) Dưới bóng mát của cây bàng cổ thụ; c) Trên sân trường (hoặc Ở ven đường); d) Ở đâu?", "explanation": "Trạng ngữ chỉ nơi chốn xác định địa điểm xảy ra sự việc, trả lời câu hỏi 'Ở đâu?'."},
        {"id": "v_w4_g2", "type": "fill-in-the-blank", "level": "th", "questionText": "Điền từ thích hợp để hoàn thành các thành ngữ, tục ngữ sau: <br>a) Nhà sạch thì mát, bát sạch ______ <br>b) Chớp đông nhấp nháy, gà gáy thì ______ <br>c) Gần mực thì đen, gần đèn thì ______ <br>d) Tấc đất tấc ______", "correctAnswer": "a) ngon cơm; b) mưa; c) rạng (hoặc sáng); d) vàng", "explanation": "Các từ cần điền để hoàn chỉnh tục ngữ dân gian: ngon cơm, mưa, rạng, vàng."},
        {"id": "v_w4_g3", "type": "written", "level": "vd", "questionText": "Viết câu theo các yêu cầu sau: <br>a) Đặt một câu tả một món đồ chơi em yêu thích có sử dụng biện pháp so sánh. <br>b) Đặt một câu kể về góc học tập của em có sử dụng trạng ngữ chỉ nơi chốn đứng đầu câu. <br>c) Đặt một câu hỏi mượn đồ dùng học tập của bạn một cách lịch sự.", "correctAnswer": "a) Chú gấu bông của em mềm mại như một đám mây nhỏ. b) Trên bàn học, chiếc đèn bàn tỏa ánh sáng dịu mát. c) Lan ơi, cậu cho tớ mượn chiếc thước kẻ một lát được không?", "explanation": "Học sinh tự đặt câu đúng cấu trúc ngữ pháp và đúng kiểu câu, phương tiện so sánh, trạng ngữ chỉ nơi chốn."}
      ],
      writingPrompt: "Viết một đoạn văn ngắn (từ 7 đến 9 câu) miêu tả lại một món đồ chơi em thích nhất (như con búp bê, bộ xếp hình Lego, chiếc ô tô điều khiển từ xa, chú gấu bông...).",
      writingRubric: [
        "Viết đúng thể loại miêu tả đồ chơi.",
        "Nêu bật hình dáng, kích thước, màu sắc và công dụng.",
        "Sử dụng so sánh, nhân hóa khơi gợi tình cảm gắn bó.",
        "Diễn đạt trôi chảy, không sai lỗi chính tả."
      ]
    }
  },
  {
    week: 5,
    title: "Tuần 5: Lũy tre làng ta",
    focus: "Cộng trừ phân số, trạng ngữ chỉ nguyên nhân/mục đích và dàn ý bài văn tả cảnh",
    math: [
      { id: "m_w5_q1", type: "multiple-choice", questionText: "Kết quả của phép cộng: 2/5 + 1/3 là:", options: ["3/8", "11/15", "3/15", "7/15"], correctAnswer: 1, explanation: "6/15 + 5/15 = 11/15." },
      { id: "m_w5_q2", type: "multiple-choice", questionText: "Kết quả của phép trừ: 5/6 - 2/9 là:", options: ["3/3", "11/18", "3/18", "7/18"], correctAnswer: 1, explanation: "15/18 - 4/18 = 11/18." },
      { id: "m_w5_q3", type: "multiple-choice", questionText: "Tính giá trị biểu thức: 2 - 3/5. Kết quả là:", options: ["1/5", "7/5", "3/5", "5/5"], correctAnswer: 1, explanation: "10/5 - 3/5 = 7/5." },
      { id: "m_w5_q4", type: "multiple-choice", questionText: "Vòi thứ nhất chảy 2/7 bể, vòi thứ hai chảy 3/8 bể. Cả hai vòi chảy:", options: ["5/15", "37/56", "5/56", "17/56"], correctAnswer: 1, explanation: "16/56 + 21/56 = 37/56 bể." },
      { id: "m_w5_q5", type: "multiple-choice", questionText: "Tính diện tích hình bình hành đáy 24m, cao 18m:", options: ["432 m²", "432 m", "216 m²", "420 m²"], correctAnswer: 0, explanation: "24 × 18 = 432 m²." },
      { id: "m_w5_q6", type: "multiple-choice", questionText: "Phân số nào dưới đây là phân số tối giản?", options: ["4/6", "9/12", "3/7", "8/10"], correctAnswer: 2, explanation: "3/7 không rút gọn được nữa." },
      { id: "m_w5_q7", type: "multiple-choice", questionText: "Số thích hợp điền: 5 tấn 7 kg = ... kg.", options: ["57", "507", "5 007", "57 000"], correctAnswer: 2, explanation: "5 000 + 7 = 5 007 kg." },
      { id: "m_w5_q8", type: "multiple-choice", questionText: "Tìm x: x + 1/5 = 4/5. x là:", options: ["3/5", "1", "3/10", "1/5"], correctAnswer: 0, explanation: "x = 4/5 - 1/5 = 3/5." },
      { id: "m_w5_q9", type: "multiple-choice", questionText: "Số chia hết cho cả 3 và 9 là:", options: ["12", "18", "21", "24"], correctAnswer: 1, explanation: "18 chia hết cho 9 nên chia hết cho 3." },
      { id: "m_w5_q10", type: "multiple-choice", questionText: "Trung bình cộng của 2 số là 50. Số bé là 40, số lớn là:", options: ["60", "50", "40", "70"], correctAnswer: 0, explanation: "Tổng là 100. Số lớn = 100 - 40 = 60." },
      { id: "m_w5_q11", type: "multiple-choice", questionText: "Phép nhân: 125 × 80 bằng bao nhiêu?", options: ["1 000", "10 000", "100 000", "5 000"], correctAnswer: 1, explanation: "125 × 80 = 10 000." },
      { id: "m_w5_q12", type: "multiple-choice", questionText: "Phép chia: 3600 : 120 bằng:", options: ["300", "30", "3", "33"], correctAnswer: 1, explanation: "3600 : 120 = 30." },
      { id: "m_w5_q13", type: "multiple-choice", questionText: "Một hình vuông có chu vi 36 cm. Diện tích của nó là:", options: ["81 cm²", "36 cm²", "64 cm²", "144 cm²"], correctAnswer: 0, explanation: "Cạnh = 9cm. Diện tích = 9x9 = 81 cm²." },
      { id: "m_w5_q14", type: "multiple-choice", questionText: "Số lớn nhất có 5 chữ số là:", options: ["99 999", "10 000", "98 765", "90 000"], correctAnswer: 0, explanation: "99 999." },
      { id: "m_w5_q15", type: "multiple-choice", questionText: "Tìm x: x - 1/2 = 1/4. x là:", options: ["3/4", "1/4", "1/2", "1/8"], correctAnswer: 0, explanation: "x = 1/4 + 1/2 = 3/4." },
      { id: "m_w5_q16", type: "multiple-choice", questionText: "Một năm có bao nhiêu tháng có 31 ngày?", options: ["7 tháng", "6 tháng", "8 tháng", "5 tháng"], correctAnswer: 0, explanation: "Các tháng 1, 3, 5, 7, 8, 10, 12 (tổng cộng 7 tháng)." },
      { id: "m_w5_q17", type: "multiple-choice", questionText: "Tính: 3/7 + 4/7 = ...", options: ["1", "7/14", "12/49", "7"], correctAnswer: 0, explanation: "7/7 = 1." },
      { id: "m_w5_q18", type: "multiple-choice", questionText: "Lớp triệu của số 123 456 789 gồm các chữ số:", options: ["1, 2, 3", "4, 5, 6", "7, 8, 9", "1, 5, 9"], correctAnswer: 0, explanation: "1, 2, 3 ở lớp triệu." },
      { id: "m_w5_q19", type: "multiple-choice", questionText: "Chu vi hình bình hành có cạnh 10cm và 6cm là:", options: ["32 cm", "16 cm", "60 cm²", "32 cm²"], correctAnswer: 0, explanation: "(10+6)×2 = 32 cm." },
      {"id": "m_w5_q20", "type": "multiple-choice", "questionText": "Một mảnh vườn hình chữ nhật có chu vi là 90 m, chiều rộng bằng 2/3 chiều dài. Diện tích của mảnh vườn đó là:", "options": ["486 m²", "500 m²", "450 m²", "400 m²"], "correctAnswer": 0, "explanation": "Nửa chu vi: 90 : 2 = 45 (m). Chiều rộng: 45 : (2 + 3) × 2 = 18 (m). Chiều dài: 45 - 18 = 27 (m). Diện tích: 27 × 18 = 486 (m²)."},
      {"id": "m_w5_w1", "type": "written", "level": "nb", "questionText": "Tính kết quả các phép tính sau: <br>a) 3/8 + 1/8 <br>b) 5/6 - 1/6 <br>c) 2/5 + 1/3 <br>d) 7/8 - 1/4 <br>e) 2 - 3/5 <br>f) 4/7 + 3", "correctAnswer": "a) 1/2; b) 2/3; c) 11/15; d) 5/8; e) 7/5; f) 25/7", "explanation": "Quy đồng mẫu số rồi thực hiện phép cộng trừ phân số."},
      {"id": "m_w5_w2", "type": "written", "level": "th", "questionText": "Tính giá trị biểu thức: <br>a) 3/4 + 1/2 - 1/3 <br>b) 5/6 - (1/3 + 1/4) <br>c) 2 - 3/7 - 2/7 <br>d) 4/5 + 2/3 - 1/2 <br>e) 7/12 - 1/4 + 5/6 <br>f) (1/2 + 2/3) - 3/4", "correctAnswer": "a) 11/12; b) 1/4; c) 9/7; d) 29/30; e) 7/6; f) 5/12", "explanation": "Tính toán theo quy tắc từ trái sang phải hoặc tính trong ngoặc trước."},
      {"id": "m_w5_w3", "type": "written", "level": "vd", "questionText": "Một cái sân hình chữ nhật có chu vi là 110 m. Người ta tăng chiều rộng lên 5 m thì sân trở thành một hình vuông. <br>a) Tính diện tích cái sân ban đầu. <br>b) Người ta lát sân bằng các viên gạch hình vuông cạnh 5 dm. Hỏi cần bao nhiêu viên gạch?", "correctAnswer": "a) 750 m²; b) 3 000 viên", "explanation": "Nửa chu vi cái sân: 110 : 2 = 55 (m). Chiều dài hơn chiều rộng là 5 m. Chiều rộng là: (55 - 5) : 2 = 25 (m). Chiều dài là: 25 + 5 = 30 (m). Diện tích cái sân: 30 × 25 = 750 (m²). Diện tích 1 viên gạch: 5 × 5 = 25 (dm²) = 0.25 (m²). Số viên gạch: 750 × 100 : 25 = 3 000 (viên)."},
      {"id": "m_w5_w4", "type": "written", "level": "vdc", "questionText": "Hai kho thóc chứa tất cả 380 tấn thóc. Nếu người ta lấy đi 1/3 số thóc ở kho thứ nhất và 2/5 số thóc ở kho thứ hai thì số thóc còn lại ở hai kho bằng nhau. <br>a) Tính số thóc lúc đầu ở mỗi kho. <br>b) Tính số thóc đã lấy ra ở mỗi kho.", "correctAnswer": "a) Kho 1: 180 tấn, Kho 2: 200 tấn; b) Kho 1: 60 tấn, Kho 2: 80 tấn", "explanation": "Số thóc còn lại ở kho 1 là 2/3, kho 2 là 3/5. Vì 2/3 kho 1 = 3/5 kho 2, hay 6/9 kho 1 = 6/10 kho 2. Tỉ số kho 1 và kho 2 là 9/10. Tổng số phần là 19. Kho 1: 180 tấn, Kho 2: 200 tấn. Đã lấy: Kho 1: 60 tấn, Kho 2: 80 tấn."},
      {"id": "m_w5_w5", "type": "written", "level": "vdt", "questionText": "Nếu bể không có nước, vòi thứ nhất chảy trong 4 giờ sẽ đầy bể, vòi thứ hai chảy trong 5 giờ sẽ đầy bể. Người ta mở cả hai vòi cùng chảy một lúc vào bể trống. <br>a) Sau 2 giờ, cả hai vòi chảy được bao nhiêu phần bể nước? <br>b) Phần bể chưa có nước chiếm bao nhiêu phần của bể?", "correctAnswer": "a) 9/10 bể; b) 1/10 bể", "explanation": "Một giờ vòi 1 chảy 1/4 bể, vòi 2 chảy 1/5 bể. Cả hai vòi chảy trong 1 giờ được 9/20 bể. Sau 2 giờ chảy được: 9/20 × 2 = 9/10 (bể). Còn lại: 1 - 9/10 = 1/10 (bể)."}
    ],
    vietnamese: {
      readingPassage: `<b>LŨY TRE XANH LÀNG QUÊ TA</b><br><br>Lũy tre xanh từ lâu đã trở thành biểu tượng quen thuộc, gắn liền với bức tranh làng quê Việt Nam thanh bình. Tre mọc thành bờ, thành bụi kiên cố bọc lấy quanh làng tựa như một bức tường thành xanh vững chắc bảo vệ xóm thôn khỏi giông bão thiên tai.<br><br>Nhìn từ xa, lũy tre đan cài ken đặc vào nhau làm dịu bớt cái nắng chang chang của những trưa hè oi ả. Thân tre gầy guộc, hình ống thẳng tắp, chia thành nhiều đốt mộc mạc. Lá tre nhỏ nhắn, nhọn hoắt tạo thành những vòm lá xanh mát rượi xào xạc hòa cùng tiếng gió vi vu tạo nên khúc nhạc đồng quê dịu êm. Dưới bóng râm của lũy tre, các cụ già thường ngồi tựa lưng trò chuyện, nhấp chén trà xanh, trẻ con thì tíu tít chơi ô ăn quan, đánh chuyền rộn vang tiếng cười tinh nghịch. Tre không chỉ cho bóng mát mà còn cung cấp nguồn nguyên liệu dẻo dai làm rổ, rá, thúng, mủng thân quen. Tre gắn bó thủy chung bảo bọc với cuộc sống người dân quê tôi từ đời này qua đời khác.`,
      questions: [
        { id: "v_w5_q1", type: "multiple-choice", questionText: "Lũy tre xanh là biểu tượng của cảnh vật nào?", options: ["Thành thị sầm uất", "Làng quê Việt Nam thanh bình", "Khu công nghiệp hiện đại", "Vùng núi cao biên giới"], correctAnswer: 1, explanation: "Trích: 'biểu tượng quen thuộc, gắn liền với bức tranh làng quê Việt Nam'." },
        { id: "v_w5_q2", type: "multiple-choice", questionText: "Tre mọc thành bờ bụi quanh làng tựa như cái gì?", options: ["Lâu đài cổ kính", "Bức tường thành xanh vững chắc bảo vệ xóm thôn", "Một chiếc ô khổng lồ rực rỡ", "Hàng rào hoa rực rỡ"], correctAnswer: 1, explanation: "Trích: 'tựa như một bức tường thành xanh vững chắc'." },
        { id: "v_w5_q3", type: "multiple-choice", questionText: "Lũy tre đan dày giúp ích gì vào những trưa hè?", options: ["Làm tăng cái nắng gắt", "Làm dịu bớt cái nắng chang chang oi ả", "Tạo ra những cơn mưa rào", "Cản gió mát thổi vào làng"], correctAnswer: 1, explanation: "Trích: 'làm dịu bớt cái nắng chang chang của những trưa hè'." },
        { id: "v_w5_q4", type: "multiple-choice", questionText: "Thân tre được tả có đặc điểm gì?", options: ["Mập mạp, nhiều cành gai", "Gầy guộc, thẳng tắp chia nhiều đốt mộc mạc", "Mềm mại như dải lụa", "Khổng lồ xù xì"], correctAnswer: 1, explanation: "Trích: 'Thân tre gầy guộc, hình ống thẳng tắp, chia thành nhiều đốt'." },
        { id: "v_w5_q5", type: "multiple-choice", questionText: "Lá tre được miêu tả thế nào?", options: ["Lá to tròn như lá bàng", "Nhỏ nhắn, nhọn hoắt tạo vòm lá xanh mát", "Màu đỏ rực rực rỡ", "Lá kim nhọn hoắt dài"], correctAnswer: 1, explanation: "Trích: 'Lá tre nhỏ nhắn, nhọn hoắt tạo thành những vòm lá'." },
        { id: "v_w5_q6", type: "multiple-choice", questionText: "Dưới bóng tre diễn ra hoạt động nào của cụ già?", options: ["Đánh cờ tướng kịch tính", "Tựa lưng trò chuyện và nhấp chén trà xanh", "Trồng cây hoa hồng", "Đọc báo buổi sáng"], correctAnswer: 1, explanation: "Trích: 'các cụ già thường ngồi tựa lưng trò chuyện, nhấp chén trà'." },
        { id: "v_w5_q7", type: "multiple-choice", questionText: "Trẻ con làm trò chơi gì dưới bóng râm lũy tre?", options: ["Chơi game điện thoại", "Tíu tít chơi ô ăn quan, đánh chuyền rộn vang tiếng cười", "Đá bóng quyết liệt", "Chạy đuổi bắt trên đê"], correctAnswer: 1, explanation: "Trích: 'trẻ con thì tíu tít chơi ô ăn quan, đánh chuyền'." },
        { id: "v_w5_q8", type: "multiple-choice", questionText: "Nguyên liệu từ tre dùng để làm gì trong đời sống?", options: ["Xây nhà cao tầng", "Đan rổ, rá, thúng, mủng thân quen", "Chế tạo xe cộ", "Làm bút viết"], correctAnswer: 1, explanation: "Trích: 'nguồn nguyên liệu dẻo dai làm rổ, rá, thúng, mủng'." },
        { id: "v_w5_q9", type: "multiple-choice", questionText: "Trạng ngữ 'Nhờ chăm chỉ tưới nước mỗi ngày' biểu thị điều gì?", options: ["Nơi chốn", "Thời gian", "Nguyên nhân", "Mục đích"], correctAnswer: 2, explanation: "Trả lời câu hỏi 'Nhờ đâu?'." },
        { id: "v_w5_q10", type: "multiple-choice", questionText: "Câu nào chứa trạng ngữ mục đích?", options: ["Vì trời mưa, đường làng trơn trượt.", "Để bảo vệ môi trường, em dọn rác.", "Dưới bóng tre, em vui chơi thoải mái.", "Sáng sớm, em đi học."], correctAnswer: 1, explanation: "'Để bảo vệ môi trường' chỉ mục đích hành động." }
      ],
      grammar: [
        {"id": "v_w5_g1", "type": "fill-in-the-blank", "level": "nb", "questionText": "Xác định trạng ngữ chỉ nguyên nhân trong các câu dưới đây: <br>a) Tìm trạng ngữ chỉ nguyên nhân trong câu: 'Vì bão lớn, nhiều cây cối ở ven đường đã bị đổ rạp.' <br>b) Tìm trạng ngữ chỉ nguyên nhân trong câu: 'Nhờ chăm chỉ tập luyện, Nam đã đạt giải nhất giải chạy việt dã.' <br>c) Điền thêm trạng ngữ chỉ nguyên nhân thích hợp vào chỗ trống: '___________, lớp 4C được tuyên dương trong buổi sinh hoạt dưới cờ.' <br>d) Trạng ngữ chỉ nguyên nhân thường trả lời cho câu hỏi nào?", "correctAnswer": "a) Vì bão lớn; b) Nhờ chăm chỉ tập luyện; c) Nhờ tích cực tham gia các hoạt động (hoặc Vì đạt thành tích tốt); d) Vì sao? (hoặc Nhờ đâu?, Do đâu?)", "explanation": "Trạng ngữ chỉ nguyên nhân bắt đầu bằng từ Vì, Nhờ, Do... chỉ lí do dẫn đến sự việc, trả lời câu hỏi Vì sao?."},
        {"id": "v_w5_g2", "type": "fill-in-the-blank", "level": "th", "questionText": "Điền từ thích hợp để hoàn thành các câu ca dao, tục ngữ sau: <br>a) Con có cha như nhà có nóc, con không cha như ______ vơ vơ. <br>b) Nước mắt chảy ______ <br>c) Khôn ngoan đối đáp người ngoài, gà cùng một mẹ chớ hoài ______ nhau. <br>d) Kính trên nhường ______", "correctAnswer": "a) lá; b) xuôi; c) đá; d) dưới", "explanation": "Các từ hoàn thiện ca dao, tục ngữ: lá (lá vơ vơ), xuôi, đá, dưới."},
        {"id": "v_w5_g3", "type": "written", "level": "vd", "questionText": "Viết câu theo các yêu cầu sau: <br>a) Đặt một câu tả tiếng ve kêu vào mùa hè có sử dụng biện pháp nhân hóa. <br>b) Đặt một câu kể nói về kết quả học tập tốt có sử dụng trạng ngữ chỉ nguyên nhân. <br>c) Đặt một câu cảm thán khen ngợi bóng mát to lớn của cây bàng cổ thụ ở sân trường.", "correctAnswer": "a) Trên vòm phượng vĩ, những chú ve đang đồng ca bản nhạc mùa hè rộn rã. b) Nhờ siêng năng học bài mỗi tối nên em đã đạt điểm cao. c) Chao ôi, cây bàng cổ thụ tỏa bóng mát rượi cả một góc sân trường!", "explanation": "Câu viết đúng ngữ pháp, đạt các đặc điểm nhân hóa ve kêu, trạng ngữ chỉ nguyên nhân và câu cảm thán."}
      ],
      writingPrompt: "Hãy lập dàn ý chi tiết cho bài văn miêu tả cảnh một buổi sáng bình minh trên quê hương em hoặc nơi em đang sinh sống (ví dụ: cánh đồng lúa chín, công viên gần nhà, dòng sông quê hương...). Dàn ý cần đủ 3 phần: Mở bài, Thân bài, Kết bài.",
      writingRubric: [
        "Đầy đủ bố cục 3 phần của dàn ý văn tả cảnh.",
        "Mở bài giới thiệu cảnh vật; Thân bài có tả bao quát, tả chi tiết theo thời gian/không gian và hoạt động; Kết bài tình cảm.",
        "Sử dụng từ ngữ miêu tả hình ảnh, âm thanh, màu sắc rõ ràng.",
        "Trình bày khoa học, mạch lạc."
      ]
    }
  },
  {
    week: 6,
    title: "Tuần 6: Trái tim người mẹ",
    focus: "Nhân chia phân số, biện pháp nhân hóa, trạng ngữ cách thức và văn tả người thân",
    math: [
      { id: "m_w6_q1", type: "multiple-choice", questionText: "Kết quả của phép nhân phân số: 3/5 × 5/7 là:", options: ["15/35", "8/12", "3/7", "21/25"], correctAnswer: 2, explanation: "3/5 × 5/7 = 3/7." },
      { id: "m_w6_q2", type: "multiple-choice", questionText: "Kết quả của phép chia phân số: 4/9 : 2/3 là:", options: ["8/27", "2/3", "6/9", "4/6"], correctAnswer: 1, explanation: "4/9 × 3/2 = 12/18 = 2/3." },
      { id: "m_w6_q3", type: "multiple-choice", questionText: "Một tấm bìa hình chữ nhật có chiều dài 4/5 m, chiều rộng 1/2 m. Diện tích tấm bìa đó là:", options: ["2/5 m²", "9/10 m²", "2/5 m", "13/10 m²"], correctAnswer: 0, explanation: "4/5 × 1/2 = 4/10 = 2/5 m²." },
      { id: "m_w6_q4", type: "multiple-choice", questionText: "Bác Nam dành 2/3 diện tích mảnh vườn 150m² để trồng rau. Phần đất trồng rau là:", options: ["50 m²", "100 m²", "75 m²", "120 m²"], correctAnswer: 1, explanation: "150 × 2/3 = 100 m²." },
      { id: "m_w6_q5", type: "multiple-choice", questionText: "Độ dài chéo thứ nhất hình thoi là 18cm, chéo thứ hai bằng 5/6 chéo thứ nhất. Diện tích là:", options: ["135 cm²", "270 cm²", "15 cm²", "135 cm"], correctAnswer: 0, explanation: "Chéo 2 = 15cm. Diện tích = (18×15)/2 = 135 cm²." },
      { id: "m_w6_q6", type: "multiple-choice", questionText: "Rút gọn phân số 15/25 ta được:", options: ["3/5", "5/3", "1/2", "3/4"], correctAnswer: 0, explanation: "15/25 = 3/5." },
      { id: "m_w6_q7", type: "multiple-choice", questionText: "Tìm x: x × 3/4 = 9/8. x bằng:", options: ["3/2", "2/3", "27/32", "1/2"], correctAnswer: 0, explanation: "x = 9/8 : 3/4 = 9/8 × 4/3 = 36/24 = 3/2." },
      { id: "m_w6_q8", type: "multiple-choice", questionText: "Kết quả của phép tính: 5/6 : 5 là:", options: ["1/6", "25/6", "5/30", "6"], correctAnswer: 0, explanation: "5/6 × 1/5 = 1/6." },
      { id: "m_w6_q9", type: "multiple-choice", questionText: "Số gồm 5 triệu, 4 trăm nghìn, 2 trăm và 9 đơn vị là:", options: ["5 400 209", "5 040 209", "5 402 009", "542 009"], correctAnswer: 0, explanation: "5 400 209." },
      { id: "m_w6_q10", type: "multiple-choice", questionText: "Số thích hợp điền: 3 giờ 20 phút = ... phút.", options: ["180", "200", "220", "140"], correctAnswer: 1, explanation: "3 × 60 + 20 = 200 phút." },
      { id: "m_w6_q11", type: "multiple-choice", questionText: "Số nào chia hết cho 9?", options: ["123", "234", "345", "456"], correctAnswer: 1, explanation: "2+3+4 = 9 chia hết 9." },
      { id: "m_w6_q12", type: "multiple-choice", questionText: "Tính diện tích hình chữ nhật dài 2/3 m, rộng 1/4 m:", options: ["1/6 m²", "3/8 m²", "5/12 m²", "1/6 m"], correctAnswer: 0, explanation: "2/3 × 1/4 = 2/12 = 1/6 m²." },
      { id: "m_w6_q13", type: "multiple-choice", questionText: "Tìm x: x : 2/5 = 5/6. x bằng:", options: ["1/3", "25/12", "12/25", "3"], correctAnswer: 0, explanation: "x = 5/6 × 2/5 = 10/30 = 1/3." },
      { id: "m_w6_q14", type: "multiple-choice", questionText: "Điền số: 2 tạ 5 kg = ... kg.", options: ["25", "205", "250", "2005"], correctAnswer: 1, explanation: "200 + 5 = 205 kg." },
      { id: "m_w6_q15", type: "multiple-choice", questionText: "Số chẵn lớn nhất có 6 chữ số khác nhau là:", options: ["999 998", "987 654", "987 652", "987 650"], correctAnswer: 1, explanation: "987 654." },
      { id: "m_w6_q16", type: "multiple-choice", questionText: "Một ngày có bao nhiêu phút?", options: ["1 440 phút", "720 phút", "1 200 phút", "3 600 phút"], correctAnswer: 0, explanation: "24 × 60 = 1 440 phút." },
      { id: "m_w6_q17", type: "multiple-choice", questionText: "Phép nhân: 204 × 30 bằng:", options: ["6 120", "612", "60 120", "61 200"], correctAnswer: 0, explanation: "204 × 30 = 6 120." },
      { id: "m_w6_q18", type: "multiple-choice", questionText: "Số dư của phép chia 58 : 9 là:", options: ["4", "5", "6", "7"], correctAnswer: 0, explanation: "58 = 9x6 + 4. Số dư là 4." },
      { id: "m_w6_q19", type: "multiple-choice", questionText: "Trung bình cộng của hai số là 100, số lớn là 120. Số bé là:", options: ["80", "100", "90", "70"], correctAnswer: 0, explanation: "Tổng = 200. Số bé = 200 - 120 = 80." },
      {"id": "m_w6_q20", "type": "multiple-choice", "questionText": "Một hình thoi có diện tích là 30 cm², độ dài một đường chéo là 6 cm. Độ dài đường chéo còn lại là:", "options": ["10 cm", "5 cm", "15 cm", "20 cm"], "correctAnswer": 0, "explanation": "Độ dài đường chéo còn lại là: 30 × 2 : 6 = 10 (cm)."},
      {"id": "m_w6_w1", "type": "written", "level": "nb", "questionText": "Tính kết quả các phép tính sau: <br>a) 3/5 × 2/7 <br>b) 4/9 : 2/3 <br>c) 5 × 3/10 <br>d) 8/15 : 4 <br>e) 3/4 × 4/3 <br>f) 1/2 : 1/2", "correctAnswer": "a) 6/35; b) 2/3; c) 3/2; d) 2/15; e) 1; f) 1", "explanation": "Nhân, chia phân số theo quy tắc."},
      {"id": "m_w6_w2", "type": "written", "level": "th", "questionText": "Tính giá trị biểu thức (hoặc tính nhanh): <br>a) 1/2 × 2/3 × 3/4 <br>b) (3/5 + 1/5) × 5/2 <br>c) 2/3 : 4/9 × 1/2 <br>d) 3/7 × 5/9 + 3/7 × 4/9 <br>e) 8/5 × 11/12 - 8/5 × 1/12 <br>f) 4/5 : 2/3 : 3/4", "correctAnswer": "a) 1/4; b) 2; c) 3/4; d) 3/7; e) 4/5; f) 8/5", "explanation": "Thực hiện tính toán hợp lý: d) 3/7 × (5/9 + 4/9) = 3/7. e) 8/5 × (11/12 - 1/12) = 8/5."},
      {"id": "m_w6_w3", "type": "written", "level": "vd", "questionText": "Một hình bình hành có độ dài đáy là 24 cm, chiều cao bằng 3/4 độ dài đáy. <br>a) Tính diện tích hình bình hành đó. <br>b) Một hình thoi có diện tích bằng diện tích hình bình hành, độ dài một đường chéo là 18 cm. Tính độ dài đường chéo còn lại của hình thoi.", "correctAnswer": "a) 432 cm²; b) 48 cm", "explanation": "Chiều cao hình bình hành là: 24 × 3/4 = 18 (cm). Diện tích hình bình hành là: 24 × 18 = 432 (cm²). Độ dài đường chéo còn lại của hình thoi: 432 × 2 : 18 = 48 (cm)."},
      {"id": "m_w6_w4", "type": "written", "level": "vdc", "questionText": "Hiện nay tuổi mẹ gấp 4 lần tuổi con. Biết rằng 5 năm nữa tổng số tuổi của hai mẹ con là 60 tuổi. <br>a) Tính tuổi hiện nay của mỗi người. <br>b) Hỏi sau bao nhiêu năm nữa tuổi con bằng 1/3 tuổi mẹ?", "correctAnswer": "a) Con: 10 tuổi, Mẹ: 40 tuổi; b) 5 năm", "explanation": "Tổng số tuổi hiện nay của mẹ và con là: 60 - 5 × 2 = 50 (tuổi). Con hiện nay: 50 : 5 = 10 (tuổi). Mẹ: 40 (tuổi). Hiệu số tuổi của mẹ và con là: 40 - 10 = 30 (tuổi). Khi tuổi con bằng 1/3 tuổi mẹ, tuổi con lúc đó là: 30 : 2 = 15 (tuổi). Số năm cần tìm là: 15 - 10 = 5 (năm)."},
      {"id": "m_w6_w5", "type": "written", "level": "vdt", "questionText": "Mua 3 lọ mực và 4 cái bút hết 88 000 đồng. Mua 5 lọ mực và 4 cái bút cùng loại hết 112 000 đồng. <br>a) Tính giá tiền của 1 lọ mực và 1 cái bút. <br>b) Nếu mua 10 lọ mực và 10 cái bút thì hết bao nhiêu tiền?", "correctAnswer": "a) Lọ mực: 12 000 đồng, Cái bút: 13 000 đồng; b) 250 000 đồng", "explanation": "Giá 2 lọ mực là: 112k - 88k = 24k => 1 lọ mực 12k. Giá 4 cái bút là: 88k - 36k = 52k => 1 cái bút 13k. Mua 10 lọ mực và 10 cái bút: (12k + 13k) × 10 = 250 000 (đồng)."}
    ],
    vietnamese: {
      readingPassage: `<b>TRÁI TIM NGƯỜI MẸ HIỀN</b><br><br>Mẹ tôi là một người phụ nữ vô cùng bình dị. Gương mặt mẹ đã xuất hiện vài nếp nhăn nơi khóe mắt, đôi bàn tay gầy chai sần nứt nẻ vì sương gió cuộc đời và những năm tháng vất vả lo toan cho gia đình. Thế nhưng, đối với tôi, mẹ luôn là người phụ nữ đẹp nhất thế gian.<br><br>Tôi nhớ nhất những đêm mùa đông lạnh buốt, khi gió bấc rít qua khe cửa rầm rập, mẹ lại thức giấc dém chăn nhẹ nhàng cho tôi, sờ trán xem tôi có bị sốt không. Đôi tay mẹ tuy thô ráp nhưng khi chạm lên má lại ấm áp, dịu hiền lạ kỳ. Mỗi buổi sáng, mẹ đều thức dậy thật sớm, lúi húi dưới bếp chuẩn bị cho tôi hộp xôi nóng hổi hay bát mì thơm lừng để kịp giờ đến lớp. Mẹ chưa từng đòi hỏi điều gì cho riêng mình, tất cả tình yêu thương và sự hy sinh vô bờ bến mẹ đều dành trọn cho chúng tôi. Ánh mắt hiền từ đầy tin tưởng của mẹ là động lực to lớn giúp tôi vượt qua mọi khó khăn trong học tập và cuộc sống.`,
      questions: [
        { id: "v_w6_q1", type: "multiple-choice", questionText: "Mẹ của nhân vật tôi được nhận xét là người thế nào?", options: ["Kiêu kỳ, sang trọng", "Vô cùng bình dị", "Nghiêm khắc, khó tính", "Vô tư, ít lo nghĩ"], correctAnswer: 1, explanation: "Trích: 'Mẹ tôi là một người phụ nữ vô cùng bình dị'." },
        { id: "v_w6_q2", type: "multiple-choice", questionText: "Chi tiết nào trên cơ thể mẹ gợi lên cuộc đời vất vả lo toan?", options: ["Mái tóc nhuộm sặc sỡ", "Gương mặt nếp nhăn khóe mắt và bàn tay gầy chai sần", "Đôi mắt cười lấp lánh", "Giọng nói to khỏe vang dội"], correctAnswer: 1, explanation: "Trích: 'Gương mặt mẹ đã xuất hiện vài nếp nhăn... đôi bàn tay gầy chai sần'." },
        { id: "v_w6_q3", type: "multiple-choice", questionText: "Vào những đêm đông lạnh buốt, mẹ làm gì cho bạn nhỏ?", options: ["Bắt học bài thêm", "Thức giấc dém chăn nhẹ nhàng, kiểm tra sức khỏe", "Nấu ăn khuya thịnh soạn", "Đóng hết tất cả các cửa lớn"], correctAnswer: 1, explanation: "Trích: 'mẹ lại thức giấc dém chăn nhẹ nhàng cho tôi, sờ trán'." },
        { id: "v_w6_q4", type: "multiple-choice", questionText: "Cảm giác của bạn nhỏ khi bàn tay thô ráp của mẹ chạm lên má là gì?", options: ["Sợ hãi rụt rè", "Lạnh lẽo buốt giá", "Ấm áp và dịu hiền lạ kỳ", "Đau đớn nhăn nhó"], correctAnswer: 2, explanation: "Trích: 'Đôi tay mẹ thô ráp nhưng khi chạm lên má lại ấm áp, dịu hiền'." },
        { id: "v_w6_q5", type: "multiple-choice", questionText: "Mẹ làm gì cho bạn nhỏ mỗi buổi sáng sớm?", options: ["Đưa tiền tiêu vặt thật nhiều", "Gọi bạn tự dậy nấu xôi ăn sáng", "Thức dậy sớm lúi húi nấu xôi nóng hoặc mì cho kịp đi học", "Đưa bạn ra quán ăn phở"], correctAnswer: 2, explanation: "Trích: 'thức dậy thật sớm, lúi húi dưới bếp chuẩn bị cho tôi hộp xôi nóng hổi hay bát mì'." },
        { id: "v_w6_q6", type: "multiple-choice", questionText: "Tình yêu thương của mẹ dành cho các con ra sao?", options: ["Rất hạn chế và hay so sánh", "Sự hy sinh vô bờ bến dành trọn cho con", "Đòi hỏi con phải đền đáp sau này", "Thường xuyên la mắng"], correctAnswer: 1, explanation: "Trích: 'tất cả tình yêu thương và sự hy sinh vô bờ bến mẹ đều dành trọn'." },
        { id: "v_w6_q7", type: "multiple-choice", questionText: "Điều gì từ mẹ là động lực to lớn giúp bạn nhỏ học tập tốt?", options: ["Những món quà đắt giá mẹ mua tặng", "Ánh mắt hiền từ đầy tin tưởng của mẹ", "Những lời đe dọa phạt đòn", "Sự giám sát nghiêm ngặt"], correctAnswer: 1, explanation: "Trích: 'Ánh mắt hiền từ đầy tin tưởng của mẹ là động lực'." },
        { id: "v_w6_q8", type: "multiple-choice", questionText: "Câu nào sử dụng trạng ngữ chỉ phương tiện?", options: ["Bằng đôi tay khéo léo, mẹ đã đan cho em chiếc mũ len ấm.", "Trong gian bếp nhỏ, khói bay nghi ngút.", "Để đạt điểm cao, em luôn cố gắng.", "Vì mẹ ốm, em giúp mẹ quét nhà."], correctAnswer: 0, explanation: "'Bằng đôi tay khéo léo' là trạng ngữ chỉ phương tiện." },
        { id: "v_w6_q9", type: "multiple-choice", questionText: "Trong câu: 'Chị tre chải tóc bên bờ ao', sự vật tre được nhân hóa bằng cách nào?", options: ["Dùng từ xưng hô của người 'chị' và hành động 'chải tóc'", "Dùng từ so sánh 'như'", "Gọi tre bằng 'ông'", "Tả thân tre gầy"], correctAnswer: 0, explanation: "Tre được xưng hô bằng 'chị' và hoạt động 'chải tóc'." },
        { id: "v_w6_q10", type: "multiple-choice", questionText: "Từ 'dịu hiền' là từ loại nào?", options: ["Danh từ", "Động từ", "Tính từ", "Quan hệ từ"], correctAnswer: 2, explanation: "Tính từ chỉ đặc điểm tính cách con người." }
      ],
      grammar: [
        {"id": "v_w6_g1", "type": "fill-in-the-blank", "level": "nb", "questionText": "Xác định trạng ngữ chỉ phương tiện trong các câu dưới đây: <br>a) Tìm trạng ngữ chỉ phương tiện trong câu: 'Bằng giọng nói truyền cảm, cô giáo đã cuốn hút cả lớp vào bài giảng.' <br>b) Tìm trạng ngữ chỉ phương tiện trong câu: 'Bằng đôi bàn tay khéo léo, bà đã đan cho em chiếc mũ len ấm áp.' <br>c) Điền thêm trạng ngữ chỉ phương tiện thích hợp: '___________, chú chim đại bàng sải cánh bay vút lên bầu trời.' <br>d) Trạng ngữ chỉ phương tiện thường bắt đầu bằng từ ngữ nào?", "correctAnswer": "a) Bằng giọng nói truyền cảm; b) Bằng đôi bàn tay khéo léo; c) Bằng đôi cánh mạnh mẽ (hoặc Với sải cánh rộng lớn); d) Bằng, Với", "explanation": "Trạng ngữ chỉ phương tiện/công cụ thực hiện hoạt động, thường bắt đầu bằng Bằng, Với và trả lời cho câu hỏi Bằng cái gì?."},
        {"id": "v_w6_g2", "type": "fill-in-the-blank", "level": "th", "questionText": "Điền từ thích hợp để hoàn thành các câu ca dao, tục ngữ sau: <br>a) Thương người như thể thương ______ <br>b) Một con ngựa đau, cả tàu bỏ ______ <br>c) Bầu ơi thương lấy bí cùng, tuy rằng khác giống nhưng chung một ______ <br>d) Nhường cơm sẻ ______", "correctAnswer": "a) thân; b) cỏ; c) giàn; d) áo (hoặc sẻ áo nhường cơm)", "explanation": "Các từ cần điền là: thân, cỏ, giàn, áo."},
        {"id": "v_w6_g3", "type": "written", "level": "vd", "questionText": "Viết câu theo các yêu cầu sau: <br>a) Đặt một câu tả đôi bàn tay của mẹ (hoặc bố) có sử dụng trạng ngữ chỉ phương tiện. <br>b) Đặt một câu có sử dụng biện pháp nhân hóa tả chiếc đồng hồ báo thức của em. <br>c) Đặt một câu khiến khuyên các bạn học sinh không nên vứt rác bừa bãi.", "correctAnswer": "a) Bằng đôi bàn tay chai sần ấm áp, mẹ đã chăm sóc em lớn khôn từng ngày. b) Chú đồng hồ báo thức luôn chăm chỉ nhắc nhở em thức dậy đúng giờ. c) Các bạn ơi, chúng mình hãy cùng nhau giữ gìn vệ sinh chung, không vứt rác bừa bãi nhé!", "explanation": "Đúng chủ đề tả đôi bàn tay mẹ, đồng hồ nhân hóa và câu khiến khuyên bảo giữ vệ sinh."}
      ],
      writingPrompt: "Viết bài văn ngắn (từ 10 đến 12 câu) tả lại hình dáng và tính cách của một người thân yêu nhất trong gia đình em (bố, mẹ, ông, bà, anh, chị, em...).",
      writingRubric: [
        "Đúng bố cục bài văn tả người thân.",
        "Tả được ngoại hình tiêu biểu (nụ cười, đôi mắt, bàn tay) kết hợp tính cách cụ thể.",
        "Sử dụng so sánh, nhân hóa cảm động.",
        "Mạch lạc, không sai chính tả."
      ]
    }
  },
  {
    week: 7,
    title: "Tuần 7: Cánh chim mùa hè",
    focus: "Hình học và diện tích các hình, biện pháp so sánh, nhân hóa và văn tả cảnh thiên nhiên",
    math: [
      { id: "m_w7_q1", type: "multiple-choice", questionText: "Trong các góc sau, góc nào là góc tù?", options: ["Góc bằng góc vuông", "Góc nhỏ hơn góc vuông", "Góc lớn hơn góc vuông và nhỏ hơn góc bẹt", "Góc bằng góc bẹt"], correctAnswer: 2, explanation: "Góc tù nằm giữa góc vuông (90) và góc bẹt (180)." },
      { id: "m_w7_q2", type: "multiple-choice", questionText: "Đơn vị thích hợp đo diện tích một căn phòng ngủ là:", options: ["15 mm²", "15 cm²", "15 dm²", "15 m²"], correctAnswer: 3, explanation: "mét vuông (m²) phù hợp cho phòng ngủ." },
      { id: "m_w7_q3", type: "multiple-choice", questionText: "Điền số thích hợp: 3 m² 4 dm² = ... dm².", options: ["34", "340", "304", "3004"], correctAnswer: 2, explanation: "300 + 4 = 304 dm²." },
      { id: "m_w7_q4", type: "multiple-choice", questionText: "Sân chơi hình chữ nhật dài 20m, rộng bằng 3/5 chiều dài. Diện tích là:", options: ["240 m²", "120 m²", "240 m", "12 m²"], correctAnswer: 0, explanation: "Rộng = 12m. Diện tích = 240 m²." },
      { id: "m_w7_q5", type: "multiple-choice", questionText: "Diện tích hình thoi có độ dài hai đường chéo 8cm và 12cm là:", options: ["96 cm²", "48 cm²", "20 cm²", "48 cm"], correctAnswer: 1, explanation: "(8×12)/2 = 48 cm²." },
      { id: "m_w7_q6", type: "multiple-choice", questionText: "Số thích hợp điền: 5 km² = ... m².", options: ["5 000", "50 000", "500 000", "5 000 000"], correctAnswer: 3, explanation: "1 km² = 1 000 000 m². 5 km² = 5 000 000 m²." },
      { id: "m_w7_q7", type: "multiple-choice", questionText: "Góc vuông có số đo bằng bao nhiêu độ?", options: ["90 độ", "180 độ", "45 độ", "60 độ"], correctAnswer: 0, explanation: "Góc vuông bằng 90 độ." },
      { id: "m_w7_q8", type: "multiple-choice", questionText: "Hình thoi có độ dài các cạnh bằng nhau. Đúng hay sai?", options: ["Đúng", "Sai", "Chỉ một số hình", "Chưa xác định"], correctAnswer: 0, explanation: "Hình thoi có 4 cạnh bằng nhau." },
      { id: "m_w7_q9", type: "multiple-choice", questionText: "Tính diện tích hình bình hành có đáy 10dm, cao 50cm:", options: ["500 dm²", "50 dm²", "500 cm²", "500 dm"], correctAnswer: 1, explanation: "50cm = 5dm. Diện tích = 10 × 5 = 50 dm²." },
      { id: "m_w7_q10", type: "multiple-choice", questionText: "Điền số: 6 dm² 2 cm² = ... cm².", options: ["62", "602", "620", "6002"], correctAnswer: 1, explanation: "600 + 2 = 602 cm²." },
      { id: "m_w7_q11", type: "multiple-choice", questionText: "Góc nhỏ hơn góc vuông là:", options: ["Góc nhọn", "Góc tù", "Góc bẹt", "Không có góc nào"], correctAnswer: 0, explanation: "Góc nhọn." },
      { id: "m_w7_q12", type: "multiple-choice", questionText: "Tìm x: x : 5 = 15. x bằng:", options: ["3", "75", "10", "20"], correctAnswer: 1, explanation: "x = 15 × 5 = 75." },
      { id: "m_w7_q13", type: "multiple-choice", questionText: "Trung bình cộng của dãy số: 2, 4, 6, 8 là:", options: ["4", "5", "6", "8"], correctAnswer: 1, explanation: "(2+4+6+8)/4 = 5." },
      { id: "m_w7_q14", type: "multiple-choice", questionText: "Tính chu vi hình thoi có cạnh dài 15 cm:", options: ["60 cm", "30 cm", "225 cm²", "60 cm²"], correctAnswer: 0, explanation: "15 × 4 = 60 cm." },
      { id: "m_w7_q15", type: "multiple-choice", questionText: "Phân số nào lớn nhất: 2/7, 5/7, 3/7, 6/7?", options: ["2/7", "5/7", "3/7", "6/7"], correctAnswer: 3, explanation: "Cùng mẫu, tử lớn nhất thì phân số lớn nhất." },
      { id: "m_w7_q16", type: "multiple-choice", questionText: "Số chẵn lớn nhất có 4 chữ số là:", options: ["9 999", "9 998", "9 000", "9 888"], correctAnswer: 1, explanation: "9998." },
      { id: "m_w7_q17", type: "multiple-choice", questionText: "Phép nhân: 312 × 12 bằng:", options: ["3 744", "3 644", "3120", "3 844"], correctAnswer: 0, explanation: "312 × 12 = 3 744." },
      { id: "m_w7_q18", type: "multiple-choice", questionText: "Số dư phép chia 85 : 7 là:", options: ["1", "2", "3", "4"], correctAnswer: 0, explanation: "85 = 7x12 + 1. Số dư là 1." },
      { id: "m_w7_q19", type: "multiple-choice", questionText: "Đổi đơn vị: 2 tạ = ... yến.", options: ["20", "200", "2", "10"], correctAnswer: 0, explanation: "1 tạ = 10 yến. 2 tạ = 20 yến." },
      {"id": "m_w7_q20", "type": "multiple-choice", "questionText": "Một hình bình hành có diện tích là 500 cm², chiều cao là 20 cm. Độ dài đáy của hình bình hành đó là:", "options": ["25 cm", "10 cm", "50 cm", "250 cm"], "correctAnswer": 0, "explanation": "Độ dài đáy của hình bình hành là: 500 : 20 = 25 (cm)."},
      {"id": "m_w7_w1", "type": "written", "level": "nb", "questionText": "Tính kết quả các phép tính sau: <br>a) 2/3 + 1/4 × 2/5 <br>b) (3/4 - 1/2) : 2/3 <br>c) 5/6 : 2/3 - 1/4 <br>d) 1/2 × 3/4 + 1/2 × 1/4 <br>e) 4/5 - 1/5 : 2 <br>f) 3 + 1/2 : 1/4", "correctAnswer": "a) 23/30; b) 3/8; c) 1; d) 1/2; e) 7/10; f) 5", "explanation": "Thực hiện phép tính theo đúng quy tắc thứ tự ưu tiên."},
      {"id": "m_w7_w2", "type": "written", "level": "th", "questionText": "Đổi các đơn vị đo sau: <br>a) 5 m² 12 dm² = ... dm² <br>b) 8 dm² 5 cm² = ... cm² <br>c) 3 tấn 50 kg = ... kg <br>d) 4 giờ 15 phút = ... phút <br>e) 2 thế kỷ 5 năm = ... năm <br>f) 15 tạ 6 yến = ... kg", "correctAnswer": "a) 512 dm²; b) 805 cm²; c) 3 050 kg; d) 255 phút; e) 205 năm; f) 1 560 kg", "explanation": "5m2 12dm2 = 512dm2. 8dm2 5cm2 = 805cm2. 3 tấn 50kg = 3050kg. 4 giờ 15 phút = 255 phút. 2 thế kỷ 5 năm = 205 năm. 15 tạ 6 yến = 1560kg."},
      {"id": "m_w7_w3", "type": "written", "level": "vd", "questionText": "Một mảnh vườn hình chữ nhật có chiều dài 32 m, chiều rộng bằng 3/4 chiều dài. <br>a) Tính diện tích mảnh vườn đó. <br>b) Người ta dùng 1/8 diện tích mảnh vườn để làm lối đi, phần diện tích còn lại để trồng cây ăn quả. Tính diện tích phần trồng cây ăn quả.", "correctAnswer": "a) 768 m²; b) 672 m²", "explanation": "Chiều rộng mảnh vườn: 32 × 3/4 = 24 (m). Diện tích mảnh vườn: 32 × 24 = 768 (m²). Diện tích lối đi: 768 × 1/8 = 96 (m²). Diện tích phần trồng cây ăn quả: 768 - 96 = 672 (m²)."},
      {"id": "m_w7_w4", "type": "written", "level": "vdc", "questionText": "Cho phân số 35/45. <br>a) Hỏi phải bớt cả tử số và mẫu số đi cùng một số tự nhiên nào để được phân số mới có giá trị bằng 2/3? <br>b) Nếu cộng thêm vào tử số và bớt đi ở mẫu số cùng số tự nhiên đó thì được phân số có giá trị là bao nhiêu?", "correctAnswer": "a) 15; b) 5/3", "explanation": "Hiệu giữa mẫu và tử của phân số ban đầu là 10. Khi bớt cả tử và mẫu cùng một số thì hiệu không đổi. Phân số mới có tử 2 phần, mẫu 3 phần. Hiệu là 1 phần = 10. Tử số mới là 20. Số cần bớt là 35 - 20 = 15. b) Tử mới: 50, mẫu mới: 30. Phân số mới: 5/3."},
      {"id": "m_w7_w5", "type": "written", "level": "vdt", "questionText": "Hai kho chứa tổng cộng 4500 lít dầu. Nếu tháo ở kho thứ nhất 2/5 số dầu, tháo ở kho thứ hai 1/4 số dầu thì số dầu còn lại ở hai kho bằng nhau. <br>a) Tính số lít dầu lúc đầu ở mỗi kho. <br>b) Hỏi người ta đã tháo ra ở mỗi kho bao nhiêu lít dầu?", "correctAnswer": "a) Kho 1: 2500 lít, Kho 2: 2000 lít; b) Kho 1: 1000 lít, Kho 2: 500 lít", "explanation": "Phân số chỉ số dầu còn lại ở kho 1: 3/5, kho 2: 3/4. Do số dầu còn lại bằng nhau nên 3/5 kho 1 = 3/4 kho 2, tức tỉ lệ kho 1 và kho 2 là 5/4. Tổng số phần: 9. Kho 1: 2500 lít, Kho 2: 2000 lít. Đã tháo: Kho 1: 1000 lít, Kho 2: 500 lít."}
    ],
    vietnamese: {
      readingPassage: `<b>CÁNH CHIM MÙA HÈ KIÊU HÃNH</b><br><br>Khi những chùm hoa phượng đỏ rực cháy râm ran một góc trời và tiếng ve bắt đầu ngân nga khúc ca mùa hè réo rắt, bầu trời quê em lại đón chào từng đàn chim hải âu chao liệng mạnh mẽ. Dưới ánh nắng vàng rực rỡ như mật ngọt rót xuống mặt biển phẳng lặng, từng đàn chim sải đôi cánh dài trắng muốt tung hoành kiêu hãnh giữa khoảng không lộng gió.<br><br>Hải âu là loài chim của biển cả tự do. Chúng có đôi mắt đen tinh anh, chiếc mỏ sắc nhọn màu vàng rực luôn chúi xuống làn nước tìm mồi. Tiếng kêu của chúng vang vọng giữa tiếng sóng vỗ rì rào, tựa như lời chào thân thương gửi đến những người ngư dân đang vươn khơi bám biển. Hình ảnh những cánh chim trắng bay lượn tự do giữa bầu trời bao la phản chiếu xuống làn nước biển xanh biếc đã dệt nên một bức tranh thiên nhiên mùa hè tuyệt đẹp, tràn đầy sức sống tự do phóng khoáng vô ngần. Em rất yêu vẻ đẹp kiêu hãnh của loài chim này mỗi độ hè sang.`,
      questions: [
        { id: "v_w7_q1", type: "multiple-choice", questionText: "Loài chim nào được miêu tả xuất hiện vào mùa hè ở vùng biển quê hương?", options: ["Chim sẻ tinh nghịch", "Chim hải âu kiêu hãnh", "Chim bồ câu hiền lành", "Chim chiền chiện líu lo"], correctAnswer: 1, explanation: "Trích: 'bầu trời quê em lại đón chào từng đàn chim hải âu'." },
        { id: "v_w7_q2", type: "multiple-choice", questionText: "Dưới thời tiết nắng hè thế nào thì chim hải âu bay lượn?", options: ["Nắng nhạt cuối chiều", "Nắng vàng rực rỡ như mật ngọt rót xuống biển", "Bầu trời u ám sắp bão", "Trời mưa lất phất"], correctAnswer: 1, explanation: "Trích: 'Dưới ánh nắng vàng rực rỡ như mật ngọt'." },
        { id: "v_w7_q3", type: "multiple-choice", questionText: "Bộ phận nào của chim hải âu được tả có màu trắng muốt?", options: ["Đôi mắt", "Đôi cánh dài sải rộng", "Chiếc mỏ sắc nhọn", "Chiếc đuôi nhỏ ngắn"], correctAnswer: 1, explanation: "Trích: 'sải đôi cánh dài trắng muốt'." },
        { id: "v_w7_q4", type: "multiple-choice", questionText: "Chiếc mỏ của chim hải âu có đặc điểm gì?", options: ["Mỏ ngắn đen", "Mỏ sắc nhọn màu vàng rực luôn chúi tìm mồi", "Mỏ to dài màu hồng", "Mỏ dẹt màu xám"], correctAnswer: 1, explanation: "Trích: 'chiếc mỏ sắc nhọn màu vàng rực'." },
        { id: "v_w7_q5", type: "multiple-choice", questionText: "Tiếng kêu của hải âu vang vọng giữa tiếng sóng vỗ được ví như cái gì?", options: ["Tiếng kêu cứu báo bão", "Lời chào thân thương gửi đến ngư dân vươn khơi", "Khúc nhạc buồn của biển", "Tiếng còi tàu inh ỏi"], correctAnswer: 1, explanation: "Trích: 'tựa như lời chào thân thương gửi đến những người ngư dân'." },
        { id: "v_w7_q6", type: "multiple-choice", questionText: "Bức tranh thiên nhiên mùa hè được tạo nên bởi những hình ảnh nào phản chiếu xuống biển?", options: ["Các con thuyền lớn đánh cá", "Những cánh chim trắng tự do giữa bầu trời bao la", "Những toà nhà chọc trời", "Đồi chè xanh mướt"], correctAnswer: 1, explanation: "Trích: 'cánh chim trắng bay lượn tự do... phản chiếu xuống nước biển'." },
        { id: "v_w7_q7", type: "multiple-choice", questionText: "Trong câu: 'Hải âu là loài chim của biển cả tự do.', từ 'biển cả' thuộc từ loại nào?", options: ["Danh từ", "Động từ", "Tính từ", "Đại từ"], correctAnswer: 0, explanation: "'biển cả' chỉ sự vật tự nhiên nên là danh từ." },
        { id: "v_w7_q8", type: "multiple-choice", questionText: "Dấu hai chấm trong câu: 'Em chuẩn bị đầy đủ: bút vẽ, màu sáp...' có tác dụng gì?", options: ["Dẫn lời thoại trực tiếp", "Báo hiệu bộ phận đứng sau là phần liệt kê", "Giải thích nguyên nhân", "Thể hiện sự ngập ngừng"], correctAnswer: 1, explanation: "Dùng để liệt kê các đồ dùng chuẩn bị." },
        { id: "v_w7_q9", type: "multiple-choice", questionText: "Câu thơ: 'Ông mặt trời nổi lửa đằng đông' sử dụng biện pháp tu từ nào?", options: ["So sánh", "Nhân hóa", "Điệp từ", "Đối ngữ"], correctAnswer: 1, explanation: "Gọi mặt trời bằng 'ông' và hoạt động 'nổi lửa' là nhân hóa." },
        { id: "v_w7_q10", type: "multiple-choice", questionText: "Từ 'kiêu hãnh' mang sắc thái ý nghĩa nào?", options: ["Tiêu cực chê bai", "Tích cực tự hào, kiêu hãnh", "Bình thường", "Sợ sệt nhút nhát"], correctAnswer: 1, explanation: "Sắc thái tích cực chỉ lòng tự hào." }
      ],
      grammar: [
        {"id": "v_w7_g1", "type": "fill-in-the-blank", "level": "nb", "questionText": "Xác định tác dụng của dấu gạch ngang và dấu ngoặc kép trong các câu sau: <br>a) Dấu gạch ngang trong câu: 'Lan hỏi: - Bạn đã làm xong bài tập chưa?' dùng để làm gì? <br>b) Dấu ngoặc kép trong câu: 'Tác phẩm 'Dế Mèn phiêu lưu ký' của Tô Hoài rất nổi tiếng.' dùng để làm gì? <br>c) Điền dấu câu thích hợp (gạch ngang hay ngoặc kép) vào dấu ngoặc vuông: Thầy giáo căn dặn: [ ] Các em cần đọc kỹ đề bài trước khi làm. [ ] <br>d) Nêu tác dụng của dấu gạch ngang khi viết danh sách các đồ dùng học tập cần mua.", "correctAnswer": "a) Đánh dấu lời nói trực tiếp của nhân vật; b) Đánh dấu tên tác phẩm (hoặc từ ngữ có ý nghĩa đặc biệt); c) mở ngoặc kép \", đóng ngoặc kép \"; d) Đánh dấu các ý trong một danh sách liệt kê", "explanation": "Tác dụng của các dấu câu được quy định rõ trong chương trình Lớp 4."},
        {"id": "v_w7_g2", "type": "fill-in-the-blank", "level": "th", "questionText": "Điền từ thích hợp để hoàn thành các câu tục ngữ nói về học tập và tri thức: <br>a) Uống nước nhớ ______ <br>b) Đi một ngày đàng, học một sàng ______ <br>c) Học đi đôi với ______ <br>d) Muốn biết phải hỏi, muốn giỏi phải ______", "correctAnswer": "a) nguồn; b) khôn; c) hành; d) học", "explanation": "Các từ cần điền là: nguồn, khôn, hành, học."},
        {"id": "v_w7_g3", "type": "written", "level": "vd", "questionText": "Viết câu theo các yêu cầu sau: <br>a) Đặt một câu tả cảnh bình minh trên quê hương em có sử dụng cả biện pháp so sánh và nhân hóa. <br>b) Đặt một câu kể có chứa từ ngữ được đặt trong dấu ngoặc kép chỉ tên một bài hát em yêu thích. <br>c) Đặt một câu có dấu gạch ngang đánh dấu lời nói trực tiếp của em nói lời cảm ơn cha mẹ.", "correctAnswer": "a) Bác mặt trời thức dậy mỉm cười rạng rỡ và tỏa ánh nắng vàng rực như mật ngọt. b) Em rất thích bài hát 'Bụi phấn' mỗi khi nhớ về thầy cô. c) Em thưa: - Con cảm ơn bố mẹ đã tặng con món quà ý nghĩa này ạ!", "explanation": "Câu viết đáp ứng đầy đủ yêu cầu ngữ pháp (so sánh + nhân hóa, tên bài hát trong dấu ngoặc kép, hội thoại trực tiếp có dấu gạch ngang)."}
      ],
      writingPrompt: "Viết đoạn văn ngắn (từ 7 đến 9 câu) miêu tả lại vẻ đẹp của bầu trời mùa hè vào một thời điểm trong ngày (bình minh nắng sớm, trưa nắng gắt hoặc chiều hoàng hôn buông xuống).",
      writingRubric: [
        "Đúng chủ đề tả bầu trời mùa hè.",
        "Tả rõ các nét đặc trưng (mây, ánh sáng mặt trời, không khí, chim bay...).",
        "Sử dụng so sánh, nhân hóa sinh động.",
        "Đoạn văn kết cấu chặt chẽ, không sai lỗi chính tả."
      ]
    }
  },
  {
    week: 8,
    title: "Tuần 8: Tự hào vững bước",
    focus: "Tổng ôn tập kiến thức cuối năm chuẩn bị lên lớp 5, toán Tổng - Tỉ, Hiệu - Tỉ và viết thư gửi cô giáo cũ",
    math: [
      { id: "m_w8_q1", type: "multiple-choice", questionText: "Tìm hai số biết tổng là 100 và tỉ số là 2/3. Hai số đó là:", options: ["40 và 60", "30 và 70", "20 và 80", "45 và 55"], correctAnswer: 0, explanation: "Tổng số phần: 5. Số bé: 100 : 5 × 2 = 40. Số lớn: 60." },
      { id: "m_w8_q2", type: "multiple-choice", questionText: "Tìm hai số biết hiệu là 30 và tỉ số là 1/4. Số lớn là:", options: ["10", "35", "40", "50"], correctAnswer: 2, explanation: "Hiệu số phần: 3. Số bé: 30 : 3 = 10. Số lớn: 10 + 30 = 40." },
      { id: "m_w8_q3", type: "multiple-choice", questionText: "Lớp học có 35 học sinh, số nữ bằng 3/4 số nam. Số học sinh nam là:", options: ["15", "20", "25", "18"], correctAnswer: 1, explanation: "Tổng phần: 7. Nam = 35 : 7 × 4 = 20 học sinh." },
      { id: "m_w8_q4", type: "multiple-choice", questionText: "Diện tích hình thoi biết độ dài chéo là 4dm và 25cm là:", options: ["500 cm²", "100 cm²", "50 cm²", "1 000 cm²"], correctAnswer: 0, explanation: "4dm = 40cm. Diện tích = (40 × 25) : 2 = 500 cm²." },
      { id: "m_w8_q5", type: "multiple-choice", questionText: "Mẹ hơn con 28 tuổi. Tuổi con bằng 1/5 tuổi mẹ. Tuổi con hiện nay là:", options: ["7 tuổi", "8 tuổi", "9 tuổi", "10 tuổi"], correctAnswer: 0, explanation: "Hiệu phần: 4. Tuổi con = 28 : 4 = 7 tuổi." },
      { id: "m_w8_q6", type: "multiple-choice", questionText: "Phép nhân: 250 × 40 có kết quả bằng bao nhiêu?", options: ["1 000", "10 000", "100 000", "4 000"], correctAnswer: 1, explanation: "250 × 40 = 10 000." },
      { id: "m_w8_q7", type: "multiple-choice", questionText: "Phép chia: 15 000 : 300 bằng:", options: ["500", "50", "5", "150"], correctAnswer: 1, explanation: "15 000 : 300 = 50." },
      { id: "m_w8_q8", type: "multiple-choice", questionText: "Số gồm 8 trăm triệu, 6 chục triệu và 5 đơn vị là:", options: ["860 000 005", "86 000 005", "806 000 005", "860 000 050"], correctAnswer: 0, explanation: "860 000 005." },
      { id: "m_w8_q9", type: "multiple-choice", questionText: "Số chia hết cho 2 là số có chữ số tận cùng là:", options: ["chữ số lẻ", "chữ số chẵn (0, 2, 4, 6, 8)", "chỉ số 0", "chữ số bất kỳ"], correctAnswer: 1, explanation: "Dấu hiệu chia hết cho 2." },
      { id: "m_w8_q10", type: "multiple-choice", questionText: "Quy đồng mẫu số hai phân số 1/3 và 1/4. Tử số mới lần lượt là:", options: ["4 và 3", "3 và 4", "1 và 1", "12 và 12"], correctAnswer: 0, explanation: "1/3 = 4/12; 1/4 = 3/12. Tử số mới là 4 và 3." },
      { id: "m_w8_q11", type: "multiple-choice", questionText: "Diện tích hình chữ nhật có chu vi 40m, dài hơn rộng 4m là:", options: ["96 m²", "84 m²", "100 m²", "96 dm²"], correctAnswer: 0, explanation: "Nửa chu vi = 20m. Chiều rộng = 8m. Chiều dài = 12m. Diện tích = 12 × 8 = 96 m²." },
      { id: "m_w8_q12", type: "multiple-choice", questionText: "Trung bình cộng của 3 số: 100, 200, 300 là:", options: ["150", "200", "250", "300"], correctAnswer: 1, explanation: "TBC = 200." },
      { id: "m_w8_q13", type: "multiple-choice", questionText: "Đổi đơn vị: 4 tấn 5 tạ = ... tạ.", options: ["45", "405", "450", "4005"], correctAnswer: 0, explanation: "4 tấn = 40 tạ. 40 + 5 = 45 tạ." },
      { id: "m_w8_q14", type: "multiple-choice", questionText: "Tìm x: x × 9 = 2700. x bằng:", options: ["30", "300", "3", "3000"], correctAnswer: 1, explanation: "x = 2700 : 9 = 300." },
      { id: "m_w8_q15", type: "multiple-choice", questionText: "Phép tính: 3/4 + 1/2 = ...", options: ["5/4", "4/6", "1", "3/8"], correctAnswer: 0, explanation: "3/4 + 2/4 = 5/4." },
      { id: "m_w8_q16", type: "multiple-choice", questionText: "Số chẵn nhỏ nhất có 4 chữ số là:", options: ["1 000", "1 002", "1 111", "9 998"], correctAnswer: 0, explanation: "1000 là số chẵn và nhỏ nhất có 4 chữ số." },
      { id: "m_w8_q17", type: "multiple-choice", questionText: "Diện tích hình bình hành đáy 8dm, cao 3dm là:", options: ["24 dm²", "12 dm²", "24 m²", "11 dm²"], correctAnswer: 0, explanation: "8 × 3 = 24 dm²." },
      { id: "m_w8_q18", type: "multiple-choice", questionText: "Số thích hợp điền: 2 thế kỷ = ... năm.", options: ["20 năm", "200 năm", "2 000 năm", "220 năm"], correctAnswer: 1, explanation: "2 × 100 = 200 năm." },
      { id: "m_w8_q19", type: "multiple-choice", questionText: "Tìm x: x - 150 = 350. x là:", options: ["500", "200", "300", "400"], correctAnswer: 0, explanation: "x = 350 + 150 = 500." },
      {"id": "m_w8_q20", "type": "multiple-choice", "questionText": "Một khu đất hình thoi có diện tích là 200 m², độ dài một đường chéo là 20 m. Độ dài đường chéo còn lại là:", "options": ["20 m", "10 m", "40 m", "30 m"], "correctAnswer": 0, "explanation": "Độ dài đường chéo còn lại là: 200 × 2 : 20 = 20 (m)."},
      {"id": "m_w8_w1", "type": "written", "level": "nb", "questionText": "Tính kết quả các phép tính sau: <br>a) 4/9 + 2/3 - 1/2 <br>b) 5/8 × 4/5 : 1/2 <br>c) 3 - 2/5 - 4/5 <br>d) (1/3 + 1/4) × 12/7 <br>e) 9/10 : 3/5 × 4/3 <br>f) 2/5 + 3/5 : 2", "correctAnswer": "a) 11/18; b) 1; c) 9/5; d) 1; e) 2; f) 7/10", "explanation": "Thực hiện phép tính theo đúng quy tắc phân số."},
      {"id": "m_w8_w2", "type": "written", "level": "th", "questionText": "Tìm x: <br>a) x + 1/4 = 3/4 <br>b) x - 1/3 = 1/2 <br>c) 2/3 - x = 1/6 <br>d) x × 5 = 2/3 <br>e) x : 1/2 = 4/5 <br>f) 3/4 : x = 9/8", "correctAnswer": "a) 1/2; b) 5/6; c) 1/2; d) 2/15; e) 2/5; f) 2/3", "explanation": "Tìm x theo thành phần chưa biết của phép tính."},
      {"id": "m_w8_w3", "type": "written", "level": "vd", "questionText": "Một khu vườn hình chữ nhật có chu vi là 160 m. Nếu tăng chiều rộng thêm 10 m và giảm chiều dài đi 10 m thì mảnh vườn trở thành hình vuông. <br>a) Tính diện tích khu vườn ban đầu. <br>b) Cứ 10 m² đất người ta thu hoạch được 15 kg rau sạch. Hỏi cả khu vườn thu hoạch được bao nhiêu tạ rau?", "correctAnswer": "a) 1 500 m²; b) 22.5 tạ", "explanation": "Nửa chu vi khu vườn là: 160 : 2 = 80 (m). Hiệu giữa chiều dài và chiều rộng ban đầu là: 10 + 10 = 20 (m). Chiều rộng khu vườn: (80 - 20) : 2 = 30 (m). Chiều dài khu vườn: 30 + 20 = 50 (m). Diện tích khu vườn: 50 × 30 = 1 500 (m²). Số rau thu hoạch được: 1 500 : 10 × 15 = 2 250 (kg) = 22.5 tạ."},
      {"id": "m_w8_w4", "type": "written", "level": "vdc", "questionText": "Năm nay mẹ hơn con 28 tuổi. Biết rằng 3 năm nữa tuổi con bằng 3/10 tuổi mẹ. <br>a) Tính tuổi của mỗi người hiện nay. <br>b) Trước đây bao nhiêu năm thì tuổi con bằng 1/5 tuổi mẹ?", "correctAnswer": "a) Con: 9 tuổi, Mẹ: 37 tuổi; b) 2 năm", "explanation": "Mẹ luôn hơn con 28 tuổi. Hiệu số phần tuổi sau 3 năm là 7. Tuổi con sau 3 năm: 28 : 7 × 3 = 12 tuổi => tuổi con hiện nay là 9, mẹ là 37. b) Khi tuổi con bằng 1/5 tuổi mẹ, hiệu là 4 phần. Tuổi con khi đó là 28 : 4 = 7 tuổi. Số năm cách đây: 9 - 7 = 2 năm."},
      {"id": "m_w8_w5", "type": "written", "level": "vdt", "questionText": "Hai người thợ cùng làm chung một công việc. Nếu một mình người thứ nhất làm thì hết 8 giờ sẽ xong, một mình người thứ hai làm thì hết 5 giờ sẽ xong. <br>a) Hỏi nếu hai người cùng làm chung thì sau bao lâu sẽ hoàn thành công việc? <br>b) Nếu lúc đầu chỉ có người thứ nhất làm trong 4 giờ, sau đó người thứ hai đến làm cùng thì sau bao lâu nữa sẽ hoàn thành công việc?", "correctAnswer": "a) 40/13 giờ; b) 20/13 giờ", "explanation": "Trong 1 giờ: người thứ nhất làm 1/8 công việc, người thứ hai làm 1/5 công việc. Cả hai người làm được 13/40 công việc. Thời gian làm chung hoàn thành: 40/13 giờ. b) Người thứ nhất làm trong 4 giờ được 1/2 công việc. Công việc còn lại: 1/2 công việc. Hai người làm nốt trong: 1/2 : 13/40 = 20/13 giờ."}
    ],
    vietnamese: {
      readingPassage: `<b>MÙA TỰU TRƯỜNG ĐÃ SẮP ĐẾN</b><br><br>Thấm thoát mà ba tháng hè trôi qua thật nhanh. Những tia nắng chói chang của mùa hè đang nhạt dần, nhường chỗ cho làn gió thu heo may dìu dịu mát mẻ. Trên khắp các nẻo đường làng, tiếng lá bàng xào xạc rơi rụng, tiếng cười đùa tíu tít của học sinh rủ nhau đi mua sách vở mới tạo nên một bầu không khí rộn rực khó tả.<br><br>Ngày mai, chúng em sẽ bước vào lớp học mới - ngôi nhà Lớp 5 thân yêu. Lớp học của năm cuối cấp tiểu học với biết bao ước mơ và thử thách mới đang chờ đón phía trước. Nhìn những trang sách thơm mùi giấy mới và chiếc cặp sách được ba mẹ là ủi phẳng phiu nằm trên bàn học, lòng em lại trào dâng cảm xúc xốn xang xen lẫn tự hào. Em tự hứa sẽ học tập thật chăm chỉ, rèn luyện thật tốt để xứng đáng với sự mong đợi, dạy dỗ ân tình của cha mẹ và thầy cô. Tạm biệt mùa hè tươi đẹp, em sẵn sàng đón chào năm học mới với nhiều thắng lợi và niềm vui mới!`,
      questions: [
        { id: "v_w8_q1", type: "multiple-choice", questionText: "Ba tháng hè trôi qua nhanh như thế nào?", options: ["Thấm thoát trôi qua thật nhanh", "Rất chậm chạp tẻ nhạt", "Kéo dài vô tận", "Bình thường không có gì đặc biệt"], correctAnswer: 0, explanation: "Trích: 'Thấm thoát mà ba tháng hè trôi qua thật nhanh'." },
        { id: "v_w8_q2", type: "multiple-choice", questionText: "Thời tiết lúc giao mùa từ hè sang thu có đặc điểm gì?", options: ["Mưa tuyết trắng xóa", "Nắng chói chang nhạt dần, gió heo may dịu mát", "Nắng gắt cháy da", "Gió bấc lạnh buốt rầm rập"], correctAnswer: 1, explanation: "Trích: 'Nắng chói chang nhạt dần, nhường chỗ cho làn gió thu heo may dìu dịu'." },
        { id: "v_w8_q3", type: "multiple-choice", questionText: "Tiếng động nào trên nẻo đường làng được tả xào xạc rơi rụng?", options: ["Tiếng chân học sinh chạy", "Tiếng lá bàng rơi rụng xào xạc", "Tiếng nước chảy", "Tiếng còi xe máy"], correctAnswer: 1, explanation: "Trích: 'tiếng lá bàng xào xạc rơi rụng'." },
        { id: "v_w8_q4", type: "multiple-choice", questionText: "Học sinh rủ nhau đi đâu tạo không khí rộn rực?", options: ["Đi tắm biển giải nhiệt", "Đi mua sách vở chuẩn bị cho năm học mới", "Đi thả diều đón gió", "Đi chăn trâu trên đồng"], correctAnswer: 1, explanation: "Trích: 'tiếng cười đùa tíu tít của học sinh rủ nhau đi mua sách vở mới'." },
        { id: "v_w8_q5", type: "multiple-choice", questionText: "Ngày mai, các bạn học sinh bước vào lớp mấy?", options: ["Lớp 4 thân thương", "Lớp 5 thân yêu cuối cấp tiểu học", "Lớp 6 trường THCS", "Lớp 1 bỡ ngỡ"], correctAnswer: 1, explanation: "Trích: 'bước vào lớp học mới - ngôi nhà Lớp 5 thân yêu'." },
        { id: "v_w8_q6", type: "multiple-choice", questionText: "Đồ vật nào được tả nằm trên bàn thơm mùi giấy mới?", options: ["Những chiếc bút chì màu", "Những trang sách thơm mùi giấy mới", "Chiếc hộp đựng bút lông", "Bộ quần áo đồng phục"], correctAnswer: 1, explanation: "Trích: 'Nhìn những trang sách thơm mùi giấy mới'." },
        { id: "v_w8_q7", type: "multiple-choice", questionText: "Cảm xúc của bạn nhỏ lúc này như thế nào?", options: ["Sợ hãi trốn tránh", "Xốn xang xen lẫn tự hào", "Buồn bã chán chường", "Không quan tâm"], correctAnswer: 1, explanation: "Trích: 'lòng em lại trào dâng cảm xúc xốn xang xen lẫn tự hào'." },
        { id: "v_w8_q8", type: "multiple-choice", questionText: "Lời tự hứa của bạn nhỏ trước thềm năm học mới là gì?", options: ["Sẽ ngủ nướng nhiều hơn", "Học tập thật chăm chỉ, rèn luyện thật tốt", "Sẽ đi chơi nhiều hơn", "Không hứa hẹn gì"], correctAnswer: 1, explanation: "Trích: 'Em tự hứa sẽ học tập thật chăm chỉ, rèn luyện thật tốt'." },
        { id: "v_w8_q9", type: "multiple-choice", questionText: "Thành phần trạng ngữ trong câu: 'Ngày mai, chúng em đi học.' chỉ điều gì?", options: ["Nơi chốn", "Mục đích", "Thời gian", "Nguyên nhân"], correctAnswer: 2, explanation: "'Ngày mai' trả lời cho câu hỏi 'Khi nào?'." },
        { id: "v_w8_q10", type: "multiple-choice", questionText: "Từ nào đồng nghĩa với từ 'tự hào'?", options: ["Tự ti", "Kiêu hãnh, tự tôn", "Nhút nhát", "Khiêm tốn"], correctAnswer: 1, explanation: "Đồng nghĩa là tự tôn, kiêu hãnh." }
      ],
      grammar: [
        {"id": "v_w8_g1", "type": "fill-in-the-blank", "level": "nb", "questionText": "Xác định các thành phần của câu dưới đây: <br>a) Xác định chủ ngữ trong câu: 'Chiếc cặp sách màu xanh của em nằm xếp ngay ngắn trên bàn học.' <br>b) Xác định vị ngữ trong câu: 'Những cánh hoa bằng lăng tím sẫm khẽ rơi rụng dưới vỉa hè.' <br>c) Xác định trạng ngữ trong câu: 'Vào buổi sáng sớm, sương mù bao phủ khắp các ngõ xóm.' <br>d) Câu kể 'Ai làm gì?' gồm có những bộ phận chính nào?", "correctAnswer": "a) Chiếc cặp sách màu xanh của em; b) khẽ rơi rụng dưới vỉa hè; c) Vào buổi sáng sớm; d) Chủ ngữ và Vị ngữ", "explanation": "Chủ ngữ chỉ sự vật được nói đến, vị ngữ chỉ đặc điểm/hoạt động của sự vật, trạng ngữ chỉ thời gian/nơi chốn."},
        {"id": "v_w8_g2", "type": "fill-in-the-blank", "level": "th", "questionText": "Điền từ thích hợp để hoàn thành các câu tục ngữ sau: <br>a) Lá lành đùm lá ______ <br>b) Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi ______ <br>c) Bán anh em xa, mua láng giềng ______ <br>d) Môi hở răng ______", "correctAnswer": "a) rách; b) cao; c) gần; d) lạnh", "explanation": "Các từ tục ngữ chỉ đoàn kết, tương trợ: rách, cao, gần, lạnh."},
        {"id": "v_w8_g3", "type": "written", "level": "vd", "questionText": "Viết câu theo các yêu cầu sau: <br>a) Đặt một câu tả chiếc cặp sách của em có sử dụng trạng ngữ chỉ phương tiện. <br>b) Đặt một câu kể về ngày khai trường có chứa trạng ngữ chỉ thời gian đứng đầu câu. <br>c) Đặt một câu khiến chúc các bạn trong lớp có một kỳ nghỉ hè vui vẻ.", "correctAnswer": "a) Với chiếc khóa kéo mạ đồng sáng loáng, chiếc cặp giúp em bảo vệ sách vở gọn gàng. b) Sáng mùng năm tháng chín, chúng em hớn hở cắp sách tới trường khai giảng. c) Chúc tất cả các bạn có một kỳ nghỉ hè thật vui vẻ và bổ ích nhé!", "explanation": "Câu đặt đúng cấu trúc: trạng ngữ phương tiện tả cặp, trạng ngữ thời gian tả khai trường, câu khiến chúc nghỉ hè."}
      ],
      writingPrompt: "Viết một bức thư ngắn (từ 8 đến 10 câu) gửi cô giáo chủ nhiệm cũ lớp 4 để bày tỏ lòng biết ơn, kể về kỳ nghỉ hè và hứa hẹn quyết tâm của em khi bước vào lớp 5.",
      writingRubric: [
        "Đúng thể thức viết thư gửi thầy cô giáo (lễ phép, kính trọng).",
        "Kể được ngắn gọn hoạt động hè tiêu biểu của bản thân.",
        "Thể hiện quyết tâm phấn đấu học tập rèn luyện tốt khi lên lớp 5.",
        "Bài viết sạch đẹp, không mắc lỗi chính tả."
      ]
    }
  }
];

// Đáp án chi tiết dùng cho góc Phụ huynh mở khóa
const summerHomeworkAnswers = {
  unlockCode: "4c2026", // Mã mở khóa góc phụ huynh mặc định
  weeks: {
    1: {
      math: [
        { q: "Câu 1", a: "C. 50 000 (Chữ số 5 ở hàng chục nghìn)" },
        { q: "Câu 2", a: "A. 766 093" },
        { q: "Câu 3", a: "B. x = 47 430" },
        { q: "Câu 4", a: "C. 90" },
        { q: "Câu 5", a: "B. 99 998" },
        { q: "Câu 6", a: "A. 1 170" },
        { q: "Câu 7", a: "B. 250" },
        { q: "Câu 8", a: "D. 6" },
        { q: "Câu 9", a: "B. 987 654" },
        { q: "Câu 10", a: "C. 2 500 kg" },
        { q: "Câu 11", a: "C. 195 phút" },
        { q: "Câu 12", a: "A. x = 40" },
        { q: "Câu 13", a: "B. 400" },
        { q: "Câu 14", a: "A. 48 cm" },
        { q: "Câu 15", a: "B. 60 cm²" },
        { q: "Câu 16", a: "A. 56" },
        { q: "Câu 17", a: "A. 10 000" },
        { q: "Câu 18", a: "B. 1, 2, 3" },
        { q: "Câu 19", a: "B. 1" },
        { q: "Câu 20", a: "B. 250 kg" },
        { q: "Tự luận Mức 1", a: "Số đó là: 530 200" },
        { q: "Tự luận Mức 2", a: "a) 473 675; b) 331 002" },
        { q: "Tự luận Mức 3", a: "Chu vi: 78 m. Diện tích: 360 m²" },
        { q: "Tự luận Mức 4", a: "Số lớn: 90. Số bé: 60" },
        { q: "Tự luận Mức 5", a: "Giá tiền mua 5 kg cam: 125 000 đồng" }
      ],
      vietnamese: [
        { q: "Câu 1", a: "B. Về quê nội ở vùng ngoại ô thanh bình" },
        { q: "Câu 2", a: "B. Đồi chè xanh mướt và những bờ tre đón gió chiều" },
        { q: "Câu 3", a: "C. Cùng bà nội trải chiếu trước sân ngắm bầu trời đêm" },
        { q: "Câu 4", a: "C. Tấm thảm nhung đen bóng khâu hàng triệu hạt cườm lấp lánh" },
        { q: "Câu 5", a: "B. Dòng sông sáng lấp lánh ánh bạc" },
        { q: "Câu 6", a: "B. Ước mơ trở thành nhà nghiên cứu vũ trụ" },
        { q: "Câu 7", a: "C. Không có danh từ riêng chỉ người" },
        { q: "Câu 8", a: "A. chè, sân, tre, chiếu, bầu trời" },
        { q: "Câu 9", a: "C. Tính từ" },
        { q: "Câu 10", a: "B. Nhân hóa" },
        { q: "Luyện từ TV 1", a: "Hà Nội, Đà Nẵng" },
        { q: "Luyện từ TV 2", a: "giống (ca dao Bầu ơi thương lấy bí cùng)" },
        { q: "Luyện từ TV 3 (Tự đặt câu)", a: "Học sinh tự đặt câu kể có chứa tên riêng. Ví dụ: 'Lan là người bạn thân nhất của em.'" },
        { q: "Tập làm văn", a: "Đoạn văn miêu tả loài cây bóng mát đúng quy cách ngữ pháp và liên kết, giàu tính từ gợi tả đặc trưng và hình ảnh so sánh nhân hóa." }
      ]
    },
    2: {
      math: [
        { q: "Câu 1 - 20", a: "Xem đáp án các câu trắc nghiệm trên website sau khi con nộp bài." },
        { q: "Tự luận Mức 1", a: "102 345" },
        { q: "Tự luận Mức 2", a: "a) 7000; b) 1900" },
        { q: "Tự luận Mức 3", a: "Nửa chu vi 60m. Dài: 40m, rộng: 20m. Diện tích: 800m²." },
        { q: "Tự luận Mức 4", a: "Ngày 1: 250kg, Ngày 2: 500kg, Ngày 3: TBC = (250+500)/2 = 375kg." },
        { q: "Tự luận Mức 5", a: "Trung bình mỗi ngày sửa: 54 mét đường." }
      ],
      vietnamese: [
        { q: "Câu 1 - 10", a: "Xem chấm điểm tự động của hệ thống." },
        { q: "Luyện từ TV 1", a: "ngửa, ngắm nhìn, bay" },
        { q: "Luyện từ TV 2", a: "voi (Thành ngữ: Khỏe như voi)" },
        { q: "Luyện từ TV 3 (Tự đặt câu)", a: "Học sinh tự đặt câu có chứa biện pháp nhân hóa. Ví dụ: 'Chú gà trống kiêu hãnh cất tiếng gáy vang báo thức mọi người.'" },
        { q: "Tập làm văn", a: "Bài tả con vật sinh động, có kết cấu đầy đủ ngoại hình hoạt động nổi bật." }
      ]
    },
    3: {
      math: [
        { q: "Câu 1 - 20", a: "Hệ thống tự động hiển thị đáp án đúng sau khi bấm Nộp Bài." },
        { q: "Tự luận Mức 1", a: "3 500 006" },
        { q: "Tự luận Mức 2", a: "A = 440" },
        { q: "Tự luận Mức 3", a: "Còn lại: 800 bao gạo." },
        { q: "Tự luận Mức 4", a: "Số lớn: 150, số bé: 50" },
        { q: "Tự luận Mức 5", a: "Mua 50 quyển vở hết: 250 000 đồng" }
      ],
      vietnamese: [
        { q: "Câu 1 - 10", a: "Đáp án trắc nghiệm hiển thị chi tiết khi chấm điểm." },
        { q: "Luyện từ TV 1", a: "xanh, giòn, ngon" },
        { q: "Luyện từ TV 2", a: "dây (Tục ngữ: Ăn quả nhớ kẻ trồng cây, ăn khoai nhớ kẻ cho dây)" },
        { q: "Luyện từ TV 3 (Tự đặt câu)", a: "Học sinh tự đặt câu cảm thán đúng ngữ pháp, kết thúc bằng dấu chấm than. Ví dụ: 'Ôi, cảnh bình minh trên quê hương em mới đẹp làm sao!'" },
        { q: "Tập làm văn", a: "Viết thư đúng thể thức, từ ngữ chân thành, chứa chan tình bạn." }
      ]
    },
    4: {
      math: [
        { q: "Câu 1 - 20", a: "Được hiển thị trong phần xem giải thích chi tiết." },
        { q: "Tự luận Mức 1", a: "3/5" },
        { q: "Tự luận Mức 2", a: "9/12 và 10/12" },
        { q: "Tự luận Mức 3", a: "Nửa chu vi: 18cm. Rộng: 7cm, Dài: 11cm. Diện tích: 77 cm²." },
        { q: "Tự luận Mức 4", a: "Còn lại: 72 quả bóng." },
        { q: "Tự luận Mức 5", a: "Có 160 cây cam." }
      ],
      vietnamese: [
        { q: "Câu 1 - 10", a: "Xem đáp án giải thích chi tiết câu sai." },
        { q: "Luyện từ TV 1", a: "Trên các sườn đồi" },
        { q: "Luyện từ TV 2", a: "ngon cơm (Tục ngữ: Nhà sạch thì mát, bát sạch ngon cơm)" },
        { q: "Luyện từ TV 3 (Tự đặt câu)", a: "Học sinh tự đặt câu có chứa biện pháp so sánh. Ví dụ: 'Những bông hoa phượng vĩ đỏ rực như những đốm lửa bập bùng.'" },
        { q: "Tập làm văn", a: "Đoạn văn tả món đồ chơi sinh động, giàu hình ảnh nhân hóa cảm xúc." }
      ]
    },
    5: {
      math: [
        { q: "Câu 1 - 20", a: "Chấm điểm trực tiếp bằng thuật toán đối chiếu tự động." },
        { q: "Tự luận Mức 1", a: "1/2" },
        { q: "Tự luận Mức 2", a: "7/15" },
        { q: "Tự luận Mức 3", a: "Diện tích: 360 m²." },
        { q: "Tự luận Mức 4", a: "Còn lại 4/15 ruộng lúa chưa thu hoạch." },
        { q: "Tự luận Mức 5", a: "Chảy được 13/20 bể nước." }
      ],
      vietnamese: [
        { q: "Câu 1 - 10", a: "Hệ thống chấm điểm tự động đối chiếu cơ sở dữ liệu." },
        { q: "Luyện từ TV 1", a: "Vì bão lớn" },
        { q: "Luyện từ TV 2", a: "nguồn (Ca dao: Công cha như núi Thái Sơn, nghĩa mẹ như nước trong nguồn chảy ra)" },
        { q: "Luyện từ TV 3 (Tự đặt câu)", a: "Học sinh tự đặt câu có chứa biện pháp nhân hóa. Ví dụ: 'Dưới vòm lá, những chú ve tinh nghịch bắt đầu biểu diễn bản nhạc rộn rã.'" },
        { q: "Tập làm văn", a: "Dàn ý văn tả cảnh đầy đủ chi tiết các bước, bố cục chặt chẽ." }
      ]
    },
    6: {
      math: [
        { q: "Câu 1 - 20", a: "Xem giải thích của từng câu trắc nghiệm tương ứng." },
        { q: "Tự luận Mức 1", a: "1/2" },
        { q: "Tự luận Mức 2", a: "6/5" },
        { q: "Tự luận Mức 3", a: "Chéo bé 16cm. Diện tích: 192 cm²." },
        { q: "Tự luận Mức 4", a: "Rộng 11/20m. Chu vi: 2.7m, Diện tích: 11/25 m²." },
        { q: "Tự luận Mức 5", a: "Mua 6 kg gạo hết: 120 000 đồng." }
      ],
      vietnamese: [
        { q: "Câu 1 - 10", a: "Màn hình giải thích sẽ hiện ra đầy đủ khi nộp bài." },
        { q: "Luyện từ TV 1", a: "Bằng giọng nói truyền cảm" },
        { q: "Luyện từ TV 2", a: "thân (Tục ngữ: Thương người như thể thương thân)" },
        { q: "Luyện từ TV 3 (Tự đặt câu)", a: "Học sinh tự đặt câu có trạng ngữ chỉ nguyên nhân. Ví dụ: 'Nhờ chăm chỉ nghe cô giảng bài, em đã đạt điểm 10 môn Toán.'" },
        { q: "Tập làm văn", a: "Bài tả người thân dạt dào tình cảm, đặc tả hình dáng cử chỉ quen thuộc." }
      ]
    },
    7: {
      math: [
        { q: "Câu 1 - 20", a: "Học sinh xem đáp án cụ thể trên giao diện." },
        { q: "Tự luận Mức 1", a: "Tự vẽ hình" },
        { q: "Tự luận Mức 2", a: "a) 512 dm²; b) 805 cm²" },
        { q: "Tự luận Mức 3", a: "Dài 50m, rộng 40m. Diện tích: 2 000 m²." },
        { q: "Tự luận Mức 4", a: "Chéo lớn 24m, chéo bé 16m. Diện tích: 192 m²." },
        { q: "Tự luận Mức 5", a: "Cần tất cả 300 viên gạch." }
      ],
      vietnamese: [
        { q: "Câu 1 - 10", a: "Từng câu trả lời đều có giải thích cụ thể bên dưới thẻ." },
        { q: "Luyện từ TV 1", a: "trắng muốt" },
        { q: "Luyện từ TV 2", a: "nguồn (Tục ngữ: Uống nước nhớ nguồn)" },
        { q: "Luyện từ TV 3 (Tự đặt câu)", a: "Học sinh tự đặt câu có chứa cả biện pháp so sánh và nhân hóa. Ví dụ: 'Bác mặt trời thức dậy mỉm cười rạng rỡ và tỏa ánh nắng vàng rực như mật ngọt.'" },
        { q: "Tập làm văn", a: "Đoạn văn tả bầu trời sắc nét, làm nổi bật màu sắc mây nắng gió thời tiết." }
      ]
    },
    8: {
      math: [
        { q: "Câu 1 - 20", a: "Toàn bộ bài trắc nghiệm đều có đáp án chi tiết." },
        { q: "Tự luận Mức 1", a: "9 999 và 10 001" },
        { q: "Tự luận Mức 2", a: "8 100" },
        { q: "Tự luận Mức 3", a: "Kho gạo còn lại: 60 tấn." },
        { q: "Tự luận Mức 4", a: "Số bé: 30, Số lớn: 75." },
        { q: "Tự luận Mức 5", a: "Mẹ mua đi chợ hết tất cả: 250 000 đồng." }
      ],
      vietnamese: [
        { q: "Câu 1 - 10", a: "Cập nhật đáp án đúng từng trạm tự động." },
        { q: "Luyện từ TV 1", a: "nằm xếp ngay ngắn trên bàn học (Vị ngữ của câu)" },
        { q: "Luyện từ TV 2", a: "rách (Tục ngữ: Lá lành đùm lá rách)" },
        { q: "Luyện từ TV 3 (Tự đặt câu)", a: "Học sinh tự đặt câu có chứa trạng ngữ chỉ phương tiện. Ví dụ: 'Bằng chất liệu vải dù bền chắc, chiếc cặp sách đã đồng hành cùng em suốt năm học.'" },
        { q: "Tập làm văn", a: "Bức thư gửi cô giáo cũ lễ độ tình cảm, thể hiện chí quyết tâm học tập lớp 5." }
      ]
    }
  }
};
