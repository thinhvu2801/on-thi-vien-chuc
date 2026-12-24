window.EXAM_SETS = window.EXAM_SETS || [];
window.INTERVIEW_CARDS = window.INTERVIEW_CARDS || [];

window.EXAM_SETS.push({
  id: "bo-de-2",
  number: 2,
  title: "Bộ đề 2: Chuyển đổi số & Hệ sinh thái Dữ liệu",
  subtitle: "200 câu chuyên ngành CNTT (Học phần 2 & 3 – 10 văn bản)",
  description: "Luật Chuyển đổi số 148/2025, NĐ 224/2026, TT 39 & 41/2026/TT-BKHCN cùng trọn bộ Luật Dữ liệu 60/2024, NĐ 165/194/278/363 và QĐ 2439/QĐ-TTg.",
  moduleIds: ["HP2","HP3"],
  recommendedMinutes: 120,
  questions: [
    // ==================== DOC08: Luật Chuyển đổi số 148/2025/QH15 (30 câu: B2-001 đến B2-030) ====================
    {
      id: "B2-001",
      docId: "DOC08",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Luật Chuyển đổi số số 148/2025/QH15 được Quốc hội khóa XV thông qua vào ngày nào và chính thức có hiệu lực thi hành từ thời điểm nào?",
      options: [
        "Thông qua ngày 10/12/2025 và có hiệu lực từ ngày 01/01/2026",
        "Thông qua ngày 11/12/2025 và có hiệu lực từ ngày 01/7/2026",
        "Thông qua ngày 30/11/2025 và có hiệu lực từ ngày 01/7/2026",
        "Thông qua ngày 11/12/2025 và có hiệu lực từ ngày 01/01/2027"
      ],
      answer: 1,
      explanation: "Luật Chuyển đổi số số 148/2025/QH15 được Quốc hội khóa XV thông qua tại Kỳ họp thứ 10 vào ngày 11/12/2025 và có hiệu lực thi hành từ ngày 01/7/2026 để có độ trễ ban hành đầy đủ văn bản hướng dẫn.",
      memoryTip: "Nhớ mốc vàng 01/7/2026: hiệu lực đồng loạt của Luật CĐS 148/2025, Luật ANM 116/2025 và Luật Viên chức 129/2025."
    },
    {
      id: "B2-002",
      docId: "DOC08",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Khi có hiệu lực từ ngày 01/7/2026, Luật Chuyển đổi số số 148/2025/QH15 chính thức thay thế đạo luật nền tảng nào trước đây?",
      options: [
        "Luật Giao dịch điện tử năm 2023",
        "Luật Viễn thông năm 2023",
        "Luật An toàn thông tin mạng năm 2015",
        "Luật Công nghệ thông tin năm 2006"
      ],
      answer: 3,
      explanation: "Luật Chuyển đổi số 148/2025/QH15 là đạo luật chuyên ngành toàn diện thay thế Luật Công nghệ thông tin năm 2006 sau hai thập kỷ áp dụng.",
      memoryTip: "CNTT 2006 → Chuyển đổi số 148/2025; còn ATTTM 2015 + ANM 2018 → Luật ANM 116/2025."
    },
    {
      id: "B2-003",
      docId: "DOC08",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Bố cục của Luật Chuyển đổi số số 148/2025/QH15 gồm bao nhiêu Chương và bao nhiêu Điều?",
      options: [
        "08 Chương và 48 Điều",
        "05 Chương và 46 Điều",
        "09 Chương và 92 Điều",
        "07 Chương và 54 Điều"
      ],
      answer: 0,
      explanation: "Luật Chuyển đổi số số 148/2025/QH15 được kết cấu gồm 08 Chương và 48 Điều, bao quát từ quy định chung, điều phối quốc gia, biện pháp bảo đảm đến Chính phủ số, kinh tế số, xã hội số và công dân số.",
      memoryTip: "148/2025 có đuôi '48' trùng khớp với 48 Điều (8 Chương, 48 Điều)."
    },
    {
      id: "B2-004",
      docId: "DOC08",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Luật Chuyển đổi số số 148/2025/QH15, Nhà nước bảo đảm mức chi tối thiểu hằng năm cho hoạt động chuyển đổi số bằng bao nhiêu phần trăm tổng chi ngân sách nhà nước?",
      options: [
        "Tối thiểu 0,5% tổng chi ngân sách nhà nước",
        "Tối thiểu 2% tổng chi ngân sách nhà nước",
        "Tối thiểu 1% tổng chi ngân sách nhà nước",
        "Tối thiểu 3% tổng chi ngân sách nhà nước"
      ],
      answer: 2,
      explanation: "Luật Chuyển đổi số 148/2025/QH15 bảo đảm chi hằng năm cho chuyển đổi số tối thiểu 1% tổng chi ngân sách nhà nước, trích từ nguồn tổng chi tối thiểu 3% ngân sách nhà nước dành cho KH&CN, đổi mới sáng tạo và chuyển đổi số.",
      memoryTip: "Công thức tài chính 3% – 1%: tổng KH&CN, ĐMST, CĐS tối thiểu 3%, riêng CĐS tối thiểu 1%."
    },
    {
      id: "B2-005",
      docId: "DOC08",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Khoản kinh phí tối thiểu 1% tổng chi ngân sách nhà nước dành cho chuyển đổi số theo Luật Chuyển đổi số 148/2025/QH15 được trích từ nguồn tổng chi tối thiểu nào của Nhà nước?",
      options: [
        "Tổng chi tối thiểu 3% ngân sách nhà nước dành cho phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số",
        "Tổng chi tối thiểu 5% ngân sách nhà nước dành cho đầu tư xây dựng cơ bản và hạ tầng kinh tế - xã hội",
        "Tổng chi tối thiểu 2% ngân sách nhà nước dành cho cải cách hành chính và tinh gọn bộ máy nhà nước",
        "Tổng chi tối thiểu 4% ngân sách nhà nước dành cho quốc phòng, an ninh và bảo vệ không gian mạng"
      ],
      answer: 0,
      explanation: "Khoản chi tối thiểu 1% tổng chi ngân sách nhà nước cho chuyển đổi số nằm trong tổng chi tối thiểu 3% ngân sách nhà nước dành cho phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số, tăng dần theo yêu cầu thực tế.",
      memoryTip: "1% CĐS nằm gọn trong chiếc ô 3% KH&CN – ĐMST – CĐS."
    },
    {
      id: "B2-006",
      docId: "DOC08",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Luật Chuyển đổi số số 148/2025/QH15, khái niệm 'Chuyển đổi số' được hiểu cốt lõi là quá trình nào sau đây?",
      options: [
        "Số hóa toàn bộ hồ sơ giấy sang định dạng ảnh lưu trữ trên máy tính cá nhân của cơ quan",
        "Mua sắm bổ sung máy chủ, thiết bị mạng và phần mềm kế toán để phục vụ tác nghiệp văn phòng",
        "Thay thế hoàn toàn đội ngũ cán bộ, công chức, viên chức bằng các hệ thống phần mềm tự động hóa",
        "Đổi mới phương thức hoạt động, quản trị và cung cấp dịch vụ dựa trên công nghệ số, dữ liệu số và nền tảng số"
      ],
      answer: 3,
      explanation: "Luật Chuyển đổi số 148/2025/QH15 định nghĩa chuyển đổi số là quá trình chuyển đổi toàn diện phương thức hoạt động, quản trị và cung cấp dịch vụ dựa trên công nghệ số, dữ liệu số, hệ thống số, nền tảng số và quy trình số nhằm tạo giá trị mới, hiệu quả và minh bạch.",
      memoryTip: "Chuyển đổi số ≠ tin học hóa/số hóa đơn thuần; cốt lõi là đổi mới phương thức hoạt động & tạo giá trị mới."
    },
    {
      id: "B2-007",
      docId: "DOC08",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Nguyên tắc xuyên suốt lấy đối tượng nào làm trung tâm được quy định trong Luật Chuyển đổi số số 148/2025/QH15?",
      options: [
        "Lấy các cơ quan quản lý nhà nước cấp trung ương làm trung tâm",
        "Lấy người dân và doanh nghiệp làm trung tâm",
        "Lấy doanh nghiệp viễn thông và tập đoàn công nghệ lớn làm trung tâm",
        "Lấy hệ thống phần cứng và trung tâm dữ liệu làm trung tâm"
      ],
      answer: 1,
      explanation: "Một trong những nguyên tắc xuyên suốt của Luật Chuyển đổi số 148/2025/QH15 là lấy người dân, doanh nghiệp làm trung tâm, chủ thể và động lực của chuyển đổi số.",
      memoryTip: "Mọi trụ cột Chính phủ số – Kinh tế số – Xã hội số đều xoay quanh 'Người dân & Doanh nghiệp'."
    },
    {
      id: "B2-008",
      docId: "DOC08",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Luật Chuyển đổi số số 148/2025/QH15, nguyên tắc đột phá về cung cấp thông tin khi người dân, doanh nghiệp giao dịch với cơ quan nhà nước là gì?",
      options: [
        "Khai báo định kỳ hằng năm theo yêu cầu kiểm tra của từng đơn vị",
        "Khai báo trực tiếp tại bộ phận một cửa kết hợp nộp bản sao chứng thực",
        "Khai báo một lần là mặc định dựa trên kết nối, chia sẻ và tái sử dụng dữ liệu số",
        "Khai báo phân tán riêng biệt tại từng cơ quan chuyên ngành có thẩm quyền"
      ],
      answer: 2,
      explanation: "Điều 6 Luật Chuyển đổi số 148/2025/QH15 quy định nguyên tắc khai báo một lần là mặc định: cơ quan nhà nước phải kết nối, chia sẻ, tái sử dụng dữ liệu hợp pháp đã có, không yêu cầu người dân, doanh nghiệp cung cấp lại giấy tờ trùng lặp.",
      memoryTip: "Khẩu quyết Luật 148: 'Khai báo một lần là mặc định – Một lần cho nhiều dịch vụ'."
    },
    {
      id: "B2-009",
      docId: "DOC08",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Luật Chuyển đổi số số 148/2025/QH15, 'Nền tảng số' được luật hóa là loại hệ thống nào sau đây?",
      options: [
        "Phần mềm soạn thảo văn bản cài đặt độc lập trên máy trạm phục vụ nhu cầu cá nhân của công chức",
        "Tập hợp các đường truyền cáp quang và trạm thu phát sóng vô tuyến điện cố định phục vụ thông tin liên lạc",
        "Hệ thống thông tin tạo môi trường số để các bên giao dịch, cung cấp dịch vụ hoặc vận hành quy trình số",
        "Kho lưu trữ tài liệu giấy đã được quét thành tệp tin số hóa để phục vụ tra cứu nội bộ cơ quan"
      ],
      answer: 2,
      explanation: "Luật Chuyển đổi số 148/2025/QH15 định nghĩa nền tảng số là hệ thống thông tin tạo môi trường số cho phép các bên giao dịch, cung cấp, sử dụng sản phẩm/dịch vụ hoặc vận hành quy trình số, kinh tế số, xã hội số.",
      memoryTip: "Nền tảng số = Hệ thống thông tin tạo MÔI TRƯỜNG SỐ để nhiều bên giao dịch hoặc vận hành quy trình."
    },
    {
      id: "B2-010",
      docId: "DOC08",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Trong Luật Chuyển đổi số số 148/2025/QH15, tập hợp các hệ thống kỹ thuật nào sau đây thuộc cấu thành của 'Hạ tầng số'?",
      options: [
        "Hạ tầng viễn thông, trung tâm dữ liệu, điện toán đám mây, hạ tầng kết nối máy tới máy (M2M) và hạ tầng số công cộng",
        "Chỉ bao gồm hạ tầng mạng truyền số liệu chuyên dùng của các cơ quan Đảng và Nhà nước",
        "Chỉ bao gồm hệ thống máy tính để bàn, máy in, máy quét và thiết bị hội nghị truyền hình của cơ quan",
        "Hạ tầng giao thông thông minh, hệ thống lưới điện quốc gia và mạng lưới bưu chính công ích"
      ],
      answer: 0,
      explanation: "Luật Chuyển đổi số 148/2025/QH15 luật hóa hạ tầng số là tập hợp hệ thống kỹ thuật thiết yếu gồm hạ tầng viễn thông, trung tâm dữ liệu, điện toán đám mây, hạ tầng kết nối máy tới máy (M2M) và hạ tầng số công cộng.",
      memoryTip: "Nhớ 5 mảnh ghép Hạ tầng số: Viễn thông – TTDL – Đám mây – M2M – Hạ tầng số công cộng."
    },
    {
      id: "B2-011",
      docId: "DOC08",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Luật Chuyển đổi số số 148/2025/QH15, hình thức cung cấp thủ tục hành chính mặc định trong xây dựng Chính phủ số là gì?",
      options: [
        "Cung cấp trực tiếp tại trụ sở cơ quan nhà nước là chủ yếu, kết hợp trực tuyến khi có yêu cầu",
        "Cung cấp mặc định theo hình thức dịch vụ công trực tuyến toàn trình, trừ trường hợp pháp luật có quy định khác hoặc sự cố kỹ thuật",
        "Cung cấp qua dịch vụ bưu chính công ích là mặc định cho mọi nhóm thủ tục hành chính",
        "Cung cấp dịch vụ công trực tuyến một phần để bảo đảm đối chiếu bản gốc giấy tờ tại quầy"
      ],
      answer: 1,
      explanation: "Trong trụ cột Chính phủ số của Luật Chuyển đổi số 148/2025/QH15, thủ tục hành chính được cung cấp mặc định dưới hình thức dịch vụ công trực tuyến toàn trình, trừ trường hợp pháp luật có quy định khác hoặc gặp sự cố kỹ thuật.",
      memoryTip: "Hai chữ 'mặc định' trong Luật 148: Khai báo 1 lần là mặc định + DVC trực tuyến toàn trình là mặc định."
    },
    {
      id: "B2-012",
      docId: "DOC08",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Hành vi nào sau đây thuộc danh mục các hành vi bị nghiêm cấm theo Điều 5 Luật Chuyển đổi số số 148/2025/QH15?",
      options: [
        "Xây dựng và sử dụng các nền tảng số mở theo tiêu chuẩn, quy chuẩn kỹ thuật quốc gia",
        "Hợp tác quốc tế trong nghiên cứu, chuyển giao công nghệ số và đào tạo nhân lực chất lượng cao",
        "Chia sẻ dữ liệu dùng chung giữa các cơ quan nhà nước nhằm giảm giấy tờ cho người dân",
        "Lợi dụng chức trách, quyền hạn để gây cản trở, tạo độc quyền, cát cứ thông tin hoặc hạn chế cạnh tranh trong phát triển hệ thống số"
      ],
      answer: 3,
      explanation: "Điều 5 Luật Chuyển đổi số 148/2025/QH15 nghiêm cấm hành vi lợi dụng chức trách, quyền hạn để gây cản trở, tạo độc quyền, cát cứ thông tin hoặc hạn chế cạnh tranh trong phát triển hệ thống số, bên cạnh các hành vi phá hoại, truy cập trái phép, khai thác dữ liệu trái luật.",
      memoryTip: "Điều 5 Luật 148 đánh thẳng vào 'cát cứ thông tin, độc quyền' – điểm rất hay hỏi trong phỏng vấn."
    },
    {
      id: "B2-013",
      docId: "DOC08",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Vì sao Luật Chuyển đổi số số 148/2025/QH15 thiết kế khoảng thời gian hơn 6 tháng từ ngày thông qua (11/12/2025) đến ngày có hiệu lực (01/7/2026)?",
      options: [
        "Tạo độ trễ cần thiết để Chính phủ, các bộ, ngành và địa phương ban hành đầy đủ văn bản hướng dẫn chi tiết, chuẩn bị hạ tầng và nguồn lực triển khai đồng bộ",
        "Chờ hoàn tất việc bãi bỏ toàn bộ các giao dịch giấy tờ truyền thống trên phạm vi cả nước trước khi luật đi vào thực tiễn",
        "Để các cơ quan nhà nước có thời gian chuyển toàn bộ chức năng chuyển đổi số sang khu vực doanh nghiệp tư nhân vận hành",
        "Do Luật Chuyển đổi số chỉ áp dụng thí điểm trong 6 tháng đầu năm 2026 tại các thành phố trực thuộc trung ương"
      ],
      answer: 0,
      explanation: "Khoảng thời gian hơn 6 tháng giúp Chính phủ (như NĐ 224/2026), Bộ KH&CN (như TT 39/2026, TT 41/2026) và địa phương kịp thời hoàn thiện hành lang dưới luật, chuẩn bị hạ tầng và nguồn lực bảo đảm luật đi vào cuộc sống ngay khi có hiệu lực.",
      memoryTip: "Hiểu bản chất độ trễ hiệu lực: ban hành đồng bộ NĐ 224, TT 39, TT 41 để hiệu lực cùng mốc 01/7/2026."
    },
    {
      id: "B2-014",
      docId: "DOC08",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Trong Luật Chuyển đổi số số 148/2025/QH15, cơ chế 'Điều phối quốc gia về chuyển đổi số' có ý nghĩa trọng tâm nào sau đây?",
      options: [
        "Tập trung toàn bộ quyền mua sắm thiết bị CNTT nhỏ lẻ của các địa phương về một đầu mối duy nhất ở trung ương",
        "Thay thế vai trò chủ động của UBND cấp tỉnh trong việc lập kế hoạch chuyển đổi số tại địa phương",
        "Phối hợp thống nhất từ trung ương đến địa phương trong thực thi chiến lược số, tránh đầu tư trùng lặp và cát cứ",
        "Chỉ điều phối hoạt động của các doanh nghiệp công nghệ số mà không điều chỉnh các cơ quan hành chính nhà nước"
      ],
      answer: 2,
      explanation: "Điều phối quốc gia về chuyển đổi số tạo cơ chế phân công, phối hợp thống nhất từ trung ương đến bộ, ngành, địa phương nhằm bảo đảm tính liên thông của kiến trúc tổng thể quốc gia số, tránh chia cắt, đầu tư trùng lặp và cát cứ dữ liệu.",
      memoryTip: "Điều phối quốc gia = Chống 'mỗi nơi một kiểu', chống đầu tư trùng lặp & cát cứ dữ liệu."
    },
    {
      id: "B2-015",
      docId: "DOC08",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Theo tinh thần Luật Chuyển đổi số số 148/2025/QH15, việc thúc đẩy xây dựng và sử dụng các nền tảng số dùng chung, nền tảng số mở mang lại lợi ích trực tiếp nào?",
      options: [
        "Loại bỏ hoàn toàn nhu cầu bảo đảm an toàn thông tin mạng vì mã nguồn và dữ liệu đều được công khai",
        "Tối ưu hóa nguồn lực đầu tư công, bảo đảm khả năng kết nối liên thông dữ liệu giữa cơ quan nhà nước và xã hội, hạn chế phụ thuộc độc quyền",
        "Cho phép mỗi cơ quan tự phát triển hệ thống khép kín riêng mà không cần tuân thủ chuẩn kết nối quốc gia",
        "Miễn trừ trách nhiệm kiểm thử và đánh giá chất lượng khi triển khai nền tảng số bằng ngân sách nhà nước"
      ],
      answer: 1,
      explanation: "Nền tảng số dùng chung và nền tảng số mở theo chuẩn quốc gia giúp tiết kiệm ngân sách (không đầu tư lặp lại), tăng cường kết nối liên thông giữa khu vực công và xã hội, đồng thời tránh khóa chặt nhà cung cấp (vendor lock-in).",
      memoryTip: "Dùng chung + Mở = Tiết kiệm NSNN + Liên thông + Tránh độc quyền."
    },
    {
      id: "B2-016",
      docId: "DOC08",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Nội hàm của nguyên tắc bảo đảm 'Chủ quyền số quốc gia' trong Luật Chuyển đổi số số 148/2025/QH15 được thể hiện rõ nhất ở điểm nào?",
      options: [
        "Làm chủ các công nghệ chiến lược như dữ liệu lớn, trí tuệ nhân tạo, điện toán đám mây nội địa, gắn phát triển kinh tế số với bảo đảm an toàn thông tin và an ninh mạng",
        "Cấm các tổ chức, cá nhân trong nước sử dụng mọi công nghệ và tiêu chuẩn kỹ thuật có nguồn gốc quốc tế",
        "Chỉ cho phép cơ quan nhà nước lưu trữ dữ liệu trên máy chủ vật lý cục bộ, không sử dụng điện toán đám mây",
        "Ngắt kết nối internet quốc tế đối với toàn bộ doanh nghiệp trong nước để phòng ngừa rủi ro từ bên ngoài"
      ],
      answer: 0,
      explanation: "Luật Chuyển đổi số 148/2025/QH15 xác lập chủ quyền số quốc gia trên không gian mạng thông qua việc làm chủ công nghệ chiến lược (AI, Big Data, Cloud nội địa), bảo vệ hạ tầng số và gắn chặt phát triển số với an toàn, an ninh mạng.",
      memoryTip: "Chủ quyền số không phải 'đóng cửa', mà là 'làm chủ công nghệ chiến lược + an toàn an ninh mạng'."
    },
    {
      id: "B2-017",
      docId: "DOC08",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Trong trụ cột 'Kinh tế số' của Luật Chuyển đổi số số 148/2025/QH15, nhóm đối tượng nào được chú trọng có chính sách ưu đãi, hỗ trợ tiếp cận công nghệ và phát triển mô hình kinh doanh số?",
      options: [
        "Chỉ áp dụng cho các đơn vị sự nghiệp công lập có thu hoạt động trong lĩnh vực bưu chính",
        "Chỉ áp dụng duy nhất cho các tập đoàn kinh tế nhà nước nắm giữ độc quyền hạ tầng viễn thông",
        "Chỉ áp dụng cho các doanh nghiệp có vốn đầu tư nước ngoài đặt trụ sở tại các khu công nghệ cao",
        "Doanh nghiệp nhỏ và vừa, hợp tác xã bên cạnh việc tạo hành lang cho doanh nghiệp công nghệ số, thương mại điện tử và tài chính số"
      ],
      answer: 3,
      explanation: "Luật Chuyển đổi số 148/2025/QH15 coi kinh tế số là động lực nâng cao năng suất và năng lực cạnh tranh, có chính sách ưu đãi, hỗ trợ doanh nghiệp nhỏ và vừa, hợp tác xã tiếp cận công nghệ, chuyển đổi mô hình kinh doanh số.",
      memoryTip: "Kinh tế số bao trùm: hỗ trợ mạnh doanh nghiệp nhỏ & vừa (SME) và hợp tác xã."
    },
    {
      id: "B2-018",
      docId: "DOC08",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Trụ cột 'Xã hội số và công dân số' trong Luật Chuyển đổi số số 148/2025/QH15 nhấn mạnh những trọng tâm nhân văn nào sau đây?",
      options: [
        "Bắt buộc mọi người dân phải tự trang bị thiết bị công nghệ cao mới được hưởng dịch vụ công",
        "Chỉ tập trung đào tạo kỹ sư công nghệ thông tin chuyên sâu tại các trường đại học trọng điểm",
        "Thu hẹp khoảng cách số, phổ cập kỹ năng số, bảo vệ nhóm yếu thế và hỗ trợ chuyển đổi nghề nghiệp cho người lao động",
        "Giới hạn quyền tiếp cận dịch vụ công trực tuyến đối với người dân sinh sống tại vùng sâu, vùng xa"
      ],
      answer: 2,
      explanation: "Xã hội số và công dân số hướng tới phát triển bao trùm: thu hẹp khoảng cách số, phổ cập năng lực số, bảo vệ nhóm yếu thế và trẻ em trên môi trường số, đồng thời hỗ trợ chuyển đổi nghề nghiệp cho người lao động bị tác động bởi tự động hóa.",
      memoryTip: "Xã hội số = Không để ai bị bỏ lại phía sau (phổ cập kỹ năng + bảo vệ nhóm yếu thế + chuyển đổi nghề)."
    },
    {
      id: "B2-019",
      docId: "DOC08",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Theo Luật Chuyển đổi số số 148/2025/QH15, 'Hạ tầng số công cộng' có đặc trưng cơ bản nào để phân biệt với hạ tầng thương mại thuần túy của doanh nghiệp?",
      options: [
        "Chỉ phục vụ nhu cầu giải trí và truyền thông xã hội của người dân mà không phục vụ giao dịch hành chính",
        "Do Nhà nước đầu tư hoặc bảo đảm vận hành dùng chung để phục vụ lợi ích công, thúc đẩy chuyển đổi số quốc gia một cách bình đẳng và thông suốt",
        "Hoàn toàn do các nhà cung cấp dịch vụ nước ngoài đầu tư và quyết định quy chế vận hành",
        "Không phải tuân thủ các yêu cầu bảo vệ dữ liệu cá nhân và bảo đảm an ninh mạng"
      ],
      answer: 1,
      explanation: "Hạ tầng số công cộng là bộ phận của hạ tầng số do Nhà nước đầu tư hoặc bảo đảm cơ chế vận hành dùng chung nhằm phục vụ Chính phủ số, kinh tế số, xã hội số và lợi ích công cộng.",
      memoryTip: "Hạ tầng số công cộng = Nhà nước đầu tư/bảo đảm vận hành DÙNG CHUNG cho lợi ích công."
    },
    {
      id: "B2-020",
      docId: "DOC08",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Luật Chuyển đổi số số 148/2025/QH15 đặt ra yêu cầu nào đối với quyền của công dân số trên môi trường số?",
      options: [
        "Quyền tiếp cận bình đẳng dịch vụ công trực tuyến, quyền được bảo vệ dữ liệu cá nhân, quyền riêng tư và được hỗ trợ nâng cao kỹ năng số",
        "Quyền tự do khai thác mọi cơ sở dữ liệu nội bộ chưa công khai của các cơ quan nhà nước",
        "Quyền từ chối hoàn toàn việc tuân thủ các quy định định danh điện tử trong giao dịch công",
        "Quyền được miễn mọi trách nhiệm pháp lý khi phát tán thông tin trên mạng xã hội"
      ],
      answer: 0,
      explanation: "Luật Chuyển đổi số 148/2025/QH15 xác lập các quyền cơ bản của công dân số gồm quyền tiếp cận dịch vụ công trực tuyến thuận lợi, quyền được bảo vệ dữ liệu cá nhân và quyền riêng tư, cùng cơ hội phổ cập năng lực số.",
      memoryTip: "Quyền công dân số gắn liền 3 trục: Tiếp cận DVC – Bảo vệ dữ liệu cá nhân – Phổ cập kỹ năng số."
    },
    {
      id: "B2-021",
      docId: "DOC08",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Điểm thay đổi căn bản về tư duy quản lý giữa Luật Chuyển đổi số 148/2025/QH15 so với Luật Công nghệ thông tin năm 2006 là gì?",
      options: [
        "Xóa bỏ hoàn toàn vai trò quản lý nhà nước đối với đầu tư công nghệ số sử dụng ngân sách",
        "Thu hẹp phạm vi điều chỉnh chỉ còn quản lý hoạt động gia công phần mềm và lắp ráp phần cứng",
        "Chuyển từ tin học hóa quy trình cũ sang đổi mới toàn diện phương thức hoạt động dựa trên dữ liệu và nền tảng số",
        "Chỉ tập trung điều chỉnh khu vực cơ quan nhà nước, không quy định về kinh tế số và xã hội số"
      ],
      answer: 2,
      explanation: "Luật CNTT 2006 tập trung vào ứng dụng CNTT và tin học hóa quy trình truyền thống; Luật Chuyển đổi số 148/2025/QH15 mở rộng thành luật khung toàn diện cho Chính phủ số, kinh tế số, xã hội số dựa trên dữ liệu và nền tảng số dùng chung.",
      memoryTip: "2006 = Tin học hóa quy trình cũ; 2025 = Tái thiết kế phương thức hoạt động dựa trên dữ liệu & nền tảng số."
    },
    {
      id: "B2-022",
      docId: "DOC08",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Trong các biện pháp bảo đảm chuyển đổi số theo Luật Chuyển đổi số số 148/2025/QH15, yếu tố nhân lực được xác định với định hướng nào?",
      options: [
        "Cắt giảm hoàn toàn chỉ tiêu đào tạo nhân lực CNTT tại địa phương để thuê chuyên gia nước ngoài",
        "Tách rời chính sách nhân lực chuyển đổi số khỏi cải cách hành chính và phát triển kinh tế số",
        "Chỉ bồi dưỡng kỹ năng số cho lãnh đạo cấp bộ, không yêu cầu đối với viên chức chuyên môn",
        "Có chính sách thu hút, trọng dụng nhân tài, phát triển nguồn nhân lực chất lượng cao kết hợp phổ cập năng lực số rộng rãi trong xã hội"
      ],
      answer: 3,
      explanation: "Luật Chuyển đổi số 148/2025/QH15 quy định đồng thời hai tầng nhân lực: thu hút, trọng dụng nhân tài/nhân lực chất lượng cao phục vụ chuyển đổi số và phổ cập kỹ năng số cho toàn xã hội, người lao động.",
      memoryTip: "Nhân lực 2 tầng: Tầng tinh hoa (thu hút, trọng dụng nhân tài) + Tầng đại chúng (phổ cập năng lực số)."
    },
    {
      id: "B2-023",
      docId: "DOC08",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Mối quan hệ giữa Luật Chuyển đổi số số 148/2025/QH15 với yêu cầu bảo đảm an toàn, an ninh mạng và bảo vệ dữ liệu cá nhân được xác định như thế nào?",
      options: [
        "Chỉ xem xét an toàn, an ninh mạng sau khi hệ thống số đã vận hành ổn định ít nhất 2 năm",
        "Là yêu cầu nguyên tắc xuyên suốt, phải gắn kết chặt chẽ ngay trong quá trình xây dựng, vận hành hệ thống số, nền tảng số và cung cấp dịch vụ số",
        "Ưu tiên tốc độ số hóa tối đa, có thể tạm bỏ qua các yêu cầu bảo vệ quyền riêng tư trong giai đoạn đầu",
        "Chỉ áp dụng đối với các hệ thống thông tin của lực lượng vũ trang, không bắt buộc cho hệ thống dịch vụ công"
      ],
      answer: 1,
      explanation: "Bảo đảm an toàn, an ninh mạng, bảo vệ dữ liệu cá nhân và quyền riêng tư là nguyên tắc xuyên suốt trong Luật Chuyển đổi số 148/2025/QH15, gắn liền ngay từ khâu thiết kế và vận hành mọi hệ thống số.",
      memoryTip: "An toàn, an ninh mạng & bảo vệ dữ liệu cá nhân phải tích hợp 'ngay từ thiết kế' (by design)."
    },
    {
      id: "B2-024",
      docId: "DOC08",
      moduleId: "HP2",
      level: "van-dung",
      question: "Một cơ quan chuyên môn cấp tỉnh xây dựng phần mềm giải quyết thủ tục hành chính nhưng vẫn thiết kế biểu mẫu buộc công dân nhập lại và nộp bản scan thông tin cư trú vốn đã có trong Cơ sở dữ liệu quốc gia về dân cư có thể kết nối. Thiết kế này vi phạm trực tiếp nguyên tắc nào của Luật Chuyển đổi số 148/2025/QH15?",
      options: [
        "Nguyên tắc lấy người dân làm trung tâm và khai báo một lần là mặc định",
        "Nguyên tắc bảo mật tuyệt đối dữ liệu nội bộ không kết nối bên ngoài",
        "Nguyên tắc phân tán đầu tư hạ tầng phần cứng theo từng phòng ban",
        "Nguyên tắc thương mại hóa dịch vụ công trực tuyến"
      ],
      answer: 0,
      explanation: "Theo nguyên tắc khai báo một lần là mặc định của Luật Chuyển đổi số 148/2025/QH15, hệ thống phải kết nối, khai thác dữ liệu hợp pháp đã có từ CSDL quốc gia để tự động điền thông tin, không yêu cầu công dân cung cấp lại giấy tờ trùng lặp.",
      memoryTip: "Thấy từ khóa 'bắt nộp lại thông tin đã có trong CSDLQG' → nhớ ngay vi phạm 'Khai báo một lần mặc định'."
    },
    {
      id: "B2-025",
      docId: "DOC08",
      moduleId: "HP2",
      level: "van-dung",
      question: "Khi tham mưu dự toán ngân sách địa phương hằng năm cho chuyển đổi số tại tỉnh Khánh Hòa, chuyên viên CNTT cần căn cứ định mức tài chính tối thiểu nào của Luật Chuyển đổi số 148/2025/QH15 để đề xuất nguồn lực?",
      options: [
        "Chỉ bố trí kinh phí chuyển đổi số khi địa phương có nguồn thu vượt dự toán ngân sách cuối năm",
        "Bảo đảm tỷ lệ chi cho chuyển đổi số tối thiểu 1% tổng chi ngân sách nhà nước, gắn trong khung tối thiểu 3% dành cho KH&CN, đổi mới sáng tạo và chuyển đổi số",
        "Giới hạn mức chi chuyển đổi số không vượt quá 0,5% tổng chi thường xuyên của Sở Khoa học và Công nghệ",
        "Sử dụng hoàn toàn vốn xã hội hóa, không bố trí vốn ngân sách nhà nước cho hạ tầng số công cộng"
      ],
      answer: 1,
      explanation: "Luật Chuyển đổi số 148/2025/QH15 quy định Nhà nước bảo đảm tối thiểu 1% tổng chi ngân sách nhà nước hằng năm cho chuyển đổi số (nằm trong mức tối thiểu 3% cho KH&CN, ĐMST và CĐS), tạo cơ sở pháp lý vững chắc khi tham mưu phân bổ dự toán.",
      memoryTip: "Tham mưu ngân sách CĐS: bám sát mốc sàn tối thiểu 1% tổng chi NSNN trong gói 3% KHCN-ĐMST-CĐS."
    },
    {
      id: "B2-026",
      docId: "DOC08",
      moduleId: "HP2",
      level: "van-dung",
      question: "Một đơn vị quản lý hệ thống thông tin chuyên ngành cố tình đóng cổng kết nối kỹ thuật nhằm giữ độc quyền dữ liệu, gây cản trở các cơ quan khác chia sẻ thông tin phục vụ người dân. Dưới góc độ Điều 5 Luật Chuyển đổi số 148/2025/QH15, hành vi này được xác định là gì?",
      options: [
        "Biện pháp kỹ thuật hợp lệ nhằm tự bảo vệ an toàn thông tin nội bộ của đơn vị",
        "Trường hợp miễn trừ trách nhiệm hành chính nếu chưa phát sinh khiếu nại bằng văn bản",
        "Hành vi bị nghiêm cấm do lợi dụng chức trách, quyền hạn để gây cản trở, tạo độc quyền và cát cứ thông tin",
        "Quyền tự chủ công nghệ của cơ quan chủ quản hệ thống số theo cơ chế phân cấp"
      ],
      answer: 2,
      explanation: "Điều 5 Luật Chuyển đổi số 148/2025/QH15 nghiêm cấm hành vi lợi dụng chức trách, quyền hạn để gây cản trở, tạo độc quyền, cát cứ thông tin hoặc hạn chế cạnh tranh trong phát triển hệ thống số.",
      memoryTip: "Cố tình 'đóng cổng giữ dữ liệu làm của riêng' = Cát cứ thông tin → Hành vi bị nghiêm cấm (Điều 5)."
    },
    {
      id: "B2-027",
      docId: "DOC08",
      moduleId: "HP2",
      level: "van-dung",
      question: "Trong bối cảnh vận hành mô hình chính quyền địa phương 2 cấp (cấp tỉnh và cấp xã gồm xã, phường, đặc khu), một viên chức CNTT hạng III tại Sở KH&CN cần tham mưu triển khai Chính phủ số theo Luật Chuyển đổi số 148/2025/QH15 theo hướng nào để đạt hiệu quả cao nhất?",
      options: [
        "Xây dựng cho mỗi xã, phường, đặc khu một phần mềm giải quyết thủ tục hành chính hoàn toàn độc lập để dễ quản lý",
        "Duy trì quy trình luân chuyển hồ sơ giấy giữa cấp xã và cấp tỉnh, chỉ nhập báo cáo tổng hợp vào cuối quý",
        "Chỉ ưu tiên chuyển đổi số tại các phường trung tâm đô thị, tạm hoãn triển khai tại các xã và đặc khu",
        "Triển khai thống nhất nền tảng số dùng chung cấp tỉnh kết nối liên thông trực tiếp xuống cấp xã, cung cấp mặc định dịch vụ công trực tuyến toàn trình và tái sử dụng dữ liệu"
      ],
      answer: 3,
      explanation: "Theo Luật Chuyển đổi số 148/2025/QH15, cần phát triển nền tảng số dùng chung, liên thông trực tiếp từ cấp tỉnh đến cấp xã (xã, phường, đặc khu), cung cấp mặc định DVC trực tuyến toàn trình và thu hẹp khoảng cách số giữa các địa bàn.",
      memoryTip: "Gắn Luật 148 với chính quyền 2 cấp: Nền tảng dùng chung cấp tỉnh liên thông thẳng xuống xã, phường, đặc khu."
    },
    {
      id: "B2-028",
      docId: "DOC08",
      moduleId: "HP2",
      level: "van-dung",
      question: "Khi đánh giá đề xuất đầu tư một nền tảng số mới phục vụ người dân và doanh nghiệp của một sở chuyên ngành, tiêu chí nào sau đây phản ánh đúng tinh thần Luật Chuyển đổi số 148/2025/QH15?",
      options: [
        "Ưu tiên kế thừa hoặc tích hợp vào nền tảng số dùng chung, đáp ứng chuẩn kết nối mở, bảo đảm an toàn thông tin và giảm thủ tục cho người dân, doanh nghiệp",
        "Bỏ qua việc kết nối với nền tảng dùng chung của tỉnh để rút ngắn thời gian nghiệm thu kỹ thuật",
        "Chỉ đo lường số lượng thiết bị mua sắm được mà không đánh giá trải nghiệm của người dân, doanh nghiệp",
        "Yêu cầu phần mềm phải thiết kế đóng kín, chỉ chạy trên phần cứng độc quyền của một nhà sản xuất duy nhất"
      ],
      answer: 0,
      explanation: "Luật Chuyển đổi số 148/2025/QH15 định hướng chống đầu tư trùng lặp, ưu tiên nền tảng số dùng chung và kiến trúc mở, bảo đảm an ninh mạng và lấy hiệu quả phục vụ người dân, doanh nghiệp làm trung tâm.",
      memoryTip: "Đánh giá đề xuất CĐS: Hỏi ngay 3 câu — Có dùng chung được không? Có mở/liên thông không? Dân có bớt giấy tờ không?"
    },
    {
      id: "B2-029",
      docId: "DOC08",
      moduleId: "HP2",
      level: "van-dung",
      question: "Một doanh nghiệp sản xuất nhỏ tại địa phương lo ngại việc chuyển đổi số sẽ khiến một bộ phận công nhân lớn tuổi khó thích nghi với hệ thống quản trị mới. Theo định hướng Xã hội số của Luật Chuyển đổi số 148/2025/QH15, giải pháp tham mưu phù hợp nhất là gì?",
      options: [
        "Loại bỏ toàn bộ lao động lớn tuổi ngay từ giai đoạn khảo sát phần mềm để bảo đảm tốc độ triển khai",
        "Đề nghị doanh nghiệp dừng hoàn toàn kế hoạch chuyển đổi số để giữ nguyên dây chuyền thủ công truyền thống",
        "Kết hợp triển khai công nghệ với chương trình phổ cập kỹ năng số thực hành và hỗ trợ đào tạo chuyển đổi nghề nghiệp cho người lao động bị tác động bởi tự động hóa",
        "Chỉ đào tạo riêng cho bộ phận lãnh đạo doanh nghiệp, không cần hướng dẫn công nhân trực tiếp vận hành"
      ],
      answer: 2,
      explanation: "Luật Chuyển đổi số 148/2025/QH15 nhấn mạnh trụ cột xã hội số bao trùm, phổ cập kỹ năng số và hỗ trợ chuyển đổi nghề nghiệp cho lực lượng lao động chịu tác động từ tự động hóa và chuyển đổi số.",
      memoryTip: "Gặp tình huống lao động/người dân khó tiếp cận công nghệ → chọn giải pháp phổ cập kỹ năng số & hỗ trợ chuyển đổi nghề."
    },
    {
      id: "B2-030",
      docId: "DOC08",
      moduleId: "HP2",
      level: "van-dung",
      question: "Trong kỳ phỏng vấn viên chức CNTT hạng III năm 2026, nếu thí sinh viện dẫn Luật Công nghệ thông tin năm 2006 làm căn cứ pháp lý hiện hành cho các quy định về Chính phủ số và chuyển đổi số quốc gia thì nhận xét nào sau đây là chính xác?",
      options: [
        "Hoàn toàn chính xác vì Luật Công nghệ thông tin năm 2006 vẫn tiếp tục có hiệu lực song song vô thời hạn",
        "Chưa chính xác vì từ ngày 01/7/2026, Luật Chuyển đổi số số 148/2025/QH15 đã chính thức có hiệu lực và thay thế Luật Công nghệ thông tin năm 2006",
        "Chính xác một phần vì Luật Chuyển đổi số số 148/2025/QH15 chỉ điều chỉnh khu vực doanh nghiệp tư nhân",
        "Chính xác vì Luật Chuyển đổi số số 148/2025/QH15 chỉ có hiệu lực thi hành kể từ ngày 01/01/2028"
      ],
      answer: 1,
      explanation: "Từ ngày 01/7/2026, Luật Chuyển đổi số số 148/2025/QH15 đã có hiệu lực thi hành và chính thức thay thế Luật Công nghệ thông tin năm 2006. Khi trả lời phỏng vấn cuối năm 2026 phải viện dẫn Luật 148/2025/QH15.",
      memoryTip: "Tuyệt đối tránh bẫy luật cũ: Luật CNTT 2006 đã được thay thế bởi Luật CĐS 148/2025 từ 01/7/2026!"
    },

    // ==================== DOC09: Nghị định 224/2026/NĐ-CP ngày 24/6/2026 (20 câu: B2-031 đến B2-050) ====================
    {
      id: "B2-031",
      docId: "DOC09",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Nghị định số 224/2026/NĐ-CP quy định chi tiết một số điều và biện pháp thi hành Luật Chuyển đổi số được ban hành và có hiệu lực vào những ngày nào?",
      options: [
        "Ban hành ngày 01/7/2026 và có hiệu lực từ ngày 15/8/2026",
        "Ban hành ngày 26/6/2026 và có hiệu lực từ ngày 01/7/2026",
        "Ban hành ngày 19/8/2026 và có hiệu lực từ ngày 01/9/2026",
        "Ban hành ngày 24/6/2026 và có hiệu lực từ ngày 01/7/2026"
      ],
      answer: 3,
      explanation: "Nghị định số 224/2026/NĐ-CP được Chính phủ ban hành ngày 24/6/2026 và có hiệu lực thi hành từ ngày 01/7/2026, đồng bộ với thời điểm có hiệu lực của Luật Chuyển đổi số 148/2025/QH15.",
      memoryTip: "NĐ 224 ban hành ngày 24/6/2026 (đuôi '24' trùng ngày '24/6'), hiệu lực ngay 01/7/2026!"
    },
    {
      id: "B2-032",
      docId: "DOC09",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Kết cấu của Nghị định số 224/2026/NĐ-CP gồm bao nhiêu Chương, Mục và Điều?",
      options: [
        "09 Chương, 11 Mục và 92 Điều",
        "08 Chương, 08 Mục và 48 Điều",
        "07 Chương, 10 Mục và 68 Điều",
        "05 Chương, 06 Mục và 46 Điều"
      ],
      answer: 0,
      explanation: "Nghị định số 224/2026/NĐ-CP có kết cấu toàn diện gồm 09 Chương, 11 Mục và 92 Điều, hướng dẫn chi tiết các quy định trọng yếu của Luật Chuyển đổi số.",
      memoryTip: "Nhớ cặp đôi: Luật 148 = 8 Chương 48 Điều; NĐ 224 = 9 Chương 11 Mục 92 Điều."
    },
    {
      id: "B2-033",
      docId: "DOC09",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Nghị định số 224/2026/NĐ-CP, hệ thống kế hoạch chuyển đổi số của bộ, ngành và địa phương được phân chia thành những cấp độ thời gian chính nào?",
      options: [
        "Kế hoạch 10 năm và Kế hoạch theo từng quý",
        "Kế hoạch 5 năm và Kế hoạch hằng năm",
        "Kế hoạch 3 năm và Kế hoạch theo từng tháng",
        "Chỉ lập Kế hoạch hằng năm gắn với dự toán ngân sách"
      ],
      answer: 1,
      explanation: "Nghị định 224/2026/NĐ-CP quy định hệ thống kế hoạch chuyển đổi số bảo đảm tính kế thừa, thống nhất từ trung ương đến địa phương với 2 cấp độ chính là Kế hoạch 5 năm và Kế hoạch hằng năm.",
      memoryTip: "Chiến lược dài hạn → Kế hoạch 5 năm → Kế hoạch hằng năm."
    },
    {
      id: "B2-034",
      docId: "DOC09",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Nghị định số 224/2026/NĐ-CP, các yêu cầu tối thiểu bắt buộc đối với nền tảng số KHÔNG áp dụng bắt buộc cho nhóm nào sau đây?",
      options: [
        "Nền tảng số dùng chung của cơ quan nhà nước và nền tảng số phục vụ lợi ích công",
        "Nền tảng số cung cấp dịch vụ số thiết yếu",
        "Phần mềm tiện ích cá nhân hoạt động ngoại tuyến không kết nối mạng phục vụ riêng cho một cá nhân",
        "Nền tảng số của các tổ chức, doanh nghiệp được cơ quan nhà nước giao cung cấp dịch vụ công"
      ],
      answer: 2,
      explanation: "Nghị định 224/2026/NĐ-CP áp dụng yêu cầu tối thiểu bắt buộc cho 4 nhóm: nền tảng số dùng chung của CQNN, nền tảng số phục vụ lợi ích công, nền tảng số cung cấp dịch vụ số thiết yếu và nền tảng số của tổ chức/DN được giao cung cấp dịch vụ công.",
      memoryTip: "4 nhóm nền tảng số bắt buộc chuẩn tối thiểu: Dùng chung CQNN – Lợi ích công – Dịch vụ thiết yếu – Được giao cung cấp DVC."
    },
    {
      id: "B2-035",
      docId: "DOC09",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Nghị định số 224/2026/NĐ-CP, một trong những tiêu chí quan trọng về chủ thể tham gia để xác định một hệ thống thông tin là 'nền tảng số' là gì?",
      options: [
        "Xác định rõ đơn vị vận hành và có sự tham gia sử dụng của ít nhất 02 bên độc lập",
        "Bắt buộc phải có ít nhất một triệu tài khoản người dùng thường xuyên hằng ngày",
        "Chỉ cần có duy nhất một đơn vị sở hữu và phục vụ nội bộ một phòng ban chức năng",
        "Phải do doanh nghiệp có vốn nhà nước nắm giữ 100% cổ phần trực tiếp vận hành"
      ],
      answer: 0,
      explanation: "Theo Nghị định 224/2026/NĐ-CP, hệ thống thông tin được xác định là nền tảng số khi xác định rõ chủ thể tham gia (đơn vị vận hành và ít nhất 02 bên độc lập sử dụng), phục vụ trung gian giao dịch điện tử, kết nối cung - cầu hoặc cung cấp hạ tầng/sản phẩm dùng chung phát triển ứng dụng.",
      memoryTip: "Tiêu chí nhận diện nền tảng số: 1 đơn vị vận hành + ít nhất 2 bên độc lập tương tác/sử dụng."
    },
    {
      id: "B2-036",
      docId: "DOC09",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Nghị định số 224/2026/NĐ-CP, dịch vụ công trực tuyến chủ động được triển khai thống nhất trên Cổng Dịch vụ công quốc gia và VNeID theo mô hình gồm mấy mức độ?",
      options: [
        "02 mức độ (một phần và toàn trình)",
        "04 mức độ chủ động từ nhắc nhở đến tự động giải quyết",
        "05 mức độ theo thang đánh giá trưởng thành số",
        "03 mức độ (cơ bản, nâng cao và tự động)"
      ],
      answer: 1,
      explanation: "Nghị định 224/2026/NĐ-CP thiết lập mô hình 4 mức độ dịch vụ công trực tuyến chủ động trên Cổng Dịch vụ công quốc gia và VNeID: Mức 1 (Nhắc nhở), Mức 2 (Chuẩn bị sẵn), Mức 3 (Khuyến nghị), Mức 4 (Tự động giải quyết).",
      memoryTip: "4 mức DVC chủ động: 1-Nhắc → 2-Chuẩn bị → 3-Khuyến nghị → 4-Tự động."
    },
    {
      id: "B2-037",
      docId: "DOC09",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo cơ chế hỗ trợ tài chính cho doanh nghiệp tham gia phát triển thử nghiệm công nghệ số mới (sandbox) tại Nghị định số 224/2026/NĐ-CP, khi kết quả thử nghiệm đạt yêu cầu, mức hỗ trợ tối đa từ ngân sách nhà nước là bao nhiêu?",
      options: [
        "Tối đa 15% chi phí thử nghiệm và không quá 05 tỷ đồng cho mỗi nhiệm vụ thử nghiệm",
        "Tối đa 50% chi phí thử nghiệm và không quá 30 tỷ đồng cho mỗi nhiệm vụ thử nghiệm",
        "Tối đa 100% chi phí thử nghiệm và không giới hạn trần kinh phí theo quy mô doanh nghiệp",
        "Tối đa 30% chi phí thử nghiệm/tổng mức đầu tư và không quá 15 tỷ đồng cho mỗi nhiệm vụ thử nghiệm"
      ],
      answer: 3,
      explanation: "Nghị định 224/2026/NĐ-CP quy định doanh nghiệp tham gia thử nghiệm công nghệ số mới khi kết quả thử nghiệm đạt yêu cầu có thể được NSNN hỗ trợ tối đa 30% chi phí thử nghiệm/tổng mức đầu tư và không vượt quá 15 tỷ đồng/doanh nghiệp/nhiệm vụ thử nghiệm.",
      memoryTip: "Con số vàng Sandbox NĐ 224: '30% – 15 tỷ' (chỉ hỗ trợ khi kết quả thử nghiệm đạt yêu cầu)."
    },
    {
      id: "B2-038",
      docId: "DOC09",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Nghị định số 224/2026/NĐ-CP, trong trường hợp cơ quan nhà nước chỉ cung cấp thủ tục hành chính dưới hình thức dịch vụ công trực tuyến một phần (chưa toàn trình), cơ quan đó có trách nhiệm gì?",
      options: [
        "Không cần giải trình vì cung cấp dịch vụ công trực tuyến một phần là quyền tự chọn của đơn vị",
        "Chỉ cần báo cáo nội bộ bằng văn bản gửi Văn phòng Ủy ban nhân dân tỉnh vào cuối năm",
        "Bắt buộc phải công khai lý do cụ thể chưa cung cấp toàn trình trên Cổng Dịch vụ công quốc gia",
        "Tạm dừng tiếp nhận hồ sơ trực tuyến cho đến khi nâng cấp xong lên mức độ toàn trình"
      ],
      answer: 2,
      explanation: "Nghị định 224/2026/NĐ-CP chuẩn hóa và bắt buộc triển khai dịch vụ công trực tuyến toàn trình; nếu chỉ cung cấp một phần, cơ quan nhà nước bắt buộc phải công khai lý do cụ thể trên Cổng Dịch vụ công quốc gia.",
      memoryTip: "Chưa toàn trình? Bắt buộc CÔNG KHAI LÝ DO CỤ THỂ trên Cổng Dịch vụ công quốc gia."
    },
    {
      id: "B2-039",
      docId: "DOC09",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Trong mô hình 4 mức độ dịch vụ công trực tuyến chủ động theo Nghị định số 224/2026/NĐ-CP, nội dung nào phản ánh đúng bản chất của Mức độ 2 (Chuẩn bị sẵn)?",
      options: [
        "Hệ thống chủ động khai thác dữ liệu để chuẩn bị trước hồ sơ, biểu mẫu thông tin; người dân chỉ cần kiểm tra, xác nhận hoặc bổ sung khi cần",
        "Cơ quan nhà nước tự động ban hành quyết định hành chính mà không thông báo cho người dân",
        "Hệ thống chỉ gửi tin nhắn văn bản thông báo lịch tiếp công dân định kỳ của cơ quan",
        "Hệ thống phân tích nhiều kịch bản chính sách và khuyến nghị phương án tối ưu chi phí nhất cho người dân chọn"
      ],
      answer: 0,
      explanation: "Ở Mức độ 2 (Chuẩn bị sẵn), hệ thống tự động điền sẵn hồ sơ/dữ liệu từ nguồn dữ liệu kết nối; người dân chỉ cần kiểm tra, xác nhận hoặc bổ sung. (Mức 1 là Nhắc nhở, Mức 3 là Khuyến nghị, Mức 4 là Tự động giải quyết).",
      memoryTip: "Phân biệt 4 mức: M1 = nhắc lịch; M2 = điền sẵn form chờ xác nhận; M3 = gợi ý phương án tối ưu; M4 = tự giải quyết."
    },
    {
      id: "B2-040",
      docId: "DOC09",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Ở Mức độ 4 (Tự động giải quyết) của dịch vụ công trực tuyến chủ động theo Nghị định số 224/2026/NĐ-CP, quyền nào của người dân vẫn phải được bảo đảm?",
      options: [
        "Quyền buộc cơ quan nhà nước phải cấp thêm bản giấy đóng dấu đỏ dù đã có kết quả điện tử",
        "Quyền từ chối hoặc yêu cầu điều chỉnh đối với việc tự động giải quyết thủ tục phát sinh quyền lợi, nghĩa vụ",
        "Quyền miễn kiểm tra tính hợp pháp của dữ liệu gốc trong mọi trường hợp",
        "Quyền yêu cầu tạm hoãn kết nối giữa Cổng Dịch vụ công quốc gia và ứng dụng VNeID"
      ],
      answer: 1,
      explanation: "Tại Mức độ 4, dù cơ quan nhà nước tự động giải quyết thủ tục dựa trên dữ liệu hợp pháp đã kết nối mà không bắt buộc nộp hồ sơ, hệ thống vẫn phải bảo đảm quyền từ chối hoặc điều chỉnh của người dân.",
      memoryTip: "Tự động giải quyết nhưng vẫn tôn trọng quyền tự quyết: người dân có quyền từ chối hoặc điều chỉnh."
    },
    {
      id: "B2-041",
      docId: "DOC09",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Nghị định số 224/2026/NĐ-CP quy định việc đo lường, đánh giá và xếp hạng kết quả chuyển đổi số hằng năm thông qua Bộ chỉ số chuyển đổi số theo nguyên tắc kỹ thuật nào?",
      options: [
        "Mỗi tỉnh, thành phố tự ban hành bộ chỉ số riêng không cần thống nhất với khung đo lường quốc gia",
        "Chủ yếu dựa trên báo cáo tự chấm điểm bằng văn bản giấy của các cơ quan, địa phương gửi vào cuối năm",
        "Áp dụng bộ chỉ số thống nhất có tính mở, ưu tiên thu thập dữ liệu số tự động bảo đảm minh bạch, kiểm chứng được",
        "Chỉ đánh giá tỷ lệ giải ngân vốn đầu tư công, không đánh giá kết quả đầu ra của dịch vụ công"
      ],
      answer: 2,
      explanation: "Bộ chỉ số chuyển đổi số theo NĐ 224/2026/NĐ-CP được áp dụng thống nhất toàn quốc, có tính mở và ưu tiên khai thác dữ liệu số tự động từ các hệ thống/nền tảng số để bảo đảm khách quan, minh bạch, kiểm chứng được.",
      memoryTip: "Bộ chỉ số CĐS NĐ 224 = Thống nhất toàn quốc + Thu thập dữ liệu TỰ ĐỘNG + Lấy kết quả đầu ra làm thước đo."
    },
    {
      id: "B2-042",
      docId: "DOC09",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Nghị định số 224/2026/NĐ-CP yêu cầu tích hợp yếu tố kiến trúc nào ngay từ khâu phê duyệt chủ trương đầu tư đối với các nền tảng số của cơ quan nhà nước?",
      options: [
        "Yêu cầu kiến trúc mở, dữ liệu mở và khả năng kết nối, chia sẻ liên thông dữ liệu với các cơ sở dữ liệu quốc gia, chuyên ngành",
        "Yêu cầu thiết kế giao diện đồ họa tĩnh phù hợp duy nhất với trình duyệt máy tính để bàn",
        "Yêu cầu xây dựng trung tâm dữ liệu vật lý riêng biệt cho từng phòng chuyên môn của sở, ban, ngành",
        "Yêu cầu sử dụng duy nhất mã nguồn đóng không cho phép tích hợp API với hệ thống bên ngoài"
      ],
      answer: 0,
      explanation: "NĐ 224/2026/NĐ-CP yêu cầu các nền tảng số đáp ứng chuẩn kỹ thuật tối thiểu, tích hợp kiến trúc mở, dữ liệu mở và khả năng kết nối liên thông ngay từ khâu phê duyệt chủ trương đầu tư.",
      memoryTip: "Ngay từ chủ trương đầu tư phải cài sẵn: Kiến trúc mở + Dữ liệu mở + Kết nối liên thông."
    },
    {
      id: "B2-043",
      docId: "DOC09",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Nghị định số 224/2026/NĐ-CP đã đồng bộ hóa thuật ngữ pháp lý từ 'công nghệ thông tin' sang nhóm khái niệm chuyên sâu nào trong quản lý đầu tư, mua sắm và thuê dịch vụ?",
      options: [
        "Thiết bị văn phòng, phần mềm tin học và hạ tầng bưu chính viễn thông",
        "Tài sản cố định vô hình, thiết bị ngoại vi và hạ tầng truyền thanh cơ sở",
        "Công cụ xử lý văn bản, máy chủ cục bộ và mạng nội bộ văn phòng",
        "Trang thiết bị công nghệ số, dịch vụ công nghệ số, hệ thống số và nền tảng số"
      ],
      answer: 3,
      explanation: "NĐ 224/2026/NĐ-CP đồng bộ hóa hệ thống thuật ngữ với Luật Chuyển đổi số 148/2025/QH15, sử dụng thống nhất các khái niệm trang thiết bị công nghệ số, dịch vụ công nghệ số, hệ thống số, nền tảng số (kể cả thuê đám mây công cộng/tư nhân dùng chung).",
      memoryTip: "Đổi từ vựng thời 2026: 'ứng dụng CNTT' → 'trang thiết bị, dịch vụ công nghệ số, hệ thống số, nền tảng số'."
    },
    {
      id: "B2-044",
      docId: "DOC09",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Theo Nghị định số 224/2026/NĐ-CP, đối với việc cung cấp dịch vụ công trực tuyến, cơ quan chủ quản hệ thống thông tin có trách nhiệm gì về minh bạch tiến độ xử lý hồ sơ?",
      options: [
        "Chỉ gửi thông báo kết quả cuối cùng qua đường bưu điện khi hồ sơ đã hoàn tất hoàn toàn",
        "Thông báo trạng thái giải quyết thủ tục hành chính cho người dân, doanh nghiệp theo thời gian thực (real-time) dựa trên dữ liệu",
        "Chỉ cung cấp thông tin tiến độ khi người dân gửi đơn kiến nghị trực tiếp tại cơ quan",
        "Chỉ cập nhật trạng thái xử lý vào ngày làm việc cuối cùng của mỗi tuần"
      ],
      answer: 1,
      explanation: "Chủ quản hệ thống thông tin cung cấp dịch vụ công có trách nhiệm công bố thông tin, duy trì kết nối thông suốt với TTDLQG và thông báo trạng thái giải quyết thủ tục hành chính cho người dân, doanh nghiệp theo thời gian thực dựa trên dữ liệu.",
      memoryTip: "Minh bạch DVC NĐ 224 = Trạng thái xử lý REAL-TIME (thời gian thực) dựa trên dữ liệu."
    },
    {
      id: "B2-045",
      docId: "DOC09",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Cơ chế phát triển thử nghiệm (sandbox) công nghệ số tại Nghị định số 224/2026/NĐ-CP hướng tới giải quyết bài toán thực tiễn nào trong đầu tư công cho chuyển đổi số?",
      options: [
        "Chuyển toàn bộ rủi ro tài chính của doanh nghiệp khởi nghiệp sang ngân sách nhà nước ngay cả khi sản phẩm thử nghiệm thất bại",
        "Bỏ qua toàn bộ quy trình thẩm định dự toán và lựa chọn nhà thầu đối với mọi gói thầu mua sắm máy tính văn phòng thông thường",
        "Thử nghiệm giải pháp công nghệ số chưa sẵn có hoặc chưa có tiền lệ dùng NSNN để giảm rủi ro và tạo cơ hội đặt hàng",
        "Cho phép cơ quan nhà nước tự kinh doanh thương mại các giải pháp công nghệ số do doanh nghiệp tư nhân phát triển"
      ],
      answer: 2,
      explanation: "Cơ chế sandbox tại NĐ 224/2026/NĐ-CP tháo gỡ nút thắt pháp lý cho giải pháp công nghệ mới chưa sẵn có trên thị trường hoặc chưa có tiền lệ dùng NSNN: doanh nghiệp tự chịu trách nhiệm chi phí ban đầu, chỉ khi đạt yêu cầu mới được xem xét hỗ trợ tối đa 30% (không quá 15 tỷ) và có cơ hội đặt hàng.",
      memoryTip: "Sandbox NĐ 224: Giải bài toán 'cái mới chưa có tiền lệ' — Đạt chuẩn mới hỗ trợ ≤30% (≤15 tỷ) + cơ hội đặt hàng."
    },
    {
      id: "B2-046",
      docId: "DOC09",
      moduleId: "HP2",
      level: "van-dung",
      question: "Một doanh nghiệp công nghệ số đăng ký tham gia nhiệm vụ phát triển thử nghiệm nền tảng AI phục vụ quản lý đô thị thông minh theo cơ chế sandbox của Nghị định 224/2026/NĐ-CP với tổng chi phí thử nghiệm được xác định là 40 tỷ đồng và đạt đầy đủ yêu cầu đánh giá. Mức hỗ trợ tối đa từ ngân sách nhà nước mà doanh nghiệp này có thể nhận là bao nhiêu?",
      options: [
        "Tối đa 12 tỷ đồng (bằng 30% của 40 tỷ đồng và không vượt quá trần 15 tỷ đồng)",
        "Tối đa 15 tỷ đồng vì mức trần cố định là 15 tỷ đồng cho mọi nhiệm vụ",
        "Tối đa 20 tỷ đồng (bằng 50% chi phí thử nghiệm của doanh nghiệp)",
        "Không được hỗ trợ vì ngân sách nhà nước không hỗ trợ chi phí thử nghiệm AI"
      ],
      answer: 0,
      explanation: "Theo NĐ 224/2026/NĐ-CP, mức hỗ trợ tối đa không quá 30% chi phí thử nghiệm/tổng mức đầu tư và không quá 15 tỷ đồng/nhiệm vụ. Với 40 tỷ đồng, 30% = 12 tỷ đồng (nhỏ hơn trần 15 tỷ đồng), nên mức hỗ trợ tối đa là 12 tỷ đồng.",
      memoryTip: "Tính toán sandbox: lấy giá trị NHỎ HƠN giữa (30% × chi phí) và 15 tỷ đồng!"
    },
    {
      id: "B2-047",
      docId: "DOC09",
      moduleId: "HP2",
      level: "van-dung",
      question: "Một doanh nghiệp khác tham gia thử nghiệm giải pháp nền tảng dữ liệu lớn theo Nghị định 224/2026/NĐ-CP có tổng chi phí 60 tỷ đồng và kết quả thử nghiệm được công nhận đạt yêu cầu. Mức hỗ trợ tối đa từ ngân sách nhà nước đối với nhiệm vụ này là bao nhiêu?",
      options: [
        "18 tỷ đồng (tính đúng theo tỷ lệ 30% của 60 tỷ đồng)",
        "30 tỷ đồng (bằng một nửa chi phí đầu tư thử nghiệm)",
        "10 tỷ đồng do dự án trên 50 tỷ phải cắt giảm tỷ lệ hỗ trợ xuống 1/6",
        "15 tỷ đồng (vì 30% của 60 tỷ là 18 tỷ đã vượt mức trần 15 tỷ đồng/nhiệm vụ)"
      ],
      answer: 3,
      explanation: "Mặc dù 30% của 60 tỷ đồng là 18 tỷ đồng, nhưng NĐ 224/2026/NĐ-CP quy định đồng thời hai giới hạn: không quá 30% VÀ không vượt quá 15 tỷ đồng/doanh nghiệp/nhiệm vụ. Do đó mức tối đa chỉ là 15 tỷ đồng.",
      memoryTip: "Công thức trần kép: min(30% × tổng chi phí, 15 tỷ đồng)."
    },
    {
      id: "B2-048",
      docId: "DOC09",
      moduleId: "HP2",
      level: "van-dung",
      question: "Khi thiết kế dịch vụ công trực tuyến chủ động cho nhóm thủ tục gia hạn giấy phép khoa học công nghệ tại tỉnh Khánh Hòa theo Nghị định 224/2026/NĐ-CP, hệ thống tự động nhắn tin nhắc nhở trước ngày hết hạn trên VNeID, đồng thời điền sẵn thông tin doanh nghiệp và đề xuất hai phương án nộp hồ sơ tiết kiệm thời gian nhất để người dân chọn. Dịch vụ này đã đạt đến mức độ chủ động nào?",
      options: [
        "Mức độ 1 (Nhắc nhở)",
        "Mức độ 3 (Khuyến nghị)",
        "Mức độ 4 (Tự động giải quyết)",
        "Mức độ 2 (Chuẩn bị sẵn)"
      ],
      answer: 1,
      explanation: "Hệ thống đã thực hiện nhắc nhở (Mức 1), chuẩn bị sẵn hồ sơ (Mức 2) và phân tích đưa ra khuyến nghị phương án giải quyết tối ưu để người dân lựa chọn (Mức 3 – Khuyến nghị), chưa tự động giải quyết không cần nộp hồ sơ (Mức 4).",
      memoryTip: "Thấy từ khóa 'phân tích, đề xuất phương án tối ưu để người dân lựa chọn' → chọn ngay Mức độ 3 (Khuyến nghị)."
    },
    {
      id: "B2-049",
      docId: "DOC09",
      moduleId: "HP2",
      level: "van-dung",
      question: "Một sở chuyên ngành đề nghị chỉ cung cấp thủ tục cấp giấy chứng nhận đủ điều kiện hoạt động kỹ thuật ở mức dịch vụ công trực tuyến một phần vì bắt buộc phải thẩm định hiện trường thiết bị thực tế. Theo Nghị định 224/2026/NĐ-CP, viên chức CNTT tham mưu quy trình xử lý nào sau đây là đúng quy định?",
      options: [
        "Rà soát căn cứ pháp lý về yêu cầu thẩm định hiện trường, lập danh mục và công khai rõ lý do cụ thể chưa thể cung cấp toàn trình trên Cổng Dịch vụ công quốc gia",
        "Từ chối triển khai trực tuyến hoàn toàn và chuyển thủ tục về tiếp nhận hồ sơ giấy 100%",
        "Tự động bỏ bước thẩm định hiện trường để ép thủ tục đạt chỉ tiêu toàn trình trên hệ thống",
        "Vẫn gắn nhãn dịch vụ công trực tuyến toàn trình trên cổng nhưng khi tiếp nhận thì yêu cầu doanh nghiệp bổ sung giấy tờ trực tiếp"
      ],
      answer: 0,
      explanation: "NĐ 224/2026/NĐ-CP quy định nếu thủ tục chưa thể cung cấp toàn trình do lý do khách quan như cần thẩm tra, xác minh hiện trường thì được cung cấp một phần nhưng bắt buộc phải công khai lý do cụ thể trên Cổng Dịch vụ công quốc gia.",
      memoryTip: "Không 'làm đẹp số liệu' giả tạo cũng không bỏ trực tuyến: cung cấp một phần + công khai lý do trên Cổng DVCQG."
    },
    {
      id: "B2-050",
      docId: "DOC09",
      moduleId: "HP2",
      level: "van-dung",
      question: "Một tổ chức sự nghiệp được UBND tỉnh giao vận hành cổng dịch vụ số phục vụ phản ánh hiện trường và tra cứu dịch vụ công ích cho người dân và doanh nghiệp. Khi thẩm định hệ thống này theo Nghị định 224/2026/NĐ-CP, yêu cầu nào là bắt buộc?",
      options: [
        "Không cần áp dụng yêu cầu tối thiểu đối với nền tảng số vì đây là đơn vị sự nghiệp không thu phí",
        "Chỉ cần bảo đảm giao diện thân thiện, việc kết nối với CSDL quốc gia là tùy chọn theo kinh phí",
        "Bắt buộc tuân thủ các yêu cầu tối thiểu về kỹ thuật, kết nối chia sẻ dữ liệu và an toàn thông tin đối với nền tảng số phục vụ lợi ích công/dịch vụ công",
        "Chỉ cần đáp ứng tiêu chuẩn kỹ thuật nội bộ của đơn vị phát triển phần mềm là đủ điều kiện vận hành"
      ],
      answer: 2,
      explanation: "Theo NĐ 224/2026/NĐ-CP, nền tảng số phục vụ lợi ích công và nền tảng số của tổ chức được giao cung cấp dịch vụ công thuộc diện bắt buộc tuân thủ các yêu cầu tối thiểu về tiêu chuẩn kỹ thuật, kết nối chia sẻ dữ liệu và an toàn thông tin.",
      memoryTip: "Hễ dính tới 'dùng chung CQNN / lợi ích công / thiết yếu / DVC' → Bắt buộc chuẩn tối thiểu NĐ 224!"
    },

    // ==================== DOC10: Thông tư 39/2026/TT-BKHCN ngày 01/7/2026 (20 câu: B2-051 đến B2-070) ====================
    {
      id: "B2-051",
      docId: "DOC10",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Thông tư số 39/2026/TT-BKHCN ngày 01/7/2026 của Bộ trưởng Bộ Khoa học và Công nghệ điều chỉnh lĩnh vực trọng tâm nào sau đây?",
      options: [
        "Quy định phát triển thử nghiệm trong chuyển đổi số và quản lý chất lượng sản phẩm công nghệ số",
        "Quy định lập và quản lý chi phí trong hoạt động đầu tư, mua sắm, thuê dịch vụ cho chuyển đổi số sử dụng ngân sách nhà nước",
        "Quy định đánh giá, xếp loại chất lượng viên chức chuyên ngành khoa học và công nghệ",
        "Quy định xử phạt vi phạm hành chính trong hoạt động đầu tư công nghệ thông tin"
      ],
      answer: 1,
      explanation: "Thông tư số 39/2026/TT-BKHCN (ban hành và có hiệu lực ngày 01/7/2026) quy định về lập và quản lý chi phí đầu tư, mua sắm, thuê dịch vụ cho chuyển đổi số sử dụng ngân sách nhà nước.",
      memoryTip: "Mẹo cặp thông tư Sở KH&CN: '39 Tiền – 41 Chất' (TT 39 lo chi phí/tiền; TT 41 lo thử nghiệm & chất lượng)."
    },
    {
      id: "B2-052",
      docId: "DOC10",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Thông tư số 39/2026/TT-BKHCN có hiệu lực thi hành kể từ ngày nào và do cơ quan nào ban hành?",
      options: [
        "Hiệu lực từ ngày 01/8/2026, do Bộ Tài chính ban hành",
        "Hiệu lực từ ngày 24/6/2026, do Bộ Thông tin và Truyền thông ban hành",
        "Hiệu lực từ ngày 15/7/2026, do Chính phủ ban hành",
        "Hiệu lực từ ngày 01/7/2026, do Bộ trưởng Bộ Khoa học và Công nghệ ban hành"
      ],
      answer: 3,
      explanation: "Thông tư số 39/2026/TT-BKHCN do Bộ trưởng Bộ Khoa học và Công nghệ ban hành ngày 01/7/2026 và có hiệu lực thi hành ngay từ ngày 01/7/2026, đồng bộ với Luật Chuyển đổi số và NĐ 224/2026/NĐ-CP.",
      memoryTip: "Nhớ kỹ tên Bộ ban hành: Bộ KH&CN (sau hợp nhất chức năng TT&TT), ký và hiệu lực cùng ngày 01/7/2026."
    },
    {
      id: "B2-053",
      docId: "DOC10",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Phạm vi điều chỉnh của Thông tư số 39/2026/TT-BKHCN bao gồm những nội dung chi phí nào sau đây?",
      options: [
        "Chi thường xuyên CĐS, tổng mức đầu tư/dự toán dự án, dự toán thuê dịch vụ số và chi phí vận hành, bảo trì",
        "Chỉ điều chỉnh chi phí mua sắm máy tính cá nhân và thiết bị văn phòng bằng nguồn vốn chi thường xuyên",
        "Chỉ điều chỉnh tổng mức đầu tư dự án sử dụng vốn ODA và vốn vay ưu đãi nước ngoài",
        "Chỉ điều chỉnh mức lương và phụ cấp chuyên ngành cho viên chức công nghệ thông tin"
      ],
      answer: 0,
      explanation: "Điều 1 Thông tư 39/2026/TT-BKHCN bao quát toàn diện cả 4 mảng: chi thường xuyên CĐS; sơ bộ TMĐT, TMĐT, dự toán dự án đầu tư công; dự toán thuê dịch vụ công nghệ số (sẵn có & không sẵn có); và chi phí quản trị, vận hành, bảo trì sản phẩm sau đầu tư.",
      memoryTip: "TT 39 phủ đủ 4 chặng: Chi thường xuyên – Đầu tư dự án – Thuê dịch vụ – Vận hành & bảo trì."
    },
    {
      id: "B2-054",
      docId: "DOC10",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Thông tư số 39/2026/TT-BKHCN, tổng mức đầu tư và dự toán dự án chuyển đổi số được cấu thành từ các nhóm chi phí cơ bản nào?",
      options: [
        "Chỉ gồm chi phí mua phần cứng và chi phí mua bản quyền phần mềm thương mại",
        "Chi phí nhân công nội bộ cơ quan, chi phí văn phòng phẩm và chi phí tiếp khách hội nghị",
        "Chi phí xây dựng trụ sở, chi phí giải phóng mặt bằng, chi phí thiết bị và chi phí khấu hao",
        "Chi phí trang thiết bị (hoặc thuê dịch vụ công nghệ số), chi phí quản lý dự án, chi phí tư vấn đầu tư, chi phí khác và chi phí dự phòng"
      ],
      answer: 3,
      explanation: "Theo Thông tư 39/2026/TT-BKHCN, tổng mức đầu tư và dự toán dự án chuyển đổi số gồm 5 khoản mục chính: chi phí trang thiết bị (hoặc thuê dịch vụ công nghệ số), chi phí quản lý dự án, chi phí tư vấn đầu tư, chi phí khác và chi phí dự phòng.",
      memoryTip: "5 nhóm chi phí dự án CĐS: Thiết bị/Thuê DV – QLDA – Tư vấn – Chi phí khác – Dự phòng."
    },
    {
      id: "B2-055",
      docId: "DOC10",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Thông tư số 39/2026/TT-BKHCN, hệ số chi phí dự phòng tối đa trong tổng mức đầu tư và trong dự toán dự án lần lượt là bao nhiêu (tùy trường hợp quy định)?",
      options: [
        "Tối đa 15% trong tổng mức đầu tư và tối đa 10% trong dự toán",
        "Tối đa 10% trong tổng mức đầu tư và tối đa 7% trong dự toán",
        "Tối đa 5% trong tổng mức đầu tư và tối đa 3% trong dự toán",
        "Tối đa 20% trong tổng mức đầu tư và tối đa 10% trong dự toán"
      ],
      answer: 1,
      explanation: "Thông tư 39/2026/TT-BKHCN quy định hệ số chi phí dự phòng tối đa 10% trong tổng mức đầu tư và tối đa 7% trong dự toán (tùy từng trường hợp lập báo cáo theo quy định).",
      memoryTip: "Cặp số dự phòng TT 39: TMĐT tối đa 10% – Dự toán tối đa 7%."
    },
    {
      id: "B2-056",
      docId: "DOC10",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Khi áp dụng phương pháp sử dụng báo giá để xác định chi phí theo Phụ lục hướng dẫn kèm theo Thông tư số 39/2026/TT-BKHCN, số lượng báo giá tối thiểu được quy định là bao nhiêu?",
      options: [
        "Căn cứ tối thiểu từ 01 báo giá của tổ chức, cá nhân cung cấp và khuyến khích thu thập nhiều hơn 01 báo giá để bảo đảm khách quan",
        "Bắt buộc tối thiểu 05 báo giá có xác nhận công chứng của tổ chức thẩm định giá",
        "Không được sử dụng báo giá của nhà cung cấp mà chỉ được dùng đơn giá cố định của Nhà nước",
        "Bắt buộc tối thiểu 03 báo giá của ba đơn vị khác nhau trong mọi trường hợp"
      ],
      answer: 0,
      explanation: "Thông tư 39/2026/TT-BKHCN cho phép xác định chi phí căn cứ tối thiểu từ 01 báo giá của tổ chức, cá nhân cung cấp, đồng thời khuyến khích thu thập báo giá của nhiều hơn 01 tổ chức, cá nhân để tăng tính khách quan.",
      memoryTip: "Báo giá TT 39: Tối thiểu 01 báo giá (khuyến khích > 01 báo giá) — linh hoạt, gỡ vướng thực tiễn!"
    },
    {
      id: "B2-057",
      docId: "DOC10",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Thông tư số 39/2026/TT-BKHCN, các khoản chi như chi phí kiểm thử phần mềm nội bộ, chi phí tạo lập cơ sở dữ liệu, chi phí đào tạo hướng dẫn sử dụng thường được xếp vào nhóm chi phí nào trong cơ cấu tổng mức đầu tư/dự toán?",
      options: [
        "Chi phí quản lý dự án",
        "Chi phí dự phòng",
        "Chi phí khác",
        "Chi phí bảo trì hằng năm sau khi kết thúc bảo hành"
      ],
      answer: 2,
      explanation: "Trong cơ cấu chi phí dự án theo Thông tư 39/2026/TT-BKHCN, chi phí kiểm thử, tạo lập cơ sở dữ liệu, đào tạo hướng dẫn sử dụng và chuyển giao công nghệ thuộc nhóm 'Chi phí khác'.",
      memoryTip: "Kiểm thử + Tạo lập CSDL + Đào tạo HDSD = Nhóm 'Chi phí khác' (không nằm trong QLDA hay Dự phòng)."
    },
    {
      id: "B2-058",
      docId: "DOC10",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Các công việc lập báo cáo nghiên cứu tiền khả thi, báo cáo đề xuất chủ trương đầu tư, báo cáo nghiên cứu khả thi, khảo sát, thiết kế chi tiết và tư vấn giám sát thuộc nhóm chi phí nào theo Thông tư số 39/2026/TT-BKHCN?",
      options: [
        "Chi phí quản lý dự án",
        "Chi phí tư vấn đầu tư",
        "Chi phí trang thiết bị công nghệ số",
        "Chi phí quản trị, vận hành hệ thống"
      ],
      answer: 1,
      explanation: "Các công việc lập báo cáo đề xuất chủ trương/nghiên cứu tiền khả thi/nghiên cứu khả thi, khảo sát, lập thiết kế chi tiết, tư vấn giám sát triển khai thuộc nhóm 'Chi phí tư vấn đầu tư'.",
      memoryTip: "Khảo sát – Lập báo cáo – Thiết kế chi tiết – Giám sát = Chi phí TƯ VẤN ĐẦU TƯ."
    },
    {
      id: "B2-059",
      docId: "DOC10",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Theo Thông tư số 39/2026/TT-BKHCN, nguyên tắc khống chế trần đối với 'Chi phí quản lý dự án' khi chủ đầu tư vừa tự thực hiện một phần vừa thuê tư vấn quản lý dự án là gì?",
      options: [
        "Phần thuê tư vấn quản lý dự án được cộng bổ sung ngoài tổng mức đầu tư đã duyệt",
        "Mỗi bên (chủ đầu tư và đơn vị tư vấn) được hưởng riêng một hạn mức chi phí quản lý dự án độc lập",
        "Chủ đầu tư bắt buộc phải tự thực hiện 100%, không được phép thuê tư vấn quản lý dự án",
        "Tổng phần tự thực hiện và phần thuê tư vấn QLDA không được vượt mức chi phí QLDA đã duyệt trong tổng mức đầu tư"
      ],
      answer: 3,
      explanation: "Thông tư 39/2026/TT-BKHCN quy định rõ tổng chi phí quản lý dự án (bao gồm phần chủ đầu tư tự làm và phần thuê tư vấn quản lý dự án nếu có) không được vượt quá mức chi phí quản lý dự án đã phê duyệt trong tổng mức đầu tư.",
      memoryTip: "Tự làm + Thuê tư vấn QLDA ≤ Chi phí QLDA đã phê duyệt trong TMĐT (tuyệt đối không đội trần)."
    },
    {
      id: "B2-060",
      docId: "DOC10",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Vì sao Thông tư số 39/2026/TT-BKHCN cho phép áp dụng linh hoạt nhiều căn cứ xác định chi phí như định mức kinh tế - kỹ thuật, suất chi phí, dữ liệu thị trường, kết quả trúng thầu tương tự, thẩm định giá và báo giá?",
      options: [
        "Do công nghệ số biến đổi nhanh, đa dạng quy mô kỹ thuật nên cần công cụ định giá sát thị trường và chống thất thoát",
        "Để thay thế hoàn toàn quy trình đấu thầu công khai bằng chỉ định thầu rút gọn",
        "Vì mọi sản phẩm công nghệ số đều có giá niêm yết cố định giống nhau trên toàn quốc",
        "Vì cơ quan nhà nước không có trách nhiệm kiểm soát giá cả khi mua sắm bằng ngân sách"
      ],
      answer: 0,
      explanation: "Đặc thù của lĩnh vực chuyển đổi số là công nghệ thay đổi rất nhanh (AI, SaaS, nền tảng số), nhiều hạng mục chưa kịp có định mức cứng; do đó TT 39/2026 chuẩn hóa đa dạng căn cứ linh hoạt giúp lập dự toán sát thực tế, nhanh và chặt chẽ.",
      memoryTip: "Công nghệ đổi nhanh → Phương pháp tính chi phí phải đa dạng & bám sát dữ liệu thị trường."
    },
    {
      id: "B2-061",
      docId: "DOC10",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Khi xác định dự toán xây dựng 'phần mềm nội bộ' theo Thông tư số 39/2026/TT-BKHCN, cách thức bóc tách chi phí nhân công được thực hiện như thế nào?",
      options: [
        "Tính khoán gọn bằng tỷ lệ cố định trên tổng giá trị phần cứng máy chủ của dự án",
        "Bóc tách chi tiết theo từng công đoạn phát triển gắn với số ngày công hoặc tháng công và đơn giá nhân sự cụ thể",
        "Chỉ tính chi phí tiền điện và khấu hao máy tính của nhóm lập trình viên mà không tính công lao động",
        "Áp dụng duy nhất một mức lương cơ sở hành chính chung cho mọi vị trí kiến trúc sư giải pháp và lập trình viên"
      ],
      answer: 1,
      explanation: "Đối với phần mềm nội bộ, dự toán có thể áp dụng các phương pháp so sánh, chuyên gia, tính chi phí, báo giá thị trường hoặc kết hợp; chi phí nhân công được bóc tách theo công đoạn dựa trên man-day (ngày công) hoặc man-month (tháng công) và đơn giá nhân sự.",
      memoryTip: "Phần mềm nội bộ = Bóc tách theo công đoạn × (man-day / man-month × đơn giá nhân sự)."
    },
    {
      id: "B2-062",
      docId: "DOC10",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Nội dung nào sau đây phản ánh đúng sự khác biệt giữa 'thuê dịch vụ công nghệ số sẵn có trên thị trường' và 'thuê dịch vụ công nghệ số không sẵn có trên thị trường' trong phạm vi điều chỉnh của Thông tư số 39/2026/TT-BKHCN?",
      options: [
        "Dịch vụ sẵn có không được sử dụng ngân sách nhà nước, còn dịch vụ không sẵn có được dùng ngân sách",
        "Dịch vụ không sẵn có không cần lập dự toán thuê dịch vụ trước khi ký hợp đồng",
        "Dịch vụ sẵn có được chuẩn hóa đại trà trên thị trường, còn dịch vụ không sẵn có phải xây dựng tùy biến theo yêu cầu riêng",
        "Dịch vụ sẵn có luôn có giá cao hơn và thời gian triển khai lâu hơn dịch vụ không sẵn có"
      ],
      answer: 2,
      explanation: "Dịch vụ công nghệ số sẵn có (như hạ tầng Cloud, SaaS tiêu chuẩn) có thể tham chiếu giá niêm yết/thị trường ngay; dịch vụ không sẵn có đòi hỏi nhà cung cấp đầu tư hình thành hệ thống theo yêu cầu riêng của cơ quan nên dự toán phải tính đủ các cấu phần hình thành và vận hành dịch vụ.",
      memoryTip: "Sẵn có = 'đồ may sẵn' (Cloud/SaaS chuẩn); Không sẵn có = 'may đo riêng' rồi cơ quan thuê sử dụng."
    },
    {
      id: "B2-063",
      docId: "DOC10",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Trong các nội dung chi thường xuyên và đầu tư trọng điểm được cập nhật theo Thông tư số 39/2026/TT-BKHCN, điểm mở rộng công nghệ nổi bật phù hợp kỷ nguyên chuyển đổi số mới là gì?",
      options: [
        "Chỉ cho phép chi mua sắm máy chủ vật lý đặt tại chỗ, cấm chi thuê hạ tầng điện toán đám mây",
        "Loại bỏ khoản chi tạo lập và chuẩn hóa cơ sở dữ liệu khỏi danh mục chi chuyển đổi số",
        "Chỉ cho phép chi cho hoạt động sửa chữa thiết bị phần cứng hỏng hóc đột xuất",
        "Bao quát các khoản chi hệ thống số, nền tảng số, hệ thống AI, cơ sở dữ liệu và thuê dịch vụ phần mềm, chuyên gia"
      ],
      answer: 3,
      explanation: "Thông tư 39/2026/TT-BKHCN tạo hành lang pháp lý đồng bộ cho các nội dung chi mới của chuyển đổi số như hệ thống số, nền tảng số, hệ thống AI, CSDL, thuê hạ tầng/SaaS, thuê chuyên gia, xử lý dữ liệu và đào tạo nhân lực đi kèm.",
      memoryTip: "TT 39 cập nhật đầy đủ 'vũ khí công nghệ mới': Nền tảng số, hệ thống AI, SaaS, xử lý dữ liệu, thuê chuyên gia."
    },
    {
      id: "B2-064",
      docId: "DOC10",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Theo Thông tư số 39/2026/TT-BKHCN, vai trò của việc lập 'dự toán chi phí quản trị, vận hành, bảo trì sản phẩm của dự án' là gì?",
      options: [
        "Chỉ mang tính chất tham khảo nội bộ, không dùng để bố trí nguồn kinh phí sau đầu tư",
        "Tạo cơ sở dự trù kinh phí duy trì hoạt động ổn định, liên tục và bảo dưỡng hệ thống, phần mềm sau khi bàn giao",
        "Chỉ áp dụng trong thời gian nhà thầu đang thực hiện nghĩa vụ bảo hành miễn phí",
        "Là khoản chi trùng lặp với chi phí đầu tư ban đầu nên bị loại bỏ khi quyết toán dự án"
      ],
      answer: 1,
      explanation: "Một điểm yếu phổ biến của dự án CNTT trước đây là 'đầu tư xong không có tiền vận hành, bảo trì'. TT 39/2026 quy định rõ nội dung công việc và cách lập dự toán quản trị, vận hành, bảo trì để hệ thống sống bền vững sau đầu tư.",
      memoryTip: "Đầu tư chỉ là điểm khởi đầu; dự toán 'quản trị – vận hành – bảo trì' giúp hệ thống sống bền sau bàn giao."
    },
    {
      id: "B2-065",
      docId: "DOC10",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Khi chủ đầu tư đưa từng khoản mục chi phí theo báo giá vào tổng mức đầu tư, dự toán và hợp đồng theo Thông tư số 39/2026/TT-BKHCN, chủ thể nào chịu trách nhiệm xem xét, quyết định bảo đảm tính lô-gíc và phù hợp pháp luật?",
      options: [
        "Đơn vị thi công lắp đặt hạ tầng mạng cục bộ tại trụ sở",
        "Nhà cung cấp gửi báo giá thấp nhất trên thị trường",
        "Chủ đầu tư hoặc đơn vị chủ trì thuê dịch vụ công nghệ số",
        "Cơ quan thanh tra chuyên ngành trước khi dự án được lập chủ trương"
      ],
      answer: 2,
      explanation: "Thông tư 39/2026/TT-BKHCN xác định rõ chủ đầu tư (hoặc đơn vị chủ trì thuê dịch vụ) xem xét, quyết định việc đưa cụ thể từng khoản mục chi phí theo báo giá vào tổng mức đầu tư, dự toán, hợp đồng bảo đảm tính lô-gíc và đúng quy định pháp luật.",
      memoryTip: "Chủ đầu tư / đơn vị chủ trì thuê dịch vụ là chủ thể chịu trách nhiệm xem xét tính hợp lý của khoản mục báo giá."
    },
    {
      id: "B2-066",
      docId: "DOC10",
      moduleId: "HP2",
      level: "van-dung",
      question: "Một dự án đầu tư nâng cấp hệ thống thông tin dùng chung cấp tỉnh có tổng chi phí trang thiết bị, quản lý dự án, tư vấn và chi phí khác trước dự phòng là 20 tỷ đồng. Khi lập tổng mức đầu tư theo Thông tư số 39/2026/TT-BKHCN, chi phí dự phòng tối đa được phép tính vào tổng mức đầu tư là bao nhiêu?",
      options: [
        "Tối đa 1,4 tỷ đồng (tương ứng 7%)",
        "Tối đa 3,0 tỷ đồng (tương ứng 15%)",
        "Tối đa 2,0 tỷ đồng (tương ứng 10%)",
        "Tối đa 1,0 tỷ đồng (tương ứng 5%)"
      ],
      answer: 2,
      explanation: "Thông tư 39/2026/TT-BKHCN quy định hệ số chi phí dự phòng tối đa là 10% trong tổng mức đầu tư (và tối đa 7% trong dự toán). Do đó với 20 tỷ đồng trước dự phòng, chi phí dự phòng tối đa trong tổng mức đầu tư là 2,0 tỷ đồng.",
      memoryTip: "Đọc kỹ câu hỏi là 'Tổng mức đầu tư' (≤10%) hay 'Dự toán' (≤7%) để tính không nhầm!"
    },
    {
      id: "B2-067",
      docId: "DOC10",
      moduleId: "HP2",
      level: "van-dung",
      question: "Cơ quan chuyên môn cần mua sắm một giải pháp phân tích dữ liệu đặc thù trên thị trường chỉ có duy nhất một nhà sản xuất ủy quyền phân phối gửi báo giá sau khi đã đăng tải yêu cầu báo giá công khai. Vận dụng Thông tư số 39/2026/TT-BKHCN, tổ lập dự toán xử lý thế nào là phù hợp?",
      options: [
        "Căn cứ tối thiểu 01 báo giá hợp lệ kết hợp đối chiếu tính lô-gíc hoặc thẩm định giá nếu cần để lập dự toán",
        "Bắt buộc hủy nhiệm vụ chuyển đổi số vì thiếu đủ 03 báo giá trở lên",
        "Tự ý tạo thêm 02 báo giá giả định khác của các công ty không cung cấp dịch vụ để hợp thức hóa hồ sơ",
        "Chuyển sang áp dụng đơn giá mua sắm bàn ghế văn phòng thay thế cho giải pháp phần mềm"
      ],
      answer: 0,
      explanation: "Phụ lục hướng dẫn Thông tư 39/2026/TT-BKHCN cho phép xác định chi phí căn cứ tối thiểu từ 01 báo giá của tổ chức/cá nhân cung cấp (khuyến khích thu thập nhiều hơn 01 báo giá), kết hợp các căn cứ hợp pháp khác như kết quả lựa chọn nhà thầu tương tự hoặc thẩm định giá.",
      memoryTip: "Đặc thù công nghệ hiếm nhà cung cấp: tối thiểu 01 báo giá là hợp lệ (TT 39), tuyệt đối không làm báo giá khống!"
    },
    {
      id: "B2-068",
      docId: "DOC10",
      moduleId: "HP2",
      level: "van-dung",
      question: "Trong quá trình triển khai một dự án chuyển đổi số cấp tỉnh có chi phí quản lý dự án được phê duyệt trong tổng mức đầu tư là 450 triệu đồng, chủ đầu tư tự thực hiện một số công việc quản lý dự án hết 180 triệu đồng và dự kiến thuê tư vấn quản lý dự án phần còn lại với giá 320 triệu đồng. Nhận định nào sau đây đúng theo Thông tư số 39/2026/TT-BKHCN?",
      options: [
        "Hoàn toàn hợp lệ vì phần thuê tư vấn quản lý dự án được hạch toán độc lập ngoài định mức phê duyệt",
        "Hợp lệ nếu chủ đầu tư tự ý điều chuyển toàn bộ chi phí kiểm thử phần mềm sang bù vào chi phí quản lý dự án",
        "Hợp lệ miễn là tổng mức đầu tư toàn dự án chưa bị vượt trần sau khi cắt giảm cấu hình máy chủ",
        "Không đúng quy định vì tổng chi phí quản lý dự án (180 + 320 = 500 triệu đồng) đã vượt mức 450 triệu đồng được phê duyệt trong tổng mức đầu tư"
      ],
      answer: 3,
      explanation: "Theo Thông tư 39/2026/TT-BKHCN, tổng chi phí quản lý dự án bao gồm cả phần chủ đầu tư tự thực hiện và phần thuê tư vấn quản lý dự án không được vượt quá mức chi phí quản lý dự án đã được phê duyệt trong tổng mức đầu tư.",
      memoryTip: "Cộng cả 2 phần (tự làm + thuê tư vấn QLDA): 180 + 320 = 500 > 450 → Vượt trần là sai quy định!"
    },
    {
      id: "B2-069",
      docId: "DOC10",
      moduleId: "HP2",
      level: "van-dung",
      question: "Khi thẩm định hồ sơ dự toán xây dựng một phần mềm nội bộ phục vụ quản lý nhiệm vụ khoa học công nghệ tại Sở KH&CN theo Thông tư số 39/2026/TT-BKHCN, cán bộ thẩm định phát hiện hồ sơ chỉ ghi một con số trọn gói mà không thuyết minh căn cứ tính toán. Yêu cầu bổ sung nào sau đây là chuẩn xác nhất?",
      options: [
        "Chỉ cần bổ sung ảnh chụp giao diện dự kiến của phần mềm là đủ căn cứ duyệt dự toán",
        "Thuyết minh rõ phương pháp xác định dự toán và bóc tách chi phí nhân công theo công đoạn gắn với ngày công, đơn giá",
        "Yêu cầu đổi tên hạng mục phần mềm nội bộ thành chi phí mua sắm văn phòng phẩm để dễ thanh toán",
        "Cắt bỏ toàn bộ chi phí kiểm thử và đào tạo hướng dẫn sử dụng ra khỏi dự toán để giảm tổng kinh phí"
      ],
      answer: 1,
      explanation: "Theo Thông tư 39/2026/TT-BKHCN, dự toán phần mềm nội bộ phải nêu rõ phương pháp tính chi phí hợp pháp và bóc tách chi tiết nhân công theo từng công đoạn (phân tích, thiết kế, lập trình, kiểm thử, cài đặt...) theo man-day/man-month và đơn giá, đồng thời tính đủ chi phí kiểm thử, đào tạo.",
      memoryTip: "Thẩm định phần mềm nội bộ: không duyệt 'con số vo', bắt buộc rõ phương pháp + bóc tách man-day/man-month theo công đoạn."
    },
    {
      id: "B2-070",
      docId: "DOC10",
      moduleId: "HP2",
      level: "van-dung",
      question: "Một đơn vị sự nghiệp công lập cần nhanh chóng sử dụng phần mềm hội nghị truyền hình và lưu trữ đám mây tiêu chuẩn trong 24 tháng với kinh phí chi thường xuyên hạn chế, chưa cần sở hữu tài sản phần cứng riêng. Căn cứ Thông tư số 39/2026/TT-BKHCN, hình thức tổ chức nào vừa tiết kiệm vừa đúng định hướng?",
      options: [
        "Đầu tư xây mới một trung tâm dữ liệu vật lý riêng biệt đặt tại trụ sở đơn vị để tự cài đặt phần mềm",
        "Tự thuê nhân sự lập trình viết mới hoàn toàn phần mềm hội nghị truyền hình nội bộ từ đầu",
        "Lập dự toán thuê dịch vụ công nghệ số sẵn có trên thị trường (hạ tầng đám mây, SaaS) theo quy định của Thông tư 39/2026/TT-BKHCN",
        "Mua máy chủ cấu hình cao để lưu trữ cục bộ nhưng không bố trí kinh phí quản trị, bảo trì"
      ],
      answer: 2,
      explanation: "Đối với nhu cầu tiêu chuẩn đã có sẵn trên thị trường như hội nghị truyền hình, lưu trữ đám mây, việc lập dự toán thuê dịch vụ công nghệ số sẵn có (SaaS/Cloud) theo Thông tư 39/2026/TT-BKHCN giúp triển khai nhanh, tối ưu chi phí NSNN và tránh đầu tư dàn trải.",
      memoryTip: "Nhu cầu chuẩn + sẵn có trên thị trường + muốn nhanh gọn → Ưu tiên THUÊ DỊCH VỤ công nghệ số sẵn có!"
    },

    // ==================== DOC11: Thông tư 41/2026/TT-BKHCN ngày 01/7/2026 (20 câu: B2-071 đến B2-090) ====================
    {
      id: "B2-071",
      docId: "DOC11",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Thông tư số 41/2026/TT-BKHCN ngày 01/7/2026 của Bộ trưởng Bộ Khoa học và Công nghệ tập trung điều chỉnh hai trụ cột nội dung nào sau đây?",
      options: [
        "Lập tổng mức đầu tư dự án và thanh quyết toán vốn đầu tư công trong chuyển đổi số",
        "Quản lý hồ sơ điện tử viên chức và xếp loại chất lượng đơn vị sự nghiệp công lập",
        "Xử phạt vi phạm hành chính trong lĩnh vực dữ liệu và bảo vệ hệ thống thông tin theo cấp độ",
        "Phát triển thử nghiệm trong chuyển đổi số và quản lý chất lượng đầu tư, mua sắm, thuê dịch vụ CĐS dùng NSNN"
      ],
      answer: 3,
      explanation: "Thông tư 41/2026/TT-BKHCN (ban hành và hiệu lực ngày 01/7/2026) quy định chi tiết về hai trụ cột: (1) phát triển thử nghiệm trong chuyển đổi số và (2) quản lý chất lượng hoạt động đầu tư, mua sắm, thuê dịch vụ cho chuyển đổi số sử dụng NSNN.",
      memoryTip: "TT 41 = CHẤT: 2 trụ cột là (1) Phát triển thử nghiệm + (2) Quản lý chất lượng đầu tư/mua sắm/thuê dịch vụ CĐS."
    },
    {
      id: "B2-072",
      docId: "DOC11",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Thông tư số 41/2026/TT-BKHCN, yêu cầu bắt buộc về phạm vi đơn vị thụ hưởng khi tổ chức vận hành thử các dịch vụ công nghệ số, phần mềm thương mại, phần mềm phổ biến trước khi đưa vào sử dụng chính thức là gì?",
      options: [
        "Bắt buộc phải vận hành thử đồng thời tại 100% xã, phường, đặc khu trên toàn tỉnh",
        "Bắt buộc phải qua quá trình vận hành thử nghiệm tại ít nhất một đơn vị thụ hưởng",
        "Chỉ cần nhà thầu tự chạy mô phỏng trên máy tính cá nhân tại văn phòng công ty",
        "Không cần vận hành thử nếu phần mềm đã được bán thương mại ở nước ngoài"
      ],
      answer: 1,
      explanation: "Thông tư 41/2026/TT-BKHCN quy định các dịch vụ công nghệ số, phần mềm thương mại, phần mềm phổ biến trước khi chính thức đưa vào sử dụng bắt buộc phải qua quá trình vận hành thử nghiệm tại ít nhất một đơn vị thụ hưởng.",
      memoryTip: "Con số vàng TT 41: Vận hành thử tại ÍT NHẤT 01 ĐƠN VỊ THỤ HƯỞNG trước khi nghiệm thu chính thức!"
    },
    {
      id: "B2-073",
      docId: "DOC11",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Trong hệ thống Phụ lục kèm theo Thông tư số 41/2026/TT-BKHCN, Phụ lục nào quy định các mẫu biểu của hoạt động phát triển thử nghiệm (Mẫu văn bản đề nghị và Quyết định công nhận kết quả thử nghiệm)?",
      options: [
        "Phụ lục I",
        "Phụ lục III",
        "Phụ lục V",
        "Phụ lục VII"
      ],
      answer: 0,
      explanation: "Phụ lục I kèm theo Thông tư 41/2026/TT-BKHCN quy định các mẫu biểu của hoạt động phát triển thử nghiệm, gồm mẫu văn bản đề nghị và quyết định công nhận kết quả thử nghiệm.",
      memoryTip: "Trình tự Phụ lục TT 41: I (Thử nghiệm) → II (Triển khai/Nghiệm thu) → III (Kiểm thử PM nội bộ) → IV & VII (Vận hành thử) → V (Hồ sơ hoàn thành) → VI (Tiêu chí chất lượng dịch vụ)."
    },
    {
      id: "B2-074",
      docId: "DOC11",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Trong Thông tư số 41/2026/TT-BKHCN, nội dung về 'Kiểm thử phần mềm nội bộ' được hướng dẫn cụ thể tại Phụ lục nào?",
      options: [
        "Phụ lục I",
        "Phụ lục II",
        "Phụ lục III",
        "Phụ lục VI"
      ],
      answer: 2,
      explanation: "Phụ lục III của Thông tư 41/2026/TT-BKHCN quy định chi tiết công tác kiểm thử phần mềm nội bộ, bao gồm yêu cầu về kiểm thử độc lập trước khi vận hành thử và nghiệm thu bàn giao lần cuối.",
      memoryTip: "Phụ lục III (3 gạch đứng) = Kiểm thử 3 bên thống nhất (đơn vị kiểm thử – chủ đầu tư – nhà thầu) cho phần mềm nội bộ."
    },
    {
      id: "B2-075",
      docId: "DOC11",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Thông tư số 41/2026/TT-BKHCN, Phụ lục II cung cấp hệ thống biểu mẫu phục vụ nhóm công tác nào sau đây?",
      options: [
        "Xác định đơn giá ngày công lập trình và hệ số dự phòng tổng mức đầu tư",
        "Triển khai, giám sát triển khai, nghiệm thu kỹ thuật và bàn giao sản phẩm dự án chuyển đổi số",
        "Phân loại dữ liệu cốt lõi, dữ liệu quan trọng và đánh giá tác động chuyển dữ liệu xuyên biên giới",
        "Xử phạt vi phạm hành chính và lập biên bản điện tử trong lĩnh vực dữ liệu"
      ],
      answer: 1,
      explanation: "Phụ lục II kèm theo Thông tư 41/2026/TT-BKHCN cung cấp các biểu mẫu chuẩn cho triển khai, giám sát triển khai, nghiệm thu và bàn giao sản phẩm dự án, trong đó có Nhật ký triển khai, Biên bản nghiệm thu kỹ thuật và Biên bản nghiệm thu bàn giao.",
      memoryTip: "Phụ lục II = Nhật ký triển khai + Biên bản nghiệm thu kỹ thuật + Biên bản nghiệm thu bàn giao."
    },
    {
      id: "B2-076",
      docId: "DOC11",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Thông tư số 41/2026/TT-BKHCN, danh mục các loại tài liệu pháp lý, thiết kế, nhật ký, kiểm thử và biên bản nghiệm thu tạo thành 'Danh mục hồ sơ hoàn thành dự án' được quy định tại Phụ lục nào?",
      options: [
        "Phụ lục I",
        "Phụ lục III",
        "Phụ lục IV",
        "Phụ lục V"
      ],
      answer: 3,
      explanation: "Phụ lục V của Thông tư 41/2026/TT-BKHCN quy định chi tiết Danh mục hồ sơ hoàn thành dự án/gói thầu chuyển đổi số để chủ đầu tư và nhà thầu lập, lưu trữ phục vụ bàn giao và quyết toán.",
      memoryTip: "Phụ lục V (chữ V = Victory/Hoàn thành) = Danh mục hồ sơ hoàn thành dự án."
    },
    {
      id: "B2-077",
      docId: "DOC11",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Theo Thông tư số 41/2026/TT-BKHCN, chủ thể nào có trách nhiệm xác định thời gian vận hành thử sản phẩm, dịch vụ công nghệ số?",
      options: [
        "Sở Tài chính địa phương quyết định ấn định một thời hạn cố định cho mọi loại hệ thống",
        "Đơn vị cung cấp đường truyền viễn thông công cộng tại địa bàn",
        "Chủ đầu tư hoặc đơn vị chủ trì thuê dịch vụ xác định, bảo đảm phù hợp với tiến độ thực hiện hợp đồng của nhà thầu, nhà cung cấp dịch vụ",
        "Nhà thầu tự ý quyết định rút ngắn thời gian vận hành thử xuống còn một ngày để sớm thanh lý hợp đồng"
      ],
      answer: 2,
      explanation: "Thông tư 41/2026/TT-BKHCN quy định thời gian vận hành thử do chủ đầu tư hoặc đơn vị chủ trì thuê dịch vụ xác định, bảo đảm phù hợp với tiến độ thực hiện hợp đồng của nhà thầu/nhà cung cấp dịch vụ.",
      memoryTip: "Thời gian vận hành thử = Chủ đầu tư / Chủ trì thuê dịch vụ xác định (gắn với tiến độ hợp đồng)."
    },
    {
      id: "B2-078",
      docId: "DOC11",
      moduleId: "HP2",
      level: "nhan-biet",
      question: "Phụ lục VI của Thông tư số 41/2026/TT-BKHCN quy định nội dung trọng tâm nào sau đây?",
      options: [
        "Các tiêu chí xác định yêu cầu về chất lượng của dịch vụ công nghệ số",
        "Danh mục các hành vi bị nghiêm cấm trong hoạt động chuyển đổi số",
        "Phương pháp tính chỉ số chuyển đổi số hằng năm của Ủy ban nhân dân cấp tỉnh",
        "Biểu mẫu kê khai tài sản cố định khi mua sắm phần cứng máy chủ"
      ],
      answer: 0,
      explanation: "Phụ lục VI của Thông tư 41/2026/TT-BKHCN quy định hệ thống các tiêu chí xác định yêu cầu về chất lượng của dịch vụ công nghệ số sử dụng vốn ngân sách nhà nước.",
      memoryTip: "Phụ lục VI = Tiêu chí chất lượng DỊCH VỤ công nghệ số (rất quan trọng khi cơ quan đi thuê dịch vụ)."
    },
    {
      id: "B2-079",
      docId: "DOC11",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Theo Thông tư số 41/2026/TT-BKHCN, quá trình vận hành thử hệ thống chuyển đổi số, phần mềm và dịch vụ công nghệ số nhằm kiểm tra, đánh giá những tiêu chí cốt lõi nào?",
      options: [
        "Chức năng nghiệp vụ, tính ổn định, khả năng tích hợp liên thông, an ninh mạng và độ sẵn sàng hệ thống",
        "Chỉ kiểm tra mẫu mã bên ngoài của thiết bị phần cứng và hóa đơn giá trị gia tăng của nhà thầu",
        "Chỉ đánh giá tốc độ thiết kế giao diện đồ họa mà không kiểm tra tải thực tế và an ninh mạng",
        "Chỉ đối chiếu số lượng dòng mã nguồn lập trình so với tài liệu thiết kế sơ bộ"
      ],
      answer: 0,
      explanation: "Theo Thông tư 41/2026/TT-BKHCN, vận hành thử nhằm đánh giá toàn diện 5 nhóm tiêu chí: chức năng nghiệp vụ, tính ổn định, khả năng tích hợp/liên thông, bảo đảm an ninh mạng và độ sẵn sàng đưa vào khai thác chính thức.",
      memoryTip: "5 điểm kiểm tra khi vận hành thử: Nghiệp vụ – Ổn định – Liên thông – An ninh mạng – Độ sẵn sàng."
    },
    {
      id: "B2-080",
      docId: "DOC11",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Trong công tác kiểm thử phần mềm nội bộ theo Thông tư số 41/2026/TT-BKHCN, nếu các bên thống nhất kiểm thử theo từng hạng mục thay vì kiểm thử một lần toàn bộ, điều kiện bắt buộc trước khi nghiệm thu bàn giao lần cuối là gì?",
      options: [
        "Được miễn hoàn toàn bước vận hành thử vì từng hạng mục nhỏ đã chạy thử riêng lẻ",
        "Chỉ cần lập cam kết bằng lời nói giữa nhà thầu và đơn vị thụ hưởng về chất lượng phần mềm",
        "Có thể bàn giao đưa vào sử dụng chính thức trước rồi mới thực hiện kiểm thử tích hợp sau 6 tháng",
        "Bắt buộc hoàn thành đầy đủ công tác kiểm thử theo Phụ lục III trước khi vận hành thử và nghiệm thu bàn giao cuối"
      ],
      answer: 3,
      explanation: "Thông tư 41/2026/TT-BKHCN cho phép linh hoạt kiểm thử toàn bộ hoặc từng hạng mục theo thống nhất giữa đơn vị kiểm thử, chủ đầu tư và nhà thầu; tuy nhiên trước khi vận hành thử, nghiệm thu và bàn giao lần cuối bắt buộc phải hoàn thành kiểm thử theo Phụ lục III.",
      memoryTip: "Kiểm thử từng hạng mục OK, nhưng phải HOÀN THÀNH KIỂM THỬ (PL III) trước khi vận hành thử & nghiệm thu cuối."
    },
    {
      id: "B2-081",
      docId: "DOC11",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Theo Thông tư số 41/2026/TT-BKHCN, cách xử lý đúng quy định khi thiết bị hoặc phần mềm xảy ra hỏng hóc, phát sinh lỗi trong quá trình đang vận hành thử là gì?",
      options: [
        "Bỏ qua lỗi nhỏ và vẫn ký biên bản nghiệm thu bàn giao đúng ngày để kịp giải ngân cuối năm",
        "Các bên liên quan phải họp thống nhất để điều chỉnh kế hoạch vận hành thử hoặc ngừng vận hành thử khi cần thiết",
        "Chủ đầu tư tự chỉnh sửa mã nguồn của nhà thầu mà không cần lập biên bản ghi nhận sự cố",
        "Thanh toán ngay 100% giá trị hợp đồng và chuyển toàn bộ lỗi sang giai đoạn bảo trì năm sau"
      ],
      answer: 1,
      explanation: "Thông tư 41/2026/TT-BKHCN quy định rõ nếu trong quá trình vận hành thử mà thiết bị hoặc phần mềm xảy ra hỏng hóc, lỗi, các bên liên quan phải họp thống nhất điều chỉnh kế hoạch vận hành thử hoặc ngừng vận hành thử khi cần thiết.",
      memoryTip: "Phát sinh lỗi khi vận hành thử → Họp các bên thống nhất điều chỉnh kế hoạch hoặc ngừng vận hành thử (không ký ép nghiệm thu)."
    },
    {
      id: "B2-082",
      docId: "DOC11",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Vai trò pháp lý của kết quả vận hành thử và kết quả phát triển thử nghiệm đạt yêu cầu theo Thông tư số 41/2026/TT-BKHCN là gì?",
      options: [
        "Chỉ dùng để lưu hồ sơ kỹ thuật nội bộ của nhà thầu, không có giá trị trong thủ tục nghiệm thu",
        "Thay thế hoàn toàn quyết định phê duyệt dự án đầu tư của cấp có thẩm quyền",
        "Là căn cứ pháp lý quan trọng để lập biên bản nghiệm thu, bàn giao và đưa sản phẩm vào khai thác chính thức",
        "Chỉ dùng để xếp hạng thi đua khen thưởng cuối năm của đơn vị thụ hưởng"
      ],
      answer: 2,
      explanation: "Theo Thông tư 41/2026/TT-BKHCN, kết quả vận hành thử/phát triển thử nghiệm đạt yêu cầu là cơ sở pháp lý thiết yếu để tiến hành nghiệm thu, bàn giao và đưa sản phẩm, dịch vụ chuyển đổi số vào khai thác chính thức.",
      memoryTip: "Kết quả vận hành thử đạt chuẩn = 'Chìa khóa pháp lý' để ký nghiệm thu bàn giao!"
    },
    {
      id: "B2-083",
      docId: "DOC11",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Tại sao Thông tư số 41/2026/TT-BKHCN quy định chặt chẽ từ khâu lập hồ sơ đề nghị thử nghiệm, tiêu chí đánh giá đến Quyết định công nhận kết quả thử nghiệm đối với hoạt động phát triển thử nghiệm trong chuyển đổi số?",
      options: [
        "Để hạn chế tối đa các doanh nghiệp công nghệ mới tham gia thị trường dịch vụ công",
        "Để kéo dài thời gian triển khai dự án nhằm giảm áp lực giải ngân ngân sách hằng năm",
        "Kiểm soát chặt chẽ rủi ro kỹ thuật, an ninh và pháp lý đối với công nghệ mới trước khi công nhận và nhân rộng",
        "Vì mọi giải pháp công nghệ thử nghiệm đều không cần đánh giá tính ổn định và an ninh mạng"
      ],
      answer: 2,
      explanation: "Quy trình chuẩn hóa từ hồ sơ đề nghị, tiêu chí đánh giá đến Quyết định công nhận kết quả thử nghiệm (Phụ lục I) giúp vừa khuyến khích đổi mới sáng tạo vừa kiểm soát chặt rủi ro trước khi nghiệm thu, hỗ trợ kinh phí hoặc nhân rộng đại trà.",
      memoryTip: "Sandbox có kiểm soát: Hồ sơ đề nghị → Tiêu chí đánh giá → Quyết định công nhận → Giảm rủi ro trước khi nhân rộng."
    },
    {
      id: "B2-084",
      docId: "DOC11",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Ý nghĩa của việc lập và duy trì đầy đủ 'Nhật ký triển khai' theo Phụ lục II Thông tư số 41/2026/TT-BKHCN trong suốt quá trình thực hiện dự án chuyển đổi số là gì?",
      options: [
        "Ghi chép trung thực tiến độ, công việc thực tế và sự cố phát sinh để giám sát chất lượng và lưu hồ sơ hoàn thành",
        "Chỉ dùng để chấm công đi làm đúng giờ của cán bộ hành chính tại văn phòng chủ đầu tư",
        "Thay thế hoàn toàn hợp đồng kinh tế đã ký giữa chủ đầu tư và nhà thầu triển khai",
        "Là tài liệu mật chỉ do nhà thầu tự giữ, chủ đầu tư và tư vấn giám sát không được tiếp cận"
      ],
      answer: 0,
      explanation: "Nhật ký triển khai (theo Mẫu Phụ lục II) là công cụ giám sát chất lượng trực tiếp, ghi nhận toàn bộ diễn biến kỹ thuật, tiến độ và khắc phục sự cố, đồng thời là thành phần quan trọng của Danh mục hồ sơ hoàn thành dự án (Phụ lục V).",
      memoryTip: "Nhật ký triển khai = 'Hộp đen' minh bạch tiến độ và chất lượng dự án CĐS."
    },
    {
      id: "B2-085",
      docId: "DOC11",
      moduleId: "HP2",
      level: "thong-hieu",
      question: "Giữa 'Biên bản nghiệm thu kỹ thuật' và 'Biên bản nghiệm thu bàn giao sản phẩm dự án' theo Phụ lục II Thông tư số 41/2026/TT-BKHCN, trình tự logic trong quản lý chất lượng là gì?",
      options: [
        "Ký biên bản nghiệm thu bàn giao đưa vào sử dụng trước, sau một năm mới làm nghiệm thu kỹ thuật",
        "Chỉ cần lập một trong hai biên bản tùy theo sở thích của nhà thầu triển khai",
        "Bỏ qua cả hai biên bản nếu dự án có giá trị nhỏ hơn 5 tỷ đồng",
        "Hoàn tất kiểm thử, vận hành thử và nghiệm thu kỹ thuật đạt yêu cầu làm cơ sở tiến hành nghiệm thu bàn giao chính thức"
      ],
      answer: 3,
      explanation: "Trong quy trình quản lý chất lượng của Thông tư 41/2026/TT-BKHCN, sản phẩm phải hoàn tất kiểm thử, vận hành thử và nghiệm thu kỹ thuật đạt chuẩn trước khi lập biên bản nghiệm thu bàn giao đưa vào khai thác chính thức và lưu vào hồ sơ hoàn thành.",
      memoryTip: "Trình tự vàng TT 41: Kiểm thử (PL III) → Vận hành thử (PL IV/VII) → Nghiệm thu kỹ thuật → Nghiệm thu bàn giao → Hồ sơ hoàn thành (PL V)."
    },
    {
      id: "B2-086",
      docId: "DOC11",
      moduleId: "HP2",
      level: "van-dung",
      question: "Nhà thầu xây dựng phần mềm nội bộ quản lý nhiệm vụ KH&CN đề nghị chủ đầu tư ký ngay biên bản nghiệm thu bàn giao cuối cùng để kịp giải ngân trước 31/12 với lý do 'đã kiểm thử xong 2 trên 4 phân hệ, 2 phân hệ còn lại sẽ kiểm thử sau Tết'. Vận dụng Thông tư số 41/2026/TT-BKHCN, viên chức phụ trách dự án phải tham mưu xử lý thế nào?",
      options: [
        "Đồng ý ký nghiệm thu bàn giao toàn bộ nhưng giữ lại 5% tiền bảo hành để ràng buộc nhà thầu",
        "Từ chối nghiệm thu cuối; yêu cầu hoàn thành đủ kiểm thử theo Phụ lục III và vận hành thử đạt chuẩn trước khi bàn giao",
        "Chấp nhận đề nghị của nhà thầu nếu nhà thầu viết cam kết bảo đảm không có lỗi phát sinh",
        "Đề nghị đơn vị thụ hưởng tự sử dụng 2 phân hệ chưa kiểm thử trên môi trường thật thay cho kiểm thử độc lập"
      ],
      answer: 1,
      explanation: "Theo Thông tư 41/2026/TT-BKHCN, dù kiểm thử theo từng hạng mục thì trước khi vận hành thử, nghiệm thu và bàn giao lần cuối vẫn bắt buộc phải hoàn thành đầy đủ công tác kiểm thử theo Phụ lục III. Tuyệt đối không ký nghiệm thu khống để chạy giải ngân.",
      memoryTip: "Gặp bẫy 'ký nghiệm thu trước, kiểm thử sau để kịp giải ngân' → Dứt khoát TỪ CHỐI theo PL III TT 41!"
    },
    {
      id: "B2-087",
      docId: "DOC11",
      moduleId: "HP2",
      level: "van-dung",
      question: "Trong ngày thứ 5 của đợt vận hành thử dịch vụ cổng dữ liệu mở cấp tỉnh, hệ thống liên tục bị treo khi có trên 200 truy vấn đồng thời và phát sinh cảnh báo lỗ hổng an ninh mạng mức cao. Căn cứ Thông tư số 41/2026/TT-BKHCN, tổ quản lý dự án cần xử lý ra sao?",
      options: [
        "Họp các bên liên quan lập biên bản thống nhất ngừng hoặc điều chỉnh kế hoạch vận hành thử để khắc phục dứt điểm lỗi",
        "Giữ kín cảnh báo lỗ hổng an ninh mạng, yêu cầu đơn vị thụ hưởng hạn chế người truy cập xuống dưới 50 người để kết thúc vận hành thử cho đúng hạn",
        "Vẫn công nhận kết quả vận hành thử đạt yêu cầu về chức năng nghiệp vụ, tách riêng vấn đề an ninh mạng sang gói thầu năm sau",
        "Tự ý chấm dứt hợp đồng ngay lập tức mà không cần họp đánh giá nguyên nhân lỗi với các bên liên quan"
      ],
      answer: 0,
      explanation: "Vận hành thử theo Thông tư 41/2026/TT-BKHCN kiểm tra cả tính ổn định lẫn an ninh mạng; khi xảy ra lỗi/sự cố, các bên liên quan phải họp thống nhất điều chỉnh kế hoạch hoặc ngừng vận hành thử để khắc phục triệt để trước khi nghiệm thu.",
      memoryTip: "Lỗi ổn định/ANM trong vận hành thử = Họp thống nhất ngừng hoặc điều chỉnh kế hoạch vận hành thử để khắc phục dứt điểm."
    },
    {
      id: "B2-088",
      docId: "DOC11",
      moduleId: "HP2",
      level: "van-dung",
      question: "Sở Khoa học và Công nghệ dự kiến thuê dịch vụ phần mềm phân tích dữ liệu quản lý sáng kiến dạng thương mại sẵn có trên thị trường sử dụng ngân sách nhà nước. Trước khi ký nghiệm thu đưa vào sử dụng chính thức, yêu cầu quản lý chất lượng nào theo Thông tư số 41/2026/TT-BKHCN là không thể bỏ qua?",
      options: [
        "Không cần đánh giá yêu cầu chất lượng dịch vụ vì là phần mềm thương mại có sẵn trên thị trường",
        "Chỉ cần kiểm tra giấy đăng ký kinh doanh của doanh nghiệp cung cấp dịch vụ là đủ căn cứ nghiệm thu",
        "Đối chiếu tiêu chí chất lượng dịch vụ tại Phụ lục VI và vận hành thử tại ít nhất một đơn vị thụ hưởng trước nghiệm thu",
        "Bắt buộc nhà cung cấp phải chuyển giao toàn bộ mã nguồn mở của phần mềm thương mại cho Sở lưu giữ"
      ],
      answer: 2,
      explanation: "Thông tư 41/2026/TT-BKHCN điều chỉnh cả hoạt động thuê dịch vụ công nghệ số: cần đối chiếu tiêu chí yêu cầu chất lượng dịch vụ (Phụ lục VI) và vận hành thử tại ít nhất một đơn vị thụ hưởng (Phụ lục VII) làm căn cứ nghiệm thu.",
      memoryTip: "Thuê dịch vụ sẵn có dùng NSNN vẫn phải: Tiêu chí chất lượng (PL VI) + Vận hành thử ≥1 đơn vị thụ hưởng (PL VII)!"
    },
    {
      id: "B2-089",
      docId: "DOC11",
      moduleId: "HP2",
      level: "van-dung",
      question: "Sau khi kết thúc giai đoạn phát triển thử nghiệm một nền tảng công nghệ số mới theo cơ chế sandbox, doanh nghiệp nộp báo cáo tự đánh giá và đề nghị được hỗ trợ tài chính từ ngân sách nhà nước. Căn cứ Thông tư số 41/2026/TT-BKHCN, văn bản pháp lý nào là điều kiện then chốt để xác nhận kết quả thử nghiệm đạt yêu cầu?",
      options: [
        "Bản giới thiệu sản phẩm và thư khen ngợi của một số người dùng thử nghiệm trên mạng xã hội",
        "Hóa đơn chi phí tiền lương và mua sắm thiết bị do doanh nghiệp tự hạch toán trong thời gian thử nghiệm",
        "Biên bản họp giao ban tuần của doanh nghiệp công nghệ số tham gia thử nghiệm",
        "Quyết định công nhận kết quả thử nghiệm của cơ quan có thẩm quyền theo mẫu biểu tại Phụ lục I sau khi đánh giá đạt đầy đủ tiêu chí thử nghiệm"
      ],
      answer: 3,
      explanation: "Phụ lục I của Thông tư 41/2026/TT-BKHCN quy định chặt chẽ bộ biểu mẫu phát triển thử nghiệm, trong đó Quyết định công nhận kết quả thử nghiệm của cơ quan có thẩm quyền là văn bản pháp lý xác nhận giải pháp đạt tiêu chí để làm căn cứ hỗ trợ hoặc xem xét đặt hàng.",
      memoryTip: "Kết quả sandbox muốn có giá trị pháp lý → Phải có 'Quyết định công nhận kết quả thử nghiệm' (Phụ lục I TT 41)."
    },
    {
      id: "B2-090",
      docId: "DOC11",
      moduleId: "HP2",
      level: "van-dung",
      question: "Khi chuẩn bị hồ sơ hoàn thành một dự án đầu tư hệ thống chuyển đổi số tại tỉnh Khánh Hòa để bàn giao và trình quyết toán theo Thông tư số 41/2026/TT-BKHCN, bộ hồ sơ hoàn thành dự án (Phụ lục V) cần bảo đảm tập hợp đầy đủ nhóm tài liệu cốt lõi nào?",
      options: [
        "Chỉ cần hợp đồng kinh tế và hóa đơn thanh toán cuối cùng của nhà thầu chính",
        "Hồ sơ pháp lý, thiết kế, nhật ký triển khai, tài liệu kiểm thử, vận hành thử, các biên bản nghiệm thu và tài liệu kỹ thuật",
        "Chỉ cần biên bản nghiệm thu bàn giao có chữ ký của lãnh đạo chủ đầu tư, không cần lưu tài liệu kiểm thử và nhật ký triển khai",
        "Chỉ cần bản sao lưu mã nguồn trên ổ cứng di động mà không cần tài liệu thiết kế và hướng dẫn vận hành"
      ],
      answer: 1,
      explanation: "Phụ lục V Thông tư 41/2026/TT-BKHCN yêu cầu bộ hồ sơ hoàn thành dự án phải đầy đủ từ hồ sơ pháp lý, thiết kế, nhật ký triển khai, tài liệu kiểm thử, vận hành thử, các biên bản nghiệm thu kỹ thuật/bàn giao đến tài liệu kỹ thuật để bảo đảm khả năng vận hành, bảo trì và thanh quyết toán minh bạch.",
      memoryTip: "Hồ sơ hoàn thành (PL V) phải trọn vòng đời: Pháp lý + Thiết kế + Nhật ký + Kiểm thử/Vận hành thử + Nghiệm thu + Tài liệu kỹ thuật."
    },

    // ==================== DOC12: Luật Dữ liệu 60/2024/QH15 (25 câu: B2-091 đến B2-115) ====================
    {
      id: "B2-091",
      docId: "DOC12",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Luật Dữ liệu số 60/2024/QH15 được Quốc hội khóa XV thông qua ngày nào và có hiệu lực thi hành kể từ ngày nào?",
      options: [
        "Thông qua ngày 22/10/2024 và có hiệu lực từ ngày 01/01/2025",
        "Thông qua ngày 30/11/2024 và có hiệu lực từ ngày 01/7/2025",
        "Thông qua ngày 11/12/2024 và có hiệu lực từ ngày 01/7/2026",
        "Thông qua ngày 30/6/2024 và có hiệu lực từ ngày 01/01/2025"
      ],
      answer: 1,
      explanation: "Luật Dữ liệu số 60/2024/QH15 được Quốc hội khóa XV thông qua ngày 30/11/2024 và chính thức có hiệu lực thi hành từ ngày 01/7/2025 — là đạo luật đầu tiên của Việt Nam điều chỉnh toàn diện về dữ liệu số.",
      memoryTip: "Luật Dữ liệu 60/2024 đi trước Luật CĐS 1 năm: hiệu lực 01/7/2025 (cùng ngày hiệu lực NĐ 165/2025)."
    },
    {
      id: "B2-092",
      docId: "DOC12",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Cấu trúc bố cục của Luật Dữ liệu số 60/2024/QH15 gồm bao nhiêu Chương và bao nhiêu Điều?",
      options: [
        "08 Chương và 48 Điều",
        "07 Chương và 58 Điều",
        "06 Chương và 52 Điều",
        "05 Chương và 46 Điều"
      ],
      answer: 3,
      explanation: "Luật Dữ liệu số 60/2024/QH15 gồm 05 Chương và 46 Điều (Chương I: Quy định chung; Chương II: Xây dựng, phát triển, bảo vệ, quản trị, xử lý, sử dụng dữ liệu & Quỹ; Chương III: TTDLQG & CSDL tổng hợp QG; Chương IV: Sản phẩm, dịch vụ & thị trường dữ liệu; Chương V: Điều khoản thi hành).",
      memoryTip: "So sánh cấu trúc 2 Luật gốc: Luật Dữ liệu 60/2024 = 5 Chương 46 Điều; Luật CĐS 148/2025 = 8 Chương 48 Điều."
    },
    {
      id: "B2-093",
      docId: "DOC12",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Luật Dữ liệu số 60/2024/QH15, cơ quan hoặc người có thẩm quyền nào ban hành Danh mục dữ liệu cốt lõi và Danh mục dữ liệu quan trọng?",
      options: [
        "Thủ tướng Chính phủ",
        "Chủ tịch Ủy ban nhân dân cấp tỉnh",
        "Bộ trưởng Bộ Tài chính",
        "Ủy ban Thường vụ Quốc hội"
      ],
      answer: 0,
      explanation: "Theo Luật Dữ liệu số 60/2024/QH15, dữ liệu cốt lõi và dữ liệu quan trọng được xác định dựa trên mức độ tác động đến quốc phòng, an ninh, đối ngoại, kinh tế vĩ mô, ổn định xã hội, sức khỏe và an toàn cộng đồng thuộc Danh mục do Thủ tướng Chính phủ ban hành.",
      memoryTip: "Danh mục dữ liệu cốt lõi & dữ liệu quan trọng → Thẩm quyền cấp cao nhất hành pháp: THỦ TƯỚNG CHÍNH PHỦ."
    },
    {
      id: "B2-094",
      docId: "DOC12",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Luật Dữ liệu số 60/2024/QH15, 'Quỹ Phát triển dữ liệu quốc gia' có bản chất tài chính là loại quỹ nào?",
      options: [
        "Quỹ đầu tư mạo hiểm thương mại do các ngân hàng thương mại cổ phần góp vốn thành lập",
        "Quỹ dự phòng ngân sách cấp tỉnh do Ủy ban nhân dân từng địa phương tự quản lý",
        "Quỹ tài chính nhà nước ngoài ngân sách được thành lập ở cấp trung ương",
        "Quỹ tín dụng nhân dân hoạt động theo Luật Các tổ chức tín dụng"
      ],
      answer: 2,
      explanation: "Luật Dữ liệu 60/2024/QH15 quy định Quỹ Phát triển dữ liệu quốc gia là quỹ tài chính nhà nước ngoài ngân sách, được thành lập ở cấp trung ương nhằm hỗ trợ phát triển hạ tầng dữ liệu, nghiên cứu, ứng dụng KH&CN và đổi mới sáng tạo về dữ liệu.",
      memoryTip: "Quỹ Phát triển dữ liệu QG = Quỹ tài chính nhà nước NGOÀI NGÂN SÁCH, đặt ở cấp TRUNG ƯƠNG."
    },
    {
      id: "B2-095",
      docId: "DOC12",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Nguồn tài chính hình thành Quỹ Phát triển dữ liệu quốc gia theo Luật Dữ liệu số 60/2024/QH15 bao gồm những nguồn nào sau đây?",
      options: [
        "Hoàn toàn thu từ phí cấp thẻ căn cước công dân và lệ phí hộ tịch hằng năm",
        "Hoàn toàn từ tiền xử phạt vi phạm hành chính trong lĩnh vực giao thông đường bộ",
        "Chỉ từ nguồn vốn vay thương mại nước ngoài có bảo lãnh của doanh nghiệp viễn thông",
        "Ngân sách nhà nước hỗ trợ; đóng góp, tài trợ, viện trợ tự nguyện trong và ngoài nước; cùng các nguồn hợp pháp khác"
      ],
      answer: 3,
      explanation: "Quỹ Phát triển dữ liệu quốc gia được hình thành từ hỗ trợ của ngân sách nhà nước, nguồn đóng góp, tài trợ, viện trợ tự nguyện của tổ chức, cá nhân trong và ngoài nước cùng các nguồn tài chính hợp pháp khác theo quy định.",
      memoryTip: "3 nguồn Quỹ dữ liệu QG: NSNN hỗ trợ + Tài trợ/đóng góp tự nguyện (trong & ngoài nước) + Nguồn hợp pháp khác."
    },
    {
      id: "B2-096",
      docId: "DOC12",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Luật Dữ liệu số 60/2024/QH15, đối tượng áp dụng của Luật bao gồm phạm vi chủ thể nào sau đây?",
      options: [
        "Cơ quan, tổ chức, cá nhân Việt Nam và tổ chức, cá nhân nước ngoài tại Việt Nam hoặc liên quan hoạt động dữ liệu số tại Việt Nam",
        "Chỉ áp dụng đối với các cơ quan hành chính nhà nước và đơn vị sự nghiệp công lập Việt Nam",
        "Chỉ áp dụng đối với doanh nghiệp Việt Nam đăng ký kinh doanh trong lĩnh vực phần mềm",
        "Chỉ áp dụng đối với công dân Việt Nam cư trú thường xuyên trên lãnh thổ Việt Nam"
      ],
      answer: 0,
      explanation: "Điều 2 Luật Dữ liệu 60/2024/QH15 quy định phạm vi áp dụng rộng, bao gồm cả cơ quan, tổ chức, cá nhân Việt Nam và tổ chức, cá nhân nước ngoài tại Việt Nam hoặc trực tiếp tham gia, có liên quan đến hoạt động dữ liệu số tại Việt Nam.",
      memoryTip: "Tính xuyên biên giới của Luật Dữ liệu: áp dụng cho cả chủ thể nước ngoài có liên quan đến hoạt động dữ liệu số tại Việt Nam."
    },
    {
      id: "B2-097",
      docId: "DOC12",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Các quy định về 'Trung tâm Dữ liệu quốc gia' và 'Cơ sở dữ liệu tổng hợp quốc gia' được bố trí tại Chương nào của Luật Dữ liệu số 60/2024/QH15?",
      options: [
        "Chương I (Từ Điều 1 đến Điều 10)",
        "Chương III (Từ Điều 30 đến Điều 37)",
        "Chương IV (Từ Điều 38 đến Điều 43)",
        "Chương V (Từ Điều 44 đến Điều 46)"
      ],
      answer: 1,
      explanation: "Chương III Luật Dữ liệu 60/2024/QH15 (Điều 30 đến Điều 37) quy định về Trung tâm Dữ liệu quốc gia (Điều 30–33) và Cơ sở dữ liệu tổng hợp quốc gia (Điều 34–37).",
      memoryTip: "Chương III (số 3 vững như kiềng ba chân) = Hạ tầng lõi: Trung tâm Dữ liệu QG + CSDL tổng hợp QG."
    },
    {
      id: "B2-098",
      docId: "DOC12",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Luật Dữ liệu số 60/2024/QH15, nhóm sản phẩm, dịch vụ mới nào lần đầu tiên được tạo hành lang pháp lý tại Chương IV để phát triển thị trường dữ liệu?",
      options: [
        "Dịch vụ sản xuất linh kiện bán dẫn và lắp ráp máy chủ vật lý",
        "Dịch vụ vận chuyển bưu phẩm bảo đảm và in ấn tài liệu hành chính",
        "Sản phẩm, dịch vụ trung gian dữ liệu; dịch vụ phân tích, tổng hợp dữ liệu; và sàn dữ liệu",
        "Dịch vụ cho thuê bất động sản văn phòng và thiết bị âm thanh hội trường"
      ],
      answer: 2,
      explanation: "Chương IV Luật Dữ liệu 60/2024/QH15 (Điều 38 đến Điều 43) lần đầu thiết lập hành lang pháp lý cho phát triển kinh tế dữ liệu với dịch vụ trung gian dữ liệu, dịch vụ phân tích/tổng hợp dữ liệu và sàn dữ liệu (sàn giao dịch dữ liệu).",
      memoryTip: "Chương IV Luật Dữ liệu = Bộ 3 kinh tế dữ liệu: Trung gian dữ liệu – Phân tích/tổng hợp dữ liệu – Sàn dữ liệu."
    },
    {
      id: "B2-099",
      docId: "DOC12",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Điều 10 Luật Dữ liệu số 60/2024/QH15, hành vi nào sau đây thuộc các hành vi bị nghiêm cấm trong lĩnh vực dữ liệu?",
      options: [
        "Số hóa dữ liệu gốc từ tài liệu giấy sang định dạng số để phục vụ quản trị cơ quan",
        "Nghiên cứu, ứng dụng khoa học công nghệ trong phân tích dữ liệu mở được công bố hợp pháp",
        "Giả mạo, làm sai lệch, làm mất dữ liệu cơ quan Đảng, Nhà nước hoặc cản trở, tấn công phá hoại hạ tầng dữ liệu",
        "Chia sẻ dữ liệu dùng chung qua Nền tảng chia sẻ, điều phối dữ liệu theo đúng thẩm quyền"
      ],
      answer: 2,
      explanation: "Điều 10 Luật Dữ liệu 60/2024/QH15 nghiêm cấm lợi dụng hoạt động dữ liệu xâm phạm lợi ích quốc gia/an ninh/quyền lợi hợp pháp; cản trở, ngăn chặn, tấn công phá hoại hạ tầng xử lý dữ liệu; giả mạo, làm sai lệch, làm hỏng, làm mất dữ liệu của cơ quan Đảng, Nhà nước và tổ chức.",
      memoryTip: "Điều 10 Luật Dữ liệu cấm 3 mũi nhọn: Lợi dụng xâm phạm lợi ích – Cản trở/tấn công hạ tầng – Giả mạo/làm sai lệch/làm mất dữ liệu."
    },
    {
      id: "B2-100",
      docId: "DOC12",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Luật Dữ liệu số 60/2024/QH15, trường hợp nào sau đây tổ chức, cá nhân KHÔNG bắt buộc phải cung cấp dữ liệu cho cơ quan nhà nước khi không có sự đồng ý của chủ thể dữ liệu?",
      options: [
        "Ứng phó với tình trạng khẩn cấp về quốc phòng, an ninh, thảm họa lớn hoặc dịch bệnh nguy hiểm",
        "Phục vụ hoạt động quảng cáo, tiếp thị thương mại sản phẩm mới của một doanh nghiệp đối tác",
        "Khi có nguy cơ đe dọa trực tiếp đến an ninh quốc gia, trật tự an toàn xã hội hoặc sức khỏe cộng đồng nhưng chưa đến mức ban bố tình trạng khẩn cấp",
        "Phục vụ hoạt động điều tra, xử lý tội phạm hoặc thực hiện nhiệm vụ thanh tra, kiểm tra theo pháp luật chuyên ngành"
      ],
      answer: 1,
      explanation: "Luật Dữ liệu 60/2024/QH15 chỉ quy định 3 trường hợp bắt buộc cung cấp dữ liệu cho CQNN không cần sự đồng ý chủ thể dữ liệu: (1) tình trạng khẩn cấp, (2) nguy cơ đe dọa trực tiếp ANQG/TTATXH/sức khỏe cộng đồng chưa đến mức tình trạng khẩn cấp, (3) điều tra xử lý tội phạm hoặc thanh tra, kiểm tra theo luật chuyên ngành.",
      memoryTip: "Nhớ 3 trường hợp bắt buộc cung cấp dữ liệu cho CQNN: Khẩn cấp – Nguy cơ đe dọa trực tiếp – Điều tra/Thanh tra."
    },
    {
      id: "B2-101",
      docId: "DOC12",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Luật Dữ liệu số 60/2024/QH15, điểm khác biệt cơ bản về mức độ tác động giữa 'dữ liệu cốt lõi' và 'dữ liệu quan trọng' là gì?",
      options: [
        "Dữ liệu cốt lõi chỉ tồn tại ở doanh nghiệp tư nhân, còn dữ liệu quan trọng chỉ tồn tại ở cơ quan nhà nước",
        "Dữ liệu cốt lõi luôn là dữ liệu mở được công bố miễn phí, còn dữ liệu quan trọng bị cấm lưu trữ điện tử",
        "Hai khái niệm hoàn toàn đồng nhất và không có sự phân tầng bảo vệ trong Luật Dữ liệu",
        "Dữ liệu cốt lõi là phân lớp tác động trực tiếp nghiêm trọng nhất tới quốc phòng, an ninh, kinh tế vĩ mô nên bảo vệ cao nhất"
      ],
      answer: 3,
      explanation: "Trong thang phân loại của Luật Dữ liệu 60/2024/QH15, dữ liệu cốt lõi là phân lớp trọng yếu nhất của dữ liệu quan trọng, tác động trực tiếp đến quốc phòng, an ninh, đối ngoại, kinh tế vĩ mô, ổn định xã hội và an toàn cộng đồng nên đòi hỏi cấp độ bảo vệ nghiêm ngặt nhất.",
      memoryTip: "Thang nhạy cảm Luật Dữ liệu: Dữ liệu cốt lõi (cao nhất) > Dữ liệu quan trọng > Dữ liệu khác / Dữ liệu mở."
    },
    {
      id: "B2-102",
      docId: "DOC12",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Vai trò trung tâm của 'Cơ sở dữ liệu tổng hợp quốc gia' được xây dựng tại Trung tâm Dữ liệu quốc gia theo Luật Dữ liệu số 60/2024/QH15 là gì?",
      options: [
        "Tổng hợp, đồng bộ dữ liệu từ các CSDL quốc gia và chuyên ngành phục vụ quản lý nhà nước, CCHC và dịch vụ công",
        "Xóa bỏ toàn bộ cơ sở dữ liệu chuyên ngành của các bộ, ngành và địa phương để dồn thành một tệp dữ liệu duy nhất",
        "Chỉ dùng để lưu trữ bản sao dự phòng ngoại tuyến không cho phép kết nối khai thác trực tuyến",
        "Thay thế chức năng lưu trữ lịch sử tài liệu giấy của các trung tâm lưu trữ quốc gia"
      ],
      answer: 0,
      explanation: "Cơ sở dữ liệu tổng hợp quốc gia (Điều 34–37 Luật Dữ liệu 60/2024/QH15) không xóa bỏ CSDL chuyên ngành mà đóng vai trò kho tổng hợp, đồng bộ dữ liệu từ các CSDL quốc gia và chuyên ngành nhằm phục vụ quản lý nhà nước, cải cách TTHC và dịch vụ công.",
      memoryTip: "CSDL tổng hợp quốc gia = Nơi TỔNG HỢP & ĐỒNG BỘ từ CSDL quốc gia/chuyên ngành, không xóa bỏ CSDL chuyên ngành."
    },
    {
      id: "B2-103",
      docId: "DOC12",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Luật Dữ liệu số 60/2024/QH15, mô hình 'Trung gian dữ liệu' đóng vai trò gì trong hệ sinh thái thị trường dữ liệu?",
      options: [
        "Trực tiếp thay mặt Quốc hội ban hành các tiêu chuẩn kỹ thuật quốc gia về an toàn thông tin",
        "Tự do thu thập dữ liệu bí mật nhà nước để mua bán thương mại không cần phép",
        "Lưu giữ độc quyền toàn bộ dữ liệu của cơ quan nhà nước mà không phải chịu kiểm tra giám sát",
        "Làm cầu nối hỗ trợ kết nối, trao đổi và quản lý dữ liệu giữa bên cung cấp và bên khai thác một cách an toàn, minh bạch"
      ],
      answer: 3,
      explanation: "Trung gian dữ liệu theo Luật Dữ liệu 60/2024/QH15 đóng vai trò cầu nối tin cậy, cung cấp dịch vụ kết nối, trao đổi, hỗ trợ quản lý dữ liệu giữa bên có dữ liệu và bên cần khai thác dữ liệu bảo đảm an toàn, minh bạch và đúng pháp luật.",
      memoryTip: "Trung gian dữ liệu = Cầu nối tin cậy giúp 'bên có' và 'bên cần' trao đổi dữ liệu an toàn, minh bạch."
    },
    {
      id: "B2-104",
      docId: "DOC12",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Luật Dữ liệu số 60/2024/QH15, vì sao Luật quy định chế độ kiểm soát đặc biệt đối với hoạt động 'chuyển, xử lý dữ liệu xuyên biên giới'?",
      options: [
        "Để cấm tuyệt đối mọi doanh nghiệp Việt Nam giao dịch điện tử với đối tác nước ngoài",
        "Để hạn chế doanh nghiệp trong nước sử dụng các chuẩn dữ liệu mở quốc tế",
        "Cân bằng giữa hội nhập kinh tế số với yêu cầu bảo vệ chủ quyền số, an ninh quốc gia đối với dữ liệu cốt lõi, quan trọng",
        "Vì pháp luật Việt Nam không công nhận giá trị pháp lý của dữ liệu điện tử truyền qua mạng quốc tế"
      ],
      answer: 2,
      explanation: "Luật Dữ liệu 60/2024/QH15 không đóng cửa dòng chảy dữ liệu mà thiết lập cơ chế kiểm soát chuyển, xử lý dữ liệu xuyên biên giới (đặc biệt với dữ liệu cốt lõi, dữ liệu quan trọng) để bảo đảm quốc phòng, an ninh và quyền lợi hợp pháp song hành cùng hội nhập số.",
      memoryTip: "Xuyên biên giới: Không 'cấm sạch' mà 'kiểm soát chặt có phân loại' (nhất là dữ liệu cốt lõi, quan trọng)."
    },
    {
      id: "B2-105",
      docId: "DOC12",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Yêu cầu kỹ thuật đặc thù đối với hạ tầng của 'Trung tâm Dữ liệu quốc gia' theo Luật Dữ liệu số 60/2024/QH15 là gì?",
      options: [
        "Hạ tầng kỹ thuật đặc biệt đạt chuẩn chống chịu và bảo mật cao, tích hợp, đồng bộ và kết nối các CSDL quốc gia",
        "Là hạ tầng phòng máy chủ thông thường đặt phân tán tại trụ sở Ủy ban nhân dân các xã",
        "Chỉ cần đáp ứng yêu cầu lưu trữ tệp văn bản hành chính nội bộ không cần khả năng dự phòng thảm họa",
        "Do tư nhân tự quyết định tiêu chuẩn an ninh mạng mà không chịu sự quản lý của Nhà nước"
      ],
      answer: 0,
      explanation: "Điều 30–33 Luật Dữ liệu 60/2024/QH15 xác định Trung tâm Dữ liệu quốc gia là hạ tầng kỹ thuật đặc biệt với chuẩn chống chịu cao, an ninh bảo mật nghiêm ngặt, thực hiện tích hợp, đồng bộ, lưu trữ và kết nối các CSDL quốc gia.",
      memoryTip: "TTDLQG = Hạ tầng kỹ thuật ĐẶC BIỆT (chống chịu cao + bảo mật nghiêm ngặt + tích hợp, đồng bộ CSDLQG)."
    },
    {
      id: "B2-106",
      docId: "DOC12",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Trong Luật Dữ liệu số 60/2024/QH15, việc ứng dụng và quản trị dữ liệu được mở rộng bao trùm sang khối cơ quan nào ngoài hệ thống cơ quan hành chính nhà nước?",
      options: [
        "Không mở rộng mà chỉ điều chỉnh duy nhất Chính phủ và các bộ, cơ quan ngang bộ",
        "Các cơ quan của Đảng, Mặt trận Tổ quốc Việt Nam và các tổ chức chính trị - xã hội",
        "Chỉ mở rộng thêm đối với các doanh nghiệp nước ngoài không có hiện diện thương mại tại Việt Nam",
        "Chỉ mở rộng thêm đối với các tổ chức phi chính phủ hoạt động thiện nguyện"
      ],
      answer: 1,
      explanation: "Chương I (Điều 4–8) Luật Dữ liệu 60/2024/QH15 quy định rõ việc xây dựng, quản trị và ứng dụng dữ liệu đồng bộ không chỉ trong cơ quan nhà nước mà cả trong các cơ quan Đảng, Mặt trận Tổ quốc và các tổ chức chính trị - xã hội.",
      memoryTip: "Luật Dữ liệu 60/2024 mở đường cho cả hệ thống chính trị (Đảng, Nhà nước, MTTQ, tổ chức CT-XH) → sau đó cụ thể hóa bởi NĐ 278/2025!"
    },
    {
      id: "B2-107",
      docId: "DOC12",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Bản chất pháp lý của 'Sàn dữ liệu' (Sàn giao dịch dữ liệu) theo Luật Dữ liệu số 60/2024/QH15 là gì?",
      options: [
        "Nền tảng giao dịch tập trung đủ điều kiện pháp luật để trao đổi, mua bán sản phẩm và dịch vụ dữ liệu minh bạch",
        "Chợ trực tuyến tự phát nơi cá nhân tự do rao bán dữ liệu cá nhân chưa được phép của người khác",
        "Cổng thông tin chỉ dùng để đăng tải miễn phí các văn bản quy phạm pháp luật đã ban hành",
        "Hệ thống lưu trữ mật chỉ phục vụ trao đổi thông tin mật giữa các đơn vị quốc phòng"
      ],
      answer: 0,
      explanation: "Sàn dữ liệu theo Luật Dữ liệu 60/2024/QH15 là nền tảng giao dịch tập trung vận hành dưới điều kiện chặt chẽ của pháp luật, tạo thị trường minh bạch, hợp pháp cho mua bán, trao đổi sản phẩm và dịch vụ dữ liệu (nghiêm cấm mua bán dữ liệu trái pháp luật).",
      memoryTip: "Sàn dữ liệu hợp pháp hóa thị trường sản phẩm/dịch vụ dữ liệu — đối lập hoàn toàn với chợ đen mua bán dữ liệu trái phép."
    },
    {
      id: "B2-108",
      docId: "DOC12",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Luật Dữ liệu số 60/2024/QH15, nguyên tắc quản lý vòng đời dữ liệu tại Chương II bao quát chuỗi hoạt động nào sau đây?",
      options: [
        "Chỉ dừng lại ở khâu thu thập dữ liệu ban đầu, không quy định khâu chất lượng và lưu trữ",
        "Chỉ điều chỉnh khâu tiêu hủy dữ liệu khi hết thời hạn lưu trữ theo luật lưu trữ",
        "Chỉ điều chỉnh khâu bán dữ liệu thương mại trên sàn dữ liệu quốc gia",
        "Thu thập, tạo lập, bảo đảm chất lượng, phân loại, lưu trữ, quản trị, chia sẻ, bảo vệ, xử lý và sử dụng dữ liệu"
      ],
      answer: 3,
      explanation: "Chương II Luật Dữ liệu 60/2024/QH15 (Điều 11–29) điều chỉnh toàn bộ vòng đời dữ liệu số từ thu thập, số hóa, tạo lập dữ liệu gốc, quản lý chất lượng, phân loại, lưu trữ, quản trị, chia sẻ, bảo vệ đến xử lý và sử dụng dữ liệu.",
      memoryTip: "Chương II = Vòng đời dữ liệu trọn gói: Thu thập/Tạo lập → Chất lượng & Phân loại → Lưu trữ → Chia sẻ/Điều phối → Bảo vệ & Sử dụng."
    },
    {
      id: "B2-109",
      docId: "DOC12",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Quy định chuyển tiếp tại Điều 46 Luật Dữ liệu số 60/2024/QH15 hướng tới giải quyết vấn đề thực tiễn nào đối với các cơ quan, tổ chức đã đầu tư hạ tầng cơ sở dữ liệu trước ngày 01/7/2025?",
      options: [
        "Buộc phá bỏ ngay lập tức mọi cơ sở dữ liệu đang vận hành để đầu tư lại từ đầu từ ngày 01/7/2025",
        "Cho phép các hệ thống cũ vĩnh viễn không cần kết nối với Trung tâm Dữ liệu quốc gia",
        "Duy trì hoạt động liên tục và có lộ trình nâng cấp, chuẩn hóa, tích hợp hạ tầng CSDL đã đầu tư để tránh lãng phí",
        "Chuyển giao quyền sở hữu toàn bộ cơ sở dữ liệu công cho các doanh nghiệp tư nhân quản lý"
      ],
      answer: 2,
      explanation: "Điều 46 Luật Dữ liệu 60/2024/QH15 quy định chuyển tiếp đối với các cơ quan, tổ chức đang quản lý, vận hành hạ tầng cơ sở dữ liệu đã đầu tư trước thời điểm luật có hiệu lực nhằm duy trì tính liên tục, tiết kiệm ngân sách và chuẩn hóa theo lộ trình.",
      memoryTip: "Điều khoản chuyển tiếp = Không 'đập bỏ đột ngột' mà duy trì liên tục + chuẩn hóa, tích hợp theo lộ trình."
    },
    {
      id: "B2-110",
      docId: "DOC12",
      moduleId: "HP3",
      level: "van-dung",
      question: "Trên địa bàn tỉnh Khánh Hòa xảy ra bão lớn đe dọa trực tiếp an toàn tính mạng người dân và hạ tầng thiết yếu trong tình trạng khẩn cấp. Cơ quan có thẩm quyền yêu cầu một doanh nghiệp cung cấp dữ liệu vị trí trạm phát sóng và dữ liệu điều phối giao thông để cứu hộ nhưng doanh nghiệp từ chối vì chưa có sự đồng ý của từng chủ thể dữ liệu. Vận dụng Luật Dữ liệu 60/2024/QH15, nhận định nào là đúng?",
      options: [
        "Doanh nghiệp có quyền từ chối vì mọi trường hợp cung cấp dữ liệu đều bắt buộc có sự đồng ý trước của chủ thể dữ liệu",
        "Doanh nghiệp bắt buộc cung cấp dữ liệu không cần chủ thể đồng ý vì thuộc trường hợp ứng phó tình trạng khẩn cấp",
        "Cơ quan nhà nước phải chờ hoàn tất thủ tục mua dữ liệu trên Sàn dữ liệu quốc gia mới được tiếp nhận",
        "Doanh nghiệp chỉ phải cung cấp dữ liệu sau khi cơn bão đã kết thúc và hoàn tất thống kê thiệt hại"
      ],
      answer: 1,
      explanation: "Theo Luật Dữ liệu 60/2024/QH15, ứng phó tình trạng khẩn cấp về thảm họa lớn là một trong 3 trường hợp tổ chức, cá nhân bắt buộc phải cung cấp dữ liệu cho cơ quan nhà nước có thẩm quyền mà không cần sự đồng ý của chủ thể dữ liệu.",
      memoryTip: "Tình huống thiên tai/dịch bệnh/khẩn cấp → Doanh nghiệp BẮT BUỘC cung cấp dữ liệu không cần chờ sự đồng ý chủ thể!"
    },
    {
      id: "B2-111",
      docId: "DOC12",
      moduleId: "HP3",
      level: "van-dung",
      question: "Một doanh nghiệp công nghệ đề xuất tặng kinh phí tài trợ hợp pháp để hỗ trợ nghiên cứu giải pháp chuẩn hóa và ứng dụng trí tuệ nhân tạo trên dữ liệu mở quốc gia. Theo Luật Dữ liệu 60/2024/QH15, nguồn tài trợ tự nguyện này có thể đóng góp vào định chế tài chính chuyên biệt nào?",
      options: [
        "Quỹ Phát triển dữ liệu quốc gia",
        "Quỹ bình ổn giá xăng dầu quốc gia",
        "Quỹ bảo hiểm thất nghiệp địa phương",
        "Ngân sách chi thường xuyên của một phòng chuyên môn cấp xã"
      ],
      answer: 0,
      explanation: "Luật Dữ liệu 60/2024/QH15 quy định Quỹ Phát triển dữ liệu quốc gia tiếp nhận nguồn đóng góp, tài trợ, viện trợ tự nguyện của tổ chức, cá nhân trong và ngoài nước để hỗ trợ nghiên cứu, ứng dụng KH&CN và đổi mới sáng tạo về dữ liệu.",
      memoryTip: "Tài trợ tự nguyện cho nghiên cứu/đổi mới sáng tạo dữ liệu → Quỹ Phát triển dữ liệu quốc gia."
    },
    {
      id: "B2-112",
      docId: "DOC12",
      moduleId: "HP3",
      level: "van-dung",
      question: "Trong quá trình vận hành một cơ sở dữ liệu chuyên ngành khoa học và công nghệ tại địa phương, cán bộ quản trị tự ý chỉnh sửa sai lệch số liệu thống kê gốc nhằm làm đẹp báo cáo thành tích cuối năm. Dưới góc độ Điều 10 Luật Dữ liệu 60/2024/QH15, hành vi này là gì?",
      options: [
        "Thao tác tối ưu hóa hiển thị dữ liệu được phép thực hiện trong quản trị nội bộ",
        "Sai sót kỹ thuật thông thường không thuộc phạm vi điều chỉnh của Luật Dữ liệu",
        "Hành vi hợp lệ nếu được sự đồng ý bằng miệng của lãnh đạo phòng chuyên môn",
        "Hành vi bị nghiêm cấm do giả mạo, làm sai lệch dữ liệu của cơ quan nhà nước"
      ],
      answer: 3,
      explanation: "Điều 10 Luật Dữ liệu 60/2024/QH15 nghiêm cấm hành vi giả mạo, làm sai lệch, làm hỏng hoặc làm mất dữ liệu của cơ quan Đảng, Nhà nước và các tổ chức.",
      memoryTip: "Cố ý sửa sai lệch số liệu gốc để làm đẹp báo cáo = Giả mạo, làm sai lệch dữ liệu → Vi phạm Điều 10!"
    },
    {
      id: "B2-113",
      docId: "DOC12",
      moduleId: "HP3",
      level: "van-dung",
      question: "Một doanh nghiệp khởi nghiệp muốn khai thác hợp pháp các bộ dữ liệu phân tích thị trường nông thủy sản sạch do các tổ chức đủ điều kiện tạo lập để huấn luyện mô hình dự báo giá. Theo Luật Dữ liệu 60/2024/QH15, kênh tiếp cận chính thống phù hợp nhất là gì?",
      options: [
        "Thuê tin tặc quét trộm dữ liệu từ hệ thống nội bộ của các cơ quan quản lý chuyên ngành",
        "Mua lại danh sách dữ liệu cá nhân rò rỉ được rao bán trôi nổi trên các diễn đàn mạng ẩn danh",
        "Khai thác dữ liệu mở hợp pháp của CQNN hoặc giao dịch sản phẩm dữ liệu qua tổ chức trung gian, sàn dữ liệu",
        "Yêu cầu cơ quan nhà nước bàn giao miễn phí toàn bộ dữ liệu dùng riêng và bí mật kinh doanh của đối thủ cạnh tranh"
      ],
      answer: 2,
      explanation: "Luật Dữ liệu 60/2024/QH15 mở ra hai kênh khai thác hợp pháp cho đổi mới sáng tạo: khai thác dữ liệu mở của CQNN và giao dịch sản phẩm, dịch vụ dữ liệu minh bạch qua tổ chức trung gian dữ liệu, sàn dữ liệu.",
      memoryTip: "Khai thác dữ liệu hợp pháp cho kinh tế số: Dữ liệu mở (miễn phí/công khai) + Trung gian dữ liệu / Sàn dữ liệu."
    },
    {
      id: "B2-114",
      docId: "DOC12",
      moduleId: "HP3",
      level: "van-dung",
      question: "Một công ty phần mềm nước ngoài đặt trụ sở ngoài lãnh thổ Việt Nam nhưng trực tiếp thu thập và xử lý dữ liệu số phát sinh từ hệ thống cảm biến giao thông tại Việt Nam. Công ty này cho rằng mình không chịu sự điều chỉnh của Luật Dữ liệu 60/2024/QH15. Nhận định nào sau đây là chính xác?",
      options: [
        "Công ty nước ngoài nói đúng vì luật Việt Nam không điều chỉnh bất kỳ tổ chức nào đặt trụ sở ở nước ngoài",
        "Sai, vì Điều 2 Luật Dữ liệu áp dụng cho cả tổ chức nước ngoài trực tiếp tham gia hoặc liên quan dữ liệu số tại Việt Nam",
        "Công ty chỉ chịu sự điều chỉnh nếu có văn phòng đại diện đặt tại thủ đô Hà Nội",
        "Công ty được miễn trừ hoàn toàn nếu dữ liệu được lưu trữ trên máy chủ đặt tại nước ngoài"
      ],
      answer: 1,
      explanation: "Điều 2 Luật Dữ liệu 60/2024/QH15 quy định đối tượng áp dụng bao gồm cả cơ quan, tổ chức, cá nhân nước ngoài trực tiếp tham gia hoặc có liên quan đến hoạt động dữ liệu số tại Việt Nam.",
      memoryTip: "Đặt trụ sở ở nước ngoài nhưng xử lý dữ liệu số tại Việt Nam → Vẫn thuộc đối tượng áp dụng Luật Dữ liệu 60/2024!"
    },
    {
      id: "B2-115",
      docId: "DOC12",
      moduleId: "HP3",
      level: "van-dung",
      question: "Khi tham mưu xây dựng quy chế quản trị dữ liệu của Sở Khoa học và Công nghệ tỉnh Khánh Hòa theo Luật Dữ liệu 60/2024/QH15, bước đầu tiên có ý nghĩa quyết định để áp dụng đúng chế độ bảo vệ và chia sẻ dữ liệu là gì?",
      options: [
        "Rà soát, kiểm kê và phân loại dữ liệu (cốt lõi, quan trọng, dùng chung, dùng riêng, mở) để áp dụng chế độ bảo vệ phù hợp",
        "Mở công khai toàn bộ cơ sở dữ liệu hiện có lên Internet để người dân tự lọc dữ liệu nào là dữ liệu mở",
        "Đóng kín toàn bộ dữ liệu của Sở, không kết nối đồng bộ với bất kỳ hệ thống quốc gia nào",
        "Chỉ lưu trữ dữ liệu trên máy tính cá nhân của từng chuyên viên để giảm chi phí bảo vệ trung tâm"
      ],
      answer: 0,
      explanation: "Phân loại dữ liệu (cốt lõi, quan trọng, dùng chung, dùng riêng, mở) là bước nền tảng trong vòng đời quản trị dữ liệu theo Luật Dữ liệu 60/2024/QH15 nhằm xác định chính xác chế độ bảo vệ, phân quyền và công bố chia sẻ.",
      memoryTip: "Quản trị dữ liệu chuẩn mực luôn bắt đầu từ 'Kiểm kê & Phân loại' trước khi quyết định mở hay khóa!"
    },

    // ==================== DOC13: Nghị định 165/2025/NĐ-CP ngày 30/6/2025 (18 câu: B2-116 đến B2-133) ====================
    {
      id: "B2-116",
      docId: "DOC13",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Nghị định số 165/2025/NĐ-CP quy định chi tiết một số điều và biện pháp thi hành Luật Dữ liệu được ban hành ngày nào và có hiệu lực từ ngày nào?",
      options: [
        "Ban hành ngày 03/7/2025 và có hiệu lực từ ngày 19/8/2025",
        "Ban hành ngày 22/10/2025 và có hiệu lực từ ngày 22/10/2025",
        "Ban hành ngày 30/6/2025 và có hiệu lực từ ngày 01/7/2025",
        "Ban hành ngày 30/11/2024 và có hiệu lực từ ngày 01/01/2025"
      ],
      answer: 2,
      explanation: "Nghị định số 165/2025/NĐ-CP được Chính phủ ban hành ngày 30/6/2025 và có hiệu lực thi hành từ ngày 01/7/2025, đồng bộ với ngày có hiệu lực của Luật Dữ liệu 60/2024/QH15.",
      memoryTip: "Luật Dữ liệu có hiệu lực 01/7/2025 → NĐ 165 ban hành sát nút 30/6/2025 để hiệu lực cùng ngày 01/7/2025!"
    },
    {
      id: "B2-117",
      docId: "DOC13",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo tiêu chí phân loại tại Nghị định số 165/2025/NĐ-CP, phạm vi của 'Dữ liệu cốt lõi' có bao gồm thông tin thuộc phạm vi bí mật nhà nước không?",
      options: [
        "Không bao gồm bí mật nhà nước (bí mật nhà nước được điều chỉnh theo pháp luật về bảo vệ bí mật nhà nước)",
        "Bao gồm toàn bộ tài liệu thuộc độ Tuyệt mật, Tối mật và Mật",
        "Chỉ bao gồm tài liệu bí mật nhà nước độ Mật, loại trừ độ Tuyệt mật",
        "Đồng nhất hoàn toàn khái niệm dữ liệu cốt lõi với bí mật nhà nước"
      ],
      answer: 0,
      explanation: "Nghị định 165/2025/NĐ-CP xác định dữ liệu cốt lõi là dữ liệu khi bị thu thập, sử dụng trái phép có thể gây tác động trực tiếp, nguy hiểm đến quốc phòng, an ninh, cơ yếu, đối ngoại, kinh tế vĩ mô, ổn định xã hội, sức khỏe và an toàn cộng đồng, nhưng KHÔNG bao gồm bí mật nhà nước.",
      memoryTip: "Bẫy kinh điển NĐ 165: Dữ liệu cốt lõi rất nghiêm ngặt nhưng KHÔNG bao gồm bí mật nhà nước!"
    },
    {
      id: "B2-118",
      docId: "DOC13",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Điều 10 Nghị định số 165/2025/NĐ-CP, thời điểm thực hiện công khai dữ liệu mở của cơ quan nhà nước được quy định như thế nào?",
      options: [
        "Chờ đủ 12 tháng sau khi kết thúc năm tài chính mới được xem xét công khai",
        "Thực hiện công khai ngay sau khi dữ liệu được phân loại là dữ liệu mở",
        "Chỉ công khai khi có đơn yêu cầu bằng văn bản của ít nhất 10 doanh nghiệp",
        "Chỉ công khai định kỳ 5 năm một lần gắn với tổng điều tra quốc gia"
      ],
      answer: 1,
      explanation: "Điều 10 Nghị định 165/2025/NĐ-CP quy định việc công khai dữ liệu mở của cơ quan nhà nước được thực hiện ngay sau khi dữ liệu được phân loại là dữ liệu mở.",
      memoryTip: "Điều 10 NĐ 165: Phân loại xong là dữ liệu mở → CÔNG KHAI NGAY!"
    },
    {
      id: "B2-119",
      docId: "DOC13",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Điều 10 Nghị định số 165/2025/NĐ-CP, các cơ quan nhà nước sau khi công bố danh mục dữ liệu mở do mình quản lý phải gửi danh mục đó về cơ quan nào để tổng hợp và đăng tải trên Cổng dữ liệu quốc gia?",
      options: [
        "Bộ Tài chính",
        "Bộ Nội vụ",
        "Bộ Tư pháp",
        "Bộ Công an"
      ],
      answer: 3,
      explanation: "Theo Điều 10 Nghị định 165/2025/NĐ-CP, các cơ quan nhà nước công bố danh mục dữ liệu mở do mình quản lý và gửi về Bộ Công an để tổng hợp, đăng tải thống nhất trên Cổng dữ liệu quốc gia.",
      memoryTip: "Cổng dữ liệu quốc gia & Trung tâm Dữ liệu quốc gia gắn với đầu mối quản lý nhà nước của BỘ CÔNG AN."
    },
    {
      id: "B2-120",
      docId: "DOC13",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Điều 10 Nghị định số 165/2025/NĐ-CP, hình thức nào sau đây thuộc các kênh công khai dữ liệu mở của cơ quan nhà nước?",
      options: [
        "Cổng dữ liệu quốc gia, cổng dữ liệu mở/CTTĐT bộ ngành địa phương và các hệ thống trung gian kết nối chia sẻ dữ liệu",
        "Chỉ niêm yết bản in giấy tại bảng tin nội bộ của phòng hành chính cơ quan",
        "Chỉ gửi riêng qua thư điện tử cá nhân cho các doanh nghiệp đăng ký trả phí",
        "Chỉ lưu trữ trên ổ cứng cục bộ để cán bộ nội bộ sao chép khi có yêu cầu"
      ],
      answer: 0,
      explanation: "Điều 10 Nghị định 165/2025/NĐ-CP quy định 3 nhóm kênh công khai dữ liệu mở: (1) Cổng dữ liệu quốc gia; (2) Cổng dữ liệu mở, cổng thông tin điện tử của bộ, ngành, địa phương và nền tảng khác; (3) Các hệ thống trung gian phục vụ kết nối, chia sẻ dữ liệu hoặc hình thức khác theo pháp luật.",
      memoryTip: "3 kênh công khai dữ liệu mở (Điều 10 NĐ 165): Cổng dữ liệu QG – Cổng/CTTĐT bộ/ngành/địa phương – Hệ thống trung gian."
    },
    {
      id: "B2-121",
      docId: "DOC13",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Nghị định số 165/2025/NĐ-CP, tiêu chí nhận diện 'Dữ liệu quan trọng' gắn liền với tác động nguy hiểm đến nhóm lĩnh vực kinh tế - xã hội nào sau đây?",
      options: [
        "Chỉ gắn với sở thích tiêu dùng cá nhân của một hộ gia đình riêng lẻ",
        "Chỉ gắn với thông tin quảng cáo sản phẩm giải trí phổ thông trên mạng xã hội",
        "Kinh tế vĩ mô, ngành kinh tế trọng yếu, tổng cung - cầu, tiền tệ, thương mại, xuất nhập khẩu và hàng hóa thiết yếu",
        "Chỉ gắn với tài liệu tham khảo học thuật đã xuất bản công khai trên báo chí"
      ],
      answer: 2,
      explanation: "Nghị định 165/2025/NĐ-CP quy định dữ liệu quan trọng là dữ liệu có thể gây tác động nguy hiểm đến sự phát triển, vận hành kinh tế vĩ mô, các ngành kinh tế trọng yếu quốc gia, tổng cung - tổng cầu, tiền tệ, thương mại, xuất nhập khẩu hoặc cung ứng hàng hóa, dịch vụ thiết yếu.",
      memoryTip: "Dữ liệu quan trọng (NĐ 165): kinh tế vĩ mô, ngành trọng yếu, cung-cầu, tiền tệ, thương mại, XNK, hàng hóa/dịch vụ thiết yếu."
    },
    {
      id: "B2-122",
      docId: "DOC13",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Nghị định số 165/2025/NĐ-CP, hoạt động nào sau đây được xếp vào hình thức chuyển, xử lý dữ liệu xuyên biên giới?",
      options: [
        "Sao lưu dữ liệu từ máy chủ chính sang máy chủ dự phòng đặt tại Trung tâm Dữ liệu quốc gia trong lãnh thổ Việt Nam",
        "Chia sẻ dữ liệu nội bộ giữa Sở Khoa học và Công nghệ với Ủy ban nhân dân tỉnh qua mạng truyền số liệu chuyên dùng",
        "Người dân nộp hồ sơ trực tuyến trên Cổng Dịch vụ công quốc gia tại Việt Nam",
        "Lưu trữ ngoài lãnh thổ VN, chia sẻ cho tổ chức/cá nhân nước ngoài hoặc xử lý trên đám mây có máy chủ ở nước ngoài"
      ],
      answer: 3,
      explanation: "Nghị định 165/2025/NĐ-CP nhận diện 3 hình thức chuyển, xử lý dữ liệu xuyên biên giới: (1) chuyển ra lưu trữ ngoài lãnh thổ VN; (2) cung cấp, chia sẻ cho tổ chức/cá nhân nước ngoài; (3) dùng nền tảng, phần mềm, đám mây có máy chủ ở nước ngoài xử lý dữ liệu của VN.",
      memoryTip: "3 hình thức xuyên biên giới NĐ 165: Lưu máy chủ nước ngoài – Chia sẻ cho chủ thể nước ngoài – Xử lý trên Cloud đặt ở nước ngoài."
    },
    {
      id: "B2-123",
      docId: "DOC13",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Nghị định số 165/2025/NĐ-CP, nhóm rủi ro nào cần được chủ quản hệ thống dữ liệu nhận diện và áp dụng biện pháp phòng ngừa tương ứng trong quá trình quản lý rủi ro xử lý dữ liệu?",
      options: [
        "Chỉ cần quan tâm rủi ro mất điện lưới cục bộ tại phòng máy chủ",
        "Rủi ro quyền riêng tư, an ninh mạng, lỗ hổng nhận dạng - quản lý truy cập và rủi ro chất lượng dữ liệu",
        "Chỉ cần quản lý rủi ro tỷ giá ngoại tệ khi nhập khẩu thiết bị mạng",
        "Chỉ cần quản lý rủi ro thời tiết đối với hệ thống cáp quang ngoài trời"
      ],
      answer: 1,
      explanation: "Nghị định 165/2025/NĐ-CP yêu cầu xác định toàn diện các rủi ro phát sinh khi xử lý dữ liệu như rủi ro xâm phạm quyền riêng tư, rủi ro an ninh mạng, lỗ hổng nhận dạng và quản lý truy cập (IAM), và rủi ro về chất lượng dữ liệu để triển khai biện pháp kiểm soát tương ứng.",
      memoryTip: "4 nhóm rủi ro xử lý dữ liệu (NĐ 165): Quyền riêng tư – An ninh mạng – Nhận dạng & truy cập – Chất lượng dữ liệu."
    },
    {
      id: "B2-124",
      docId: "DOC13",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Nghị định số 165/2025/NĐ-CP, việc thực hiện đánh giá tác động trước khi chuyển, xử lý dữ liệu cốt lõi hoặc dữ liệu quan trọng ra nước ngoài tập trung xem xét trọng tâm nào?",
      options: [
        "Chỉ xem xét mức chi phí thuê hạ tầng máy chủ ở nước ngoài có rẻ hơn trong nước hay không",
        "Tính hợp pháp, sự cần thiết và mức độ rủi ro đối với an ninh quốc gia, lợi ích công cộng và quyền chủ thể dữ liệu",
        "Chỉ xem xét thương hiệu và quy mô vốn điều lệ của doanh nghiệp cung cấp dịch vụ đám mây nước ngoài",
        "Chỉ đánh giá tốc độ đường truyền mạng giữa Việt Nam và máy chủ ở nước ngoài"
      ],
      answer: 1,
      explanation: "Đánh giá tác động theo NĐ 165/2025/NĐ-CP kiểm tra hai trụ cột: (1) tính hợp pháp và sự cần thiết của mục đích, phạm vi, phương pháp chuyển/xử lý; (2) quản trị rủi ro đối với an ninh quốc gia, quốc phòng, lợi ích công cộng và quyền lợi hợp pháp của chủ thể dữ liệu.",
      memoryTip: "Đánh giá tác động xuyên biên giới = Hợp pháp & Cần thiết + Quản trị rủi ro ANQG, lợi ích công, chủ thể dữ liệu."
    },
    {
      id: "B2-125",
      docId: "DOC13",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Trong công tác quản lý và công khai dữ liệu mở theo Nghị định số 165/2025/NĐ-CP, bên cạnh việc đăng tải danh mục dữ liệu mở, cơ quan nhà nước còn có trách nhiệm tương tác nào với người dân và doanh nghiệp?",
      options: [
        "Thu phí bản quyền cao đối với mọi lượt tải xuống tệp dữ liệu mở",
        "Chấm dứt mọi trách nhiệm cập nhật dữ liệu ngay sau khi đăng tải lần đầu tiên",
        "Cấm doanh nghiệp sử dụng dữ liệu mở để phát triển ứng dụng phục vụ cộng đồng",
        "Thiết lập cơ chế tiếp nhận phản hồi, đánh giá chất lượng và tính khả dụng của dữ liệu mở từ phía người dân, tổ chức"
      ],
      answer: 3,
      explanation: "Nghị định 165/2025/NĐ-CP yêu cầu cơ quan nhà nước không chỉ công bố danh mục dữ liệu mở mà còn phải thiết lập cơ chế tiếp nhận phản hồi, đánh giá chất lượng và tính khả dụng từ người dân, tổ chức để liên tục cải thiện dữ liệu mở.",
      memoryTip: "Dữ liệu mở không phải 'đăng rồi bỏ mặc' — phải có cơ chế TIẾP NHẬN PHẢN HỒI chất lượng & tính khả dụng!"
    },
    {
      id: "B2-126",
      docId: "DOC13",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Nghị định số 165/2025/NĐ-CP, nguyên tắc nào áp dụng đối với dữ liệu của cơ quan nhà nước khi rà soát để công khai dưới dạng dữ liệu mở?",
      options: [
        "Chỉ công khai dữ liệu đã cũ trên 10 năm không còn giá trị khai thác thực tiễn",
        "Mọi dữ liệu của cơ quan nhà nước đều mặc định đóng kín trừ khi có quyết định riêng của Quốc hội",
        "Mọi dữ liệu của cơ quan nhà nước không thuộc diện cấm hoặc hạn chế công khai theo luật định đều phải công khai mở",
        "Chỉ công khai dữ liệu dạng ảnh quét không thể xử lý bằng máy để tránh bị sao chép"
      ],
      answer: 2,
      explanation: "Theo Điều 10 NĐ 165/2025/NĐ-CP, dữ liệu của cơ quan nhà nước không thuộc diện cấm/hạn chế công khai (vì an ninh quốc gia, quyền riêng tư, bí mật thương mại...) phải được công bố công khai dưới dạng dữ liệu mở.",
      memoryTip: "Nguyên tắc mở NĐ 165: Không thuộc diện cấm/hạn chế theo luật → Công khai thành DỮ LIỆU MỞ."
    },
    {
      id: "B2-127",
      docId: "DOC13",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Nghị định số 165/2025/NĐ-CP phân định vai trò của Bộ Công an trong cơ chế đồng bộ dữ liệu về Cơ sở dữ liệu tổng hợp quốc gia như thế nào?",
      options: [
        "Chủ trì chính sách quản lý dữ liệu chủ đồng bộ về CSDL tổng hợp QG và thiết lập quy trình điều phối, giám sát dữ liệu",
        "Chỉ phụ trách lắp đặt đường dây điện và điều hòa không khí cho Trung tâm Dữ liệu quốc gia",
        "Giao toàn bộ quyền quản lý dữ liệu chủ quốc gia cho các hiệp hội doanh nghiệp phần mềm tự điều hành",
        "Chỉ quản lý dữ liệu dân cư, không tham gia kiểm tra, giám sát và phòng ngừa sự cố dữ liệu quốc gia"
      ],
      answer: 0,
      explanation: "NĐ 165/2025/NĐ-CP phân định rõ vai trò đầu mối quản lý nhà nước về dữ liệu của Bộ Công an: chủ trì chính sách quản lý dữ liệu chủ đồng bộ về CSDL tổng hợp QG, thiết lập quy trình xử lý/điều phối qua Nền tảng chia sẻ, điều phối dữ liệu, cùng công tác kiểm tra, giám sát, phòng ngừa sự cố.",
      memoryTip: "Bộ Công an = Đầu mối QLNN về dữ liệu, TTDLQG, CSDL tổng hợp QG và Cổng dữ liệu quốc gia."
    },
    {
      id: "B2-128",
      docId: "DOC13",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Nghị định số 165/2025/NĐ-CP, nghĩa vụ bắt buộc đối với các tổ chức, cá nhân khi được tiếp nhận, xử lý dữ liệu cốt lõi và dữ liệu quan trọng là gì?",
      options: [
        "Được toàn quyền chuyển nhượng lại cho bên thứ ba bất kỳ để tối đa hóa lợi nhuận kinh doanh",
        "Được phép lưu trữ không mã hóa trên các dịch vụ đám mây công cộng miễn phí ở nước ngoài",
        "Được tự động mở rộng mục đích sử dụng dữ liệu mà không cần xin phép cơ quan có thẩm quyền",
        "Tuân thủ tiêu chuẩn bảo vệ nghiêm ngặt và sử dụng đúng mục đích, phương thức, phạm vi được cơ quan có thẩm quyền cho phép"
      ],
      answer: 3,
      explanation: "NĐ 165/2025/NĐ-CP yêu cầu tổ chức, cá nhân tiếp nhận, xử lý dữ liệu cốt lõi và dữ liệu quan trọng phải áp dụng biện pháp bảo vệ nghiêm ngặt và chỉ được sử dụng đúng mục đích, phương thức và phạm vi được phép/thỏa thuận.",
      memoryTip: "Xử lý dữ liệu cốt lõi/quan trọng: Bảo vệ nghiêm ngặt + Đúng mục đích + Đúng phương thức + Đúng phạm vi!"
    },
    {
      id: "B2-129",
      docId: "DOC13",
      moduleId: "HP3",
      level: "van-dung",
      question: "Một doanh nghiệp cung cấp dịch vụ phân tích dữ liệu tại tỉnh Khánh Hòa dự định tải bộ dữ liệu thuộc Danh mục dữ liệu quan trọng lên một nền tảng điện toán đám mây có máy chủ đặt tại nước ngoài để chạy mô hình tính toán rồi tải kết quả về. Theo Nghị định số 165/2025/NĐ-CP, hành động này có phải thực hiện quy trình chuyển, xử lý dữ liệu xuyên biên giới không?",
      options: [
        "Không phải thực hiện vì doanh nghiệp chỉ xử lý tạm thời rồi xóa dữ liệu trên đám mây nước ngoài",
        "Có, vì xử lý dữ liệu Việt Nam trên đám mây đặt máy chủ ở nước ngoài thuộc diện xuyên biên giới và phải đánh giá tác động",
        "Không phải thực hiện nếu doanh nghiệp đã trả đầy đủ phí thuê bao cho nhà cung cấp đám mây quốc tế",
        "Chỉ phải thực hiện nếu thời gian lưu trữ trên máy chủ nước ngoài kéo dài trên 03 năm"
      ],
      answer: 1,
      explanation: "Theo NĐ 165/2025/NĐ-CP, việc sử dụng nền tảng, dịch vụ công nghệ (đám mây, phần mềm) có máy chủ đặt ở nước ngoài để xử lý dữ liệu của Việt Nam thuộc phạm vi chuyển, xử lý dữ liệu xuyên biên giới; với dữ liệu quan trọng bắt buộc thực hiện đánh giá tác động và kiểm soát chặt chẽ.",
      memoryTip: "Dù chỉ đẩy dữ liệu quan trọng lên Cloud máy chủ nước ngoài để tính toán tạm → VẪN LÀ xử lý dữ liệu xuyên biên giới!"
    },
    {
      id: "B2-130",
      docId: "DOC13",
      moduleId: "HP3",
      level: "van-dung",
      question: "Sở Khoa học và Công nghệ tỉnh Khánh Hòa hoàn thành phân loại bộ dữ liệu danh mục các nhiệm vụ nghiên cứu khoa học ứng dụng đã nghiệm thu không chứa bí mật nhà nước, không chứa bí mật thương mại hay dữ liệu cá nhân nhạy cảm thành 'dữ liệu mở'. Căn cứ Điều 10 Nghị định số 165/2025/NĐ-CP, bước triển khai tiếp theo đúng quy định là gì?",
      options: [
        "Công khai ngay trên cổng dữ liệu địa phương và Cổng dữ liệu quốc gia, gửi danh mục về Bộ Công an và mở kênh phản hồi",
        "Cất giữ bộ dữ liệu mở trong mạng nội bộ thêm 12 tháng rồi mới trình xin ý kiến công khai",
        "Chỉ cung cấp dữ liệu mở cho các viện nghiên cứu công lập, từ chối doanh nghiệp tư nhân tiếp cận",
        "Xóa bỏ thông tin mô tả bộ dữ liệu để tránh phát sinh phản hồi chỉnh sửa từ cộng đồng"
      ],
      answer: 0,
      explanation: "Điều 10 NĐ 165/2025/NĐ-CP quy định rõ trình tự: công khai ngay sau khi phân loại là dữ liệu mở qua các cổng/nền tảng quy định, gửi danh mục về Bộ Công an để tổng hợp đăng trên Cổng dữ liệu quốc gia và có cơ chế tiếp nhận phản hồi từ người dân, tổ chức.",
      memoryTip: "4 bước chuẩn cho dữ liệu mở (Điều 10 NĐ 165): Phân loại → Công khai ngay → Gửi danh mục về Bộ Công an → Tiếp nhận phản hồi."
    },
    {
      id: "B2-131",
      docId: "DOC13",
      moduleId: "HP3",
      level: "van-dung",
      question: "Khi đánh giá rủi ro đối với một cơ sở dữ liệu dùng chung cấp tỉnh trước khi kết nối đồng bộ về Cơ sở dữ liệu tổng hợp quốc gia theo Nghị định số 165/2025/NĐ-CP, cán bộ kỹ thuật phát hiện nhiều tài khoản quản trị đang dùng chung một mật khẩu và chưa phân tách quyền đọc/ghi. Lỗ hổng này thuộc nhóm rủi ro nào và cần khắc phục ra sao?",
      options: [
        "Thuộc rủi ro thiên tai, chỉ cần bổ sung nguồn điện dự phòng cho phòng máy chủ",
        "Không phải rủi ro dữ liệu vì tài khoản chỉ lưu hành giữa các cán bộ trong cùng phòng ban",
        "Thuộc lỗ hổng nhận dạng - quản lý truy cập và rủi ro ANM; phải cấp tài khoản định danh riêng, phân quyền và lưu nhật ký",
        "Chỉ cần yêu cầu cán bộ hứa không tiết lộ mật khẩu dùng chung ra bên ngoài cơ quan"
      ],
      answer: 2,
      explanation: "Việc dùng chung tài khoản quản trị và không phân tách quyền là điển hình của lỗ hổng nhận dạng, quản lý truy cập và rủi ro an ninh mạng theo NĐ 165/2025/NĐ-CP, cần khắc phục bằng tài khoản định danh cá nhân, phân quyền chặt chẽ và nhật ký truy vết.",
      memoryTip: "Dùng chung mật khẩu quản trị = Lỗ hổng nhận dạng & quản lý truy cập → Khắc phục bằng định danh cá nhân + phân quyền + log."
    },
    {
      id: "B2-132",
      docId: "DOC13",
      moduleId: "HP3",
      level: "van-dung",
      question: "Một đơn vị đề nghị xếp toàn bộ tài liệu đóng dấu 'Tối mật' của cơ quan vào nhóm 'Dữ liệu cốt lõi' để quản lý hoàn toàn theo quy trình của Nghị định số 165/2025/NĐ-CP. Là viên chức CNTT hạng III tham mưu, bạn cần góp ý như thế nào cho chính xác?",
      options: [
        "Đồng ý hoàn toàn vì dữ liệu cốt lõi bao gồm cả tài liệu Tối mật và Tuyệt mật",
        "Góp ý điều chỉnh vì dữ liệu cốt lõi không bao gồm bí mật nhà nước; tài liệu Tối mật phải theo pháp luật bảo vệ BMNN",
        "Đề nghị hạ cấp tài liệu Tối mật xuống thành dữ liệu mở để dễ đồng bộ lên Cổng dữ liệu quốc gia",
        "Đề nghị chuyển tài liệu Tối mật sang nhóm dữ liệu quan trọng để áp dụng mức bảo vệ nhẹ hơn"
      ],
      answer: 1,
      explanation: "Theo NĐ 165/2025/NĐ-CP, phạm vi dữ liệu cốt lõi loại trừ bí mật nhà nước. Mọi thông tin thuộc danh mục bí mật nhà nước (Tuyệt mật, Tối mật, Mật) bắt buộc tuân thủ pháp luật chuyên ngành về bảo vệ bí mật nhà nước.",
      memoryTip: "Tài liệu đóng dấu Mật/Tối mật/Tuyệt mật → Luật Bảo vệ BMNN, KHÔNG gộp vào 'dữ liệu cốt lõi' theo NĐ 165!"
    },
    {
      id: "B2-133",
      docId: "DOC13",
      moduleId: "HP3",
      level: "van-dung",
      question: "Người dân phản ánh trên cổng dữ liệu mở địa phương rằng một tập dữ liệu mở về danh sách phòng thí nghiệm đạt chuẩn đang chứa thông tin địa chỉ cũ đã giải thể từ 2 năm trước, gây sai lệch khi doanh nghiệp tra cứu. Theo tinh thần Nghị định số 165/2025/NĐ-CP, cơ quan chủ quản dữ liệu cần xử lý như thế nào?",
      options: [
        "Gỡ bỏ vĩnh viễn chuyên mục dữ liệu mở để không còn nhận phản ánh từ người dân",
        "Từ chối tiếp nhận phản ánh vì dữ liệu mở được cung cấp miễn phí nên cơ quan không có trách nhiệm cập nhật",
        "Yêu cầu người dân tự nộp hồ sơ giấy kiểm chứng mới xem xét sửa đổi vào năm sau",
        "Tiếp nhận phản hồi, đối soát dữ liệu gốc, kịp thời làm sạch cập nhật và công bố phiên bản mới bảo đảm tính chính xác"
      ],
      answer: 3,
      explanation: "NĐ 165/2025/NĐ-CP yêu cầu cơ quan nhà nước bảo đảm chất lượng dữ liệu (chính xác, kịp thời) và vận hành cơ chế tiếp nhận phản hồi của người dân, tổ chức để rà soát, cập nhật nâng cao chất lượng và tính khả dụng của dữ liệu mở.",
      memoryTip: "Phản hồi về dữ liệu mở sai/cũ → Tiếp nhận, kiểm chứng dữ liệu gốc và cập nhật kịp thời để giữ uy tín dữ liệu công!"
    },

    // ==================== DOC14: Nghị định 363/2026/NĐ-CP ngày 19/9/2026 (12 câu: B2-134 đến B2-145) ====================
    {
      id: "B2-134",
      docId: "DOC14",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Nghị định số 363/2026/NĐ-CP quy định xử phạt vi phạm hành chính trong lĩnh vực dữ liệu được ban hành ngày nào và có hiệu lực thi hành từ ngày nào?",
      options: [
        "Ban hành ngày 19/9/2026 và có hiệu lực thi hành từ ngày 11/11/2026",
        "Ban hành ngày 19/8/2026 và có hiệu lực thi hành từ ngày 01/10/2026",
        "Ban hành ngày 01/7/2026 và có hiệu lực thi hành từ ngày 01/9/2026",
        "Ban hành ngày 19/9/2026 và có hiệu lực thi hành từ ngày 01/01/2027"
      ],
      answer: 0,
      explanation: "Nghị định số 363/2026/NĐ-CP được Chính phủ ban hành ngày 19/9/2026 và có hiệu lực thi hành kể từ ngày 11/11/2026.",
      memoryTip: "NĐ 363/2026: ký ngày đẹp 19/9/2026, hiệu lực ngày đôi 11/11/2026."
    },
    {
      id: "B2-135",
      docId: "DOC14",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Nghị định số 363/2026/NĐ-CP, mức phạt tiền tối đa đối với một hành vi vi phạm hành chính trong lĩnh vực dữ liệu áp dụng cho cá nhân và tổ chức (trừ trường hợp quy định riêng) là bao nhiêu?",
      options: [
        "Cá nhân tối đa 50 triệu đồng; tổ chức tối đa 100 triệu đồng",
        "Cá nhân tối đa 200 triệu đồng; tổ chức tối đa 400 triệu đồng",
        "Cá nhân tối đa 75 triệu đồng; tổ chức tối đa 150 triệu đồng",
        "Cá nhân tối đa 100 triệu đồng; tổ chức tối đa 200 triệu đồng (gấp 02 lần cá nhân)"
      ],
      answer: 3,
      explanation: "Nghị định 363/2026/NĐ-CP quy định mức phạt tiền tối đa đối với một hành vi vi phạm hành chính trong lĩnh vực dữ liệu của cá nhân là 100.000.000 đồng; đối với tổ chức bằng 02 lần cá nhân (tối đa 200.000.000 đồng), trừ một số trường hợp đặc thù quy định mức riêng trực tiếp với tổ chức.",
      memoryTip: "Trần phạt tiền NĐ 363: Cá nhân ≤ 100 triệu; Tổ chức = 2× cá nhân (≤ 200 triệu)."
    },
    {
      id: "B2-136",
      docId: "DOC14",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Nghị định số 363/2026/NĐ-CP, thời hiệu xử phạt vi phạm hành chính trong lĩnh vực dữ liệu là bao lâu?",
      options: [
        "06 tháng",
        "01 năm",
        "02 năm",
        "05 năm"
      ],
      answer: 1,
      explanation: "Nghị định số 363/2026/NĐ-CP quy định thời hiệu xử phạt vi phạm hành chính trong lĩnh vực dữ liệu là 01 năm theo đúng quy định của pháp luật xử lý vi phạm hành chính.",
      memoryTip: "Phân biệt thời hiệu: Kỷ luật viên chức (Luật 129/2025) là 5–10 năm, còn xử phạt VPHC lĩnh vực dữ liệu (NĐ 363/2026) là 01 năm!"
    },
    {
      id: "B2-137",
      docId: "DOC14",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Điều 4 Nghị định số 363/2026/NĐ-CP, các hình thức xử phạt chính đối với vi phạm hành chính trong lĩnh vực dữ liệu bao gồm những hình thức nào?",
      options: [
        "Khiển trách và buộc thôi việc",
        "Phạt tiền và đình chỉ hoạt động vĩnh viễn",
        "Cảnh cáo và phạt tiền",
        "Tịch thu phương tiện và trục xuất"
      ],
      answer: 2,
      explanation: "Điều 4 Nghị định 363/2026/NĐ-CP quy định 02 hình thức xử phạt chính là Cảnh cáo và Phạt tiền; còn tước quyền sử dụng giấy phép/chứng chỉ có thời hạn, tịch thu tang vật phương tiện, đình chỉ có thời hạn hoạt động và trục xuất là hình thức xử phạt bổ sung.",
      memoryTip: "Xử phạt CHÍNH (Điều 4 NĐ 363) chỉ có 2 hình thức: Cảnh cáo & Phạt tiền."
    },
    {
      id: "B2-138",
      docId: "DOC14",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Nghị định số 363/2026/NĐ-CP, các chức danh có thẩm quyền xử phạt vi phạm hành chính trong lĩnh vực dữ liệu tập trung chủ yếu vào nhóm lực lượng nào?",
      options: [
        "Chỉ giao duy nhất cho Thanh tra Bộ Tài chính trên phạm vi cả nước",
        "Chỉ giao cho Tòa án nhân dân các cấp và Viện kiểm sát nhân dân tối cao",
        "Giao cho hiệp hội doanh nghiệp công nghệ thông tin và sàn giao dịch dữ liệu",
        "Các chức danh thuộc Công an nhân dân, Thanh tra và Chủ tịch Ủy ban nhân dân các cấp"
      ],
      answer: 3,
      explanation: "Chương III Nghị định 363/2026/NĐ-CP phân định thẩm quyền lập biên bản và xử phạt vi phạm hành chính chủ yếu cho các chức danh thuộc Công an nhân dân, Thanh tra và Chủ tịch Ủy ban nhân dân các cấp.",
      memoryTip: "Bộ ba thẩm quyền xử phạt NĐ 363: Công an nhân dân – Thanh tra – Chủ tịch UBND các cấp."
    },
    {
      id: "B2-139",
      docId: "DOC14",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Phạm vi phân định ranh giới pháp lý giữa Nghị định số 363/2026/NĐ-CP với các nghị định xử phạt chuyên ngành liên quan được xác định như thế nào?",
      options: [
        "Không điều chỉnh các hành vi vi phạm hành chính đã thuộc phạm vi Nghị định xử phạt lĩnh vực ANM và bảo vệ DLCN",
        "Nghị định 363/2026/NĐ-CP thay thế hoàn toàn mọi quy định xử phạt trong lĩnh vực an ninh mạng, viễn thông và bảo vệ dữ liệu cá nhân",
        "Một hành vi vi phạm về dữ liệu cá nhân sẽ bị xử phạt đồng thời hai lần theo cả hai nghị định",
        "Nghị định 363/2026/NĐ-CP chỉ áp dụng đối với hành vi vi phạm phát sinh ở khu vực doanh nghiệp có vốn nước ngoài"
      ],
      answer: 0,
      explanation: "Để tránh chồng chéo pháp luật, NĐ 363/2026/NĐ-CP loại trừ rõ các hành vi vi phạm hành chính đã thuộc phạm vi điều chỉnh của Nghị định về xử phạt vi phạm hành chính trong lĩnh vực an ninh mạng và bảo vệ dữ liệu cá nhân.",
      memoryTip: "Ranh giới rõ ràng: NĐ 363 KHÔNG xử phạt các hành vi đã thuộc NĐ xử phạt lĩnh vực ANM & bảo vệ dữ liệu cá nhân."
    },
    {
      id: "B2-140",
      docId: "DOC14",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Nghị định số 363/2026/NĐ-CP, đối tượng nào sau đây khi vi phạm hành chính trong lĩnh vực dữ liệu được áp dụng mức phạt tiền như đối với 'cá nhân'?",
      options: [
        "Doanh nghiệp nhà nước, công ty cổ phần và tổ chức tín dụng",
        "Hợp tác xã và liên hiệp hợp tác xã",
        "Hộ kinh doanh, hộ gia đình và cộng đồng dân cư",
        "Cơ quan nhà nước có hành vi vi phạm không thuộc nhiệm vụ quản lý nhà nước được giao"
      ],
      answer: 2,
      explanation: "Theo NĐ 363/2026/NĐ-CP, doanh nghiệp, hợp tác xã, tổ chức tín dụng và cơ quan nhà nước (khi vi phạm không thuộc nhiệm vụ QLNN được giao) bị xử phạt theo mức của tổ chức; riêng hộ kinh doanh, hộ gia đình và cộng đồng dân cư áp dụng mức phạt tiền như đối với cá nhân.",
      memoryTip: "Nhớ nhóm '3 Hộ/Cộng đồng' phạt như CÁ NHÂN: Hộ kinh doanh – Hộ gia đình – Cộng đồng dân cư."
    },
    {
      id: "B2-141",
      docId: "DOC14",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Trong các biện pháp chế tài tại Nghị định số 363/2026/NĐ-CP, phương án nào sau đây liệt kê đúng các 'biện pháp khắc phục hậu quả' (không nhầm với hình thức xử phạt bổ sung)?",
      options: [
        "Tước quyền sử dụng giấy phép có thời hạn và trục xuất người nước ngoài",
        "Buộc khôi phục dữ liệu/hồ sơ nhật ký, buộc xóa dữ liệu trái phép, gỡ bỏ phần mềm vi phạm và nộp lại lợi bất hợp pháp",
        "Đình chỉ có thời hạn hoạt động chuyển, xử lý dữ liệu xuyên biên giới từ 03 đến 12 tháng",
        "Cảnh cáo công khai và tịch thu toàn bộ tang vật, phương tiện vi phạm"
      ],
      answer: 1,
      explanation: "NĐ 363/2026/NĐ-CP quy định lên tới 18 nhóm biện pháp khắc phục hậu quả bắt đầu bằng chữ 'Buộc...' (buộc khôi phục tình trạng ban đầu/dữ liệu, buộc bổ sung hồ sơ/nhật ký, buộc xóa/tiêu hủy dữ liệu trái phép, gỡ bỏ phần mềm vi phạm, buộc nộp lại số lợi bất hợp pháp). Còn tước giấy phép, tịch thu, đình chỉ có thời hạn, trục xuất là hình thức xử phạt bổ sung.",
      memoryTip: "Mẹo phân biệt nhanh: Hình thức bổ sung = Tước / Tịch thu / Đình chỉ / Trục xuất; Khắc phục hậu quả = 'Buộc...' (khôi phục, xóa, nộp lại lợi bất hợp pháp)."
    },
    {
      id: "B2-142",
      docId: "DOC14",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Điểm đổi mới hiện đại về thủ tục thực thi xử phạt được ghi nhận tại Nghị định số 363/2026/NĐ-CP phù hợp với bối cảnh chuyển đổi số là gì?",
      options: [
        "Bắt buộc mọi biên bản vi phạm phải viết tay bằng mực xanh trên mẫu giấy in sẵn",
        "Bỏ hoàn toàn thủ tục lập biên bản vi phạm và chuyển sang nhắc nhở qua điện thoại",
        "Chỉ cho phép tổ chức vi phạm khiếu nại trực tiếp tại trụ sở Bộ Công an ở Hà Nội",
        "Cho phép lập biên bản, xác minh và ban hành quyết định xử phạt vi phạm hành chính trên môi trường điện tử"
      ],
      answer: 3,
      explanation: "NĐ 363/2026/NĐ-CP quy định linh hoạt cho phép lập biên bản, xác minh tình tiết vụ việc và ban hành quyết định xử phạt trên môi trường điện tử, đồng bộ với Luật Giao dịch điện tử và Luật Chuyển đổi số.",
      memoryTip: "Xử phạt lĩnh vực dữ liệu cũng số hóa: Lập biên bản + xác minh + ra quyết định trên MÔI TRƯỜNG ĐIỆN TỬ!"
    },
    {
      id: "B2-143",
      docId: "DOC14",
      moduleId: "HP3",
      level: "van-dung",
      question: "Một doanh nghiệp vận hành nền tảng trung gian dữ liệu thực hiện hành vi vi phạm nghiêm trọng quy định về chuyển, xử lý dữ liệu xuyên biên giới và bị cơ quan có thẩm quyền xử phạt theo Nghị định số 363/2026/NĐ-CP. Ngoài phạt tiền theo mức áp dụng cho tổ chức, hình thức xử phạt bổ sung đặc thù nào có thể bị áp dụng?",
      options: [
        "Buộc giải thể doanh nghiệp ngay lập tức mà không qua thủ tục thanh tra, xác minh",
        "Xử lý kỷ luật buộc thôi việc đối với toàn bộ cổ đông góp vốn của doanh nghiệp",
        "Đình chỉ có thời hạn hoạt động chuyển, xử lý dữ liệu xuyên biên giới (03 đến 12 tháng), tước giấy phép hoặc tịch thu phương tiện",
        "Phạt cảnh cáo bằng lời nói vì vi phạm xuyên biên giới không áp dụng hình thức xử phạt bổ sung"
      ],
      answer: 2,
      explanation: "Theo NĐ 363/2026/NĐ-CP, tùy tính chất và mức độ vi phạm, tổ chức vi phạm quy định về chuyển, xử lý dữ liệu xuyên biên giới có thể bị áp dụng hình thức xử phạt bổ sung như đình chỉ có thời hạn hoạt động chuyển, xử lý dữ liệu xuyên biên giới (03–12 tháng), tước giấy phép hoặc tịch thu tang vật, phần mềm vi phạm.",
      memoryTip: "Vi phạm chuyển dữ liệu xuyên biên giới → Có thể bị đình chỉ hoạt động xuyên biên giới có thời hạn (3–12 tháng)!"
    },
    {
      id: "B2-144",
      docId: "DOC14",
      moduleId: "HP3",
      level: "van-dung",
      question: "Một cơ quan nhà nước thực hiện hợp đồng dịch vụ thương mại có thu ngoài nhiệm vụ quản lý nhà nước được giao và xảy ra hành vi khai thác, chia sẻ dữ liệu trái quy định trong phạm vi Nghị định số 363/2026/NĐ-CP. Cơ quan này có thuộc đối tượng tổ chức bị xử phạt vi phạm hành chính không?",
      options: [
        "Có, vì cơ quan nhà nước có hành vi vi phạm không thuộc nhiệm vụ quản lý nhà nước được giao vẫn bị xử phạt như tổ chức",
        "Không, vì mọi cơ quan nhà nước đều được miễn trừ tuyệt đối xử phạt vi phạm hành chính trong mọi hoạt động",
        "Chỉ áp dụng mức phạt tiền của hộ gia đình bằng một nửa mức phạt đối với tổ chức",
        "Chỉ được nhắc nhở nội bộ mà không được áp dụng bất kỳ biện pháp khắc phục hậu quả nào"
      ],
      answer: 0,
      explanation: "Nghị định 363/2026/NĐ-CP quy định rõ nhóm 'tổ chức bị xử phạt' bao gồm cả cơ quan nhà nước nếu có hành vi vi phạm không thuộc nhiệm vụ quản lý nhà nước được giao.",
      memoryTip: "CQNN vi phạm NGOÀI nhiệm vụ quản lý nhà nước được giao → Vẫn bị xử phạt như một TỔ CHỨC theo NĐ 363!"
    },
    {
      id: "B2-145",
      docId: "DOC14",
      moduleId: "HP3",
      level: "van-dung",
      question: "Một hộ kinh doanh dịch vụ tin học bị phát hiện thu thập, lưu trữ trái phép dữ liệu và thu lợi bất hợp pháp từ việc cung cấp lại dữ liệu đó trong phạm vi điều chỉnh của Nghị định số 363/2026/NĐ-CP. Nhận định nào sau đây đúng về nguyên tắc áp dụng chế tài đối với hộ kinh doanh này?",
      options: [
        "Áp dụng mức phạt tiền gấp 02 lần mức phạt cá nhân như doanh nghiệp cổ phần và miễn nộp lại số lợi bất hợp pháp",
        "Chỉ áp dụng hình thức trục xuất vì đây là vi phạm nghiêm trọng về dữ liệu",
        "Không thể xử phạt vì Nghị định 363/2026/NĐ-CP không điều chỉnh hộ kinh doanh",
        "Phạt tiền theo mức áp dụng cho cá nhân, kèm biện pháp khắc phục như buộc xóa dữ liệu trái phép và nộp lại lợi bất hợp pháp"
      ],
      answer: 3,
      explanation: "Theo NĐ 363/2026/NĐ-CP, hộ kinh doanh vi phạm bị áp dụng mức phạt tiền như cá nhân; đồng thời vẫn bị buộc thực hiện các biện pháp khắc phục hậu quả tương ứng như xóa, tiêu hủy dữ liệu trái phép và nộp lại số lợi bất hợp pháp.",
      memoryTip: "Hộ kinh doanh = Mức phạt như CÁ NHÂN + Đầy đủ biện pháp khắc phục hậu quả (xóa dữ liệu trái phép, nộp lại lợi bất hợp pháp)."
    },

    // ==================== DOC15: Nghị định 194/2025/NĐ-CP ngày 03/7/2025 (20 câu: B2-146 đến B2-165) ====================
    {
      id: "B2-146",
      docId: "DOC15",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Nghị định số 194/2025/NĐ-CP ngày 03/7/2025 của Chính phủ quy định chi tiết một số điều của đạo luật nào về cơ sở dữ liệu quốc gia, kết nối và chia sẻ dữ liệu, dữ liệu mở phục vụ giao dịch điện tử của cơ quan nhà nước?",
      options: [
        "Luật Công nghệ thông tin năm 2006",
        "Luật Giao dịch điện tử năm 2023",
        "Luật An ninh mạng năm 2025",
        "Luật Viễn thông năm 2023"
      ],
      answer: 1,
      explanation: "Nghị định số 194/2025/NĐ-CP (ban hành ngày 03/7/2025, hiệu lực từ 19/8/2025) quy định chi tiết một số điều của Luật Giao dịch điện tử năm 2023 về CSDL quốc gia, kết nối và chia sẻ dữ liệu, dữ liệu mở phục vụ giao dịch điện tử của cơ quan nhà nước.",
      memoryTip: "Phân biệt luật mẹ: NĐ 165/2025 → dưới Luật Dữ liệu 2024; NĐ 194/2025 → dưới Luật Giao dịch điện tử 2023!"
    },
    {
      id: "B2-147",
      docId: "DOC15",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Nghị định số 194/2025/NĐ-CP có hiệu lực thi hành kể từ ngày nào?",
      options: [
        "Ngày 03/7/2025",
        "Ngày 01/7/2025",
        "Ngày 19/8/2025",
        "Ngày 22/10/2025"
      ],
      answer: 2,
      explanation: "Nghị định số 194/2025/NĐ-CP được Chính phủ ban hành ngày 03/7/2025 và chính thức có hiệu lực thi hành kể từ ngày 19/8/2025.",
      memoryTip: "Mốc lịch sử dễ nhớ: NĐ 194/2025 có hiệu lực đúng ngày Cách mạng Tháng Tám 19/8/2025!"
    },
    {
      id: "B2-148",
      docId: "DOC15",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Nghị định số 194/2025/NĐ-CP, một cơ sở dữ liệu quốc gia đã nằm trong Danh mục cơ sở dữ liệu quốc gia nhưng không được triển khai xây dựng trong thời hạn bao lâu kể từ thời điểm phê duyệt sẽ mặc định bị loại khỏi Danh mục?",
      options: [
        "05 năm",
        "02 năm",
        "03 năm",
        "10 năm"
      ],
      answer: 0,
      explanation: "Nghị định 194/2025/NĐ-CP quy định rõ nhằm chống tình trạng quy hoạch treo: CSDLQG đã nằm trong Danh mục nhưng không được triển khai xây dựng trong thời hạn 05 năm kể từ thời điểm phê duyệt sẽ mặc định bị loại khỏi Danh mục CSDLQG.",
      memoryTip: "Con số vàng NĐ 194: Quá 05 năm không triển khai xây dựng → Mặc định LOẠI khỏi Danh mục CSDLQG!"
    },
    {
      id: "B2-149",
      docId: "DOC15",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo nguyên tắc kết nối, chia sẻ dữ liệu trong cơ quan nhà nước tại Nghị định số 194/2025/NĐ-CP, đối với dữ liệu sử dụng chung và dữ liệu mở trong cơ quan nhà nước khi có đề nghị phục vụ quản lý nhà nước thì xử lý như thế nào?",
      options: [
        "Tùy từng cơ quan quản lý tự quyết định có chia sẻ hay không mà không cần nêu lý do",
        "Chỉ chia sẻ khi cơ quan đề nghị thanh toán đầy đủ chi phí mua dữ liệu thương mại",
        "Chỉ chia sẻ sau khi có nghị quyết riêng của Quốc hội cho từng lần truy xuất",
        "Mặc định phải được chia sẻ; trường hợp từ chối chia sẻ dữ liệu phải trả lời bằng văn bản, nêu rõ lý do và căn cứ pháp luật"
      ],
      answer: 3,
      explanation: "Một trong những nguyên tắc cốt lõi của NĐ 194/2025/NĐ-CP là chia sẻ mặc định đối với dữ liệu dùng chung, dữ liệu mở phục vụ quản lý nhà nước; nếu từ chối thì bắt buộc trả lời bằng văn bản, nêu rõ lý do và căn cứ pháp luật.",
      memoryTip: "Hai vế thuộc lòng NĐ 194: 'Chia sẻ là MẶC ĐỊNH' + 'Từ chối phải bằng VĂN BẢN nêu rõ lý do & căn cứ pháp luật'!"
    },
    {
      id: "B2-150",
      docId: "DOC15",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Nghị định số 194/2025/NĐ-CP, 'Dữ liệu chủ' được định nghĩa chính xác là loại dữ liệu nào sau đây?",
      options: [
        "Dữ liệu báo cáo thống kê tổng hợp cuối năm trình Hội đồng nhân dân tỉnh",
        "Tệp tin nhật ký hệ thống ghi lại lịch sử đăng nhập của quản trị viên mạng",
        "Dữ liệu gốc chứa thông tin cơ bản nhất mô tả đối tượng cụ thể, làm cơ sở tham chiếu và đồng bộ giữa các CSDL",
        "Dữ liệu sao lưu định kỳ lưu giữ trên băng từ dự phòng ngoại tuyến"
      ],
      answer: 2,
      explanation: "Nghị định 194/2025/NĐ-CP định nghĩa dữ liệu chủ là dữ liệu gốc chứa thông tin cơ bản nhất mô tả một đối tượng cụ thể, đóng vai trò làm cơ sở tham chiếu và đồng bộ giữa các cơ sở dữ liệu hoặc tập dữ liệu khác nhau.",
      memoryTip: "Dữ liệu chủ = Dữ liệu gốc mô tả thông tin CƠ BẢN NHẤT của đối tượng để các CSDL khác THAM CHIẾU, ĐỒNG BỘ."
    },
    {
      id: "B2-151",
      docId: "DOC15",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Nghị định số 194/2025/NĐ-CP, mô hình kết nối, chia sẻ dữ liệu nào được ưu tiên hàng đầu trong cơ quan nhà nước?",
      options: [
        "Kết nối điểm - điểm trực tiếp giữa tất cả các máy chủ phần mềm chuyên ngành với nhau",
        "Ưu tiên kết nối qua các hệ thống trung gian (nền tảng tích hợp, chia sẻ dữ liệu quốc gia và hạ tầng cấp bộ, cấp tỉnh)",
        "Sao chép dữ liệu ra ổ cứng di động rồi bàn giao trực tiếp qua đường văn thư",
        "Gửi tệp bảng tính qua thư điện tử cá nhân miễn phí của công chức xử lý hồ sơ"
      ],
      answer: 1,
      explanation: "Nghị định 194/2025/NĐ-CP quy định ưu tiên kết nối, chia sẻ dữ liệu thông qua các hệ thống trung gian (Nền tảng tích hợp, chia sẻ dữ liệu quốc gia và hạ tầng kết nối, chia sẻ cấp bộ, cấp tỉnh theo Khung kiến trúc tổng thể quốc gia số).",
      memoryTip: "Ưu tiên số 1 khi kết nối: Đi qua HỆ THỐNG TRUNG GIAN (không tự ý nối thẳng bừa bãi)!"
    },
    {
      id: "B2-152",
      docId: "DOC15",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Nghị định số 194/2025/NĐ-CP, để công bố dữ liệu mở, cơ quan nhà nước phải thực hiện khai báo thông tin đăng ký công bố dữ liệu mở trực tuyến trên nền tảng nào?",
      options: [
        "Hệ thống mạng xã hội phổ biến có nhiều người dùng nhất",
        "Trang thông tin điện tử của các doanh nghiệp viễn thông địa phương",
        "Hệ thống thư viện số của các trường đại học công lập",
        "Cổng dữ liệu quốc gia"
      ],
      answer: 3,
      explanation: "Nghị định 194/2025/NĐ-CP quy định các cơ quan nhà nước phải thực hiện khai báo thông tin đăng ký công bố dữ liệu mở trực tuyến trên Cổng dữ liệu quốc gia nhằm quản lý tập trung, minh bạch và dễ tra cứu.",
      memoryTip: "Khai báo đăng ký công bố dữ liệu mở trực tuyến → Trên CỔNG DỮ LIỆU QUỐC GIA."
    },
    {
      id: "B2-153",
      docId: "DOC15",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Nghị định số 194/2025/NĐ-CP, cơ quan nào chủ trì, phối hợp quy định chi tiết về chi phí thực tế phục vụ cho việc in, sao, chụp, gửi thông tin bằng phương tiện điện tử hoặc chi phí kết nối liên quan theo quy định?",
      options: [
        "Bộ Tài chính",
        "Bộ Nội vụ",
        "Bộ Ngoại giao",
        "Bộ Giáo dục và Đào tạo"
      ],
      answer: 0,
      explanation: "Nghị định 194/2025/NĐ-CP giao Bộ Tài chính chủ trì, phối hợp với các cơ quan liên quan quy định chi tiết về chi phí thực tế phục vụ in, sao, chụp, gửi thông tin bằng phương tiện điện tử theo quy định.",
      memoryTip: "Quy định về chi phí thực tế (in, sao, chụp, gửi điện tử) → Chức năng của BỘ TÀI CHÍNH."
    },
    {
      id: "B2-154",
      docId: "DOC15",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Nghị định số 194/2025/NĐ-CP, tiêu chuẩn cơ bản để một cơ sở dữ liệu được đưa vào Danh mục cơ sở dữ liệu quốc gia bao gồm những yếu tố nào?",
      options: [
        "Phục vụ quản trị/hoạch định chính sách quốc gia, chứa dữ liệu chủ, phạm vi khai thác toàn quốc và phục vụ CCHC, DVC",
        "Chỉ cần là cơ sở dữ liệu có dung lượng lưu trữ trên 10 terabyte của bất kỳ địa phương nào",
        "Chỉ cần phục vụ công tác hành chính nội bộ trong phạm vi một cơ quan chuyên môn cấp tỉnh",
        "Chỉ cần chứa dữ liệu thống kê kinh doanh của một tập đoàn kinh tế tư nhân"
      ],
      answer: 0,
      explanation: "Nghị định 194/2025/NĐ-CP đặt ra 4 tiêu chuẩn chặt chẽ cho CSDLQG: phục vụ quản trị/hoạch định chính sách quốc gia, có chứa dữ liệu chủ, phạm vi khai thác rộng toàn quốc và kết nối chia sẻ phục vụ CCHC, dịch vụ công.",
      memoryTip: "4 chuẩn vào Danh mục CSDLQG (NĐ 194): Quản trị/chính sách QG + Chứa dữ liệu chủ + Toàn quốc + Phục vụ CCHC/DVC."
    },
    {
      id: "B2-155",
      docId: "DOC15",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Nghị định số 194/2025/NĐ-CP, cơ chế đồng bộ bắt buộc nào xảy ra khi 'dữ liệu chủ' trong cơ sở dữ liệu quốc gia có sự thay đổi?",
      options: [
        "Các cơ sở dữ liệu khác giữ nguyên dữ liệu cũ để so sánh lịch sử, không cần cập nhật theo",
        "Chỉ các cơ sở dữ liệu của bộ chủ quản thay đổi, còn cơ sở dữ liệu cấp tỉnh tự sửa thủ công vào cuối năm",
        "Tất cả các dữ liệu tham chiếu tương ứng trong các cơ sở dữ liệu, tập dữ liệu khác cũng phải được thay đổi, đồng bộ theo",
        "Toàn bộ các cơ sở dữ liệu tham chiếu bị tạm dừng hoạt động trong 30 ngày để nhập lại dữ liệu mới"
      ],
      answer: 2,
      explanation: "Nghị định 194/2025/NĐ-CP bảo đảm tính nhất quán toàn hệ thống: dữ liệu chủ thuộc CSDLQG được dùng thống nhất toàn quốc; khi dữ liệu chủ thay đổi thì tất cả dữ liệu tham chiếu ở các CSDL, tập dữ liệu khác tương ứng phải thay đổi theo.",
      memoryTip: "Quy luật dây chuyền dữ liệu chủ: Gốc (dữ liệu chủ CSDLQG) đổi → Mọi dữ liệu tham chiếu phải ĐỔI THEO!"
    },
    {
      id: "B2-156",
      docId: "DOC15",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Nghị định số 194/2025/NĐ-CP, trong điều kiện ngoại lệ nào thì hai cơ quan nhà nước mới được phép thực hiện kết nối, chia sẻ dữ liệu trực tiếp thay vì đi qua hệ thống trung gian?",
      options: [
        "Khi hai cơ quan muốn giảm thủ tục báo cáo nên tự thỏa thuận bằng miệng để nối trực tiếp",
        "Khi lãnh đạo một phòng chuyên môn không muốn kết nối vào hạ tầng dùng chung của tỉnh",
        "Trong mọi trường hợp miễn là đường truyền internet thương mại đủ băng thông",
        "Chỉ khi hệ thống trung gian chưa sẵn sàng hoặc không đáp ứng yêu cầu và có văn bản xác nhận của cơ quan quản lý trung gian"
      ],
      answer: 3,
      explanation: "Nghị định 194/2025/NĐ-CP ưu tiên kết nối qua hệ thống trung gian và chỉ cho phép kết nối trực tiếp trong trường hợp hệ thống trung gian chưa sẵn sàng hoặc không đáp ứng yêu cầu, kèm điều kiện bắt buộc phải có văn bản xác nhận của cơ quan quản lý hệ thống trung gian.",
      memoryTip: "Kết nối trực tiếp là NGOẠI LỆ có 2 điều kiện: (1) Trung gian chưa sẵn sàng/không đáp ứng + (2) Có VĂN BẢN XÁC NHẬN của cơ quan quản lý trung gian."
    },
    {
      id: "B2-157",
      docId: "DOC15",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo nguyên tắc phân định trách nhiệm nguồn dữ liệu tại Nghị định số 194/2025/NĐ-CP, chủ thể nào chịu trách nhiệm chia sẻ dữ liệu và quyền của cơ quan quản lý ngành tại địa phương là gì?",
      options: [
        "Cơ quan địa phương phải tự thu thập lại từ đầu toàn bộ dữ liệu đã có ở bộ, ngành trung ương",
        "Dữ liệu phát sinh từ CQNN nào cơ quan đó chia sẻ; cơ quan quản lý ngành địa phương được chia sẻ từ CSDLQG và bộ, ngành",
        "Chỉ cơ quan cấp tỉnh mới phải chia sẻ lên trung ương, không có chiều chia sẻ ngược từ CSDL bộ, ngành xuống địa phương",
        "Cơ quan phát sinh dữ liệu chỉ có nghĩa vụ lưu giữ nội bộ, không có nghĩa vụ chia sẻ lại"
      ],
      answer: 1,
      explanation: "NĐ 194/2025/NĐ-CP xác lập nguyên tắc chia sẻ hai chiều minh bạch: dữ liệu phát sinh từ CQNN nào thì cơ quan đó có trách nhiệm chia sẻ lại; đồng thời cơ quan quản lý ngành, lĩnh vực tại địa phương được chia sẻ dữ liệu từ CSDLQG, CSDL bộ/ngành theo đúng phạm vi quản lý.",
      memoryTip: "NĐ 194 bảo vệ quyền khai thác của địa phương: Phát sinh ở đâu chia sẻ ở đó + Địa phương ĐƯỢC chia sẻ từ CSDLQG & bộ, ngành theo phạm vi quản lý!"
    },
    {
      id: "B2-158",
      docId: "DOC15",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Mục tiêu xã hội và quản trị trọng tâm của việc cơ quan nhà nước công bố, cung cấp 'dữ liệu mở' theo Nghị định số 194/2025/NĐ-CP là gì?",
      options: [
        "Thay thế hoàn toàn nghĩa vụ bảo vệ dữ liệu cá nhân trong giao dịch điện tử",
        "Tạo nguồn thu ngân sách trực tiếp từ việc bán dữ liệu hành chính công khai",
        "Giúp người dân, doanh nghiệp tiếp cận khai thác phục vụ phát triển kinh tế - xã hội, đổi mới sáng tạo và giám sát công vụ",
        "Chuyển trách nhiệm lưu trữ cơ sở dữ liệu quốc gia từ cơ quan nhà nước sang cộng đồng"
      ],
      answer: 2,
      explanation: "Dữ liệu mở theo NĐ 194/2025/NĐ-CP mở ra 3 giá trị lớn cho xã hội: thúc đẩy phát triển kinh tế - xã hội, khuyến khích đổi mới sáng tạo (tạo sản phẩm, ứng dụng mới) và tăng cường minh bạch, giúp người dân giám sát hoạt động công vụ.",
      memoryTip: "3 lợi ích vàng của dữ liệu mở: Kinh tế - xã hội + Đổi mới sáng tạo + Minh bạch giám sát công vụ."
    },
    {
      id: "B2-159",
      docId: "DOC15",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Nghị định số 194/2025/NĐ-CP, mối quan hệ giữa việc xây dựng hệ thống thông tin, cơ sở dữ liệu của bộ, ngành, địa phương với 'Khung kiến trúc tổng thể quốc gia số' là gì?",
      options: [
        "Các địa phương được tự do thiết kế kiến trúc riêng biệt không cần tham chiếu Khung kiến trúc tổng thể quốc gia số",
        "Khung kiến trúc tổng thể quốc gia số chỉ áp dụng cho các cơ quan trung ương ở Hà Nội",
        "Chỉ mang tính chất tài liệu tham khảo học thuật, không ràng buộc quá trình đầu tư hạ tầng",
        "Làm căn cứ thiết kế kiến trúc dữ liệu, bảo đảm tích hợp đồng bộ hạ tầng kết nối và tránh đầu tư chồng chéo, lãng phí"
      ],
      answer: 3,
      explanation: "NĐ 194/2025/NĐ-CP lấy Khung kiến trúc tổng thể quốc gia số làm căn cứ chuẩn hóa kiến trúc và hạ tầng kết nối, chia sẻ cấp bộ, cấp tỉnh để bảo đảm tính tích hợp, đồng bộ và chống đầu tư trùng lặp, lãng phí.",
      memoryTip: "Tuân thủ Khung kiến trúc tổng thể quốc gia số = Tích hợp đồng bộ + Chống chồng chéo, lãng phí."
    },
    {
      id: "B2-160",
      docId: "DOC15",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Yêu cầu về chất lượng và an toàn trong hoạt động kết nối, chia sẻ dữ liệu theo Nghị định số 194/2025/NĐ-CP đặt ra những chuẩn mực nào?",
      options: [
        "Bảo đảm tính chính xác, đầy đủ, kịp thời, toàn vẹn của dữ liệu đồng thời tuân thủ nghiêm ngặt quy định về an toàn thông tin mạng, an ninh mạng và bảo vệ dữ liệu cá nhân",
        "Chỉ cần bảo đảm tốc độ truyền dữ liệu nhanh, có thể bỏ qua bước kiểm tra tính toàn vẹn và bảo vệ dữ liệu cá nhân",
        "Chỉ cần bảo đảm tính chính xác vào thời điểm khởi tạo, không cần cập nhật kịp thời khi có biến động",
        "Miễn áp dụng quy định bảo vệ dữ liệu cá nhân khi dữ liệu được chia sẻ giữa các cơ quan nhà nước"
      ],
      answer: 0,
      explanation: "NĐ 194/2025/NĐ-CP yêu cầu song hành hai mặt: chất lượng dữ liệu (chính xác, đầy đủ, kịp thời, toàn vẹn) và an toàn/bảo vệ (an toàn thông tin mạng, an ninh mạng, bảo vệ dữ liệu cá nhân, phòng chống truy cập, rò rỉ trái phép).",
      memoryTip: "4 chữ chất lượng dữ liệu NĐ 194: Chính xác – Đầy đủ – Kịp thời – Toàn vẹn + An ninh mạng & Bảo vệ DLCN."
    },
    {
      id: "B2-161",
      docId: "DOC15",
      moduleId: "HP3",
      level: "van-dung",
      question: "Sở Khoa học và Công nghệ tỉnh Khánh Hòa gửi công văn đề nghị một cơ quan chuyên môn cùng cấp chia sẻ bộ dữ liệu dùng chung về đăng ký doanh nghiệp trên địa bàn để phục vụ thống kê doanh nghiệp khoa học và công nghệ, nhưng lãnh đạo bộ phận kỹ thuật bên kia gọi điện từ chối miệng với lý do 'sợ ảnh hưởng hiệu năng máy chủ'. Căn cứ Nghị định số 194/2025/NĐ-CP, nhận xét và hướng xử lý nào là đúng?",
      options: [
        "Chấp nhận lời từ chối miệng và tự tổ chức đoàn đi thu thập lại hồ sơ giấy của từng doanh nghiệp",
        "Từ chối miệng là sai nguyên tắc; dữ liệu dùng chung mặc định chia sẻ, nếu từ chối phải trả lời bằng văn bản nêu rõ căn cứ pháp luật",
        "Tự ý dùng công cụ kỹ thuật trích xuất dữ liệu từ cổng thông tin của cơ quan kia mà không cần thỏa thuận",
        "Chấm dứt nhiệm vụ thống kê doanh nghiệp khoa học và công nghệ trên toàn tỉnh"
      ],
      answer: 1,
      explanation: "Theo NĐ 194/2025/NĐ-CP, dữ liệu dùng chung mặc định phải được chia sẻ phục vụ quản lý nhà nước khi có đề nghị; không được từ chối miệng cảm tính — mọi trường hợp từ chối phải trả lời bằng văn bản, nêu rõ lý do và căn cứ pháp luật.",
      memoryTip: "Tình huống tủ phỏng vấn NĐ 194: Bị 'từ chối miệng' chia sẻ dữ liệu → Bắt buộc trả lời BẰNG VĂN BẢN nêu rõ lý do & căn cứ pháp luật!"
    },
    {
      id: "B2-162",
      docId: "DOC15",
      moduleId: "HP3",
      level: "van-dung",
      question: "Hai đơn vị tại địa phương muốn thiết lập kết nối trao đổi dữ liệu phục vụ giải quyết thủ tục hành chính liên thông, nhưng hiện tại hạ tầng nền tảng tích hợp, chia sẻ dữ liệu cấp tỉnh đang tạm thời chưa đáp ứng được chuẩn băng thông cho luồng dữ liệu ảnh viễn thám dung lượng lớn này. Vận dụng Nghị định số 194/2025/NĐ-CP, phương án đúng pháp luật là gì?",
      options: [
        "Tự ý kéo đường dây mạng kết nối trực tiếp bí mật giữa hai máy chủ mà không cần thông báo cho cơ quan quản lý hạ tầng chung",
        "Hủy bỏ hoàn toàn việc chia sẻ dữ liệu ảnh viễn thám vô thời hạn",
        "Sao chép toàn bộ ảnh viễn thám lên mạng xã hội để đơn vị kia tự tải về phục vụ công vụ",
        "Đề nghị cơ quan quản lý hệ thống trung gian xác nhận bằng văn bản chưa đáp ứng yêu cầu để kết nối trực tiếp tạm thời an toàn"
      ],
      answer: 3,
      explanation: "Theo NĐ 194/2025/NĐ-CP, trường hợp hệ thống trung gian chưa sẵn sàng hoặc không đáp ứng yêu cầu kỹ thuật thì được phép kết nối trực tiếp với điều kiện phải có văn bản xác nhận từ cơ quan quản lý hệ thống trung gian và bảo đảm an toàn, an ninh mạng.",
      memoryTip: "Muốn kết nối trực tiếp hợp pháp khi trung gian chưa đáp ứng → Phải xin VĂN BẢN XÁC NHẬN của cơ quan quản lý trung gian!"
    },
    {
      id: "B2-163",
      docId: "DOC15",
      moduleId: "HP3",
      level: "van-dung",
      question: "Một tỉnh sắp xếp lại địa giới hành chính cấp xã (xã, phường, đặc khu) khiến dữ liệu chủ về mã đơn vị hành chính trong Cơ sở dữ liệu quốc gia được cập nhật thay đổi. Theo Nghị định số 194/2025/NĐ-CP, các hệ thống chuyên ngành cấp tỉnh đang tham chiếu dữ liệu chủ này cần thực hiện yêu cầu gì?",
      options: [
        "Kịp thời cập nhật, đồng bộ toàn bộ dữ liệu tham chiếu tương ứng trong các CSDL chuyên ngành theo dữ liệu chủ mới",
        "Giữ nguyên mã đơn vị hành chính cũ trong 05 năm để tránh phải chỉnh sửa cấu trúc báo cáo",
        "Tự đặt một bộ mã địa giới hành chính nội bộ riêng của tỉnh không cần đồng bộ với CSDL quốc gia",
        "Xóa bỏ toàn bộ dữ liệu lịch sử giao dịch cũ gắn với tên địa danh trước khi sắp xếp"
      ],
      answer: 0,
      explanation: "NĐ 194/2025/NĐ-CP quy định dữ liệu chủ thuộc CSDLQG được dùng thống nhất toàn quốc; khi dữ liệu chủ thay đổi thì tất cả dữ liệu tham chiếu trong các cơ sở dữ liệu, tập dữ liệu khác tương ứng cũng phải thay đổi, đồng bộ theo.",
      memoryTip: "Tình huống đổi đơn vị hành chính cấp xã (mô hình 2 cấp) → Đồng bộ ngay dữ liệu tham chiếu theo dữ liệu chủ CSDLQG!"
    },
    {
      id: "B2-164",
      docId: "DOC15",
      moduleId: "HP3",
      level: "van-dung",
      question: "Một cơ quan quản lý chuyên ngành cấp tỉnh muốn công bố mới 05 tập dữ liệu mở về tiêu chuẩn đo lường chất lượng và sở hữu trí tuệ trên địa bàn để doanh nghiệp khởi nghiệp khai thác. Theo Nghị định số 194/2025/NĐ-CP, ngoài việc rà soát loại bỏ dữ liệu cá nhân/bí mật kinh doanh, thao tác thủ tục bắt buộc nào cần thực hiện?",
      options: [
        "Gửi bản in giấy 05 tập dữ liệu mở qua đường bưu điện cho từng doanh nghiệp trong tỉnh",
        "Chỉ đăng tải đường link ẩn trong mạng nội bộ cơ quan mà không cần khai báo đăng ký",
        "Thực hiện khai báo đăng ký công bố dữ liệu mở trực tuyến trên Cổng dữ liệu quốc gia và bảo đảm chất lượng, an toàn",
        "Thu phí bản quyền sử dụng trước đối với mọi tổ chức tải về tập dữ liệu mở"
      ],
      answer: 2,
      explanation: "Theo NĐ 194/2025/NĐ-CP, cơ quan nhà nước phải khai báo thông tin đăng ký công bố dữ liệu mở trực tuyến trên Cổng dữ liệu quốc gia, đồng thời bảo đảm tuân thủ an toàn thông tin và bảo vệ dữ liệu cá nhân.",
      memoryTip: "Công bố dữ liệu mở mới theo NĐ 194: Rà lọc bí mật/DLCN + Khai báo đăng ký trực tuyến trên Cổng dữ liệu quốc gia!"
    },
    {
      id: "B2-165",
      docId: "DOC15",
      moduleId: "HP3",
      level: "van-dung",
      question: "Trong cuộc rà soát Danh mục cơ sở dữ liệu quốc gia vào năm thứ 6 sau khi một CSDLQG X được phê duyệt đưa vào danh mục nhưng bộ chủ quản vẫn chưa triển khai xây dựng trên thực tế. Theo Nghị định số 194/2025/NĐ-CP, hệ quả pháp lý đối với CSDLQG X là gì?",
      options: [
        "CSDLQG X tự động được gia hạn thêm 10 năm mà không cần thẩm định lại",
        "CSDLQG X mặc định bị loại khỏi Danh mục CSDL quốc gia vì không triển khai xây dựng trong thời hạn 05 năm",
        "CSDLQG X tự động được chuyển đổi thành cơ sở dữ liệu mở của doanh nghiệp tư nhân",
        "Bộ Tài chính phải tự đứng ra xây dựng thay bộ chủ quản trong vòng 06 tháng"
      ],
      answer: 1,
      explanation: "Nghị định 194/2025/NĐ-CP quy định CSDLQG đã nằm trong Danh mục nhưng không được triển khai xây dựng trong thời hạn 05 năm kể từ thời điểm phê duyệt sẽ mặc định bị loại khỏi Danh mục CSDLQG.",
      memoryTip: "Năm thứ 6 chưa xây = Đã quá mốc 05 năm → Mặc định bị LOẠI khỏi Danh mục CSDLQG!"
    },

    // ==================== DOC16: Nghị định 278/2025/NĐ-CP ngày 22/10/2025 (15 câu: B2-166 đến B2-180) ====================
    {
      id: "B2-166",
      docId: "DOC16",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Nghị định số 278/2025/NĐ-CP ngày 22/10/2025 quy định về kết nối, chia sẻ dữ liệu bắt buộc giữa các cơ quan thuộc hệ thống chính trị có hiệu lực từ ngày nào và thay thế nghị định nào trước đây?",
      options: [
        "Có hiệu lực từ ngày 01/01/2026 và thay thế Nghị định số 194/2025/NĐ-CP",
        "Có hiệu lực từ ngày 01/7/2026 và thay thế Nghị định số 165/2025/NĐ-CP",
        "Có hiệu lực từ ngày 01/12/2025 và thay thế Nghị định số 85/2016/NĐ-CP",
        "Có hiệu lực kể từ ngày ký ban hành (22/10/2025) và thay thế Nghị định số 47/2020/NĐ-CP"
      ],
      answer: 3,
      explanation: "Nghị định số 278/2025/NĐ-CP được Chính phủ ban hành ngày 22/10/2025, có hiệu lực thi hành ngay từ ngày ký (22/10/2025) và chính thức thay thế Nghị định số 47/2020/NĐ-CP ngày 09/4/2020.",
      memoryTip: "Bẫy văn bản cũ: NĐ 47/2020 đã HẾT HIỆU LỰC từ 22/10/2025 và bị thay thế bởi NĐ 278/2025/NĐ-CP!"
    },
    {
      id: "B2-167",
      docId: "DOC16",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Nghị định số 278/2025/NĐ-CP, mốc thời hạn chậm nhất để các cơ quan từ trung ương tới địa phương hoàn thành việc kết nối, chia sẻ dữ liệu qua Nền tảng chia sẻ, điều phối dữ liệu dùng chung là ngày nào?",
      options: [
        "Hết ngày 31/12/2025",
        "Hết ngày 31/12/2026",
        "Hết ngày 31/12/2027",
        "Hết ngày 31/12/2030"
      ],
      answer: 1,
      explanation: "Nghị định 278/2025/NĐ-CP đặt ra mốc lộ trình bắt buộc: các cơ quan từ trung ương tới địa phương phải hoàn thành việc kết nối, chia sẻ dữ liệu qua Nền tảng chia sẻ, điều phối dữ liệu chậm nhất đến hết ngày 31/12/2026.",
      memoryTip: "Lộ trình bắt buộc NĐ 278: Chậm nhất hết ngày 31/12/2026 phải nối xong vào Nền tảng chia sẻ, điều phối dữ liệu!"
    },
    {
      id: "B2-168",
      docId: "DOC16",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Trong Nghị định số 278/2025/NĐ-CP, nguồn của 'Dữ liệu chủ quốc gia' được thiết lập hoặc khởi tạo theo nguyên tắc cốt lõi nào?",
      options: [
        "Nguyên tắc đa nguồn độc lập song song tại từng tỉnh, thành phố",
        "Nguyên tắc sao chép thủ công định kỳ theo quý",
        "Nguyên tắc 'một nguồn dữ liệu tin cậy duy nhất' (Single Source of Truth)",
        "Nguyên tắc chia sẻ tự nguyện theo thỏa thuận thương mại"
      ],
      answer: 2,
      explanation: "Nghị định 278/2025/NĐ-CP xác lập nguyên tắc 'một nguồn dữ liệu tin cậy duy nhất' đối với Dữ liệu chủ quốc gia — là nguồn dữ liệu gốc dùng chung và bắt buộc tích hợp, đồng bộ, sử dụng trong toàn bộ hệ thống chính trị.",
      memoryTip: "Khẩu quyết NĐ 278: 'Một dữ liệu, một nguồn tin cậy duy nhất' (Single Source of Truth)."
    },
    {
      id: "B2-169",
      docId: "DOC16",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Nghị định số 278/2025/NĐ-CP, cơ quan nào chủ trì cấp mã khóa định danh dữ liệu chủ (data key) và quản lý, vận hành danh mục dữ liệu chủ quốc gia trên hệ thống Từ điển dữ liệu dùng chung?",
      options: [
        "Bộ Công an",
        "Bộ Tư pháp",
        "Bộ Tài chính",
        "Văn phòng Quốc hội"
      ],
      answer: 0,
      explanation: "Nghị định 278/2025/NĐ-CP giao Bộ Công an chủ trì cấp mã khóa định danh dữ liệu chủ (data key), xây dựng, quản lý, vận hành và cập nhật danh mục dữ liệu chủ quốc gia trên hệ thống Từ điển dữ liệu dùng chung, bảo đảm liên thông kỹ thuật toàn quốc.",
      memoryTip: "Mã khóa định danh dữ liệu chủ (data key) + Danh mục dữ liệu chủ QG → BỘ CÔNG AN chủ trì!"
    },
    {
      id: "B2-170",
      docId: "DOC16",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Trong Nghị định số 278/2025/NĐ-CP, thành phần 'Agent Node' (Máy chủ bảo mật điểm kết nối) đặt tại các bộ, cơ quan trung ương và địa phương do đơn vị nào trực tiếp thiết lập, cấu hình và cài đặt?",
      options: [
        "Do từng đơn vị cung cấp phần mềm thương mại địa phương tự ý thiết lập",
        "Do Ủy ban nhân dân cấp xã tự lập trình và cấu hình độc lập",
        "Do Trung tâm Dữ liệu quốc gia trực tiếp thiết lập, cấu hình và cài đặt",
        "Do doanh nghiệp cung cấp dịch vụ internet công cộng quản trị từ xa"
      ],
      answer: 2,
      explanation: "Theo NĐ 278/2025/NĐ-CP, Agent Node (máy chủ bảo mật điểm kết nối) là thành phần cửa ngõ an toàn của Nền tảng chia sẻ, điều phối dữ liệu đặt tại bộ, ngành, địa phương, do Trung tâm Dữ liệu quốc gia trực tiếp thiết lập, cấu hình và cài đặt.",
      memoryTip: "Agent Node = 'Cửa ngõ bảo mật' đặt tại bộ/ngành/địa phương do Trung tâm Dữ liệu quốc gia trực tiếp cấu hình, cài đặt."
    },
    {
      id: "B2-171",
      docId: "DOC16",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Nghị định số 278/2025/NĐ-CP, dữ liệu thuộc phạm vi bí mật nhà nước khi kết nối, chia sẻ giữa các cơ quan thuộc hệ thống chính trị được thực hiện như thế nào?",
      options: [
        "Truyền thẳng không mã hóa qua cổng dữ liệu mở của tỉnh",
        "Bắt buộc giải mật hoàn toàn trước khi truyền qua mạng internet công cộng",
        "Không bao giờ được phép trao đổi dưới bất kỳ hình thức nào giữa các cơ quan",
        "Thực hiện kết nối, chia sẻ theo các quy định pháp luật riêng về bảo vệ bí mật nhà nước và cơ yếu"
      ],
      answer: 3,
      explanation: "NĐ 278/2025/NĐ-CP quy định bắt buộc kết nối, chia sẻ dữ liệu chủ, dữ liệu dùng chung, dữ liệu phục vụ TTHC/DVC và chỉ đạo điều hành; riêng dữ liệu thuộc phạm vi bí mật nhà nước phải thực hiện theo quy định pháp luật riêng về bảo vệ bí mật nhà nước và cơ yếu.",
      memoryTip: "Dữ liệu bí mật nhà nước luôn đi theo luật riêng: Bảo vệ bí mật nhà nước & Cơ yếu!"
    },
    {
      id: "B2-172",
      docId: "DOC16",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Điểm mở rộng đột phá về đối tượng áp dụng của Nghị định số 278/2025/NĐ-CP so với Nghị định số 47/2020/NĐ-CP trước đây là gì?",
      options: [
        "Mở rộng kết nối chia sẻ bắt buộc tới toàn bộ hệ thống chính trị (Đảng, Nhà nước, Tòa án, VKS, KTNN, MTTQ, UBND các cấp)",
        "Thu hẹp phạm vi áp dụng chỉ còn riêng khối các bộ, cơ quan ngang bộ ở trung ương",
        "Chuyển cơ chế kết nối từ bắt buộc sang hoàn toàn tự nguyện để các địa phương tự chọn",
        "Chỉ áp dụng cho khối doanh nghiệp nhà nước kinh doanh viễn thông"
      ],
      answer: 0,
      explanation: "Nếu NĐ 47/2020 chỉ điều chỉnh chia sẻ dữ liệu số trong cơ quan nhà nước thì NĐ 278/2025 nâng tầm thành kết nối, chia sẻ dữ liệu BẮT BUỘC giữa tất cả các cơ quan thuộc hệ thống chính trị (Đảng, Nhà nước, Tòa án, Viện kiểm sát, Kiểm toán NN, MTTQ, UBND các cấp), phá vỡ triệt để các ốc đảo dữ liệu.",
      memoryTip: "NĐ 47/2020 = CQNN → NĐ 278/2025 = BẮT BUỘC toàn HỆ THỐNG CHÍNH TRỊ (Đảng – Nhà nước – Tòa án – VKS – KTNN – MTTQ – UBND các cấp)!"
    },
    {
      id: "B2-173",
      docId: "DOC16",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Khoản 1 Điều 3 và Điều 14 Nghị định số 278/2025/NĐ-CP, 'Kiểm toán dữ liệu' được hiểu và thực hiện với bản chất, mục đích nào sau đây?",
      options: [
        "Chỉ là hoạt động kiểm tra hóa đơn chi mua ổ cứng máy chủ của phòng kế toán cơ quan",
        "Quá trình đánh giá hệ thống, độc lập, khách quan toàn vòng đời dữ liệu nhằm phát hiện sai lệch và đánh giá tuân thủ chuẩn",
        "Là hoạt động xóa bỏ toàn bộ dữ liệu cũ trên 01 năm để giảm chi phí lưu trữ máy chủ",
        "Là thủ tục định giá thương mại dữ liệu trước khi đưa lên đấu giá trên sàn chứng khoán"
      ],
      answer: 1,
      explanation: "Khoản 1 Điều 3 và Điều 14 NĐ 278/2025/NĐ-CP đưa vào khái niệm mới rất quan trọng là 'Kiểm toán dữ liệu': đánh giá hệ thống, độc lập, khách quan toàn vòng đời dữ liệu về tính đầy đủ, chính xác, kịp thời, hợp pháp, bảo mật và tuân thủ Khung kiến trúc, Khung quản trị và Từ điển dữ liệu dùng chung.",
      memoryTip: "Kiểm toán dữ liệu (Điều 3 & Điều 14 NĐ 278) = Đánh giá HỆ THỐNG – ĐỘC LẬP – KHÁCH QUAN toàn vòng đời dữ liệu!"
    },
    {
      id: "B2-174",
      docId: "DOC16",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Nghị định số 278/2025/NĐ-CP, kết quả của hoạt động 'Kiểm toán dữ liệu' có ý nghĩa quản trị nào đối với các bộ, ngành và địa phương?",
      options: [
        "Chỉ lưu cất vào kho lưu trữ để làm tài liệu tham khảo nội bộ không công bố cho đơn vị",
        "Không có giá trị ràng buộc gì đối với trách nhiệm quản trị dữ liệu của cơ quan chủ quản",
        "Thay thế hoàn toàn chức năng giám sát an ninh mạng thời gian thực của trung tâm điều hành SOC",
        "Là cơ sở khắc phục sai lệch chất lượng và là tiêu chí quan trọng đánh giá hiệu quả quản trị dữ liệu của cơ quan, đơn vị"
      ],
      answer: 3,
      explanation: "Theo Điều 14 NĐ 278/2025/NĐ-CP, kết quả kiểm toán dữ liệu giúp phát hiện sai lệch, trùng lặp, thiếu hụt, lỗi kỹ thuật để cải thiện chất lượng, đồng thời là tiêu chí quan trọng để đánh giá hiệu quả quản trị dữ liệu của các cơ quan, đơn vị.",
      memoryTip: "Kiểm toán dữ liệu không phải 'bới lỗi cho vui' mà là TIÊU CHÍ ĐÁNH GIÁ hiệu quả quản trị dữ liệu của đơn vị!"
    },
    {
      id: "B2-175",
      docId: "DOC16",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Nghị định số 278/2025/NĐ-CP, trách nhiệm song hành của các bộ, cơ quan trung ương và địa phương đối với dữ liệu chủ chuyên ngành và dữ liệu chủ quốc gia là gì?",
      options: [
        "Được toàn quyền tạo mới dữ liệu chủ trùng lặp mà không cần liên kết với dữ liệu chủ quốc gia",
        "Chỉ cần xây dựng dữ liệu chủ chuyên ngành dùng nội bộ, không phải tích hợp vào Từ điển dữ liệu dùng chung",
        "Công bố, tích hợp dữ liệu chủ chuyên ngành vào Từ điển chung, đồng thời bắt buộc đồng bộ và sử dụng dữ liệu chủ quốc gia",
        "Chuyển toàn bộ trách nhiệm cập nhật dữ liệu chuyên ngành của mình sang cho Bộ Công an nhập liệu thay"
      ],
      answer: 2,
      explanation: "NĐ 278/2025/NĐ-CP quy định rõ hai chiều trách nhiệm: bộ, ngành, địa phương phải xác định, công bố, cập nhật bộ dữ liệu chủ chuyên ngành tương thích và tích hợp vào Từ điển dữ liệu dùng chung; đồng thời bắt buộc tích hợp, đồng bộ, sử dụng dữ liệu chủ quốc gia trong các CSDL, HTTT của mình.",
      memoryTip: "2 chiều trách nhiệm địa phương (NĐ 278): Dùng bắt buộc Dữ liệu chủ QG + Công bố tích hợp Dữ liệu chủ chuyên ngành vào Từ điển!"
    },
    {
      id: "B2-176",
      docId: "DOC16",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Theo Nghị định số 278/2025/NĐ-CP, yêu cầu về xây dựng 'Khung quản trị, quản lý dữ liệu chi tiết' được đặt ra đối với nhóm cơ quan nào?",
      options: [
        "Chỉ duy nhất Văn phòng Chính phủ cần xây dựng, các bộ và tỉnh không cần ban hành khung chi tiết",
        "Các cơ quan quản lý CSDL kết nối với TTDLQG phải ban hành Khung quản trị dữ liệu chi tiết phù hợp Khung quốc gia",
        "Chỉ các doanh nghiệp viễn thông tư nhân mới cần xây dựng khung quản trị dữ liệu",
        "Mỗi phòng chuyên môn cấp xã phải tự ban hành một khung quản trị dữ liệu riêng khác với khung quốc gia"
      ],
      answer: 1,
      explanation: "Nghị định 278/2025/NĐ-CP quy định các cơ quan quản lý cơ sở dữ liệu có kết nối, chia sẻ dữ liệu với Trung tâm Dữ liệu quốc gia phải xây dựng Khung quản trị, quản lý dữ liệu chi tiết áp dụng đối với CSDL mình quản lý, bảo đảm phù hợp với Khung quản trị, quản lý dữ liệu quốc gia do Thủ tướng Chính phủ ban hành.",
      memoryTip: "Kết nối với TTDLQG → Phải có Khung quản trị, quản lý dữ liệu CHI TIẾT phù hợp Khung quốc gia (QĐ 2439)!"
    },
    {
      id: "B2-177",
      docId: "DOC16",
      moduleId: "HP3",
      level: "van-dung",
      question: "Ủy ban Mặt trận Tổ quốc Việt Nam tỉnh Khánh Hòa đang triển khai hệ thống theo dõi công tác giám sát, phản biện xã hội và cần đồng bộ dữ liệu định danh cơ bản với hệ thống của UBND tỉnh. Một cán bộ cho rằng Nghị định số 278/2025/NĐ-CP chỉ áp dụng cho cơ quan hành chính nhà nước nên không ràng buộc Ủy ban MTTQ. Nhận định nào sau đây là chính xác?",
      options: [
        "Nhận định sai, vì NĐ 278/2025 áp dụng bắt buộc cho toàn bộ hệ thống chính trị, gồm cả Mặt trận Tổ quốc, cơ quan Đảng và UBND",
        "Cán bộ đó nhận định đúng, vì Mặt trận Tổ quốc không thuộc phạm vi sử dụng dữ liệu chủ quốc gia",
        "Hai cơ quan chỉ được trao đổi dữ liệu bằng bản giấy đóng dấu, không được kết nối qua Nền tảng chia sẻ, điều phối dữ liệu",
        "Ủy ban Mặt trận Tổ quốc chỉ được kết nối sau năm 2030 theo quy định riêng"
      ],
      answer: 0,
      explanation: "Nghị định 278/2025/NĐ-CP điều chỉnh hoạt động kết nối, chia sẻ dữ liệu bắt buộc giữa TẤT CẢ các cơ quan thuộc hệ thống chính trị (Đảng, Nhà nước, Quốc hội, Chủ tịch nước, Chính phủ, TANDTC, VKSNDTC, Kiểm toán NN, MTTQ Việt Nam và UBND các cấp).",
      memoryTip: "Thấy nhắc đến cơ quan Đảng, MTTQ, Tòa án, VKS, Kiểm toán NN, UBND → Áp dụng ngay NĐ 278/2025!"
    },
    {
      id: "B2-178",
      docId: "DOC16",
      moduleId: "HP3",
      level: "van-dung",
      question: "Trong quá trình chuẩn bị hoàn tất lộ trình kết nối dữ liệu cấp tỉnh trước ngày 31/12/2026 theo Nghị định số 278/2025/NĐ-CP, Sở Khoa học và Công nghệ được giao phối hợp triển khai điểm kết nối bảo mật (Agent Node) tại trung tâm tích hợp dữ liệu của tỉnh. Cách thức phối hợp triển khai nào sau đây đúng quy định?",
      options: [
        "Tự thuê một công ty tư nhân tự viết phần mềm Agent Node riêng theo chuẩn nội bộ của tỉnh mà không cần phối hợp Trung tâm Dữ liệu quốc gia",
        "Bỏ qua việc cài đặt Agent Node để kết nối trực tiếp không qua tầng bảo mật trung gian cho nhanh",
        "Chuẩn bị hạ tầng an toàn và phối hợp để Trung tâm Dữ liệu quốc gia trực tiếp thiết lập, cấu hình, cài đặt Agent Node",
        "Đặt máy chủ Agent Node trên mạng wifi công cộng tại sảnh tiếp công dân để dễ giám sát"
      ],
      answer: 2,
      explanation: "Theo NĐ 278/2025/NĐ-CP, Agent Node (máy chủ bảo mật điểm kết nối) đặt tại các bộ, cơ quan trung ương và địa phương do Trung tâm Dữ liệu quốc gia trực tiếp thiết lập, cấu hình và cài đặt để bảo đảm an ninh, bảo mật và truy vết luồng chia sẻ dữ liệu.",
      memoryTip: "Triển khai Agent Node tại địa phương = Địa phương chuẩn bị hạ tầng + Phối hợp TTDLQG trực tiếp cấu hình, cài đặt."
    },
    {
      id: "B2-179",
      docId: "DOC16",
      moduleId: "HP3",
      level: "van-dung",
      question: "Khi xây dựng mới Cơ sở dữ liệu chuyên ngành về tổ chức khoa học và công nghệ của tỉnh, nhà thầu đề xuất tự tạo một trường mã định danh tổ chức ngẫu nhiên không ánh xạ với bộ mã khóa định danh dữ liệu chủ (data key) quốc gia. Căn cứ Nghị định số 278/2025/NĐ-CP, viên chức CNTT thẩm định kỹ thuật phải yêu cầu điều chỉnh gì?",
      options: [
        "Chấp nhận mã ngẫu nhiên nội bộ của nhà thầu vì cơ sở dữ liệu chỉ phục vụ trong phạm vi tỉnh",
        "Chỉ cần ghi chú thêm tên viết tắt tiếng Việt của tổ chức, không cần mã khóa định danh",
        "Đề nghị nhà thầu xóa bỏ hoàn toàn trường định danh tổ chức khỏi cấu trúc cơ sở dữ liệu",
        "Bắt buộc tích hợp, đồng bộ sử dụng bộ mã khóa dữ liệu chủ (data key) do Bộ Công an công bố và tuân thủ Từ điển chung"
      ],
      answer: 3,
      explanation: "NĐ 278/2025/NĐ-CP bắt buộc các cơ quan trong hệ thống chính trị tích hợp, đồng bộ và sử dụng dữ liệu chủ quốc gia gắn với bộ mã khóa định danh (data key) do Bộ Công an công bố và tuân thủ Từ điển dữ liệu dùng chung khi xây dựng, cập nhật CSDL, HTTT.",
      memoryTip: "Xây CSDL mới mà tự chế mã định danh riêng không theo data key quốc gia → Bắt buộc sửa theo NĐ 278!"
    },
    {
      id: "B2-180",
      docId: "DOC16",
      moduleId: "HP3",
      level: "van-dung",
      question: "Sau một năm đồng bộ dữ liệu phục vụ chỉ đạo điều hành cấp tỉnh, lãnh đạo Sở KH&CN phát hiện cùng một nhóm hồ sơ nhiệm vụ KH&CN nhưng hai bảng báo cáo từ hai đơn vị lại cho ra số liệu lệch nhau và xuất hiện bản ghi trùng lặp. Biện pháp chuyên môn chuẩn mực theo Điều 14 Nghị định số 278/2025/NĐ-CP để chẩn đoán và cải thiện tận gốc vấn đề này là gì?",
      options: [
        "Tổ chức kiểm toán dữ liệu độc lập, khách quan để phát hiện sai lệch, trùng lặp, lỗi kỹ thuật và lập phương án khắc phục",
        "Cộng trung bình hai con số lệch nhau để đưa vào báo cáo trình Ủy ban nhân dân tỉnh",
        "Ngắt kết nối chia sẻ dữ liệu giữa hai đơn vị và quay lại tổng hợp thủ công bằng bảng tính gửi qua thư điện tử",
        "Xóa ngẫu nhiên các bản ghi nghi ngờ trùng lặp mà không cần đối chiếu với dữ liệu chủ quốc gia"
      ],
      answer: 0,
      explanation: "Điều 14 NĐ 278/2025/NĐ-CP quy định Kiểm toán dữ liệu chính là công cụ đánh giá hệ thống, độc lập, khách quan để phát hiện sai lệch, trùng lặp, thiếu hụt, lỗi kỹ thuật, đánh giá tuân thủ chuẩn kỹ thuật/Khung kiến trúc và xây dựng phương án xử lý cải thiện chất lượng dữ liệu.",
      memoryTip: "Dữ liệu lệch nhau/trùng lặp/thiếu hụt → Kích hoạt 'Kiểm toán dữ liệu' (Điều 14 NĐ 278)!"
    },

    // ==================== DOC17: Quyết định 2439/QĐ-TTg ngày 04/11/2025 (20 câu: B2-181 đến B2-200) ====================
    {
      id: "B2-181",
      docId: "DOC17",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Quyết định số 2439/QĐ-TTg ngày 04/11/2025 của Thủ tướng Chính phủ ban hành trọn bộ 03 tài liệu nền tảng (Phiên bản 1.0) nào sau đây?",
      options: [
        "Khung kiến trúc Chính phủ điện tử 3.0, Chiến lược an toàn thông tin mạng và Bộ chỉ số cải cách hành chính",
        "Quy hoạch hạ tầng viễn thông quốc gia, Danh mục phần mềm nội bộ và Bảng giá thuê dịch vụ đám mây",
        "Khung kiến trúc dữ liệu quốc gia, Khung quản trị, quản lý dữ liệu quốc gia và Từ điển dữ liệu dùng chung (Phiên bản 1.0)",
        "Danh mục cơ sở dữ liệu quốc gia, Quy chế vận hành Cổng Dịch vụ công và Bộ tiêu chuẩn bảo vệ bí mật nhà nước"
      ],
      answer: 2,
      explanation: "Quyết định số 2439/QĐ-TTg ngày 04/11/2025 của Thủ tướng Chính phủ ban hành bộ ba tài liệu Phiên bản 1.0: (1) Khung kiến trúc dữ liệu quốc gia, (2) Khung quản trị, quản lý dữ liệu quốc gia, và (3) Từ điển dữ liệu dùng chung.",
      memoryTip: "Bộ ba tài liệu v1.0 của QĐ 2439: Kiến trúc dữ liệu + Quản trị, quản lý dữ liệu + Từ điển dữ liệu dùng chung."
    },
    {
      id: "B2-182",
      docId: "DOC17",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Trong Khung kiến trúc dữ liệu quốc gia ban hành kèm theo Quyết định số 2439/QĐ-TTg, 'Dữ liệu đặc tả' (Metadata) có chức năng cốt lõi là gì?",
      options: [
        "Dữ liệu mô tả, giải thích cấu trúc, nguồn gốc, ý nghĩa và vòng đời của các tập dữ liệu khác giúp tìm kiếm và quản trị",
        "Dữ liệu thô ban đầu thu thập từ cảm biến trước khi qua bất kỳ bước xử lý nào",
        "Dữ liệu kết quả dự báo bằng mô hình trí tuệ nhân tạo phục vụ hoạch định chính sách",
        "Dữ liệu công bố công khai miễn phí cho mọi tổ chức, cá nhân tải xuống trên cổng mở"
      ],
      answer: 0,
      explanation: "Theo QĐ 2439/QĐ-TTg, Dữ liệu đặc tả (Metadata – dữ liệu về dữ liệu) dùng để mô tả, giải thích và quản lý cấu trúc, nguồn gốc, ý nghĩa, vòng đời của các tập dữ liệu khác, hỗ trợ tìm kiếm, tích hợp và quản trị hiệu quả.",
      memoryTip: "Dữ liệu đặc tả = Metadata = 'Nhãn hồ sơ/chứng minh thư' mô tả cấu trúc, nguồn gốc và ý nghĩa của dữ liệu."
    },
    {
      id: "B2-183",
      docId: "DOC17",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Trong các lớp dữ liệu cơ bản của Khung kiến trúc dữ liệu quốc gia theo Quyết định số 2439/QĐ-TTg, lớp dữ liệu nào chứa các bộ mã, danh mục dùng chung áp dụng thống nhất toàn quốc như danh mục đơn vị hành chính, dân tộc, ngành nghề, đơn vị tính?",
      options: [
        "Lớp Dữ liệu giao dịch (Transactional Data)",
        "Lớp Dữ liệu phân tích (Analytical Data)",
        "Lớp Dữ liệu gốc (Raw Data)",
        "Lớp Dữ liệu danh mục (Reference / Catalog Data)"
      ],
      answer: 3,
      explanation: "Lớp Dữ liệu danh mục (Reference/Catalog Data) trong Khung kiến trúc dữ liệu quốc gia theo QĐ 2439/QĐ-TTg chứa các bộ mã và danh mục dùng chung (đơn vị hành chính, ngành nghề, dân tộc, đơn vị tính...) áp dụng thống nhất trên toàn quốc.",
      memoryTip: "Các bộ mã tra cứu chuẩn toàn quốc (hành chính, dân tộc, ngành nghề...) = Lớp DỮ LIỆU DANH MỤC (Reference Data)."
    },
    {
      id: "B2-184",
      docId: "DOC17",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Trong Khung kiến trúc dữ liệu quốc gia theo Quyết định số 2439/QĐ-TTg, dữ liệu sinh ra trực tiếp trong quá trình thực hiện các giao dịch hành chính, giải quyết thủ tục dịch vụ công hoặc nghiệp vụ hằng ngày thuộc lớp dữ liệu nào?",
      options: [
        "Lớp Dữ liệu chủ (Master Data)",
        "Lớp Dữ liệu giao dịch (Transactional Data)",
        "Lớp Dữ liệu đặc tả (Metadata)",
        "Lớp Dữ liệu danh mục (Reference Data)"
      ],
      answer: 1,
      explanation: "Lớp Dữ liệu giao dịch (Transactional Data) là dữ liệu phát sinh trực tiếp trong quá trình thực hiện các giao dịch hành chính, dịch vụ công và tác nghiệp hằng ngày của cơ quan, tổ chức.",
      memoryTip: "Phát sinh hằng ngày khi giải quyết hồ sơ/DVC/nghiệp vụ = Lớp DỮ LIỆU GIAO DỊCH (Transactional)."
    },
    {
      id: "B2-185",
      docId: "DOC17",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Trong các miền dữ liệu cơ bản (miền dữ liệu lõi) của Khung kiến trúc và quản lý dữ liệu quốc gia theo Quyết định số 2439/QĐ-TTg, miền dữ liệu nào được xác định đóng vai trò là trung tâm?",
      options: [
        "Miền dữ liệu Tài sản",
        "Miền dữ liệu Con người",
        "Miền dữ liệu Địa chỉ",
        "Miền dữ liệu Nền địa lý"
      ],
      answer: 1,
      explanation: "Trong 06 miền dữ liệu lõi theo QĐ 2439/QĐ-TTg (Con người, Tổ chức, Tài sản, Địa chính, Địa chỉ, Nền địa lý), Miền dữ liệu Con người đóng vai trò là trung tâm, quản lý các thông tin định danh và nhân khẩu học cơ bản.",
      memoryTip: "6 miền dữ liệu lõi QĐ 2439: Con người (TRUNG TÂM) – Tổ chức – Tài sản – Địa chính – Địa chỉ – Nền địa lý."
    },
    {
      id: "B2-186",
      docId: "DOC17",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Trong Quyết định số 2439/QĐ-TTg, nền tảng cốt lõi viết tắt là 'NDOP' là tên gọi của hệ thống nào?",
      options: [
        "Hệ thống quản lý văn bản và điều hành nội bộ cấp bộ, cấp tỉnh",
        "Cổng thông tin đấu thầu qua mạng quốc gia",
        "Hệ thống thư điện tử công vụ dùng chung của các cơ quan nhà nước",
        "Nền tảng chia sẻ, điều phối dữ liệu quốc gia"
      ],
      answer: 3,
      explanation: "NDOP (National Data Orchestration Platform – Nền tảng chia sẻ, điều phối dữ liệu quốc gia) đóng vai trò nền tảng lõi thực hiện kết nối, chia sẻ, điều phối, giám sát và truy vết dữ liệu giữa hệ thống bộ, ngành, địa phương với Trung tâm Dữ liệu quốc gia.",
      memoryTip: "NDOP = Nền tảng chia sẻ, điều phối dữ liệu quốc gia (chữ O = Orchestration / Điều phối)."
    },
    {
      id: "B2-187",
      docId: "DOC17",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Theo Quyết định số 2439/QĐ-TTg, mục đích trực tiếp của 'Từ điển dữ liệu dùng chung (Phiên bản 1.0)' là gì?",
      options: [
        "Chuẩn hóa tên gọi, định nghĩa nghiệp vụ, định nghĩa kỹ thuật và mô hình ngữ nghĩa để dùng thống nhất và liên thông quốc tế",
        "Dịch thuật tự động các văn bản hành chính tiếng Việt sang nhiều ngôn ngữ nước ngoài",
        "Lưu trữ bản sao toàn bộ cơ sở dữ liệu giao dịch của doanh nghiệp tư nhân trên toàn quốc",
        "Thay thế hoàn toàn các phần mềm hệ quản trị cơ sở dữ liệu thương mại trong cơ quan nhà nước"
      ],
      answer: 0,
      explanation: "Từ điển dữ liệu dùng chung (Phiên bản 1.0) theo QĐ 2439/QĐ-TTg cung cấp bộ chuẩn chung về danh pháp, định nghĩa nghiệp vụ, định nghĩa kỹ thuật, mô hình ngữ nghĩa và quy tắc chuẩn hóa dữ liệu giúp các hệ thống bộ, ngành, địa phương nói cùng một ngôn ngữ dữ liệu và liên thông mượt mà.",
      memoryTip: "Từ điển dữ liệu dùng chung = Bộ 'ngôn ngữ chuẩn thống nhất' về tên gọi, định nghĩa nghiệp vụ/kỹ thuật, ngữ nghĩa cho mọi trường dữ liệu."
    },
    {
      id: "B2-188",
      docId: "DOC17",
      moduleId: "HP3",
      level: "nhan-biet",
      question: "Phương án nào sau đây liệt kê đúng đủ 06 miền dữ liệu cơ bản (miền dữ liệu lõi) được quy hoạch trong Khung kiến trúc và quản lý dữ liệu quốc gia theo Quyết định số 2439/QĐ-TTg?",
      options: [
        "Con người, Doanh nghiệp, Thương mại, Giao thông, Môi trường, Du lịch",
        "Dân cư, Y tế, Giáo dục, Tài chính, Nông nghiệp, Công nghiệp",
        "Con người, Tổ chức, Tài sản, Địa chính, Địa chỉ và Nền địa lý",
        "Văn bản, Hồ sơ, Biểu mẫu, Phần mềm, Phần cứng và Đường truyền"
      ],
      answer: 2,
      explanation: "Khung kiến trúc và quản lý dữ liệu quốc gia theo QĐ 2439/QĐ-TTg phân định 06 miền dữ liệu lõi nền tảng: Con người (trung tâm), Tổ chức, Tài sản, Địa chính, Địa chỉ và Nền địa lý.",
      memoryTip: "Nhớ cặp đôi cho 6 miền lõi: (Con người – Tổ chức) + (Tài sản – Địa chính) + (Địa chỉ – Nền địa lý)!"
    },
    {
      id: "B2-189",
      docId: "DOC17",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Trong Khung kiến trúc dữ liệu quốc gia theo Quyết định số 2439/QĐ-TTg, sự khác nhau về chức năng giữa 'Dữ liệu tổng hợp' (Aggregated Data) và 'Dữ liệu phân tích' (Analytical Data) là gì?",
      options: [
        "Dữ liệu tổng hợp chỉ lưu văn bản giấy, còn dữ liệu phân tích chỉ lưu tệp hình ảnh",
        "Hai khái niệm hoàn toàn giống hệt nhau về mục đích và phương pháp xử lý",
        "Dữ liệu tổng hợp luôn là dữ liệu thô chưa xử lý, còn dữ liệu phân tích là bộ mã danh mục hành chính",
        "Dữ liệu tổng hợp dùng gom nhóm thống kê để báo cáo; dữ liệu phân tích xử lý sâu bằng BI/AI/ML phục vụ dự báo, hoạch định chính sách"
      ],
      answer: 3,
      explanation: "Theo QĐ 2439/QĐ-TTg, Dữ liệu tổng hợp phục vụ thống kê, báo cáo tổng quan theo chiều thời gian/không gian/lĩnh vực; còn Dữ liệu phân tích nâng lên bậc cao hơn nhờ BI, mô hình dự báo, AI/ML để hỗ trợ phân tích chuyên sâu và hoạch định chính sách.",
      memoryTip: "Tổng hợp = Gom/thống kê để BÁO CÁO (nhìn quá khứ-hiện tại); Phân tích = BI/AI/ML để DỰ BÁO & HOẠCH ĐỊNH CHÍNH SÁCH."
    },
    {
      id: "B2-190",
      docId: "DOC17",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Mối quan hệ phân tầng giữa các lớp dữ liệu bên trong và bên ngoài trong Khung kiến trúc dữ liệu quốc gia theo Quyết định số 2439/QĐ-TTg được thiết kế theo logic nào?",
      options: [
        "Các lớp dữ liệu mở và phân tích tạo ra dữ liệu gốc ban đầu ở chiều ngược lại",
        "Các lớp bên trong (gốc, đặc tả, chủ, danh mục) cung cấp đầu vào chuẩn hóa cho giao dịch, tổng hợp, phân tích và dữ liệu mở",
        "Mỗi lớp dữ liệu tồn tại hoàn toàn độc lập, không có sự luân chuyển hoặc tham chiếu lẫn nhau",
        "Các địa phương chỉ cần xây dựng lớp dữ liệu mở mà không cần lớp dữ liệu gốc và dữ liệu chủ"
      ],
      answer: 1,
      explanation: "Theo đường ống kiến trúc của QĐ 2439/QĐ-TTg, các lớp nền tảng bên trong (Gốc, Đặc tả, Chủ, Danh mục) bảo đảm đầu vào sạch và chuẩn hóa cho lớp Giao dịch, từ đó chưng cất lên Tổng hợp, Phân tích phục vụ chỉ đạo điều hành và lọc công bố Dữ liệu mở cho xã hội.",
      memoryTip: "Đường ống đi từ thô đến tinh: Gốc → Đặc tả → Chủ → Danh mục → Giao dịch → Tổng hợp/Phân tích → Mở."
    },
    {
      id: "B2-191",
      docId: "DOC17",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Trong Khung quản trị, quản lý dữ liệu quốc gia theo Quyết định số 2439/QĐ-TTg, Lớp 'Tổ chức và trách nhiệm' phân định rõ các vai trò quản trị cốt lõi nào sau đây?",
      options: [
        "Chỉ có duy nhất một vai trò là lập trình viên phát triển phần mềm của nhà thầu bên ngoài",
        "Giao toàn bộ trách nhiệm dữ liệu cho bộ phận văn thư lưu trữ giấy của cơ quan",
        "Chủ sở hữu dữ liệu (Data Owner), Quản trị dữ liệu (Data Steward) cùng bộ phận tuân thủ, kỹ thuật, tạo lập và đổi mới sáng tạo",
        "Chỉ phân công trách nhiệm cho người đứng đầu cơ quan, không cần vai trò kỹ thuật và quản trị dữ liệu"
      ],
      answer: 2,
      explanation: "Lớp Tổ chức và trách nhiệm trong Khung quản trị, quản lý dữ liệu quốc gia (QĐ 2439/QĐ-TTg) thiết lập phân vai hiện đại: Chủ sở hữu dữ liệu (Data Owner), Quản trị dữ liệu (Data Steward) và các bộ phận chuyên môn (tuân thủ, kỹ thuật, tạo lập dữ liệu, đổi mới sáng tạo).",
      memoryTip: "Nhớ cặp vai trò chuẩn quốc tế trong QĐ 2439: Data Owner (Chủ sở hữu dữ liệu) & Data Steward (Quản trị dữ liệu)!"
    },
    {
      id: "B2-192",
      docId: "DOC17",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Phương án nào sau đây phản ánh đúng bộ nguyên tắc nền tảng trong Khung quản trị, quản lý dữ liệu quốc gia theo Quyết định số 2439/QĐ-TTg?",
      options: [
        "Thu thập một lần, một nguồn gốc duy nhất, đồng bộ liên tục, quản lý trọn vòng đời và bảo đảm an toàn, bảo mật",
        "Thu thập lặp lại tại nhiều cơ quan để đối chiếu thủ công; lưu trữ phân tán không đồng bộ; chỉ quản trị khi xảy ra sự cố",
        "Ưu tiên mở toàn bộ dữ liệu trước, đánh giá an toàn và phân quyền truy cập sau",
        "Giao mỗi đơn vị tự tạo nguồn dữ liệu gốc riêng để chủ động sử dụng độc lập"
      ],
      answer: 0,
      explanation: "Khung quản trị, quản lý dữ liệu quốc gia theo QĐ 2439/QĐ-TTg quán triệt 5 nguyên tắc xuyên suốt: thu thập một lần; một nguồn dữ liệu gốc tin cậy duy nhất; cập nhật đồng bộ liên tục; quản lý toàn bộ vòng đời dữ liệu; bảo đảm an toàn, an ninh và bảo mật.",
      memoryTip: "5 nguyên tắc quản trị QĐ 2439: Thu thập 1 lần – 1 nguồn gốc duy nhất – Đồng bộ liên tục – Trọn vòng đời – An toàn bảo mật."
    },
    {
      id: "B2-193",
      docId: "DOC17",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Trong các khối dữ liệu theo chức năng, nghiệp vụ của Khung kiến trúc dữ liệu quốc gia theo Quyết định số 2439/QĐ-TTg, dữ liệu về tổ chức bộ máy, biên chế, tài chính công, đầu tư công và quản lý tài sản công thuộc khối dữ liệu nào?",
      options: [
        "Khối dữ liệu phục vụ người dân, doanh nghiệp",
        "Khối dữ liệu phục vụ quản trị nguồn lực (nội bộ)",
        "Khối dữ liệu phục vụ an ninh, quốc phòng, trật tự an toàn xã hội",
        "Khối dữ liệu về thể chế, chính sách"
      ],
      answer: 1,
      explanation: "Trong mô hình các khối dữ liệu theo chức năng nghiệp vụ của QĐ 2439/QĐ-TTg, dữ liệu về tổ chức bộ máy, biên chế, tài chính công, đầu tư công, tài sản công và hành chính nội bộ thuộc 'Khối dữ liệu phục vụ quản trị nguồn lực (nội bộ)'.",
      memoryTip: "Bộ máy – Biên chế – Tài chính công – Đầu tư công – Tài sản công = Khối Quản trị nguồn lực (nội bộ)."
    },
    {
      id: "B2-194",
      docId: "DOC17",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Vì sao Quyết định số 2439/QĐ-TTg xác định mục tiêu trọng tâm là 'phá vỡ các cô lập dữ liệu (data silos)' giữa các bộ, ngành và địa phương?",
      options: [
        "Để hợp nhất toàn bộ các bộ, ngành thành một cơ quan hành chính duy nhất không còn phân công chuyên môn",
        "Để giảm nhu cầu đầu tư đường truyền mạng chuyên dùng giữa trung ương và địa phương",
        "Để xóa bỏ hoàn toàn việc phân quyền bảo mật giữa các cơ sở dữ liệu chuyên ngành",
        "Vì lưu trữ rời rạc, khác định dạng gây trùng lặp khai báo, lãng phí nguồn lực và cản trở tổng hợp, phân tích dữ liệu chung"
      ],
      answer: 3,
      explanation: "Data silos (cô lập/ốc đảo dữ liệu) là điểm nghẽn lớn nhất của chuyển đổi số: mỗi đơn vị tạo bảng riêng, khác tên trường và không liên thông. QĐ 2439/QĐ-TTg giải quyết tận gốc bằng Khung kiến trúc thống nhất + Khung quản trị + Từ điển dữ liệu dùng chung + điều phối qua NDOP.",
      memoryTip: "Thuốc đặc trị 'data silos' (ốc đảo dữ liệu) = QĐ 2439 (Kiến trúc + Quản trị + Từ điển dùng chung + NDOP)."
    },
    {
      id: "B2-195",
      docId: "DOC17",
      moduleId: "HP3",
      level: "thong-hieu",
      question: "Trong Khung quản trị, quản lý dữ liệu quốc gia theo Quyết định số 2439/QĐ-TTg, 04 lớp chức năng tổng thể hợp thành mô hình quản trị toàn diện gồm những lớp nào?",
      options: [
        "Lớp Phần cứng máy chủ, Lớp Hệ điều hành, Lớp Trình duyệt web và Lớp Giao diện người dùng",
        "Lớp Đấu thầu, Lớp Giải ngân, Lớp Kiểm toán tài chính và Lớp Lưu trữ hồ sơ giấy",
        "Lớp Quản lý nhà nước về dữ liệu; Lớp Tổ chức và trách nhiệm; Lớp Quy trình và vòng đời dữ liệu; và Lớp Kỹ thuật và công nghệ vận hành",
        "Lớp Mạng di động, Lớp Vệ tinh, Lớp Cáp quang biển và Lớp Trung tâm thương mại điện tử"
      ],
      answer: 2,
      explanation: "Khung quản trị, quản lý dữ liệu quốc gia (QĐ 2439/QĐ-TTg) thiết kế theo 04 lớp chức năng đồng bộ: (1) Quản lý nhà nước về dữ liệu (thể chế, tiêu chuẩn); (2) Tổ chức và trách nhiệm (Data Owner, Data Steward...); (3) Quy trình và vòng đời dữ liệu; (4) Kỹ thuật và công nghệ vận hành (NDOP, LGSP, metadata, Từ điển dữ liệu).",
      memoryTip: "4 lớp Khung quản trị QĐ 2439: Thể chế QLNN – Tổ chức & trách nhiệm – Quy trình vòng đời – Kỹ thuật công nghệ."
    },
    {
      id: "B2-196",
      docId: "DOC17",
      moduleId: "HP3",
      level: "van-dung",
      question: "Khi thiết kế mới Hệ thống cơ sở dữ liệu quản lý sáng kiến và nhiệm vụ khoa học công nghệ cấp tỉnh tại Khánh Hòa, nhóm phát triển đặt tên trường ngày tháng là 'Ngay_Cap' dạng văn bản tự do (text), trong khi Từ điển dữ liệu dùng chung theo Quyết định 2439/QĐ-TTg chuẩn hóa định dạng ngày chuẩn ISO và tên trường thống nhất. Là viên chức CNTT hạng III kiểm tra thiết kế, bạn xử lý như thế nào?",
      options: [
        "Giữ nguyên kiểu văn bản tự do để cán bộ nhập liệu gõ tay linh hoạt hơn theo thói quen",
        "Chuẩn hóa ngay tên trường, kiểu dữ liệu, định dạng và ngữ nghĩa theo Từ điển dữ liệu dùng chung v1.0 để tích hợp qua NDOP",
        "Chỉ chuẩn hóa tên trường ở màn hình giao diện, giữ nguyên kiểu văn bản tự do trong cơ sở dữ liệu lõi",
        "Đợi đến khi hệ thống vận hành được 03 năm rồi mới lập dự án nâng cấp chuyển đổi định dạng dữ liệu"
      ],
      answer: 1,
      explanation: "Tuân thủ Từ điển dữ liệu dùng chung (QĐ 2439/QĐ-TTg) ngay từ khâu thiết kế cấu trúc CSDL giúp tránh lỗi sai lệch ngữ nghĩa, bảo đảm tích hợp liên thông thông suốt với TTDLQG và NDOP mà không tốn chi phí đập đi làm lại.",
      memoryTip: "Áp dụng Từ điển dữ liệu dùng chung ngay từ lúc THIẾT KẾ CSDL — phòng bệnh hơn chữa bệnh!"
    },
    {
      id: "B2-197",
      docId: "DOC17",
      moduleId: "HP3",
      level: "van-dung",
      question: "UBND tỉnh Khánh Hòa yêu cầu xây dựng Bảng điều khiển (Dashboard) thông minh tích hợp mô hình dự báo nhu cầu chuyển đổi số và phân bổ ngân sách KH&CN cho 05 năm tới trên toàn tỉnh (từ cấp tỉnh đến cấp xã, phường, đặc khu). Trong Khung kiến trúc dữ liệu quốc gia theo Quyết định 2439/QĐ-TTg, đầu ra của hệ thống Dashboard dự báo này thuộc lớp dữ liệu và khối nghiệp vụ nào?",
      options: [
        "Lớp Dữ liệu tổng hợp / phân tích thuộc Khối dữ liệu phục vụ công tác chỉ đạo điều hành, xây dựng chính sách",
        "Lớp Dữ liệu gốc (Raw Data) thuộc Khối dữ liệu phục vụ an ninh, quốc phòng",
        "Lớp Dữ liệu danh mục (Reference Data) thuộc Khối dữ liệu về thể chế, chính sách",
        "Lớp Dữ liệu giao dịch (Transactional Data) thuộc Khối dữ liệu phục vụ người dân, doanh nghiệp"
      ],
      answer: 0,
      explanation: "Dashboard thông minh kết hợp tổng hợp thống kê và mô hình dự báo (BI/AI) để lãnh đạo UBND tỉnh hoạch định chính sách phân bổ nguồn lực thuộc lớp Dữ liệu tổng hợp / Dữ liệu phân tích và nằm trong Khối dữ liệu phục vụ công tác chỉ đạo điều hành, xây dựng chính sách.",
      memoryTip: "Dashboard lãnh đạo + Dự báo chính sách → Lớp Tổng hợp/Phân tích + Khối Chỉ đạo điều hành, xây dựng chính sách."
    },
    {
      id: "B2-198",
      docId: "DOC17",
      moduleId: "HP3",
      level: "van-dung",
      question: "Một sở chuyên ngành gặp tình trạng nhiều phần mềm khác nhau trong sở cùng lưu danh sách tổ chức KH&CN nhưng không rõ bộ phận nào chịu trách nhiệm phê duyệt quy tắc nghiệp vụ dữ liệu và bộ phận nào chịu trách nhiệm giám sát chất lượng hằng ngày. Vận dụng Khung quản trị, quản lý dữ liệu quốc gia theo Quyết định số 2439/QĐ-TTg, giải pháp tổ chức nào giải quyết triệt để nhất?",
      options: [
        "Để cả hai bộ phận tự chỉnh sửa song song theo nhu cầu riêng từng tuần",
        "Chuyển toàn bộ trách nhiệm nghiệp vụ dữ liệu cho nhà thầu viết phần mềm bên ngoài tự quyết định",
        "Đình chỉ hoạt động toàn bộ các phần mềm chuyên ngành cho đến khi không còn dữ liệu phát sinh",
        "Phân định rõ vai trò Chủ sở hữu dữ liệu (Data Owner) và Quản trị dữ liệu (Data Steward) cùng bộ phận kỹ thuật, tuân thủ"
      ],
      answer: 3,
      explanation: "Lớp Tổ chức và trách nhiệm của QĐ 2439/QĐ-TTg giải quyết tình trạng 'cha chung không ai khóc' bằng việc phân công rõ Chủ sở hữu dữ liệu (Data Owner), Quản trị dữ liệu (Data Steward) và các bộ phận kỹ thuật, tuân thủ, tạo lập dữ liệu.",
      memoryTip: "Hết cảnh 'cha chung không ai khóc' về dữ liệu nhờ phân vai rõ: Data Owner (Chủ sở hữu) + Data Steward (Quản trị chất lượng hằng ngày)."
    },
    {
      id: "B2-199",
      docId: "DOC17",
      moduleId: "HP3",
      level: "van-dung",
      question: "Sở Khoa học và Công nghệ muốn xây dựng bản đồ số (GIS) hiển thị vị trí các trạm quan trắc bức xạ, trung tâm đổi mới sáng tạo và doanh nghiệp công nghệ trên địa bàn tỉnh Khánh Hòa chuẩn hóa theo Quyết định số 2439/QĐ-TTg. Hệ thống này cần ánh xạ trực tiếp với nhóm miền dữ liệu lõi nào?",
      options: [
        "Chỉ cần Miền dữ liệu Con người mà không cần thông tin về tổ chức và không gian địa lý",
        "Chỉ cần tự vẽ bản đồ hình ảnh tĩnh không cần kết nối dữ liệu địa chỉ và nền địa lý quốc gia",
        "Miền dữ liệu Tổ chức, Miền dữ liệu Địa chỉ và Miền dữ liệu Nền địa lý (bản đồ số, GIS)",
        "Chỉ liên kết với Miền dữ liệu Tài sản công mà không cần Miền dữ liệu Địa chỉ và Nền địa lý"
      ],
      answer: 2,
      explanation: "Để hiển thị chính xác bản đồ số GIS về các tổ chức, trạm quan trắc và doanh nghiệp công nghệ theo chuẩn QĐ 2439/QĐ-TTg, hệ thống cần liên kết và ánh xạ trực tiếp với 03 miền dữ liệu lõi: Tổ chức, Địa chỉ và Nền địa lý (GIS).",
      memoryTip: "Bản đồ số GIS doanh nghiệp/cơ sở = Miền Tổ chức + Miền Địa chỉ + Miền Nền địa lý!"
    },
    {
      id: "B2-200",
      docId: "DOC17",
      moduleId: "HP3",
      level: "van-dung",
      question: "Khi rà soát kiến trúc tích hợp dữ liệu của tỉnh Khánh Hòa để kết nối đồng bộ với Trung tâm Dữ liệu quốc gia theo Quyết định số 2439/QĐ-TTg, vì sao hệ thống thông tin của tỉnh bắt buộc phải gắn kèm đầy đủ 'Dữ liệu đặc tả (Metadata)' và đi qua luồng điều phối NDOP thay vì chỉ đẩy các tệp bảng tính rời rạc?",
      options: [
        "Vì Dữ liệu đặc tả chỉ là thủ tục hình thức nhằm tăng dung lượng lưu trữ của hệ thống",
        "Dữ liệu đặc tả giúp hiểu đúng cấu trúc, nguồn gốc dữ liệu còn NDOP bảo đảm điều phối tập trung, giám sát và truy vết với TTDLQG",
        "Vì các tệp bảng tính rời rạc không thể lưu trữ được chữ tiếng Việt có dấu",
        "Vì NDOP chỉ chấp nhận tiếp nhận các tệp hình ảnh quét từ tài liệu giấy có chữ ký tươi"
      ],
      answer: 1,
      explanation: "Theo QĐ 2439/QĐ-TTg, Metadata (Dữ liệu đặc tả) giúp máy tính và cơ quan quản lý nhận diện chính xác nguồn gốc, cấu trúc, ngữ nghĩa, vòng đời dữ liệu, còn NDOP thực hiện điều phối, giám sát, truy vết luồng chia sẻ dữ liệu tập trung, bảo đảm chất lượng và an toàn khi liên thông với TTDLQG.",
      memoryTip: "Metadata giúp 'hiểu đúng dữ liệu' + NDOP giúp 'điều phối, giám sát, truy vết thông suốt' với TTDLQG!"
    }
  ]
});

window.INTERVIEW_CARDS.push(
  // ==================== 10 THẺ PHỎNG VẤN HỌC PHẦN 2 (PV-21 đến PV-30) ====================
  {
    id: "PV-21",
    docIds: ["DOC08"],
    moduleId: "HP2",
    difficulty: "trong-tam",
    question: "Anh/chị hãy trình bày những điểm mới mang tính đột phá của Luật Chuyển đổi số số 148/2025/QH15 so với Luật Công nghệ thông tin năm 2006 và ý nghĩa đối với công tác chuyển đổi số tại địa phương.",
    legalBasis: "Luật Chuyển đổi số số 148/2025/QH15 (thông qua 11/12/2025, hiệu lực 01/7/2026, 8 Chương 48 Điều).",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, từ ngày 01/7/2026, Luật Chuyển đổi số số 148/2025/QH15 (gồm 8 Chương, 48 Điều) chính thức có hiệu lực và thay thế Luật Công nghệ thông tin năm 2006, tạo hành lang pháp lý toàn diện đầu tiên cho chuyển đổi số quốc gia.",
      "N (Nội dung): Có 3 bước ngoặt cốt lõi: Thứ nhất, chuyển tư duy từ tin học hóa quy trình cũ sang chuyển đổi phương thức hoạt động dựa trên dữ liệu và nền tảng số dùng chung trên 3 trụ cột Chính phủ số – Kinh tế số – Xã hội số và công dân số. Thứ hai, luật hóa nguyên tắc lấy người dân, doanh nghiệp làm trung tâm, khai báo một lần là mặc định và cung cấp mặc định dịch vụ công trực tuyến toàn trình. Thứ ba, bảo đảm nguồn lực tài chính tối thiểu 1% tổng chi NSNN hằng năm cho CĐS (nằm trong mức tối thiểu 3% cho KH&CN, ĐMST, CĐS) và cấm nghiêm ngặt hành vi cát cứ thông tin, tạo độc quyền (Điều 5).",
      "L (Liên hệ): Nếu trúng tuyển viên chức CNTT hạng III tại Sở KH&CN tỉnh Khánh Hòa, em sẽ vận dụng Luật 148/2025 khi tham mưu rà soát kế hoạch CĐS của tỉnh, ưu tiên dùng chung nền tảng số từ cấp tỉnh liên thông trực tiếp xuống cấp xã (xã, phường, đặc khu), kiên quyết chống đầu tư manh mún, trùng lặp."
    ],
    pitfall: "Tuyệt đối không viện dẫn Luật CNTT 2006 là luật hiện hành và không nhắc tới mô hình 'cấp huyện' vì địa phương đã vận hành mô hình chính quyền 2 cấp."
  },
  {
    id: "PV-22",
    docIds: ["DOC08"],
    moduleId: "HP2",
    difficulty: "trong-tam",
    question: "Nguyên tắc 'khai báo một lần là mặc định' và cung cấp dịch vụ công trực tuyến toàn trình trong Luật Chuyển đổi số số 148/2025/QH15 được hiểu và triển khai như thế nào để phục vụ người dân, doanh nghiệp?",
    legalBasis: "Điều 6 và Chương IV (Chính phủ số) Luật Chuyển đổi số số 148/2025/QH15; Nghị định 224/2026/NĐ-CP.",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, nguyên tắc khai báo một lần là mặc định và cung cấp mặc định dịch vụ công trực tuyến toàn trình là điểm nhấn đột phá trong Điều 6 và Chương Chính phủ số của Luật Chuyển đổi số 148/2025/QH15, được cụ thể hóa tại Nghị định 224/2026/NĐ-CP.",
      "N (Nội dung): Thứ nhất, khi thông tin của người dân, doanh nghiệp đã được cung cấp và cơ quan nhà nước quản lý hợp pháp trong CSDL quốc gia, chuyên ngành thì hệ thống phải tự động kết nối, chia sẻ, điền sẵn biểu mẫu và không được yêu cầu nộp lại giấy tờ trùng lặp. Thứ hai, thủ tục hành chính mặc định phải cung cấp trực tuyến toàn trình (trừ trường hợp pháp luật quy định khác hoặc sự cố kỹ thuật). Thứ ba, nếu chỉ cung cấp một phần do yêu cầu khách quan như thẩm tra hiện trường thì phải công khai rõ lý do trên Cổng Dịch vụ công quốc gia.",
      "L (Liên hệ): Ở vị trí CNTT hạng III tại Sở KH&CN Khánh Hòa, em sẽ phối hợp rà soát toàn bộ biểu mẫu điện tử thủ tục ngành KH&CN (tiêu chuẩn đo lường, an toàn bức xạ, nhiệm vụ KH&CN...), tích hợp dữ liệu từ VNeID và CSDL quốc gia để tự động điền thông tin, cắt giảm tối đa giấy tờ cho doanh nghiệp và người dân."
    ],
    pitfall: "Tránh hiểu nhầm 'khai báo một lần' nghĩa là người dân không cần xác thực lại danh tính; thực chất hệ thống tái sử dụng dữ liệu hợp pháp đã có qua kết nối an toàn và người dân chỉ kiểm tra, xác nhận."
  },
  {
    id: "PV-23",
    docIds: ["DOC08"],
    moduleId: "HP2",
    difficulty: "nang-cao",
    question: "Luật Chuyển đổi số số 148/2025/QH15 quy định như thế nào về nguồn lực tài chính, hạ tầng số công cộng và bảo đảm chủ quyền số quốc gia?",
    legalBasis: "Chương III (Biện pháp bảo đảm chuyển đổi số) và các quy định chung của Luật Chuyển đổi số số 148/2025/QH15.",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, để chuyển đổi số đi vào thực chất, Luật Chuyển đổi số 148/2025/QH15 đã luật hóa đồng bộ 3 trụ đỡ bảo đảm gồm nguồn lực tài chính, hạ tầng số và chủ quyền số quốc gia.",
      "N (Nội dung): Thứ nhất về tài chính, Nhà nước cam kết bố trí tối thiểu 1% tổng chi NSNN hằng năm cho chuyển đổi số, trích từ nguồn tối thiểu 3% tổng chi NSNN dành cho KH&CN, ĐMST và CĐS, tăng dần theo yêu cầu phát triển. Thứ hai về hạ tầng số, luật hóa 5 cấu phần thiết yếu (viễn thông, trung tâm dữ liệu, điện toán đám mây, M2M và hạ tầng số công cộng do Nhà nước đầu tư hoặc bảo đảm vận hành dùng chung). Thứ ba về chủ quyền số, gắn chặt phát triển số với làm chủ công nghệ chiến lược (AI, Big Data, Cloud nội địa), bảo đảm an toàn, an ninh mạng và bảo vệ dữ liệu cá nhân.",
      "L (Liên hệ): Tại Sở KH&CN tỉnh Khánh Hòa, em sẽ căn cứ mốc sàn 1% tổng chi NSNN để tham mưu lập kế hoạch vốn CĐS hằng năm và 5 năm, ưu tiên đầu tư hạ tầng số dùng chung của tỉnh và ứng dụng công nghệ nội địa bảo đảm an ninh mạng."
    ],
    pitfall: "Không nhầm lẫn 1% với 3% (1% riêng cho CĐS nằm trong gói 3% chung cho KH&CN, ĐMST và CĐS), và không đánh đồng 'chủ quyền số' với việc đóng cửa, cô lập khỏi chuẩn quốc tế."
  },
  {
    id: "PV-24",
    docIds: ["DOC09"],
    moduleId: "HP2",
    difficulty: "trong-tam",
    question: "Theo Nghị định số 224/2026/NĐ-CP, một hệ thống thông tin được nhận diện là 'nền tảng số' dựa trên tiêu chí nào và những nhóm nền tảng số nào bắt buộc tuân thủ yêu cầu tối thiểu?",
    legalBasis: "Nghị định số 224/2026/NĐ-CP ngày 24/6/2026 (hiệu lực 01/7/2026, 9 Chương, 11 Mục, 92 Điều).",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, Nghị định số 224/2026/NĐ-CP ngày 24/6/2026 (có hiệu lực từ 01/7/2026) là văn bản hướng dẫn trực tiếp Luật Chuyển đổi số, quy định rõ tiêu chí nhận diện và yêu cầu tối thiểu đối với nền tảng số.",
      "N (Nội dung): Thứ nhất, tiêu chí xác định nền tảng số gồm xác định rõ đơn vị vận hành và có ít nhất 02 bên độc lập tham gia sử dụng, thực hiện vai trò trung gian giao dịch điện tử, kết nối cung - cầu hoặc cung cấp hạ tầng/sản phẩm dùng chung phát triển ứng dụng. Thứ hai, 04 nhóm nền tảng số bắt buộc tuân thủ yêu cầu tối thiểu là: nền tảng số dùng chung của CQNN, nền tảng phục vụ lợi ích công, nền tảng cung cấp dịch vụ số thiết yếu và nền tảng của tổ chức/DN được giao cung cấp dịch vụ công. Thứ ba, các yêu cầu tối thiểu phải cài sẵn ngay từ khâu phê duyệt chủ trương đầu tư gồm kiến trúc mở, dữ liệu mở, kết nối liên thông CSDLQG và bảo đảm an toàn thông tin.",
      "L (Liên hệ): Khi tham gia thẩm định hồ sơ dự án/nhiệm vụ CĐS của các sở, ban, ngành và cấp xã tại Khánh Hòa, em sẽ dùng bộ tiêu chí tối thiểu của NĐ 224/2026 như một checklist bắt buộc ngay từ bước đề xuất chủ trương đầu tư để ngăn hệ thống đóng kín, thiếu liên thông."
    ],
    pitfall: "Bỏ sót nhóm nền tảng của tổ chức, doanh nghiệp được giao cung cấp dịch vụ công hoặc quên chi tiết 'kiến trúc mở, dữ liệu mở, liên thông ngay từ chủ trương đầu tư'."
  },
  {
    id: "PV-25",
    docIds: ["DOC09"],
    moduleId: "HP2",
    difficulty: "nang-cao",
    question: "Anh/chị hãy phân tích mô hình 4 mức độ 'dịch vụ công trực tuyến chủ động' và cơ chế hỗ trợ tài chính cho doanh nghiệp tham gia thử nghiệm công nghệ số mới (sandbox) theo Nghị định số 224/2026/NĐ-CP.",
    legalBasis: "Nghị định số 224/2026/NĐ-CP ngày 24/6/2026 của Chính phủ.",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, hai điểm cải cách rất hiện đại tại Nghị định 224/2026/NĐ-CP là mô hình dịch vụ công trực tuyến chủ động 4 mức độ và cơ chế tài chính đột phá cho phát triển thử nghiệm (sandbox) công nghệ số.",
      "N (Nội dung): Thứ nhất, dịch vụ công trực tuyến chủ động triển khai thống nhất trên Cổng DVCQG và VNeID chuyển từ 'chờ dân nộp' sang 'chủ động phục vụ' qua 4 mức: Mức 1 (Nhắc nhở sự kiện/nghĩa vụ), Mức 2 (Chuẩn bị sẵn hồ sơ từ dữ liệu để dân xác nhận), Mức 3 (Khuyến nghị phương án tối ưu), Mức 4 (Tự động giải quyết không cần nộp hồ sơ nhưng vẫn bảo đảm quyền từ chối hoặc điều chỉnh của người dân). Thứ hai, về sandbox, doanh nghiệp thử nghiệm giải pháp chưa sẵn có hoặc chưa có tiền lệ dùng NSNN tự chịu chi phí ban đầu; nếu kết quả đạt yêu cầu sẽ được xem xét hỗ trợ tối đa 30% chi phí/tổng mức đầu tư và không quá 15 tỷ đồng/nhiệm vụ, đồng thời mở ra cơ hội được cơ quan nhà nước đặt hàng sau thử nghiệm.",
      "L (Liên hệ): Tại Sở KH&CN Khánh Hòa — cơ quan đầu mối đổi mới sáng tạo và chuyển đổi số của tỉnh, em sẽ tham mưu vừa nâng cấp thủ tục hành chính ngành KH&CN lên các mức chủ động trên VNeID, vừa phổ biến cơ chế sandbox 30% – 15 tỷ đồng để thu hút doanh nghiệp công nghệ thử nghiệm giải pháp đô thị thông minh, dữ liệu biển đảo cho tỉnh."
    ],
    pitfall: "Quên điều kiện 'kết quả thử nghiệm đạt yêu cầu' mới được hỗ trợ NSNN (tối đa 30% và không quá 15 tỷ) hoặc quên quyền từ chối/điều chỉnh của công dân ở Mức độ 4."
  },
  {
    id: "PV-26",
    docIds: ["DOC10"],
    moduleId: "HP2",
    difficulty: "trong-tam",
    question: "Thông tư số 39/2026/TT-BKHCN ngày 01/7/2026 quy định cơ cấu chi phí dự án chuyển đổi số, giới hạn chi phí dự phòng và các phương pháp xác định chi phí (nhất là báo giá và phần mềm nội bộ) như thế nào?",
    legalBasis: "Thông tư số 39/2026/TT-BKHCN ngày 01/7/2026 của Bộ trưởng Bộ Khoa học và Công nghệ (hiệu lực 01/7/2026).",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, lập và quản lý chi phí đầu tư, mua sắm, thuê dịch vụ cho chuyển đổi số sử dụng NSNN hiện nay được điều chỉnh trực tiếp bởi Thông tư số 39/2026/TT-BKHCN ngày 01/7/2026 do Bộ trưởng Bộ KH&CN ban hành.",
      "N (Nội dung): Thứ nhất, cơ cấu tổng mức đầu tư và dự toán gồm 5 nhóm: chi phí trang thiết bị (hoặc thuê dịch vụ công nghệ số), chi phí quản lý dự án (tổng phần tự làm và thuê tư vấn QLDA không vượt trần duyệt trong TMĐT), chi phí tư vấn đầu tư, chi phí khác (kiểm thử, tạo lập CSDL, đào tạo...) và chi phí dự phòng (tối đa 10% trong TMĐT và tối đa 7% trong dự toán). Thứ hai, chuẩn hóa các phương pháp định giá linh hoạt theo đặc thù công nghệ: định mức KT-KT, suất chi phí, dữ liệu thị trường, kết quả trúng thầu tương tự, thẩm định giá, giá niêm yết và báo giá (tối thiểu 01 báo giá, khuyến khích nhiều hơn 01 báo giá để khách quan). Thứ ba, với phần mềm nội bộ, áp dụng phương pháp so sánh, chuyên gia, tính chi phí, báo giá thị trường hoặc kết hợp và bóc tách chi phí nhân công theo công đoạn (man-day/man-month và đơn giá).",
      "L (Liên hệ): Là viên chức CNTT hạng III tại Sở KH&CN — đơn vị trực tiếp thẩm định thiết kế, dự toán nhiệm vụ CĐS trên địa bàn tỉnh, em sẽ kiểm soát chặt chẽ cả 5 khoản mục chi phí, không duyệt dự toán phần mềm nội bộ 'con số vo' mà yêu cầu bóc tách rõ công đoạn và kiểm soát đúng trần dự phòng 10%/7%."
    ],
    pitfall: "Nhầm lẫn cơ quan ban hành là Bộ TT&TT (đã hợp nhất chức năng về Bộ KH&CN) hoặc cứng nhắc cho rằng lúc nào cũng bắt buộc đủ 03 báo giá (TT 39 cho phép tối thiểu 01 báo giá và khuyến khích > 01 báo giá)."
  },
  {
    id: "PV-27",
    docIds: ["DOC10"],
    moduleId: "HP2",
    difficulty: "tinh-huong",
    question: "Khi một đơn vị sự nghiệp công lập đề xuất giải pháp ứng dụng công nghệ số bằng ngân sách nhà nước, anh/chị căn cứ Thông tư số 39/2026/TT-BKHCN phân biệt khi nào nên đầu tư xây mới và khi nào nên thuê dịch vụ công nghệ số, đồng thời làm sao tránh tình trạng 'đầu tư xong không có kinh phí vận hành'?",
    legalBasis: "Thông tư số 39/2026/TT-BKHCN ngày 01/7/2026 của Bộ trưởng Bộ KH&CN; Nghị định 224/2026/NĐ-CP.",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, Thông tư số 39/2026/TT-BKHCN quy định đầy đủ cả 4 mảng chi phí: chi thường xuyên, dự án đầu tư công, thuê dịch vụ công nghệ số (sẵn có và không sẵn có) và dự toán chi phí quản trị, vận hành, bảo trì sản phẩm sau đầu tư.",
      "N (Nội dung): Thứ nhất, với nhu cầu tiêu chuẩn đã phổ biến trên thị trường (như hạ tầng điện toán đám mây, phần mềm SaaS, hội nghị truyền hình, xử lý dữ liệu...), cần ưu tiên thuê dịch vụ công nghệ số sẵn có để triển khai nhanh, tối ưu NSNN và không phải tự gánh khấu hao phần cứng; với yêu cầu đặc thù nhưng muốn chuyển giao trách nhiệm kỹ thuật có thể tính phương án thuê dịch vụ không sẵn có; chỉ đầu tư xây mới khi thật sự cần sở hữu hạ tầng cốt lõi hoặc nền tảng dùng chung lâu dài. Thứ hai, TT 39/2026 cập nhật rõ các nội dung chi mới như hệ thống AI, nền tảng số, thuê chuyên gia, đào tạo nhân lực. Thứ ba, để hệ thống không bị 'chết lâm sàng' sau bàn giao, ngay khi kết thúc đầu tư cần lập dự toán chi phí quản trị, vận hành, bảo trì đúng nội dung công việc quy định tại Thông tư 39.",
      "L (Liên hệ): Khi tham mưu dự toán tại Sở KH&CN tỉnh Khánh Hòa, em sẽ đánh giá bài toán tổng chi phí vòng đời (TCO) giữa đầu tư và thuê dịch vụ, đồng thời chủ động hướng dẫn các cơ quan cấp tỉnh và cấp xã lập dự toán quản trị, vận hành, bảo trì hằng năm ngay từ khâu chuẩn bị bàn giao."
    ],
    pitfall: "Chỉ nhìn chi phí mua ban đầu mà quên tổng chi phí vòng đời (quản trị, vận hành, bảo trì) hoặc không phân biệt được thuê dịch vụ sẵn có với thuê dịch vụ không sẵn có trên thị trường."
  },
  {
    id: "PV-28",
    docIds: ["DOC11"],
    moduleId: "HP2",
    difficulty: "trong-tam",
    question: "Anh/chị hãy trình bày quy trình quản lý chất lượng, kiểm thử phần mềm nội bộ và vận hành thử bắt buộc trước khi nghiệm thu sản phẩm, dịch vụ chuyển đổi số theo Thông tư số 41/2026/TT-BKHCN.",
    legalBasis: "Thông tư số 41/2026/TT-BKHCN ngày 01/7/2026 của Bộ trưởng Bộ KH&CN (các Phụ lục I đến VII).",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, song hành với Thông tư 39 về chi phí là Thông tư số 41/2026/TT-BKHCN ngày 01/7/2026 của Bộ trưởng Bộ KH&CN quy định chi tiết về phát triển thử nghiệm và quản lý chất lượng các hoạt động đầu tư, mua sắm, thuê dịch vụ CĐS sử dụng NSNN.",
      "N (Nội dung): Quy trình kiểm soát chất lượng gồm 3 chốt chặn chặt chẽ: Thứ nhất, giám sát xuyên suốt bằng Nhật ký triển khai (Phụ lục II) và hoàn thành kiểm thử phần mềm nội bộ (Phụ lục III — có thể kiểm thử toàn bộ hoặc từng hạng mục theo thống nhất 3 bên, nhưng bắt buộc hoàn tất trước khi vận hành thử và nghiệm thu cuối). Thứ hai, bắt buộc vận hành thử (Phụ lục IV & VII) tại ít nhất 01 đơn vị thụ hưởng về 5 nhóm tiêu chí: chức năng nghiệp vụ, tính ổn định, tích hợp/liên thông, an ninh mạng và độ sẵn sàng; riêng dịch vụ công nghệ số phải đối chiếu tiêu chí chất lượng tại Phụ lục VI. Thứ ba, chỉ khi kết quả vận hành thử đạt yêu cầu mới lập Biên bản nghiệm thu kỹ thuật, Biên bản nghiệm thu bàn giao (Phụ lục II) và tập hợp đầy đủ Danh mục hồ sơ hoàn thành dự án (Phụ lục V).",
      "L (Liên hệ): Với vai trò viên chức CNTT hạng III tại Sở KH&CN Khánh Hòa, em sẽ tuân thủ nghiêm quy trình 'Nhật ký – Kiểm thử – Vận hành thử ≥1 đơn vị – Nghiệm thu kỹ thuật – Bàn giao – Hồ sơ hoàn thành' cho mọi dự án và gói thuê dịch vụ số, bảo đảm mỗi đồng ngân sách tạo ra sản phẩm chạy thật, an toàn thật."
    ],
    pitfall: "Nhầm lẫn thứ tự (ký nghiệm thu bàn giao rồi mới vận hành thử) hoặc nghĩ rằng phần mềm thương mại/dịch vụ thuê sẵn có thì được miễn vận hành thử tại đơn vị thụ hưởng."
  },
  {
    id: "PV-29",
    docIds: ["DOC11"],
    moduleId: "HP2",
    difficulty: "tinh-huong",
    question: "Giả sử vào cuối tháng 12, nhà thầu triển khai hệ thống phần mềm chuyển đổi số cho Sở KH&CN đề nghị ký gấp biên bản nghiệm thu bàn giao để kịp giải ngân vốn, nhưng hệ thống mới kiểm thử xong một nửa phân hệ và đang phát sinh lỗi treo hệ thống, cảnh báo lỗ hổng an ninh mạng khi vận hành thử. Anh/chị sẽ tham mưu xử lý thế nào theo Thông tư số 41/2026/TT-BKHCN?",
    legalBasis: "Thông tư số 41/2026/TT-BKHCN ngày 01/7/2026 (Phụ lục II, III, IV, VII).",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, đây là tình huống thực tiễn rất nhạy cảm giữa áp lực tiến độ giải ngân và kỷ luật quản lý chất lượng theo Thông tư số 41/2026/TT-BKHCN ngày 01/7/2026.",
      "N (Nội dung): Em sẽ tham mưu xử lý kiên quyết theo 3 bước đúng quy định: Thứ nhất, tuyệt đối không ký biên bản nghiệm thu bàn giao lần cuối, vì Phụ lục III TT 41 bắt buộc phải hoàn thành đầy đủ kiểm thử phần mềm nội bộ trước khi vận hành thử và nghiệm thu bàn giao. Thứ hai, đối với lỗi hiệu năng và cảnh báo an ninh mạng phát sinh khi vận hành thử, áp dụng đúng quy định tổ chức họp ngay giữa các bên liên quan (chủ đầu tư, nhà thầu, tư vấn giám sát, đơn vị thụ hưởng) để lập biên bản ghi nhận và thống nhất ngừng vận hành thử hoặc điều chỉnh kế hoạch khắc phục triệt để. Thứ ba, chỉ sau khi nhà thầu khắc phục xong, kiểm thử lại đạt chuẩn an ninh mạng, ổn định và vận hành thử đạt yêu cầu mới tiến hành nghiệm thu kỹ thuật và nghiệm thu bàn giao.",
      "L (Liên hệ): Là viên chức CNTT của Sở KH&CN Khánh Hòa, em xác định giữ vững nguyên tắc pháp lý và an toàn hệ thống là trên hết; đồng thời ngay từ đầu dự án cần lập kế hoạch tiến độ sát thực, theo dõi chặt Nhật ký triển khai để không bị dồn lỗi vào sát hạn giải ngân cuối năm."
    ],
    pitfall: "Thỏa hiệp ký nghiệm thu khống kèm 'cam kết miệng' để kịp giải ngân cuối năm — đây là sai phạm nghiêm trọng về quản lý chất lượng và có thể dẫn đến rủi ro an ninh mạng, xử lý kỷ luật viên chức."
  },
  {
    id: "PV-30",
    docIds: ["DOC08","DOC09","DOC10","DOC11"],
    moduleId: "HP2",
    difficulty: "tinh-huong",
    question: "Anh/chị hãy xâu chuỗi 4 văn bản của Học phần 2 (Luật 148/2025, NĐ 224/2026, TT 39/2026 và TT 41/2026) để mô tả trọn vòng đời quản lý một nhiệm vụ/dự án nền tảng số dùng chung cấp tỉnh tại Sở KH&CN tỉnh Khánh Hòa.",
    legalBasis: "Luật Chuyển đổi số 148/2025/QH15; NĐ 224/2026/NĐ-CP; TT 39/2026/TT-BKHCN; TT 41/2026/TT-BKHCN.",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, 4 văn bản Học phần 2 đều cùng có hiệu lực mốc 01/7/2026, tạo thành một vòng đời quản trị khép kín cho mọi dự án, nhiệm vụ chuyển đổi số sử dụng NSNN.",
      "N (Nội dung): Vòng đời gồm 4 chặng nối tiếp nhau: (1) Định hướng & Nguồn lực theo Luật 148/2025: xác định mục tiêu phục vụ người dân/doanh nghiệp, nguyên tắc khai báo một lần, ưu tiên nền tảng dùng chung trong khung tối thiểu 1% tổng chi NSNN; (2) Thiết kế yêu cầu & Kế hoạch theo NĐ 224/2026: đưa vào Kế hoạch 5 năm/hằng năm, cài sẵn yêu cầu tối thiểu (kiến trúc mở, dữ liệu mở, liên thông, DVC toàn trình/chủ động) hoặc áp dụng cơ chế sandbox nếu công nghệ chưa có tiền lệ; (3) Lập & Quản lý chi phí theo TT 39/2026 ('39 Tiền'): bóc tách dự toán theo định mức/báo giá/man-day, kiểm soát trần QLDA và dự phòng 10%/7%, lập dự toán vận hành bảo trì; (4) Kiểm soát chất lượng & Nghiệm thu theo TT 41/2026 ('41 Chất'): theo dõi Nhật ký triển khai, hoàn tất kiểm thử phần mềm nội bộ, vận hành thử tại ít nhất 1 đơn vị thụ hưởng đạt an ninh mạng/ổn định rồi mới nghiệm thu bàn giao và lập hồ sơ hoàn thành.",
      "L (Liên hệ): Nắm vững chuỗi '148 Định hướng → 224 Yêu cầu nền tảng → 39 Tiền → 41 Chất' giúp em với tư cách viên chức CNTT hạng III tại Sở KH&CN Khánh Hòa có thể tham mưu trọn vẹn từ chủ trương đầu tư, thẩm định dự toán đến nghiệm thu, bàn giao liên thông từ tỉnh xuống xã, phường, đặc khu."
    ],
    pitfall: "Trình bày rời rạc từng văn bản mà không chỉ ra tính liên kết theo chuỗi thời gian từ chủ trương → thiết kế → dự toán → kiểm thử/vận hành thử → bàn giao vận hành."
  },

  // ==================== 10 THẺ PHỎNG VẤN HỌC PHẦN 3 (PV-31 đến PV-40) ====================
  {
    id: "PV-31",
    docIds: ["DOC12"],
    moduleId: "HP3",
    difficulty: "trong-tam",
    question: "Anh/chị hãy khái quát bố cục, cách phân loại dữ liệu và vai trò của Trung tâm Dữ liệu quốc gia, Cơ sở dữ liệu tổng hợp quốc gia theo Luật Dữ liệu số 60/2024/QH15.",
    legalBasis: "Luật Dữ liệu số 60/2024/QH15 (thông qua 30/11/2024, hiệu lực 01/7/2025, 5 Chương 46 Điều).",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, Luật Dữ liệu số 60/2024/QH15 (gồm 5 Chương, 46 Điều, hiệu lực từ 01/7/2025) là đạo luật nền tảng đầu tiên điều chỉnh toàn diện vòng đời dữ liệu số, áp dụng cho cả tổ chức, cá nhân Việt Nam và nước ngoài liên quan đến dữ liệu số tại Việt Nam.",
      "N (Nội dung): Thứ nhất về phân loại dữ liệu, Luật phân loại theo mức độ quan trọng gồm dữ liệu cốt lõi, dữ liệu quan trọng (thuộc Danh mục do Thủ tướng Chính phủ ban hành) và dữ liệu khác; đồng thời phân loại dữ liệu dùng chung, dùng riêng, dữ liệu mở, dữ liệu gốc. Thứ hai, Chương III (Điều 30–37) thiết lập hạ tầng chiến lược gồm Trung tâm Dữ liệu quốc gia (hạ tầng kỹ thuật đặc biệt chống chịu cao, bảo mật nghiêm ngặt) và Cơ sở dữ liệu tổng hợp quốc gia (nơi tổng hợp, đồng bộ dữ liệu từ các CSDL quốc gia và chuyên ngành nhằm phục vụ quản lý nhà nước, hoạch định chính sách, cải cách TTHC và dịch vụ công). Thứ ba, Điều 10 nghiêm cấm hành vi giả mạo, làm sai lệch, làm mất dữ liệu công hoặc tấn công phá hoại hạ tầng dữ liệu.",
      "L (Liên hệ): Khi công tác tại Sở KH&CN tỉnh Khánh Hòa, em sẽ tham mưu rà soát, phân loại chuẩn xác các cơ sở dữ liệu chuyên ngành KH&CN ngay từ đầu để thiết lập chế độ bảo vệ tương ứng và chuẩn hóa kết nối đồng bộ lên Cơ sở dữ liệu tổng hợp quốc gia."
    ],
    pitfall: "Hiểu nhầm Cơ sở dữ liệu tổng hợp quốc gia sẽ xóa bỏ hoàn toàn các cơ sở dữ liệu chuyên ngành của bộ, ngành, địa phương — thực tế nó tổng hợp và đồng bộ dữ liệu từ các CSDL đó."
  },
  {
    id: "PV-32",
    docIds: ["DOC12"],
    moduleId: "HP3",
    difficulty: "nang-cao",
    question: "Theo Luật Dữ liệu số 60/2024/QH15, trong những trường hợp nào tổ chức, cá nhân bắt buộc phải cung cấp dữ liệu cho cơ quan nhà nước không cần sự đồng ý của chủ thể dữ liệu? Luật mở ra những định chế mới nào để phát triển kinh tế dữ liệu?",
    legalBasis: "Luật Dữ liệu số 60/2024/QH15 (Chương I, II và Chương IV Điều 38–43).",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, Luật Dữ liệu số 60/2024/QH15 vừa bảo đảm năng lực ứng phó của Nhà nước trong tình huống đặc biệt, vừa lần đầu tiên kiến tạo hành lang pháp lý cho thị trường và kinh tế dữ liệu.",
      "N (Nội dung): Thứ nhất, bên cạnh khuyến khích cung cấp tự nguyện, tổ chức và cá nhân bắt buộc phải cung cấp dữ liệu cho CQNN có thẩm quyền không cần sự đồng ý của chủ thể dữ liệu trong 03 trường hợp: (1) ứng phó tình trạng khẩn cấp (quốc phòng, an ninh, thảm họa lớn, dịch bệnh nguy hiểm); (2) có nguy cơ đe dọa trực tiếp ANQG, TTATXH, sức khỏe cộng đồng chưa đến mức ban bố tình trạng khẩn cấp; (3) phục vụ điều tra, xử lý tội phạm hoặc thanh tra, kiểm tra theo pháp luật chuyên ngành. Thứ hai, về phát triển kinh tế dữ liệu, Luật thành lập Quỹ Phát triển dữ liệu quốc gia (quỹ tài chính nhà nước ngoài ngân sách ở cấp trung ương, huy động NSNN và tài trợ tự nguyện) và tạo hành lang pháp lý tại Chương IV cho 03 dịch vụ mới: trung gian dữ liệu, phân tích/tổng hợp dữ liệu và sàn dữ liệu.",
      "L (Liên hệ): Với đặc thù tỉnh Khánh Hòa là địa phương ven biển thường chịu ảnh hưởng bão lụt đồng thời giàu tiềm năng kinh tế biển và du lịch số, em có thể tham mưu vừa xây dựng quy trình huy động dữ liệu kịp thời khi ứng phó thiên tai khẩn cấp, vừa khuyến khích doanh nghiệp công nghệ địa phương khai thác dữ liệu mở và dịch vụ dữ liệu hợp pháp."
    ],
    pitfall: "Liệt kê thiếu 1 trong 3 trường hợp bắt buộc cung cấp dữ liệu cho CQNN hoặc nhầm Quỹ Phát triển dữ liệu quốc gia là quỹ thương mại/ngân sách cấp tỉnh."
  },
  {
    id: "PV-33",
    docIds: ["DOC13"],
    moduleId: "HP3",
    difficulty: "trong-tam",
    question: "Theo Nghị định số 165/2025/NĐ-CP hướng dẫn Luật Dữ liệu, làm sao phân biệt dữ liệu cốt lõi với dữ liệu quan trọng và bí mật nhà nước? Việc kiểm soát dữ liệu xuyên biên giới và công khai dữ liệu mở (Điều 10) được thực hiện ra sao?",
    legalBasis: "Nghị định số 165/2025/NĐ-CP ngày 30/6/2025 của Chính phủ (hiệu lực 01/7/2025).",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, Nghị định số 165/2025/NĐ-CP (ban hành 30/6/2025, hiệu lực 01/7/2025) hướng dẫn chi tiết Luật Dữ liệu về phân loại bảo vệ dữ liệu, quản lý rủi ro, chuyển dữ liệu xuyên biên giới và công khai dữ liệu mở.",
      "N (Nội dung): Thứ nhất, dữ liệu cốt lõi tác động trực tiếp, nguy hiểm đến quốc phòng, an ninh, cơ yếu, đối ngoại, kinh tế vĩ mô, ổn định xã hội, sức khỏe/an toàn cộng đồng nhưng KHÔNG bao gồm bí mật nhà nước; dữ liệu quan trọng tác động nguy hiểm đến kinh tế vĩ mô, ngành trọng yếu, cung - cầu, tiền tệ, thương mại, XNK, hàng hóa/dịch vụ thiết yếu. Thứ hai, chuyển/xử lý dữ liệu xuyên biên giới gồm cả lưu trữ máy chủ ngoài lãnh thổ VN, chia sẻ cho chủ thể nước ngoài và xử lý trên đám mây có máy chủ đặt ở nước ngoài — với dữ liệu cốt lõi/quan trọng bắt buộc đánh giá tác động về tính hợp pháp, sự cần thiết và quản trị rủi ro ANQG, lợi ích công, quyền chủ thể dữ liệu. Thứ ba, theo Điều 10, dữ liệu mở phải công khai ngay sau khi phân loại trên Cổng dữ liệu quốc gia, cổng bộ/ngành/địa phương, gửi danh mục về Bộ Công an tổng hợp và mở cơ chế tiếp nhận phản hồi chất lượng từ người dân.",
      "L (Liên hệ): Tại Sở KH&CN Khánh Hòa, em sẽ lưu ý không đẩy dữ liệu quan trọng lên các nền tảng đám mây nước ngoài khi chưa đánh giá tác động, tách bạch rạch ròi tài liệu bí mật nhà nước theo Luật Bảo vệ BMNN và duy trì cơ chế tiếp nhận phản hồi cho cổng dữ liệu mở của tỉnh."
    ],
    pitfall: "Sai lầm cực phổ biến là gộp tài liệu bí mật nhà nước (Mật, Tối mật, Tuyệt mật) vào 'dữ liệu cốt lõi', hoặc tưởng rằng chỉ đẩy dữ liệu lên Cloud nước ngoài xử lý tạm thì không phải xuyên biên giới."
  },
  {
    id: "PV-34",
    docIds: ["DOC14"],
    moduleId: "HP3",
    difficulty: "nang-cao",
    question: "Anh/chị hãy nêu những điểm cốt lõi cần lưu ý của Nghị định số 363/2026/NĐ-CP về xử phạt vi phạm hành chính trong lĩnh vực dữ liệu (phạm vi loại trừ, mức phạt, hình thức bổ sung, khắc phục hậu quả và phương thức xử phạt).",
    legalBasis: "Nghị định số 363/2026/NĐ-CP ngày 19/9/2026 của Chính phủ (hiệu lực từ 11/11/2026).",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, Nghị định số 363/2026/NĐ-CP ban hành ngày 19/9/2026 (hiệu lực 11/11/2026) là văn bản chế tài chuyên ngành xử phạt vi phạm hành chính trong lĩnh vực dữ liệu.",
      "N (Nội dung): Thứ nhất về phạm vi và đối tượng, NĐ 363 KHÔNG điều chỉnh các hành vi đã thuộc NĐ xử phạt lĩnh vực an ninh mạng và bảo vệ dữ liệu cá nhân; áp dụng cho tổ chức/cá nhân VN & nước ngoài (kể cả CQNN khi vi phạm không thuộc nhiệm vụ QLNN được giao), riêng hộ kinh doanh, hộ gia đình, cộng đồng dân cư áp dụng mức phạt như cá nhân. Thứ hai về thời hiệu và chế tài, thời hiệu xử phạt là 01 năm; hình thức phạt chính (Điều 4) là Cảnh cáo và Phạt tiền (cá nhân tối đa 100 triệu đồng; tổ chức bằng 02 lần cá nhân, tối đa 200 triệu đồng trừ trường hợp quy định riêng); hình thức phạt bổ sung gồm tước giấy phép/chứng chỉ có thời hạn, tịch thu tang vật/phần mềm/dữ liệu vi phạm, đình chỉ hoạt động có thời hạn (như chuyển dữ liệu xuyên biên giới 03–12 tháng) và trục xuất; kèm tối đa 18 biện pháp khắc phục hậu quả (buộc khôi phục dữ liệu, bổ sung nhật ký, xóa dữ liệu trái phép, nộp lại số lợi bất hợp pháp). Thứ ba về thẩm quyền và thủ tục, giao chủ yếu cho Công an nhân dân, Thanh tra và Chủ tịch UBND các cấp, cho phép lập biên bản, xác minh và ban hành quyết định xử phạt trên môi trường điện tử.",
      "L (Liên hệ): Nắm vững ranh giới và các nhóm vi phạm trong NĐ 363/2026 giúp em khi vận hành hệ thống số tại Sở KH&CN chủ động tuân thủ chuẩn lưu trữ, nhật ký giao dịch, kết nối chia sẻ và cảnh báo kịp thời các đơn vị, doanh nghiệp địa phương phòng tránh vi phạm."
    ],
    pitfall: "Không tự ý bịa ra mức phạt tiền chi tiết cho từng điều khoản cụ thể chưa chắc chắn; chỉ khẳng định chắc chắn khung trần (cá nhân 100 triệu, tổ chức gấp đôi = 200 triệu) và thời hiệu 01 năm (đừng nhầm với thời hiệu kỷ luật viên chức 5–10 năm)."
  },
  {
    id: "PV-35",
    docIds: ["DOC15"],
    moduleId: "HP3",
    difficulty: "trong-tam",
    question: "Trình bày các nguyên tắc cốt lõi về kết nối, chia sẻ dữ liệu và mô hình kết nối ưu tiên trong cơ quan nhà nước theo Nghị định số 194/2025/NĐ-CP.",
    legalBasis: "Nghị định số 194/2025/NĐ-CP ngày 03/7/2025 của Chính phủ hướng dẫn Luật Giao dịch điện tử 2023 (hiệu lực 19/8/2025).",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, Nghị định số 194/2025/NĐ-CP ngày 03/7/2025 (hiệu lực 19/8/2025) hướng dẫn Luật Giao dịch điện tử năm 2023 về CSDL quốc gia, kết nối chia sẻ dữ liệu và dữ liệu mở phục vụ giao dịch điện tử của cơ quan nhà nước.",
      "N (Nội dung): Thứ nhất về nguyên tắc chia sẻ: dữ liệu phát sinh từ CQNN nào cơ quan đó có trách nhiệm chia sẻ lại; cơ quan quản lý ngành tại địa phương được chia sẻ dữ liệu từ CSDLQG và CSDL bộ, ngành theo đúng phạm vi quản lý; dữ liệu dùng chung và dữ liệu mở mặc định phải được chia sẻ khi có đề nghị phục vụ quản lý nhà nước — nếu từ chối bắt buộc trả lời bằng văn bản, nêu rõ lý do và căn cứ pháp luật. Thứ hai về mô hình kết nối: ưu tiên kết nối qua các hệ thống trung gian (Nền tảng tích hợp, chia sẻ dữ liệu quốc gia và hạ tầng cấp bộ, cấp tỉnh theo Khung kiến trúc tổng thể quốc gia số); chỉ kết nối trực tiếp khi hệ thống trung gian chưa sẵn sàng hoặc không đáp ứng yêu cầu và phải có văn bản xác nhận của cơ quan quản lý hệ thống trung gian. Thứ ba, bảo đảm chất lượng dữ liệu (chính xác, đầy đủ, kịp thời, toàn vẹn) gắn chặt an ninh mạng và bảo vệ dữ liệu cá nhân.",
      "L (Liên hệ): Tại Sở KH&CN tỉnh Khánh Hòa, em sẽ tham mưu tích hợp toàn bộ luồng trao đổi dữ liệu chuyên ngành qua hạ tầng kết nối trung gian của tỉnh theo đúng Khung kiến trúc, đồng thời chủ động đề nghị chia sẻ ngược dữ liệu từ CSDL bộ, ngành trung ương phục vụ quản lý địa phương."
    ],
    pitfall: "Nhầm NĐ 194/2025 là văn bản hướng dẫn Luật Dữ liệu (thực chất là hướng dẫn Luật Giao dịch điện tử 2023) hoặc bỏ quên điều kiện 'phải có văn bản xác nhận của cơ quan quản lý hệ thống trung gian' khi kết nối trực tiếp."
  },
  {
    id: "PV-36",
    docIds: ["DOC15"],
    moduleId: "HP3",
    difficulty: "tinh-huong",
    question: "Trong thực tế công tác, nếu một sở chuyên ngành từ chối miệng không chia sẻ dữ liệu dùng chung cho Sở KH&CN, anh/chị xử lý thế nào theo Nghị định số 194/2025/NĐ-CP? Đồng thời hãy nêu quy định quản lý Danh mục CSDLQG (mốc loại bỏ) và đồng bộ dữ liệu chủ tại Nghị định này.",
    legalBasis: "Nghị định số 194/2025/NĐ-CP ngày 03/7/2025 của Chính phủ.",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, Nghị định số 194/2025/NĐ-CP thiết lập cơ chế pháp lý rất rõ ràng để xử lý tình trạng ngại chia sẻ dữ liệu và chuẩn hóa quản lý CSDL quốc gia, dữ liệu chủ.",
      "N (Nội dung): Thứ nhất, xử lý tình huống từ chối miệng: em sẽ tham mưu gửi văn bản đề nghị chính thức nêu rõ mục đích phục vụ quản lý nhà nước và căn cứ NĐ 194/2025 (dữ liệu dùng chung mặc định phải chia sẻ); nếu đơn vị kia vẫn cho rằng thuộc diện hạn chế thì yêu cầu trả lời bằng văn bản nêu rõ lý do và căn cứ pháp luật, còn nếu vướng kỹ thuật/hiệu năng thì phối hợp thiết lập chia sẻ qua hệ thống trung gian (cơ chế đồng bộ/giới hạn tải an toàn) chứ không dừng chia sẻ. Thứ hai, về Danh mục CSDLQG: một CSDL vào danh mục phải phục vụ quản trị/hoạch định chính sách quốc gia, chứa dữ liệu chủ, phạm vi toàn quốc, phục vụ CCHC/DVC; đặc biệt nếu không triển khai xây dựng trong thời hạn 05 năm kể từ khi phê duyệt sẽ mặc định bị loại khỏi Danh mục. Thứ ba, về dữ liệu chủ: khi dữ liệu chủ trong CSDLQG thay đổi, toàn bộ dữ liệu tham chiếu ở các CSDL khác tương ứng phải thay đổi, đồng bộ theo.",
      "L (Liên hệ): Vận dụng vào Khánh Hòa trong giai đoạn vận hành mô hình chính quyền 2 cấp, khi mã đơn vị hành chính cấp xã (xã, phường, đặc khu) cập nhật trong dữ liệu chủ CSDLQG, em sẽ rà soát đồng bộ kịp thời trên toàn bộ CSDL chuyên ngành của Sở để không xảy ra lệch mã địa bàn."
    ],
    pitfall: "Xử lý tình huống từ chối chia sẻ theo kiểu đối đầu cảm tính hoặc chấp nhận từ chối miệng rồi đi thu thập lại dữ liệu trùng lặp — đều trái tinh thần chia sẻ mặc định của NĐ 194/2025."
  },
  {
    id: "PV-37",
    docIds: ["DOC16"],
    moduleId: "HP3",
    difficulty: "trong-tam",
    question: "Nghị định số 278/2025/NĐ-CP có bước tiến vượt bậc nào so với Nghị định số 47/2020/NĐ-CP? Anh/chị hãy làm rõ vai trò của Dữ liệu chủ quốc gia, máy chủ bảo mật điểm kết nối (Agent Node) và hoạt động Kiểm toán dữ liệu.",
    legalBasis: "Nghị định số 278/2025/NĐ-CP ngày 22/10/2025 (hiệu lực 22/10/2025, thay thế NĐ 47/2020/NĐ-CP; Điều 3 và Điều 14).",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, Nghị định số 278/2025/NĐ-CP có hiệu lực ngay từ ngày ký 22/10/2025 và chính thức thay thế Nghị định 47/2020/NĐ-CP, đánh dấu bước chuyển sang kết nối, chia sẻ dữ liệu BẮT BUỘC trong toàn bộ hệ thống chính trị.",
      "N (Nội dung): Thứ nhất, mở rộng phạm vi bắt buộc tới toàn hệ thống chính trị (Đảng, Nhà nước, Quốc hội, Chủ tịch nước, Chính phủ, bộ/ngành, TANDTC, VKSNDTC, Kiểm toán NN, MTTQ Việt Nam và UBND các cấp) cho các nhóm dữ liệu chủ, dùng chung, TTHC/DVC và chỉ đạo điều hành (riêng bí mật nhà nước theo luật BMNN và cơ yếu), với mốc hoàn thành kết nối chậm nhất hết ngày 31/12/2026. Thứ hai, xác lập nguyên tắc 'một nguồn dữ liệu tin cậy duy nhất' cho Dữ liệu chủ quốc gia gắn mã khóa định danh (data key) do Bộ Công an chủ trì; mọi luồng kết nối bắt buộc đi qua Nền tảng chia sẻ, điều phối dữ liệu thông qua cửa ngõ bảo mật Agent Node đặt tại bộ, ngành, địa phương do Trung tâm Dữ liệu quốc gia trực tiếp thiết lập, cấu hình, cài đặt. Thứ ba, bổ sung cơ chế Kiểm toán dữ liệu (Khoản 1 Điều 3 & Điều 14) đánh giá hệ thống, độc lập, khách quan toàn vòng đời dữ liệu để phát hiện sai lệch, trùng lặp, thiếu hụt và đánh giá hiệu quả quản trị dữ liệu.",
      "L (Liên hệ): Tại Sở KH&CN tỉnh Khánh Hòa, em sẽ phối hợp chuẩn bị hạ tầng tích hợp Agent Node do TTDLQG cấu hình kịp tiến độ, đồng thời tham mưu xây dựng Khung quản trị dữ liệu chi tiết và áp dụng kiểm toán dữ liệu định kỳ cho các CSDL chuyên ngành của tỉnh."
    ],
    pitfall: "Còn trích dẫn Nghị định 47/2020/NĐ-CP là văn bản đang có hiệu lực hoặc hiểu nhầm Agent Node do địa phương tự lập trình độc lập thay vì do Trung tâm Dữ liệu quốc gia trực tiếp thiết lập, cấu hình."
  },
  {
    id: "PV-38",
    docIds: ["DOC17"],
    moduleId: "HP3",
    difficulty: "trong-tam",
    question: "Anh/chị hãy trình bày cấu trúc các lớp dữ liệu cơ bản, các khối nghiệp vụ, 6 miền dữ liệu lõi và vai trò của Nền tảng NDOP trong Khung kiến trúc dữ liệu quốc gia theo Quyết định số 2439/QĐ-TTg.",
    legalBasis: "Quyết định số 2439/QĐ-TTg ngày 04/11/2025 của Thủ tướng Chính phủ ban hành bộ tài liệu Phiên bản 1.0.",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, Quyết định số 2439/QĐ-TTg ngày 04/11/2025 của Thủ tướng Chính phủ ban hành Phiên bản 1.0 gồm Khung kiến trúc dữ liệu quốc gia, Khung quản trị, quản lý dữ liệu quốc gia và Từ điển dữ liệu dùng chung nhằm phá vỡ triệt để tình trạng cô lập dữ liệu (data silos).",
      "N (Nội dung): Thứ nhất, kiến trúc phân tầng dữ liệu đi theo dòng chảy từ thô đến tinh: Dữ liệu gốc (Raw) → Dữ liệu đặc tả (Metadata) → Dữ liệu chủ (Master) → Dữ liệu danh mục (Reference) → Dữ liệu giao dịch (Transactional) → Dữ liệu tổng hợp & Dữ liệu phân tích (BI/AI phục vụ báo cáo, dự báo chính sách) → Dữ liệu mở (Open Data cho xã hội). Thứ hai, dữ liệu được mô hình hóa theo các khối nghiệp vụ (phục vụ người dân/DN; quản lý chuyên ngành; chỉ đạo điều hành; quản trị nguồn lực nội bộ; an ninh quốc phòng; thể chế chính sách) xoay quanh 06 miền dữ liệu lõi: Con người (trung tâm), Tổ chức, Tài sản, Địa chính, Địa chỉ và Nền địa lý. Thứ ba, Nền tảng chia sẻ, điều phối dữ liệu quốc gia (NDOP) giữ vai trò lõi điều phối, giám sát, truy vết luồng chia sẻ giữa bộ, ngành, địa phương với TTDLQG.",
      "L (Liên hệ): Khi thiết kế hoặc thẩm định hệ thống kho dữ liệu dùng chung và Dashboard điều hành tỉnh Khánh Hòa, em sẽ kiểm tra đủ chuỗi lớp dữ liệu từ Gốc/Đặc tả/Chủ đến Tổng hợp/Phân tích và Mở, bảo đảm ánh xạ chuẩn 6 miền lõi và kết nối đúng luồng điều phối NDOP."
    ],
    pitfall: "Học thuộc lòng tên các lớp dữ liệu mà không giải thích được mối quan hệ phân tầng (lớp trong như Gốc/Chủ/Danh mục làm đầu vào cho lớp ngoài như Tổng hợp/Phân tích/Mở) hoặc quên Miền Con người là trung tâm của 6 miền lõi."
  },
  {
    id: "PV-39",
    docIds: ["DOC17"],
    moduleId: "HP3",
    difficulty: "nang-cao",
    question: "Khung quản trị, quản lý dữ liệu quốc gia và Từ điển dữ liệu dùng chung (Phiên bản 1.0) theo Quyết định số 2439/QĐ-TTg giải quyết những điểm nghẽn tổ chức và kỹ thuật nào trong triển khai dữ liệu tại địa phương?",
    legalBasis: "Quyết định số 2439/QĐ-TTg ngày 04/11/2025 của Thủ tướng Chính phủ.",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, nếu Khung kiến trúc trả lời câu hỏi 'xây cái gì' thì Khung quản trị, quản lý dữ liệu quốc gia và Từ điển dữ liệu dùng chung (Phiên bản 1.0) tại Quyết định 2439/QĐ-TTg trả lời câu hỏi 'ai chịu trách nhiệm và nói chung một ngôn ngữ dữ liệu như thế nào'.",
      "N (Nội dung): Thứ nhất, Khung quản trị quán triệt 5 nguyên tắc (thu thập một lần; một nguồn gốc tin cậy duy nhất; cập nhật đồng bộ liên tục; quản lý trọn vòng đời; bảo đảm an toàn bảo mật) trên 4 lớp chức năng: Quản lý nhà nước, Tổ chức & trách nhiệm, Quy trình vòng đời, và Kỹ thuật công nghệ vận hành. Thứ hai, khắc phục tình trạng 'cha chung không ai khóc' bằng phân vai rạch ròi giữa Chủ sở hữu dữ liệu (Data Owner), Quản trị dữ liệu (Data Steward) cùng các bộ phận tuân thủ, kỹ thuật, tạo lập và đổi mới sáng tạo. Thứ ba, Từ điển dữ liệu dùng chung (v1.0) chuẩn hóa tên gọi, định nghĩa nghiệp vụ, định nghĩa kỹ thuật, mô hình ngữ nghĩa và quy tắc quản lý cho từng trường dữ liệu để mọi hệ thống dùng chung chuẩn định danh duy nhất và liên thông theo chuẩn quốc tế.",
      "L (Liên hệ): Ở vị trí viên chức CNTT hạng III tại Sở KH&CN Khánh Hòa, em sẽ tham mưu phân công rõ Data Owner và Data Steward cho từng tập dữ liệu của Sở, đồng thời bắt buộc mọi nhà thầu xây dựng phần mềm mới phải đối chiếu chuẩn hóa trường dữ liệu ngay theo Từ điển dữ liệu dùng chung v1.0 trước khi lập trình."
    ],
    pitfall: "Nhầm lẫn Từ điển dữ liệu dùng chung chỉ là bảng chú giải thuật ngữ tiếng Việt — thực chất nó chuẩn hóa đồng bộ cả tên trường, kiểu/định dạng kỹ thuật, định nghĩa nghiệp vụ và mô hình ngữ nghĩa phục vụ tích hợp hệ thống."
  },
  {
    id: "PV-40",
    docIds: ["DOC12","DOC13","DOC14","DOC15","DOC16","DOC17"],
    moduleId: "HP3",
    difficulty: "tinh-huong",
    question: "Học phần 3 gồm tới 6 văn bản mới về dữ liệu (Luật 60/2024, NĐ 165, NĐ 194, NĐ 278, QĐ 2439 và NĐ 363). Anh/chị hãy phân biệt nhanh vai trò riêng của từng văn bản và đề xuất giải pháp tổng thể phá vỡ 'ốc đảo dữ liệu' tại tỉnh Khánh Hòa.",
    legalBasis: "Luật Dữ liệu 60/2024/QH15; NĐ 165/2025/NĐ-CP; NĐ 194/2025/NĐ-CP; NĐ 278/2025/NĐ-CP; QĐ 2439/QĐ-TTg; NĐ 363/2026/NĐ-CP.",
    keyPoints: [
      "C (Căn cứ): Thưa Hội đồng, 6 văn bản Học phần 3 tạo thành một hệ sinh thái pháp lý – kiến trúc hoàn chỉnh, mỗi văn bản giữ một mảnh ghép riêng không trùng lặp.",
      "N (Nội dung): Cụ thể: (1) Luật Dữ liệu 60/2024 là đạo luật gốc về vòng đời dữ liệu, TTDLQG, CSDL tổng hợp QG, Quỹ và thị trường dữ liệu; (2) NĐ 165/2025 hướng dẫn Luật Dữ liệu về dữ liệu cốt lõi/quan trọng, xuyên biên giới, quản lý rủi ro và công khai dữ liệu mở (Điều 10); (3) NĐ 194/2025 hướng dẫn Luật GDĐT 2023 về CSDLQG (mốc loại 5 năm), nguyên tắc chia sẻ mặc định & từ chối bằng văn bản, ưu tiên hệ thống trung gian; (4) NĐ 278/2025 (thay NĐ 47/2020) bắt buộc kết nối chia sẻ toàn hệ thống chính trị qua Agent Node trước 31/12/2026 và đặt ra Kiểm toán dữ liệu; (5) QĐ 2439/QĐ-TTg chuẩn hóa Khung kiến trúc (lớp dữ liệu, miền lõi, NDOP), Khung quản trị (Data Owner/Steward) và Từ điển dữ liệu dùng chung v1.0; (6) NĐ 363/2026 là công cụ răn đe xử phạt VPHC lĩnh vực dữ liệu (phạt tối đa 100 triệu cá nhân / 200 triệu tổ chức, hỗ trợ xử phạt điện tử).",
      "L (Liên hệ): Để phá vỡ 'ốc đảo dữ liệu' tại Khánh Hòa (kết nối xuyên suốt cấp tỉnh và cấp xã/phường/đặc khu), em đề xuất 3 mũi đột phá: chuẩn hóa toàn bộ CSDL mới theo Từ điển v1.0 và data key quốc gia (QĐ 2439 & NĐ 278); thiết lập chia sẻ mặc định qua nền tảng trung gian/Agent Node nối NDOP (NĐ 194 & NĐ 278); và thực hiện phân loại dữ liệu, kiểm toán dữ liệu định kỳ gắn trách nhiệm Data Owner/Data Steward (NĐ 165 & NĐ 278)."
    ],
    pitfall: "Nhầm lẫn giữa 3 Nghị định 165 – 194 – 278 hoặc quên tách rạch ròi vai trò 'chế tài' của NĐ 363/2026 và vai trò 'chuẩn kiến trúc – từ điển' của QĐ 2439/QĐ-TTg."
  }
);
