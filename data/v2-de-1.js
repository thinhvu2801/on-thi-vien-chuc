window.EXAM_SETS = window.EXAM_SETS || [];

window.EXAM_SETS.push({
  id: "v2-de-1",
  number: 6,
  round: 2,
  tier: "danh-do",
  title: "Vòng 2 – Đề Nâng cao 1 (V2-A)",
  subtitle: "200 câu nâng cao chuyên ngành CNTT (Phủ đều 14 văn bản)",
  description: "Đối chiếu nguyên văn 14 PDF chính thống Vòng 2 (Chuyển đổi số – Hệ sinh thái Dữ liệu – An ninh mạng), kết hợp liên văn bản HP2–HP3–HP4, trích dẫn Điều/Khoản và phân tích 3 phương án nhiễu.",
  moduleIds: ["HP2", "HP3", "HP4"],
  recommendedMinutes: 120,
  questions: [
    {
      id: "V2A-001",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 3 Luật Chuyển đổi số số 148/2025/QH15, đặc trưng nào sau đây phân biệt khái niệm 'Hệ thống số' với khái niệm hệ thống thông tin truyền thống?",
      options: [
        "Là tập hợp máy chủ, phần mềm ứng dụng và kho cơ sở dữ liệu dùng riêng của từng cơ quan nhà nước nhằm lưu trữ văn bản nội bộ theo chu kỳ định kỳ.",
        "Là tập hợp phần cứng, phần mềm, dữ liệu và hạ tầng số kết nối, cho phép thu thập, lưu trữ, xử lý, phân tích, chia sẻ dữ liệu theo thời gian thực hoặc tự động hóa quy trình.",
        "Là môi trường trung gian kỹ thuật do tổ chức doanh nghiệp độc lập vận hành nhằm tạo lập không gian giao dịch điện tử giữa từ ba nhóm người dùng trở lên.",
        "Là tập hợp thiết bị viễn thông, trung tâm dữ liệu vật lý, điện toán đám mây và thiết bị kết nối vạn vật phục vụ riêng hoạt động truyền dẫn băng rộng."
      ],
      answer: 1,
      citation: "Khoản 4 Điều 3 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Khoản 4 Điều 3 Luật Chuyển đổi số 148/2025/QH15 định nghĩa Hệ thống số là tập hợp phần cứng, phần mềm, dữ liệu, hạ tầng số có kết nối, cho phép thu thập, lưu trữ, xử lý, phân tích, truyền tải, chia sẻ dữ liệu theo thời gian thực hoặc phục vụ xử lý thông tin, tự động hóa quy trình.",
      distractorMap: {
        0: "Sai vì mô tả hẹp thành hệ thống lưu trữ văn bản nội bộ định kỳ của từng cơ quan, bỏ mất yếu tố kết nối hạ tầng số và xử lý thời gian thực.",
        2: "Sai vì đây là cách diễn đạt lệch về khái niệm nền tảng số (và quy định tại NĐ 224 yêu cầu ít nhất 02 bên độc lập, không phải từ 03 nhóm).",
        3: "Sai vì đây là nội hàm của khái niệm hạ tầng số (viễn thông, trung tâm dữ liệu, điện toán đám mây, M2M) tại Khoản 2 Điều 3."
      },
      memoryTip: "Hệ thống số = Phần cứng + Phần mềm + Dữ liệu + Hạ tầng số kết nối + Thời gian thực / Tự động hóa."
    },
    {
      id: "V2A-002",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Nhận định nào sau đây KHÔNG đúng khi phân biệt các nhóm khái niệm giải thích từ ngữ tại Điều 3 Luật Chuyển đổi số số 148/2025/QH15?",
      options: [
        "Số hóa là việc chuyển đổi dữ liệu, thông tin, tài liệu từ dạng vật lý hoặc tương tự sang dạng dữ liệu số để máy tính có thể xử lý.",
        "Số hóa quy trình là việc chuyển toàn bộ hoặc một phần quy trình nghiệp vụ từ môi trường thực lên thực hiện trên môi trường số.",
        "Công nghệ thông tin được xác định là một bộ phận cấu thành nằm trong phạm vi khái niệm công nghệ số theo quy định của Luật.",
        "Chuyển đổi số và số hóa quy trình được Luật quy định đồng nhất là việc tin học hóa các biểu mẫu giấy hiện hành mà không thay đổi mô hình quản trị."
      ],
      answer: 3,
      citation: "Khoản 1, Khoản 11, Khoản 12 và Điều 3 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Chuyển đổi số là quá trình thay đổi tổng thể và toàn diện phương thức hoạt động, quản trị, sản xuất, kinh doanh và đời sống xã hội dựa trên công nghệ số và dữ liệu số; hoàn toàn không đồng nhất với số hóa quy trình hay tin học hóa biểu mẫu giấy đơn thuần.",
      distractorMap: {
        0: "Sai vì đây là nhận định đúng với nội hàm khái niệm 'Số hóa' (chuyển dạng vật lý/tương tự sang dữ liệu số).",
        1: "Sai vì đây là nhận định đúng với nội hàm khái niệm 'Số hóa quy trình' tại Điều 3 Luật Chuyển đổi số.",
        2: "Sai vì đây là nhận định đúng: Luật 148/2025 xác lập rõ công nghệ thông tin là một bộ phận của công nghệ số."
      },
      memoryTip: "Số hóa (tài liệu) -> Số hóa quy trình (nghiệp vụ) -> Chuyển đổi số (thay đổi toàn diện mô hình quản trị)."
    },
    {
      id: "V2A-003",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC12", "DOC18"],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "phu-dinh",
      question: "Hành vi nào sau đây KHÔNG thuộc nhóm hành vi bị nghiêm cấm theo Điều 5 Luật Chuyển đổi số số 148/2025/QH15?",
      options: [
        "Từ chối kết nối, chia sẻ trực tiếp dữ liệu thuộc phạm vi bí mật nhà nước cho tổ chức không có thẩm quyền theo quy định pháp luật bảo vệ bí mật nhà nước.",
        "Lợi dụng chức trách, nhiệm vụ, quyền hạn được giao để cản trở, hạn chế kết nối, chia sẻ dữ liệu hoặc tạo độc quyền, cát cứ hệ thống số.",
        "Cản trở trái pháp luật việc tổ chức, cá nhân tiếp cận, sử dụng hạ tầng số công cộng, nền tảng số dùng chung và dịch vụ số cơ bản.",
        "Thực hiện hành vi gian lận, giả mạo hoặc thao túng dữ liệu, thuật toán trên hệ thống số nhằm thu lợi bất chính hoặc gây phương hại lợi ích công cộng."
      ],
      answer: 0,
      citation: "Điều 5 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Điều 5 Luật Chuyển đổi số 148/2025/QH15 nghiêm cấm hành vi cản trở kết nối trái pháp luật, tạo độc quyền, cát cứ hệ thống số, cản trở tiếp cận hạ tầng số công cộng, lợi dụng hoạt động CĐS xâm hại lợi ích Nhà nước/tổ chức/cá nhân. Việc từ chối chia sẻ dữ liệu thuộc bí mật nhà nước cho chủ thể không có thẩm quyền là tuân thủ pháp luật, không phải hành vi bị cấm.",
      distractorMap: {
        1: "Sai vì Khoản 5 Điều 5 Luật 148/2025 nghiêm cấm tuyệt đối hành vi lợi dụng chức trách để hạn chế kết nối, tạo độc quyền, cát cứ hệ thống số.",
        2: "Sai vì hành vi cản trở trái pháp luật quyền tiếp cận hạ tầng số công cộng, dịch vụ số thuộc nhóm hành vi bị nghiêm cấm tại Điều 5.",
        3: "Sai vì hành vi lợi dụng, gian lận trên hệ thống số gây phương hại lợi ích công cộng và quyền hợp pháp của tổ chức, cá nhân bị cấm tại Điều 5."
      },
      memoryTip: "Điều 5 cấm 'cát cứ, độc quyền, cản trở trái luật'; từ chối chia sẻ BMNN cho sai đối tượng là đúng luật."
    },
    {
      id: "V2A-004",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các nhận định sau về nguyên tắc chuyển đổi số và nguyên tắc thiết kế hệ thống số theo Điều 6 và Điều 7 Luật Chuyển đổi số số 148/2025/QH15:\n(I) Các nguyên tắc chuyển đổi số tại Điều 6 được áp dụng bắt buộc đối với cơ quan nhà nước và khuyến khích đối với tổ chức, doanh nghiệp ngoài khu vực nhà nước.\n(II) Hệ thống số phải thiết kế bảo đảm an ninh mạng, bảo vệ dữ liệu ngay từ khâu thiết kế và ưu tiên áp dụng kiến trúc điện toán đám mây, chuẩn mở, giao diện lập trình ứng dụng (API).\n(III) Hệ thống số của cơ quan nhà nước phải thiết kế theo mô hình nguyên khối đóng kín để hạn chế tối đa khả năng tách ghép mô-đun độc lập.\n(IV) Nguyên tắc lấy người dùng làm trung tâm đòi hỏi hệ thống số chú trọng khả năng tiếp cận cho cả nhóm đối tượng yếu thế, người khuyết tật và người cao tuổi.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III).",
        "Chỉ (II), (III) và (IV).",
        "Chỉ (I), (II) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 2,
      citation: "Khoản 8 Điều 6 và Điều 7 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "(I) đúng theo Khoản 8 Điều 6; (II) đúng theo các khoản về ĐTĐM, chuẩn mở/API và ANM/bảo vệ dữ liệu từ thiết kế tại Điều 7; (IV) đúng theo nguyên tắc lấy người dùng làm trung tâm tại Điều 7 và yêu cầu tiếp cận tại Khoản 7 Điều 8. (III) sai vì Điều 7 yêu cầu thiết kế theo kiến trúc mô-đun độc lập, linh hoạt, dễ mở rộng thay vì nguyên khối đóng kín.",
      distractorMap: {
        0: "Sai vì bao gồm nhận định (III) vốn trái với nguyên tắc thiết kế mô-đun độc lập tại Điều 7 và bỏ sót nhận định đúng (IV).",
        1: "Sai vì bao gồm nhận định sai (III) về kiến trúc nguyên khối đóng kín và thiếu nhận định đúng (I).",
        3: "Sai vì đưa cả nhận định sai (III) vào tập hợp đúng; Luật 148/2025 yêu cầu kiến trúc mô-đun độc lập, chuẩn mở."
      },
      memoryTip: "Điều 6 K8: CQNN bắt buộc, ngoài NN khuyến khích. Điều 7: ĐTĐM + Chuẩn mở/API + Mô-đun độc lập + ANM từ thiết kế."
    },
    {
      id: "V2A-005",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Khoản 1 Điều 8 Luật Chuyển đổi số số 148/2025/QH15, nhóm hệ thống số nào sau đây thuộc phạm vi BẮT BUỘC phải đáp ứng các yêu cầu tối thiểu về an ninh mạng, chuẩn mở, sao lưu phục hồi và nhật ký truy vết?",
      options: [
        "Hệ thống số của cơ quan nhà nước; hệ thống phục vụ lợi ích công cộng; hệ thống cung cấp dịch vụ thiết yếu và của tổ chức, doanh nghiệp được giao cung cấp dịch vụ công.",
        "Chỉ hệ thống số do cơ quan hành chính nhà nước từ cấp tỉnh trở lên đầu tư bằng nguồn vốn ngân sách đầu tư công và có quy mô trên 100.000 người dùng.",
        "Tất cả hệ thống thông tin, phần mềm kế toán, quản trị bán hàng nội bộ của mọi hộ kinh doanh, hợp tác xã và doanh nghiệp tư nhân trên phạm vi toàn quốc.",
        "Chỉ hệ thống thông tin quan trọng về an ninh quốc gia, cơ sở dữ liệu quốc gia và cổng thông tin điện tử của các bộ, cơ quan ngang bộ ở trung ương."
      ],
      answer: 0,
      citation: "Khoản 1 Điều 8 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Khoản 1 Điều 8 Luật Chuyển đổi số 148/2025/QH15 quy định các yêu cầu tối thiểu đối với hệ thống số áp dụng bắt buộc cho 04 nhóm: hệ thống số của cơ quan nhà nước; hệ thống phục vụ lợi ích công cộng; hệ thống cung cấp dịch vụ thiết yếu; hệ thống của tổ chức, doanh nghiệp được giao cung cấp dịch vụ công.",
      distractorMap: {
        1: "Sai vì tự ý thu hẹp theo cấp hành chính (từ cấp tỉnh trở lên), nguồn vốn (đầu tư công) và ngưỡng người dùng (100.000) mà Điều 8 không quy định.",
        2: "Sai vì mở rộng quá mức sang phần mềm quản trị nội bộ của mọi hộ kinh doanh, doanh nghiệp tư nhân không cung cấp dịch vụ công hay dịch vụ thiết yếu.",
        3: "Sai vì bỏ sót hệ thống số của địa phương, hệ thống phục vụ lợi ích công cộng, dịch vụ thiết yếu và doanh nghiệp được giao cung cấp dịch vụ công."
      },
      memoryTip: "4 nhóm bắt buộc Điều 8 K1: CQNN – Lợi ích công – Dịch vụ thiết yếu – Được giao cung cấp DVC."
    },
    {
      id: "V2A-006",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "to-hop",
      question: "Theo Khoản 10 Điều 9 Luật Chuyển đổi số số 148/2025/QH15, Nhà nước có chính sách bảo đảm các dịch vụ số cơ bản cho công dân số bao gồm những nội dung nào dưới đây?\n(I) Danh tính điện tử và năng lực số cơ bản.\n(II) Chứng thư chữ ký số và dịch vụ công trực tuyến.\n(III) Dịch vụ viễn thông cơ bản và dịch vụ thanh toán không dùng tiền mặt.\n(IV) Quyền sở hữu miễn phí tên miền quốc gia '.vn' và máy chủ lưu trữ đám mây riêng.\nPhương án lựa chọn ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (I), (II) và (IV).",
        "Chỉ (II), (III) và (IV).",
        "Chỉ (I), (II) và (III)."
      ],
      answer: 3,
      citation: "Khoản 10 Điều 9 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Khoản 10 Điều 9 Luật Chuyển đổi số 148/2025/QH15 quy định 06 dịch vụ số cơ bản bảo đảm cho công dân số gồm: (1) danh tính điện tử, (2) năng lực số cơ bản, (3) chứng thư chữ ký số, (4) dịch vụ công trực tuyến, (5) dịch vụ viễn thông cơ bản và (6) dịch vụ thanh toán không dùng tiền mặt. Tên miền '.vn' và máy chủ đám mây riêng không thuộc danh mục này.",
      distractorMap: {
        0: "Sai vì thiếu hai dịch vụ số cơ bản quan trọng tại (III) là dịch vụ viễn thông cơ bản và dịch vụ thanh toán không dùng tiền mặt.",
        1: "Sai vì đưa nhầm nội dung không có trong Luật tại (IV) và bỏ sót nội dung đúng tại (III).",
        2: "Sai vì đưa nhầm nội dung không có trong Luật tại (IV) và bỏ sót danh tính điện tử, năng lực số cơ bản tại (I)."
      },
      memoryTip: "6 dịch vụ số cơ bản công dân số (Đ9 K10): Danh tính ĐT – Năng lực số – CKS – DVC TT – Viễn thông cơ bản – Thanh toán KDTM."
    },
    {
      id: "V2A-007",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC15", "DOC17"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "So với cơ chế ban hành Khung kiến trúc Chính phủ điện tử trước đây (theo Luật CNTT 2006 và Nghị định 47/2020/NĐ-CP) cũng như quy định tại Nghị định 194/2025/NĐ-CP, Luật Chuyển đổi số số 148/2025/QH15 (có hiệu lực 01/7/2026) đã nâng cấp Khung kiến trúc tổng thể quốc gia số như thế nào?",
      options: [
        "Giữ nguyên mô hình 03 hợp phần của khối hành pháp do Bộ trưởng Bộ Khoa học và Công nghệ trực tiếp ban hành và chỉ áp dụng bắt buộc cho Chính phủ số.",
        "Gồm 05 hợp phần bao trùm cả cơ quan của Đảng, Quốc hội, MTTQ Việt Nam, Chính phủ số và cơ quan khác; do cơ quan QLNN về CĐS trình Thủ tướng Chính phủ ban hành và phải tuân thủ đồng bộ với Khung kiến trúc, quản trị dữ liệu quốc gia.",
        "Hợp nhất hoàn toàn Khung kiến trúc tổng thể quốc gia số vào Khung kiến trúc dữ liệu quốc gia do Bộ Công an ban hành nhằm loại bỏ kiến trúc Chính quyền số cấp tỉnh.",
        "Chuyển thẩm quyền ban hành Khung kiến trúc tổng thể quốc gia số về Ủy ban Thường vụ Quốc hội và bãi bỏ yêu cầu tuân thủ Khung quản trị, quản lý dữ liệu quốc gia."
      ],
      answer: 1,
      citation: "Điều 13 Luật Chuyển đổi số số 148/2025/QH15 (đối chiếu Điều 24 NĐ 194/2025/NĐ-CP)",
      explanation: "Điều 13 Luật Chuyển đổi số 148/2025/QH15 quy định Khung kiến trúc tổng thể quốc gia số gồm 05 hợp phần (cơ quan của Đảng, Quốc hội, MTTQ Việt Nam, Chính phủ số và các cơ quan khác), do cơ quan QLNN về CĐS xây dựng trình Thủ tướng Chính phủ ban hành (cao hơn cấp Bộ trưởng như trước đây/NĐ 194/2025), đồng thời Khoản 4 bắt buộc tuân thủ đồng thời Khung KTTTQGS, Khung kiến trúc dữ liệu quốc gia và Khung quản trị, quản lý dữ liệu quốc gia.",
      distractorMap: {
        0: "Sai vì mô tả theo tư duy Khung KTCPĐT cũ chỉ bó hẹp trong khối hành pháp và giao cấp Bộ trưởng tự ban hành.",
        2: "Sai vì Luật 148/2025 không xóa bỏ Khung KTTTQGS hay kiến trúc cấp tỉnh mà yêu cầu tuân thủ đồng thời với các khung kiến trúc về dữ liệu.",
        3: "Sai vì thẩm quyền ban hành thuộc Thủ tướng Chính phủ (không phải Ủy ban Thường vụ Quốc hội) và bắt buộc tuân thủ đồng bộ với Khung QTQLDLQG."
      },
      memoryTip: "Điều 13 Luật 148: 5 hợp phần (Đảng-QH-MTTQ-CP-Cơ quan khác) + Thủ tướng ban hành + Đồng bộ 3 Khung."
    },
    {
      id: "V2A-008",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC12", "DOC18"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điều 14 và Điều 15 Luật Chuyển đổi số số 148/2025/QH15, quy định nào sau đây phản ánh CHÍNH XÁC cơ chế áp dụng tiêu chuẩn kỹ thuật và phân công trách nhiệm quản lý nhà nước về chuyển đổi số?",
      options: [
        "Nghiêm cấm áp dụng trực tiếp tiêu chuẩn quốc tế trong dự án chuyển đổi số dùng ngân sách; Bộ Khoa học và Công nghệ chịu trách nhiệm toàn diện cả về dữ liệu cơ yếu và dữ liệu quốc phòng.",
        "Chỉ được áp dụng tiêu chuẩn quốc tế sau khi Quốc hội phê chuẩn; Chính phủ báo cáo Quốc hội về kết quả chuyển đổi số theo chu kỳ 05 năm một lần.",
        "Cho phép áp dụng trực tiếp tiêu chuẩn quốc tế, khu vực, nước ngoài theo quy định; Bộ Khoa học và Công nghệ là đầu mối quản lý nhà nước về chuyển đổi số, còn Bộ Công an, Bộ Quốc phòng và Ban Cơ yếu Chính phủ quản lý về dữ liệu theo phạm vi được giao.",
        "Giao Bộ Công an làm cơ quan đầu mối thống nhất quản lý nhà nước về chuyển đổi số toàn quốc; người đứng đầu cơ quan chỉ chịu trách nhiệm liên đới khi có sai phạm về giải ngân."
      ],
      answer: 2,
      citation: "Điểm c Khoản 2 Điều 14 và Khoản 1, 2, 4, 5 Điều 15 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Điểm c Khoản 2 Điều 14 cho phép áp dụng trực tiếp tiêu chuẩn quốc tế, tiêu chuẩn khu vực, tiêu chuẩn nước ngoài; Điều 15 quy định Chính phủ báo cáo Quốc hội hằng năm, Bộ KH&CN là cơ quan đầu mối giúp Chính phủ QLNN về CĐS, Bộ Công an/Bộ Quốc phòng/Bộ trưởng BQP (Ban Cơ yếu) quản lý về dữ liệu trong phạm vi chức năng, và người đứng đầu trực tiếp chỉ đạo, chịu trách nhiệm.",
      distractorMap: {
        0: "Sai ở cả hai vế: Luật cho phép áp dụng trực tiếp tiêu chuẩn quốc tế và dữ liệu quốc phòng, cơ yếu thuộc phạm vi quản lý của Bộ Quốc phòng, Ban Cơ yếu.",
        1: "Sai vì tiêu chuẩn quốc tế không cần Quốc hội phê chuẩn mới được áp dụng và Chính phủ báo cáo Quốc hội hằng năm (không phải 05 năm/lần).",
        3: "Sai vì Bộ KH&CN (không phải Bộ Công an) là đầu mối QLNN về CĐS, và người đứng đầu phải trực tiếp chỉ đạo, chịu trách nhiệm toàn diện."
      },
      memoryTip: "Bộ KH&CN đầu mối CĐS; BCA/BQP/Cơ yếu về dữ liệu; áp dụng trực tiếp TC quốc tế; Chính phủ báo cáo QH hằng năm."
    },
    {
      id: "V2A-009",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC10"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về phát triển năng lực số, nhân lực số và chế độ đãi ngộ tại Điều 17, Điều 18 và Điều 19 Luật Chuyển đổi số số 148/2025/QH15:\n(I) Kiến thức, kỹ năng về năng lực số là nội dung giáo dục bắt buộc trong chương trình giáo dục phổ thông, giáo dục nghề nghiệp và giáo dục đại học.\n(II) Doanh nghiệp có trách nhiệm đào tạo, bồi dưỡng, hỗ trợ chuyển đổi nghề nghiệp cho người lao động bị mất việc làm do tác động của quá trình chuyển đổi số.\n(III) Cơ quan nhà nước, doanh nghiệp nhà nước được chủ động lựa chọn hình thức, thời hạn thuê chuyên gia trong nước và nước ngoài phục vụ chuyển đổi số.\n(IV) Chính sách đãi ngộ đặc thù tại Khoản 1 Điều 19 chỉ áp dụng riêng cho Tổng công trình sư cấp quốc gia, không bao gồm công chức, viên chức chuyên trách CĐS tại cấp tỉnh.\nNhững nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (III).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 1,
      citation: "Khoản 1, Khoản 5 Điều 17; Khoản 2 Điều 18 và Khoản 1 Điều 19 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "(I) đúng theo Khoản 1 Điều 17; (II) đúng theo Khoản 5 Điều 17; (III) đúng theo Khoản 2 Điều 18. (IV) sai vì Khoản 1 Điều 19 áp dụng chính sách đãi ngộ đặc thù cho cả cán bộ, công chức, viên chức tại đơn vị QLNN về CĐS ở trung ương và cấp tỉnh, lực lượng chuyên trách CĐS/ANM trong hệ thống chính trị, cùng Tổng công trình sư và Kiến trúc sư trưởng.",
      distractorMap: {
        0: "Sai vì bỏ sót trách nhiệm xã hội quan trọng của doanh nghiệp trong đào tạo chuyển đổi nghề cho người lao động tại (II).",
        2: "Sai vì đưa nhầm nhận định sai (IV) về phạm vi đãi ngộ đặc thù và bỏ sót nội dung đúng tại (I).",
        3: "Sai vì Khoản 1 Điều 19 bao gồm cả CBCCVC đơn vị QLNN CĐS ở trung ương, cấp tỉnh và lực lượng chuyên trách, nên (IV) sai."
      },
      memoryTip: "Đ17: GD bắt buộc năng lực số + DN đào tạo chuyển nghề; Đ18: tự chủ thuê chuyên gia; Đ19: đãi ngộ cả TW, cấp tỉnh, chuyên trách, TCTS."
    },
    {
      id: "V2A-010",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC12", "DOC16"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "UBND tỉnh Khánh Hòa đang quy hoạch phát triển hạ tầng số phục vụ trung tâm dữ liệu vùng Nam Trung Bộ giai đoạn 2026–2030. Khi tham mưu quy hoạch quỹ đất, hạ tầng năng lượng và tích hợp hạ tầng số công cộng theo Điều 22 và Điều 23 Luật Chuyển đổi số số 148/2025/QH15, chuyên viên CNTT phải đề xuất phương án nào dưới đây là ĐÚNG pháp luật?",
      options: [
        "Tham mưu UBND tỉnh bố trí quỹ đất xây dựng trung tâm dữ liệu ưu tiên trong khu công nghệ cao hoặc khu công nghiệp công nghệ số tập trung; phối hợp ngành điện quy hoạch nguồn điện xanh, sạch, dự phòng; ưu tiên sử dụng điện toán đám mây và kết nối đồng bộ 04 hạ tầng số công cộng do Nhà nước thống nhất quản lý.",
        "Giao trực tiếp UBND cấp xã tự phê duyệt quy hoạch đất xây dựng trung tâm dữ liệu vùng ngoài khu công nghiệp; đầu tư mới hoàn toàn nền tảng định danh điện tử và chứng thực điện tử riêng của tỉnh để độc lập với hạ tầng số công cộng quốc gia.",
        "Ưu tiên đầu tư máy chủ vật lý riêng lẻ cho từng sở, ban, ngành thay vì điện toán đám mây nhằm tránh phụ thuộc nhà cung cấp; miễn trừ yêu cầu quy hoạch nguồn điện dự phòng đối với trung tâm dữ liệu đặt tại khu vực đô thị.",
        "Đề nghị Bộ Khoa học và Công nghệ trực tiếp cấp phép giao đất sạch tại địa phương cho nhà đầu tư trung tâm dữ liệu và cho phép doanh nghiệp tư nhân độc quyền quản lý hạ tầng nền tảng kết nối, điều phối dữ liệu cấp quốc gia."
      ],
      answer: 0,
      citation: "Khoản 2 Điều 22 và Khoản 1, 2, 3 Điều 23 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Điều 23 Luật 148/2025 quy định: ngành điện quy hoạch điện xanh, sạch, dự phòng cho trung tâm dữ liệu (K1); UBND cấp tỉnh bố trí quỹ đất trung tâm dữ liệu ưu tiên tại khu công nghệ cao, khu công nghiệp công nghệ số tập trung (K2); ưu tiên ứng dụng điện toán đám mây (K3). Khoản 2 Điều 22 xác định 04 hạ tầng số công cộng do Nhà nước thống nhất quản lý (định danh xác thực ĐT; thanh toán số NN quản lý; nền tảng kết nối/tích hợp/chia sẻ/điều phối DL cấp QG; chứng thực ĐT QG).",
      distractorMap: {
        1: "Sai vì thẩm quyền bố trí quỹ đất trung tâm dữ liệu thuộc UBND cấp tỉnh (không phải cấp xã) và cấm xây dựng trùng lặp hạ tầng số công cộng quốc gia.",
        2: "Sai vì trái ngược nguyên tắc ưu tiên điện toán đám mây (Khoản 3 Điều 23) và yêu cầu bảo đảm điện xanh, sạch, dự phòng (Khoản 1 Điều 23).",
        3: "Sai vì bố trí quỹ đất là trách nhiệm UBND cấp tỉnh và 04 hạ tầng số công cộng phải do Nhà nước thống nhất quản lý, không giao tư nhân độc quyền."
      },
      memoryTip: "Đ22 K2: 4 hạ tầng số công cộng NN quản lý. Đ23: Điện xanh/dự phòng + UBND tỉnh bố trí đất CNC/CN số tập trung + ưu tiên ĐTĐM."
    },
    {
      id: "V2A-011",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "So với cơ chế đầu tư phần mềm dùng chung dàn trải theo Luật Công nghệ thông tin 2006 và Nghị định 73/2019/NĐ-CP trước đây, điểm mới đột phá về 'hệ thống số, nền tảng số dùng chung quốc gia' tại Điều 25 và Điều 26 Luật Chuyển đổi số số 148/2025/QH15 là gì?",
      options: [
        "Giao từng UBND cấp tỉnh tự ban hành tiêu chí và Danh mục nền tảng số dùng chung quốc gia áp dụng riêng trên địa bàn, không cần cơ chế điều phối trung ương.",
        "Bắt buộc 100% nền tảng số dùng chung quốc gia phải đầu tư hoàn toàn từ vốn ngân sách nhà nước chi thường xuyên, nghiêm cấm huy động vốn theo phương thức đối tác công tư (PPP).",
        "Chỉ cho phép Bộ Công an và Bộ Quốc phòng xây dựng nền tảng số dùng chung quốc gia, còn các bộ quản lý chuyên ngành khác chỉ được thuê phần mềm thương mại nước ngoài.",
        "Giao Thủ tướng Chính phủ ban hành tiêu chí và Danh mục nền tảng số dùng chung quốc gia, đồng thời mở rộng cho phép đầu tư, xây dựng theo phương thức đối tác công tư (PPP) nhằm tránh đầu tư trùng lặp."
      ],
      answer: 3,
      citation: "Điều 25 và Điều 26 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Điều 25 và Điều 26 Luật Chuyển đổi số 148/2025/QH15 xác lập rõ thẩm quyền ban hành tiêu chí và Danh mục hệ thống số, nền tảng số dùng chung quốc gia thuộc Thủ tướng Chính phủ, đồng thời cho phép huy động nguồn lực đầu tư theo phương thức đối tác công tư (PPP) để phát triển tập trung, tránh dàn trải, cát cứ như giai đoạn trước.",
      distractorMap: {
        0: "Sai vì tiêu chí và Danh mục nền tảng số dùng chung quốc gia do Thủ tướng Chính phủ ban hành thống nhất trên phạm vi cả nước.",
        1: "Sai vì Luật 148/2025 mở cơ chế đầu tư theo phương thức đối tác công tư (PPP), không bó buộc chỉ dùng ngân sách chi thường xuyên.",
        2: "Sai vì các bộ, ngành theo lĩnh vực quản lý đều có thể tham gia xây dựng, vận hành nền tảng số dùng chung quốc gia theo Danh mục của Thủ tướng."
      },
      memoryTip: "Đ25–26 Luật 148: Nền tảng số dùng chung QG -> Thủ tướng ban hành tiêu chí & Danh mục + mở cửa đầu tư PPP."
    },
    {
      id: "V2A-012",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tieu-tiet",
      question: "Kết hợp quy định tại Điều 29 Luật Chuyển đổi số số 148/2025/QH15 và Khoản 29 Điều 3 Nghị định số 224/2026/NĐ-CP về 'Bản sao số' (Digital Twin), khẳng định nào sau đây là ĐÚNG và ĐẦY ĐỦ nhất?",
      options: [
        "Bản sao số bao gồm cả mọi thông điệp dữ liệu tĩnh theo Luật Giao dịch điện tử; tổ chức vận hành không cần thông báo cho người dùng khi tương tác và được miễn trừ trách nhiệm dân sự.",
        "Bản sao số chỉ được phép tạo lập bởi cơ quan nhà nước cho công trình quốc phòng, không thuộc đối tượng bảo hộ quyền sở hữu trí tuệ và không được hưởng chính sách ưu đãi đầu tư.",
        "Bản sao số là mô hình số động liên kết, đồng bộ với đối tượng/quá trình thực (không bao gồm thông điệp dữ liệu theo Luật Giao dịch điện tử), được bảo hộ SHTT, hưởng ưu đãi, nhưng chủ thể tạo lập/vận hành phải thông báo khi tương tác và chịu trách nhiệm về hệ quả phát sinh.",
        "Bản sao số là phần mềm mô phỏng 3D độc lập không cần đồng bộ trạng thái từ thế giới thực; chỉ phải thông báo cho người dùng khi xảy ra sự cố an ninh mạng cấp độ 4 trở lên."
      ],
      answer: 2,
      citation: "Điều 29 Luật Chuyển đổi số số 148/2025/QH15 và Khoản 29 Điều 3 Nghị định số 224/2026/NĐ-CP",
      explanation: "Khoản 29 Điều 3 NĐ 224/2026 định nghĩa Bản sao số là mô hình số động, liên kết và đồng bộ với đối tượng/quá trình/hệ thống thực, không bao gồm thông điệp dữ liệu theo Luật Giao dịch điện tử. Điều 29 Luật 148/2025 quy định Bản sao số được hưởng ưu đãi, bảo hộ SHTT, đồng thời chủ thể tạo lập, vận hành có nghĩa vụ thông báo cho người dùng khi tương tác và chịu trách nhiệm về hệ quả phát sinh.",
      distractorMap: {
        0: "Sai ở cả hai chi tiết: NĐ 224 loại trừ rõ thông điệp dữ liệu theo Luật GDĐT, và Điều 29 bắt buộc thông báo khi tương tác và chịu trách nhiệm hệ quả.",
        1: "Sai vì doanh nghiệp, tổ chức đều có thể phát triển Bản sao số, được hưởng chính sách ưu đãi và được bảo hộ quyền sở hữu trí tuệ.",
        3: "Sai vì bản chất của Bản sao số là mô hình số động liên kết và đồng bộ trạng thái thực tế, và nghĩa vụ thông báo áp dụng ngay khi tương tác."
      },
      memoryTip: "Bản sao số = Mô hình số động đồng bộ thực – Trừ thông điệp dữ liệu GDĐT – Có ưu đãi & SHTT – Phải thông báo & chịu trách nhiệm."
    },
    {
      id: "V2A-013",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC09", "DOC16"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sở Khoa học và Công nghệ tỉnh Khánh Hòa chuẩn bị triển khai số hóa 15 thủ tục hành chính về tiêu chuẩn đo lường chất lượng và sở hữu trí tuệ lên Hệ thống thông tin giải quyết TTHC. Căn cứ Khoản 3 Điều 31, Điều 32 và Điều 34 Luật Chuyển đổi số số 148/2025/QH15, trình tự và nguyên tắc bắt buộc nào phải thực hiện?",
      options: [
        "Giữ nguyên toàn bộ quy trình giấy và thành phần hồ sơ hiện có để chuyển thành file PDF ký số cho nhanh tiến độ; công chức tiếp nhận vẫn được quyền yêu cầu nộp thêm bản sao giấy các dữ liệu đã có trên CSDL quốc gia để đối chiếu.",
        "Phải tái cấu trúc, đơn giản hóa quy trình TTHC trước khi số hóa; cung cấp tập trung qua Cổng DVC quốc gia và VNeID theo mặc định toàn trình; xử lý trách nhiệm CBCCVC đòi thêm giấy tờ đã kết nối CSDLQG/chuyên ngành; đồng thời giám sát chất lượng theo thời gian thực và công khai 06 nội dung theo luật định.",
        "Tách riêng 15 thủ tục này lên một cổng dịch vụ công độc lập có tên miền '.com' của Sở để giảm tải cho Cổng DVC quốc gia; chỉ thực hiện giám sát chất lượng dịch vụ công theo kỳ báo cáo năm mà không cần công khai chỉ số trực tuyến.",
        "Chỉ yêu cầu tái cấu trúc quy trình đối với thủ tục thuộc thẩm quyền cấp xã; đối với thủ tục cấp tỉnh được phép tự động cắt giảm sang dịch vụ công một phần mà không cần nêu lý do và không cần tích hợp định danh VNeID."
      ],
      answer: 1,
      citation: "Khoản 3 Điều 31; Điều 32 (điểm b Khoản 3); Khoản 1, 2 Điều 34 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Luật Chuyển đổi số 148/2025 yêu cầu: tái cấu trúc, đơn giản hóa quy trình trước khi số hóa (K3 Đ31); cung cấp DVC trực tuyến tập trung trên Cổng DVC quốc gia và VNeID, mặc định toàn trình và xử lý trách nhiệm CBCCVC yêu cầu nộp thêm giấy tờ đã kết nối với CSDLQG/CSDL chuyên ngành (Đ32); giám sát chất lượng theo thời gian thực và công khai 06 nội dung phục vụ giám sát xã hội (Đ34).",
      distractorMap: {
        0: "Sai vì bê nguyên quy trình giấy là vi phạm K3 Đ31 (phải tái cấu trúc trước), và đòi thêm giấy tờ đã kết nối CSDL bị xử lý trách nhiệm theo điểm b K3 Đ32.",
        2: "Sai vì vi phạm nguyên tắc tập trung trên Cổng DVC quốc gia/VNeID, sai quy định tên miền '.gov.vn' (NĐ 224) và vi phạm yêu cầu giám sát thời gian thực tại Đ34.",
        3: "Sai vì tái cấu trúc quy trình áp dụng chung cho mọi TTHC và việc chỉ cung cấp DVC một phần phải thuộc 04 lý do chặt chẽ tại NĐ 224."
      },
      memoryTip: "Tái cấu trúc trước số hóa (Đ31 K3) -> Mặc định toàn trình & phạt đòi giấy tờ đã kết nối (Đ32) -> Giám sát thời gian thực + công khai 6 mục (Đ34)."
    },
    {
      id: "V2A-014",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Nhận định nào sau đây KHÔNG đúng về phát triển kinh tế số theo các Điều 36, 37, 38 và 39 Luật Chuyển đổi số số 148/2025/QH15?",
      options: [
        "Phát triển kinh tế số lấy doanh nghiệp làm trung tâm, phát huy vai trò dẫn dắt của doanh nghiệp công nghệ số trong đổi mới mô hình kinh doanh.",
        "Nhà nước có chính sách ưu tiên hỗ trợ chuyển đổi số cho doanh nghiệp nhỏ và vừa, hợp tác xã, hộ kinh doanh, nhất là tại địa bàn khó khăn và ngành, lĩnh vực ưu tiên.",
        "Nền tảng số trung gian thương mại điện tử được phép tự do ưu tiên hiển thị hàng hóa của đơn vị liên kết và phân biệt đối xử về phí đối với doanh nghiệp vừa và nhỏ.",
        "Cơ quan thống kê nhà nước có trách nhiệm tổng hợp, công bố các chỉ tiêu thống kê đo lường kinh tế số làm cơ sở hoạch định chính sách phát triển."
      ],
      answer: 2,
      citation: "Điểm a Khoản 2 Điều 36; Điều 37; Khoản 3 Điều 38 và Khoản 2 Điều 39 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Khoản 3 Điều 38 Luật Chuyển đổi số 148/2025/QH15 nghiêm cấm nền tảng số trung gian thực hiện hành vi phân biệt đối xử bất hợp lý giữa các tổ chức, cá nhân sử dụng nền tảng. Do đó nhận định cho phép nền tảng trung gian tự do phân biệt đối xử là hoàn toàn sai.",
      distractorMap: {
        0: "Sai vì đây là nhận định đúng theo điểm a Khoản 2 Điều 36 Luật 148/2025 về nguyên tắc lấy doanh nghiệp làm trung tâm kinh tế số.",
        1: "Sai vì đây là nhận định đúng theo Điều 37 Luật 148/2025 về đối tượng ưu tiên hỗ trợ (DNNVV, HTX, hộ kinh doanh, vùng khó khăn).",
        3: "Sai vì đây là nhận định đúng theo Khoản 2 Điều 39 Luật 148/2025 về trách nhiệm công bố chỉ tiêu thống kê kinh tế số của cơ quan thống kê."
      },
      memoryTip: "Kinh tế số (Đ36–39): DN trung tâm + Ưu tiên DNNVV/HTX/HKD + CẤM nền tảng trung gian phân biệt đối xử + CQ thống kê công bố chỉ tiêu."
    },
    {
      id: "V2A-015",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC18"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về xã hội số, quyền công dân số và thu hẹp khoảng cách số tại các Điều 41, 42, 43 và 44 Luật Chuyển đổi số số 148/2025/QH15:\n(I) Quyền con người, quyền công dân đã được Hiến pháp và pháp luật bảo vệ không bị phủ nhận chỉ vì được thực hiện trên môi trường số.\n(II) Nhà nước ưu tiên bố trí nguồn lực cao hơn mức bình quân chung cả nước cho chuyển đổi số tại vùng biên giới, hải đảo, vùng đồng bào dân tộc thiểu số, miền núi và vùng đặc biệt khó khăn.\n(III) Công dân thuộc diện chính sách ưu tiên được xem xét hỗ trợ cấp miễn phí chứng thư chữ ký số công cộng; người cao tuổi và người khuyết tật được hỗ trợ miễn, giảm phí xác thực điện tử và dịch vụ công trực tuyến.\n(IV) Trách nhiệm tổ chức triển khai chính sách hỗ trợ người cao tuổi, người khuyết tật tiếp cận môi trường số tại địa phương do Bộ Ngoại giao trực tiếp chủ trì thực hiện.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III).",
        "Chỉ (I) và (IV).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 0,
      citation: "Khoản 1 Điều 41; Khoản 1, 3 Điều 42; Điều 43 và Điều 44 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "(I) đúng theo Khoản 1 Điều 41; (II) đúng theo Khoản 1 Điều 42; (III) đúng theo Khoản 3 Điều 42 và Điều 44. (IV) sai vì trách nhiệm triển khai chính sách hỗ trợ người cao tuổi, người khuyết tật tại địa phương theo Điều 44 thuộc Ủy ban nhân dân cấp tỉnh (không phải Bộ Ngoại giao).",
      distractorMap: {
        1: "Sai vì đưa nhầm nhận định sai (IV) và bỏ sót hai quy định nhân văn trọng tâm tại (II) và (III).",
        2: "Sai vì đưa nhầm nhận định sai (IV) về Bộ Ngoại giao và bỏ sót nguyên tắc cốt lõi về quyền con người trên môi trường số tại (I).",
        3: "Sai vì nhận định (IV) gắn sai chủ thể thực hiện tại địa phương (đúng phải là UBND cấp tỉnh theo Điều 44)."
      },
      memoryTip: "Đ41: Không phủ nhận quyền trên MT số; Đ42: Nguồn lực > TB cho biên giới/hải đảo/DTTS + miễn phí CKS; Đ44: UBND tỉnh hỗ trợ NCT/NKT."
    },
    {
      id: "V2A-016",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 45 và Điều 46 Luật Chuyển đổi số số 148/2025/QH15, phương án nào sau đây nêu CHÍNH XÁC cơ quan ban hành Bộ quy tắc ứng xử văn hóa số và các điều khoản luật liên quan bị sửa đổi, bãi bỏ?",
      options: [
        "Bộ Khoa học và Công nghệ ban hành Bộ quy tắc ứng xử văn hóa số; Luật 148/2025 bãi bỏ toàn bộ Luật Giao dịch điện tử năm 2023 và Luật Dữ liệu năm 2024.",
        "Bộ Công an ban hành Bộ quy tắc ứng xử văn hóa số và xây dựng CSDL quốc gia về di sản văn hóa; Luật 148/2025 bãi bỏ Điều 41 Luật Giao dịch điện tử năm 2023.",
        "Bộ Giáo dục và Đào tạo ban hành Bộ quy tắc ứng xử văn hóa số; Luật 148/2025 sửa đổi toàn bộ Chương III Luật Viễn thông năm 2023.",
        "Bộ Văn hóa, Thể thao và Du lịch ban hành Bộ quy tắc ứng xử văn hóa số và xây dựng CSDL quốc gia về di sản văn hóa; Luật 148/2025 sửa đổi Khoản 2 Điều 66 Luật KH, CN và ĐMST số 93/2025/QH15 và bãi bỏ Khoản 5 Điều 42 Luật Giao dịch điện tử số 20/2023/QH15."
      ],
      answer: 3,
      citation: "Điều 45 và Điều 46 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Điều 45 giao Bộ Văn hóa, Thể thao và Du lịch ban hành Bộ quy tắc ứng xử văn hóa số và xây dựng CSDL quốc gia về di sản văn hóa. Điều 46 sửa đổi Khoản 2 Điều 66 Luật Khoa học, công nghệ và đổi mới sáng tạo số 93/2025/QH15 và bãi bỏ Khoản 5 Điều 42 Luật Giao dịch điện tử số 20/2023/QH15.",
      distractorMap: {
        0: "Sai vì Bộ VH-TT-DL mới là cơ quan ban hành Bộ quy tắc ứng xử văn hóa số, và Luật 148/2025 không bãi bỏ Luật GDĐT 2023 hay Luật Dữ liệu 2024.",
        1: "Sai vì đánh tráo cơ quan sang Bộ Công an và nhầm sang Điều 41 Luật GDĐT 2023 (Điều 41 bị bãi bỏ bởi Luật Dữ liệu 60/2024, không phải Luật 148/2025).",
        2: "Sai vì gán nhầm thẩm quyền cho Bộ GD&ĐT và bịa đặt nội dung sửa đổi Chương III Luật Viễn thông."
      },
      memoryTip: "Đ45: Bộ VH-TT-DL -> Bộ quy tắc văn hóa số + CSDL di sản. Đ46: Sửa K2 Đ66 Luật 93/2025 + Bãi bỏ K5 Đ42 Luật GDĐT 20/2023."
    },
    {
      id: "V2A-017",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "Khi Luật Chuyển đổi số số 148/2025/QH15 có hiệu lực từ ngày 01/7/2026 và chính thức thay thế Luật Công nghệ thông tin số 67/2006/QH11, quy định chuyển tiếp tại Điều 47 và Điều 48 xử lý ra sao đối với dự án CNTT đã được phê duyệt trước 01/7/2026 và các chứng chỉ ứng dụng CNTT đã cấp trước đó?",
      options: [
        "Mọi dự án CNTT đã phê duyệt trước 01/7/2026 đều bị hủy bỏ để lập lại từ đầu theo Luật mới; toàn bộ chứng chỉ ứng dụng CNTT đã cấp theo Luật 67/2006/QH11 tự động hết hiệu lực ngay từ ngày 01/7/2026.",
        "Dự án đã được phê duyệt trước ngày Luật có hiệu lực được tiếp tục thực hiện theo pháp luật cũ trừ trường hợp cấp có thẩm quyền quyết định áp dụng Luật mới; chứng chỉ CNTT đã cấp trước ngày Luật có hiệu lực tiếp tục có giá trị đến hết thời hạn ghi trên chứng chỉ.",
        "Dự án đã phê duyệt trước 01/7/2026 bắt buộc chuyển đổi toàn bộ sang cơ chế thuê dịch vụ trong vòng 06 tháng; chứng chỉ CNTT cũ chỉ được kéo dài thêm tối đa 12 tháng kể từ ngày 01/7/2026.",
        "Luật Công nghệ thông tin số 67/2006/QH11 vẫn tiếp tục song hành hiệu lực đến hết ngày 31/12/2028 đối với các dự án cấp tỉnh và chứng chỉ CNTT được tự động quy đổi thành chứng nhận an ninh mạng chuyên sâu."
      ],
      answer: 1,
      citation: "Điều 47 và Điều 48 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Điều 47 xác định Luật 148/2025 có hiệu lực từ 01/7/2026, thay thế Luật CNTT 67/2006/QH11. Điều 48 quy định chuyển tiếp: dự án đã được phê duyệt trước ngày hiệu lực tiếp tục thực hiện theo quy định tại thời điểm phê duyệt trừ khi cấp có thẩm quyền quyết định áp dụng theo Luật mới; chứng chỉ CNTT đã cấp trước ngày hiệu lực tiếp tục có giá trị sử dụng đến hết thời hạn ghi trên chứng chỉ.",
      distractorMap: {
        0: "Sai vì gây gián đoạn đầu tư công và phủ nhận giá trị chứng chỉ đã cấp, trái hoàn toàn với tinh thần chuyển tiếp ổn định tại Điều 48.",
        2: "Sai vì Luật không ép chuyển sang thuê dịch vụ trong 06 tháng và không đặt mốc cứng 12 tháng cho chứng chỉ CNTT cũ (mốc 12 tháng là của Luật ANM 116/2025 cho cấp độ HTTT).",
        3: "Sai vì Luật CNTT 67/2006/QH11 hết hiệu lực ngay từ 01/7/2026 và chứng chỉ CNTT không được quy đổi thành chứng nhận an ninh mạng chuyên sâu."
      },
      memoryTip: "Chuyển tiếp Luật 148 (Đ48): Dự án cũ làm tiếp (trừ khi chọn Luật mới); chứng chỉ CNTT giữ nguyên đến hết hạn ghi trên chứng chỉ."
    },
    {
      id: "V2A-018",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC18"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Khi lập kế hoạch tài chính – ngân sách năm 2027 cho tỉnh Khánh Hòa và lập Dự án đầu tư Nền tảng dữ liệu KH&CN dùng ngân sách nhà nước có tổng mức đầu tư 40 tỷ đồng, chuyên viên CNTT cần đối chiếu song song Khoản 1 Điều 20 Luật Chuyển đổi số 148/2025/QH15 và Khoản 1 Điều 38 Luật An ninh mạng 116/2025/QH15 để áp dụng cặp định mức tối thiểu nào sau đây?",
      options: [
        "Ngân sách chi chuyển đổi số tối thiểu 3% tổng chi NSNN (trong nguồn 15% tổng chi KH&CN), còn hạng mục bảo vệ an ninh mạng trong Dự án 40 tỷ đồng tối thiểu 1% tương đương 400 triệu đồng.",
        "Ngân sách chi chuyển đổi số tối thiểu 2% tổng chi NSNN của tỉnh, còn hạng mục bảo vệ an ninh mạng trong Dự án 40 tỷ đồng tối thiểu 10% tương đương 04 tỷ đồng theo thông lệ đầu tư cũ.",
        "Ngân sách chi chuyển đổi số tối thiểu 1% tổng chi NSNN (nằm trong nguồn tối thiểu 3% tổng chi NSNN cho KH, CN, ĐMST và CĐS), còn hạng mục bảo vệ an ninh mạng trong Dự án 40 tỷ đồng tối thiểu 15% tương đương 06 tỷ đồng.",
        "Ngân sách chi chuyển đổi số tối thiểu 1% tổng chi đầu tư phát triển (không gồm chi thường xuyên), còn hạng mục bảo vệ an ninh mạng tối thiểu 20% tổng mức đầu tư tương đương 08 tỷ đồng."
      ],
      answer: 2,
      citation: "Khoản 1 Điều 20 Luật Chuyển đổi số số 148/2025/QH15 và Khoản 1 Điều 38 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 1 Điều 20 Luật 148/2025 quy định bảo đảm tối thiểu 1% tổng chi NSNN cho CĐS nằm trong nguồn tối thiểu 3% tổng chi NSNN cho KHCN, ĐMST và CĐS. Khoản 1 Điều 38 Luật An ninh mạng 116/2025 bắt buộc bố trí tối thiểu 15% tổng kinh phí chương trình, đề án, dự án đầu tư CĐS/ứng dụng CNTT cho bảo vệ an ninh mạng (15% × 40 tỷ = 06 tỷ đồng).",
      distractorMap: {
        0: "Sai vì đảo ngược hoàn toàn các con số 1%, 3% và 15% giữa hai đạo luật khác nhau.",
        1: "Sai vì dùng con số sai 2% cho CĐS và dùng mức cũ 10% (không phải mức luật hóa 15% của Luật ANM 116/2025).",
        3: "Sai vì Khoản 1 Điều 20 tính trên tổng chi NSNN (gồm cả đầu tư và thường xuyên), còn Luật ANM 116/2025 quy định tối thiểu 15% chứ không phải 20%."
      },
      memoryTip: "Liên văn bản HP2+HP4: Luật CĐS = tối thiểu 1% tổng chi NSNN (trong ≥3% KHCN-ĐMST-CĐS); Luật ANM = tối thiểu 15% kinh phí dự án."
    },
    {
      id: "V2A-019",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: ["DOC10"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Khoản 9 và Khoản 10 Điều 3 Nghị định số 224/2026/NĐ-CP, ranh giới pháp lý chính xác giữa 'Mở rộng phần mềm' và 'Nâng cấp phần mềm' là gì?",
      options: [
        "Mở rộng phần mềm là sửa đổi làm tăng chức năng đáp ứng thêm yêu cầu nghiệp vụ; còn nâng cấp phần mềm là sửa đổi làm tăng hiệu năng, khả năng an toàn, bảo mật nhằm tối ưu xử lý và hạn chế rủi ro.",
        "Mở rộng phần mềm là mua thêm bản quyền người dùng cho phần mềm thương mại; còn nâng cấp phần mềm là viết mới hoàn toàn cơ sở dữ liệu nền tảng trên hạ tầng đám mây.",
        "Mở rộng phần mềm là hoạt động bảo hành miễn phí trong 12 tháng đầu; còn nâng cấp phần mềm là hoạt động bảo trì định kỳ hằng năm theo Thông tư 39/2026/TT-BKHCN.",
        "Mở rộng phần mềm là tối ưu hóa tốc độ xử lý và vá lỗ hổng bảo mật; còn nâng cấp phần mềm là bổ sung thêm các phân hệ chức năng nghiệp vụ mới cho người sử dụng."
      ],
      answer: 0,
      citation: "Khoản 9 và Khoản 10 Điều 3 Nghị định số 224/2026/NĐ-CP",
      explanation: "Khoản 9 Điều 3 NĐ 224/2026 quy định Mở rộng phần mềm là việc sửa đổi, làm tăng chức năng của phần mềm đã có để đáp ứng thêm yêu cầu nghiệp vụ. Khoản 10 Điều 3 quy định Nâng cấp phần mềm là sửa đổi, làm tăng hiệu năng, khả năng an toàn, bảo mật nhằm tối ưu hóa xử lý và hạn chế tối đa rủi ro.",
      distractorMap: {
        1: "Sai vì khái niệm mở rộng/nâng cấp phần mềm tại Điều 3 không bó hẹp vào mua thêm license thương mại hay viết mới hoàn toàn CSDL.",
        2: "Sai vì bảo hành và bảo trì là hai khái niệm độc lập; thậm chí Khoản 8 Điều 8 TT 39/2026 loại trừ rõ hoạt động nâng cấp phần mềm khỏi phạm vi bảo trì.",
        3: "Sai vì tráo đổi hoàn toàn định nghĩa của 'mở rộng phần mềm' (tăng chức năng) với 'nâng cấp phần mềm' (tăng hiệu năng, an toàn, bảo mật)."
      },
      memoryTip: "Mở RỘNG = thêm chức năng (rộng phạm vi); Nâng CẤP = tăng hiệu năng, an toàn, bảo mật (cao chất lượng)."
    },
    {
      id: "V2A-020",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: ["DOC08"],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "luat-cu-moi",
      question: "Theo Khoản 2 Điều 90 Nghị định số 224/2026/NĐ-CP (hiệu lực từ ngày 01/7/2026), tập hợp đúng 03 Nghị định nào sau đây chính thức hết hiệu lực thi hành kể từ ngày Nghị định số 224/2026/NĐ-CP có hiệu lực?",
      options: [
        "Nghị định số 73/2019/NĐ-CP, Nghị định số 47/2020/NĐ-CP và Nghị định số 85/2016/NĐ-CP.",
        "Nghị định số 82/2024/NĐ-CP, Nghị định số 47/2024/NĐ-CP và Nghị định số 53/2022/NĐ-CP.",
        "Nghị định số 45/2026/NĐ-CP, Nghị định số 42/2022/NĐ-CP và Nghị định số 64/2007/NĐ-CP.",
        "Nghị định số 45/2026/NĐ-CP, Nghị định số 118/2025/NĐ-CP và Nghị định số 85/2025/NĐ-CP."
      ],
      answer: 2,
      citation: "Khoản 2 Điều 90 Nghị định số 224/2026/NĐ-CP",
      explanation: "Khoản 2 Điều 90 NĐ 224/2026/NĐ-CP quy định 03 Nghị định hết hiệu lực từ 01/7/2026 gồm: (a) NĐ 45/2026/NĐ-CP về quản lý đầu tư ứng dụng CNTT dùng vốn NSNN; (b) NĐ 42/2022/NĐ-CP về cung cấp thông tin và DVC trực tuyến trên môi trường mạng; (c) NĐ 64/2007/NĐ-CP về ứng dụng CNTT trong hoạt động của cơ quan nhà nước.",
      distractorMap: {
        0: "Sai vì NĐ 47/2020 bị thay bởi NĐ 278/2025, NĐ 85/2016 bị thay bởi NĐ 331/2026, còn NĐ 73/2019 đã được thay thế trước đó bởi NĐ 45/2026.",
        1: "Sai vì NĐ 47/2024 bị thay bởi NĐ 194/2025, còn NĐ 53/2022 thuộc lĩnh vực an ninh mạng (chuyển tiếp tại NĐ 333/2026).",
        3: "Sai vì Điều 89 NĐ 224/2026 chỉ sửa đổi, bãi bỏ một số khoản đơn lẻ của NĐ 85/2025 và NĐ 367/2025 (sửa NĐ 118/2025), không làm hết hiệu lực toàn văn hai nghị định này."
      },
      memoryTip: "NĐ 224/2026 thay 3 NĐ: 45/2026 (đầu tư CNTT) + 42/2022 (DVC TT) + 64/2007 (ứng dụng CNTT CQNN)."
    },
    {
      id: "V2A-021",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về Kế hoạch chuyển đổi số, Cổng/Trang thông tin điện tử và tên miền tại các Điều 7, 8, 10, 11 và 13 Nghị định số 224/2026/NĐ-CP:\n(I) Kế hoạch chuyển đổi số sau khi ban hành phải gửi về Bộ Khoa học và Công nghệ trong thời hạn 05 ngày làm việc.\n(II) Kết quả tự đánh giá mức độ chuyển đổi số của bộ, địa phương không thay thế cho kết quả đánh giá, công bố của Bộ Khoa học và Công nghệ.\n(III) Trang thông tin điện tử của sở, ban, ngành và UBND cấp xã phải là thành phần của Cổng thông tin điện tử cấp tỉnh, sử dụng tên miền quốc gia '.vn' và hỗ trợ giao thức IPv6.\n(IV) Trường hợp tạm ngừng cung cấp thông tin, dịch vụ công trực tuyến có kế hoạch (không phải bất khả kháng), cơ quan nhà nước phải thông báo công khai chậm nhất 07 ngày làm việc trước thời điểm tạm ngừng.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III).",
        "Chỉ (I), (III) và (IV).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 3,
      citation: "Điểm d Khoản 3 Điều 7; Điều 8; Điều 10; Điều 11 và Điểm a Khoản 1 Điều 13 Nghị định số 224/2026/NĐ-CP",
      explanation: "Cả 04 nhận định đều hoàn toàn chính xác theo NĐ 224/2026/NĐ-CP: gửi KH CĐS về Bộ KH&CN trong 05 ngày làm việc (Đ7 K3d); tự đánh giá không thay thế công bố của Bộ KH&CN (Đ8); Trang TTĐT sở, xã là thành phần Cổng TTĐT cấp tỉnh, dùng '.vn' (dạng tencoquan.tentinhthanh.gov.vn, tenphuongxa.tentinhthanh.gov.vn) và IPv6 (Đ10–11); thông báo tạm ngừng chậm nhất 07 ngày làm việc trước trừ bất khả kháng (Đ13 K1a).",
      distractorMap: {
        0: "Sai vì bỏ sót quy định thời hạn thông báo tạm ngừng 07 ngày làm việc tại điểm a Khoản 1 Điều 13 nêu ở (IV).",
        1: "Sai vì bỏ sót nguyên tắc kết quả tự đánh giá không thay thế công bố của Bộ KH&CN tại Điều 8 nêu ở (II).",
        2: "Sai vì bỏ sót mốc gửi kế hoạch CĐS trong 05 ngày làm việc về Bộ KH&CN tại điểm d Khoản 3 Điều 7 nêu ở (I)."
      },
      memoryTip: "NĐ 224: Gửi KH CĐS = 05 ngày LV; Thông báo tạm ngừng = 07 ngày LV; Trang Sở/Xã = thành phần Cổng tỉnh (.gov.vn + IPv6)."
    },
    {
      id: "V2A-022",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: ["DOC15", "DOC17"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điều 23 và Điều 24 Nghị định số 224/2026/NĐ-CP về nguyên tắc thiết kế hệ thống số và quản lý kiến trúc số quốc gia, cặp quy định nào sau đây là CHÍNH XÁC?",
      options: [
        "Điện toán đám mây là giải pháp dự phòng cuối cùng sau máy chủ vật lý; dữ liệu chủ được nhân bản lưu trữ ngang quyền tại tối đa 03 hệ thống số khác nhau.",
        "Điện toán đám mây là giải pháp được xem xét đầu tiên; dữ liệu chủ chỉ lưu trữ tại 01 hệ thống số duy nhất; giao diện hệ thống cho phép người dùng hủy bỏ thao tác; Bộ Khoa học và Công nghệ quản lý Hệ thống quản lý kiến trúc số quốc gia (NAS).",
        "Hệ thống số phải giới hạn cứng quy mô người dùng ngay từ kiến trúc thiết kế để kiểm soát tải; Bộ Công an trực tiếp xây dựng và vận hành Hệ thống quản lý kiến trúc số quốc gia (NAS).",
        "Dữ liệu chủ được phép lưu phân tán tại từng sở chuyên ngành để tự cập nhật độc lập; Hệ thống quản lý kiến trúc số quốc gia (NAS) chỉ quản lý kiến trúc phần cứng mạng của các bộ ở trung ương."
      ],
      answer: 1,
      citation: "Điểm a, b Khoản 2; Điểm b Khoản 5; Điểm a Khoản 6 Điều 23 và Điều 24 Nghị định số 224/2026/NĐ-CP",
      explanation: "Điều 23 NĐ 224/2026 quy định: điện toán đám mây là giải pháp đầu tiên (K2a), thiết kế không giới hạn quy mô người dùng (K2b), dữ liệu chủ chỉ lưu tại 01 hệ thống số (K5b), giao diện cho phép hủy bỏ thao tác (K6a). Điều 24 quy định Hệ thống quản lý kiến trúc số quốc gia (NAS) do Bộ Khoa học và Công nghệ xây dựng, quản lý.",
      distractorMap: {
        0: "Sai vì đảo ngược vị trí ĐTĐM (phải là giải pháp đầu tiên) và vi phạm nguyên tắc dữ liệu chủ chỉ lưu tại duy nhất 01 hệ thống số.",
        2: "Sai vì Khoản 2b Điều 23 yêu cầu không giới hạn quy mô người dùng và Hệ thống NAS thuộc thẩm quyền quản lý của Bộ KH&CN (không phải Bộ Công an).",
        3: "Sai vì dữ liệu chủ không được lưu phân tán nhiều bản gốc và NAS quản lý tổng thể kiến trúc số quốc gia chứ không chỉ phần cứng cấp bộ."
      },
      memoryTip: "Đ23–24 NĐ 224: Cloud-first + Không giới hạn user + Dữ liệu chủ chỉ ở 01 hệ thống + Hủy thao tác + NAS do Bộ KH&CN quản lý."
    },
    {
      id: "V2A-023",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: ["DOC08"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "Lần đầu tiên thiết lập lộ trình tuân thủ bắt buộc đối với nền tảng số thay cho cơ chế khuyến nghị tự nguyện trước đây, Điều 26, 27, 28 và 30 Nghị định số 224/2026/NĐ-CP quy định như thế nào về mốc áp dụng, gắn nhãn và thẩm quyền kiểm tra nền tảng số phạm vi địa phương?",
      options: [
        "Yêu cầu nền tảng số áp dụng bắt buộc từ 01/7/2027 (nền tảng đã hoạt động nâng cấp hoàn tất trước 31/12/2028); nhãn nền tảng số thông báo tới Cục Chuyển đổi số quốc gia; đánh giá bằng thuê thẩm tra độc lập hoặc lập Hội đồng; Sở Khoa học và Công nghệ kiểm tra nền tảng phạm vi địa phương.",
        "Yêu cầu nền tảng số áp dụng bắt buộc ngay từ 01/7/2026 không có lộ trình chuyển tiếp; nhãn nền tảng số đăng ký tại Sở Công Thương cấp tỉnh; chỉ được đánh giá thông qua Hội đồng do UBND tỉnh thành lập.",
        "Yêu cầu nền tảng số áp dụng bắt buộc từ 01/01/2028 (nâng cấp hoàn tất trước 31/12/2030); nhãn nền tảng số thông báo tới Cục An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao; Công an tỉnh kiểm tra toàn bộ tiêu chí nền tảng số địa phương.",
        "Chỉ yêu cầu nền tảng số có từ 03 bên độc lập trở lên tuân thủ bắt buộc từ 01/7/2027; miễn đánh giá độc lập đối với nền tảng số của đơn vị sự nghiệp công lập và giao Văn phòng UBND tỉnh kiểm tra định kỳ."
      ],
      answer: 0,
      citation: "Điều 26; Khoản 2 Điều 27; Điều 28 và Khoản 2, Điểm c Khoản 3 Điều 30 Nghị định số 224/2026/NĐ-CP",
      explanation: "NĐ 224/2026 quy định: nền tảng số có đơn vị vận hành + từ 02 bên độc lập + ít nhất 1/3 mục đích (Đ26); bắt buộc áp dụng từ 01/7/2027 và hoàn thành nâng cấp nền tảng hiện có trước 31/12/2028 (K2 Đ27); gắn nhãn nền tảng số thông báo Cục CĐS quốc gia (Đ28); đánh giá bằng thuê thẩm tra độc lập hoặc lập Hội đồng (K2 Đ30); Sở KH&CN kiểm tra nền tảng phạm vi địa phương (K3c Đ30).",
      distractorMap: {
        1: "Sai vì NĐ 224 có lộ trình 01/7/2027 – 31/12/2028, thông báo nhãn gửi Cục CĐS quốc gia (không phải Sở Công Thương) và cho phép thuê thẩm tra độc lập.",
        2: "Sai mốc thời gian (đúng là 01/7/2027 và 31/12/2028) và gán nhầm cơ quan nhận thông báo nhãn cũng như cơ quan kiểm tra sang lực lượng Công an.",
        3: "Sai số lượng bên tham gia (chỉ cần từ 02 bên độc lập), không miễn đánh giá cho ĐVSNCL và cơ quan kiểm tra cấp tỉnh là Sở KH&CN."
      },
      memoryTip: "Nền tảng số NĐ 224: ≥2 bên độc lập + Bắt buộc 01/7/2027 + Nâng cấp <31/12/2028 + Nhãn báo Cục CĐS QG + Sở KH&CN kiểm tra địa phương."
    },
    {
      id: "V2A-024",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: ["DOC18"],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "phu-dinh",
      question: "Theo Khoản 4 Điều 36 Nghị định số 224/2026/NĐ-CP về nguyên tắc ưu tiên thuê dịch vụ công nghệ số, trường hợp nào sau đây KHÔNG được phép áp dụng hình thức thuê dịch vụ công nghệ số?",
      options: [
        "Thuê dịch vụ công nghệ số sẵn có trên thị trường phục vụ hội nghị truyền hình và lưu trữ tài liệu công khai của cơ quan hành chính.",
        "Thuê dịch vụ phần mềm chuyên ngành mới phát triển theo yêu cầu đặc thù mà cơ quan nhà nước chưa đầu tư hạ tầng phần mềm trước đó.",
        "Thuê dịch vụ phân tích dữ liệu mở kết hợp nền tảng điện toán đám mây công cộng cho hệ thống thông tin cấp độ 2 phục vụ tra cứu thống kê.",
        "Thuê dịch vụ để nâng cấp, mở rộng hệ thống đã được đầu tư, mua sắm bằng vốn NSNN hoặc thuê dịch vụ đối với hệ thống thông tin quan trọng về an ninh quốc gia."
      ],
      answer: 3,
      citation: "Khoản 4 Điều 36 Nghị định số 224/2026/NĐ-CP",
      explanation: "Khoản 4 Điều 36 NĐ 224/2026 quy định ưu tiên thuê dịch vụ sẵn có trên thị trường, đồng thời CẤM thuê dịch vụ công nghệ số trong 02 trường hợp: (1) để nâng cấp, mở rộng hệ thống đã đầu tư, mua sắm; và (2) đối với hệ thống thông tin quan trọng về an ninh quốc gia.",
      distractorMap: {
        0: "Sai vì thuê dịch vụ sẵn có trên thị trường cho hội nghị truyền hình, lưu trữ tài liệu công khai là trường hợp được ưu tiên khuyến khích.",
        1: "Sai vì thuê dịch vụ công nghệ số không sẵn có trên thị trường để xây mới theo yêu cầu riêng được cho phép theo quy trình tại Đ65–67 NĐ 224.",
        2: "Sai vì hệ thống cấp độ 2 xử lý dữ liệu mở, tra cứu thống kê không thuộc diện cấm thuê dịch vụ điện toán đám mây."
      },
      memoryTip: "Đ36 K4 NĐ 224: CẤM thuê dịch vụ để nâng cấp/mở rộng hệ thống đã đầu tư, mua sắm VÀ CẤM thuê cho HTTT quan trọng về ANQG!"
    },
    {
      id: "V2A-025",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: ["DOC11"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điều 39 Nghị định số 224/2026/NĐ-CP về cơ chế đặc thù phát triển thử nghiệm công nghệ số, phương án nào sau đây mô tả ĐÚNG đồng thời thời hạn thử nghiệm, quyền sở hữu tài sản – dữ liệu và chế tài xử lý gian lận chi phí?",
      options: [
        "Thời hạn thử nghiệm tối đa 02 năm; cả phần cứng, phần mềm và dữ liệu hình thành đều thuộc sở hữu doanh nghiệp; nếu gian lận thì chỉ cắt giảm phần hỗ trợ chênh lệch.",
        "Thời hạn thử nghiệm tối đa 01 năm; phần cứng, phần mềm thuộc sở hữu cơ quan nhà nước còn dữ liệu thuộc doanh nghiệp; nếu gian lận phải hoàn trả 50% kinh phí hỗ trợ trong 60 ngày.",
        "Thời hạn thử nghiệm tối đa 01 năm; dữ liệu hình thành thuộc cơ quan nhà nước còn phần cứng, phần mềm thuộc doanh nghiệp; doanh nghiệp tự chịu chi phí, hạch toán riêng và kiểm toán độc lập; nếu gian lận phải nộp trả 100% số tiền hỗ trợ kèm phạt lãi suất cho vay bình quân của NHTM nhà nước trong 30 ngày.",
        "Thời hạn thử nghiệm tối đa 18 tháng; Nhà nước tạm ứng trước 30% kinh phí (tối đa 15 tỷ đồng) ngay khi ký thỏa thuận; nếu gian lận chỉ bị đưa vào danh sách hạn chế tham gia đấu thầu trong 01 năm."
      ],
      answer: 2,
      citation: "Điều 39 Nghị định số 224/2026/NĐ-CP",
      explanation: "Điều 39 NĐ 224/2026 quy định: thời hạn thử nghiệm ≤ 01 năm; doanh nghiệp tự chịu chi phí, hạch toán riêng và có báo cáo kiểm toán độc lập; dữ liệu phát sinh thuộc cơ quan nhà nước còn phần cứng/phần mềm thuộc doanh nghiệp; hỗ trợ tối đa 30% và không quá 15 tỷ/DN sau khi đạt yêu cầu (và được đặt hàng thiết kế 01 bước); nếu gian lận phải nộp trả 100% + phạt lãi suất cho vay bình quân NHTM nhà nước trong 30 ngày.",
      distractorMap: {
        0: "Sai thời hạn (tối đa 01 năm, không phải 02 năm), sai quyền sở hữu dữ liệu (dữ liệu thuộc CQNN) và sai chế tài gian lận.",
        1: "Sai vì đảo ngược quyền sở hữu (đúng là dữ liệu thuộc CQNN, phần cứng/phần mềm thuộc DN) và sai mức hoàn trả (100% + lãi phạt trong 30 ngày).",
        3: "Sai vì thời hạn tối đa 01 năm, doanh nghiệp phải tự chịu chi phí rồi mới xét hỗ trợ sau khi có kiểm toán độc lập và công nhận đạt yêu cầu."
      },
      memoryTip: "Thử nghiệm Đ39 NĐ 224: ≤1 năm | DN tự chi + kiểm toán độc lập | Dữ liệu của CQNN, thiết bị/PM của DN | Hỗ trợ ≤30% & ≤15 tỷ | Gian lận trả 100% + lãi NHTMNN trong 30 ngày."
    },
    {
      id: "V2A-026",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: ["DOC10", "DOC11"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sở Khoa học và Công nghệ tỉnh Khánh Hòa làm chủ đầu tư Dự án xây dựng Phần mềm nội bộ Quản lý hệ sinh thái đổi mới sáng tạo cấp tỉnh (nhóm C, tổng mức đầu tư 18 tỷ đồng vốn đầu tư công) và lựa chọn tổ chức gói thầu hỗn hợp lập thiết kế chi tiết đồng thời triển khai (gói thầu EP) cho hạng mục phần mềm nội bộ. Căn cứ Điều 40, Điều 42, Điều 53, Điều 61 Nghị định số 224/2026/NĐ-CP và Khoản 11 Điều 9 Thông tư 41/2026/TT-BKHCN, cách tổ chức thực hiện nào sau đây ĐÚNG quy định?",
      options: [
        "Bắt buộc lập thiết kế 02 bước, bắt buộc thành lập Ban quản lý dự án chuyên ngành riêng, chủ đầu tư phải thẩm định phê duyệt thiết kế chi tiết gói EP và phải thuê tư vấn giám sát tác giả độc lập.",
        "Được phép áp dụng thiết kế 01 bước (do dự án ≤ 20 tỷ đồng), không bắt buộc thành lập BQLDA chuyên ngành; với gói thầu EP phần mềm nội bộ, chủ đầu tư không phải thẩm định, phê duyệt thiết kế chi tiết do nhà thầu lập và không phải thực hiện giám sát tác giả.",
        "Được áp dụng thiết kế 01 bước nhưng vẫn bắt buộc Sở Tài chính thẩm định, phê duyệt thiết kế chi tiết gói EP phần mềm nội bộ và phải sử dụng chi phí dự phòng tối đa 10% ngay trong Báo cáo kinh tế - kỹ thuật.",
        "Không được áp dụng gói thầu EP đối với dự án dưới 20 tỷ đồng; chủ đầu tư phải tách riêng gói thiết kế chi tiết và gói lập trình, đồng thời áp dụng bảo hành tối thiểu 24 tháng với mức giữ lại 3% giá trị hợp đồng."
      ],
      answer: 1,
      citation: "Điểm b Khoản 7 Điều 40; Khoản 2 Điều 42; Khoản 6 Điều 53; Khoản 2 Điều 61 NĐ 224/2026/NĐ-CP và Điểm e Khoản 11 Điều 9 TT 41/2026/TT-BKHCN",
      explanation: "Dự án ≤ 20 tỷ đồng được áp dụng thiết kế 01 bước (K2 Đ42) và không bắt buộc BQLDA (K2 Đ61). Với gói thầu EP phần mềm nội bộ (K7b Đ40), Khoản 6 Điều 53 NĐ 224/2026 quy định chủ đầu tư không phải thẩm định, phê duyệt thiết kế chi tiết, và điểm e Khoản 11 Điều 9 TT 41/2026 quy định không phải thực hiện giám sát tác giả (còn bảo hành nhóm B/C là 12 tháng – 5%, dự phòng BC KT-KT ≤ 5%).",
      distractorMap: {
        0: "Sai toàn bộ 04 quy định tinh giản thủ tục mới của NĐ 224/2026 và TT 41/2026 dành cho dự án ≤ 20 tỷ và gói EP phần mềm nội bộ.",
        2: "Sai vì K6 Đ53 miễn thẩm định, phê duyệt TKCT gói EP phần mềm nội bộ và dự phòng trong Báo cáo KT-KT theo TT 39 tối đa chỉ 5% (không phải 10%).",
        3: "Sai vì gói EP được áp dụng cho phần mềm nội bộ và bảo hành 24 tháng (3%) chỉ áp dụng cho dự án nhóm A/quan trọng quốc gia (nhóm C là 12 tháng – 5%)."
      },
      memoryTip: "Dự án ≤20 tỷ: TK 1 bước + không bắt buộc BQLDA. Gói EP phần mềm nội bộ: không thẩm định/duyệt TKCT + không giám sát tác giả + dùng TMĐT làm dự toán."
    },
    {
      id: "V2A-027",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các mốc thời hạn thẩm định và quyết định đầu tư dự án chuyển đổi số tại Điều 50 và Điều 54 Nghị định số 224/2026/NĐ-CP:\n(I) Thời gian thẩm định dự án nhóm A tối đa 30 ngày làm việc (trong đó thẩm định thiết kế cơ sở tối đa 15 ngày làm việc).\n(II) Thời gian thẩm định dự án nhóm B, nhóm C tối đa 20 ngày làm việc (trong đó thẩm định thiết kế tối đa 10 ngày làm việc).\n(III) Thời gian quyết định đầu tư dự án nhóm A tối đa 05 ngày làm việc, dự án nhóm B và nhóm C tối đa 03 ngày làm việc.\n(IV) Khi điều chỉnh dự án chuyển đổi số, thời gian thẩm định tối đa 05 ngày làm việc và quyết định điều chỉnh tối đa 03 ngày làm việc.\nTổ hợp các mốc thời hạn ĐÚNG là:",
      options: [
        "(I), (II), (III) và (IV).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (I), (III) và (IV).",
        "Chỉ (II) và (IV)."
      ],
      answer: 0,
      citation: "Điều 50 và Khoản 5 Điều 54 Nghị định số 224/2026/NĐ-CP",
      explanation: "Cả 04 mốc thời hạn tại Điều 50 và Khoản 5 Điều 54 NĐ 224/2026 đều hoàn toàn chính xác: thẩm định nhóm A ≤ 30 ngày LV (TK ≤ 15), nhóm B/C ≤ 20 ngày LV (TK ≤ 10), gửi lấy ý kiến thiết kế trong 02 ngày LV; quyết định đầu tư nhóm A ≤ 05 ngày LV, nhóm B/C ≤ 03 ngày LV; điều chỉnh dự án thẩm định ≤ 05 ngày LV và quyết định ≤ 03 ngày LV.",
      distractorMap: {
        1: "Sai vì bỏ sót mốc rút gọn khi điều chỉnh dự án tại Khoản 5 Điều 54 (thẩm định ≤ 05, QĐ ≤ 03 ngày làm việc) nêu ở (IV).",
        2: "Sai vì bỏ sót mốc thẩm định dự án nhóm B, C (≤ 20 ngày làm việc, TK ≤ 10 ngày làm việc) tại Điều 50 nêu ở (II).",
        3: "Sai vì bỏ sót cả mốc thẩm định nhóm A tại (I) và mốc quyết định đầu tư tại (III)."
      },
      memoryTip: "Mốc NĐ 224 (ngày LV): Nhóm A (30/15/5) – Nhóm B,C (20/10/3) – Điều chỉnh dự án (5/3) – Gửi lấy ý kiến TK (2)."
    },
    {
      id: "V2A-028",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Nhận định nào sau đây KHÔNG đúng về cơ chế bảo vệ chủ đầu tư khi lấy báo giá, chế độ bảo hành và chỉ định thầu vận hành bảo trì theo các Điều 49, 59 và 60 Nghị định số 224/2026/NĐ-CP?",
      options: [
        "Chủ đầu tư được miễn trách nhiệm nếu nhà cung cấp vi phạm pháp luật về báo giá khi chủ đầu tư đã tổ chức lấy báo giá công khai, minh bạch theo đúng quy định.",
        "Thời gian bảo hành tối thiểu đối với dự án quan trọng quốc gia, nhóm A là 24 tháng (tiền bảo hành 3%); đối với dự án nhóm B, nhóm C là 12 tháng (tiền bảo hành 5%).",
        "Chủ đầu tư được phép áp dụng hình thức chỉ định thầu đối với chính nhà cung cấp đã xây dựng hệ thống để thực hiện quản trị, vận hành và bảo trì sản phẩm.",
        "Chế độ bảo hành và mức giữ lại tiền bảo hành 3%–5% theo Điều 59 được áp dụng bắt buộc cho cả dự án thuê dịch vụ công nghệ số sẵn có trên thị trường."
      ],
      answer: 3,
      citation: "Điểm a Khoản 4, Điểm a Khoản 5 Điều 49; Điều 59 và Khoản 3 Điều 60 Nghị định số 224/2026/NĐ-CP",
      explanation: "Điều 59 NĐ 224/2026 quy định rõ chế độ bảo hành (nhóm A/QTQG: 24 tháng – 3%; nhóm B/C: 12 tháng – 5%) KHÔNG áp dụng đối với dự án, nhiệm vụ thuê dịch vụ công nghệ số (vì thuê dịch vụ quản lý theo SLA/chất lượng dịch vụ trong suốt thời gian thuê).",
      distractorMap: {
        0: "Sai vì đây là điểm mới bảo vệ cán bộ tại điểm a K4, K5 Điều 49 NĐ 224/2026 (nhà cung cấp chịu trách nhiệm toàn diện theo K4 Đ88).",
        1: "Sai vì đây là mốc thời gian và tỷ lệ tiền bảo hành hoàn toàn chính xác tại Điều 59 NĐ 224/2026.",
        2: "Sai vì Khoản 3 Điều 60 NĐ 224/2026 cho phép chỉ định thầu nhà cung cấp thực hiện quản trị, vận hành, bảo trì nhằm bảo đảm tính liên tục kỹ thuật."
      },
      memoryTip: "Bảo hành Đ59 NĐ 224: A/QTQG = 24th (3%), B/C = 12th (5%), KHÔNG áp dụng thuê dịch vụ!"
    },
    {
      id: "V2A-029",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: ["DOC10"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "So với quy định trước đây thường buộc cơ quan nhà nước lập Đề cương và dự toán chi tiết hoặc kế hoạch thuê dịch vụ cho hầu hết hoạt động chi thường xuyên, Khoản 1 Điều 65 Nghị định số 224/2026/NĐ-CP quy định bao nhiêu trường hợp chi thường xuyên KHÔNG phải lập dự án đầu tư hoặc kế hoạch thuê dịch vụ và bao gồm nội dung tiêu biểu nào?",
      options: [
        "Chỉ có 02 trường hợp duy nhất là mua máy tính cá nhân và trả cước đường truyền Internet văn phòng dưới 100 triệu đồng.",
        "Gồm 06 trường hợp không phải lập dự án/kế hoạch thuê dịch vụ, trong đó có mua sắm dự phòng/thay thế, thuê dịch vụ công nghệ số sẵn có trên thị trường, hoạt động quản trị vận hành bảo trì và chi thường xuyên cho nhiệm vụ xây dựng kiến trúc, kế hoạch, đào tạo, truyền thông CĐS.",
        "Gồm 04 trường hợp áp dụng riêng cho cấp xã, còn tất cả cơ quan cấp tỉnh từ 500 triệu đồng trở lên vẫn bắt buộc lập dự án đầu tư thiết kế 02 bước theo quy định của Nghị định 73/2019/NĐ-CP.",
        "Miễn lập dự án và kế hoạch thuê dịch vụ cho mọi nhiệm vụ chi thường xuyên bao gồm cả thuê dịch vụ công nghệ số không sẵn có trên thị trường giá trị đến 50 tỷ đồng."
      ],
      answer: 1,
      citation: "Khoản 1 và Khoản 3 Điều 65 Nghị định số 224/2026/NĐ-CP (liên kết Điều 3 Thông tư 39/2026/TT-BKHCN)",
      explanation: "Khoản 1 Điều 65 NĐ 224/2026 liệt kê 06 trường hợp sử dụng nguồn chi thường xuyên không phải lập dự án hay kế hoạch thuê dịch vụ (như mua sắm trang thiết bị/dự phòng/thay thế, thuê dịch vụ sẵn có trên thị trường, quản trị vận hành bảo trì, nhiệm vụ thường xuyên khác...). Riêng thuê dịch vụ công nghệ số KHÔNG sẵn có trên thị trường vẫn phải lập kế hoạch thuê theo Khoản 3 Điều 65 và Điều 67.",
      distractorMap: {
        0: "Sai vì thu hẹp quá mức chỉ còn 02 trường hợp và tự bịa ngưỡng 100 triệu đồng không có trong Khoản 1 Điều 65.",
        2: "Sai vì NĐ 73/2019 đã hết hiệu lực từ trước và 06 trường hợp tại Khoản 1 Điều 65 áp dụng thống nhất cho mọi cấp cơ quan nhà nước.",
        3: "Sai vì thuê dịch vụ công nghệ số không sẵn có trên thị trường bắt buộc lập kế hoạch thuê theo Khoản 3 Điều 65 và Điều 67 NĐ 224/2026."
      },
      memoryTip: "K1 Đ65 NĐ 224: 06 trường hợp chi TX không phải lập dự án/KH thuê (có thuê DV sẵn có); riêng thuê DV KHÔNG sẵn có vẫn phải lập KH thuê (K3 Đ65, Đ67)."
    },
    {
      id: "V2A-030",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điều 36 (vốn hỗn hợp), Điều 38 (phần mềm phổ biến) và Điều 68 (báo cáo hoàn thành, đánh giá hiệu quả) Nghị định số 224/2026/NĐ-CP, tổ hợp con số và mốc thời gian nào dưới đây là CHÍNH XÁC?",
      options: [
        "Dự án vốn hỗn hợp áp dụng NĐ 224 khi vốn NSNN từ 50% trở lên; danh mục phần mềm phổ biến cập nhật trước 30/6; báo cáo hoàn thành của chủ đầu tư trong 30 ngày và đánh giá hiệu quả vào tháng 12 hằng năm.",
        "Dự án vốn hỗn hợp áp dụng NĐ 224 khi vốn NSNN từ 20% trở lên; danh mục phần mềm phổ biến cập nhật trước 31/12; báo cáo hoàn thành của chủ đầu tư trong 15 ngày và đánh giá hiệu quả vào tháng 6 hằng năm.",
        "Dự án vốn hỗn hợp áp dụng NĐ 224 khi vốn NSNN chiếm từ 30% trở lên hoặc là phần vốn lớn nhất; danh mục phần mềm phổ biến cập nhật trước 30/01 hằng năm; báo cáo hoàn thành của chủ đầu tư trong 20 ngày (đơn vị chuyên trách 30 ngày) và đánh giá hiệu quả kinh tế - xã hội định kỳ vào tháng 01 hằng năm.",
        "Dự án vốn hỗn hợp luôn áp dụng NĐ 224 bất kể tỷ lệ vốn NSNN; danh mục phần mềm phổ biến cập nhật 02 năm/lần; chủ đầu tư gửi báo cáo hoàn thành trong 45 ngày và đánh giá hiệu quả 05 năm/lần."
      ],
      answer: 2,
      citation: "Khoản 1 Điều 36; Điều 38 và Điều 68 Nghị định số 224/2026/NĐ-CP",
      explanation: "Khoản 1 Điều 36 NĐ 224/2026: dự án dùng hỗn hợp nhiều nguồn vốn áp dụng NĐ 224 khi vốn NSNN ≥ 30% hoặc lớn nhất trong tổng mức đầu tư. Điều 38: danh mục phần mềm phổ biến cập nhật trước ngày 30/01 hằng năm. Điều 68: báo cáo hoàn thành của chủ đầu tư trong 20 ngày, đơn vị chuyên trách trong 30 ngày, và đánh giá hiệu quả KT-XH định kỳ vào tháng 01 hằng năm.",
      distractorMap: {
        0: "Sai toàn bộ 04 mốc số: tỷ lệ vốn NSNN (đúng ≥ 30% hoặc lớn nhất), hạn cập nhật PM phổ biến (trước 30/01), báo cáo CĐT (20 ngày) và tháng đánh giá (tháng 01).",
        1: "Sai tỷ lệ vốn hỗn hợp (20% thay vì 30%), sai hạn cập nhật PM phổ biến (31/12 thay vì 30/01) và sai tháng đánh giá hiệu quả.",
        3: "Sai vì không áp dụng vô điều kiện với mọi tỷ lệ vốn NSNN nhỏ lẻ và sai chu kỳ cập nhật, báo cáo hoàn thành."
      },
      memoryTip: "Vốn hỗn hợp ≥30% (hoặc lớn nhất) | PM phổ biến trước 30/01 | BC hoàn thành CĐT 20 ngày / Chuyên trách 30 ngày | Đánh giá tháng 01."
    },
    {
      id: "V2A-031",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: ["DOC10"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sau khi vận hành mô hình chính quyền địa phương 2 cấp tại tỉnh Khánh Hòa, xã Vạn Ninh cần thành lập Điểm hỗ trợ xã hội số, Tổ công nghệ số cộng đồng và trình phương án hỗ trợ kinh phí cho thành viên tham gia. Căn cứ Điều 78, Điều 79, Điều 85, Điều 86 Nghị định số 224/2026/NĐ-CP và điểm m Khoản 7 Điều 3 Thông tư số 39/2026/TT-BKHCN, thẩm quyền thực hiện nào sau đây là ĐÚNG?",
      options: [
        "UBND cấp xã thành lập Điểm hỗ trợ xã hội số và Tổ công nghệ số cộng đồng nhưng không làm phát sinh biên chế; Hội đồng nhân dân cấp tỉnh quyết định chính sách và mức chi hỗ trợ (phụ cấp, gói cước viễn thông...) từ ngân sách địa phương; Sở KH&CN là cơ quan chuyên trách tham mưu QLNN về CĐS toàn tỉnh.",
        "Sở Nội vụ ban hành quyết định thành lập Tổ công nghệ số cộng đồng và bổ sung tối thiểu 03 biên chế công chức cho mỗi thôn, tổ dân phố; UBND cấp xã tự ban hành định mức phụ cấp chi từ ngân sách trung ương.",
        "UBND cấp tỉnh trực tiếp ký quyết định thành lập từng Tổ công nghệ số cộng đồng tại các thôn, tổ dân phố; Bộ Khoa học và Công nghệ quy định mức phụ cấp cứng thống nhất toàn quốc để HĐND cấp xã giải ngân.",
        "Mặt trận Tổ quốc cấp xã thành lập Điểm hỗ trợ xã hội số; chỉ được phép chi hỗ trợ Tổ công nghệ số cộng đồng từ nguồn tài trợ xã hội hóa, nghiêm cấm dùng ngân sách địa phương."
      ],
      answer: 0,
      citation: "Điều 78; Điều 79; Khoản 6 Điều 85; Điều 86 NĐ 224/2026/NĐ-CP và Điểm m Khoản 7 Điều 3 TT 39/2026/TT-BKHCN",
      explanation: "Điều 78–79 và Điều 86 NĐ 224/2026 giao UBND cấp xã thành lập Điểm hỗ trợ xã hội số và Tổ công nghệ số cộng đồng trên nguyên tắc không làm phát sinh biên chế; Khoản 6 Điều 85 giao UBND tỉnh chỉ định Sở KH&CN làm nhiệm vụ chuyên trách QLNN về CĐS tại địa phương; điểm m Khoản 7 Điều 3 TT 39/2026 quy định HĐND cấp tỉnh quyết định chính sách, nội dung và mức chi hỗ trợ từ ngân sách địa phương.",
      distractorMap: {
        1: "Sai vì Tổ công nghệ số cộng đồng do UBND cấp xã thành lập không phát sinh biên chế, và thẩm quyền quyết định mức chi hỗ trợ thuộc HĐND cấp tỉnh.",
        2: "Sai thẩm quyền thành lập (thuộc UBND cấp xã) và sai thẩm quyền quyết định mức chi (thuộc HĐND cấp tỉnh phù hợp khả năng cân đối ngân sách).",
        3: "Sai chủ thể thành lập và sai quy định tài chính: điểm m K7 Đ3 TT 39/2026 cho phép chi từ ngân sách địa phương theo Nghị quyết HĐND cấp tỉnh."
      },
      memoryTip: "Xã thành lập Điểm hỗ trợ XHS & Tổ CNSCĐ (0 biên chế) | HĐND tỉnh quyết mức chi hỗ trợ | Sở KH&CN chuyên trách CĐS cấp tỉnh."
    },
    {
      id: "V2A-032",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: ["DOC08"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sở Khoa học và Công nghệ tỉnh Khánh Hòa thiết kế dịch vụ công trực tuyến chủ động cho thủ tục gia hạn Giấy chứng nhận doanh nghiệp KH&CN khi hồ sơ dữ liệu đã kết nối đầy đủ trên Hệ thống định danh và CSDL chuyên ngành. Theo Điều 15, Điều 16 và Điều 17 Nghị định số 224/2026/NĐ-CP, phương án thiết kế nào sau đây thể hiện ĐÚNG trình tự 4 mức độ chủ động và điều kiện bảo vệ quyền người dùng?",
      options: [
        "Mức 1 nhắc nhở -> Mức 2 tự động cấp giấy gia hạn -> Mức 3 chuẩn bị hồ sơ -> Mức 4 thu phí bắt buộc không cho phép doanh nghiệp từ chối hoặc yêu cầu hủy kết quả.",
        "Hệ thống thông tin giải quyết TTHC cấp tỉnh được quyền cung cấp trùng lặp mọi DVC trực tuyến chủ động đã có trên Hệ thống tập trung của Bộ KH&CN để tăng tính dự phòng.",
        "Ở Mức 3, cơ quan nhà nước chỉ cần gửi khuyến nghị phương án tối ưu duy nhất và khóa toàn bộ các phương án lựa chọn khác của doanh nghiệp nhằm rút ngắn thời gian xử lý.",
        "Mức 1 nhắc nhở -> Mức 2 nhắc nhở và chuẩn bị sẵn hồ sơ -> Mức 3 khuyến nghị phương án nhưng không hạn chế quyền lựa chọn -> Mức 4 tự động thực hiện không cần nộp hồ sơ nhưng bảo đảm quyền từ chối, điều chỉnh và khôi phục nguyên trạng."
      ],
      answer: 3,
      citation: "Điểm i Khoản 1 Điều 15; Điều 16 và Khoản 3 Điều 17 Nghị định số 224/2026/NĐ-CP",
      explanation: "Điều 16 NĐ 224/2026 quy định chuẩn 4 mức DVC trực tuyến chủ động: Mức 1 nhắc nhở; Mức 2 nhắc nhở + chuẩn bị hồ sơ; Mức 3 thêm khuyến nghị phương án (không hạn chế quyền lựa chọn của tổ chức, cá nhân); Mức 4 tự động thực hiện không cần nộp hồ sơ kèm quyền từ chối, điều chỉnh và khôi phục nguyên trạng (Khoản 3 Điều 17 bảo đảm quyền từ chối DVC chủ động). Đồng thời điểm i K1 Đ15 quy định HTTT GQ TTHC cấp tỉnh chỉ cung cấp DVC chưa có trên hệ thống tập trung cấp bộ & Cổng DVC quốc gia.",
      distractorMap: {
        0: "Sai trật tự các mức (tự động thực hiện là Mức 4, không phải Mức 2) và vi phạm quyền từ chối, khôi phục nguyên trạng tại Điều 16–17.",
        1: "Sai vì điểm i Khoản 1 Điều 15 quy định HTTT GQ TTHC cấp tỉnh chỉ cung cấp dịch vụ công chưa có trên hệ thống tập trung cấp bộ và Cổng DVC QG.",
        2: "Sai vì ở Mức 3, việc khuyến nghị phương án tuyệt đối không được hạn chế quyền lựa chọn hợp pháp của tổ chức, cá nhân."
      },
      memoryTip: "4 mức DVC chủ động (Đ16 NĐ 224): M1 Nhắc -> M2 +Chuẩn bị HS -> M3 +Khuyến nghị (không ép chọn) -> M4 +Tự động (quyền từ chối & khôi phục)."
    },
    {
      id: "V2A-033",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "to-hop",
      question: "Theo Khoản 2 Điều 3 Thông tư số 39/2026/TT-BKHCN, dự toán chi mua sắm trang thiết bị công nghệ số, dịch vụ số (nguồn chi thường xuyên) được xác định căn cứ theo nhóm thông tin nào sau đây?\n(I) Báo giá hoặc giá niêm yết của nhà cung cấp, nhà sản xuất.\n(II) Kết quả lựa chọn nhà thầu đối với trang thiết bị, hàng hóa, dịch vụ tương tự trong thời gian tối đa 12 tháng gần nhất trước thời điểm trình dự toán.\n(III) Kết quả thẩm định giá của tổ chức có chức năng thẩm định giá hoặc hội đồng thẩm định giá (nếu có).\n(IV) Định mức thuộc ngành dữ liệu, an ninh mạng và lĩnh vực, chuyên ngành đặc thù khác (nếu có) hoặc kết hợp các căn cứ trên.\nPhương án lựa chọn ĐÚNG là:",
      options: [
        "Chỉ (I) và (III).",
        "Chỉ (I), (II) và (III).",
        "(I), (II), (III) và (IV).",
        "Chỉ (II) và (IV)."
      ],
      answer: 2,
      citation: "Khoản 2 Điều 3 Thông tư số 39/2026/TT-BKHCN",
      explanation: "Khoản 2 Điều 3 TT 39/2026/TT-BKHCN quy định đủ 06 căn cứ xác định chi phí mua sắm chi thường xuyên gồm: (a) báo giá; (b) KQLCNT tương tự tối đa 12 tháng gần nhất; (c) kết quả thẩm định giá; (d) giá niêm yết; (đ) định mức ngành dữ liệu, an ninh mạng, chuyên ngành đặc thù; (e) kết hợp các căn cứ trên.",
      distractorMap: {
        0: "Sai vì thiếu căn cứ rất thực tiễn là KQLCNT tương tự trong tối đa 12 tháng tại (II) và định mức chuyên ngành tại (IV).",
        1: "Sai vì bỏ sót định mức ngành dữ liệu, an ninh mạng, lĩnh vực đặc thù và cơ chế kết hợp linh hoạt tại (IV).",
        3: "Sai vì bỏ sót căn cứ phổ biến nhất là báo giá, giá niêm yết tại (I) và kết quả thẩm định giá tại (III)."
      },
      memoryTip: "6 căn cứ mua sắm (Đ3 K2 TT 39): Báo giá – KQLCNT ≤12 tháng – Thẩm định giá – Giá niêm yết – Định mức chuyên ngành – Kết hợp."
    },
    {
      id: "V2A-034",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Khoản 7 Điều 3 Thông tư số 39/2026/TT-BKHCN, tập hợp mức chi TỐI ĐA nào sau đây là CHÍNH XÁC khi xây dựng, xét duyệt kiến trúc, kế hoạch, quy chế chuyển đổi số và tổ chức hội thảo chuyên môn trong nước?",
      options: [
        "Đề cương chi tiết 2.000.000đ; soạn thảo kế hoạch/kiến trúc 5.000.000đ; Chủ tịch Hội đồng 1.500.000đ/buổi; phản biện 2.000.000đ/bài; đại biểu tham dự 500.000đ/buổi.",
        "Đề cương chi tiết 1.200.000đ; đề cương tổng quát 2.000.000đ; soạn thảo kế hoạch/kiến trúc 3.000.000đ; Chủ tịch Hội đồng/Chủ trì hội thảo 2.000.000đ/buổi; Thành viên/Thư ký 700.000đ/buổi; Phản biện/Báo cáo viên 1.500.000đ; Đại biểu/Thành viên hội thảo 300.000đ/buổi.",
        "Đề cương chi tiết 1.500.000đ; đề cương tổng quát 2.500.000đ; soạn thảo báo cáo giải trình 1.000.000đ; ý kiến thẩm định không lập Hội đồng 3.000.000đ/văn bản; Thư ký hội thảo 500.000đ/buổi.",
        "Đề cương chi tiết 1.200.000đ; soạn thảo kế hoạch 3.000.000đ; ý kiến tư vấn chuyên gia 1.000.000đ/văn bản; Thành viên Hội đồng 1.000.000đ/buổi; Đại biểu tham dự 200.000đ/buổi."
      ],
      answer: 1,
      citation: "Điểm a (a2, a3, a5, a6, a7) và Điểm k Khoản 7 Điều 3 Thông tư số 39/2026/TT-BKHCN",
      explanation: "Khoản 7 Điều 3 TT 39/2026 quy định chính xác các mức chi tối đa: đề cương chi tiết 1,2 triệu; đề cương tổng quát 2 triệu; soạn thảo chiến lược/kế hoạch/kiến trúc/quy chế 3 triệu; báo cáo giải trình 500k; ý kiến tư vấn chuyên gia 500k; Chủ tịch HĐ/Chủ trì hội thảo 2 triệu/buổi; Thành viên HĐ/Thư ký/Bài nhận xét ủy viên HĐ 700k; Phản biện/Báo cáo viên 1,5 triệu; Đại biểu/Thành viên hội thảo 300k/buổi; Ý kiến thẩm định không lập HĐ 2 triệu/văn bản.",
      distractorMap: {
        0: "Sai toàn bộ 05 mức chi (đề cương chi tiết 1,2tr; soạn thảo 3tr; Chủ tịch HĐ 2tr; phản biện 1,5tr; đại biểu 300k).",
        2: "Sai các mức đề cương (1,2tr/2tr), báo cáo giải trình (500k), ý kiến thẩm định không lập HĐ (2tr) và Thư ký hội thảo (700k).",
        3: "Sai mức ý kiến tư vấn chuyên gia (500k, không phải 1tr), Thành viên HĐ (700k, không phải 1tr) và đại biểu (300k, không phải 200k)."
      },
      memoryTip: "Mức chi Đ3 K7 TT 39: 1,2tr (ĐCCT) – 2tr (ĐCTQ / Chủ tịch HĐ / Thẩm định 0 HĐ) – 3tr (Soạn thảo) – 1,5tr (Phản biện/BCV) – 700k (TV/Thư ký) – 500k (Giải trình/Ý kiến CG) – 300k (Đại biểu)."
    },
    {
      id: "V2A-035",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Khoản 4, Khoản 5, Khoản 6 và Khoản 8 Điều 3 Thông tư số 39/2026/TT-BKHCN, nhận định nào sau đây KHÔNG đúng về xác định chi phí chi thường xuyên khi đơn vị tự thực hiện và khi ứng dụng trí tuệ nhân tạo (AI)?",
      options: [
        "Khi đơn vị sử dụng ngân sách tự thực hiện quản trị, vận hành, bảo trì hoặc số hóa (không có định mức), chi phí được phép tính thêm khoản gia hạn bảo hành của nhà sản xuất và áp dụng ngay hệ số quản lý chung 55% như thuê doanh nghiệp tư vấn.",
        "Trường hợp đơn vị tự thực hiện quản trị, vận hành, bảo trì hoặc biện pháp bảo vệ an ninh mạng chưa có định mức thì xác định trên cơ sở chế độ làm thêm giờ của CBCCVC (TTLT 08/2005/TTLT-BNV-BTC) và hợp đồng lao động (NĐ 145/2020/NĐ-CP).",
        "Khoản chi số hóa thông tin, dữ liệu, tài liệu phục vụ chuyển đổi số tại Khoản 6 Điều 3 không bao gồm chi chỉnh lý tài liệu phục vụ lưu trữ.",
        "Nội dung chi ứng dụng, phát triển trí tuệ nhân tạo trong cơ quan nhà nước bao gồm cả chi làm sạch, gán nhãn dữ liệu huấn luyện, chi giám sát sai lệch/phân loại rủi ro và chi cập nhật, huấn luyện lại mô hình AI."
      ],
      answer: 0,
      citation: "Khoản 4, Khoản 5, Khoản 6 và Khoản 8 Điều 3 Thông tư số 39/2026/TT-BKHCN",
      explanation: "Điểm a Khoản 4 Điều 3 TT 39/2026 quy định rõ trường hợp đơn vị tự thực hiện (KHÔNG bao gồm gia hạn bảo hành theo chính sách của nhà sản xuất) xác định theo chế độ làm thêm giờ (TTLT 08/2005 và NĐ 145/2020) cộng chi phí công cụ, vật liệu theo giá thị trường/định mức — hoàn toàn không được cộng gia hạn bảo hành hãng hay tính chi phí quản lý 55% như thuê doanh nghiệp tư vấn.",
      distractorMap: {
        1: "Sai vì đây là quy định đúng theo điểm a Khoản 4 và điểm b2 Khoản 5 Điều 3 TT 39/2026 về cơ chế tự thực hiện.",
        2: "Sai vì Khoản 6 Điều 3 mở ngoặc loại trừ rõ ràng '(không bao gồm chi chỉnh lý tài liệu phục vụ lưu trữ)'.",
        3: "Sai vì các điểm c, d, g Khoản 8 Điều 3 quy định đầy đủ các nội dung chi đặc thù này cho hệ thống AI trong CQNN."
      },
      memoryTip: "Tự thực hiện (Đ3 K4 TT 39) = Làm thêm giờ (TTLT 08/2005 + NĐ 145/2020) + vật liệu/công cụ, KHÔNG gồm gia hạn bảo hành hãng."
    },
    {
      id: "V2A-036",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "So với quy định lấy báo giá khắt khe trước đây (như Thông tư 18/2024/TT-BTTTT và các hướng dẫn cũ thường gây ách tắc khi lập chủ trương đầu tư), Điều 4 Thông tư số 39/2026/TT-BKHCN đã đổi mới quy định về 'Phương pháp báo giá' khi xác định Sơ bộ tổng mức đầu tư như thế nào?",
      options: [
        "Bắt buộc thu thập tối thiểu 03 báo giá có kèm thiết kế kỹ thuật chi tiết từng thiết bị và phải thẩm định giá lại qua Sở Tài chính trước khi trình chủ trương đầu tư.",
        "Bãi bỏ hoàn toàn phương pháp báo giá ở bước lập chủ trương đầu tư, chỉ cho phép sử dụng phương pháp so sánh với dự án đã quyết toán trong vòng 05 năm.",
        "Căn cứ tối thiểu báo giá của 01 tổ chức, cá nhân cung cấp (nếu chỉ thu thập 01 báo giá phải nêu rõ lý do); yêu cầu báo giá tại bước Sơ bộ TMĐT không bắt buộc phải xác định chi tiết giải pháp công nghệ, kỹ thuật, thiết bị hay yêu cầu chất lượng dịch vụ.",
        "Chỉ chấp nhận báo giá khi được đăng tải tối thiểu 30 ngày trên Hệ thống mạng đấu thầu quốc gia và phải có ít nhất 02 nhà cung cấp nước ngoài chào giá cạnh tranh."
      ],
      answer: 2,
      citation: "Khoản 3 Điều 4 Thông tư số 39/2026/TT-BKHCN",
      explanation: "Khoản 3 Điều 4 TT 39/2026 quy định đột phá: xác định Sơ bộ TMĐT căn cứ tối thiểu 01 báo giá (khuyến khích nhiều hơn; nếu chỉ 01 báo giá thì nêu rõ lý do), đồng thời điểm c2 nêu rõ yêu cầu báo giá ở bước Sơ bộ TMĐT không bắt buộc xác định chi tiết giải pháp công nghệ, kỹ thuật, thiết bị, yêu cầu chất lượng dịch vụ.",
      distractorMap: {
        0: "Sai vì mô tả theo lối mòn cứng nhắc (đòi 03 báo giá + thiết kế kỹ thuật chi tiết) mà TT 39/2026 đã trực tiếp tháo gỡ.",
        1: "Sai vì phương pháp báo giá là 1 trong 05 phương pháp chính thức tại Điều 4 TT 39/2026 (so sánh, chuyên gia, báo giá, chiến lược/KH, kết hợp).",
        3: "Sai vì điểm b Khoản 3 cho phép linh hoạt nhiều kênh lấy báo giá trong thời gian do cơ quan lập chủ trương xác định, không yêu cầu 30 ngày hay nhà cung cấp nước ngoài."
      },
      memoryTip: "Sơ bộ TMĐT (Đ4 K3 TT 39): ≥01 báo giá (1 cái phải nêu lý do) + KHÔNG bắt buộc giải pháp KT chi tiết."
    },
    {
      id: "V2A-037",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "to-hop",
      question: "Xét cấu trúc Tổng mức đầu tư và Dự toán dự án chuyển đổi số tại Điều 5 Thông tư số 39/2026/TT-BKHCN:\n(I) Công thức tổng quát: G = GTB (hoặc GDV) + GQLDA + GTV + GK + GDP.\n(II) Chi phí trang thiết bị (GTB) bao gồm cả chi phí tạo lập/xây dựng CSDL (GCSDL), chi phí lắp đặt cài đặt (GLĐ), chi phí đào tạo hướng dẫn sử dụng (GĐT) và chi phí triển khai, hỗ trợ chuyển đổi, vận hành ban đầu.\n(III) Chi phí quản lý dự án (GQLDA) cấu thành từ chi phí thực hiện quản lý dự án (GTHQLDA) và chi phí giám sát, đánh giá đầu tư (GGSĐGĐT).\n(IV) Đối với dự án thuê dịch vụ công nghệ số không sẵn có trên thị trường theo Điều 6, hệ số chi phí dự phòng tối đa là 5%.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (IV).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 1,
      citation: "Điều 5 và Điều 6 Thông tư số 39/2026/TT-BKHCN",
      explanation: "(I), (II), (III) đều hoàn toàn chính xác theo cấu trúc công thức tại Điều 5 TT 39/2026. (IV) sai vì theo Điều 6 TT 39/2026, hệ số chi phí dự phòng tối đa trong dự toán thuê dịch vụ công nghệ số không sẵn có trên thị trường là 10% (không phải 5%; mức 5% là trần dự phòng của Báo cáo kinh tế - kỹ thuật).",
      distractorMap: {
        0: "Sai vì đưa nhầm nhận định sai (IV) về trần dự phòng thuê dịch vụ không sẵn có (đúng là 10%) và bỏ sót (II), (III).",
        2: "Sai vì chứa nhận định sai (IV) và thiếu công thức tổng quát đúng tại (I).",
        3: "Sai vì (IV) nhầm trần dự phòng thuê dịch vụ không sẵn có (10%) với trần dự phòng Báo cáo KT-KT (5%)."
      },
      memoryTip: "Trần dự phòng Kdp (TT 39): TMĐT ≤ 10% | Dự toán dự án ≤ 7% | Báo cáo KT-KT ≤ 5% | Thuê DV không sẵn có ≤ 10%."
    },
    {
      id: "V2A-038",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điều 5 và Điều 6 Thông tư số 39/2026/TT-BKHCN, bộ tỷ lệ TRẦN hệ số chi phí dự phòng (Kdp) lần lượt đối với: (1) Tổng mức đầu tư dự án thiết kế 02 bước; (2) Dự toán dự án thiết kế 02 bước; (3) Báo cáo kinh tế - kỹ thuật (thiết kế 01 bước); và (4) Dự toán thuê dịch vụ công nghệ số không sẵn có trên thị trường là bao nhiêu?",
      options: [
        "Lần lượt là: 10% – 10% – 7% – 5%.",
        "Lần lượt là: 15% – 10% – 5% – 7%.",
        "Lần lượt là: 10% – 5% – 5% – 7%.",
        "Lần lượt là: 10% – 7% – 5% – 10%."
      ],
      answer: 3,
      citation: "Điều 5 và Điều 6 Thông tư số 39/2026/TT-BKHCN",
      explanation: "Thông tư 39/2026/TT-BKHCN quy định chính xác 04 trần hệ số chi phí dự phòng: TMĐT dự án ≤ 10%; Dự toán dự án thiết kế 02 bước ≤ 7%; Báo cáo kinh tế - kỹ thuật (thiết kế 01 bước) ≤ 5%; Dự toán thuê dịch vụ công nghệ số không sẵn có trên thị trường ≤ 10%.",
      distractorMap: {
        0: "Sai vì nhầm dự toán 2 bước thành 10% (đúng là 7%), BC KT-KT thành 7% (đúng là 5%) và thuê DV không sẵn có thành 5% (đúng là 10%).",
        1: "Sai vì mức 15% là tỷ lệ kinh phí an ninh mạng (Luật ANM 116/2025), không phải trần dự phòng TMĐT.",
        2: "Sai vì hạ thấp dự toán 2 bước xuống 5% (đúng là 7%) và hạ thuê DV không sẵn có xuống 7% (đúng là 10%)."
      },
      memoryTip: "Bộ tứ Kdp TT 39: 10 (TMĐT) – 7 (Dự toán) – 5 (KT-KT) – 10 (Thuê DV không sẵn có)."
    },
    {
      id: "V2A-039",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Khoản 7 Điều 5 và Khoản 8 Điều 8 Thông tư số 39/2026/TT-BKHCN (đối chiếu Nghị định số 224/2026/NĐ-CP), khẳng định nào sau đây KHÔNG đúng về gói thầu EP phần mềm nội bộ và chi phí bảo trì sản phẩm dự án?",
      options: [
        "Chi phí bảo trì sản phẩm của dự án bao gồm cả công việc sửa lỗi trong thời hạn bảo hành bắt buộc và chi phí nâng cấp toàn diện hiệu năng, bảo mật của phần mềm.",
        "Đối với gói thầu EP xây dựng phần mềm nội bộ, giá trị tổng mức đầu tư (phần hạng mục phần mềm nội bộ) được sử dụng làm dự toán làm cơ sở thanh toán, quyết toán mà không phải lập lại dự toán thiết kế chi tiết.",
        "Chi phí bảo trì phần mềm không bao gồm công việc bảo hành sản phẩm thuộc trách nhiệm của nhà thầu theo Điều 59 Nghị định số 224/2026/NĐ-CP.",
        "Chi phí bảo trì phần mềm được tách bạch rõ, không bao gồm hoạt động nâng cấp phần mềm theo Khoản 10 Điều 3 Nghị định số 224/2026/NĐ-CP."
      ],
      answer: 0,
      citation: "Khoản 7 Điều 5 và Khoản 8 Điều 8 Thông tư số 39/2026/TT-BKHCN",
      explanation: "Khoản 8 Điều 8 TT 39/2026/TT-BKHCN quy định rõ chi phí bảo trì sản phẩm của dự án KHÔNG bao gồm công việc bảo hành (Điều 59 NĐ 224/2026) và KHÔNG bao gồm nâng cấp phần mềm (Khoản 10 Điều 3 NĐ 224/2026). Do đó khẳng định gộp bảo hành và nâng cấp phần mềm vào chi phí bảo trì là sai.",
      distractorMap: {
        1: "Sai vì đây là nội dung đúng theo Khoản 7 Điều 5 TT 39/2026 giúp khớp nối với cơ chế miễn thẩm định TKCT gói EP tại NĐ 224/2026.",
        2: "Sai vì đây là khẳng định đúng nguyên văn theo Khoản 8 Điều 8 TT 39/2026 (bảo hành là nghĩa vụ nhà thầu, không chi trùng ngân sách bảo trì).",
        3: "Sai vì đây là khẳng định đúng nguyên văn theo Khoản 8 Điều 8 TT 39/2026 (loại trừ nâng cấp phần mềm khỏi bảo trì)."
      },
      memoryTip: "Bảo trì (Đ8 K8 TT 39) loại trừ 2 thứ: Bảo hành (Đ59 NĐ 224) và Nâng cấp phần mềm (K10 Đ3 NĐ 224)."
    },
    {
      id: "V2A-040",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sở Khoa học và Công nghệ tỉnh Khánh Hòa thuê một doanh nghiệp công nghệ thiết kế và cung cấp dịch vụ Nền tảng quản trị dữ liệu nghiên cứu khoa học (thuộc loại dịch vụ công nghệ số không sẵn có trên thị trường) với thời hạn thuê 03 năm (36 tháng). Theo điểm e Mục I.4 Phụ lục Thông tư số 39/2026/TT-BKHCN, chi phí nhân công xây dựng, phát triển phần mềm trong cấu thành giá thuê dịch vụ hàng tháng được phân bổ khấu hao theo thời gian quy chuẩn bao nhiêu năm?",
      options: [
        "Phân bổ toàn bộ 100% chi phí nhân công xây dựng phần mềm ngay trong 03 năm (36 tháng) đúng bằng thời hạn hợp đồng thuê dịch vụ.",
        "Phân bổ đều theo thời gian khấu hao quy chuẩn 05 năm (60 tháng) như thiết bị máy tính văn phòng thông thường.",
        "Phân bổ theo thời gian khấu hao quy chuẩn 08 năm (96 tháng) để tính chi phí dịch vụ phần mềm phân bổ vào kỳ thuê.",
        "Phân bổ theo thời gian khấu hao quy chuẩn 10 năm (120 tháng) tương ứng tuổi thọ tối đa của hạ tầng trung tâm dữ liệu."
      ],
      answer: 2,
      citation: "Điểm e Mục I.4 Phụ lục ban hành kèm theo Thông tư số 39/2026/TT-BKHCN",
      explanation: "Điểm e Mục I.4 Phụ lục TT 39/2026/TT-BKHCN quy định đối với dịch vụ công nghệ số không sẵn có trên thị trường, chi phí dịch vụ phần mềm được tính trên cơ sở chi phí nhân công xây dựng phần mềm chia phân bổ theo thời gian khấu hao 08 năm (96 tháng) để tránh đội giá thuê trong các hợp đồng ngắn hạn 2–3 năm.",
      distractorMap: {
        0: "Sai vì dồn hết chi phí xây dựng phần mềm vào 36 tháng thuê sẽ làm đội ngân sách thuê dịch vụ vượt chi phí đầu tư, trái quy định phân bổ 96 tháng.",
        1: "Sai vì 05 năm (60 tháng) là con số dễ nhầm với khấu hao phần cứng/thiết bị văn phòng, không phải khung 08 năm của phần mềm thuê dịch vụ.",
        3: "Sai vì TT 39/2026 quy định cụ thể mốc khấu hao 08 năm (96 tháng), không phải 10 năm (120 tháng)."
      },
      memoryTip: "Thuê DV không sẵn có (PL I.4e TT 39): Nhân công xây phần mềm chia khấu hao đúng 8 năm = 96 tháng!"
    },
    {
      id: "V2A-041",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét phương pháp xác định chi phí tư vấn theo chuyên gia tại Mục III Phụ lục Thông tư số 39/2026/TT-BKHCN:\n(I) Công thức dự toán chi phí tư vấn thuê tổ chức là: CTV = CCG + CQL + CK + TN + VAT.\n(II) Thu nhập chịu thuế tính trước (TN) bằng 6% tính trên tổng (CCG + CQL + CK).\n(III) Theo Bảng 3.2, tỷ lệ chi phí quản lý (CQL) áp dụng theo 03 ngưỡng CCG: 55% (khi CCG ≤ 1 tỷ), 50% (khi 1 tỷ < CCG < 5 tỷ) và 45% (khi CCG ≥ 5 tỷ).\n(IV) Trường hợp thuê cá nhân tư vấn độc lập vẫn được tính đầy đủ chi phí quản lý (CQL), thu nhập chịu thuế tính trước (TN) và thuế GTGT (VAT) như doanh nghiệp tư vấn.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (III).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 1,
      citation: "Mục III và Bảng 3.2 Phụ lục ban hành kèm theo Thông tư số 39/2026/TT-BKHCN",
      explanation: "(I) đúng theo công thức CTV = CCG + CQL + CK + TN + VAT; (II) đúng vì TN = 6% × (CCG + CQL + CK); (III) đúng theo Bảng 3.2 (55% / 50% / 45% theo ngưỡng 1 tỷ và 5 tỷ). (IV) sai vì Mục III Phụ lục quy định rõ trường hợp thuê cá nhân tư vấn thì KHÔNG tính chi phí quản lý (CQL), thu nhập chịu thuế tính trước (TN) và thuế GTGT (VAT).",
      distractorMap: {
        0: "Sai vì thiếu tỷ lệ thu nhập chịu thuế tính trước TN = 6% × (CCG + CQL + CK) đúng tại (II).",
        2: "Sai vì đưa nhầm nhận định sai (IV) về cá nhân tư vấn và thiếu công thức tổng đúng tại (I).",
        3: "Sai vì thuê cá nhân tư vấn độc lập không có bộ máy quản lý doanh nghiệp nên không được tính CQL, TN và VAT."
      },
      memoryTip: "Tư vấn chuyên gia (PL III TT 39): CQL = 55% (≤1 tỷ) / 50% (1–5 tỷ) / 45% (≥5 tỷ); TN = 6%; CÁ NHÂN không tính CQL, TN, VAT!"
    },
    {
      id: "V2A-042",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sở Khoa học và Công nghệ tỉnh Khánh Hòa thuê một doanh nghiệp tư vấn lập thiết kế và thẩm tra chi phí xây dựng Hệ thống chuyển đổi số với chi phí chuyên gia trực tiếp (CCG) là 800 triệu đồng và chi phí khác (CK) là 60 triệu đồng (giả sử thuế suất VAT là 8%). Áp dụng đúng công thức Mục III và Bảng 3.2 Phụ lục Thông tư số 39/2026/TT-BKHCN, giá trị Chi phí quản lý (CQL) và Thu nhập chịu thuế tính trước (TN) lần lượt bằng bao nhiêu?",
      options: [
        "CQL = 400 triệu đồng (50% CCG) và TN = 75,6 triệu đồng (6%).",
        "CQL = 440 triệu đồng (55% CCG) và TN = 48 triệu đồng (6% tính riêng trên CCG).",
        "CQL = 360 triệu đồng (45% CCG) và TN = 73,2 triệu đồng (6%).",
        "CQL = 440 triệu đồng (55% CCG) và TN = 78 triệu đồng (6% tính trên CCG + CQL + CK)."
      ],
      answer: 3,
      citation: "Mục III và Bảng 3.2 Phụ lục ban hành kèm theo Thông tư số 39/2026/TT-BKHCN",
      explanation: "Vì CCG = 800 triệu ≤ 1 tỷ đồng nên theo Bảng 3.2, tỷ lệ CQL = 55% × 800 triệu = 440 triệu đồng. Tổng (CCG + CQL + CK) = 800 + 440 + 60 = 1.300 triệu đồng. Do đó TN = 6% × 1.300 triệu = 78 triệu đồng.",
      distractorMap: {
        0: "Sai vì áp nhầm tỷ lệ CQL = 50% (chỉ áp dụng khi 1 tỷ < CCG < 5 tỷ; ở đây CCG = 800 triệu ≤ 1 tỷ phải dùng 55%).",
        1: "Sai vì tính TN = 6% chỉ nhân với CCG (800 triệu), bỏ sót CQL (440 triệu) và CK (60 triệu) trong công thức TN = 6% × (CCG + CQL + CK).",
        2: "Sai vì áp nhầm tỷ lệ CQL = 45% (ngưỡng dành cho CCG ≥ 5 tỷ đồng)."
      },
      memoryTip: "CCG = 800tr ≤ 1 tỷ -> CQL = 55%×800 = 440tr -> (800+440+60) = 1.300tr -> TN = 6%×1.300 = 78tr."
    },
    {
      id: "V2A-043",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: ["DOC11"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "So với cách xác định chi phí phần mềm nội bộ theo phương pháp điểm trường hợp sử dụng (Use Case) cứng nhắc trong các thông tư cũ trước đây (như TT 04/2020/TT-BTTTT, TT 18/2024/TT-BTTTT), điểm b Mục I.4 Phụ lục Thông tư số 39/2026/TT-BKHCN (liên kết Khoản 2 Điều 7 Thông tư 41/2026/TT-BKHCN) định hướng bóc tách chi phí phần mềm nội bộ theo cơ chế nào?",
      options: [
        "Bóc tách linh hoạt theo khối lượng ngày công/tháng công chuyên gia (man-day/man-month) gắn với từng nhóm công việc triển khai gồm: nghiên cứu phát triển – phân tích thiết kế, lập trình, kiểm thử nội bộ của nhà thầu và cài đặt.",
        "Bắt buộc quy đổi mọi hạng mục phần mềm nội bộ, kể cả mô-đun trí tuệ nhân tạo, về đơn vị dòng mã nguồn (LOC) và cấm sử dụng đơn giá ngày công/tháng công.",
        "Tính trọn gói bằng tỷ lệ cố định 30% tổng chi phí phần cứng máy chủ của dự án, không cần bóc tách khối lượng công việc lập trình hay kiểm thử.",
        "Gộp chung chi phí kiểm thử nội bộ của nhà thầu và chi phí kiểm thử độc lập của chủ đầu tư vào chung một hạng mục do nhà thầu lập trình tự thực hiện và tự nghiệm thu."
      ],
      answer: 0,
      citation: "Điểm b Mục I.4 Phụ lục Thông tư số 39/2026/TT-BKHCN và Khoản 2 Điều 7, Khoản 1 Điều 10 Thông tư số 41/2026/TT-BKHCN",
      explanation: "Điểm b Mục I.4 Phụ lục TT 39/2026 hướng dẫn bóc tách chi phí xây dựng phần mềm nội bộ theo khối lượng man-month/man-day gắn sát với các khâu triển khai tại Khoản 2 Điều 7 TT 41/2026 (nghiên cứu phát triển/phân tích thiết kế, lập trình, kiểm thử nội bộ của nhà thầu, cài đặt). Riêng kiểm thử độc lập thuộc trách nhiệm chủ đầu tư (Khoản 1 Điều 10 TT 41/2026).",
      distractorMap: {
        1: "Sai vì TT 39/2026 không bắt buộc quy đổi theo dòng mã nguồn (LOC) và cho phép tính trực tiếp theo ngày công/tháng công.",
        2: "Sai vì không hề có quy định định mức phần mềm nội bộ bằng 30% giá phần cứng máy chủ.",
        3: "Sai nghiêm trọng vì Khoản 1 Điều 10 TT 41/2026 bắt buộc kiểm thử của chủ đầu tư phải độc lập với kiểm thử nội bộ của nhà thầu triển khai."
      },
      memoryTip: "Phần mềm nội bộ (TT 39 PL I.4b + TT 41 Đ7 K2): Bóc tách man-month/man-day theo NC&PT/TK – Lập trình – Kiểm thử nội bộ nhà thầu."
    },
    {
      id: "V2A-044",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sở Khoa học và Công nghệ tỉnh Khánh Hòa dự kiến thuê một chuyên gia công nghệ số là người Việt Nam định cư ở nước ngoài (cá nhân tư vấn độc lập) thẩm định kiến trúc nền tảng dữ liệu AI của tỉnh trong 01 tháng, nhưng khung mức lương chuyên gia trong nước theo Thông tư 07/2026/TT-BNV không tương xứng với yêu cầu kỹ thuật đặc thù. Căn cứ điểm c Khoản 7 Điều 3 và Mục III Phụ lục Thông tư số 39/2026/TT-BKHCN, phương án lập dự toán nào sau đây là ĐÚNG?",
      options: [
        "Bắt buộc áp cứng trần lương chuyên gia trong nước theo Thông tư 07/2026/TT-BNV; không được chi thêm công cụ, máy móc phục vụ nhiệm vụ tư vấn của chuyên gia.",
        "Thuyết minh rõ sự cần thiết, kết quả, hiệu quả và công việc cụ thể trình cấp có thẩm quyền phê duyệt nhiệm vụ quyết định mức lương theo thỏa thuận; được bố trí thêm chi phí công cụ, máy móc cần thiết; và không tính CQL, TN, VAT vì thuê cá nhân tư vấn.",
        "Được tự thỏa thuận mức lương chuyên gia nhưng phải ký hợp đồng thông qua một công ty môi giới trong nước để cộng thêm 55% chi phí quản lý và 6% thu nhập chịu thuế tính trước.",
        "Phải trình Thủ tướng Chính phủ phê duyệt riêng mức lương theo chế độ Tổng công trình sư quốc gia (Nghị định 231/2025/NĐ-CP) mới được phép thanh toán."
      ],
      answer: 1,
      citation: "Điểm c (c2, c4) Khoản 7 Điều 3 và Mục III Phụ lục Thông tư số 39/2026/TT-BKHCN",
      explanation: "Điểm c2 Khoản 7 Điều 3 TT 39/2026 quy định thuê chuyên gia là người Việt Nam định cư ở nước ngoài hoặc người nước ngoài: đơn vị thuyết minh rõ sự cần thiết, kết quả, hiệu quả, công việc cụ thể trình cấp có thẩm quyền phê duyệt nhiệm vụ xem xét, quyết định mức lương theo thỏa thuận; điểm c4 cho phép chi thêm công cụ, dụng cụ, vật liệu, máy móc phục vụ tư vấn; Mục III Phụ lục quy định thuê cá nhân không tính CQL, TN, VAT.",
      distractorMap: {
        0: "Sai vì điểm c2 cho phép thỏa thuận lương khi thuyết minh trình cấp phê duyệt nhiệm vụ, và điểm c4 cho phép chi thêm công cụ, máy móc phục vụ tư vấn.",
        2: "Sai vì không bắt buộc vòng qua công ty môi giới để đội thêm 55% CQL và 6% TN khi thuê trực tiếp cá nhân tư vấn.",
        3: "Sai vì chế độ NĐ 231/2025 và NĐ 249/2025 tại điểm c3 chỉ áp dụng cho Tổng công trình sư, Kiến trúc sư trưởng quốc gia, không phải mọi chuyên gia thuê tư vấn cấp tỉnh."
      },
      memoryTip: "Thuê chuyên gia nước ngoài/Việt kiều (Đ3 K7 c2, c4 TT 39): Thuyết minh -> Cấp phê duyệt nhiệm vụ QĐ theo thỏa thuận + được chi công cụ + Cá nhân không tính CQL/TN/VAT."
    },
    {
      id: "V2A-045",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "to-hop",
      question: "Xét các quy định về phát triển thử nghiệm và chi phí hỗ trợ thử nghiệm tại Điều 3, Điều 4 và Điều 5 Thông tư số 41/2026/TT-BKHCN:\n(I) Chi phí chung của doanh nghiệp thực hiện thử nghiệm được tính theo tỷ lệ phần trăm và không được vượt quá 65% chi phí nhân công trực tiếp liên quan đến nhiệm vụ thử nghiệm.\n(II) Khi hoàn thành thử nghiệm đạt yêu cầu, cơ quan nhà nước được giao nhiệm vụ thử nghiệm ban hành Quyết định công nhận kết quả thử nghiệm theo Mẫu số 2 Phụ lục I.\n(III) Số tiền hỗ trợ thử nghiệm được xác định theo công thức HT = T × Gkt (trong đó Gkt là tổng chi phí thử nghiệm theo báo cáo kiểm toán độc lập), với mức trần tuyệt đối bằng 15 tỷ đồng.\n(IV) Thông tư số 41/2026/TT-BKHCN có hiệu lực từ 01/7/2026, thay thế Thông tư 16/2024/TT-BTTTT và gồm 08 Phụ lục (từ Phụ lục I đến Phụ lục VIII).\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III).",
        "Chỉ (I), (III) và (IV).",
        "(I), (II), (III) và (IV).",
        "Chỉ (II) và (IV)."
      ],
      answer: 2,
      citation: "Điểm c Khoản 3 Điều 3; Khoản 3 Điều 4; Khoản 3, 4 Điều 5 và hệ thống 08 Phụ lục Thông tư số 41/2026/TT-BKHCN",
      explanation: "Cả 04 nhận định đều hoàn toàn chính xác theo nguyên văn TT 41/2026/TT-BKHCN: chi phí chung thử nghiệm ≤ 65% chi phí nhân công trực tiếp (Đ3 K3c); Quyết định công nhận KQ thử nghiệm dùng Mẫu số 2 PL I (Đ4 K3); công thức HT = T × Gkt với trần 15 tỷ đồng (Đ5 K3–4); Thông tư gồm 21 Điều và 08 Phụ lục (I–VIII).",
      distractorMap: {
        0: "Sai vì bỏ sót thông tin đúng về cấu trúc 08 Phụ lục (I–VIII) của Thông tư 41/2026 tại (IV).",
        1: "Sai vì bỏ sót mẫu biểu Quyết định công nhận kết quả thử nghiệm (Mẫu số 2 Phụ lục I) tại Khoản 3 Điều 4 nêu ở (II).",
        3: "Sai vì bỏ sót hai thông số cốt lõi là trần chi phí chung 65% tại (I) và công thức HT = T × Gkt trần 15 tỷ tại (III)."
      },
      memoryTip: "TT 41/2026: Chi phí chung thử nghiệm ≤ 65% nhân công trực tiếp | Mẫu 2 PL I | HT = T × Gkt (≤ 15 tỷ) | 21 Điều + 8 Phụ lục."
    },
    {
      id: "V2A-046",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điều 10 và Phụ lục III Thông tư số 41/2026/TT-BKHCN về kiểm thử phần mềm nội bộ, yêu cầu nào sau đây là BẮT BUỘC đối với đơn vị kiểm thử và quy trình kiểm thử theo từng hạng mục?",
      options: [
        "Đơn vị kiểm thử có thể là công ty con cùng tập đoàn với nhà thầu lập trình để tiết kiệm thời gian; nếu đã kiểm thử đạt từng hạng mục thì được miễn kiểm thử tổng thể.",
        "Đơn vị kiểm thử chỉ cần độc lập về nhân sự kỹ thuật, vẫn được nhận tài trợ công cụ từ nhà thầu lập trình; thời gian kéo dài kiểm thử do đơn vị kiểm thử tự quyết định không cần báo chủ đầu tư.",
        "Kiểm thử của chủ đầu tư được thay thế hoàn toàn bằng báo cáo kiểm thử nội bộ do đội ngũ lập trình của nhà thầu triển khai tự ký xác nhận nếu dự án dưới 20 tỷ đồng.",
        "Việc kiểm thử phải độc lập với kiểm thử nội bộ của nhà thầu; đơn vị kiểm thử phải độc lập về pháp lý và tài chính với nhà thầu triển khai; nếu kiểm thử từng hạng mục thì bắt buộc phải kiểm thử tổng thể trước khi vận hành thử và nghiệm thu lần cuối."
      ],
      answer: 3,
      citation: "Khoản 1 và Điểm a, b, d Khoản 2 Điều 10 Thông tư số 41/2026/TT-BKHCN",
      explanation: "Điều 10 TT 41/2026 quy định chặt: kiểm thử phần mềm nội bộ phải độc lập với kiểm thử nội bộ của nhà thầu (K1); đơn vị kiểm thử phải độc lập về pháp lý và tài chính với nhà thầu triển khai (K2a); trường hợp kiểm thử từng hạng mục thì trước vận hành thử, nghiệm thu cuối bắt buộc kiểm thử tổng thể để bảo đảm đồng bộ (K2b); kéo dài thời gian kiểm thử do chủ đầu tư xem xét quyết định trên đề nghị bằng văn bản (K2d).",
      distractorMap: {
        0: "Sai vì công ty con cùng tập đoàn vi phạm yêu cầu độc lập pháp lý và tài chính, đồng thời không được miễn kiểm thử tổng thể.",
        1: "Sai vì nhận tài trợ từ nhà thầu làm mất độc lập tài chính và việc kéo dài thời gian kiểm thử thuộc thẩm quyền quyết định của chủ đầu tư.",
        2: "Sai vì Khoản 1 Điều 10 khẳng định kiểm thử này bắt buộc độc lập với kiểm thử nội bộ của nhà thầu, không miễn theo quy mô dưới 20 tỷ."
      },
      memoryTip: "Kiểm thử PM nội bộ (Đ10 TT 41): Độc lập pháp lý & tài chính + Kiểm thử từng phần vẫn PHẢI kiểm thử tổng thể!"
    },
    {
      id: "V2A-047",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các nội dung chuyên môn về kiểm thử phần mềm nội bộ tại Phụ lục III Thông tư số 41/2026/TT-BKHCN:\n(I) Quy trình kiểm thử phần mềm nội bộ được triển khai bài bản qua 06 bước cơ bản và Kế hoạch kiểm thử phải được lập độc lập với quá trình phát triển phần mềm của nhà thầu.\n(II) Kiểm thử chấp nhận người dùng (UAT) tập trung đánh giá các yêu cầu chức năng nghiệp vụ, còn kiểm thử chấp nhận vận hành (OAT) đánh giá yêu cầu phi chức năng như hiệu năng, an ninh mạng, tài liệu vận hành và khả năng kết nối đa nền tảng.\n(III) Kiểm thử tĩnh bao gồm rà soát, đối chiếu tài liệu và mã nguồn với quy định văn bản quy phạm pháp luật, tiêu chuẩn và quy chuẩn kỹ thuật áp dụng.\n(IV) Báo cáo kết quả kiểm thử chỉ mang tính chất tham khảo nội bộ, không phải là căn cứ để tổ chức vận hành thử hay yêu cầu nhà thầu chỉnh sửa, hoàn thiện.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (III).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 1,
      citation: "Khoản 3 Điều 10 và Phụ lục III Thông tư số 41/2026/TT-BKHCN",
      explanation: "(I), (II), (III) đều đúng theo Phụ lục III TT 41/2026 (quy trình 06 bước, kế hoạch lập độc lập, phân tách UAT chức năng và OAT phi chức năng, kiểm thử tĩnh đối chiếu VBQPPL/TC/QC). (IV) sai vì Khoản 3 Điều 10 quy định rõ Báo cáo kết quả kiểm thử là căn cứ pháp lý trực tiếp để tổ chức vận hành thử hoặc để chủ đầu tư yêu cầu nhà thầu chỉnh sửa, bổ sung, hoàn thiện.",
      distractorMap: {
        0: "Sai vì bỏ sót phân biệt kỹ thuật trọng tâm giữa UAT và OAT tại (II).",
        2: "Sai vì đưa nhầm nhận định sai (IV) trái với Khoản 3 Điều 10 và thiếu nội dung đúng tại (I).",
        3: "Sai vì Khoản 3 Điều 10 xác định rõ Báo cáo kết quả kiểm thử là căn cứ tổ chức vận hành thử hoặc yêu cầu khắc phục, nên (IV) sai."
      },
      memoryTip: "Phụ lục III TT 41: 6 bước + KH độc lập + UAT (chức năng) vs OAT (phi chức năng) + Kiểm thử tĩnh + BC KQ là căn cứ vận hành thử."
    },
    {
      id: "V2A-048",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Trong quá trình triển khai Dự án đầu tư xây dựng Hệ thống quản lý nhiệm vụ KH&CN thiết kế 02 bước có hạng mục phần mềm nội bộ tại Sở KH&CN tỉnh Khánh Hòa, nhà thầu phát sinh nhu cầu điều chỉnh một số khối lượng nghiệp vụ so với thiết kế chi tiết đã bàn giao cho chủ đầu tư; đồng thời đơn vị giám sát phát hiện một máy chủ lắp đặt không đạt thông số kỹ thuật theo hợp đồng. Căn cứ Điều 7 và Điều 9 Thông tư số 41/2026/TT-BKHCN, cách xử lý nào sau đây là ĐÚNG?",
      options: [
        "Với thay đổi khối lượng hạng mục phần mềm nội bộ, nhà thầu triển khai phải điều chỉnh, bổ sung thiết kế chi tiết gửi chủ đầu tư và đơn vị giám sát làm cơ sở tiếp tục triển khai, nghiệm thu; với máy chủ không đạt thông số, đơn vị giám sát báo cáo chủ đầu tư yêu cầu nhà thầu đưa thiết bị ra khỏi khu vực triển khai.",
        "Nhà thầu được tự ý lập trình thay đổi theo yêu cầu miệng của phòng chuyên môn rồi gộp nghiệm thu cuối kỳ; với máy chủ không đạt thông số, đơn vị giám sát trực tiếp ra quyết định giảm giá 10% hợp đồng mà không cần báo cáo chủ đầu tư.",
        "Mọi thay đổi khối lượng phần mềm nội bộ đều phải dừng toàn bộ dự án để trình UBND tỉnh phê duyệt lại chủ trương đầu tư; còn máy chủ sai thông số vẫn cho lắp đặt vận hành tạm trong 06 tháng chờ thay thế.",
        "Đơn vị giám sát tự sửa trực tiếp hồ sơ thiết kế chi tiết thay cho nhà thầu lập trình; còn máy chủ không đạt thông số chỉ cần ghi chú vào nhật ký triển khai mà không cần lập biên bản hay yêu cầu di dời."
      ],
      answer: 0,
      citation: "Điểm b Khoản 6 Điều 7 và Điểm d Khoản 4 Điều 9 Thông tư số 41/2026/TT-BKHCN",
      explanation: "Điểm b Khoản 6 Điều 7 TT 41/2026 quy định đối với dự án thiết kế 02 bước có hạng mục phần mềm nội bộ, khi đề xuất thay đổi khối lượng so với TKCT đã lập và bàn giao, nhà thầu triển khai phải điều chỉnh, bổ sung TKCT gửi chủ đầu tư, đơn vị giám sát làm cơ sở triển khai và nghiệm thu, thanh quyết toán. Điểm d Khoản 4 Điều 9 quy định thiết bị không phù hợp hợp đồng/TKCT thì đơn vị giám sát báo cáo chủ đầu tư yêu cầu nhà thầu đưa ra khỏi khu vực triển khai.",
      distractorMap: {
        1: "Sai vì không được thay đổi bằng yêu cầu miệng và đơn vị giám sát không có thẩm quyền tự quyết giảm giá hợp đồng thay chủ đầu tư.",
        2: "Sai vì chỉ điều chỉnh dự án theo Chương VI NĐ 224 nếu thay đổi dẫn tới điều chỉnh dự án (điểm d K6 Đ7), và không cho lắp đặt vận hành tạm thiết bị sai hợp đồng.",
        3: "Sai vì trách nhiệm điều chỉnh TKCT thuộc nhà thầu triển khai và thiết bị không phù hợp phải báo chủ đầu tư yêu cầu đưa ra khỏi khu vực triển khai."
      },
      memoryTip: "Đ7 K6b TT 41: Thay đổi PM nội bộ (TK 2 bước) -> nhà thầu bổ sung TKCT gửi CĐT & giám sát. Đ9 K4d: Thiết bị sai -> báo CĐT buộc đưa ra khỏi khu vực."
    },
    {
      id: "V2A-049",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 6 và Điều 8 Thông tư số 41/2026/TT-BKHCN, quy định nào sau đây là ĐÚNG về công tác khảo sát và Nhật ký triển khai dự án chuyển đổi số?",
      options: [
        "Mọi dự án chuyển đổi số đều bắt buộc phải thuê đơn vị khảo sát độc lập dù đã đủ số liệu; Nhật ký triển khai chỉ được lập bằng bản giấy đóng quyển, không chấp nhận bản điện tử.",
        "Chủ đầu tư bắt buộc tự ghi chép Nhật ký triển khai hàng ngày cho tất cả các gói thầu; đối với phần mềm nội bộ luôn bắt buộc lập Nhật ký triển khai bản giấy đóng dấu giáp lai của chủ đầu tư.",
        "Trường hợp đã đầy đủ thông tin, dữ liệu làm cơ sở lập dự án/kế hoạch thuê thì không phải khảo sát; Nhật ký triển khai do nhà thầu lập theo ngày (đóng dấu giáp lai bản giấy hoặc ký số/ký điện tử bản điện tử), riêng hạng mục phần mềm nội bộ do chủ đầu tư quyết định và thống nhất với nhà thầu về sự cần thiết lập nhật ký.",
        "Chỉ được miễn khảo sát đối với dự án mua sắm thiết bị dưới 01 tỷ đồng; trường hợp có nhà thầu phụ thì nhà thầu phụ chịu trách nhiệm lập Nhật ký triển khai cho toàn bộ dự án thay nhà thầu chính."
      ],
      answer: 2,
      citation: "Khoản 1 Điều 6 và Khoản 1, 2 Điều 8 Thông tư số 41/2026/TT-BKHCN",
      explanation: "Khoản 1 Điều 6 TT 41/2026 quy định nếu đã đủ thông tin, dữ liệu, số liệu thì không phải tổ chức khảo sát hoặc khảo sát bổ sung. Điều 8 quy định Nhật ký triển khai do nhà thầu lập theo ngày (đóng quyển đánh số trang đóng dấu giáp lai của nhà thầu hoặc bản điện tử có chữ ký số/chữ ký điện tử), và riêng phần mềm nội bộ do chủ đầu tư quyết định, thống nhất với nhà thầu về sự cần thiết.",
      distractorMap: {
        0: "Sai vì đủ thông tin/dữ liệu thì miễn khảo sát (Đ6 K1) và Khoản 2 Điều 8 chấp nhận đầy đủ Nhật ký triển khai bản điện tử ký số/ký điện tử.",
        1: "Sai vì nhà thầu triển khai (không phải chủ đầu tư) lập Nhật ký, và riêng phần mềm nội bộ cho phép chủ đầu tư và nhà thầu thống nhất sự cần thiết.",
        3: "Sai vì Đ6 K1 không đặt giới hạn 01 tỷ đồng, và khi có nhà thầu phụ thì nhà thầu chính thỏa thuận với nhà thầu phụ cho phần việc của nhà thầu phụ (không phải toàn bộ dự án)."
      },
      memoryTip: "Đ6 TT 41: Đủ số liệu -> miễn khảo sát. Đ8 TT 41: Nhà thầu lập nhật ký (giáp lai/ký số); PM nội bộ -> CĐT & nhà thầu thống nhất."
    },
    {
      id: "V2A-050",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về vận hành thử và bàn giao tài liệu bảo trì phần mềm nội bộ tại Điều 11, Điều 12 và Phụ lục IV Thông tư số 41/2026/TT-BKHCN:\n(I) Chủ đầu tư phải tổ chức vận hành thử tại ít nhất 01 đơn vị thụ hưởng trước khi nghiệm thu sản phẩm dự án đầu tư, mua sắm hoặc trước khi nghiệm thu cung cấp dịch vụ thuê.\n(II) Đối với thiết bị và phần mềm thương mại, quy trình vận hành thử thực hiện theo thứ tự từ vận hành đơn động sang vận hành hệ thống kết hợp dò quét mã độc, lỗ hổng bảo mật.\n(III) Tài liệu bảo trì phần mềm nội bộ khi bàn giao bắt buộc có 04 nội dung chính: hướng dẫn cài đặt và cấu hình môi trường; mô tả cấu trúc CSDL và thủ tục xử lý; danh mục lỗi thường gặp và cách xử lý; quy trình sao lưu và phục hồi dữ liệu cấp ứng dụng.\n(IV) Việc kéo dài thời gian vận hành thử cho phép chủ đầu tư tự do mở rộng phạm vi công việc và thay đổi yêu cầu kỹ thuật ngoài hợp đồng mà không cần làm thủ tục điều chỉnh.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (I), (III) và (IV).",
        "Chỉ (II), (III) và (IV).",
        "Chỉ (I), (II) và (III)."
      ],
      answer: 3,
      citation: "Điều 11; Khoản 3 Điều 12 và Phụ lục IV Thông tư số 41/2026/TT-BKHCN",
      explanation: "(I) đúng theo Khoản 1 và Khoản 2 Điều 11; (II) đúng theo Phụ lục IV (đơn động -> hệ thống + dò quét mã độc/lỗ hổng); (III) đúng nguyên văn 04 nội dung tài liệu bảo trì PM nội bộ tại Khoản 3 Điều 12. (IV) sai vì điểm b Khoản 1 Điều 11 quy định rõ việc kéo dài thời gian vận hành thử KHÔNG được làm thay đổi phạm vi công việc, yêu cầu kỹ thuật hay thiết kế chi tiết trừ trường hợp được điều chỉnh theo quy định.",
      distractorMap: {
        0: "Sai vì bỏ sót 04 nội dung bắt buộc của tài liệu bảo trì phần mềm nội bộ tại Khoản 3 Điều 12 nêu ở (III).",
        1: "Sai vì đưa nhầm nhận định sai (IV) trái với điểm b Khoản 1 Điều 11 và thiếu nội dung đúng tại (II).",
        2: "Sai vì đưa nhầm nhận định sai (IV) và bỏ sót nguyên tắc vận hành thử tại ít nhất 01 đơn vị thụ hưởng tại (I)."
      },
      memoryTip: "Vận hành thử (Đ11 + PL IV): ≥01 đơn vị thụ hưởng + Đơn động -> Hệ thống + Kéo dài không đổi phạm vi. Bảo trì PM nội bộ (Đ12 K3): 4 nội dung bắt buộc."
    },
    {
      id: "V2A-051",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Khoản 1 Điều 14 Thông tư số 41/2026/TT-BKHCN, việc xác định yêu cầu về chất lượng dịch vụ công nghệ số khi thuê dịch vụ được xây dựng dựa trên 06 nhóm tiêu chí cơ bản nào sau đây?",
      options: [
        "Chức năng nghiệp vụ; hiệu năng vận hành; an ninh mạng, an ninh dữ liệu, bảo vệ DLCN; phi chức năng khác; sự hài lòng của người sử dụng; và quản lý dịch vụ.",
        "Chức năng nghiệp vụ; giá thành thiết bị phần cứng; an ninh vật lý máy chủ; khả năng bảo hành mở rộng; chứng chỉ ISO của nhân sự; và thời gian khấu hao tài sản cố định.",
        "Hiệu năng vận hành; năng lực tài chính doanh nghiệp; số lượng chi nhánh toàn quốc; cam kết giảm giá định kỳ; an ninh mạng; và tỷ lệ nội địa hóa thiết bị phần cứng.",
        "Chức năng nghiệp vụ; cấu trúc mã nguồn mở; tiêu chuẩn giao diện đồ họa; quy mô nhân sự lập trình; đánh giá tín nhiệm ngân hàng; và quản lý dịch vụ bảo trì."
      ],
      answer: 0,
      citation: "Khoản 1 Điều 14 Thông tư số 41/2026/TT-BKHCN",
      explanation: "Khoản 1 Điều 14 Thông tư 41/2026/TT-BKHCN quy định chính xác 06 nhóm tiêu chí xác định yêu cầu chất lượng dịch vụ gồm: (a) chức năng nghiệp vụ; (b) hiệu năng vận hành; (c) an ninh mạng, an ninh dữ liệu, bảo vệ dữ liệu cá nhân; (d) phi chức năng khác; (đ) sự hài lòng của người sử dụng; (e) quản lý dịch vụ (chi tiết kèm nhóm xử lý sự cố tại Phụ lục VI).",
      distractorMap: {
        1: "Sai vì trộn lẫn tiêu chí đánh giá hồ sơ dự thầu và mua sắm tài sản cố định thay vì 06 nhóm tiêu chí chất lượng dịch vụ tại Khoản 1 Điều 14.",
        2: "Sai vì đưa các yếu tố đánh giá năng lực nhà thầu (tài chính, số chi nhánh, giảm giá, tỷ lệ nội địa hóa) không thuộc Điều 14.",
        3: "Sai vì thay thế hiệu năng, an ninh mạng, sự hài lòng người dùng bằng mã nguồn mở, quy mô lập trình và tín nhiệm ngân hàng."
      },
      memoryTip: "6 nhóm tiêu chí CLDV (Đ14 K1 TT 41): Chức năng – Hiệu năng – ANM/ANDL/BVDLCN – Phi chức năng – Hài lòng – Quản lý DV."
    },
    {
      id: "V2A-052",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: ["DOC12"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về giám sát chất lượng dịch vụ, chuyển giao dữ liệu và nghiệm thu kết quả cung cấp dịch vụ thuê tại Điều 15 và Điều 16 Thông tư số 41/2026/TT-BKHCN:\n(I) Biên bản nghiệm thu, bàn giao dịch vụ để đưa vào sử dụng lập theo Mẫu số 1 Phụ lục VIII; biên bản nghiệm thu kết quả cung cấp dịch vụ làm cơ sở thanh toán lập theo Mẫu số 5 Phụ lục VIII.\n(II) Căn cứ nghiệm thu kết quả cung cấp dịch vụ gồm báo cáo kết quả của nhà cung cấp (Mẫu 2), báo cáo giám sát CLDV (Mẫu 3) và biên bản bàn giao thông tin, dữ liệu (Mẫu 4 Phụ lục VIII).\n(III) Khi kết thúc thời gian thuê, nhà cung cấp phải chuyển giao toàn bộ thông tin, dữ liệu hình thành và thực hiện phương án xóa toàn bộ dữ liệu liên quan đến bên thuê trên hệ thống của nhà cung cấp.\n(IV) Sau khi kết thúc hợp đồng thuê, nhà cung cấp dịch vụ có quyền giữ lại một bản sao lưu toàn bộ dữ liệu công vụ của cơ quan nhà nước trong 05 năm để huấn luyện mô hình trí tuệ nhân tạo thương mại.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (III).",
        "Chỉ (II), (III) và (IV).",
        "Chỉ (I), (II) và (III).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 2,
      citation: "Điểm c Khoản 1, Điểm a Khoản 4 Điều 15 và Điều 16 Thông tư số 41/2026/TT-BKHCN",
      explanation: "(I) đúng theo điểm c K1 Đ15 và K1 Đ16; (II) đúng theo K2 Đ16 (Mẫu 2, 3, 4 PL VIII); (III) đúng theo điểm a K4 Đ15 (chuyển giao toàn bộ và xóa toàn bộ dữ liệu trên hệ thống nhà cung cấp). (IV) sai nghiêm trọng vì nhà cung cấp phải xóa toàn bộ dữ liệu sau chuyển giao và không được chiếm giữ để khai thác thương mại.",
      distractorMap: {
        0: "Sai vì thiếu bộ 03 tài liệu căn cứ nghiệm thu thanh toán (Mẫu 2, 3, 4 Phụ lục VIII) được quy định rõ tại Khoản 2 Điều 16 nêu ở (II).",
        1: "Sai vì đưa nhầm nhận định sai (IV) về việc giữ lại dữ liệu huấn luyện AI thương mại và thiếu (I).",
        3: "Sai vì nhận định (IV) trái hoàn toàn nghĩa vụ xóa toàn bộ dữ liệu trên hệ thống nhà cung cấp tại điểm a Khoản 4 Điều 15."
      },
      memoryTip: "Kết thúc thuê DV (Đ15–16 TT 41): Bàn giao toàn bộ DL (Mẫu 4 PL VIII) + XÓA sạch DL trên hệ thống NCC + Nghiệm thu thanh toán (Mẫu 5)."
    },
    {
      id: "V2A-053",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "Khi Thông tư số 41/2026/TT-BKHCN có hiệu lực từ ngày 01/7/2026 và thay thế Thông tư số 16/2024/TT-BTTTT, quy định chuyển tiếp tại Điều 20 xử lý sự khác biệt giữa hai nhóm dự án đang thực hiện dở dang trước 01/7/2026 (nhóm theo NĐ 45/2026 và nhóm theo TT 16/2024) như thế nào?",
      options: [
        "Cả hai nhóm dự án đang thực hiện theo NĐ 45/2026 và theo TT 16/2024 đều bắt buộc hủy bỏ kết quả kiểm thử cũ để lập lại hồ sơ chất lượng theo Thông tư 41/2026.",
        "Dự án đang thực hiện theo NĐ 45/2026 thì các bước tiếp theo áp dụng TT 41/2026 (trừ trường hợp thuộc K4); còn dự án đang thực hiện theo TT 16/2024 được tiếp tục áp dụng TT 16/2024 trừ khi cấp có thẩm quyền quyết định chọn áp dụng TT 41/2026.",
        "Dự án đang thực hiện theo NĐ 45/2026 tiếp tục áp dụng TT 16/2024 đến hết năm 2028; còn dự án đang thực hiện theo TT 16/2024 bắt buộc chuyển sang TT 41/2026 ngay trong 30 ngày.",
        "Cả Thông tư 16/2024/TT-BTTTT và Thông tư 41/2026/TT-BKHCN đều cùng có hiệu lực song song đến 31/12/2027 để nhà thầu tự chọn áp dụng từng điều khoản có lợi."
      ],
      answer: 1,
      citation: "Khoản 2, Khoản 3 và Khoản 4 Điều 20 Thông tư số 41/2026/TT-BKHCN",
      explanation: "Điều 20 TT 41/2026 quy định tinh tế hai nhánh chuyển tiếp: Khoản 3 quy định dự án, nhiệm vụ đang thực hiện theo NĐ 45/2026 thì các bước tiếp theo thực hiện theo TT 41/2026 (trừ trường hợp K4); Khoản 4 quy định dự án, nhiệm vụ đang thực hiện theo TT 16/2024 được tiếp tục áp dụng TT 16/2024 trừ khi cấp có thẩm quyền quyết định đầu tư/mua sắm/thuê dịch vụ lựa chọn áp dụng TT 41/2026.",
      distractorMap: {
        0: "Sai vì Thông tư 41/2026 không buộc hủy bỏ kết quả kiểm thử hay hồ sơ đã triển khai hợp lệ trước ngày 01/7/2026.",
        2: "Sai vì đảo ngược hoàn toàn quy định giữa Khoản 3 (dự án theo NĐ 45/2026) và Khoản 4 (dự án theo TT 16/2024).",
        3: "Sai vì TT 16/2024 hết hiệu lực từ 01/7/2026 (chỉ áp dụng chuyển tiếp theo K4 Đ20) và thẩm quyền lựa chọn thuộc cấp quyết định đầu tư, không thuộc nhà thầu."
      },
      memoryTip: "Chuyển tiếp Đ20 TT 41: Đang làm theo NĐ 45/2026 -> bước tiếp theo dùng TT 41; Đang làm theo TT 16/2024 -> dùng tiếp TT 16 (trừ khi cấp QĐ chọn TT 41)."
    },
    {
      id: "V2A-054",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Chương V (Điều 17, Điều 18) và Chương VI (Điều 19) Thông tư số 41/2026/TT-BKHCN, khẳng định nào sau đây KHÔNG đúng về triển khai dự án theo hình thức đặt hàng và cung cấp thông tin hoàn thành dự án?",
      options: [
        "Trong trường hợp đặt hàng lập dự án và triển khai theo Khoản 8 Điều 39 NĐ 224/2026, phương án đặt hàng được lập trên cơ sở Quyết định phê duyệt chủ trương đầu tư (hoặc chủ trương và dự kiến kinh phí đối với chi thường xuyên).",
        "Dự án triển khai theo hình thức đặt hàng vẫn phải tuân thủ công tác khảo sát, triển khai, giám sát, kiểm thử, vận hành thử, nghiệm thu, bàn giao và hồ sơ hoàn thành tại Chương III Thông tư 41/2026.",
        "Việc cung cấp thông tin, tài liệu hoàn thành dự án đầu tư, mua sắm, kế hoạch thuê dịch vụ có thể thực hiện trực tuyến qua hệ thống do Bộ Khoa học và Công nghệ quản lý thống nhất hoặc trực tiếp bằng văn bản, phương tiện điện tử khác.",
        "Dự án chuyển đổi số triển khai theo hình thức đặt hàng sau phát triển thử nghiệm được miễn hoàn toàn quy định lập tổng mức đầu tư theo Thông tư 39/2026 và miễn vận hành thử, giám sát chất lượng dịch vụ."
      ],
      answer: 3,
      citation: "Điều 17, Điều 18 và Điều 19 Thông tư số 41/2026/TT-BKHCN",
      explanation: "Điều 17 và Điều 18 TT 41/2026 quy định rõ dự án, nhiệm vụ triển khai theo hình thức đặt hàng (cả sau phát triển thử nghiệm tại K8 Đ39 và theo điểm a K7 Đ40 NĐ 224/2026) vẫn phải lập TMĐT/chi phí theo Thông tư của Bộ trưởng Bộ KH&CN (TT 39/2026) và tuân thủ đầy đủ Chương III (kiểm thử, vận hành thử, nghiệm thu) và Chương IV (yêu cầu, giám sát CLDV).",
      distractorMap: {
        0: "Sai vì đây là căn cứ lập phương án đặt hàng hoàn toàn chính xác tại điểm a Khoản 1 Điều 17 TT 41/2026.",
        1: "Sai vì điểm c Khoản 1 Điều 17 và Khoản 3 Điều 18 bắt buộc tuân thủ quy trình chất lượng tại Chương III đối với dự án đặt hàng.",
        2: "Sai vì đây là phương thức cung cấp thông tin hoàn thành chính xác tại Khoản 2 Điều 19 TT 41/2026."
      },
      memoryTip: "Dự án đặt hàng (Đ17–18 TT 41): KHÔNG được miễn TT 39 (chi phí) và KHÔNG được miễn kiểm thử, vận hành thử, giám sát chất lượng!"
    },
    {
      id: "V2A-055",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một doanh nghiệp công nghệ số hoàn thành phát triển thử nghiệm giải pháp AI hỗ trợ cảnh báo thiên tai cho tỉnh Khánh Hòa và được cấp Quyết định công nhận kết quả thử nghiệm đạt yêu cầu. Báo cáo kiểm toán độc lập xác nhận: chi phí nhân công trực tiếp là 20 tỷ đồng, chi phí phần cứng và hạ tầng đám mây là 15 tỷ đồng, thuế phí liên quan là 02 tỷ đồng, và doanh nghiệp kê khai chi phí chung là 15 tỷ đồng (75% nhân công trực tiếp). Với tỷ lệ hỗ trợ được duyệt T = 30%, phương án xác định chi phí hợp lệ và mức tiền hỗ trợ (HT) theo Điều 3 và Điều 5 Thông tư số 41/2026/TT-BKHCN nào sau đây ĐÚNG?",
      options: [
        "Chấp nhận toàn bộ tổng chi phí 52 tỷ đồng vì đã có kiểm toán độc lập; tính HT = 30% × 52 tỷ = 15,6 tỷ đồng và chi trả đủ 15,6 tỷ đồng.",
        "Chỉ chấp nhận chi phí chung tối đa 50% nhân công trực tiếp (10 tỷ đồng), tổng chi phí hợp lệ 47 tỷ đồng; tính HT = 30% × 47 tỷ = 14,1 tỷ đồng.",
        "Khống chế chi phí chung không vượt quá 65% nhân công trực tiếp (tối đa 13 tỷ đồng), đưa tổng chi phí hợp lệ về 50 tỷ đồng; tính HT = 30% × 50 tỷ = 15 tỷ đồng (đúng bằng mức trần tối đa 15 tỷ đồng).",
        "Loại trừ toàn bộ chi phí chung và thuế phí khỏi chi phí thử nghiệm, chỉ tính trên nhân công và hạ tầng là 35 tỷ đồng; tính HT = 30% × 35 tỷ = 10,5 tỷ đồng."
      ],
      answer: 2,
      citation: "Khoản 3 Điều 3 và Khoản 3, 4 Điều 5 Thông tư số 41/2026/TT-BKHCN",
      explanation: "Theo điểm c Khoản 3 Điều 3 TT 41/2026, chi phí chung thử nghiệm không được vượt quá 65% chi phí nhân công trực tiếp (65% × 20 tỷ = 13 tỷ đồng, không chấp nhận 15 tỷ đồng = 75%). Tổng chi phí thử nghiệm hợp lệ Gkt = 20 + 15 + 13 + 2 = 50 tỷ đồng. Áp dụng Điều 5: HT = 30% × 50 tỷ = 15 tỷ đồng, đồng thời Khoản 4 Điều 5 quy định trần tối đa của HT là 15 tỷ đồng.",
      distractorMap: {
        0: "Sai hai lỗi chí mạng: chi phí chung vượt trần 65% nhân công trực tiếp (75% > 65%) và số tiền hỗ trợ vượt trần tuyệt đối 15 tỷ đồng (15,6 tỷ > 15 tỷ).",
        1: "Sai tỷ lệ trần chi phí chung (TT 41 quy định tối đa 65%, không phải 50%; 50% là tỷ lệ CQL tư vấn ở TT 39).",
        3: "Sai vì điểm c và điểm d Khoản 3 Điều 3 cho phép tính cả chi phí chung (≤ 65% nhân công trực tiếp) và thuế, phí liên quan trực tiếp."
      },
      memoryTip: "Kiểm tra 2 trần liên hoàn TT 41: (1) Chi phí chung ≤ 65% nhân công trực tiếp; (2) HT = T × Gkt ≤ 15 tỷ đồng!"
    },
    {
      id: "V2A-056",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: ["DOC09", "DOC12", "DOC18"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "phu-dinh",
      question: "Trong quá trình giám sát công tác triển khai dự án đầu tư hệ thống chuyển đổi số có hạng mục phần mềm nội bộ theo Điều 9 Thông tư số 41/2026/TT-BKHCN, hoạt động nào sau đây KHÔNG thuộc phạm vi trách nhiệm của đơn vị giám sát công tác triển khai hoặc đơn vị giám sát tác giả?",
      options: [
        "Đơn vị giám sát công tác triển khai tự ký phụ lục hợp đồng thay đổi giá trị thanh toán dự án và tự phê duyệt điều chỉnh thiết kế chi tiết mà không cần báo cáo chủ đầu tư.",
        "Đơn vị giám sát kiểm tra năng lực nhân sự nhà thầu tại hiện trường, đối chiếu căn cứ bản quyền phần mềm thương mại và lập biên bản kiểm tra theo Mẫu số 5 Phụ lục II.",
        "Khi phát hiện hư hại hiện trường hoặc yếu tố mới bất hợp lý ảnh hưởng chất lượng đầu tư, đơn vị giám sát báo cáo chủ đầu tư yêu cầu nhà thầu lập biên bản hiện trường theo Mẫu số 4 Phụ lục II.",
        "Tổ chức thiết kế chi tiết thực hiện giám sát tác giả có trách nhiệm giải thích hồ sơ thiết kế, tham gia nghiệm thu và gửi văn bản kịp thời cho chủ đầu tư nếu phát hiện sản phẩm không đủ điều kiện nghiệm thu."
      ],
      answer: 0,
      citation: "Khoản 3, 4, 5, 8 và Khoản 11 Điều 9 Thông tư số 41/2026/TT-BKHCN",
      explanation: "Theo Điều 9 TT 41/2026, đơn vị giám sát công tác triển khai có quyền kiểm tra, đề nghị, báo cáo chủ đầu tư xem xét quyết định (phạt tiến độ, điều chỉnh thiết kế, lập biên bản hiện trường, đưa thiết bị sai ra ngoài...), nhưng KHÔNG có quyền thay chủ đầu tư ký phụ lục hợp đồng đổi giá hay tự phê duyệt điều chỉnh thiết kế chi tiết.",
      distractorMap: {
        1: "Sai vì kiểm tra nhân lực tại hiện trường, bản quyền phần mềm thương mại và lập biên bản Mẫu 5 Phụ lục II là nhiệm vụ đúng tại Khoản 3, 4 Điều 9.",
        2: "Sai vì báo cáo chủ đầu tư yêu cầu lập biên bản hiện trường Mẫu 4 Phụ lục II khi có hư hại hoặc yếu tố mới là đúng theo điểm b Khoản 5 và Khoản 8 Điều 9.",
        3: "Sai vì giải thích thiết kế, tham gia nghiệm thu và có ý kiến văn bản khi không đủ điều kiện nghiệm thu là trách nhiệm đúng của giám sát tác giả tại Khoản 11 Điều 9."
      },
      memoryTip: "Giám sát triển khai (Đ9 TT 41): Kiểm tra, báo cáo, kiến nghị chủ đầu tư quyết định — KHÔNG được lấn quyền ký phụ lục/duyệt thiết kế thay CĐT!"
    },
    {
      id: "V2A-057",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: ["DOC13"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 3 Luật Dữ liệu số 60/2024/QH15, bản chất pháp lý của quyền đối với dữ liệu thuộc về 'Chủ sở hữu dữ liệu' và sự khác biệt giữa 'Chủ quản dữ liệu' với 'Chủ thể dữ liệu' được quy định như thế nào?",
      options: [
        "Quyền của chủ sở hữu dữ liệu là quyền hành chính công đặc biệt không thể giao dịch dân sự; chủ quản dữ liệu luôn đồng nhất với cá nhân có dữ liệu được phản ánh.",
        "Chủ thể dữ liệu là cơ quan nhà nước lập cơ sở dữ liệu; chủ sở hữu dữ liệu chỉ có quyền khai thác miễn phí mà không có quyền định đoạt tài sản đối với dữ liệu.",
        "Chủ quản dữ liệu là doanh nghiệp trung gian lưu trữ đám mây; chủ thể dữ liệu là tổ chức mua lại tập dữ liệu trên sàn dữ liệu có xác nhận của Bộ Công an.",
        "Quyền của chủ sở hữu dữ liệu là quyền tài sản theo quy định của pháp luật về dân sự; chủ thể dữ liệu là cơ quan, tổ chức, cá nhân được dữ liệu phản ánh; chủ quản dữ liệu là cơ quan, tổ chức, cá nhân thực hiện việc xây dựng, quản lý, bảo vệ và khai thác dữ liệu theo quy định."
      ],
      answer: 3,
      citation: "Điều 3 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Điều 3 Luật Dữ liệu số 60/2024/QH15 xác định rõ: quyền của chủ sở hữu dữ liệu đối với dữ liệu là quyền tài sản theo quy định của pháp luật về dân sự; chủ thể dữ liệu là cơ quan, tổ chức, cá nhân được dữ liệu phản ánh; chủ quản dữ liệu là cơ quan, tổ chức, cá nhân thực hiện xây dựng, quản lý, bảo vệ và khai thác dữ liệu.",
      distractorMap: {
        0: "Sai vì quyền của chủ sở hữu dữ liệu được luật hóa là quyền tài sản dân sự (có thể giao dịch hợp pháp), và chủ thể dữ liệu mới là đối tượng được dữ liệu phản ánh.",
        1: "Sai vì đánh tráo định nghĩa chủ thể dữ liệu sang cơ quan lập CSDL và phủ nhận tính chất quyền tài sản của chủ sở hữu dữ liệu.",
        2: "Sai vì đánh tráo chủ quản dữ liệu thành đơn vị thuê lưu trữ đám mây và biến người mua dữ liệu thành chủ thể dữ liệu."
      },
      memoryTip: "Điều 3 Luật 60/2024: Chủ sở hữu = Quyền tài sản dân sự | Chủ thể = Người/tổ chức được DL phản ánh | Chủ quản = Bên quản lý, vận hành DL."
    },
    {
      id: "V2A-058",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: ["DOC13", "DOC18"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về phạm vi áp dụng pháp luật, yêu cầu cung cấp dữ liệu từ nước ngoài và phân công quản lý nhà nước tại Điều 4, Điều 7 và Điều 8 Luật Dữ liệu số 60/2024/QH15:\n(I) Trường hợp luật khác ban hành sau ngày Luật Dữ liệu có hiệu lực cần quy định đặc thù khác với Luật Dữ liệu thì phải xác định cụ thể nội dung thực hiện hoặc không thực hiện theo Luật Dữ liệu và nội dung thực hiện theo luật khác đó.\n(II) Khi cơ quan tư pháp hoặc cơ quan thực thi pháp luật nước ngoài yêu cầu cung cấp dữ liệu lưu trữ tại Việt Nam thì tổ chức, cá nhân không được tự ý chuyển ngay mà do cơ quan có thẩm quyền của Việt Nam xem xét, quyết định theo pháp luật và điều ước quốc tế.\n(III) Bộ Công an là cơ quan đầu mối chịu trách nhiệm trước Chính phủ thực hiện quản lý nhà nước về dữ liệu; Bộ Quốc phòng quản lý trong phạm vi quốc phòng; Bộ trưởng Bộ Quốc phòng quản lý về dữ liệu cơ yếu.\n(IV) Bộ Khoa học và Công nghệ là cơ quan đầu mối thống nhất quản lý nhà nước về dữ liệu và trực tiếp quản lý toàn bộ Cơ sở dữ liệu tổng hợp quốc gia.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (III).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 1,
      citation: "Điều 4; Khoản 3 Điều 7 và Khoản 2 Điều 8 Luật Dữ liệu số 60/2024/QH15",
      explanation: "(I) đúng theo Điều 4 (nguyên tắc áp dụng luật sau); (II) đúng theo Khoản 3 Điều 7 (yêu cầu từ cơ quan tư pháp/thực thi pháp luật nước ngoài do cơ quan có thẩm quyền VN quyết định); (III) đúng theo Khoản 2 Điều 8 (BCA đầu mối QLNN về dữ liệu, BQP quản lý phạm vi quốc phòng, Bộ trưởng BQP quản lý dữ liệu cơ yếu). (IV) sai vì Bộ Công an (không phải Bộ KH&CN) là đầu mối QLNN về dữ liệu và quản lý TTDLQG/CSDL tổng hợp QG.",
      distractorMap: {
        0: "Sai vì bỏ sót cơ chế bảo vệ chủ quyền dữ liệu trước yêu cầu của cơ quan tư pháp nước ngoài tại Khoản 3 Điều 7 nêu ở (II).",
        2: "Sai vì đưa nhầm nhận định sai (IV) gắn sai đầu mối QLNN dữ liệu cho Bộ KH&CN và bỏ sót (I).",
        3: "Sai vì Bộ KH&CN đầu mối CĐS (Luật 148), còn Bộ Công an đầu mối về dữ liệu (Luật 60) và an ninh mạng (Luật 116)."
      },
      memoryTip: "Luật 60/2024: Đ4 luật sau phải nêu rõ điều loại trừ | Đ7 K3 CQ tư pháp nước ngoài đòi DL -> CQ thẩm quyền VN QĐ | Đ8 BCA đầu mối DL, BT BQP quản lý DL cơ yếu."
    },
    {
      id: "V2A-059",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: ["DOC15"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 11, Điều 12 và Điều 13 Luật Dữ liệu số 60/2024/QH15 về tạo lập, chất lượng và phân loại dữ liệu, nhận định nào sau đây KHÔNG đúng?",
      options: [
        "Tổ chức, cá nhân ngoài cơ quan nhà nước được quyền tự chọn có thực hiện phân loại dữ liệu cốt lõi, dữ liệu quan trọng hay không mà không bị ràng buộc nghĩa vụ pháp lý bắt buộc.",
        "Dữ liệu gốc có giá trị pháp lý như bản chính; cơ quan nhà nước không được thu thập lại dữ liệu đã có trong cơ sở dữ liệu quốc gia hoặc cơ sở dữ liệu chuyên ngành đã kết nối.",
        "Bản số hóa dữ liệu phải bảo đảm khả năng truy nguyên nguồn gốc với tài liệu gốc và đáp ứng 06 thuộc tính về chất lượng dữ liệu theo Điều 12.",
        "Cơ quan nhà nước thực hiện phân loại dữ liệu đồng thời theo hai trục: tính chất chia sẻ (dùng chung, dùng riêng, dữ liệu mở) và tính chất quan trọng (cốt lõi, quan trọng, dữ liệu khác)."
      ],
      answer: 0,
      citation: "Khoản 1, Điểm b, đ Khoản 2 Điều 11; Điều 12 và Điều 13 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Điều 13 Luật Dữ liệu 60/2024/QH15 quy định cơ quan nhà nước phân loại dữ liệu theo cả tính chất chia sẻ và tính chất quan trọng; còn tổ chức, cá nhân NGOÀI cơ quan nhà nước vẫn BẮT BUỘC phải phân loại dữ liệu thành dữ liệu cốt lõi, dữ liệu quan trọng và dữ liệu khác để áp dụng biện pháp bảo vệ tương ứng (vi phạm bị phạt tại Điều 9 NĐ 363/2026).",
      distractorMap: {
        1: "Sai vì Khoản 1 và điểm b Khoản 2 Điều 11 khẳng định dữ liệu gốc có giá trị như bản chính và cấm thu thập lại dữ liệu đã có sẵn.",
        2: "Sai vì điểm đ Khoản 2 Điều 11 quy định truy nguyên bản số hóa và Điều 12 quy định đủ 06 thuộc tính chất lượng dữ liệu.",
        3: "Sai vì đây là cơ chế phân loại 02 trục hoàn toàn chính xác đối với cơ quan nhà nước tại Điều 13 Luật Dữ liệu 60/2024."
      },
      memoryTip: "Phân loại dữ liệu (Đ13 Luật 60): CQNN phân 2 trục (chia sẻ + quan trọng); Ngoài CQNN VẪN BẮT BUỘC phân cốt lõi / quan trọng / khác!"
    },
    {
      id: "V2A-060",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: ["DOC08", "DOC15"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "Khi Luật Dữ liệu số 60/2024/QH15 có hiệu lực từ ngày 01/7/2025, đạo luật này đã thực hiện thay đổi mang tính hệ thống nào đối với Luật Giao dịch điện tử số 20/2023/QH15 và xác lập quy tắc lưu trữ cơ sở dữ liệu quốc gia tại Điều 14 như thế nào?",
      options: [
        "Bãi bỏ toàn bộ Chương V Luật Giao dịch điện tử 20/2023/QH15; cho phép mọi cơ sở dữ liệu quốc gia được tự chọn lưu trữ tại trung tâm dữ liệu thương mại ở nước ngoài nếu đạt chuẩn bảo mật quốc tế.",
        "Giữ nguyên toàn bộ Điều 41 Luật Giao dịch điện tử 20/2023/QH15; chỉ khuyến khích các cơ sở dữ liệu quốc gia lưu bản sao dự phòng tại Trung tâm Dữ liệu quốc gia khi có nhu cầu.",
        "Bãi bỏ Khoản 8 Điều 3 và Điều 41 Luật Giao dịch điện tử số 20/2023/QH15; đồng thời quy định cơ sở dữ liệu quốc gia bắt buộc lưu trữ tại Trung tâm Dữ liệu quốc gia, còn dữ liệu dùng riêng và dữ liệu QP-AN-ĐN-cơ yếu chỉ lưu tại đây khi chủ sở hữu đồng ý.",
        "Bãi bỏ Khoản 5 Điều 42 Luật Giao dịch điện tử số 20/2023/QH15; bắt buộc toàn bộ dữ liệu dùng riêng của doanh nghiệp tư nhân và dữ liệu cơ yếu phải chuyển tập trung về Trung tâm Dữ liệu quốc gia trước 01/7/2026."
      ],
      answer: 2,
      citation: "Khoản 3, Khoản 4 Điều 14 và Khoản 2 Điều 44 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Khoản 2 Điều 44 Luật Dữ liệu 60/2024/QH15 bãi bỏ Khoản 8 Điều 3 và Điều 41 Luật Giao dịch điện tử 20/2023/QH15 (phân biệt với Khoản 5 Điều 42 bị bãi bỏ bởi Luật CĐS 148/2025!). Khoản 3 Điều 14 quy định CSDLQG bắt buộc lưu trữ tại TTDLQG; Khoản 4 Điều 14 quy định dữ liệu dùng riêng và dữ liệu quốc phòng, an ninh, đối ngoại, cơ yếu chỉ lưu trữ tại TTDLQG khi được sự đồng ý của chủ sở hữu dữ liệu.",
      distractorMap: {
        0: "Sai vì không bãi bỏ toàn bộ Chương V Luật GDĐT và tuyệt đối không cho CSDLQG lưu tại trung tâm dữ liệu thương mại ở nước ngoài.",
        1: "Sai vì Điều 41 Luật GDĐT 2023 đã bị bãi bỏ tại Khoản 2 Điều 44 Luật 60/2024 và việc lưu CSDLQG tại TTDLQG là bắt buộc (không phải khuyến khích).",
        3: "Sai vì Khoản 5 Điều 42 Luật GDĐT bị bãi bỏ bởi Luật CĐS 148/2025 (không phải Luật Dữ liệu), và dữ liệu dùng riêng/cơ yếu cần chủ sở hữu đồng ý mới lưu tại TTDLQG."
      },
      memoryTip: "Soi kỹ 2 điều bãi bỏ Luật GDĐT 20/2023: Luật Dữ liệu 60/2024 bỏ K8 Đ3 & Đ41 | Luật CĐS 148/2025 bỏ K5 Đ42!"
    },
    {
      id: "V2A-061",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: ["DOC13"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Khoản 3 Điều 17, Khoản 2 Điều 18 và Khoản 4 Điều 22 Luật Dữ liệu số 60/2024/QH15, cơ chế pháp lý nào sau đây là ĐÚNG về thẩm quyền quyết định chia sẻ dữ liệu dùng riêng cấp bách và các trường hợp bắt buộc cung cấp hoặc giải mã dữ liệu không cần sự đồng ý của chủ thể/chủ sở hữu?",
      options: [
        "Bộ trưởng Bộ Công an quyết định chia sẻ dữ liệu dùng riêng cấp bách trong cơ quan nhà nước; có 03 trường hợp bắt buộc cung cấp, giải mã dữ liệu không cần đồng ý là thiên tai, dịch bệnh và khi có tranh chấp kinh tế lớn.",
        "Chủ tịch UBND cấp tỉnh quyết định chia sẻ dữ liệu dùng riêng cấp bách trên toàn quốc; việc giải mã bắt buộc dữ liệu chỉ áp dụng khi đã ban bố tình trạng khẩn cấp quốc gia.",
        "Mọi trường hợp cung cấp hoặc giải mã dữ liệu cho cơ quan nhà nước đều bắt buộc phải có văn bản đồng ý trước của chủ thể dữ liệu và chủ sở hữu dữ liệu, không có bất kỳ ngoại lệ nào.",
        "Thủ tướng Chính phủ quyết định việc chia sẻ dữ liệu dùng riêng giữa các cơ quan nhà nước trong trường hợp cấp bách; có đúng 04 trường hợp bắt buộc cung cấp hoặc giải mã dữ liệu không cần đồng ý gồm: tình trạng khẩn cấp; khi có nguy cơ đe dọa ANQG nhưng chưa đến mức ban bố tình trạng khẩn cấp; thảm họa; và phòng, chống bạo loạn, khủng bố."
      ],
      answer: 3,
      citation: "Khoản 3 Điều 17; Khoản 2 Điều 18 và Khoản 4 Điều 22 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Khoản 3 Điều 17 giao Thủ tướng Chính phủ quyết định chia sẻ dữ liệu dùng riêng trong trường hợp cấp bách. Khoản 2 Điều 18 (cung cấp dữ liệu bắt buộc) và Khoản 4 Điều 22 (giải mã dữ liệu không cần đồng ý) quy định cùng một danh mục 04 trường hợp đặc biệt: (1) tình trạng khẩn cấp; (2) nguy cơ đe dọa ANQG nhưng chưa đến mức ban bố tình trạng khẩn cấp; (3) thảm họa; (4) phòng, chống bạo loạn, khủng bố.",
      distractorMap: {
        0: "Sai thẩm quyền (Thủ tướng Chính phủ, không phải Bộ trưởng BCA quyết định chia sẻ dữ liệu dùng riêng cấp bách tại K3 Đ17) và sai 04 trường hợp luật định.",
        1: "Sai thẩm quyền (UBND tỉnh không quyết định toàn quốc) và bỏ sót 03 trường hợp còn lại (nguy cơ ANQG chưa ban bố TTKC, thảm họa, bạo loạn/khủng bố).",
        2: "Sai vì Khoản 2 Điều 18 và Khoản 4 Điều 22 thiết lập rõ 04 trường hợp ngoại lệ bắt buộc vì lợi ích tối thượng của quốc gia và tính mạng nhân dân."
      },
      memoryTip: "4 trường hợp 'cưỡng chế' cung cấp/giải mã không cần đồng ý (Đ18 K2 & Đ22 K4 Luật 60): Khẩn cấp – Nguy cơ ANQG chưa TTKC – Thảm họa – Bạo loạn/Khủng bố."
    },
    {
      id: "V2A-062",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "to-hop",
      question: "Xét các quy định về xác nhận – xác thực dữ liệu, mã hóa và chuyển dữ liệu xuyên biên giới tại Điều 20, Điều 22 và Điều 23 Luật Dữ liệu số 60/2024/QH15:\n(I) Xác nhận dữ liệu là hoạt động kiểm tra, khẳng định sự tồn tại, thời gian và nơi lưu trữ của dữ liệu; còn xác thực dữ liệu tạo ra kết quả có giá trị pháp lý tương đương dữ liệu gốc.\n(II) Việc mã hóa dữ liệu thuộc phạm vi bí mật nhà nước bắt buộc phải sử dụng mật mã cơ yếu theo quy định của pháp luật về cơ yếu.\n(III) Chuyển, xử lý dữ liệu cốt lõi, dữ liệu quan trọng xuyên biên giới gồm 03 hình thức: chuyển dữ liệu lưu trữ tại Việt Nam ra nước ngoài; xử lý dữ liệu từ Việt Nam bằng hệ thống đặt ngoài Việt Nam; và truyền đưa/cung cấp dữ liệu cốt lõi, quan trọng cho tổ chức, cá nhân nước ngoài theo quy định.\n(IV) Mọi hoạt động chuyển dữ liệu thương mại thông thường (không phải dữ liệu cốt lõi, dữ liệu quan trọng) ra nước ngoài đều bị cấm tuyệt đối theo Điều 23.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III).",
        "Chỉ (I) và (II).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 0,
      citation: "Điều 20; Khoản 1 Điều 22 và Khoản 2 Điều 23 Luật Dữ liệu số 60/2024/QH15",
      explanation: "(I) đúng theo Điều 20 (phân biệt rõ Xác nhận và Xác thực); (II) đúng theo Khoản 1 Điều 22 (BMNN bắt buộc dùng mật mã cơ yếu); (III) đúng theo Khoản 2 Điều 23 (03 hình thức chuyển/xử lý DL cốt lõi, quan trọng xuyên biên giới). (IV) sai vì Điều 23 chỉ kiểm soát đặc biệt đối với dữ liệu cốt lõi và dữ liệu quan trọng, không cấm chuyển dữ liệu thương mại thông thường.",
      distractorMap: {
        1: "Sai vì bỏ sót 03 hình thức chuyển, xử lý dữ liệu cốt lõi, quan trọng xuyên biên giới rất trọng tâm tại Khoản 2 Điều 23 nêu ở (III).",
        2: "Sai vì đưa nhầm nhận định sai (IV) về việc cấm tuyệt đối dữ liệu thương mại thông thường và bỏ sót (I).",
        3: "Sai vì Luật Dữ liệu bảo đảm tự do lưu chuyển dữ liệu thông thường hợp pháp, chỉ áp cơ chế đánh giá tác động cho dữ liệu cốt lõi, quan trọng."
      },
      memoryTip: "Đ20: Xác nhận (tồn tại/thời gian/nơi lưu) vs Xác thực (= dữ liệu gốc). Đ22 K1: BMNN dùng mật mã cơ yếu. Đ23 K2: 3 hình thức xuyên biên giới."
    },
    {
      id: "V2A-063",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: ["DOC14"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Khoản 2 Điều 39 và Điều 42 Luật Dữ liệu số 60/2024/QH15, nhận định nào sau đây KHÔNG đúng về chủ thể được phép cung cấp dịch vụ xác thực điện tử, sàn dữ liệu và danh mục dữ liệu bị cấm giao dịch trên sàn dữ liệu?",
      options: [
        "Dịch vụ xác thực điện tử đối với dữ liệu trong cơ sở dữ liệu quốc gia, cơ sở dữ liệu chuyên ngành chỉ do đơn vị sự nghiệp công lập hoặc doanh nghiệp nhà nước đủ điều kiện cung cấp.",
        "Tổ chức cung cấp dịch vụ sàn dữ liệu chỉ được thành lập bởi đơn vị sự nghiệp công lập hoặc doanh nghiệp nhà nước đáp ứng đủ điều kiện theo quy định của Chính phủ.",
        "Mọi doanh nghiệp tư nhân và công ty công nghệ có vốn đầu tư nước ngoài đều được cấp phép thành lập và trực tiếp vận hành Sàn dữ liệu giao dịch dữ liệu cốt lõi của Nhà nước.",
        "Các loại dữ liệu gây phương hại đến quốc phòng, an ninh, đối ngoại, cơ yếu; dữ liệu không được sự đồng ý của chủ thể dữ liệu (trừ trường hợp luật định); và dữ liệu khác bị pháp luật cấm giao dịch đều không được giao dịch trên sàn dữ liệu."
      ],
      answer: 2,
      citation: "Khoản 2 Điều 39 và Khoản 2, Khoản 3 Điều 42 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Khoản 2 Điều 39 và Khoản 2 Điều 42 Luật Dữ liệu 60/2024/QH15 quy định rất chặt: chỉ ĐƠN VỊ SỰ NGHIỆP CÔNG LẬP và DOANH NGHIỆP NHÀ NƯỚC đủ điều kiện mới được cung cấp dịch vụ xác thực điện tử (CSDLQG/chuyên ngành) và dịch vụ Sàn dữ liệu. Doanh nghiệp tư nhân/vốn nước ngoài không được cấp phép vận hành sàn dữ liệu, đồng thời không được giao dịch 03 loại dữ liệu cấm tại Khoản 3 Điều 42.",
      distractorMap: {
        0: "Sai vì đây là quy định đúng theo Khoản 2 Điều 39 Luật Dữ liệu về chủ thể cung cấp dịch vụ xác thực điện tử.",
        1: "Sai vì đây là quy định đúng theo Khoản 2 Điều 42 Luật Dữ liệu về chủ thể được phép thành lập, vận hành sàn dữ liệu.",
        3: "Sai vì đây là đúng 03 nhóm dữ liệu bị cấm giao dịch trên sàn dữ liệu quy định tại Khoản 3 Điều 42 Luật Dữ liệu."
      },
      memoryTip: "Đ39 K2 & Đ42 K2 Luật 60: Xác thực ĐT & Sàn dữ liệu CHỈ giao ĐVSNCL và Doanh nghiệp Nhà nước!"
    },
    {
      id: "V2A-064",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: ["DOC13"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một ngân hàng thương mại gửi văn bản đề nghị khai thác dữ liệu cá nhân của khách hàng đang lưu trữ tại Cơ sở dữ liệu tổng hợp quốc gia (Trung tâm Dữ liệu quốc gia) để thẩm định tín dụng; cùng lúc đó, Sở Khoa học và Công nghệ tỉnh Khánh Hòa khai thác dữ liệu phục vụ giải quyết thủ tục hành chính và công dân A tra cứu dữ liệu của chính mình. Căn cứ Điều 35 và Điều 38 Luật Dữ liệu số 60/2024/QH15, cơ chế đồng ý và thu phí nào sau đây ĐÚNG quy định?",
      options: [
        "Ngân hàng được khai thác tự động chỉ cần sự đồng ý của Trung tâm Dữ liệu quốc gia mà không cần khách hàng đồng ý; cả Sở KH&CN và công dân A đều phải nộp phí khai thác như nhau.",
        "Ngân hàng chỉ được khai thác dữ liệu cá nhân khi có sự đồng ý của cả Trung tâm Dữ liệu quốc gia và chủ thể dữ liệu (khách hàng) kèm trả phí theo quy định; còn Sở KH&CN (cơ quan trong hệ thống chính trị) và công dân A khai thác dữ liệu của chính mình được miễn phí.",
        "Dữ liệu trong Cơ sở dữ liệu tổng hợp quốc gia chỉ có giá trị tham khảo chứ không có giá trị như dữ liệu gốc, nên cả ngân hàng, Sở KH&CN và công dân A đều phải về cơ quan cấp giấy tờ gốc để đối chiếu.",
        "Công dân A được miễn phí nhưng Sở KH&CN phải trích kinh phí chi thường xuyên để nộp phí khai thác dữ liệu từ Cơ sở dữ liệu tổng hợp quốc gia hằng quý."
      ],
      answer: 1,
      citation: "Khoản 2, Điểm c Khoản 3 Điều 35 và Điều 38 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Khoản 2 Điều 35 khẳng định dữ liệu trong CSDL tổng hợp quốc gia có giá trị sử dụng như dữ liệu gốc; điểm c Khoản 3 Điều 35 quy định khai thác dữ liệu cá nhân của tổ chức/cá nhân ngoài cơ quan hệ thống chính trị phải có sự đồng ý của CẢ Trung tâm Dữ liệu quốc gia VÀ chủ thể dữ liệu. Điều 38 quy định cơ quan trong hệ thống chính trị (như Sở KH&CN) và chủ thể dữ liệu khai thác dữ liệu của chính mình được miễn phí.",
      distractorMap: {
        0: "Sai vì thiếu điều kiện đồng ý của chủ thể dữ liệu (khách hàng) theo điểm c K3 Đ35 và thu phí sai đối tượng được miễn tại Điều 38.",
        2: "Sai vì Khoản 2 Điều 35 xác lập rõ dữ liệu trong CSDL tổng hợp quốc gia có giá trị sử dụng tương đương dữ liệu gốc.",
        3: "Sai vì Điều 38 miễn phí khai thác cho cả cơ quan trong hệ thống chính trị thực hiện chức năng quản lý nhà nước lẫn chủ thể dữ liệu khai thác dữ liệu của mình."
      },
      memoryTip: "Đ35 & Đ38 Luật 60: CSDL tổng hợp QG = giá trị như DL gốc | Khai thác DLCN = TTDLQG + Chủ thể đồng ý | Miễn phí = Hệ thống chính trị + Chủ thể tự xem."
    },
    {
      id: "V2A-065",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: ["DOC13"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về quản trị rủi ro dữ liệu và Quỹ Phát triển dữ liệu quốc gia tại Điều 25 và Điều 29 Luật Dữ liệu số 60/2024/QH15:\n(I) Điều 25 phân loại rủi ro phát sinh trong xử lý dữ liệu thành 04 nhóm rủi ro cơ bản (rủi ro về quyền riêng tư, rủi ro về an ninh mạng, rủi ro về định danh/truy cập và rủi ro về quản lý, lưu trữ dữ liệu).\n(II) Quỹ Phát triển dữ liệu quốc gia là quỹ tài chính nhà nước ngoài ngân sách được thành lập ở trung ương, hoạt động không vì mục đích lợi nhuận.\n(III) Quỹ Phát triển dữ liệu quốc gia được thành lập đồng bộ ở cả 03 cấp: trung ương, cấp tỉnh và cấp xã để mỗi xã tự cho vay tín dụng dữ liệu.\n(IV) Luật Dữ liệu số 60/2024/QH15 đã được Luật An ninh mạng số 116/2025/QH15 sửa đổi kỹ thuật tại Khoản 5 Điều 43 (thay 'an toàn, an ninh dữ liệu' thành 'an ninh dữ liệu' tại Khoản 4 Điều 25 và bãi bỏ cụm từ 'an toàn thông tin mạng' tại các Điều 39, 43).\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (II), (III) và (IV).",
        "Chỉ (I), (II) và (IV)."
      ],
      answer: 3,
      citation: "Điều 25, Điều 29 Luật Dữ liệu số 60/2024/QH15 và Khoản 5 Điều 43 Luật An ninh mạng số 116/2025/QH15",
      explanation: "(I) đúng theo Điều 25 Luật 60/2024 (04 loại rủi ro); (II) đúng theo Điều 29 (quỹ tài chính NN ngoài ngân sách ở trung ương, không vì mục đích lợi nhuận); (IV) đúng theo Khoản 5 Điều 43 Luật ANM 116/2025 (sửa đồng bộ thuật ngữ tại các Điều 25, 33, 39, 43 Luật Dữ liệu). (III) sai vì Quỹ Phát triển dữ liệu quốc gia chỉ thành lập ở trung ương, không thành lập ở cấp tỉnh hay cấp xã.",
      distractorMap: {
        0: "Sai vì bỏ sót cập nhật liên văn bản quan trọng giữa Luật ANM 116/2025 với Luật Dữ liệu 60/2024 tại (IV).",
        1: "Sai vì đưa nhầm nhận định sai (III) về việc lập Quỹ ở cả cấp tỉnh, cấp xã và bỏ sót (IV).",
        2: "Sai vì đưa nhầm nhận định sai (III) và bỏ sót nội dung 04 nhóm rủi ro dữ liệu tại Điều 25 nêu ở (I)."
      },
      memoryTip: "Quỹ PT DL QG (Đ29 Luật 60) = Ngoài NS, ở TRUNG ƯƠNG, phi lợi nhuận. Lưu ý K5 Đ43 Luật 116/2025 sửa thuật ngữ Luật 60!"
    },
    {
      id: "V2A-066",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điều 5 và Điều 10 Luật Dữ liệu số 60/2024/QH15, phương án nào sau đây thể hiện ĐÚNG nguyên tắc xây dựng, phát triển, bảo vệ dữ liệu và ranh giới các hành vi bị nghiêm cấm?",
      options: [
        "Gồm 05 nguyên tắc cơ bản (tuân thủ Hiến pháp, bảo đảm quyền con người/công dân, bảo vệ lợi ích công, thúc đẩy đổi mới sáng tạo gắn bảo đảm an toàn, chủ động phòng ngừa rủi ro) và 04 nhóm hành vi bị nghiêm cấm tại Điều 10 (lợi dụng xử lý dữ liệu xâm hại ANQG/lợi ích hợp pháp; cản trở quản trị xử lý dữ liệu; tấn công phá hoại CSDL; cố ý cung cấp dữ liệu sai lệch hoặc không cung cấp theo luật định).",
        "Gồm 08 nguyên tắc cơ bản lấy khai báo một lần làm mặc định và 05 nhóm hành vi bị nghiêm cấm bao gồm cả hành vi tạo cát cứ hạ tầng viễn thông và phát tán tin nhắn rác.",
        "Gồm 04 nguyên tắc áp dụng riêng cho cơ sở dữ liệu quốc gia và 08 nhóm hành vi bị nghiêm cấm bao gồm cả sử dụng trí tuệ nhân tạo giả mạo giọng nói, video deepfake.",
        "Gồm 06 nguyên tắc ưu tiên thương mại hóa tối đa dữ liệu cá nhân và 03 nhóm hành vi bị nghiêm cấm chỉ áp dụng đối với tổ chức, cá nhân nước ngoài hoạt động tại Việt Nam."
      ],
      answer: 0,
      citation: "Điều 5 và Điều 10 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Luật Dữ liệu 60/2024/QH15 quy định chính xác 05 nguyên tắc tại Điều 5 và 04 nhóm hành vi bị nghiêm cấm tại Điều 10 (lợi dụng hoạt động dữ liệu gây phương hại ANQG/TTATXH/quyền lợi hợp pháp; cản trở hoạt động xử lý, quản trị dữ liệu; tấn công, chiếm đoạt, phá hoại CSDL; cố ý cung cấp dữ liệu sai lệch hoặc không cung cấp dữ liệu theo quy định).",
      distractorMap: {
        1: "Sai vì 08 nguyên tắc (khai báo một lần) và 05 hành vi cấm (cát cứ hệ thống số) là cấu trúc của Luật Chuyển đổi số 148/2025, không phải Luật Dữ liệu.",
        2: "Sai vì 08 nhóm hành vi cấm (trong đó có AI deepfake giả mạo video, giọng nói) là Điều 7 Luật An ninh mạng 116/2025.",
        3: "Sai vì Luật Dữ liệu không lấy thương mại hóa tối đa dữ liệu cá nhân làm nguyên tắc và hành vi cấm áp dụng cho mọi tổ chức, cá nhân trong và ngoài nước."
      },
      memoryTip: "Soi số lượng 'Nguyên tắc / Hành vi cấm' 3 Luật trụ cột: Luật CĐS (8 NT / 5 Cấm) | Luật Dữ liệu (5 NT / 4 Cấm) | Luật ANM (5 NT / 8 Cấm)."
    },
    {
      id: "V2A-067",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: ["DOC15", "DOC16"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "So với thời kỳ trước 01/7/2025 khi hoạt động quản lý dữ liệu bị phân tán rải rác trong Luật CNTT 2006, Luật Giao dịch điện tử 2023 và Nghị định 47/2020/NĐ-CP, bước ngoặt thể chế cốt lõi nào được tạo lập lần đầu tiên ở tầm Đạo luật trong Luật Dữ liệu số 60/2024/QH15?",
      options: [
        "Giao mỗi UBND cấp tỉnh tự thành lập một Trung tâm Dữ liệu quốc gia độc lập và tự ban hành Danh mục dữ liệu cốt lõi riêng áp dụng trong phạm vi tỉnh mình.",
        "Luật hóa đầy đủ thị trường và hệ sinh thái dữ liệu gồm Trung tâm Dữ liệu quốc gia, Cơ sở dữ liệu tổng hợp quốc gia, phân loại dữ liệu cốt lõi/quan trọng (danh mục do Thủ tướng ban hành), dịch vụ trung gian – phân tích – tổng hợp dữ liệu, Sàn dữ liệu và Quỹ Phát triển dữ liệu quốc gia.",
        "Bãi bỏ hoàn toàn khái niệm cơ sở dữ liệu chuyên ngành của các bộ, địa phương để dồn toàn bộ dữ liệu giao dịch hành chính hằng ngày về lưu duy nhất tại một máy chủ trung ương.",
        "Chuyển toàn bộ hoạt động xác thực dữ liệu trong cơ sở dữ liệu quốc gia sang cho các doanh nghiệp tư nhân nước ngoài thực hiện theo cơ chế thị trường hoàn toàn."
      ],
      answer: 1,
      citation: "Chương III, Chương IV (Điều 3, Điều 29, Điều 30–43) Luật Dữ liệu số 60/2024/QH15",
      explanation: "Luật Dữ liệu 60/2024/QH15 lần đầu tiên luật hóa đồng bộ hệ sinh thái dữ liệu quốc gia: thiết lập TTDLQG và CSDL tổng hợp quốc gia; phân loại dữ liệu cốt lõi/quan trọng (danh mục do Thủ tướng ban hành); công nhận quyền tài sản đối với dữ liệu; mở hành lang cho dịch vụ trung gian, phân tích tổng hợp dữ liệu, Sàn dữ liệu và Quỹ Phát triển dữ liệu quốc gia.",
      distractorMap: {
        0: "Sai vì Trung tâm Dữ liệu quốc gia được xây dựng tập trung cấp quốc gia do Chính phủ quản lý và Danh mục dữ liệu cốt lõi, quan trọng do Thủ tướng ban hành thống nhất.",
        2: "Sai vì CSDL chuyên ngành vẫn tồn tại và kết nối đồng bộ về CSDL tổng hợp quốc gia chứ không bị bãi bỏ.",
        3: "Sai vì Khoản 2 Điều 39 quy định dịch vụ xác thực điện tử đối với dữ liệu CSDLQG, chuyên ngành chỉ giao ĐVSNCL và doanh nghiệp nhà nước."
      },
      memoryTip: "Đột phá Luật 60/2024: Quyền tài sản DL + Cốt lõi/Quan trọng (TTg) + TTDLQG/CSDL tổng hợp QG + Sàn DL + Trung gian DL + Quỹ PT DL QG."
    },
    {
      id: "V2A-068",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "phu-dinh",
      question: "Theo Khoản 1 Điều 12 Luật Dữ liệu số 60/2024/QH15, thuộc tính nào sau đây KHÔNG nằm trong nhóm 06 thuộc tính cơ bản đánh giá chất lượng dữ liệu được luật hóa trực tiếp?",
      options: [
        "Tính chính xác và tính đầy đủ của dữ liệu phản ánh đúng thực tế đối tượng.",
        "Tính kịp thời và tính nhất quán của dữ liệu trong toàn bộ vòng đời xử lý.",
        "Tính thương mại sinh lời cao và tính độc quyền sở hữu tuyệt đối của dữ liệu trên thị trường.",
        "Tính xác thực và tính toàn vẹn (hoặc khả năng sẵn sàng, truy xuất hợp chuẩn) của dữ liệu theo quy chuẩn kỹ thuật."
      ],
      answer: 2,
      citation: "Điều 12 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Điều 12 Luật Dữ liệu 60/2024/QH15 quy định các thuộc tính bảo đảm chất lượng dữ liệu tập trung vào giá trị kỹ thuật – pháp lý (chính xác, đầy đủ, kịp thời, nhất quán, toàn vẹn, xác thực...), tuyệt đối không đặt ra tiêu chí 'tính thương mại sinh lời cao' hay 'độc quyền tuyệt đối' làm thuộc tính chất lượng dữ liệu.",
      distractorMap: {
        0: "Sai vì tính chính xác và tính đầy đủ là hai thuộc tính nền tảng trực tiếp của chất lượng dữ liệu tại Điều 12.",
        1: "Sai vì tính kịp thời và tính nhất quán là hai thuộc tính cốt lõi bảo đảm dữ liệu 'sống' và 'thống nhất' theo Điều 12.",
        3: "Sai vì tính xác thực và tính toàn vẹn là yêu cầu chất lượng bắt buộc nhằm bảo đảm dữ liệu không bị giả mạo, sai lệch."
      },
      memoryTip: "Chất lượng dữ liệu (Đ12 Luật 60): Chính xác – Đầy đủ – Kịp thời – Nhất quán – Toàn vẹn – Xác thực (KHÔNG có 'sinh lời độc quyền')."
    },
    {
      id: "V2A-069",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: ["DOC13", "DOC17"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét vai trò và cơ chế vận hành của Trung tâm Dữ liệu quốc gia và Cơ sở dữ liệu tổng hợp quốc gia theo Chương III Luật Dữ liệu số 60/2024/QH15:\n(I) Dữ liệu được đồng bộ từ các cơ sở dữ liệu quốc gia, cơ sở dữ liệu chuyên ngành về Cơ sở dữ liệu tổng hợp quốc gia có giá trị sử dụng như dữ liệu gốc.\n(II) Cơ quan Đảng, Nhà nước, tổ chức chính trị - xã hội được khai thác dữ liệu tại Cơ sở dữ liệu tổng hợp quốc gia để phục vụ quản lý nhà nước, hoạch định chính sách mà không phải nộp phí.\n(III) Trung tâm Dữ liệu quốc gia có nhiệm vụ tích hợp, đồng bộ, lưu trữ, chia sẻ, phân tích, khai thác, điều phối dữ liệu và bảo đảm an ninh, an toàn hạ tầng lưu trữ tập trung.\n(IV) Khi đã đồng bộ dữ liệu về Cơ sở dữ liệu tổng hợp quốc gia, cơ quan chủ quản cơ sở dữ liệu chuyên ngành được miễn hoàn toàn trách nhiệm cập nhật, làm sạch và bảo đảm tính chính xác của dữ liệu gốc.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III).",
        "Chỉ (I) và (IV).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 0,
      citation: "Chương III (Điều 30, Điều 33, Điều 35 và Điều 38) Luật Dữ liệu số 60/2024/QH15",
      explanation: "(I) đúng theo Khoản 2 Điều 35; (II) đúng theo Điều 38; (III) đúng theo chức năng, nhiệm vụ của TTDLQG tại Chương III. (IV) sai vì cơ quan chủ quản dữ liệu gốc tại các bộ, ngành, địa phương vẫn chịu trách nhiệm chính về việc thu thập, cập nhật, làm sạch và tính chính xác của nguồn dữ liệu đồng bộ lên CSDL tổng hợp quốc gia.",
      distractorMap: {
        1: "Sai vì đưa nhầm nhận định sai (IV) về miễn trách nhiệm làm sạch dữ liệu nguồn và bỏ sót (II), (III).",
        2: "Sai vì đưa nhầm nhận định sai (IV) và thiếu nguyên tắc dữ liệu tổng hợp QG có giá trị như dữ liệu gốc tại (I).",
        3: "Sai vì đồng bộ về TTDLQG không bao giờ làm miễn trừ trách nhiệm cập nhật, làm sạch dữ liệu gốc của cơ quan chủ quản nguồn."
      },
      memoryTip: "TTDLQG tích hợp/điều phối (CSDL tổng hợp QG = giá trị DL gốc, miễn phí cho HTCT), NHƯNG cơ quan nguồn vẫn chịu trách nhiệm làm sạch DL gốc!"
    },
    {
      id: "V2A-070",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: ["DOC13", "DOC18"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Trong tình huống xảy ra thảm họa thiên tai lớn đe dọa trực tiếp an toàn đập hồ chứa và hệ thống cung cấp điện tại tỉnh Khánh Hòa, một doanh nghiệp hạ tầng năng lượng tư nhân đang lưu trữ dữ liệu cảm biến quan trắc được mã hóa nhưng từ chối cung cấp và từ chối giải mã với lý do 'bảo vệ bí mật kinh doanh và chưa có sự đồng ý của hội đồng quản trị'. Căn cứ Điều 18, Điều 22 Luật Dữ liệu số 60/2024/QH15 và Điều 8, Điều 11 Nghị định số 165/2025/NĐ-CP, khẳng định pháp lý nào sau đây là ĐÚNG?",
      options: [
        "Doanh nghiệp có quyền từ chối tuyệt đối vì đây là dữ liệu dùng riêng và bí mật kinh doanh của doanh nghiệp tư nhân, Nhà nước chỉ được mua lại qua Sàn dữ liệu.",
        "Giám đốc Sở Khoa học và Công nghệ có thẩm quyền trực tiếp ra quyết định cưỡng chế giải mã dữ liệu và thu giữ toàn bộ hệ thống máy chủ của doanh nghiệp.",
        "Chỉ khi Quốc hội ban bố tình trạng khẩn cấp quốc gia mới được yêu cầu cung cấp dữ liệu, còn trong thảm họa thiên tai cục bộ cấp tỉnh thì hoàn toàn phải chờ doanh nghiệp đồng ý.",
        "Thảm họa thuộc 01 trong 04 trường hợp bắt buộc cung cấp và giải mã dữ liệu không cần sự đồng ý của chủ sở hữu; Giám đốc Công an tỉnh nằm trong nhóm chức danh có thẩm quyền yêu cầu cung cấp dữ liệu bắt buộc, còn thẩm quyền quyết định giải mã bắt buộc thuộc Bộ trưởng Bộ Công an hoặc Bộ trưởng Bộ Quốc phòng."
      ],
      answer: 3,
      citation: "Khoản 2 Điều 18, Khoản 4 Điều 22 Luật Dữ liệu số 60/2024/QH15 và Khoản 6 Điều 8, Khoản 2–3 Điều 11 Nghị định số 165/2025/NĐ-CP",
      explanation: "Thảm họa thuộc 04 trường hợp bắt buộc cung cấp (K2 Đ18) và giải mã dữ liệu không cần đồng ý (K4 Đ22) theo Luật Dữ liệu 60/2024. Theo K6 Đ8 NĐ 165/2025, Giám đốc Công an cấp tỉnh là 1 trong 05 chức danh có thẩm quyền yêu cầu cung cấp dữ liệu bắt buộc; còn theo K2–3 Đ11 NĐ 165/2025, thẩm quyền quyết định giải mã bắt buộc thuộc Bộ trưởng Bộ Công an hoặc Bộ trưởng Bộ Quốc phòng.",
      distractorMap: {
        0: "Sai vì trong thảm họa, nghĩa vụ cung cấp dữ liệu cho cơ quan nhà nước là bắt buộc không cần sự đồng ý của chủ sở hữu, không phải giao dịch thương mại.",
        1: "Sai thẩm quyền: Giám đốc Sở KH&CN không thuộc 05 chức danh yêu cầu cung cấp bắt buộc tại Đ8 và không có thẩm quyền quyết định giải mã tại Đ11 NĐ 165/2025.",
        2: "Sai vì 'thảm họa' là một trường hợp độc lập hoàn toàn với 'tình trạng khẩn cấp' trong danh sách 04 trường hợp tại Đ18 K2 và Đ22 K4."
      },
      memoryTip: "Bắt buộc cung cấp (Đ8 K6 NĐ 165): có GĐ Công an tỉnh! Bắt buộc giải mã (Đ11 K2–3 NĐ 165): Bộ trưởng BCA / Bộ trưởng BQP!"
    },
    {
      id: "V2A-071",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Luật Dữ liệu số 60/2024/QH15, khẳng định nào sau đây KHÔNG đúng về các sản phẩm, dịch vụ mới trong thị trường dữ liệu (dịch vụ trung gian dữ liệu, dịch vụ phân tích/tổng hợp dữ liệu và sàn dữ liệu)?",
      options: [
        "Sản phẩm, dịch vụ phân tích, tổng hợp dữ liệu giúp tạo ra thông tin giá trị gia tăng phục vụ ra quyết định nhưng phải bảo đảm không xâm phạm quyền, lợi ích hợp pháp của chủ thể dữ liệu.",
        "Tổ chức cung cấp dịch vụ trung gian dữ liệu được phép đồng thời đóng vai trò bên bán trực tiếp dữ liệu trên sàn và tự thẩm định, cấp chứng nhận chất lượng cho chính dữ liệu mình bán.",
        "Kinh doanh dịch vụ trung gian dữ liệu, dịch vụ phân tích tổng hợp dữ liệu mức độ rủi ro cao và dịch vụ sàn dữ liệu phải đáp ứng các điều kiện kinh doanh chặt chẽ theo quy định pháp luật.",
        "Dữ liệu giao dịch trên sàn dữ liệu không được bao gồm dữ liệu xâm hại quốc phòng, an ninh, cơ yếu hoặc dữ liệu cá nhân chưa có sự đồng ý hợp pháp của chủ thể dữ liệu."
      ],
      answer: 1,
      citation: "Điều 40, Điều 41, Điều 42 Luật Dữ liệu số 60/2024/QH15 (liên kết Điểm i Khoản 2 Điều 24 Nghị định số 363/2026/NĐ-CP)",
      explanation: "Tổ chức cung cấp dịch vụ trung gian dữ liệu phải bảo đảm tính độc lập, khách quan, trung lập giữa bên cung cấp và bên sử dụng dữ liệu; tuyệt đối không được vừa là bên bán dữ liệu trực tiếp vừa tự kiểm tra, đánh giá, thẩm định chính giao dịch có quyền lợi liên quan (hành vi này bị xử phạt nặng tại điểm i Khoản 2 Điều 24 NĐ 363/2026/NĐ-CP).",
      distractorMap: {
        0: "Sai vì đây là nguyên tắc hoạt động đúng của sản phẩm, dịch vụ phân tích, tổng hợp dữ liệu theo Điều 41 Luật Dữ liệu.",
        2: "Sai vì các dịch vụ trung gian dữ liệu, sàn dữ liệu là ngành nghề kinh doanh có điều kiện chặt chẽ theo Luật Dữ liệu và NĐ hướng dẫn.",
        3: "Sai vì đây là đúng quy định cấm giao dịch trên sàn dữ liệu tại Khoản 3 Điều 42 Luật Dữ liệu 60/2024."
      },
      memoryTip: "Trung gian dữ liệu phải TRUNG LẬP – ĐỘC LẬP, cấm 'vừa đá bóng vừa thổi còi' (tự bán vừa tự thẩm định)!"
    },
    {
      id: "V2A-072",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: ["DOC08", "DOC18"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một doanh nghiệp phần mềm tại Nha Trang ký hợp đồng cung cấp dịch vụ lưu trữ đám mây cho một cơ quan tư pháp của quốc gia X, trong đó phía nước ngoài bất ngờ gửi trát yêu cầu doanh nghiệp chuyển trực tiếp toàn bộ dữ liệu giao dịch kinh tế chiến lược của các doanh nghiệp Việt Nam đang lưu tại máy chủ Nha Trang ra nước ngoài để phục vụ vụ kiện. Căn cứ Điều 7, Điều 23 Luật Dữ liệu số 60/2024/QH15 và Điều 12 Nghị định số 165/2025/NĐ-CP, doanh nghiệp phải xử lý như thế nào?",
      options: [
        "Lập tức xuất toàn bộ dữ liệu chuyển ra nước ngoài theo trát của cơ quan tư pháp nước ngoài trong vòng 24 giờ để tránh bị phạt vi phạm hợp đồng thương mại quốc tế.",
        "Tự thực hiện đánh giá tác động nội bộ rồi chuyển ngay dữ liệu ra nước ngoài mà không cần báo cáo cơ quan nhà nước Việt Nam nếu dữ liệu không đóng dấu bí mật nhà nước.",
        "Không được tự ý cung cấp trực tiếp; phải báo cáo để cơ quan có thẩm quyền của Việt Nam xem xét, quyết định yêu cầu cung cấp dữ liệu từ cơ quan tư pháp nước ngoài, đồng thời tuân thủ nghiêm cơ chế thẩm định đánh giá tác động xuyên biên giới nếu thuộc danh mục dữ liệu cốt lõi, dữ liệu quan trọng.",
        "Chỉ cần xin văn bản chấp thuận của UBND cấp xã nơi đặt trụ sở doanh nghiệp là đủ điều kiện pháp lý chuyển dữ liệu chiến lược ra nước ngoài theo yêu cầu tư pháp."
      ],
      answer: 2,
      citation: "Khoản 3 Điều 7, Điều 23 Luật Dữ liệu số 60/2024/QH15 và Điều 12 Nghị định số 165/2025/NĐ-CP",
      explanation: "Khoản 3 Điều 7 Luật Dữ liệu 60/2024/QH15 bảo vệ chủ quyền dữ liệu quốc gia: khi cơ quan tư pháp hoặc cơ quan thực thi pháp luật nước ngoài yêu cầu cung cấp dữ liệu tại Việt Nam, việc xem xét, quyết định thuộc thẩm quyền của cơ quan nhà nước có thẩm quyền Việt Nam theo pháp luật và điều ước quốc tế, đồng thời dữ liệu cốt lõi/quan trọng phải tuân thủ chặt Điều 23 Luật Dữ liệu và Điều 12 NĐ 165/2025.",
      distractorMap: {
        0: "Sai nghiêm trọng vì tự ý chuyển dữ liệu theo trát nước ngoài khi chưa có quyết định của cơ quan có thẩm quyền Việt Nam là xâm phạm chủ quyền dữ liệu tại K3 Đ7.",
        1: "Sai vì dữ liệu cốt lõi/quan trọng (dù không phải BMNN) không được tự ý chuyển theo yêu cầu cơ quan tư pháp nước ngoài và dữ liệu cốt lõi phải được thẩm định đạt mới được chuyển.",
        3: "Sai thẩm quyền: UBND cấp xã không có thẩm quyền giải quyết yêu cầu tương trợ tư pháp quốc tế hay thẩm định chuyển dữ liệu cốt lõi xuyên biên giới."
      },
      memoryTip: "Gặp trát cơ quan tư pháp nước ngoài đòi dữ liệu tại VN (K3 Đ7 Luật 60): KHÔNG tự chuyển -> Cơ quan có thẩm quyền VN xem xét quyết định!"
    },
    {
      id: "V2A-073",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC12"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 3, Điều 4 và Điều 6 Nghị định số 165/2025/NĐ-CP, nhận định nào sau đây phân biệt CHÍNH XÁC ranh giới giữa 'Dữ liệu cốt lõi' – 'Dữ liệu quan trọng' và giữa 'Truy cập dữ liệu' – 'Truy xuất dữ liệu'?",
      options: [
        "Dữ liệu cốt lõi bao gồm toàn bộ tài liệu bí mật nhà nước mức Tuyệt mật; còn truy cập dữ liệu là việc trích xuất, tải về máy trạm tập dữ liệu đã lưu trữ.",
        "Dữ liệu cốt lõi là dữ liệu có thể tác động gián tiếp đến trật tự xã hội; còn dữ liệu quan trọng là dữ liệu trực tiếp tác động đến quốc phòng, an ninh quốc gia.",
        "Truy cập dữ liệu và truy xuất dữ liệu được định nghĩa đồng nhất là việc mở tệp tin điện tử trên cổng thông tin công khai mà không cần cơ chế xác thực.",
        "Cả dữ liệu cốt lõi (tác động trực tiếp) và dữ liệu quan trọng (có thể tác động) đều không bao gồm thông tin thuộc phạm vi bí mật nhà nước; truy cập là tiếp cận để xem/đọc/tương tác, còn truy xuất là tìm kiếm, trích xuất, lấy dữ liệu theo tiêu chí cụ thể."
      ],
      answer: 3,
      citation: "Điều 3, Điều 4 và Điều 6 Nghị định số 165/2025/NĐ-CP",
      explanation: "Điều 3 và Điều 4 NĐ 165/2025 quy định tiêu chí phân biệt rõ: dữ liệu quan trọng 'có thể tác động', dữ liệu cốt lõi 'trực tiếp tác động' đến QP, AN, đối ngoại, kinh tế vĩ mô, ổn định xã hội... và CẢ HAI đều không bao gồm bí mật nhà nước (vì BMNN điều chỉnh bởi Luật Bảo vệ BMNN). Điều 6 phân tách rõ truy cập (tiếp cận) và truy xuất (tìm kiếm, trích xuất, lấy ra).",
      distractorMap: {
        0: "Sai ở cả hai vế: dữ liệu cốt lõi không bao gồm bí mật nhà nước, và trích xuất/lấy dữ liệu là định nghĩa của 'truy xuất', không phải 'truy cập'.",
        1: "Sai vì đảo ngược mức độ tác động cốt lõi ('trực tiếp tác động') và quan trọng ('có thể tác động').",
        2: "Sai vì Điều 6 NĐ 165/2025 định nghĩa tách bạch hai hành vi 'truy cập dữ liệu' và 'truy xuất dữ liệu' với yêu cầu kiểm soát quyền chặt chẽ."
      },
      memoryTip: "Đ3–4 NĐ 165: Cốt lõi (trực tiếp) vs Quan trọng (có thể) — CẢ HAI ĐỀU TRỪ BMNN! Đ6: Truy cập (tiếp cận) vs Truy xuất (lấy/trích xuất)."
    },
    {
      id: "V2A-074",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC12"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét cơ chế đánh giá tác động chuyển, xử lý dữ liệu cốt lõi, dữ liệu quan trọng xuyên biên giới tại Điều 12 Nghị định số 165/2025/NĐ-CP:\n(I) Hồ sơ đánh giá tác động chuyển, xử lý dữ liệu xuyên biên giới chỉ phải lập 01 lần cho suốt thời gian hoạt động (chỉ cập nhật khi có thay đổi nội dung quy định) và không phải làm thêm đánh giá tác động theo pháp luật bảo vệ dữ liệu cá nhân (Khoản 2 Điều 16).\n(II) Đối với dữ liệu cốt lõi: cơ quan có thẩm quyền thẩm định trong 10 ngày (trường hợp phức tạp không quá 15 ngày) và chỉ được phép chuyển sau khi có kết quả thẩm định ĐẠT.\n(III) Đối với dữ liệu quan trọng: không cần chấp thuận trước nhưng phải gửi bản chính hồ sơ đánh giá tác động cho cơ quan có thẩm quyền trước ít nhất 15 ngày kể từ ngày dự kiến chuyển (tính tích lũy từ mốc 01/7/2025).\n(IV) Có 03 trường hợp ngoại lệ đặc biệt được phép chuyển dữ liệu trước rồi gửi hồ sơ đánh giá tác động sau 15 ngày (như phục vụ cấp cứu bảo vệ tính mạng, phòng chống thảm họa cấp bách...).\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "(I), (II), (III) và (IV).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (II) và (IV).",
        "Chỉ (I), (III) và (IV)."
      ],
      answer: 0,
      citation: "Điều 12 và Khoản 2 Điều 16 Nghị định số 165/2025/NĐ-CP",
      explanation: "Cả 04 nhận định đều chuẩn xác tuyệt đối theo Điều 12 và Khoản 2 Điều 16 NĐ 165/2025: ĐGTĐ lập 01 lần và không trùng với ĐGTĐ theo pháp luật BVDLCN; dữ liệu cốt lõi thẩm định 10 ngày (phức tạp ≤ 15 ngày) và bắt buộc đạt mới chuyển; dữ liệu quan trọng gửi bản chính trước 15 ngày (tích lũy từ 01/7/2025); có 03 ngoại lệ gửi sau 15 ngày.",
      distractorMap: {
        1: "Sai vì bỏ sót cơ chế linh hoạt nhân đạo gồm 03 trường hợp ngoại lệ được gửi ĐGTĐ sau 15 ngày nêu tại (IV).",
        2: "Sai vì bỏ sót cơ chế chống trùng lặp thủ tục hành chính tại (I) và cơ chế gửi trước 15 ngày của dữ liệu quan trọng tại (III).",
        3: "Sai vì bỏ sót điểm phân biệt mấu chốt nhất của dữ liệu cốt lõi: thẩm định 10 ngày (phức tạp ≤ 15 ngày) và phải ĐẠT mới được chuyển tại (II)."
      },
      memoryTip: "Xuyên biên giới (Đ12 NĐ 165): ĐGTĐ 01 lần (không trùng BVDLCN) | Cốt lõi: thẩm định 10 ngày (≤15), ĐẠT mới chuyển | Quan trọng: gửi trước 15 ngày (tích lũy 01/7/2025) | 3 ngoại lệ: gửi sau 15 ngày."
    },
    {
      id: "V2A-075",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC14"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 13, Điều 16, Điều 17, Điều 18 và Điều 19 Nghị định số 165/2025/NĐ-CP về xóa/hủy dữ liệu và bảo vệ dữ liệu cốt lõi, dữ liệu quan trọng, nhận định nào sau đây KHÔNG đúng?",
      options: [
        "Hủy dữ liệu khác với xóa dữ liệu ở chỗ phải áp dụng biện pháp ghi đè hoặc phá hủy vật lý phương tiện lưu trữ bảo đảm không thể khôi phục; thời hạn thực hiện xóa, hủy theo yêu cầu hợp lệ là 72 giờ.",
        "Tổ chức ủy thác xử lý dữ liệu quan trọng phải lưu trữ hồ sơ ủy thác tối thiểu 03 năm; hệ thống xử lý dữ liệu cốt lõi, dữ liệu quan trọng phải áp dụng nguyên tắc đặc quyền tối thiểu và lưu nhật ký (log) tối thiểu 06 tháng.",
        "Chủ quản dữ liệu cốt lõi, dữ liệu quan trọng chỉ cần diễn tập ứng phó sự cố dữ liệu 02 năm một lần và được phép bố trí nhân sự từng có tiền án về tội phạm công nghệ thông tin, viễn thông làm quản trị hệ thống sau khi đã chấp hành xong án phạt.",
        "Nhân sự trực tiếp quản trị, xử lý dữ liệu cốt lõi, dữ liệu quan trọng phải đáp ứng tiêu chuẩn chặt chẽ, không được bố trí người có tiền án về tội phạm trong lĩnh vực công nghệ thông tin, mạng viễn thông."
      ],
      answer: 2,
      citation: "Điều 13; Điểm a Khoản 3 Điều 16; Điểm a Khoản 4, Khoản 10 Điều 17; Điểm b Khoản 4 Điều 18 và Khoản 8 Điều 19 Nghị định số 165/2025/NĐ-CP",
      explanation: "Khoản 8 Điều 19 NĐ 165/2025 bắt buộc diễn tập ứng phó sự cố đối với dữ liệu cốt lõi, dữ liệu quan trọng định kỳ 06 tháng/lần (không phải 02 năm/lần), và điểm b Khoản 4 Điều 18 cấm bố trí người có tiền án về tội phạm trong lĩnh vực CNTT, mạng viễn thông tham gia xử lý dữ liệu cốt lõi, dữ liệu quan trọng.",
      distractorMap: {
        0: "Sai vì đây là phân biệt chính xác giữa xóa và hủy (ghi đè/phá hủy vật lý không khôi phục) kèm mốc 72 giờ tại Điều 13 NĐ 165/2025.",
        1: "Sai vì các mốc lưu hồ sơ ủy thác ≥ 03 năm (Đ16 K3a), đặc quyền tối thiểu (Đ17 K4a) và lưu log ≥ 06 tháng (Đ17 K10) đều chính xác.",
        3: "Sai vì yêu cầu không bố trí người có tiền án CNTT/viễn thông là quy định đúng tại điểm b Khoản 4 Điều 18 NĐ 165/2025."
      },
      memoryTip: "Mốc NĐ 165: Xóa/Hủy = 72h | Hồ sơ ủy thác DLQT ≥ 3 năm | Log DLCL/QT ≥ 6 tháng | Diễn tập DLCL/QT = 6 tháng/lần | Cấm tiền án CNTT/VT."
    },
    {
      id: "V2A-076",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC16", "DOC17"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "Về thẩm quyền ban hành 'Khung quản trị, quản lý dữ liệu quốc gia', quy định gốc tại Khoản 1 và Khoản 2 Điều 14 Nghị định số 165/2025/NĐ-CP đã bị sửa đổi bởi văn bản pháp luật nào ban hành sau đó trong năm 2025 và thẩm quyền hiện hành thuộc về ai?",
      options: [
        "Giữ nguyên thẩm quyền của Bộ trưởng Bộ Công an ban hành Khung quản trị, quản lý dữ liệu tổng thể quốc gia theo đúng nguyên văn ban đầu của Nghị định số 165/2025/NĐ-CP.",
        "Khoản 3 Điều 23 Nghị định số 278/2025/NĐ-CP đã sửa đổi Khoản 1, 2 Điều 14 Nghị định số 165/2025/NĐ-CP, chuyển thẩm quyền ban hành Khung quản trị, quản lý dữ liệu quốc gia lên Thủ tướng Chính phủ (thể hiện qua Quyết định 2439/QĐ-TTg).",
        "Điều 89 Nghị định số 224/2026/NĐ-CP đã sửa đổi Điều 14 Nghị định số 165/2025/NĐ-CP, chuyển thẩm quyền ban hành Khung quản trị, quản lý dữ liệu quốc gia sang Bộ trưởng Bộ Khoa học và Công nghệ.",
        "Nghị định số 194/2025/NĐ-CP đã bãi bỏ toàn bộ Điều 14 Nghị định số 165/2025/NĐ-CP và giao Hội đồng nhân dân cấp tỉnh tự ban hành Khung quản trị dữ liệu thay cho trung ương."
      ],
      answer: 1,
      citation: "Khoản 1, 2 Điều 14 Nghị định số 165/2025/NĐ-CP được sửa đổi bởi Khoản 3 Điều 23 Nghị định số 278/2025/NĐ-CP (cụ thể hóa tại Quyết định 2439/QĐ-TTg)",
      explanation: "Ban đầu NĐ 165/2025 Đ14 K1–2 giao Bộ Công an ban hành Khung quản trị, quản lý dữ liệu tổng thể, nhưng Khoản 3 Điều 23 NĐ 278/2025/NĐ-CP đã sửa đổi trực tiếp K1–K2 Đ14 NĐ 165/2025, nâng thẩm quyền ban hành Khung quản trị, quản lý dữ liệu quốc gia lên Thủ tướng Chính phủ (sau đó Thủ tướng ban hành Quyết định 2439/QĐ-TTg ngày 04/11/2025).",
      distractorMap: {
        0: "Sai vì không cập nhật nội dung sửa đổi tại Khoản 3 Điều 23 Nghị định số 278/2025/NĐ-CP.",
        2: "Sai vì Điều 89 NĐ 224/2026 chỉ sửa NĐ 85/2025 và bãi bỏ K9 Đ1 NĐ 367/2025, không sửa Điều 14 NĐ 165/2025.",
        3: "Sai vì NĐ 194/2025 không bãi bỏ Đ14 NĐ 165/2025 và HĐND cấp tỉnh không ban hành Khung quản trị dữ liệu quốc gia."
      },
      memoryTip: "Bẫy liên văn bản cực đắt: K3 Đ23 NĐ 278/2025 sửa K1–2 Đ14 NĐ 165/2025 -> THỦ TƯỚNG ban hành Khung QTQLDL QG (QĐ 2439/QĐ-TTg)!"
    },
    {
      id: "V2A-077",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC15", "DOC16"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Khoản 5 Điều 14, Khoản 2 Điều 22, điểm c Khoản 4 Điều 23 và điểm b Khoản 2 Điều 25 Nghị định số 165/2025/NĐ-CP, tổ hợp quy định kỹ thuật – tài chính nào dưới đây là CHÍNH XÁC?",
      options: [
        "Dự án xây dựng CSDLQG/CSDL chuyên ngành phải lấy ý kiến Bộ Công an (Trung tâm Dữ liệu quốc gia); mức hỗ trợ người được huy động làm việc tại TTDLQG là 500.000đ/ngày làm việc; văn bản yêu cầu khai thác dữ liệu được trả lời trong 03 ngày làm việc; dữ liệu chủ và TTHC đồng bộ ngay khi cập nhật.",
        "Dự án CSDL chuyên ngành cấp tỉnh chỉ cần lấy ý kiến Sở Tài chính; mức hỗ trợ làm việc tại TTDLQG là 300.000đ/ngày làm việc; văn bản yêu cầu khai thác trả lời trong 10 ngày làm việc; dữ liệu chủ đồng bộ định kỳ 01 tháng/lần.",
        "Dự án CSDLQG lấy ý kiến Bộ Khoa học và Công nghệ thay cho Bộ Công an; mức hỗ trợ làm việc tại TTDLQG là 1.000.000đ/ngày làm việc; văn bản yêu cầu khai thác trả lời trong 05 ngày làm việc; dữ liệu TTHC đồng bộ theo quý.",
        "Miễn lấy ý kiến Bộ Công an đối với dự án CSDL chuyên ngành vốn dưới 20 tỷ đồng; mức hỗ trợ tại TTDLQG là 700.000đ/ngày làm việc; yêu cầu khai thác trả lời trong 07 ngày làm việc; dữ liệu chủ đồng bộ theo tuần."
      ],
      answer: 0,
      citation: "Khoản 5 Điều 14; Khoản 2 Điều 22; Điểm c Khoản 4 Điều 23 và Điểm b Khoản 2 Điều 25 Nghị định số 165/2025/NĐ-CP",
      explanation: "NĐ 165/2025 quy định chính xác 04 mốc này: dự án xây dựng CSDLQG/CSDL chuyên ngành phải lấy ý kiến Bộ Công an (TTDLQG) (K5 Đ14); hỗ trợ 500.000đ/ngày làm việc cho nhân sự được huy động làm việc tại TTDLQG (K2 Đ22); trả lời văn bản yêu cầu khai thác dữ liệu trong 03 ngày làm việc (K4c Đ23); đồng bộ dữ liệu chủ/TTHC ngay khi cập nhật (K2b Đ25).",
      distractorMap: {
        1: "Sai cả 04 chi tiết: thiếu ý kiến BCA, sai mức 500.000đ, sai hạn 03 ngày LV và sai tần suất đồng bộ ngay khi cập nhật.",
        2: "Sai cơ quan lấy ý kiến chuyên môn CSDL (Bộ Công an/TTDLQG), sai mức 500.000đ, sai hạn 03 ngày LV và sai tần suất đồng bộ.",
        3: "Sai vì K5 Đ14 không miễn theo ngưỡng 20 tỷ đồng và sai cả ba con số 500.000đ – 03 ngày LV – đồng bộ ngay khi cập nhật."
      },
      memoryTip: "Bộ tứ NĐ 165: Dự án CSDLQG/CN lấy ý kiến BCA (TTDLQG) | Hỗ trợ 500k/ngày LV | Trả lời khai thác 03 ngày LV | Đồng bộ DL chủ/TTHC NGAY khi cập nhật."
    },
    {
      id: "V2A-078",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC12", "DOC14"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một công ty phân tích dữ liệu tại tỉnh Khánh Hòa đã tiến hành thu thập, tích lũy liên tục từ ngày 01/7/2025 đến tháng 10/2026 một tập dữ liệu thuộc Danh mục dữ liệu quan trọng (không phải dữ liệu cốt lõi) và chuẩn bị chuyển sang máy chủ đặt tại Singapore để xử lý mô hình học máy. Trước đó doanh nghiệp chưa từng lập hồ sơ đánh giá tác động chuyển dữ liệu xuyên biên giới. Căn cứ Điều 12 Nghị định số 165/2025/NĐ-CP, doanh nghiệp phải thực hiện thủ tục nào sau đây trước khi truyền dữ liệu?",
      options: [
        "Phải nộp hồ sơ đề nghị Bộ Công an thẩm định và chờ quyết định phê duyệt ĐẠT trong 10 ngày mới được phép chuyển dữ liệu sang Singapore.",
        "Được chuyển ngay lập tức sang Singapore mà không cần báo cáo vì không phải dữ liệu cốt lõi và có thể tự lưu hồ sơ nội bộ tại công ty.",
        "Phải chờ đến khi có yêu cầu kiểm tra của Công an tỉnh mới phải nộp hồ sơ đánh giá tác động, đồng thời nộp thêm hồ sơ đánh giá tác động riêng theo pháp luật bảo vệ dữ liệu cá nhân.",
        "Không cần văn bản chấp thuận trước của cơ quan có thẩm quyền nhưng bắt buộc phải lập và gửi bản chính hồ sơ đánh giá tác động chuyển, xử lý dữ liệu xuyên biên giới đến cơ quan có thẩm quyền trước ít nhất 15 ngày kể từ ngày dự kiến chuyển."
      ],
      answer: 3,
      citation: "Điều 12 và Khoản 2 Điều 16 Nghị định số 165/2025/NĐ-CP",
      explanation: "Theo Điều 12 NĐ 165/2025, cơ chế chuyển xuyên biên giới tách biệt rất rõ: chỉ DỮ LIỆU CỐT LÕI mới phải qua thẩm định 10 ngày (phức tạp ≤ 15 ngày) và có kết quả ĐẠT mới chuyển; còn DỮ LIỆU QUAN TRỌNG (tính tích lũy từ 01/7/2025) không cần chấp thuận trước nhưng bắt buộc gửi bản chính hồ sơ ĐGTĐ cho cơ quan có thẩm quyền trước 15 ngày (và K2 Đ16 miễn lập trùng ĐGTĐ theo pháp luật BVDLCN).",
      distractorMap: {
        0: "Sai vì nhầm thủ tục thẩm định 10 ngày chờ kết quả ĐẠT (áp dụng cho Dữ liệu cốt lõi) sang Dữ liệu quan trọng.",
        1: "Sai vì tự ý chuyển dữ liệu quan trọng ra nước ngoài mà không gửi bản chính ĐGTĐ trước 15 ngày là vi phạm Điều 12 NĐ 165 và bị phạt theo NĐ 363/2026.",
        2: "Sai ở cả hai vế: phải gửi trước 15 ngày trước khi chuyển (không chờ kiểm tra) và Khoản 2 Điều 16 quy định không phải lập thêm ĐGTĐ theo pháp luật BVDLCN."
      },
      memoryTip: "Phân biệt bẫy Đ12 NĐ 165: CỐT LÕI = Thẩm định 10 ngày + ĐẠT mới chuyển; QUAN TRỌNG = Không cần duyệt trước, nhưng gửi bản chính TRƯỚC 15 ngày!"
    },
    {
      id: "V2A-079",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC15"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "to-hop",
      question: "Xét các quy định về công khai dữ liệu mở tại Điều 10 Nghị định số 165/2025/NĐ-CP (đặt trong liên kết với Điều 27 Nghị định số 194/2025/NĐ-CP):\n(I) Cơ quan nhà nước thực hiện công khai dữ liệu mở ngay sau khi hoàn thành việc phân loại dữ liệu theo quy định.\n(II) Dữ liệu mở được công khai qua Cổng dữ liệu quốc gia, Cổng thông tin điện tử hoặc Cổng dữ liệu mở của cơ quan quản lý dữ liệu và các phương tiện điện tử phù hợp khác.\n(III) Danh mục dữ liệu mở theo Nghị định 194/2025 phải được rà soát hằng năm và cập nhật dữ liệu mở trong thời hạn không quá 03 tháng kể từ ngày công bố (trường hợp phát sinh mới hoặc thay đổi).\n(IV) Mọi tổ chức, cá nhân tải xuống và sử dụng dữ liệu mở của cơ quan nhà nước đều phải xin giấy phép khai thác riêng và nộp lệ phí tải tệp theo từng lượt truy cập.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 1,
      citation: "Điều 10 Nghị định số 165/2025/NĐ-CP và Khoản 2 Điều 27 Nghị định số 194/2025/NĐ-CP",
      explanation: "(I) đúng theo Điều 10 NĐ 165/2025 (công khai ngay sau phân loại); (II) đúng về các kênh công khai điện tử; (III) đúng theo điểm c Khoản 2 Điều 27 NĐ 194/2025 (rà soát hằng năm, cập nhật ≤ 03 tháng kể từ ngày công bố). (IV) sai hoàn toàn vì bản chất của dữ liệu mở là cho phép mọi tổ chức, cá nhân tự do truy cập, tải về, sử dụng, chia sẻ lại miễn phí mà không cần xin phép riêng.",
      distractorMap: {
        0: "Sai vì bỏ sót mốc rà soát hằng năm và cập nhật ≤ 03 tháng của dữ liệu mở tại điểm c Khoản 2 Điều 27 NĐ 194/2025 nêu ở (III).",
        2: "Sai vì đưa nhầm nhận định sai (IV) trái với bản chất mở/miễn phí của dữ liệu mở và bỏ sót (I).",
        3: "Sai vì dữ liệu mở không đòi hỏi giấy phép khai thác riêng hay thu lệ phí tải từng lượt."
      },
      memoryTip: "Dữ liệu mở: NĐ 165 Đ10 = công khai NGAY sau phân loại | NĐ 194 Đ27 = rà soát hằng năm, cập nhật ≤ 03 tháng, miễn phí/không xin phép."
    },
    {
      id: "V2A-080",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC12"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Khoản 6 Điều 8 Nghị định số 165/2025/NĐ-CP, chức danh nào sau đây KHÔNG thuộc nhóm 05 chức danh có thẩm quyền yêu cầu tổ chức, cá nhân cung cấp dữ liệu bắt buộc không cần sự đồng ý của chủ thể dữ liệu trong 04 trường hợp đặc biệt tại Khoản 2 Điều 18 Luật Dữ liệu?",
      options: [
        "Bộ trưởng Bộ Công an, Bộ trưởng Bộ Quốc phòng trong phạm vi nhiệm vụ, quyền hạn được giao.",
        "Thủ trưởng cơ quan chuyên môn nghiệp vụ có thẩm quyền thuộc Bộ Công an, Bộ Quốc phòng theo phân cấp.",
        "Giám đốc Công an tỉnh, thành phố trực thuộc trung ương đối với phạm vi địa bàn quản lý.",
        "Giám đốc Sở Khoa học và Công nghệ cấp tỉnh hoặc Chánh Thanh tra Sở Tài chính cấp tỉnh."
      ],
      answer: 3,
      citation: "Khoản 6 Điều 8 Nghị định số 165/2025/NĐ-CP",
      explanation: "Khoản 6 Điều 8 NĐ 165/2025 quy định 05 chức danh có thẩm quyền yêu cầu cung cấp dữ liệu bắt buộc gắn với hệ thống lực lượng Công an, Quân đội và lãnh đạo cấp có thẩm quyền bảo đảm QP-AN (trong đó có Giám đốc Công an cấp tỉnh), KHÔNG bao gồm Giám đốc Sở KH&CN hay Chánh Thanh tra Sở Tài chính.",
      distractorMap: {
        0: "Sai vì Bộ trưởng Bộ Công an và Bộ trưởng Bộ Quốc phòng là các chức danh đứng đầu có thẩm quyền tại Khoản 6 Điều 8.",
        1: "Sai vì Thủ trưởng đơn vị nghiệp vụ chuyên trách thuộc Bộ Công an, Bộ Quốc phòng thuộc nhóm chức danh được giao thẩm quyền tại Điều 8.",
        2: "Sai vì Giám đốc Công an cấp tỉnh nằm trực tiếp trong danh sách 05 chức danh có thẩm quyền tại Khoản 6 Điều 8 NĐ 165/2025."
      },
      memoryTip: "05 chức danh yêu cầu cung cấp DL bắt buộc (Đ8 K6 NĐ 165): gắn lực lượng QP-AN (có Giám đốc CA tỉnh), KHÔNG có Giám đốc Sở KH&CN!"
    },
    {
      id: "V2A-081",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC12", "DOC18"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "So với cơ chế bảo vệ dữ liệu trước khi có Luật Dữ liệu 60/2024 và Nghị định 165/2025/NĐ-CP (thường chỉ dựa vào quy định bảo vệ bí mật nhà nước hoặc dữ liệu cá nhân theo NĐ 13/2023/NĐ-CP), quy định mới tại Điều 13, Điều 16 và Điều 17 Nghị định số 165/2025/NĐ-CP bổ sung lớp nghĩa vụ quản trị – kỹ thuật nào đối với dữ liệu cốt lõi và dữ liệu quan trọng?",
      options: [
        "Xóa, hủy dữ liệu trong 72 giờ theo yêu cầu hợp lệ (hủy phải ghi đè/phá hủy vật lý không khôi phục); lưu hồ sơ ủy thác xử lý dữ liệu quan trọng ít nhất 03 năm; áp dụng nguyên tắc đặc quyền tối thiểu và lưu nhật ký xử lý tối thiểu 06 tháng; không phải lập trùng ĐGTĐ theo pháp luật bảo vệ dữ liệu cá nhân.",
        "Chỉ yêu cầu lưu nhật ký xử lý tối thiểu 30 ngày đối với dữ liệu cốt lõi và xóa dữ liệu theo thời hạn 15 ngày làm việc, còn việc ủy thác xử lý dữ liệu quan trọng không bắt buộc lưu hồ sơ hợp đồng.",
        "Gộp toàn bộ dữ liệu cốt lõi vào danh mục bí mật nhà nước mức Mật để quản lý chung theo Luật Bảo vệ bí mật nhà nước và bắt buộc lập đồng thời cả 02 hồ sơ đánh giá tác động chuyển dữ liệu ra nước ngoài.",
        "Chỉ áp dụng các biện pháp kỹ thuật đặc quyền tối thiểu và lưu nhật ký đối với cơ quan hành chính nhà nước ở trung ương, miễn áp dụng cho doanh nghiệp nhà nước và doanh nghiệp tư nhân."
      ],
      answer: 0,
      citation: "Điều 13; Khoản 2, Điểm a Khoản 3 Điều 16; Điểm a Khoản 4, Khoản 10 Điều 17 Nghị định số 165/2025/NĐ-CP",
      explanation: "NĐ 165/2025 thiết lập chuẩn bảo vệ chuyên biệt cho dữ liệu cốt lõi, dữ liệu quan trọng: thời hạn xóa/hủy 72 giờ (hủy không thể khôi phục), lưu hồ sơ ủy thác DL quan trọng ≥ 03 năm, đặc quyền tối thiểu (least privilege), lưu log ≥ 06 tháng, và tránh trùng lặp thủ tục khi miễn lập thêm ĐGTĐ theo pháp luật BVDLCN (K2 Đ16).",
      distractorMap: {
        1: "Sai toàn bộ mốc số (log phải ≥ 06 tháng chứ không phải 30 ngày; xóa/hủy là 72 giờ chứ không phải 15 ngày; hồ sơ ủy thác bắt buộc lưu ≥ 03 năm).",
        2: "Sai vì dữ liệu cốt lõi tách bạch khỏi BMNN (Đ4) và Khoản 2 Điều 16 miễn lập trùng ĐGTĐ theo pháp luật BVDLCN.",
        3: "Sai vì nghĩa vụ bảo vệ dữ liệu cốt lõi, dữ liệu quan trọng áp dụng cho mọi tổ chức, doanh nghiệp (cả trong và ngoài khu vực nhà nước) nắm giữ loại dữ liệu này."
      },
      memoryTip: "Lớp bảo vệ riêng của NĐ 165 (cho DL cốt lõi/quan trọng): 72h xóa/hủy + 3 năm hồ sơ ủy thác + Đặc quyền tối thiểu + Log ≥ 6 tháng + Không trùng ĐGTĐ BVDLCN."
    },
    {
      id: "V2A-082",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Khoản 1 và Khoản 2 Điều 25 Nghị định số 165/2025/NĐ-CP về cơ chế đồng bộ dữ liệu về Cơ sở dữ liệu tổng hợp quốc gia, phân loại tần suất đồng bộ nào sau đây là CHÍNH XÁC?",
      options: [
        "Dữ liệu chủ và dữ liệu giải quyết thủ tục hành chính đồng bộ định kỳ 01 quý/lần; dữ liệu thống kê tổng hợp đồng bộ theo thời gian thực ngay từng giây.",
        "Mọi loại dữ liệu tại bộ, ngành và địa phương đều chỉ phải kết xuất tệp tin sao lưu ngoại tuyến gửi về Trung tâm Dữ liệu quốc gia vào ngày 31/12 hằng năm.",
        "Dữ liệu chủ và dữ liệu phục vụ giải quyết thủ tục hành chính phải được đồng bộ ngay khi có phát sinh, cập nhật; các nhóm dữ liệu khác đồng bộ theo định kỳ hoặc theo yêu cầu cụ thể phù hợp kiến trúc kết nối.",
        "Chỉ dữ liệu của các bộ, cơ quan ngang bộ ở trung ương mới đồng bộ ngay khi cập nhật, còn dữ liệu thủ tục hành chính cấp tỉnh và cấp xã đồng bộ định kỳ 06 tháng/lần."
      ],
      answer: 2,
      citation: "Điểm b Khoản 2 Điều 25 Nghị định số 165/2025/NĐ-CP",
      explanation: "Điểm b Khoản 2 Điều 25 NĐ 165/2025 quy định rất rõ: nhóm dữ liệu chủ và dữ liệu phát sinh trong giải quyết TTHC phải được đồng bộ ngay khi cập nhật để bảo đảm dữ liệu 'đúng, đủ, sạch, sống' phục vụ khai báo một lần trên toàn quốc.",
      distractorMap: {
        0: "Sai vì đảo ngược tần suất: dữ liệu chủ và TTHC mới phải đồng bộ ngay khi cập nhật, không để dồn theo quý.",
        1: "Sai vì phương thức sao lưu ngoại tuyến cuối năm làm dữ liệu bị 'chết', mất khả năng tái sử dụng giải quyết TTHC trực tuyến.",
        3: "Sai vì dữ liệu TTHC phát sinh lớn nhất ở cấp tỉnh và cấp xã nên không có ngoại lệ đồng bộ chậm 06 tháng/lần."
      },
      memoryTip: "Đ25 K2b NĐ 165: Dữ liệu chủ & dữ liệu TTHC -> Đồng bộ NGAY KHI CẬP NHẬT!"
    },
    {
      id: "V2A-083",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC09", "DOC15", "DOC16"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sở Khoa học và Công nghệ tỉnh Khánh Hòa chuẩn bị trình UBND tỉnh phê duyệt Dự án đầu tư xây dựng mới Cơ sở dữ liệu chuyên ngành về Khoa học, công nghệ và đổi mới sáng tạo cấp tỉnh (sử dụng vốn đầu tư công 25 tỷ đồng). Khi phối hợp rà soát thủ tục chuẩn bị đầu tư theo Khoản 5 Điều 14 Nghị định số 165/2025/NĐ-CP kết hợp Điều 21 Nghị định số 194/2025/NĐ-CP và Điều 21 Nghị định số 278/2025/NĐ-CP, tổ hợp bước bắt buộc nào sau đây là ĐÚNG?",
      options: [
        "Chỉ cần thẩm định thiết kế cơ sở tại Sở KH&CN mà không cần lấy ý kiến Bộ Công an, đồng thời chỉ ban hành danh mục dữ liệu chia sẻ bắt buộc sau khi hệ thống vận hành chính thức 01 năm.",
        "Phải gửi lấy ý kiến của Bộ Công an (Trung tâm Dữ liệu quốc gia) đối với dự án xây dựng CSDL chuyên ngành; trong thiết kế cơ sở phải thể hiện mô hình dữ liệu khái niệm và hạng mục kết nối; đồng thời phải ban hành danh mục dữ liệu kết nối, chia sẻ bắt buộc ngay từ giai đoạn thiết kế cơ sở.",
        "Lập trực tiếp thiết kế 01 bước (vì tổng mức đầu tư 25 tỷ đồng nằm dưới ngưỡng 30 tỷ đồng); trong thiết kế cơ sở bỏ qua mô hình khái niệm để chỉ vẽ mô hình vật lý.",
        "Gửi lấy ý kiến của Bộ Tài chính thay cho Bộ Công an về kiến trúc cơ sở dữ liệu; và nếu không kết nối chia sẻ dữ liệu thì chỉ cần ghi chú trong biên bản nghiệm thu bàn giao dự án."
      ],
      answer: 1,
      citation: "Khoản 5 Điều 14 NĐ 165/2025/NĐ-CP; Điều 21 NĐ 194/2025/NĐ-CP và Khoản 1 Điều 21 NĐ 278/2025/NĐ-CP",
      explanation: "Chuỗi liên văn bản HP3 cực sắc bén: (1) K5 Đ14 NĐ 165/2025 bắt buộc dự án CSDLQG/CSDL chuyên ngành lấy ý kiến BCA (TTDLQG); (2) Đ21 NĐ 194/2025 yêu cầu TKCS có mô hình khái niệm và hạng mục kết nối (nếu không kết nối phải ghi trong quyết định chủ trương đầu tư); (3) K1 Đ21 NĐ 278/2025 bắt buộc ban hành danh mục kết nối, chia sẻ bắt buộc ngay từ giai đoạn thiết kế cơ sở. Ngoài ra dự án 25 tỷ > 20 tỷ nên phải thiết kế 02 bước theo NĐ 224/2026.",
      distractorMap: {
        0: "Sai vì bỏ qua nghĩa vụ lấy ý kiến BCA (TTDLQG) tại K5 Đ14 NĐ 165 và chậm ban hành danh mục chia sẻ bắt buộc (phải có từ TKCS theo K1 Đ21 NĐ 278).",
        2: "Sai vì ngưỡng thiết kế 01 bước tại K2 Đ42 NĐ 224 là ≤ 20 tỷ đồng (25 tỷ phải 02 bước) và Đ21 NĐ 194 yêu cầu TKCS phải có mô hình khái niệm (TKCT mới là logic và vật lý).",
        3: "Sai vì cơ quan cho ý kiến là BCA (TTDLQG), và trường hợp không kết nối dữ liệu phải ghi rõ ngay trong Quyết định chủ trương đầu tư (Đ21 NĐ 194)."
      },
      memoryTip: "Combo HP3 lập dự án CSDL chuyên ngành: Lấy ý kiến BCA/TTDLQG (NĐ 165) + TKCS có mô hình khái niệm (NĐ 194) + Ban hành danh mục chia sẻ từ TKCS (NĐ 278)!"
    },
    {
      id: "V2A-084",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC14", "DOC19"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một trung tâm dữ liệu chuyên ngành đang lưu trữ dữ liệu quan trọng phát hiện nhân sự quản trị CSDL vừa bị mất một ổ cứng di động chứa bản sao dữ liệu; đồng thời đơn vị vừa tiếp nhận yêu cầu hợp lệ xóa bỏ vĩnh viễn một tập dữ liệu đã hết thời hạn lưu trữ và đang rà soát kế hoạch diễn tập sự cố năm 2026. Áp dụng đồng thời Điều 13, Điều 17, Điều 19 Nghị định số 165/2025/NĐ-CP và Khoản 2 Điều 31 Nghị định số 331/2026/NĐ-CP, phương án xử lý nào sau đây là CHÍNH XÁC?",
      options: [
        "Chỉ cần bấm xóa tệp thông thường (Delete) trên giao diện quản trị trong vòng 07 ngày; báo cáo sự cố mất ổ cứng cho cơ quan chuyên trách trong vòng 10 ngày làm việc; và tổ chức diễn tập sự cố dữ liệu quan trọng 01 lần/năm.",
        "Hoàn thành xóa, hủy dữ liệu bằng ghi đè/phá hủy không thể khôi phục trong 72 giờ; lưu giữ nhật ký xử lý tối thiểu 03 tháng; và không cần báo cáo sự cố an ninh mạng vì chưa phát hiện tin tặc xâm nhập từ bên ngoài.",
        "Hủy dữ liệu bằng phần mềm miễn phí trong 48 giờ; tổ chức diễn tập sự cố dữ liệu quan trọng định kỳ 01 quý/lần; và chỉ báo cáo sự cố mất ổ cứng vào báo cáo tổng kết cuối năm trước ngày 25/12.",
        "Thực hiện xóa, hủy dữ liệu (bằng ghi đè hoặc phá hủy vật lý không khôi phục) trong thời hạn 72 giờ; duy trì nhật ký xử lý dữ liệu quan trọng tối thiểu 06 tháng và diễn tập sự cố 06 tháng/lần; đồng thời báo cáo sự cố an ninh mạng trong 72 giờ (thông báo ban đầu trong 24 giờ nếu nghiêm trọng, hoặc báo ngay nếu đe dọa ANQG/TTATXH)."
      ],
      answer: 3,
      citation: "Điều 13; Khoản 10 Điều 17; Khoản 8 Điều 19 NĐ 165/2025/NĐ-CP và Điểm d Khoản 2 Điều 31 NĐ 331/2026/NĐ-CP",
      explanation: "Kết hợp chính xác liên văn bản HP3+HP4: theo NĐ 165/2025, xóa/hủy (ghi đè/phá hủy vật lý không khôi phục) trong 72 giờ (Đ13), lưu log dữ liệu quan trọng ≥ 06 tháng (Đ17 K10), diễn tập sự cố dữ liệu cốt lõi/quan trọng 06 tháng/lần (Đ19 K8); theo điểm d Khoản 2 Điều 31 NĐ 331/2026, báo cáo sự cố an ninh mạng trong 72 giờ (thông báo ban đầu sự cố nghiêm trọng trong 24 giờ, báo ngay nếu xâm phạm ANQG/TTATXH/gián đoạn nghiêm trọng).",
      distractorMap: {
        0: "Sai cả ba điểm: bấm Delete không phải 'hủy' không khôi phục (và hạn 72h chứ không phải 07 ngày), báo cáo sự cố là 24h/72h (không phải 10 ngày), diễn tập DLQT là 06 tháng/lần.",
        1: "Sai thời hạn lưu log dữ liệu quan trọng (tối thiểu 06 tháng, không phải 03 tháng) và mất ổ cứng chứa dữ liệu quan trọng là sự cố an ninh dữ liệu/an ninh mạng phải báo cáo.",
        2: "Sai tần suất diễn tập (06 tháng/lần theo K8 Đ19 NĐ 165) và không được trì hoãn báo cáo sự cố đến kỳ báo cáo cuối năm 25/12."
      },
      memoryTip: "Liên văn bản HP3+HP4: NĐ 165 (72h xóa/hủy, log ≥6th, diễn tập 6th/lần) + NĐ 331 Đ31 K2d (sự cố báo 72h / nghiêm trọng 24h / ANQG báo ngay)!"
    },
    {
      id: "V2A-085",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: ["DOC12"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "to-hop",
      question: "Xét các quy định chung về phạm vi, đối tượng, thời hiệu và hình thức chế tài tại Điều 1, Điều 2, Điều 3 và Điều 4 Nghị định số 363/2026/NĐ-CP (hiệu lực từ ngày 11/11/2026):\n(I) Nghị định 363/2026/NĐ-CP không điều chỉnh các hành vi vi phạm hành chính thuộc phạm vi điều chỉnh của Nghị định xử phạt VPHC trong lĩnh vực an ninh mạng và bảo vệ dữ liệu cá nhân.\n(II) Thời hiệu xử phạt vi phạm hành chính trong lĩnh vực dữ liệu là 01 năm; nếu cố tình trốn tránh, cản trở việc xử phạt thì thời hiệu được tính lại kể từ thời điểm chấm dứt hành vi trốn tránh, cản trở.\n(III) Hệ thống chế tài gồm 02 hình thức xử phạt chính (Cảnh cáo, Phạt tiền), 06 hình thức xử phạt bổ sung (trong đó có trục xuất người nước ngoài) và 18 nhóm biện pháp khắc phục hậu quả.\n(IV) Cán bộ, công chức, viên chức thực hiện hành vi vi phạm khi đang thi hành công vụ và thuộc nhiệm vụ công vụ vẫn bị xử phạt tiền như cá nhân theo Chương II Nghị định 363/2026.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III).",
        "Chỉ (I) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 0,
      citation: "Khoản 2 Điều 1; Khoản 5 Điều 2; Khoản 1, 5 Điều 3 và Điều 4 Nghị định số 363/2026/NĐ-CP",
      explanation: "(I) đúng theo K2 Đ1; (II) đúng theo K1 và K5 Đ3; (III) đúng theo Đ4 (02 phạt chính, 06 phạt bổ sung từ điểm a đến e K2, 18 biện pháp KPHQ từ điểm a đến s K3). (IV) sai vì Khoản 5 Điều 2 quy định rõ CBCCVC thực hiện hành vi vi phạm thuộc công vụ khi đang thi hành công vụ và cơ quan nhà nước vi phạm thuộc nhiệm vụ QLNN thì KHÔNG bị xử phạt VPHC theo Nghị định này mà xử lý theo quy định pháp luật có liên quan.",
      distractorMap: {
        1: "Sai vì bỏ sót quy định chính xác về thời hiệu 01 năm và quy tắc tính lại khi trốn tránh tại Điều 3 nêu ở (II).",
        2: "Sai vì đưa nhầm nhận định sai (IV) trái với Khoản 5 Điều 2 và bỏ sót ranh giới phạm vi điều chỉnh tại (I).",
        3: "Sai vì Khoản 5 Điều 2 loại trừ rõ trường hợp CBCCVC thi hành công vụ và CQNN thực hiện nhiệm vụ QLNN khỏi diện phạt tiền VPHC."
      },
      memoryTip: "NĐ 363/2026: Trừ ANM & BVDLCN (Đ1 K2) | Thời hiệu 1 năm | 2 chính – 6 bổ sung – 18 KPHQ | CBCCVC thi hành công vụ không phạt VPHC (Đ2 K5)."
    },
    {
      id: "V2A-086",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Khoản 2 Điều 6 Nghị định số 363/2026/NĐ-CP, mức phạt tiền quy định tại Chương II là mức áp dụng cho cá nhân (tổ chức phạt gấp 02 lần), NGOẠI TRỪ đúng 05 điều, khoản nào sau đây đã quy định sẵn mức phạt tiền áp dụng trực tiếp cho TỔ CHỨC?",
      options: [
        "Điều 7, Điều 8, Điều 11, Điều 12 và Điều 25 của Nghị định.",
        "Khoản 1 Điều 7, Điều 10, Điều 15, Điều 18 và Điều 23 của Nghị định.",
        "Điểm b Khoản 1 Điều 8, Điều 9, Điều 10, Khoản 2 Điều 13 và Khoản 4 Điều 16 của Nghị định.",
        "Điểm a Khoản 1 Điều 8, Điều 9, Điều 12, Điều 17 và Điều 26 của Nghị định."
      ],
      answer: 2,
      citation: "Khoản 2 Điều 6 Nghị định số 363/2026/NĐ-CP",
      explanation: "Khoản 2 Điều 6 NĐ 363/2026/NĐ-CP liệt kê cực kỳ chính xác 05 ngoại lệ mức phạt tại Chương II áp dụng trực tiếp cho tổ chức (không nhân đôi thêm): (1) điểm b Khoản 1 Điều 8; (2) Điều 9 (phân loại dữ liệu); (3) Điều 10 (lưu trữ dữ liệu); (4) Khoản 2 Điều 13 (kết nối, chia sẻ bắt buộc); (5) Khoản 4 Điều 16.",
      distractorMap: {
        0: "Sai vì các Điều 7, 11, 12, 25 đều quy định mức phạt cơ sở cho cá nhân (tổ chức vi phạm sẽ bị nhân đôi mức phạt).",
        1: "Sai vì chỉ đúng Điều 10, còn Khoản 1 Điều 7, Điều 15, Điều 18 và Điều 23 đều tính theo mức cá nhân trước khi nhân đôi cho tổ chức.",
        3: "Sai vì nhầm điểm a (đúng là điểm b K1 Đ8), còn Điều 12, Điều 17, Điều 26 không nằm trong danh sách 05 ngoại lệ của Khoản 2 Điều 6."
      },
      memoryTip: "5 ngoại lệ tổ chức KHÔNG nhân đôi tại K2 Đ6 NĐ 363: Đ8(K1b) – Đ9 – Đ10 – Đ13(K2) – Đ16(K4)!"
    },
    {
      id: "V2A-087",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: ["DOC12", "DOC16"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các hành vi vi phạm và hình thức xử phạt cụ thể tại Chương II Nghị định số 363/2026/NĐ-CP:\n(I) Phân quyền truy cập, truy xuất dữ liệu không đúng quy trình, không có phê duyệt hoặc không ghi nhật ký truy cập dữ liệu bị áp dụng hình thức phạt CẢNH CÁO theo Khoản 1 Điều 12.\n(II) Mã hóa dữ liệu thuộc phạm vi bí mật nhà nước nhưng không sử dụng mật mã cơ yếu bị phạt tiền từ 60 triệu đến 100 triệu đồng (mức cá nhân) theo điểm c Khoản 3 Điều 18.\n(III) Tổ chức cung cấp dịch vụ sàn dữ liệu không bảo đảm hệ thống đạt an ninh mạng cấp độ 3 (40–60 triệu), không xóa dữ liệu thử nghiệm trong 24 giờ hoặc không lưu vết truy xuất tối thiểu 10 năm (60–80 triệu) đều bị xử phạt tại Điều 23.\n(IV) Hộ kinh doanh và hộ gia đình vi phạm hành chính trong lĩnh vực dữ liệu bị áp dụng mức phạt tiền gấp 02 lần cá nhân như doanh nghiệp.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 1,
      citation: "Khoản 3 Điều 2; Khoản 1 Điều 12; Điểm c Khoản 3 Điều 18 và Khoản 2, 3 Điều 23 Nghị định số 363/2026/NĐ-CP",
      explanation: "(I) đúng theo K1 Đ12 (phạt cảnh cáo); (II) đúng theo điểm c K3 Đ18 (60–100 triệu đối với cá nhân); (III) đúng theo điểm h K2 và điểm k, m K3 Đ23 (sàn dữ liệu không đạt cấp độ 3, không xóa dữ liệu thử nghiệm trong 24h, không lưu truy vết ≥ 10 năm). (IV) sai vì Khoản 3 Điều 2 quy định hộ kinh doanh, hộ gia đình, cộng đồng dân cư bị áp dụng mức phạt tiền đối với CÁ NHÂN (không nhân đôi).",
      distractorMap: {
        0: "Sai vì bỏ sót các quy định đặc thù rất quan trọng đối với Sàn dữ liệu tại Điều 23 nêu ở (III).",
        2: "Sai vì đưa nhầm nhận định sai (IV) trái với Khoản 3 Điều 2 và bỏ sót hình thức phạt cảnh cáo tại (I).",
        3: "Sai vì Khoản 3 Điều 2 xác định rõ hộ kinh doanh, hộ gia đình áp dụng mức phạt như cá nhân, không nhân đôi như tổ chức."
      },
      memoryTip: "NĐ 363: HKD/HGĐ = mức cá nhân | Đ12 K1 = Cảnh cáo | Đ18 K3c = BMNN không dùng mật mã cơ yếu (60–100tr) | Đ23 Sàn DL = cấp độ 3, xóa DL thử 24h, lưu vết ≥10 năm."
    },
    {
      id: "V2A-088",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: ["DOC12"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "So với thời kỳ trước khi có Luật Dữ liệu 60/2024 và Nghị định 363/2026/NĐ-CP (khi các vi phạm về dữ liệu thường phải xử phạt gián tiếp qua Nghị định 15/2020/NĐ-CP lĩnh vực bưu chính – viễn thông – CNTT), điểm tiến bộ đột phá về 'thi hành biện pháp tịch thu, xóa, tiêu hủy phần mềm, dữ liệu vi phạm' tại Điều 5 Nghị định số 363/2026/NĐ-CP là gì?",
      options: [
        "Cho phép người có thẩm quyền phá hủy vật lý toàn bộ máy chủ chứa cơ sở dữ liệu hợp pháp của doanh nghiệp mà không cần lập biên bản hay trích xuất chứng cứ.",
        "Cấm hoàn toàn việc xử phạt vi phạm hành chính trên môi trường điện tử để bảo đảm mọi biên bản và quyết định xử phạt đều phải ký trực tiếp bằng giấy.",
        "Bãi bỏ biện pháp tịch thu dữ liệu số vì dữ liệu không phải là tài sản hữu hình, chỉ áp dụng hình thức phạt tiền đơn thuần đối với vi phạm dữ liệu.",
        "Quy định chặt quy trình lập biên bản ghi nhận tên, loại, dung lượng, định dạng, vị trí lưu trữ, mã định danh, mã băm (hash) và sao lưu niêm phong trước khi xóa/tiêu hủy; chỉ xóa trong phạm vi cần thiết không làm hỏng dữ liệu hợp pháp; đồng thời cho phép thực hiện thủ tục xử phạt trên môi trường điện tử."
      ],
      answer: 3,
      citation: "Khoản 2, 3, 4, 6 và Khoản 7 Điều 5 Nghị định số 363/2026/NĐ-CP",
      explanation: "Điều 5 NĐ 363/2026/NĐ-CP lần đầu chuẩn hóa kỹ thuật số hóa trong thực thi xử phạt dữ liệu: trước khi xóa/tiêu hủy/làm mất khả năng truy cập phải lập biên bản ghi nhận tên, loại, dung lượng, định dạng, vị trí lưu trữ, mã định danh, mã băm (hash), sao lưu niêm phong khi cần (K4); xóa trong phạm vi cần thiết không gây hư hại dữ liệu hợp pháp (K3); và quy định xử phạt VPHC trên môi trường điện tử (K7).",
      distractorMap: {
        0: "Sai vì Khoản 3 yêu cầu không làm mất, hư hỏng dữ liệu hợp pháp và Khoản 4 bắt buộc lập biên bản ghi mã băm, sao lưu niêm phong trước khi xóa.",
        1: "Sai vì Khoản 7 Điều 5 khẳng định rõ việc lập biên bản, xác minh, gửi nhận quyết định xử phạt được thực hiện trên môi trường điện tử.",
        2: "Sai vì Khoản 1 và Khoản 2 Điều 5 quy định rõ cơ chế tịch thu phần mềm, dữ liệu là tang vật/sản phẩm trực tiếp của hành vi vi phạm."
      },
      memoryTip: "Điều 5 NĐ 363 (điểm cực hiện đại): Biên bản ghi mã băm (hash) + Không làm hỏng DL hợp pháp + Xử phạt VPHC trên môi trường điện tử!"
    },
    {
      id: "V2A-089",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 27 và Điều 28 Nghị định số 363/2026/NĐ-CP (phù hợp mô hình chính quyền địa phương 2 cấp), nhóm chức danh nào sau đây có thẩm quyền áp dụng hình thức xử phạt bổ sung 'TRỤC XUẤT' đối với người nước ngoài vi phạm hành chính trong lĩnh vực dữ liệu?",
      options: [
        "Trưởng phòng Quản lý xuất nhập cảnh thuộc Công an cấp tỉnh; Giám đốc Công an cấp tỉnh; và Cục trưởng Cục Quản lý xuất nhập cảnh.",
        "Chủ tịch UBND cấp tỉnh; Giám đốc Trung tâm Dữ liệu quốc gia; và Cục trưởng Cục An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao.",
        "Chủ tịch UBND cấp xã; Trưởng Công an cấp xã; và Chánh Thanh tra Công an cấp tỉnh trong phạm vi địa bàn quản lý.",
        "Chánh Thanh tra Bộ Công an; Chánh Thanh tra Bộ Quốc phòng; và Cục trưởng Cục Cảnh sát quản lý hành chính về trật tự xã hội."
      ],
      answer: 0,
      citation: "Khoản 4, Khoản 5 và Khoản 7 Điều 28 Nghị định số 363/2026/NĐ-CP",
      explanation: "Đối chiếu kỹ Điều 27, 28, 29 NĐ 363/2026: chỉ có đúng 03 chức danh trong lực lượng CAND được giao quyền quyết định hình thức xử phạt trục xuất là: (1) Trưởng phòng Quản lý xuất nhập cảnh CA cấp tỉnh (K4 Đ28); (2) Giám đốc Công an cấp tỉnh (K5đ Đ28); và (3) Cục trưởng Cục Quản lý xuất nhập cảnh (K7 Đ28). Chủ tịch UBND cấp tỉnh, Giám đốc TTDLQG, Cục trưởng C06, A05 hay Chánh Thanh tra đều KHÔNG có thẩm quyền trục xuất.",
      distractorMap: {
        1: "Sai vì Chủ tịch UBND tỉnh (K2 Đ27), Giám đốc TTDLQG và Cục trưởng Cục ANM (K6 Đ28) tuy phạt tiền đến trần 100/200 triệu nhưng không có quyền trục xuất.",
        2: "Sai vì các chức danh cấp xã và Chánh Thanh tra CA tỉnh hoàn toàn không có thẩm quyền áp dụng hình thức trục xuất.",
        3: "Sai vì Chánh Thanh tra BCA/BQP (K4 Đ29) và Cục trưởng C06 (K6 Đ28) không có thẩm quyền quyết định trục xuất."
      },
      memoryTip: "Thẩm quyền TRỤC XUẤT (Đ28 NĐ 363): Đúng 3 người = Trưởng phòng QLXNC CA tỉnh + Giám đốc CA tỉnh + Cục trưởng Cục QLXNC!"
    },
    {
      id: "V2A-090",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét thẩm quyền phạt tiền tối đa (cá nhân / tổ chức) theo các Điều 27, 28, 29 và 30 Nghị định số 363/2026/NĐ-CP:\n(I) Chiến sĩ Công an nhân dân đang thi hành công vụ và Thanh tra viên Bộ Công an, Bộ Quốc phòng, Cơ yếu Chính phủ: phạt tiền đến 10 triệu (cá nhân) / 20 triệu (tổ chức).\n(II) Chủ tịch UBND cấp xã, Trưởng Công an cấp xã và Trưởng đoàn thanh tra của Thanh tra Công an cấp tỉnh: phạt tiền đến 50 triệu (cá nhân) / 100 triệu (tổ chức).\n(III) Trưởng phòng nghiệp vụ TTDLQG, Trưởng phòng PC06/PA05 CA tỉnh, Chánh Thanh tra CA tỉnh và Trưởng đoàn kiểm tra do Bộ trưởng thành lập: phạt tiền đến 80 triệu (cá nhân) / 160 triệu (tổ chức).\n(IV) Chủ tịch UBND cấp tỉnh, Giám đốc Công an cấp tỉnh, Giám đốc TTDLQG và Chánh Thanh tra Bộ Công an, Bộ Quốc phòng: phạt tiền đến 100 triệu (cá nhân) / 200 triệu (tổ chức).\nTổ hợp các bậc thẩm quyền ĐÚNG là:",
      options: [
        "Chỉ (I) và (IV).",
        "Chỉ (I), (II) và (IV).",
        "(I), (II), (III) và (IV).",
        "Chỉ (II) và (III)."
      ],
      answer: 2,
      citation: "Điều 27, Điều 28, Điều 29 và Điều 30 Nghị định số 363/2026/NĐ-CP",
      explanation: "Cả 04 nấc thang thẩm quyền phạt tiền trong NĐ 363/2026 đều chuẩn xác tuyệt đối: 10/20 triệu (Chiến sĩ CAND, Thanh tra viên) -> 50/100 triệu (CT UBND xã, Trưởng CA xã, Trưởng đoàn TT CA tỉnh, Trưởng đoàn KT do Thủ trưởng đơn vị thuộc bộ lập) -> 80/160 triệu (Trưởng phòng TTDLQG/PC06/PA05, Chánh TT CA tỉnh, Trưởng đoàn KT do Bộ trưởng lập) -> 100/200 triệu (CT UBND tỉnh, GĐ CA tỉnh, GĐ TTDLQG, Cục trưởng C06/A05/A08, Chánh TT BCA/BQP).",
      distractorMap: {
        0: "Sai vì bỏ sót nấc 50/100 triệu của cấp xã tại (II) và nấc 80/160 triệu của Trưởng phòng/Chánh TT tỉnh tại (III).",
        1: "Sai vì bỏ sót nấc thẩm quyền 80/160 triệu được quy định chi tiết tại K3 Đ28, K3 Đ29 và K2 Đ30 nêu ở (III).",
        3: "Sai vì bỏ sót nấc cơ sở 10/20 triệu tại (I) và nấc trần tối đa 100/200 triệu tại (IV)."
      },
      memoryTip: "4 nấc tiền phạt NĐ 363 (CN/TC): 10/20tr (Chiến sĩ/TTV) -> 50/100tr (Xã/Trưởng đoàn TT tỉnh) -> 80/160tr (Trưởng phòng/Chánh TT tỉnh/Đoàn KT Bộ trưởng) -> 100/200tr (Tỉnh/GĐ/Cục/Chánh TT Bộ)."
    },
    {
      id: "V2A-091",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: ["DOC12", "DOC13"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Qua kiểm tra tại một doanh nghiệp công nghệ tư nhân ở phường Nha Trang (tỉnh Khánh Hòa), cơ quan chức năng phát hiện doanh nghiệp này thực hiện hành vi 'không thực hiện phân loại dữ liệu theo quy định của pháp luật' (Điều 9 NĐ 363/2026, khung 30–50 triệu đồng) và 'tự ý sao chép, lưu trữ dữ liệu quan trọng sang máy chủ đặt ngoài lãnh thổ Việt Nam trái quy định' (điểm c Khoản 2 Điều 10 NĐ 363/2026, khung 30–70 triệu đồng). Căn cứ Khoản 2 Điều 6, Điều 9, Điều 10 và Điều 27, 28 Nghị định số 363/2026/NĐ-CP, nhận định nào về mức phạt và thẩm quyền xử phạt là CHÍNH XÁC?",
      options: [
        "Cả hai hành vi phải nhân đôi khung phạt tiền thành 60–100 triệu đồng và 60–140 triệu đồng vì đối tượng vi phạm là doanh nghiệp (tổ chức), nên chỉ Giám đốc Công an tỉnh hoặc Chủ tịch UBND tỉnh mới đủ thẩm quyền xử phạt.",
        "Vì Điều 9 và Điều 10 thuộc nhóm 05 ngoại lệ đã quy định sẵn mức phạt áp dụng cho TỔ CHỨC nên KHÔNG nhân đôi (giữ nguyên khung 30–50 triệu và 30–70 triệu đồng); Chủ tịch UBND phường hoặc Trưởng Công an phường (thẩm quyền đến 100 triệu đồng đối với tổ chức) đều đủ thẩm quyền xử phạt tiền cả hai hành vi này.",
        "Hành vi không phân loại dữ liệu giữ nguyên 30–50 triệu nhưng hành vi lưu trữ dữ liệu quan trọng ở nước ngoài phải nhân đôi thành 60–140 triệu đồng, vượt thẩm quyền của cấp xã.",
        "Chỉ áp dụng hình thức phạt cảnh cáo và buộc xóa dữ liệu vì đây là doanh nghiệp tư nhân không phải cơ quan nhà nước."
      ],
      answer: 1,
      citation: "Khoản 2 Điều 6; Điều 9; Điểm c Khoản 2 Điều 10; Khoản 1 Điều 27 và Khoản 2 Điều 28 Nghị định số 363/2026/NĐ-CP",
      explanation: "Bẫy cực tinh vi của Khoản 2 Điều 6 NĐ 363/2026! Cả Điều 9 (30–50 triệu) và Điều 10 (30–70 triệu) đều là 02 trong 05 ngoại lệ quy định sẵn mức phạt cho TỔ CHỨC (không nhân đôi!). Do mức tối đa của từng hành vi đối với tổ chức lần lượt là 50 triệu và 70 triệu (đều ≤ 100 triệu đồng), nên Chủ tịch UBND cấp xã/phường (K1 Đ27) và Trưởng Công an cấp xã/phường (K2 Đ28) — vốn có thẩm quyền phạt tổ chức đến 100 triệu đồng — đều đủ thẩm quyền xử phạt!",
      distractorMap: {
        0: "Sai vì mắc bẫy nhân đôi cho tổ chức tại Điều 9 và Điều 10 vốn đã nằm trong 05 ngoại lệ của Khoản 2 Điều 6.",
        2: "Sai vì cả Điều 9 và toàn bộ Điều 10 đều nằm trong danh sách ngoại lệ tổ chức tại Khoản 2 Điều 6, nên Điều 10 cũng không nhân đôi.",
        3: "Sai vì cả hai hành vi đều bị phạt tiền và áp dụng biện pháp khắc phục hậu quả theo Điều 9, Điều 10 (áp dụng cho cả doanh nghiệp tư nhân tại điểm b K2 Đ2)."
      },
      memoryTip: "Bẫy siêu kinh điển NĐ 363: Đ9 & Đ10 là mức TỔ CHỨC sẵn (không ×2) -> 50tr & 70tr đều ≤ 100tr (trần phạt tổ chức của CT UBND xã & Trưởng CA xã)!"
    },
    {
      id: "V2A-092",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: ["DOC12"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điều 25 và Điều 26 Nghị định số 363/2026/NĐ-CP về xử phạt vi phạm liên quan đến Quỹ Phát triển dữ liệu quốc gia và hoạt động thử nghiệm có kiểm soát (sandbox dữ liệu), quy định nào sau đây là ĐÚNG?",
      options: [
        "Tổ chức sử dụng vốn hỗ trợ của Quỹ Phát triển dữ liệu quốc gia sai mục đích chỉ bị nhắc nhở rút kinh nghiệm, không bị đình chỉ tham gia chương trình hay buộc hoàn trả vốn.",
        "Chủ thể triển khai thử nghiệm có kiểm soát sử dụng sản phẩm thử nghiệm xử lý dữ liệu cốt lõi, dữ liệu quan trọng sai phạm vi chỉ bị phạt tiền từ 10 đến 20 triệu đồng và không bị tước Giấy chứng nhận.",
        "Hành vi không thực hiện báo cáo định kỳ trong hoạt động thử nghiệm có kiểm soát bị áp dụng ngay khung phạt cao nhất từ 80 đến 100 triệu đồng và trục xuất người đại diện.",
        "Sử dụng vốn của Quỹ Phát triển dữ liệu quốc gia sai mục đích bị phạt 40–60 triệu đồng (mức cá nhân), đình chỉ tham gia chương trình Quỹ 03–06 tháng và buộc hoàn trả vốn; còn xử lý dữ liệu cốt lõi, quan trọng sai phạm vi trong thử nghiệm có kiểm soát bị phạt 60–80 triệu đồng (mức cá nhân), tước Giấy chứng nhận 03–12 tháng và buộc xóa, tiêu hủy dữ liệu trái quy định."
      ],
      answer: 3,
      citation: "Khoản 2, 3, 4 Điều 25 và Khoản 4, 5, 6 Điều 26 Nghị định số 363/2026/NĐ-CP",
      explanation: "Điều 25 NĐ 363/2026 quy định sử dụng vốn Quỹ sai mục đích bị phạt 40–60 triệu đồng (K2a), đình chỉ tham gia chương trình Quỹ 03–06 tháng (K3) và buộc hoàn trả khoản vốn đã dùng sai (K4b). Điều 26 quy định xử lý dữ liệu cốt lõi/quan trọng sai phạm vi trong thử nghiệm có kiểm soát bị phạt 60–80 triệu đồng (K4a), tước Giấy chứng nhận 03–12 tháng (K5a), đình chỉ hoạt động dữ liệu/CSDL và buộc xóa, tiêu hủy dữ liệu thu thập trái phép (K6a).",
      distractorMap: {
        0: "Sai vì Điều 25 quy định đủ cả phạt tiền 40–60 triệu (nhân đôi với tổ chức), đình chỉ 03–06 tháng và buộc hoàn trả vốn cho Quỹ.",
        1: "Sai khung phạt và phạt bổ sung: hành vi tại điểm a K4 Đ26 chịu khung 60–80 triệu (cá nhân), tước Giấy chứng nhận 03–12 tháng và tịch thu tang vật.",
        2: "Sai vì không báo cáo định kỳ thử nghiệm có kiểm soát chỉ thuộc khung nhẹ nhất 10–20 triệu tại điểm b Khoản 1 Điều 26."
      },
      memoryTip: "Đ25 (Quỹ DL): dùng sai mục đích = 40–60tr + đình chỉ 3–6th + hoàn trả vốn. Đ26 (Sandbox DL): xử lý DLCL/QT sai = 60–80tr + tước GCN 3–12th + xóa DL."
    },
    {
      id: "V2A-093",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "Để bảo đảm hiệu lực cưỡng chế thực thi kết nối, chia sẻ dữ liệu bắt buộc theo Nghị định 278/2025/NĐ-CP và Từ điển dữ liệu dùng chung tại Quyết định 2439/QĐ-TTg (khắc phục tình trạng 'có lệnh nhưng không có chế tài' của thời kỳ Nghị định 47/2020/NĐ-CP), Khoản 2 Điều 13 và Khoản 4 Điều 4 Nghị định số 363/2026/NĐ-CP đã thiết kế cơ chế chế tài đặc thù nào?",
      options: [
        "Phạt tiền từ 60 đến 80 triệu đồng (mức áp dụng trực tiếp cho tổ chức thuộc diện K2 Đ2) đối với hành vi không thực hiện, cố ý trì hoãn chia sẻ dữ liệu bắt buộc hoặc không tuân thủ Từ điển dữ liệu dùng chung; đồng thời nếu áp dụng đình chỉ hoạt động với tổ chức vận hành CSDL phục vụ QLNN/DVC thiết yếu thì vẫn phải bảo đảm duy trì các hoạt động công vụ không liên quan trực tiếp đến hành vi vi phạm.",
        "Bãi bỏ hoàn toàn hình thức phạt tiền đối với vi phạm chia sẻ dữ liệu bắt buộc và chuyển sang cắt toàn bộ đường truyền Internet của cơ quan vi phạm trong 12 tháng không cần duy trì dịch vụ công.",
        "Áp dụng mức phạt tiền cố định 200 triệu đồng cho mọi cán bộ kỹ thuật chậm kết nối dữ liệu và cho phép ngừng toàn bộ dịch vụ công trực tuyến của địa phương trong thời gian đình chỉ.",
        "Chỉ áp dụng hình thức nhắc nhở bằng văn bản đối với hành vi không tuân thủ Từ điển dữ liệu dùng chung vì Quyết định 2439/QĐ-TTg là văn bản cá biệt không có chế tài xử phạt."
      ],
      answer: 0,
      citation: "Khoản 4 Điều 4; Khoản 2 Điều 6 và Khoản 2 Điều 13 Nghị định số 363/2026/NĐ-CP",
      explanation: "Khoản 2 Điều 13 NĐ 363/2026 (thuộc 05 ngoại lệ tổ chức tại K2 Đ6) quy định phạt tiền từ 60 đến 80 triệu đồng đối với tổ chức thuộc K2 Đ2 vi phạm nghĩa vụ kết nối, chia sẻ bắt buộc hoặc sai Từ điển dữ liệu dùng chung. Đặc biệt, Khoản 4 Điều 4 bảo đảm nguyên tắc nhân văn và liên tục công vụ: khi đình chỉ hoạt động tổ chức vận hành CSDL phục vụ QLNN/DVC thiết yếu, vẫn phải duy trì các hoạt động QLNN, DVC và thiết yếu không liên quan trực tiếp đến vi phạm.",
      distractorMap: {
        1: "Sai vì Đ13 K2 phạt tiền 60–80 triệu và K4 Đ4 cấm làm gián đoạn dịch vụ công, hoạt động thiết yếu không liên quan vi phạm.",
        2: "Sai mức phạt (trần cá nhân 100 triệu, không phạt cá nhân 200 triệu) và trái quy định duy trì dịch vụ công tại Khoản 4 Điều 4.",
        3: "Sai vì NĐ 363/2026 đã luật hóa chế tài phạt tiền 60–80 triệu đồng trực tiếp cho hành vi không tuân thủ Từ điển dữ liệu dùng chung."
      },
      memoryTip: "K2 Đ13 NĐ 363: Không/trì hoãn chia sẻ bắt buộc hoặc sai Từ điển DLDC = 60–80tr (tổ chức). K4 Đ4: Đình chỉ CSDL công vụ vẫn PHẢI duy trì DVC thiết yếu!"
    },
    {
      id: "V2A-094",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: ["DOC12", "DOC13"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một đơn vị sự nghiệp công lập thuộc tỉnh Khánh Hòa thực hiện hợp đồng dịch vụ tư vấn dữ liệu thương mại có thu (ngoài nhiệm vụ quản lý nhà nước được giao) đã bị Đoàn kiểm tra do Bộ trưởng Bộ Công an thành lập phát hiện hành vi 'cố ý khai thác dữ liệu ngoài phạm vi được giao gây ảnh hưởng quyền, lợi ích hợp pháp của tổ chức khác' (điểm a Khoản 1 Điều 11 NĐ 363/2026, khung 20–40 triệu đồng đối với cá nhân). Khẳng định nào sau đây ĐÚNG về tư cách bị xử phạt, mức phạt tiền và thẩm quyền của Trưởng đoàn kiểm tra?",
      options: [
        "Đơn vị sự nghiệp công lập được miễn xử phạt hành chính hoàn toàn theo Khoản 5 Điều 2 vì là đơn vị thuộc Nhà nước; Trưởng đoàn kiểm tra không có thẩm quyền xử phạt mà phải chuyển hồ sơ về UBND tỉnh.",
        "Đơn vị sự nghiệp công lập bị xử phạt như tổ chức với mức 20–40 triệu đồng (không nhân đôi); Trưởng đoàn kiểm tra chỉ được phạt tối đa 50 triệu đồng và có thể ra quyết định xử phạt cả sau khi kết thúc đợt kiểm tra 30 ngày.",
        "Đơn vị sự nghiệp công lập thuộc đối tượng tổ chức bị xử phạt (điểm d Khoản 2 Điều 2) với khung phạt tiền gấp 02 lần cá nhân là 40–80 triệu đồng; Trưởng đoàn kiểm tra do Bộ trưởng thành lập có thẩm quyền phạt tiền tổ chức đến 160 triệu đồng (theo K2 Đ30 dẫn chiếu K3 Đ29) và chỉ được xử phạt trong thời hạn kiểm tra.",
        "Đơn vị sự nghiệp công lập bị xử phạt ở khung 80–160 triệu đồng; Trưởng đoàn kiểm tra có toàn quyền áp dụng cả hình thức xử phạt bổ sung trục xuất và đình chỉ vĩnh viễn hoạt động của đơn vị."
      ],
      answer: 2,
      citation: "Điểm d Khoản 2 Điều 2; Khoản 2 Điều 6; Điều 11; Khoản 3 Điều 29 và Khoản 2, 3 Điều 30 Nghị định số 363/2026/NĐ-CP",
      explanation: "Phân tích từng lớp pháp lý cực chuẩn: (1) Đơn vị sự nghiệp công lập thuộc điểm d Khoản 2 Điều 2 là TỔ CHỨC bị xử phạt (chỉ cơ quan nhà nước thực hiện nhiệm vụ QLNN mới thuộc ngoại lệ K5 Đ2); (2) Điều 11 không nằm trong 05 ngoại lệ của K2 Đ6 nên mức phạt tổ chức nhân đôi thành 40–80 triệu đồng; (3) Theo K2 Đ30, Trưởng đoàn kiểm tra do Bộ trưởng thành lập có thẩm quyền theo K3 Đ29 (phạt tiền tổ chức đến 160 triệu đồng, đình chỉ có thời hạn), và K3 Đ30 giới hạn việc xử phạt chỉ thực hiện trong thời hạn kiểm tra.",
      distractorMap: {
        0: "Sai vì điểm d Khoản 2 Điều 2 liệt kê thẳng 'Đơn vị sự nghiệp công lập' vào đối tượng tổ chức bị xử phạt và Điều 30 trao thẩm quyền phạt trực tiếp cho Trưởng đoàn kiểm tra.",
        1: "Sai cả ba điểm: Điều 11 phải nhân đôi cho tổ chức (40–80tr), Trưởng đoàn do Bộ trưởng lập phạt tổ chức tới 160tr (không phải 50tr) và chỉ phạt trong thời hạn kiểm tra.",
        3: "Sai khung phạt (40–80tr, không phải 80–160tr), Trưởng đoàn không có quyền trục xuất và Điều 11 chỉ đình chỉ có thời hạn 03–12 tháng (không vĩnh viễn)."
      },
      memoryTip: "Đ2 K2d NĐ 363: ĐVSNCL = tổ chức bị phạt! Đ30 K2–3: Trưởng đoàn KT do Bộ trưởng lập = quyền như K3 Đ29 (80/160tr) & CHỈ phạt trong thời hạn kiểm tra!"
    },
    {
      id: "V2A-095",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC12", "DOC16"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "to-hop",
      question: "Xét các định nghĩa cốt lõi tại Điều 2 và nguyên tắc xây dựng cơ sở dữ liệu quốc gia tại Điều 4, Điều 5 Nghị định số 194/2025/NĐ-CP (hiệu lực 19/8/2025, bãi bỏ Nghị định 47/2024/NĐ-CP):\n(I) Mô hình dữ liệu khái niệm và mô hình dữ liệu lô-gic được xây dựng độc lập với công nghệ triển khai cụ thể; còn mô hình dữ liệu vật lý gắn với cấu trúc lưu trữ và hệ quản trị cơ sở dữ liệu cụ thể.\n(II) Dữ liệu chủ giữa các cơ sở dữ liệu quốc gia không được phép trùng lặp, trừ các mã định danh cần thiết để phục vụ kết nối, liên thông.\n(III) Một cơ sở dữ liệu quốc gia đáp ứng 03 tiêu chí luật định (riêng Cơ sở dữ liệu tổng hợp quốc gia không bắt buộc phải có dữ liệu chủ riêng); nếu sau 05 năm kể từ khi đưa vào Danh mục CSDLQG mà không triển khai thì mặc định bị loại khỏi Danh mục.\n(IV) Dữ liệu chủ nếu được cơ quan khác sao chép lưu trữ dài hạn bên ngoài cơ sở dữ liệu quốc gia vẫn giữ nguyên giá trị pháp lý tương đương dữ liệu trong cơ sở dữ liệu quốc gia.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (III).",
        "Chỉ (I), (II) và (IV).",
        "Chỉ (II), (III) và (IV).",
        "Chỉ (I), (II) và (III)."
      ],
      answer: 3,
      citation: "Điều 2; Điều 4; Điều 5 và Điểm b Khoản 4 Điều 10 Nghị định số 194/2025/NĐ-CP",
      explanation: "(I) đúng theo Điều 2; (II) đúng theo Điều 4 (không trùng lặp dữ liệu chủ giữa các CSDLQG trừ mã định danh); (III) đúng theo Điều 5 (03 tiêu chí, ngoại lệ CSDL tổng hợp QG không cần dữ liệu chủ riêng, 05 năm không triển khai mặc định bị loại). (IV) sai hoàn toàn vì điểm b Khoản 4 Điều 10 NĐ 194/2025 khẳng định dữ liệu chủ lưu trữ dài hạn ngoài CSDLQG KHÔNG có giá trị pháp lý tương đương!",
      distractorMap: {
        0: "Sai vì bỏ sót nguyên tắc không trùng lặp dữ liệu chủ (trừ mã định danh) tại Điều 4 nêu ở (II).",
        1: "Sai vì đưa nhầm nhận định sai (IV) trái với điểm b Khoản 4 Điều 10 và bỏ sót (III).",
        2: "Sai vì đưa nhầm nhận định sai (IV) và thiếu phân biệt mô hình dữ liệu độc lập/gắn công nghệ tại (I)."
      },
      memoryTip: "NĐ 194/2025: Đ4 không trùng DL chủ trừ mã định danh | Đ5 CSDL tổng hợp QG không cần DL chủ riêng & 5 năm không làm -> mặc định loại | Đ10 K4b DL chủ lưu dài hạn ngoài CSDLQG KHÔNG có giá trị pháp lý tương đương!"
    },
    {
      id: "V2A-096",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Khoản 4 Điều 11, Khoản 2 Điều 16 và các Điều 19, 20 Nghị định số 194/2025/NĐ-CP về quy chế, quyền từ chối chia sẻ và mô hình kết nối dữ liệu trong cơ quan nhà nước, phương án nào sau đây là CHÍNH XÁC?",
      options: [
        "Cơ quan quản lý CSDL được bổ sung điều kiện hạn chế chia sẻ trong Quy chế nội bộ; có thể từ chối chia sẻ bằng miệng hoặc thư điện tử nội bộ; và luôn ưu tiên kết nối điểm – điểm trực tiếp giữa hai cơ quan.",
        "Quy chế quản lý, khai thác CSDL không được đặt thêm điều kiện hạn chế chia sẻ dữ liệu; chia sẻ dữ liệu là mặc định và khi từ chối phải trả lời bằng văn bản nêu rõ lý do kèm căn cứ pháp luật; ưu tiên kết nối qua hệ thống trung gian (NDXP, NDOP, LGSP) và chỉ kết nối trực tiếp khi có xác nhận bằng văn bản hệ thống trung gian chưa sẵn sàng.",
        "Việc chia sẻ dữ liệu giữa hai cơ quan nhà nước chỉ thực hiện sau khi ký thỏa thuận thương mại riêng; trường hợp hệ thống trung gian quá tải được tự ý kết nối trực tiếp mà không cần xác nhận bằng văn bản.",
        "Cơ quan quản lý CSDL chỉ chia sẻ dữ liệu dùng chung cho cơ quan cấp trên, được quyền tự do từ chối cơ quan ngang cấp và bắt buộc mọi kết nối cấp tỉnh phải đi thẳng qua Cổng Dịch vụ công quốc gia."
      ],
      answer: 1,
      citation: "Khoản 4 Điều 11; Khoản 2 Điều 16; Điều 19 và Điều 20 Nghị định số 194/2025/NĐ-CP",
      explanation: "NĐ 194/2025 quy định rất rõ 03 nguyên tắc chống 'cát cứ dữ liệu': (1) Quy chế khai thác không được đặt thêm điều kiện hạn chế chia sẻ (K4 Đ11); (2) Chia sẻ là mặc định, nếu từ chối phải bằng văn bản nêu rõ lý do và căn cứ pháp luật (K2 Đ16); (3) Ưu tiên qua hệ thống trung gian (NDXP, NDOP, LGSP), chỉ kết nối trực tiếp khi có xác nhận bằng văn bản hệ thống trung gian chưa sẵn sàng (Đ19–20).",
      distractorMap: {
        0: "Sai cả ba điểm: cấm đặt thêm điều kiện hạn chế trong Quy chế, từ chối phải bằng văn bản nêu căn cứ pháp luật và ưu tiên qua hệ thống trung gian.",
        2: "Sai vì chia sẻ trong CQNN là mặc định (không cần thỏa thuận thương mại) và kết nối trực tiếp bắt buộc có xác nhận văn bản hệ thống trung gian chưa sẵn sàng.",
        3: "Sai vì dữ liệu dùng chung chia sẻ ngang cấp, dọc cấp theo chức năng nhiệm vụ và hệ thống trung gian là NDXP/NDOP/LGSP (không phải Cổng DVC QG)."
      },
      memoryTip: "Chống cát cứ tại NĐ 194: Quy chế không đặt thêm rào cản (Đ11 K4) + Từ chối phải văn bản nêu căn cứ PL (Đ16 K2) + Trực tiếp phải có xác nhận văn bản trung gian chưa sẵn sàng (Đ19–20)."
    },
    {
      id: "V2A-097",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC09", "DOC16"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về hạng mục kết nối dữ liệu trong dự án sử dụng NSNN tại Điều 21 và vận hành CSDLQG khi thuê doanh nghiệp tại Điều 32 Nghị định số 194/2025/NĐ-CP:\n(I) Trong hồ sơ dự án ứng dụng CNTT/CĐS có xây dựng CSDL, Thiết kế cơ sở phải thể hiện mô hình dữ liệu khái niệm; còn Thiết kế chi tiết phải thể hiện mô hình dữ liệu lô-gic và mô hình dữ liệu vật lý.\n(II) Trường hợp dự án sử dụng NSNN không đầu tư hạng mục kết nối, chia sẻ dữ liệu thì lý do và phạm vi không kết nối phải được ghi rõ ngay trong Quyết định chủ trương đầu tư.\n(III) Khi thuê doanh nghiệp thực hiện quản trị, vận hành hạ tầng kỹ thuật của cơ sở dữ liệu quốc gia theo Khoản 1 Điều 32, doanh nghiệp được thuê KHÔNG được nắm giữ tài khoản quản trị hệ thống thông tin và tài khoản quản trị cơ sở dữ liệu.\n(IV) Doanh nghiệp trúng thầu xây dựng phần mềm CSDLQG được giữ quyền quản trị tối cao (root/sa) của cơ sở dữ liệu quốc gia trong suốt thời hạn bảo hành 24 tháng để chủ động sửa lỗi.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III).",
        "Chỉ (I) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 0,
      citation: "Điều 21 và Khoản 1 Điều 32 Nghị định số 194/2025/NĐ-CP",
      explanation: "(I) đúng theo Đ21 (TKCS = mô hình khái niệm; TKCT = mô hình lô-gic & vật lý); (II) đúng theo Đ21 (không kết nối phải ghi rõ trong quyết định chủ trương đầu tư); (III) đúng theo K1 Đ32 (doanh nghiệp thuê vận hành CSDLQG không được nắm giữ tài khoản quản trị HTTT & CSDL). (IV) sai nghiêm trọng vì trái trực tiếp Khoản 1 Điều 32 về kiểm soát chủ quyền tài khoản quản trị CSDLQG.",
      distractorMap: {
        1: "Sai vì bỏ sót ràng buộc pháp lý cực chặt tại Điều 21: trường hợp không kết nối phải ghi ngay trong Quyết định chủ trương đầu tư nêu ở (II).",
        2: "Sai vì đưa nhầm nhận định sai (IV) cho doanh nghiệp giữ quyền root/sa trái với Khoản 1 Điều 32 và bỏ sót (I).",
        3: "Sai vì Khoản 1 Điều 32 cấm tuyệt đối doanh nghiệp thuê vận hành CSDLQG nắm giữ tài khoản quản trị hệ thống và CSDL."
      },
      memoryTip: "Đ21 NĐ 194: TKCS = Khái niệm | TKCT = Lô-gic + Vật lý | Không kết nối -> ghi trong QĐ chủ trương đầu tư. Đ32 K1: DN thuê vận hành CSDLQG CẤM giữ tài khoản quản trị!"
    },
    {
      id: "V2A-098",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC08", "DOC13"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sở Khoa học và Công nghệ tỉnh Khánh Hòa tham mưu UBND tỉnh ban hành mới Khung kiến trúc số cấp tỉnh năm 2026 và Kế hoạch công bố bộ dữ liệu mở về doanh nghiệp đổi mới sáng tạo của tỉnh. Căn cứ Điều 24, Điều 25 và Điều 27 Nghị định số 194/2025/NĐ-CP, tổ hợp quy định đặt tên, cấu trúc kiến trúc thành phần và cơ chế phối hợp công bố dữ liệu mở nào sau đây là ĐÚNG?",
      options: [
        "Đặt tên là 'Kiến trúc Chính phủ điện tử tỉnh Khánh Hòa' gồm 03 kiến trúc thành phần; công bố dữ liệu mở chỉ cần Sở KH&CN tự thông qua và cập nhật dữ liệu mở định kỳ 01 năm/lần.",
        "Đặt tên là 'Khung kiến trúc Dữ liệu tỉnh Khánh Hòa' gồm 06 kiến trúc thành phần; thống nhất công bố dữ liệu mở với Bộ Tài chính và cập nhật dữ liệu mở chậm nhất 06 tháng kể từ ngày công bố.",
        "Đặt tên là 'Khung kiến trúc Chính quyền số tỉnh Khánh Hòa' gồm 05 kiến trúc thành phần; danh mục dữ liệu mở rà soát hằng năm, cập nhật dữ liệu mở không quá 03 tháng kể từ ngày công bố và thực hiện thống nhất với Bộ Công an và Bộ Khoa học và Công nghệ theo phân cấp.",
        "Đặt tên là 'Khung kiến trúc số cấp xã, tỉnh Khánh Hòa' gồm 04 kiến trúc thành phần; miễn rà soát danh mục dữ liệu mở hằng năm nếu đã đăng tải lên Cổng thông tin điện tử tỉnh."
      ],
      answer: 2,
      citation: "Điều 24; Điều 25 và Điểm c Khoản 2, Điểm a Khoản 3 Điều 27 Nghị định số 194/2025/NĐ-CP",
      explanation: "Điều 24 NĐ 194/2025 chuẩn hóa tên gọi cấp tỉnh là 'Khung kiến trúc Chính quyền số + tên tỉnh/thành phố trực thuộc trung ương'; Điều 25 quy định 05 kiến trúc thành phần (Nghiệp vụ, Dữ liệu, Ứng dụng, Công nghệ/Hạ tầng, An toàn/An ninh mạng); điểm c K2 và điểm a K3 Điều 27 quy định danh mục dữ liệu mở rà soát hằng năm, cập nhật dữ liệu mở không quá 03 tháng kể từ ngày công bố và thống nhất với Bộ Công an và Bộ Khoa học và Công nghệ.",
      distractorMap: {
        0: "Sai tên gọi (cũ), sai số lượng kiến trúc thành phần (05, không phải 03) và sai hạn cập nhật dữ liệu mở (≤ 03 tháng, không phải 01 năm).",
        1: "Sai tên gọi ('Khung kiến trúc Chính quyền số tỉnh...'), sai số kiến trúc thành phần (05, không phải 06), sai đầu mối (BCA + BKHCN) và sai mốc 03 tháng.",
        3: "Sai tên gọi chuẩn hóa tại Điều 24, sai số kiến trúc thành phần (05) và trái nghĩa vụ rà soát danh mục dữ liệu mở hằng năm."
      },
      memoryTip: "NĐ 194 Đ24–25–27: Tên = 'Khung kiến trúc Chính quyền số + tên tỉnh' | 05 kiến trúc thành phần | DL mở rà soát năm, cập nhật ≤ 03 tháng, thống nhất BCA + BKHCN."
    },
    {
      id: "V2A-099",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 2 Nghị định số 194/2025/NĐ-CP, cách phân biệt nào sau đây là CHÍNH XÁC giữa 'Dữ liệu chủ', 'Dữ liệu tham chiếu' và 'Tập dữ liệu mở'?",
      options: [
        "Dữ liệu chủ là bảng mã phân loại tỉnh/xã; dữ liệu tham chiếu là hồ sơ nghiệp vụ chi tiết về công dân; tập dữ liệu mở là toàn bộ dữ liệu dùng riêng được cấp quyền cho doanh nghiệp trả phí.",
        "Dữ liệu chủ là dữ liệu chỉ dùng nội bộ một cơ quan; dữ liệu tham chiếu là dữ liệu giao dịch phát sinh hằng ngày; tập dữ liệu mở là văn bản quy phạm pháp luật đăng trên Công báo giấy.",
        "Dữ liệu chủ và dữ liệu tham chiếu được định nghĩa hoàn toàn đồng nhất; tập dữ liệu mở chỉ bao gồm ảnh chụp bản đồ số và biểu đồ thống kê không có cấu trúc máy đọc được.",
        "Dữ liệu chủ chứa thông tin cơ bản nhất mô tả một đối tượng cụ thể làm cơ sở tham chiếu đồng bộ giữa nhiều CSDL; dữ liệu tham chiếu là các tập giá trị/danh mục dùng chung để phân loại, chuẩn hóa dữ liệu khác; tập dữ liệu mở là tập hợp dữ liệu mở được tổ chức theo cấu trúc nhất định để máy tính đọc, tải về và tái sử dụng."
      ],
      answer: 3,
      citation: "Điều 2 Nghị định số 194/2025/NĐ-CP",
      explanation: "Điều 2 NĐ 194/2025 định nghĩa rõ: Dữ liệu chủ (Master Data) chứa thông tin cơ bản nhất về một đối tượng cụ thể dùng làm cơ sở tham chiếu chung giữa nhiều CSDL; Dữ liệu tham chiếu (Reference Data) là tập giá trị/danh mục chuẩn dùng để phân loại, chuẩn hóa các dữ liệu khác; Tập dữ liệu mở là tập hợp dữ liệu mở tổ chức theo cấu trúc xác định giúp tổ chức, cá nhân truy cập, tải về, tái sử dụng bằng máy tính.",
      distractorMap: {
        0: "Sai vì đảo ngược định nghĩa dữ liệu chủ với dữ liệu tham chiếu (bảng mã danh mục là dữ liệu tham chiếu) và đánh đồng dữ liệu mở với dữ liệu trả phí.",
        1: "Sai vì dữ liệu chủ mang tính dùng chung đa hệ thống (không chỉ nội bộ), dữ liệu giao dịch không phải dữ liệu tham chiếu và dữ liệu mở phải ở dạng số máy đọc được.",
        2: "Sai vì Điều 2 phân biệt rạch ròi Dữ liệu chủ và Dữ liệu tham chiếu, đồng thời dữ liệu mở yêu cầu định dạng cấu trúc máy đọc được."
      },
      memoryTip: "Đ2 NĐ 194: Dữ liệu chủ = đối tượng lõi (Con người/Tổ chức/Địa điểm); Dữ liệu tham chiếu = bảng mã/danh mục chuẩn; Tập DL mở = cấu trúc máy đọc, tái sử dụng."
    },
    {
      id: "V2A-100",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC12", "DOC16"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về điều kiện loại khỏi Danh mục CSDLQG, thẩm quyền điều phối và bãi bỏ văn bản tại Nghị định số 194/2025/NĐ-CP:\n(I) Nghị định số 194/2025/NĐ-CP có hiệu lực từ ngày 19/8/2025 và bãi bỏ Nghị định số 47/2024/NĐ-CP về danh mục cơ sở dữ liệu quốc gia.\n(II) Nếu một cơ sở dữ liệu đã được đưa vào Danh mục CSDLQG nhưng sau 05 năm không được triển khai xây dựng thì mặc định bị loại khỏi Danh mục cơ sở dữ liệu quốc gia.\n(III) Dữ liệu chủ trong CSDLQG nếu được đồng bộ sang các hệ thống chuyên ngành khác để xử lý nghiệp vụ nhưng lưu giữ dài hạn độc lập ngoài CSDLQG thì bản lưu dài hạn đó không có giá trị pháp lý tương đương dữ liệu trong CSDLQG.\n(IV) Nghị định số 194/2025/NĐ-CP bãi bỏ đồng thời cả Nghị định số 47/2020/NĐ-CP về quản lý, kết nối và chia sẻ dữ liệu số của cơ quan nhà nước.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 1,
      citation: "Điều 5; Điểm b Khoản 4 Điều 10 và Điều khoản thi hành Nghị định số 194/2025/NĐ-CP (đối chiếu Nghị định 278/2025/NĐ-CP)",
      explanation: "(I), (II), (III) đều hoàn toàn chính xác theo NĐ 194/2025/NĐ-CP (hiệu lực 19/8/2025, bãi bỏ NĐ 47/2024/NĐ-CP; quá 05 năm không triển khai mặc định loại khỏi Danh mục; DL chủ lưu dài hạn ngoài CSDLQG không có giá trị pháp lý tương đương). (IV) sai vì Nghị định 47/2020/NĐ-CP bị bãi bỏ toàn bộ bởi Nghị định 278/2025/NĐ-CP ngày 22/10/2025 (không phải NĐ 194/2025!).",
      distractorMap: {
        0: "Sai vì bỏ sót quy định giá trị pháp lý cực quan trọng tại điểm b Khoản 4 Điều 10 nêu ở (III).",
        2: "Sai vì nhầm lẫn nghị định bãi bỏ NĐ 47/2020 (đúng là NĐ 278/2025 bãi bỏ NĐ 47/2020, còn NĐ 194/2025 bãi bỏ NĐ 47/2024) và bỏ sót (I).",
        3: "Sai vì đưa nhầm nhận định sai (IV): NĐ 194/2025 chỉ bãi bỏ NĐ 47/2024/NĐ-CP, không bãi bỏ NĐ 47/2020/NĐ-CP."
      },
      memoryTip: "Bẫy song sinh 'NĐ 47': NĐ 194/2025 bãi bỏ NĐ 47/2024 (Danh mục CSDLQG); NĐ 278/2025 bãi bỏ NĐ 47/2020 (Kết nối, chia sẻ DL)!"
    },
    {
      id: "V2A-101",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC17"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Khoản 16, 17 và 18 Điều 2 Nghị định số 194/2025/NĐ-CP, nhận định nào sau đây phân biệt CHÍNH XÁC tính độc lập với công nghệ giữa ba mức mô hình dữ liệu?",
      options: [
        "Cả mô hình dữ liệu mức khái niệm và mô hình dữ liệu mức logic đều độc lập với công nghệ lưu trữ; chỉ mô hình dữ liệu mức vật lý mới gắn với cấu trúc triển khai trong hệ quản trị cơ sở dữ liệu.",
        "Chỉ có mô hình dữ liệu mức khái niệm độc lập hoàn toàn với công nghệ lưu trữ dữ liệu, còn mô hình dữ liệu mức logic và mô hình dữ liệu mức vật lý đều phải phụ thuộc vào hệ quản trị cơ sở dữ liệu cụ thể.",
        "Cả ba mức mô hình dữ liệu khái niệm, logic và vật lý đều được thiết kế độc lập với công nghệ lưu trữ dữ liệu nhằm bảo đảm khả năng chuyển đổi linh hoạt giữa các nền tảng hạ tầng điện toán đám mây khác nhau.",
        "Mô hình dữ liệu mức khái niệm chỉ mô tả quan hệ kỹ thuật giữa các bảng dữ liệu trong hệ quản trị cơ sở dữ liệu, còn mô hình dữ liệu mức logic mới mô tả sơ bộ đối tượng quản lý độc lập với công nghệ lưu trữ."
      ],
      answer: 0,
      citation: "Khoản 16, Khoản 17 và Khoản 18 Điều 2 Nghị định số 194/2025/NĐ-CP",
      explanation: "Khoản 16 và Khoản 17 Điều 2 Nghị định 194/2025/NĐ-CP quy định rõ cả mô hình dữ liệu mức khái niệm và mô hình dữ liệu mức logic đều độc lập với công nghệ sử dụng để lưu trữ dữ liệu; riêng mô hình dữ liệu mức vật lý (Khoản 18) thể hiện rõ cấu trúc dữ liệu, trường dữ liệu để triển khai trong hệ quản trị cơ sở dữ liệu hoặc thông điệp dữ liệu.",
      distractorMap: {
        1: "Sai vì mô hình dữ liệu mức logic tại Khoản 17 Điều 2 vẫn độc lập với công nghệ sử dụng để lưu trữ dữ liệu, không phụ thuộc hệ quản trị CSDL cụ thể.",
        2: "Sai vì mô hình dữ liệu mức vật lý được thiết kế chi tiết từ mức logic để triển khai trực tiếp trong hệ quản trị cơ sở dữ liệu cụ thể, không độc lập công nghệ.",
        3: "Sai vì đảo ngược hoàn toàn vai trò giữa mô hình dữ liệu mức khái niệm (sơ đồ thiết kế sơ bộ) và mô hình dữ liệu mức logic (sơ đồ thiết kế chi tiết toàn bộ trường dữ liệu)."
      },
      memoryTip: "Đ2 NĐ 194: Khái niệm + Logic = độc lập công nghệ; chỉ Vật lý = gắn hệ quản trị CSDL cụ thể."
    },
    {
      id: "V2A-102",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC12", "DOC16"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điểm b Khoản 3 Điều 7 Nghị định số 194/2025/NĐ-CP, chủ quản cơ sở dữ liệu quốc gia không được thu thập lại dữ liệu mà cơ quan mình đang quản lý hoặc cơ quan khác đã sẵn sàng chia sẻ. Trường hợp nào sau đây KHÔNG thuộc ngoại lệ được phép yêu cầu cung cấp lại dữ liệu?",
      options: [
        "Yêu cầu tổ chức, cá nhân cung cấp lại dữ liệu nhằm phục vụ hoạt động cập nhật thông tin thay đổi mới phát sinh trong quá trình giải quyết nghiệp vụ theo đúng quy định.",
        "Yêu cầu cung cấp lại dữ liệu để sử dụng cho mục đích xác minh, thẩm tra tính chính xác của dữ liệu khi phát hiện dấu hiệu sai lệch trong quá trình đối soát nghiệp vụ.",
        "Yêu cầu tổ chức, cá nhân cung cấp lại bản sao dữ liệu chỉ vì đơn vị vận hành chưa triển khai kết nối kỹ thuật trực tuyến với hệ thống trung gian dù dữ liệu nguồn đạt chuẩn và sẵn sàng chia sẻ.",
        "Yêu cầu cung cấp lại dữ liệu trong trường hợp dữ liệu hiện có tại cơ quan khác không bảo đảm yêu cầu về chất lượng theo tiêu chuẩn, quy chuẩn kỹ thuật hoặc pháp luật chuyên ngành có quy định khác."
      ],
      answer: 2,
      citation: "Điểm b Khoản 3 Điều 7 Nghị định số 194/2025/NĐ-CP",
      explanation: "Điểm b Khoản 3 Điều 7 Nghị định 194/2025/NĐ-CP quy định 04 nhóm ngoại lệ được phép yêu cầu cung cấp lại dữ liệu: (1) phục vụ cập nhật; (2) sử dụng cho mục đích xác minh, thẩm tra dữ liệu; (3) dữ liệu đó không bảo đảm yêu cầu về chất lượng theo tiêu chuẩn, quy chuẩn kỹ thuật; (4) pháp luật có quy định khác. Lý do chưa kết nối kỹ thuật với hệ thống trung gian không phải ngoại lệ hợp pháp để bắt người dân, tổ chức nộp lại dữ liệu.",
      distractorMap: {
        0: "Sai vì yêu cầu cung cấp dữ liệu phục vụ hoạt động cập nhật thuộc ngoại lệ được pháp luật cho phép rõ tại điểm b Khoản 3 Điều 7.",
        1: "Sai vì yêu cầu cung cấp dữ liệu để phục vụ mục đích xác minh, thẩm tra dữ liệu là một trong các ngoại lệ hợp pháp được quy định rõ.",
        3: "Sai vì trường hợp dữ liệu không bảo đảm chất lượng theo tiêu chuẩn, quy chuẩn kỹ thuật hoặc pháp luật có quy định khác đều là ngoại lệ hợp pháp."
      },
      memoryTip: "4 ngoại lệ thu thập lại (Đ7.3.b NĐ 194): Cập nhật – Xác minh/thẩm tra – Không đạt chuẩn chất lượng – Pháp luật quy định khác."
    },
    {
      id: "V2A-103",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về cập nhật cơ sở dữ liệu quốc gia và phân định trách nhiệm sai sót tại Điều 8 Nghị định số 194/2025/NĐ-CP:\n(I) Trường hợp cập nhật từ kết quả giải quyết thủ tục hành chính, dữ liệu chủ phải được cập nhật vào cơ sở dữ liệu quốc gia ngay khi kết thúc nghiệp vụ hoặc kết thúc quy trình giải quyết thủ tục hành chính.\n(II) Trường hợp cập nhật từ cơ sở dữ liệu của bộ, ngành, địa phương nơi phát sinh dữ liệu gốc, dữ liệu chủ trong cơ sở dữ liệu quốc gia phải được cập nhật đồng thời cùng với dữ liệu gốc tại bộ, ngành, địa phương.\n(III) Cơ quan, tổ chức thực hiện cập nhật dữ liệu chịu trách nhiệm bảo đảm tính chính xác của dữ liệu chủ tại thời điểm cập nhật; cơ quan chủ quản cơ sở dữ liệu quốc gia chịu trách nhiệm đối với mọi sai sót, thay đổi phát sinh trong quá trình quản lý, lưu trữ và chia sẻ dữ liệu.\n(IV) Mọi đề xuất sửa đổi, bổ sung dữ liệu của tổ chức, cá nhân dù không thuộc phạm vi thủ tục hành chính đều bắt buộc phải thực hiện lại đầy đủ quy trình giải quyết thủ tục hành chính tương ứng.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (I), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 1,
      citation: "Khoản 3 và Khoản 5 Điều 8 Nghị định số 194/2025/NĐ-CP",
      explanation: "(I) đúng theo điểm a Khoản 3 Điều 8; (II) đúng theo điểm c Khoản 3 Điều 8; (III) đúng theo Khoản 5 Điều 8. (IV) sai vì theo điểm b Khoản 3 Điều 8, trường hợp cập nhật không phải là kết quả giải quyết thủ tục hành chính thì việc cập nhật được thực hiện theo quy định của pháp luật chuyên ngành có liên quan, không bắt buộc làm lại thủ tục hành chính.",
      distractorMap: {
        0: "Sai vì bỏ sót nguyên tắc phân định trách nhiệm chính xác tại thời điểm cập nhật và sai sót khi lưu trữ, chia sẻ nêu ở (III).",
        2: "Sai vì bỏ sót nguyên tắc cập nhật đồng thời từ nơi phát sinh dữ liệu gốc tại (II) và chọn nhầm nhận định sai (IV).",
        3: "Sai vì nhận định (IV) trái với điểm b Khoản 3 Điều 8 về cơ chế cập nhật ngoài phạm vi thủ tục hành chính."
      },
      memoryTip: "Đ8 NĐ 194: KQ TTHC = cập nhật ngay; CSDL gốc địa phương = cập nhật đồng thời; Bên cập nhật chịu chính xác đầu vào, Chủ quản chịu lưu trữ/chia sẻ."
    },
    {
      id: "V2A-104",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC16", "DOC17"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sở KH&CN tỉnh X phát triển ứng dụng quản lý chuyên ngành phục vụ giải quyết thủ tục hành chính tại địa phương và cần khai thác dữ liệu từ một cơ sở dữ liệu chuyên ngành do cơ quan quản lý ngành ở trung ương làm chủ quản. Theo Khoản 2 Điều 18 Nghị định số 194/2025/NĐ-CP, chủ quản cơ sở dữ liệu ở trung ương phải bảo đảm triển khai tối thiểu yêu cầu nào sau đây?",
      options: [
        "Xuất dữ liệu định kỳ hằng quý dưới dạng tệp tin văn bản đóng gói trên vật mang tin vật lý gửi qua đường công văn hành chính về Ủy ban nhân dân tỉnh X để nhập liệu thủ công vào hệ thống nội bộ.",
        "Bàn giao toàn bộ mã nguồn phần mềm quản trị cơ sở dữ liệu chuyên ngành và tài khoản quản trị hệ thống cao nhất cho Sở KH&CN tỉnh X tự cài đặt, sao chép và vận hành độc lập tại trung tâm dữ liệu tỉnh.",
        "Chỉ cấp tài khoản tra cứu trực tiếp bằng giao diện trình duyệt web cho từng chuyên viên của Sở KH&CN tỉnh X xem trực tuyến mà không cần cung cấp dịch vụ kết nối hay đồng bộ dữ liệu.",
        "Cung cấp đủ dịch vụ kết nối, chia sẻ dữ liệu trực tuyến để địa phương phát triển ứng dụng quản lý nhà nước, hoặc kết nối chia sẻ trực tuyến đồng bộ toàn bộ hay một phần cơ sở dữ liệu về địa phương."
      ],
      answer: 3,
      citation: "Khoản 2 Điều 18 Nghị định số 194/2025/NĐ-CP",
      explanation: "Khoản 2 Điều 18 Nghị định 194/2025/NĐ-CP quy định đối với chia sẻ dữ liệu từ cơ sở dữ liệu chuyên ngành giữa trung ương và địa phương, chủ quản CSDL tại trung ương phải triển khai đáp ứng tối thiểu 01 trong 02 yêu cầu: (a) cung cấp đủ các dịch vụ kết nối, chia sẻ dữ liệu trực tuyến trên môi trường mạng để địa phương phát triển ứng dụng; hoặc (b) cung cấp kết nối, chia sẻ trực tuyến bằng việc đồng bộ toàn bộ hoặc một phần CSDL từ trung ương về địa phương.",
      distractorMap: {
        0: "Sai vì gửi tệp tin trên vật mang tin định kỳ hằng quý để nhập thủ công không đáp ứng yêu cầu kết nối, chia sẻ trực tuyến theo Khoản 2 Điều 18.",
        1: "Sai vì pháp luật không buộc trung ương bàn giao mã nguồn và tài khoản quản trị CSDL cho địa phương; cơ chế chuẩn là dịch vụ chia sẻ API hoặc đồng bộ trực tuyến.",
        2: "Sai vì chỉ cấp tài khoản tra cứu thủ công trên giao diện web không bảo đảm địa phương phát triển được ứng dụng chuyên ngành hoặc chủ động khai thác đồng bộ."
      },
      memoryTip: "Đ18.2 NĐ 194: Trung ương → Địa phương tối thiểu 1 trong 2: (1) Đủ API/dịch vụ trực tuyến để phát triển ứng dụng; (2) Đồng bộ toàn bộ/một phần CSDL trực tuyến."
    },
    {
      id: "V2A-105",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC08", "DOC09"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "So với cơ chế đặt tên và chuyển tiếp Khung kiến trúc Chính phủ điện tử trước đây, Điều 24 và Điều 39 Nghị định số 194/2025/NĐ-CP quy định chuẩn mới nào về tên gọi, thẩm quyền ban hành và áp dụng chuyển tiếp khung kiến trúc số cấp tỉnh?",
      options: [
        "Tên mới theo cấu trúc 'Khung kiến trúc Chính quyền số' kèm tên tỉnh do Chủ tịch Ủy ban nhân dân cấp tỉnh ban hành; kiến trúc Chính quyền điện tử đã ban hành tiếp tục áp dụng đến khi cập nhật phiên bản mới và đổi tên.",
        "Tên mới bắt buộc thống nhất là 'Khung kiến trúc Chính phủ số' kèm tên tỉnh do Bộ trưởng Bộ Khoa học và Công nghệ trực tiếp ban hành thay thế ngay toàn bộ kiến trúc Chính quyền điện tử đã ban hành trước ngày 19/8/2025.",
        "Tên mới theo cấu trúc 'Khung kiến trúc Chính quyền số' kèm tên tỉnh do Hội đồng nhân dân cấp tỉnh ban hành; mọi kiến trúc Chính quyền điện tử cũ chấm dứt hiệu lực ngay lập tức sau 90 ngày kể từ ngày Nghị định có hiệu lực.",
        "Tên mới theo cấu trúc 'Khung kiến trúc' kèm tên địa phương và chữ 'số' do Chủ tịch Ủy ban nhân dân cấp tỉnh ban hành; kiến trúc cũ chỉ được tiếp tục áp dụng nếu có văn bản gia hạn riêng của Bộ Công an."
      ],
      answer: 0,
      citation: "Khoản 3, Khoản 4 Điều 24 và Khoản 2 Điều 39 Nghị định số 194/2025/NĐ-CP",
      explanation: "Theo điểm b Khoản 3 và Khoản 4 Điều 24 Nghị định 194/2025/NĐ-CP, khung kiến trúc số cấp tỉnh được đặt tên gồm cụm từ 'Khung kiến trúc Chính quyền số' theo sau là tên tỉnh/thành phố trực thuộc Trung ương, do Chủ tịch UBND tỉnh ban hành. Theo Khoản 2 Điều 39, Kiến trúc Chính quyền điện tử cấp tỉnh đã ban hành tiếp tục được áp dụng cho đến khi được cập nhật phiên bản mới và đổi tên.",
      distractorMap: {
        1: "Sai ở cả 3 ý: cấp tỉnh là 'Chính quyền số' (cấp bộ mới là 'Chính phủ số'), thẩm quyền là Chủ tịch UBND tỉnh, và kiến trúc cũ tiếp tục áp dụng chờ cập nhật.",
        2: "Sai vì thẩm quyền ban hành thuộc Chủ tịch UBND cấp tỉnh (không phải HĐND) và không có quy định chấm dứt hiệu lực sau 90 ngày.",
        3: "Sai vì cấu trúc 'Khung kiến trúc [tên cơ quan] số' chỉ áp dụng cho cơ quan nhà nước không thuộc cấp bộ và cấp tỉnh (điểm c Khoản 3 Điều 24)."
      },
      memoryTip: "Đ24 NĐ 194: Cấp bộ = 'Khung kiến trúc Chính phủ số + tên bộ'; Cấp tỉnh = 'Khung kiến trúc Chính quyền số + tên tỉnh' (Chủ tịch UBND ban hành)."
    },
    {
      id: "V2A-106",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC17"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điểm c Khoản 2 Điều 27 và Khoản 2, Khoản 3 Điều 28 Nghị định số 194/2025/NĐ-CP, quy định nào sau đây là CHÍNH XÁC về thời hạn cập nhật dữ liệu mở đã công bố và thành phần của tập dữ liệu mở?",
      options: [
        "Danh mục dữ liệu mở rà soát định kỳ 02 năm một lần; dữ liệu mở đã công bố phải được cập nhật trong thời hạn không quá 06 tháng kể từ thời điểm công bố và chỉ cần chứa tệp dữ liệu tải về.",
        "Danh mục dữ liệu mở rà soát định kỳ hằng quý; dữ liệu mở đã công bố phải được cập nhật trong thời hạn không quá 30 ngày kể từ thời điểm công bố và bắt buộc cung cấp đồng thời trên tất cả bốn kênh Internet.",
        "Danh mục dữ liệu mở rà soát định kỳ hằng năm; dữ liệu mở đã công bố theo danh mục phải được cập nhật hoặc bổ sung không quá 03 tháng kể từ thời điểm công bố, gồm dữ liệu đặc tả và nội dung dữ liệu mở.",
        "Danh mục dữ liệu mở chỉ rà soát khi có yêu cầu của Bộ Công an; dữ liệu mở đã công bố không giới hạn thời hạn cập nhật định kỳ nhưng phải đính kèm bản giấy Công bố mở có dấu xác nhận của cơ quan chủ quản."
      ],
      answer: 2,
      citation: "Điểm c Khoản 2 Điều 27; Khoản 2 và Khoản 3 Điều 28 Nghị định số 194/2025/NĐ-CP",
      explanation: "Điểm c Khoản 2 Điều 27 quy định danh mục dữ liệu mở phải được rà soát định kỳ hằng năm và dữ liệu mở đã công bố theo danh mục phải được cập nhật hoặc bổ sung trong thời hạn không quá 03 tháng kể từ thời điểm công bố. Khoản 2 Điều 28 quy định Tập dữ liệu mở gồm 02 thành phần: dữ liệu đặc tả (metadata) và nội dung dữ liệu mở; cung cấp trên ít nhất một trong bốn kênh Internet quy định tại Khoản 3 Điều 28.",
      distractorMap: {
        0: "Sai mốc thời gian (đúng là rà soát hằng năm, cập nhật không quá 03 tháng) và thiếu thành phần bắt buộc là dữ liệu đặc tả của tập dữ liệu mở.",
        1: "Sai vì danh mục rà soát hằng năm (không phải hằng quý), thời hạn cập nhật tối đa 03 tháng và chỉ yêu cầu cung cấp trên ít nhất một trong các kênh quy định.",
        3: "Sai vì quy định bắt buộc rà soát định kỳ hằng năm, cập nhật tối đa 03 tháng và Công bố mở được chỉ định trong dữ liệu đặc tả chứ không yêu cầu bản giấy."
      },
      memoryTip: "Dữ liệu mở (Đ27–28 NĐ 194): Rà soát danh mục = hằng năm; Cập nhật DL đã công bố <= 03 tháng; Gồm Metadata + Nội dung; >= 1 kênh Internet."
    },
    {
      id: "V2A-107",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Doanh nghiệp B (không phải cơ quan nhà nước) đăng ký kết nối, khai thác dữ liệu từ cơ sở dữ liệu của cơ quan nhà nước thông qua hệ thống trung gian và yêu cầu truyền đưa dữ liệu điện tử về hệ thống của mình. Theo Điều 20, Điều 23 và Điều 35 Nghị định số 194/2025/NĐ-CP, trách nhiệm tài chính được xác định như thế nào?",
      options: [
        "Ngân sách nhà nước chi trả toàn bộ kinh phí thiết lập dịch vụ, quản lý kết nối và truyền đưa dữ liệu qua hệ thống trung gian cho doanh nghiệp B nhằm khuyến khích phát triển kinh tế số theo quy định chung.",
        "Doanh nghiệp B tự chi trả kinh phí phát sinh thiết lập dịch vụ, thực hiện, quản lý kết nối qua hệ thống trung gian, phí khai thác theo pháp luật về phí và chi phí thực tế truyền đưa dữ liệu theo hướng dẫn của Bộ Tài chính.",
        "Doanh nghiệp B được miễn hoàn toàn phí khai thác và chi phí thực tế truyền đưa dữ liệu bằng phương tiện điện tử, nhưng phải đóng góp 50% kinh phí vận hành thường xuyên hệ thống trung gian cấp quốc gia.",
        "Cơ quan quản lý hệ thống trung gian tự ấn định mức giá dịch vụ thương mại theo thỏa thuận dân sự với doanh nghiệp B mà không chịu sự điều chỉnh của pháp luật về phí và quy định về chi phí tiếp cận thông tin."
      ],
      answer: 1,
      citation: "Khoản 3 Điều 20; Khoản 2, Khoản 3 Điều 23 và Điều 35 Nghị định số 194/2025/NĐ-CP",
      explanation: "Khoản 3 Điều 20 quy định kinh phí phát sinh phục vụ thiết lập dịch vụ, thực hiện, quản lý kết nối với tổ chức, cá nhân không thuộc cơ quan nhà nước do các tổ chức, cá nhân đó chi trả. Khoản 2 và Khoản 3 Điều 23 quy định tổ chức, cá nhân chi trả phí khai thác theo pháp luật về phí, chi phí kết nối và chi phí thực tế in/sao/chụp/gửi thông tin bằng phương tiện điện tử (thực hiện theo quy định về chi phí tiếp cận thông tin do Bộ Tài chính chủ trì quy định chi tiết tại Điều 35).",
      distractorMap: {
        0: "Sai vì ngân sách nhà nước chỉ bảo đảm kinh phí chia sẻ giữa các cơ quan nhà nước và vận hành hệ thống trung gian, không chi trả phần kết nối phát sinh của tổ chức ngoài nhà nước.",
        2: "Sai vì tổ chức, cá nhân ngoài cơ quan nhà nước phải chi trả phí khai thác và chi phí thực tế theo Điều 23, đồng thời không phải góp 50% kinh phí vận hành hệ thống trung gian.",
        3: "Sai vì khoản thu và chi phí thực tế phải tuân thủ pháp luật về phí và quy định về chi phí tiếp cận thông tin do Bộ Tài chính chủ trì hướng dẫn."
      },
      memoryTip: "Đ20 & Đ23 NĐ 194: Cơ quan NN ↔ Cơ quan NN = miễn phí (NSNN bảo đảm); Ngoài NN = tự trả phí kết nối + phí khai thác + chi phí thực tế (Bộ Tài chính hướng dẫn)."
    },
    {
      id: "V2A-108",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC16", "DOC12"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét sự phân công trách nhiệm giữa các bộ và quy định sửa đổi thủ tục kết nối tại Nghị định số 194/2025/NĐ-CP:\n(I) Bộ Khoa học và Công nghệ quản lý, vận hành Nền tảng tích hợp, chia sẻ dữ liệu quốc gia và ban hành, cập nhật Khung kiến trúc tổng thể quốc gia số.\n(II) Bộ Công an xây dựng Cổng dữ liệu quốc gia tại Trung tâm dữ liệu quốc gia và tổng hợp, đánh giá đề xuất Thủ tướng Chính phủ cập nhật Danh mục cơ sở dữ liệu quốc gia.\n(III) Khi đề xuất bổ sung cơ sở dữ liệu quốc gia chưa có trong Danh mục vào văn bản quy phạm pháp luật chuyên ngành, cơ quan chủ trì phải có văn bản thống nhất của Bộ Công an trước khi trình cấp có thẩm quyền.\n(IV) Thời hạn tối đa để cơ quan cung cấp dữ liệu tạo tài khoản kết nối và thông báo cho cơ quan, đơn vị yêu cầu (theo quy định sửa đổi tại Khoản 3 Điều 40) là 05 ngày làm việc kể từ khi nhận được yêu cầu.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (II) và (IV).",
        "Chỉ (I), (III) và (IV).",
        "Chỉ (I), (II) và (III)."
      ],
      answer: 3,
      citation: "Khoản 4 Điều 24; Điều 33; Điều 34; Khoản 6 Điều 37 và Khoản 3 Điều 40 Nghị định số 194/2025/NĐ-CP",
      explanation: "(I) đúng theo Khoản 4 Điều 24 và Khoản 1 Điều 33; (II) đúng theo Khoản 1 và Khoản 2 Điều 34; (III) đúng theo Khoản 6 Điều 37. (IV) sai vì Khoản 3 Điều 40 Nghị định 194/2025/NĐ-CP sửa đổi Khoản 3 Điều 35 Nghị định 47/2020/NĐ-CP rút ngắn thời hạn tối đa tạo tài khoản kết nối xuống còn 02 ngày làm việc (không phải 05 ngày làm việc).",
      distractorMap: {
        0: "Sai vì bỏ sót quy định quan trọng tại Khoản 6 Điều 37 về yêu cầu có văn bản thống nhất của Bộ Công an nêu ở (III).",
        1: "Sai vì bỏ sót (I), (III) và chọn nhầm nhận định sai mốc thời hạn tại (IV) (đúng là tối đa 02 ngày làm việc).",
        2: "Sai vì bỏ sót vai trò cốt lõi của Bộ Công an tại (II) và chọn nhầm mốc 05 ngày làm việc sai ở (IV)."
      },
      memoryTip: "NĐ 194: Bộ KH&CN = NDXP + Khung kiến trúc tổng thể QGS; Bộ Công an = Danh mục CSDLQG + Cổng DLQG tại TTDLQG; Tạo tài khoản kết nối <= 02 ngày làm việc."
    },
    {
      id: "V2A-109",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: ["DOC17"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Khoản 5 và Khoản 6 Điều 3 Nghị định số 278/2025/NĐ-CP, nhận định nào sau đây mô tả CHÍNH XÁC bản chất của 'Kết nối, chia sẻ dữ liệu bắt buộc' và 'Mã khóa định danh (data key)'?",
      options: [
        "Kết nối, chia sẻ dữ liệu bắt buộc được thiết lập dựa trên biên bản thỏa thuận song phương giữa hai cơ quan chủ quản; còn mã khóa định danh là chuỗi ký tự ngẫu nhiên do từng hệ thống phần mềm địa phương tự sinh ra để mã hóa đường truyền.",
        "Kết nối, chia sẻ dữ liệu bắt buộc là thiết lập kết nối kỹ thuật nhằm chia sẻ dữ liệu đã phân quyền, không phụ thuộc thỏa thuận riêng; mã khóa định danh là điểm dữ liệu đặc biệt định danh chính xác đối tượng và chuẩn hóa chống trùng lặp.",
        "Kết nối, chia sẻ dữ liệu bắt buộc chỉ áp dụng đối với dữ liệu mở công khai của cơ quan hành chính nhà nước; còn mã khóa định danh là mật khẩu đăng nhập hệ thống của cán bộ quản trị cơ sở dữ liệu tại bộ, ngành, địa phương.",
        "Kết nối, chia sẻ dữ liệu bắt buộc chỉ áp dụng giữa các bộ, cơ quan ngang bộ thuộc Chính phủ mà không áp dụng cho cơ quan Đảng và Mặt trận Tổ quốc; mã khóa định danh là mã số thuế hoặc mã định danh văn bản hành chính."
      ],
      answer: 1,
      citation: "Khoản 5 và Khoản 6 Điều 3 Nghị định số 278/2025/NĐ-CP",
      explanation: "Khoản 5 Điều 3 Nghị định 278/2025/NĐ-CP định nghĩa Kết nối, chia sẻ dữ liệu bắt buộc là việc thiết lập kết nối kỹ thuật bắt buộc giữa các hệ thống thông tin, CSDL trong hệ thống chính trị nhằm chia sẻ, khai thác và sử dụng dữ liệu đã được phân quyền theo quy định, không phụ thuộc vào thỏa thuận riêng giữa các cơ quan, tổ chức. Khoản 6 Điều 3 định nghĩa Mã khóa định danh (data key) là những điểm dữ liệu đặc biệt giúp định danh chính xác một đối tượng cụ thể, chuẩn hóa cơ chế chống trùng lặp.",
      distractorMap: {
        0: "Sai ở cả hai vế: chia sẻ bắt buộc KHÔNG phụ thuộc thỏa thuận riêng và data key là điểm dữ liệu định danh đối tượng chuẩn hóa thống nhất, không phải khóa mã hóa đường truyền tự sinh.",
        2: "Sai vì chia sẻ bắt buộc áp dụng rộng rãi trong toàn hệ thống chính trị cho dữ liệu đã phân quyền (không chỉ dữ liệu mở) và data key không phải mật khẩu đăng nhập.",
        3: "Sai vì Nghị định 278/2025 áp dụng cho toàn bộ hệ thống chính trị bao gồm cơ quan Đảng, Quốc hội, Tòa án, Viện kiểm sát, MTTQ Việt Nam và UBND các cấp."
      },
      memoryTip: "Đ3 NĐ 278: Chia sẻ bắt buộc = KHÔNG phụ thuộc thỏa thuận riêng; Data key = điểm dữ liệu đặc biệt định danh chính xác đối tượng + chống trùng lặp."
    },
    {
      id: "V2A-110",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: ["DOC15", "DOC17"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điều 5 và Điều 6 Nghị định số 278/2025/NĐ-CP, việc thiết lập, cấp mã khóa định danh và công bố danh mục giữa 'Dữ liệu chủ quốc gia' với 'Dữ liệu chủ chuyên ngành' được phân định như thế nào?",
      options: [
        "Bộ Công an cấp mã khóa định danh dữ liệu chủ và Bộ trưởng Bộ Công an công bố danh mục dữ liệu chủ quốc gia trên Từ điển dữ liệu dùng chung; các bộ, cơ quan trung ương xác định, công bố, cập nhật bộ dữ liệu chủ chuyên ngành và tích hợp vào Từ điển dữ liệu dùng chung.",
        "Bộ Khoa học và Công nghệ cấp mã khóa định danh dữ liệu chủ quốc gia và công bố trên Cổng thông tin điện tử của Bộ; các địa phương tự ban hành độc lập bộ dữ liệu chủ chuyên ngành không cần tích hợp vào Hệ thống Từ điển dữ liệu dùng chung.",
        "Mỗi cơ quan chủ quản cơ sở dữ liệu quốc gia tự khởi tạo nhiều nguồn dữ liệu chủ song song để dự phòng kỹ thuật; Bộ Công an chỉ giữ vai trò tổng hợp thống kê danh mục dữ liệu chủ chuyên ngành do Ủy ban nhân dân cấp tỉnh ban hành.",
        "Thủ tướng Chính phủ trực tiếp cấp mã khóa định danh cho từng bản ghi dữ liệu chủ quốc gia và dữ liệu chủ chuyên ngành; các bộ, cơ quan trung ương không có thẩm quyền xác định bộ dữ liệu chủ chuyên ngành thuộc lĩnh vực quản lý."
      ],
      answer: 0,
      citation: "Điều 5 và Điều 6 Nghị định số 278/2025/NĐ-CP",
      explanation: "Điều 5 quy định nguồn dữ liệu chủ quốc gia theo nguyên tắc nguồn dữ liệu tin cậy duy nhất; Bộ trưởng Bộ Công an công bố danh mục dữ liệu chủ quốc gia trên hệ thống Từ điển dữ liệu dùng chung và Bộ Công an cấp mã khóa định danh dữ liệu chủ. Điều 6 quy định các bộ, cơ quan trung ương có trách nhiệm xác định, công bố, cập nhật bộ dữ liệu chủ chuyên ngành và tích hợp vào Hệ thống Từ điển dữ liệu dùng chung dưới sự hướng dẫn kỹ thuật, kiểm tra, giám sát của Bộ Công an.",
      distractorMap: {
        1: "Sai chủ thể (Bộ Công an mới là cơ quan cấp data key và công bố danh mục DL chủ quốc gia) và sai vì DL chủ chuyên ngành bắt buộc tích hợp vào Từ điển dữ liệu dùng chung.",
        2: "Sai vì dữ liệu chủ quốc gia phải tuân thủ nguyên tắc nguồn dữ liệu tin cậy duy nhất (một dữ liệu chỉ có một nguồn tin cậy duy nhất), không khởi tạo nhiều nguồn song song.",
        3: "Sai thẩm quyền: Bộ Công an cấp mã khóa định danh và các bộ, cơ quan trung ương có trách nhiệm xác định, công bố, cập nhật dữ liệu chủ chuyên ngành."
      },
      memoryTip: "Đ5–6 NĐ 278: DL chủ QG = Bộ Công an cấp data key + Bộ trưởng BCA công bố (1 nguồn tin cậy duy nhất); DL chủ chuyên ngành = Bộ/CQTW xác định + tích hợp Từ điển."
    },
    {
      id: "V2A-111",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: ["DOC17"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về phương thức kết nối và Máy chủ bảo mật điểm kết nối (Agent Node) tại Điều 7 Nghị định số 278/2025/NĐ-CP:\n(I) Có 04 phương thức kết nối, chia sẻ dữ liệu bắt buộc, bao gồm truy vấn theo yêu cầu qua Nền tảng chia sẻ, điều phối dữ liệu; đồng bộ dữ liệu sang cơ quan sử dụng qua Nền tảng; đồng bộ lên Cơ sở dữ liệu tổng hợp quốc gia qua Nền tảng; và chia sẻ dữ liệu đóng gói trên phương tiện lưu trữ thông tin.\n(II) Máy chủ bảo mật điểm kết nối (Agent Node) là thành phần của Nền tảng chia sẻ, điều phối dữ liệu có chức năng bảo mật điểm kết nối đặt tại bộ, cơ quan trung ương, địa phương.\n(III) Máy chủ bảo mật điểm kết nối (Agent Node) đặt tại bộ, ngành, địa phương do Trung tâm Dữ liệu quốc gia thiết lập, cấu hình, cài đặt.\n(IV) Các nền tảng chia sẻ dữ liệu cấp bộ, cấp tỉnh không được kết nối qua Agent Node mà phải tự xây dựng đường truyền riêng tách biệt hoàn toàn với Nền tảng chia sẻ, điều phối dữ liệu.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (II) và (III).",
        "Chỉ (I), (II) và (III).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 2,
      citation: "Khoản 2 và Khoản 3 Điều 7 Nghị định số 278/2025/NĐ-CP",
      explanation: "(I) đúng đủ 4 điểm a, b, c, d Khoản 2 Điều 7; (II) đúng theo Khoản 3 Điều 7; (III) đúng theo điểm d Khoản 3 Điều 7 (Agent Node do Trung tâm Dữ liệu quốc gia thiết lập, cấu hình, cài đặt). (IV) sai vì điểm b Khoản 3 Điều 7 quy định rõ các nền tảng chia sẻ dữ liệu cấp bộ, cơ quan trung ương, địa phương kết nối trực tiếp với Nền tảng chia sẻ, điều phối dữ liệu thông qua Agent Node đặt tại bộ, cơ quan trung ương, địa phương.",
      distractorMap: {
        0: "Sai vì bỏ sót thẩm quyền thiết lập, cấu hình, cài đặt Agent Node của Trung tâm Dữ liệu quốc gia nêu tại (III).",
        1: "Sai vì bỏ sót đủ 04 phương thức kết nối, chia sẻ dữ liệu bắt buộc tại Khoản 2 Điều 7 nêu ở (I).",
        3: "Sai vì đưa nhầm nhận định sai (IV): nền tảng chia sẻ dữ liệu cấp bộ, cấp tỉnh vẫn kết nối với NDOP thông qua Agent Node."
      },
      memoryTip: "Đ7 NĐ 278: 4 phương thức kết nối (gồm cả đóng gói trên phương tiện lưu trữ); Agent Node đặt tại Bộ/Tỉnh nhưng do Trung tâm DLQG thiết lập, cấu hình, cài đặt!"
    },
    {
      id: "V2A-112",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: ["DOC15"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Cơ quan A và Cơ quan B thuộc hệ thống chính trị tại tỉnh X đề xuất thiết lập đường kết nối trực tiếp điểm – điểm để trao đổi một tập dữ liệu thuộc danh mục kết nối, chia sẻ bắt buộc mà không đi qua Nền tảng chia sẻ, điều phối dữ liệu nhằm giảm độ trễ xử lý. Theo Khoản 2 Điều 10 và Điều 12 Nghị định số 278/2025/NĐ-CP, phương án xử lý nào sau đây là ĐÚNG pháp luật?",
      options: [
        "Hai cơ quan được tự do ký thỏa thuận kết nối trực tiếp điểm – điểm mà không cần báo cáo cơ quan trung ương miễn là Chủ tịch Ủy ban nhân dân tỉnh X ban hành văn bản chấp thuận triển khai nội bộ.",
        "Tuyệt đối nghiêm cấm mọi trường hợp kết nối trực tiếp điểm – điểm giữa hai cơ quan đối với dữ liệu thuộc danh mục bắt buộc, kể cả khi cơ quan trung ương có văn bản thống nhất về mặt kỹ thuật.",
        "Đơn vị chuyên trách về chuyển đổi số của tỉnh X có toàn quyền phê duyệt kết nối trực tiếp miễn là hai bên cam kết gửi báo cáo thống kê giao dịch hằng quý về Bộ Khoa học và Công nghệ theo định kỳ.",
        "Mặc định thực hiện qua Nền tảng chia sẻ, điều phối dữ liệu; muốn kết nối trực tiếp giữa hai cơ quan phải thống nhất với Bộ Công an và báo cáo trên hệ thống quản lý dữ liệu."
      ],
      answer: 3,
      citation: "Khoản 2 Điều 10 và Khoản 2 Điều 12 Nghị định số 278/2025/NĐ-CP",
      explanation: "Khoản 2 Điều 10 Nghị định 278/2025/NĐ-CP quy định dữ liệu thuộc danh mục kết nối, chia sẻ bắt buộc phải được thực hiện thông qua Nền tảng chia sẻ, điều phối dữ liệu, trừ trường hợp kết nối trực tiếp giữa hai cơ quan thì phải thống nhất với Bộ Công an. Đồng thời, theo điểm c Khoản 2 Điều 12, đơn vị chuyên trách CNTT/CĐS địa phương báo cáo kết quả trên hệ thống quản lý nhà nước về dữ liệu do Bộ Công an xây dựng.",
      distractorMap: {
        0: "Sai vì việc kết nối trực tiếp đối với dữ liệu thuộc danh mục bắt buộc không thuộc thẩm quyền tự quyết nội bộ của địa phương mà phải thống nhất với Bộ Công an.",
        1: "Sai vì Khoản 2 Điều 10 có mở ngoại lệ cho phép kết nối trực tiếp giữa hai cơ quan khi có sự thống nhất với Bộ Công an, không phải cấm tuyệt đối.",
        2: "Sai chủ thể thẩm quyền: cơ quan thống nhất và xây dựng hệ thống báo cáo quản lý nhà nước về dữ liệu theo NĐ 278/2025 là Bộ Công an, không phải Bộ KH&CN."
      },
      memoryTip: "Đ10.2 NĐ 278: Danh mục bắt buộc → mặc định qua NDOP; muốn kết nối trực tiếp 2 cơ quan → phải thống nhất với Bộ Công an!"
    },
    {
      id: "V2A-113",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: ["DOC12"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Khoản 2, Khoản 3 Điều 13 và Khoản 4 Điều 14 Nghị định số 278/2025/NĐ-CP về thẩm quyền giám sát hoạt động xử lý dữ liệu và kiểm toán dữ liệu, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Bộ Công an chủ trì thực hiện kiểm toán dữ liệu định kỳ và đột xuất đối với toàn bộ cơ sở dữ liệu của các bộ, cơ quan trung ương, địa phương bao gồm cả dữ liệu thuộc phạm vi quản lý của Bộ Quốc phòng.",
        "Hoạt động kết nối, chia sẻ dữ liệu bắt buộc giữa các cơ quan trong hệ thống chính trị phải được giám sát liên tục, công khai và có truy vết thông qua hệ thống kỹ thuật và cơ chế quản lý quy định.",
        "Cơ quan Đảng, Quốc hội, Mặt trận Tổ quốc Việt Nam và Bộ Quốc phòng thực hiện giám sát hoạt động kết nối, chia sẻ dữ liệu trong phạm vi chức năng, nhiệm vụ được giao hoặc phối hợp với Bộ Công an thực hiện.",
        "Kết quả kiểm toán dữ liệu gồm kiểm toán tuân thủ, kiểm toán chất lượng dữ liệu và kiểm toán năng lực quản trị dữ liệu, là một trong các tiêu chí đánh giá mức độ trưởng thành dữ liệu của cơ quan, tổ chức."
      ],
      answer: 0,
      citation: "Khoản 1, Khoản 3 Điều 13; Khoản 4 và Khoản 5 Điều 14 Nghị định số 278/2025/NĐ-CP",
      explanation: "Khoản 4 Điều 14 Nghị định 278/2025/NĐ-CP quy định: 'Bộ Công an là cơ quan chủ trì thực hiện hoạt động kiểm toán dữ liệu định kỳ, đột xuất đối với dữ liệu của các bộ, cơ quan trung ương, địa phương. Trừ việc kiểm toán dữ liệu thuộc phạm vi quản lý của Bộ Quốc phòng.' Do đó nhận định bao gồm cả dữ liệu của Bộ Quốc phòng là sai.",
      distractorMap: {
        1: "Sai vì đây là nguyên tắc đúng quy định nguyên văn tại điểm a, b Khoản 1 Điều 13 Nghị định 278/2025/NĐ-CP.",
        2: "Sai vì đây là nội dung đúng quy định tại Khoản 3 Điều 13 về 04 khối cơ quan tự giám sát theo chức năng hoặc phối hợp Bộ Công an.",
        3: "Sai vì đây là nội dung đúng quy định tại Khoản 5 Điều 14 về 03 thành phần và giá trị pháp lý của kết quả kiểm toán dữ liệu."
      },
      memoryTip: "Ngoại lệ Đ13 & Đ14 NĐ 278: Giám sát ngoại trừ 4 khối (Đảng, Quốc hội, MTTQ VN, Bộ Quốc phòng); Kiểm toán dữ liệu Bộ Công an chủ trì TRỪ dữ liệu thuộc Bộ Quốc phòng!"
    },
    {
      id: "V2A-114",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: ["DOC17"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tieu-tiet",
      question: "Theo Điều 15 Nghị định số 278/2025/NĐ-CP về xếp hạng cơ sở dữ liệu hằng năm, cách thức phân loại mức xếp hạng và phân định thẩm quyền công bố kết quả xếp hạng nào sau đây là CHÍNH XÁC?",
      options: [
        "Phân loại theo 04 mức (A, B, C, D); Bộ Công an công bố xếp hạng toàn bộ mọi cơ sở dữ liệu từ trung ương đến địa phương kể cả cơ sở dữ liệu dùng riêng không thuộc Phụ lục I, II trên Cổng Dịch vụ công Quốc gia.",
        "Phân loại 03 loại (A Xuất sắc, B Đạt yêu cầu, C Không đạt yêu cầu); Bộ Công an công bố CSDL Phụ lục I, II trên Cổng dữ liệu quốc gia, còn bộ, cơ quan trung ương, địa phương công bố các CSDL còn lại.",
        "Phân loại theo 03 mức (Tốt, Khá, Trung bình) thực hiện định kỳ 02 năm một lần; kết quả xếp hạng chỉ mang tính tham khảo kỹ thuật nội bộ, không dùng làm căn cứ điều chỉnh kế hoạch đầu tư công hay xét thi đua khen thưởng.",
        "Phân loại theo 05 cấp độ trưởng thành dữ liệu tương ứng cấp độ an toàn hệ thống thông tin; mỗi bộ, cơ quan trung ương và địa phương tự ban hành bộ chỉ số xếp hạng riêng để đánh giá các cơ sở dữ liệu tại Phụ lục II."
      ],
      answer: 1,
      citation: "Khoản 1, Khoản 3, Khoản 4, Khoản 5, Khoản 6 và Khoản 7 Điều 15 Nghị định số 278/2025/NĐ-CP",
      explanation: "Điều 15 Nghị định 278/2025/NĐ-CP quy định xếp hạng CSDL định kỳ hằng năm theo 03 loại: Loại A (Xuất sắc), Loại B (Đạt yêu cầu), Loại C (Không đạt yêu cầu); làm căn cứ điều chỉnh kế hoạch đầu tư công, ngân sách nhà nước và xét thi đua khen thưởng. Bộ Công an ban hành Bộ chỉ số, đánh giá và công bố trên Cổng dữ liệu quốc gia đối với CSDL thuộc Phụ lục I, II; các bộ, cơ quan trung ương, địa phương dựa trên Bộ chỉ số của Bộ Công an để đánh giá, công bố các CSDL còn lại thuộc phạm vi quản lý.",
      distractorMap: {
        0: "Sai số mức xếp hạng (03 loại A/B/C, không phải 04) và sai thẩm quyền (bộ, cơ quan TW, địa phương công bố các CSDL ngoài Phụ lục I, II).",
        2: "Sai tên mức xếp hạng, sai chu kỳ (đúng là hằng năm) và sai hệ quả pháp lý (kết quả xếp hạng LÀ căn cứ điều chỉnh đầu tư công và thi đua khen thưởng).",
        3: "Sai vì xếp hạng CSDL có 03 loại (A, B, C) và tất cả phải áp dụng thống nhất Bộ chỉ số do Bộ Công an ban hành, không tự ban hành bộ chỉ số riêng."
      },
      memoryTip: "Đ15 NĐ 278: Xếp hạng CSDL hằng năm = 3 loại A (Xuất sắc) / B (Đạt) / C (Không đạt); BCA công bố PL I–II trên Cổng DLQG; Bộ/Tỉnh công bố CSDL còn lại."
    },
    {
      id: "V2A-115",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: ["DOC15", "DOC13"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Xét tác động pháp lý của Điều 23 Nghị định số 278/2025/NĐ-CP (ký ngày 22/10/2025) đối với hệ thống văn bản về kết nối, chia sẻ và quản trị dữ liệu trước đó, nhận định nào sau đây là CHÍNH XÁC?",
      options: [
        "Nghị định số 278/2025/NĐ-CP có hiệu lực sau 45 ngày kể từ ngày ký và chỉ bãi bỏ một số điều khoản kỹ thuật của Nghị định số 47/2020/NĐ-CP, giữ nguyên hiệu lực phần còn lại đến hết năm 2026.",
        "Nghị định số 278/2025/NĐ-CP bãi bỏ đồng thời Nghị định số 47/2020/NĐ-CP và Nghị định số 194/2025/NĐ-CP, đồng thời giao Bộ trưởng Bộ Công an ban hành Khung quản trị, quản lý dữ liệu quốc gia.",
        "Nghị định số 278/2025/NĐ-CP có hiệu lực kể từ ngày ký ban hành (22/10/2025), làm hết hiệu lực toàn bộ Nghị định số 47/2020/NĐ-CP và sửa đổi Điều 14 Nghị định số 165/2025/NĐ-CP giao Thủ tướng Chính phủ ban hành Khung quản trị, quản lý dữ liệu quốc gia.",
        "Nghị định số 278/2025/NĐ-CP có hiệu lực từ ngày 01/01/2026, kế thừa toàn bộ Nghị định số 47/2020/NĐ-CP làm văn bản hướng dẫn song hành và sửa đổi Nghị định số 165/2025/NĐ-CP để giao Bộ Khoa học và Công nghệ ban hành Khung quản trị dữ liệu."
      ],
      answer: 2,
      citation: "Khoản 1, Khoản 2 và Khoản 3 Điều 23 Nghị định số 278/2025/NĐ-CP",
      explanation: "Điều 23 Nghị định 278/2025/NĐ-CP quy định: (1) Hiệu lực thi hành kể từ ngày ký ban hành (22/10/2025); (2) Nghị định 47/2020/NĐ-CP hết hiệu lực thi hành kể từ ngày Nghị định này có hiệu lực; (3) Sửa đổi Khoản 1, 2 Điều 14 Nghị định 165/2025/NĐ-CP khẳng định Thủ tướng Chính phủ ban hành Khung quản trị, quản lý dữ liệu quốc gia áp dụng chung cho cơ quan nhà nước có kết nối, chia sẻ dữ liệu với Trung tâm dữ liệu quốc gia.",
      distractorMap: {
        0: "Sai cả thời điểm hiệu lực (có hiệu lực ngay từ ngày ký 22/10/2025) lẫn phạm vi bãi bỏ (NĐ 47/2020 hết hiệu lực toàn bộ, không giữ phần còn lại).",
        1: "Sai vì NĐ 278/2025 không bãi bỏ NĐ 194/2025/NĐ-CP và thẩm quyền ban hành Khung quản trị, quản lý dữ liệu quốc gia thuộc Thủ tướng Chính phủ.",
        3: "Sai ngày hiệu lực, sai quan hệ với NĐ 47/2020 (đã hết hiệu lực) và sai cơ quan ban hành Khung quản trị dữ liệu quốc gia (Thủ tướng Chính phủ)."
      },
      memoryTip: "Đ23 NĐ 278: Hiệu lực NGAY ngày ký 22/10/2025 → Xóa sổ toàn bộ NĐ 47/2020 + Sửa Đ14 NĐ 165 giao Thủ tướng ban hành Khung quản trị DLQG!"
    },
    {
      id: "V2A-116",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: ["DOC17"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Ủy ban nhân dân tỉnh X xây dựng kế hoạch chuyển tiếp để chuẩn hóa các cơ sở dữ liệu địa phương theo Khung kiến trúc dữ liệu quốc gia, Từ điển dữ liệu dùng chung và hoàn thành kết nối bắt buộc qua Nền tảng chia sẻ, điều phối dữ liệu. Theo Điều 24 Nghị định số 278/2025/NĐ-CP, hai mốc thời hạn bắt buộc nào phải được xác lập chính xác trong kế hoạch?",
      options: [
        "Chuẩn hóa dữ liệu và ban hành các danh mục đối với cơ sở dữ liệu tại Phụ lục I trước ngày 31/12/2025; hoàn thành chuẩn hóa các cơ sở dữ liệu còn lại và thực hiện kết nối bắt buộc thống nhất qua Nền tảng chia sẻ, điều phối dữ liệu chậm nhất đến ngày 31/12/2026.",
        "Hoàn thành chuẩn hóa đồng loạt cả Phụ lục I và Phụ lục II trước ngày 30/6/2026; hoàn thành kết nối thống nhất toàn bộ hệ thống thông tin của các cơ quan trong hệ thống chính trị qua Nền tảng chia sẻ, điều phối dữ liệu chậm nhất đến ngày 31/12/2027.",
        "Chuẩn hóa cơ sở dữ liệu tại Phụ lục I trước ngày 01/7/2026 để đồng bộ với ngày Luật An ninh mạng có hiệu lực; hoàn thành chuẩn hóa các cơ sở dữ liệu còn lại trước ngày 31/12/2028 và kết nối thống nhất trước năm 2030.",
        "Hoàn thành ban hành danh mục dữ liệu chủ chuyên ngành đối với Phụ lục I trước ngày 31/12/2025; riêng các cơ sở dữ liệu cấp tỉnh được tự chọn thời điểm kết nối qua Nền tảng chia sẻ, điều phối dữ liệu đến hết ngày 30/6/2027."
      ],
      answer: 0,
      citation: "Khoản 1, Khoản 2 và Khoản 3 Điều 24 Nghị định số 278/2025/NĐ-CP",
      explanation: "Điều 24 Nghị định 278/2025/NĐ-CP quy định hai mốc chuyển tiếp rất chặt: (1) Trước ngày 31/12/2025: chuẩn hóa dữ liệu và ban hành danh mục dữ liệu chủ chuyên ngành, dữ liệu mở, dữ liệu dùng chung đối với các CSDL trọng điểm ưu tiên tại Phụ lục I; (2) Trước/chậm nhất ngày 31/12/2026: hoàn thành chuẩn hóa các CSDL, HTTT còn lại và thực hiện kết nối, chia sẻ dữ liệu bắt buộc thống nhất thông qua Nền tảng chia sẻ, điều phối dữ liệu.",
      distractorMap: {
        1: "Sai cả hai mốc thời hạn: Phụ lục I phải hoàn thành chuẩn hóa trước 31/12/2025 và mốc kết nối thống nhất toàn hệ thống là chậm nhất 31/12/2026.",
        2: "Sai vì trộn lẫn mốc hiệu lực Luật An ninh mạng 01/7/2026 và tự kéo dài thời hạn chuẩn hóa, kết nối sang năm 2028–2030.",
        3: "Sai ở vế sau vì mốc 31/12/2026 là bắt buộc áp dụng thống nhất chung cho toàn hệ thống chính trị, địa phương không được tự kéo dài sang năm 2027."
      },
      memoryTip: "2 mốc Đ24 NĐ 278: Phụ lục I → trước 31/12/2025; Còn lại + Kết nối thống nhất qua NDOP → chậm nhất 31/12/2026!"
    },
    {
      id: "V2A-117",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: ["DOC12", "DOC15"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "phu-dinh",
      question: "Theo Điều 11 và Điều 16 Nghị định số 278/2025/NĐ-CP về chia sẻ dữ liệu xuyên biên giới và chi phí chia sẻ, sử dụng dữ liệu, khẳng định nào sau đây là SAI?",
      options: [
        "Việc chia sẻ dữ liệu xuyên biên giới giữa Việt Nam với quốc gia, đối tác quốc tế phải tuân thủ pháp luật về dữ liệu, an toàn thông tin mạng, bảo vệ chủ quyền quốc gia và ghi nhật ký, kiểm soát truy cập trong toàn bộ quá trình.",
        "Các bộ, cơ quan trung ương, địa phương khi kết nối, chia sẻ dữ liệu xuyên biên giới phải cập nhật kết quả trên Hệ thống Từ điển dữ liệu dùng chung; nếu chuyển dữ liệu cốt lõi, dữ liệu quan trọng thì thực hiện theo pháp luật về dữ liệu.",
        "Việc chia sẻ dữ liệu giữa các cơ sở dữ liệu thuộc bộ, cơ quan trung ương, địa phương để phục vụ quản lý nhà nước, chỉ đạo điều hành, cải cách hành chính, cung cấp dịch vụ công không được thu phí dưới bất kỳ hình thức nào trừ trường hợp pháp luật quy định khác.",
        "Mọi trường hợp chia sẻ dữ liệu từ cơ sở dữ liệu của cơ quan nhà nước, bao gồm cả chia sẻ nhằm mục đích thương mại và khai thác giá trị gia tăng, đều tuyệt đối không được phép đề xuất phương án tài chính hay thu phí."
      ],
      answer: 3,
      citation: "Điều 11 và Điều 16 Nghị định số 278/2025/NĐ-CP",
      explanation: "Khoản 2 Điều 16 Nghị định 278/2025/NĐ-CP quy định rõ: 'Trường hợp chia sẻ dữ liệu nhằm mục đích thương mại, khai thác giá trị gia tăng, cơ quan chủ quản dữ liệu có quyền đề xuất phương án tài chính, khai thác dữ liệu theo quy định của pháp luật.' Do đó khẳng định tuyệt đối không được đề xuất phương án tài chính là sai.",
      distractorMap: {
        0: "Sai vì đây là nguyên tắc đúng quy định tại Khoản 2 Điều 11 Nghị định 278/2025/NĐ-CP về chia sẻ dữ liệu xuyên biên giới.",
        1: "Sai vì đây là nghĩa vụ đúng quy định tại Khoản 3 Điều 11 về cập nhật kết quả lên Từ điển dữ liệu dùng chung và tuân thủ Luật Dữ liệu với DL cốt lõi/quan trọng.",
        2: "Sai vì đây là nguyên tắc miễn phí đúng quy định tại Khoản 1 Điều 16 đối với mục tiêu quản lý nhà nước, chỉ đạo điều hành và dịch vụ công."
      },
      memoryTip: "Đ16 NĐ 278: QLNN/DVC = không thu phí (trừ luật khác); Thương mại/giá trị gia tăng = chủ quản CÓ QUYỀN đề xuất phương án tài chính!"
    },
    {
      id: "V2A-118",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: ["DOC17"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Đối chiếu Phụ lục I và Phụ lục II ban hành kèm theo Nghị định số 278/2025/NĐ-CP về đơn vị chủ quản các cơ sở dữ liệu bắt buộc kết nối, chia sẻ:\n(I) Cơ sở dữ liệu quốc gia về An sinh xã hội thuộc Phụ lục I do Bộ Nội vụ làm đơn vị chủ quản dữ liệu.\n(II) Cơ sở dữ liệu tổ chức Đảng, đảng viên, cán bộ công chức, viên chức thuộc Phụ lục I do Văn phòng Trung ương Đảng làm đơn vị chủ quản dữ liệu.\n(III) Cơ sở dữ liệu quốc gia về Kiểm soát tài sản, thu nhập thuộc Phụ lục I do Thanh tra Chính phủ làm đơn vị chủ quản dữ liệu.\n(IV) Cơ sở dữ liệu quốc gia về Đất đai và Cơ sở dữ liệu ngành Nông nghiệp tại Phụ lục I do Bộ Tài nguyên và Môi trường (cũ) chủ quản tách biệt với Bộ Nông nghiệp và Phát triển nông thôn.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (III).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 1,
      citation: "Phụ lục I ban hành kèm theo Nghị định số 278/2025/NĐ-CP",
      explanation: "Đối chiếu Phụ lục I (13 CSDL trọng điểm ưu tiên) kèm theo Nghị định 278/2025/NĐ-CP: mục 11 CSDLQG về An sinh xã hội do Bộ Nội vụ chủ quản (I đúng); mục 12 CSDL tổ chức Đảng, đảng viên, CBCCVC do Văn phòng Trung ương Đảng chủ quản (II đúng); mục 8 CSDLQG về Kiểm soát tài sản, thu nhập do Thanh tra Chính phủ chủ quản (III đúng). (IV) sai vì sau sắp xếp tổ chức bộ máy năm 2025, mục 1 (CSDLQG Đất đai) và mục 10 (CSDL ngành Nông nghiệp) đều do Bộ Nông nghiệp và Môi trường chủ quản.",
      distractorMap: {
        0: "Sai vì bỏ sót mục 12 Phụ lục I về vai trò chủ quản của Văn phòng Trung ương Đảng đối với CSDL tổ chức Đảng, đảng viên, CBCCVC nêu tại (II).",
        2: "Sai vì bỏ sót (I) và chọn nhầm (IV) vốn ghi sai tên cơ quan chủ quản cũ trước khi hợp nhất thành Bộ Nông nghiệp và Môi trường.",
        3: "Sai vì đưa nhầm nhận định sai (IV): theo Phụ lục I NĐ 278/2025, đơn vị chủ quản là Bộ Nông nghiệp và Môi trường."
      },
      memoryTip: "Phụ lục I NĐ 278 (13 CSDL trọng điểm): An sinh XH = Bộ Nội vụ; Tổ chức Đảng & CBCCVC = VP TW Đảng; Kiểm soát tài sản = Thanh tra CP; Đất đai & Nông nghiệp = Bộ NN&MT."
    },
    {
      id: "V2A-119",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Mục I Chương I tài liệu ban hành kèm theo Quyết định số 2439/QĐ-TTg ngày 04/11/2025, mối quan hệ cốt lõi giữa ba trụ cột (Khung kiến trúc dữ liệu quốc gia, Khung quản trị, quản lý dữ liệu quốc gia và Từ điển dữ liệu dùng chung) được xác định như thế nào?",
      options: [
        "Từ điển dữ liệu dùng chung đóng vai trò nền tảng hỗ trợ thiết kế và triển khai thống nhất; Khung kiến trúc dữ liệu quốc gia được thiết kế dựa trên Từ điển và Khung quản trị; Khung quản trị là công cụ vận hành, giám sát việc thực thi Khung kiến trúc và duy trì Từ điển.",
        "Khung kiến trúc dữ liệu quốc gia là công cụ giám sát thi hành pháp luật ở tầng cao nhất; Từ điển dữ liệu dùng chung là công cụ vận hành lưu trữ kỹ thuật tại trung tâm dữ liệu; còn Khung quản trị chỉ đóng vai trò danh mục thuật ngữ tham khảo.",
        "Cả ba thành phần được xây dựng và vận hành độc lập theo ba giai đoạn nối tiếp nhau, trong đó Khung quản trị dữ liệu chỉ được triển khai sau khi hoàn thành toàn bộ Khung kiến trúc dữ liệu cấp tỉnh và Từ điển dữ liệu quốc tế.",
        "Khung quản trị, quản lý dữ liệu quốc gia quyết định cấu trúc phần cứng của Trung tâm dữ liệu quốc gia; Từ điển dữ liệu dùng chung chỉ áp dụng riêng cho dữ liệu mở; còn Khung kiến trúc chỉ điều chỉnh khối cơ quan hành chính thuộc Chính phủ."
      ],
      answer: 0,
      citation: "Mục I Chương I Phụ lục ban hành kèm theo Quyết định số 2439/QĐ-TTg",
      explanation: "Mục I Chương I QĐ 2439/QĐ-TTg xác định rõ vai trò tương hỗ của 03 trụ cột: (1) Khung kiến trúc dữ liệu quốc gia được thiết kế dựa trên Từ điển dữ liệu dùng chung và Khung quản trị, quản lý dữ liệu quốc gia; (2) Khung quản trị, quản lý dữ liệu quốc gia là công cụ vận hành, giám sát việc thực thi Khung kiến trúc và duy trì Từ điển; (3) Từ điển dữ liệu dùng chung đóng vai trò nền tảng hỗ trợ thiết kế và triển khai thống nhất, bảo đảm dữ liệu 'đúng, đủ, sạch, sống, thống nhất, dùng chung'.",
      distractorMap: {
        1: "Sai vì đảo lộn hoàn toàn chức năng ba trụ cột: Khung quản trị mới là công cụ vận hành, giám sát và Từ điển mới là nền tảng chuẩn hóa thuật ngữ.",
        2: "Sai vì QĐ 2439/QĐ-TTg yêu cầu ba trụ cột được thiết kế, ban hành và triển khai đồng bộ, gắn kết chặt chẽ với nhau chứ không tách rời nối tiếp.",
        3: "Sai vì Từ điển áp dụng cho toàn bộ dữ liệu dùng chung (không chỉ dữ liệu mở) và Khung kiến trúc áp dụng cho cả hệ thống chính trị (Đảng, Quốc hội, Tòa án, VKS, MTTQ, UBND)."
      },
      memoryTip: "3 trụ cột QĐ 2439: Từ điển = Nền tảng; Kiến trúc = Thiết kế dựa trên Từ điển & Quản trị; Quản trị = Công cụ vận hành, giám sát & duy trì."
    },
    {
      id: "V2A-120",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC15", "DOC16"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điểm a Khoản 1 Mục II Chương II Khung kiến trúc dữ liệu quốc gia tại Quyết định số 2439/QĐ-TTg, yêu cầu pháp lý – kỹ thuật cốt lõi nào phải được hoàn thành trong các quy trình nghiệp vụ, thủ tục hành chính có cập nhật, thay đổi dữ liệu chủ thuộc danh mục cơ sở dữ liệu quốc gia?",
      options: [
        "Đơn vị giải quyết thủ tục hành chính chỉ cần lưu trữ bản ghi dữ liệu chủ thay đổi tại cơ sở dữ liệu cục bộ của địa phương và định kỳ hằng quý gửi báo cáo thống kê tổng hợp về Bộ chủ quản ngành.",
        "Cơ quan thực hiện thủ tục hành chính phải sao lưu song song dữ liệu chủ mới thay đổi lên ít nhất ba nền tảng chia sẻ dữ liệu độc lập để tạo thành nhiều nguồn dữ liệu gốc đối chiếu chéo với nhau.",
        "Các quy trình nghiệp vụ, thủ tục hành chính có cập nhật, thay đổi dữ liệu chủ thuộc danh mục cơ sở dữ liệu quốc gia phải hoàn thành bước cập nhật vào Cơ sở dữ liệu tổng hợp quốc gia để thông tin chứa bởi dữ liệu chủ đó có giá trị pháp lý.",
        "Dữ liệu chủ sau khi thay đổi trong quy trình thủ tục hành chính chỉ có giá trị pháp lý khi được cơ quan chủ quản in ra văn bản giấy, đóng dấu đỏ xác nhận và số hóa lại thành tệp định dạng mở."
      ],
      answer: 2,
      citation: "Điểm a Khoản 1 Mục II Chương II Khung kiến trúc dữ liệu quốc gia (Quyết định số 2439/QĐ-TTg)",
      explanation: "Nguyên tắc thu thập, tạo lập, cập nhật dữ liệu tại Điểm a Khoản 1 Mục II Chương II QĐ 2439/QĐ-TTg nêu rõ: Cơ sở dữ liệu tổng hợp quốc gia có chức năng quản lý thống nhất dữ liệu chủ quốc gia; các quy trình nghiệp vụ, thủ tục hành chính có thực hiện cập nhật, thay đổi dữ liệu chủ thuộc danh mục CSDLQG phải hoàn thành bước cập nhật vào Cơ sở dữ liệu tổng hợp quốc gia để thông tin chứa bởi dữ liệu chủ đó có giá trị pháp lý.",
      distractorMap: {
        0: "Sai vì chỉ lưu cục bộ và báo cáo hằng quý vi phạm nguyên tắc cập nhật đồng bộ liên tục và không bảo đảm giá trị pháp lý thống nhất tại CSDL tổng hợp quốc gia.",
        1: "Sai vì trái với nguyên tắc 'Một nguồn dữ liệu gốc duy nhất' và 'Tối thiểu hóa trung gian kết nối dữ liệu' của Khung kiến trúc dữ liệu quốc gia.",
        3: "Sai vì đi ngược lại nguyên tắc giao dịch điện tử và quản trị dựa trên dữ liệu số, không có yêu cầu in bản giấy đóng dấu đỏ để tạo giá trị pháp lý cho dữ liệu chủ."
      },
      memoryTip: "QĐ 2439 (Ch.II Mục II.1): Quy trình TTHC thay đổi DL chủ CSDLQG → PHẢI hoàn thành bước cập nhật vào CSDL tổng hợp quốc gia để có GIÁ TRỊ PHÁP LÝ!"
    },
    {
      id: "V2A-121",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét Sơ đồ tổng quát và Sơ đồ logic luồng chia sẻ, điều phối dữ liệu quốc gia tại Mục III Chương II Quyết định số 2439/QĐ-TTg:\n(I) Nền tảng chia sẻ, điều phối dữ liệu quốc gia (NDOP) cung cấp 04 thành phần chính gồm: Tích hợp dữ liệu quốc gia, Phân phối dữ liệu quốc gia, Chia sẻ dữ liệu quốc gia và Thành phần bảo mật điểm kết nối (AGN – Agent Node).\n(II) Nền tảng chia sẻ, điều phối dữ liệu cấp bộ/địa phương (LDOP) bao gồm các thành phần cơ bản có chức năng tương tự NDOP (tích hợp, phân phối, chia sẻ dữ liệu) và trao đổi dữ liệu với NDOP thông qua AGN.\n(III) Các nền tảng tích hợp, chia sẻ dữ liệu hiện có như VDXP của Văn phòng Chính phủ và LGSP của các cơ quan trực thuộc Chính phủ, UBND cấp tỉnh cần được nâng cấp về kiến trúc để phù hợp với Khung kiến trúc dữ liệu quốc gia.\n(IV) Trong mô hình Sơ đồ tổng quát, Cơ sở dữ liệu tổng hợp quốc gia đóng vai trò hệ thống vệ tinh gửi dữ liệu về từng cơ sở dữ liệu chuyên ngành cấp tỉnh quản lý tập trung.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (I), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 1,
      citation: "Khoản 1 và Khoản 2 Mục III Chương II Khung kiến trúc dữ liệu quốc gia (Quyết định số 2439/QĐ-TTg)",
      explanation: "(I) đúng theo điểm b Khoản 2 Mục III; (II) đúng theo điểm b Khoản 2 Mục III; (III) đúng theo điểm c Khoản 1 Mục III. (IV) sai vì đảo ngược vai trò trung tâm – vệ tinh: Cơ sở dữ liệu tổng hợp quốc gia nằm ở TRUNG TÂM, còn các CSDL quốc gia, CSDL dùng chung, CSDL chuyên ngành và HTTT của các cơ quan là các hệ thống vệ tinh cung cấp dữ liệu cho CSDL tổng hợp quốc gia.",
      distractorMap: {
        0: "Sai vì bỏ sót định hướng quan trọng về nâng cấp kiến trúc VDXP và LGSP nêu tại điểm c Khoản 1 Mục III ở nhận định (III).",
        2: "Sai vì bỏ sót cấu trúc tương đồng của LDOP nêu ở (II) và chọn nhầm nhận định đảo ngược trung tâm – vệ tinh ở (IV).",
        3: "Sai vì nhận định (IV) đảo ngược hoàn toàn kiến trúc: CSDL tổng hợp quốc gia ở trung tâm, các CSDL khác là vệ tinh."
      },
      memoryTip: "NDOP = 4 khối (Tích hợp + Phân phối + Chia sẻ + AGN); LDOP ↔ AGN ↔ NDOP; CSDL tổng hợp QG ở TRUNG TÂM, các CSDL khác là VỆ TINH."
    },
    {
      id: "V2A-122",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC12"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "phu-dinh",
      question: "Theo Khoản 3 Mục III Chương II Quyết định số 2439/QĐ-TTg, có 06 miền dữ liệu cơ bản (dữ liệu lõi) được ưu tiên phát triển đến năm 2030 tại Trung tâm dữ liệu quốc gia với miền dữ liệu Con người là trung tâm. Miền dữ liệu nào sau đây KHÔNG nằm trong danh sách 06 miền dữ liệu cơ bản đó?",
      options: [
        "Miền dữ liệu về Tổ chức (doanh nghiệp, cơ quan nhà nước, tổ chức khác gắn với định danh tổ chức và đăng ký doanh nghiệp) và Miền dữ liệu về Tài sản (bất động sản, động sản, tài sản vô hình, tài sản khác).",
        "Miền dữ liệu về Địa chính (dữ liệu thuộc tính đất đai và dữ liệu không gian đất đai về ô, thửa đất, ranh giới) và Miền dữ liệu về Địa chỉ (mã địa chỉ số, địa chỉ hành chính, tọa độ không gian).",
        "Miền dữ liệu Nền địa lý (dữ liệu dân cư, dữ liệu biên giới địa giới, dữ liệu thủy văn, dữ liệu giao thông thể hiện đặc điểm không gian, địa hình).",
        "Miền dữ liệu Giao dịch tài chính – ngân hàng thương mại (lịch sử chuyển khoản liên ngân hàng, số dư tài khoản chứng khoán và hợp đồng tín dụng bán lẻ của các ngân hàng cổ phần)."
      ],
      answer: 3,
      citation: "Khoản 3 và Điểm b Khoản 5 Mục III Chương II Khung kiến trúc dữ liệu quốc gia (Quyết định số 2439/QĐ-TTg)",
      explanation: "Khoản 3 và Điểm b Khoản 5 Mục III Chương II QĐ 2439/QĐ-TTg quy định rõ 06 miền dữ liệu cơ bản (06 CSDL cơ bản ưu tiên xây dựng đến 2030 tại TTDLQG) gồm: (1) Con người (trung tâm), (2) Tổ chức, (3) Tài sản, (4) Địa chính, (5) Địa chỉ, (6) Nền địa lý. Không có miền dữ liệu cơ bản riêng mang tên 'Giao dịch tài chính – ngân hàng thương mại'.",
      distractorMap: {
        0: "Sai vì cả Tổ chức và Tài sản đều là 02 trong số 06 miền dữ liệu cơ bản ưu tiên phát triển đến năm 2030 tại TTDLQG.",
        1: "Sai vì cả Địa chính và Địa chỉ đều nằm trong 06 miền dữ liệu cơ bản được mô hình hóa chi tiết tại Hình 7 và Hình 8 QĐ 2439/QĐ-TTg.",
        2: "Sai vì Nền địa lý là miền dữ liệu thứ 6 trong danh sách 06 miền dữ liệu cơ bản với 04 nhóm thành phần tại Hình 9."
      },
      memoryTip: "6 miền dữ liệu lõi QĐ 2439 (đến 2030): Con người (trung tâm) – Tổ chức – Tài sản – Địa chính – Địa chỉ – Nền địa lý!"
    },
    {
      id: "V2A-123",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC15"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điểm a Khoản 3 Mục IV Chương II Quyết định số 2439/QĐ-TTg về mô hình 08 lớp dữ liệu dùng chung, cách phân biệt nào sau đây là CHÍNH XÁC giữa ba loại Siêu dữ liệu (Metadata) và giữa Dữ liệu tổng hợp với Dữ liệu kết quả phân tích?",
      options: [
        "Siêu dữ liệu gồm kỹ thuật (bảng, cột, kiểu dữ liệu), hoạt động (luồng dữ liệu, điều phối) và nghiệp vụ (từ vựng nghiệp vụ, phân loại); Dữ liệu tổng hợp là kết quả thống kê khái quát, còn Dữ liệu kết quả phân tích là dữ liệu suy diễn từ mô hình học máy, trí tuệ nhân tạo.",
        "Siêu dữ liệu chỉ gồm siêu dữ liệu phần cứng và siêu dữ liệu bảo mật mạng; Dữ liệu tổng hợp là dữ liệu thô thu thập từ mạng xã hội và cảm biến IoT, còn Dữ liệu kết quả phân tích là bảng danh mục mã hóa chuẩn do bộ, ngành ban hành.",
        "Siêu dữ liệu hoạt động mô tả cấu trúc bảng và chỉ mục tĩnh trong từ điển kỹ thuật; còn Dữ liệu tổng hợp và Dữ liệu kết quả phân tích là hai cách gọi đồng nhất cùng chỉ lớp dữ liệu mở công bố rộng rãi cho người dân, doanh nghiệp.",
        "Siêu dữ liệu nghiệp vụ mô tả luồng di chuyển dữ liệu giữa các máy chủ vật lý; còn Dữ liệu kết quả phân tích chỉ được tạo ra từ thao tác cộng dồn thống kê thủ công trên dữ liệu danh mục dùng chung mà không sử dụng dữ liệu lớn hay trí tuệ nhân tạo."
      ],
      answer: 0,
      citation: "Điểm a Khoản 3 Mục IV Chương II Khung kiến trúc dữ liệu quốc gia (Quyết định số 2439/QĐ-TTg)",
      explanation: "Điểm a Khoản 3 Mục IV Chương II QĐ 2439/QĐ-TTg chia Siêu dữ liệu (metadata) thành: kỹ thuật (technical metadata: bảng, cột, kiểu dữ liệu, chỉ mục), hoạt động (operational metadata: luồng dữ liệu, di chuyển, điều phối) và nghiệp vụ (business metadata: từ vựng nghiệp vụ, phân cấp, phân loại; kèm siêu dữ liệu xã hội). Đồng thời phân biệt rõ Dữ liệu tổng hợp (aggregate data: xử lý, tập hợp, thống kê khái quát) với Dữ liệu kết quả phân tích/suy diễn (inferred data: áp dụng ML/AI phân tích nâng cao các lớp dữ liệu tổng hợp, dữ liệu lớn và dữ liệu gốc).",
      distractorMap: {
        1: "Sai vì định nghĩa sai cả 3 loại siêu dữ liệu lẫn nhầm dữ liệu lớn (Big Data từ IoT/mạng xã hội) thành dữ liệu tổng hợp và nhầm dữ liệu danh mục thành dữ liệu phân tích.",
        2: "Sai vì mô tả bảng/chỉ mục tĩnh là siêu dữ liệu kỹ thuật (không phải hoạt động) và Dữ liệu tổng hợp, Dữ liệu phân tích, Dữ liệu mở là 03 lớp riêng biệt trong 08 lớp dữ liệu.",
        3: "Sai vì mô tả luồng di chuyển dữ liệu thuộc siêu dữ liệu hoạt động và dữ liệu kết quả phân tích đặc trưng bởi việc ứng dụng học máy (ML), trí tuệ nhân tạo (AI)."
      },
      memoryTip: "QĐ 2439: Metadata = Kỹ thuật (bảng/cột) + Hoạt động (luồng) + Nghiệp vụ (từ vựng); Tổng hợp = thống kê khái quát; Phân tích (inferred) = ML/AI suy diễn!"
    },
    {
      id: "V2A-124",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sở KH&CN tỉnh X tham mưu lựa chọn mô hình triển khai quản lý các lớp dữ liệu dùng chung của tỉnh theo Khuyến nghị tại Điểm d Khoản 6 Mục IV Chương II Quyết định số 2439/QĐ-TTg, biết rằng nhóm Dữ liệu chủ của tỉnh hiện đang chạy song song trên cả phần mềm nội bộ tự làm chủ thiết kế và một số phần mềm thương mại mua sẵn. Phương án lựa chọn mô hình tối ưu đúng khuyến nghị là:",
      options: [
        "Áp dụng Mô hình 01 (Quản lý tập trung) cho tất cả 06 lớp dữ liệu dùng chung từ siêu dữ liệu, dữ liệu danh mục, dữ liệu chủ cho đến dữ liệu giao dịch chuyên ngành và dữ liệu mở để loại bỏ hoàn toàn độ trễ đồng bộ.",
        "Áp dụng Mô hình 02 (Phân quyền quản lý toàn bộ) cho siêu dữ liệu và dữ liệu danh mục dùng chung; áp dụng Mô hình 01 (Quản lý tập trung) cho dữ liệu giao dịch chuyên ngành, dữ liệu tổng hợp và dữ liệu mở.",
        "Áp dụng Mô hình 01 (Quản lý tập trung) cho siêu dữ liệu và dữ liệu danh mục dùng chung; Mô hình 03 (Phân quyền quản lý một phần) cho dữ liệu chủ hỗn hợp; và Mô hình 02 (Phân quyền quản lý toàn bộ) cho dữ liệu giao dịch chuyên ngành, dữ liệu tổng hợp và dữ liệu mở.",
        "Áp dụng Mô hình 03 (Phân quyền quản lý một phần) đồng loạt cho dữ liệu danh mục dùng chung, dữ liệu giao dịch chuyên ngành và dữ liệu mở; còn dữ liệu chủ bắt buộc áp dụng Mô hình 01 bất kể có dùng phần mềm thương mại hay không."
      ],
      answer: 2,
      citation: "Điểm d Khoản 6 Mục IV Chương II Khung kiến trúc dữ liệu quốc gia (Quyết định số 2439/QĐ-TTg)",
      explanation: "Bảng khuyến nghị tại Điểm d Khoản 6 Mục IV Chương II QĐ 2439/QĐ-TTg nêu rõ: (1) Siêu dữ liệu/từ điển dữ liệu và Dữ liệu danh mục dùng chung → chỉ khuyến nghị Mô hình 01 (Quản lý tập trung); (2) Dữ liệu chủ trường hợp hỗn hợp cả phần mềm thương mại và phần mềm nội bộ → khuyến nghị Mô hình 03 (Phân quyền quản lý một phần); (3) Dữ liệu giao dịch/chuyên ngành, Dữ liệu tổng hợp và Dữ liệu mở → chỉ khuyến nghị Mô hình 02 (Phân quyền quản lý toàn bộ).",
      distractorMap: {
        0: "Sai vì QĐ 2439 ghi rõ 'Không khuyến nghị' Mô hình 01 cho Dữ liệu giao dịch/chuyên ngành, Dữ liệu tổng hợp và Dữ liệu mở.",
        1: "Sai vì đảo ngược hoàn toàn bảng khuyến nghị giữa lớp siêu dữ liệu/danh mục (cần MH 01) và lớp dữ liệu giao dịch/tổng hợp/mở (cần MH 02).",
        3: "Sai vì Mô hình 03 không được khuyến nghị cho danh mục, giao dịch hay dữ liệu mở; và với dữ liệu chủ hỗn hợp (thương mại + nội bộ), khuyến nghị chuẩn là Mô hình 03."
      },
      memoryTip: "Bảng khuyến nghị QĐ 2439: Metadata + Danh mục = MH1 (Tập trung); Giao dịch + Tổng hợp + Mở = MH2 (Phân quyền toàn bộ); Dữ liệu chủ hỗn hợp = MH3!"
    },
    {
      id: "V2A-125",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các mô hình tham chiếu luồng chia sẻ, điều phối dữ liệu tại Khoản 5 Mục IV Chương II Quyết định số 2439/QĐ-TTg:\n(I) Hai mô hình nghiệp vụ cơ bản là chia sẻ dữ liệu theo yêu cầu (bên sử dụng chủ động) và chia sẻ dữ liệu chủ động (bên chủ quản chủ động đẩy dữ liệu theo sự kiện), tương ứng 06 mô hình tham chiếu logic.\n(II) Dữ liệu từ điển và dữ liệu danh mục dùng chung có tính ổn định, ít thay đổi nên quản lý tập trung theo mô hình 'Nền tảng dữ liệu dùng chung' tại Trung tâm dữ liệu quốc gia và chia sẻ theo yêu cầu.\n(III) Việc chia sẻ dữ liệu chủ kết hợp 02 mô hình: chủ quản đồng bộ chủ động ngay trong quy trình nghiệp vụ/TTHC lên CSDL tổng hợp quốc gia, và Trung tâm dữ liệu quốc gia chia sẻ dữ liệu chủ theo yêu cầu qua NDOP.\n(IV) Đối với dữ liệu giao dịch, nghiệp vụ chuyên ngành và dữ liệu tổng hợp phục vụ thống kê, phân tích thì bắt buộc truyền đồng bộ theo thời gian thực mili-giây, không áp dụng định kỳ hằng ngày.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 1,
      citation: "Điểm a và Điểm b Khoản 5 Mục IV Chương II Khung kiến trúc dữ liệu quốc gia (Quyết định số 2439/QĐ-TTg)",
      explanation: "(I), (II) và (III) hoàn toàn chính xác theo Điểm a, Điểm b Khoản 5 Mục IV Chương II QĐ 2439/QĐ-TTg. (IV) sai vì Điểm b quy định rõ: dữ liệu giao dịch/chuyên ngành/tổng hợp truyền chủ động theo thời gian thực đối với dữ liệu phục vụ dịch vụ công, chỉ đạo điều hành, và theo ĐỊNH KỲ HẰNG NGÀY đối với dữ liệu phục vụ thống kê, phân tích.",
      distractorMap: {
        0: "Sai vì bỏ sót cơ chế kết hợp hai mô hình đặc trưng cho chia sẻ dữ liệu chủ nêu tại (III).",
        2: "Sai vì bỏ sót (I) và chọn nhầm nhận định sai tần suất đồng bộ dữ liệu thống kê, phân tích tại (IV).",
        3: "Sai vì nhận định (IV) trái với quy định đồng bộ định kỳ hằng ngày đối với dữ liệu phục vụ thống kê, phân tích."
      },
      memoryTip: "Luồng điều phối QĐ 2439: Từ điển/DMDC = Nền tảng DL dùng chung; DL chủ = Kết hợp (Chủ động đẩy lên CSDLTHQG + Chia sẻ theo yêu cầu); Thống kê/phân tích = định kỳ hằng ngày."
    },
    {
      id: "V2A-126",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC19", "DOC21"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tieu-tiet",
      question: "Khi thiết kế Kiến trúc an toàn dữ liệu 8 lớp tại Chương III Mục III.C.(5) Quyết định số 2439/QĐ-TTg cho một hệ thống cơ sở dữ liệu chuyên ngành xử lý dữ liệu cá nhân ở cấp độ nhạy cảm 3 và dữ liệu tài chính – dân cư ở cấp độ nhạy cảm 4, tổ hợp ngưỡng bắt buộc áp dụng các biện pháp kỹ thuật nào sau đây là CHÍNH XÁC?",
      options: [
        "Xác thực đa yếu tố (MFA) chỉ bắt buộc từ cấp độ nhạy cảm 5; hệ thống giám sát sự kiện bảo mật (SIEM) chỉ bắt buộc từ cấp độ 4; và che giấu dữ liệu (Masking) chỉ mang tính khuyến nghị đối với dữ liệu cá nhân cấp độ 3.",
        "Xử lý trong vùng an toàn (Confidential Computing/TEE) bắt buộc áp dụng ngay từ cấp độ nhạy cảm 2 trở lên; còn hệ thống ngăn ngừa rò rỉ dữ liệu (DLP) và giám sát cơ sở dữ liệu (DAM) chỉ áp dụng cho hệ thống lưu trữ dữ liệu mở công khai.",
        "Báo cáo sự cố an toàn dữ liệu ngay lập tức chỉ áp dụng từ sự cố cấp độ IV trở lên; che giấu dữ liệu (Masking) không áp dụng cho dữ liệu cốt lõi cấp độ 5 vì đã có mã hóa đường truyền tại Lớp 3.",
        "Xác thực đa yếu tố (MFA) và xử lý trong vùng an toàn (TEE) bắt buộc từ cấp độ nhạy cảm 4 trở lên (cùng toàn bộ tài khoản quản trị cho MFA); che giấu dữ liệu (Masking) và hệ thống SIEM bắt buộc từ cấp độ nhạy cảm 3 trở lên."
      ],
      answer: 3,
      citation: "Mục III.C.(5) Chương III Khung quản trị, quản lý dữ liệu quốc gia (Quyết định số 2439/QĐ-TTg)",
      explanation: "Khung an toàn dữ liệu 8 lớp tại Mục III.C.(5) Chương III QĐ 2439/QĐ-TTg quy định chuẩn xác các ngưỡng kỹ thuật: Lớp 3 yêu cầu MFA với mọi tài khoản quản trị và người dùng truy cập dữ liệu nhạy cảm cấp 4 trở lên; Lớp 4 yêu cầu Masking bắt buộc với dữ liệu cá nhân cấp 3 trở lên và dữ liệu quan trọng/cốt lõi cấp 4–5, Confidential Computing (TEE) yêu cầu từ cấp 4 trở lên; Lớp 7 yêu cầu SIEM bắt buộc với hệ thống xử lý dữ liệu từ cấp độ nhạy cảm 3 trở lên.",
      distractorMap: {
        0: "Sai cả ba ngưỡng: MFA áp dụng từ cấp 4+ (và tài khoản quản trị), SIEM từ cấp 3+, Masking bắt buộc cho dữ liệu cá nhân cấp 3+.",
        1: "Sai vì TEE áp dụng từ cấp 4+ (không phải cấp 2), còn DLP/DAM áp dụng cho dữ liệu cá nhân, nhạy cảm, quan trọng, cốt lõi và kho dữ liệu tập trung (không phải dữ liệu mở).",
        2: "Sai vì Lớp 8 yêu cầu báo cáo ngay khi có sự cố nghiêm trọng từ cấp độ III trở lên, và Masking bắt buộc cả với dữ liệu cốt lõi cấp 4 và 5."
      },
      memoryTip: "Ngưỡng 8 lớp an toàn DL QĐ 2439: Cấp 3+ = Masking (DL cá nhân) + SIEM + Báo cáo sự cố cấp III+; Cấp 4+ = MFA + Confidential Computing (TEE)!"
    },
    {
      id: "V2A-127",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC18"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Trong Kiến trúc an toàn dữ liệu 8 lớp tại Chương III Quyết định số 2439/QĐ-TTg, Lớp 5 quy định giám sát và đánh giá theo khung '5 yếu tố an toàn'. Yếu tố nào sau đây KHÔNG thuộc 5 yếu tố an toàn đó?",
      options: [
        "Ngân sách an toàn (Safe Budgets): cam kết dành tối thiểu 20% chi thường xuyên của đơn vị để mua sắm phần mềm thương mại hóa và thuê kiểm toán độc lập nước ngoài hằng quý.",
        "Người dùng an toàn (Safe People) và Mục đích sử dụng an toàn (Safe Projects): xác thực định danh, phân quyền rõ theo vai trò, lưu lịch sử truy cập và chỉ xử lý dữ liệu khi có phê duyệt, hợp đồng hoặc căn cứ pháp lý cụ thể.",
        "Dữ liệu phù hợp (Safe Data) và Môi trường an toàn (Safe Settings): khai thác đúng phạm vi, phân loại đã xác định và triển khai trên hạ tầng có kiểm soát vật lý, phân vùng bảo mật, cách ly môi trường thử nghiệm khỏi sản xuất.",
        "Kết quả đầu ra an toàn (Safe Outputs): kiểm duyệt thông tin đầu ra không tiết lộ dữ liệu cá nhân, nhạy cảm hoặc nội bộ và không chia sẻ dữ liệu thô nếu thiếu biện pháp ẩn danh, che giấu hoặc mã hóa."
      ],
      answer: 0,
      citation: "Lớp 5 – Mục III.C.(5) Chương III Khung quản trị, quản lý dữ liệu quốc gia (Quyết định số 2439/QĐ-TTg)",
      explanation: "Lớp 5 trong Khung an toàn dữ liệu 8 lớp tại QĐ 2439/QĐ-TTg quy định đúng 5 yếu tố an toàn (Five Safes): (1) Người dùng an toàn (Safe People), (2) Mục đích sử dụng an toàn (Safe Projects), (3) Dữ liệu phù hợp (Safe Data), (4) Môi trường an toàn (Safe Settings), (5) Kết quả đầu ra an toàn (Safe Outputs). Không có yếu tố 'Ngân sách an toàn (Safe Budgets)'.",
      distractorMap: {
        1: "Sai vì Safe People và Safe Projects đều là hai yếu tố chính thức đầu tiên trong khung '5 yếu tố an toàn' tại Lớp 5.",
        2: "Sai vì Safe Data và Safe Settings đều là hai yếu tố chính thức tiếp theo trong khung '5 yếu tố an toàn' tại Lớp 5.",
        3: "Sai vì Safe Outputs là yếu tố chính thức thứ 5 của khung '5 yếu tố an toàn', bảo đảm đầu ra không rò rỉ dữ liệu thô nhạy cảm."
      },
      memoryTip: "5 Safes (Lớp 5 QĐ 2439): People – Projects – Data – Settings – Outputs (KHÔNG có Budgets!)."
    },
    {
      id: "V2A-128",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Ủy ban nhân dân tỉnh X thành lập mô hình tổ chức quản lý, vận hành quản trị dữ liệu theo Lớp quản trị dữ liệu (Mục III.B Chương III Quyết định số 2439/QĐ-TTg) gồm 05 bộ phận chuyên trách. Khi phân công hai nhiệm vụ: (1) trực tiếp vận hành hạ tầng vỏ trạm, trực hệ thống 24/7, khắc phục sự cố và bảo đảm an ninh vật lý; và (2) nghiên cứu triển khai sản phẩm dịch vụ trung gian dữ liệu, sàn dữ liệu và thử nghiệm có kiểm soát, tỉnh X phải giao cho hai bộ phận nào tương ứng?",
      options: [
        "Giao nhiệm vụ (1) cho Bộ phận tạo lập dữ liệu và giao nhiệm vụ (2) cho Bộ phận tuân thủ thuộc đơn vị đầu mối quản trị dữ liệu của tỉnh.",
        "Giao nhiệm vụ (1) cho Bộ phận quản trị dữ liệu và giao nhiệm vụ (2) cho Bộ phận kỹ thuật dữ liệu để tối ưu nhân sự trực vận hành 24/7.",
        "Giao nhiệm vụ (1) cho Bộ phận kỹ thuật dữ liệu và giao nhiệm vụ (2) cho Bộ phận đổi mới sáng tạo theo đúng mô hình tổ chức quản trị, vận hành dữ liệu.",
        "Giao cả hai nhiệm vụ (1) và (2) tập trung về Bộ phận tuân thủ nhằm thống nhất quyền thanh tra, kiểm tra với quyền trực tiếp vận hành kỹ thuật và kinh doanh sàn dữ liệu."
      ],
      answer: 2,
      citation: "Mục III.B.(1) Chương III Khung quản trị, quản lý dữ liệu quốc gia (Quyết định số 2439/QĐ-TTg)",
      explanation: "Mục III.B.(1) Chương III QĐ 2439/QĐ-TTg quy định 05 bộ phận trong mô hình tổ chức quản lý, vận hành dữ liệu: (1) Bộ phận tuân thủ (giám sát, thanh tra, kiểm tra, xử lý vi phạm); (2) Bộ phận quản trị dữ liệu (đề xuất chính sách, tiêu chuẩn, quy chuẩn, quy trình); (3) Bộ phận kỹ thuật dữ liệu (trực tiếp vận hành hạ tầng vỏ trạm, trực 24/7, khắc phục sự cố, an ninh vật lý); (4) Bộ phận tạo lập dữ liệu (thu thập, tạo lập, cập nhật, đồng bộ); (5) Bộ phận đổi mới sáng tạo (nghiên cứu, triển khai sản phẩm dịch vụ trung gian dữ liệu, phân tích, sàn dữ liệu, thử nghiệm có kiểm soát).",
      distractorMap: {
        0: "Sai vì Bộ phận tạo lập phụ trách thu thập, cập nhật dữ liệu còn Bộ phận tuân thủ phụ trách thanh tra, kiểm tra, giám sát pháp lý.",
        1: "Sai vì đảo chéo nhiệm vụ: Bộ phận quản trị dữ liệu làm chính sách/tiêu chuẩn/quy trình, không trực tiếp vận hành hạ tầng vỏ trạm 24/7.",
        3: "Sai vì gom thanh tra tuân thủ chung với vận hành kỹ thuật và đổi mới sáng tạo vi phạm sự phân định 05 bộ phận độc lập tại Hình 24."
      },
      memoryTip: "5 bộ phận quản trị DL (Hình 24 QĐ 2439): Tuân thủ (thanh tra) – Quản trị (chính sách/chuẩn) – Kỹ thuật (vỏ trạm 24/7) – Tạo lập (thu thập) – Đổi mới sáng tạo (sàn DL/sandbox)."
    },
    {
      id: "V2A-129",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC15"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về chất lượng dữ liệu và quản lý nền tảng dữ liệu tại Mục III.C.(1) và III.C.(7) Chương III Quyết định số 2439/QĐ-TTg:\n(I) Bộ tiêu chuẩn chất lượng dữ liệu quốc gia gồm tối thiểu 05 tiêu chí: Tính đầy đủ (Completeness), Tính nhất quán (Consistency), Tính chính xác (Accuracy), Tính kịp thời (Timeliness) và Tính duy nhất (Uniqueness).\n(II) Luồng dữ liệu sau tích hợp được phân loại và lưu trữ theo 04 tầng dữ liệu: thô (raw), xử lý (refined), chuẩn hóa (curated) và phục vụ phân tích (analytic-ready).\n(III) Dữ liệu được tổ chức lưu trữ theo 03 vùng truy cập: vùng Nóng (tần suất truy cập cao, phản hồi tức thì), vùng Ấm (tần suất trung bình, báo cáo định kỳ) và vùng Lạnh (dữ liệu lịch sử lâu dài, kiểm toán, tra soát).\n(IV) Cơ chế tự động bảo đảm chất lượng dữ liệu trên nền tảng dữ liệu nghiêm cấm tính năng khôi phục (rollback) hoặc cách ly (quarantine) dữ liệu sai lệch vì sẽ làm chậm tiến độ đồng bộ.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (III).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 1,
      citation: "Mục III.C.(1) và Mục III.C.(7) Chương III Khung quản trị, quản lý dữ liệu quốc gia (Quyết định số 2439/QĐ-TTg)",
      explanation: "(I) đúng đủ 05 tiêu chí chất lượng dữ liệu tại Mục III.C.(1); (II) đúng đủ 04 tầng dữ liệu (raw, refined, curated, analytic-ready) tại Mục III.C.(7); (III) đúng đủ 03 vùng lưu trữ truy cập (Hot, Warm, Cold) tại Mục III.C.(7). (IV) sai vì cơ chế tự động phát hiện, cảnh báo lỗi tích hợp vào pipeline PHẢI cho phép khôi phục (rollback) hoặc cách ly (quarantine) dữ liệu sai lệch.",
      distractorMap: {
        0: "Sai vì bỏ sót mô hình 04 tầng dữ liệu sau tích hợp (raw – refined – curated – analytic-ready) nêu ở (II).",
        2: "Sai vì bỏ sót 05 tiêu chí chất lượng dữ liệu tại (I) và chọn nhầm nhận định sai (IV) về rollback/quarantine.",
        3: "Sai vì (IV) trái ngược hoàn toàn yêu cầu kỹ thuật của pipeline quản lý chất lượng dữ liệu tự động."
      },
      memoryTip: "QĐ 2439: 5 tiêu chí chất lượng (Đầy đủ–Nhất quán–Chính xác–Kịp thời–Duy nhất); 4 tầng (Raw–Refined–Curated–Analytic); 3 vùng (Hot–Warm–Cold); Có Rollback/Quarantine!"
    },
    {
      id: "V2A-130",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC21"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Cơ quan A tự đánh giá năng lực quản trị dữ liệu theo Bộ chỉ số KPI/KQI tại Mục III.C.(8) Chương III Quyết định số 2439/QĐ-TTg và đạt điểm trung bình ở 03 nhóm năng lực lần lượt là: Nhóm 1 (Thiết lập nền tảng quản trị) = 4,20 điểm; Nhóm 2 (Kiểm soát chất lượng và tuân thủ) = 4,05 điểm; Nhóm 3 (Nền tảng công nghệ hỗ trợ và tự động hóa) = 4,35 điểm. Điểm tổng thể và mức xếp loại trưởng thành năng lực quản trị dữ liệu của Cơ quan A là:",
      options: [
        "Điểm tổng thể 4,20 điểm — xếp loại mức 'Tối ưu, tự động hóa' vì tất cả ba nhóm năng lực đều vượt mốc 4,0 điểm theo thang đo 5 bậc.",
        "Điểm tổng thể 4,05 điểm (lấy theo điểm của nhóm năng lực thấp nhất) — xếp loại mức 'Đã xác định, có quy trình' theo nguyên tắc cận dưới.",
        "Điểm tổng thể 4,25 điểm (tính trọng số ưu tiên 50% cho Nhóm 3 công nghệ tự động hóa) — xếp loại mức 'Quản lý hiệu quả' theo bảng quy đổi.",
        "Điểm tổng thể 4,20 điểm (trung bình cộng 03 nhóm năng lực) — xếp loại mức 'Quản lý hiệu quả' (thuộc khung từ 4,0 đến 4,49 điểm)."
      ],
      answer: 3,
      citation: "Mục III.C.(8) Chương III Khung quản trị, quản lý dữ liệu quốc gia (Quyết định số 2439/QĐ-TTg)",
      explanation: "Theo phương pháp tính điểm tại Mục III.C.(8) Chương III QĐ 2439/QĐ-TTg, điểm tổng thể bằng trung bình cộng điểm của 03 nhóm năng lực: (4,20 + 4,05 + 4,35) / 3 = 4,20 điểm. Theo bảng thang điểm 6 mức (0.0–0.99 Không có năng lực; 1.0–1.99 Không ổn định; 2.0–2.99 Đang phát triển; 3.0–3.99 Đã xác định, có quy trình; 4.0–4.49 Quản lý hiệu quả; 4.5–5.0 Tối ưu, tự động hóa), mức 4,20 thuộc 'Quản lý hiệu quả'.",
      distractorMap: {
        0: "Sai mức xếp loại: mức 'Tối ưu, tự động hóa' yêu cầu điểm tổng thể đạt từ 4,5 đến 5,0 điểm (4,20 chỉ đạt 'Quản lý hiệu quả').",
        1: "Sai cả cách tính điểm (dùng trung bình cộng 3 nhóm, không lấy min) lẫn mức xếp loại ('Đã xác định, có quy trình' là 3,0–3,99 điểm).",
        2: "Sai công thức tính điểm vì QĐ 2439 tính điểm tổng thể bằng trung bình cộng không gắn trọng số 50% riêng cho Nhóm 3."
      },
      memoryTip: "Thang trưởng thành quản trị DL QĐ 2439 (TB cộng 3 nhóm): 3.0–3.99 Đã xác định; 4.0–4.49 Quản lý hiệu quả; 4.5–5.0 Tối ưu, tự động hóa!"
    },
    {
      id: "V2A-131",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Theo Khoản 3 và Khoản 5 Mục III Chương IV Quyết định số 2439/QĐ-TTg về cơ chế phiên bản hóa và chuẩn hóa thuật ngữ trong Từ điển dữ liệu dùng chung, quy định mới nào sau đây là CHÍNH XÁC?",
      options: [
        "Phiên bản Chính (Major Release) chu kỳ 03 năm cập nhật toàn diện Từ vựng cốt lõi và kiến trúc kỹ thuật; Phiên bản Phụ (Minor Release) 12 tháng (khác năm Major) cập nhật lĩnh vực chuyên ngành, bảng mã; mỗi thuật ngữ gồm 25 thành phần (14 nghiệp vụ, 11 kỹ thuật).",
        "Phiên bản Chính (Major Release) phát hành định kỳ hằng năm để thay đổi toàn bộ mã định danh ID của từng thuật ngữ; Phiên bản Phụ (Minor Release) phát hành hằng tháng để xóa bỏ ngay các phiên bản cũ đang chạy; mỗi thuật ngữ mô tả theo 15 thành phần cơ bản.",
        "Phiên bản Chính (Major Release) phát hành theo chu kỳ 05 năm gắn với kế hoạch phát triển kinh tế – xã hội; Phiên bản Phụ (Minor Release) phát hành cùng năm với phiên bản chính; mỗi thuật ngữ chỉ cần mô tả 14 thành phần định nghĩa nghiệp vụ mà không cần định nghĩa kỹ thuật.",
        "Hệ thống Từ điển dữ liệu dùng chung không áp dụng cơ chế phiên bản hóa để tránh phức tạp hóa quá trình liên thông; mọi sửa đổi thuật ngữ được ghi đè trực tiếp theo thời gian thực và mỗi thuật ngữ chỉ gồm 11 thành phần kỹ thuật theo chuẩn ISO/IEC 11404."
      ],
      answer: 0,
      citation: "Khoản 3 và Khoản 5 Mục III Chương IV Từ điển dữ liệu dùng chung (Quyết định số 2439/QĐ-TTg)",
      explanation: "Khoản 3 Mục III Chương IV QĐ 2439/QĐ-TTg quy định rõ cơ chế phiên bản hóa: Phiên bản Chính (Major Release) chu kỳ 3 năm (cập nhật toàn diện Bộ từ vựng cốt lõi và kiến trúc kỹ thuật); Phiên bản Phụ (Minor Release) chu kỳ 12 tháng, không cùng năm với phiên bản chính (chỉ cập nhật lĩnh vực chuyên ngành và bảng mã); phiên bản cũ vẫn duy trì một thời gian cho hệ thống chưa kịp cập nhật. Khoản 5 quy định 25 thành phần mô tả thuật ngữ gồm (1)–(14) Định nghĩa nghiệp vụ và (15)–(25) Định nghĩa kỹ thuật.",
      distractorMap: {
        1: "Sai chu kỳ (Major 3 năm, Minor 12 tháng), sai nguyên tắc bảo toàn mã ID (mã định danh duy nhất không thay đổi) và sai vì phiên bản cũ được duy trì hỗ trợ chuyển đổi.",
        2: "Sai chu kỳ Major (03 năm, không phải 05 năm), sai nguyên tắc Minor (không cùng năm với Major) và thiếu 11 thành phần định nghĩa kỹ thuật.",
        3: "Sai vì Từ điển dữ liệu dùng chung có cơ chế phiên bản hóa và nhật ký thay đổi rõ ràng, đồng thời bắt buộc đủ cả 14 định nghĩa nghiệp vụ lẫn 11 định nghĩa kỹ thuật."
      },
      memoryTip: "Từ điển DL dùng chung QĐ 2439: Major = 3 năm; Minor = 12 tháng (khác năm Major); 25 thành phần = 14 Nghiệp vụ + 11 Kỹ thuật!"
    },
    {
      id: "V2A-132",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC15", "DOC16"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "to-hop",
      question: "Đối chiếu Khoản 4 Mục IV Chương II và Mục I Phụ lục Danh mục dữ liệu dùng chung quốc gia ban hành kèm theo Quyết định số 2439/QĐ-TTg:\n(I) Có 08 tiêu chí phân loại tài nguyên dữ liệu, bao gồm phân loại theo lớp dữ liệu gốc, dữ liệu dẫn xuất/thứ cấp, tính chất chia sẻ, tính chất quan trọng, bảo vệ dữ liệu cá nhân, bảo vệ bí mật nhà nước, bí mật kinh doanh và cấu trúc dữ liệu.\n(II) Mục I Phụ lục xác định 03 loại dữ liệu chủ quốc gia do Bộ Công an thực hiện là Con người (mã quản lý: Số định danh cá nhân), Tổ chức (mã quản lý: Số định danh của cơ quan, tổ chức) và Địa điểm (mã quản lý: Mã định danh địa điểm).\n(III) Giá trị tọa độ của các địa điểm trong dữ liệu chủ quốc gia về Địa điểm được thể hiện trên hệ tọa độ hệ quy chiếu quốc gia VN-2000.\n(IV) Theo tiêu chí phân loại tính chất chia sẻ tại QĐ 2439/QĐ-TTg, dữ liệu chỉ có đúng 02 loại là dữ liệu dùng riêng và dữ liệu mở, không có loại dữ liệu dịch vụ có thu phí.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (II) và (III).",
        "Chỉ (I), (II) và (III).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 2,
      citation: "Điểm a Khoản 4 Mục IV Chương II và Mục I Phụ lục (Quyết định số 2439/QĐ-TTg)",
      explanation: "(I) đúng đủ 08 tiêu chí phân loại tại bảng Điểm a Khoản 4 Mục IV Chương II; (II) đúng 03 loại dữ liệu chủ quốc gia và mã quản lý duy nhất tại Mục I Phụ lục; (III) đúng yêu cầu thể hiện tọa độ địa điểm theo hệ tọa độ quốc gia VN-2000. (IV) sai vì tiêu chí số 3 (Phân loại theo tính chất chia sẻ) có 04 loại: 3.1 Dữ liệu dùng riêng, 3.2 Dữ liệu dùng chung, 3.3 Dữ liệu mở và 3.4 Dữ liệu dịch vụ có thu phí.",
      distractorMap: {
        0: "Sai vì bỏ sót quy định kỹ thuật chuẩn xác về hệ quy chiếu quốc gia VN-2000 đối với tọa độ địa điểm tại (III).",
        1: "Sai vì bỏ sót bảng 08 tiêu chí phân loại dữ liệu chuẩn tại (I).",
        3: "Sai vì nhận định (IV) bỏ sót Dữ liệu dùng chung và Dữ liệu dịch vụ có thu phí trong tiêu chí phân loại số 3."
      },
      memoryTip: "Phụ lục QĐ 2439: 3 DL chủ QG (BCA) = Con người + Tổ chức + Địa điểm (hệ VN-2000); Phân loại chia sẻ = 4 loại (Dùng riêng, Dùng chung, Mở, Dịch vụ có thu phí)!"
    },
    {
      id: "V2A-133",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC19", "DOC20"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "luat-cu-moi",
      question: "Theo Điều 44 và Điều 45 Luật An ninh mạng số 116/2025/QH15 (thông qua ngày 10/12/2025), quy định nào sau đây là CHÍNH XÁC về hiệu lực thi hành, đạo luật bị thay thế và thời hạn chuyển tiếp?",
      options: [
        "Luật có hiệu lực từ ngày 01/01/2026, chỉ thay thế Luật An ninh mạng năm 2018 và vẫn giữ nguyên hiệu lực thi hành song song của Luật An toàn thông tin mạng năm 2015 cho đến hết năm 2028.",
        "Luật có hiệu lực từ ngày 01/7/2026, đồng thời chấm dứt hiệu lực cả Luật An toàn thông tin mạng năm 2015 và Luật An ninh mạng năm 2018; hệ thống đã xác định cấp độ và sản phẩm đã đưa vào sử dụng có thời hạn chuyển tiếp 12 tháng để đáp ứng đầy đủ quy định mới.",
        "Luật có hiệu lực từ ngày 01/7/2026, chấm dứt hiệu lực đồng thời Luật An toàn thông tin mạng năm 2015 và Luật An ninh mạng năm 2018; toàn bộ giấy phép kinh doanh sản phẩm, dịch vụ an toàn thông tin mạng đã cấp trước đó chấm dứt hiệu lực ngay lập tức từ ngày 01/7/2026.",
        "Luật có hiệu lực từ ngày 19/8/2026 cùng ngày ban hành các nghị định hướng dẫn; hệ thống thông tin đã được xác định cấp độ trước đây bắt buộc hủy bỏ quyết định cũ và lập lại hồ sơ phê duyệt cấp độ mới trong thời hạn 06 tháng."
      ],
      answer: 1,
      citation: "Điều 44 và Điều 45 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điều 44 Luật 116/2025/QH15 quy định Luật có hiệu lực từ ngày 01/7/2026, đồng thời cả Luật An toàn thông tin mạng số 86/2015/QH13 và Luật An ninh mạng số 24/2018/QH14 hết hiệu lực. Điều 45 quy định hệ thống thông tin đã xác định cấp độ tiếp tục giữ cấp độ, trong 12 tháng phải bảo đảm điều kiện, tiêu chuẩn, biện pháp tương ứng; sản phẩm/dịch vụ đang sử dụng có 12 tháng đáp ứng điều kiện mới; giấy phép đã cấp trước đó có giá trị đến hết thời hạn ghi trên giấy phép.",
      distractorMap: {
        0: "Sai ngày hiệu lực (đúng là 01/7/2026) và sai vì Luật 116/2025 hợp nhất và chấm dứt hiệu lực đồng thời cả Luật ATTTM 2015 lẫn Luật ANM 2018.",
        2: "Sai ở điều khoản chuyển tiếp giấy phép: theo Khoản 2 Điều 45, giấy phép kinh doanh đã cấp trước ngày Luật có hiệu lực vẫn có giá trị đến hết thời hạn ghi trên giấy phép.",
        3: "Sai ngày hiệu lực (19/8/2026 là hiệu lực của NĐ 331 và NĐ 333) và sai vì hệ thống đã xác định cấp độ tiếp tục giữ cấp độ đã xác định, chỉ có 12 tháng hoàn thiện điều kiện bảo vệ."
      },
      memoryTip: "Luật ANM 116/2025: Hiệu lực 01/7/2026 → Hợp nhất & khai tử đồng thời Luật ATTTM 2015 + Luật ANM 2018; Chuyển tiếp 12 tháng; Giấy phép cũ dùng đến hết hạn!"
    },
    {
      id: "V2A-134",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Khoản 10, Khoản 20 và Khoản 23 Điều 2 Luật An ninh mạng số 116/2025/QH15, cách hiểu nào sau đây là CHÍNH XÁC về 'Phần cứng độc hại', 'Mật mã dân sự' và 'Hệ thống thông tin cơ yếu'?",
      options: [
        "Phần cứng độc hại là phần mềm gián điệp cài ẩn trên ổ cứng máy chủ để theo dõi dữ liệu trái phép; Mật mã dân sự là kỹ thuật mật mã dùng để bảo vệ thông tin thuộc phạm vi bí mật nhà nước cấp Mật và Tối mật của cơ quan hành chính nhà nước.",
        "Phần cứng độc hại là mọi thiết bị công nghệ thông tin nhập khẩu chưa có giấy chứng nhận hợp quy an ninh mạng; Mật mã dân sự do Bộ Công an trực tiếp quản lý chất lượng; Hệ thống thông tin cơ yếu do doanh nghiệp viễn thông vận hành.",
        "Mật mã dân sự và mật mã cơ yếu đều được sử dụng linh hoạt để bảo vệ thông tin bí mật nhà nước tùy theo lựa chọn của chủ quản hệ thống thông tin; Phần cứng độc hại là bộ phận vật lý hư hỏng ngoài ý muốn do lỗi kỹ thuật sản xuất.",
        "Phần cứng độc hại là bộ phận vật lý thiết kế có chủ đích hoặc gắn thêm để thu thập trái phép, phá hoại hệ thống; Mật mã dân sự bảo mật thông tin không thuộc bí mật nhà nước; Hệ thống cơ yếu dùng mật mã cơ yếu bảo vệ bí mật nhà nước."
      ],
      answer: 3,
      citation: "Khoản 10, Khoản 20 và Khoản 23 Điều 2 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 10 Điều 2 định nghĩa Phần cứng độc hại là các bộ phận vật lý được thiết kế có chủ đích hoặc gắn thêm ngoài cấu thành phần cứng tiêu chuẩn nhằm thu thập trái phép hoặc can thiệp, phá hoại hệ thống. Khoản 20 định nghĩa Mật mã dân sự bảo mật hoặc xác thực thông tin KHÔNG thuộc phạm vi bí mật nhà nước. Khoản 23 định nghĩa Hệ thống thông tin cơ yếu dùng mật mã cơ yếu bảo vệ thông tin thuộc phạm vi bí mật nhà nước do tổ chức cơ yếu trực tiếp quản lý, vận hành.",
      distractorMap: {
        0: "Sai cả hai vế: phần cứng độc hại là bộ phận vật lý (không phải phần mềm gián điệp) và mật mã dân sự chỉ dùng cho thông tin KHÔNG thuộc bí mật nhà nước.",
        1: "Sai định nghĩa phần cứng độc hại, sai cơ quan quản lý mật mã dân sự (Ban Cơ yếu CP giúp Bộ trưởng Bộ Quốc phòng) và sai chủ thể vận hành HTTT cơ yếu.",
        2: "Sai vì tuyệt đối không được dùng mật mã dân sự thay mật mã cơ yếu để bảo vệ thông tin bí mật nhà nước, và phần cứng độc hại mang tính chủ đích chứ không phải lỗi sản xuất."
      },
      memoryTip: "Đ2 Luật 116/2025: Phần cứng độc hại = vật lý có chủ đích; Mật mã dân sự = KHÔNG thuộc BMNN; HTTT cơ yếu = mật mã cơ yếu bảo vệ BMNN do tổ chức cơ yếu trực tiếp vận hành."
    },
    {
      id: "V2A-135",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét phạm vi đối tượng áp dụng và trách nhiệm hợp tác quốc tế về an ninh mạng tại Điều 1 và Điều 6 Luật An ninh mạng số 116/2025/QH15:\n(I) Luật áp dụng đối với người gốc Việt Nam chưa xác định được quốc tịch đang sinh sống tại Việt Nam đã được cấp giấy chứng nhận căn cước.\n(II) Luật áp dụng đối với cơ quan, tổ chức, cá nhân nước ngoài trực tiếp tham gia hoặc có liên quan đến hoạt động bảo vệ an ninh mạng, kinh doanh sản phẩm, dịch vụ an ninh mạng tại Việt Nam.\n(III) Hoạt động hợp tác quốc tế về an ninh mạng của bộ, ngành khác và của địa phương bắt buộc phải có văn bản tham gia ý kiến của Bộ Công an trước khi triển khai.\n(IV) Trường hợp hoạt động hợp tác quốc tế về an ninh mạng liên quan đến trách nhiệm của nhiều bộ, ngành thì Bộ Ngoại giao là cơ quan trực tiếp ra quyết định phê duyệt triển khai.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III).",
        "Chỉ (I) và (II).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 0,
      citation: "Khoản 2 Điều 1 và Khoản 3 Điều 6 Luật An ninh mạng số 116/2025/QH15",
      explanation: "(I) và (II) đúng theo điểm b và điểm c Khoản 2 Điều 1; (III) đúng theo điểm đ Khoản 3 Điều 6. (IV) sai vì theo điểm d Khoản 3 Điều 6, trường hợp hợp tác quốc tế về an ninh mạng có liên quan đến trách nhiệm của nhiều bộ, ngành thì do THỦ TƯỚNG CHÍNH PHỦ quyết định (Bộ Ngoại giao chỉ có trách nhiệm phối hợp với Bộ Công an, Bộ Quốc phòng).",
      distractorMap: {
        1: "Sai vì bỏ sót quy định ràng buộc quan trọng đối với bộ, ngành khác và địa phương khi hợp tác quốc tế về ANM nêu tại (III).",
        2: "Sai vì bỏ sót đối tượng mới bổ sung tại điểm b Khoản 2 Điều 1 nêu ở (I) và chọn nhầm thẩm quyền của Bộ Ngoại giao tại (IV).",
        3: "Sai vì nhận định (IV) ghi sai thẩm quyền quyết định khi liên quan nhiều bộ, ngành (đúng là Thủ tướng Chính phủ)."
      },
      memoryTip: "Đ6.3 Luật 116: Bộ/ngành khác & Địa phương hợp tác quốc tế ANM → PHẢI có văn bản ý kiến của Bộ Công an trước; Liên quan nhiều bộ, ngành → Thủ tướng quyết định!"
    },
    {
      id: "V2A-136",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC08", "DOC12"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "So với Luật An ninh mạng năm 2018 trước đây, nhóm hành vi bị nghiêm cấm nào sau đây tại Điểm e, g, h Khoản 2 Điều 7 Luật An ninh mạng số 116/2025/QH15 phản ánh trực tiếp sự mở rộng điều chỉnh đối với rủi ro công nghệ mới và tài sản trên không gian số?",
      options: [
        "Cấm toàn bộ hoạt động nghiên cứu, huấn luyện mô hình trí tuệ nhân tạo tạo sinh trong nước và cấm cá nhân, tổ chức sở hữu mọi loại tài sản mã hóa, tài sản số dưới bất kỳ hình thức hợp pháp nào.",
        "Chỉ cấm hành vi sử dụng trí tuệ nhân tạo giả mạo giọng nói khi đã gây thiệt hại tài chính từ 100 triệu đồng trở lên, còn việc giả mạo video, hình ảnh không vì mục đích lừa đảo tài chính chưa thuộc diện bị nghiêm cấm.",
        "Cấm dùng trí tuệ nhân tạo hoặc công nghệ mới giả mạo video, hình ảnh, giọng nói trái pháp luật; xâm phạm trái phép tài sản mã hóa, tài sản số; và thu thập, kinh doanh trái phép dữ liệu cá nhân.",
        "Chỉ điều chỉnh hành vi giả mạo trang thông tin điện tử và đánh cắp thẻ tín dụng truyền thống, không bổ sung quy định về trí tuệ nhân tạo giả mạo đa phương tiện hay tài sản mã hóa vì giao Luật Dữ liệu điều chỉnh riêng."
      ],
      answer: 2,
      citation: "Điểm e, Điểm g và Điểm h Khoản 2 Điều 7 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 2 Điều 7 Luật An ninh mạng 116/2025/QH15 đã cập nhật rõ các hành vi mới: điểm e cấm làm giả, lưu hành, trộm cắp, mua bán, thu thập, trao đổi trái phép thông tin tài sản mã hóa, tài sản số của người khác; điểm g cấm sử dụng trí tuệ nhân tạo hoặc công nghệ mới để giả mạo video, hình ảnh, giọng nói của người khác trái quy định pháp luật; điểm h cấm thu thập, sử dụng, phát tán, trao đổi, chuyển nhượng, kinh doanh trái phép thông tin, dữ liệu cá nhân của người khác.",
      distractorMap: {
        0: "Sai vì Luật 116/2025 chỉ nghiêm cấm việc dùng AI giả mạo trái pháp luật và xâm phạm trái phép tài sản số của người khác, không cấm nghiên cứu AI hay sở hữu tài sản số hợp pháp.",
        1: "Sai vì điểm g Khoản 2 Điều 7 cấm hành vi dùng AI giả mạo video, hình ảnh, giọng nói trái pháp luật nói chung, không đặt ngưỡng thiệt hại 100 triệu đồng.",
        3: "Sai vì Luật 116/2025 đã bổ sung trực tiếp cả AI giả mạo (deepfake) lẫn tài sản mã hóa, tài sản số và dữ liệu cá nhân ngay tại Khoản 2 Điều 7."
      },
      memoryTip: "Điểm mới Đ7.2 Luật 116/2025: Cấm deepfake AI (video, hình ảnh, giọng nói trái luật) + Xâm phạm tài sản mã hóa, tài sản số + Kinh doanh trái phép dữ liệu cá nhân!"
    },
    {
      id: "V2A-137",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tieu-tiet",
      question: "Theo Khoản 1 Điều 8 Luật An ninh mạng số 116/2025/QH15, một hệ thống thông tin khi bị sự cố hoặc có hành vi vi phạm pháp luật về an ninh mạng có thể gây 'tổn hại đặc biệt nghiêm trọng tới quyền và lợi ích hợp pháp của tổ chức, cá nhân' nhưng chưa làm tổn hại đặc biệt nghiêm trọng tới lợi ích công cộng hay trật tự, an toàn xã hội và chưa làm tổn hại nghiêm trọng tới an ninh quốc gia thì được phân loại ở cấp độ nào?",
      options: [
        "Cấp độ 2, vì sự cố mới chỉ tác động tới quyền và lợi ích hợp pháp của tổ chức, cá nhân chứ chưa tác động trực tiếp đến trật tự, an toàn xã hội hay an ninh quốc gia.",
        "Cấp độ 3, vì tiêu chí tổn hại đặc biệt nghiêm trọng tới quyền và lợi ích hợp pháp của tổ chức, cá nhân thuộc khung định danh của hệ thống thông tin Cấp độ 3.",
        "Cấp độ 4, vì cứ xuất hiện mức độ 'tổn hại đặc biệt nghiêm trọng' đối với bất kỳ chủ thể nào trong xã hội đều tự động được nâng lên tối thiểu Cấp độ 4.",
        "Cấp độ 5, vì mọi mức độ tổn hại đặc biệt nghiêm trọng được luật hóa đồng nhất thành hệ thống thông tin quan trọng về an ninh quốc gia."
      ],
      answer: 1,
      citation: "Khoản 1 Điều 8 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 1 Điều 8 Luật 116/2025/QH15 phân nấc rất tinh tế: Cấp độ 1 = tổn hại quyền/lợi ích tổ chức, cá nhân; Cấp độ 2 = tổn hại nghiêm trọng quyền/lợi ích tổ chức, cá nhân hoặc tổn hại lợi ích công cộng; Cấp độ 3 = tổn hại ĐẶC BIỆT NGHIÊM TRỌNG tới quyền/lợi ích tổ chức, cá nhân, hoặc tổn hại nghiêm trọng lợi ích công cộng, hoặc tổn hại/tổn hại nghiêm trọng trật tự ATXH, hoặc tổn hại ANQG; Cấp độ 4 = tổn hại đặc biệt nghiêm trọng lợi ích công cộng, trật tự ATXH hoặc tổn hại nghiêm trọng ANQG; Cấp độ 5 = tổn hại đặc biệt nghiêm trọng ANQG.",
      distractorMap: {
        0: "Sai vì Cấp độ 2 chỉ dừng ở mức 'tổn hại nghiêm trọng' (chưa tới đặc biệt nghiêm trọng) đối với quyền, lợi ích hợp pháp của tổ chức, cá nhân.",
        2: "Sai vì bẫy chữ 'đặc biệt nghiêm trọng': ở Cấp độ 4 là đặc biệt nghiêm trọng tới lợi ích công cộng hoặc trật tự ATXH, còn tới tổ chức/cá nhân là Cấp độ 3.",
        3: "Sai vì Cấp độ 5 chỉ dành cho nguy cơ tổn hại đặc biệt nghiêm trọng tới an ninh quốc gia."
      },
      memoryTip: "Bẫy nấc thang Đ8 Luật 116: Tổ chức/cá nhân (1: tổn hại → 2: nghiêm trọng → 3: ĐẶC BIỆT nghiêm trọng); Lợi ích công cộng (2 → 3 → 4); ANQG (3 → 4 → 5)!"
    },
    {
      id: "V2A-138",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét nghĩa vụ thực hiện các nhiệm vụ (Khoản 1) và 08 biện pháp bảo vệ an ninh mạng (Khoản 2) đối với hệ thống thông tin theo Điều 10 Luật An ninh mạng số 116/2025/QH15:\n(I) Chủ quản hệ thống thông tin Cấp độ 1 và Cấp độ 2 phải thực hiện đầy đủ các nhiệm vụ tại Khoản 1 Điều 10, còn các biện pháp tại Khoản 2 thì lựa chọn áp dụng theo nhu cầu và khả năng thực tế.\n(II) Chủ quản hệ thống thông tin Cấp độ 3, Cấp độ 4 không thuộc Danh mục hệ thống thông tin quan trọng về an ninh quốc gia phải thực hiện đầy đủ Khoản 1 và bắt buộc 06 biện pháp (điểm a, d, đ, e, g, h Khoản 2), còn thẩm định hồ sơ thiết kế và đánh giá điều kiện an ninh mạng (điểm b, c Khoản 2) lựa chọn áp dụng theo nhu cầu, khả năng thực tế.\n(III) Chủ quản hệ thống thông tin thuộc Danh mục hệ thống thông tin quan trọng về an ninh quốc gia phải thực hiện đầy đủ cả toàn bộ nhiệm vụ tại Khoản 1 lẫn toàn bộ 08 biện pháp tại Khoản 2 Điều 10.\n(IV) Mọi hệ thống thông tin Cấp độ 3 trở lên dù không thuộc Danh mục hệ thống thông tin quan trọng về an ninh quốc gia đều bắt buộc phải được cấp Giấy chứng nhận đủ điều kiện an ninh mạng trước khi vận hành.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (III).",
        "Chỉ (II) và (IV).",
        "Chỉ (I), (III) và (IV).",
        "Chỉ (I), (II) và (III)."
      ],
      answer: 3,
      citation: "Khoản 3, Khoản 4 và Khoản 5 Điều 10; Khoản 3 Điều 9 Luật An ninh mạng số 116/2025/QH15",
      explanation: "(I) đúng theo Khoản 3 Điều 10; (II) đúng theo Khoản 4 Điều 10 (điểm b: thẩm định ANM hồ sơ thiết kế và điểm c: đánh giá điều kiện ANM là tùy chọn theo nhu cầu, khả năng thực tế với HTTT Cấp độ 3–4 không thuộc Danh mục QTVANQG); (III) đúng theo Khoản 5 Điều 10. (IV) sai vì bắt buộc thẩm định và chứng nhận đủ điều kiện an ninh mạng trước khi vận hành chỉ áp dụng cho HTTT quan trọng về an ninh quốc gia (Khoản 3 Điều 9).",
      distractorMap: {
        0: "Sai vì bỏ sót phân định rất quan trọng đối với nhóm hệ thống Cấp độ 3, 4 không thuộc Danh mục QTVANQG tại (II).",
        1: "Sai vì bỏ sót (I), (III) và chọn nhầm (IV) vốn đánh đồng nghĩa vụ chứng nhận đủ điều kiện ANM của HTTT QTVANQG sang mọi hệ thống Cấp độ 3.",
        2: "Sai vì đưa nhầm nhận định sai (IV): điểm b và c Khoản 2 Điều 10 không bắt buộc với HTTT Cấp độ 3, 4 ngoài Danh mục QTVANQG."
      },
      memoryTip: "Đ10 Luật 116: Cấp 1–2 = Đủ K1 + Tùy chọn K2; Cấp 3–4 ngoài QTVANQG = Đủ K1 + Bắt buộc 6/8 K2 (tùy chọn b, c); QTVANQG = Đủ K1 + Đủ 8/8 K2!"
    },
    {
      id: "V2A-139",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Cơ quan A quản lý một hệ thống thông tin quan trọng về an ninh quốc gia trong lĩnh vực dân sự (không phải hệ thống quân sự hay hệ thống cơ yếu) có sử dụng sản phẩm mật mã do Ban Cơ yếu Chính phủ cung cấp để bảo vệ bí mật nhà nước. Theo Điều 11 Luật An ninh mạng số 116/2025/QH15, trách nhiệm định kỳ hằng năm của Cơ quan A và thẩm quyền điều phối bảo vệ hệ thống này được xác định như thế nào?",
      options: [
        "Cơ quan A tự kiểm tra, đánh giá điều kiện hằng năm và thông báo bằng văn bản trước tháng 10; Bộ Công an chủ trì thẩm định, chứng nhận, giám sát, điều phối ứng phó sự cố và chủ trì phối hợp Ban Cơ yếu Chính phủ bảo vệ sản phẩm mật mã cơ yếu.",
        "Cơ quan A gửi báo cáo tự kiểm tra định kỳ hằng năm trước ngày 31 tháng 12 cho Bộ Quốc phòng tổng hợp; Ban Cơ yếu Chính phủ chủ trì toàn bộ hoạt động thẩm định an ninh mạng, kiểm tra đột xuất và điều phối ứng phó sự cố của hệ thống dân sự đó.",
        "Cơ quan A chỉ cần kiểm tra an ninh mạng một lần duy nhất khi thiết lập hệ thống ban đầu; định kỳ hằng năm Bộ Công an thay mặt Cơ quan A tự kiểm tra và chỉ phối hợp Ban Cơ yếu Chính phủ khi có quyết định chỉ đạo riêng của Thủ tướng Chính phủ.",
        "Cơ quan A tự kiểm tra an ninh mạng định kỳ 02 năm một lần và thông báo bằng văn bản trước tháng 6 của năm chẵn cho Ủy ban nhân dân cấp tỉnh; việc điều phối ứng phó sự cố đối với hệ thống có sử dụng mật mã cơ yếu do Bộ Quốc phòng chủ trì thực hiện."
      ],
      answer: 0,
      citation: "Điểm b Khoản 1, Khoản 2 và Khoản 4 Điều 11 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điểm b Khoản 1 Điều 11 quy định chủ quản HTTT QTVANQG định kỳ hằng năm tự kiểm tra ANM, đánh giá điều kiện ANM và thông báo kết quả bằng văn bản trước tháng 10 hằng năm cho lực lượng chuyên trách có thẩm quyền. Khoản 2 Điều 11 quy định Bộ Công an chủ trì thẩm định, đánh giá chứng nhận, kiểm tra đột xuất, giám sát, điều phối ứng phó sự cố và chủ trì phối hợp Ban Cơ yếu Chính phủ khi hệ thống dân sự có sử dụng sản phẩm mật mã của Ban Cơ yếu CP (Ban Cơ yếu CP chỉ chủ trì thẩm định/kiểm tra/điều phối đối với HTTT cơ yếu thuộc Ban và chủ trì triển khai giải pháp mật mã cơ yếu bảo vệ BMNN).",
      distractorMap: {
        1: "Sai mốc báo cáo (đúng là trước tháng 10 hằng năm) và sai cơ quan chủ trì (với hệ thống dân sự là Bộ Công an chủ trì, phối hợp Ban Cơ yếu CP).",
        2: "Sai vì chủ quản phải tự kiểm tra định kỳ hằng năm (không phải chỉ một lần ban đầu) và sự phối hợp BCA – Ban Cơ yếu CP là quy định luật định trực tiếp.",
        3: "Sai tần suất kiểm tra (hằng năm, không phải 02 năm), sai mốc tháng và sai cơ quan chủ trì ứng phó sự cố (Bộ Công an, không phải Bộ Quốc phòng)."
      },
      memoryTip: "Đ11 Luật 116: Tự kiểm tra HTTT QTVANQG hằng năm → báo cáo văn bản TRƯỚC THÁNG 10; Hệ dân sự dùng mật mã cơ yếu → BCA chủ trì, phối hợp Ban Cơ yếu CP!"
    },
    {
      id: "V2A-140",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 12 Luật An ninh mạng số 116/2025/QH15 về kiểm tra an ninh mạng đối với hệ thống thông tin của cơ quan, tổ chức KHÔNG thuộc Danh mục hệ thống thông tin quan trọng về an ninh quốc gia, nhận định nào sau đây là SAI?",
      options: [
        "Việc kiểm tra an ninh mạng được thực hiện khi có hành vi tội phạm mạng, tấn công mạng, khủng bố mạng hoặc gián điệp mạng quy định tại các Khoản 12, 13, 14 và 15 Điều 2 của Luật này.",
        "Việc kiểm tra an ninh mạng được thực hiện khi có đề nghị của chính chủ quản hệ thống thông tin đối với hệ thống thuộc phạm vi quản lý của mình.",
        "Lực lượng chuyên trách bảo vệ an ninh mạng thuộc Bộ Công an phải công khai rộng rãi toàn bộ kết quả kiểm tra an ninh mạng trên Cổng thông tin điện tử của Bộ để phục vụ giám sát xã hội.",
        "Đối tượng kiểm tra bao gồm phần cứng, phần mềm, thiết bị số; thông tin được lưu trữ, xử lý, truyền đưa; và biện pháp bảo vệ bí mật nhà nước, phòng chống lộ, mất bí mật nhà nước qua các kênh kỹ thuật."
      ],
      answer: 2,
      citation: "Khoản 1, Khoản 2 và Khoản 4 Điều 12 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 4 Điều 12 Luật An ninh mạng 116/2025/QH15 quy định rõ: 'Kết quả kiểm tra an ninh mạng được bảo mật theo quy định của pháp luật.' Do đó nhận định phải công khai rộng rãi toàn bộ kết quả kiểm tra trên Cổng thông tin điện tử là hoàn toàn sai.",
      distractorMap: {
        0: "Sai vì đây là trường hợp kiểm tra thứ nhất quy định chính xác tại điểm a Khoản 1 Điều 12 Luật 116/2025/QH15.",
        1: "Sai vì đây là trường hợp kiểm tra thứ hai quy định chính xác tại điểm b Khoản 1 Điều 12 Luật 116/2025/QH15.",
        3: "Sai vì đây là đủ 03 đối tượng kiểm tra an ninh mạng được liệt kê chính xác tại Khoản 2 Điều 12 Luật 116/2025/QH15."
      },
      memoryTip: "Đ12 Luật 116 (HTTT ngoài QTVANQG): Kiểm tra khi (1) có K12–15 Đ2 hoặc (2) Chủ quản đề nghị; Kết quả kiểm tra = ĐƯỢC BẢO MẬT!"
    },
    {
      id: "V2A-141",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Khoản 2 Điều 16 Luật An ninh mạng số 116/2025/QH15 về phòng, chống xâm hại trẻ em trên không gian mạng, cơ chế đăng ký tài khoản và quản lý khi trẻ em sử dụng dịch vụ giá trị gia tăng trên không gian mạng được quy định như thế nào?",
      options: [
        "Trẻ em được tự do đăng ký tài khoản ẩn danh bằng biệt danh trên mọi nền tảng dịch vụ giá trị gia tăng mà không cần xác thực thông tin định danh của người đại diện hợp pháp.",
        "Cha, mẹ hoặc người giám hộ theo quy định của pháp luật về dân sự đăng ký tài khoản bằng thông tin của cha, mẹ hoặc người giám hộ và có trách nhiệm giám sát, quản lý nội dung trẻ em truy cập, đăng tải, chia sẻ.",
        "Nhà trường nơi trẻ em theo học chịu trách nhiệm đăng ký tài khoản bằng mã định danh của cơ sở giáo dục và chịu trách nhiệm pháp lý thay thế cha, mẹ đối với mọi nội dung trẻ em đăng tải ngoài giờ học.",
        "Doanh nghiệp cung cấp dịch vụ chỉ cần hiển thị cảnh báo độ tuổi một lần khi cài đặt ứng dụng và được miễn trách nhiệm xây dựng hệ thống kỹ thuật ngăn chặn nội dung xâm hại trẻ em."
      ],
      answer: 1,
      citation: "Khoản 2 và Khoản 3 Điều 16 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 2 Điều 16 Luật 116/2025/QH15 quy định rõ: trẻ em sử dụng dịch vụ giá trị gia tăng trên không gian mạng thì cha, mẹ hoặc người giám hộ theo quy định pháp luật về dân sự đăng ký tài khoản bằng thông tin của cha, mẹ hoặc người giám hộ và có trách nhiệm giám sát, quản lý nội dung trẻ em truy cập, đăng tải và chia sẻ thông tin trên các nền tảng dịch vụ đó.",
      distractorMap: {
        0: "Sai vì trái trực tiếp quy định bắt buộc đăng ký bằng thông tin của cha, mẹ hoặc người giám hộ và yêu cầu xác thực tài khoản số.",
        2: "Sai chủ thể trách nhiệm đăng ký tài khoản: luật giao trách nhiệm này cho cha, mẹ hoặc người giám hộ theo pháp luật dân sự, không phải nhà trường.",
        3: "Sai vì Khoản 3 Điều 16 vẫn bắt buộc chủ quản HTTT và doanh nghiệp cung cấp dịch vụ xây dựng hệ thống kỹ thuật ngăn chặn nội dung xâm hại trẻ em và phối hợp Bộ Công an."
      },
      memoryTip: "Đ16.2 Luật 116: Trẻ em dùng dịch vụ GTGT → Cha, mẹ/người giám hộ đăng ký tài khoản bằng thông tin của MÌNH và giám sát, quản lý nội dung!"
    },
    {
      id: "V2A-142",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét trách nhiệm phòng ngừa, xử lý phần mềm độc hại, tấn công mạng và khủng bố mạng tại Điều 17, Điều 18 và Điều 19 Luật An ninh mạng số 116/2025/QH15:\n(I) Tổ chức, doanh nghiệp cung cấp dịch vụ thư điện tử, truyền đưa, lưu trữ thông tin bắt buộc phải có hệ thống lọc phần mềm độc hại trong quá trình gửi, nhận, lưu trữ thông tin trên hệ thống của mình và báo cáo cơ quan có thẩm quyền.\n(II) Khi xảy ra tấn công mạng đe dọa an ninh quốc gia, lực lượng chuyên trách bảo vệ an ninh mạng có quyền yêu cầu doanh nghiệp cung cấp dịch vụ viễn thông, Internet chặn lọc thông tin để loại trừ tấn công và cung cấp đầy đủ, kịp thời thông tin liên quan.\n(III) Chủ quản hệ thống thông tin có trách nhiệm thường xuyên rà soát, kiểm tra hệ thống thuộc phạm vi quản lý nhằm loại trừ nguy cơ khủng bố mạng.\n(IV) Đối với hệ thống thông tin cơ yếu thuộc Ban Cơ yếu Chính phủ, Bộ Công an là cơ quan trực tiếp chủ trì phòng, chống tấn công mạng và khủng bố mạng.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (I), (II) và (IV).",
        "Chỉ (II), (III) và (IV).",
        "Chỉ (I), (II) và (III)."
      ],
      answer: 3,
      citation: "Khoản 3 Điều 17; Khoản 3, Khoản 4 Điều 18; Khoản 2 và Khoản 6 Điều 19 Luật An ninh mạng số 116/2025/QH15",
      explanation: "(I) đúng theo Khoản 3 Điều 17; (II) đúng theo Khoản 3 Điều 18; (III) đúng theo Khoản 2 Điều 19. (IV) sai vì theo điểm c Khoản 4 Điều 18 và Khoản 6 Điều 19, Ban Cơ yếu Chính phủ là cơ quan chủ trì, phối hợp với bộ, ngành liên quan phòng, chống tấn công mạng và khủng bố mạng đối với hệ thống thông tin cơ yếu thuộc Ban Cơ yếu Chính phủ.",
      distractorMap: {
        0: "Sai vì bỏ sót nghĩa vụ thường xuyên rà soát, kiểm tra hệ thống để loại trừ nguy cơ khủng bố mạng của chủ quản HTTT tại (III).",
        1: "Sai vì bỏ sót (III) và chọn nhầm thẩm quyền đối với HTTT cơ yếu thuộc Ban Cơ yếu Chính phủ tại (IV).",
        2: "Sai vì bỏ sót nghĩa vụ bắt buộc có hệ thống lọc mã độc của tổ chức/DN dịch vụ thư điện tử, lưu trữ tại (I) và chọn nhầm (IV)."
      },
      memoryTip: "Đ17–19 Luật 116: DV email/truyền đưa/lưu trữ → bắt buộc lọc mã độc; Tấn công/khủng bố mạng vào HTTT quân sự (BQP), HTTT cơ yếu (Ban Cơ yếu CP), còn lại (BCA)!"
    },
    {
      id: "V2A-143",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một chiến dịch tấn công mạng quy mô lớn, cường độ cao đồng loạt đánh vào nhiều hệ thống thông tin dịch vụ công trọng yếu tại nhiều địa phương dẫn tới xuất hiện tình huống nguy hiểm về an ninh mạng cần cân nhắc áp dụng biện pháp ngừng cung cấp thông tin mạng tại khu vực cụ thể hoặc ngắt cổng kết nối mạng quốc tế. Theo Khoản 3 và Khoản 4 Điều 20 Luật An ninh mạng số 116/2025/QH15, trình tự và thẩm quyền xử lý nào sau đây là ĐÚNG?",
      options: [
        "Cơ quan phát hiện báo kịp thời cho lực lượng chuyên trách, triển khai ngay phương án khẩn cấp và thông báo bên liên quan; Thủ tướng Chính phủ xem xét, quyết định hoặc ủy quyền Bộ trưởng Bộ Công an quyết định xử lý.",
        "Chủ tịch Ủy ban nhân dân các tỉnh bị ảnh hưởng tự quyết định ngắt cổng kết nối mạng quốc tế trên địa bàn trước nhằm cô lập lưu lượng tấn công, rồi gửi văn bản báo cáo Bộ Khoa học và Công nghệ xác nhận trong thời hạn 72 giờ.",
        "Doanh nghiệp viễn thông quốc tế chỉ được phép tạm ngừng cung cấp thông tin mạng tại khu vực cụ thể sau khi có nghị quyết của Ủy ban Thường vụ Quốc hội phê chuẩn tình trạng khẩn cấp trên không gian mạng quốc gia.",
        "Thủ tướng Chính phủ trực tiếp quyết định hoặc ủy quyền cho Bộ trưởng Bộ Quốc phòng xem xét, quyết định xử lý mọi tình huống nguy hiểm về an ninh mạng trên phạm vi cả nước kể cả đối với các hệ thống dân sự."
      ],
      answer: 0,
      citation: "Khoản 3 và Khoản 4 Điều 20 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điểm a và điểm b Khoản 4 Điều 20 Luật 116/2025/QH15 quy định khi phát hiện tình huống nguy hiểm về ANM, cơ quan, tổ chức, cá nhân kịp thời thông báo cho lực lượng chuyên trách và áp dụng ngay biện pháp tại điểm a, b Khoản 3 (triển khai ngay phương án ứng phó khẩn cấp + thông báo các bên liên quan); Thủ tướng Chính phủ xem xét, quyết định hoặc ủy quyền cho Bộ trưởng Bộ Công an xử lý trong phạm vi cả nước, từng địa phương hoặc mục tiêu cụ thể (còn ủy quyền Bộ trưởng Bộ Quốc phòng áp dụng riêng đối với HTTT quân sự và HTTT cơ yếu thuộc Ban Cơ yếu Chính phủ).",
      distractorMap: {
        1: "Sai thẩm quyền vì Chủ tịch UBND cấp tỉnh không có quyền tự ngắt cổng kết nối mạng quốc tế và cơ quan thẩm quyền điều phối không phải Bộ KH&CN.",
        2: "Sai vì Luật 116/2025 giao thẳng thẩm quyền quyết định cho Thủ tướng Chính phủ (hoặc ủy quyền Bộ trưởng Bộ Công an/Bộ Quốc phòng), không đòi hỏi nghị quyết UBTVQH.",
        3: "Sai phạm vi ủy quyền: Bộ trưởng Bộ Quốc phòng chỉ được ủy quyền xử lý đối với HTTT quân sự và HTTT cơ yếu thuộc Ban Cơ yếu Chính phủ, không bao gồm hệ thống dân sự."
      },
      memoryTip: "Đ20.4 Luật 116: Xử lý tình huống nguy hiểm ANM (kể cả ngắt cổng quốc tế) = Thủ tướng quyết định hoặc ủy quyền Bộ trưởng BCA (dân sự/toàn quốc) / Bộ trưởng BQP (quân sự & cơ yếu)."
    },
    {
      id: "V2A-144",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 21 và Điều 22 Luật An ninh mạng số 116/2025/QH15 về 'Đấu tranh bảo vệ an ninh mạng' và 'Ngăn chặn xung đột thông tin trên không gian mạng', nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Đấu tranh bảo vệ an ninh mạng là hoạt động có tổ chức do lực lượng chuyên trách bảo vệ an ninh mạng thực hiện nhằm bảo vệ an ninh quốc gia và bảo đảm trật tự, an toàn xã hội.",
        "Nội dung đấu tranh bảo vệ an ninh mạng bao gồm cả việc làm tê liệt, hạn chế hoạt động gây phương hại an ninh quốc gia và chủ động tấn công vô hiệu hóa mục tiêu trên không gian mạng.",
        "Chủ quản hệ thống thông tin của các doanh nghiệp tư nhân và đơn vị sự nghiệp công lập được phép tự chủ động tiến hành tấn công vô hiệu hóa máy chủ nước ngoài khi phát hiện dấu hiệu xung đột thông tin.",
        "Xung đột thông tin là việc hai hoặc nhiều tổ chức trong nước và nước ngoài sử dụng biện pháp công nghệ, kỹ thuật thông tin gây tổn hại đến thông tin, hệ thống thông tin làm ảnh hưởng an ninh quốc gia, trật tự an toàn xã hội."
      ],
      answer: 2,
      citation: "Điều 21 và Điều 22 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 1, điểm đ Khoản 2 và Khoản 3 Điều 21 Luật 116/2025/QH15 quy định hoạt động đấu tranh bảo vệ an ninh mạng (trong đó có chủ động tấn công vô hiệu hóa mục tiêu trên không gian mạng) chỉ do lực lượng chuyên trách bảo vệ an ninh mạng (Bộ Công an chủ trì; Bộ Quốc phòng chủ trì đối với HTTT quân sự) thực hiện. Doanh nghiệp tư nhân, đơn vị sự nghiệp công lập không được tự chủ động tấn công trả đũa mục tiêu bên ngoài mà chỉ có trách nhiệm phòng ngừa, ngăn chặn từ hệ thống mình và hợp tác đẩy lùi theo Điều 22.",
      distractorMap: {
        0: "Sai vì đây là định nghĩa đúng nguyên văn tại Khoản 1 Điều 21 Luật An ninh mạng 116/2025/QH15.",
        1: "Sai vì điểm d và điểm đ Khoản 2 Điều 21 quy định chính xác hai nội dung đấu tranh này của lực lượng chuyên trách.",
        3: "Sai vì đây là định nghĩa đúng nguyên văn khái niệm 'Xung đột thông tin' tại Khoản 1 Điều 22 Luật 116/2025/QH15."
      },
      memoryTip: "Đ21 Luật 116: Chủ động tấn công vô hiệu hóa mục tiêu = CHỈ lực lượng chuyên trách (BCA / BQP), tổ chức/DN tuyệt đối KHÔNG tự tấn công trả đũa!"
    },
    {
      id: "V2A-145",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tieu-tiet",
      question: "Lực lượng chuyên trách bảo vệ an ninh mạng thuộc Bộ Công an gửi hai yêu cầu trong tình huống KHẨN CẤP đe dọa xâm hại an ninh quốc gia tới một doanh nghiệp cung cấp dịch vụ mạng xã hội tại Việt Nam: (1) cung cấp thông tin định danh người dùng của tài khoản phát tán; và (2) ngăn chặn chia sẻ, xóa bỏ nội dung vi phạm đó. Theo Điểm a và Điểm b Khoản 2 Điều 25 Luật An ninh mạng số 116/2025/QH15, thời hạn chậm nhất doanh nghiệp phải hoàn thành tương ứng với yêu cầu (1) và yêu cầu (2) là:",
      options: [
        "Yêu cầu (1) chậm nhất là 06 giờ và yêu cầu (2) chậm nhất là 03 giờ kể từ thời điểm nhận được yêu cầu xác nhận.",
        "Yêu cầu (1) chậm nhất là 03 giờ và yêu cầu (2) chậm nhất là 06 giờ kể từ thời điểm nhận được yêu cầu xác nhận.",
        "Cả hai yêu cầu (1) và (2) đều có thời hạn chậm nhất thống nhất là 24 giờ kể từ khi doanh nghiệp nhận được văn bản chính thức bản giấy.",
        "Yêu cầu (1) chậm nhất là 12 giờ và yêu cầu (2) chậm nhất là 24 giờ kể từ thời điểm doanh nghiệp hoàn tất quy trình rà soát nội bộ."
      ],
      answer: 1,
      citation: "Điểm a và Điểm b Khoản 2 Điều 25 Luật An ninh mạng số 116/2025/QH15 (cụ thể hóa tại Điều 16 Nghị định 333/2026/NĐ-CP)",
      explanation: "Khoản 2 Điều 25 Luật 116/2025/QH15 quy định rạch ròi 02 mốc khẩn cấp dễ nhầm lẫn: (a) Cung cấp thông tin người dùng thông thường chậm nhất 24 giờ, trường hợp khẩn cấp đe dọa xâm hại ANQG hoặc tính mạng con người chậm nhất 03 GIỜ; (b) Ngăn chặn chia sẻ, xóa bỏ thông tin, gỡ bỏ ứng dụng thông thường chậm nhất 24 giờ, trường hợp khẩn cấp đe dọa xâm hại ANQG chậm nhất 06 GIỜ.",
      distractorMap: {
        0: "Sai vì đảo ngược hai mốc thời hạn khẩn cấp: cung cấp thông tin người dùng gấp hơn (03 giờ), còn ngăn chặn/xóa bỏ thông tin là 06 giờ.",
        2: "Sai vì 24 giờ là thời hạn cho trường hợp thông thường (không phải khẩn cấp) và yêu cầu có thể gửi bằng thư điện tử, điện thoại hoặc hình thức trao đổi đã xác nhận.",
        3: "Sai vì không có mốc 12 giờ hay chờ hoàn tất rà soát nội bộ trong quy định tại Khoản 2 Điều 25."
      },
      memoryTip: "Cặp số vàng Đ25.2 Luật 116: Thường = 24h / 24h; KHẨN CẤP: Cung cấp thông tin người dùng <= 03 GIỜ, Gỡ bỏ thông tin vi phạm <= 06 GIỜ!"
    },
    {
      id: "V2A-146",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "Theo phân công quản lý nhà nước mới tại Điều 27 Luật An ninh mạng số 116/2025/QH15, một doanh nghiệp công nghệ sản xuất đồng thời (1) thiết bị tường lửa chống xâm nhập phục vụ hệ thống thông tin quan trọng về an ninh quốc gia và (2) sản phẩm mật mã dân sự bảo mật giao dịch thương mại sẽ chịu sự quản lý chất lượng và chỉ định tổ chức chứng nhận sự phù hợp của các cơ quan nào?",
      options: [
        "Bộ Khoa học và Công nghệ ban hành quy chuẩn kỹ thuật quốc gia, quản lý chất lượng và chỉ định tổ chức chứng nhận sự phù hợp cho cả thiết bị tường lửa an ninh mạng lẫn toàn bộ sản phẩm mật mã dân sự của doanh nghiệp.",
        "Bộ Công an quản lý chất lượng, ban hành quy chuẩn kỹ thuật quốc gia và chỉ định tổ chức chứng nhận sự phù hợp thống nhất cho cả thiết bị tường lửa an ninh mạng lẫn toàn bộ sản phẩm, dịch vụ mật mã dân sự lưu hành trên thị trường.",
        "Bộ Quốc phòng quản lý chất lượng và ban hành quy chuẩn kỹ thuật quốc gia cho thiết bị tường lửa phục vụ hệ thống thông tin quan trọng về an ninh quốc gia lĩnh vực dân sự, còn Bộ Công an quản lý sản phẩm mật mã dân sự.",
        "Bộ Công an ban hành quy chuẩn kỹ thuật quốc gia, quản lý chất lượng và chỉ định tổ chức chứng nhận cho thiết bị tường lửa; Ban Cơ yếu Chính phủ giúp Bộ trưởng Bộ Quốc phòng quản lý chất lượng và chứng nhận mật mã dân sự."
      ],
      answer: 3,
      citation: "Khoản 3, Khoản 4, Khoản 5 và Khoản 6 Điều 27 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điều 27 Luật 116/2025/QH15 phân định rõ: Bộ trưởng Bộ Công an ban hành QCVN về ANM và chỉ định tổ chức chứng nhận hợp chuẩn, hợp quy phục vụ HTTT QTVANQG và QLNN về ANM; Bộ Công an quản lý chất lượng sản phẩm, dịch vụ ANM TRỪ sản phẩm, dịch vụ mật mã dân sự. Khoản 6 quy định Ban Cơ yếu Chính phủ giúp Bộ trưởng Bộ Quốc phòng thực hiện quản lý chất lượng và đăng ký, chỉ định, quản lý tổ chức chứng nhận sự phù hợp đối với sản phẩm, dịch vụ mật mã dân sự.",
      distractorMap: {
        0: "Sai vì theo Luật mới 116/2025, thẩm quyền ban hành QCVN và quản lý chất lượng sản phẩm ANM đã chuyển thống nhất về Bộ Công an (và mật mã dân sự về Ban Cơ yếu CP giúp Bộ trưởng BQP), không thuộc Bộ KH&CN.",
        1: "Sai vì điểm b Khoản 4 Điều 27 loại trừ rõ sản phẩm, dịch vụ mật mã dân sự khỏi phạm vi quản lý chất lượng trực tiếp của Bộ Công an.",
        2: "Sai vì đảo ngược thẩm quyền quản lý giữa hai nhóm sản phẩm: tường lửa dân sự thuộc Bộ Công an, mật mã dân sự thuộc Ban Cơ yếu CP giúp Bộ trưởng Bộ Quốc phòng."
      },
      memoryTip: "Đ27 Luật 116: Bộ Công an = QCVN + QL chất lượng SP/DV ANM (TRỪ mật mã dân sự); Ban Cơ yếu CP (giúp Bộ trưởng BQP) = QL chất lượng & chứng nhận mật mã dân sự!"
    },
    {
      id: "V2A-147",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC20", "DOC10"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sở KH&CN tỉnh X (đơn vị ngân sách nhà nước bảo đảm) lập dự án đầu tư ứng dụng công nghệ thông tin tổng kinh phí 30 tỷ đồng để xây dựng một hệ thống thông tin giải quyết thủ tục hành chính Cấp độ 3 và cử một kỹ sư chuyên ngành Kỹ thuật phần mềm trực tiếp quản trị, vận hành hệ thống. Theo Khoản 2 Điều 34 và Khoản 1 Điều 38 Luật An ninh mạng số 116/2025/QH15, hai yêu cầu bắt buộc nào phải được đáp ứng?",
      options: [
        "Bố trí tối thiểu 4,5 tỷ đồng (15% tổng kinh phí dự án) để bảo vệ an ninh mạng; đồng thời kỹ sư trực tiếp quản trị, vận hành hệ thống Cấp độ 3 phải được tập huấn kiến thức, kỹ năng chuyên sâu về an ninh mạng và được cấp chứng nhận.",
        "Bố trí tối thiểu 3,0 tỷ đồng (10% tổng kinh phí dự án) để bảo vệ an ninh mạng; kỹ sư quản trị hệ thống Cấp độ 3 được miễn tập huấn chuyên sâu vì đã có bằng đại học ngành Kỹ thuật phần mềm.",
        "Bố trí tối thiểu 4,5 tỷ đồng (15% tổng kinh phí dự án) để bảo vệ an ninh mạng; yêu cầu tập huấn chuyên sâu và cấp chứng nhận chỉ bắt buộc đối với người quản trị hệ thống Cấp độ 5, không áp dụng cho Cấp độ 3.",
        "Tỷ lệ kinh phí bảo vệ an ninh mạng do chủ đầu tư tự cân đối linh hoạt tùy nguồn thu sự nghiệp mà không có mức sàn bắt buộc; kỹ sư vận hành chỉ cần hoàn thành khóa bồi dưỡng kiến thức quốc phòng an ninh phổ thông."
      ],
      answer: 0,
      citation: "Khoản 2 Điều 34 và Khoản 1 Điều 38 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 1 Điều 38 Luật 116/2025/QH15 quy định cơ quan, tổ chức, DNNN, đơn vị sự nghiệp công lập do NSNN bảo đảm phải bố trí tối thiểu 15% tổng kinh phí thực hiện chương trình, đề án, dự án đầu tư chuyển đổi số, ứng dụng CNTT để bảo vệ ANM (15% x 30 tỷ = 4,5 tỷ đồng). Khoản 2 Điều 34 quy định người trực tiếp quản trị, vận hành HTTT Cấp độ 3, 4, 5 trong cơ quan, tổ chức, DNNN phải được tập huấn kiến thức, kỹ năng chuyên sâu về ANM và cấp chứng nhận (chỉ miễn trừ cá nhân đã đào tạo chuyên ngành an ninh mạng — Kỹ thuật phần mềm không thuộc diện miễn trừ).",
      distractorMap: {
        1: "Sai cả hai vế: mức sàn mới là tối thiểu 15% (không còn mức 10% cũ) và bằng Kỹ thuật phần mềm không được miễn tập huấn chuyên sâu ANM.",
        2: "Sai phạm vi áp dụng Khoản 2 Điều 34: tập huấn chuyên sâu và cấp chứng nhận bắt buộc cho người trực tiếp quản trị, vận hành cả Cấp độ 3, Cấp độ 4 và Cấp độ 5.",
        3: "Sai vì Luật 116/2025 ấn định mức sàn cứng tối thiểu 15% tổng kinh phí dự án và yêu cầu chứng nhận tập huấn kiến thức, kỹ năng chuyên sâu về an ninh mạng."
      },
      memoryTip: "Đ38 & Đ34 Luật 116: Sàn ngân sách ANM >= 15% tổng kinh phí dự án CĐS/CNTT; Quản trị HTTT Cấp 3–4–5 phải tập huấn chuyên sâu + chứng nhận (chỉ miễn nếu học chuyên ngành ANM)!"
    },
    {
      id: "V2A-148",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC11"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về kinh doanh sản phẩm dịch vụ, lực lượng bảo vệ và phát triển hạ tầng công nghiệp an ninh mạng tại Điều 29, Điều 30 và Điều 37 Luật An ninh mạng số 116/2025/QH15:\n(I) Doanh nghiệp kinh doanh sản phẩm, dịch vụ an ninh mạng bắt buộc phải có giấy phép kinh doanh sản phẩm, dịch vụ an ninh mạng và có trách nhiệm từ chối cung cấp khi phát hiện khách hàng vi phạm pháp luật về sử dụng sản phẩm, dịch vụ đó.\n(II) Lực lượng bảo vệ an ninh mạng gồm 03 thành phần: lực lượng chuyên trách tại Bộ Công an và Bộ Quốc phòng; lực lượng bố trí tại bộ, ngành, UBND cấp tỉnh, cơ quan trực tiếp quản lý HTTT quan trọng về ANQG; và tổ chức, cá nhân được huy động tham gia.\n(III) Hoạt động đầu tư xây dựng hạ tầng công nghiệp an ninh mạng là ngành, nghề đặc biệt ưu đãi đầu tư; hạ tầng do Nhà nước đầu tư là một loại tài sản kết cấu hạ tầng công; cơ quan, tổ chức, doanh nghiệp nhà nước ưu tiên sử dụng sản phẩm, dịch vụ an ninh mạng sản xuất trong nước.\n(IV) Để bảo đảm an ninh tuyệt đối, Luật nghiêm cấm tổ chức, doanh nghiệp trong nước nhập khẩu dây chuyền công nghệ, thiết bị, máy móc phục vụ đào tạo, nghiên cứu và phát triển sản phẩm, dịch vụ an ninh mạng.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (II) và (III).",
        "Chỉ (I), (II) và (III).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 2,
      citation: "Điều 29; Khoản 1 Điều 30 và Khoản 3 Điều 37 Luật An ninh mạng số 116/2025/QH15",
      explanation: "(I) đúng theo Khoản 1 và điểm d Khoản 2 Điều 29; (II) đúng đủ 03 nhóm lực lượng tại Khoản 1 Điều 30; (III) đúng theo điểm a, c, đ Khoản 3 Điều 37. (IV) sai vì điểm d Khoản 3 Điều 37 quy định rõ: 'Tổ chức, doanh nghiệp ĐƯỢC nhập khẩu dây chuyền công nghệ, thiết bị, máy móc, công cụ phục vụ hoạt động đào tạo, nghiên cứu và phát triển sản phẩm, dịch vụ an ninh mạng.'",
      distractorMap: {
        0: "Sai vì bỏ sót chính sách đột phá về ngành nghề đặc biệt ưu đãi đầu tư và ưu tiên sản phẩm ANM nội địa tại (III).",
        1: "Sai vì bỏ sót nghĩa vụ cấp phép và nghĩa vụ từ chối cung cấp dịch vụ khi khách hàng vi phạm pháp luật tại (I).",
        3: "Sai vì nhận định (IV) trái ngược điểm d Khoản 3 Điều 37 vốn cho phép nhập khẩu dây chuyền, thiết bị phục vụ đào tạo và R&D an ninh mạng."
      },
      memoryTip: "Đ37.3 Luật 116: Hạ tầng CN ANM = Đặc biệt ưu đãi đầu tư + Tài sản kết cấu hạ tầng công + Được nhập khẩu máy móc R&D + Ưu tiên dùng SP/DV sản xuất trong nước!"
    },
    {
      id: "V2A-149",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC19", "DOC20"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "Theo quy định mới bổ sung tại Điều 40 và Điều 41 Luật An ninh mạng số 116/2025/QH15, nghĩa vụ kỹ thuật bắt buộc nào được đặt ra đối với chủ quản hệ thống thông tin có sử dụng ngân sách nhà nước và doanh nghiệp cung cấp dịch vụ Internet tại Việt Nam?",
      options: [
        "Chủ quản hệ thống thông tin chỉ cần tự vận hành hệ thống phòng chống mã độc độc lập tại trung tâm dữ liệu nội bộ mà không cần kết nối trung tâm giám sát tập trung; doanh nghiệp cung cấp dịch vụ Internet chỉ phải định danh địa chỉ IP đối với thuê bao cơ quan nhà nước.",
        "Chủ quản kết nối giám sát, phòng chống mã độc tập trung về Trung tâm An ninh mạng quốc gia Bộ Công an hoặc cấp tỉnh, có phương án an ninh mạng được thẩm định khi dùng ngân sách nhà nước và chỉ định phụ trách; doanh nghiệp Internet phải định danh địa chỉ IP.",
        "Chủ quản hệ thống thông tin sử dụng ngân sách nhà nước được miễn thủ tục chỉ định cá nhân, bộ phận phụ trách an ninh mạng nếu đã thuê doanh nghiệp bảo vệ; doanh nghiệp cung cấp dịch vụ Internet chỉ cung cấp thông tin định danh IP khi có bản án hình sự có hiệu lực.",
        "Chủ quản hệ thống thông tin kết nối hệ thống giám sát và phòng chống mã độc về Trung tâm dữ liệu của Bộ Khoa học và Công nghệ; doanh nghiệp cung cấp dịch vụ Internet được phép khai thác thương mại dữ liệu định danh địa chỉ IP sau khi ẩn danh thông tin tên thuê bao."
      ],
      answer: 1,
      citation: "Điều 40 và Khoản 5 Điều 41 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điều 40 Luật 116/2025/QH15 bắt buộc chủ quản HTTT kết nối hệ thống giám sát ANM, phòng chống mã độc tập trung về Trung tâm An ninh mạng quốc gia của Bộ Công an hoặc Trung tâm An ninh mạng của tỉnh, thành phố; nếu sử dụng NSNN phải có phương án bảo đảm ANM được cơ quan có thẩm quyền thẩm định khi thiết lập/mở rộng/nâng cấp và chỉ định cá nhân, bộ phận phụ trách. Khoản 5 Điều 41 quy định doanh nghiệp cung cấp dịch vụ Internet có trách nhiệm định danh địa chỉ IP của tổ chức, cá nhân sử dụng và cung cấp cho lực lượng chuyên trách bảo vệ ANM.",
      distractorMap: {
        0: "Sai cả hai vế: bắt buộc kết nối giám sát/mã độc tập trung về Trung tâm ANM quốc gia hoặc cấp tỉnh, và định danh IP áp dụng cho cả tổ chức lẫn cá nhân sử dụng Internet.",
        2: "Sai vì chủ quản HTTT dùng NSNN vẫn bắt buộc chỉ định cá nhân/bộ phận phụ trách, và cung cấp định danh IP thực hiện ngay theo yêu cầu bảo vệ ANM chứ không chờ bản án.",
        3: "Sai đầu mối kết nối (Trung tâm ANM quốc gia Bộ Công an hoặc Trung tâm ANM cấp tỉnh) và sai vì nghiêm cấm khai thác thông tin định danh IP cho mục đích thương mại."
      },
      memoryTip: "Đ40–41 Luật 116: Kết nối SOC & mã độc tập trung → Trung tâm ANM quốc gia (BCA) hoặc cấp tỉnh; Dùng NSNN → Phương án ANM thẩm định + Chỉ định phụ trách; ISP → Định danh địa chỉ IP!"
    },
    {
      id: "V2A-150",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC11", "DOC12"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "luat-cu-moi",
      question: "Để đồng bộ hóa hệ thống pháp luật sau khi hợp nhất lĩnh vực an toàn thông tin mạng và an ninh mạng, Điều 43 Luật An ninh mạng số 116/2025/QH15 đã sửa đổi kỹ thuật thuật ngữ tại Luật Dữ liệu số 60/2024/QH15, Luật Giao dịch điện tử số 20/2023/QH15 và Luật Công nghiệp công nghệ số số 71/2025/QH15 theo hướng nào sau đây?",
      options: [
        "Giữ nguyên cụm từ 'an toàn thông tin mạng' tại toàn bộ các đạo luật chuyên ngành về chuyển đổi số và dữ liệu, chỉ bổ sung thêm chú thích dẫn chiếu sang Luật An ninh mạng ở phần phụ lục kèm theo.",
        "Thay thế toàn bộ cụm từ 'an ninh mạng' trong Luật Dữ liệu và Luật Giao dịch điện tử bằng cụm từ 'an toàn thông tin số' nhằm tách riêng hoạt động quản lý kỹ thuật với nhiệm vụ bảo vệ an ninh quốc gia.",
        "Bãi bỏ toàn bộ các chương quy định về kết nối, chia sẻ dữ liệu và chứng thực chữ ký số trong Luật Giao dịch điện tử năm 2023 để chuyển sang quy định tập trung trong Luật An ninh mạng năm 2025.",
        "Thay cụm từ 'an toàn thông tin mạng', 'an ninh, an toàn thông tin' bằng 'an ninh mạng' (và 'an toàn, an ninh dữ liệu' bằng 'an ninh dữ liệu' tại Luật Dữ liệu), đồng thời bãi bỏ cụm từ 'pháp luật về an toàn thông tin mạng'."
      ],
      answer: 3,
      citation: "Khoản 4, Khoản 5 và Khoản 8 Điều 43 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điều 43 Luật An ninh mạng 116/2025/QH15 thực hiện rà soát sửa đổi đồng bộ 17 luật liên quan: tại Luật Công nghiệp công nghệ số (Khoản 4), Luật Dữ liệu (Khoản 5) và Luật Giao dịch điện tử (Khoản 8), các cụm từ 'an toàn thông tin mạng', 'an ninh, an toàn thông tin' được thay thế thống nhất bằng 'an ninh mạng' (riêng Khoản 4 Điều 25 Luật Dữ liệu thay 'an toàn, an ninh dữ liệu' bằng 'an ninh dữ liệu'), và bãi bỏ cụm từ 'an toàn thông tin mạng' / 'pháp luật về an toàn thông tin mạng' tại các điều khoản viện dẫn.",
      distractorMap: {
        0: "Sai vì Điều 43 sửa đổi trực tiếp bằng kỹ thuật thay thế và bãi bỏ cụm từ ngay trong nội dung từng điều khoản của 17 đạo luật, không chỉ chú thích phụ lục.",
        1: "Sai vì hướng sửa đổi ngược lại hoàn toàn: thay 'an toàn thông tin mạng' thành 'an ninh mạng', không thay bằng 'an toàn thông tin số'.",
        2: "Sai vì Luật 116/2025 chỉ thay thế, bãi bỏ cụm từ về an toàn thông tin mạng tại Luật GDĐT 2023 chứ không bãi bỏ các chương về dữ liệu hay chữ ký số."
      },
      memoryTip: "Đ43 Luật 116/2025: Hợp nhất thuật ngữ toàn diện 17 luật → 'an toàn thông tin mạng' thành 'an ninh mạng'; 'an toàn, an ninh dữ liệu' thành 'an ninh dữ liệu'!"
    },
    {
      id: "V2A-151",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Khoản 3 Điều 25 và Khoản 2 Điều 39 Luật An ninh mạng số 116/2025/QH15 về nghĩa vụ lưu trữ dữ liệu tại Việt Nam và thẩm quyền quản lý nhà nước của Bộ Công an, khẳng định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Doanh nghiệp trong nước và ngoài nước cung cấp dịch vụ trên mạng viễn thông, Internet, dịch vụ gia tăng tại Việt Nam có hoạt động thu thập, xử lý thông tin cá nhân, dữ liệu mối quan hệ và dữ liệu người dùng tạo ra phải bảo vệ và lưu trữ dữ liệu này tại Việt Nam theo quy định của Chính phủ.",
        "Doanh nghiệp ngoài nước thuộc diện phải lưu trữ dữ liệu tại Việt Nam theo Khoản 3 Điều 25 có nghĩa vụ đặt chi nhánh hoặc văn phòng đại diện tại Việt Nam theo quy định chi tiết của Chính phủ.",
        "Trong trường hợp khẩn cấp để bảo vệ an ninh quốc gia trên không gian mạng, Bộ Công an chỉ được phép huy động nhân lực trong biên chế lực lượng vũ trang mà không có quyền huy động chuyên gia, nhà khoa học hay trưng dụng hệ thống, phương tiện, thiết bị.",
        "Bộ Công an có trách nhiệm tổ chức diễn tập phòng, chống tấn công mạng và diễn tập ứng phó, khắc phục sự cố an ninh mạng đối với hệ thống thông tin quan trọng về an ninh quốc gia."
      ],
      answer: 2,
      citation: "Khoản 3 Điều 25; Điểm h và Điểm i Khoản 2 Điều 39 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điểm h Khoản 2 Điều 39 Luật 116/2025/QH15 quy định rõ Bộ Công an có thẩm quyền 'huy động chuyên gia, nhà khoa học, cán bộ chuyên sâu và trưng dụng hệ thống, phương tiện, thiết bị trong trường hợp khẩn cấp để bảo vệ an ninh quốc gia, bảo đảm trật tự, an toàn xã hội trên không gian mạng.' Do đó khẳng định Bộ Công an không có quyền huy động chuyên gia hay trưng dụng thiết bị là sai.",
      distractorMap: {
        0: "Sai vì đây là nghĩa vụ lưu trữ dữ liệu tại Việt Nam được quy định chính xác tại Khoản 3 Điều 25 Luật An ninh mạng 116/2025/QH15.",
        1: "Sai vì Khoản 3 Điều 25 quy định rõ doanh nghiệp ngoài nước thuộc phạm vi khoản này phải đặt chi nhánh hoặc văn phòng đại diện tại Việt Nam.",
        3: "Sai vì điểm i Khoản 2 Điều 39 quy định chính xác trách nhiệm tổ chức diễn tập đối với hệ thống thông tin quan trọng về an ninh quốc gia của Bộ Công an."
      },
      memoryTip: "Đ39.2.h Luật 116: Trường hợp khẩn cấp → Bộ Công an ĐƯỢC huy động chuyên gia, nhà khoa học và trưng dụng hệ thống, phương tiện, thiết bị!"
    },
    {
      id: "V2A-152",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC08", "DOC20"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Viên chức X công tác tại cơ quan A sử dụng tài khoản số mang định danh cá nhân của mình để chia sẻ thông tin sai sự thật gây thiệt hại đến quyền và lợi ích hợp pháp của doanh nghiệp B, đồng thời Ủy ban nhân dân tỉnh X đang triển khai chương trình phổ biến kiến thức an ninh mạng cho cộng đồng. Theo Khoản 1, Khoản 3 Điều 35 và Khoản 2 Điều 42 Luật An ninh mạng số 116/2025/QH15, cách xử lý và đối tượng ưu tiên phổ biến kiến thức nào sau đây là ĐÚNG?",
      options: [
        "Viên chức X chỉ bị nhắc nhở hành chính nội bộ cơ quan mà không phải bồi thường thiệt hại dân sự theo pháp luật; Ủy ban nhân dân tỉnh X chỉ tổ chức phổ biến kiến thức an ninh mạng riêng cho cán bộ, công chức, viên chức nhà nước.",
        "Chỉ doanh nghiệp cung cấp nền tảng mạng xã hội mới phải chịu trách nhiệm pháp lý về hành vi phát tán nội dung sai sự thật của tài khoản số; chương trình phổ biến kiến thức của tỉnh ưu tiên duy nhất nhóm doanh nghiệp công nghệ số.",
        "Trách nhiệm của chủ tài khoản số chỉ phát sinh khi có hành vi tấn công phá hoại hạ tầng mạng viễn thông quốc gia; công tác phổ biến kiến thức tại địa phương thuộc trách nhiệm riêng của lực lượng Công an không liên quan Ủy ban nhân dân tỉnh.",
        "Chủ và người sử dụng tài khoản số bị xử lý kỷ luật, hành chính hoặc hình sự và bồi thường nếu gây thiệt hại; Ủy ban nhân dân tỉnh phổ biến kiến thức tại địa phương, ưu tiên trẻ em, người cao tuổi, người khó khăn nhận thức."
      ],
      answer: 3,
      citation: "Khoản 1, Khoản 3 Điều 35 và Khoản 2 Điều 42 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 2 Điều 42 Luật 116/2025/QH15 quy định tổ chức, cá nhân phải bảo mật thông tin đăng ký, quản lý, sử dụng tài khoản số; trường hợp dùng tài khoản số vi phạm pháp luật thì tùy tính chất, mức độ bị xử lý kỷ luật, xử phạt vi phạm hành chính hoặc truy cứu trách nhiệm hình sự, nếu gây thiệt hại phải bồi thường theo pháp luật. Khoản 1 và Khoản 3 Điều 35 quy định UBND cấp tỉnh triển khai phổ biến kiến thức ANM cho cơ quan, tổ chức, cá nhân địa phương, với chính sách ưu tiên hướng dẫn trẻ em, người cao tuổi, người khó khăn trong nhận thức.",
      distractorMap: {
        0: "Sai vì người vi phạm vẫn có thể bị xử lý kỷ luật, hành chính hoặc hình sự kèm trách nhiệm bồi thường thiệt hại, và UBND tỉnh phổ biến cho toàn địa phương.",
        1: "Sai vì chủ tài khoản số, người sử dụng tài khoản số trực tiếp chịu trách nhiệm pháp lý và nhóm ưu tiên là 03 nhóm yếu thế trên không gian mạng.",
        2: "Sai vì Điều 42 áp dụng cho mọi hành vi vi phạm pháp luật bằng tài khoản số và Khoản 3 Điều 35 giao rõ trách nhiệm triển khai tại địa phương cho UBND cấp tỉnh."
      },
      memoryTip: "Đ42.2 & Đ35 Luật 116: Vi phạm bằng tài khoản số → Kỷ luật / Hành chính / Hình sự + Bồi thường; Phổ biến kiến thức ANM ưu tiên: Trẻ em – Người cao tuổi – Người khó khăn nhận thức!"
    },
    {
      id: "V2A-153",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Khoản 3 Điều 4 và Khoản 2, Khoản 3 Điều 5 Nghị định số 331/2026/NĐ-CP về ủy quyền trách nhiệm chủ quản hệ thống thông tin và xác định đơn vị vận hành khi thuê dịch vụ công nghệ thông tin, quy định nào sau đây là CHÍNH XÁC?",
      options: [
        "Ủy quyền trách nhiệm chủ quản cho tổ chức trực thuộc đủ năng lực phải bằng văn bản nêu rõ phạm vi, trách nhiệm và thời hạn; khi thuê dịch vụ CNTT thuộc trường hợp khác thì đơn vị chủ trì thuê dịch vụ là đơn vị vận hành.",
        "Chủ quản hệ thống thông tin được phép ủy quyền miệng trong cuộc họp giao ban cho đơn vị trực thuộc không giới hạn thời hạn; trường hợp thuê dịch vụ CNTT thì doanh nghiệp cung cấp dịch vụ mặc nhiên trở thành chủ quản hệ thống thông tin thay cho cơ quan nhà nước.",
        "Đối với hệ thống thông tin phân tán có nhiều đơn vị cùng tham gia vận hành, mỗi đơn vị tự thực hiện độc lập quyền và nghĩa vụ vận hành theo phần hạ tầng mình quản lý mà không cần chủ quản chỉ định một đơn vị chủ trì thống nhất.",
        "Khi hợp đồng thuê dịch vụ công nghệ thông tin hết thời hạn nhưng hệ thống vẫn tiếp tục hoạt động, nghĩa vụ vận hành tự động chấm dứt tạm thời cho đến khi hoàn tất thủ tục đấu thầu lựa chọn nhà cung cấp dịch vụ mới."
      ],
      answer: 0,
      citation: "Khoản 3 Điều 4; Khoản 2 và Khoản 3 Điều 5 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 3 Điều 4 Nghị định 331/2026/NĐ-CP quy định việc ủy quyền trách nhiệm chủ quản phải bằng văn bản nêu rõ phạm vi hệ thống, trách nhiệm tổ chức được ủy quyền và thời hạn ủy quyền. Khoản 2 Điều 5 buộc chỉ định một đơn vị chủ trì khi có nhiều đơn vị vận hành; Khoản 3 Điều 5 quy định khi thuê dịch vụ CNTT, đơn vị vận hành xác định theo hợp đồng (hoặc điều khoản duy trì/chuyển giao khi hết hạn), trường hợp khác thì đơn vị chủ trì thuê dịch vụ đóng vai trò là đơn vị vận hành.",
      distractorMap: {
        1: "Sai vì bắt buộc ủy quyền bằng văn bản có đủ 3 nội dung bắt buộc, và thuê dịch vụ CNTT chỉ liên quan đơn vị vận hành chứ không chuyển giao tư cách chủ quản HTTT.",
        2: "Sai vì Khoản 2 Điều 5 yêu cầu bắt buộc chủ quản HTTT chỉ định một đơn vị chủ trì thực hiện quyền và nghĩa vụ của đơn vị vận hành khi hệ thống phân tán.",
        3: "Sai vì điểm b Khoản 3 Điều 5 quy định khi hết hạn dịch vụ mà hệ thống vẫn hoạt động thì đơn vị vận hành xác định theo cam kết duy trì, chuyển giao hoặc thỏa thuận mới."
      },
      memoryTip: "Đ4–5 NĐ 331/2026: Ủy quyền chủ quản = Văn bản (Phạm vi + Trách nhiệm + Thời hạn); Nhiều đơn vị vận hành = chỉ định 01 chủ trì; Thuê DV khác = Đơn vị chủ trì thuê làm vận hành."
    },
    {
      id: "V2A-154",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Khoản 3 Điều 6, Khoản 2 Điều 7 và Khoản 2, Khoản 3 Điều 8 Nghị định số 331/2026/NĐ-CP, tổ hợp nguyên tắc bảo đảm an ninh mạng và xác định cấp độ hệ thống thông tin nào sau đây là CHÍNH XÁC?",
      options: [
        "Phân bổ nguồn lực ưu tiên từ cấp độ thấp lên cấp độ cao để phủ rộng hệ thống cơ bản trước; trường hợp hệ thống đáp ứng nhiều tiêu chí thuộc các cấp độ khác nhau thì áp dụng cấp độ trung bình làm tròn xuống.",
        "Phân bổ nguồn lực ưu tiên từ cấp độ cao xuống thấp; hệ thống đáp ứng nhiều tiêu chí khác cấp độ thì áp dụng cấp độ cao nhất; cấm chia tách hoặc hợp nhất hình thức nhằm làm giảm cấp độ.",
        "Phạm vi hệ thống thông tin được xác định thuần túy theo cơ cấu tổ chức hành chính của từng phòng ban hoặc theo ranh giới tủ máy chủ vật lý nhằm thuận tiện cho việc phân tách thành nhiều hệ thống Cấp độ 1.",
        "Một hệ thống thông tin lớn có thể đồng thời có nhiều chủ quản hệ thống thông tin khác nhau cùng ký quyết định phê duyệt cấp độ riêng biệt cho từng phân hệ thành phần có kết nối liên thông dữ liệu."
      ],
      answer: 1,
      citation: "Khoản 3 Điều 6; Khoản 2 Điều 7 và Điều 8 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 3 Điều 6 quy định phân bổ nguồn lực ưu tiên từ cấp độ cao xuống cấp độ thấp. Khoản 2 Điều 7 quy định xác định phạm vi phản ánh đúng bản chất vận hành thực tế (chức năng nghiệp vụ, dòng dữ liệu, phụ thuộc vận hành, ảnh hưởng sự cố), không phụ thuộc cách tổ chức hành chính hay cấu trúc hạ tầng vật lý. Điều 8 quy định hệ thống chỉ có một chủ quản, đáp ứng nhiều tiêu chí thì lấy cấp độ cao nhất, và không xác định phạm vi hình thức nhằm làm thay đổi cấp độ hoặc giảm yêu cầu bảo vệ.",
      distractorMap: {
        0: "Sai ngược cả hai nguyên tắc: nguồn lực phải ưu tiên từ cao xuống thấp và nhiều tiêu chí thì áp dụng cấp độ cao nhất (không lấy trung bình).",
        2: "Sai vì điểm b Khoản 2 Điều 7 quy định rõ xác định phạm vi KHÔNG phụ thuộc cách tổ chức hành chính hay cấu trúc hạ tầng vật lý và Khoản 3 Điều 8 cấm chia tách hình thức để hạ cấp độ.",
        3: "Sai vì điểm a Khoản 1 Điều 8 quy định nguyên tắc cứng: hệ thống thông tin chỉ có MỘT chủ quản hệ thống thông tin."
      },
      memoryTip: "Nguyên tắc vàng Đ6–8 NĐ 331: 1 HTTT = 1 Chủ quản; Nguồn lực ưu tiên CAO → THẤP; Nhiều tiêu chí → lấy CAO NHẤT; Cấm chia tách hình thức né cấp độ!"
    },
    {
      id: "V2A-155",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "phu-dinh",
      question: "Theo Điều 9 Nghị định số 331/2026/NĐ-CP về phân loại thông tin theo thuộc tính bí mật và phân loại hệ thống thông tin theo chức năng phục vụ hoạt động nghiệp vụ, nhận định nào sau đây là SAI?",
      options: [
        "Thông tin xử lý qua hệ thống thông tin được phân làm 04 loại theo thuộc tính bí mật: thông tin công cộng, thông tin riêng, thông tin cá nhân và thông tin bí mật nhà nước (Mật, Tối Mật, Tuyệt Mật).",
        "Hệ thống thông tin được phân làm 05 loại hình theo chức năng: phục vụ hoạt động nội bộ; phục vụ người dân, doanh nghiệp; cơ sở hạ tầng thông tin; điều khiển công nghiệp; và hệ thống thông tin khác.",
        "Định kỳ hằng năm trước ngày 15 tháng 01, Bộ Công an có trách nhiệm cập nhật, bổ sung danh mục các loại hình hệ thống thông tin và công bố trên Cổng thông tin điện tử của Bộ Công an (trừ hệ thống quân sự và hệ thống cơ yếu thuộc Ban Cơ yếu Chính phủ).",
        "Thông tin riêng là thông tin trên mạng của cơ quan nhà nước được công khai tự do cho tất cả mọi người dân truy cập mà không cần xác định danh tính, địa chỉ cụ thể."
      ],
      answer: 3,
      citation: "Khoản 1 và Khoản 2 Điều 9 Nghị định số 331/2026/NĐ-CP",
      explanation: "Theo điểm a và điểm b Khoản 1 Điều 9 Nghị định 331/2026/NĐ-CP: thông tin công khai cho tất cả các đối tượng không cần xác định danh tính là 'Thông tin công cộng'; còn 'Thông tin riêng' là thông tin mà tổ chức, cá nhân không công khai hoặc chỉ công khai cho một hoặc một nhóm đối tượng ĐÃ ĐƯỢC XÁC ĐỊNH danh tính, địa chỉ cụ thể. Do đó nhận định cuối đã đánh tráo định nghĩa Thông tin công cộng thành Thông tin riêng.",
      distractorMap: {
        0: "Sai vì Khoản 1 Điều 9 liệt kê chính xác 04 loại thông tin theo thuộc tính bí mật: công cộng, riêng, cá nhân và bí mật nhà nước.",
        1: "Sai vì Khoản 2 Điều 9 liệt kê chính xác 05 loại hình hệ thống thông tin theo chức năng phục vụ hoạt động nghiệp vụ.",
        2: "Sai vì điểm e Khoản 2 Điều 9 quy định chính xác mốc trước ngày 15 tháng 01 hằng năm Bộ Công an cập nhật, công bố danh mục (trừ quân sự, cơ yếu)."
      },
      memoryTip: "Đ9 NĐ 331: 4 loại thông tin (Công cộng – Riêng – Cá nhân – BMNN); 5 loại HTTT; Bộ Công an cập nhật danh mục trước 15/01 hằng năm!"
    },
    {
      id: "V2A-156",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC21"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về quản lý rủi ro an ninh mạng đối với hệ thống thông tin tại Điều 10 Nghị định số 331/2026/NĐ-CP:\n(I) Chủ quản hệ thống thông tin bắt buộc thực hiện đánh giá rủi ro an ninh mạng trong 05 trường hợp, bao gồm khi xác định cấp độ lần đầu, khi thay đổi chức năng/loại thông tin/công nghệ, khi mở rộng/kết nối liên thông/chia sẻ dữ liệu, khi xảy ra sự cố nghiêm trọng/nguy cơ cao, và khi cơ quan nhà nước có thẩm quyền yêu cầu.\n(II) Trường hợp kết quả đánh giá rủi ro an ninh mạng cho thấy mức độ rủi ro cao hơn cấp độ đã được xác định thì chủ quản hệ thống thông tin phải đề xuất áp dụng cấp độ cao hơn để bảo đảm an ninh mạng.\n(III) Chủ quản hệ thống thông tin có trách nhiệm lưu giữ hồ sơ đánh giá rủi ro an ninh mạng để cung cấp phục vụ công tác thanh tra, kiểm tra, giám sát theo quy định pháp luật.\n(IV) Quy định chi tiết về đánh giá rủi ro an ninh mạng đối với mọi hệ thống thông tin trên toàn quốc (bao gồm cả hệ thống thông tin quân sự và hệ thống cơ yếu) đều do Bộ trưởng Bộ Khoa học và Công nghệ ban hành.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (II) và (III).",
        "Chỉ (I), (II) và (III).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 2,
      citation: "Khoản 2, Khoản 5, Khoản 6 và Khoản 8 Điều 10 Nghị định số 331/2026/NĐ-CP",
      explanation: "(I) đúng đủ 05 trường hợp tại Khoản 2 Điều 10; (II) đúng theo Khoản 5 Điều 10; (III) đúng theo Khoản 6 Điều 10. (IV) sai cả về chủ thể ban hành lẫn ngoại lệ: theo Khoản 8 Điều 10, việc đánh giá rủi ro an ninh mạng được thực hiện theo quy định của BỘ TRƯỞNG BỘ CÔNG AN, trừ hệ thống thông tin quân sự và hệ thống thông tin cơ yếu thuộc Ban Cơ yếu Chính phủ.",
      distractorMap: {
        0: "Sai vì bỏ sót nghĩa vụ lưu giữ hồ sơ đánh giá rủi ro phục vụ thanh tra, kiểm tra, giám sát tại Khoản 6 Điều 10 nêu ở (III).",
        1: "Sai vì bỏ sót đủ 05 trường hợp bắt buộc đánh giá rủi ro an ninh mạng quy định tại Khoản 2 Điều 10 nêu ở (I).",
        3: "Sai vì nhận định (IV) ghi sai chủ thể ban hành (đúng là Bộ trưởng Bộ Công an, trừ quân sự và cơ yếu)."
      },
      memoryTip: "Đ10 NĐ 331: 5 trường hợp đánh giá rủi ro; Rủi ro cao hơn cấp độ → PHẢI đề xuất nâng cấp độ; Do Bộ trưởng Bộ Công an quy định (trừ quân sự & cơ yếu)!"
    },
    {
      id: "V2A-157",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC12", "DOC18"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "So với ngưỡng xác định cấp độ theo số lượng người dùng trong Nghị định 85/2016/NĐ-CP trước đây, Điều 12 và Điều 13 Nghị định số 331/2026/NĐ-CP đã thiết lập bộ ngưỡng định lượng mới nào để phân ranh giới giữa Cấp độ 2 và Cấp độ 3 đối với hệ thống cung cấp dịch vụ trực tuyến khác có xử lý dữ liệu cá nhân?",
      options: [
        "Cấp độ 2 xử lý thông tin riêng, thông tin cá nhân của dưới 100.000 chủ thể dữ liệu cá nhân cơ bản hoặc dưới 10.000 chủ thể dữ liệu cá nhân nhạy cảm; Cấp độ 3 từ 100.000 chủ thể dữ liệu cá nhân cơ bản trở lên hoặc từ 10.000 chủ thể dữ liệu cá nhân nhạy cảm trở lên.",
        "Cấp độ 2 xử lý thông tin cá nhân của dưới 10.000 người sử dụng không phân biệt dữ liệu cơ bản hay nhạy cảm; Cấp độ 3 xử lý từ 10.000 người sử dụng trở lên tương tự hoàn toàn quy định cũ tại Nghị định số 85/2016/NĐ-CP.",
        "Cấp độ 2 xử lý dữ liệu của dưới 50.000 chủ thể dữ liệu cá nhân cơ bản hoặc dưới 5.000 chủ thể dữ liệu cá nhân nhạy cảm; Cấp độ 3 từ 50.000 chủ thể dữ liệu cá nhân cơ bản trở lên hoặc từ 5.000 chủ thể dữ liệu cá nhân nhạy cảm trở lên.",
        "Cấp độ 2 chỉ áp dụng cho hệ thống xử lý dưới 100.000 chủ thể dữ liệu cá nhân nhạy cảm; còn hệ thống xử lý dữ liệu cá nhân cơ bản dù trên 1.000.000 chủ thể vẫn chỉ xếp ở Cấp độ 2 nếu không phục vụ giải quyết thủ tục hành chính."
      ],
      answer: 0,
      citation: "Điểm b Khoản 2 Điều 12 và Điểm c Khoản 2 Điều 13 Nghị định số 331/2026/NĐ-CP",
      explanation: "Một trong những điểm mới quan trọng nhất của Nghị định 331/2026/NĐ-CP so với Nghị định 85/2016/NĐ-CP (vốn dùng ngưỡng 10.000 người dùng chung) là tách đôi theo loại dữ liệu cá nhân: Cấp độ 2 = dưới 100.000 chủ thể dữ liệu cá nhân cơ bản hoặc dưới 10.000 chủ thể dữ liệu cá nhân nhạy cảm; Cấp độ 3 = từ 100.000 chủ thể dữ liệu cá nhân cơ bản trở lên hoặc từ 10.000 chủ thể dữ liệu cá nhân nhạy cảm trở lên (cùng các hệ thống giải quyết TTHC và dịch vụ trực tuyến ngành nghề đầu tư kinh doanh có điều kiện).",
      distractorMap: {
        1: "Sai vì mô tả ngưỡng cũ 10.000 người dùng không phân tách của NĐ 85/2016/NĐ-CP đã được thay đổi bằng cặp ngưỡng 100.000 (cơ bản) / 10.000 (nhạy cảm).",
        2: "Sai mốc số lượng: cặp ngưỡng pháp lý chính xác tại Điều 12 và Điều 13 là 100.000 chủ thể cơ bản và 10.000 chủ thể nhạy cảm (không phải 50.000 / 5.000).",
        3: "Sai vì đảo lẫn hai ngưỡng: với dữ liệu cá nhân nhạy cảm chỉ cần từ 10.000 chủ thể trở lên là Cấp độ 3, còn dữ liệu cá nhân cơ bản từ 100.000 chủ thể trở lên đã là Cấp độ 3."
      },
      memoryTip: "Ngưỡng vàng mới NĐ 331/2026 (Cấp 2 ↔ Cấp 3): Dữ liệu cá nhân CƠ BẢN = 100.000 chủ thể; Dữ liệu cá nhân NHẠY CẢM = 10.000 chủ thể!"
    },
    {
      id: "V2A-158",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Tại tỉnh X đang vận hành ba hệ thống thông tin điều khiển công nghiệp trực tiếp phục vụ vận hành bình thường của ba công trình xây dựng theo phân cấp pháp luật về xây dựng: Hệ thống (X) tại công trình cấp III; Hệ thống (Y) tại công trình cấp I; Hệ thống (Z) tại công trình cấp đặc biệt. Căn cứ Điều 13, Điều 14 và Điều 15 Nghị định số 331/2026/NĐ-CP, cấp độ an ninh mạng tương ứng của ba hệ thống (X), (Y) và (Z) lần lượt là:",
      options: [
        "Hệ thống (X) Cấp độ 2; Hệ thống (Y) Cấp độ 3; Hệ thống (Z) Cấp độ 4.",
        "Hệ thống (X) Cấp độ 3; Hệ thống (Y) Cấp độ 4; Hệ thống (Z) Cấp độ 5.",
        "Hệ thống (X) Cấp độ 3; Hệ thống (Y) Cấp độ 3; Hệ thống (Z) Cấp độ 4.",
        "Hệ thống (X) Cấp độ 4; Hệ thống (Y) Cấp độ 4; Hệ thống (Z) Cấp độ 5."
      ],
      answer: 1,
      citation: "Khoản 4 Điều 13; Khoản 3 Điều 14 và Khoản 4 Điều 15 Nghị định số 331/2026/NĐ-CP",
      explanation: "Đối chiếu tiêu chí hệ thống thông tin điều khiển công nghiệp trong NĐ 331/2026/NĐ-CP: Khoản 4 Điều 13 xếp công trình xây dựng cấp II, cấp III hoặc cấp IV vào Cấp độ 3 → (X) = Cấp độ 3; Khoản 3 Điều 14 xếp công trình xây dựng cấp I vào Cấp độ 4 → (Y) = Cấp độ 4; Khoản 4 Điều 15 xếp công trình xây dựng cấp đặc biệt hoặc công trình quan trọng liên quan ANQG vào Cấp độ 5 → (Z) = Cấp độ 5.",
      distractorMap: {
        0: "Sai vì hạ thấp cả ba bậc: hệ thống điều khiển công nghiệp phục vụ công trình xây dựng từ cấp IV trở lên đã khởi điểm ở Cấp độ 3.",
        2: "Sai vì công trình xây dựng cấp I phải xếp Cấp độ 4 và công trình cấp đặc biệt phải xếp Cấp độ 5.",
        3: "Sai vì công trình xây dựng cấp II, cấp III và cấp IV thuộc Cấp độ 3 chứ chưa thuộc Cấp độ 4."
      },
      memoryTip: "Điều khiển công nghiệp theo cấp công trình (Đ13–15 NĐ 331): Cấp II/III/IV = Cấp độ 3; Cấp I = Cấp độ 4; Cấp đặc biệt = Cấp độ 5!"
    },
    {
      id: "V2A-159",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điều 14, Điều 15 và Điều 16 Nghị định số 331/2026/NĐ-CP, nhận định nào sau đây xác định CHÍNH XÁC mối quan hệ giữa Cấp độ 4, Cấp độ 5 và Hệ thống thông tin quan trọng về an ninh quốc gia?",
      options: [
        "Mọi hệ thống thông tin Cấp độ 4 phục vụ trên phạm vi toàn quốc vận hành 24/7 đều mặc nhiên là hệ thống thông tin quan trọng về an ninh quốc gia mà không cần đối chiếu thêm tiêu chí phân loại tại Điều 16.",
        "Hệ thống thông tin Cấp độ 5 chỉ trở thành hệ thống thông tin quan trọng về an ninh quốc gia nếu thuộc lĩnh vực quân sự, ngoại giao hoặc cơ yếu; các hệ thống thông tin dân sự Cấp độ 5 không thuộc danh mục này.",
        "Hệ thống Cấp độ 5 mặc nhiên là hệ thống quan trọng về an ninh quốc gia; hạ tầng toàn quốc vận hành 24/7 không chấp nhận ngừng không kế hoạch thuộc Cấp độ 4; hạ tầng kết nối liên thông Việt Nam với quốc tế thuộc Cấp độ 5.",
        "Hệ thống thông tin phục vụ lưu trữ dữ liệu tập trung đối với dữ liệu đặc biệt quan trọng quốc gia thuộc Cấp độ 4, còn hệ thống xử lý thông tin bí mật nhà nước khi bị phá hoại gây tổn hại nghiêm trọng tới an ninh quốc gia thuộc Cấp độ 5."
      ],
      answer: 2,
      citation: "Khoản 2 Điều 14; Khoản 2, Khoản 3 Điều 15 và Khoản 4 Điều 16 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 4 Điều 16 Nghị định 331/2026/NĐ-CP quy định ngắn gọn và dứt khoát: 'Hệ thống thông tin cấp độ 5 là hệ thống thông tin quan trọng về an ninh quốc gia.' Khoản 2 Điều 14 quy định hệ thống quốc gia phục vụ Chính phủ điện tử hoặc hạ tầng toàn quốc vận hành 24/7 không chấp nhận ngừng không kế hoạch thuộc Cấp độ 4; Khoản 2 và Khoản 3 Điều 15 quy định hệ thống lưu trữ tập trung dữ liệu đặc biệt quan trọng quốc gia và hạ tầng kết nối liên thông Việt Nam với quốc tế thuộc Cấp độ 5.",
      distractorMap: {
        0: "Sai vì chỉ Cấp độ 5 mới mặc nhiên là HTTT QTVANQG (Khoản 4 Điều 16); hệ thống Cấp độ 3, 4 chỉ thuộc Danh mục QTVANQG nếu đáp ứng thêm tiêu chí Khoản 1–3 Điều 16.",
        1: "Sai vì Khoản 4 Điều 16 khẳng định mọi hệ thống thông tin Cấp độ 5 đều là HTTT QTVANQG, không phân biệt dân sự hay quân sự.",
        3: "Sai vì đảo ngược tiêu chí giữa Điều 14 và Điều 15: lưu trữ tập trung DL đặc biệt quan trọng là Cấp độ 5, còn phá hoại gây tổn hại nghiêm trọng ANQG (chưa tới đặc biệt nghiêm trọng) là Cấp độ 4."
      },
      memoryTip: "Đ14–16 NĐ 331: Toàn quốc 24/7 = Cấp 4; Lưu trữ tập trung DL đặc biệt quan trọng / Liên thông quốc tế = Cấp 5; Cấp độ 5 = mặc định HTTT QTVANQG!"
    },
    {
      id: "V2A-160",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Tại Sở KH&CN tỉnh X (được Ủy ban nhân dân tỉnh giao làm chủ quản một hệ thống thông tin Cấp độ 3), đơn vị chuyên trách về an ninh mạng đồng thời là đơn vị trực tiếp được giao quản lý, vận hành chính hệ thống thông tin Cấp độ 3 đó. Theo Khoản 2 và Khoản 4 Điều 18 Nghị định số 331/2026/NĐ-CP, việc tổ chức thẩm định và phê duyệt Hồ sơ đề xuất cấp độ phải thực hiện như thế nào để bảo đảm tính khách quan, đúng thẩm quyền?",
      options: [
        "Đơn vị chuyên trách về an ninh mạng vẫn trực tiếp vừa lập hồ sơ, vừa thẩm định và tự ký phê duyệt hồ sơ đề xuất cấp độ Cấp độ 3 rồi báo cáo lại Sở KH&CN tỉnh X theo định kỳ.",
        "Hồ sơ đề xuất cấp độ Cấp độ 3 bắt buộc phải chuyển thẳng lên Bộ Công an chủ trì thẩm định và trình Thủ tướng Chính phủ phê duyệt do phát sinh xung đột chức năng quản trị – vận hành tại địa phương.",
        "Đơn vị vận hành tự thuê một doanh nghiệp công nghệ thông tin bên ngoài đứng tên ký văn bản thẩm định và quyết định phê duyệt cấp độ hệ thống thông tin thay cho cơ quan chủ quản tại địa phương.",
        "Trình chủ quản giao một đơn vị trực thuộc đủ năng lực chủ trì thẩm định hoặc lập Hội đồng thẩm định độc lập; sau đó chủ quản hệ thống thông tin phê duyệt hồ sơ đề xuất cấp độ Cấp độ 3."
      ],
      answer: 3,
      citation: "Khoản 2 và Khoản 4 Điều 18 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 2 Điều 18 quy định với HTTT Cấp độ 3: đơn vị chuyên trách về ANM thẩm định và chủ quản HTTT phê duyệt. Trường hợp đơn vị chuyên trách ANM đồng thời được giao quản lý, vận hành HTTT, Khoản 4 Điều 18 buộc áp dụng 01 trong 02 phương án tránh 'vừa đá bóng vừa thổi còi': (a) trình chủ quản giao một đơn vị trực thuộc có đủ năng lực chủ trì thẩm định; hoặc (b) trình chủ quản thành lập Hội đồng thẩm định độc lập thực hiện thẩm định.",
      distractorMap: {
        0: "Sai vì vi phạm nguyên tắc kiểm soát độc lập tại Khoản 4 Điều 18 và sai thẩm quyền phê duyệt Cấp độ 3 (thuộc chủ quản HTTT, không phải đơn vị chuyên trách).",
        1: "Sai thẩm quyền: Bộ Công an chỉ thẩm định Cấp độ 4, 5 và Thủ tướng chỉ phê duyệt Danh mục Cấp độ 5; xung đột chức năng Cấp độ 3 xử lý nội bộ theo Khoản 4 Điều 18.",
        2: "Sai vì doanh nghiệp bên ngoài không có thẩm quyền thay mặt cơ quan nhà nước ký quyết định phê duyệt cấp độ hệ thống thông tin."
      },
      memoryTip: "Đ18.4 NĐ 331 (chống vừa đá bóng vừa thổi còi): Đơn vị chuyên trách ANM = Đơn vị vận hành → Trình Chủ quản (1) giao đơn vị trực thuộc đủ năng lực thẩm định HOẶC (2) lập Hội đồng thẩm định độc lập!"
    },
    {
      id: "V2A-161",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về xác định cấp độ đối với dự án đầu tư mới, hệ thống thuê dịch vụ, hệ thống Cấp độ 3–4 thuộc Danh mục quan trọng về an ninh quốc gia và thành phần Hồ sơ đề xuất cấp độ tại Điều 19, Điều 20 và Điều 21 Nghị định số 331/2026/NĐ-CP:\n(I) Đối với hệ thống thông tin Cấp độ 3 hoặc Cấp độ 4 nhưng được xác định thuộc Danh mục hệ thống thông tin quan trọng về an ninh quốc gia thì phải thực hiện trình tự, thủ tục xác định cấp độ như đối với hệ thống thông tin đề xuất Cấp độ 5.\n(II) Trong trường hợp thuê dịch vụ công nghệ thông tin, đơn vị chủ trì thuê dịch vụ xây dựng thuyết minh đề xuất cấp độ lồng ghép vào kế hoạch, dự án thuê dịch vụ; đơn vị cung cấp dịch vụ có trách nhiệm phối hợp cập nhật hồ sơ theo hiện trạng hạ tầng đã cài đặt.\n(III) Hồ sơ đề xuất cấp độ đối với hệ thống đề xuất Cấp độ 4 hoặc Cấp độ 5 bắt buộc phải có thêm thành phần thứ năm là Ý kiến về mặt chuyên môn của đơn vị chuyên trách về an ninh mạng của chủ quản hệ thống thông tin.\n(IV) Đối với hệ thống thông tin đang vận hành, tài liệu thiết kế trong Hồ sơ đề xuất cấp độ chỉ cần là thiết kế sơ bộ ý tưởng mà không cần thiết kế thi công đã được cấp có thẩm quyền phê duyệt hoặc tài liệu tương đương.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III).",
        "Chỉ (I) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 0,
      citation: "Khoản 2 Điều 19; Khoản 4 Điều 20 và Điều 21 Nghị định số 331/2026/NĐ-CP",
      explanation: "(I) đúng theo Khoản 4 Điều 20; (II) đúng theo Khoản 2 Điều 19; (III) đúng theo Khoản 5 Điều 21. (IV) sai vì điểm a và điểm b Khoản 2 Điều 21 phân biệt rõ: thiết kế sơ bộ dùng cho dự án đầu tư xây dựng mới/nâng cấp, còn đối với hệ thống đang vận hành phải là THIẾT KẾ THI CÔNG đã được cấp có thẩm quyền phê duyệt hoặc tài liệu có giá trị tương đương.",
      distractorMap: {
        1: "Sai vì bỏ sót nghĩa vụ lồng ghép và phối hợp cập nhật hiện trạng hạ tầng của trường hợp thuê dịch vụ CNTT tại Khoản 2 Điều 19 nêu ở (II).",
        2: "Sai vì bỏ sót nguyên tắc nâng trình tự lên như Cấp độ 5 đối với HTTT Cấp độ 3–4 thuộc Danh mục QTVANQG tại (I) và chọn nhầm (IV).",
        3: "Sai vì nhận định (IV) nhầm lẫn giữa yêu cầu thiết kế sơ bộ (dự án mới) với thiết kế thi công (hệ thống đang vận hành)."
      },
      memoryTip: "Đ20–21 NĐ 331: Cấp 3–4 thuộc QTVANQG → thủ tục như Cấp 5; Cấp 4–5 bắt buộc thêm thành phần 5 (Ý kiến chuyên môn đơn vị chuyên trách ANM); Đang vận hành = Thiết kế thi công!"
    },
    {
      id: "V2A-162",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Khoản 2, Khoản 3 Điều 23 và Khoản 2 Điều 24 Nghị định số 331/2026/NĐ-CP, bộ bốn mốc thời hạn tối đa (tính theo ngày làm việc) tương ứng với: (1) phản hồi hồ sơ chưa hợp lệ; (2) thẩm định Cấp độ 3; (3) thẩm định Cấp độ 4 hoặc 5; và (4) xử lý phê duyệt cấp độ lần lượt là:",
      options: [
        "03 ngày làm việc – 10 ngày làm việc – 20 ngày làm việc – 05 ngày làm việc.",
        "05 ngày làm việc – 20 ngày làm việc – 30 ngày làm việc – 10 ngày làm việc.",
        "05 ngày làm việc – 15 ngày làm việc – 25 ngày làm việc – 07 ngày làm việc.",
        "07 ngày làm việc – 15 ngày làm việc – 30 ngày làm việc – 05 ngày làm việc."
      ],
      answer: 2,
      citation: "Khoản 2, Khoản 3 Điều 23 và Khoản 2 Điều 24 Nghị định số 331/2026/NĐ-CP",
      explanation: "Điều 23 và Điều 24 Nghị định 331/2026/NĐ-CP quy định chính xác 04 mốc ngày làm việc: (1) Phản hồi, hướng dẫn bổ sung hồ sơ chưa hợp lệ: tối đa 05 ngày làm việc; (2) Thẩm định hồ sơ đề xuất Cấp độ 3: tối đa 15 ngày làm việc; (3) Thẩm định hồ sơ đề xuất Cấp độ 4 hoặc Cấp độ 5: tối đa 25 ngày làm việc; (4) Xử lý hồ sơ phê duyệt cấp độ: tối đa 07 ngày làm việc kể từ ngày nhận đủ hồ sơ hợp lệ.",
      distractorMap: {
        0: "Sai cả bốn mốc (03 ngày là kiểm tra hợp lệ thẩm định ANM của NĐ 333, không phải phản hồi HSĐXCĐ của NĐ 331).",
        1: "Sai ba mốc sau vì lấy số liệu cũ của NĐ 85/2016 (20 ngày/30 ngày/10 ngày) đã được rút ngắn tại NĐ 331/2026.",
        3: "Sai mốc phản hồi hồ sơ chưa hợp lệ (đúng là 05 ngày), thẩm định Cấp độ 4–5 (đúng là 25 ngày) và phê duyệt (đúng là 07 ngày)."
      },
      memoryTip: "Bộ 4 số vàng NĐ 331/2026 (ngày làm việc): Phản hồi = 5 | Thẩm định Cấp 3 = 15 | Thẩm định Cấp 4–5 = 25 | Phê duyệt = 7!"
    },
    {
      id: "V2A-163",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC10"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 22, Điều 25 và Điều 37 Nghị định số 331/2026/NĐ-CP về thuyết minh Hồ sơ đề xuất cấp độ, xác định lại cấp độ và thời điểm phê duyệt Hồ sơ đề xuất cấp độ, khẳng định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Thuyết minh Hồ sơ đề xuất cấp độ bao gồm 03 thành phần chính: thuyết minh tổng quan về hệ thống thông tin, thuyết minh về việc đề xuất cấp độ và thuyết minh phương án bảo đảm an ninh mạng.",
        "Đối với hệ thống thông tin đã được phê duyệt cấp độ nhưng cần xác định lại cấp độ cho phù hợp thực tế thì chỉ cần đơn vị vận hành tự ra văn bản điều chỉnh mà không phải thực hiện lại trình tự, thủ tục xác định cấp độ lần đầu.",
        "Đối với hệ thống thông tin đề xuất Cấp độ 4 hoặc Cấp độ 5, thuyết minh đề xuất cấp độ phải bao gồm báo cáo đánh giá rủi ro an ninh mạng chi tiết hơn, làm rõ cả các hệ thống khác có liên quan hoặc kết nối đến.",
        "Khi xây dựng mới hoặc mở rộng, nâng cấp hệ thống thông tin, Hồ sơ đề xuất cấp độ được khuyến khích phê duyệt trước khi cấp có thẩm quyền phê duyệt Báo cáo kinh tế – kỹ thuật, Thiết kế cơ sở, Kế hoạch thuê dịch vụ CNTT hoặc Đề cương và dự toán chi tiết."
      ],
      answer: 1,
      citation: "Khoản 2, Khoản 5 Điều 22; Điều 25 và Điều 37 Nghị định số 331/2026/NĐ-CP",
      explanation: "Điều 25 Nghị định 331/2026/NĐ-CP quy định dứt khoát: 'Đối với hệ thống thông tin đã được phê duyệt cấp độ, trong trường hợp phải xác định lại cấp độ cho phù hợp với tình hình thực tế thì thực hiện theo trình tự, thủ tục xác định lần đầu.' Do đó nhận định đơn vị vận hành tự ra văn bản điều chỉnh là sai.",
      distractorMap: {
        0: "Sai vì Khoản 2 Điều 22 quy định chính xác 03 thành phần của Thuyết minh Hồ sơ đề xuất cấp độ như đã nêu.",
        2: "Sai vì Khoản 5 Điều 22 yêu cầu chính xác đối với Cấp độ 4, 5 phải có báo cáo đánh giá rủi ro chi tiết hơn kèm 04 nội dung bổ sung.",
        3: "Sai vì Điều 37 quy định đúng khuyến khích phê duyệt HSĐXCĐ trước khi phê duyệt Báo cáo KT-KT, Thiết kế cơ sở, Kế hoạch thuê DV CNTT hoặc Đề cương và dự toán chi tiết."
      },
      memoryTip: "Đ25 & Đ37 NĐ 331: Xác định LẠI cấp độ = làm ĐỦ trình tự như lần đầu; Khuyến khích duyệt HSĐXCĐ TRƯỚC khi duyệt Báo cáo KT-KT / Thiết kế cơ sở!"
    },
    {
      id: "V2A-164",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC18", "DOC21"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về kiểm tra, đánh giá an ninh mạng đối với hệ thống thông tin không thuộc Danh mục hệ thống thông tin quan trọng về an ninh quốc gia tại Điều 26 và Điều 27 Nghị định số 331/2026/NĐ-CP:\n(I) Khi có văn bản đề nghị tạm ngừng tiến hành kiểm tra để giữ nguyên hiện trạng phục vụ điều tra, xử lý vi phạm, chủ quản hệ thống thông tin phải thiết lập phương án dự phòng bảo đảm tính liên tục của hệ thống trước khi cách ly hiện trạng, trừ trường hợp khẩn cấp ngăn chặn ngay hành vi xâm phạm an ninh quốc gia.\n(II) Hoạt động kiểm tra, đánh giá an ninh mạng theo Điều 27 bao gồm 03 nhóm nội dung: đánh giá tuân thủ quy định pháp luật; đánh giá hiệu quả các biện pháp theo phương án đã duyệt; và phát hiện mã độc, lỗ hổng, điểm yếu, thử nghiệm xâm nhập (gồm cả đánh giá an toàn mã nguồn phần mềm nội bộ).\n(III) Việc kiểm tra, đánh giá phát hiện mã độc, lỗ hổng, điểm yếu và thử nghiệm xâm nhập được triển khai theo 03 hình thức: hộp đen (Black box), hộp xám (Gray box) và hộp trắng (White box).\n(IV) Lực lượng chuyên trách thuộc Bộ Công an có toàn quyền tự tiến hành kiểm tra an ninh mạng đối với hệ thống thông tin quân sự và hệ thống cơ yếu mà không cần sự chủ trì hoặc thống nhất bằng văn bản của Bộ Quốc phòng hay Ban Cơ yếu Chính phủ.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (II) và (IV).",
        "Chỉ (I), (III) và (IV).",
        "Chỉ (I), (II) và (III)."
      ],
      answer: 3,
      citation: "Khoản 2, Khoản 3, Khoản 4 Điều 26 và Điều 27 Nghị định số 331/2026/NĐ-CP",
      explanation: "(I) đúng theo Khoản 2 Điều 26; (II) đúng theo Khoản 1, 2, 3 Điều 27; (III) đúng theo Khoản 4 Điều 27 (3 hình thức Black box, Gray box, White box). (IV) sai vì Khoản 3 và Khoản 4 Điều 26 quy định việc kiểm tra hệ thống quân sự do Bộ Quốc phòng chủ trì hoặc có thống nhất bằng văn bản của Bộ Quốc phòng; kiểm tra hệ thống cơ yếu thuộc Ban Cơ yếu CP do Ban Cơ yếu CP chủ trì hoặc có thống nhất bằng văn bản của Ban Cơ yếu Chính phủ.",
      distractorMap: {
        0: "Sai vì bỏ sót 03 hình thức kiểm tra hộp đen, hộp xám, hộp trắng được chuẩn hóa tại Khoản 4 Điều 27 nêu ở (III).",
        1: "Sai vì bỏ sót (I), (III) và chọn nhầm nhận định vi phạm phân định thẩm quyền quân sự – cơ yếu ở (IV).",
        2: "Sai vì bỏ sót 03 nhóm nội dung kiểm tra tại Điều 27 ở (II) và chọn nhầm nhận định sai thẩm quyền ở (IV)."
      },
      memoryTip: "Đ26–27 NĐ 331: Cách ly giữ hiện trạng → phải có dự phòng liên tục (trừ khẩn cấp ANQG); 3 hình thức pentest = Black box / Gray box / White box!"
    },
    {
      id: "V2A-165",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC21"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Khoản 2, Khoản 3 và Khoản 4 Điều 30 Nghị định số 331/2026/NĐ-CP, nhận định nào sau đây mô tả CHÍNH XÁC phạm vi cấu thành của 'Yêu cầu cơ bản về bảo đảm an ninh mạng đối với từng cấp độ hệ thống thông tin'?",
      options: [
        "Gồm yêu cầu cơ bản về quản lý (07 nhóm) và yêu cầu cơ bản về kỹ thuật (04 nhóm: mạng, máy chủ, ứng dụng, dữ liệu), và không bao gồm các yêu cầu bảo đảm an ninh vật lý.",
        "Gồm yêu cầu cơ bản về quản lý, yêu cầu cơ bản về kỹ thuật và bắt buộc bao gồm cả các yêu cầu bảo đảm an ninh vật lý, phòng cháy chữa cháy và kiến trúc vỏ trạm trung tâm dữ liệu.",
        "Chỉ bao gồm 04 nhóm yêu cầu cơ bản về kỹ thuật (an toàn mạng, máy chủ, ứng dụng, dữ liệu), còn các yêu cầu về quản lý nhân lực, quản lý rủi ro và thanh lý hệ thống không thuộc yêu cầu cơ bản theo cấp độ.",
        "Gồm yêu cầu cơ bản về an ninh vật lý và an toàn mạng, còn bảo đảm an toàn dữ liệu và an toàn ứng dụng chỉ được xem là yêu cầu tùy chọn bổ sung cho hệ thống Cấp độ 5."
      ],
      answer: 0,
      citation: "Khoản 2, Khoản 3 và Khoản 4 Điều 30 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 2 Điều 30 Nghị định 331/2026/NĐ-CP quy định rất rõ chi tiết dễ bẫy: 'Yêu cầu cơ bản về bảo đảm an ninh mạng đối với từng cấp độ hệ thống thông tin theo quy định tại Nghị định này là các yêu cầu tối thiểu để bảo đảm an ninh mạng, bao gồm yêu cầu cơ bản về quản lý, yêu cầu cơ bản về kỹ thuật và KHÔNG BAO GỒM các yêu cầu bảo đảm an ninh vật lý.' Trong đó Khoản 3 gồm 07 yêu cầu quản lý và Khoản 4 gồm 04 yêu cầu kỹ thuật (mạng, máy chủ, ứng dụng, dữ liệu).",
      distractorMap: {
        1: "Sai trực tiếp tiểu tiết tại Khoản 2 Điều 30: yêu cầu cơ bản theo cấp độ tại NĐ 331/2026 KHÔNG bao gồm các yêu cầu bảo đảm an ninh vật lý.",
        2: "Sai vì bỏ mất toàn bộ 07 yêu cầu cơ bản về quản lý (chính sách, tổ chức, nhân lực, thiết kế, vận hành, quản lý rủi ro, kết thúc/thanh lý) tại Khoản 3 Điều 30.",
        3: "Sai vì đảo ngược nội hàm: an ninh vật lý không thuộc yêu cầu cơ bản, còn an toàn ứng dụng và an toàn dữ liệu nằm ngay trong 04 yêu cầu cơ bản về kỹ thuật."
      },
      memoryTip: "Bẫy tiểu tiết Đ30.2 NĐ 331: Yêu cầu cơ bản theo cấp độ = Quản lý (7 nhóm) + Kỹ thuật (4 nhóm: Mạng–Máy chủ–Ứng dụng–Dữ liệu) + KHÔNG GỒM an ninh vật lý!"
    },
    {
      id: "V2A-166",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC15", "DOC17"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Cơ quan A triển khai hai hệ thống thông tin trên hạ tầng thuê dịch vụ Điện toán đám mây: Hệ thống 1 (Cấp độ 3) và Hệ thống 2 (Cấp độ 5 thuộc Danh mục quan trọng về an ninh quốc gia). Căn cứ Khoản 7, Khoản 8 và Khoản 9 Điều 30 Nghị định số 331/2026/NĐ-CP, yêu cầu về thời điểm ban hành Quy chế bảo đảm an ninh mạng và mức độ phân tách thiết kế trên nền tảng đám mây nào sau đây là ĐÚNG?",
      options: [
        "Quy chế bảo đảm an ninh mạng ban hành trong vòng 30 ngày sau khi Hồ sơ đề xuất cấp độ được phê duyệt; cả Hệ thống 1 và Hệ thống 2 chỉ cần tách riêng độc lập về lô-gic trên cùng hệ thống máy chủ và phân vùng lưu trữ vật lý chung.",
        "Quy chế bảo đảm an ninh mạng ban hành trước khi Hồ sơ đề xuất cấp độ được phê duyệt; cả Hệ thống 1 và Hệ thống 2 đều bắt buộc phân tách độc lập về vật lý toàn bộ thiết bị mạng chính, lưu trữ và cấm tuyệt đối mọi giải pháp giám sát dùng chung ở lớp biên.",
        "Quy chế bảo đảm an ninh mạng ban hành trước khi duyệt Hồ sơ đề xuất cấp độ; Hệ thống 1 (Cấp 3) tách riêng độc lập về lô-gic; Hệ thống 2 (Cấp 5) tách độc lập về vật lý (hệ thống, lưu trữ, thiết bị mạng chính; vùng mạng tách lô-gic; được dùng chung giải pháp giám sát lớp biên).",
        "Quy chế bảo đảm an ninh mạng chỉ bắt buộc đối với Hệ thống 2 (Cấp độ 5); đối với Hệ thống 1 (Cấp độ 3) triển khai trên đám mây thì nhà cung cấp dịch vụ đám mây tự chịu trách nhiệm toàn bộ về cấu trúc phân vùng mạng và không cần lập Quy chế."
      ],
      answer: 2,
      citation: "Khoản 7, Khoản 8 và Khoản 9 Điều 30 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 7 Điều 30 quy định Quy chế bảo đảm ANM phải được cấp có thẩm quyền phê duyệt, ban hành TRƯỚC KHI Hồ sơ đề xuất cấp độ được phê duyệt. Khoản 8 (Cấp độ 3, 4 thuê TTDL/Cloud): tách riêng độc lập về LÔ-GIC (với hệ thống khác, giữa các vùng mạng, phân vùng lưu trữ). Khoản 9 (Cấp độ 5 / HTTT QTVANQG thuê TTDL/Cloud): tách riêng độc lập về VẬT LÝ (với hệ thống khác, phân vùng lưu trữ, thiết bị mạng chính), các vùng mạng trong hệ thống tách lô-gic, và được phép triển khai giải pháp ANM dùng chung ở lớp biên nếu chỉ giám sát/phát hiện/cảnh báo/bảo vệ biên không tạo khả năng truy cập, can thiệp dữ liệu nội bộ.",
      distractorMap: {
        0: "Sai cả thời điểm ban hành Quy chế (phải TRƯỚC khi duyệt HSĐXCĐ) lẫn mức phân tách của Cấp độ 5 (phải tách độc lập VẬT LÝ, không chỉ lô-gic).",
        1: "Sai vì Cấp độ 3 chỉ yêu cầu phân tách lô-gic (không bắt buộc vật lý) và điểm đ Khoản 9 cho phép giải pháp ANM dùng chung chỉ giám sát/cảnh báo/bảo vệ ở lớp biên.",
        3: "Sai vì Khoản 7 Điều 30 áp dụng yêu cầu ban hành Quy chế bảo đảm ANM cho các hệ thống theo cấp độ tương ứng chứ không miễn trừ Cấp độ 3."
      },
      memoryTip: "Đ30.7–9 NĐ 331: Quy chế ANM duyệt TRƯỚC HSĐXCĐ; Thuê Cloud/DC: Cấp 3–4 = tách LÔ-GIC; Cấp 5/QTVANQG = tách VẬT LÝ (hệ thống, lưu trữ, thiết bị mạng chính) + được dùng chung giám sát lớp biên!"
    },
    {
      id: "V2A-167",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC21"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các quy định về hình thức tự đánh giá nội bộ và đánh giá bởi tổ chức chuyên môn độc lập tại Điểm c Khoản 2 Điều 31 Nghị định số 331/2026/NĐ-CP:\n(I) Chủ quản hệ thống thông tin có thể thực hiện kiểm tra, đánh giá an ninh mạng và quản lý rủi ro theo hình thức tự đánh giá nội bộ, với điều kiện phải do bộ phận hoặc đơn vị độc lập với đơn vị trực tiếp vận hành hệ thống thực hiện và tuân thủ biểu mẫu, tiêu chí, phương pháp do cơ quan có thẩm quyền ban hành.\n(II) Việc kiểm tra, đánh giá bởi tổ chức chuyên môn được cấp phép, tổ chức sự nghiệp nhà nước phù hợp hoặc tổ chức chuyên môn được chỉ định được thực hiện đối với hệ thống Cấp độ 5 hoặc hệ thống thông tin quan trọng về an ninh quốc gia.\n(III) Khi hệ thống thông tin có thay đổi lớn về chức năng, phạm vi, kiến trúc, công nghệ hoặc xảy ra sự cố an ninh mạng nghiêm trọng hoặc có dấu hiệu tự đánh giá nội bộ không trung thực thì thuộc trường hợp kiểm tra, đánh giá bởi tổ chức chuyên môn.\n(IV) Trong mọi trường hợp kể cả khi chỉ tự đánh giá nội bộ, chủ quản hệ thống thông tin được miễn trách nhiệm pháp lý về tính trung thực, đầy đủ và chính xác của kết quả đánh giá.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 1,
      citation: "Điểm c Khoản 2 Điều 31 Nghị định số 331/2026/NĐ-CP",
      explanation: "(I), (II) và (III) hoàn toàn chính xác theo Điểm c Khoản 2 Điều 31 Nghị định 331/2026/NĐ-CP. (IV) sai vì Điểm c Khoản 2 Điều 31 khẳng định rõ chủ quản hệ thống thông tin 'chịu trách nhiệm trước pháp luật về tính trung thực, đầy đủ và chính xác của kết quả đánh giá'.",
      distractorMap: {
        0: "Sai vì bỏ sót các trường hợp phát sinh đánh giá bởi tổ chức chuyên môn khi có thay đổi lớn, sự cố nghiêm trọng hoặc tự đánh giá thiếu trung thực nêu tại (III).",
        2: "Sai vì bỏ sót điều kiện độc lập với đơn vị vận hành khi tự đánh giá nội bộ tại (I) và chọn nhầm nhận định sai miễn trừ trách nhiệm tại (IV).",
        3: "Sai vì (IV) trái trực tiếp quy định chủ quản HTTT chịu trách nhiệm trước pháp luật về tính trung thực, đầy đủ, chính xác của kết quả đánh giá."
      },
      memoryTip: "Đ31.2.c NĐ 331: Tự đánh giá nội bộ → PHẢI độc lập với đơn vị vận hành + Chủ quản chịu trách nhiệm pháp lý; Đánh giá ngoài → Cấp 5/QTVANQG, sự cố nghiêm trọng, thay đổi lớn, tự đánh giá thiếu trung thực!"
    },
    {
      id: "V2A-168",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tieu-tiet",
      question: "Theo Điểm d Khoản 2 Điều 31 Nghị định số 331/2026/NĐ-CP, khi xảy ra sự cố an ninh mạng tại hệ thống thông tin dân sự, chủ quản hệ thống thông tin phải báo cáo cho cơ quan chuyên trách của Bộ Công an theo ba mốc thời hạn phân cấp nào sau đây?",
      options: [
        "Báo cáo đầy đủ nguyên nhân, phạm vi ảnh hưởng và biện pháp khắc phục trong 05 ngày làm việc; thông báo ban đầu sự cố nghiêm trọng trong 48 giờ; sự cố có dấu hiệu xâm phạm an ninh quốc gia báo cáo trong vòng 24 giờ.",
        "Báo cáo đầy đủ nguyên nhân, phạm vi ảnh hưởng và biện pháp khắc phục trong 48 giờ; thông báo ban đầu sự cố an ninh mạng nghiêm trọng trong 12 giờ; sự cố có dấu hiệu xâm phạm an ninh quốc gia báo cáo trong vòng 06 giờ.",
        "Chỉ cần gửi một báo cáo tổng hợp duy nhất vào kỳ báo cáo định kỳ hằng năm trước ngày 25 tháng 12 đối với toàn bộ sự cố đã tự khắc phục xong, trừ khi cơ quan Công an có văn bản yêu cầu báo cáo đột xuất riêng.",
        "Báo cáo nguyên nhân, ảnh hưởng, khắc phục trong 72 giờ; thông báo ban đầu sự cố nghiêm trọng trong 24 giờ; sự cố dấu hiệu xâm phạm an ninh quốc gia, trật tự an toàn xã hội hoặc gián đoạn nghiêm trọng báo cáo ngay khi phát hiện."
      ],
      answer: 3,
      citation: "Điểm d Khoản 2 Điều 31 Nghị định số 331/2026/NĐ-CP",
      explanation: "Điểm d Khoản 2 Điều 31 Nghị định 331/2026/NĐ-CP ấn định 03 mốc báo cáo sự cố an ninh mạng rõ ràng: (1) Báo cáo nguyên nhân, phạm vi ảnh hưởng, biện pháp khắc phục: trong 72 giờ kể từ thời điểm phát hiện (sự cố phức tạp báo cáo sơ bộ rồi cập nhật và kết thúc); (2) Thông báo ban đầu về sự cố ANM nghiêm trọng: trong 24 giờ kể từ khi phát hiện; (3) Sự cố có dấu hiệu xâm phạm ANQG, TTATXH hoặc gây gián đoạn nghiêm trọng hoạt động HTTT: báo cáo NGAY KHI PHÁT HIỆN.",
      distractorMap: {
        0: "Sai cả ba mốc thời hạn: quy định mới là 72 giờ (báo cáo đầy đủ), 24 giờ (thông báo ban đầu sự cố nghiêm trọng) và ngay khi phát hiện (ANQG/gián đoạn nghiêm trọng).",
        1: "Sai vì rút ngắn sai lệch thành 48 giờ / 12 giờ / 06 giờ, không khớp với nguyên văn Điểm d Khoản 2 Điều 31.",
        2: "Sai vì mọi sự cố đều phải báo cáo theo mốc giờ (72h / 24h / ngay lập tức), không được dồn đến kỳ báo cáo cuối năm."
      },
      memoryTip: "3 mốc báo cáo sự cố Đ31.2.d NĐ 331: Nguyên nhân & khắc phục = 72h | Thông báo ban đầu nghiêm trọng = 24h | Xâm phạm ANQG / gián đoạn nghiêm trọng = NGAY KHI PHÁT HIỆN!"
    },
    {
      id: "V2A-169",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Khoản 1 Điều 31, Điều 32 và Điều 33 Nghị định số 331/2026/NĐ-CP về phân định trách nhiệm giữa Chủ quản hệ thống thông tin, Đơn vị chuyên trách về an ninh mạng và Đơn vị vận hành hệ thống thông tin, nhận định nào sau đây là SAI?",
      options: [
        "Trong trường hợp cơ quan, tổ chức chưa thành lập được đơn vị chuyên trách về an ninh mạng độc lập thì được tạm miễn toàn bộ nghĩa vụ bố trí bộ phận phụ trách an ninh mạng và không cần chỉ định đơn vị thay thế.",
        "Người đứng đầu cơ quan, tổ chức là chủ quản hệ thống thông tin trực tiếp chỉ đạo và chịu trách nhiệm trước pháp luật về công tác bảo vệ an ninh mạng trong hoạt động của cơ quan, tổ chức mình.",
        "Đơn vị chuyên trách về an ninh mạng có trách nhiệm thẩm định, phê duyệt hoặc cho ý kiến chuyên môn đối với hồ sơ đề xuất cấp độ theo thẩm quyền và phối hợp đơn vị vận hành kiểm tra, dò quét lỗ hổng, kiểm thử xâm nhập.",
        "Đơn vị vận hành hệ thống thông tin có trách nhiệm định kỳ đánh giá hiệu quả biện pháp bảo vệ an ninh mạng, báo cáo chủ quản điều chỉnh nếu cần thiết và phối hợp lực lượng chuyên trách Bộ Công an thiết lập kết nối, đấu nối phục vụ giám sát (trừ quân sự, cơ yếu)."
      ],
      answer: 0,
      citation: "Điểm c Khoản 1 Điều 31; Điều 32 và Điều 33 Nghị định số 331/2026/NĐ-CP",
      explanation: "Điểm c Khoản 1 Điều 31 Nghị định 331/2026/NĐ-CP quy định: trong trường hợp chưa có đơn vị chuyên trách về ANM độc lập, người đứng đầu chủ quản HTTT phải chỉ định đơn vị chuyên trách về công nghệ thông tin hoặc chuyển đổi số làm nhiệm vụ đơn vị chuyên trách về ANM, và thành lập hoặc chỉ định bộ phận chuyên trách về ANM. Tuyệt đối không có việc tạm miễn nghĩa vụ này.",
      distractorMap: {
        1: "Sai vì điểm a Khoản 1 Điều 31 quy định chính xác trách nhiệm trực tiếp chỉ đạo và chịu trách nhiệm trước pháp luật của người đứng đầu cơ quan chủ quản.",
        2: "Sai vì Khoản 4 và Khoản 5 Điều 32 quy định chính xác hai nhóm nhiệm vụ này của đơn vị chuyên trách về an ninh mạng.",
        3: "Sai vì Khoản 3 và Khoản 5 Điều 33 quy định chính xác trách nhiệm định kỳ đánh giá hiệu quả và phối hợp đấu nối giám sát của đơn vị vận hành."
      },
      memoryTip: "Đ31.1.c NĐ 331: Chưa có đơn vị chuyên trách ANM độc lập → Bắt buộc chỉ định đơn vị chuyên trách CNTT/CĐS đảm nhiệm + thành lập/chỉ định bộ phận chuyên trách ANM!"
    },
    {
      id: "V2A-170",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC21"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Khoản 3 và Khoản 4 Điều 35 Nghị định số 331/2026/NĐ-CP về chế độ báo cáo định kỳ hằng năm công tác bảo đảm an ninh mạng hệ thống thông tin, thời gian chốt số liệu và thời hạn gửi báo cáo của các cấp được quy định chính xác như thế nào?",
      options: [
        "Chốt số liệu theo năm dương lịch từ ngày 01/01 đến ngày 31/12 hằng năm; đơn vị vận hành gửi báo cáo tới chủ quản trước ngày 15/01 năm sau; chủ quản gửi báo cáo về Bộ Công an trước ngày 31/01 năm sau.",
        "Chốt số liệu từ ngày 01/12 năm trước đến ngày 30/11 kỳ báo cáo; đơn vị chuyên trách và đơn vị vận hành gửi báo cáo tới chủ quản trước ngày 10/12; chủ quản gửi báo cáo về Bộ Công an trước ngày 15/12 hằng năm.",
        "Chốt số liệu từ 15/12 năm trước đến 14/12 kỳ báo cáo; đơn vị chuyên trách, đơn vị vận hành gửi chủ quản trước 20/12; chủ quản gửi Bộ Công an trước 25/12 hằng năm.",
        "Chốt số liệu từ ngày 15/12 năm trước đến ngày 14/12 kỳ báo cáo; đơn vị vận hành gửi trực tiếp báo cáo thẳng lên Bộ Công an trước ngày 20/12 mà không cần tổng hợp thông qua chủ quản hệ thống thông tin."
      ],
      answer: 2,
      citation: "Khoản 3 và Khoản 4 Điều 35 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 3 và Khoản 4 Điều 35 Nghị định 331/2026/NĐ-CP quy định chuỗi mốc báo cáo định kỳ hằng năm rất chuẩn: (1) Thời gian chốt số liệu: từ 15/12 năm trước kỳ báo cáo đến 14/12 của kỳ báo cáo; (2) Đơn vị chuyên trách ANM, đơn vị vận hành gửi báo cáo tới chủ quản HTTT trước ngày 20/12 hằng năm; (3) Chủ quản HTTT gửi báo cáo Bộ Công an trước ngày 25/12 hằng năm.",
      distractorMap: {
        0: "Sai kỳ chốt số liệu và thời hạn nộp sang tháng 01 năm sau; Nghị định 331 quy định chốt số liệu 15/12–14/12 và hoàn tất gửi trong tháng 12.",
        1: "Sai cả kỳ chốt số liệu (đúng là 15/12 năm trước – 14/12 kỳ báo cáo) lẫn thời hạn gửi (trước 20/12 và trước 25/12).",
        3: "Sai tuyến gửi báo cáo: đơn vị vận hành và đơn vị chuyên trách gửi tới chủ quản HTTT trước 20/12, sau đó chủ quản tổng hợp gửi Bộ Công an trước 25/12."
      },
      memoryTip: "Chuỗi mốc báo cáo Đ35 NĐ 331: Chốt số liệu 15/12 → 14/12 | Chuyên trách & Vận hành → Chủ quản trước 20/12 | Chủ quản → Bộ Công an trước 25/12!"
    },
    {
      id: "V2A-171",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Một dự án xây dựng hệ thống thông tin đang trong quá trình đầu tư, xây dựng trước ngày 01/7/2026 nhưng chưa hoàn thành phê duyệt cấp độ khi Nghị định số 331/2026/NĐ-CP có hiệu lực (19/8/2026). Theo Điều 38 và Điều 39 Nghị định số 331/2026/NĐ-CP, lộ trình chuyển tiếp và nguyên tắc quy đổi thuật ngữ tiêu chuẩn cũ được áp dụng như thế nào?",
      options: [
        "Dự án phải dừng thi công ngay lập tức để lập lại từ đầu hồ sơ đề xuất cấp độ theo Nghị định 331/2026/NĐ-CP trong thời hạn 03 tháng; mọi tiêu chuẩn, quy chuẩn kỹ thuật cũ sử dụng cụm từ 'an toàn thông tin mạng' mặc nhiên chấm dứt toàn bộ giá trị áp dụng.",
        "Trong 06 tháng kể từ 01/7/2026 hoàn thành thẩm định, phê duyệt cấp độ theo Nghị định 85/2016/NĐ-CP; trong 12 tháng bảo đảm điều kiện theo Nghị định 331/2026; thuật ngữ 'an toàn thông tin mạng' trong tiêu chuẩn được hiểu tương đương 'an ninh mạng'.",
        "Trong thời hạn 12 tháng kể từ ngày 19/8/2026 hoàn thành thẩm định, phê duyệt cấp độ theo Nghị định 85/2016/NĐ-CP và được gia hạn thêm 24 tháng tiếp theo mới phải đáp ứng điều kiện bảo vệ của Nghị định 331/2026/NĐ-CP.",
        "Dự án đang đầu tư trước ngày 01/7/2026 được miễn toàn bộ thủ tục xác định cấp độ trong suốt vòng đời vận hành hệ thống, chỉ cần gửi văn bản thông báo hiện trạng triển khai cho Công an tỉnh trước ngày 31/12/2026."
      ],
      answer: 1,
      citation: "Điều 38 và Điều 39 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 1 Điều 39 Nghị định 331/2026/NĐ-CP quy định: với HTTT đang đầu tư, xây dựng trước 01/7/2026, trong 06 tháng kể từ ngày Luật 116/2025 có hiệu lực (01/7/2026) hoàn thành thẩm định, phê duyệt cấp độ theo NĐ 85/2016/NĐ-CP; trong 12 tháng kể từ ngày Luật 116/2025 có hiệu lực phải bảo đảm điều kiện, tiêu chuẩn, biện pháp bảo vệ tương ứng cấp độ theo NĐ 331/2026. Khoản 2 Điều 39 quy định thuật ngữ 'an toàn thông tin mạng' hoặc 'an toàn hệ thống thông tin' trong tiêu chuẩn, quy chuẩn kỹ thuật được hiểu tương đương 'an ninh mạng'.",
      distractorMap: {
        0: "Sai cả hai vế: không buộc dừng thi công lập lại từ đầu và các tiêu chuẩn kỹ thuật cũ dùng thuật ngữ ATTTM vẫn tiếp tục áp dụng theo nguyên tắc hiểu tương đương.",
        2: "Sai mốc tính thời hạn (tính từ 01/7/2026 – ngày Luật 116 có hiệu lực, với hạn 06 tháng duyệt cấp độ theo NĐ 85 và 12 tháng đáp ứng NĐ 331, không có gia hạn 24 tháng).",
        3: "Sai vì không có quy định miễn thủ tục xác định cấp độ đối với dự án đang đầu tư trước ngày 01/7/2026."
      },
      memoryTip: "Chuyển tiếp Đ39 NĐ 331 (tính từ 01/7/2026): 06 tháng hoàn thành duyệt cấp độ theo NĐ 85/2016; 12 tháng bảo đảm điều kiện theo NĐ 331/2026; 'ATTTM' = hiểu tương đương 'ANM'!"
    },
    {
      id: "V2A-172",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Đối chiếu Điểm e Khoản 1 Điều 34 và Phụ lục 08 Mẫu văn bản xác định cấp độ hệ thống thông tin ban hành kèm theo Nghị định số 331/2026/NĐ-CP:\n(I) Bộ Công an có trách nhiệm triển khai hệ thống hạ tầng kỹ thuật tập trung quy mô quốc gia để hỗ trợ giám sát an ninh mạng cho các hệ thống thông tin Cấp độ 3, Cấp độ 4, Cấp độ 5 và hệ thống thông tin quan trọng về an ninh quốc gia.\n(II) Mẫu số 01 là Văn bản đề nghị thẩm định, phê duyệt hồ sơ đề xuất cấp độ gửi Đơn vị chuyên trách về an ninh mạng (áp dụng Cấp độ 1, 2), còn Mẫu số 03 là Văn bản xin ý kiến chuyên môn gửi Đơn vị chuyên trách về an ninh mạng (áp dụng trước khi gửi thẩm định Cấp độ 4, 5).\n(III) Phụ lục tách riêng Mẫu số 06 (Quyết định phê duyệt cấp độ hệ thống thông tin) và Mẫu số 07 (Quyết định phê duyệt phương án bảo đảm an ninh mạng hệ thống thông tin — dùng khi chủ quản phê duyệt phương án cho hệ thống Cấp độ 5 do Thủ tướng duyệt Danh mục).\n(IV) Cột tình trạng phê duyệt cấp độ trong Mẫu số 08 (Mẫu báo cáo) chỉ ghi hai trạng thái 'Đã phê duyệt' hoặc 'Chưa lập hồ sơ', không ghi trạng thái trung gian như 'Đang dự thảo' hay 'Đã gửi thẩm định'.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (II) và (IV).",
        "Chỉ (I), (III) và (IV).",
        "Chỉ (I), (II) và (III)."
      ],
      answer: 3,
      citation: "Điểm e Khoản 1 Điều 34 và Phụ lục (Mẫu số 01 đến Mẫu số 08) Nghị định số 331/2026/NĐ-CP",
      explanation: "(I) đúng theo điểm e Khoản 1 Điều 34; (II) đúng theo cấu trúc Mẫu số 01 và Mẫu số 03 Phụ lục; (III) đúng theo phân tách Mẫu số 06 và Mẫu số 07 tương ứng Khoản 3 Điều 18. (IV) sai vì chú thích Cột (6) của Mẫu số 08 quy định rõ ghi đủ 04 trạng thái: 'Đang dự thảo', 'Đã gửi thẩm định', 'Đã thẩm định', 'Đã được phê duyệt'.",
      distractorMap: {
        0: "Sai vì bỏ sót điểm phân biệt quan trọng giữa Mẫu số 06 (duyệt cấp độ) và Mẫu số 07 (duyệt phương án ANM cho Cấp độ 5) tại (III).",
        1: "Sai vì bỏ sót (I), (III) và chọn nhầm mô tả sai về cột trạng thái của Mẫu số 08 tại (IV).",
        2: "Sai vì bỏ sót chức năng Mẫu số 01 và Mẫu số 03 tại (II) và chọn nhầm nhận định sai tại (IV)."
      },
      memoryTip: "Phụ lục 08 Mẫu NĐ 331: M01 = Thẩm định+Duyệt (C1–2); M02 = Đề nghị thẩm định (C3–5); M03 = Xin ý kiến chuyên môn (C4–5); M06 = QĐ duyệt cấp độ; M07 = QĐ duyệt phương án ANM (C5); M08 = Báo cáo!"
    },
    {
      id: "V2A-173",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Khoản 7, Khoản 8 Điều 3 và Khoản 2 Điều 4 Nghị định số 333/2026/NĐ-CP, nhận định nào sau đây là CHÍNH XÁC về phạm vi 'Chuyên ngành an ninh mạng', 'Mật mã an ninh' và điều kiện triển khai biện pháp bảo vệ an ninh mạng?",
      options: [
        "Chuyên ngành an ninh mạng gồm nhóm ngành an ninh mạng, an toàn thông tin, an ninh mạng và phòng chống tội phạm công nghệ cao; Mật mã an ninh do Bộ Công an phát triển cho dữ liệu thuộc Bộ Công an; biện pháp bảo vệ chỉ thực hiện sau quyết định phê duyệt bằng văn bản.",
        "Chuyên ngành an ninh mạng chỉ bao gồm duy nhất mã ngành đào tạo cử nhân An ninh mạng tại các học viện Công an nhân dân; Mật mã an ninh là tên gọi pháp lý mới thay thế hoàn toàn cho hệ thống mật mã cơ yếu của Ban Cơ yếu Chính phủ bảo vệ bí mật nhà nước.",
        "Mật mã an ninh do Bộ Khoa học và Công nghệ chủ trì nghiên cứu và cấp phép thương mại rộng rãi cho các doanh nghiệp tư nhân kinh doanh; lực lượng chức năng được tự áp dụng mọi biện pháp bảo vệ an ninh mạng mà không cần quyết định phê duyệt bằng văn bản.",
        "Chuyên ngành an ninh mạng bao gồm mọi chuyên ngành thuộc nhóm khoa học máy tính, kỹ thuật phần mềm và thương mại điện tử; Mật mã an ninh chỉ dùng để xác thực chữ ký số công cộng trong các giao dịch thương mại điện tử thông thường."
      ],
      answer: 0,
      citation: "Khoản 7, Khoản 8 Điều 3 và Khoản 2 Điều 4 Nghị định số 333/2026/NĐ-CP",
      explanation: "Khoản 7 Điều 3 NĐ 333/2026 định nghĩa Chuyên ngành an ninh mạng gồm các chuyên ngành đào tạo thuộc nhóm ngành an ninh mạng, an toàn thông tin, ngành an ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao. Khoản 8 Điều 3 định nghĩa Mật mã an ninh là kỹ thuật và sản phẩm mật mã do Bộ Công an nghiên cứu, xây dựng, phát triển để bảo mật hoặc xác thực dữ liệu thuộc phạm vi quản lý của Bộ Công an. Khoản 2 Điều 4 quy định các biện pháp bảo vệ ANM chỉ được thực hiện sau khi có quyết định phê duyệt bằng văn bản của người có thẩm quyền.",
      distractorMap: {
        1: "Sai vì thu hẹp sai chuyên ngành ANM (bao gồm cả nhóm ngành an toàn thông tin) và sai vì Mật mã an ninh không thay thế mật mã cơ yếu bảo vệ BMNN.",
        2: "Sai chủ thể phát triển Mật mã an ninh (Bộ Công an, không phải Bộ KH&CN) và sai vì Khoản 2 Điều 4 yêu cầu quyết định phê duyệt bằng văn bản.",
        3: "Sai vì kỹ thuật phần mềm hay thương mại điện tử không thuộc định nghĩa Chuyên ngành an ninh mạng tại Khoản 7 Điều 3, và Mật mã an ninh dùng cho dữ liệu thuộc phạm vi quản lý Bộ Công an."
      },
      memoryTip: "Đ3–4 NĐ 333: Chuyên ngành ANM = ANM + ATTT + ANM & PCTP sử dụng CNC; Mật mã an ninh = Bộ Công an phát triển cho dữ liệu thuộc BCA; Biện pháp bảo vệ ANM = phải có quyết định bằng văn bản!"
    },
    {
      id: "V2A-174",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét trình tự, thủ tục thẩm định an ninh mạng đối với hệ thống thông tin quan trọng về an ninh quốc gia tại Điều 5 Nghị định số 333/2026/NĐ-CP:\n(I) Nếu kết quả xác định cấp độ đã làm rõ yêu cầu, phạm vi, nội dung và mức độ bảo đảm an ninh mạng thì cơ quan có thẩm quyền kế thừa, sử dụng kết quả đã đánh giá và không thẩm định lại các nội dung này, trừ khi có thay đổi ảnh hưởng cấp độ hoặc mức độ quan trọng.\n(II) Trong thời hạn 03 ngày làm việc kể từ ngày nhận hồ sơ, cơ quan có thẩm quyền kiểm tra tính hợp lệ; thời hạn tổ chức thẩm định và thông báo kết quả tối đa là 25 ngày làm việc kể từ ngày cấp giấy tiếp nhận hồ sơ hợp lệ.\n(III) Trường hợp cần khảo sát, đánh giá thực tế hiện trạng hệ thống thì thời gian khảo sát không quá 07 ngày làm việc và KHÔNG tính vào thời hạn thẩm định 25 ngày làm việc.\n(IV) Hoạt động khảo sát, đánh giá thực tế được phép tạm dừng hoàn toàn hoạt động bình thường của hệ thống thông tin quan trọng về an ninh quốc gia trong suốt 07 ngày làm việc để kiểm tra kỹ thuật.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (II) và (III).",
        "Chỉ (I), (II) và (III).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 2,
      citation: "Khoản 2, Khoản 7 và Khoản 8 Điều 5 Nghị định số 333/2026/NĐ-CP",
      explanation: "(I) đúng theo Khoản 2 Điều 5 (nguyên tắc kế thừa tránh trùng lặp thẩm định); (II) đúng theo điểm b, c Khoản 7 Điều 5 (03 ngày kiểm tra hợp lệ; tối đa 25 ngày làm việc thẩm định); (III) đúng theo Khoản 8 Điều 5 (khảo sát thực tế <= 07 ngày làm việc và KHÔNG tính vào thời hạn 25 ngày thẩm định). (IV) sai vì Khoản 8 Điều 5 nêu rõ: 'Việc khảo sát, đánh giá thực tế không được làm ảnh hưởng đến hoạt động bình thường của chủ quản hệ thống thông tin và hệ thống thông tin được thẩm định.'",
      distractorMap: {
        0: "Sai vì bỏ sót chi tiết đắt giá tại Khoản 8 Điều 5 về thời gian khảo sát <= 07 ngày làm việc không tính vào 25 ngày thẩm định nêu ở (III).",
        1: "Sai vì bỏ sót nguyên tắc kế thừa kết quả xác định cấp độ tránh thẩm định trùng lặp quy định tại Khoản 2 Điều 5 nêu ở (I).",
        3: "Sai vì nhận định (IV) trái ngược yêu cầu không được làm ảnh hưởng hoạt động bình thường của hệ thống tại Khoản 8 Điều 5."
      },
      memoryTip: "Thẩm định ANM Đ5 NĐ 333: Kế thừa kết quả cấp độ | Hợp lệ <= 03 ngày LV | Thẩm định <= 25 ngày LV | Khảo sát thực tế <= 07 ngày LV (KHÔNG tính vào 25 ngày, không ảnh hưởng vận hành)!"
    },
    {
      id: "V2A-175",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tieu-tiet",
      question: "Theo Điều 6 Nghị định số 333/2026/NĐ-CP về đánh giá và cấp Giấy chứng nhận đủ điều kiện an ninh mạng đối với hệ thống thông tin quan trọng về an ninh quốc gia, tổ hợp yêu cầu kỹ thuật – thủ tục nào sau đây là CHÍNH XÁC?",
      options: [
        "Kiểm tra tính hợp lệ hồ sơ tối đa 05 ngày làm việc và đánh giá điều kiện tối đa 30 ngày làm việc; chủ quản được phép đưa hệ thống vào vận hành chính thức trước rồi bổ sung hoàn thiện các điều kiện an ninh mạng chưa đáp ứng trong vòng 90 ngày.",
        "Kiểm tra hợp lệ tối đa 03 ngày làm việc, đánh giá tối đa 25 ngày làm việc; tách biệt môi trường vận hành với thử nghiệm; không dùng thiết bị đã cảnh báo nguy cơ chưa khắc phục; Giấy chứng nhận là căn cứ đưa hệ thống vào vận hành.",
        "Nhân sự vận hành và bảo vệ an ninh mạng chỉ có nghĩa vụ bảo mật thông tin hệ thống trong thời gian đang tại vị, chấm dứt nghĩa vụ ngay khi thôi việc; việc duy trì điều kiện an ninh mạng không thuộc diện hậu kiểm sau khi cấp Giấy chứng nhận.",
        "Thẩm quyền đánh giá và cấp Giấy chứng nhận đủ điều kiện an ninh mạng đối với mọi hệ thống thông tin quan trọng về an ninh quốc gia kể cả hệ thống quân sự và hệ thống cơ yếu thuộc Ban Cơ yếu Chính phủ đều tập trung duy nhất tại Bộ Công an."
      ],
      answer: 1,
      citation: "Khoản 2, Khoản 3, Khoản 5, Khoản 7, Khoản 9 và Khoản 10 Điều 6 Nghị định số 333/2026/NĐ-CP",
      explanation: "Điều 6 Nghị định 333/2026/NĐ-CP quy định: kiểm tra tính hợp lệ hồ sơ tối đa 03 ngày làm việc, tổ chức đánh giá tối đa 25 ngày làm việc (Khoản 7); yêu cầu tách biệt môi trường vận hành với môi trường phát triển/thử nghiệm (điểm h Khoản 3), sản phẩm đã bị cảnh báo nguy cơ không được đưa vào sử dụng trừ khi đã khắc phục (điểm e Khoản 3); Giấy chứng nhận đủ điều kiện ANM là căn cứ đưa HTTT QTVANQG vào vận hành, sử dụng (Khoản 10) và nếu chưa đạt mà tự đưa vào vận hành sẽ bị xử lý (Khoản 9).",
      distractorMap: {
        0: "Sai cả mốc thời gian (đúng là 03 ngày / 25 ngày làm việc) lẫn nguyên tắc vận hành (phải khắc phục đủ điều kiện trước khi đưa vào vận hành).",
        2: "Sai cả hai vế: điểm c Khoản 3 bắt buộc bảo mật cả SAU KHI chấm dứt nhiệm vụ, và Khoản 9 quy định rõ việc duy trì điều kiện được kiểm tra, hậu kiểm.",
        3: "Sai thẩm quyền tại Khoản 5 Điều 6: Bộ Quốc phòng cấp cho HTTT quân sự và Ban Cơ yếu Chính phủ cấp cho HTTT cơ yếu thuộc Ban."
      },
      memoryTip: "Đ6 NĐ 333 (Chứng nhận đủ điều kiện ANM): Hợp lệ <= 03 ngày LV; Đánh giá <= 25 ngày LV; Có hậu kiểm; Bảo mật cả SAU KHI nghỉ việc; Giấy chứng nhận = giấy thông hành vận hành!"
    },
    {
      id: "V2A-176",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "tinh-huong",
      question: "Lực lượng chuyên trách bảo vệ an ninh mạng thực hiện giám sát và kiểm tra đột xuất đối với một hệ thống thông tin quan trọng về an ninh quốc gia theo Điều 7 và Điều 8 Nghị định số 333/2026/NĐ-CP. Tổ hợp các mốc thông báo bắt buộc nào sau đây là CHÍNH XÁC?",
      options: [
        "Giám sát khẩn cấp không kịp báo trước phải gửi văn bản trong 48 giờ; kiểm tra đột xuất do sự cố báo trước ít nhất 24 giờ; kiểm tra đột xuất do hết hạn khắc phục lỗ hổng báo trước ít nhất 48 giờ; kết quả tự kiểm tra định kỳ hằng năm gửi trước ngày 31 tháng 10.",
        "Giám sát khẩn cấp không kịp báo trước được miễn gửi văn bản thông báo sau đó; kiểm tra đột xuất do sự cố báo trước ít nhất 72 giờ; kiểm tra đột xuất do yêu cầu quản lý nhà nước báo trước ít nhất 12 giờ; kết quả tự kiểm tra định kỳ hằng năm gửi trước ngày 25 tháng 12.",
        "Kiểm tra đột xuất trong mọi trường hợp đều bắt buộc phải báo trước tối thiểu 05 ngày làm việc và không có ngoại lệ khẩn cấp; kết quả tự kiểm tra định kỳ hằng năm của chủ quản hệ thống chỉ cần lưu trữ nội bộ mà không phải gửi lực lượng chuyên trách.",
        "Giám sát hoặc kiểm tra đột xuất khẩn cấp không kịp báo trước gửi văn bản trong 24 giờ; kiểm tra đột xuất báo trước ít nhất 12 giờ (sự cố/xâm phạm) hoặc 72 giờ (quản lý nhà nước/hết hạn khắc phục lỗ hổng); tự kiểm tra hằng năm gửi trước ngày 01 tháng 10."
      ],
      answer: 3,
      citation: "Điểm b Khoản 5 Điều 7; Điểm b Khoản 5, Điểm a Khoản 6 và Khoản 8 Điều 8 Nghị định số 333/2026/NĐ-CP",
      explanation: "Đối chiếu chính xác Điều 7 và Điều 8 NĐ 333/2026/NĐ-CP: (1) Giám sát khẩn cấp không kịp báo trước → gửi văn bản trong 24 giờ (điểm b Khoản 5 Điều 7); (2) Chủ quản tự kiểm tra định kỳ hằng năm gửi kết quả trước ngày 01 tháng 10 hằng năm (điểm b Khoản 5 Điều 8); (3) Kiểm tra đột xuất báo trước ít nhất 12 giờ khi xảy ra sự cố/xâm phạm ANM và ít nhất 72 giờ khi có yêu cầu QLNN hoặc hết hạn khắc phục lỗ hổng (điểm a Khoản 6 Điều 8); (4) Kiểm tra đột xuất không thể báo trước → gửi văn bản trong 24 giờ từ lúc bắt đầu kiểm tra (Khoản 8 Điều 8).",
      distractorMap: {
        0: "Sai cả bốn mốc thời gian: giám sát khẩn cấp là 24h (không phải 48h), đột xuất sự cố là 12h, đột xuất QLNN là 72h, và tự kiểm tra là trước 01/10 (không phải 31/10).",
        1: "Sai vì đảo ngược 12 giờ và 72 giờ trong kiểm tra đột xuất, bỏ mất nghĩa vụ thông báo văn bản 24 giờ và nhầm mốc báo cáo 25/12 của NĐ 331 sang mốc 01/10.",
        2: "Sai vì Khoản 8 Điều 8 quy định rõ trường hợp đột xuất không thể báo trước và điểm b Khoản 5 Điều 8 bắt buộc gửi kết quả tự kiểm tra trước 01/10 hằng năm."
      },
      memoryTip: "Mốc giờ Đ7–8 NĐ 333: Khẩn cấp không kịp báo trước (giám sát/kiểm tra) = gửi VB trong 24h; Đột xuất sự cố = báo trước >= 12h; Đột xuất QLNN/lỗ hổng = báo trước >= 72h; Tự kiểm tra = trước 01/10!"
    },
    {
      id: "V2A-177",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 9 và Điều 10 Nghị định số 333/2026/NĐ-CP về ứng phó, khắc phục sự cố an ninh mạng đối với hệ thống thông tin quan trọng về an ninh quốc gia và biện pháp sử dụng mật mã để bảo vệ thông tin mạng, nhận định nào sau đây là SAI?",
      options: [
        "Lực lượng chuyên trách bảo vệ an ninh mạng không được quyền yêu cầu cơ quan, tổ chức, cá nhân mã hóa các thông tin không thuộc phạm vi bí mật nhà nước trước khi lưu trữ, truyền đưa trên mạng Internet.",
        "Việc ứng phó, khắc phục sự cố an ninh mạng được thực hiện thông qua Mạng lưới ứng phó, khắc phục sự cố an ninh mạng quốc gia dưới sự điều phối thống nhất của Bộ Công an.",
        "Trường hợp khẩn cấp nhằm bảo vệ an ninh quốc gia, trật tự, an toàn xã hội, lực lượng chuyên trách có thẩm quyền được áp dụng ngay biện pháp điều phối, ứng phó cần thiết và đồng thời thông báo cho chủ quản hệ thống phối hợp thực hiện.",
        "Lực lượng chuyên trách sử dụng mật mã của cơ yếu để bảo vệ thông tin thuộc bí mật nhà nước trên không gian mạng, và được sử dụng mật mã an ninh để bảo mật, xác thực dữ liệu thuộc phạm vi quản lý của Bộ Công an."
      ],
      answer: 0,
      citation: "Khoản 6, Khoản 8 Điều 9 và Khoản 1, Khoản 2, Khoản 3 Điều 10 Nghị định số 333/2026/NĐ-CP",
      explanation: "Khoản 3 Điều 10 Nghị định 333/2026/NĐ-CP quy định rõ: 'Trường hợp cần thiết vì lý do an ninh quốc gia, trật tự an toàn xã hội, bảo vệ quyền và lợi ích hợp pháp của cơ quan, tổ chức, cá nhân, lực lượng chuyên trách bảo vệ an ninh mạng gửi văn bản yêu cầu các cơ quan, tổ chức, cá nhân có liên quan thực hiện mã hóa các thông tin KHÔNG nằm trong phạm vi bí mật nhà nước trước khi tiến hành lưu trữ, truyền đưa trên mạng Internet.' Do đó khẳng định không được quyền yêu cầu là sai.",
      distractorMap: {
        1: "Sai vì Khoản 8 Điều 9 quy định chính xác việc ứng phó sự cố thực hiện qua Mạng lưới ứng phó, khắc phục sự cố ANM quốc gia do Bộ Công an điều phối thống nhất.",
        2: "Sai vì Khoản 6 Điều 9 quy định chính xác cơ chế xử lý ngay trong trường hợp khẩn cấp kết hợp thông báo đồng thời cho chủ quản hệ thống.",
        3: "Sai vì Khoản 1 và Khoản 2 Điều 10 phân định chính xác phạm vi sử dụng mật mã cơ yếu (cho BMNN) và mật mã an ninh (cho dữ liệu thuộc phạm vi Bộ Công an)."
      },
      memoryTip: "Đ10 NĐ 333 (3 tầng mật mã): BMNN = mật mã cơ yếu; Dữ liệu BCA = mật mã an ninh; Thông tin KHÔNG phải BMNN khi cần thiết = lực lượng chuyên trách có văn bản yêu cầu mã hóa trước khi truyền Internet!"
    },
    {
      id: "V2A-178",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét nguyên tắc, thẩm quyền và yêu cầu kỹ thuật của biện pháp thu thập dữ liệu điện tử liên quan đến hoạt động xâm phạm an ninh quốc gia, trật tự an toàn xã hội tại Điều 12 Nghị định số 333/2026/NĐ-CP:\n(I) Hoạt động thu thập dữ liệu điện tử phải bảo đảm nguyên tắc dữ liệu điện tử không bị can thiệp, làm thay đổi.\n(II) Việc thu thập phải được người có thẩm quyền phê duyệt, thực hiện đúng quy trình, bằng các thiết bị, phần mềm được công nhận, có thể kiểm chứng được để bảo đảm tính nguyên vẹn của dữ liệu điện tử.\n(III) Quá trình thu thập dữ liệu điện tử phải được ghi nhận lại bằng biên bản, hình ảnh, khi cần thiết có thể lặp lại quá trình đi tới kết quả tương tự và có thể mời một bên thứ ba độc lập tham gia chứng kiến, xác nhận quy trình.\n(IV) Lực lượng chuyên trách bảo vệ an ninh mạng thuộc Bộ Công an và Bộ Quốc phòng có thẩm quyền quyết định áp dụng biện pháp thu thập dữ liệu điện tử theo phạm vi nhiệm vụ được giao.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (I), (II) và (IV).",
        "(I), (II), (III) và (IV).",
        "Chỉ (II), (III) và (IV)."
      ],
      answer: 2,
      citation: "Khoản 2 và Khoản 3 Điều 12 Nghị định số 333/2026/NĐ-CP",
      explanation: "Cả bốn nhận định (I), (II), (III) và (IV) đều chính xác tuyệt đối theo Khoản 2 và Khoản 3 Điều 12 Nghị định 333/2026/NĐ-CP: thẩm quyền thuộc lực lượng chuyên trách bảo vệ ANM của Bộ Công an (điểm a Khoản 2) và Bộ Quốc phòng (điểm b Khoản 2); 04 nguyên tắc thu thập tại Khoản 3 bảo đảm không làm thay đổi dữ liệu, thiết bị/phần mềm được công nhận kiểm chứng được, người đủ năng lực chuyên môn, ghi biên bản/hình ảnh có khả năng tái lập kết quả tương tự và có thể mời bên thứ ba độc lập chứng kiến.",
      distractorMap: {
        0: "Sai vì bỏ sót cả yêu cầu ghi biên bản/hình ảnh có thể lặp lại kết quả, mời bên thứ ba chứng kiến tại (III) lẫn thẩm quyền song song của BCA và BQP tại (IV).",
        1: "Sai vì bỏ sót nguyên tắc pháp y số rất quan trọng về biên bản, hình ảnh, tính tái lập và chứng kiến độc lập nêu tại điểm d Khoản 3 Điều 12 ở (III).",
        3: "Sai vì bỏ sót nguyên tắc nền tảng đầu tiên tại điểm a Khoản 3 Điều 12 là dữ liệu điện tử không bị can thiệp, làm thay đổi ở (I)."
      },
      memoryTip: "Thu thập DL điện tử (Đ12 NĐ 333): Không làm thay đổi + Phê duyệt & thiết bị công nhận + Đủ năng lực + Biên bản/hình ảnh tái lập được (có thể mời bên thứ 3 chứng kiến)!"
    },
    {
      id: "V2A-179",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Trong tình huống cấp bách cần ngăn chặn kịp thời một hệ thống thông tin đang bị lợi dụng xâm phạm an ninh quốc gia, Bộ Công an gửi yêu cầu qua thư điện tử để tạm đình chỉ hoạt động của hệ thống đó và đề nghị xử lý tên miền vi phạm. Theo Khoản 2 và Khoản 4 Điều 13 Nghị định số 333/2026/NĐ-CP, thẩm quyền quyết định, cơ quan thực hiện thu hồi tên miền và hệ quả pháp lý nếu quá 24 giờ chưa có quyết định bằng văn bản được quy định như thế nào?",
      options: [
        "Cục trưởng trực tiếp ký quyết định đình chỉ hoạt động hệ thống; Bộ Công an tự thực hiện thu hồi tên miền không cần qua cơ quan khác; nếu quá 24 giờ chưa có văn bản thì hệ thống vẫn tiếp tục bị đình chỉ thêm tối đa 07 ngày chờ hoàn thiện hồ sơ.",
        "Bộ trưởng Bộ Công an trực tiếp quyết định đình chỉ, đề nghị Bộ Khoa học và Công nghệ thu hồi tên miền; trường hợp cấp bách chậm nhất 24 giờ phải gửi văn bản, quá 24 giờ không có quyết định văn bản thì hệ thống được tiếp tục hoạt động.",
        "Bộ trưởng Bộ Khoa học và Công nghệ trực tiếp ra quyết định đình chỉ hoạt động hệ thống thông tin và thu hồi tên miền; trong trường hợp cấp bách, thời hạn bổ sung quyết định bằng văn bản là 72 giờ và biên bản đình chỉ chỉ cần lập 01 bản lưu giữ.",
        "Chủ tịch Ủy ban nhân dân cấp tỉnh nơi đặt máy chủ ra quyết định tạm đình chỉ hệ thống thông tin; nếu quá 12 giờ không có văn bản xác nhận của Bộ Công an thì cơ quan chức năng phải bồi thường thiệt hại nhưng hệ thống vẫn bị duy trì phong tỏa."
      ],
      answer: 1,
      citation: "Khoản 2, Điểm c, d, đ, e Khoản 4 và Khoản 5 Điều 13 Nghị định số 333/2026/NĐ-CP",
      explanation: "Khoản 2 Điều 13 NĐ 333/2026 quy định Bộ trưởng Bộ Công an trực tiếp quyết định đình chỉ, tạm đình chỉ, yêu cầu ngừng hoạt động HTTT và tạm ngừng, thu hồi tên miền. Điểm c, e Khoản 4 quy định gửi văn bản đề nghị Bộ Khoa học và Công nghệ tạm ngừng, thu hồi tên miền theo trình tự pháp luật. Điểm d Khoản 4 quy định trong trường hợp cấp bách (yêu cầu trực tiếp/fax/email), chậm nhất 24 giờ Bộ Công an phải gửi văn bản yêu cầu; nếu quá 24 giờ không có quyết định bằng văn bản thì hệ thống thông tin ĐƯỢC TIẾP TỤC HOẠT ĐỘNG; việc đình chỉ lập thành 02 bản biên bản.",
      distractorMap: {
        0: "Sai cả ba vế: thẩm quyền thuộc Bộ trưởng Bộ Công an, thu hồi tên miền gửi đề nghị Bộ KH&CN, và quá 24 giờ không có văn bản thì hệ thống được tiếp tục hoạt động.",
        2: "Sai chủ thể quyết định (Bộ trưởng Bộ Công an), sai thời hạn bổ sung văn bản (24 giờ, không phải 72 giờ) và sai số bản biên bản (lập thành 02 bản, mỗi bên giữ 01 bản).",
        3: "Sai thẩm quyền (không thuộc Chủ tịch UBND tỉnh), sai mốc giờ (24 giờ) và sai hệ quả pháp lý (quá hạn không có văn bản thì hệ thống được hoạt động lại ngay)."
      },
      memoryTip: "Đ13 NĐ 333: Bộ trưởng BCA quyết định đình chỉ HTTT → gửi Bộ KH&CN thu hồi tên miền; Cấp bách qua fax/email → chậm nhất 24h phải có văn bản, QUÁ 24H không có văn bản → hệ thống ĐƯỢC HOẠT ĐỘNG LẠI!"
    },
    {
      id: "V2A-180",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "luat-cu-moi",
      question: "Theo Khoản 2 Điều 16 Nghị định số 333/2026/NĐ-CP về xác thực thông tin và bảo vệ tài khoản người sử dụng dịch vụ trên không gian mạng tại Việt Nam, quy định mới nào sau đây là CHÍNH XÁC?",
      options: [
        "Tài khoản chưa xác thực vẫn được phép đăng tải bài viết công khai và bình luận tương tác tối đa 05 lượt mỗi ngày trên nền tảng số, chỉ áp dụng biện pháp hạn chế khi người dùng bật tính năng quảng cáo trả phí.",
        "Người sử dụng dịch vụ chỉ cần xác thực bằng địa chỉ thư điện tử cá nhân khi đăng ký tài khoản số; riêng người dùng phát trực tiếp (livestream) bán hàng thương mại chỉ cần xác thực bằng số điện thoại di động thông thường.",
        "Mọi người sử dụng dịch vụ mạng xã hội tại Việt Nam dù không thực hiện hoạt động thương mại đều bắt buộc xác thực bằng sinh trắc học mống mắt trực tiếp tại cơ quan Công an cấp xã trước khi được mở tài khoản số.",
        "Xác thực bằng số điện thoại di động tại Việt Nam (không có thì dùng số định danh cá nhân hoặc định danh điện tử hợp pháp); livestream thương mại bắt buộc dùng số định danh cá nhân; chỉ tài khoản đã xác thực mới được đăng tải, tương tác."
      ],
      answer: 3,
      citation: "Khoản 2 Điều 16 Nghị định số 333/2026/NĐ-CP",
      explanation: "Khoản 2 Điều 16 Nghị định 333/2026/NĐ-CP quy định rất cụ thể cơ chế xác thực tài khoản số: (1) Mặc định xác thực bằng số điện thoại di động tại Việt Nam; nếu không có SĐT di động tại Việt Nam thì xác thực bằng số định danh cá nhân hoặc phương thức định danh điện tử hợp pháp khác; (2) Dùng tính năng phát trực tiếp (livestream) nhằm mục đích thương mại thì BẮT BUỘC xác thực bằng số định danh cá nhân; (3) Chỉ cho phép các tài khoản đã được xác thực thực hiện việc đăng tải, chia sẻ thông tin và sử dụng các tính năng tương tác trên hệ thống.",
      distractorMap: {
        0: "Sai vì điểm d Khoản 2 Điều 16 quy định dứt khoát chỉ cho phép tài khoản ĐÃ ĐƯỢC XÁC THỰC đăng tải, chia sẻ thông tin và sử dụng tính năng tương tác.",
        1: "Sai cả hai vế: xác thực mặc định bằng SĐT di động Việt Nam (không phải email) và livestream thương mại bắt buộc xác thực bằng số định danh cá nhân.",
        2: "Sai vì không có quy định bắt buộc lấy sinh trắc học mống mắt tại Công an cấp xã đối với người dùng mạng xã hội thông thường."
      },
      memoryTip: "Xác thực tài khoản Đ16.2 NĐ 333: Thường = SĐT di động VN (không có → số ĐDCN/ĐDĐT); Livestream THƯƠNG MẠI = BẮT BUỘC số định danh cá nhân; Chưa xác thực = KHÔNG được đăng/chia sẻ/tương tác!"
    },
    {
      id: "V2A-181",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một kênh nội dung trên mạng xã hội có lịch sử đăng tải thông tin vi phạm pháp luật về an ninh thông tin mạng (chưa thuộc diện xâm phạm an ninh quốc gia) như sau: trong 30 ngày gần nhất đăng tải 04 lần vi phạm; hoặc nếu một trang cộng đồng khác trong 90 ngày đăng tải 11 lần vi phạm; hoặc một tài khoản khác đã từng bị khóa tạm thời 03 lần theo yêu cầu cơ quan có thẩm quyền nay tiếp tục tái phạm. Theo Điểm d và Điểm đ Khoản 4 Điều 16 Nghị định số 333/2026/NĐ-CP, mức xử lý áp dụng lần lượt cho ba trường hợp này là:",
      options: [
        "Hạn chế hiển thị hoặc khóa tạm thời tối đa 60 ngày; hạn chế hiển thị hoặc khóa tạm thời tối đa 180 ngày; và hạn chế hiển thị vô thời hạn hoặc khóa tài khoản vô thời hạn.",
        "Hạn chế hiển thị hoặc khóa tạm thời tối đa 30 ngày; hạn chế hiển thị hoặc khóa tạm thời tối đa 90 ngày; và khóa tạm thời tối đa 365 ngày trước khi xem xét khóa vĩnh viễn.",
        "Khóa tạm thời tối đa 60 ngày cho cả hai trường hợp đầu; còn trường hợp thứ ba chỉ bị khóa tài khoản vô thời hạn khi đã bị khóa tạm thời từ 05 lần trở lên trong cùng một năm dương lịch.",
        "Cả ba trường hợp đều bị khóa tài khoản vô thời hạn ngay lập tức và pháp luật không cho phép bất kỳ trường hợp ngoại lệ nào được xem xét khôi phục tài khoản sau khi đã khóa vô thời hạn."
      ],
      answer: 0,
      citation: "Điểm d, Điểm đ và Điểm e Khoản 4 Điều 16 Nghị định số 333/2026/NĐ-CP",
      explanation: "Điểm d và Điểm đ Khoản 4 Điều 16 Nghị định 333/2026/NĐ-CP quy định 03 nấc xử lý tài khoản/trang/nhóm/kênh vi phạm: (1) Trong 30 ngày đăng tải >= 03 lần vi phạm → hạn chế hiển thị tại Việt Nam hoặc khóa tạm thời tối đa 60 ngày; (2) Trong 90 ngày đăng tải >= 10 lần vi phạm → hạn chế hiển thị hoặc khóa tạm thời tối đa 180 ngày; (3) Khóa vô thời hạn khi xâm phạm ANQG, hoặc đã bị khóa tạm thời >= 03 lần mà tiếp tục vi phạm, hoặc tiếp tục làm công cụ vi phạm (và điểm e có quy định 04 trường hợp được xem xét khôi phục).",
      distractorMap: {
        1: "Sai cả ba mức phạt: nhầm cửa sổ thống kê (30 ngày / 90 ngày) thành thời hạn khóa (thực tế thời hạn khóa tối đa gấp đôi là 60 ngày / 180 ngày, và tái phạm sau 03 lần khóa tạm thời là khóa vô thời hạn).",
        2: "Sai mức xử lý trường hợp 2 (phải là tối đa 180 ngày) và sai ngưỡng trường hợp 3 (đúng là từ 03 lần khóa tạm thời trở lên, không phải 05 lần).",
        3: "Sai vì chỉ trường hợp 3 mới bị khóa vô thời hạn, đồng thời điểm e Khoản 4 Điều 16 quy định rõ 04 trường hợp tài khoản khóa vô thời hạn vẫn được xem xét khôi phục."
      },
      memoryTip: "Nấc khóa tài khoản Đ16.4 NĐ 333: 30 ngày >= 3 lần → khóa tối đa 60 ngày | 90 ngày >= 10 lần → khóa tối đa 180 ngày | Đã khóa tạm >= 3 lần mà tái phạm (hoặc xâm phạm ANQG) → KHÓA VÔ THỜI HẠN!"
    },
    {
      id: "V2A-182",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Khoản 6 Điều 16, Điều 20 và Khoản 3 Điều 22 Nghị định số 333/2026/NĐ-CP, cặp thời hạn lưu trữ tối thiểu nào sau đây là CHÍNH XÁC giữa (1) dữ liệu người dùng phải lưu trữ tại Việt Nam theo Điều 19 và (2) nhật ký hệ thống phục vụ xác minh, điều tra vi phạm an ninh mạng cũng như nhật ký cấp phát, quản lý định danh địa chỉ IP?",
      options: [
        "Dữ liệu người dùng tại Việt Nam lưu trữ tối thiểu 12 tháng; nhật ký hệ thống và nhật ký định danh địa chỉ IP lưu trữ tối thiểu 24 tháng.",
        "Cả dữ liệu người dùng tại Việt Nam lẫn nhật ký hệ thống và nhật ký định danh địa chỉ IP đều áp dụng thống nhất mức lưu trữ tối thiểu 36 tháng.",
        "Dữ liệu người dùng phải lưu trữ tại Việt Nam lưu trữ tối thiểu 24 tháng; còn nhật ký hệ thống và nhật ký cấp phát, quản lý định danh địa chỉ IP lưu trữ tối thiểu 12 tháng.",
        "Dữ liệu người dùng tại Việt Nam lưu trữ tối thiểu 60 tháng; còn nhật ký hệ thống và nhật ký định danh địa chỉ IP chỉ yêu cầu lưu trữ tối thiểu 06 tháng đối với mọi doanh nghiệp."
      ],
      answer: 2,
      citation: "Điểm c Khoản 6 Điều 16; Khoản 1, Khoản 3 Điều 20 và Khoản 3 Điều 22 Nghị định số 333/2026/NĐ-CP",
      explanation: "Đối chiếu chính xác ba điều khoản trong NĐ 333/2026/NĐ-CP: Khoản 1 Điều 20 quy định thời gian lưu trữ dữ liệu tại Việt Nam theo Điều 19 tối thiểu là 24 THÁNG; điểm c Khoản 6 Điều 16, Khoản 3 Điều 20 và Khoản 3 Điều 22 đều quy định thời gian lưu trữ nhật ký hệ thống (đăng nhập, đăng xuất, IP, cổng nguồn, nhật ký xử lý thông tin) và nhật ký cấp phát, quản lý địa chỉ IP tối thiểu là 12 THÁNG.",
      distractorMap: {
        0: "Sai vì đảo ngược hoàn toàn hai mốc 24 tháng và 12 tháng giữa dữ liệu người dùng tại Việt Nam với nhật ký hệ thống/định danh IP.",
        1: "Sai vì không có mốc thống nhất 36 tháng (36 tháng là lộ trình tập huấn của chủ quản HTTT Cấp 3–5 tại Khoản 8 Điều 24).",
        3: "Sai cả hai mốc (60 tháng = 05 năm là thời hạn lưu hồ sơ khóa tập huấn tại Điều 25; còn nhật ký hệ thống/IP bắt buộc tối thiểu 12 tháng)."
      },
      memoryTip: "Cặp mốc lưu trữ NĐ 333: Dữ liệu người dùng tại VN (Đ20.1) >= 24 tháng; Nhật ký hệ thống (Đ16.6, Đ20.3) & Nhật ký định danh IP (Đ22.3) >= 12 tháng!"
    },
    {
      id: "V2A-183",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "Một doanh nghiệp nước ngoài cung cấp dịch vụ mạng xã hội xuyên biên giới tại Việt Nam để dịch vụ bị lợi dụng vi phạm pháp luật về an ninh mạng. Theo quy định mới tại Khoản 3 và Khoản 6 Điều 19 Nghị định số 333/2026/NĐ-CP, điều kiện kích hoạt yêu cầu bắt buộc lưu trữ dữ liệu, đặt chi nhánh/văn phòng đại diện tại Việt Nam, cơ chế xử lý bất khả kháng và thời hạn hoàn thành được quy định như thế nào?",
      options: [
        "Kích hoạt ngay lập tức sau lần vi phạm đầu tiên mà không cần gửi văn bản thông báo hay yêu cầu phối hợp xử lý trước; không áp dụng cơ chế bất khả kháng; thời hạn hoàn thành đặt chi nhánh hoặc văn phòng đại diện tại Việt Nam là 06 tháng kể từ ngày thông báo.",
        "Kích hoạt khi đã thông báo, yêu cầu bằng văn bản sau 03 lần và tối đa 06 tháng nhưng không khắc phục/chấp hành; bất khả kháng báo trong 03 ngày làm việc, có 25 ngày làm việc khắc phục; hoàn thành trong 12 tháng từ quyết định Bộ trưởng Bộ Công an.",
        "Kích hoạt khi có văn bản yêu cầu của Bộ Công an sau 02 lần và tối đa 12 tháng không chấp hành; trường hợp bất khả kháng thông báo trong 07 ngày làm việc và có 30 ngày làm việc khắc phục; thời hạn hoàn thành là 24 tháng từ ngày Thủ tướng ra quyết định.",
        "Doanh nghiệp nước ngoài thuộc 10 lĩnh vực kinh doanh tại Điều 19 mặc nhiên phải lưu trữ dữ liệu và đặt văn phòng đại diện tại Việt Nam ngay trước khi cung cấp dịch vụ dù không phát sinh bất kỳ hành vi vi phạm pháp luật nào về an ninh mạng."
      ],
      answer: 1,
      citation: "Khoản 3 và Khoản 6 Điều 19 Nghị định số 333/2026/NĐ-CP",
      explanation: "Khoản 3 Điều 19 Nghị định 333/2026/NĐ-CP quy định doanh nghiệp nước ngoài thuộc các lĩnh vực liệt kê phải lưu trữ dữ liệu và đặt chi nhánh/VPĐD chịu trách nhiệm pháp lý tại Việt Nam khi dịch vụ bị sử dụng vi phạm ANM đã được lực lượng chuyên trách thông báo, yêu cầu bằng văn bản sau 03 lần và tối đa 06 tháng nhưng không khắc phục/không chấp hành/chấp hành không đầy đủ/cản trở; nếu bất khả kháng thì thông báo trong 03 ngày làm việc để kiểm tra xác thực và có 25 ngày làm việc tìm phương án khắc phục. Khoản 6 Điều 19 quy định Bộ trưởng Bộ Công an ra quyết định và doanh nghiệp có thời hạn 12 tháng hoàn thành.",
      distractorMap: {
        0: "Sai cả ba điểm: cần điều kiện sau 03 lần và tối đa 06 tháng không khắc phục, có cơ chế bất khả kháng (03 ngày báo / 25 ngày khắc phục), và thời hạn hoàn thành là 12 tháng.",
        2: "Sai các con số (đúng là 03 lần / tối đa 06 tháng; bất khả kháng 03 ngày / 25 ngày; 12 tháng hoàn thành) và sai thẩm quyền (Bộ trưởng Bộ Công an ra quyết định).",
        3: "Sai vì quy định kích hoạt theo nguyên tắc có vi phạm và không chấp hành yêu cầu xử lý sau 03 lần và tối đa 06 tháng, không bắt buộc đặt sẵn vô điều kiện trước khi vi phạm."
      },
      memoryTip: "Đ19 NĐ 333 (DN nước ngoài): Kích hoạt = sau 3 lần & tối đa 6 tháng không khắc phục; Bất khả kháng = báo trong 3 ngày LV, khắc phục 25 ngày LV; Hoàn thành đặt chi nhánh/lưu DL = 12 tháng từ QĐ Bộ trưởng BCA!"
    },
    {
      id: "V2A-184",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định mới về quản lý định danh địa chỉ IP đối với doanh nghiệp cung cấp dịch vụ viễn thông, Internet tại Chương IV (Điều 21, Điều 22 và Điều 23) Nghị định số 333/2026/NĐ-CP:\n(I) Dữ liệu nhật ký hệ thống cấp phát, quản lý địa chỉ IP phải được đồng bộ theo chuẩn thời gian quốc gia, bao gồm IP nguồn/đích, cổng nguồn/đích, giao thức, Gateway ID, Session ID, thông tin thuê bao và lưu trữ đầy đủ thông tin ánh xạ địa chỉ IP nếu dùng kỹ thuật NAT.\n(II) Dữ liệu nhật ký định danh địa chỉ IP phải lưu trữ đầy đủ, liên tục tối thiểu 12 tháng và bảo đảm trích xuất, cung cấp cho lực lượng chuyên trách bảo vệ an ninh mạng theo thời gian thực.\n(III) Đối với yêu cầu cung cấp thông tin định danh địa chỉ IP cụ thể, thời hạn cung cấp chậm nhất là 24 giờ; trường hợp khẩn cấp liên quan an ninh quốc gia, khủng bố mạng, tấn công mạng hoặc tội phạm đặc biệt nghiêm trọng thì không quá 03 giờ.\n(IV) Doanh nghiệp cung cấp dịch vụ viễn thông, Internet được phép khai thác, mua bán dữ liệu định danh địa chỉ IP vì mục đích thương mại nếu đã thông báo trước trên trang thông tin điện tử của doanh nghiệp.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (II) và (IV).",
        "Chỉ (I), (III) và (IV).",
        "Chỉ (I), (II) và (III)."
      ],
      answer: 3,
      citation: "Điều 21, Điều 22 và Điều 23 Nghị định số 333/2026/NĐ-CP",
      explanation: "(I) đúng theo Khoản 2 Điều 22 (đồng bộ chuẩn thời gian quốc gia, ánh xạ NAT, Gateway ID, Session ID); (II) đúng theo Khoản 3 Điều 22 (lưu trữ tối thiểu 12 tháng, cung cấp thời gian thực); (III) đúng theo điểm c Khoản 2 Điều 23 (24 giờ thường / không quá 03 giờ khẩn cấp). (IV) sai vì Khoản 3 Điều 23 nghiêm cấm việc sử dụng, tiết lộ hoặc khai thác thông tin định danh địa chỉ IP vì mục đích thương mại, trừ trường hợp pháp luật quy định khác.",
      distractorMap: {
        0: "Sai vì bỏ sót cặp thời hạn cung cấp thông tin định danh địa chỉ IP (24 giờ / không quá 03 giờ khẩn cấp) tại điểm c Khoản 2 Điều 23 nêu ở (III).",
        1: "Sai vì bỏ sót (I), (III) và chọn nhầm nhận định vi phạm điều cấm khai thác thương mại tại Khoản 3 Điều 23 ở (IV).",
        2: "Sai vì bỏ sót nghĩa vụ lưu trữ 12 tháng và trích xuất thời gian thực ở (II) và chọn nhầm nhận định sai ở (IV)."
      },
      memoryTip: "Định danh IP (Ch.IV NĐ 333): Chuẩn thời gian quốc gia + ánh xạ NAT + Gateway/Session ID | Lưu >= 12 tháng | Cung cấp <= 24h (khẩn <= 03h) | Cấm dùng thương mại!"
    },
    {
      id: "V2A-185",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các tiêu chí, nội dung và lộ trình tập huấn kiến thức, kỹ năng chuyên sâu về an ninh mạng tại Điều 24 Nghị định số 333/2026/NĐ-CP:\n(I) Lực lượng bảo vệ an ninh mạng theo Khoản 1 Điều 34 Luật An ninh mạng đáp ứng yêu cầu khi có đại học trở lên chuyên ngành an ninh mạng, HOẶC đại học CNTT/ngành gần kèm một trong ba điều kiện: có chứng chỉ chuyên môn được công nhận, có tối thiểu 05 năm kinh nghiệm bảo vệ ANM và phòng chống tội phạm công nghệ cao, hoặc đã qua tập huấn chuyên sâu.\n(II) Người trực tiếp quản trị, vận hành hệ thống Cấp độ 3, 4, 5 (chưa học chuyên ngành ANM) phải tập huấn khối kiến thức nền tảng (02 nhóm nội dung) và ít nhất một trong 09 khối kiến thức, kỹ năng chuyên sâu.\n(III) Cá nhân có chứng chỉ an ninh mạng do tổ chức nước ngoài cấp, còn hiệu lực và được Bộ Công an công nhận tương đương khối chuyên sâu thì chỉ phải tham gia tập huấn khối kiến thức, kỹ năng nền tảng.\n(IV) Lộ trình hoàn thành tập huấn đối với lực lượng bảo vệ ANM (Khoản 1 Điều 34 Luật ANM) là 36 tháng, còn đối với người quản trị HTTT Cấp độ 3, 4, 5 (Khoản 2 Điều 34 Luật ANM) là 24 tháng kể từ ngày Nghị định có hiệu lực.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III).",
        "Chỉ (I) và (II).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 0,
      citation: "Khoản 1, Khoản 2, Khoản 3, Khoản 4, Khoản 5 và Khoản 8 Điều 24 Nghị định số 333/2026/NĐ-CP",
      explanation: "(I) đúng đủ 04 tiêu chí tại Khoản 1 Điều 24; (II) đúng theo Khoản 2, 3, 4 Điều 24; (III) đúng theo Khoản 5 Điều 24. (IV) sai vì đảo ngược hai mốc lộ trình tại Khoản 8 Điều 24: lực lượng bảo vệ ANM (Khoản 1 Điều 34 Luật ANM) phải hoàn thành tập huấn sớm hơn trong thời hạn 24 THÁNG, còn người trực tiếp quản trị, vận hành HTTT Cấp độ 3, 4, 5 (Khoản 2 Điều 34 Luật ANM) có lộ trình dài hơn là 36 THÁNG kể từ ngày 19/8/2026.",
      distractorMap: {
        1: "Sai vì bỏ sót cơ chế công nhận chứng chỉ nước ngoài miễn khối chuyên sâu (chỉ học khối nền tảng) tại Khoản 5 Điều 24 nêu ở (III).",
        2: "Sai vì bỏ sót 04 tiêu chí của lực lượng bảo vệ ANM tại (I) và chọn nhầm nhận định bị đảo ngược hai mốc 24 tháng / 36 tháng ở (IV).",
        3: "Sai vì nhận định (IV) đảo ngược lộ trình: lực lượng bảo vệ ANM = 24 tháng; quản trị HTTT Cấp 3–5 = 36 tháng!"
      },
      memoryTip: "Đ24 NĐ 333: ĐH CNTT + >= 5 năm KN = đạt chuẩn chuyên sâu; Chứng chỉ quốc tế công nhận = chỉ học nền tảng; Lộ trình: Lực lượng BV ANM = 24 tháng | Quản trị Cấp 3–5 = 36 tháng!"
    },
    {
      id: "V2A-186",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "phu-dinh",
      question: "Theo Điều 25 và Điều 26 Nghị định số 333/2026/NĐ-CP về cơ sở tổ chức tập huấn và Mạng lưới các cơ sở tập huấn kiến thức, kỹ năng chuyên sâu về an ninh mạng, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Cơ sở tổ chức tập huấn kiến thức, kỹ năng chuyên sâu về an ninh mạng phải lưu trữ hồ sơ, tài liệu liên quan đến khóa tập huấn trong thời hạn tối thiểu 05 năm.",
        "Cơ sở tổ chức tập huấn có trách nhiệm gửi báo cáo kết quả tập huấn về Bộ Công an trong thời hạn 25 ngày làm việc kể từ ngày kết thúc khóa học (trừ cơ sở thuộc Bộ Quốc phòng báo cáo theo quy định của Bộ Quốc phòng).",
        "Việc được Bộ Công an chấp thuận tham gia Mạng lưới các cơ sở tập huấn kiến thức, kỹ năng chuyên sâu về an ninh mạng là điều kiện bắt buộc tiên quyết để một cơ sở hợp pháp được phép mở lớp tổ chức tập huấn.",
        "Bộ Công an xem xét hồ sơ và chấp thuận cho cơ sở tham gia Mạng lưới trong thời hạn 15 ngày làm việc kể từ ngày nhận đủ hồ sơ hợp lệ."
      ],
      answer: 2,
      citation: "Khoản 2 Điều 25 và Khoản 3 Điều 26 Nghị định số 333/2026/NĐ-CP",
      explanation: "Khoản 3 Điều 26 Nghị định 333/2026/NĐ-CP quy định rất rõ chi tiết chống nhầm lẫn: 'Bộ Công an xem xét hồ sơ và chấp thuận cho cơ sở tham gia Mạng lưới trong thời hạn 15 ngày làm việc kể từ ngày nhận đủ hồ sơ hợp lệ; việc chấp thuận tham gia Mạng lưới KHÔNG PHẢI LÀ ĐIỀU KIỆN BẮT BUỘC để cơ sở được tổ chức tập huấn.' Miễn cơ sở đáp ứng đủ 04 điều kiện tại Khoản 1 Điều 25 thì được tổ chức tập huấn.",
      distractorMap: {
        0: "Sai vì điểm b Khoản 2 Điều 25 quy định chính xác thời hạn lưu trữ hồ sơ khóa tập huấn tối thiểu là 05 năm.",
        1: "Sai vì điểm b Khoản 2 và Khoản 4 Điều 25 quy định chính xác thời hạn báo cáo kết quả về Bộ Công an trong 25 ngày làm việc sau kết thúc khóa học.",
        3: "Sai vì Khoản 3 Điều 26 quy định chính xác thời hạn xem xét chấp thuận tham gia Mạng lưới là 15 ngày làm việc."
      },
      memoryTip: "Đ25–26 NĐ 333: Lưu hồ sơ khóa học >= 05 năm | Báo cáo kết quả <= 25 ngày LV | Chấp thuận Mạng lưới <= 15 ngày LV (KHÔNG phải điều kiện bắt buộc để tổ chức tập huấn)!"
    },
    {
      id: "V2A-187",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tieu-tiet",
      question: "Cơ sở đào tạo B tuyển giảng viên và xét cấp chứng nhận tập huấn kiến thức, kỹ năng chuyên sâu về an ninh mạng cho một lớp quản trị viên hệ thống thông tin Cấp độ 3. Theo Điều 27 và Điều 28 Nghị định số 333/2026/NĐ-CP, tiêu chuẩn giảng viên và điều kiện cấp chứng nhận nào sau đây là CHÍNH XÁC?",
      options: [
        "Giảng viên bắt buộc có học vị tiến sĩ an ninh mạng và tối thiểu 05 năm kinh nghiệm giảng dạy đại học; học viên được cấp chứng nhận khi tham dự tối thiểu 70% thời lượng khóa học và chứng nhận do Bộ trưởng Bộ Công an trực tiếp ký, đóng dấu.",
        "Giảng viên trình độ đại học trở lên chuyên ngành phù hợp, có năng lực sư phạm và >= 03 năm kinh nghiệm an ninh mạng hoặc chứng chỉ phù hợp; học viên tham dự >= 80% thời lượng, đủ thực hành, đạt cuối khóa, do người đứng đầu cơ sở tập huấn ký cấp.",
        "Giảng viên chỉ cần có bằng cao đẳng công nghệ thông tin kèm 01 năm kinh nghiệm thực tiễn vận hành mạng; học viên chỉ cần đạt điểm bài kiểm tra trắc nghiệm cuối khóa mà không yêu cầu tỷ lệ chuyên cần tối thiểu hay hoàn thành bài thực hành.",
        "Giảng viên bắt buộc đáp ứng đồng thời cả 03 năm kinh nghiệm thực tiễn lẫn chứng chỉ quốc tế chuyên sâu về an ninh mạng; học viên tham dự đủ 90% thời lượng khóa học sẽ tự động được cấp chứng nhận hoàn thành mà không cần kiểm tra đánh giá cuối khóa."
      ],
      answer: 1,
      citation: "Điều 27 và Điều 28 Nghị định số 333/2026/NĐ-CP",
      explanation: "Điều 27 Nghị định 333/2026/NĐ-CP yêu cầu giảng viên có trình độ đại học trở lên chuyên ngành phù hợp (ANM, CNTT, điện tử – viễn thông hoặc chuyên ngành liên quan), có năng lực sư phạm và đáp ứng MỘT TRONG HAI điều kiện: ít nhất 03 năm kinh nghiệm thực tiễn ANM hoặc chứng chỉ chuyên môn phù hợp. Điều 28 quy định học viên được cấp chứng nhận khi đáp ứng ĐẦY ĐỦ 03 điều kiện: tham dự tối thiểu 80% thời lượng, hoàn thành đủ bài tập/thực hành, đạt kiểm tra cuối khóa; chứng nhận do người đứng đầu cơ sở tổ chức tập huấn ký, đóng dấu.",
      distractorMap: {
        0: "Sai cả yêu cầu học vị tiến sĩ/5 năm, sai tỷ lệ chuyên cần (đúng là >= 80%) và sai chủ thể ký chứng nhận (người đứng đầu cơ sở tập huấn ký, đóng dấu, rồi gửi thông tin về BCA cập nhật).",
        2: "Sai trình độ giảng viên (phải đại học trở lên) và bỏ mất 02 điều kiện bắt buộc của học viên (chuyên cần >= 80% và hoàn thành bài tập thực hành).",
        3: "Sai vì Khoản 2 Điều 27 chỉ yêu cầu 'một trong các điều kiện' (3 năm KN HOẶC chứng chỉ) và Khoản 1 Điều 28 bắt buộc phải đạt kiểm tra cuối khóa."
      },
      memoryTip: "Đ27–28 NĐ 333: Giảng viên = ĐH trở lên + Sư phạm + (>= 3 năm KN HOẶC chứng chỉ); Học viên = >= 80% thời lượng + Đủ bài tập thực hành + Đạt kiểm tra cuối khóa (Cơ sở tập huấn ký cấp)!"
    },
    {
      id: "V2A-188",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Ngày 10/8/2026 (trước ngày Nghị định số 333/2026/NĐ-CP có hiệu lực thi hành), một cơ quan chủ quản hệ thống thông tin quan trọng về an ninh quốc gia đã nộp hồ sơ đề nghị thẩm định an ninh mạng và được cơ quan có thẩm quyền tiếp nhận hợp lệ theo Nghị định số 53/2022/NĐ-CP nhưng đến ngày 20/8/2026 vẫn chưa có kết quả giải quyết. Theo Điều 30 và Điều 31 Nghị định số 333/2026/NĐ-CP, hồ sơ này được xử lý như thế nào?",
      options: [
        "Cơ quan có thẩm quyền bắt buộc trả lại toàn bộ hồ sơ đã tiếp nhận để chủ quản lập lại hồ sơ mới theo mẫu biểu của Nghị định số 333/2026/NĐ-CP và tính lại thời hạn thẩm định từ đầu.",
        "Hồ sơ bị đình chỉ giải quyết vô thời hạn cho đến khi Bộ Công an ban hành thông tư hướng dẫn hợp nhất toàn bộ biểu mẫu của Nghị định số 53/2022/NĐ-CP và Nghị định số 333/2026/NĐ-CP.",
        "Chủ quản hệ thống thông tin phải nộp bổ sung báo cáo đánh giá rủi ro theo Nghị định số 331/2026/NĐ-CP trong vòng 03 ngày làm việc thì hồ sơ mới được cơ quan thẩm quyền tiếp tục xem xét theo quy trình mới.",
        "Hồ sơ đã được cơ quan có thẩm quyền tiếp nhận hợp lệ theo Nghị định số 53/2022/NĐ-CP trước ngày 19/8/2026 mà chưa có kết quả thì tiếp tục được giải quyết theo Nghị định số 53/2022/NĐ-CP."
      ],
      answer: 3,
      citation: "Điều 30 và Điều 31 Nghị định số 333/2026/NĐ-CP",
      explanation: "Điều 30 Nghị định 333/2026/NĐ-CP quy định hiệu lực từ ngày 19/8/2026. Điều 31 (Điều khoản chuyển tiếp) quy định rõ: 'Hồ sơ đề nghị thẩm định an ninh mạng, hồ sơ đề nghị đánh giá điều kiện an ninh mạng đã được cơ quan có thẩm quyền tiếp nhận hợp lệ theo quy định của Nghị định số 53/2022/NĐ-CP trước ngày Nghị định này có hiệu lực thi hành mà chưa có kết quả giải quyết thì tiếp tục được giải quyết theo quy định của Nghị định số 53/2022/NĐ-CP.'",
      distractorMap: {
        0: "Sai vì Điều 31 cho phép tiếp tục giải quyết theo NĐ 53/2022/NĐ-CP để bảo đảm tính liên tục hành chính, không trả lại hồ sơ hợp lệ đã tiếp nhận.",
        1: "Sai vì Nghị định 333/2026 có hiệu lực trực tiếp từ 19/8/2026 kèm điều khoản chuyển tiếp rõ ràng tại Điều 31, không đình chỉ chờ thông tư.",
        2: "Sai vì không có quy định buộc nộp bổ sung hồ sơ trong 03 ngày làm việc để chuyển sang quy trình mới đối với hồ sơ đã tiếp nhận hợp lệ trước 19/8/2026."
      },
      memoryTip: "Đ30–31 NĐ 333: Hiệu lực 19/8/2026; Hồ sơ thẩm định/đánh giá điều kiện ANM đã tiếp nhận hợp lệ theo NĐ 53/2022 trước 19/8/2026 → tiếp tục giải quyết theo NĐ 53/2022!"
    },
    {
      id: "V2A-189",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: ["DOC18", "DOC19"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "luat-cu-moi",
      question: "Theo Điều 1, Điều 3 và Điều 4 Quyết định số 1964/QĐ-TTg ngày 12/10/2026 ban hành Chỉ số bảo đảm an ninh mạng, lộ trình triển khai hai giai đoạn và cơ quan đầu mối cấp trung ương, cấp tỉnh được quy định chính xác như thế nào?",
      options: [
        "Giai đoạn 2027–2028 thử nghiệm (sơ kết Quý II/2028, không xét thi đua); từ 2029 áp dụng chính thức (công bố trước tháng 5, tham khảo đánh giá cán bộ, công chức); Bộ Công an thường trực, Công an tỉnh là đầu mối tham mưu Ủy ban nhân dân tỉnh.",
        "Áp dụng chính thức ngay từ năm 2027 làm căn cứ bắt buộc xếp loại thi đua khen thưởng và trừ điểm cải cách hành chính các bộ, tỉnh; công bố xếp hạng định kỳ trước tháng 10 hằng năm; Bộ Khoa học và Công nghệ là cơ quan thường trực và Sở Khoa học và Công nghệ là đầu mối cấp tỉnh.",
        "Giai đoạn 2027–2029 triển khai thử nghiệm và tổ chức sơ kết vào Quý IV/2029; áp dụng chính thức từ năm 2030 trở đi nhưng tuyệt đối không công bố điểm số và mức xếp loại; Văn phòng Chính phủ là cơ quan thường trực theo dõi, tổng hợp Chỉ số.",
        "Giai đoạn 2027–2028 chỉ tổ chức thí điểm riêng tại 05 bộ, ngành trung ương mà không triển khai ở Ủy ban nhân dân cấp tỉnh; từ năm 2029 mới mở rộng ra các địa phương trên cả nước do Sở Nội vụ làm đầu mối tham mưu chấm điểm."
      ],
      answer: 0,
      citation: "Điều 1, Điều 3 và Điều 4 Quyết định số 1964/QĐ-TTg",
      explanation: "Quyết định 1964/QĐ-TTg thiết lập Chỉ số bảo đảm ANM hoàn toàn mới theo 02 giai đoạn: (1) 2027–2028: triển khai thử nghiệm tại các bộ, cơ quan, địa phương, sơ kết trong Quý II/2028, kết quả KHÔNG tổng hợp làm căn cứ xét thi đua khen thưởng hoặc đánh giá mức độ hoàn thành nhiệm vụ; (2) Từ năm 2029 trở đi: áp dụng chính thức (2029–2030 và định hướng tiếp theo), công bố xếp hạng định kỳ trước tháng 5 hằng năm, có thể tham khảo đánh giá cán bộ, công chức. Điều 4 giao Bộ Công an làm cơ quan thường trực và Công an tỉnh, thành phố làm đầu mối tham mưu UBND tỉnh.",
      distractorMap: {
        1: "Sai cả ba yếu tố: 2027–2028 là giai đoạn thử nghiệm không xét thi đua, công bố chính thức trước tháng 5 hằng năm, và cơ quan thường trực là Bộ Công an (đầu mối tỉnh là Công an tỉnh).",
        2: "Sai thời gian thử nghiệm (2027–2028, sơ kết Quý II/2028), sai cơ chế công bố (chính thức có công bố điểm số và mức xếp loại) và sai cơ quan thường trực.",
        3: "Sai phạm vi thí điểm (Điều 2 áp dụng cho các bộ, cơ quan, địa phương ngay giai đoạn 2027–2028) và sai đầu mối cấp tỉnh (Công an tỉnh, không phải Sở Nội vụ)."
      },
      memoryTip: "QĐ 1964/2026: Thử nghiệm 2027–2028 (sơ kết Q2/2028, KHÔNG xét thi đua) → Chính thức từ 2029 (công bố trước tháng 5, tham khảo đánh giá CBCC); Thường trực = Bộ Công an; Đầu mối tỉnh = Công an tỉnh!"
    },
    {
      id: "V2A-190",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét nền tảng tiêu chuẩn kỹ thuật và cấu trúc tổng thể của Chỉ số bảo đảm an ninh mạng tại Phụ lục I và Phụ lục II Quyết định số 1964/QĐ-TTg:\n(I) Việc xây dựng và triển khai Chỉ số lấy mức độ tuân thủ tiêu chuẩn TCVN 14423:2026 (An ninh mạng – Hệ thống thông tin – Yêu cầu cơ bản) làm cơ sở trọng tâm để đánh giá.\n(II) Cấu trúc tổng thể Chỉ số gồm 03 nhóm tiêu chí với 29 tiêu chí thành phần: Nhóm I (02 tiêu chí đánh giá chung, trọng số 20% trong bảng cấu trúc, áp dụng mọi HTTT), Nhóm II (18 tiêu chí đánh giá đặc thù, trọng số 80%, áp dụng HTTT Cấp độ 3 trở lên) và Nhóm III (09 tiêu chí phục vụ chỉ đạo, điều hành, trọng số 0%).\n(III) Nhóm III không sử dụng để tính toán Chỉ số vì kết quả đầu ra về sự cố, thiệt hại có thể chịu tác động của nhiều yếu tố khách quan, nên chỉ phục vụ công tác chỉ đạo, điều hành.\n(IV) Nhóm II áp dụng đồng loạt cho mọi hệ thống thông tin từ Cấp độ 1 đến Cấp độ 5 nhằm chấm điểm đồng nhất trên cả 20 tiêu chí của Nhóm I và Nhóm II.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (II) và (III).",
        "Chỉ (I), (II) và (III).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 2,
      citation: "Mục II, Mục III Phụ lục I và Phụ lục II Quyết định số 1964/QĐ-TTg",
      explanation: "(I) đúng theo Mục II Phụ lục I (TCVN 14423:2026); (II) đúng theo Mục III Phụ lục I và Bảng Phụ lục II (03 nhóm, 29 tiêu chí: Nhóm I = 2 tiêu chí trọng số 20%, Nhóm II = 18 tiêu chí trọng số 80%, Nhóm III = 9 tiêu chí trọng số 0%); (III) đúng theo phần Ý nghĩa Nhóm III Phụ lục II. (IV) sai vì Nhóm II chỉ áp dụng đối với hệ thống thông tin Cấp độ 3 trở lên (chủ quản HTTT Cấp độ 3 trở lên), không áp dụng cho Cấp độ 1 và Cấp độ 2.",
      distractorMap: {
        0: "Sai vì bỏ sót lý giải quan trọng về lý do Nhóm III có trọng số 0% không dùng để tính toán Chỉ số nêu tại (III).",
        1: "Sai vì bỏ sót cơ sở trọng tâm là tiêu chuẩn TCVN 14423:2026 tại Phụ lục I nêu ở (I).",
        3: "Sai vì nhận định (IV) sai phạm vi áp dụng của Nhóm II (chỉ áp dụng từ Cấp độ 3 trở lên)."
      },
      memoryTip: "Cấu trúc QĐ 1964 (TCVN 14423:2026): 3 nhóm = 29 tiêu chí | Nhóm I (2 TC, 20%, mọi HTTT) + Nhóm II (18 TC, 80%, Cấp 3+) + Nhóm III (9 TC, 0%, chỉ đạo điều hành)!"
    },
    {
      id: "V2A-191",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Cơ quan A tự đánh giá Nhóm I (Nhóm tiêu chí đánh giá chung) theo Phụ lục II và Phụ lục V Quyết định số 1964/QĐ-TTg cho một hệ thống thông tin Cấp độ 3: hệ thống đã được phê duyệt Hồ sơ đề xuất cấp độ (Tiêu chí I.1, trọng số 5), nhưng mới triển khai được 80% hạng mục trong phương án bảo đảm an ninh mạng đã được phê duyệt (Tiêu chí I.2, trọng số 10). Điểm chấm của Tiêu chí I.1, Tiêu chí I.2 và điểm tổng hợp Nhóm I (X_I) lần lượt là:",
      options: [
        "Tiêu chí I.1 đạt 3 điểm; Tiêu chí I.2 đạt 2 điểm (vì đã triển khai 80% hạng mục phương án được duyệt); điểm tổng hợp Nhóm I đạt X_I = 2,33 điểm.",
        "Tiêu chí I.1 đạt 3 điểm; Tiêu chí I.2 đạt 0 điểm (Nhóm I không có Mức 1, Mức 2, chưa đầy đủ ghi nhận Mức 0); X_I = (5×3 + 10×0)/15 = 1,00 điểm.",
        "Tiêu chí I.1 đạt 3 điểm; Tiêu chí I.2 đạt 1 điểm (mức cơ bản theo tỷ lệ triển khai); điểm Nhóm I đạt X_I = (3 + 1)/2 = 2,00 điểm theo bình quân không trọng số.",
        "Tiêu chí I.1 đạt 3 điểm; Tiêu chí I.2 đạt 2,40 điểm (quy đổi trực tiếp 80% của 3 điểm tối đa); điểm tổng hợp Nhóm I có trọng số đạt X_I = 2,60 điểm."
      ],
      answer: 1,
      citation: "Phụ lục II, Bước 3.1 Phụ lục III và Phụ lục V Quyết định số 1964/QĐ-TTg",
      explanation: "Theo phần Ý nghĩa Nhóm I (Phụ lục II) và bảng Phụ lục V Quyết định 1964/QĐ-TTg, hai tiêu chí thuộc Nhóm I đánh giá tuân thủ pháp luật nên KHÔNG có các mức trung gian (Mức 1, Mức 2): chỉ ghi nhận Mức 3 (3 điểm) khi đáp ứng đầy đủ, trường hợp chưa đáp ứng Mức 3 ghi nhận Mức 0 (0 điểm). Do đó I.1 = 3 điểm (trọng số 5), I.2 = 0 điểm (trọng số 10, vì mới triển khai 80% chưa đầy đủ). Áp dụng công thức Bước 3.1 Phụ lục III: X_I = (5×3 + 10×0)/(5 + 10) = 15/15 = 1,00 điểm.",
      distractorMap: {
        0: "Sai vì Nhóm I tại Phụ lục V không tồn tại Mức 1 hay Mức 2 trung gian; chưa triển khai đầy đủ phương án phải ghi nhận Mức 0 (0 điểm).",
        2: "Sai cả thang điểm của Nhóm I (không có Mức 1) lẫn công thức tính Nhóm I (phải tính bình quân cộng có trọng số 5 và 10, không phải chia đều).",
        3: "Sai vì Chỉ số chấm theo thang mức rời rạc (Mức 0 hoặc Mức 3 cho Nhóm I), không nhân tỷ lệ phần trăm 80% × 3 điểm."
      },
      memoryTip: "Bẫy cực hay Nhóm I (Phụ lục V QĐ 1964): Chỉ có Mức 0 (0đ) hoặc Mức 3 (3đ) — KHÔNG có Mức 1, 2! Trọng số I.1 = 5, I.2 = 10 → Thiếu 1% phương án = 0 điểm I.2!"
    },
    {
      id: "V2A-192",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo nguyên tắc tự đánh giá, chấm điểm tại Bước 2 Phụ lục III Quyết định số 1964/QĐ-TTg, khẳng định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Để nội dung đánh giá được ghi nhận đạt Mức 1, Mức 2 hay Mức 3, bắt buộc phải có thuyết minh về thực trạng đáp ứng và các tài liệu, bằng chứng chứng minh kèm theo; thiếu thuyết minh hoặc thiếu bằng chứng thuộc mức nào thì không ghi nhận đạt mức đó.",
        "Đối với hệ thống thông tin triển khai trên hạ tầng dùng chung, đơn vị vận hành hạ tầng đánh giá các tiêu chí thuộc phạm vi hạ tầng dùng chung, đơn vị vận hành hệ thống thông tin đánh giá các tiêu chí còn lại, và chủ quản hệ thống tổng hợp kết quả báo cáo.",
        "Đối với hệ thống thông tin sử dụng dịch vụ điện toán đám mây, nếu nhà cung cấp không cung cấp được tài liệu minh chứng từng mức nhưng có chứng nhận đáp ứng tiêu chuẩn khác bao hàm nội dung đó thì được đánh giá đạt mức tương ứng.",
        "Đối với các nội dung không áp dụng cho hệ thống thông tin, dù tại thời điểm đánh giá cơ quan chưa có thuyết minh phạm vi loại trừ hay bằng chứng chứng minh thì vẫn được tự động loại ra khỏi mẫu số tính điểm bình quân."
      ],
      answer: 3,
      citation: "Bước 2 Phụ lục III Quyết định số 1964/QĐ-TTg",
      explanation: "Bước 2 Phụ lục III Quyết định 1964/QĐ-TTg quy định chặt chẽ để chống việc lạm dụng 'không áp dụng': chỉ không chấm điểm đối với nội dung không áp dụng nếu cơ quan có thuyết minh rõ ràng về phạm vi loại trừ và cung cấp tài liệu, bằng chứng chứng minh; 'Trường hợp chưa có thuyết minh hoặc tài liệu, bằng chứng nêu trên tại thời điểm đánh giá, nội dung đánh giá tương ứng được tạm ghi nhận ở Mức 0 cho kỳ đánh giá đó.'",
      distractorMap: {
        0: "Sai vì nguyên tắc bắt buộc đủ cả thuyết minh thực trạng và bằng chứng chứng minh cho từng mức được quy định chính xác tại Bước 2 Phụ lục III.",
        1: "Sai vì cơ chế phân vai đánh giá trên hạ tầng dùng chung được quy định chính xác tại gạch đầu dòng cuối Bước 2 Phụ lục III.",
        2: "Sai vì cơ chế công nhận chứng nhận tiêu chuẩn bao hàm đối với dịch vụ điện toán đám mây được quy định chính xác tại Bước 2 Phụ lục III."
      },
      memoryTip: "Bước 2 PL III QĐ 1964: Muốn loại trừ 'không áp dụng' → PHẢI có thuyết minh + bằng chứng; thiếu bằng chứng loại trừ → tạm tính Mức 0!"
    },
    {
      id: "V2A-193",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một hệ thống thông tin Cấp độ 3 của cơ quan A sau khi tổng hợp điểm Nhóm I và Nhóm II đạt điểm tổng hợp X_TH = 2,82 điểm; không có tiêu chí nào bằng 0 điểm, nhưng có 01 tiêu chí (II.16 Phát triển ứng dụng an toàn) chỉ đạt 1,60 điểm. Căn cứ Bước 4 Phụ lục III Quyết định số 1964/QĐ-TTg, Mức trưởng thành của hệ thống thông tin này được xác định là:",
      options: [
        "Mức 2 – Trạng thái chủ động, vì đạt Mức 1 và X_TH >= 2,1, nhưng không đạt Mức 3 do có tiêu chí dưới 2 điểm.",
        "Mức 3 – Trạng thái thích ứng, vì điểm tổng hợp X_TH = 2,82 đã vượt xa ngưỡng 2,70 và không có tiêu chí nào dưới mức 1,50 điểm.",
        "Mức 1 – Trạng thái phản ứng, vì bất kỳ hệ thống thông tin nào tồn tại tiêu chí dưới 2 điểm đều không đủ điều kiện xét đạt Mức 2.",
        "Mức 0 – Trạng thái phơi nhiễm, vì hệ thống có ít nhất một tiêu chí thuộc Nhóm II chưa đạt Mức 2 trở lên trong kỳ tự đánh giá."
      ],
      answer: 0,
      citation: "Bước 4 Phụ lục III Quyết định số 1964/QĐ-TTg",
      explanation: "Bảng tiêu chí xác định 04 Mức trưởng thành HTTT tại Bước 4 Phụ lục III QĐ 1964/QĐ-TTg quy định: Mức 0 (Phơi nhiễm): không đạt Mức 1; Mức 1 (Phản ứng): X_TH >= 1,4 và không có tiêu chí nào bằng 0; Mức 2 (Chủ động): đạt Mức 1 và X_TH >= 2,1; Mức 3 (Thích ứng): đạt Mức 2, X_TH >= 2,7 và KHÔNG có tiêu chí nào có điểm dưới 2. Vì tiêu chí II.16 = 1,60 < 2 nên hệ thống không đạt Mức 3, chỉ xếp Mức 2 – Trạng thái chủ động.",
      distractorMap: {
        1: "Sai vì bỏ qua điều kiện chặn dưới của Mức 3 tại Bước 4 Phụ lục III là 'Không có tiêu chí nào có điểm dưới 2' (1,60 < 2).",
        2: "Sai vì Mức 2 chỉ đòi hỏi đạt Mức 1 (không tiêu chí nào bằng 0) và X_TH >= 2,1, chưa đòi hỏi mọi tiêu chí >= 2.",
        3: "Sai vì hệ thống có X_TH = 2,82 >= 1,4 và không có tiêu chí nào bằng 0 nên chắc chắn đã vượt Mức 0 và Mức 1."
      },
      memoryTip: "4 Mức trưởng thành HTTT (PL III QĐ 1964): M1 (Phản ứng): >= 1.4 & không TC = 0 | M2 (Chủ động): đạt M1 & >= 2.1 | M3 (Thích ứng): đạt M2 & >= 2.7 & không TC < 2!"
    },
    {
      id: "V2A-194",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Ủy ban nhân dân tỉnh X tổng hợp đánh giá Chỉ số bảo đảm an ninh mạng cấp địa phương theo Phụ lục IV Quyết định số 1964/QĐ-TTg cho 120 hệ thống thông tin trực thuộc (gồm 60 hệ thống Cấp độ 2 và 60 hệ thống Cấp độ 3), trong đó không có hệ thống nào đạt Mức 0, có 06 hệ thống đạt Mức 1 đã được ngăn cách an ninh mạng phù hợp và điểm tổng hợp sau nhân hệ số quy mô K đạt 2,78 điểm. Hệ số quy mô K và mức xếp loại của Ủy ban nhân dân tỉnh X là:",
      options: [
        "Tổng quy mô S = 120 (tính bằng tổng số lượng hệ thống) nên hệ số quy mô K = 1,00; xếp loại Mức 2 vì vẫn còn 06 hệ thống ở dưới Mức 2.",
        "Tổng quy mô S = 300 nên hệ số quy mô K = 1,00 (do mốc S = 300 thuộc nhóm đầu tiên); xếp loại Mức 3 vì đạt điểm tổng >= 2,70 và tỷ lệ dưới Mức 2 là 5%.",
        "Tổng quy mô S = 300 nên K = 1,05; xếp loại Mức 3 vì đạt Mức 2, X_TH >= 2,70 và tỷ lệ dưới Mức 2 là 5% (<= 10%) đã ngăn cách rủi ro.",
        "Tổng quy mô S = 300 nên hệ số quy mô K = 1,10; xếp loại Mức 1 vì điều kiện Mức 3 cấp cơ quan cấm tuyệt đối mọi hệ thống trực thuộc dưới Mức 2."
      ],
      answer: 2,
      citation: "Bước 4, Bước 5 và Bước 6 Phụ lục IV Quyết định số 1964/QĐ-TTg",
      explanation: "Theo Bước 4 Phụ lục IV QĐ 1964/QĐ-TTg, hệ số cấp độ w_i lần lượt là 1, 2, 3, 4, 5 cho Cấp độ 1..5 → S = 60×2 + 60×3 = 120 + 180 = 300. Bảng quy đổi hệ số quy mô K: S < 300 → K = 1,0; 300 <= S < 500 → K = 1,05; S >= 500 → K = 1,10 → với S = 300 thì K = 1,05. Theo Bước 6, Mức 3 cấp cơ quan yêu cầu: đạt Mức 2 (không có HTTT Mức 0, X_TH >= 2,1), X_TH >= 2,7, và không quá 10% số hệ thống dưới Mức 2 có biện pháp ngăn cách/cô lập rủi ro (6/120 = 5% <= 10%) → đạt Mức 3!",
      distractorMap: {
        0: "Sai cả cách tính S (phải nhân hệ số cấp độ w_i, không lấy số lượng 120) lẫn điều kiện Mức 3 cấp cơ quan (cho phép không quá 10% hệ thống dưới Mức 2 có biện pháp ngăn cách).",
        1: "Sai giá trị K tại mốc biên S = 300: bảng Phụ lục IV quy định '300 <= S < 500' ứng với K = 1,05 (dấu '=' nằm ở bậc 1,05, không phải 1,00).",
        3: "Sai cả giá trị K (K = 1,10 chỉ khi S >= 500) lẫn nhầm điều kiện Mức 3 của từng HTTT sang Mức 3 cấp cơ quan."
      },
      memoryTip: "Phụ lục IV QĐ 1964 (cấp cơ quan): S = Σ(cấp độ); S<300 → K=1.0 | 300<=S<500 → K=1.05 | S>=500 → K=1.10; Mức 3 cơ quan cho phép <= 10% HTTT dưới Mức 2 (phải ngăn cách/cô lập)!"
    },
    {
      id: "V2A-195",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các yêu cầu định kỳ trong Tiêu chí II.1 (Quản lý rủi ro an ninh mạng) và Tiêu chí II.2 (Quản lý tài sản phần cứng) tại Phụ lục VI Quyết định số 1964/QĐ-TTg:\n(I) Hoạt động xác định rủi ro định kỳ và tần suất đánh giá, cải thiện hiệu quả biện pháp kiểm soát rủi ro (II.1.2.3 và II.1.4.2) yêu cầu đạt Mức 3 với tần suất: Cấp độ 3 tối thiểu 01 lần/năm; Cấp độ 4 trở lên tối thiểu 01 lần/06 tháng.\n(II) Thời hạn thông báo cho các bên liên quan về thay đổi quan trọng liên quan đến rủi ro (II.1.6.2) phân theo 03 mức: Mức 1 trong vòng 07 ngày; Mức 2 trong vòng 03 ngày; Mức 3 trong vòng 24 giờ kể từ khi phát hiện thay đổi.\n(III) Tần suất thực hiện quy trình phát hiện, xử lý tài sản phần cứng trái phép (II.2.2.1) và rà soát nhật ký DHCP cập nhật danh sách tài sản (II.2.5.2) là: Cấp độ 3 tối thiểu 01 lần/06 tháng; Cấp độ 4 tối thiểu 01 lần/01 quý; Cấp độ 5 tối thiểu 01 lần/01 tháng.\n(IV) Yêu cầu kiểm tra bảo đảm dữ liệu không thể khôi phục sau khi xóa trên máy chủ thanh lý (II.2.6.4) áp dụng bắt buộc cho cả hệ thống thông tin Cấp độ 3 và Cấp độ 4.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (III).",
        "Chỉ (I), (II) và (III).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 1,
      citation: "Tiêu chí II.1 và Tiêu chí II.2 Phụ lục VI Quyết định số 1964/QĐ-TTg",
      explanation: "(I) đúng theo II.1.2.3 và II.1.4.2; (II) đúng theo II.1.6.2 (7 ngày / 3 ngày / 24 giờ); (III) đúng theo II.2.2.1 và II.2.5.2 (Cấp 3: 6 tháng, Cấp 4: 1 quý, Cấp 5: 1 tháng). (IV) sai vì mục II.2.6.4 ghi chú rõ '(áp dụng đối với hệ thống thông tin cấp độ 5)', không bắt buộc với Cấp độ 3 và Cấp độ 4.",
      distractorMap: {
        0: "Sai vì bỏ sót thang 03 mức thông báo thay đổi rủi ro quan trọng (07 ngày – 03 ngày – 24 giờ) tại II.1.6.2 nêu ở (II).",
        2: "Sai vì bỏ sót tần suất xác định và cải thiện kiểm soát rủi ro tại (I) và chọn nhầm phạm vi áp dụng của II.2.6.4 tại (IV).",
        3: "Sai vì nhận định (IV) mở rộng sai phạm vi áp dụng của II.2.6.4 (chỉ áp dụng cho Cấp độ 5)."
      },
      memoryTip: "PL VI QĐ 1964: Rủi ro (C3: 1 năm / C4+: 6 tháng); Báo thay đổi rủi ro (M1: 7 ngày / M2: 3 ngày / M3: 24h); Phần cứng trái phép & DHCP (C3: 6 tháng / C4: quý / C5: tháng)!"
    },
    {
      id: "V2A-196",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: ["DOC17", "DOC19"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Tiêu chí II.4 (Quản lý tài sản thông tin) tại Phụ lục VI Quyết định số 1964/QĐ-TTg, quy định nào sau đây là CHÍNH XÁC về phân cấp mức độ nhạy cảm của tài sản thông tin và yêu cầu mã hóa, bảo vệ dữ liệu theo cấp độ hệ thống?",
      options: [
        "Tài sản thông tin được phân làm 03 mức nhạy cảm (Công khai, Nội bộ, Bí mật nhà nước); yêu cầu mã hóa tối thiểu 02 lần khi truyền qua môi trường mạng chỉ áp dụng riêng cho hệ thống thông tin Cấp độ 5.",
        "Tài sản thông tin được phân làm 05 mức nhạy cảm tương ứng trực tiếp 05 cấp độ hệ thống thông tin; yêu cầu sử dụng thiết bị phần cứng chuyên dụng để mã hóa và giải mã áp dụng từ hệ thống Cấp độ 3 trở lên.",
        "Tài sản thông tin được phân làm 04 mức nhạy cảm; giải pháp phòng chống thất thoát dữ liệu (DLP) chỉ áp dụng bắt buộc đối với dữ liệu công khai và dữ liệu nội bộ lưu trữ trên các hệ thống Cấp độ 3.",
        "Phân 04 mức nhạy cảm (Công khai, Nội bộ, Hạn chế truy cập, Bí mật nhà nước); mã hóa >= 02 lần khi truyền và giải pháp phòng chống thất thoát dữ liệu áp dụng từ Cấp độ 4+; phần cứng mã hóa chuyên dụng cho Cấp độ 5."
      ],
      answer: 3,
      citation: "Mục II.4.1.2, II.4.4.4, II.4.4.6 và II.4.8.1 Phụ lục VI Quyết định số 1964/QĐ-TTg",
      explanation: "Tiêu chí II.4 Phụ lục VI QĐ 1964/QĐ-TTg quy định rõ: II.4.1.2 gồm 04 mức nhạy cảm (Mức 1: Công khai; Mức 2: Nội bộ; Mức 3: Hạn chế truy cập; Mức 4: Bí mật nhà nước); II.4.4.4 yêu cầu mã hóa tối thiểu 02 lần khi truyền qua mạng và II.4.8.1 yêu cầu giải pháp phòng chống thất thoát dữ liệu (cho dữ liệu nhạy cảm mức 3+ và dữ liệu quan trọng) áp dụng đối với HTTT Cấp độ 4 trở lên; II.4.4.6 yêu cầu thiết bị phần cứng chuyên dụng mã hóa/giải mã áp dụng đối với HTTT Cấp độ 5.",
      distractorMap: {
        0: "Sai vì bỏ sót Mức 3 (Hạn chế truy cập) trong 04 mức nhạy cảm và sai phạm vi mã hóa 02 lần (áp dụng từ Cấp độ 4 trở lên, không chỉ Cấp độ 5).",
        1: "Sai số mức nhạy cảm (04 mức, không phải 05) và sai phạm vi thiết bị phần cứng chuyên dụng mã hóa/giải mã (chỉ áp dụng cho Cấp độ 5).",
        2: "Sai đối tượng của giải pháp phòng chống thất thoát dữ liệu (áp dụng cho dữ liệu nhạy cảm mức 3 trở lên và dữ liệu quan trọng trên HTTT Cấp độ 4 trở lên)."
      },
      memoryTip: "Tiêu chí II.4 QĐ 1964: 4 mức nhạy cảm (Công khai – Nội bộ – Hạn chế truy cập – BMNN); Cấp 4+ = Mã hóa >= 2 lần + DLP; Cấp 5 = Phần cứng chuyên dụng mã hóa/giải mã!"
    },
    {
      id: "V2A-197",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: ["DOC17"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các thông số kỹ thuật cấu hình an toàn và quản lý tài khoản tại Tiêu chí II.5 và Tiêu chí II.6 Phụ lục VI Quyết định số 1964/QĐ-TTg:\n(I) Cấu hình tự động khóa phiên sau thời gian không sử dụng (II.5.2.1): máy tính người dùng và phần mềm nghiệp vụ xử lý dữ liệu quan trọng không quá 15 phút; phiên quản trị phần mềm, máy chủ, thiết bị mạng, IoT và thiết bị di động không quá 05 phút.\n(II) Quy định mật khẩu an toàn (II.6.2.2): hệ thống có MFA tối thiểu 08 ký tự; hệ thống không có MFA tối thiểu 14 ký tự (đủ chữ thường, hoa, đặc biệt, số); tài khoản quản trị dùng MFA, đổi định kỳ tối thiểu 01 lần/02 tháng và không trùng 10 mật khẩu trước đó.\n(III) Quy định quản lý tài khoản (II.6.3.1): xóa hoặc vô hiệu hóa tài khoản không hoạt động sau 45 ngày hoặc ngay khi có thay đổi nhân sự quản lý tài khoản.\n(IV) Quy định kiểm soát truy cập (II.6.4.1): không yêu cầu xác thực đa nhân tố (MFA) đối với truy cập của đối tác/bên thứ ba từ Internet miễn là tài khoản đó chỉ có quyền đọc dữ liệu.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III).",
        "Chỉ (I) và (II).",
        "Chỉ (II), (III) và (IV).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 0,
      citation: "Mục II.5.2.1, II.6.2.2, II.6.3.1 và II.6.4.1 Phụ lục VI Quyết định số 1964/QĐ-TTg",
      explanation: "(I) đúng theo II.5.2.1 (15 phút cho máy tính người dùng/phần mềm nghiệp vụ; 05 phút cho phiên quản trị/máy chủ/mạng/IoT/di động); (II) đúng theo II.6.2.2 (MFA >= 8 ký tự, không MFA >= 14 ký tự, quản trị đổi 1 lần/2 tháng, không trùng 10 mật khẩu cũ); (III) đúng theo II.6.3.1 (vô hiệu hóa sau 45 ngày không hoạt động). (IV) sai vì II.6.4.1 bắt buộc xác thực đa nhân tố (MFA) đối với truy cập từ bên ngoài tổ chức, từ đối tác/bên thứ ba, từ Internet và truy cập tài khoản quản trị hệ thống.",
      distractorMap: {
        1: "Sai vì bỏ sót ngưỡng thời gian vô hiệu hóa tài khoản không hoạt động sau 45 ngày rất dễ kiểm tra tại II.6.3.1 nêu ở (III).",
        2: "Sai vì bỏ sót ngưỡng tự động khóa phiên 15 phút / 05 phút tại (I) và chọn nhầm nhận định bỏ qua MFA với đối tác/Internet ở (IV).",
        3: "Sai vì nhận định (IV) vi phạm yêu cầu MFA bắt buộc đối với truy cập từ bên ngoài, đối tác và Internet tại II.6.4.1."
      },
      memoryTip: "Thông số vàng II.5–II.6 QĐ 1964: Khóa phiên 15p (user) / 5p (admin/mobile); Mật khẩu >= 8 (MFA) / >= 14 (no MFA), admin đổi 2 tháng/lần, không trùng 10 lần cũ; Ngưng hoạt động 45 ngày → khóa!"
    },
    {
      id: "V2A-198",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: ["DOC19", "DOC20"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các thông số bắt buộc về quản lý nhật ký (Tiêu chí II.8), sao lưu khôi phục (Tiêu chí II.11) và hạ tầng mạng (Tiêu chí II.12) tại Phụ lục VI Quyết định số 1964/QĐ-TTg:\n(I) Không gian lưu trữ nhật ký an ninh mạng tối thiểu (II.8.1.1) là: Cấp độ 3 tối thiểu 03 tháng; Cấp độ 4 tối thiểu 06 tháng; Cấp độ 5 tối thiểu 12 tháng.\n(II) Bảo vệ bản sao lưu dữ liệu (II.11.3.1) áp dụng quy tắc sao lưu 3-2-1 hoặc tương đương; hệ thống Cấp độ 5 phải duy trì ít nhất 02 kết nối mạng từ hệ thống sao lưu dự phòng chính đến hệ thống sao lưu dự phòng phụ (II.11.4.3).\n(III) Hệ thống Cấp độ 4 trở lên phải thiết kế mạng theo nguyên tắc Zero Trust phân đoạn vi mô (II.12.1.2) và duy trì ít nhất 02 hướng kết nối mạng Internet quốc tế từ các nhà cung cấp dịch vụ trong nước có hạ tầng khác nhau (II.12.2.1); hệ thống Cấp độ 5 có phương án dự phòng ở vị trí địa lý cách nhau tối thiểu 30 km.\n(IV) Đối với hệ thống thông tin Cấp độ 4 trở lên, tài nguyên dành riêng cho công tác quản trị (II.12.8.1) phải kết nối trực tiếp ra mạng Internet công cộng để quản trị viên tiện truy cập mọi lúc, mọi nơi.\nTổ hợp các nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II).",
        "Chỉ (II) và (III).",
        "Chỉ (I), (II) và (III).",
        "(I), (II), (III) và (IV)."
      ],
      answer: 2,
      citation: "Mục II.8.1.1, II.11.3.1, II.11.4.3, II.12.1.2, II.12.2.1 và II.12.8.1 Phụ lục VI Quyết định số 1964/QĐ-TTg",
      explanation: "(I) đúng theo II.8.1.1 (lưu nhật ký: Cấp 3 = 3 tháng, Cấp 4 = 6 tháng, Cấp 5 = 12 tháng); (II) đúng theo II.11.3.1 (quy tắc 3-2-1) và II.11.4.3 (>= 2 kết nối giữa sao lưu chính và phụ cho Cấp 5); (III) đúng theo II.12.1.2 (Zero Trust cho Cấp 4+) và II.12.2.1 (>= 2 hướng Internet quốc tế từ ISP hạ tầng khác nhau cho Cấp 4+; dự phòng địa lý cách >= 30 km cho Cấp 5). (IV) sai vì II.12.8.1 yêu cầu tài nguyên dành riêng cho công tác quản trị phải phân tách với mạng chính và KHÔNG kết nối với Internet.",
      distractorMap: {
        0: "Sai vì bỏ sót bộ tiêu chuẩn kỹ thuật đặc trưng của Cấp độ 4+ và Cấp độ 5 (Zero Trust, 2 hướng Internet, dự phòng cách >= 30 km) tại (III).",
        1: "Sai vì bỏ sót ba mốc lưu trữ nhật ký an ninh mạng (3 tháng – 6 tháng – 12 tháng) quy định tại II.8.1.1 nêu ở (I).",
        3: "Sai vì nhận định (IV) trái ngược hoàn toàn II.12.8.1 vốn yêu cầu vùng tài nguyên quản trị KHÔNG kết nối Internet."
      },
      memoryTip: "Thông số II.8–II.12 QĐ 1964: Nhật ký (C3: 3th / C4: 6th / C5: 12th) | Sao lưu 3-2-1 | Cấp 4+: Zero Trust + >= 2 ISP khác hạ tầng + Vùng quản trị KHÔNG Internet | Cấp 5: Dự phòng cách >= 30 km!"
    },
    {
      id: "V2A-199",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Đối chiếu các Tiêu chí II.13, II.16, II.18 tại Phụ lục VI và Nhóm III (09 tiêu chí phục vụ chỉ đạo, điều hành) tại Phụ lục VII Quyết định số 1964/QĐ-TTg, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Tiêu chí II.13 (Giám sát phòng thủ an ninh mạng, bao gồm triển khai SIEM và tổ chức trực giám sát 24/7) áp dụng đối với hệ thống thông tin Cấp độ 4 trở lên.",
        "Khi thống kê Tiêu chí III.9 (Thiệt hại tài chính do các sự cố an ninh mạng gây ra trên tổng ngân sách chi bảo đảm an ninh mạng), cơ quan phải tính gộp cả thiệt hại uy tín, thiệt hại thương hiệu và thiệt hại cơ hội kinh doanh ước tính.",
        "Trong Tiêu chí II.16.1.3 (phần mềm phát triển thuê khoán), trường hợp nhà phát triển không thể cung cấp mã nguồn phần mềm thì chủ quản yêu cầu cung cấp chứng chỉ đánh giá an toàn độc lập hoặc thực hiện kiểm thử xâm nhập, giám sát rủi ro thay thế và ký cam kết chịu trách nhiệm pháp lý.",
        "Trong 09 tiêu chí Nhóm III tại Phụ lục VII, chỉ có 02 tiêu chí thuận (III.1 và III.2) và 07 tiêu chí nghịch (III.3 đến III.9); số liệu thống kê của chủ quản từ III.2 đến III.8 không được ít hơn số liệu do cơ quan chức năng ghi nhận."
      ],
      answer: 1,
      citation: "Tiêu chí II.13, II.16.1.3 Phụ lục VI và Tiêu chí III.1–III.9 Phụ lục VII Quyết định số 1964/QĐ-TTg",
      explanation: "Tại Tiêu chí III.9 Phụ lục VII Quyết định 1964/QĐ-TTg quy định rạch ròi phạm vi tính Thiệt hại tài chính: Bao gồm chi phí điều tra, ứng cứu, khôi phục hệ thống/dữ liệu, thuê chuyên gia, mua sắm thay thế, đền bù hợp đồng/phạt tiền; và KHÔNG BAO GỒM: thiệt hại uy tín, thiệt hại thương hiệu, thiệt hại cơ hội kinh doanh, các khoản ước tính không có căn cứ chứng minh. Do đó nhận định tính gộp thiệt hại uy tín, thương hiệu và cơ hội kinh doanh là sai.",
      distractorMap: {
        0: "Sai vì tiêu đề Tiêu chí II.13 Phụ lục VI ghi chính xác '(áp dụng đối với hệ thống thông tin cấp độ 4 trở lên)'.",
        2: "Sai vì cơ chế thay thế khi bên thuê khoán không thể bàn giao mã nguồn được quy định chính xác tại Mục II.16.1.3 Phụ lục VI.",
        3: "Sai vì Phụ lục VII phân loại chính xác 02 tiêu chí thuận (III.1, III.2), 07 tiêu chí nghịch (III.3–III.9) và ràng buộc số liệu chủ quản không ít hơn số liệu cơ quan chức năng."
      },
      memoryTip: "Tiêu chí III.9 (PL VII QĐ 1964): Thiệt hại tài chính = Chi phí thực (ứng cứu, khôi phục, thay thế, phạt/đền bù); KHÔNG GỒM uy tín, thương hiệu, cơ hội kinh doanh, ước tính vô căn cứ!"
    },
    {
      id: "V2A-200",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: ["DOC15", "DOC16", "DOC17", "DOC18", "DOC19", "DOC20"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "Đặt trong tổng thể kiến trúc pháp lý mới về dữ liệu và an ninh mạng giai đoạn 2025–2026 (gồm Nghị định 194/2025, Nghị định 278/2025, Quyết định 2439/QĐ-TTg, Luật An ninh mạng 116/2025, Nghị định 331/2026, Nghị định 333/2026 và Quyết định 1964/QĐ-TTg), chuỗi khớp nối đồng bộ nào sau đây phản ánh CHÍNH XÁC nhất cấu trúc quản trị số mới tại một địa phương?",
      options: [
        "Mọi kết nối chia sẻ dữ liệu bắt buộc vẫn thực hiện theo Nghị định 47/2020/NĐ-CP qua thỏa thuận song phương; bảo vệ hệ thống thông tin áp dụng song song Luật ATTTM 2015 và Luật ANM 2018; còn Chỉ số bảo đảm an ninh mạng giai đoạn 2027–2028 dùng để cắt giảm trực tiếp ngân sách các tỉnh xếp loại thấp.",
        "Sở KH&CN cấp tỉnh chủ trì toàn bộ chuỗi quản trị từ ban hành Từ điển dữ liệu dùng chung quốc gia, thẩm định hệ thống thông tin Cấp độ 4–5 cho đến làm cơ quan đầu mối thường trực chấm điểm Chỉ số bảo đảm an ninh mạng giai đoạn 2027–2030 trên toàn địa bàn.",
        "Hệ thống thông tin Cấp độ 3 thuê Điện toán đám mây buộc phải tách biệt vật lý hoàn toàn thiết bị mạng chính; ngân sách bảo vệ an ninh mạng bố trí tối thiểu 10% tổng kinh phí dự án chuyển đổi số; và toàn bộ nhật ký hệ thống chỉ yêu cầu lưu trữ tối thiểu 06 tháng.",
        "Dữ liệu kết nối bắt buộc qua NDOP và Agent Node theo Từ điển dữ liệu và Kiến trúc an toàn 8 lớp; hệ thống phân 5 cấp độ (>= 15% kinh phí dự án, giám sát về Trung tâm ANM, báo cáo sự cố 72h/24h/ngay lập tức) và đo lường bằng Chỉ số 03 nhóm – 29 tiêu chí."
      ],
      answer: 3,
      citation: "Tổng hợp liên văn bản Nghị định 194/2025/NĐ-CP; Nghị định 278/2025/NĐ-CP; Quyết định 2439/QĐ-TTg; Luật 116/2025/QH15; Nghị định 331/2026/NĐ-CP; Nghị định 333/2026/NĐ-CP và Quyết định 1964/QĐ-TTg",
      explanation: "Khung pháp lý mới 2025–2026 kết nối chặt chẽ giữa HP3 (Hệ sinh thái Dữ liệu) và HP4 (An ninh mạng): NĐ 278/2025 (thay thế NĐ 47/2020) + QĐ 2439/QĐ-TTg chuẩn hóa kết nối bắt buộc qua NDOP/Agent Node, Từ điển DL dùng chung và Kiến trúc an toàn dữ liệu 8 lớp; Luật ANM 116/2025 (hợp nhất Luật ATTTM 2015 + Luật ANM 2018) + NĐ 331/2026 + NĐ 333/2026 chuẩn hóa 5 cấp độ, sàn ngân sách >= 15%, kết nối giám sát SOC tập trung, báo cáo sự cố 72h/24h/ngay lập tức; QĐ 1964/QĐ-TTg lượng hóa năng lực qua Chỉ số 03 nhóm – 29 tiêu chí (TCVN 14423:2026).",
      distractorMap: {
        0: "Sai cả ba trụ cột: NĐ 47/2020 đã hết hiệu lực, Luật ATTTM 2015 và Luật ANM 2018 đã hết hiệu lực từ 01/7/2026, và giai đoạn 2027–2028 là thử nghiệm không dùng xét thi đua/xử phạt.",
        1: "Sai thẩm quyền: Từ điển DLQG, thẩm định Cấp độ 4–5 và cơ quan thường trực Chỉ số bảo đảm ANM đều thuộc thẩm quyền chủ trì của Bộ Công an (đầu mối tỉnh là Công an tỉnh).",
        2: "Sai cả ba thông số kỹ thuật: Cấp độ 3 trên Cloud tách biệt lô-gic (Cấp 5 mới tách vật lý), sàn kinh phí ANM mới là tối thiểu 15%, và nhật ký hệ thống ANM lưu tối thiểu 12 tháng theo NĐ 333."
      },
      memoryTip: "Bức tranh tổng thể 2025–2026: NĐ 278 + QĐ 2439 (NDOP + AGN + 8 lớp an toàn DL) ↔ Luật 116 + NĐ 331 + NĐ 333 (5 cấp độ + >=15% NS + SOC + 72h/24h/ngay) ↔ QĐ 1964 (3 nhóm – 29 tiêu chí)!"
    }
  ]
});
