window.EXAM_SETS = window.EXAM_SETS || [];

window.EXAM_SETS.push({
  id: "v2-de-2",
  number: 7,
  round: 2,
  tier: "danh-do",
  title: "Vòng 2 – Đề Nâng cao 2 (V2-B)",
  subtitle: "200 câu nâng cao tương đương chuyên ngành CNTT (Phủ đều 14 văn bản)",
  description: "Đề tương đương số 2 đối chiếu nguyên văn 14 PDF chính thống Vòng 2, tập trung sâu vào ngoại lệ, phụ lục kỹ thuật, xuyên biên giới, kiểm toán dữ liệu, định danh IP, Chỉ số ANM và tình huống xuyên văn bản.",
  moduleIds: ["HP2", "HP3", "HP4"],
  recommendedMinutes: 120,
  questions: [
    {
      id: "V2B-001",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 3 Luật Chuyển đổi số số 148/2025/QH15, điểm phân biệt cốt lõi giữa khái niệm \"Số hóa\" và \"Số hóa quy trình\" là gì?",
      options: [
        "Số hóa áp dụng riêng cho hồ sơ giấy hành chính, còn số hóa quy trình chỉ áp dụng cho dây chuyền công nghiệp tự động hóa",
        "Số hóa là tái cấu trúc mô hình quản trị toàn diện, còn số hóa quy trình là chuyển đổi thông tin từ dạng vật lý sang dữ liệu số",
        "Số hóa là chuyển đổi từ dạng vật lý hoặc tương tự sang dữ liệu số, còn số hóa quy trình là dùng công nghệ số và dữ liệu số để tự động hóa, tối ưu hóa quy trình",
        "Số hóa bắt buộc triển khai trên hạ tầng điện toán đám mây dùng chung, còn số hóa quy trình phải sử dụng nền tảng trí tuệ nhân tạo tích hợp"
      ],
      answer: 2,
      citation: "Khoản 8 và Khoản 9 Điều 3 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Khoản 8 Điều 3 định nghĩa số hóa là quá trình chuyển đổi thông tin, dữ liệu, tài liệu, sản phẩm, hiện vật từ dạng vật lý hoặc dạng tương tự sang dữ liệu số; còn khoản 9 Điều 3 quy định số hóa quy trình là việc sử dụng công nghệ số, dữ liệu số để tự động hóa, tối ưu hóa quy trình nghiệp vụ, hoạt động của cơ quan, tổ chức.",
      distractorMap: {
        0: "Sai vì Luật không giới hạn số hóa chỉ cho hồ sơ giấy hành chính hay thu hẹp số hóa quy trình vào dây chuyền công nghiệp.",
        1: "Sai vì đã đảo ngược hoàn toàn nội hàm giữa chuyển đổi số ở tầm mô hình với khái niệm số hóa cơ bản.",
        3: "Sai vì Luật không đặt điều kiện bắt buộc dùng điện toán đám mây hay trí tuệ nhân tạo trong định nghĩa hai khái niệm này."
      },
      memoryTip: "Số hóa = chuyển dạng (vật lý/tương tự sang dữ liệu số); Số hóa quy trình = dùng công nghệ số & dữ liệu số để tự động hóa, tối ưu quy trình."
    },
    {
      id: "V2B-002",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Khi Luật Chuyển đổi số số 148/2025/QH15 có hiệu lực từ ngày 01/7/2026 và thay thế Luật Công nghệ thông tin năm 2006, Luật 148/2025/QH15 định vị lại mối quan hệ giữa \"công nghệ thông tin\" và \"công nghệ số\" như thế nào?",
      options: [
        "Công nghệ thông tin là một bộ phận của công nghệ số và ứng dụng công nghệ thông tin là một bộ phận của ứng dụng công nghệ số",
        "Công nghệ số là một bộ phận hẹp nằm trong công nghệ thông tin và chỉ bao gồm dữ liệu lớn, trí tuệ nhân tạo, chuỗi khối thế hệ mới",
        "Công nghệ thông tin và công nghệ số là hai lĩnh vực hoàn toàn độc lập, không giao thoa về phạm vi quản lý nhà nước theo Luật mới",
        "Thuật ngữ công nghệ thông tin bị xóa bỏ hoàn toàn khỏi hệ thống pháp luật Việt Nam kể từ ngày Luật Chuyển đổi số chính thức có hiệu lực"
      ],
      answer: 0,
      citation: "Khoản 20, Khoản 24 Điều 3 và Điều 47 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Khoản 20 Điều 3 khẳng định công nghệ thông tin là một bộ phận của công nghệ số; khoản 24 Điều 3 quy định ứng dụng công nghệ thông tin là một bộ phận của ứng dụng công nghệ số. Nhờ vậy, hệ thống văn bản cũ dùng thuật ngữ CNTT được kế thừa trơn tru trong không gian pháp lý rộng hơn của công nghệ số.",
      distractorMap: {
        1: "Sai vì đã đảo ngược quan hệ bao hàm; công nghệ số mới là khái niệm rộng hơn bao trùm cả công nghệ thông tin truyền thống.",
        2: "Sai vì hai khái niệm có quan hệ bao hàm chặt chẽ chứ không tách rời độc lập trong quản lý nhà nước.",
        3: "Sai vì Luật vẫn sử dụng và chuyển tiếp các dự án, chứng chỉ công nghệ thông tin theo Điều 48 chứ không xóa bỏ tuyệt đối."
      },
      memoryTip: "Vòng tròn lớn là Công nghệ số; Công nghệ thông tin (CNTT) nằm gọn bên trong như một bộ phận cấu thành."
    },
    {
      id: "V2B-003",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các nhận định sau về hoạt động \"Phát triển thử nghiệm\" trong chuyển đổi số theo Luật Chuyển đổi số số 148/2025/QH15:\n(I) Là hoạt động xây dựng, vận hành thử nghiệm hệ thống số, nền tảng số, dịch vụ số chưa có sẵn trên thị trường hoặc dự án chưa có tiền lệ.\n(II) Được thực hiện trong phạm vi giới hạn để đánh giá hiệu quả trước khi quyết định đầu tư, thuê, mua sắm chính thức.\n(III) Luật Chuyển đổi số xếp phát triển thử nghiệm là một trong 12 nhóm hoạt động chuyển đổi số được quy định tại Điều 4.\n(IV) Chỉ áp dụng cho doanh nghiệp tư nhân tự đầu tư kinh doanh, không áp dụng khi cơ quan nhà nước có nhu cầu giải quyết bài toán chưa có tiền lệ.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (II) và (IV)",
        "Chỉ (II), (III) và (IV)",
        "Chỉ (I), (II) và (III)"
      ],
      answer: 3,
      citation: "Khoản 11 Điều 4 Luật Chuyển đổi số số 148/2025/QH15; Điều 39 Nghị định số 224/2026/NĐ-CP",
      explanation: "Khoản 11 Điều 4 Luật 148/2025/QH15 quy định phát triển thử nghiệm là 1 trong 12 hoạt động chuyển đổi số, thực hiện xây dựng, vận hành thử nghiệm hệ thống/nền tảng/dịch vụ số chưa có sẵn trên thị trường hoặc dự án chưa có tiền lệ trong phạm vi giới hạn để đánh giá hiệu quả trước khi đầu tư, thuê, mua sắm. Nhận định (IV) sai vì cơ quan nhà nước chính là chủ thể đặt đầu bài và tổ chức phát triển thử nghiệm (cụ thể hóa tại Điều 39 NĐ 224/2026/NĐ-CP).",
      distractorMap: {
        0: "Sai vì bỏ sót nhận định (III) vốn phản ánh đúng vị trí của phát triển thử nghiệm trong 12 nhóm hoạt động tại Điều 4.",
        1: "Sai vì chứa nhận định (IV) phủ nhận vai trò của cơ quan nhà nước trong tổ chức phát triển thử nghiệm.",
        2: "Sai vì thiếu nhận định cốt lõi (I) và gộp nhận định sai (IV) về phạm vi chủ thể áp dụng."
      },
      memoryTip: "Khoản 11 Điều 4 Luật 148 mở đường pháp lý cho phát triển thử nghiệm trong khu vực công trước khi đầu tư/thuê/mua sắm."
    },
    {
      id: "V2B-004",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 6 và Điều 8 Luật Chuyển đổi số số 148/2025/QH15, khẳng định nào sau đây là KHÔNG ĐÚNG về phạm vi bắt buộc tuân thủ nguyên tắc chuyển đổi số và yêu cầu tối thiểu đối với hệ thống số?",
      options: [
        "Cơ quan nhà nước phải tuân thủ đầy đủ các nguyên tắc chuyển đổi số quy định tại Điều 6 trong quá trình thực hiện hoạt động chuyển đổi số",
        "Mọi doanh nghiệp, tổ chức ngoài khu vực nhà nước đều bắt buộc phải tuân thủ đầy đủ 100% nguyên tắc Điều 6 và yêu cầu tối thiểu Điều 8 bất kể loại hình dịch vụ",
        "Hệ thống số cung cấp dịch vụ số thiết yếu hoặc của doanh nghiệp được giao cung cấp dịch vụ công thuộc diện phải bảo đảm các yêu cầu tối thiểu tại Điều 8",
        "Tổ chức, cá nhân ngoài cơ quan nhà nước được khuyến khích tuân thủ nguyên tắc chuyển đổi số tại Điều 6 và áp dụng yêu cầu tối thiểu của hệ thống số khi phù hợp"
      ],
      answer: 1,
      citation: "Khoản 8 Điều 6 và Khoản 1 Điều 8 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Khoản 8 Điều 6 quy định cơ quan nhà nước tuân thủ nguyên tắc tại Điều 6, còn tổ chức, cá nhân khác được khuyến khích tuân thủ. Tương tự, Điều 8 chỉ bắt buộc yêu cầu tối thiểu đối với hệ thống số của cơ quan nhà nước, hệ thống phục vụ lợi ích công, cung cấp dịch vụ số thiết yếu hoặc doanh nghiệp được giao cung cấp dịch vụ công — không áp đặt cưỡng chế cho mọi doanh nghiệp ngoài nhà nước bất kể loại hình.",
      distractorMap: {
        0: "Sai vì đây là khẳng định đúng nguyên văn theo khoản 8 Điều 6 Luật Chuyển đổi số đối với cơ quan nhà nước.",
        2: "Sai vì đây là nhóm hệ thống số thuộc phạm vi bắt buộc bảo đảm yêu cầu tối thiểu theo khoản 1 Điều 8.",
        3: "Sai vì cơ chế khuyến khích đối với khu vực ngoài nhà nước được ghi nhận rõ trong khoản 8 Điều 6."
      },
      memoryTip: "Điều 6 & Điều 8 phân tầng rõ: Khu vực công + dịch vụ thiết yếu/công ích = BẮT BUỘC; Ngoài nhà nước thông thường = KHUYẾN KHÍCH."
    },
    {
      id: "V2B-005",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một Sở chuyên môn nghiệm thu cổng dịch vụ số phục vụ người dân nhưng hệ thống không lưu nhật ký truy vết thao tác xử lý hồ sơ và giao diện không hỗ trợ trình đọc màn hình cho người khiếm thị. Căn cứ Điều 8 Luật Chuyển đổi số 148/2025/QH15, đánh giá pháp lý nào sau đây là CHÍNH XÁC nhất?",
      options: [
        "Hệ thống vi phạm đồng thời hai yêu cầu tối thiểu bắt buộc đối với hệ thống số của cơ quan nhà nước là lưu nhật ký truy vết và bảo đảm khả năng tiếp cận cho người khuyết tật, người cao tuổi, nhóm yếu thế",
        "Hệ thống chỉ vi phạm yêu cầu lưu nhật ký truy vết, còn khả năng tiếp cận cho người khuyết tật và người cao tuổi chỉ là tiêu chí cộng điểm khuyến khích không mang tính bắt buộc trong Luật",
        "Hệ thống vẫn đủ điều kiện đưa vào vận hành chính thức nếu đơn vị cam kết bổ sung nhật ký truy vết và giao diện hỗ trợ người khuyết tật trong đợt nâng cấp chu kỳ 05 năm tiếp theo",
        "Hệ thống không vi phạm Điều 8 vì hai yêu cầu về nhật ký truy vết và hỗ trợ người khuyết tật chỉ áp dụng bắt buộc đối với Cổng Dịch vụ công quốc gia và ứng dụng VNeID ở cấp trung ương"
      ],
      answer: 0,
      citation: "Khoản 6 và Khoản 7 Điều 8 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Điều 8 quy định rõ các yêu cầu tối thiểu bắt buộc đối với hệ thống số của cơ quan nhà nước, trong đó khoản 6 yêu cầu ghi nhận, lưu trữ nhật ký hoạt động phục vụ truy vết và khoản 7 yêu cầu bảo đảm khả năng tiếp cận, sử dụng thuận lợi cho mọi đối tượng, đặc biệt là người khuyết tật, người cao tuổi và các nhóm yếu thế.",
      distractorMap: {
        1: "Sai vì khả năng tiếp cận cho người khuyết tật, người cao tuổi là một yêu cầu tối thiểu bắt buộc tại khoản 7 Điều 8 chứ không chỉ là điểm khuyến khích.",
        2: "Sai vì không có quy định cho phép trì hoãn đáp ứng yêu cầu tối thiểu của hệ thống số sang chu kỳ 05 năm tiếp theo.",
        3: "Sai vì Điều 8 áp dụng cho mọi hệ thống số của cơ quan nhà nước từ trung ương đến địa phương, không riêng Cổng DVC QG."
      },
      memoryTip: "Điều 8 Luật 148: Hệ thống số khu vực công bắt buộc có cả log truy vết (k6) và thiết kế tiếp cận người khuyết tật/cao tuổi/yếu thế (k7)."
    },
    {
      id: "V2B-006",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo khoản 2 Điều 13 Luật Chuyển đổi số số 148/2025/QH15, Khung kiến trúc tổng thể quốc gia số bao gồm bao nhiêu hợp phần kiến trúc và cơ quan nào chủ trì trình Thủ tướng Chính phủ ban hành?",
      options: [
        "Gồm 03 hợp phần kiến trúc (Chính phủ số, Kinh tế số, Xã hội số) áp dụng riêng cho cơ quan hành chính, do Bộ Công an chủ trì trình Thủ tướng Chính phủ ban hành",
        "Gồm 04 hợp phần kiến trúc (Đảng, Quốc hội, Chính phủ số, Tòa án và Viện kiểm sát) tách rời khối Mặt trận, do Văn phòng Chính phủ chủ trì trình Thủ tướng ban hành",
        "Gồm 05 hợp phần (Đảng, Quốc hội, MTTQ Việt Nam, Khung kiến trúc Chính phủ số và cơ quan, tổ chức khác) do cơ quan quản lý nhà nước về CĐS trình Thủ tướng ban hành",
        "Gồm 06 hợp phần kiến trúc (tương ứng 06 miền dữ liệu cốt lõi quốc gia giai đoạn đến 2030) do Ban Chỉ đạo quốc gia về dữ liệu chủ trì trình Thủ tướng Chính phủ ban hành"
      ],
      answer: 2,
      citation: "Khoản 2 và Khoản 3 Điều 13 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Khoản 2 Điều 13 quy định Khung kiến trúc tổng thể quốc gia số gồm 05 hợp phần: kiến trúc số của cơ quan Đảng, Quốc hội, Mặt trận Tổ quốc Việt Nam, Khung kiến trúc Chính phủ số và kiến trúc số của cơ quan, tổ chức khác. Cơ quan quản lý nhà nước về chuyển đổi số (Bộ KH&CN) chủ trì, phối hợp xây dựng trình Thủ tướng Chính phủ ban hành.",
      distractorMap: {
        0: "Sai vì đã nhầm 03 trụ cột chuyển đổi số (Chính phủ số, Kinh tế số, Xã hội số) với 05 hợp phần kiến trúc hệ thống chính trị và sai đầu mối trình.",
        1: "Sai vì thiếu hợp phần Mặt trận Tổ quốc Việt Nam và sai cơ quan chủ trì (không phải Văn phòng Chính phủ).",
        3: "Sai vì đã trộn lẫn 06 miền dữ liệu cơ bản của Quyết định 2439/QĐ-TTg với Khung kiến trúc tổng thể quốc gia số."
      },
      memoryTip: "Khung kiến trúc tổng thể QG số = 5 hợp phần (Đảng – Quốc hội – MTTQ – Chính phủ số – Cơ quan khác), Bộ KH&CN trình Thủ tướng."
    },
    {
      id: "V2B-007",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các nhận định sau về tiêu chuẩn kỹ thuật và trách nhiệm quản lý nhà nước theo Điều 14 và Điều 15 Luật Chuyển đổi số 148/2025/QH15:\n(I) Được phép áp dụng trực tiếp tiêu chuẩn quốc tế, khu vực, nước ngoài nếu không trái pháp luật Việt Nam và không gây tổn hại quốc phòng, an ninh, lợi ích kinh tế - xã hội.\n(II) Cơ quan, tổ chức, cá nhân có quyền lựa chọn, áp dụng tiêu chuẩn phù hợp nhưng phải bảo đảm tuân thủ quy chuẩn kỹ thuật quốc gia (QCVN).\n(III) Chính phủ có trách nhiệm hằng năm báo cáo Quốc hội về kết quả thực hiện hoạt động chuyển đổi số.\n(IV) Bộ Khoa học và Công nghệ trực tiếp quản lý nhà nước toàn bộ lĩnh vực dữ liệu quốc gia và mật mã cơ yếu thay cho Bộ Công an và Bộ Quốc phòng.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (III)",
        "Chỉ (I), (II) và (III)",
        "Chỉ (II), (III) và (IV)",
        "Chỉ (I), (II) và (IV)"
      ],
      answer: 1,
      citation: "Điểm c Khoản 2, Khoản 4 Điều 14 và Khoản 1, Khoản 4 Điều 15 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Các nhận định (I), (II), (III) hoàn toàn đúng theo Điều 14 và khoản 1 Điều 15 Luật 148/2025/QH15. Nhận định (IV) sai vì theo khoản 4 Điều 15, Bộ KH&CN là cơ quan đầu mối chịu trách nhiệm trước Chính phủ về chuyển đổi số, còn Bộ Công an, Bộ Quốc phòng, Bộ trưởng Bộ Quốc phòng thực hiện quản lý nhà nước về dữ liệu theo pháp luật dữ liệu và cơ yếu.",
      distractorMap: {
        0: "Sai vì bỏ sót nhận định (II) về quyền lựa chọn tiêu chuẩn gắn với nghĩa vụ bắt buộc tuân thủ quy chuẩn kỹ thuật quốc gia.",
        2: "Sai vì thiếu nhận định (I) và chứa nhận định sai (IV) về phân công thẩm quyền giữa các Bộ.",
        3: "Sai vì chứa nhận định sai (IV) gán nhầm thẩm quyền dữ liệu quốc gia và cơ yếu cho Bộ Khoa học và Công nghệ."
      },
      memoryTip: "Tiêu chuẩn quốc tế = được áp trực tiếp nếu không trái PL & giữ QCVN; Bộ KH&CN đầu mối CĐS nhưng dữ liệu/cơ yếu giữ nguyên cho Bộ CA & Bộ QP."
    },
    {
      id: "V2B-008",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một doanh nghiệp sản xuất triển khai dây chuyền tự động hóa khiến 40 công nhân có nguy cơ mất việc; cùng lúc đó, một cơ quan nhà nước cấp tỉnh cần mời kiến trúc sư trưởng từ nước ngoài tư vấn hệ thống số trọng điểm trong 06 tháng. Căn cứ Điều 17 và Điều 18 Luật Chuyển đổi số 148/2025/QH15, nhận định nào sau đây là ĐÚNG?",
      options: [
        "Doanh nghiệp không có trách nhiệm đào tạo lại nếu đã chi trả trợ cấp mất việc theo Luật Lao động, còn cơ quan nhà nước chỉ được thuê chuyên gia trong nước thuộc biên chế viên chức",
        "Nhà nước trực tiếp chi trả 100% chi phí chuyển đổi nghề cho toàn bộ công nhân doanh nghiệp tư nhân, còn cơ quan nhà nước phải xin phép Quốc hội khi thuê chuyên gia công nghệ nước ngoài",
        "Doanh nghiệp chỉ cần gửi danh sách báo cáo UBND cấp xã để giới thiệu việc làm mới cho người lao động, còn cơ quan nhà nước chỉ được ký hợp đồng cộng tác viên ngắn hạn tối đa không quá 03 tháng",
        "Doanh nghiệp có trách nhiệm đào tạo, chuyển đổi nghề cho lao động có nguy cơ mất việc do CĐS; cơ quan nhà nước chủ động thuê chuyên gia trong hoặc ngoài nước theo hình thức, thời hạn phù hợp"
      ],
      answer: 3,
      citation: "Khoản 5 Điều 17 và Khoản 2 Điều 18 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Khoản 5 Điều 17 quy định doanh nghiệp có trách nhiệm đào tạo, đào tạo lại và chuyển đổi nghề cho người lao động có nguy cơ mất việc làm do tác động của chuyển đổi số. Khoản 2 Điều 18 cho phép cơ quan nhà nước, doanh nghiệp nhà nước thuê chuyên gia, cộng tác viên trong nước hoặc nước ngoài, chủ động lựa chọn hình thức và thời hạn thuê phù hợp với yêu cầu công việc.",
      distractorMap: {
        0: "Sai vì Luật đặt rõ trách nhiệm đào tạo/chuyển đổi nghề lên doanh nghiệp và mở cơ chế thuê chuyên gia nước ngoài cho cơ quan nhà nước.",
        1: "Sai vì không có quy định Nhà nước gánh 100% chi phí chuyển đổi nghề của doanh nghiệp hay phải xin Quốc hội khi thuê chuyên gia.",
        2: "Sai vì Luật không giới hạn trách nhiệm doanh nghiệp ở việc báo cáo xã và không khống chế trần 03 tháng đối với thuê cộng tác viên."
      },
      memoryTip: "Đ17 k5: DN lo chuyển đổi nghề cho NLĐ mất việc do CĐS; Đ18 k2: CQNN & DNNN chủ động thuê chuyên gia trong/ngoài nước."
    },
    {
      id: "V2B-009",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 22 Luật Chuyển đổi số số 148/2025/QH15, hạng mục nào sau đây thuộc danh mục 04 hạ tầng số công cộng do Nhà nước thống nhất quản lý, vận hành?",
      options: [
        "Hạ tầng điện toán đám mây thương mại của các tập đoàn viễn thông tư nhân, hệ thống sàn thương mại điện tử quốc gia, hạ tầng logistic số và kho lưu trữ tài nguyên đa phương tiện",
        "Hạ tầng định danh và xác thực điện tử; hạ tầng thanh toán số do Nhà nước quản lý, vận hành; nền tảng kết nối, tích hợp, chia sẻ, điều phối dữ liệu cấp quốc gia; hạ tầng chứng thực điện tử quốc gia",
        "Hạ tầng mạng viễn thông di động 5G/6G, hệ thống tuyến cáp quang biển kết nối quốc tế, mạng xã hội công cộng có trên 10 triệu người dùng và kho ứng dụng di động dùng chung",
        "Hạ tầng trung tâm dữ liệu thương mại cấp vùng, nền tảng huấn luyện trí tuệ nhân tạo mở, sàn giao dịch tài sản mã hóa công cộng và hệ thống định vị vệ tinh dân dụng quốc gia"
      ],
      answer: 1,
      citation: "Điều 22 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Điều 22 Luật 148/2025/QH15 xác định chính xác 04 hạ tầng số công cộng do Nhà nước thống nhất quản lý, vận hành gồm: (a) Hạ tầng định danh và xác thực điện tử; (b) Hạ tầng thanh toán số do Nhà nước quản lý, vận hành; (c) Nền tảng kết nối, tích hợp, chia sẻ, điều phối dữ liệu cấp quốc gia; (d) Hạ tầng chứng thực điện tử quốc gia.",
      distractorMap: {
        0: "Sai vì điện toán đám mây thương mại và sàn thương mại điện tử không thuộc 04 hạ tầng số công cộng Nhà nước thống nhất quản lý tại Điều 22.",
        2: "Sai vì mạng 5G/6G và cáp quang biển thuộc hạ tầng viễn thông, còn mạng xã hội và kho ứng dụng không thuộc danh mục Điều 22.",
        3: "Sai vì trung tâm dữ liệu thương mại, nền tảng AI mở hay sàn tài sản số không phải là 04 hạ tầng số công cộng quy định tại Điều 22."
      },
      memoryTip: "4 Hạ tầng số công cộng Đ22 = Định danh (VNeID) – Thanh toán số NN – Kết nối/Điều phối dữ liệu QG – Chứng thực điện tử QG."
    },
    {
      id: "V2B-010",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Căn cứ các Điều 23, 25 và 26 Luật Chuyển đổi số số 148/2025/QH15 về hạ tầng và nền tảng số dùng chung, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Cơ quan quản lý điện lực có trách nhiệm bảo đảm nguồn điện xanh, sạch và dự phòng cho hoạt động ổn định của các trung tâm dữ liệu",
        "Ủy ban nhân dân cấp tỉnh bố trí quỹ đất ưu tiên phát triển trung tâm dữ liệu tại khu công nghệ cao, khu công nghệ số tập trung và ưu tiên mô hình điện toán đám mây",
        "Bộ trưởng Bộ Khoa học và Công nghệ trực tiếp ký ban hành Danh mục nền tảng số dùng chung của hệ thống chính trị mà không cần trình Thủ tướng Chính phủ",
        "Nhà nước khuyến khích áp dụng phương thức đối tác công tư (PPP) trong đầu tư xây dựng và vận hành hệ thống số dùng chung quốc gia"
      ],
      answer: 2,
      citation: "Điều 23, Khoản 2 Điều 25 và Khoản 1 Điều 26 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Khoản 1 Điều 26 Luật Chuyển đổi số quy định cơ quan quản lý nhà nước về chuyển đổi số chủ trì xây dựng và TRÌNH THỦ TƯỚNG CHÍNH PHỦ ban hành tiêu chí, Danh mục nền tảng số dùng chung của hệ thống chính trị, chứ Bộ trưởng Bộ KH&CN không tự ký ban hành Danh mục này.",
      distractorMap: {
        0: "Sai vì đây là quy định đúng theo khoản 1 Điều 23 về bảo đảm nguồn điện xanh, sạch, dự phòng cho trung tâm dữ liệu.",
        1: "Sai vì khoản 2 và khoản 3 Điều 23 quy định rõ trách nhiệm bố trí quỹ đất của UBND cấp tỉnh và định hướng ưu tiên điện toán đám mây.",
        3: "Sai vì khoản 2 Điều 25 ghi nhận chủ trương khuyến khích đầu tư theo phương thức PPP đối với hệ thống số dùng chung quốc gia."
      },
      memoryTip: "Danh mục nền tảng số dùng chung của hệ thống chính trị (Đ26 k1): Bộ KH&CN trình, THỦ TƯỚNG ban hành!"
    },
    {
      id: "V2B-011",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một thành phố triển khai hệ thống \"Bản sao số\" (Digital Twin) mô phỏng giao thông và lưới điện đô thị để tự động đưa ra khuyến cáo điều phối cho người dân qua ứng dụng công cộng. Kết hợp Điều 29 Luật Chuyển đổi số 148/2025/QH15 và khoản 29 Điều 3 Nghị định 224/2026/NĐ-CP, khẳng định nào sau đây là ĐÚNG?",
      options: [
        "Chủ quản phải thông báo khi người dùng tương tác hoặc dùng kết quả bản sao số, chịu trách nhiệm về hệ quả phát sinh; bản sao số không gồm thông điệp dữ liệu theo Luật GDĐT",
        "Bản sao số được coi là một dạng thông điệp dữ liệu thông thường theo Luật Giao dịch điện tử nên không được hưởng ưu đãi đầu tư khoa học, công nghệ hay bảo hộ sở hữu trí tuệ",
        "Chủ quản chỉ phải thông báo cho người dùng khi bản sao số gây thiệt hại vật chất thực tế trên 100 triệu đồng và được miễn toàn bộ trách nhiệm pháp lý nếu dùng mô hình mã nguồn mở",
        "Bản sao số chỉ được phép vận hành khép kín nội bộ trong cơ quan quản lý hạ tầng kỹ thuật và bị nghiêm cấm tương tác trực tiếp hay cung cấp kết quả dự báo cho người dân, doanh nghiệp"
      ],
      answer: 0,
      citation: "Điều 29 Luật Chuyển đổi số số 148/2025/QH15; Khoản 29 Điều 3 Nghị định số 224/2026/NĐ-CP",
      explanation: "Điều 29 Luật 148/2025/QH15 quy định bản sao số được hưởng ưu đãi về khoa học, công nghệ, công nghiệp công nghệ số và bảo hộ sở hữu trí tuệ; chủ thể quản lý có nghĩa vụ thông báo cho người dùng khi tương tác hoặc sử dụng kết quả bản sao số và chịu trách nhiệm về hệ quả. Khoản 29 Điều 3 NĐ 224/2026/NĐ-CP làm rõ thêm: bản sao số không bao gồm thông điệp dữ liệu theo pháp luật về giao dịch điện tử.",
      distractorMap: {
        1: "Sai ở cả hai vế: bản sao số không bao gồm thông điệp dữ liệu và hoàn toàn được hưởng ưu đãi KHCN cùng bảo hộ SHTT.",
        2: "Sai vì nghĩa vụ thông báo cho người dùng là mặc định ngay khi tương tác/sử dụng kết quả, không phụ thuộc ngưỡng thiệt hại.",
        3: "Sai vì Luật không cấm cung cấp kết quả bản sao số cho người dân mà chỉ đặt yêu cầu minh bạch thông báo và chịu trách nhiệm."
      },
      memoryTip: "Bản sao số (Đ29 Luật 148 + k29 Đ3 NĐ 224): Được ưu đãi + bảo hộ SHTT + PHẢI thông báo người dùng + KHÔNG gồm thông điệp dữ liệu."
    },
    {
      id: "V2B-012",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các nhận định sau về Chính phủ số và chất lượng dịch vụ công trực tuyến theo Điều 32 và Điều 34 Luật Chuyển đổi số số 148/2025/QH15:\n(I) Thủ tục hành chính đủ điều kiện được cung cấp mặc định là dịch vụ công trực tuyến toàn trình; chỉ cung cấp một phần khi pháp luật quy định khác hoặc phát sinh sự cố kỹ thuật chưa khắc phục ngay.\n(II) Cán bộ, công chức, viên chức, người lao động bị xử lý trách nhiệm nếu yêu cầu tổ chức, cá nhân nộp lại giấy tờ mà hệ thống thông tin đã kết nối, khai thác được từ CSDL quốc gia, CSDL chuyên ngành.\n(III) Cơ quan cung cấp dịch vụ công trực tuyến phải công khai 06 nhóm nội dung chất lượng gồm cam kết chất lượng, chỉ số thời gian thực, phản hồi/xử lý sự cố, kết quả cải thiện, hiệu quả sử dụng và mức độ hài lòng.\n(IV) Chỉ số thời gian thực về chất lượng dịch vụ công trực tuyến thuộc nhóm tài liệu nội bộ không được công khai cho người dân theo dõi.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (I), (II) và (III)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 2,
      citation: "Khoản 1, Điểm b Khoản 3 Điều 32 và Khoản 2 Điều 34 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Nhận định (I), (II), (III) hoàn toàn chính xác theo khoản 1, điểm b khoản 3 Điều 32 và khoản 2 Điều 34 Luật 148/2025/QH15. Nhận định (IV) sai vì chỉ số thời gian thực là một trong 06 nội dung bắt buộc phải công khai minh bạch tại điểm b khoản 2 Điều 34.",
      distractorMap: {
        0: "Sai vì thiếu nhận định đúng (III) về 06 nhóm nội dung bắt buộc công khai chất lượng dịch vụ công trực tuyến.",
        1: "Sai vì chứa nhận định sai (IV) trái ngược với yêu cầu công khai chỉ số thời gian thực tại khoản 2 Điều 34.",
        3: "Sai vì bỏ sót nhận định đúng (I) về nguyên tắc mặc định toàn trình và gộp nhận định sai (IV)."
      },
      memoryTip: "Đ32: Mặc định toàn trình + xử lý CBCCVC đòi giấy tờ đã có trên CSDL; Đ34 k2: Công khai đủ 6 nội dung (gồm cả chỉ số thời gian thực)."
    },
    {
      id: "V2B-013",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Khi đánh giá chính sách hỗ trợ doanh nghiệp nhỏ và vừa, hợp tác xã, hộ kinh doanh và nghĩa vụ cạnh tranh của chủ quản nền tảng số trung gian theo Điều 37 và Khoản 3 Điều 38 Luật Chuyển đổi số số 148/2025/QH15, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Nhà nước ưu tiên hỗ trợ chuyển đổi số cho doanh nghiệp nhỏ và vừa, hợp tác xã, hộ kinh doanh tại vùng đồng bào dân tộc thiểu số, vùng có điều kiện kinh tế - xã hội khó khăn, đặc biệt khó khăn",
        "Chủ quản nền tảng số trung gian không được áp đặt các điều kiện bất hợp lý, phân biệt đối xử giữa các bên sử dụng nền tảng hoặc thực hiện hành vi cạnh tranh không lành mạnh",
        "Chủ quản nền tảng số trung gian không được ngăn cản người sử dụng chuyển đổi sang sử dụng dịch vụ của nền tảng khác khi đáp ứng điều kiện pháp luật",
        "Chủ quản nền tảng số trung gian được quyền ưu tiên hiển thị độc quyền sản phẩm của công ty liên kết và khóa tính năng xuất dữ liệu của người bán nhỏ lẻ để giữ chân khách hàng"
      ],
      answer: 3,
      citation: "Điều 37 và Khoản 3 Điều 38 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Khoản 3 Điều 38 nghiêm cấm chủ quản nền tảng số trung gian thực hiện hành vi ngăn cản, áp đặt, phân biệt đối xử, tạo lợi thế bất chính hoặc cạnh tranh không lành mạnh. Vì vậy, việc ưu tiên hiển thị độc quyền và khóa xuất dữ liệu nhằm giữ chân người bán trái hoàn toàn với tinh thần Luật Chuyển đổi số.",
      distractorMap: {
        0: "Sai vì Điều 37 quy định rõ chính sách ưu tiên hỗ trợ DNNVV, HTX, hộ kinh doanh tại các địa bàn khó khăn, vùng DTTS và ngành ưu tiên.",
        1: "Sai vì đây là nghĩa vụ tuân thủ cạnh tranh bình đẳng được quy định trực tiếp tại khoản 3 Điều 38.",
        2: "Sai vì khoản 3 Điều 38 cấm nền tảng số trung gian tạo rào cản ngăn cản người dùng chuyển đổi dịch vụ trái pháp luật."
      },
      memoryTip: "Đ38 k3 cấm nền tảng trung gian 'độc quyền – phân biệt – ngăn cản – khóa chân' (lock-in) người sử dụng."
    },
    {
      id: "V2B-014",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 42 Luật Chuyển đổi số số 148/2025/QH15 về thu hẹp khoảng cách số, Nhà nước quy định cơ chế phân bổ nguồn lực và phổ cập chữ ký số cho người dân như thế nào?",
      options: [
        "Bố trí nguồn lực cao hơn mức trung bình cả nước cho vùng biên giới, hải đảo, vùng DTTS, miền núi, đặc biệt khó khăn; hỗ trợ doanh nghiệp cấp miễn phí chứng thư chữ ký số công cộng cho người dân",
        "Bố trí nguồn lực thu hẹp khoảng cách số đồng đều bằng đúng mức bình quân đầu người trên toàn quốc cho mọi tỉnh, thành phố; chỉ cấp miễn phí chữ ký số công cộng cho cán bộ, công chức khu vực công",
        "Chỉ bố trí nguồn lực thu hẹp khoảng cách số bằng nguồn vốn xã hội hóa tự nguyện của doanh nghiệp viễn thông; mọi người dân tự chi trả toàn bộ phí chứng thư chữ ký số công cộng theo giá thị trường",
        "Bố trí nguồn lực thu hẹp khoảng cách số tối đa bằng 50% mức đầu tư của khu vực đô thị loại đặc biệt; Nhà nước trực tiếp lập cơ quan hành chính cấp chữ ký số miễn phí thay thế toàn bộ doanh nghiệp"
      ],
      answer: 0,
      citation: "Khoản 1 và Khoản 3 Điều 42 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Khoản 1 Điều 42 quy định bố trí nguồn lực thu hẹp khoảng cách số cao hơn mức trung bình của cả nước cho vùng biên giới, hải đảo, vùng đồng bào dân tộc thiểu số và miền núi, vùng đặc biệt khó khăn. Khoản 3 Điều 42 quy định Nhà nước có chính sách hỗ trợ doanh nghiệp cung cấp dịch vụ chứng thực chữ ký số công cộng cấp miễn phí chứng thư chữ ký số công cộng cho người dân.",
      distractorMap: {
        1: "Sai vì phân bổ phải cao hơn mức trung bình cả nước cho vùng khó khăn và chính sách miễn phí chữ ký số hướng tới người dân, không riêng công chức.",
        2: "Sai vì Nhà nước chủ động bố trí nguồn lực thu hẹp khoảng cách số và có chính sách hỗ trợ doanh nghiệp cấp miễn phí cho người dân.",
        3: "Sai vì Luật không khống chế trần 50% và không loại bỏ doanh nghiệp chứng thực chữ ký số công cộng."
      },
      memoryTip: "Đ42: Vùng khó khăn hưởng nguồn lực CAO HƠN mức trung bình cả nước + hỗ trợ DN cấp MIỄN PHÍ chữ ký số công cộng cho người dân."
    },
    {
      id: "V2B-015",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các nhận định sau về Xã hội số và quyền công dân số theo các Điều 41, 43, 44 và 45 Luật Chuyển đổi số số 148/2025/QH15:\n(I) Quyền con người, quyền công dân được Hiến pháp và pháp luật ghi nhận không bị phủ nhận chỉ vì được thực hiện trên môi trường số.\n(II) Bảo vệ trẻ em trên môi trường số phải được tích hợp ngay từ khâu thiết kế; nội dung không có lợi cho trẻ em phải có dấu hiệu cảnh báo.\n(III) Người cao tuổi, người khuyết tật được miễn, giảm phí xác thực điện tử và phí sử dụng dịch vụ công trực tuyến theo quy định pháp luật.\n(IV) Bộ Khoa học và Công nghệ trực tiếp ban hành Bộ quy tắc ứng xử văn hóa số và quản lý Cơ sở dữ liệu quốc gia về di sản văn hóa.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (II) và (III)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 1,
      citation: "Khoản 1 Điều 41, Điều 43, Điều 44 và Điều 45 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Nhận định (I) đúng theo khoản 1 Điều 41; (II) đúng theo Điều 43; (III) đúng theo Điều 44. Nhận định (IV) sai vì theo Điều 45 Luật Chuyển đổi số, Bộ Văn hóa, Thể thao và Du lịch mới là cơ quan ban hành Bộ quy tắc ứng xử văn hóa số và quản lý CSDL quốc gia về di sản văn hóa.",
      distractorMap: {
        0: "Sai vì bỏ sót nhận định đúng (III) về chính sách miễn, giảm phí xác thực điện tử và phí DVC trực tuyến cho người cao tuổi, người khuyết tật.",
        2: "Sai vì thiếu nhận định (II) và chứa nhận định sai (IV) gán nhầm thẩm quyền của Bộ VH-TT-DL cho Bộ KH&CN.",
        3: "Sai vì thiếu nhận định nền tảng (I) về quyền công dân số và gộp nhận định sai (IV)."
      },
      memoryTip: "Xã hội số Đ41–45: Không phủ nhận quyền trên môi trường số; bảo vệ trẻ em từ thiết kế; miễn/giảm phí người già & khuyết tật; Văn hóa số do Bộ VH-TT-DL."
    },
    {
      id: "V2B-016",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Theo Điều 46 và Điều 48 Luật Chuyển đổi số số 148/2025/QH15 về sửa đổi luật liên quan và điều khoản chuyển tiếp từ ngày 01/7/2026, quy định nào sau đây là CHÍNH XÁC?",
      options: [
        "Mọi chứng chỉ công nghệ thông tin và chứng chỉ ứng dụng công nghệ thông tin cấp trước ngày 01/7/2026 đều tự động hết hiệu lực ngay trong ngày 01/7/2026 và người sử dụng phải dự thi cấp mới hoàn toàn theo chuẩn kỹ năng số",
        "Mọi dự án ứng dụng công nghệ thông tin đã phê duyệt theo Luật Công nghệ thông tin năm 2006 đều phải tạm dừng thi công để lập lại thiết kế cơ sở, tổng mức đầu tư và trình thẩm định lại theo Luật Chuyển đổi số 148/2025/QH15",
        "Luật Chuyển đổi số giữ nguyên toàn bộ các khoản tại Điều 42 Luật Giao dịch điện tử năm 2023 và không sửa đổi, bổ sung bất kỳ điều khoản nào của Luật Khoa học, công nghệ và đổi mới sáng tạo năm 2025",
        "Dự án đã duyệt theo Luật CNTT 2006 tiếp tục thực hiện trừ khi chọn Luật 148/2025; chứng chỉ CNTT đã cấp có giá trị đến hết thời hạn ghi trên chứng chỉ; bãi bỏ khoản 5 Điều 42 Luật GDĐT 20/2023/QH15"
      ],
      answer: 3,
      citation: "Điều 46 và Khoản 1, Khoản 2 Điều 48 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Điều 46 Luật 148/2025/QH15 bổ sung điểm d1 khoản 2 Điều 66 Luật KHCN&ĐMST 93/2025/QH15 và bãi bỏ khoản 5 Điều 42 Luật GDĐT 20/2023/QH15. Điều 48 cho phép dự án, nhiệm vụ đã phê duyệt trước 01/7/2026 tiếp tục thực hiện theo Luật CNTT 67/2006/QH11 trừ trường hợp các bên thống nhất chọn Luật mới; chứng chỉ CNTT, chứng chỉ ứng dụng CNTT đã cấp tiếp tục có giá trị đến hết thời hạn ghi trên chứng chỉ.",
      distractorMap: {
        0: "Sai vì khoản 2 Điều 48 bảo lưu hiệu lực của chứng chỉ CNTT đã cấp đến hết thời hạn ghi trên chứng chỉ, không hủy bỏ đồng loạt.",
        1: "Sai vì khoản 1 Điều 48 cho phép dự án đã phê duyệt tiếp tục thực hiện theo Luật cũ để tránh ách tắc giải ngân, trừ khi chọn áp dụng Luật mới.",
        2: "Sai vì Điều 46 sửa trực tiếp Luật KHCN&ĐMST 93/2025/QH15 và bãi bỏ khoản 5 Điều 42 Luật Giao dịch điện tử 20/2023/QH15."
      },
      memoryTip: "Chuyển tiếp Đ48: Dự án cũ tiếp tục (hoặc chọn mới); chứng chỉ CNTT cũ dùng hết hạn; Đ46 bãi bỏ k5 Đ42 Luật GDĐT 2023."
    },
    {
      id: "V2B-017",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: ["DOC18"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Khi lập dự toán ngân sách địa phương năm 2027 (sau khi cả Luật Chuyển đổi số 148/2025/QH15 và Luật An ninh mạng 116/2025/QH15 đều có hiệu lực), Sở Tài chính và Sở KH&CN phối hợp thẩm định dự án chuyển đổi số tổng mức đầu tư 80 tỷ đồng. Cặp tỷ lệ tài chính bắt buộc phải bảo đảm đồng thời là gì?",
      options: [
        "Ngân sách chi chuyển đổi số hằng năm tối thiểu 3% tổng chi NSNN tách riêng, còn kinh phí bảo vệ an ninh mạng trong dự án 80 tỷ đồng tối thiểu 10% tương đương 8 tỷ đồng theo quy định cũ",
        "Ngân sách chi chuyển đổi số hằng năm tối thiểu 1% tổng chi NSNN nằm ngoài khoản 3% KHCN, còn kinh phí bảo vệ an ninh mạng trong dự án 80 tỷ đồng tối thiểu 5% tương đương 4 tỷ đồng",
        "Chi CĐS hằng năm tối thiểu 1% tổng chi NSNN nằm trong nguồn tối thiểu 3% cho KHCN, ĐMST và CĐS; dự án 80 tỷ đồng bố trí tối thiểu 15% tổng kinh phí (ít nhất 12 tỷ đồng) bảo vệ ANM",
        "Chi chuyển đổi số hằng năm tối thiểu 2% tổng chi NSNN nằm trong nguồn 5% chi đầu tư công; dự án 80 tỷ đồng chỉ bắt buộc bố trí tối thiểu 15% kinh phí an ninh mạng nếu là hệ thống cấp độ 4 hoặc cấp độ 5"
      ],
      answer: 2,
      citation: "Điều 20 Luật Chuyển đổi số số 148/2025/QH15; Khoản 1 Điều 38 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điều 20 Luật 148/2025/QH15 quy định chi cho chuyển đổi số hằng năm tối thiểu 1% tổng chi NSNN từ nguồn tổng chi tối thiểu 3% NSNN cho KHCN, ĐMST và CĐS. Khoản 1 Điều 38 Luật An ninh mạng 116/2025/QH15 quy định dự án đầu tư CĐS, ứng dụng CNTT sử dụng NSNN phải bố trí tối thiểu 15% tổng kinh phí để bảo vệ an ninh mạng (15% × 80 tỷ = 12 tỷ đồng).",
      distractorMap: {
        0: "Sai vì 3% là tổng chi cho cả KHCN, ĐMST và CĐS (riêng CĐS tối thiểu 1%) và tỷ lệ tối thiểu cho ANM là 15% chứ không phải 10%.",
        1: "Sai vì 1% cho CĐS nằm trong nguồn tối thiểu 3% NSNN (không tách riêng ngoài) và tỷ lệ ANM phải từ 15% trở lên chứ không phải 5%.",
        3: "Sai vì nhầm tỷ lệ NSNN (2%/5%) và quy định ≥15% tại khoản 1 Điều 38 Luật 116/2025 áp dụng chung cho chương trình, đề án, dự án đầu tư CĐS, không giới hạn riêng cấp độ 4–5."
      },
      memoryTip: "Bộ ba tỷ lệ vàng Vòng 2: 3% (KHCN+ĐMST+CĐS) → trong đó ≥1% (CĐS) → trong mỗi dự án CĐS ≥15% (An ninh mạng)."
    },
    {
      id: "V2B-018",
      round: 2,
      tier: "danh-do",
      docId: "DOC08",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo khoản 2 Điều 27 và điểm b khoản 1 Điều 30 Luật Chuyển đổi số số 148/2025/QH15, trách nhiệm sàng lọc nội dung xấu độc của chủ quản hệ thống số và giá trị sử dụng của kết quả đánh giá mức độ chuyển đổi số hằng năm được quy định như thế nào?",
      options: [
        "Chủ quản phải có công cụ chủ động sàng lọc, phát hiện, thông báo, xử lý tin giả, lừa đảo, nội dung xấu độc; kết quả đánh giá mức độ CĐS hằng năm được công bố công khai làm căn cứ xếp hạng, khen thưởng và ưu tiên bố trí kinh phí",
        "Chủ quản chỉ cần xóa nội dung xấu độc khi có bản án có hiệu lực của Tòa án; kết quả đánh giá mức độ CĐS hằng năm chỉ lưu hành nội bộ và không được gắn với việc phân bổ, ưu tiên kinh phí",
        "Công cụ chủ động sàng lọc tin giả chỉ áp dụng cho báo chí điện tử; kết quả đánh giá mức độ CĐS hằng năm chỉ dùng để công khai xếp hạng thi đua, không liên quan đến ưu tiên nguồn lực tài chính",
        "Chủ quản được miễn nghĩa vụ sàng lọc nếu thuê hạ tầng đám mây nước ngoài; kết quả đánh giá mức độ CĐS được công bố định kỳ 05 năm một lần gắn với tổng kết Chiến lược quốc gia"
      ],
      answer: 0,
      citation: "Khoản 2 Điều 27 và Điểm b Khoản 1 Điều 30 Luật Chuyển đổi số số 148/2025/QH15",
      explanation: "Khoản 2 Điều 27 yêu cầu chủ quản hệ thống số, nền tảng số có biện pháp, công cụ chủ động sàng lọc, phát hiện, thông báo và xử lý tin giả, thông tin lừa đảo, xấu độc. Điểm b khoản 1 Điều 30 quy định kết quả đánh giá mức độ chuyển đổi số hằng năm được công bố công khai và là căn cứ để xếp hạng, khen thưởng và ưu tiên bố trí kinh phí.",
      distractorMap: {
        1: "Sai vì Luật yêu cầu chủ động sàng lọc bằng công cụ chứ không chờ bản án Tòa án, và kết quả đánh giá CĐS phải công bố công khai gắn với ưu tiên kinh phí.",
        2: "Sai vì cả hai vế đều bị thu hẹp sai lệch so với quy định tại khoản 2 Điều 27 và điểm b khoản 1 Điều 30.",
        3: "Sai vì không có ngoại lệ miễn trừ khi thuê đám mây nước ngoài và chu kỳ đánh giá công bố là hằng năm, không phải 05 năm một lần."
      },
      memoryTip: "Đ27 k2 = chủ động công cụ lọc tin giả/lừa đảo; Đ30 k1b = đánh giá CĐS hằng năm công khai làm căn cứ xếp hạng – khen thưởng – ưu tiên kinh phí."
    },
    {
      id: "V2B-019",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo khoản 25 và khoản 29 Điều 3 Nghị định số 224/2026/NĐ-CP, cách hiểu nào sau đây mô tả CHÍNH XÁC khái niệm \"Bản sao số\" và \"Dịch vụ công trực tuyến chủ động\"?",
      options: [
        "Bản sao số là tệp sao lưu tĩnh của thông điệp dữ liệu theo pháp luật giao dịch điện tử được lưu dự phòng hằng ngày; còn dịch vụ công trực tuyến chủ động chỉ gửi tin nhắn quảng bá dịch vụ khi người dân tự đăng ký nhận tin",
        "Bản sao số bao gồm toàn bộ thông điệp dữ liệu ký số phát sinh trong giải quyết thủ tục hành chính; còn dịch vụ công trực tuyến chủ động chỉ áp dụng khi tổ chức, cá nhân đã nộp hồ sơ bản giấy trực tiếp tại bộ phận một cửa",
        "Bản sao số là bản sao điện tử được chứng thực từ bản chính theo pháp luật chứng thực và có giá trị tương đương bản giấy; còn dịch vụ công trực tuyến chủ động là dịch vụ công toàn trình không thu phí, lệ phí trong mọi lĩnh vực",
        "Bản sao số là mô hình số động liên kết đối tượng, quá trình hoặc hệ thống thực tế, không gồm thông điệp dữ liệu GDĐT; còn dịch vụ công chủ động khai thác dữ liệu sẵn có để nhắc nhở, chuẩn bị hồ sơ, dự báo, cung cấp dịch vụ"
      ],
      answer: 3,
      citation: "Khoản 25 và Khoản 29 Điều 3 Nghị định số 224/2026/NĐ-CP",
      explanation: "Khoản 29 Điều 3 NĐ 224/2026/NĐ-CP định nghĩa Bản sao số (digital twin) là mô hình số động liên kết với đối tượng, quá trình hoặc hệ thống trong thế giới thực, được duy trì đồng bộ để quan sát, phân tích, dự báo, ra quyết định và LOẠI TRỪ rõ: không bao gồm thông điệp dữ liệu theo pháp luật về giao dịch điện tử. Khoản 25 Điều 3 định nghĩa Dịch vụ công trực tuyến chủ động là việc chuyển từ bị động sang chủ động trên cơ sở ứng dụng công nghệ số và khai thác hợp pháp dữ liệu sẵn có để phát hiện nhu cầu, sự kiện, nghĩa vụ và chủ động nhắc nhở, chuẩn bị hồ sơ, dự báo, cung cấp dịch vụ.",
      distractorMap: {
        0: "Sai vì Bản sao số là mô hình số động chứ không phải tệp sao lưu tĩnh và loại trừ thông điệp dữ liệu GDĐT; dịch vụ công chủ động không chỉ là tin nhắn quảng bá.",
        1: "Sai vì Khoản 29 Điều 3 loại trừ rõ thông điệp dữ liệu theo pháp luật giao dịch điện tử, còn dịch vụ công chủ động không chờ người dân nộp hồ sơ giấy.",
        2: "Sai vì đánh đồng khái niệm công nghệ 'Bản sao số' (digital twin) với bản sao điện tử được chứng thực từ bản chính và hiểu sai khái niệm dịch vụ công chủ động."
      },
      memoryTip: "Đ3 NĐ 224/2026: Bản sao số (k29) = mô hình số ĐỘNG (KHÔNG gồm thông điệp dữ liệu GDĐT); DVC chủ động (k25) = nhắc nhở, chuẩn bị hồ sơ, dự báo, cung cấp!"
    },
    {
      id: "V2B-020",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các nhận định sau theo các Điều 7, 8 và 11 Nghị định số 224/2026/NĐ-CP:\n(I) Kế hoạch chuyển đổi số 05 năm và hằng năm sau khi ban hành phải gửi Bộ Khoa học và Công nghệ trong thời hạn 05 ngày làm việc.\n(II) Kết quả tự đánh giá chỉ số chuyển đổi số của bộ, ngành, địa phương không thay thế kết quả đánh giá, xếp hạng do Bộ Khoa học và Công nghệ công bố.\n(III) Tên miền Cổng thông tin điện tử UBND Thành phố Hồ Chí Minh có quy định đặc thù là hochiminhcity.gov.vn; còn UBND cấp xã sử dụng tên miền cấp 4 theo cấu trúc tenphuongxa.tentinhthanh.gov.vn.\n(IV) Cổng thông tin điện tử cấp bộ và cấp tỉnh được miễn triển khai giao thức IPv6 cho đến hết năm 2030 nếu đã hỗ trợ đầy đủ IPv4.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III)",
        "Chỉ (I) và (II)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 0,
      citation: "Điểm d Khoản 3 Điều 7, Điểm c Khoản 3 Điều 8 và Khoản 4 Điều 11 Nghị định số 224/2026/NĐ-CP",
      explanation: "Nhận định (I) đúng theo điểm d khoản 3 Điều 7; (II) đúng theo điểm c khoản 3 Điều 8; (III) đúng theo khoản 4 Điều 11 (UBND tỉnh cấp 3 tentinhthanh.gov.vn, riêng TP.HCM là hochiminhcity.gov.vn, UBND cấp xã cấp 4 tenphuongxa.tentinhthanh.gov.vn). Nhận định (IV) sai vì Điều 11 yêu cầu hệ thống tên miền `.gov.vn` phải hoạt động trên nền tảng IPv6, không có ngoại lệ miễn đến 2030.",
      distractorMap: {
        1: "Sai vì bỏ sót nhận định (III) vốn ghi đúng ngoại lệ tên miền TP.HCM và quy chuẩn cấp 4 của UBND cấp xã.",
        2: "Sai vì chứa nhận định sai (IV) trái với yêu cầu bắt buộc hỗ trợ IPv6 tại Điều 11.",
        3: "Sai vì thiếu nhận định đúng (I) về mốc 05 ngày làm việc và gộp nhận định sai (IV)."
      },
      memoryTip: "Gửi KH CĐS: 05 ngày LV; tự đánh giá không thay KQ Bộ KH&CN; TP.HCM = hochiminhcity.gov.vn; xã = cấp 4 + IPv6."
    },
    {
      id: "V2B-021",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 13 và điểm i khoản 1 Điều 15 Nghị định số 224/2026/NĐ-CP, khi cơ quan nhà nước chủ động tạm ngừng cung cấp dịch vụ số để bảo trì, nâng cấp (không phải trường hợp bất khả kháng) thì phải thông báo trước chậm nhất bao nhiêu ngày làm việc, và phạm vi giải quyết của Hệ thống thông tin giải quyết TTHC cấp tỉnh được giới hạn ra sao?",
      options: [
        "Thông báo công khai chậm nhất 03 ngày làm việc trước khi tạm ngừng; Hệ thống cấp tỉnh giải quyết lại toàn bộ TTHC cấp bộ để dự phòng song song cho người dân, doanh nghiệp",
        "Thông báo công khai chậm nhất 07 ngày làm việc trước khi tạm ngừng; Hệ thống cấp tỉnh chỉ cung cấp DVC trực tuyến chưa có trên hệ thống tập trung cấp bộ và Cổng DVC quốc gia",
        "Thông báo công khai chậm nhất 10 ngày làm việc trước khi tạm ngừng; Hệ thống cấp tỉnh chỉ được phép giải quyết các thủ tục hành chính trực tuyến mức độ một phần ở cấp xã",
        "Thông báo công khai chậm nhất 05 ngày làm việc trước khi tạm ngừng; Hệ thống cấp tỉnh được tự chọn toàn bộ TTHC thuộc thẩm quyền UBND tỉnh bất kể cấp bộ đã cung cấp tập trung hay chưa"
      ],
      answer: 1,
      citation: "Điều 13 và Điểm i Khoản 1 Điều 15 Nghị định số 224/2026/NĐ-CP",
      explanation: "Điều 13 quy định khi chủ động tạm ngừng cung cấp thông tin, dịch vụ để sửa chữa, bảo trì, nâng cấp (trừ bất khả kháng), cơ quan nhà nước phải thông báo công khai chậm nhất 07 ngày làm việc trước thời điểm tạm ngừng. Điểm i khoản 1 Điều 15 quy định HTTT giải quyết TTHC cấp tỉnh chỉ cung cấp, giải quyết các DVC trực tuyến chưa được cung cấp trên HTTT tập trung cấp bộ và Cổng DVC quốc gia nhằm chống trùng lặp đầu tư.",
      distractorMap: {
        0: "Sai cả thời hạn thông báo (07 ngày LV, không phải 03) và sai nguyên tắc chống trùng lặp với hệ thống tập trung cấp bộ.",
        2: "Sai vì thời hạn thông báo là 07 ngày làm việc và hệ thống cấp tỉnh không bị giới hạn chỉ làm DVC một phần ở cấp xã.",
        3: "Sai vì thời hạn không phải 05 ngày LV và hệ thống cấp tỉnh không được cung cấp chồng chéo những DVC đã triển khai tập trung cấp bộ."
      },
      memoryTip: "Tạm ngừng chủ động = báo trước ≥ 07 ngày LV (Đ13); HTTT TTHC tỉnh chỉ làm phần CHƯA CÓ trên hệ thống tập trung bộ & Cổng DVC QG (Đ15 k1i)."
    },
    {
      id: "V2B-022",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Hệ thống dịch vụ công trực tuyến chủ động của một địa phương tự động gia hạn giấy phép cho công dân dựa trên dữ liệu đã liên thông mà không yêu cầu công dân nộp hồ sơ; sau đó công dân nhận thông báo và thực hiện quyền từ chối kết quả tự động này. Theo Điều 16 và khoản 3 Điều 17 Nghị định số 224/2026/NĐ-CP, mô hình này thuộc mức độ mấy và hệ thống bắt buộc phải đáp ứng điều kiện kỹ thuật nào?",
      options: [
        "Thuộc Mức 3 (chủ động khuyến nghị phương án dịch vụ); hệ thống chỉ cần ghi nhận ý kiến từ chối vào nhật ký lưu trữ mà không được tác động lại dữ liệu đã cấp",
        "Thuộc Mức 2 (chủ động nhắc và chuẩn bị sẵn hồ sơ); công dân không có quyền từ chối khi hệ thống đã tự động hoàn tất gia hạn theo đúng dữ liệu quốc gia",
        "Thuộc Mức 4 (tự động thực hiện không yêu cầu nộp hồ sơ); công dân có quyền từ chối sử dụng và hệ thống phải bảo đảm khôi phục nguyên trạng thông tin, dữ liệu ngay trước thời điểm tự động thực hiện",
        "Thuộc Mức 4 (tự động thực hiện không yêu cầu nộp hồ sơ); công dân muốn từ chối phải nộp đơn hủy hành chính bằng bản giấy tại Trung tâm Phục vụ hành chính công trong 15 ngày"
      ],
      answer: 2,
      citation: "Điều 16 và Khoản 3 Điều 17 Nghị định số 224/2026/NĐ-CP",
      explanation: "Điều 16 NĐ 224/2026/NĐ-CP chia DVC trực tuyến chủ động thành 4 mức: Mức 1 (chủ động nhắc), Mức 2 (nhắc + chuẩn bị hồ sơ), Mức 3 (nhắc + chuẩn bị + khuyến nghị phương án dịch vụ), Mức 4 (tự động thực hiện không yêu cầu nộp hồ sơ). Riêng Mức 4 quy định rõ tổ chức, cá nhân có quyền xác nhận, từ chối hoặc yêu cầu điều chỉnh, và hệ thống phải bảo đảm khôi phục nguyên trạng thông tin, dữ liệu ngay trước thời điểm tự động thực hiện. Khoản 3 Điều 17 cũng ghi nhận quyền từ chối sử dụng DVC trực tuyến chủ động.",
      distractorMap: {
        0: "Sai vì Mức 3 mới dừng ở chuẩn bị hồ sơ và khuyến nghị phương án chứ chưa tự động thực hiện; đồng thời hệ thống phải có cơ chế rollback nguyên trạng.",
        1: "Sai vì Mức 2 vẫn yêu cầu người dùng xác nhận/bổ sung để nộp hồ sơ và khoản 3 Điều 17 bảo đảm quyền từ chối của công dân.",
        3: "Sai vì Nghị định không bắt buộc nộp đơn hủy bằng bản giấy mà yêu cầu hệ thống kỹ thuật bảo đảm khôi phục nguyên trạng ngay trước thời điểm tự động."
      },
      memoryTip: "4 Mức DVC chủ động Đ16: 1-Nhắc → 2-Điền sẵn → 3-Khuyến nghị phương án → 4-Tự động thực hiện (BẮT BUỘC có nút rollback khôi phục nguyên trạng!)."
    },
    {
      id: "V2B-023",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: ["DOC16"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét phân công trách nhiệm giữa các Bộ trong triển khai dịch vụ công trực tuyến chủ động và vận hành Cổng Dịch vụ công quốc gia theo các Điều 18, 19 và 83 Nghị định số 224/2026/NĐ-CP:\n(I) Bộ Khoa học và Công nghệ chủ trì về kiến trúc, yêu cầu kỹ thuật, công bố và đo lường chất lượng dịch vụ công trực tuyến.\n(II) Bộ Tư pháp chủ trì rà soát thủ tục hành chính đủ điều kiện triển khai dịch vụ công trực tuyến chủ động và kiểm tra tuân thủ pháp luật về thủ tục hành chính.\n(III) Bộ Công an hướng dẫn kết nối, chia sẻ dữ liệu bắt buộc; quản trị, vận hành kỹ thuật Cổng Dịch vụ công quốc gia tại Trung tâm Dữ liệu quốc gia và Hệ thống điều phối giải quyết TTHC.\n(IV) Văn phòng Chính phủ trực tiếp quản trị kỹ thuật hạ tầng Cổng Dịch vụ công quốc gia đặt tại Trung tâm Dữ liệu quốc gia thay cho Bộ Công an.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (II) và (III)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 1,
      citation: "Điều 18, Điều 19 và Điều 83 Nghị định số 224/2026/NĐ-CP",
      explanation: "Các Điều 18, 19 và 83 NĐ 224/2026/NĐ-CP phân định rành mạch vai trò: Bộ KH&CN phụ trách kiến trúc, kỹ thuật, công bố, đo lường; Bộ Tư pháp rà soát TTHC và kiểm tra tuân thủ pháp luật TTHC; Bộ Công an hướng dẫn kết nối chia sẻ dữ liệu bắt buộc, cung cấp số liệu và quản trị, vận hành kỹ thuật Cổng DVC QG tại Trung tâm Dữ liệu quốc gia cùng Hệ thống điều phối giải quyết TTHC. Nhận định (IV) sai vì gắn nhầm vai trò quản trị kỹ thuật tại TTDLQG cho Văn phòng Chính phủ.",
      distractorMap: {
        0: "Sai vì bỏ sót nhận định đúng (III) về vai trò vận hành kỹ thuật Cổng DVC QG tại TTDLQG của Bộ Công an theo Điều 83.",
        2: "Sai vì thiếu nhận định đúng (II) về Bộ Tư pháp và chứa nhận định sai (IV).",
        3: "Sai vì nhận định (IV) mâu thuẫn trực tiếp với nhận định đúng (III) và Điều 83 NĐ 224/2026/NĐ-CP."
      },
      memoryTip: "Kiềng 3 chân DVC chủ động (NĐ 224): Bộ KH&CN (kỹ thuật/đo lường) – Bộ Tư pháp (rà soát TTHC) – Bộ Công an (dữ liệu & vận hành kỹ thuật Cổng DVC QG tại TTDLQG)."
    },
    {
      id: "V2B-024",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Về quản lý kiến trúc số quốc gia (NAS) và tiêu chuẩn, lộ trình tuân thủ nền tảng số theo các Điều 23, 24, 27, 29 và 30 Nghị định số 224/2026/NĐ-CP, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Các nền tảng số đã đưa vào vận hành trước ngày 01/7/2027 được miễn nâng cấp đáp ứng yêu cầu tối thiểu mãi mãi mà chỉ áp dụng cho nền tảng xây mới từ 01/7/2027 trở đi",
        "Dữ liệu chủ chỉ được lưu trữ tại một hệ thống số duy nhất; tiến độ các thành phần kiến trúc số phải cập nhật lên Hệ thống quản lý kiến trúc số quốc gia (NAS) do Bộ KH&CN vận hành, trừ lĩnh vực AN-QP và BMNN",
        "Ứng dụng của nền tảng số phải có khả năng kết nối định danh, xác thực điện tử qua VNeID; đánh giá tuân thủ được thực hiện bằng cách thuê thẩm tra độc lập hoặc thành lập hội đồng đánh giá",
        "Bộ Khoa học và Công nghệ kiểm tra tuân thủ nền tảng số trên phạm vi toàn quốc, Sở Khoa học và Công nghệ kiểm tra tại địa phương; riêng hệ thống AN-QP, BMNN do cơ quan chuyên trách Bộ Quốc phòng, Bộ Công an tự thực hiện"
      ],
      answer: 0,
      citation: "Điểm b Khoản 5 Điều 23, Điều 24, Khoản 2 Điều 27, Khoản 3 Điều 29 và Khoản 2, Khoản 3 Điều 30 Nghị định số 224/2026/NĐ-CP",
      explanation: "Khoản 2 Điều 27 NĐ 224/2026/NĐ-CP quy định lộ trình hai mốc rõ ràng: nền tảng số đưa vào vận hành từ ngày 01/7/2027 phải áp dụng ngay yêu cầu tối thiểu; còn nền tảng số đã vận hành trước ngày 01/7/2027 phải hoàn thành nâng cấp đáp ứng yêu cầu tối thiểu KHÔNG CHẬM HƠN NGÀY 31/12/2028 — không hề được miễn mãi mãi.",
      distractorMap: {
        1: "Sai vì đây là quy định đúng theo điểm b khoản 5 Điều 23 và Điều 24 về dữ liệu chủ và Hệ thống NAS.",
        2: "Sai vì khoản 3 Điều 29 (tích hợp VNeID) và khoản 2 Điều 30 (hai hình thức thẩm tra độc lập/hội đồng) quy định đúng như vậy.",
        3: "Sai vì phân cấp kiểm tra Bộ KH&CN – Sở KH&CN và ngoại lệ AN-QP/BMNN đúng theo khoản 3 Điều 30."
      },
      memoryTip: "Lộ trình Nền tảng số Đ27 k2: Vận hành từ 01/7/2027 → áp ngay; Vận hành trước 01/7/2027 → nâng cấp xong chậm nhất 31/12/2028."
    },
    {
      id: "V2B-025",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "phu-dinh",
      question: "Theo khoản 2 Điều 32 Nghị định số 224/2026/NĐ-CP, 04 khoản chi sau đây có 03 khoản bị LOẠI TRỪ khỏi nhiệm vụ chi ngân sách nhà nước cho chuyển đổi số theo Điều 32 và 01 khoản VẪN THUỘC nhiệm vụ chi chuyển đổi số. Khoản chi nào VẪN ĐƯỢC TÍNH thuộc nhiệm vụ chi chuyển đổi số theo Điều 32?",
      options: [
        "Kinh phí quản lý hành chính thường xuyên của Bộ Khoa học và Công nghệ và Sở Khoa học và Công nghệ các tỉnh, thành phố",
        "Chi nghiên cứu, thử nghiệm ứng dụng sản phẩm, mô hình kinh doanh mới thực hiện theo Nghị định hướng dẫn Luật Khoa học, công nghệ và đổi mới sáng tạo",
        "Chi thực hiện cơ chế thử nghiệm có kiểm soát (sandbox) thuộc phạm vi điều chỉnh của Nghị định về Luật KHCN&ĐMST và Luật Công nghiệp công nghệ số",
        "Chi mua sắm máy móc, thiết bị đầu cuối phục vụ công việc thường xuyên của cán bộ, công chức trên môi trường số (ngoại lệ không bị loại trừ tại điểm d khoản 2 Điều 32)"
      ],
      answer: 3,
      citation: "Khoản 2 Điều 32 Nghị định số 224/2026/NĐ-CP",
      explanation: "Khoản 2 Điều 32 NĐ 224/2026/NĐ-CP loại trừ 4 nhóm không thuộc nhiệm vụ chi CĐS tại Điều 32: (a) kinh phí QLHC của Bộ/Sở KH&CN; (b) chi nghiên cứu, thử nghiệm ứng dụng theo NĐ Luật KHCN&ĐMST; (c) chi thử nghiệm có kiểm soát theo NĐ Luật KHCN&ĐMST và CN công nghệ số; (d) mua sắm thay thế thiết bị làm việc theo tiêu chuẩn định mức, NGOẠI TRỪ máy móc, thiết bị đầu cuối phục vụ công việc thường xuyên trên môi trường số!",
      distractorMap: {
        0: "Sai vì đây là khoản chi bị loại trừ trực tiếp theo điểm a khoản 2 Điều 32 NĐ 224/2026/NĐ-CP.",
        1: "Sai vì khoản chi này bị loại trừ theo điểm b khoản 2 Điều 32 để tránh tính trùng với nhiệm vụ chi KHCN&ĐMST.",
        2: "Sai vì khoản chi thử nghiệm có kiểm soát này bị loại trừ theo điểm c khoản 2 Điều 32."
      },
      memoryTip: "Đ32 k2 loại trừ 4 khoản chi, nhưng có 'ngoại lệ trong ngoại lệ': thiết bị đầu cuối phục vụ làm việc trên môi trường số VẪN được tính chi CĐS!"
    },
    {
      id: "V2B-026",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một tỉnh dự kiến triển khai 02 nhiệm vụ: (1) Dự án hỗn hợp vốn đầu tư công và vốn ngoài ngân sách trong đó vốn NSNN chiếm 35% tổng mức đầu tư; (2) Đề xuất thuê dịch vụ công nghệ số trọn gói để nâng cấp, mở rộng một Hệ thống thông tin quan trọng về an ninh quốc gia đã được đầu tư từ ngân sách năm trước. Căn cứ Điều 36 Nghị định số 224/2026/NĐ-CP, phương án xử lý đúng pháp luật là gì?",
      options: [
        "Nhiệm vụ (1) không áp dụng Chương VI vì tỷ lệ vốn NSNN dưới 50%; nhiệm vụ (2) được phép thuê dịch vụ công nghệ số nếu được Bộ trưởng Bộ KH&CN xem xét chấp thuận bằng văn bản",
        "Cả hai nhiệm vụ đều được áp dụng linh hoạt cơ chế thuê dịch vụ công nghệ số không sẵn có nhằm rút ngắn thời gian đấu thầu mua sắm và tiết kiệm chi phí vận hành ban đầu",
        "Nhiệm vụ (1) thuộc Chương VI (vốn NSNN từ 30% trở lên); nhiệm vụ (2) KHÔNG được thuê dịch vụ công nghệ số vì thuộc cả hai trường hợp cấm thuê tại khoản 4 Điều 36",
        "Nhiệm vụ (1) chỉ áp dụng Chương VI khi vốn NSNN lớn hơn 50% và chiếm tỷ trọng lớn nhất; nhiệm vụ (2) chỉ cấm thuê phần nâng cấp, còn vận hành HTTT quan trọng về ANQG vẫn thuê bình thường"
      ],
      answer: 2,
      citation: "Khoản 1 và Khoản 4 Điều 36 Nghị định số 224/2026/NĐ-CP",
      explanation: "Khoản 1 Điều 36 quy định dự án sử dụng hỗn hợp nhiều nguồn vốn mà vốn NSNN chiếm từ 30% trở lên hoặc chiếm tỷ trọng lớn nhất trong tổng mức đầu tư thì áp dụng Chương VI NĐ 224/2026/NĐ-CP. Khoản 4 Điều 36 cấm áp dụng hình thức thuê dịch vụ công nghệ số đối với: (1) hoạt động nâng cấp, mở rộng hệ thống đã đầu tư/mua sắm và (2) hệ thống thông tin quan trọng về an ninh quốc gia.",
      distractorMap: {
        0: "Sai vì ngưỡng áp dụng dự án hỗn hợp là từ 30% trở lên (hoặc lớn nhất), không phải 50%; đồng thời khoản 4 Điều 36 cấm thuê dịch vụ cho hệ thống đã đầu tư và HTTT QTANQG.",
        1: "Sai vì khoản 4 Điều 36 quy định rõ không áp dụng thuê dịch vụ công nghệ số đối với nhiệm vụ (2).",
        3: "Sai vì mốc tỷ trọng vốn là từ 30% trở lên (hoặc lớn nhất) và hệ thống QTANQG bị cấm áp dụng thuê dịch vụ công nghệ số theo khoản 4 Điều 36."
      },
      memoryTip: "Đ36 NĐ 224: Hỗn hợp vốn NSNN ≥30% (hoặc lớn nhất) → áp Chương VI; CẤM thuê dịch vụ CNS cho (1) nâng cấp/mở rộng hệ thống đã đầu tư và (2) HTTT QTANQG."
    },
    {
      id: "V2B-027",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: ["DOC11"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các quy định về cơ chế đặc thù \"Phát triển thử nghiệm\" tại Điều 39 Nghị định số 224/2026/NĐ-CP:\n(I) Thời gian thử nghiệm không quá 01 năm; cơ quan nhà nước gửi trực tiếp yêu cầu tới 01 doanh nghiệp có khả năng, doanh nghiệp chịu toàn bộ chi phí trong quá trình thử nghiệm.\n(II) Thông tin, dữ liệu hình thành trong thử nghiệm thuộc sở hữu của cơ quan nhà nước, còn trang thiết bị (phần mềm, phần cứng) thuộc sở hữu của doanh nghiệp thực hiện thử nghiệm.\n(III) Khi đạt yêu cầu và có báo cáo kiểm toán độc lập, doanh nghiệp có thể được hỗ trợ tối đa không quá 30% chi phí thử nghiệm và không vượt quá 15 tỷ đồng, đồng thời có thể được đặt hàng lập dự án theo thiết kế 01 bước.\n(IV) Nếu doanh nghiệp giả mạo hồ sơ để nhận hỗ trợ thì phải nộp trả toàn bộ trong 30 ngày kèm tiền phạt tính theo lãi suất tiền gửi không kỳ hạn thấp nhất của ngân hàng thương mại cổ phần.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III)",
        "Chỉ (I) và (III)",
        "Chỉ (II), (III) và (IV)",
        "Chỉ (I), (II) và (IV)"
      ],
      answer: 0,
      citation: "Khoản 3, Khoản 4, Khoản 6, Khoản 8 và Khoản 10 Điều 39 Nghị định số 224/2026/NĐ-CP",
      explanation: "Các nhận định (I), (II), (III) đều đúng nguyên văn khoản 3, 4, 6, 8 Điều 39 NĐ 224/2026/NĐ-CP. Nhận định (IV) sai tinh vi ở lãi suất phạt: khoản 10 Điều 39 quy định tiền phạt tính theo LÃI SUẤT TIỀN VAY BÌNH QUÂN của các ngân hàng thương mại nhà nước tại cùng thời điểm (không phải lãi suất tiền gửi không kỳ hạn của NHTM cổ phần).",
      distractorMap: {
        1: "Sai vì bỏ sót nhận định đúng (II) về phân định quyền sở hữu rành mạch giữa dữ liệu (cơ quan nhà nước) và thiết bị/PM (doanh nghiệp).",
        2: "Sai vì chứa nhận định sai (IV) bóp méo cách tính lãi suất phạt bồi hoàn và bỏ sót nhận định đúng (I).",
        3: "Sai vì thiếu nhận định đúng (III) về trần hỗ trợ 30%/15 tỷ đồng và chứa nhận định sai (IV)."
      },
      memoryTip: "Sandbox Đ39: ≤1 năm – gửi 1 DN – dữ liệu của NN/thiết bị của DN – hỗ trợ ≤30% & ≤15 tỷ (có kiểm toán độc lập) – đặt hàng TK 1 bước – bồi hoàn 30 ngày + lãi suất TIỀN VAY bình quân NHTM Nhà nước."
    },
    {
      id: "V2B-028",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo các Điều 42, 50 và 53 Nghị định số 224/2026/NĐ-CP về dự án đầu tư phát triển chuyển đổi số, phát biểu nào sau đây là ĐÚNG về thiết kế 01 bước, gói thầu EP phần mềm nội bộ và thời hạn thẩm định?",
      options: [
        "Thiết kế 01 bước chỉ áp dụng cho dự án có tổng mức đầu tư không quá 15 tỷ đồng; thời hạn thẩm định dự án nhóm A tối đa 45 ngày làm việc và nhóm B, C tối đa 30 ngày làm việc kể từ ngày nhận đủ hồ sơ hợp lệ",
        "Thiết kế 01 bước áp dụng cho dự án/hạng mục không quá 20 tỷ đồng; gói thầu EP phần mềm nội bộ không phải thẩm định, duyệt thiết kế chi tiết do nhà thầu lập; thẩm định tối đa 30 ngày (nhóm A) và 20 ngày làm việc (nhóm B, C)",
        "Gói thầu EP lập thiết kế chi tiết và triển khai phần mềm nội bộ vẫn bắt buộc phải gửi Bộ KH&CN thẩm định lại thiết kế chi tiết trước khi lập trình; thời hạn quyết định đầu tư tối đa là 10 ngày làm việc đối với mọi nhóm dự án",
        "Thời gian lấy ý kiến thẩm định thiết kế tối đa 05 ngày làm việc đối với cơ quan chuyên môn; thời hạn thẩm định điều chỉnh dự án tối đa 15 ngày làm việc đối với nhóm A và 10 ngày làm việc đối với nhóm B, C"
      ],
      answer: 1,
      citation: "Khoản 2 Điều 42, Khoản 5 Điều 50, Khoản 6 Điều 53 và Khoản 5 Điều 54 Nghị định số 224/2026/NĐ-CP",
      explanation: "Khoản 2 Điều 42 quy định thiết kế 01 bước cho dự án hoặc hạng mục đầu tư hệ thống có TMĐT không quá 20 tỷ đồng. Khoản 6 Điều 53 quy định gói thầu EP lập TKCT và triển khai PM nội bộ không phải thẩm định, phê duyệt TKCT do nhà thầu triển khai lập. Khoản 5 Điều 50 quy định thời gian thẩm định tối đa 30 ngày LV (nhóm A, trong đó thiết kế ≤15 ngày LV) và 20 ngày LV (nhóm B, C, trong đó thiết kế ≤10 ngày LV); quyết định đầu tư ≤05 ngày LV (nhóm A) và ≤03 ngày LV (nhóm B, C).",
      distractorMap: {
        0: "Sai vì ngưỡng thiết kế 01 bước là 20 tỷ đồng (không phải 15 tỷ) và thời hạn thẩm định là 30/20 ngày làm việc (không phải 45/30).",
        2: "Sai vì khoản 6 Điều 53 miễn thẩm định/phê duyệt TKCT do nhà thầu triển khai lập ở gói thầu EP PM nội bộ, và thời hạn QĐ đầu tư là 5/3 ngày LV.",
        3: "Sai vì gửi lấy ý kiến thẩm định thiết kế trong 02 ngày LV và thẩm định điều chỉnh dự án tối đa chỉ 05 ngày LV (Đ54 k5)."
      },
      memoryTip: "Đầu tư CĐS NĐ 224: TK 1 bước ≤20 tỷ; EP PM nội bộ miễn thẩm định TKCT nhà thầu lập; thẩm định 30/20 ngày LV (TK 15/10), QĐ 5/3 ngày LV."
    },
    {
      id: "V2B-029",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Quy định về bảo hành sản phẩm, quản trị vận hành bảo trì và thành lập Ban quản lý dự án tại các Điều 59, 60 và 61 Nghị định số 224/2026/NĐ-CP thể hiện cơ chế quản lý mới nào sau đây?",
      options: [
        "Dự án quan trọng quốc gia và nhóm A bảo hành tối thiểu 12 tháng với mức tiền bảo hành 05%; dự án nhóm B, C bảo hành tối thiểu 24 tháng với mức tiền bảo hành 03% và áp dụng chung cho cả thuê dịch vụ công nghệ số",
        "Quy định bảo hành Điều 59 và quản trị vận hành, bảo trì Điều 60 được áp dụng bắt buộc cho cả dự án đầu tư phát triển lẫn dự án thuê dịch vụ công nghệ số, đồng thời cấm chỉ định thầu nhà cung cấp sản phẩm dự án",
        "Dự án mua sắm trang thiết bị công nghệ số trên 20 tỷ đồng bắt buộc phải thành lập Ban quản lý dự án riêng và bị cấm chỉ định thầu nhà cung cấp sản phẩm dự án để thực hiện công tác quản trị vận hành, bảo trì",
        "Bảo hành tối thiểu 24 tháng/03% (QTQG, nhóm A) và 12 tháng/05% (nhóm B, C), không áp dụng thuê dịch vụ; được chỉ định thầu bên cung cấp để vận hành, bảo trì; dự án mua sắm hoặc đầu tư/thuê ≤ 20 tỷ có thể không lập Ban QLDA"
      ],
      answer: 3,
      citation: "Điều 59, Điều 60 và Khoản 2 Điều 61 Nghị định số 224/2026/NĐ-CP",
      explanation: "Điều 59 quy định bảo hành 24 tháng (tiền bảo hành ≥3%) cho dự án QTQG, nhóm A và 12 tháng (≥5%) cho nhóm B, C; khoản 4 Điều 59 và khoản 4 Điều 60 đều khẳng định không áp dụng cho dự án thuê dịch vụ công nghệ số. Khoản 3 Điều 60 cho phép chỉ định thầu nhà cung cấp sản phẩm dự án để vận hành, bảo trì. Khoản 2 Điều 61 cho phép không lập Ban QLDA với dự án đầu tư hệ thống/thuê DV ≤20 tỷ hoặc dự án mua sắm (không giới hạn quy mô).",
      distractorMap: {
        0: "Sai vì đã đảo ngược hoàn toàn thời hạn bảo hành (24 vs 12 tháng) và tỷ lệ tiền bảo hành (3% vs 5%) giữa nhóm A và nhóm B, C.",
        1: "Sai vì cả khoản 4 Điều 59 và khoản 4 Điều 60 đều loại trừ dự án thuê dịch vụ công nghệ số khỏi phạm vi áp dụng.",
        2: "Sai vì dự án mua sắm được phép không lập Ban QLDA ở mọi mức vốn và khoản 3 Điều 60 cho phép chỉ định thầu vận hành, bảo trì."
      },
      memoryTip: "Bảo hành ngược tỷ lệ: Nhóm A/QTQG = 24 tháng – 3%; Nhóm B, C = 12 tháng – 5% (thuê DV không áp dụng Đ59 & Đ60)."
    },
    {
      id: "V2B-030",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các quy định về dự án chi thường xuyên, kế hoạch thuê dịch vụ công nghệ số không sẵn có và chế độ báo cáo sau hoàn thành tại các Điều 65, 67 và 68 Nghị định số 224/2026/NĐ-CP:\n(I) Các hoạt động khắc phục sự cố thiên tai, an ninh mạng, nâng cấp ngay do thay đổi TTHC theo VBQPPL hoặc nhiệm vụ chỉ đạo đột xuất của Bộ trưởng/Chủ tịch UBND tỉnh thuộc diện không phải lập dự án hoặc kế hoạch thuê dịch vụ.\n(II) Thời gian thẩm định kế hoạch thuê dịch vụ không sẵn có tối đa 20 ngày làm việc (đơn vị chuyên môn tối đa 10 ngày làm việc; yêu cầu bổ sung hồ sơ trong 03 ngày làm việc) và phê duyệt tối đa 03 ngày làm việc.\n(III) Sau khi hoàn thành dự án, chủ đầu tư gửi thông tin trong 20 ngày, đơn vị chuyên môn gửi Bộ Khoa học và Công nghệ trong 30 ngày; việc đánh giá hoàn thành mục tiêu thực hiện định kỳ vào tháng 01 hằng năm.\n(IV) Kế hoạch thuê dịch vụ công nghệ số không sẵn có phải gửi Bộ Tài chính thẩm định thiết kế kỹ thuật trước khi UBND cấp tỉnh xem xét phê duyệt.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (I), (II) và (III)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 2,
      citation: "Khoản 1 Điều 65, Điều 67 và Điều 68 Nghị định số 224/2026/NĐ-CP",
      explanation: "Nhận định (I), (II), (III) hoàn toàn khớp với khoản 1 Điều 65, Điều 67 và Điều 68 NĐ 224/2026/NĐ-CP. Nhận định (IV) sai vì đơn vị chuyên môn về chuyển đổi số thuộc cấp thẩm quyền (không phải Bộ Tài chính) thẩm định thiết kế sơ bộ/phương án kỹ thuật của kế hoạch thuê dịch vụ không sẵn có.",
      distractorMap: {
        0: "Sai vì bỏ sót nhận định đúng (III) về chuỗi mốc 20 ngày – 30 ngày – tháng 01 hằng năm tại Điều 68.",
        1: "Sai vì thiếu nhận định (II) và chứa nhận định sai (IV) về thẩm quyền thẩm định kỹ thuật của Bộ Tài chính.",
        3: "Sai vì thiếu nhận định đúng (I) về các trường hợp miễn lập kế hoạch thuê/dự án và chứa nhận định sai (IV)."
      },
      memoryTip: "Thuê DV không sẵn có (Đ67): thẩm định ≤20 ngày LV (chuyên môn 10, bổ sung 3), duyệt ≤3 ngày LV; Hoàn thành (Đ68): 20 ngày – 30 ngày – tháng 01."
    },
    {
      id: "V2B-031",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo các Điều 73, 75, 78 và 79 Nghị định số 224/2026/NĐ-CP về kinh tế số và xã hội số, quy định nào sau đây là CHÍNH XÁC về điều kiện hỗ trợ doanh nghiệp nhỏ và vừa và tổ chức hoạt động của Tổ công nghệ số cộng đồng?",
      options: [
        "DNNVV chưa nhận hỗ trợ NSNN cùng nội dung trong năm (nhiều chính sách chọn 01 mức); Điểm hỗ trợ xã hội số do UBND cấp xã tổ chức; Tổ công nghệ số cộng đồng tự nguyện, không phát sinh biên chế, phụ cấp không quá mức người hoạt động không chuyên trách ở thôn",
        "DNNVV được nhận cộng dồn đồng thời tối đa 03 gói hỗ trợ từ ngân sách nhà nước có cùng nội dung trong một năm tài chính; Tổ công nghệ số cộng đồng được bố trí tối thiểu 02 biên chế viên chức chuyên trách hưởng lương từ ngân sách nhà nước tại mỗi thôn, tổ dân phố",
        "Điểm hỗ trợ xã hội số do Sở Khoa học và Công nghệ trực tiếp thành lập, quản lý và chi trả lương hằng tháng; mức phụ cấp thành viên Tổ công nghệ số cộng đồng ấn định bằng 1,5 lần mức lương cơ sở áp dụng thống nhất trên toàn quốc",
        "DNNVV chỉ cần đăng ký thành lập trên 03 năm là đương nhiên được hỗ trợ mà không cần xét trùng nguồn ngân sách nhà nước; Tổ công nghệ số cộng đồng trực thuộc Ủy ban nhân dân cấp tỉnh và chỉ tổ chức hoạt động tại các phường khu vực đô thị"
      ],
      answer: 0,
      citation: "Điểm c Khoản 2 Điều 73, Khoản 3 Điều 75, Điều 78 và Điều 79 Nghị định số 224/2026/NĐ-CP",
      explanation: "Điểm c khoản 2 Điều 73 yêu cầu DNNVV chưa nhận hỗ trợ NSNN cùng nội dung trong cùng năm; khoản 3 Điều 75 quy định nếu thuộc nhiều chính sách cùng nội dung thì chỉ được chọn 01 mức hỗ trợ. Điều 78 giao UBND cấp xã tổ chức Điểm hỗ trợ xã hội số. Điều 79 quy định Tổ công nghệ số cộng đồng ở thôn, tổ dân phố hoạt động tự nguyện, không phát sinh biên chế, mức phụ cấp không vượt quá mức người hoạt động không chuyên trách ở thôn, tổ dân phố.",
      distractorMap: {
        1: "Sai vì cấm nhận trùng hỗ trợ NSNN cùng nội dung trong cùng năm và Tổ CNSCĐ không phát sinh biên chế.",
        2: "Sai vì Điểm hỗ trợ XHS do UBND cấp xã tổ chức và trần phụ cấp Tổ CNSCĐ tính theo mức người hoạt động không chuyên trách ở thôn, tổ dân phố.",
        3: "Sai vì có điều kiện không trùng hỗ trợ cùng năm và Tổ CNSCĐ được thành lập tại thôn, tổ dân phố gắn với chính quyền cấp xã."
      },
      memoryTip: "Xã hội số NĐ 224: DNNVV không nhận trùng trong năm (chọn 1 mức); Điểm hỗ trợ XHS = UBND xã; Tổ CNSCĐ = không biên chế, phụ cấp ≤ mức không chuyên trách thôn/TDP."
    },
    {
      id: "V2B-032",
      round: 2,
      tier: "danh-do",
      docId: "DOC09",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Theo Điều 90 và Điều 91 Nghị định số 224/2026/NĐ-CP (hiệu lực từ ngày 01/7/2026), Nghị định này bãi bỏ những văn bản nào và quy định chuyển tiếp đặc biệt gì cho nhiệm vụ phát triển thử nghiệm đang triển khai trước ngày 01/7/2026?",
      options: [
        "Bãi bỏ Nghị định 73/2019/NĐ-CP và Nghị định 82/2024/NĐ-CP; mọi nhiệm vụ phát triển thử nghiệm đang triển khai theo Nghị định 45/2026/NĐ-CP phải hủy bỏ hoàn toàn và nộp hồ sơ đăng ký xét duyệt lại từ đầu",
        "Bãi bỏ NĐ 45/2026, NĐ 42/2022 và NĐ 64/2007; nhiệm vụ phát triển thử nghiệm đang làm hoặc đã xong theo NĐ 45/2026 được áp dụng cơ chế hỗ trợ chi phí và đặt hàng theo Điều 39 NĐ 224/2026/NĐ-CP",
        "Chỉ bãi bỏ Nghị định 64/2007/NĐ-CP về ứng dụng CNTT, đồng thời giữ nguyên song song hiệu lực của Nghị định 42/2022/NĐ-CP và Nghị định 45/2026/NĐ-CP cho đến hết giai đoạn chuyển tiếp ngày 31/12/2028",
        "Bãi bỏ Nghị định 45/2026/NĐ-CP và Nghị định 47/2020/NĐ-CP; mọi dự án đã có báo cáo thẩm định trước ngày 01/7/2026 bắt buộc chuyển toàn bộ sang thực hiện theo Nghị định 224/2026/NĐ-CP không được tiếp tục theo quy định cũ"
      ],
      answer: 1,
      citation: "Điều 90 và Điều 91 Nghị định số 224/2026/NĐ-CP",
      explanation: "Điều 90 NĐ 224/2026/NĐ-CP bãi bỏ NĐ 45/2026/NĐ-CP, NĐ 42/2022/NĐ-CP và NĐ 64/2007/NĐ-CP kể từ 01/7/2026. Điều 91 quy định dự án đã quyết định hoặc có báo cáo thẩm định trước 01/7/2026 tiếp tục theo NĐ 45/2026 (trừ khi cấp thẩm quyền chọn NĐ 224/2026); đặc biệt, hoạt động phát triển thử nghiệm đang thực hiện hoặc đã xong theo NĐ 45/2026 được hưởng cơ chế hỗ trợ chi phí và đặt hàng tại Điều 39 NĐ 224/2026/NĐ-CP.",
      distractorMap: {
        0: "Sai vì NĐ 73/2019 và NĐ 82/2024 đã được thay thế trước đó bởi NĐ 45/2026, và nhiệm vụ thử nghiệm theo NĐ 45/2026 không bị hủy bỏ.",
        2: "Sai vì cả ba Nghị định 45/2026, 42/2022 và 64/2007 đều bị bãi bỏ ngay từ 01/7/2026 theo Điều 90.",
        3: "Sai vì NĐ 47/2020 bị bãi bỏ bởi NĐ 278/2025 (không phải NĐ 224/2026) và dự án đã thẩm định vẫn được quyền tiếp tục theo NĐ 45/2026."
      },
      memoryTip: "Đ90 NĐ 224 bãi bỏ bộ ba: NĐ 45/2026 + NĐ 42/2022 + NĐ 64/2007; thử nghiệm theo NĐ 45/2026 được hưởng trọn ưu đãi Đ39 NĐ 224."
    },
    {
      id: "V2B-033",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 3 Thông tư số 39/2026/TT-BKHCN hướng dẫn xác định chi phí hoạt động chuyển đổi số bằng nguồn chi thường xuyên, thời hạn tham chiếu kết quả lựa chọn nhà thầu tương tự và căn cứ tính chi phí tự thực hiện quản trị, vận hành, số hóa, AI của cơ quan được quy định như thế nào?",
      options: [
        "Tham chiếu kết quả lựa chọn nhà thầu tương tự trong tối đa 06 tháng gần nhất; trường hợp tự thực hiện chỉ áp dụng định mức khoán sản phẩm trọn gói theo quyết định riêng của Bộ Tài chính ban hành hằng năm",
        "Tham chiếu kết quả lựa chọn nhà thầu tương tự trong tối đa 24 tháng gần nhất; trường hợp tự thực hiện quản trị, vận hành, số hóa được chi trả thù lao ngang bằng mức chuyên gia tư vấn cao cấp quốc tế",
        "Tham chiếu kết quả lựa chọn nhà thầu tương tự trong tối đa 12 tháng gần nhất; khi tự thực hiện quản trị, vận hành, bảo trì, ANM, số hóa, AI thì căn cứ chế độ trả lương làm thêm giờ của CBCCVC, người lao động",
        "Tham chiếu kết quả lựa chọn nhà thầu tương tự không giới hạn thời gian trong vòng 05 năm gần nhất; cơ quan nhà nước tuyệt đối không được phép tự thực hiện quản trị, vận hành hay số hóa dữ liệu bằng nguồn chi thường xuyên"
      ],
      answer: 2,
      citation: "Điều 3 Thông tư số 39/2026/TT-BKHCN",
      explanation: "Điều 3 Thông tư 39/2026/TT-BKHCN quy định khi mua sắm, thuê ngoài thiết bị, phần mềm, an ninh mạng, số hóa có thể tham chiếu kết quả lựa chọn nhà thầu tương tự trong thời hạn tối đa 12 tháng gần nhất; trường hợp cơ quan tự thực hiện quản trị, vận hành, bảo trì, an ninh mạng, số hóa, ứng dụng AI thì căn cứ chế độ làm thêm giờ của CBCCVC (TTLT 08/2005/TTLT-BNV-BTC) và người lao động hợp đồng (NĐ 145/2020/NĐ-CP).",
      distractorMap: {
        0: "Sai vì khung thời gian tham chiếu KQ lựa chọn nhà thầu tương tự là tối đa 12 tháng (không phải 06 tháng) và cơ chế tự thực hiện dựa trên chế độ làm thêm giờ.",
        1: "Sai vì mốc thời gian tối đa là 12 tháng (không phải 24 tháng) và CBCCVC tự thực hiện không hưởng thù lao chuyên gia quốc tế.",
        3: "Sai vì không được tham chiếu tới 05 năm và Thông tư 39 cho phép rõ cơ chế tự thực hiện bằng chế độ làm thêm giờ."
      },
      memoryTip: "TT 39 Đ3: Tham chiếu giá trúng thầu tương tự ≤ 12 tháng gần nhất; tự làm (vận hành/số hóa/AI) = chế độ làm thêm giờ CBCCVC & HĐLĐ."
    },
    {
      id: "V2B-034",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo điểm a và điểm k khoản 7 Điều 3 Thông tư số 39/2026/TT-BKHCN, tổ hợp mức chi tối đa nào sau đây là ĐÚNG đối với hoạt động xây dựng chiến lược, kế hoạch, kiến trúc số và tổ chức hội thảo chuyên môn?",
      options: [
        "Đề cương tổng quát 1,2 triệu; đề cương chi tiết 2 triệu; soạn thảo chiến lược/kiến trúc 5 triệu; Chủ tịch Hội đồng xét duyệt 1,5 triệu/buổi; báo cáo viên hội thảo và nhận xét phản biện cùng 1 triệu đồng",
        "Đề cương chi tiết 1 triệu; đề cương tổng quát 1,5 triệu; Chủ tịch Hội đồng xét duyệt 1,5 triệu/buổi; Chủ trì hội thảo chuyên môn 1 triệu/buổi; nhận xét phản biện 2 triệu/bài; thành viên hội thảo 500 nghìn/buổi",
        "Đề cương chi tiết 2 triệu; ý kiến thẩm định không lập hội đồng 1 triệu/văn bản; thành viên, thư ký hội đồng 500 nghìn/buổi; báo cáo giải trình tiếp thu 1 triệu; ý kiến chuyên gia tư vấn 1 triệu/văn bản",
        "Đề cương chi tiết 1,2 triệu; đề cương tổng quát 2 triệu; soạn thảo chiến lược/kiến trúc 3 triệu; Chủ tịch Hội đồng, thẩm định không lập Hội đồng và Chủ trì hội thảo tối đa 2 triệu; Báo cáo viên và phản biện tối đa 1,5 triệu"
      ],
      answer: 3,
      citation: "Điểm a và Điểm k Khoản 7 Điều 3 Thông tư số 39/2026/TT-BKHCN",
      explanation: "Thông tư 39/2026/TT-BKHCN quy định chính xác các mức chi tối đa tại k7a & k7k Điều 3: đề cương chi tiết 1,2 triệu; đề cương tổng quát 2 triệu; soạn thảo chiến lược/kế hoạch/kiến trúc 3 triệu; báo cáo giải trình tiếp thu 500 nghìn; ý kiến chuyên gia 500 nghìn/VB; Chủ tịch HĐ xét duyệt 2 triệu/buổi; Thành viên/thư ký HĐ 700 nghìn/buổi; phản biện 1,5 triệu/bài; ủy viên 700 nghìn/bài; thẩm định không lập HĐ 2 triệu/VB; Hội thảo: Chủ trì 2 triệu/buổi, Thư ký 700 nghìn/buổi, Báo cáo viên 1,5 triệu/báo cáo, Thành viên 300 nghìn/buổi.",
      distractorMap: {
        0: "Sai vì đã tráo ngược đề cương tổng quát (2tr) với đề cương chi tiết (1,2tr) và sai mức soạn thảo (3tr), báo cáo viên (1,5tr).",
        1: "Sai toàn bộ các mức: Chủ tịch HĐ và Chủ trì hội thảo đều là 2 triệu/buổi, phản biện 1,5 triệu/bài, thành viên hội thảo 300 nghìn/buổi.",
        2: "Sai vì thẩm định không lập HĐ là 2 triệu/VB, thành viên/thư ký HĐ 700 nghìn/buổi, giải trình tiếp thu và ý kiến chuyên gia cùng 500 nghìn."
      },
      memoryTip: "Mức chi TT 39: Nhóm 2tr (ĐC tổng quát, CT Hội đồng, Thẩm định không HĐ, Chủ trì hội thảo); Nhóm 1,5tr (Phản biện, Báo cáo viên); Nhóm 700k (TV/Thư ký HĐ, Ủy viên, Thư ký HT)."
    },
    {
      id: "V2B-035",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Căn cứ điểm m khoản 7 và khoản 8 Điều 3 Thông tư số 39/2026/TT-BKHCN về chi hỗ trợ Tổ công nghệ số cộng đồng và chi ứng dụng, phát triển trí tuệ nhân tạo (AI), phát biểu nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Ủy ban nhân dân cấp xã có thẩm quyền trực tiếp quyết định chính sách, nội dung và mức chi hỗ trợ Tổ công nghệ số cộng đồng từ ngân sách trung ương mà không cần Hội đồng nhân dân cấp tỉnh ban hành",
        "Hội đồng nhân dân cấp tỉnh có thẩm quyền quyết định chính sách, nội dung và mức chi hỗ trợ hoạt động của Tổ công nghệ số cộng đồng từ ngân sách địa phương, bao gồm phụ cấp và hỗ trợ gói cước viễn thông",
        "Khoản chi ứng dụng, phát triển trí tuệ nhân tạo tại khoản 8 Điều 3 bao gồm chi thuê hoặc mua tài khoản AI, chi làm sạch dữ liệu, chuẩn hóa và gán nhãn tập dữ liệu phục vụ huấn luyện mô hình trí tuệ nhân tạo",
        "Khoản chi ứng dụng, phát triển trí tuệ nhân tạo còn bao gồm cả chi đánh giá, phân loại mức độ rủi ro hệ thống AI theo quy định pháp luật và chi huấn luyện lại mô hình trong suốt quá trình vận hành thực tế"
      ],
      answer: 0,
      citation: "Điểm m Khoản 7 và Khoản 8 Điều 3 Thông tư số 39/2026/TT-BKHCN",
      explanation: "Điểm m khoản 7 Điều 3 Thông tư 39/2026/TT-BKHCN quy định Hội đồng nhân dân cấp tỉnh quyết định chính sách, nội dung và mức chi hỗ trợ Tổ công nghệ số cộng đồng từ nguồn ngân sách địa phương — UBND cấp xã không có thẩm quyền tự quyết định khung mức chi từ ngân sách trung ương.",
      distractorMap: {
        1: "Sai vì đây là nội dung hoàn toàn chính xác theo điểm m khoản 7 Điều 3 Thông tư 39/2026/TT-BKHCN.",
        2: "Sai vì khoản 8 Điều 3 liệt kê rõ các nội dung chi thuê/mua tài khoản AI, làm sạch và gán nhãn dữ liệu huấn luyện.",
        3: "Sai vì chi phân loại rủi ro AI và huấn luyện lại mô hình là các hạng mục chi AI hợp lệ tại khoản 8 Điều 3."
      },
      memoryTip: "Hỗ trợ Tổ CNSCĐ = HĐND cấp tỉnh quyết từ NSĐP (Đ3 k7m); Chi AI (Đ3 k8) phủ từ tài khoản AI, gán nhãn/làm sạch, phân loại rủi ro đến huấn luyện lại mô hình."
    },
    {
      id: "V2B-036",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các quy định về phương pháp xác định sơ bộ tổng mức đầu tư, hệ số dự phòng Kdp và dự toán gói thầu EP phần mềm nội bộ theo Điều 4 và Điều 5 Thông tư số 39/2026/TT-BKHCN:\n(I) Trường hợp áp dụng phương pháp báo giá để xác định sơ bộ tổng mức đầu tư mà chỉ thu thập được 01 báo giá thì vẫn hợp lệ nếu thuyết minh rõ lý do, và không bắt buộc phải có giải pháp kỹ thuật chi tiết.\n(II) Hệ số dự phòng Kdp trong dự án đầu tư phát triển được khống chế tối đa 10% đối với tổng mức đầu tư, 7% đối với dự toán dự án và 5% đối với báo cáo kinh tế - kỹ thuật.\n(III) Đối với gói thầu EP (lập thiết kế chi tiết và triển khai phần mềm nội bộ), dự toán làm căn cứ thực hiện và thanh quyết toán chính là tổng mức đầu tư được cấp có thẩm quyền phê duyệt.\n(IV) Mức hệ số dự phòng Kdp của báo cáo kinh tế - kỹ thuật được phép lập cao hơn dự toán dự án thiết kế 02 bước lên tới tối đa 12% để phòng trượt giá.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (II) và (III)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 1,
      citation: "Điều 4 và Khoản 5, Khoản 7 Điều 5 Thông tư số 39/2026/TT-BKHCN",
      explanation: "Điều 4 quy định 05 phương pháp xác định sơ bộ TMĐT, trong đó phương pháp báo giá yêu cầu tối thiểu 01 báo giá (nếu 01 báo giá phải nêu rõ lý do và không bắt buộc chi tiết giải pháp kỹ thuật). Khoản 5 Điều 5 ấn định trần Kdp: ≤10% (TMĐT), ≤7% (dự toán), ≤5% (báo cáo kinh tế - kỹ thuật). Khoản 7 Điều 5 khẳng định với gói thầu EP PM nội bộ, dự toán làm căn cứ thực hiện và thanh quyết toán là TMĐT được duyệt. Nhận định (IV) sai vì trần Kdp của BCKTKT chỉ tối đa 5%.",
      distractorMap: {
        0: "Sai vì bỏ sót nhận định đúng (III) về nguyên tắc dùng TMĐT làm dự toán thanh quyết toán của gói thầu EP phần mềm nội bộ.",
        2: "Sai vì thiếu nhận định đúng (II) và chứa nhận định sai (IV) thổi phồng Kdp của BCKTKT lên 12%.",
        3: "Sai vì nhận định (IV) mâu thuẫn trực tiếp với mức trần 5% của báo cáo kinh tế - kỹ thuật tại nhận định (II)."
      },
      memoryTip: "Bậc thang Kdp Đ5 k5 TT 39: TMĐT ≤ 10% → Dự toán ≤ 7% → BCKTKT ≤ 5%; Gói EP PM nội bộ lấy TMĐT làm dự toán thanh quyết toán!"
    },
    {
      id: "V2B-037",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sau khi hoàn thành phát triển thử nghiệm đạt yêu cầu và đã nhận 10 tỷ đồng kinh phí hỗ trợ của Nhà nước theo Điều 39 Nghị định 224/2026/NĐ-CP, Doanh nghiệp X được cơ quan nhà nước đặt hàng triển khai hệ thống chính thức theo hình thức gói thầu EP. Căn cứ khoản 8 Điều 5 Thông tư số 39/2026/TT-BKHCN, cách xác định dự toán đặt hàng và xử lý khoản 10 tỷ đồng đã hỗ trợ nào sau đây là ĐÚNG?",
      options: [
        "Dự toán đặt hàng gói thầu EP xác định dựa trên sơ bộ tổng mức đầu tư; khoản 10 tỷ đồng hỗ trợ thử nghiệm được cộng dồn giữ nguyên trong giá hợp đồng đặt hàng như phần thưởng khuyến khích đổi mới sáng tạo của Nhà nước",
        "Dự toán đặt hàng EP phải lập lại hoàn toàn theo báo cáo kinh tế - kỹ thuật thiết kế 02 bước; doanh nghiệp bắt buộc hoàn trả đủ 10 tỷ đồng vào ngân sách nhà nước trước khi thương thảo ký hợp đồng đặt hàng",
        "Dự toán đặt hàng EP lấy theo giá chào cạnh tranh thấp nhất của 03 doanh nghiệp tương tự trên thị trường; khoản 10 tỷ đồng hỗ trợ thử nghiệm được trừ cố định 50% khi thực hiện quyết toán dự án hoàn thành",
        "Dự toán đặt hàng EP xác định trên cơ sở tổng mức đầu tư được duyệt (chìa khóa trao tay dựa trên sơ bộ TMĐT hoặc dự kiến kinh phí); khi thương thảo hợp đồng phải bảo đảm không trùng lặp chi phí đã hỗ trợ thử nghiệm"
      ],
      answer: 3,
      citation: "Khoản 8 Điều 5 Thông tư số 39/2026/TT-BKHCN; Khoản 6 và Khoản 8 Điều 39 Nghị định số 224/2026/NĐ-CP",
      explanation: "Khoản 8 Điều 5 Thông tư 39/2026/TT-BKHCN phân biệt hai căn cứ lập dự toán đặt hàng sau thử nghiệm: đặt hàng chìa khóa trao tay căn cứ sơ bộ TMĐT hoặc dự kiến kinh phí, còn đặt hàng EP căn cứ TMĐT được duyệt; đồng thời khi thương thảo phải rà soát loại trừ, bảo đảm không trùng lặp kinh phí đã được Nhà nước hỗ trợ thử nghiệm theo Điều 39 NĐ 224/2026/NĐ-CP.",
      distractorMap: {
        0: "Sai vì đặt hàng EP căn cứ TMĐT (không phải sơ bộ TMĐT) và nghiêm cấm tính trùng phần kinh phí đã được Nhà nước hỗ trợ.",
        1: "Sai vì đặt hàng sau thử nghiệm lập theo thiết kế 01 bước (Đ39 k8 NĐ 224) và không buộc nộp trả 10 tỷ trước ký hợp đồng mà chỉ loại trừ trùng lặp khi thương thảo.",
        2: "Sai vì đây là cơ chế đặt hàng trực tiếp doanh nghiệp thử nghiệm đạt yêu cầu, không đấu thầu lấy 03 báo giá cạnh tranh và không có tỷ lệ trừ cố định 50%."
      },
      memoryTip: "Đặt hàng sau sandbox (Đ5 k8 TT 39): Chìa khóa trao tay → sơ bộ TMĐT; Gói EP → TMĐT; thương thảo PHẢI loại trừ trùng lặp kinh phí đã hỗ trợ!"
    },
    {
      id: "V2B-038",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "So sánh cấu phần chi phí dự phòng (GDP) trong dự toán thuê dịch vụ công nghệ số không sẵn có (Điều 6) với dự toán dự án đầu tư phát triển (Điều 5) tại Thông tư số 39/2026/TT-BKHCN, điểm khác biệt kỹ thuật quan trọng nào thí sinh dễ nhầm lẫn nhất?",
      options: [
        "Dự toán thuê dịch vụ không sẵn có được tính hệ số dự phòng Kdp tối đa 15% cho cả phát sinh khối lượng lẫn yếu tố trượt giá theo chỉ số CPI hằng năm",
        "Dự toán thuê dịch vụ không sẵn có không được phép lập bất kỳ khoản chi phí dự phòng nào vì toàn bộ rủi ro giá thuộc trách nhiệm nhà cung cấp dịch vụ",
        "Dự toán thuê dịch vụ không sẵn có có hệ số dự phòng Kdp tối đa 10% nhưng chỉ bao gồm dự phòng cho phát sinh khối lượng và chi phí tạm tính, KHÔNG bao gồm yếu tố trượt giá như dự toán đầu tư",
        "Dự toán thuê dịch vụ không sẵn có tách chi phí dịch vụ thành phần cứng và bản quyền, đồng thời áp dụng cố định hệ số dự phòng Kdp tối đa 5% tương tự báo cáo kinh tế - kỹ thuật"
      ],
      answer: 2,
      citation: "Khoản 5 Điều 5 và Điều 6 Thông tư số 39/2026/TT-BKHCN",
      explanation: "Theo Điều 6 Thông tư 39/2026/TT-BKHCN, dự toán thuê dịch vụ công nghệ số không sẵn có có công thức G = GDV + GQL + GTV + GK + GDP (trong đó GDV = GDVCNS + GVH). Hệ số dự phòng Kdp tối đa là 10%, chỉ tính cho khối lượng phát sinh và các khoản tạm tính, KHÔNG tính dự phòng cho yếu tố trượt giá như dự án đầu tư tại Điều 5.",
      distractorMap: {
        0: "Sai vì trần Kdp chỉ tối đa 10% (không phải 15%) và không có yếu tố trượt giá trong dự toán thuê dịch vụ không sẵn có.",
        1: "Sai vì Điều 6 vẫn quy định rõ khoản chi phí dự phòng GDP trong cấu trúc dự toán thuê dịch vụ không sẵn có.",
        3: "Sai vì GDV gồm GDVCNS + GVH (chi phí dịch vụ công nghệ số và chi phí vận hành) và trần Kdp của thuê dịch vụ là 10%, không phải 5%."
      },
      memoryTip: "Thuê DV không sẵn có Đ6 TT 39: GDV = GDVCNS + GVH; Kdp ≤ 10% nhưng KHÔNG CÓ trượt giá!"
    },
    {
      id: "V2B-039",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Khi lập báo giá cho dịch vụ phần mềm thuộc gói thuê dịch vụ công nghệ số không sẵn có, tổng chi phí nhân công xây dựng phần mềm được ước tính là 9,6 tỷ đồng và cơ quan dự kiến thuê trong 36 tháng (03 năm). Theo điểm e Mục I Phụ lục Thông tư số 39/2026/TT-BKHCN, phần chi phí dịch vụ phần mềm phân bổ theo chuẩn khấu hao vào báo giá cho 01 tháng và cho cả 03 năm tương ứng là bao nhiêu?",
      options: [
        "100 triệu đồng/tháng và 3,6 tỷ đồng cho 03 năm (vì chi phí nhân công xây dựng phần mềm được chia đều theo thời gian khấu hao chuẩn là 08 năm hoặc 96 tháng)",
        "266,67 triệu đồng/tháng và toàn bộ 9,6 tỷ đồng cho 03 năm (vì toàn bộ chi phí nhân công xây dựng phần mềm phải phân bổ hết trong đúng thời hạn hợp đồng thuê 36 tháng)",
        "160 triệu đồng/tháng và 5,76 tỷ đồng cho 03 năm (vì thời gian khấu hao chuẩn của phần mềm không sẵn có theo Thông tư 39/2026 là 05 năm hoặc 60 tháng)",
        "80 triệu đồng/tháng và 2,88 tỷ đồng cho 03 năm (vì chi phí nhân công xây dựng phần mềm được chia đều theo thời gian khấu hao tài sản vô hình 10 năm hoặc 120 tháng)"
      ],
      answer: 0,
      citation: "Điểm e Mục I Phụ lục Thông tư số 39/2026/TT-BKHCN",
      explanation: "Điểm e Mục I Phụ lục Thông tư 39/2026/TT-BKHCN quy định chi phí dịch vụ phần mềm trong báo giá dịch vụ không sẵn có được xác định trên cơ sở chi phí nhân công xây dựng phần mềm chia đều cho thời gian khấu hao 08 năm (nếu tính theo năm) hoặc 96 tháng (nếu tính theo tháng). Do đó: 9,6 tỷ / 96 tháng = 100 triệu đồng/tháng; thuê 36 tháng (3 năm) = 3,6 tỷ đồng.",
      distractorMap: {
        1: "Sai vì không được phân bổ toàn bộ chi phí nhân công xây dựng phần mềm vào thời hạn thuê ngắn 36 tháng mà phải chia đều theo chuẩn 96 tháng.",
        2: "Sai vì chuẩn khấu hao quy định trong Thông tư 39/2026 là 08 năm / 96 tháng, không phải 05 năm / 60 tháng.",
        3: "Sai vì áp nhầm chu kỳ 10 năm / 120 tháng thay cho mức quy định chính xác là 08 năm / 96 tháng."
      },
      memoryTip: "Khấu hao PM không sẵn có (Phụ lục I.e TT 39) = chia đều 8 năm hoặc 96 tháng! (9,6 tỷ / 96 = 100 triệu/tháng)."
    },
    {
      id: "V2B-040",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Căn cứ khoản 8 Điều 8 và Điều 9 Thông tư số 39/2026/TT-BKHCN (liên kết Nghị định 224/2026/NĐ-CP) về dự toán quản trị, vận hành, bảo trì hệ thống sau đầu tư, phát biểu nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Trường hợp đơn vị tự thực hiện bảo trì sau đầu tư bằng nhân sự nội bộ thì xác định chi phí theo chế độ trả lương làm thêm giờ quy định tại Điều 3 Thông tư này",
        "Công việc bảo trì hệ thống sau đầu tư được phép gộp luôn cả chi phí sửa lỗi thuộc trách nhiệm bảo hành của nhà thầu và chi phí nâng cấp phần mềm tăng hiệu năng, bảo mật",
        "Trường hợp thuê ngoài dịch vụ quản trị, vận hành, bảo trì thì dự toán được xác định trên cơ sở báo giá hoặc giá niêm yết của nhà cung cấp theo quy định",
        "Công việc thuộc trách nhiệm bảo hành theo Điều 59 Nghị định 224/2026/NĐ-CP và công việc nâng cấp phần mềm theo khoản 10 Điều 3 Nghị định 224/2026/NĐ-CP không thuộc phạm vi công việc bảo trì"
      ],
      answer: 1,
      citation: "Khoản 8 Điều 8 và Điều 9 Thông tư số 39/2026/TT-BKHCN; Khoản 10 Điều 3 và Điều 59 Nghị định số 224/2026/NĐ-CP",
      explanation: "Khoản 8 Điều 8 Thông tư 39/2026/TT-BKHCN khẳng định rõ công việc bảo trì KHÔNG bao gồm các công việc thuộc trách nhiệm bảo hành theo Điều 59 Nghị định 224/2026/NĐ-CP và KHÔNG bao gồm nâng cấp phần mềm theo khoản 10 Điều 3 Nghị định 224/2026/NĐ-CP. Việc gộp hai khoản này vào dự toán bảo trì là sai nguyên tắc chi ngân sách.",
      distractorMap: {
        0: "Sai vì Điều 9 quy định đúng cơ chế xác định dự toán tự thực hiện bảo trì dựa trên chế độ làm thêm giờ.",
        2: "Sai vì thuê ngoài bảo trì xác định dự toán theo báo giá hoặc giá niêm yết phù hợp Điều 9 Thông tư 39/2026.",
        3: "Sai vì đây là nội dung loại trừ hoàn toàn chính xác theo khoản 8 Điều 8 Thông tư 39/2026/TT-BKHCN."
      },
      memoryTip: "Đ8 k8 TT 39: Bảo trì LOẠI TRỪ 2 thứ: (1) Bảo hành Đ59 NĐ 224 và (2) Nâng cấp phần mềm k10 Đ3 NĐ 224."
    },
    {
      id: "V2B-041",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một chủ đầu tư thuê tổ chức tư vấn lập thiết kế chi tiết hệ thống số với chi phí chuyên gia trực tiếp (CCG) là 3,0 tỷ đồng và chi phí khác (CK) là 0,5 tỷ đồng. Căn cứ Mục III và Bảng 3.2 Phụ lục Thông tư số 39/2026/TT-BKHCN, chi phí chung (CQL) và thu nhập chịu thuế tính trước (TN) được xác định chính xác là bao nhiêu?",
      options: [
        "CQL = 55% × 3,0 tỷ = 1,65 tỷ đồng; TN = 6% × 3,0 tỷ = 0,18 tỷ đồng",
        "CQL = 45% × 3,0 tỷ = 1,35 tỷ đồng; TN = 6% × (3,0 + 1,35) = 0,261 tỷ đồng",
        "CQL = 50% × (3,0 + 0,5) = 1,75 tỷ đồng; TN = 5,5% × (3,0 + 1,75 + 0,5) = 0,28875 tỷ đồng",
        "CQL = 50% × 3,0 tỷ = 1,50 tỷ đồng; TN = 6% × (3,0 + 1,50 + 0,5) = 0,30 tỷ đồng"
      ],
      answer: 3,
      citation: "Mục III và Bảng 3.2 Phụ lục Thông tư số 39/2026/TT-BKHCN",
      explanation: "Theo Mục III và Bảng 3.2 Phụ lục Thông tư 39/2026/TT-BKHCN, công thức chi phí tư vấn CTV = CCG + CQL + CK + TN + VAT. Tỷ lệ CQL trên CCG chia 3 khung: CCG ≤ 1 tỷ là 55%; 1 tỷ < CCG < 5 tỷ là 50%; CCG ≥ 5 tỷ là 45%. Với CCG = 3,0 tỷ (thuộc khung 1 < CCG < 5 tỷ): CQL = 50% × 3,0 = 1,50 tỷ đồng. Thu nhập chịu thuế tính trước TN = 6% × (CCG + CQL + CK) = 6% × (3,0 + 1,50 + 0,5) = 0,30 tỷ đồng.",
      distractorMap: {
        0: "Sai vì tỷ lệ 55% chỉ áp dụng khi CCG ≤ 1 tỷ đồng và TN phải nhân trên tổng (CCG + CQL + CK) chứ không chỉ nhân với CCG.",
        1: "Sai vì tỷ lệ 45% chỉ áp dụng khi CCG ≥ 5 tỷ đồng và bỏ sót CK trong công thức tính TN.",
        2: "Sai vì CQL chỉ tính trên CCG (không cộng CK) và tỷ lệ TN quy định trong Thông tư 39 là 6% chứ không phải 5,5%."
      },
      memoryTip: "Bảng 3.2 TT 39: CQL theo CCG: ≤1 tỷ (55%) – 1 đến <5 tỷ (50%) – ≥5 tỷ (45%); TN = 6% × (CCG + CQL + CK)."
    },
    {
      id: "V2B-042",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các nhận định sau về dự toán chi phí thuê tư vấn là CÁ NHÂN theo Mục III Phụ lục Thông tư số 39/2026/TT-BKHCN:\n(I) Công thức tổng quát đối với tổ chức tư vấn gồm 05 khoản mục: chi phí chuyên gia (CCG), chi phí chung (CQL), chi phí khác (CK), thu nhập chịu thuế tính trước (TN) và thuế GTGT (VAT).\n(II) Khi thuê tư vấn là cá nhân thì KHÔNG tính khoản mục chi phí chung (CQL).\n(III) Khi thuê tư vấn là cá nhân thì KHÔNG tính thu nhập chịu thuế tính trước (TN) và thuế giá trị gia tăng (VAT).\n(IV) Khi thuê tư vấn là cá nhân vẫn được tính đủ chi phí chung 55% và thu nhập chịu thuế tính trước 6% nhưng chỉ miễn tính thuế GTGT.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (II) và (IV)",
        "Chỉ (I), (II) và (III)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 2,
      citation: "Mục III Phụ lục Thông tư số 39/2026/TT-BKHCN",
      explanation: "Mục III Phụ lục Thông tư 39/2026/TT-BKHCN quy định công thức đầy đủ cho tổ chức tư vấn là CTV = CCG + CQL + CK + TN + VAT, đồng thời nêu rõ ngoại lệ: trường hợp thuê tư vấn là cá nhân thì KHÔNG tính 03 khoản mục CQL, TN và VAT (chỉ còn CCG và CK nếu có). Do đó (I), (II), (III) đúng và (IV) sai.",
      distractorMap: {
        0: "Sai vì bỏ sót nhận định đúng (III) về việc không tính đồng thời TN và VAT khi thuê tư vấn cá nhân.",
        1: "Sai vì nhận định (IV) mâu thuẫn trực tiếp với nhận định (II) và sai với quy định loại trừ CQL, TN của tư vấn cá nhân.",
        3: "Sai vì thiếu nhận định đúng (I) và chứa nhận định sai (IV)."
      },
      memoryTip: "Thuê tư vấn CÁ NHÂN (Mục III PL TT 39): CẮT 3 KHOẢN = KHÔNG CQL, KHÔNG TN, KHÔNG VAT!"
    },
    {
      id: "V2B-043",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Theo Điều 10 Thông tư số 39/2026/TT-BKHCN (hiệu lực từ ngày 01/7/2026), việc bãi bỏ Thông tư cũ và chuyển tiếp đối với hai nhóm dự án đang triển khai trước 01/7/2026 được quy định chính xác như thế nào?",
      options: [
        "Bãi bỏ TT 18/2024/TT-BTTTT; dự án đang lập chi phí theo TT 18/2024 tiếp tục theo TT 18/2024 trừ khi chọn TT 39/2026; dự án theo NĐ 45/2026 thì các bước tiếp theo áp dụng TT 39/2026/TT-BKHCN",
        "Bãi bỏ Thông tư 04/2020/TT-BTTTT và giữ nguyên song song hiệu lực của Thông tư 18/2024/TT-BTTTT đến hết ngày 31/12/2027 để tiếp tục áp dụng cho các dự án, nhiệm vụ sử dụng nguồn chi thường xuyên",
        "Bãi bỏ Thông tư 18/2024/TT-BTTTT và bắt buộc tất cả các dự án đã phê duyệt dự toán trước ngày 01/7/2026 phải tổ chức thẩm định, phê duyệt điều chỉnh lại tổng mức đầu tư theo Thông tư 39/2026/TT-BKHCN",
        "Bãi bỏ đồng thời Thông tư 16/2024/TT-BTTTT và Thông tư 18/2024/TT-BTTTT; cả dự án theo TT 18/2024 lẫn dự án theo Nghị định 45/2026/NĐ-CP đều bị cấm chuyển sang áp dụng Thông tư 39/2026/TT-BKHCN"
      ],
      answer: 0,
      citation: "Điều 10 Thông tư số 39/2026/TT-BKHCN",
      explanation: "Điều 10 Thông tư 39/2026/TT-BKHCN bãi bỏ Thông tư 18/2024/TT-BTTTT từ 01/7/2026 và phân tách rành mạch chuyển tiếp: (1) Dự án đang thực hiện theo TT 18/2024 được tiếp tục theo TT 18/2024 nếu không chọn áp dụng TT 39/2026; (2) Dự án đang thực hiện theo Nghị định 45/2026/NĐ-CP thì các bước tiếp theo thực hiện theo Thông tư 39/2026/TT-BKHCN.",
      distractorMap: {
        1: "Sai vì Thông tư 18/2024/TT-BTTTT bị bãi bỏ trực tiếp từ ngày 01/7/2026, không duy trì song song tới 31/12/2027.",
        2: "Sai vì Thông tư không buộc phê duyệt lại toàn bộ dự án đã duyệt mà cho phép tiếp tục theo TT 18/2024.",
        3: "Sai vì TT 16/2024 bị bãi bỏ bởi Thông tư 41/2026 (không phải TT 39/2026) và không cấm chọn áp dụng TT 39/2026."
      },
      memoryTip: "TT 39 bãi bỏ TT 18/2024: Dự án theo TT 18/2024 tiếp tục (hoặc chọn TT 39); Dự án theo NĐ 45/2026 bước tiếp theo áp TT 39."
    },
    {
      id: "V2B-044",
      round: 2,
      tier: "danh-do",
      docId: "DOC10",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các tình huống xác định chi phí thiết bị nhập khẩu, chi phí bảo trì và chi phí ứng dụng AI theo Thông tư số 39/2026/TT-BKHCN:\n(I) Đối với hàng hóa, thiết bị công nghệ số nhập khẩu không đủ dữ liệu giá tham chiếu trong nước, chủ đầu tư yêu cầu đơn vị cung cấp thuyết minh các thành phần chi phí gồm giá nhập khẩu, vận chuyển, bảo hiểm, thuế, phân phối và quản lý.\n(II) Công thức tổng mức đầu tư, dự toán dự án đầu tư phát triển tại Điều 5 gồm 05 khoản mục: GTB/DV, GQLDA, GTV, GK và GDP.\n(III) Chi phí mua sắm, thuê dịch vụ quản trị, vận hành, bảo trì sau đầu tư theo Điều 9 có thể căn cứ báo giá hoặc giá niêm yết trên thị trường.\n(IV) Chi phí thuê hoặc mua tài khoản trí tuệ nhân tạo (AI) chỉ được bố trí từ nguồn vốn đầu tư phát triển nhóm A, không được bố trí từ nguồn kinh phí chi thường xuyên.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (II) và (III)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 1,
      citation: "Khoản 8 Điều 3, Điều 5 và Điều 9 Thông tư số 39/2026/TT-BKHCN",
      explanation: "Nhận định (I) đúng quy định thuyết minh cấu phần chi phí đối với hàng nhập khẩu thiếu dữ liệu tham chiếu tại Điều 5; (II) đúng 05 cấu phần công thức TMĐT/dự toán tại Điều 5; (III) đúng quy định Điều 9. Nhận định (IV) sai vì khoản 8 Điều 3 nằm ngay trong điều khoản về chế độ CHI THƯỜNG XUYÊN cho hoạt động chuyển đổi số.",
      distractorMap: {
        0: "Sai vì bỏ sót nhận định đúng (III) về căn cứ lập dự toán thuê ngoài quản trị, vận hành, bảo trì tại Điều 9.",
        2: "Sai vì thiếu nhận định (II) và chứa nhận định sai (IV) trái với khoản 8 Điều 3 về chi thường xuyên cho AI.",
        3: "Sai vì bỏ sót quy định rất đặc thù về hàng nhập khẩu (I) và chứa nhận định sai (IV)."
      },
      memoryTip: "Hàng nhập khẩu thiếu giá tham chiếu → thuyết minh 6 cấu phần (nhập khẩu, vận chuyển, bảo hiểm, thuế, phân phối, quản lý); AI thuộc chi thường xuyên Đ3 k8."
    },
    {
      id: "V2B-045",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Doanh nghiệp A được cấp có thẩm quyền quyết định mức tỷ lệ hỗ trợ thử nghiệm T = 30% trước khi triển khai thử nghiệm. Sau khi hoàn thành đạt yêu cầu, báo cáo kiểm toán độc lập xác nhận chi phí thử nghiệm hợp lệ Gkt = 60 tỷ đồng (trong đó chi phí chung tính bằng 60% chi phí nhân công trực tiếp). Căn cứ khoản 3 Điều 3 và Điều 5 Thông tư số 41/2026/TT-BKHCN, số tiền hỗ trợ thực tế Doanh nghiệp A được nhận là bao nhiêu?",
      options: [
        "18 tỷ đồng, tính đúng theo công thức HT = 30% × 60 tỷ đồng mà không bị giới hạn trần tuyệt đối vì dự án đã có báo cáo kiểm toán độc lập xác nhận chi phí hợp lệ",
        "12 tỷ đồng, vì chi phí chung của doanh nghiệp thử nghiệm bị giới hạn trần tối đa 50% chi phí nhân công trực tiếp nên phải cắt giảm 6 tỷ đồng khỏi Gkt",
        "15 tỷ đồng, vì chi phí chung 60% nằm trong trần 65% nhân công trực tiếp nhưng HT = 18 tỷ đồng vượt mức trần tuyệt đối 15 tỷ đồng nên lấy bằng 15 tỷ đồng",
        "0 đồng, vì tỷ lệ hỗ trợ T chỉ được cấp có thẩm quyền xem xét quyết định sau khi kết thúc thử nghiệm và có đầy đủ báo cáo kiểm toán độc lập gửi thẩm định"
      ],
      answer: 2,
      citation: "Điểm c Khoản 3 Điều 3 và Điều 5 Thông tư số 41/2026/TT-BKHCN; Khoản 6 Điều 39 Nghị định số 224/2026/NĐ-CP",
      explanation: "Điểm c khoản 3 Điều 3 TT 41/2026 quy định chi phí chung của doanh nghiệp thử nghiệm không vượt quá 65% chi phí nhân công trực tiếp (60% là hợp lệ). Điều 5 quy định công thức HT = T × Gkt, trong đó tỷ lệ T phải được cấp có thẩm quyền quyết định TRƯỚC khi doanh nghiệp triển khai thử nghiệm; trường hợp HT tính ra lớn hơn 15 tỷ đồng thì lấy bằng 15 tỷ đồng (30% × 60 tỷ = 18 tỷ > 15 tỷ → nhận 15 tỷ đồng).",
      distractorMap: {
        0: "Sai vì bỏ qua mức trần tuyệt đối 15 tỷ đồng quy định rõ tại Điều 5 Thông tư 41/2026 và khoản 6 Điều 39 NĐ 224/2026.",
        1: "Sai vì trần chi phí chung doanh nghiệp thử nghiệm là 65% (không phải 50%) chi phí nhân công trực tiếp.",
        3: "Sai vì Điều 5 yêu cầu cấp có thẩm quyền quyết định tỷ lệ T TRƯỚC khi doanh nghiệp triển khai thử nghiệm chứ không phải sau."
      },
      memoryTip: "Hỗ trợ thử nghiệm TT 41: Chi phí chung ≤ 65% nhân công trực tiếp; T chốt TRƯỚC thử nghiệm; HT = min(T × Gkt, 15 tỷ)."
    },
    {
      id: "V2B-046",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Về khảo sát, quản lý thay đổi thiết kế, nhật ký triển khai và giám sát tác giả theo các Điều 6, 7, 8 và 9 Thông tư số 41/2026/TT-BKHCN, phát biểu nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Khảo sát không bắt buộc phải thực hiện nếu chủ đầu tư đã có đủ thông tin, dữ liệu phục vụ lập dự án và thiết kế chi tiết",
        "Đối với dự án gói thầu EP phần mềm nội bộ có thay đổi khối lượng, nhà thầu tự điều chỉnh thiết kế chi tiết gửi chủ đầu tư và đơn vị giám sát triển khai",
        "Nhật ký triển khai có thể lập bằng bản giấy đóng quyển đánh số trang, đóng dấu giáp lai hoặc bản điện tử có chữ ký số; riêng phần mềm nội bộ do chủ đầu tư quyết định sự cần thiết lập nhật ký",
        "Hoạt động giám sát tác giả vẫn bắt buộc phải thực hiện xuyên suốt đối với gói thầu EP lập thiết kế chi tiết và triển khai phần mềm nội bộ quy định tại Điều 53 Nghị định 224/2026/NĐ-CP"
      ],
      answer: 3,
      citation: "Khoản 1 Điều 6, Điểm b Khoản 6 Điều 7, Điều 8 và Điểm e Khoản 11 Điều 9 Thông tư số 41/2026/TT-BKHCN",
      explanation: "Điểm e khoản 11 Điều 9 Thông tư 41/2026/TT-BKHCN nêu rõ ngoại lệ: KHÔNG phải thực hiện giám sát tác giả đối với gói thầu EP lập thiết kế chi tiết và triển khai phần mềm nội bộ theo Điều 53 Nghị định 224/2026/NĐ-CP (do chính nhà thầu thi công là người lập thiết kế chi tiết).",
      distractorMap: {
        0: "Sai vì khoản 1 Điều 6 quy định rõ không bắt buộc khảo sát nếu đã đủ thông tin, dữ liệu.",
        1: "Sai vì điểm b khoản 6 Điều 7 cho phép nhà thầu gói EP PM nội bộ tự điều chỉnh TKCT gửi chủ đầu tư và đơn vị giám sát.",
        2: "Sai vì Điều 8 cho phép nhật ký giấy hoặc điện tử ký số và giao CĐT quyết định sự cần thiết lập nhật ký đối với PM nội bộ."
      },
      memoryTip: "Ngoại lệ gói EP PM nội bộ (TT 41): Nhà thầu tự chỉnh TKCT (Đ7 k6b) + KHÔNG phải giám sát tác giả (Đ9 k11e) + CĐT tự quyết lập nhật ký (Đ8)."
    },
    {
      id: "V2B-047",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo khoản 2 Điều 10 và Phụ lục III Thông tư số 41/2026/TT-BKHCN về kiểm thử phần mềm nội bộ, yêu cầu về tính độc lập của đơn vị kiểm thử và phân loại UAT/OAT được quy định chính xác như thế nào?",
      options: [
        "Đơn vị kiểm thử độc lập pháp lý và tài chính với nhà thầu; kiểm thử từng hạng mục vẫn phải kiểm thử tổng thể trước vận hành thử/nghiệm thu; UAT kiểm thử chức năng còn OAT kiểm thử phi chức năng",
        "Nhà thầu lập trình được tự thành lập tổ kiểm thử nội bộ độc lập về nhân sự để thay thế hoàn toàn kiểm thử độc lập; nếu đã kiểm thử đạt từng hạng mục riêng lẻ thì được miễn kiểm thử tổng thể toàn hệ thống",
        "Đơn vị kiểm thử chỉ cần độc lập về nhân sự kỹ thuật (vẫn có thể là công ty con của nhà thầu triển khai); UAT là kiểm thử tải hiệu năng hệ thống còn OAT là kiểm thử giao diện đối với người dùng cuối",
        "Kiểm thử độc lập chỉ áp dụng bắt buộc với phần mềm thương mại có sẵn mua sắm từ ngân sách; kiểm thử tĩnh chỉ được phép thực hiện sau khi hệ thống đã kết thúc hoàn toàn giai đoạn bảo hành chính thức"
      ],
      answer: 0,
      citation: "Điểm a, Điểm b Khoản 2 Điều 10 và Phụ lục III Thông tư số 41/2026/TT-BKHCN",
      explanation: "Khoản 2 Điều 10 TT 41/2026 bắt buộc kiểm thử phần mềm nội bộ phải độc lập với kiểm thử nội bộ của nhà thầu, đơn vị kiểm thử phải độc lập về pháp lý và tài chính với nhà thầu triển khai; dù kiểm thử theo từng hạng mục vẫn phải thực hiện kiểm thử tổng thể trước khi vận hành thử hoặc nghiệm thu lần cuối. Phụ lục III phân định UAT (kiểm thử chấp nhận người dùng – chức năng) và OAT (kiểm thử chấp nhận vận hành – phi chức năng gồm hiệu năng, ANM, tài liệu vận hành, kết nối/đa nền tảng).",
      distractorMap: {
        1: "Sai ở cả hai vế: cấm dùng kiểm thử nội bộ của nhà thầu thay thế kiểm thử độc lập và luôn bắt buộc kiểm thử tổng thể.",
        2: "Sai vì đơn vị kiểm thử phải độc lập cả pháp lý và tài chính (không thể là công ty con) và đã đảo ngược khái niệm UAT với OAT.",
        3: "Sai vì Điều 10 áp dụng cho phần mềm nội bộ và kiểm thử tĩnh là đối chiếu hồ sơ/mã nguồn với VBQPPL, tiêu chuẩn trước khi vận hành."
      },
      memoryTip: "Kiểm thử PM nội bộ (Đ10 + PL III TT 41): Độc lập PHÁP LÝ & TÀI CHÍNH; luôn phải kiểm thử TỔNG THỂ; UAT = chức năng, OAT = phi chức năng."
    },
    {
      id: "V2B-048",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về vận hành thử tại Điều 11 và Phụ lục IV Thông tư số 41/2026/TT-BKHCN:\n(I) Việc vận hành thử bắt buộc phải được triển khai thực tế tại ít nhất 01 đơn vị thụ hưởng.\n(II) Đối với thiết bị, phần mềm thương mại, phần mềm phổ biến: phải vận hành thử ở mức đơn động (cấp điện, cài đặt phần mềm điều khiển) đạt yêu cầu rồi mới chuyển sang vận hành thử ở mức hệ thống.\n(III) Khi xảy ra hỏng hóc hoặc lỗi trong quá trình vận hành thử, các bên liên quan họp thống nhất điều chỉnh kế hoạch vận hành thử hoặc ngừng vận hành thử nếu cần thiết.\n(IV) Nếu xảy ra bất kỳ lỗi giao diện nhỏ nào trong vận hành thử thì hợp đồng tự động chấm dứt vô điều kiện mà không được họp điều chỉnh kế hoạch.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (I), (II) và (III)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 2,
      citation: "Khoản 1, Khoản 2 Điều 11 và Mục I.6 Phụ lục IV Thông tư số 41/2026/TT-BKHCN",
      explanation: "Điều 11 quy định vận hành thử tại ít nhất 01 đơn vị thụ hưởng. Mục I.6 Phụ lục IV quy định trình tự đối với thiết bị, PM thương mại, PM phổ biến là vận hành thử mức đơn động đạt rồi mới sang mức hệ thống; đồng thời điểm b9 Mục I.6 quy định khi phát sinh hỏng hóc/lỗi, các bên họp thống nhất điều chỉnh kế hoạch vận hành thử hoặc ngừng vận hành thử (nếu cần thiết). Nhận định (IV) sai vì không có cơ chế tự động hủy hợp đồng vô điều kiện.",
      distractorMap: {
        0: "Sai vì bỏ sót nhận định đúng (III) về quy trình xử lý khi phát sinh lỗi hoặc hỏng hóc trong vận hành thử.",
        1: "Sai vì thiếu nhận định đúng (II) về trình tự mức đơn động → mức hệ thống và chứa nhận định sai (IV).",
        3: "Sai vì nhận định (IV) mâu thuẫn trực tiếp với cơ chế họp điều chỉnh/ngừng vận hành thử tại nhận định (III)."
      },
      memoryTip: "Vận hành thử PL IV TT 41: ≥01 đơn vị thụ hưởng; Thiết bị/PM thương mại: ĐƠN ĐỘNG đạt → HỆ THỐNG; Lỗi → họp chỉnh kế hoạch hoặc ngừng vận hành thử."
    },
    {
      id: "V2B-049",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo khoản 3 Điều 12 Thông tư số 41/2026/TT-BKHCN, bộ tài liệu bảo trì phần mềm nội bộ do nhà thầu bàn giao phải bao gồm đủ 04 nội dung cốt lõi nào sau đây?",
      options: [
        "Hồ sơ mời thầu gốc, quyết định phê duyệt tổng mức đầu tư, hóa đơn mua sắm thiết bị và danh sách nhân sự lập trình",
        "Tài liệu cài đặt và cấu hình môi trường; cấu trúc cơ sở dữ liệu và các thủ tục xử lý; danh mục lỗi thường gặp; quy trình sao lưu và phục hồi ở cấp ứng dụng",
        "Báo cáo kiểm toán độc lập chi phí nhân công, kế hoạch đào tạo người dùng cuối, hợp đồng bảo hiểm thiết bị và chứng nhận hợp quy phần cứng",
        "Báo cáo tài chính của nhà thầu, sơ đồ tổ chức đơn vị thụ hưởng, kế hoạch quảng bá dịch vụ công và bảng chấm điểm Chỉ số an ninh mạng"
      ],
      answer: 1,
      citation: "Khoản 3 Điều 12 Thông tư số 41/2026/TT-BKHCN",
      explanation: "Khoản 3 Điều 12 Thông tư 41/2026/TT-BKHCN liệt kê chính xác 04 nội dung cốt lõi của tài liệu bảo trì phần mềm nội bộ: (1) cài đặt và cấu hình môi trường; (2) cấu trúc cơ sở dữ liệu và thủ tục xử lý; (3) danh mục lỗi thường gặp; (4) quy trình sao lưu và phục hồi ở cấp ứng dụng.",
      distractorMap: {
        0: "Sai vì đây là hồ sơ pháp lý – tài chính thuộc hồ sơ hoàn thành dự án, không phải nội dung kỹ thuật của tài liệu bảo trì PM nội bộ.",
        2: "Sai vì các tài liệu này thuộc nhóm thử nghiệm, đào tạo hoặc phần cứng, không đúng 04 nội dung tại khoản 3 Điều 12.",
        3: "Sai vì báo cáo tài chính hay Chỉ số an ninh mạng không nằm trong cấu trúc tài liệu bảo trì phần mềm nội bộ."
      },
      memoryTip: "4 nội dung tài liệu bảo trì PM nội bộ (Đ12 k3 TT 41): Cài đặt/cấu hình – Cấu trúc CSDL/thủ tục – Danh mục lỗi – Sao lưu/phục hồi cấp ứng dụng."
    },
    {
      id: "V2B-050",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: ["DOC09", "DOC10"],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Theo Điều 20 Thông tư số 41/2026/TT-BKHCN, kể từ ngày 01/7/2026, Thông tư này thay thế văn bản nào trước đây của Bộ Thông tin và Truyền thông và xử lý chuyển tiếp như thế nào?",
      options: [
        "Bãi bỏ Thông tư 18/2024/TT-BTTTT; mọi dự án phần mềm nội bộ đã ký hợp đồng trước ngày 01/7/2026 bắt buộc phải kiểm thử lại toàn bộ theo Phụ lục III Thông tư 41/2026/TT-BKHCN",
        "Bãi bỏ Thông tư 12/2022/TT-BTTTT; các dự án đang vận hành thử theo quy định cũ đều phải dừng để xin giấy phép thử nghiệm mới của Cục Chuyển đổi số quốc gia",
        "Giữ nguyên song song Thông tư 16/2024/TT-BTTTT đối với dự án sử dụng chi thường xuyên và chỉ áp dụng Thông tư 41/2026/TT-BKHCN cho dự án đầu tư phát triển nhóm A",
        "Bãi bỏ Thông tư 16/2024/TT-BTTTT; các dự án đang thực hiện theo Thông tư 16/2024/TT-BTTTT tiếp tục thực hiện theo quy định cũ trừ trường hợp lựa chọn áp dụng Thông tư 41/2026/TT-BKHCN"
      ],
      answer: 3,
      citation: "Điều 20 Thông tư số 41/2026/TT-BKHCN",
      explanation: "Điều 20 Thông tư 41/2026/TT-BKHCN quy định hiệu lực thi hành từ ngày 01/7/2026 và bãi bỏ Thông tư 16/2024/TT-BTTTT (cùng hệ quy chiếu với Thông tư 39/2026 bãi bỏ Thông tư 18/2024/TT-BTTTT). Dự án đang thực hiện theo TT 16/2024 được tiếp tục thực hiện theo TT 16/2024 nếu không lựa chọn chuyển sang áp dụng TT 41/2026/TT-BKHCN.",
      distractorMap: {
        0: "Sai vì Thông tư 18/2024/TT-BTTTT (về chi phí) do Thông tư 39/2026 bãi bỏ, còn Thông tư 41/2026 bãi bỏ Thông tư 16/2024/TT-BTTTT.",
        1: "Sai vì Thông tư 12/2022/TT-BTTTT thuộc mảng cấp độ ATTT (khác phạm vi quản lý chất lượng và thử nghiệm của TT 41/2026).",
        2: "Sai vì Thông tư 16/2024/TT-BTTTT bị bãi bỏ từ 01/7/2026 chứ không duy trì song song theo nguồn vốn."
      },
      memoryTip: "Cặp đôi Thông tư 01/7/2026: TT 39/2026 thay TT 18/2024 (Chi phí); TT 41/2026 thay TT 16/2024 (Thử nghiệm & Chất lượng)."
    },
    {
      id: "V2B-051",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo điểm b Mục II.2 Phụ lục IV Thông tư số 41/2026/TT-BKHCN, hoạt động vận hành thử đối với phần mềm nội bộ bao gồm đầy đủ 05 nội dung cơ bản nào sau đây?",
      options: [
        "Chức năng và luồng nghiệp vụ; tính đúng đắn của dữ liệu; kết nối liên thông; hoạt động trên đa môi trường hệ điều hành, trình duyệt; kiểm soát truy cập và phân quyền",
        "Chức năng và luồng nghiệp vụ; kiểm toán chi phí nhân công phát triển; kết nối liên thông với cổng thanh toán quốc tế; kiểm tra mã nguồn mở; thẩm định giá trị thương mại phần mềm",
        "Tính đúng đắn của dữ liệu; chạy thử tải tối thiểu 10 triệu lượt truy cập đồng thời; kiểm tra vật lý phòng máy chủ trung tâm; đối chiếu hóa đơn bản quyền; khảo sát hài lòng toàn dân",
        "Kiểm soát truy cập và phân quyền; cấp giấy chứng nhận đủ điều kiện an ninh mạng cấp độ 5; đánh giá hiệu quả sử dụng ngân sách 05 năm; kiểm tra khả năng chịu lỗi vật lý; sao lưu băng từ"
      ],
      answer: 0,
      citation: "Điểm b Mục II.2 Phụ lục IV Thông tư số 41/2026/TT-BKHCN",
      explanation: "Mục II.2 Phụ lục IV Thông tư 41/2026/TT-BKHCN quy định rõ 05 nội dung cơ bản khi vận hành thử phần mềm nội bộ gồm: kiểm tra chức năng và luồng nghiệp vụ; tính đúng đắn của dữ liệu; khả năng kết nối, liên thông; khả năng tương thích đa môi trường hệ điều hành, trình duyệt; kiểm soát truy cập và phân quyền người dùng.",
      distractorMap: {
        1: "Sai vì kiểm toán chi phí nhân công hay thẩm định giá trị thương mại không thuộc 05 nội dung kỹ thuật vận hành thử phần mềm nội bộ.",
        2: "Sai vì Phụ lục IV không đặt ngưỡng cứng 10 triệu lượt truy cập hay gộp kiểm tra vật lý phòng máy chủ vào vận hành thử PM nội bộ.",
        3: "Sai vì chứng nhận đủ điều kiện ANM cấp độ 5 hay đánh giá ngân sách 05 năm thuộc thủ tục pháp lý khác ngoài vận hành thử PM nội bộ."
      },
      memoryTip: "5 nội dung vận hành thử PM nội bộ (PL IV.II.2 TT 41): Chức năng/luồng – Đúng dữ liệu – Kết nối liên thông – Đa môi trường – Phân quyền."
    },
    {
      id: "V2B-052",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét cấu trúc Danh mục hồ sơ hoàn thành dự án quy định tại Phụ lục V Thông tư số 41/2026/TT-BKHCN:\n(I) Danh mục được tổ chức thành 03 phần lớn: Chuẩn bị đầu tư (09 mục), Thiết kế chi tiết và dự toán (12 mục), và Triển khai – Giám sát – Nghiệm thu (11 mục).\n(II) Mục 10 thuộc Phần III quy định nhóm tài liệu riêng đối với phần mềm nội bộ (kiểm thử, vận hành thử, tài liệu bảo trì, bàn giao mã nguồn/chuyển giao).\n(III) Mục 11 thuộc Phần III quy định nhóm tài liệu riêng đối với thuê dịch vụ công nghệ số (giám sát chất lượng, nghiệm thu kết quả cung cấp dịch vụ, bàn giao toàn bộ thông tin, dữ liệu).\n(IV) Hoạt động thuê dịch vụ công nghệ số được miễn hoàn toàn việc lập hồ sơ hoàn thành theo Phụ lục V vì không hình thành tài sản cố định cho cơ quan nhà nước.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (I), (II) và (III)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 2,
      citation: "Phụ lục V Thông tư số 41/2026/TT-BKHCN",
      explanation: "Phụ lục V Thông tư 41/2026/TT-BKHCN bố cục rõ 03 phần gồm Chuẩn bị đầu tư (9 mục), Thiết kế chi tiết và dự toán (12 mục), Triển khai – Giám sát – Nghiệm thu (11 mục), trong đó mục 10 dành cho phần mềm nội bộ và mục 11 dành riêng cho hoạt động thuê dịch vụ công nghệ số. Do đó (IV) sai hoàn toàn.",
      distractorMap: {
        0: "Sai vì bỏ sót nhận định đúng (III) về mục 11 Phần III quy định hồ sơ hoàn thành cho thuê dịch vụ công nghệ số.",
        1: "Sai vì chứa nhận định sai (IV) vốn mâu thuẫn trực tiếp với sự tồn tại của mục 11 Phần III tại nhận định (III).",
        3: "Sai vì thiếu nhận định đúng (I) về kết cấu 3 phần (9 – 12 – 11 mục) và gộp nhận định sai (IV)."
      },
      memoryTip: "Phụ lục V TT 41 (Hồ sơ hoàn thành) = 3 phần (9 + 12 + 11 mục): Mục 10 = PM nội bộ; Mục 11 = Thuê dịch vụ công nghệ số!"
    },
    {
      id: "V2B-053",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Khi đối chiếu tiêu chí đánh giá chất lượng dịch vụ công nghệ số thuê ngoài giữa Điều 14 và Phụ lục VI Thông tư số 41/2026/TT-BKHCN, Phụ lục VI đã chi tiết hóa thành 07 nhóm tiêu chí bằng cách bổ sung nhóm tiêu chí thứ 7 nào so với 06 nhóm khung tại Điều 14?",
      options: [
        "Nhóm tiêu chí về năng lực tài chính, doanh thu và lịch sử nộp thuế của doanh nghiệp cung cấp dịch vụ công nghệ số trong 05 năm gần nhất",
        "Nhóm tiêu chí về xử lý, khắc phục sự cố (gồm khả năng khôi phục hệ thống, dịch vụ và khả năng khôi phục dữ liệu khi xảy ra sự cố)",
        "Nhóm tiêu chí về mức độ nội địa hóa linh kiện phần cứng và tỷ lệ sử dụng phần mềm mã nguồn mở trong máy chủ điện toán đám mây",
        "Nhóm tiêu chí về cam kết hỗ trợ kinh phí truyền thông, quảng bá dịch vụ công trực tuyến và đào tạo Tổ công nghệ số cộng đồng"
      ],
      answer: 1,
      citation: "Điều 14 và Phụ lục VI Thông tư số 41/2026/TT-BKHCN",
      explanation: "Điều 14 Thông tư 41/2026/TT-BKHCN nêu 06 nhóm yêu cầu khung đối với giám sát chất lượng dịch vụ công nghệ số, nhưng khi cụ thể hóa tại Phụ lục VI đã tách và bổ sung thành 07 nhóm, trong đó Nhóm 7 là \"Xử lý, khắc phục sự cố\" tập trung vào năng lực khôi phục hệ thống/dịch vụ và khôi phục dữ liệu.",
      distractorMap: {
        0: "Sai vì năng lực tài chính và lịch sử nộp thuế thuộc tiêu chí lựa chọn nhà thầu, không phải nhóm tiêu chí chất lượng dịch vụ tại Phụ lục VI.",
        2: "Sai vì tỷ lệ nội địa hóa phần cứng hay mã nguồn mở không phải là nhóm tiêu chí thứ 7 của Phụ lục VI.",
        3: "Sai vì kinh phí truyền thông hay đào tạo Tổ CNSCĐ không nằm trong 07 nhóm tiêu chí kỹ thuật chất lượng dịch vụ tại Phụ lục VI."
      },
      memoryTip: "Tiểu tiết cực đắt TT 41: Điều 14 ghi 6 nhóm nhưng Phụ lục VI có 7 nhóm (thêm Nhóm 7: Xử lý, khắc phục sự cố — khôi phục hệ thống/dịch vụ & dữ liệu)."
    },
    {
      id: "V2B-054",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: ["DOC09"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Hợp đồng thuê dịch vụ phần mềm quản lý chuyên ngành của một Sở hết thời hạn và cơ quan chuyển sang nhà cung cấp mới. Nhà cung cấp cũ đã xuất toàn bộ cơ sở dữ liệu bàn giao nhưng đề nghị giữ lại một bản sao lưu trên máy chủ của mình trong 05 năm để \"hỗ trợ tra cứu khi cần\". Căn cứ điểm a khoản 4 Điều 15 và Mẫu số 4 Phụ lục VIII Thông tư số 41/2026/TT-BKHCN, chủ trì thuê phải xử lý thế nào?",
      options: [
        "Đồng ý để nhà cung cấp cũ lưu giữ bản sao lưu tối đa 05 năm nhằm dự phòng miễn phí mọi rủi ro mất mát dữ liệu kỹ thuật trong quá trình vận hành chuyển đổi sang hệ thống mới",
        "Chỉ yêu cầu nhà cung cấp cũ thực hiện mã hóa toàn bộ bản sao lưu đó và bàn giao mật khẩu quản trị cho Sở mà không cần xóa dữ liệu khỏi hạ tầng lưu trữ của nhà cung cấp cũ",
        "Cho phép nhà cung cấp cũ giữ lại bản sao dữ liệu đã được ẩn danh hóa thông tin cá nhân để làm tập dữ liệu nghiên cứu, huấn luyện mô hình trí tuệ nhân tạo thương mại phục vụ các đối tác bên ngoài",
        "Từ chối đề nghị và yêu cầu thực hiện phương án xóa toàn bộ thông tin, dữ liệu trên hệ thống của nhà cung cấp sau khi hoàn thành chuyển giao và ký biên bản theo Mẫu số 4 Phụ lục VIII"
      ],
      answer: 3,
      citation: "Điểm a Khoản 4 Điều 15 và Mẫu số 4 Phụ lục VIII Thông tư số 41/2026/TT-BKHCN",
      explanation: "Điểm a khoản 4 Điều 15 và Mẫu số 4 Phụ lục VIII Thông tư 41/2026/TT-BKHCN bắt buộc khi kết thúc hợp đồng thuê dịch vụ công nghệ số, ngoài việc chuyển giao đầy đủ dữ liệu cho cơ quan thuê, phải có phương án và thực hiện xóa toàn bộ thông tin, dữ liệu tại hệ thống của nhà cung cấp sau khi chuyển giao nhằm ngăn ngừa rò rỉ, lạm dụng dữ liệu nhà nước.",
      distractorMap: {
        0: "Sai vì để nhà cung cấp cũ tiếp tục giữ bản sao dữ liệu cơ quan nhà nước vi phạm trực tiếp yêu cầu xóa sạch dữ liệu sau chuyển giao tại Đ15 k4a.",
        1: "Sai vì chỉ mã hóa mà không xóa sạch hoàn toàn dữ liệu trên hệ thống nhà cung cấp là không đáp ứng điều kiện bàn giao kết thúc thuê dịch vụ.",
        2: "Sai vì dữ liệu hình thành từ dịch vụ công nghệ số thuê ngoài thuộc sở hữu của cơ quan nhà nước, cấm nhà cung cấp giữ lại khai thác thương mại."
      },
      memoryTip: "Kết thúc thuê DV CNS (Đ15 k4a + Mẫu 4 PL VIII TT 41): Bàn giao ĐỦ dữ liệu → XÓA SẠCH toàn bộ dữ liệu tại hệ thống nhà cung cấp!"
    },
    {
      id: "V2B-055",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: [],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét bộ hồ sơ nghiệm thu kết quả cung cấp dịch vụ công nghệ số theo Điều 16 và Phụ lục VIII Thông tư số 41/2026/TT-BKHCN:\n(I) Biên bản nghiệm thu kết quả cung cấp dịch vụ lập theo Mẫu số 5 Phụ lục VIII phải ghi nhận cả nội dung giảm trừ thanh toán (nếu dịch vụ không đạt cam kết chất lượng).\n(II) Căn cứ để ký Mẫu số 5 bao gồm 03 mẫu biểu thành phần: Báo cáo kết quả cung cấp dịch vụ (Mẫu số 2), Báo cáo kết quả giám sát chất lượng (Mẫu số 3) và Biên bản bàn giao thông tin, dữ liệu (Mẫu số 4, khi kết thúc/chuyển giao).\n(III) Việc giảm trừ giá trị thanh toán khi vi phạm mức chất lượng dịch vụ được thực hiện trực tiếp dựa trên kết quả giám sát chất lượng và hợp đồng.\n(IV) Biên bản nghiệm thu kết quả cung cấp dịch vụ chỉ cần chữ ký của nhà cung cấp dịch vụ mà không cần báo cáo giám sát chất lượng kèm theo.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III)",
        "Chỉ (I) và (II)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 0,
      citation: "Điều 16 và Phụ lục VIII (Mẫu số 2, 3, 4, 5) Thông tư số 41/2026/TT-BKHCN",
      explanation: "Điều 16 và Phụ lục VIII Thông tư 41/2026/TT-BKHCN quy định quy trình nghiệm thu kết quả cung cấp dịch vụ công nghệ số căn cứ Mẫu số 2 (KQ cung cấp), Mẫu số 3 (KQ giám sát) và Mẫu số 4 (Bàn giao thông tin, dữ liệu) để lập Biên bản nghiệm thu theo Mẫu số 5 (có ghi nhận giảm trừ thanh toán nếu vi phạm SLA/chất lượng). Do đó (I), (II), (III) đúng và (IV) sai.",
      distractorMap: {
        1: "Sai vì bỏ sót nhận định đúng (III) về cơ sở thực hiện giảm trừ thanh toán theo kết quả giám sát chất lượng dịch vụ.",
        2: "Sai vì chứa nhận định sai (IV) loại bỏ vai trò bắt buộc của báo cáo giám sát chất lượng và đại diện bên thuê.",
        3: "Sai vì bỏ sót nhận định đúng (I) về nội dung Mẫu số 5 và chứa nhận định sai (IV)."
      },
      memoryTip: "Chuỗi Mẫu Phụ lục VIII TT 41: Mẫu 2 (KQ cung cấp) + Mẫu 3 (KQ giám sát) + Mẫu 4 (Bàn giao DL) → Mẫu 5 (Nghiệm thu + giảm trừ thanh toán)."
    },
    {
      id: "V2B-056",
      round: 2,
      tier: "danh-do",
      docId: "DOC11",
      relatedDocIds: ["DOC09", "DOC10"],
      moduleId: "HP2",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một Sở hoàn tất đánh giá phát triển thử nghiệm nền tảng AI chẩn đoán sâu bệnh nông nghiệp đạt yêu cầu và muốn chuyển sang bước hỗ trợ chi phí thử nghiệm rồi đặt hàng chính thức theo gói thầu EP. Trình tự văn bản và thủ tục xuyên 03 văn bản HP2 (NĐ 224/2026, TT 39/2026, TT 41/2026) nào sau đây là ĐÚNG?",
      options: [
        "Ký hợp đồng đặt hàng EP trước rồi mới tổ chức kiểm toán độc lập chi phí thử nghiệm và ban hành Quyết định công nhận kết quả thử nghiệm theo Mẫu số 5 Phụ lục VIII Thông tư 41/2026/TT-BKHCN",
        "Công nhận kết quả thử nghiệm theo Mẫu số 2 Phụ lục I TT 41/2026 → thẩm định hỗ trợ HT = min(T×Gkt, 15 tỷ) qua kiểm toán độc lập → đặt hàng thiết kế 01 bước, dự toán EP theo TMĐT có trừ trùng lặp hỗ trợ",
        "Gửi hồ sơ sang Bộ Công an thẩm định kết quả thử nghiệm → chuyển tiền hỗ trợ 30% trước khi kiểm toán độc lập → tổ chức đấu thầu rộng rãi quốc tế thay vì đặt hàng doanh nghiệp đã thử nghiệm",
        "Lập dự toán chìa khóa trao tay dựa trên sơ bộ tổng mức đầu tư có cộng thêm 30% chi phí thử nghiệm → bỏ qua bước ban hành Quyết định công nhận kết quả thử nghiệm để rút ngắn thời gian giải ngân"
      ],
      answer: 1,
      citation: "Khoản 3 Điều 4, Điều 5 và Mẫu số 2 Phụ lục I Thông tư số 41/2026/TT-BKHCN; Điều 39 Nghị định số 224/2026/NĐ-CP; Khoản 8 Điều 5 Thông tư số 39/2026/TT-BKHCN",
      explanation: "Trình tự pháp lý khép kín gồm: (1) Ban hành Quyết định công nhận kết quả phát triển thử nghiệm theo Mẫu số 2 Phụ lục I TT 41/2026 (Đ4 k3 TT 41); (2) Căn cứ báo cáo kiểm toán độc lập, xác định hỗ trợ HT = min(T×Gkt, 15 tỷ) theo Đ5 TT 41 và Đ39 k6 NĐ 224; (3) Đặt hàng DN lập dự án theo thiết kế 01 bước (Đ39 k8 NĐ 224) với dự toán đặt hàng EP dựa trên TMĐT và thương thảo không trùng lặp phần đã hỗ trợ (Đ5 k8 TT 39).",
      distractorMap: {
        0: "Sai trình tự và sai mẫu biểu (Mẫu số 5 PL VIII là nghiệm thu thuê dịch vụ, không phải công nhận kết quả thử nghiệm).",
        2: "Sai thẩm quyền (không gửi Bộ Công an thẩm định thử nghiệm CĐS), sai nguyên tắc kiểm toán trước khi hỗ trợ và bỏ qua cơ chế đặt hàng Đ39 k8.",
        3: "Sai vì đặt hàng EP căn cứ TMĐT (không phải sơ bộ TMĐT), không được cộng trùng chi phí đã hỗ trợ và bắt buộc có QĐ công nhận kết quả."
      },
      memoryTip: "Xuyên suốt HP2 Sandbox: Mẫu 2 PL I TT 41 (Công nhận) → Kiểm toán độc lập & HT ≤ 30%/15 tỷ → Đặt hàng TK 1 bước + loại trừ trùng lặp (Đ5 k8 TT 39)."
    },
    {
      id: "V2B-057",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 3 Luật Dữ liệu số 60/2024/QH15, bản chất pháp lý của quyền chủ sở hữu dữ liệu được xác định là gì và tiêu chí phân biệt giữa \"dữ liệu cốt lõi\" với \"dữ liệu quan trọng\" là gì?",
      options: [
        "Quyền chủ sở hữu dữ liệu là quyền nhân thân gắn liền với chủ thể không thể chuyển giao; dữ liệu cốt lõi do Bộ Công an ban hành danh mục còn dữ liệu quan trọng do Bộ Khoa học và Công nghệ ban hành danh mục riêng",
        "Quyền chủ sở hữu dữ liệu là quyền hành chính công đặc thù không thuộc Bộ luật Dân sự; dữ liệu cốt lõi là toàn bộ dữ liệu thuộc bí mật nhà nước còn dữ liệu quan trọng là toàn bộ dữ liệu cá nhân nhạy cảm",
        "Quyền chủ sở hữu dữ liệu là quyền sở hữu trí tuệ điều chỉnh riêng bởi Luật Sở hữu trí tuệ; dữ liệu cốt lõi chỉ được lưu trữ tại địa phương còn dữ liệu quan trọng chỉ được lưu trữ tại trung tâm dữ liệu trung ương",
        "Quyền chủ sở hữu dữ liệu là quyền tài sản theo pháp luật dân sự; dữ liệu cốt lõi trực tiếp tác động, còn dữ liệu quan trọng có thể tác động đến QP-AN, đối ngoại, kinh tế vĩ mô, ổn định XH, sức khỏe cộng đồng do Thủ tướng ban hành danh mục"
      ],
      answer: 3,
      citation: "Khoản 6, Khoản 7 và Khoản 15 Điều 3 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Khoản 15 Điều 3 Luật Dữ liệu 60/2024/QH15 xác định quyền của chủ sở hữu dữ liệu là quyền tài sản theo quy định của pháp luật về dân sự. Khoản 6 và khoản 7 Điều 3 phân định: dữ liệu cốt lõi là dữ liệu quan trọng TRỰC TIẾP tác động, còn dữ liệu quan trọng là dữ liệu CÓ THỂ tác động đến quốc phòng, an ninh, đối ngoại, kinh tế vĩ mô, ổn định xã hội, sức khỏe và an toàn cộng đồng, thuộc Danh mục do Thủ tướng Chính phủ ban hành.",
      distractorMap: {
        0: "Sai vì quyền chủ sở hữu dữ liệu là quyền tài sản (không phải quyền nhân thân) và Danh mục cả hai loại đều do Thủ tướng Chính phủ ban hành.",
        1: "Sai vì cả dữ liệu cốt lõi và dữ liệu quan trọng đều không bao gồm bí mật nhà nước (làm rõ tại Điều 3, Điều 4 NĐ 165/2025).",
        2: "Sai vì Luật Dữ liệu quy chiếu quyền tài sản theo pháp luật dân sự và không phân biệt cốt lõi/quan trọng theo cấp trung ương/địa phương."
      },
      memoryTip: "Đ3 Luật 60: Chủ sở hữu dữ liệu = Quyền tài sản dân sự (k15); Cốt lõi = TRỰC TIẾP tác động; Quan trọng = CÓ THỂ tác động (Thủ tướng ban hành Danh mục)."
    },
    {
      id: "V2B-058",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Theo khoản 2 Điều 4 và Điều 44 Luật Dữ liệu số 60/2024/QH15, nguyên tắc xử lý xung đột khi có luật khác ban hành sau Luật Dữ liệu và điều khoản nào của Luật Giao dịch điện tử năm 2023 bị bãi bỏ?",
      options: [
        "Mọi luật chuyên ngành ban hành sau Luật Dữ liệu đều tự động ưu tiên áp dụng thay thế hoàn toàn Luật Dữ liệu mà không cần dẫn chiếu cụ thể; đồng thời bãi bỏ toàn bộ Chương IV Luật Giao dịch điện tử 20/2023/QH15",
        "Luật Dữ liệu có hiệu lực pháp lý cao hơn Hiến pháp trong lĩnh vực số nên không đạo luật chuyên ngành nào được quy định khác; đồng thời giữ nguyên toàn bộ Điều 41 Luật Giao dịch điện tử 20/2023/QH15",
        "Luật ban hành sau nếu cần quy định đặc thù khác Luật Dữ liệu phải xác định rõ nội dung thực hiện hoặc không thực hiện theo Luật Dữ liệu; đồng thời bãi bỏ khoản 8 Điều 3 và Điều 41 Luật GDĐT 20/2023/QH15",
        "Luật chuyên ngành ban hành sau chỉ cần ghi điều khoản miễn trừ chung theo thông lệ quốc tế là đủ căn cứ loại trừ Luật Dữ liệu; đồng thời bãi bỏ khoản 5 Điều 42 Luật Giao dịch điện tử 20/2023/QH15"
      ],
      answer: 2,
      citation: "Khoản 2 Điều 4 và Điều 44 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Khoản 2 Điều 4 Luật Dữ liệu 60/2024/QH15 quy định luật khác ban hành sau ngày Luật Dữ liệu có hiệu lực cần quy định đặc thù khác thì phải chỉ rõ nội dung thực hiện hoặc không thực hiện theo Luật Dữ liệu. Điều 44 bãi bỏ khoản 8 Điều 3 và Điều 41 Luật Giao dịch điện tử 20/2023/QH15 (còn khoản 5 Điều 42 Luật GDĐT là do Luật Chuyển đổi số 148/2025 bãi bỏ!).",
      distractorMap: {
        0: "Sai vì luật ban hành sau phải chỉ rõ nội dung áp dụng/không áp dụng Luật Dữ liệu và Điều 44 chỉ bãi bỏ k8 Đ3 và Đ41 (không bãi bỏ cả Chương IV).",
        1: "Sai vì không luật nào cao hơn Hiến pháp và Điều 41 Luật GDĐT 20/2023 đã bị bãi bỏ trực tiếp tại Điều 44 Luật Dữ liệu.",
        3: "Sai vì không được ghi miễn trừ chung chung và khoản 5 Điều 42 Luật GDĐT là do Điều 46 Luật Chuyển đổi số 148/2025 bãi bỏ (bẫy trộn văn bản!)."
      },
      memoryTip: "Bẫy bãi bỏ Luật GDĐT 20/2023: Luật Dữ liệu 60/2024 bãi bỏ k8 Đ3 & Đ41; Luật CĐS 148/2025 bãi bỏ k5 Đ42!"
    },
    {
      id: "V2B-059",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về hợp tác quốc tế và trách nhiệm quản lý nhà nước về dữ liệu theo Điều 7 và Điều 8 Luật Dữ liệu số 60/2024/QH15:\n(I) Yêu cầu cung cấp dữ liệu của cơ quan tư pháp, cơ quan thực thi pháp luật nước ngoài đối với dữ liệu do cơ quan, tổ chức, cá nhân Việt Nam nắm giữ phải do cơ quan có thẩm quyền của Việt Nam xem xét, quyết định.\n(II) Bộ Công an là cơ quan đầu mối chịu trách nhiệm trước Chính phủ thực hiện quản lý nhà nước về dữ liệu (trừ phạm vi thuộc Bộ Quốc phòng và cơ yếu).\n(III) Bộ Quốc phòng quản lý nhà nước về dữ liệu trong phạm vi quốc phòng; Bộ trưởng Bộ Quốc phòng thực hiện quản lý nhà nước về dữ liệu thuộc phạm vi quản lý của cơ yếu.\n(IV) Doanh nghiệp Việt Nam được tự động gửi thẳng toàn bộ cơ sở dữ liệu khách hàng cho cơ quan điều tra nước ngoài trong 24 giờ khi nhận trát yêu cầu từ nước ngoài mà không cần báo cơ quan Việt Nam.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (II) và (III)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 1,
      citation: "Khoản 3 Điều 7 và Khoản 2 Điều 8 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Khoản 3 Điều 7 khẳng định yêu cầu cung cấp dữ liệu từ cơ quan tư pháp, thực thi pháp luật nước ngoài phải do cơ quan có thẩm quyền của Việt Nam xem xét, quyết định (nên nhận định IV sai hoàn toàn). Khoản 2 Điều 8 phân công chính xác: Bộ Công an là đầu mối QLNN về dữ liệu; Bộ Quốc phòng quản lý trong phạm vi quốc phòng; Bộ trưởng Bộ Quốc phòng quản lý dữ liệu phạm vi cơ yếu.",
      distractorMap: {
        0: "Sai vì bỏ sót nhận định đúng (III) về thẩm quyền của Bộ Quốc phòng và Bộ trưởng Bộ Quốc phòng đối với dữ liệu quốc phòng, cơ yếu.",
        2: "Sai vì thiếu nhận định đúng (II) và chứa nhận định sai nghiêm trọng (IV) xâm phạm chủ quyền dữ liệu quốc gia.",
        3: "Sai vì thiếu nhận định đúng (I) và gộp nhận định sai (IV) trái trực tiếp với khoản 3 Điều 7."
      },
      memoryTip: "Đ7 k3: Yêu cầu dữ liệu từ tư pháp/cảnh sát nước ngoài → CQ thẩm quyền VN quyết định! Đ8 k2: Bộ CA đầu mối; Bộ QP (QP); Bộ trưởng Bộ QP (cơ yếu)."
    },
    {
      id: "V2B-060",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo các Điều 11 và Điều 13 Luật Dữ liệu số 60/2024/QH15 về tạo lập, thu thập và phân loại dữ liệu, phát biểu nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Tổ chức, cá nhân ngoài cơ quan nhà nước được miễn hoàn toàn nghĩa vụ phân loại dữ liệu theo mức độ quan trọng vì chỉ cơ quan nhà nước mới phải phân loại",
        "Dữ liệu gốc được tạo lập, thu thập đúng quy định có giá trị sử dụng như bản chính giấy tờ trong hoạt động của cơ quan nhà nước và các giao dịch có liên quan",
        "Khi tạo lập dữ liệu từ số hóa giấy tờ, cơ quan chỉ thu thập từ bản gốc, bản chính hoặc từ bản sao hợp pháp trong trường hợp không còn lưu trữ bản gốc, bản chính",
        "Ngoài tiêu chí tính chất chia sẻ (dùng chung, dùng riêng, mở), dữ liệu còn phải được phân loại theo mức độ quan trọng gồm dữ liệu cốt lõi, dữ liệu quan trọng và dữ liệu khác"
      ],
      answer: 0,
      citation: "Khoản 1, Điểm đ Khoản 2 Điều 11 và Khoản 2 Điều 13 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Khoản 2 Điều 13 Luật Dữ liệu 60/2024/QH15 quy định chủ quản dữ liệu ngoài cơ quan nhà nước vẫn BẮT BUỘC phân loại dữ liệu theo mức độ quan trọng (dữ liệu cốt lõi, dữ liệu quan trọng, dữ liệu khác) theo Danh mục do Thủ tướng ban hành để bảo đảm an ninh, kiểm soát chuyển xuyên biên giới — chỉ tiêu chí chia sẻ công (dùng chung/dùng riêng/mở) mới mang đặc thù cơ quan nhà nước.",
      distractorMap: {
        1: "Sai vì khoản 1 Điều 11 quy định đúng giá trị pháp lý của dữ liệu gốc tương đương bản chính giấy tờ.",
        2: "Sai vì điểm đ khoản 2 Điều 11 nêu đúng điều kiện chỉ thu thập từ bản sao hợp pháp khi không còn bản gốc, bản chính.",
        3: "Sai vì Điều 13 quy định đúng các chiều phân loại dữ liệu gồm tính chất chia sẻ và 03 mức độ quan trọng."
      },
      memoryTip: "Bẫy Đ13 k2 Luật 60: Doanh nghiệp/tổ chức ngoài CQNN VẪN BẮT BUỘC phân loại dữ liệu theo mức độ quan trọng (cốt lõi – quan trọng – khác)!"
    },
    {
      id: "V2B-061",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một Bộ đang vận hành một Cơ sở dữ liệu quốc gia trên trung tâm dữ liệu thuê ngoài từ năm 2023 và đồng thời có một kho dữ liệu dùng riêng thuộc lĩnh vực đối ngoại. Căn cứ khoản 3, khoản 4 Điều 14 và Điều 46 Luật Dữ liệu số 60/2024/QH15, phương án lưu trữ nào sau đây là ĐÚNG pháp luật?",
      options: [
        "Cả Cơ sở dữ liệu quốc gia lẫn kho dữ liệu dùng riêng lĩnh vực đối ngoại đều bắt buộc di chuyển ngay trong ngày 01/7/2025 lên hạ tầng Trung tâm Dữ liệu quốc gia bất kể điều kiện tiếp nhận hạ tầng",
        "Cơ sở dữ liệu quốc gia được tự do lưu lâu dài trên hạ tầng đám mây nước ngoài; kho dữ liệu dùng riêng lĩnh vực đối ngoại bắt buộc đưa lên Trung tâm Dữ liệu quốc gia mà không cần đồng ý của chủ sở hữu",
        "Cơ sở dữ liệu quốc gia chỉ cần đồng bộ dữ liệu mở về Trung tâm Dữ liệu quốc gia còn toàn bộ dữ liệu gốc vẫn được giữ vĩnh viễn trên hạ tầng thuê ngoài đã ký từ năm 2023 mà không phải lộ trình chuyển đổi",
        "CSDLQG phải lưu tại Trung tâm Dữ liệu quốc gia (được chuyển tiếp dùng hạ tầng đã thuê đến khi TTDLQG đủ điều kiện tiếp nhận theo Điều 46); dữ liệu dùng riêng và đối ngoại chỉ lưu tại TTDLQG khi chủ sở hữu đồng ý"
      ],
      answer: 3,
      citation: "Khoản 3, Khoản 4 Điều 14 và Điều 46 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Khoản 3 Điều 14 quy định CSDLQG phải lưu trữ trên hạ tầng Trung tâm Dữ liệu quốc gia, nhưng Điều 46 (chuyển tiếp) cho phép CSDLQG đã đầu tư/thuê hạ tầng tiếp tục sử dụng đến khi TTDLQG đủ điều kiện tiếp nhận. Khoản 4 Điều 14 quy định dữ liệu dùng riêng và dữ liệu thuộc lĩnh vực quốc phòng, an ninh, đối ngoại, cơ yếu chỉ lưu trữ tại TTDLQG khi có sự đồng ý của chủ sở hữu dữ liệu.",
      distractorMap: {
        0: "Sai vì bỏ qua quy định chuyển tiếp tại Điều 46 và bỏ qua điều kiện cần sự đồng ý của chủ sở hữu đối với dữ liệu dùng riêng, đối ngoại.",
        1: "Sai ở cả hai vế: CSDLQG không được lưu lâu dài trên đám mây nước ngoài và dữ liệu đối ngoại/dùng riêng cần sự đồng ý chủ sở hữu mới lưu tại TTDLQG.",
        2: "Sai vì CSDLQG không chỉ đồng bộ dữ liệu mở mà phải chuyển lưu trữ lên hạ tầng TTDLQG khi TTDLQG đủ điều kiện tiếp nhận."
      },
      memoryTip: "Lưu trữ Đ14 & Đ46 Luật 60: CSDLQG = BẮT BUỘC lên TTDLQG (chuyển tiếp tới khi TTDLQG sẵn sàng); Dữ liệu dùng riêng & QP-AN-ĐN-cơ yếu = lưu tại TTDLQG KHI CHỦ SỞ HỮU ĐỒNG Ý."
    },
    {
      id: "V2B-062",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các tình huống đặc biệt về chia sẻ, cung cấp bắt buộc và mã hóa/giải mã dữ liệu theo các Điều 17, 18 và 22 Luật Dữ liệu số 60/2024/QH15:\n(I) Trong trường hợp đột xuất, cấp bách cần chia sẻ dữ liệu dùng riêng trong cơ quan nhà nước, Thủ tướng Chính phủ là người có thẩm quyền quyết định.\n(II) Tổ chức, cá nhân phải cung cấp dữ liệu cho cơ quan nhà nước không cần sự đồng ý của chủ thể dữ liệu và cơ quan thẩm quyền được giải mã không cần đồng ý trong 04 trường hợp: tình trạng khẩn cấp; có nguy cơ đe dọa an ninh quốc gia chưa đến mức ban bố tình trạng khẩn cấp; thảm họa; phòng, chống bạo loạn, khủng bố.\n(III) Dữ liệu thuộc phạm vi bí mật nhà nước bắt buộc phải được mã hóa bằng mật mã của cơ yếu theo quy định của pháp luật về cơ yếu.\n(IV) Cơ quan quản lý thuế cấp tỉnh có quyền tự quyết định giải mã dữ liệu mã hóa của doanh nghiệp mà không cần sự đồng ý để phục vụ thanh tra thuế định kỳ hằng năm.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (III)",
        "Chỉ (I), (II) và (IV)",
        "Chỉ (I), (II) và (III)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 2,
      citation: "Khoản 3 Điều 17, Khoản 2 Điều 18 và Khoản 1, Khoản 4 Điều 22 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Khoản 3 Điều 17 trao thẩm quyền cho Thủ tướng quyết định chia sẻ dữ liệu dùng riêng khi đột xuất/cấp bách. Khoản 2 Điều 18 và khoản 4 Điều 22 quy định thống nhất đúng 04 trường hợp đặc biệt bắt buộc cung cấp và giải mã không cần đồng ý. Khoản 1 Điều 22 bắt buộc mã hóa bí mật nhà nước bằng mật mã cơ yếu. Thanh tra thuế định kỳ không thuộc 04 trường hợp đặc biệt nên (IV) sai.",
      distractorMap: {
        0: "Sai vì bỏ sót nhận định đúng (II) về 04 trường hợp đặc biệt bắt buộc cung cấp và giải mã không cần đồng ý.",
        1: "Sai vì thiếu nhận định đúng (III) về mật mã cơ yếu cho BMNN và chứa nhận định sai (IV).",
        3: "Sai vì thiếu nhận định đúng (I) về thẩm quyền Thủ tướng và gộp nhận định sai (IV)."
      },
      memoryTip: "4 trường hợp 'phá khóa không cần đồng ý' (Đ18 k2 & Đ22 k4): Khẩn cấp – Nguy cơ đe dọa ANQG (chưa đến mức khẩn cấp) – Thảm họa – Bạo loạn/Khủng bố."
    },
    {
      id: "V2B-063",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 20 Luật Dữ liệu số 60/2024/QH15, điểm phân biệt cốt lõi về mục đích và giá trị pháp lý giữa \"Xác nhận dữ liệu\" và \"Xác thực dữ liệu\" là gì?",
      options: [
        "Xác nhận dữ liệu chỉ áp dụng cho dữ liệu mở công khai trên cổng thông tin điện tử, còn xác thực dữ liệu chỉ áp dụng riêng cho dữ liệu thuộc phạm vi bí mật nhà nước",
        "Xác nhận dữ liệu chứng minh sự tồn tại, thời gian và nơi lưu trữ dữ liệu; còn xác thực dữ liệu khẳng định dữ liệu có giá trị tương đương dữ liệu gốc trong phạm vi, thời gian nhất định",
        "Xác nhận dữ liệu có giá trị pháp lý vĩnh viễn tương đương dữ liệu gốc trên toàn cầu; còn xác thực dữ liệu chỉ chứng minh thời điểm khởi tạo tệp tin điện tử trên hệ thống máy chủ",
        "Xác nhận dữ liệu do doanh nghiệp tư nhân tự đóng dấu lưu hành nội bộ mà không cần cấp phép; còn xác thực dữ liệu bắt buộc phải thông qua tổ chức hành nghề công chứng thực hiện theo Luật Công chứng"
      ],
      answer: 1,
      citation: "Điều 20 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Điều 20 Luật Dữ liệu 60/2024/QH15 phân định rõ: Xác nhận dữ liệu chứng minh sự tồn tại, thời gian và nơi lưu trữ của dữ liệu; còn Xác thực dữ liệu khẳng định tính chính xác, tin cậy và dữ liệu đã được xác thực có giá trị tương đương dữ liệu gốc trong phạm vi và thời gian nhất định.",
      distractorMap: {
        0: "Sai vì Điều 20 không phân chia xác nhận và xác thực theo tiêu chí dữ liệu mở hay bí mật nhà nước.",
        2: "Sai vì đã đảo ngược hoàn toàn vai trò của xác nhận dữ liệu với xác thực dữ liệu và thêm sai yếu tố 'vĩnh viễn toàn cầu'.",
        3: "Sai vì cơ chế xác thực dữ liệu theo Luật Dữ liệu gắn với hệ thống xác thực điện tử/chủ quản có thẩm quyền, không phải qua công chứng viên."
      },
      memoryTip: "Đ20 Luật 60: Xác NHẬN = chứng minh tồn tại, thời gian, nơi lưu; Xác THỰC = giá trị tương đương dữ liệu gốc trong phạm vi & thời hạn nhất định."
    },
    {
      id: "V2B-064",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Căn cứ Điều 23 và khoản 3 Điều 28 Luật Dữ liệu số 60/2024/QH15 về chuyển, xử lý dữ liệu xuyên biên giới và tiêu chuẩn, quy chuẩn kỹ thuật về dữ liệu, khẳng định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Cơ quan, tổ chức, cá nhân được tự do chuyển dữ liệu từ nước ngoài về Việt Nam và xử lý dữ liệu của nước ngoài tại Việt Nam theo quy định pháp luật",
        "Việc chuyển, xử lý dữ liệu cốt lõi và dữ liệu quan trọng xuyên biên giới gồm 03 hình thức chuyển từ Việt Nam ra nước ngoài, chia sẻ cho tổ chức/cá nhân nước ngoài và dùng nền tảng ngoài Việt Nam để xử lý",
        "Bộ Công an chủ trì ban hành danh mục tiêu chuẩn, quy chuẩn kỹ thuật quốc gia về dữ liệu, ngoại trừ lĩnh vực quốc phòng và cơ yếu",
        "Mọi hoạt động chuyển dữ liệu từ nước ngoài về Việt Nam đều phải nộp hồ sơ xin giấy phép chấp thuận trước của Bộ Công an trong thời hạn 15 ngày làm việc"
      ],
      answer: 3,
      citation: "Khoản 1, Khoản 2 Điều 23 và Khoản 3 Điều 28 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Khoản 1 Điều 23 Luật Dữ liệu 60/2024/QH15 khẳng định rõ quyền TỰ DO chuyển dữ liệu từ nước ngoài về Việt Nam và xử lý dữ liệu nước ngoài tại Việt Nam, được Nhà nước bảo vệ quyền và lợi ích hợp pháp — hoàn toàn không phải xin giấy phép chấp thuận trước chiều từ nước ngoài về Việt Nam!",
      distractorMap: {
        0: "Sai vì đây là nguyên tắc mở cửa đúng nguyên văn tại khoản 1 Điều 23 Luật Dữ liệu.",
        1: "Sai vì khoản 2 Điều 23 xác định đúng 03 hình thức chuyển, xử lý xuyên biên giới đối với dữ liệu cốt lõi và dữ liệu quan trọng.",
        2: "Sai vì khoản 3 Điều 28 giao đúng Bộ Công an chủ trì ban hành danh mục tiêu chuẩn, QCVN về dữ liệu trừ quốc phòng và cơ yếu."
      },
      memoryTip: "Chiều XBG Đ23 Luật 60: Nước ngoài → Việt Nam = TỰ DO; Việt Nam → Nước ngoài (cốt lõi/quan trọng) = KIỂM SOÁT CHẶT."
    },
    {
      id: "V2B-065",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 29 Luật Dữ liệu số 60/2024/QH15, địa vị pháp lý, cấp hình thành, mục tiêu hoạt động và nguyên tắc chi ngân sách bổ trợ của Quỹ Phát triển dữ liệu quốc gia được quy định chính xác như thế nào?",
      options: [
        "Là quỹ tài chính nhà nước ngoài ngân sách, được hình thành ở trung ương, hoạt động không vì mục đích lợi nhuận và được chi cho các hoạt động khi ngân sách nhà nước bố trí chưa đáp ứng yêu cầu",
        "Là quỹ đầu tư thương mại cổ phần trực thuộc Bộ Tài chính, thành lập đồng thời ở cả cấp trung ương và cấp tỉnh, hoạt động tìm kiếm lợi nhuận tối đa để chia cổ tức",
        "Là một tiểu mục nằm trong cân đối ngân sách nhà nước hằng năm của Bộ KH&CN, chỉ được phép chi hỗ trợ các doanh nghiệp khởi nghiệp tư nhân trong lĩnh vực trí tuệ nhân tạo",
        "Là quỹ tín dụng thương mại thuộc Ngân hàng Nhà nước Việt Nam, chỉ cấp vay ưu đãi có tài sản bảo đảm cho các trung tâm dữ liệu tư nhân tại khu công nghệ cao"
      ],
      answer: 0,
      citation: "Điều 29 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Điều 29 Luật Dữ liệu 60/2024/QH15 quy định Quỹ Phát triển dữ liệu quốc gia là quỹ tài chính nhà nước ngoài ngân sách, hình thành ở trung ương, hoạt động không vì mục đích lợi nhuận; điểm d khoản 3 Điều 29 cho phép Quỹ chi cho các hoạt động phát triển dữ liệu khi ngân sách nhà nước bố trí chưa đáp ứng yêu cầu.",
      distractorMap: {
        1: "Sai vì Quỹ chỉ hình thành ở trung ương, là quỹ tài chính nhà nước ngoài ngân sách và hoạt động không vì mục đích lợi nhuận.",
        2: "Sai vì Quỹ nằm ngoài ngân sách nhà nước (không phải tiểu mục NSNN của Bộ KH&CN) và có phạm vi chi rộng cho hạ tầng, ứng dụng dữ liệu quốc gia.",
        3: "Sai vì Quỹ không phải quỹ tín dụng thương mại thuộc Ngân hàng Nhà nước và không giới hạn chỉ cho vay có tài sản bảo đảm."
      },
      memoryTip: "Quỹ PTDLQG (Đ29 Luật 60): Ngoài NSNN – Chỉ ở Trung ương – Không vì lợi nhuận – Bù đắp khi NSNN bố trí chưa đáp ứng."
    },
    {
      id: "V2B-066",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về Trung tâm Dữ liệu quốc gia và Cơ sở dữ liệu tổng hợp quốc gia theo các Điều 30, 35, 36 và 38 Luật Dữ liệu số 60/2024/QH15:\n(I) Hạ tầng kỹ thuật của Trung tâm Dữ liệu quốc gia được thiết kế, xây dựng đáp ứng yêu cầu chống bom đạn, khủng bố và thiên tai.\n(II) Dữ liệu trong Cơ sở dữ liệu tổng hợp quốc gia có giá trị khai thác, sử dụng như dữ liệu gốc; việc kết nối với hệ thống thông tin khác được thống nhất bằng văn bản giữa Bộ Công an và chủ sở hữu dữ liệu.\n(III) Tổ chức, cá nhân khác (ngoài cơ quan nhà nước/chủ thể) muốn khai thác dữ liệu cá nhân trong Cơ sở dữ liệu tổng hợp quốc gia phải được sự đồng ý của cả Trung tâm Dữ liệu quốc gia và cá nhân là chủ thể dữ liệu.\n(IV) Cơ quan Đảng, cơ quan nhà nước và cá nhân khai thác dữ liệu của chính mình từ Cơ sở dữ liệu tổng hợp quốc gia vẫn phải nộp phí dịch vụ theo biểu giá thị trường.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (I), (II) và (III)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 2,
      citation: "Điểm a Khoản 1 Điều 30, Khoản 2 và Điểm c Khoản 3 Điều 35, Khoản 3 Điều 36 và Điều 38 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Nhận định (I) đúng điểm a khoản 1 Điều 30; (II) đúng khoản 2 Điều 35 và khoản 3 Điều 36; (III) đúng điểm c khoản 3 Điều 35 (yêu cầu 'đồng ý kép': cả TTDLQG lẫn chủ thể dữ liệu!). Nhận định (IV) sai vì Điều 38 quy định MIỄN PHÍ khai thác cho cơ quan Đảng, Nhà nước, MTTQVN, tổ chức CT-XH và chủ thể khai thác dữ liệu của chính mình.",
      distractorMap: {
        0: "Sai vì bỏ sót nhận định rất quan trọng (III) về yêu cầu đồng ý kép của cả TTDLQG và chủ thể dữ liệu.",
        1: "Sai vì thiếu nhận định đúng (II) và chứa nhận định sai (IV) trái với chính sách miễn phí tại Điều 38.",
        3: "Sai vì thiếu nhận định đúng (I) về tiêu chuẩn chống bom đạn, khủng bố, thiên tai và chứa nhận định sai (IV)."
      },
      memoryTip: "CSDLTHQG (Đ30–38 Luật 60): TTDLQG chống bom đạn/khủng bố/thiên tai; giá trị = dữ liệu gốc; bên thứ ba lấy DLCN cần ĐỒNG Ý KÉP (TTDLQG + chủ thể); công & tự khai thác = MIỄN PHÍ."
    },
    {
      id: "V2B-067",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một tập đoàn công nghệ tư nhân có vốn điều lệ 2.000 tỷ đồng lập đề án xin cấp phép thành lập và vận hành \"Sàn dữ liệu\" và cung cấp \"Dịch vụ xác thực điện tử đối với dữ liệu trong CSDL quốc gia, CSDL chuyên ngành và VNeID\". Căn cứ khoản 2 Điều 39 và khoản 2 Điều 42 Luật Dữ liệu số 60/2024/QH15, cơ quan có thẩm quyền phải kết luận thế nào?",
      options: [
        "Chấp thuận cả hai đề án vì tập đoàn đáp ứng vượt mức điều kiện vốn điều lệ tối thiểu và pháp luật hiện hành khuyến khích khu vực tư nhân tham gia toàn diện mọi khâu của thị trường dữ liệu",
        "Từ chối cả hai đề án vì dịch vụ xác thực điện tử (dữ liệu CSDLQG, chuyên ngành, VNeID) và Sàn dữ liệu chỉ do đơn vị sự nghiệp công lập hoặc doanh nghiệp nhà nước đủ điều kiện cung cấp",
        "Chấp thuận đề án thành lập Sàn dữ liệu nhưng từ chối dịch vụ xác thực điện tử vì Sàn dữ liệu mở cửa cho mọi doanh nghiệp tư nhân trong nước có vốn điều lệ thực góp trên 1.000 tỷ đồng",
        "Chấp thuận dịch vụ xác thực điện tử nếu tập đoàn liên doanh với một ngân hàng thương mại cổ phần, còn Sàn dữ liệu chỉ do duy nhất Trung tâm Dữ liệu quốc gia trực tiếp vận hành độc quyền"
      ],
      answer: 1,
      citation: "Khoản 2 Điều 39 và Khoản 2 Điều 42 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Khoản 2 Điều 39 (dịch vụ xác thực điện tử liên quan dữ liệu trong CSDLQG, CSDL chuyên ngành, hệ thống định danh và xác thực điện tử) và khoản 2 Điều 42 (Sàn dữ liệu) Luật Dữ liệu 60/2024/QH15 đều giới hạn chủ thể cung cấp CHỈ là đơn vị sự nghiệp công lập hoặc doanh nghiệp nhà nước đáp ứng đủ điều kiện. Doanh nghiệp tư nhân có thể làm trung gian dữ liệu, phân tích/tổng hợp dữ liệu, nhưng không được mở Sàn dữ liệu hay làm dịch vụ xác thực điện tử nhóm này.",
      distractorMap: {
        0: "Sai vì Luật Dữ liệu không mở cửa Sàn dữ liệu và dịch vụ xác thực điện tử CSDLQG/VNeID cho doanh nghiệp tư nhân dù vốn lớn.",
        2: "Sai vì khoản 2 Điều 42 giới hạn Sàn dữ liệu chỉ dành cho đơn vị sự nghiệp công lập và doanh nghiệp nhà nước đủ điều kiện.",
        3: "Sai vì dịch vụ xác thực điện tử khoản 2 Điều 39 cũng không cấp cho liên doanh tư nhân và Sàn dữ liệu không chỉ giới hạn duy nhất tại TTDLQG."
      },
      memoryTip: "Độc quyền khối công (ĐVSNCL & DNNN) trong Luật 60: (1) Dịch vụ xác thực điện tử CSDLQG/VNeID (Đ39 k2) và (2) Sàn dữ liệu (Đ42 k2)!"
    },
    {
      id: "V2B-068",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Khung pháp lý hoàn toàn mới về sản phẩm, dịch vụ trung gian dữ liệu và phân tích, tổng hợp dữ liệu lần đầu được thiết lập tại các Điều 39, 40 và 41 Luật Dữ liệu số 60/2024/QH15 quy định chính sách ưu đãi và ngoại lệ đăng ký hoạt động nào sau đây?",
      options: [
        "Dịch vụ trung gian dữ liệu bắt buộc đăng ký kinh doanh có điều kiện trong mọi trường hợp kể cả khi doanh nghiệp chỉ triển khai trao đổi dữ liệu nội bộ giữa các phòng ban, chi nhánh của chính mình và không hưởng ưu đãi đầu tư",
        "Tổ chức cung cấp sản phẩm, dịch vụ trung gian dữ liệu và phân tích, tổng hợp dữ liệu không được hưởng chính sách ưu đãi như doanh nghiệp công nghệ cao hay đổi mới sáng tạo do đây là ngành nghề kinh doanh có điều kiện rủi ro cao",
        "Mọi sản phẩm phân tích, tổng hợp dữ liệu thương mại thông thường (như thống kê doanh số bán lẻ nội bộ hay báo cáo tài chính doanh nghiệp) đều bắt buộc phải xin giấy phép hoạt động của Bộ Công an trước khi cung cấp ra thị trường",
        "Được hưởng ưu đãi như DN công nghệ cao, ĐMST, khởi nghiệp sáng tạo, CN công nghệ số; dịch vụ trung gian dữ liệu phải đăng ký TRỪ nội bộ tổ chức; dịch vụ phân tích, tổng hợp chỉ đăng ký khi có thể gây nguy hại QP-AN, TTATXH, đạo đức, sức khỏe cộng đồng"
      ],
      answer: 3,
      citation: "Khoản 3 Điều 39, Khoản 2 Điều 40 và Khoản 2 Điều 41 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Luật Dữ liệu 60/2024/QH15 kiến tạo cơ chế rất thông thoáng nhưng có ranh giới rủi ro rõ ràng: khoản 3 Điều 39 cho hưởng ưu đãi như DN công nghệ cao/ĐMST/khởi nghiệp sáng tạo/CN công nghệ số; khoản 2 Điều 40 yêu cầu trung gian dữ liệu đăng ký theo pháp luật đầu tư TRỪ cung cấp trong nội bộ tổ chức; khoản 2 Điều 41 chỉ buộc đăng ký với sản phẩm, dịch vụ phân tích/tổng hợp có mức độ rủi ro có thể gây nguy hại đến QP-AN, TTATXH, đạo đức xã hội, sức khỏe cộng đồng.",
      distractorMap: {
        0: "Sai vì khoản 2 Điều 40 miễn trừ rõ nghĩa vụ đăng ký đối với hoạt động trung gian dữ liệu cung cấp trong nội bộ tổ chức.",
        1: "Sai vì khoản 3 Điều 39 quy định rõ tổ chức cung cấp dịch vụ trung gian và phân tích, tổng hợp dữ liệu được hưởng chính sách ưu đãi cao.",
        2: "Sai vì khoản 2 Điều 41 chỉ yêu cầu đăng ký đối với dịch vụ phân tích, tổng hợp có nguy cơ gây nguy hại đến QP-AN, TTATXH, đạo đức, sức khỏe cộng đồng."
      },
      memoryTip: "Đ39–41 Luật 60: Trung gian + Phân tích được hưởng ưu đãi CNC/ĐMST; Trung gian nội bộ = MIỄN đăng ký; Phân tích = chỉ đăng ký khi có nguy cơ gây hại."
    },
    {
      id: "V2B-069",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "phu-dinh",
      question: "Theo khoản 3 Điều 42 Luật Dữ liệu số 60/2024/QH15, có 03 nhóm dữ liệu KHÔNG ĐƯỢC phép giao dịch trên Sàn dữ liệu. Trường hợp nào sau đây KHÔNG thuộc nhóm bị cấm giao dịch trên Sàn dữ liệu?",
      options: [
        "Dữ liệu tổng hợp, dữ liệu thị trường hợp pháp đã có sự đồng ý của chủ thể dữ liệu và không thuộc danh mục gây nguy hại QP-AN, đối ngoại, cơ yếu hay bị pháp luật cấm",
        "Dữ liệu có nội dung đe dọa hoặc gây phương hại đến quốc phòng, an ninh quốc gia, đối ngoại, chủ quyền lãnh thổ và công tác cơ yếu của Nhà nước",
        "Dữ liệu không có sự đồng ý của chủ thể dữ liệu mà pháp luật hiện hành cũng không có bất kỳ quy định ngoại lệ nào cho phép giao dịch không cần đồng ý",
        "Dữ liệu thuộc danh mục các loại dữ liệu bị pháp luật chuyên ngành nghiêm cấm thực hiện hành vi mua bán, trao đổi hoặc chuyển nhượng dưới mọi hình thức"
      ],
      answer: 0,
      citation: "Khoản 3 Điều 42 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Khoản 3 Điều 42 Luật Dữ liệu liệt kê 03 loại dữ liệu cấm giao dịch trên Sàn dữ liệu: (a) gây nguy hại đến quốc phòng, an ninh, đối ngoại, cơ yếu; (b) không được sự đồng ý của chủ thể dữ liệu, trừ trường hợp pháp luật có quy định khác; (c) bị cấm giao dịch theo quy định khác của pháp luật. Do đó dữ liệu hợp pháp đã có sự đồng ý của chủ thể và không gây nguy hại hoàn toàn được phép giao dịch.",
      distractorMap: {
        1: "Sai vì đây là nhóm dữ liệu thứ nhất bị cấm tuyệt đối giao dịch trên Sàn dữ liệu theo điểm a khoản 3 Điều 42.",
        2: "Sai vì đây là nhóm dữ liệu thứ hai không được phép giao dịch trên Sàn dữ liệu theo điểm b khoản 3 Điều 42.",
        3: "Sai vì đây là nhóm dữ liệu thứ ba bị loại trừ khỏi Sàn dữ liệu theo điểm c khoản 3 Điều 42."
      },
      memoryTip: "3 CẤM trên Sàn dữ liệu (Đ42 k3): Nguy hại QP-AN-ĐN-cơ yếu | Thiếu đồng ý chủ thể (trừ PL quy định khác) | Bị luật khác cấm."
    },
    {
      id: "V2B-070",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: ["DOC08", "DOC18"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Đối chiếu trục thời gian hiệu lực của bộ ba Đạo luật trụ cột Vòng 2 (Luật Dữ liệu 60/2024/QH15, Luật Chuyển đổi số 148/2025/QH15 và Luật An ninh mạng 116/2025/QH15), nhận định nào sau đây là CHÍNH XÁC?",
      options: [
        "Cả ba Đạo luật đều được Quốc hội khóa XV biểu quyết thông qua trong cùng Kỳ họp thứ 10 tháng 12/2025 và cùng có hiệu lực thi hành thống nhất từ ngày 01/7/2026 trên phạm vi toàn quốc",
        "Luật Dữ liệu 60/2024/QH15 có hiệu lực thi hành ngay từ ngày 01/01/2025, sớm hơn đúng 18 tháng so với ngày có hiệu lực của Luật Chuyển đổi số 148/2025/QH15 và Luật An ninh mạng 116/2025/QH15",
        "Luật Dữ liệu 60/2024/QH15 thông qua ngày 30/11/2024, hiệu lực từ 01/7/2025, sớm hơn đúng 01 năm so với mốc 01/7/2026 của Luật Chuyển đổi số 148/2025/QH15 và Luật An ninh mạng 116/2025/QH15",
        "Luật An ninh mạng 116/2025/QH15 có hiệu lực từ ngày 01/7/2025 cùng ngày với Luật Dữ liệu 60/2024/QH15, còn Luật Chuyển đổi số 148/2025/QH15 được lùi thời điểm có hiệu lực đến 01/01/2027"
      ],
      answer: 2,
      citation: "Điều 45 Luật Dữ liệu số 60/2024/QH15; Điều 47 Luật Chuyển đổi số số 148/2025/QH15; Điều 44 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Luật Dữ liệu số 60/2024/QH15 được Quốc hội thông qua ngày 30/11/2024 và có hiệu lực từ ngày 01/7/2025 (Đ45). Trong khi đó, Luật An ninh mạng 116/2025/QH15 (thông qua 10/12/2025) và Luật Chuyển đổi số 148/2025/QH15 (thông qua 11/12/2025) cùng có hiệu lực từ ngày 01/7/2026 — tức sau Luật Dữ liệu đúng 01 năm.",
      distractorMap: {
        0: "Sai vì Luật Dữ liệu 60/2024 được thông qua từ tháng 11/2024 và có hiệu lực từ 01/7/2025, không phải tháng 12/2025 và 01/7/2026.",
        1: "Sai vì ngày hiệu lực của Luật Dữ liệu 60/2024/QH15 là 01/7/2025 chứ không phải 01/01/2025.",
        3: "Sai vì Luật An ninh mạng 116/2025 và Luật Chuyển đổi số 148/2025 đều có hiệu lực vào ngày 01/7/2026."
      },
      memoryTip: "Mốc hiệu lực 3 Luật Vòng 2: Luật Dữ liệu = 01/7/2025 (đi trước 1 năm); Luật ANM & Luật CĐS = cùng 01/7/2026!"
    },
    {
      id: "V2B-071",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: ["DOC13"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Phát hiện một nhóm đối tượng có dấu hiệu chuẩn bị tấn công hạ tầng năng lượng (tạo nguy cơ đe dọa an ninh quốc gia nhưng chưa đến mức ban bố tình trạng khẩn cấp), cơ quan chức năng cần giải mã kho dữ liệu lưu trữ của một doanh nghiệp dịch vụ dân sự mà không cần chờ sự đồng ý của chủ sở hữu. Kết hợp khoản 4 Điều 22 Luật Dữ liệu 60/2024/QH15 và Điều 11 Nghị định 165/2025/NĐ-CP, khẳng định nào sau đây là ĐÚNG?",
      options: [
        "Không được phép giải mã vì tình huống sự cố chưa đạt ngưỡng ban bố tình trạng khẩn cấp quốc gia theo nghị quyết chính thức của Ủy ban Thường vụ Quốc hội",
        "Đủ căn cứ pháp lý giải mã không cần đồng ý của chủ sở hữu và thuộc thẩm quyền quyết định hoặc phân cấp của Bộ trưởng Bộ Công an (do là dữ liệu dân sự)",
        "Đủ căn cứ pháp lý giải mã không cần đồng ý của chủ sở hữu nhưng bắt buộc phải do Chủ tịch Ủy ban nhân dân cấp tỉnh nơi doanh nghiệp đặt trụ sở trực tiếp ký lệnh giải mã",
        "Chỉ được giải mã không cần đồng ý nếu dữ liệu đó là dữ liệu mở hoặc bí mật nhà nước, còn dữ liệu doanh nghiệp dân sự luôn bắt buộc phải có văn bản đồng ý trước của chủ sở hữu"
      ],
      answer: 1,
      citation: "Khoản 4 Điều 22 Luật Dữ liệu số 60/2024/QH15; Điều 11 Nghị định số 165/2025/NĐ-CP",
      explanation: "Khoản 4 Điều 22 Luật Dữ liệu cho phép giải mã không cần sự đồng ý của chủ sở hữu ngay cả khi có nguy cơ đe dọa an ninh quốc gia CHƯA đến mức ban bố tình trạng khẩn cấp. Điều 11 Nghị định 165/2025/NĐ-CP giao thẩm quyền quyết định hoặc phân cấp giải mã không cần đồng ý cho Bộ trưởng Bộ Công an (riêng dữ liệu quân sự, quốc phòng thuộc Bộ trưởng Bộ Quốc phòng).",
      distractorMap: {
        0: "Sai vì 'nguy cơ đe dọa ANQG chưa đến mức ban bố tình trạng khẩn cấp' là một trong 04 căn cứ hợp pháp tại khoản 4 Điều 22.",
        2: "Sai vì Chủ tịch UBND cấp tỉnh không có thẩm quyền quyết định giải mã không cần đồng ý theo Điều 11 NĐ 165/2025.",
        3: "Sai vì cơ chế giải mã không cần đồng ý tại khoản 4 Điều 22 áp dụng trực tiếp cho dữ liệu đã mã hóa của tổ chức, doanh nghiệp trong 04 tình huống đặc biệt."
      },
      memoryTip: "Giải mã không cần đồng ý (Đ22 k4 Luật 60 + Đ11 NĐ 165): Áp dụng cả khi 'chưa đến mức khẩn cấp'; thẩm quyền = Bộ trưởng Bộ CA (dân sự) / Bộ trưởng Bộ QP (quân sự, QP)."
    },
    {
      id: "V2B-072",
      round: 2,
      tier: "danh-do",
      docId: "DOC12",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các quy định tổng hợp của Luật Dữ liệu số 60/2024/QH15:\n(I) Khoản 1 Điều 12 quy định 06 thuộc tính bảo đảm chất lượng dữ liệu làm căn cứ kiểm soát chất lượng xuyên suốt vòng đời dữ liệu.\n(II) Khoản 1 Điều 25 quy định 04 nhóm rủi ro cơ bản phát sinh trong quá trình xử lý dữ liệu.\n(III) Dữ liệu được đồng bộ vào Cơ sở dữ liệu tổng hợp quốc gia có giá trị khai thác, sử dụng như dữ liệu gốc.\n(IV) Luật Dữ liệu số 60/2024/QH15 gồm 08 Chương và 48 Điều, có hiệu lực cùng ngày với Luật Chuyển đổi số.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (II), (III) và (IV)",
        "Chỉ (I), (II) và (III)"
      ],
      answer: 3,
      citation: "Khoản 1 Điều 12, Khoản 1 Điều 25, Khoản 2 Điều 35 và Điều 45 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Các nhận định (I), (II), (III) hoàn toàn chính xác theo khoản 1 Điều 12, khoản 1 Điều 25 và khoản 2 Điều 35 Luật Dữ liệu 60/2024/QH15. Nhận định (IV) cố tình trộn cấu trúc của Luật Chuyển đổi số 148/2025 (8 Chương, 48 Điều, hiệu lực 01/7/2026) — thực tế Luật Dữ liệu 60/2024 gồm 05 Chương, 46 Điều và hiệu lực từ 01/7/2025!",
      distractorMap: {
        0: "Sai vì bỏ sót nhận định đúng (III) về giá trị khai thác như dữ liệu gốc của dữ liệu trong CSDL tổng hợp quốc gia.",
        1: "Sai vì thiếu nhận định đúng (II) và chứa nhận định sai (IV) gán nhầm số Chương, số Điều của Luật Chuyển đổi số.",
        2: "Sai vì thiếu nhận định đúng (I) và gộp nhận định sai (IV)."
      },
      memoryTip: "Đối chiếu kết cấu 3 Luật Vòng 2: Luật Dữ liệu = 5 Chương, 46 Điều (01/7/2025); Luật CĐS = 8 Chương, 48 Điều (01/7/2026); Luật ANM = 8 Chương, 45 Điều (01/7/2026)."
    },
    {
      id: "V2B-073",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC12"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 3 và Điều 4 Nghị định số 165/2025/NĐ-CP quy định tiêu chí xác định dữ liệu quan trọng và dữ liệu cốt lõi, ranh giới loại trừ quan trọng nào được quy định đối với cả hai loại dữ liệu này?",
      options: [
        "Cả dữ liệu quan trọng (04 nhóm tiêu chí 'có thể gây tác động nguy hiểm') và dữ liệu cốt lõi (04 nhóm tiêu chí 'trực tiếp gây tác động nguy hiểm') đều KHÔNG bao gồm bí mật nhà nước",
        "Dữ liệu cốt lõi bao gồm toàn bộ tài liệu bí mật nhà nước độ Tuyệt mật và Tối mật, còn dữ liệu quan trọng chỉ bao gồm tài liệu bí mật nhà nước độ Mật",
        "Dữ liệu quan trọng không bao gồm dữ liệu cá nhân công dân, còn dữ liệu cốt lõi chỉ bao gồm dữ liệu của các tập đoàn nhà nước nắm giữ cổ phần chi phối",
        "Cả dữ liệu quan trọng và dữ liệu cốt lõi chỉ tồn tại trong cơ sở dữ liệu của cơ quan nhà nước, không áp dụng đối với dữ liệu do doanh nghiệp tư nhân thu thập"
      ],
      answer: 0,
      citation: "Điều 3 và Điều 4 Nghị định số 165/2025/NĐ-CP",
      explanation: "Điều 3 và Điều 4 Nghị định 165/2025/NĐ-CP quy định rõ 04 nhóm tiêu chí xác định dữ liệu quan trọng ('có thể gây tác động nguy hiểm') và dữ liệu cốt lõi ('trực tiếp gây tác động nguy hiểm'), đồng thời xác định cả hai loại dữ liệu này đều KHÔNG bao gồm bí mật nhà nước (vì bí mật nhà nước đã có cơ chế bảo vệ đặc biệt theo Luật Bảo vệ bí mật nhà nước và mã hóa cơ yếu).",
      distractorMap: {
        1: "Sai vì cả dữ liệu cốt lõi lẫn dữ liệu quan trọng tại Điều 3 và Điều 4 đều loại trừ bí mật nhà nước.",
        2: "Sai vì dữ liệu quan trọng/cốt lõi hoàn toàn có thể chứa dữ liệu cá nhân (xem Đ16 k2 NĐ 165) và không giới hạn ở tập đoàn nhà nước.",
        3: "Sai vì cả doanh nghiệp tư nhân vẫn phải phân loại và tuân thủ chế độ bảo vệ dữ liệu cốt lõi, dữ liệu quan trọng."
      },
      memoryTip: "Điều 3 & 4 NĐ 165: Cốt lõi & Quan trọng đều KHÔNG GỒM BÍ MẬT NHÀ NƯỚC! (BMNN theo Luật Bảo vệ BMNN)."
    },
    {
      id: "V2B-074",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Khi xảy ra tình huống khẩn cấp tại phường Y thuộc tỉnh X cần yêu cầu doanh nghiệp cung cấp dữ liệu mà không cần sự đồng ý của chủ thể dữ liệu theo Khoản 4 và Khoản 6 Điều 8 Nghị định số 165/2025/NĐ-CP, nhận định nào sau đây xác định KHÔNG ĐÚNG về thẩm quyền ban hành và thủ tục hủy bỏ yêu cầu?",
      options: [
        "Bộ trưởng, Thủ trưởng cơ quan ngang bộ và Chủ tịch Ủy ban nhân dân tỉnh, thành phố trực thuộc trung ương",
        "Giám đốc Trung tâm Dữ liệu quốc gia và Giám đốc Công an tỉnh, thành phố trực thuộc trung ương",
        "Chủ tịch Ủy ban nhân dân cấp xã, phường, đặc khu và Trưởng Công an cấp xã tại địa bàn xảy ra sự việc",
        "Người có thẩm quyền đã ra yêu cầu cung cấp dữ liệu khi cần hủy bỏ yêu cầu phải thực hiện bằng văn bản theo khoản 4 Điều 8"
      ],
      answer: 2,
      citation: "Khoản 4 và Khoản 6 Điều 8 Nghị định số 165/2025/NĐ-CP",
      explanation: "Khoản 6 Điều 8 NĐ 165/2025/NĐ-CP liệt kê khép kín các chức danh có thẩm quyền yêu cầu cung cấp dữ liệu bắt buộc gồm: Bộ trưởng, Thủ trưởng cơ quan ngang bộ, Chủ tịch UBND cấp tỉnh, Giám đốc Trung tâm Dữ liệu quốc gia và Giám đốc Công an tỉnh, thành phố. Chủ tịch UBND cấp xã và Trưởng Công an cấp xã KHÔNG có thẩm quyền này (khác với thẩm quyền xử phạt VPHC đến 50 triệu của cấp xã tại NĐ 363/2026!).",
      distractorMap: {
        0: "Sai vì Bộ trưởng, Thủ trưởng CQ ngang bộ và Chủ tịch UBND cấp tỉnh đều có thẩm quyền rõ ràng tại khoản 6 Điều 8.",
        1: "Sai vì Giám đốc Trung tâm Dữ liệu quốc gia và Giám đốc Công an cấp tỉnh đều nằm trong danh sách thẩm quyền tại khoản 6 Điều 8.",
        3: "Sai vì khoản 4 Điều 8 quy định đúng yêu cầu hủy bỏ cung cấp dữ liệu bắt buộc phải thực hiện bằng văn bản."
      },
      memoryTip: "Bẫy phân cấp Đ8 k6 NĐ 165: Yêu cầu cung cấp dữ liệu bắt buộc dừng ở CẤP TỈNH (CT UBND tỉnh, GĐ CA tỉnh, GĐ TTDLQG, Bộ trưởng) — KHÔNG xuống cấp xã!"
    },
    {
      id: "V2B-075",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC12"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Doanh nghiệp X cần chuyển 02 lô dữ liệu ra nước ngoài để xử lý: Lô A thuộc Danh mục dữ liệu cốt lõi và Lô B thuộc Danh mục dữ liệu quan trọng (cả hai không thuộc ngoại lệ miễn trừ và không thuộc lĩnh vực quốc phòng, cơ yếu). Theo khoản 1, khoản 5 và khoản 6 Điều 12 Nghị định số 165/2025/NĐ-CP, thủ tục đúng pháp luật đối với từng lô là gì?",
      options: [
        "Cả Lô A (cốt lõi) và Lô B (quan trọng) đều bắt buộc nộp hồ sơ chờ Bộ Công an thẩm định và cấp văn bản chấp thuận đạt yêu cầu trong thời hạn 30 ngày làm việc trước khi được phép chuyển ra nước ngoài",
        "Lô A (cốt lõi) nộp Bộ Công an thẩm định trong 10 ngày (phức tạp ≤ 15 ngày) và chỉ chuyển khi có kết quả đạt; Lô B (quan trọng) không cần chấp thuận trước nhưng gửi 01 bản chính hồ sơ đánh giá tác động đến Bộ Công an trước 15 ngày",
        "Cả Lô A (cốt lõi) và Lô B (quan trọng) đều không cần chấp thuận trước của Bộ Công an, doanh nghiệp chỉ cần tự lưu giữ hồ sơ đánh giá tác động tại trụ sở chính và nộp báo cáo tổng hợp định kỳ vào cuối năm",
        "Lô A (cốt lõi) chỉ cần gửi thông báo trước 15 ngày cho Bộ Khoa học và Công nghệ để quản lý kỹ thuật; còn Lô B (quan trọng) phải gửi hồ sơ cho Bộ Công an thẩm định và phê duyệt chấp thuận trước trong thời hạn 10 ngày"
      ],
      answer: 1,
      citation: "Khoản 1, Khoản 5 và Khoản 6 Điều 12 Nghị định số 165/2025/NĐ-CP",
      explanation: "Điều 12 NĐ 165/2025/NĐ-CP phân luồng rất rạch ròi: (1) Dữ liệu cốt lõi (k5): nộp Bộ Công an (hoặc Bộ QP nếu QP/cơ yếu) thẩm định trong 10 ngày (trường hợp phức tạp không quá 15 ngày), PHẢI có kết quả đánh giá đạt mới được chuyển; (2) Dữ liệu quan trọng (k6): KHÔNG cần chấp thuận trước, nhưng phải gửi 01 bản chính hồ sơ đến Bộ Công an/Bộ QP TRƯỚC 15 NGÀY khi tiến hành xử lý; (3) Hồ sơ đánh giá tác động thực hiện 01 lần cho suốt thời gian hoạt động và cập nhật khi thay đổi.",
      distractorMap: {
        0: "Sai vì dữ liệu quan trọng không phải chờ chấp thuận trước và thời hạn thẩm định dữ liệu cốt lõi là 10 ngày (phức tạp ≤15 ngày), không phải 30 ngày LV.",
        2: "Sai vì dữ liệu cốt lõi bắt buộc phải thẩm định đạt trước khi chuyển và dữ liệu quan trọng phải gửi 01 bản chính trước 15 ngày.",
        3: "Sai vì đã tráo ngược thủ tục giữa dữ liệu cốt lõi và dữ liệu quan trọng, đồng thời sai thẩm quyền Bộ KH&CN."
      },
      memoryTip: "XBG Đ12 NĐ 165: Cốt lõi = TIỀN KIỂM (10 ngày / phức tạp ≤15 ngày, ĐẠT mới chuyển); Quan trọng = THÔNG BÁO TRƯỚC 15 NGÀY (gửi 01 bản chính, không cần chờ duyệt)."
    },
    {
      id: "V2B-076",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét cơ chế tính định lượng tích lũy và 03 trường hợp ngoại lệ khi chuyển, xử lý dữ liệu cốt lõi, dữ liệu quan trọng xuyên biên giới theo các khoản 10, 11 và 12 Điều 12 Nghị định số 165/2025/NĐ-CP:\n(I) Ngưỡng định lượng tích lũy dữ liệu chuyển, xử lý xuyên biên giới được tính cộng dồn kể từ mốc ngày 01/7/2025.\n(II) Ba trường hợp ngoại lệ không phải chấp thuận trước hoặc không cần thông báo trước gồm: (a) tình huống khẩn cấp bảo vệ tính mạng, sức khỏe, tài sản cá nhân hoặc thực hiện nghĩa vụ pháp lý; (b) quản lý nhân sự xuyên biên giới theo nội quy/thỏa ước lao động tập thể; (c) thực hiện hợp đồng vận chuyển, hậu cần, thanh toán, mở tài khoản ngân hàng, đặt phòng khách sạn, thị thực, kiểm tra.\n(III) Dù thuộc 03 trường hợp ngoại lệ tại khoản 11, tổ chức, cá nhân vẫn bắt buộc phải gửi hồ sơ đánh giá tác động trong thời hạn sau 15 ngày kể từ ngày thực hiện chuyển, xử lý xuyên biên giới.\n(IV) Khi rơi vào một trong 03 trường hợp ngoại lệ tại khoản 11, doanh nghiệp được miễn vĩnh viễn việc lập và gửi hồ sơ đánh giá tác động cho Bộ Công an.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (II) và (IV)",
        "Chỉ (II), (III) và (IV)",
        "Chỉ (I), (II) và (III)"
      ],
      answer: 3,
      citation: "Khoản 10, Khoản 11 và Khoản 12 Điều 12 Nghị định số 165/2025/NĐ-CP",
      explanation: "Khoản 10 Điều 12 ấn định mốc cộng dồn định lượng tích lũy từ 01/7/2025; khoản 11 liệt kê 03 ngoại lệ không cần chấp thuận/thông báo trước; nhưng khoản 12 đặt 'hậu kiểm bắt buộc': vẫn phải gửi hồ sơ đánh giá tác động SAU 15 NGÀY kể từ ngày thực hiện! Do đó (I), (II), (III) đúng và (IV) sai.",
      distractorMap: {
        0: "Sai vì bỏ sót nghĩa vụ hậu kiểm cực kỳ quan trọng tại khoản 12 (gửi hồ sơ ĐGTĐ sau 15 ngày).",
        1: "Sai vì chứa nhận định sai (IV) phủ nhận nghĩa vụ nộp hồ sơ đánh giá tác động sau 15 ngày tại khoản 12.",
        2: "Sai vì nhận định (IV) mâu thuẫn trực tiếp với nhận định (III) và thiếu nhận định đúng (I)."
      },
      memoryTip: "Ngoại lệ XBG (Đ12 k11–12 NĐ 165): Khẩn cấp – Nhân sự – Vận chuyển/thanh toán/khách sạn/thị thực → MIỄN xin/báo TRƯỚC nhưng PHẢI gửi ĐGTĐ SAU 15 NGÀY!"
    },
    {
      id: "V2B-077",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 13 Nghị định số 165/2025/NĐ-CP, hoạt động nào áp dụng biện pháp ghi đè hoặc phá hủy vật lý để loại bỏ hoàn toàn khả năng phục hồi dữ liệu, và thời hạn thực hiện xóa, hủy dữ liệu khi có yêu cầu hợp lệ của chủ thể dữ liệu là bao lâu?",
      options: [
        "Thu hồi dữ liệu; thời hạn thực hiện là 24 giờ kể từ thời điểm tiếp nhận yêu cầu của chủ thể dữ liệu",
        "Xóa dữ liệu logic; thời hạn thực hiện là 05 ngày làm việc kể từ thời điểm tiếp nhận yêu cầu của chủ thể dữ liệu",
        "Hủy dữ liệu; thời hạn thực hiện xóa, hủy dữ liệu theo yêu cầu hợp lệ của chủ thể dữ liệu là 72 giờ",
        "Lưu trữ lạnh dữ liệu; thời hạn thực hiện là 15 ngày làm việc kể từ thời điểm tiếp nhận yêu cầu của chủ thể dữ liệu"
      ],
      answer: 2,
      citation: "Điều 13 Nghị định số 165/2025/NĐ-CP",
      explanation: "Điều 13 Nghị định 165/2025/NĐ-CP phân biệt Thu hồi, Xóa và Hủy dữ liệu: trong đó Hủy dữ liệu là việc áp dụng biện pháp kỹ thuật (ghi đè, khử từ...) hoặc phá hủy vật lý phương tiện lưu trữ nhằm loại bỏ hoàn toàn khả năng phục hồi dữ liệu; thời hạn thực hiện xóa, hủy theo yêu cầu của chủ thể dữ liệu là 72 giờ.",
      distractorMap: {
        0: "Sai vì thu hồi không phải phá hủy vật lý loại bỏ khả năng phục hồi và thời hạn quy định là 72 giờ, không phải 24 giờ.",
        1: "Sai vì xóa logic vẫn có thể phục hồi được bằng công cụ kỹ thuật và thời hạn là 72 giờ chứ không phải 05 ngày làm việc.",
        3: "Sai vì lưu trữ lạnh là bảo quản dữ liệu ít truy cập chứ không phải tiêu hủy, và sai mốc thời hạn 72 giờ."
      },
      memoryTip: "Đ13 NĐ 165: HỦY dữ liệu = ghi đè/phá hủy vật lý KHÔNG THỂ PHỤC HỒI; hạn xóa/hủy theo yêu cầu chủ thể = 72 giờ."
    },
    {
      id: "V2B-078",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC16", "DOC17"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Khoản 3 Điều 23 Nghị định số 278/2025/NĐ-CP đã sửa đổi khoản 1 và khoản 2 Điều 14 Nghị định số 165/2025/NĐ-CP về thẩm quyền ban hành Khung quản trị, quản lý dữ liệu quốc gia theo hướng thay đổi quan trọng nào sau đây?",
      options: [
        "Nâng cấp thẩm quyền từ Bộ Công an (theo bản gốc NĐ 165/2025) sang Thủ tướng Chính phủ ban hành Khung quản trị, quản lý dữ liệu quốc gia (thực thi bằng QĐ 2439/QĐ-TTg)",
        "Hạ cấp thẩm quyền ban hành từ Thủ tướng Chính phủ xuống cho Cục Chuyển đổi số quốc gia thuộc Bộ Khoa học và Công nghệ ban hành dưới hình thức Thông tư hướng dẫn kỹ thuật",
        "Chuyển thẩm quyền ban hành Khung quản trị, quản lý dữ liệu quốc gia từ Bộ Công an sang Bộ Tài chính nhằm gắn trực tiếp hoạt động dữ liệu với quy định quản lý tài sản công",
        "Bãi bỏ hoàn toàn yêu cầu ban hành Khung quản trị, quản lý dữ liệu quốc gia thống nhất ở cấp trung ương để từng Ủy ban nhân dân cấp tỉnh tự chủ ban hành khung quản trị riêng"
      ],
      answer: 0,
      citation: "Khoản 1, Khoản 2 Điều 14 Nghị định số 165/2025/NĐ-CP (được sửa đổi bởi Khoản 3 Điều 23 Nghị định số 278/2025/NĐ-CP); Quyết định số 2439/QĐ-TTg",
      explanation: "Bản gốc khoản 1, khoản 2 Điều 14 NĐ 165/2025 (tháng 6/2025) giao Bộ Công an ban hành Khung quản trị tổng thể dữ liệu. Tuy nhiên, khoản 3 Điều 23 NĐ 278/2025 (ngày 22/10/2025) đã sửa đổi Điều 14 NĐ 165/2025, nâng cấp thẩm quyền lên Thủ tướng Chính phủ ban hành Khung quản trị, quản lý dữ liệu quốc gia — tạo cơ sở trực tiếp để Thủ tướng ký Quyết định 2439/QĐ-TTg ngày 04/11/2025!",
      distractorMap: {
        1: "Sai hoàn toàn chiều thay đổi vì thẩm quyền được nâng lên Thủ tướng Chính phủ, không hạ xuống Bộ KH&CN.",
        2: "Sai vì Bộ Tài chính không phải cơ quan ban hành Khung quản trị, quản lý dữ liệu quốc gia.",
        3: "Sai vì Khung quản trị, quản lý dữ liệu quốc gia được Thủ tướng ban hành thống nhất toàn quốc tại Quyết định 2439/QĐ-TTg."
      },
      memoryTip: "Bẫy liên văn bản cực đắt: Đ14 NĐ 165 gốc (Bộ CA) → Đ23 k3 NĐ 278 sửa thành THỦ TƯỚNG → kết tinh thành QĐ 2439/QĐ-TTg!"
    },
    {
      id: "V2B-079",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC12"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 15 Nghị định số 165/2025/NĐ-CP, 04 nhóm rủi ro trong xử lý dữ liệu và chu kỳ thực hiện đánh giá rủi ro định kỳ được quy định chính xác là gì?",
      options: [
        "Gồm rủi ro phần cứng máy chủ, rủi ro bản quyền phần mềm, rủi ro nguồn điện lưới và rủi ro biến động nhân sự vận hành trực tiếp; thực hiện đánh giá rủi ro định kỳ 03 năm một lần",
        "Gồm rủi ro biến động thị trường, rủi ro lãi suất tài chính, rủi ro tranh chấp bản quyền và rủi ro thiên tai vật lý; thực hiện đánh giá rủi ro định kỳ 05 năm một lần",
        "Gồm rủi ro lưu trữ vật lý trung tâm dữ liệu, rủi ro đứt tuyến cáp quang, rủi ro khủng hoảng truyền thông và rủi ro đạo đức AI; thực hiện đánh giá rủi ro định kỳ mỗi quý",
        "Gồm rủi ro về quyền riêng tư, rủi ro an ninh mạng, rủi ro nhận dạng và quản lý truy cập, rủi ro khác (chia sẻ và chất lượng quản lý dữ liệu); đánh giá rủi ro định kỳ hằng năm"
      ],
      answer: 3,
      citation: "Khoản 1 và Điểm g Khoản 2 Điều 15 Nghị định số 165/2025/NĐ-CP; Khoản 1 Điều 25 Luật Dữ liệu số 60/2024/QH15",
      explanation: "Điều 15 NĐ 165/2025/NĐ-CP cụ thể hóa khoản 1 Điều 25 Luật Dữ liệu thành 04 nhóm rủi ro: (a) rủi ro quyền riêng tư; (b) rủi ro an ninh mạng; (c) rủi ro nhận dạng và quản lý truy cập; (d) rủi ro khác (bao gồm rủi ro chia sẻ dữ liệu và rủi ro quản lý dữ liệu do chất lượng dữ liệu không bảo đảm); đồng thời điểm g khoản 2 Điều 15 yêu cầu thực hiện đánh giá rủi ro định kỳ hằng năm.",
      distractorMap: {
        0: "Sai cả danh mục 04 nhóm rủi ro lẫn chu kỳ đánh giá (hằng năm, không phải 03 năm một lần).",
        1: "Sai vì đây là các nhóm rủi ro kinh doanh tài chính, không phải 04 nhóm rủi ro xử lý dữ liệu tại Điều 15 NĐ 165/2025.",
        2: "Sai cả tên 04 nhóm rủi ro lẫn chu kỳ đánh giá định kỳ (hằng năm, không phải mỗi quý)."
      },
      memoryTip: "4 nhóm rủi ro Đ15 NĐ 165: Riêng tư – An ninh mạng – Nhận dạng/Truy cập – Khác (chia sẻ & chất lượng dữ liệu); đánh giá HẰNG NĂM."
    },
    {
      id: "V2B-080",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Theo khoản 2, điểm a khoản 3 Điều 16 và khoản 10 Điều 17 Nghị định số 165/2025/NĐ-CP, quy định chống trùng lặp thủ tục đánh giá tác động đối với dữ liệu cốt lõi/quan trọng đồng thời là dữ liệu cá nhân, cùng thời hạn lưu hồ sơ cung cấp/ủy thác và nhật ký xử lý được quy định như thế nào?",
      options: [
        "Phải lập song song đồng thời cả 02 bộ hồ sơ đánh giá tác động độc lập theo NĐ 165/2025 và theo pháp luật bảo vệ dữ liệu cá nhân; lưu hồ sơ ủy thác ít nhất 01 năm và lưu nhật ký xử lý ít nhất 03 tháng",
        "Áp dụng Điều 12 và khoản 11 Điều 17 NĐ 165/2025, KHÔNG phải lập thêm đánh giá tác động theo pháp luật bảo vệ dữ liệu cá nhân; lưu hồ sơ ủy thác dữ liệu quan trọng ít nhất 03 năm và nhật ký xử lý ít nhất 06 tháng",
        "Chỉ cần lập hồ sơ đánh giá tác động theo pháp luật về bảo vệ dữ liệu cá nhân và được miễn toàn bộ thủ tục thẩm định tại Điều 12 Nghị định 165/2025; lưu trữ hồ sơ ủy thác ít nhất 10 năm và lưu nhật ký xử lý đủ 24 tháng",
        "Gửi hồ sơ đánh giá tác động đồng thời cho cả Bộ Công an lẫn Bộ Tư pháp cùng phối hợp thẩm định trong 30 ngày làm việc; lưu hồ sơ ủy thác ít nhất 05 năm và lưu nhật ký xử lý ít nhất 01 tháng"
      ],
      answer: 1,
      citation: "Khoản 2, Điểm a Khoản 3 Điều 16 và Khoản 10 Điều 17 Nghị định số 165/2025/NĐ-CP",
      explanation: "Khoản 2 Điều 16 NĐ 165/2025/NĐ-CP tháo gỡ trùng lặp thủ tục: khi chuyển/xử lý XBG dữ liệu cốt lõi, dữ liệu quan trọng là dữ liệu cá nhân thì thực hiện theo Đ12 và k11 Đ17 NĐ 165, KHÔNG phải làm lại ĐGTĐ theo pháp luật bảo vệ DLCN. Điểm a khoản 3 Điều 16 yêu cầu lưu hồ sơ cung cấp/ủy thác dữ liệu quan trọng tối thiểu 03 năm; khoản 10 Điều 17 yêu cầu lưu nhật ký xử lý tối thiểu 06 tháng.",
      distractorMap: {
        0: "Sai vì khoản 2 Điều 16 miễn làm trùng ĐGTĐ theo PL bảo vệ DLCN và thời hạn lưu là 03 năm (hồ sơ) và 06 tháng (nhật ký).",
        2: "Sai chiều ưu tiên (thực hiện theo NĐ 165/2025 chứ không miễn NĐ 165/2025) và sai thời hạn lưu trữ.",
        3: "Sai thẩm quyền (không gửi Bộ Tư pháp thẩm định) và sai cả hai mốc lưu trữ 03 năm / 06 tháng."
      },
      memoryTip: "Đ16–17 NĐ 165: Cốt lõi/Quan trọng là DLCN → làm theo NĐ 165, KHÔNG trùng ĐGTĐ DLCN; Hồ sơ ủy thác ≥ 3 năm; Log xử lý ≥ 6 tháng."
    },
    {
      id: "V2B-081",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét quy định về nhân sự bảo vệ dữ liệu và diễn tập khẩn cấp sự cố dữ liệu cốt lõi, dữ liệu quan trọng tại Điều 18 và Điều 19 Nghị định số 165/2025/NĐ-CP:\n(I) Người chịu trách nhiệm bảo vệ dữ liệu cốt lõi, dữ liệu quan trọng không được có tiền án trong lĩnh vực công nghệ thông tin, mạng viễn thông.\n(II) Người chịu trách nhiệm bảo vệ dữ liệu được thỏa thuận miễn trừ trách nhiệm với cơ quan, tổ chức sử dụng mình khi xảy ra thiệt hại theo quy định tại khoản 6 Điều 18.\n(III) Tổ chức xử lý dữ liệu cốt lõi, dữ liệu quan trọng phải tổ chức diễn tập ứng phó khẩn cấp sự cố dữ liệu định kỳ 06 tháng một lần.\n(IV) Người chịu trách nhiệm bảo vệ dữ liệu cốt lõi, dữ liệu quan trọng bắt buộc phải chịu trách nhiệm bồi thường vật chất cá nhân vô hạn và bị cấm mọi thỏa thuận miễn trừ trách nhiệm.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III)",
        "Chỉ (I) và (III)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 0,
      citation: "Điểm b Khoản 4, Khoản 6 Điều 18 và Khoản 8 Điều 19 Nghị định số 165/2025/NĐ-CP",
      explanation: "Điểm b khoản 4 Điều 18 yêu cầu người chịu trách nhiệm bảo vệ dữ liệu không có tiền án trong lĩnh vực CNTT, mạng viễn thông; khoản 6 Điều 18 ghi nhận một cơ chế bảo vệ nghề nghiệp đặc thù là ĐƯỢC thỏa thuận miễn trừ trách nhiệm khi xảy ra thiệt hại (nên nhận định IV sai hoàn toàn); khoản 8 Điều 19 yêu cầu diễn tập khẩn cấp định kỳ 06 tháng/lần.",
      distractorMap: {
        1: "Sai vì bỏ sót nhận định rất đặc thù (II) về quyền thỏa thuận miễn trừ trách nhiệm tại khoản 6 Điều 18.",
        2: "Sai vì chứa nhận định sai (IV) trái ngược hoàn toàn với khoản 6 Điều 18.",
        3: "Sai vì nhận định (IV) tự mâu thuẫn với nhận định (II) và bỏ sót điều kiện không có tiền án tại (I)."
      },
      memoryTip: "Đ18–19 NĐ 165: DPO dữ liệu cốt lõi/quan trọng = không tiền án CNTT/VT + ĐƯỢC thỏa thuận miễn trừ trách nhiệm; Diễn tập sự cố = 06 tháng/lần!"
    },
    {
      id: "V2B-082",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo khoản 2 Điều 22, điểm c khoản 4 Điều 23 và Phụ lục Nghị định số 165/2025/NĐ-CP, các thông số chính xác về chế độ hỗ trợ cán bộ tại Trung tâm Dữ liệu quốc gia, thời hạn xử lý yêu cầu khai thác dữ liệu bằng văn bản và thời hạn còn hiệu lực của giấy tờ định danh cá nhân trong hồ sơ là gì?",
      options: [
        "Hỗ trợ 300.000 đồng/ngày làm việc từ ngân sách chi thường xuyên của bộ chủ quản; xử lý yêu cầu khai thác văn bản trong 05 ngày làm việc; giấy tờ định danh còn hạn ít nhất 03 tháng",
        "Hỗ trợ 1.000.000 đồng/ngày làm việc từ Quỹ Phát triển dữ liệu quốc gia ở trung ương; xử lý yêu cầu khai thác văn bản trong 07 ngày làm việc; giấy tờ định danh còn hạn ít nhất 12 tháng",
        "Hỗ trợ 500.000 đồng/ngày làm việc từ nguồn thu phí khai thác CSDL tổng hợp quốc gia; xử lý yêu cầu văn bản trong 03 ngày làm việc; giấy tờ định danh còn hiệu lực ít nhất 06 tháng",
        "Hỗ trợ 500.000 đồng/tháng từ nguồn thu xử phạt vi phạm hành chính lĩnh vực dữ liệu; xử lý yêu cầu khai thác văn bản trong 24 giờ; giấy tờ định danh chỉ cần còn hiệu lực ngày nộp hồ sơ"
      ],
      answer: 2,
      citation: "Khoản 2 Điều 22, Điểm c Khoản 4 Điều 23 và Phụ lục Nghị định số 165/2025/NĐ-CP",
      explanation: "Khoản 2 Điều 22 NĐ 165/2025 quy định cán bộ, chiến sĩ làm việc tại TTDLQG được hưởng mức hỗ trợ 500.000 đồng/ngày làm việc từ nguồn thu phí khai thác CSDL tổng hợp quốc gia. Điểm c khoản 4 Điều 23 quy định thời hạn xử lý yêu cầu khai thác bằng văn bản là 03 ngày làm việc. Phụ lục các biểu mẫu (01a–07b) yêu cầu giấy tờ định danh cá nhân còn hiệu lực ít nhất 06 tháng.",
      distractorMap: {
        0: "Sai cả ba thông số: mức hỗ trợ (500.000đ/ngày LV), nguồn chi (phí khai thác CSDLTHQG), hạn xử lý (03 ngày LV) và hạn giấy tờ (≥06 tháng).",
        1: "Sai cả mức tiền (500.000đ), nguồn chi (không lấy từ Quỹ PTDLQG), hạn xử lý (03 ngày LV) và hạn giấy tờ (06 tháng).",
        3: "Sai đơn vị tính (ngày làm việc, không phải tháng), sai nguồn thu, sai thời hạn xử lý và sai điều kiện giấy tờ định danh."
      },
      memoryTip: "Bộ số tiểu tiết NĐ 165: 500k/ngày LV (phí khai thác CSDLTHQG) – 03 ngày LV (xử lý yêu cầu văn bản) – ≥06 tháng (hạn giấy tờ định danh)."
    },
    {
      id: "V2B-083",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: ["DOC14"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một doanh nghiệp logistics chuyển tập dữ liệu vận chuyển, thanh toán và hậu cần thuộc Danh mục dữ liệu quan trọng ra máy chủ đối tác nước ngoài để kịp giao hàng theo hợp đồng mà không thông báo trước 15 ngày; nhưng đến ngày thứ 30 sau khi chuyển, doanh nghiệp vẫn không gửi hồ sơ đánh giá tác động cho Bộ Công an vì cho rằng thuộc diện miễn trừ hoàn toàn. Đánh giá pháp lý theo Điều 12 Nghị định 165/2025/NĐ-CP và Điều 19 Nghị định 363/2026/NĐ-CP nào sau đây là ĐÚNG?",
      options: [
        "Doanh nghiệp không vi phạm quy định nào vì chuyển dữ liệu thực hiện hợp đồng vận chuyển, hậu cần, thanh toán được miễn vĩnh viễn mọi nghĩa vụ báo cáo và lập hồ sơ đánh giá tác động gửi Bộ Công an",
        "Doanh nghiệp đã vi phạm ngay từ thời điểm chuyển dữ liệu vì Nghị định 165/2025 không quy định bất kỳ ngoại lệ miễn thông báo trước nào cho hợp đồng vận chuyển, hậu cần và thanh toán xuyên biên giới",
        "Doanh nghiệp chỉ bị nhắc nhở hành chính và được cơ quan chức năng gia hạn thêm 60 ngày làm việc để tự lưu giữ hồ sơ đánh giá tác động tại trụ sở công ty mà không cần gửi hồ sơ lên Bộ Công an",
        "Doanh nghiệp đúng khi không thông báo trước 15 ngày (ngoại lệ điểm c khoản 11 Điều 12 NĐ 165), nhưng vi phạm nghĩa vụ gửi hồ sơ đánh giá tác động sau 15 ngày (khoản 12 Điều 12) và bị xử phạt theo Điều 19 NĐ 363/2026"
      ],
      answer: 3,
      citation: "Điểm c Khoản 11, Khoản 12 Điều 12 Nghị định số 165/2025/NĐ-CP; Điều 19 Nghị định số 363/2026/NĐ-CP",
      explanation: "Hợp đồng vận chuyển, hậu cần, thanh toán thuộc ngoại lệ điểm c khoản 11 Điều 12 NĐ 165/2025 nên doanh nghiệp KHÔNG vi phạm việc chưa thông báo trước 15 ngày. Tuy nhiên, khoản 12 Điều 12 buộc phải gửi hồ sơ đánh giá tác động trong thời hạn sau 15 ngày kể từ ngày thực hiện. Quá 30 ngày không nộp là vi phạm nghĩa vụ hồ sơ XBG và bị xử phạt theo Điều 19 NĐ 363/2026/NĐ-CP.",
      distractorMap: {
        0: "Sai vì khoản 11 chỉ miễn chấp thuận/thông báo trước, còn khoản 12 vẫn bắt buộc nộp hồ sơ đánh giá tác động sau 15 ngày.",
        1: "Sai vì điểm c khoản 11 Điều 12 ghi nhận rõ ngoại lệ đối với hợp đồng vận chuyển, hậu cần, thanh toán, ngân hàng, khách sạn, thị thực.",
        2: "Sai vì pháp luật không có quy định gia hạn 60 ngày và việc không nộp hồ sơ ĐGTĐ bị xử phạt theo Điều 19 NĐ 363/2026/NĐ-CP."
      },
      memoryTip: "Hợp đồng logistics/thanh toán XBG: KHÔNG cần báo trước 15 ngày, nhưng QUÁ 15 ngày sau khi chuyển mà không nộp ĐGTĐ → ăn phạt Đ19 NĐ 363!"
    },
    {
      id: "V2B-084",
      round: 2,
      tier: "danh-do",
      docId: "DOC13",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo các Điều 6, Điều 11 và khoản 5 Điều 14 Nghị định số 165/2025/NĐ-CP, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Nghị định phân biệt rạch ròi giữa hành vi truy cập dữ liệu và hành vi truy xuất dữ liệu tại Điều 6 nhằm kiểm soát phạm vi quyền khai thác",
        "Dự án công nghệ thông tin xây dựng cơ sở dữ liệu quốc gia hoặc cơ sở dữ liệu chuyên ngành do UBND cấp tỉnh quyết định đầu tư không cần lấy ý kiến của Bộ Công an (Trung tâm Dữ liệu quốc gia)",
        "Bộ trưởng Bộ Công an quyết định hoặc phân cấp quyết định giải mã dữ liệu không cần sự đồng ý của chủ sở hữu trong trường hợp đặc biệt, trừ dữ liệu quân sự, quốc phòng thuộc Bộ trưởng Bộ Quốc phòng",
        "Dự án công nghệ thông tin liên quan đến xây dựng, phát triển cơ sở dữ liệu quốc gia, cơ sở dữ liệu chuyên ngành phải lấy ý kiến của Bộ Công an (Trung tâm Dữ liệu quốc gia)"
      ],
      answer: 1,
      citation: "Điều 6, Điều 11 và Khoản 5 Điều 14 Nghị định số 165/2025/NĐ-CP",
      explanation: "Khoản 5 Điều 14 Nghị định 165/2025/NĐ-CP quy định bắt buộc dự án CNTT về CSDL quốc gia, CSDL chuyên ngành phải lấy ý kiến của Bộ Công an (Trung tâm Dữ liệu quốc gia) nhằm bảo đảm tuân thủ kiến trúc, tiêu chuẩn đồng bộ và kết nối — kể cả dự án do cấp tỉnh quyết định đầu tư.",
      distractorMap: {
        0: "Sai vì Điều 6 NĐ 165/2025 quy định cụ thể sự phân tách giữa truy cập dữ liệu và truy xuất dữ liệu.",
        2: "Sai vì phân định thẩm quyền giải mã không cần đồng ý giữa Bộ trưởng Bộ CA và Bộ trưởng Bộ QP đúng theo Điều 11.",
        3: "Sai vì yêu cầu lấy ý kiến Bộ Công an (TTDLQG) đối với dự án CSDLQG/CSDL chuyên ngành đúng theo khoản 5 Điều 14."
      },
      memoryTip: "Khoản 5 Điều 14 NĐ 165: Dự án CNTT về CSDLQG / CSDL chuyên ngành → BẮT BUỘC lấy ý kiến Bộ Công an (TTDLQG)!"
    },
    {
      id: "V2B-085",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo các Điều 1, 2 và 3 Nghị định số 363/2026/NĐ-CP về xử phạt vi phạm hành chính trong lĩnh vực dữ liệu, khẳng định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Cán bộ, công chức, viên chức vi phạm dữ liệu trong thi hành công vụ và cơ quan nhà nước vi phạm khi quản lý nhà nước vẫn bị phạt tiền như doanh nghiệp theo Nghị định 363/2026",
        "Nghị định 363/2026/NĐ-CP không điều chỉnh các hành vi vi phạm hành chính thuộc phạm vi điều chỉnh của pháp luật về an ninh mạng và pháp luật về bảo vệ dữ liệu cá nhân hiện hành",
        "Hộ kinh doanh, hộ gia đình và cộng đồng dân cư thực hiện hành vi vi phạm hành chính trong lĩnh vực dữ liệu bị áp dụng mức phạt tiền bằng mức phạt tiền đối với cá nhân",
        "Thời hiệu xử phạt vi phạm hành chính đối với các hành vi vi phạm hành chính trong lĩnh vực dữ liệu là 01 năm theo quy định chung tại khoản 1 Điều 3 Nghị định 363/2026"
      ],
      answer: 0,
      citation: "Khoản 2 Điều 1, Khoản 3 và Khoản 5 Điều 2, Khoản 1 Điều 3 Nghị định số 363/2026/NĐ-CP",
      explanation: "Khoản 5 Điều 2 NĐ 363/2026/NĐ-CP quy định rõ CBCCVC, QĐND, CAND, người làm công tác cơ yếu vi phạm thuộc công vụ và cơ quan nhà nước vi phạm thuộc nhiệm vụ quản lý nhà nước KHÔNG bị xử phạt vi phạm hành chính theo Nghị định này mà bị xử lý theo pháp luật về cán bộ, công chức, viên chức và pháp luật có liên quan.",
      distractorMap: {
        1: "Sai vì khoản 2 Điều 1 loại trừ đúng lĩnh vực an ninh mạng và bảo vệ dữ liệu cá nhân khỏi phạm vi điều chỉnh của NĐ 363/2026.",
        2: "Sai vì khoản 3 Điều 2 quy định hộ kinh doanh, hộ gia đình, cộng đồng dân cư áp dụng mức phạt của cá nhân (không gấp đôi như tổ chức).",
        3: "Sai vì khoản 1 Điều 3 quy định chính xác thời hiệu xử phạt VPHC trong lĩnh vực dữ liệu là 01 năm."
      },
      memoryTip: "Đ1–3 NĐ 363: Loại trừ ANM & DLCN; CBCCVC/CQNN vi phạm công vụ KHÔNG phạt VPHC; Hộ KD/Hộ GĐ = mức cá nhân; Thời hiệu = 01 năm."
    },
    {
      id: "V2B-086",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 4 và Điều 5 Nghị định số 363/2026/NĐ-CP về hệ thống chế tài và thủ tục thi hành quyết định xử phạt trên môi trường điện tử, quy định nào sau đây là CHÍNH XÁC?",
      options: [
        "Gồm 03 hình thức phạt chính, 04 hình thức phạt bổ sung (không áp dụng trục xuất người nước ngoài) và 10 biện pháp khắc phục hậu quả; đồng thời nghiêm cấm việc thi hành quyết định xử phạt qua môi trường điện tử để bảo đảm giá trị pháp lý bản giấy",
        "Khi đình chỉ hoạt động đối với cơ quan vận hành CSDL phục vụ quản lý nhà nước, dịch vụ công thiết yếu thì bắt buộc ngắt toàn bộ hệ thống ngay lập tức kể cả các dịch vụ thiết yếu không liên quan đến hành vi vi phạm hành chính",
        "Khi thực hiện biện pháp xóa, tiêu hủy phần mềm hoặc dữ liệu vi phạm, tổ chức bị xử phạt chỉ cần chụp ảnh màn hình giao diện sau khi xóa mà không cần lập biên bản ghi nhận mã định danh hay mã băm kỹ thuật trước khi tiến hành xóa",
        "Gồm 02 hình thức phạt chính, 06 phạt bổ sung (có trục xuất) và 18 biện pháp khắc phục; đình chỉ CSDL thiết yếu vẫn duy trì phần không vi phạm; trước khi xóa dữ liệu phải lập biên bản ghi mã định danh, mã băm và cho phép thi hành điện tử"
      ],
      answer: 3,
      citation: "Điều 4 và Khoản 4, Khoản 7 Điều 5 Nghị định số 363/2026/NĐ-CP",
      explanation: "Điều 4 NĐ 363/2026 quy định 02 hình thức phạt chính, 06 hình thức phạt bổ sung (điểm a–e khoản 2, gồm cả trục xuất), 18 biện pháp khắc phục hậu quả (điểm a–s khoản 3); khoản 4 Điều 4 yêu cầu khi đình chỉ CSDL phục vụ QLNN/DVC thiết yếu vẫn phải duy trì hoạt động thiết yếu không liên quan hành vi vi phạm. Khoản 4 và khoản 7 Điều 5 quy định trước khi xóa/tiêu hủy PM, dữ liệu vi phạm phải lập biên bản ghi nhận mã định danh, mã băm và quy định thi hành xử phạt trên môi trường điện tử.",
      distractorMap: {
        0: "Sai số lượng hình thức xử phạt (2 chính – 6 bổ sung có trục xuất – 18 khắc phục) và sai quy định về xử phạt môi trường điện tử.",
        1: "Sai vì khoản 4 Điều 4 bắt buộc vẫn duy trì các hoạt động thiết yếu không liên quan hành vi vi phạm khi đình chỉ.",
        2: "Sai vì khoản 4 Điều 5 bắt buộc lập biên bản ghi nhận mã định danh, mã băm trước khi xóa, tiêu hủy dữ liệu/PM vi phạm để bảo đảm chứng cứ điện tử."
      },
      memoryTip: "Đ4–5 NĐ 363: 2 chính – 6 bổ sung (có Trục xuất) – 18 khắc phục hậu quả; trước khi xóa dữ liệu vi phạm PHẢI ghi nhận mã định danh, MÃ BĂM (hash)!"
    },
    {
      id: "V2B-087",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét nguyên tắc xác định mức phạt tiền đối với cá nhân và tổ chức tại Điều 6 Nghị định số 363/2026/NĐ-CP:\n(I) Mức phạt tiền tối đa trong lĩnh vực dữ liệu là 100 triệu đồng đối với cá nhân và 200 triệu đồng đối với tổ chức.\n(II) Mức phạt tiền quy định tại Chương II là mức áp dụng đối với cá nhân; cùng một hành vi thì mức phạt tiền đối với tổ chức bằng 02 lần mức phạt đối với cá nhân, trừ các ngoại lệ đã ghi sẵn mức tổ chức.\n(III) Khoản 2 Điều 6 liệt kê chính xác 05 trường hợp tại Chương II đã quy định sẵn mức phạt của tổ chức (không nhân đôi thêm nữa), gồm: điểm b khoản 1 Điều 8, Điều 9, Điều 10, khoản 2 Điều 13 và khoản 4 Điều 16.\n(IV) Mọi điều khoản tại Chương II Nghị định 363/2026/NĐ-CP đều phải nhân đôi mức phạt khi xử phạt tổ chức mà không có bất kỳ điều khoản ngoại lệ nào.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (II) và (III)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 1,
      citation: "Khoản 1 và Khoản 2 Điều 6 Nghị định số 363/2026/NĐ-CP",
      explanation: "Điều 6 NĐ 363/2026/NĐ-CP quy định trần phạt tiền 100 triệu (cá nhân) / 200 triệu (tổ chức), mặc định khung Chương II là mức cá nhân và tổ chức phạt gấp 02 lần — NGOẠI TRỪ 05 trường hợp đã ghi trực tiếp mức phạt tổ chức tại khoản 2 Điều 6: điểm b khoản 1 Điều 8, Điều 9, Điều 10, khoản 2 Điều 13 và khoản 4 Điều 16! Do đó (I), (II), (III) đúng và (IV) sai.",
      distractorMap: {
        0: "Sai vì bỏ sót ngoại lệ cực kỳ dễ mất điểm tại nhận định (III) về 05 quy định đã viết sẵn mức tổ chức.",
        2: "Sai vì chứa nhận định sai (IV) mâu thuẫn trực tiếp với 05 ngoại lệ ở nhận định (III).",
        3: "Sai vì thiếu nhận định đúng (I) về trần 100tr/200tr và chứa nhận định sai (IV)."
      },
      memoryTip: "Bẫy 5 ngoại lệ KHÔNG NHÂN ĐÔI (Đ6 k2 NĐ 363): k1b Đ8 – Đ9 – Đ10 – k2 Đ13 – k4 Đ16 (đã ghi sẵn mức phạt TỔ CHỨC!)."
    },
    {
      id: "V2B-088",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Khi rà soát hành vi vi phạm theo Chương II Nghị định số 363/2026/NĐ-CP, Thanh tra phát hiện 03 vụ việc độc lập: (1) Đơn vị chậm công khai dữ liệu mở theo danh mục; (2) Cá nhân nước ngoài chuyển trái phép dữ liệu cốt lõi xuyên biên giới thuộc khoản 4 Điều 19; (3) Cá nhân làm sai lệch chỉ số xếp hạng CSDL hoặc không chấp hành kiểm toán dữ liệu đột xuất. Chế tài tương ứng chính xác cho cả 03 vụ việc là gì?",
      options: [
        "(1) Phạt tiền 40–60 triệu đồng kèm đình chỉ hoạt động; (2) Phạt cảnh cáo và buộc xin lỗi công khai trên báo chí; (3) Phạt tiền 10–20 triệu đồng theo khung cá nhân",
        "(1) Phạt tiền 20–40 triệu đồng không áp dụng cảnh cáo; (2) Phạt tiền 40–60 triệu đồng nhưng không có hình thức trục xuất; (3) Phạt cảnh cáo kèm nhắc nhở bằng văn bản",
        "(1) Phạt cảnh cáo (k1 Đ17); (2) Phạt tiền 80–100 triệu đồng kèm trục xuất người nước ngoài (k4, điểm c k5 Đ19); (3) Phạt tiền khung 60–100 triệu đồng (Đ20)",
        "(1) Đình chỉ hoạt động 12–18 tháng ngay từ lần đầu; (2) Phạt tiền 200 triệu đồng áp dụng cho cá nhân nước ngoài; (3) Tước giấy phép vĩnh viễn và miễn phạt tiền"
      ],
      answer: 2,
      citation: "Khoản 1 Điều 17, Khoản 4 và Điểm c Khoản 5 Điều 19, Điều 20 Nghị định số 363/2026/NĐ-CP",
      explanation: "Chương II NĐ 363/2026 thiết kế bậc thang chế tài rất rõ: khoản 1 Điều 17 phạt CẢNH CÁO (không phạt tiền) đối với hành vi chậm/không công khai dữ liệu mở (tương tự k1 Đ12); khoản 4 và điểm c khoản 5 Điều 19 phạt 80–100 triệu (mức cá nhân) và bổ sung TRỤC XUẤT người nước ngoài; Điều 20 về kiểm toán và xếp hạng CSDL có khung cao nhất 60–100 triệu cho hành vi không chấp hành kiểm toán đột xuất, làm sai lệch chỉ số xếp hạng.",
      distractorMap: {
        0: "Sai hoàn toàn mức phạt của cả 03 hành vi: đảo ngược vụ nhẹ nhất thành phạt tiền nặng và vụ nặng nhất (XBG) thành cảnh cáo.",
        1: "Sai vì khoản 1 Điều 17 chỉ phạt cảnh cáo, Điều 19 k4 phạt 80–100tr kèm trục xuất, và Điều 20 không chỉ cảnh cáo.",
        3: "Sai vì trần phạt tiền cá nhân tối đa là 100 triệu đồng (không thể phạt cá nhân 200 triệu) và chậm công khai dữ liệu mở chỉ phạt cảnh cáo."
      },
      memoryTip: "Khung chế tài NĐ 363: Cảnh cáo = k1 Đ12 & k1 Đ17; XBG nặng Đ19 k4 = 80–100tr + Trục xuất; Kiểm toán/Xếp hạng Đ20 = 20–40 / 40–60 / 60–100tr."
    },
    {
      id: "V2B-089",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: ["DOC12"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các hành vi vi phạm đối với Sàn dữ liệu và Quỹ Phát triển dữ liệu quốc gia tại Điều 23 và Điều 25 Nghị định số 363/2026/NĐ-CP:\n(I) Sàn dữ liệu không bảo đảm an toàn hệ thống thông tin từ cấp độ 3 trở lên hoặc không tạm ngừng giao dịch trong 24 giờ khi có căn cứ vi phạm bị phạt khung 40–60 triệu đồng (mức cá nhân).\n(II) Sàn dữ liệu không xóa dữ liệu thử nghiệm trong 24 giờ sau khi hết hạn hoặc không lưu nhật ký truy vết giao dịch tối thiểu 10 năm bị phạt khung 60–80 triệu đồng (mức cá nhân).\n(III) Cho phép tải, trích xuất dữ liệu gốc ra khỏi môi trường thử nghiệm của Sàn dữ liệu bị phạt khung cao nhất 80–100 triệu đồng (mức cá nhân) và có thể bị đình chỉ hoạt động sàn từ 12 đến 18 tháng; sử dụng sai mục đích vốn Quỹ PTDLQG bị phạt 40–60 triệu đồng, đình chỉ 3–6 tháng và buộc hoàn trả Quỹ.\n(IV) Sàn dữ liệu chỉ cần lưu nhật ký truy vết giao dịch tối thiểu 06 tháng và bảo đảm an toàn thông tin từ cấp độ 2 trở lên là đủ điều kiện không bị xử phạt theo Điều 23.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III)",
        "Chỉ (I) và (III)",
        "Chỉ (I), (II) và (IV)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 0,
      citation: "Điều 23 và Điều 25 Nghị định số 363/2026/NĐ-CP",
      explanation: "Điều 23 NĐ 363/2026 quy định bậc thang chuẩn cho Sàn dữ liệu: k1b (không duy trì 24/7: 20–40tr); k2h & k2o (không bảo đảm ATTT cấp độ ≥3 / không tạm ngừng giao dịch trong 24h: 40–60tr); k3k & k3m (không xóa DL thử nghiệm trong 24h / không lưu log truy vết ≥10 năm: 60–80tr); k4e (cho tải/trích xuất DL gốc khỏi sandbox: 80–100tr); k6b (đình chỉ sàn 12–18 tháng). Điều 25 phạt 40–60tr, đình chỉ 3–6 tháng và buộc hoàn trả Quỹ PTDLQG. Nhận định (IV) sai cả hai thông số (10 năm và cấp độ 3).",
      distractorMap: {
        1: "Sai vì bỏ sót nhận định đúng (II) về mốc xóa dữ liệu thử nghiệm 24 giờ và lưu nhật ký truy vết giao dịch tối thiểu 10 năm.",
        2: "Sai vì nhận định (IV) mâu thuẫn trực tiếp với nhận định (I) (cấp độ 3) và nhận định (II) (10 năm).",
        3: "Sai vì bỏ sót nhận định đúng (I) và chứa nhận định sai (IV)."
      },
      memoryTip: "Thông số vàng Sàn dữ liệu Đ23 NĐ 363: 24/7 | Cấp độ ≥ 3 | Tạm ngừng 24h | Xóa sandbox 24h | Log truy vết ≥ 10 NĂM | Đình chỉ 12–18 tháng!"
    },
    {
      id: "V2B-090",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét phân định thẩm quyền phạt tiền tối đa (cá nhân / tổ chức) của các chức danh tại Chương III Nghị định số 363/2026/NĐ-CP:\n(I) Chủ tịch UBND cấp xã (khoản 1 Điều 27) và Trưởng Công an cấp xã (khoản 2 Điều 28) có quyền phạt tiền đến 50 triệu đồng đối với cá nhân và 100 triệu đồng đối với tổ chức.\n(II) Trưởng phòng nghiệp vụ Trung tâm Dữ liệu quốc gia, Trưởng phòng PC06, PA05 Công an tỉnh, Chánh Thanh tra Cơ yếu/Công an tỉnh và Trưởng đoàn kiểm tra do Bộ trưởng/Trưởng Ban Cơ yếu thành lập có quyền phạt đến 80 triệu đồng (cá nhân) / 160 triệu đồng (tổ chức).\n(III) Chủ tịch UBND cấp tỉnh, Giám đốc Công an cấp tỉnh, Giám đốc Trung tâm Dữ liệu quốc gia, Cục trưởng C06, A05, Cục Quản lý xuất nhập cảnh và Chánh Thanh tra Bộ Quốc phòng/Bộ Công an có quyền phạt đến mức trần 100 triệu đồng (cá nhân) / 200 triệu đồng (tổ chức).\n(IV) Chủ tịch UBND cấp xã và Trưởng Công an cấp xã chỉ được phạt cảnh cáo hoặc phạt tiền tối đa 05 triệu đồng, không có quyền tịch thu tang vật hay áp dụng biện pháp khắc phục hậu quả.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (III)",
        "Chỉ (I), (II) và (IV)",
        "Chỉ (II), (III) và (IV)",
        "Chỉ (I), (II) và (III)"
      ],
      answer: 3,
      citation: "Điều 27, Điều 28, Điều 29 và Điều 30 Nghị định số 363/2026/NĐ-CP",
      explanation: "Trong mô hình chính quyền 2 cấp năm 2026, Nghị định 363/2026/NĐ-CP nâng mạnh thẩm quyền cấp xã (CT UBND cấp xã & Trưởng CA cấp xã phạt tới 50tr/100tr, được tước giấy phép/đình chỉ, tịch thu, khắc phục hậu quả); cấp Phòng TTDLQG/PC06/PA05/Chánh TT CA tỉnh/Trưởng đoàn kiểm tra Bộ phạt tới 80tr/160tr; cấp tỉnh/Cục/GĐ TTDLQG/Chánh TT Bộ phạt tối đa 100tr/200tr. Do đó (I), (II), (III) đúng và (IV) sai hoàn toàn.",
      distractorMap: {
        0: "Sai vì bỏ sót nấc thẩm quyền 80tr/160tr rất quan trọng ở nhận định (II).",
        1: "Sai vì nhận định (IV) mâu thuẫn trực tiếp với nhận định (I) về thẩm quyền 50tr/100tr của cấp xã.",
        2: "Sai vì thiếu nhận định đúng (I) và chứa nhận định sai (IV) áp nhầm thẩm quyền cũ trước cải cách chính quyền 2 cấp."
      },
      memoryTip: "4 nấc trần phạt tiền NĐ 363 (cá nhân/tổ chức): Chiến sĩ/TTV = 10/20tr → Cấp xã (CT xã/Trưởng CA xã) = 50/100tr → Phòng/Đoàn KT Bộ = 80/160tr → Tỉnh/Cục/GĐ TTDLQG = 100/200tr."
    },
    {
      id: "V2B-091",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Đối với vụ việc một cá nhân nước ngoài thực hiện hành vi vi phạm hành chính nghiêm trọng trong lĩnh vực dữ liệu tại tỉnh X thuộc trường hợp xem xét áp dụng hình thức xử phạt bổ sung trục xuất theo Điều 27 và Điều 28 Nghị định số 363/2026/NĐ-CP, nhóm 03 chức danh nào sau đây có thẩm quyền quyết định hình thức xử phạt bổ sung này?",
      options: [
        "Chủ tịch Ủy ban nhân dân cấp tỉnh, Giám đốc Trung tâm Dữ liệu quốc gia và Cục trưởng Cục An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao (A05)",
        "Trưởng phòng Quản lý xuất nhập cảnh Công an cấp tỉnh, Giám đốc Công an cấp tỉnh và Cục trưởng Cục Quản lý xuất nhập cảnh",
        "Giám đốc Công an cấp tỉnh, Giám đốc Trung tâm Dữ liệu quốc gia và Chánh Thanh tra Bộ Công an",
        "Trưởng Công an cấp xã, Chủ tịch Ủy ban nhân dân cấp tỉnh và Cục trưởng Cục Cảnh sát quản lý hành chính về trật tự xã hội (C06)"
      ],
      answer: 1,
      citation: "Khoản 4, Điểm đ Khoản 5 và Khoản 7 Điều 28 Nghị định số 363/2026/NĐ-CP",
      explanation: "Dù Chủ tịch UBND cấp tỉnh, Giám đốc TTDLQG, Cục trưởng A05, Cục trưởng C06 đều có quyền phạt tiền đến kịch trần 100tr/200tr, nhưng riêng hình thức xử phạt bổ sung TRỤC XUẤT chỉ được Điều 28 NĐ 363/2026 trao cho đúng 03 chức danh: Trưởng phòng Quản lý xuất nhập cảnh Công an cấp tỉnh (k4), Giám đốc Công an cấp tỉnh (k5đ) và Cục trưởng Cục Quản lý xuất nhập cảnh (k7).",
      distractorMap: {
        0: "Sai vì cả Chủ tịch UBND tỉnh, Giám đốc TTDLQG lẫn Cục trưởng A05 đều KHÔNG có thẩm quyền áp dụng hình thức trục xuất.",
        2: "Sai vì Giám đốc TTDLQG và Chánh Thanh tra Bộ Công an không có thẩm quyền trục xuất theo Điều 28 và Điều 29.",
        3: "Sai vì Trưởng CA xã, Chủ tịch UBND tỉnh và Cục trưởng C06 đều không có thẩm quyền trục xuất."
      },
      memoryTip: "Bẫy TRỤC XUẤT (Đ28 NĐ 363): Chỉ 3 người = Giám đốc CA tỉnh + Cục trưởng QLXNC + Trưởng phòng QLXNC CA tỉnh! (GĐ TTDLQG, A05, CT tỉnh KHÔNG có!)."
    },
    {
      id: "V2B-092",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo khoản 1 Điều 28, khoản 1 Điều 29 và khoản 3 Điều 30 Nghị định số 363/2026/NĐ-CP về thẩm quyền của chiến sĩ Công an nhân dân, thanh tra viên và Trưởng đoàn kiểm tra, phát biểu nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Chiến sĩ Công an nhân dân đang thi hành công vụ có thẩm quyền phạt tiền tối đa đến 10 triệu đồng đối với cá nhân vi phạm và 20 triệu đồng đối với tổ chức vi phạm",
        "Thanh tra viên Bộ Quốc phòng, Bộ Công an, Cơ yếu có quyền tịch thu tang vật, phương tiện vi phạm hành chính có giá trị không vượt quá 02 lần mức tiền phạt được quyền xử phạt",
        "Trưởng đoàn kiểm tra do Bộ trưởng lập vẫn có quyền xử phạt hành vi mới phát hiện ngoài phạm vi kiểm tra trong 06 tháng sau khi kết thúc thời hạn kiểm tra",
        "Trưởng đoàn kiểm tra chỉ có thẩm quyền xử phạt trong thời hạn kiểm tra theo quyết định và chỉ đối với các hành vi vi phạm hành chính phát hiện trong quá trình kiểm tra"
      ],
      answer: 2,
      citation: "Khoản 1 Điều 28, Khoản 1 Điều 29 và Khoản 3 Điều 30 Nghị định số 363/2026/NĐ-CP",
      explanation: "Khoản 3 Điều 30 NĐ 363/2026/NĐ-CP giới hạn chặt chẽ: Trưởng đoàn kiểm tra CHỈ được thực hiện thẩm quyền xử phạt trong thời hạn kiểm tra và CHỈ đối với hành vi vi phạm phát hiện trong quá trình kiểm tra — hoàn toàn không có quyền xử phạt sau khi hết thời hạn kiểm tra hay xử phạt hành vi ngoài phạm vi kiểm tra.",
      distractorMap: {
        0: "Sai vì đây là mức thẩm quyền chính xác của chiến sĩ CAND tại khoản 1 Điều 28 NĐ 363/2026.",
        1: "Sai vì giới hạn tịch thu không quá 02 lần mức tiền phạt được quyền phạt đúng với khoản 1 Điều 29.",
        3: "Sai vì đây là nội dung đúng nguyên văn tại khoản 3 Điều 30 về phạm vi thời gian và đối tượng xử phạt của Trưởng đoàn kiểm tra."
      },
      memoryTip: "Đ30 k3 NĐ 363: Trưởng đoàn kiểm tra = CHỈ phạt TRONG thời hạn kiểm tra & hành vi PHÁT HIỆN TRONG kiểm tra!"
    },
    {
      id: "V2B-093",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Theo Điều 34 và Điều 35 Nghị định số 363/2026/NĐ-CP (ban hành ngày 19/9/2026), ngày có hiệu lực thi hành và nguyên tắc chuyển tiếp giữa hành vi đã kết thúc trước ngày hiệu lực với hành vi bắt đầu trước nhưng đang tiếp diễn tại ngày hiệu lực được quy định như thế nào?",
      options: [
        "Hiệu lực từ 11/11/2026; hành vi kết thúc trước 11/11/2026 áp dụng Nghị định cũ, còn hành vi bắt đầu trước nhưng đang thực hiện tại mốc 11/11/2026 áp dụng Nghị định 363/2026/NĐ-CP",
        "Hiệu lực ngay từ ngày ký ban hành 19/9/2026; cả hành vi đã kết thúc trước 19/9/2026 lẫn hành vi đang thực hiện đều bị áp dụng hồi tố theo mức phạt mới cao hơn của Nghị định 363/2026/NĐ-CP",
        "Hiệu lực từ ngày 01/01/2027; mọi hành vi vi phạm phát sinh trước ngày 01/01/2027 (kể cả hành vi vẫn đang tiếp diễn sang năm 2027) đều tiếp tục xử phạt theo Nghị định cũ đến khi chấm dứt",
        "Hiệu lực từ ngày 11/11/2026; toàn bộ các hành vi vi phạm đang thực hiện kéo dài qua mốc 11/11/2026 đều được miễn xử phạt hành chính để tạo điều kiện cho tổ chức, cá nhân khắc phục tự nguyện"
      ],
      answer: 0,
      citation: "Điều 34 và Điều 35 Nghị định số 363/2026/NĐ-CP",
      explanation: "Điều 34 NĐ 363/2026/NĐ-CP ấn định ngày hiệu lực là 11/11/2026 (sau hơn 45 ngày kể từ ngày ký 19/9/2026). Điều 35 phân tách chuyển tiếp: hành vi vi phạm đã kết thúc trước 11/11/2026 áp dụng quy định pháp luật tại thời điểm thực hiện hành vi; còn hành vi bắt đầu trước nhưng ĐANG thực hiện tại thời điểm 11/11/2026 thì áp dụng NĐ 363/2026/NĐ-CP.",
      distractorMap: {
        1: "Sai ngày hiệu lực (11/11/2026, không phải 19/9/2026) và sai nguyên tắc không hồi tố bất lợi cho hành vi đã kết thúc trước ngày hiệu lực.",
        2: "Sai cả ngày hiệu lực (11/11/2026) lẫn nguyên tắc áp dụng Nghị định 363/2026 đối với hành vi đang thực hiện.",
        3: "Sai vì không có cơ chế miễn xử phạt hành chính đối với hành vi vi phạm đang tiếp diễn qua ngày 11/11/2026."
      },
      memoryTip: "Mốc NĐ 363: Ký 19/9/2026 → Hiệu lực 11/11/2026; Kết thúc trước 11/11 = luật cũ; ĐANG thực hiện tại 11/11 = áp NĐ 363!"
    },
    {
      id: "V2B-094",
      round: 2,
      tier: "danh-do",
      docId: "DOC14",
      relatedDocIds: ["DOC12"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Trong một đợt kiểm tra tại xã Y, lực lượng chức năng phát hiện đồng thời 02 sai phạm: (A) Một công chức địa chính xã cố tình làm sai lệch dữ liệu khi nhập liệu thi hành công vụ; (B) Một hộ kinh doanh cá thể thực hiện hành vi vi phạm lĩnh vực dữ liệu có khung phạt 30–50 triệu đồng (mức cá nhân). Căn cứ Nghị định số 363/2026/NĐ-CP, phương án xử lý nào sau đây là ĐÚNG?",
      options: [
        "Chủ tịch Ủy ban nhân dân cấp xã trực tiếp phạt tiền cả công chức (A) và hộ kinh doanh (B), trong đó hộ kinh doanh (B) bị nhân đôi lên mức phạt tổ chức thành 60–100 triệu đồng",
        "Không xử phạt hành chính công chức (A) do vi phạm công vụ; hộ kinh doanh (B) bị áp mức phạt tổ chức 60–100 triệu đồng nên vượt thẩm quyền cấp xã, phải chuyển hồ sơ lên Chủ tịch UBND tỉnh",
        "Phạt hành chính công chức (A) theo mức cá nhân và xử lý kỷ luật công chức song song; hộ kinh doanh (B) được miễn hoàn toàn xử phạt vi phạm hành chính vì không có tư cách pháp nhân độc lập",
        "Công chức (A) vi phạm công vụ nên không phạt theo NĐ 363/2026 mà xử lý theo pháp luật công chức; hộ kinh doanh (B) chịu mức phạt cá nhân (30–50 triệu), thuộc thẩm quyền Chủ tịch UBND cấp xã hoặc Trưởng Công an cấp xã"
      ],
      answer: 3,
      citation: "Khoản 3, Khoản 5 Điều 2; Khoản 1 Điều 27 và Khoản 2 Điều 28 Nghị định số 363/2026/NĐ-CP",
      explanation: "Theo khoản 5 Điều 2 NĐ 363/2026, công chức vi phạm thuộc công vụ không bị xử phạt VPHC mà xử lý theo Luật Cán bộ, công chức và pháp luật liên quan. Theo khoản 3 Điều 2, hộ kinh doanh bị phạt theo mức cá nhân (30–50 triệu, không nhân đôi). Theo khoản 1 Điều 27 và khoản 2 Điều 28, Chủ tịch UBND cấp xã và Trưởng Công an cấp xã đều có thẩm quyền phạt cá nhân đến 50 triệu đồng nên đủ thẩm quyền xử phạt hộ kinh doanh (B).",
      distractorMap: {
        0: "Sai ở cả hai chủ thể: công chức vi phạm công vụ không bị phạt VPHC theo NĐ 363 và hộ kinh doanh áp dụng mức phạt cá nhân chứ không nhân đôi.",
        1: "Sai vì hộ kinh doanh áp dụng mức phạt cá nhân (30–50 triệu), không nhân đôi nên không vượt thẩm quyền cấp xã.",
        2: "Sai vì công chức vi phạm công vụ không phạt VPHC theo k5 Đ2 và hộ kinh doanh vẫn là đối tượng bị xử phạt theo k3 Đ2."
      },
      memoryTip: "Tình huống kép NĐ 363: Công chức công vụ → kỷ luật (không phạt VPHC); Hộ kinh doanh → mức cá nhân (không x2) → cấp xã phạt tới 50tr!"
    },
    {
      id: "V2B-095",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo các khoản 9, 16, 17 và 18 Điều 2 Nghị định số 194/2025/NĐ-CP, nhận định nào sau đây phân biệt CHÍNH XÁC \"dữ liệu tham chiếu\" và 03 mức mô hình dữ liệu (khái niệm, logic, vật lý)?",
      options: [
        "Dữ liệu tham chiếu là dữ liệu gốc mới thu thập chưa qua xử lý chuẩn hóa; cả ba mô hình dữ liệu khái niệm, logic và vật lý đều phụ thuộc chặt chẽ vào một hệ quản trị cơ sở dữ liệu cụ thể",
        "Dữ liệu tham chiếu là dữ liệu mở được công bố theo giấy phép mở cho cộng đồng tự do khai thác; mô hình dữ liệu khái niệm phụ thuộc hệ quản trị CSDL còn mô hình vật lý độc lập với công nghệ",
        "Dữ liệu tham chiếu là bản sao dữ liệu chủ nằm ở CSDL khác; mô hình dữ liệu khái niệm và logic đều độc lập công nghệ, còn mô hình vật lý thể hiện triển khai cụ thể trong hệ quản trị CSDL",
        "Dữ liệu tham chiếu chỉ tồn tại duy nhất trong Cơ sở dữ liệu tổng hợp quốc gia; chỉ có mô hình dữ liệu khái niệm độc lập công nghệ, còn mô hình logic và vật lý đều phụ thuộc nền tảng phần cứng"
      ],
      answer: 2,
      citation: "Khoản 9, Khoản 16, Khoản 17 và Khoản 18 Điều 2 Nghị định số 194/2025/NĐ-CP",
      explanation: "Khoản 9 Điều 2 NĐ 194/2025/NĐ-CP định nghĩa dữ liệu tham chiếu là bản sao của dữ liệu chủ trong cơ sở dữ liệu khác nhằm phục vụ tham chiếu, đối chiếu. Các khoản 16–18 Điều 2 phân tách rõ: cả mô hình dữ liệu khái niệm (k16) và mô hình dữ liệu logic (k17) đều độc lập với công nghệ, chỉ mô hình dữ liệu vật lý (k18) mới gắn với triển khai thực tế trong hệ quản trị cơ sở dữ liệu cụ thể.",
      distractorMap: {
        0: "Sai vì dữ liệu tham chiếu là bản sao dữ liệu chủ (không phải dữ liệu gốc mới thu thập) và mô hình khái niệm, logic độc lập công nghệ.",
        1: "Sai vì đã nhầm dữ liệu tham chiếu với dữ liệu mở (k21) và đảo ngược tính độc lập công nghệ giữa mô hình khái niệm và mô hình vật lý.",
        3: "Sai vì dữ liệu tham chiếu nằm ở các CSDL khác khai thác bản sao dữ liệu chủ và mô hình dữ liệu logic cũng độc lập với công nghệ."
      },
      memoryTip: "Đ2 NĐ 194: Tham chiếu = bản sao dữ liệu chủ ở CSDL khác; Mô hình Khái niệm + Logic = ĐỘC LẬP công nghệ; Vật lý = gắn HQTCSDL."
    },
    {
      id: "V2B-096",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các nguyên tắc và ngoại lệ đối với Cơ sở dữ liệu quốc gia tại Điều 4 và Điều 5 Nghị định số 194/2025/NĐ-CP:\n(I) Các Cơ sở dữ liệu quốc gia khác nhau không được chứa dữ liệu chủ trùng lặp, NGOẠI TRỪ mã định danh đối tượng dùng để liên kết dữ liệu.\n(II) Một trong các điều kiện xác định Cơ sở dữ liệu quốc gia là phải chứa dữ liệu chủ, NGOẠI TRỪ trường hợp đặc biệt là Cơ sở dữ liệu tổng hợp quốc gia.\n(III) Cơ sở dữ liệu quốc gia đã có tên trong Danh mục nhưng không triển khai xây dựng trong thời hạn 05 năm thì mặc định bị đưa ra khỏi Danh mục Cơ sở dữ liệu quốc gia.\n(IV) Cơ sở dữ liệu quốc gia khi đã đưa vào Danh mục sẽ tồn tại vĩnh viễn và chỉ bị đưa ra khỏi Danh mục nếu Quốc hội thông qua Nghị quyết bãi bỏ.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I) và (II)",
        "Chỉ (I), (II) và (III)",
        "Chỉ (I), (III) và (IV)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 1,
      citation: "Khoản 2 Điều 4, Điểm b Khoản 1 và Khoản 3 Điều 5 Nghị định số 194/2025/NĐ-CP",
      explanation: "Điều 4 và Điều 5 NĐ 194/2025/NĐ-CP chứa 03 quy tắc/ngoại lệ kinh điển: (I) Không trùng lặp dữ liệu chủ giữa các CSDLQG TRỪ mã định danh đối tượng (Đ4 k2); (II) CSDLQG phải có dữ liệu chủ TRỪ CSDL tổng hợp quốc gia (Đ5 k1b); (III) Không triển khai xây dựng trong 05 năm mặc định bị loại khỏi Danh mục (Đ5 k3). Nhận định (IV) sai vì mâu thuẫn trực tiếp với cơ chế mặc định loại bỏ sau 05 năm.",
      distractorMap: {
        0: "Sai vì bỏ sót cơ chế loại bỏ tự động sau 05 năm không triển khai xây dựng tại khoản 3 Điều 5.",
        2: "Sai vì nhận định (IV) trái ngược hoàn toàn với nhận định (III) và bỏ sót ngoại lệ CSDL tổng hợp quốc gia ở (II).",
        3: "Sai vì bỏ sót ngoại lệ mã định danh đối tượng ở (I) và chứa nhận định sai (IV)."
      },
      memoryTip: "Bộ 3 cực đắt Đ4–5 NĐ 194: Không trùng DL chủ TRỪ mã định danh; Phải có DL chủ TRỪ CSDL tổng hợp QG; Treo 05 NĂM không làm = MẶC ĐỊNH loại khỏi Danh mục!"
    },
    {
      id: "V2B-097",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Theo dõi diễn biến thay thế pháp lý giữa Nghị định 47/2020/NĐ-CP, Nghị định 47/2024/NĐ-CP, Nghị định 194/2025/NĐ-CP và Nghị định 278/2025/NĐ-CP, chuỗi biến động nào sau đây phản ánh CHÍNH XÁC nhất?",
      options: [
        "Nghị định 194/2025/NĐ-CP (hiệu lực 19/8/2025) bãi bỏ toàn bộ Nghị định 47/2020/NĐ-CP ngay lập tức, đồng thời giữ nguyên hiệu lực của Nghị định 47/2024/NĐ-CP về CSDLQG cho đến hết năm 2026",
        "Nghị định 194/2025/NĐ-CP giữ nguyên song song cả Nghị định 47/2020/NĐ-CP và Nghị định 47/2024/NĐ-CP, chỉ bổ sung quy định về dữ liệu mở mà không sửa đổi thời hạn tạo tài khoản kết nối dữ liệu",
        "Nghị định 278/2025/NĐ-CP bãi bỏ toàn bộ Nghị định 194/2025/NĐ-CP ngay từ ngày 22/10/2025 và khôi phục lại hiệu lực của Nghị định 47/2020/NĐ-CP trong suốt giai đoạn chuyển tiếp đến 31/12/2026",
        "NĐ 194/2025 (19/8/2025) bãi bỏ NĐ 47/2024 cùng một phần NĐ 47/2020 (và sửa khoản 3 Điều 35 NĐ 47/2020 rút hạn tạo tài khoản kết nối ≤ 02 ngày làm việc); đến 22/10/2025, NĐ 278/2025 bãi bỏ toàn bộ phần còn lại của NĐ 47/2020"
      ],
      answer: 3,
      citation: "Điều 39 và Điều 40 Nghị định số 194/2025/NĐ-CP; Khoản 2 Điều 23 Nghị định số 278/2025/NĐ-CP",
      explanation: "Đây là bẫy lịch sử pháp lý kinh điển giữa hai Nghị định ban hành cách nhau 2 tháng: Nghị định 194/2025/NĐ-CP (hiệu lực 19/8/2025) bãi bỏ NĐ 47/2024/NĐ-CP và bãi bỏ một phần + sửa k3 Đ35 NĐ 47/2020/NĐ-CP (hạn tạo tài khoản kết nối ≤02 ngày làm việc). Tiếp đó, ngày 22/10/2025, khoản 2 Điều 23 NĐ 278/2025/NĐ-CP chính thức bãi bỏ TOÀN BỘ Nghị định 47/2020/NĐ-CP.",
      distractorMap: {
        0: "Sai vì đã đảo ngược số phận của NĐ 47/2024 (bị NĐ 194 bãi bỏ toàn bộ) và NĐ 47/2020 (bị NĐ 194 bãi bỏ một phần, sau đó NĐ 278 bãi bỏ toàn bộ).",
        1: "Sai vì NĐ 194/2025 bãi bỏ trực tiếp NĐ 47/2024 và có sửa thời hạn tạo tài khoản kết nối tại k3 Đ35 NĐ 47/2020 xuống 02 ngày LV.",
        2: "Sai vì NĐ 278/2025 không bãi bỏ NĐ 194/2025 mà bãi bỏ hoàn toàn NĐ 47/2020/NĐ-CP."
      },
      memoryTip: "Chuỗi 47 → 194 → 278: NĐ 194 (19/8/2025) xóa sạch NĐ 47/2024 & cắt một phần NĐ 47/2020; NĐ 278 (22/10/2025) xóa sạch toàn bộ NĐ 47/2020!"
    },
    {
      id: "V2B-098",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về thu thập lại dữ liệu, giá trị pháp lý của dữ liệu lưu trữ dài hạn bên ngoài CSDLQG và quy chế khai thác theo các Điều 7, 10 và 11 Nghị định số 194/2025/NĐ-CP:\n(I) Cơ quan nhà nước vẫn được phép thu thập lại dữ liệu đã được chia sẻ trong 04 trường hợp: để cập nhật thay đổi; phục vụ xác minh, thẩm tra; dữ liệu chia sẻ không bảo đảm chất lượng theo tiêu chuẩn, quy chuẩn kỹ thuật; hoặc pháp luật có quy định khác.\n(II) Dữ liệu chủ được khai thác từ Cơ sở dữ liệu quốc gia và lưu trữ dài hạn bên ngoài Cơ sở dữ liệu quốc gia KHÔNG có giá trị pháp lý tương đương dữ liệu chủ trong Cơ sở dữ liệu quốc gia, trừ trường hợp pháp luật có quy định khác.\n(III) Quy chế khai thác, sử dụng Cơ sở dữ liệu quốc gia không được đặt thêm điều kiện làm hạn chế phạm vi, đối tượng khai thác so với quy định của pháp luật.\n(IV) Bản sao dữ liệu chủ tải từ Cơ sở dữ liệu quốc gia về lưu trữ ngoại tuyến 05 năm trên máy chủ Sở vẫn có giá trị pháp lý ngang bằng tuyệt đối với dữ liệu chủ gốc tại thời điểm hiện tại.\nTổ hợp nhận định ĐÚNG là:",
      options: [
        "Chỉ (I), (II) và (III)",
        "Chỉ (I) và (III)",
        "Chỉ (I), (II) và (IV)",
        "Chỉ (II), (III) và (IV)"
      ],
      answer: 0,
      citation: "Điểm b Khoản 3 Điều 7, Điểm b Khoản 4 Điều 10 và Khoản 4 Điều 11 Nghị định số 194/2025/NĐ-CP",
      explanation: "Điểm b khoản 3 Điều 7 liệt kê đúng 04 ngoại lệ được thu thập lại dữ liệu đã chia sẻ; điểm b khoản 4 Điều 10 khẳng định dữ liệu chủ khai thác về lưu dài hạn bên ngoài CSDLQG KHÔNG có giá trị pháp lý tương đương dữ liệu chủ trong CSDLQG (trừ PL quy định khác) nhằm chống dùng bản sao cũ; khoản 4 Điều 11 cấm quy chế khai thác đặt thêm rào cản hạn chế đối tượng/phạm vi. Do đó (I), (II), (III) đúng và (IV) sai.",
      distractorMap: {
        1: "Sai vì bỏ sót quy tắc rất quan trọng tại điểm b khoản 4 Điều 10 về giá trị pháp lý của bản sao dữ liệu chủ lưu dài hạn bên ngoài.",
        2: "Sai vì nhận định (IV) mâu thuẫn trực tiếp với nhận định (II) và điểm b khoản 4 Điều 10.",
        3: "Sai vì thiếu nhận định đúng (I) và chứa nhận định sai (IV)."
      },
      memoryTip: "Đ7–11 NĐ 194: Được thu thập lại khi (cập nhật/xác minh/kém chất lượng/PL khác); Dữ liệu chủ kéo về lưu dài hạn bên ngoài = KHÔNG bằng giá trị gốc!"
    },
    {
      id: "V2B-099",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sở X gửi công văn đề nghị Sở Y chia sẻ bộ dữ liệu chuyên ngành nhưng bị Sở Y từ chối qua điện thoại với lý do \"đang bận nâng cấp phần mềm\". Ở một tình huống khác, hai Sở muốn thiết lập kết nối trực tiếp điểm-điểm giữa hai hệ thống mà không đi qua hệ thống trung gian (nền tảng chia sẻ, điều phối dữ liệu). Căn cứ Điều 16 và Điều 19 Nghị định số 194/2025/NĐ-CP, nhận định nào sau đây là ĐÚNG?",
      options: [
        "Sở Y có quyền từ chối trao đổi bằng điện thoại khi đang bảo trì phần mềm nội bộ; hai Sở được tự do thiết lập kết nối trực tiếp bất cứ lúc nào nếu hai Giám đốc Sở cùng ký biên bản thống nhất kỹ thuật",
        "Sở Y chỉ cần nhắn tin thư điện tử nội bộ nêu lý do kỹ thuật chung chung là hợp lệ; hai Sở bị cấm tuyệt đối mọi hình thức kết nối trực tiếp ngay cả khi hệ thống trung gian chưa sẵn sàng hoặc không đáp ứng yêu cầu",
        "Từ chối của Sở Y trái quy định vì phải trả lời bằng văn bản nêu rõ lý do và căn cứ pháp luật hạn chế chia sẻ; kết nối trực tiếp chỉ áp dụng khi hệ thống trung gian chưa sẵn sàng hoặc không đáp ứng, có văn bản xác nhận của cơ quan quản lý hệ thống trung gian",
        "Đề nghị chia sẻ dữ liệu của Sở X không cần nêu rõ mục đích sử dụng ngay hay tạo lập cơ sở dữ liệu mới; còn phương án kết nối trực tiếp chỉ cần gửi thông báo bằng văn bản cho Sở Tài chính trước 05 ngày làm việc"
      ],
      answer: 2,
      citation: "Khoản 2, Khoản 3 Điều 16 và Điều 19 Nghị định số 194/2025/NĐ-CP",
      explanation: "Khoản 2 Điều 16 NĐ 194/2025 bắt buộc khi từ chối chia sẻ dữ liệu phải trả lời bằng VĂN BẢN nêu rõ lý do và CHỈ RÕ CĂN CỨ PHÁP LUẬT hạn chế chia sẻ (khoản 3 cũng yêu cầu bên đề nghị nêu rõ dùng ngay hay để tạo lập CSDL). Điều 19 quy định kết nối trực tiếp chỉ là ngoại lệ khi hệ thống trung gian chưa sẵn sàng hoặc không đáp ứng yêu cầu và PHẢI được xác định bằng văn bản của cơ quan quản lý hệ thống trung gian.",
      distractorMap: {
        0: "Sai cả hai vế: từ chối phải bằng văn bản kèm căn cứ pháp luật và hai Sở không được tự ý lập kết nối trực tiếp nếu thiếu văn bản xác nhận của cơ quan quản lý hệ thống trung gian.",
        1: "Sai vì email nội bộ nêu lý do bận không đáp ứng k2 Đ16 và Điều 19 vẫn mở ngoại lệ kết nối trực tiếp khi có xác nhận văn bản của cơ quan quản lý hệ thống trung gian.",
        3: "Sai vì khoản 3 Điều 16 yêu cầu nêu rõ mục đích dùng ngay hay tạo lập CSDL và Sở Tài chính không phải cơ quan quản lý hệ thống trung gian."
      },
      memoryTip: "Đ16 & Đ19 NĐ 194: Từ chối chia sẻ = VĂN BẢN + căn cứ pháp luật; Kết nối trực tiếp = PHẢI có VĂN BẢN xác nhận của cơ quan quản lý hệ thống trung gian!"
    },
    {
      id: "V2B-100",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC09"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Theo Điều 21 Nghị định số 194/2025/NĐ-CP, khi đầu tư dự án công nghệ thông tin có cơ sở dữ liệu trong cơ quan nhà nước, yêu cầu mô tả các mức mô hình dữ liệu ở từng giai đoạn thiết kế và xử lý trường hợp dự án không kết nối chia sẻ dữ liệu được quy định như thế nào?",
      options: [
        "Thiết kế cơ sở phải mô tả sẵn mô hình dữ liệu vật lý hoàn chỉnh trên hệ quản trị CSDL; thiết kế chi tiết chỉ mô tả mô hình khái niệm; dự án không kết nối chia sẻ dữ liệu chỉ cần ghi chú trong biên bản nghiệm thu cuối kỳ",
        "Thiết kế cơ sở mô tả mô hình dữ liệu khái niệm; thiết kế chi tiết mô tả mô hình logic và vật lý (nếu chưa có mô hình vật lý thì phải là sản phẩm của quá trình thi công); nếu không kết nối, chia sẻ thì quyết định chủ trương đầu tư phải nêu rõ",
        "Cả thiết kế cơ sở và thiết kế chi tiết đều được miễn mô tả mô hình dữ liệu logic và mô hình dữ liệu vật lý đối với dự án dưới 50 tỷ đồng; dự án không kết nối chia sẻ dữ liệu không cần nêu trong quyết định chủ trương đầu tư",
        "Mô hình dữ liệu khái niệm chỉ bắt buộc xây dựng sau khi hoàn thành giai đoạn vận hành thử hệ thống; nếu dự án không kết nối chia sẻ dữ liệu thì đơn vị tư vấn lập thiết kế được tự quyền quyết định miễn hạng mục kết nối"
      ],
      answer: 1,
      citation: "Điều 21 Nghị định số 194/2025/NĐ-CP",
      explanation: "Điều 21 NĐ 194/2025/NĐ-CP thiết kế yêu cầu kỹ thuật xuyên vòng đời dự án CNTT: Thiết kế cơ sở mô tả mô hình dữ liệu khái niệm; Thiết kế chi tiết mô tả mô hình dữ liệu logic và vật lý (trường hợp chưa có mô hình vật lý ở bước TKCT thì mô hình vật lý bắt buộc phải là sản phẩm của quá trình thi công); đặc biệt, nếu dự án không có hạng mục kết nối, chia sẻ dữ liệu thì QUYẾT ĐỊNH CHỦ TRƯƠNG ĐẦU TƯ phải nêu rõ để quy trách nhiệm ngay từ đầu!",
      distractorMap: {
        0: "Sai vì đảo ngược thứ tự mô hình khái niệm (ở TKCS) với vật lý (ở TKCT/thi công) và không được để đến nghiệm thu cuối kỳ mới ghi chú việc không kết nối.",
        2: "Sai vì Điều 21 không đặt ngưỡng miễn trừ 50 tỷ đồng và bắt buộc nêu rõ trong quyết định chủ trương đầu tư nếu không kết nối chia sẻ.",
        3: "Sai vì mô hình khái niệm phải có ngay từ bước thiết kế cơ sở và đơn vị tư vấn thiết kế không có thẩm quyền tự miễn hạng mục kết nối."
      },
      memoryTip: "Đ21 NĐ 194: TK cơ sở = Mô hình KHÁI NIỆM → TK chi tiết = LOGIC & VẬT LÝ (thiếu vật lý thì ra ở thi công) → Không kết nối = ghi thẳng vào QĐ CHỦ TRƯƠNG ĐẦU TƯ!"
    },
    {
      id: "V2B-101",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Khoản 3 và Khoản 5 Điều 8 Nghị định số 194/2025/NĐ-CP, việc phân định trách nhiệm về tính chính xác của dữ liệu chủ khi cập nhật vào cơ sở dữ liệu quốc gia được quy định như thế nào?",
      options: [
        "Cơ quan, tổ chức cập nhật chịu trách nhiệm về tính chính xác tại thời điểm cập nhật; cơ quan chủ quản CSDLQG chịu trách nhiệm về sai sót phát sinh trong quá trình quản lý, lưu trữ và chia sẻ",
        "Cơ quan chủ quản CSDLQG chịu trách nhiệm toàn bộ từ khâu thu thập dữ liệu gốc ở địa phương cho đến lưu trữ, chia sẻ, còn cơ quan thực hiện cập nhật chỉ chịu trách nhiệm liên đới khi có kết luận thanh tra",
        "Cơ quan thực hiện cập nhật dữ liệu gốc tại bộ, ngành, địa phương phải chịu trách nhiệm vĩnh viễn đối với mọi sai lệch phát sinh cả sau khi dữ liệu đã được đồng bộ, sao chép và chia sẻ tại CSDLQG",
        "Đơn vị vận hành hệ thống thông tin CSDLQG chịu trách nhiệm pháp lý duy nhất về tính chính xác của dữ liệu chủ tại thời điểm cập nhật cũng như toàn bộ sai sót phát sinh trong khâu lưu trữ và chia sẻ"
      ],
      answer: 0,
      citation: "Điểm c Khoản 3 và Khoản 5 Điều 8 Nghị định số 194/2025/NĐ-CP",
      explanation: "Khoản 5 Điều 8 NĐ 194/2025/NĐ-CP phân ranh giới trách nhiệm rất rõ theo từng giai đoạn: cơ quan, tổ chức thực hiện cập nhật chịu trách nhiệm bảo đảm tính chính xác của dữ liệu chủ tại thời điểm cập nhật; còn cơ quan chủ quản CSDLQG chịu trách nhiệm đối với mọi sai sót, thay đổi phát sinh trong quá trình quản lý, lưu trữ và chia sẻ dữ liệu.",
      distractorMap: {
        1: "Sai vì đẩy toàn bộ trách nhiệm ngay từ khâu thu thập dữ liệu gốc sang cơ quan chủ quản CSDLQG, xóa bỏ trách nhiệm trực tiếp của cơ quan cập nhật tại thời điểm cập nhật.",
        2: "Sai vì không quy định cơ quan cập nhật chịu trách nhiệm vĩnh viễn đối với sai sót phát sinh sau đó trong quá trình quản lý, lưu trữ, chia sẻ do cơ quan chủ quản thực hiện.",
        3: "Sai vì đơn vị vận hành chỉ vận hành hạ tầng kỹ thuật theo Điều 32, không thay thế trách nhiệm pháp lý của cơ quan cập nhật và cơ quan chủ quản CSDLQG."
      },
      memoryTip: "Đ8 k5 NĐ 194: Cơ quan cập nhật lo đúng TẠI THỜI ĐIỂM CẬP NHẬT; Chủ quản CSDLQG lo sai sót khi QUẢN LÝ – LƯU TRỮ – CHIA SẺ."
    },
    {
      id: "V2B-102",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 13, Điều 14 và Điều 22 Nghị định số 194/2025/NĐ-CP về bảo đảm nhân lực và kinh phí cho cơ sở dữ liệu quốc gia, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Kinh phí duy trì cơ sở dữ liệu quốc gia bao gồm cả kinh phí duy trì cơ sở dữ liệu quốc gia và kinh phí duy trì nguồn thông tin của cơ sở dữ liệu quốc gia tại cơ sở dữ liệu của bộ, ngành, địa phương",
        "Chủ quản cơ sở dữ liệu quốc gia chỉ được thuê chuyên gia tư vấn bằng nguồn xã hội hóa ngoài ngân sách nhà nước, không được dùng ngân sách nhà nước hằng năm để thuê chuyên gia vận hành và bảo đảm an ninh mạng",
        "Cơ quan quản lý, vận hành Trung tâm dữ liệu quốc gia sử dụng kinh phí từ ngân sách nhà nước và các nguồn kinh phí hợp pháp khác để xây dựng, nâng cấp, vận hành Trung tâm và hạ tầng CNTT dùng chung đặt tại Trung tâm",
        "Chủ quản cơ sở dữ liệu và cơ quan khai thác dữ liệu được thuê chuyên gia từ nguồn ngân sách nhà nước hằng năm để thiết lập kết nối, xử lý, chuyển đổi, tích hợp dữ liệu khi nhân lực tại chỗ không đáp ứng được"
      ],
      answer: 1,
      citation: "Điều 13, Điều 14 và Điều 22 Nghị định số 194/2025/NĐ-CP",
      explanation: "Khoản 2 Điều 13 NĐ 194/2025/NĐ-CP cho phép rõ: Chủ quản CSDLQG ĐƯỢC thuê chuyên gia từ ngân sách nhà nước hằng năm để tư vấn xây dựng CSDL và thực hiện hoạt động chuyên môn kỹ thuật về quản lý, vận hành, bảo đảm ATTTM, ANM cho HTTT CSDLQG. Do đó nhận định cấm dùng NSNN hằng năm là sai.",
      distractorMap: {
        0: "Đúng theo quy định tại Khoản 1 Điều 14 về phạm vi kinh phí duy trì cơ sở dữ liệu quốc gia bao gồm cả nguồn thông tin tại bộ, ngành, địa phương.",
        2: "Đúng theo Khoản 2 Điều 14 về nguồn kinh phí của cơ quan quản lý, vận hành Trung tâm dữ liệu quốc gia cho hạ tầng CNTT dùng chung.",
        3: "Đúng theo Khoản 1 Điều 22 về quyền thuê chuyên gia từ nguồn ngân sách nhà nước hằng năm phục vụ kết nối, xử lý, tích hợp dữ liệu."
      },
      memoryTip: "Đ13 & Đ22 NĐ 194: Nhân lực tại chỗ không đáp ứng → ĐƯỢC thuê chuyên gia từ NSNN hằng năm (cả xây dựng, vận hành, ANM lẫn kết nối, tích hợp)."
    },
    {
      id: "V2B-103",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Doanh nghiệp Z (không thuộc cơ quan nhà nước) đăng ký kết nối qua hệ thống trung gian để khai thác dữ liệu từ cơ sở dữ liệu của Sở KH&CN tỉnh X. Theo Điều 20, Điều 23 và Điều 35 Nghị định số 194/2025/NĐ-CP, cơ chế chi phí áp dụng cho Doanh nghiệp Z là gì?",
      options: [
        "Được miễn toàn bộ chi phí kết nối và chi phí truyền đưa dữ liệu qua hệ thống trung gian tương tự cơ quan nhà nước, chỉ phải nộp lệ phí hành chính cố định hằng năm do Ủy ban nhân dân tỉnh X tự ban hành",
        "Ngân sách nhà nước chi trả toàn bộ kinh phí thiết lập dịch vụ và quản lý kết nối của Doanh nghiệp Z trên hệ thống trung gian, còn doanh nghiệp chỉ phải thanh toán riêng chi phí in ấn bản giấy nếu có yêu cầu",
        "Doanh nghiệp Z tự chi trả kinh phí phát sinh thiết lập, thực hiện, quản lý kết nối và các khoản phí, chi phí thực tế xử lý, sao chép, truyền đưa dữ liệu theo hướng dẫn của Bộ Tài chính về tiếp cận thông tin",
        "Sở KH&CN tỉnh X và Doanh nghiệp Z thỏa thuận chia đôi kinh phí vận hành hệ thống trung gian theo tỷ lệ lưu lượng truy vấn thực tế, với mức trần chi phí tiếp cận thông tin do Bộ Khoa học và Công nghệ quy định"
      ],
      answer: 2,
      citation: "Khoản 3 Điều 20, Khoản 2–3 Điều 23 và Điều 35 Nghị định số 194/2025/NĐ-CP",
      explanation: "Khoản 3 Điều 20 quy định kinh phí phát sinh phục vụ thiết lập dịch vụ, thực hiện, quản lý kết nối với tổ chức, cá nhân không thuộc CQNN do các tổ chức, cá nhân đó chi trả. Khoản 2–3 Điều 23 buộc tổ chức, cá nhân trả phí khai thác, chi phí kết nối và chi phí thực tế (gồm xử lý, sao chép, chuyển đổi, truyền đưa qua hệ thống trung gian) theo quy định tiếp cận thông tin; Điều 35 giao Bộ Tài chính chủ trì quy định chi tiết chi phí thực tế này.",
      distractorMap: {
        0: "Sai vì nguyên tắc không thu phí tại Khoản 1 Điều 23 chỉ áp dụng cho chia sẻ dữ liệu giữa các cơ quan nhà nước, không áp dụng miễn phí kết nối cho doanh nghiệp.",
        1: "Sai vì ngân sách nhà nước chỉ bảo đảm kinh phí kết nối giữa các CQNN và vận hành hệ thống trung gian, không bao cấp kinh phí thiết lập kết nối cho tổ chức ngoài nhà nước.",
        3: "Sai vì cơ quan chủ trì quy định chi tiết chi phí thực tế in, sao, chụp, gửi thông tin điện tử là Bộ Tài chính (Điều 35), không phải Bộ KH&CN hay cơ chế tự chia đôi."
      },
      memoryTip: "Đ20 k3 + Đ23 + Đ35 NĐ 194: CQNN với nhau = KHÔNG thu phí; Ngoài CQNN = TỰ CHI TRẢ kết nối + phí + chi phí thực tế (Bộ Tài chính hướng dẫn)."
    },
    {
      id: "V2B-104",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về Khung kiến trúc tổng thể quốc gia số và Khung kiến trúc số tại Điều 24 và Điều 25 Nghị định số 194/2025/NĐ-CP:\n(I) Khung kiến trúc số cấp bộ được đặt tên theo cấu trúc gồm cụm từ \"Khung kiến trúc Chính phủ số\" theo sau là tên bộ, cơ quan ngang bộ, cơ quan thuộc Chính phủ.\n(II) Khung kiến trúc số cấp tỉnh được đặt tên theo cấu trúc gồm cụm từ \"Khung kiến trúc Chính quyền số\" theo sau là tên tỉnh, thành phố trực thuộc Trung ương.\n(III) Bộ trưởng Bộ Công an ban hành, cập nhật Khung kiến trúc tổng thể quốc gia số và Khung kiến trúc Chính phủ số Việt Nam.\n(IV) Năm kiến trúc thành phần của khung kiến trúc số gồm: Kiến trúc dữ liệu, Kiến trúc nghiệp vụ, Kiến trúc ứng dụng, Kiến trúc công nghệ và Kiến trúc an toàn thông tin.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (IV) đúng"
      ],
      answer: 3,
      citation: "Khoản 3, Khoản 4 Điều 24 và Khoản 2 Điều 25 Nghị định số 194/2025/NĐ-CP",
      explanation: "(I), (II) đúng theo Điểm a, b Khoản 3 Điều 24; (IV) đúng theo Khoản 2 Điều 25 (5 kiến trúc thành phần). (III) SAI vì Khoản 4 Điều 24 giao BỘ TRƯỞNG BỘ KHOA HỌC VÀ CÔNG NGHỆ ban hành, cập nhật Khung kiến trúc tổng thể quốc gia số và Khung kiến trúc Chính phủ số Việt Nam (không phải Bộ Công an — Bộ Công an trình Thủ tướng ban hành Khung kiến trúc dữ liệu quốc gia theo NĐ 278/QĐ 2439).",
      distractorMap: {
        0: "Sai vì nhận định (III) nhầm thẩm quyền của Bộ trưởng Bộ KH&CN sang Bộ trưởng Bộ Công an, đồng thời bỏ sót (IV) là đúng.",
        1: "Sai vì nhận định (III) sai thẩm quyền ban hành Khung kiến trúc tổng thể quốc gia số và bỏ sót (II) đúng về tên gọi cấp tỉnh.",
        2: "Sai vì nhận định (III) sai thẩm quyền và bỏ sót (I) đúng về cấu trúc tên gọi Khung kiến trúc số cấp bộ."
      },
      memoryTip: "Đ24 k4 NĐ 194: Khung kiến trúc TỔNG THỂ QUỐC GIA SỐ → Bộ trưởng BỘ KH&CN ban hành; Khung kiến trúc DỮ LIỆU QUỐC GIA → Thủ tướng (Bộ Công an đề nghị)!"
    },
    {
      id: "V2B-105",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điều 26 và Điều 27 Nghị định số 194/2025/NĐ-CP, quy định về rà soát danh mục dữ liệu mở, thời hạn cập nhật dữ liệu mở đã công bố và lấy ý kiến thống nhất kế hoạch cung cấp dữ liệu mở là gì?",
      options: [
        "Danh mục dữ liệu mở rà soát định kỳ hằng năm; dữ liệu mở đã công bố cập nhật trong không quá 03 tháng; kế hoạch cung cấp dữ liệu mở cần ý kiến thống nhất của Bộ Công an, Bộ KH&CN và cơ quan liên quan",
        "Danh mục dữ liệu mở rà soát định kỳ 02 năm một lần; dữ liệu mở đã công bố cập nhật trong không quá 06 tháng kể từ ngày công bố; kế hoạch cung cấp dữ liệu mở cấp tỉnh chỉ cần Sở KH&CN tự phê duyệt",
        "Danh mục dữ liệu mở rà soát định kỳ hằng quý; dữ liệu mở đã công bố phải cập nhật bắt buộc theo thời gian thực trong vòng 24 giờ; kế hoạch cung cấp dữ liệu mở chỉ cần ý kiến thống nhất duy nhất của Bộ Công an",
        "Danh mục dữ liệu mở rà soát định kỳ 03 năm một lần; dữ liệu mở đã công bố cập nhật trong không quá 12 tháng kể từ ngày công bố; cơ quan cung cấp dữ liệu mở không được chấp nhận Công bố mở của cơ quan khác"
      ],
      answer: 0,
      citation: "Khoản 2 Điều 26, Điểm c Khoản 2 và Điểm a Khoản 3 Điều 27 Nghị định số 194/2025/NĐ-CP",
      explanation: "Điểm c Khoản 2 Điều 27 quy định danh mục dữ liệu mở rà soát định kỳ hằng năm; dữ liệu mở đã công bố theo danh mục phải được cập nhật hoặc bổ sung trong thời hạn không quá 03 tháng kể từ thời điểm công bố. Điểm a Khoản 3 Điều 27 quy định kế hoạch cung cấp dữ liệu mở của bộ, cơ quan, UBND cấp tỉnh được ban hành trên cơ sở ý kiến thống nhất của Bộ Công an, Bộ KH&CN và các cơ quan có liên quan.",
      distractorMap: {
        1: "Sai ở cả chu kỳ rà soát (không phải 02 năm), thời hạn cập nhật (không phải 06 tháng) và thiếu yêu cầu thống nhất với Bộ Công an, Bộ KH&CN.",
        2: "Sai vì danh mục dữ liệu mở rà soát hằng năm (không phải hằng quý), hạn cập nhật là không quá 03 tháng (không phải 24 giờ) và cần cả ý kiến Bộ KH&CN.",
        3: "Sai vì Khoản 2 Điều 26 cho phép cơ quan cung cấp dữ liệu mở chấp nhận Công bố mở do cơ quan, tổ chức khác công bố, và hạn cập nhật là 03 tháng chứ không phải 12 tháng."
      },
      memoryTip: "Đ27 NĐ 194: Danh mục DL mở rà soát HẰNG NĂM → Dữ liệu mở cập nhật KHÔNG QUÁ 03 THÁNG → Kế hoạch thống nhất BỘ CÔNG AN + BỘ KH&CN!"
    },
    {
      id: "V2B-106",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC19"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Cơ quan A là chủ quản một cơ sở dữ liệu quốc gia quyết định thuê Doanh nghiệp B vận hành hạ tầng kỹ thuật hệ thống thông tin cơ sở dữ liệu quốc gia đó. Theo Điều 30 và Điều 32 Nghị định số 194/2025/NĐ-CP, điều khoản hợp đồng nào sau đây ĐÚNG quy định pháp luật?",
      options: [
        "Giao Doanh nghiệp B trực tiếp nắm giữ toàn bộ tài khoản quản trị hệ thống thông tin và tài khoản quản trị cơ sở dữ liệu để xử lý sự cố 24/7, đồng thời cơ quan A tự duy trì hệ thống tại trung tâm dữ liệu riêng mà không cần chuyển về TTDLQG",
        "Không cho phép Doanh nghiệp B nắm giữ hoặc quản lý tài khoản quản trị hệ thống thông tin và tài khoản quản trị cơ sở dữ liệu; đồng thời cơ quan A phối hợp Bộ Công an xây dựng lộ trình chuyển HTTT CSDLQG về Trung tâm dữ liệu quốc gia",
        "Cho phép Doanh nghiệp B quản lý tài khoản quản trị cơ sở dữ liệu nhưng cấm nắm giữ tài khoản quản trị hệ điều hành, còn việc chuyển HTTT CSDLQG về Trung tâm dữ liệu quốc gia chỉ áp dụng khi hết hợp đồng thuê vận hành",
        "Cho phép Doanh nghiệp B nắm giữ tài khoản quản trị hệ thống thông tin nếu có chứng nhận đủ điều kiện an ninh mạng của Bộ Công an, và giao Doanh nghiệp B trực tiếp ban hành Quy chế khai thác sử dụng cơ sở dữ liệu quốc gia"
      ],
      answer: 1,
      citation: "Khoản 6, Khoản 7 Điều 30 và Khoản 1 Điều 32 Nghị định số 194/2025/NĐ-CP",
      explanation: "Khoản 1 Điều 32 NĐ 194/2025/NĐ-CP cấm rõ: Trường hợp đơn vị vận hành là tổ chức, doanh nghiệp được đơn vị chủ quản thuê dịch vụ thì KHÔNG được nắm giữ hoặc quản lý tài khoản quản trị hệ thống thông tin và tài khoản quản trị cơ sở dữ liệu. Đồng thời Khoản 6 Điều 30 yêu cầu chủ quản CSDLQG chủ trì, phối hợp Bộ Công an xây dựng kế hoạch, lộ trình và đề xuất kinh phí chuyển HTTT CSDLQG về Trung tâm dữ liệu quốc gia.",
      distractorMap: {
        0: "Sai vì vi phạm điều cấm trực tiếp tại Khoản 1 Điều 32 đối với doanh nghiệp thuê vận hành và bỏ qua nghĩa vụ lập lộ trình chuyển về TTDLQG tại Khoản 6 Điều 30.",
        2: "Sai vì Khoản 1 Điều 32 cấm doanh nghiệp thuê vận hành nắm giữ CẢ tài khoản quản trị hệ thống thông tin lẫn tài khoản quản trị cơ sở dữ liệu.",
        3: "Sai vì không có ngoại lệ cho phép doanh nghiệp thuê vận hành giữ tài khoản quản trị, và Quy chế khai thác do người đứng đầu cơ quan chủ quản ban hành (Điều 11)."
      },
      memoryTip: "Đ32 k1 NĐ 194: Thuê DN vận hành CSDLQG → CẤM tuyệt đối DN giữ TK quản trị HTTT & TK quản trị CSDL!"
    },
    {
      id: "V2B-107",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "luat-cu-moi",
      question: "Theo Khoản 6 Điều 37 và Khoản 3 Điều 40 Nghị định số 194/2025/NĐ-CP (sửa đổi Khoản 3 Điều 35 Nghị định 47/2020/NĐ-CP), quy định mới về thời hạn tạo tài khoản kết nối và thủ tục đề xuất CSDLQG chưa có trong Danh mục vào văn bản quy phạm pháp luật chuyên ngành là gì?",
      options: [
        "Tạo tài khoản kết nối trong tối đa 05 ngày làm việc kể từ khi nhận yêu cầu; đề xuất CSDLQG chưa có trong Danh mục vào VBQPPL chuyên ngành phải có văn bản thống nhất của Bộ Khoa học và Công nghệ",
        "Tạo tài khoản kết nối trong tối đa 03 ngày làm việc kể từ khi nhận yêu cầu; đề xuất CSDLQG chưa có trong Danh mục vào VBQPPL chuyên ngành chỉ cần báo cáo Văn phòng Chính phủ trước khi trình",
        "Tạo tài khoản kết nối trong tối đa 02 ngày làm việc kể từ khi nhận yêu cầu; đề xuất CSDLQG chưa có trong Danh mục vào VBQPPL chuyên ngành phải có văn bản thống nhất của Bộ Công an trước khi trình",
        "Tạo tài khoản kết nối trong tối đa 07 ngày làm việc kể từ khi nhận yêu cầu; đề xuất CSDLQG chưa có trong Danh mục vào VBQPPL chuyên ngành phải được Bộ Tài chính và Bộ Tư pháp cùng phê duyệt trước khi trình"
      ],
      answer: 2,
      citation: "Khoản 6 Điều 37 và Khoản 3 Điều 40 Nghị định số 194/2025/NĐ-CP",
      explanation: "Khoản 3 Điều 40 NĐ 194/2025/NĐ-CP sửa đổi Khoản 3 Điều 35 NĐ 47/2020/NĐ-CP rút ngắn thời hạn: trong tối đa 02 ngày làm việc kể từ khi nhận được yêu cầu, cơ quan cung cấp dữ liệu phải tạo tài khoản kết nối và thông báo (nếu từ chối phải nêu rõ lý do). Khoản 6 Điều 37 quy định khi đề xuất CSDLQG chưa có trong Danh mục vào VBQPPL chuyên ngành phải bảo đảm Điều 5 khoản 1 và có văn bản thống nhất của BỘ CÔNG AN trước khi trình.",
      distractorMap: {
        0: "Sai vì kéo dài thời hạn tạo tài khoản thành 05 ngày làm việc và gán nhầm thẩm quyền thống nhất danh mục CSDLQG từ Bộ Công an sang Bộ KH&CN.",
        1: "Sai cả về thời hạn (02 ngày làm việc, không phải 03 ngày) lẫn cơ quan có văn bản thống nhất (Bộ Công an, không phải Văn phòng Chính phủ).",
        3: "Sai vì thời hạn chỉ là 02 ngày làm việc và cơ quan đầu mối thống nhất đề xuất CSDLQG là Bộ Công an."
      },
      memoryTip: "Đ40 k3 & Đ37 k6 NĐ 194: Tạo tài khoản kết nối ≤ 02 NGÀY LÀM VIỆC; đề xuất CSDLQG mới vào luật chuyên ngành phải có văn bản thống nhất của BỘ CÔNG AN."
    },
    {
      id: "V2B-108",
      round: 2,
      tier: "danh-do",
      docId: "DOC15",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về chia sẻ dữ liệu chuyên ngành trung ương – địa phương và hình thức, hạ tầng cung cấp dữ liệu mở tại Điều 18, Điều 28 và Điều 29 Nghị định số 194/2025/NĐ-CP:\n(I) Chủ quản CSDL chuyên ngành ở trung ương phải triển khai tối thiểu 01 trong 02 yêu cầu: cung cấp đủ dịch vụ kết nối, chia sẻ trực tuyến HOẶC đồng bộ toàn bộ/một phần CSDL về địa phương để địa phương chủ động khai thác.\n(II) Tập dữ liệu mở gồm hai thành phần là dữ liệu đặc tả (metadata) và nội dung dữ liệu mở.\n(III) Dữ liệu mở bắt buộc phải được đăng tải đồng thời trên tất cả bốn kênh Internet gồm Cổng TTĐT cơ quan, Cổng dữ liệu bộ/tỉnh, Cổng dữ liệu quốc gia và hệ thống trung gian.\n(IV) Cơ quan cung cấp dữ liệu mở có trách nhiệm chỉ định cán bộ đầu mối phụ trách cung cấp dữ liệu mở; Cổng dữ liệu quốc gia là đầu mối cung cấp dữ liệu mở trên phạm vi toàn quốc.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (IV) đúng"
      ],
      answer: 3,
      citation: "Khoản 2 Điều 18, Khoản 2–3 Điều 28 và Khoản 2–3 Điều 29 Nghị định số 194/2025/NĐ-CP",
      explanation: "(I) đúng theo Khoản 2 Điều 18; (II) đúng theo Khoản 2 Điều 28; (IV) đúng theo Khoản 2–3 Điều 29. (III) SAI vì Khoản 3 Điều 28 chỉ yêu cầu cung cấp dữ liệu mở trên ÍT NHẤT MỘT trong bốn kênh giao tiếp trên Internet đó, không bắt buộc đăng tải đồng thời cả 4 kênh.",
      distractorMap: {
        0: "Sai vì nhận định (III) bị bẫy cực đoan hóa từ 'ít nhất một trong các kênh' thành 'bắt buộc đồng thời trên tất cả bốn kênh', đồng thời bỏ sót (IV).",
        1: "Sai vì nhận định (III) sai yêu cầu số kênh cung cấp dữ liệu mở và bỏ sót (II) đúng về 02 thành phần tập dữ liệu mở.",
        2: "Sai vì nhận định (III) sai về điều kiện kênh cung cấp dữ liệu mở và bỏ sót (I) đúng về nghĩa vụ chủ quản CSDL chuyên ngành trung ương."
      },
      memoryTip: "Đ18 k2 + Đ28 k3 NĐ 194: TW→ĐP tối thiểu 1 trong 2 cách (API hoặc đồng bộ); Dữ liệu mở đăng trên ÍT NHẤT 1 trong 4 kênh Internet."
    },
    {
      id: "V2B-109",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: ["DOC17"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Khoản 1 và Khoản 5 Điều 3 Nghị định số 278/2025/NĐ-CP, bản chất pháp lý cốt lõi của \"Kết nối, chia sẻ dữ liệu bắt buộc\" và \"Kiểm toán dữ liệu\" được xác định như thế nào?",
      options: [
        "Kết nối bắt buộc là thiết lập kết nối kỹ thuật để chia sẻ dữ liệu đã phân quyền, không phụ thuộc thỏa thuận riêng; kiểm toán dữ liệu là đánh giá hệ thống, độc lập, khách quan toàn bộ vòng đời dữ liệu",
        "Kết nối bắt buộc chỉ có hiệu lực sau khi hai cơ quan ký biên bản ghi nhớ song phương về chi phí kỹ thuật; kiểm toán dữ liệu là hoạt động đối chiếu tài chính do Kiểm toán nhà nước thực hiện định kỳ hằng năm",
        "Kết nối bắt buộc chỉ áp dụng trong nội bộ từng bộ, cơ quan ngang bộ và Ủy ban nhân dân cấp tỉnh; kiểm toán dữ liệu là quá trình tự rà soát nội bộ của đơn vị vận hành trước khi công bố dữ liệu mở",
        "Kết nối bắt buộc chỉ áp dụng đối với dữ liệu mở và dữ liệu thống kê tổng hợp không chứa thông tin cá nhân; kiểm toán dữ liệu là việc kiểm thử xâm nhập an ninh mạng đối với hệ thống máy chủ cơ sở dữ liệu"
      ],
      answer: 0,
      citation: "Khoản 1 và Khoản 5 Điều 3 Nghị định số 278/2025/NĐ-CP",
      explanation: "Khoản 5 Điều 3 NĐ 278/2025/NĐ-CP khẳng định kết nối, chia sẻ dữ liệu bắt buộc là thiết lập kết nối kỹ thuật bắt buộc giữa các HTTT, CSDL trong hệ thống chính trị để chia sẻ, khai thác dữ liệu đã phân quyền, KHÔNG phụ thuộc vào thỏa thuận riêng. Khoản 1 Điều 3 định nghĩa Kiểm toán dữ liệu là quá trình đánh giá hệ thống, độc lập và khách quan đối với dữ liệu và hoạt động quản lý, khai thác dữ liệu trong toàn bộ vòng đời dữ liệu.",
      distractorMap: {
        1: "Sai vì kết nối bắt buộc tuyệt đối không phụ thuộc thỏa thuận riêng, và kiểm toán dữ liệu đánh giá tính đầy đủ, chính xác, hợp pháp, bảo mật, tuân thủ khung dữ liệu chứ không phải kiểm toán tài chính.",
        2: "Sai vì phạm vi của NĐ 278 bao trùm toàn bộ các cơ quan trong hệ thống chính trị từ trung ương đến địa phương, và kiểm toán dữ liệu mang tính độc lập, khách quan (do Bộ Công an chủ trì).",
        3: "Sai vì kết nối bắt buộc áp dụng cho cả dữ liệu chủ, dữ liệu dùng chung và dữ liệu phục vụ TTHC, không giới hạn ở dữ liệu mở, và kiểm toán dữ liệu không đồng nhất với pentest."
      },
      memoryTip: "Đ3 NĐ 278: Kết nối BẮT BUỘC = KHÔNG phụ thuộc thỏa thuận riêng; Kiểm toán dữ liệu = Hệ thống + Độc lập + Khách quan toàn vòng đời dữ liệu."
    },
    {
      id: "V2B-110",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: ["DOC12", "DOC15"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Theo Điều 23 Nghị định số 278/2025/NĐ-CP, sự thay đổi pháp lý đối với Nghị định số 47/2020/NĐ-CP và việc sửa đổi Điều 14 Nghị định số 165/2025/NĐ-CP được quy định như thế nào?",
      options: [
        "Nghị định 47/2020/NĐ-CP tiếp tục có hiệu lực song song đến hết ngày 31/12/2026; Bộ trưởng Bộ Công an ban hành Khung quản trị, quản lý dữ liệu quốc gia áp dụng chung cho cơ quan nhà nước",
        "Nghị định 47/2020/NĐ-CP hết hiệu lực hoàn toàn từ ngày 22/10/2025; Thủ tướng Chính phủ ban hành Khung quản trị, quản lý dữ liệu quốc gia, còn cơ quan quản lý CSDL xây dựng Khung chi tiết phù hợp",
        "Nghị định 47/2020/NĐ-CP chỉ bị bãi bỏ phần quy định về dữ liệu mở; Bộ trưởng Bộ Khoa học và Công nghệ ban hành Khung quản trị, quản lý dữ liệu quốc gia và phê duyệt Khung chi tiết của từng địa phương",
        "Nghị định 47/2020/NĐ-CP hết hiệu lực từ ngày 01/01/2026; Chính phủ ban hành Khung quản trị, quản lý dữ liệu quốc gia áp dụng cho cả doanh nghiệp tư nhân không kết nối với Trung tâm dữ liệu quốc gia"
      ],
      answer: 1,
      citation: "Điều 23 Nghị định số 278/2025/NĐ-CP",
      explanation: "Điều 23 NĐ 278/2025/NĐ-CP (ký ban hành ngày 22/10/2025, có hiệu lực từ ngày ký) tuyên bố NĐ 47/2020/NĐ-CP hết hiệu lực thi hành kể từ ngày 22/10/2025; đồng thời sửa đổi Khoản 1–2 Điều 14 NĐ 165/2025/NĐ-CP: Thủ tướng Chính phủ ban hành Khung quản trị, quản lý dữ liệu quốc gia áp dụng chung cho CQNN kết nối với TTDLQG, và cơ quan quản lý CSDL xây dựng Khung quản trị, quản lý dữ liệu chi tiết phù hợp.",
      distractorMap: {
        0: "Sai vì NĐ 47/2020/NĐ-CP hết hiệu lực ngay từ ngày ký 22/10/2025 (không kéo dài đến 31/12/2026) và thẩm quyền ban hành Khung quản trị là Thủ tướng Chính phủ.",
        2: "Sai vì toàn bộ NĐ 47/2020/NĐ-CP chấm dứt hiệu lực chứ không chỉ bãi bỏ phần dữ liệu mở, và Bộ KH&CN không ban hành Khung quản trị dữ liệu quốc gia.",
        3: "Sai về ngày hiệu lực (từ ngày ký 22/10/2025, không phải 01/01/2026), chủ thể ban hành (Thủ tướng, không phải Chính phủ) và phạm vi áp dụng."
      },
      memoryTip: "Đ23 NĐ 278 (22/10/2025): Khai tử hoàn toàn NĐ 47/2020 ngay ngày ký + Sửa Đ14 NĐ 165: THỦ TƯỚNG ban hành Khung quản trị DLQG!"
    },
    {
      id: "V2B-111",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: ["DOC17"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về Dữ liệu chủ quốc gia và Dữ liệu chủ chuyên ngành tại Điều 3, Điều 5 và Điều 6 Nghị định số 278/2025/NĐ-CP:\n(I) Nguồn của dữ liệu chủ quốc gia được thiết lập hoặc khởi tạo trên nguyên tắc nguồn dữ liệu tin cậy duy nhất — một dữ liệu chỉ có một nguồn tin cậy duy nhất.\n(II) Bộ trưởng Bộ Công an công bố danh mục dữ liệu chủ quốc gia trên hệ thống Từ điển dữ liệu dùng chung trên cơ sở thống nhất với các cơ quan thuộc hệ thống chính trị; Bộ Công an cấp mã khóa định danh dữ liệu chủ.\n(III) Dữ liệu chủ chuyên ngành do Bộ Công an trực tiếp xây dựng, công bố thay cho các bộ, cơ quan trung ương để tránh phân tán.\n(IV) Các bộ, cơ quan trung ương xác định, công bố, cập nhật bộ dữ liệu chủ chuyên ngành của mình, tích hợp vào Hệ thống Từ điển dữ liệu dùng chung và chịu sự hướng dẫn kỹ thuật, kiểm tra, giám sát của Bộ Công an.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng"
      ],
      answer: 2,
      citation: "Điều 5 và Điều 6 Nghị định số 278/2025/NĐ-CP",
      explanation: "(I), (II) đúng theo Khoản 2, 3, 4 Điều 5; (IV) đúng theo Khoản 1 và Khoản 3 Điều 6. (III) SAI vì dữ liệu chủ chuyên ngành do các bộ, cơ quan trung ương tự xác định, công bố, cập nhật và tích hợp vào Hệ thống Từ điển dữ liệu dùng chung, không phải Bộ Công an xây dựng thay.",
      distractorMap: {
        0: "Sai vì nhận định (III) gán sai chủ thể xây dựng dữ liệu chủ chuyên ngành cho Bộ Công an và bỏ sót nhận định đúng (IV).",
        1: "Sai vì nhận định (III) sai vai trò của Bộ Công an đối với dữ liệu chủ chuyên ngành và bỏ sót nhận định đúng (I).",
        3: "Sai vì nhận định (III) trái Khoản 1 Điều 6 và bỏ sót nhận định đúng (II) về thẩm quyền công bố danh mục dữ liệu chủ quốc gia."
      },
      memoryTip: "Đ5–Đ6 NĐ 278: DL chủ QG = 1 nguồn tin cậy duy nhất (BCA cấp mã khóa, Bộ trưởng BCA công bố); DL chủ chuyên ngành = Bộ/CQTW xác định, công bố, BCA giám sát!"
    },
    {
      id: "V2B-112",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: ["DOC15", "DOC17"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Ủy ban nhân dân tỉnh X dự định triển khai kết nối bắt buộc nền tảng chia sẻ dữ liệu của tỉnh với Nền tảng chia sẻ, điều phối dữ liệu quốc gia, đồng thời một sở trực thuộc đề xuất tự kéo đường truyền kết nối trực tiếp với cơ sở dữ liệu chuyên ngành của Bộ Y mà không đi qua Nền tảng điều phối. Theo Điều 7 và Điều 10 Nghị định số 278/2025/NĐ-CP, phương án xử lý nào ĐÚNG?",
      options: [
        "Ủy ban nhân dân tỉnh X tự mua sắm, cấu hình và cài đặt máy chủ Agent Node theo chuẩn riêng của tỉnh; còn việc kết nối trực tiếp giữa sở và Bộ Y được thực hiện ngay chỉ cần văn bản đồng ý của Sở KH&CN tỉnh X",
        "Nền tảng chia sẻ dữ liệu cấp tỉnh không được kết nối trực tiếp với Nền tảng chia sẻ, điều phối dữ liệu mà phải kết nối gián tiếp qua cổng trung gian của Bộ KH&CN; còn kết nối trực tiếp giữa hai cơ quan bị cấm tuyệt đối",
        "Trung tâm Dữ liệu quốc gia chỉ cấp tài khoản phần mềm, còn đơn vị vận hành địa phương tự thiết lập Agent Node; việc kết nối trực tiếp giữa hai cơ quan được tự do triển khai nếu hai bên ký biên bản thỏa thuận bảo mật",
        "Nền tảng cấp tỉnh kết nối trực tiếp với Nền tảng chia sẻ, điều phối dữ liệu thông qua Agent Node đặt tại tỉnh do Trung tâm Dữ liệu quốc gia thiết lập, cấu hình, cài đặt; nếu kết nối trực tiếp giữa hai cơ quan phải thống nhất với Bộ Công an"
      ],
      answer: 3,
      citation: "Khoản 3 Điều 7 và Khoản 2 Điều 10 Nghị định số 278/2025/NĐ-CP",
      explanation: "Khoản 3 Điều 7 NĐ 278/2025/NĐ-CP quy định nền tảng chia sẻ dữ liệu cấp bộ/CQTW/địa phương kết nối trực tiếp với Nền tảng chia sẻ, điều phối dữ liệu thông qua Agent Node đặt tại bộ/ngành/địa phương do Trung tâm Dữ liệu quốc gia thiết lập, cấu hình, cài đặt. Khoản 2 Điều 10 quy định dữ liệu thuộc danh mục bắt buộc phải qua Nền tảng chia sẻ, điều phối dữ liệu, trừ trường hợp kết nối trực tiếp giữa hai cơ quan thì PHẢI THỐNG NHẤT VỚI BỘ CÔNG AN.",
      distractorMap: {
        0: "Sai vì Agent Node do Trung tâm Dữ liệu quốc gia thiết lập, cấu hình, cài đặt và ngoại lệ kết nối trực tiếp phải thống nhất với Bộ Công an, không phải Sở KH&CN.",
        1: "Sai vì nền tảng cấp tỉnh kết nối trực tiếp vào NDOP qua Agent Node và Khoản 2 Điều 10 không cấm tuyệt đối kết nối trực tiếp mà cho phép khi có thống nhất với Bộ Công an.",
        2: "Sai vì địa phương không tự thiết lập, cấu hình Agent Node và hai cơ quan không thể tự thỏa thuận kết nối trực tiếp mà bỏ qua sự thống nhất của Bộ Công an."
      },
      memoryTip: "Đ7 k3 + Đ10 k2 NĐ 278: Agent Node đặt tại địa phương nhưng do TTDLQG thiết lập, cấu hình, cài đặt; Kết nối trực tiếp 2 cơ quan → PHẢI thống nhất BỘ CÔNG AN!"
    },
    {
      id: "V2B-113",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 7 và Điều 9 Nghị định số 278/2025/NĐ-CP về phương thức kết nối và dữ liệu bắt buộc kết nối, chia sẻ, khẳng định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Dữ liệu thuộc phạm vi bí mật nhà nước trong các cơ sở dữ liệu chuyên ngành vẫn bắt buộc đồng bộ trực tiếp lên Cơ sở dữ liệu tổng hợp quốc gia qua Nền tảng chia sẻ, điều phối dữ liệu để Bộ Công an điều phối chung",
        "Một trong bốn phương thức kết nối, chia sẻ dữ liệu bắt buộc là chia sẻ dữ liệu được đóng gói và lưu giữ trên các phương tiện lưu trữ thông tin bên cạnh ba phương thức trực tuyến qua Nền tảng chia sẻ, điều phối dữ liệu",
        "Tất cả dữ liệu chủ, dữ liệu dùng chung và dữ liệu phục vụ giải quyết thủ tục hành chính, dịch vụ công, chỉ đạo điều hành phải kết nối, chia sẻ, đồng bộ với Cơ sở dữ liệu tổng hợp quốc gia để Bộ Công an điều phối",
        "Phương thức kết nối chia sẻ dữ liệu theo yêu cầu cho phép hệ thống thông tin khai thác truy vấn dữ liệu từ hệ thống chia sẻ thông qua Nền tảng chia sẻ, điều phối dữ liệu có xác thực và phân quyền giữa hai bên"
      ],
      answer: 0,
      citation: "Khoản 2 Điều 7 và Khoản 1, 2, 3 Điều 9 Nghị định số 278/2025/NĐ-CP",
      explanation: "Khoản 3 Điều 9 NĐ 278/2025/NĐ-CP quy định ngoại lệ rõ ràng: Dữ liệu thuộc phạm vi bí mật nhà nước được kết nối, chia sẻ theo quy định của pháp luật về bảo vệ bí mật nhà nước và pháp luật về cơ yếu — KHÔNG đồng bộ đại trà lên CSDL tổng hợp quốc gia theo cơ chế thông thường.",
      distractorMap: {
        1: "Đúng theo Điểm d Khoản 2 Điều 7 liệt kê chia sẻ dữ liệu đóng gói trên phương tiện lưu trữ là phương thức thứ 4 bên cạnh 3 phương thức qua NDOP.",
        2: "Đúng theo Khoản 1 và Khoản 2 Điều 9 về phạm vi dữ liệu bắt buộc đồng bộ lên CSDL tổng hợp quốc gia để Bộ Công an điều phối.",
        3: "Đúng theo Điểm a Khoản 2 Điều 7 mô tả chính xác phương thức kết nối chia sẻ dữ liệu theo yêu cầu."
      },
      memoryTip: "Đ9 k3 NĐ 278: Dữ liệu BÍ MẬT NHÀ NƯỚC đi theo đường riêng (pháp luật BMNN + cơ yếu), không đồng bộ chung lên CSDLTHQG!"
    },
    {
      id: "V2B-114",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: ["DOC12"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điều 11 và Điều 16 Nghị định số 278/2025/NĐ-CP, quy định về nghĩa vụ cập nhật khi chia sẻ dữ liệu xuyên biên giới và cơ chế tài chính khi chia sẻ dữ liệu là gì?",
      options: [
        "Cơ quan chia sẻ dữ liệu xuyên biên giới phải báo cáo Bộ Ngoại giao hằng quý và không phải cập nhật lên hệ thống quốc gia; mọi hình thức chia sẻ dữ liệu từ cơ quan nhà nước đều không được thu phí kể cả mục đích thương mại",
        "Khi chia sẻ dữ liệu xuyên biên giới phải cập nhật kết quả trên Hệ thống Từ điển dữ liệu dùng chung; chia sẻ phục vụ quản lý nhà nước không thu phí trừ luật khác, còn mục đích thương mại được đề xuất phương án tài chính",
        "Khi chia sẻ dữ liệu xuyên biên giới chỉ cần cập nhật khi liên quan đến dữ liệu mở; chia sẻ giữa các bộ, ngành và địa phương phục vụ thủ tục hành chính được thu phí bù đắp chi phí vận hành hạ tầng theo định mức ngân sách",
        "Chia sẻ dữ liệu xuyên biên giới thuộc nhóm dữ liệu cốt lõi do địa phương tự quyết định và cập nhật trên Cổng thông tin điện tử cấp tỉnh; cơ quan chủ quản dữ liệu không có quyền đề xuất phương án tài chính cho khai thác giá trị gia tăng"
      ],
      answer: 1,
      citation: "Khoản 3 Điều 11 và Điều 16 Nghị định số 278/2025/NĐ-CP",
      explanation: "Khoản 3 Điều 11 bắt buộc các bộ, CQTW, địa phương khi kết nối, chia sẻ dữ liệu xuyên biên giới phải cập nhật kết quả trên Hệ thống Từ điển dữ liệu dùng chung (dữ liệu cốt lõi, quan trọng theo Luật Dữ liệu). Điều 16 quy định chia sẻ giữa các cơ quan phục vụ quản lý nhà nước, CĐĐH, CCHC, DVC không được thu phí dưới bất kỳ hình thức nào trừ luật có quy định khác; còn trường hợp thương mại, khai thác giá trị gia tăng thì cơ quan chủ quản có quyền đề xuất phương án tài chính.",
      distractorMap: {
        0: "Sai vì bỏ qua nghĩa vụ cập nhật trên Hệ thống Từ điển dữ liệu dùng chung và phủ nhận quyền đề xuất phương án tài chính với chia sẻ thương mại tại Khoản 2 Điều 16.",
        2: "Sai vì mọi kết nối chia sẻ xuyên biên giới của bộ/ngành/địa phương đều phải cập nhật lên Từ điển và chia sẻ phục vụ TTHC giữa các cơ quan tuyệt đối không thu phí.",
        3: "Sai vì chuyển dữ liệu cốt lõi phải tuân theo Luật Dữ liệu (không phải địa phương tự quyết) và Khoản 2 Điều 16 cho phép đề xuất phương án tài chính khi khai thác giá trị gia tăng."
      },
      memoryTip: "Đ11 k3 & Đ16 NĐ 278: Xuyên biên giới → cập nhật lên HỆ THỐNG TỪ ĐIỂN DL DÙNG CHUNG; Quản lý NN = 0 đồng, Thương mại/GTGT = được đề xuất phương án tài chính."
    },
    {
      id: "V2B-115",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các quy định về giám sát hoạt động xử lý dữ liệu và kiểm toán dữ liệu tại Điều 13 và Điều 14 Nghị định số 278/2025/NĐ-CP:\n(I) Cơ quan Đảng, Quốc hội, Mặt trận Tổ quốc Việt Nam và Bộ Quốc phòng thực hiện giám sát hoạt động kết nối, chia sẻ dữ liệu trong phạm vi chức năng, nhiệm vụ hoặc phối hợp với Bộ Công an thực hiện.\n(II) Bộ Công an chủ trì thực hiện kiểm toán dữ liệu định kỳ, đột xuất đối với dữ liệu của các bộ, cơ quan trung ương, địa phương, trừ dữ liệu thuộc phạm vi quản lý của Bộ Quốc phòng.\n(III) Bộ Công an chủ trì kiểm toán dữ liệu đối với toàn bộ cơ sở dữ liệu của các bộ, ngành kể cả cơ sở dữ liệu quân sự thuộc phạm vi quản lý của Bộ Quốc phòng để bảo đảm thống nhất tuyệt đối.\n(IV) Kết quả kiểm toán dữ liệu gồm kiểm toán tuân thủ, kiểm toán chất lượng dữ liệu và kiểm toán năng lực quản trị dữ liệu, là tiêu chí đánh giá mức độ trưởng thành dữ liệu.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng"
      ],
      answer: 2,
      citation: "Khoản 3 Điều 13 và Khoản 4, Khoản 5 Điều 14 Nghị định số 278/2025/NĐ-CP",
      explanation: "(I) đúng theo Khoản 3 Điều 13 (4 khối cơ quan đặc thù tự giám sát hoặc phối hợp Bộ Công an); (II) đúng theo Khoản 4 Điều 14 (loại trừ kiểm toán dữ liệu thuộc phạm vi quản lý của Bộ Quốc phòng); (IV) đúng theo Khoản 5 Điều 14 (3 mảng kiểm toán). (III) SAI vì mâu thuẫn trực tiếp với ngoại lệ dành cho Bộ Quốc phòng tại Khoản 4 Điều 14.",
      distractorMap: {
        0: "Sai vì nhận định (III) xóa bỏ ngoại lệ dành cho dữ liệu thuộc Bộ Quốc phòng tại Khoản 4 Điều 14 và bỏ sót (II).",
        1: "Sai vì (II) và (III) mâu thuẫn trực tiếp nhau về dữ liệu Bộ Quốc phòng, đồng thời bỏ sót (I).",
        3: "Sai vì (III) sai quy định loại trừ Bộ Quốc phòng và bỏ sót (IV) đúng về 3 nội dung kiểm toán dữ liệu."
      },
      memoryTip: "Đ13–Đ14 NĐ 278: Giám sát trừ 4 khối (Đảng, QH, MTTQ, BQP tự giám sát/phối hợp); Kiểm toán dữ liệu do BCA chủ trì TRỪ BỘ QUỐC PHÒNG; 3 trụ kiểm toán = Tuân thủ + Chất lượng + Năng lực quản trị."
    },
    {
      id: "V2B-116",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Tỉnh X đang quản lý 01 cơ sở dữ liệu nằm trong Phụ lục II Nghị định số 278/2025/NĐ-CP và 04 cơ sở dữ liệu dùng chung địa phương không thuộc Phụ lục I, II. Theo Điều 15 Nghị định số 278/2025/NĐ-CP, việc đánh giá, xếp hạng và công bố kết quả hằng năm đối với 05 cơ sở dữ liệu này được thực hiện như thế nào?",
      options: [
        "Ủy ban nhân dân tỉnh X tự ban hành Bộ chỉ số riêng theo đặc thù địa phương và công bố xếp hạng cả 05 cơ sở dữ liệu trên Cổng thông tin điện tử tỉnh theo 04 mức Xuất sắc, Tốt, Khá và Không đạt",
        "Bộ Công an trực tiếp đánh giá độc lập và công bố xếp hạng toàn bộ cả 05 cơ sở dữ liệu trên Cổng dữ liệu quốc gia; kết quả xếp hạng chỉ mang tính tham khảo kỹ thuật, không dùng làm căn cứ thi đua hay điều chỉnh đầu tư công",
        "Sở Khoa học và Công nghệ tỉnh X đánh giá 01 cơ sở dữ liệu thuộc Phụ lục II gửi Bộ Công an phê duyệt, còn 04 cơ sở dữ liệu địa phương được miễn xếp hạng hằng năm vì không thuộc danh mục bắt buộc của trung ương",
        "Bộ Công an ban hành Bộ chỉ số và công bố xếp hạng 01 CSDL thuộc Phụ lục II trên Cổng dữ liệu quốc gia; tỉnh X dựa trên Bộ chỉ số của Bộ Công an đánh giá, công bố 04 CSDL còn lại theo 03 loại A, B, C làm căn cứ đầu tư công và thi đua"
      ],
      answer: 3,
      citation: "Khoản 3, 4, 5, 6 và 7 Điều 15 Nghị định số 278/2025/NĐ-CP",
      explanation: "Điều 15 NĐ 278/2025/NĐ-CP phân định rõ: Bộ Công an ban hành Bộ chỉ số xếp hạng kết nối, chia sẻ dữ liệu và công bố kết quả xếp hạng hằng năm trên Cổng DLQG đối với các CSDL thuộc Phụ lục I, II (Khoản 6). Các bộ, CQTW, địa phương tự đánh giá dựa trên Bộ chỉ số của Bộ Công an và công bố đối với các CSDL thuộc phạm vi quản lý ngoài Phụ lục I, II (Khoản 7). Xếp loại gồm 03 loại A (Xuất sắc), B (Đạt yêu cầu), C (Không đạt yêu cầu) và là căn cứ điều chỉnh kế hoạch đầu tư công, NSNN, thi đua khen thưởng (Khoản 3, 4, 5).",
      distractorMap: {
        0: "Sai vì địa phương phải dùng Bộ chỉ số của Bộ Công an ban hành (không tự đặt bộ chỉ số riêng) và thang xếp hạng chỉ có 03 loại A, B, C.",
        1: "Sai vì Bộ Công an chỉ công bố CSDL thuộc Phụ lục I, II (không ôm cả 04 CSDL địa phương) và kết quả xếp hạng là căn cứ quan trọng điều chỉnh đầu tư công, NSNN và xét thi đua.",
        2: "Sai vì 04 CSDL địa phương không được miễn xếp hạng mà tỉnh X phải tự đánh giá, công bố dựa trên Bộ chỉ số của Bộ Công an."
      },
      memoryTip: "Đ15 NĐ 278: Xếp hạng hằng năm 03 loại A–B–C (căn cứ đầu tư công + thi đua); Phụ lục I, II → BCA công bố trên Cổng DLQG; CSDL khác → Bộ/Tỉnh tự đánh giá theo Bộ chỉ số của BCA."
    },
    {
      id: "V2B-117",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "luat-cu-moi",
      question: "Theo Điều 24 Nghị định số 278/2025/NĐ-CP, lộ trình chuyển tiếp chuẩn hóa dữ liệu và thống nhất thực hiện kết nối, chia sẻ dữ liệu bắt buộc thông qua Nền tảng chia sẻ, điều phối dữ liệu quy định hai mốc thời hạn bắt buộc nào?",
      options: [
        "Chuẩn hóa, ban hành danh mục đối với CSDL tại Phụ lục I trước ngày 31/12/2025; hoàn thành chuẩn hóa CSDL còn lại và thống nhất kết nối bắt buộc qua Nền tảng chia sẻ, điều phối dữ liệu chậm nhất ngày 31/12/2026",
        "Chuẩn hóa, ban hành danh mục đối với các CSDL tại Phụ lục I trước ngày 30/6/2026; hoàn thành chuẩn hóa toàn bộ CSDL tại Phụ lục II và thống nhất kết nối qua Nền tảng chia sẻ, điều phối dữ liệu chậm nhất ngày 31/12/2027",
        "Chuẩn hóa toàn bộ CSDL quốc gia và chuyên ngành tại cả Phụ lục I và Phụ lục II trước ngày 31/12/2025; riêng các cơ sở dữ liệu dùng chung cấp tỉnh được gia hạn kết nối qua Nền tảng đến hết ngày 31/12/2028",
        "Hoàn thành kết nối bắt buộc đối với các CSDL thuộc Bộ Công an trước ngày 31/12/2025; các bộ, cơ quan ngang bộ và địa phương khác hoàn thành chuẩn hóa dữ liệu chủ chuyên ngành trước ngày 01/7/2027"
      ],
      answer: 0,
      citation: "Khoản 1, Khoản 2 và Khoản 3 Điều 24 Nghị định số 278/2025/NĐ-CP",
      explanation: "Điều 24 NĐ 278/2025/NĐ-CP ấn định 02 mốc thời hạn chuyển tiếp rõ ràng: (1) Trước ngày 31/12/2025 đối với các CSDL trọng điểm ưu tiên tại Phụ lục I (Khoản 1); (2) Trước ngày 31/12/2026 hoàn thành chuẩn hóa các CSDL, HTTT còn lại và chậm nhất đến ngày 31/12/2026 việc kết nối, chia sẻ dữ liệu bắt buộc trong hệ thống chính trị thực hiện thống nhất qua Nền tảng chia sẻ, điều phối dữ liệu (Khoản 2, 3).",
      distractorMap: {
        1: "Sai cả hai mốc thời hạn khi đẩy lùi sang 30/6/2026 và 31/12/2027 so với mốc 31/12/2025 và 31/12/2026 của Điều 24.",
        2: "Sai vì Phụ lục II không bị ép hoàn thành trước 31/12/2025 và không có quy định gia hạn đến 31/12/2028 cho cấp tỉnh.",
        3: "Sai vì phân kỳ không chia theo khối Bộ Công an với bộ khác mà chia theo Phụ lục I (trước 31/12/2025) và phần còn lại (trước/chậm nhất 31/12/2026)."
      },
      memoryTip: "Đ24 NĐ 278: Phụ lục I (13 CSDL trọng điểm) → trước 31/12/2025; Phần còn lại & thống nhất toàn hệ thống qua NDOP → chậm nhất 31/12/2026!"
    },
    {
      id: "V2B-118",
      round: 2,
      tier: "danh-do",
      docId: "DOC16",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Khoản 1 Điều 21 và Phụ lục I Nghị định số 278/2025/NĐ-CP, nhận định nào sau đây phản ánh ĐÚNG về thời điểm ban hành danh mục dữ liệu dùng chung và phân công chủ quản các cơ sở dữ liệu trọng điểm ưu tiên?",
      options: [
        "Danh mục dữ liệu dùng chung chỉ ban hành sau khi nghiệm thu đưa hệ thống vào vận hành; Cơ sở dữ liệu quốc gia về An sinh xã hội thuộc Bộ Y tế và Cơ sở dữ liệu về Kiểm soát tài sản, thu nhập thuộc Bộ Tài chính",
        "Danh mục dữ liệu dùng chung được ban hành ngay từ giai đoạn thiết kế cơ sở; Phụ lục I gồm 13 CSDL trọng điểm, trong đó CSDLQG về Đất đai thuộc Bộ NN&MT, An sinh xã hội thuộc Bộ Nội vụ và Kiểm soát tài sản, thu nhập thuộc Thanh tra Chính phủ",
        "Danh mục dữ liệu dùng chung được ban hành tại bước thiết kế bản vẽ thi công; Phụ lục I gồm 16 CSDL trọng điểm, trong đó CSDL tổ chức Đảng, đảng viên, CBCCVC thuộc Bộ Nội vụ và CSDL về Hộ tịch điện tử thuộc Bộ Công an",
        "Danh mục dữ liệu dùng chung được ban hành sau khi hoàn tất kiểm toán dữ liệu lần đầu; Phụ lục I gồm 10 CSDL trọng điểm, trong đó CSDLQG về Xử lý vi phạm hành chính thuộc Bộ Công an và CSDL Hàng hóa thuộc Bộ Tài chính"
      ],
      answer: 1,
      citation: "Khoản 1 Điều 21 và Phụ lục I Nghị định số 278/2025/NĐ-CP",
      explanation: "Khoản 1 Điều 21 yêu cầu bộ, CQTW, địa phương chủ trì, phối hợp Bộ Công an ban hành danh mục dữ liệu dùng chung (ngay từ giai đoạn thiết kế cơ sở). Phụ lục I liệt kê đúng 13 CSDL trọng điểm ưu tiên, gồm: CSDLQG Đất đai (Bộ Nông nghiệp và Môi trường), An sinh xã hội (Bộ Nội vụ), Kiểm soát tài sản, thu nhập (Thanh tra Chính phủ), Hộ tịch điện tử & Xử lý VPHC (Bộ Tư pháp), Hàng hóa (Bộ Công Thương), Tổ chức Đảng, đảng viên, CBCCVC (Văn phòng Trung ương Đảng)...",
      distractorMap: {
        0: "Sai cả thời điểm ban hành danh mục (phải từ thiết kế cơ sở) lẫn chủ quản An sinh xã hội (Bộ Nội vụ) và Kiểm soát tài sản, thu nhập (Thanh tra Chính phủ).",
        2: "Sai số lượng (13 chứ không phải 16), thời điểm ban hành và chủ quản CSDL tổ chức Đảng/đảng viên/CBCCVC (VP Trung ương Đảng) cùng Hộ tịch điện tử (Bộ Tư pháp).",
        3: "Sai thời điểm ban hành, số lượng (13 CSDL) và chủ quản tại Phụ lục I (Xử lý VPHC tại Phụ lục I ghi Bộ Tư pháp; Hàng hóa thuộc Bộ Công Thương)."
      },
      memoryTip: "Đ21 k1 + PL I NĐ 278: Danh mục DL dùng chung có ngay từ THIẾT KẾ CƠ SỞ; PL I có 13 CSDL (An sinh XH = Bộ Nội vụ; Kiểm soát tài sản = TTCP; Tổ chức Đảng/CBCCVC = VPTW Đảng)."
    },
    {
      id: "V2B-119",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Mục IV Chương I Quyết định số 2439/QĐ-TTg ngày 04/11/2025, 05 nguyên tắc chung định hướng xây dựng và triển khai Khung kiến trúc dữ liệu quốc gia, Khung quản trị, quản lý dữ liệu quốc gia và Từ điển dữ liệu dùng chung bao gồm những nội dung cốt lõi nào?",
      options: [
        "Tập trung hóa tuyệt đối dữ liệu tại cấp trung ương; hạn chế sử dụng nền tảng mã nguồn mở; miễn kiểm toán đối với dữ liệu địa phương; chia sẻ theo cơ chế thỏa thuận song phương; ưu tiên lưu trữ ngoại tuyến",
        "Độc lập hoàn toàn với Khung kiến trúc tổng thể quốc gia số; ưu tiên thuê trọn gói hạ tầng đám mây nước ngoài; tách biệt bảo mật khỏi giai đoạn thiết kế; chia sẻ dữ liệu có thu phí nội bộ; chuẩn hóa tự nguyện",
        "Tuân thủ pháp luật; phù hợp Khung kiến trúc tổng thể quốc gia số và cấp bộ, tỉnh; ứng dụng nền tảng mở, công nghệ hiện đại coi dữ liệu là tài nguyên chủ đạo; bảo đảm an ninh an toàn theo thiết kế; chia sẻ bắt buộc, minh bạch",
        "Phân tán dữ liệu chủ cho từng địa phương tự định danh; chỉ số hóa hồ sơ giấy hành chính; loại trừ dữ liệu phi cấu trúc khỏi kiến trúc; chỉ chia sẻ dữ liệu mở không chứa mã định danh; không kết nối chuẩn quốc tế"
      ],
      answer: 2,
      citation: "Mục IV Chương I Khung ban hành kèm theo Quyết định số 2439/QĐ-TTg",
      explanation: "Mục IV Chương I QĐ 2439/QĐ-TTg xác lập đúng 05 nguyên tắc chung: (1) Tuân thủ pháp luật; (2) Phù hợp với Khung kiến trúc tổng thể quốc gia số, Khung kiến trúc số cấp bộ, cấp tỉnh; (3) Ứng dụng nền tảng mở, công nghệ hiện đại, dữ liệu là tài nguyên số chủ đạo để hình thành kinh tế dữ liệu; (4) Bảo đảm an ninh, an toàn dữ liệu (thống nhất security by design), bảo vệ dữ liệu cá nhân và BMNN; (5) Chia sẻ dữ liệu theo hướng bắt buộc, minh bạch, kiểm soát trách nhiệm và hành vi.",
      distractorMap: {
        0: "Sai hoàn toàn vì trái ngược với nguyên tắc nền tảng mở, chia sẻ bắt buộc không phụ thuộc thỏa thuận riêng và kiểm toán dữ liệu định kỳ.",
        1: "Sai vì QĐ 2439 yêu cầu phù hợp với Khung kiến trúc tổng thể quốc gia số và áp dụng bảo mật ngay từ thiết kế (security by design).",
        3: "Sai vì dữ liệu chủ quản lý thống nhất từ trung ương đến địa phương, bao quát cả dữ liệu phi cấu trúc và bảo đảm tương thích chuẩn quốc tế."
      },
      memoryTip: "Mục IV Ch.I QĐ 2439 (5 nguyên tắc): Pháp luật – Khung QGS – Nền tảng mở/Kinh tế DL – Security by design – Chia sẻ bắt buộc, minh bạch."
    },
    {
      id: "V2B-120",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC12"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Mục II.1 Chương II Quyết định số 2439/QĐ-TTg về nguyên tắc của Khung kiến trúc dữ liệu quốc gia, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Thu thập dữ liệu một lần duy nhất và bảo đảm một nguồn dữ liệu gốc duy nhất do một chủ thể tạo lập, quản lý, chịu trách nhiệm nhằm hạn chế trùng lặp và tăng độ tin cậy",
        "Các quy trình nghiệp vụ, thủ tục hành chính làm phát sinh hoặc thay đổi dữ liệu chủ thuộc danh mục CSDLQG phải hoàn thành bước cập nhật vào Cơ sở dữ liệu tổng hợp quốc gia để thông tin chứa bởi dữ liệu chủ đó có giá trị pháp lý",
        "Các cơ quan, tổ chức thực hiện nguyên tắc lưu trữ dữ liệu ở mức tối thiểu cần thiết phù hợp chức năng, nhiệm vụ và tối thiểu hóa các khâu trung gian trong quá trình kết nối dữ liệu",
        "Các cơ quan địa phương được khuyến khích sao chép và lưu trữ toàn bộ dữ liệu gốc của tất cả bộ, ngành trung ương tại kho nội bộ để dự phòng tối đa, không cần thực hiện lưu trữ lịch sử hay hủy dữ liệu khi hết hạn sử dụng"
      ],
      answer: 3,
      citation: "Mục II.1 Chương II Khung ban hành kèm theo Quyết định số 2439/QĐ-TTg",
      explanation: "Mục II.1.b và II.1.d Chương II QĐ 2439/QĐ-TTg quy định nguyên tắc LƯU TRỮ DỮ LIỆU TỐI THIỂU (chỉ lưu ở mức tối thiểu cần thiết phù hợp chức năng, nhiệm vụ để tiết kiệm tài nguyên) và khi kết thúc sử dụng phải LƯU TRỮ LỊCH SỬ HOẶC HỦY DỮ LIỆU theo quy định pháp luật. Do đó khuyến khích sao lưu tràn lan và không hủy dữ liệu là hoàn toàn sai.",
      distractorMap: {
        0: "Đúng theo Mục II.1.a Chương II về hai nguyên tắc 'Thu thập dữ liệu một lần' và 'Một nguồn dữ liệu gốc duy nhất'.",
        1: "Đúng theo Mục II.1.a Chương II về vai trò của CSDL tổng hợp quốc gia trong xác lập giá trị pháp lý của dữ liệu chủ khi cập nhật qua TTHC.",
        2: "Đúng theo Mục II.1.b và II.1.c Chương II về nguyên tắc 'Lưu trữ dữ liệu tối thiểu' và 'Tối thiểu hóa trung gian kết nối dữ liệu'."
      },
      memoryTip: "Mục II.1 Ch.II QĐ 2439: Lưu trữ TỐI THIỂU + Tối thiểu hóa trung gian + Hết dùng phải LƯU LỊCH SỬ hoặc HỦY; cập nhật vào CSDLTHQG để dữ liệu chủ có GIÁ TRỊ PHÁP LÝ!"
    },
    {
      id: "V2B-121",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét Sơ đồ tổng quát và Sơ đồ logic luồng chia sẻ, điều phối dữ liệu quốc gia tại Mục III.1 và III.2 Chương II Quyết định số 2439/QĐ-TTg:\n(I) Nền tảng chia sẻ, điều phối dữ liệu quốc gia (NDOP) cung cấp bốn thành phần chính: Tích hợp dữ liệu quốc gia, Phân phối dữ liệu quốc gia, Chia sẻ dữ liệu quốc gia và thành phần bảo mật điểm kết nối AGN (Agent Node).\n(II) Thành phần Tích hợp dữ liệu quốc gia của NDOP thu thập, tích hợp dữ liệu từ cơ quan chủ quản về CSDL tổng hợp quốc gia theo thời gian thực hoặc định kỳ; còn Phân phối dữ liệu quốc gia phân phối từ CSDL tổng hợp quốc gia đến cơ quan sử dụng theo yêu cầu hoặc chủ động.\n(III) Các nền tảng tích hợp, chia sẻ dữ liệu hiện hữu như VDXP và LGSP được giữ nguyên kiến trúc cũ, không phải nâng cấp để tương thích Khung kiến trúc dữ liệu quốc gia.\n(IV) Nền tảng cấp bộ, ngành, địa phương (LDOP) có các thành phần chức năng tương tự NDOP và trao đổi dữ liệu với NDOP thông qua thành phần bảo mật điểm kết nối AGN.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng"
      ],
      answer: 0,
      citation: "Mục III.1.c và Mục III.2.b Chương II Khung ban hành kèm theo Quyết định số 2439/QĐ-TTg",
      explanation: "(I), (II), (IV) đúng nguyên văn Mục III.2.b Chương II. (III) SAI vì Mục III.1.c Chương II yêu cầu rõ: Các nền tảng tích hợp, chia sẻ dữ liệu của Văn phòng Chính phủ (VDXP), các cơ quan trực thuộc Chính phủ và UBND cấp tỉnh (LGSP) CẦN ĐƯỢC NÂNG CẤP về kiến trúc để phù hợp với Khung kiến trúc dữ liệu quốc gia.",
      distractorMap: {
        1: "Sai vì nhận định (III) trái Mục III.1.c yêu cầu nâng cấp VDXP và LGSP, đồng thời bỏ sót nhận định đúng (IV).",
        2: "Sai vì nhận định (III) phủ nhận yêu cầu nâng cấp kiến trúc VDXP/LGSP và bỏ sót nhận định đúng (II).",
        3: "Sai vì nhận định (III) không đúng quy định nâng cấp LGSP/VDXP và bỏ sót nhận định đúng (I)."
      },
      memoryTip: "Mục III.1–2 Ch.II QĐ 2439: NDOP gồm 4 mảnh (Tích hợp + Phân phối + Chia sẻ + AGN); LDOP nối NDOP qua AGN; VDXP & LGSP PHẢI NÂNG CẤP kiến trúc!"
    },
    {
      id: "V2B-122",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Mục III.3 và Mục III.5.b Chương II Quyết định số 2439/QĐ-TTg, 06 miền dữ liệu cơ bản (cơ sở dữ liệu lõi) được ưu tiên phát triển đến năm 2030 tại Trung tâm dữ liệu quốc gia gồm những miền nào và miền nào giữ vai trò trung tâm?",
      options: [
        "Gồm Tài chính, Thuế, Ngân hàng, Giáo dục, Y tế và Thương mại điện tử; trong đó miền dữ liệu Tài chính giữ vai trò trung tâm kết nối các miền khác theo Thông tư 08/2025/TT-BKHCN",
        "Gồm Con người, Tổ chức, Tài sản, Địa chính, Địa chỉ và Nền địa lý; trong đó miền dữ liệu Con người giữ vai trò trung tâm và mô hình logic tham chiếu Thông tư số 08/2025/TT-BCA",
        "Gồm Dân cư, Doanh nghiệp, Đất đai, Giao thông, Môi trường và An ninh quốc phòng; trong đó miền dữ liệu Đất đai giữ vai trò trung tâm định vị toàn bộ thực thể theo Thông tư 08/2025/TT-BTP",
        "Gồm Con người, Doanh nghiệp, Thủ tục hành chính, Ngân sách, Tài sản công và Bản đồ số; trong đó miền dữ liệu Thủ tục hành chính giữ vai trò trung tâm điều phối dịch vụ công toàn quốc"
      ],
      answer: 1,
      citation: "Mục III.3 và Mục III.5.b Chương II Khung ban hành kèm theo Quyết định số 2439/QĐ-TTg",
      explanation: "Mục III.3 và III.5.b Chương II QĐ 2439/QĐ-TTg quy định rõ 06 miền dữ liệu cơ bản/CSDL lõi ưu tiên phát triển đến năm 2030 tại TTDLQG là: (1) Con người (trung tâm), (2) Tổ chức, (3) Tài sản, (4) Địa chính, (5) Địa chỉ, (6) Nền địa lý; mô hình logic được mô tả trong Thông tư số 08/2025/TT-BCA của Bộ Công an.",
      distractorMap: {
        0: "Sai vì liệt kê các lĩnh vực chuyên ngành thay vì 06 miền dữ liệu lõi và trích sai văn bản quy chuẩn (phải là Thông tư 08/2025/TT-BCA).",
        2: "Sai tên các miền dữ liệu lõi và sai miền trung tâm (Con người là trung tâm, không phải Đất đai).",
        3: "Sai vì Thủ tục hành chính và Ngân sách không nằm trong 06 miền dữ liệu cơ bản (Con người – Tổ chức – Tài sản – Địa chính – Địa chỉ – Nền địa lý)."
      },
      memoryTip: "6 miền DL lõi đến 2030 (QĐ 2439): CON NGƯỜI (trung tâm) – Tổ chức – Tài sản – Địa chính – Địa chỉ – Nền địa lý (TT 08/2025/TT-BCA)."
    },
    {
      id: "V2B-123",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Mục III.3.c và Mục III.3.đ Chương II Khung ban hành kèm theo Quyết định số 2439/QĐ-TTg, thành phần của Mô hình dữ liệu cơ bản về \"tài sản\" và Mô hình dữ liệu về \"địa chỉ\" được cấu trúc như thế nào?",
      options: [
        "Mô hình dữ liệu tài sản chỉ gồm 02 nhóm là bất động sản và động sản, không bao gồm quyền sở hữu công nghiệp hay quyền tác giả; còn mô hình dữ liệu địa chỉ chỉ gồm 03 thành phần là Địa chỉ hành chính, Mã bưu chính và Tọa độ không gian",
        "Mô hình dữ liệu tài sản gồm 03 nhóm là đất đai, phương tiện giao thông và tiền gửi ngân hàng; còn mô hình dữ liệu địa chỉ chỉ quản lý đến cấp xã/phường mà không có thành phần Căn hộ, Mã địa chỉ số hay Thông tin dẫn đường theo làn",
        "Mô hình dữ liệu tài sản gồm 04 nhóm: bất động sản, động sản, tài sản vô hình (quyền giống cây trồng, sở hữu công nghiệp, quyền tác giả) và tài sản khác (di sản văn hóa); mô hình địa chỉ gồm 07 thành phần (từ Mã địa chỉ số đến Tọa độ không gian)",
        "Mô hình dữ liệu tài sản xếp toàn bộ di sản văn hóa và quyền sở hữu trí tuệ vào nhóm bất động sản gắn liền với đất; còn mô hình dữ liệu địa chỉ tách riêng Thông tin dẫn đường sang Mô hình dữ liệu địa chính cùng với số thửa đất"
      ],
      answer: 2,
      citation: "Mục III.3.c và Mục III.3.đ Chương II Khung ban hành kèm theo Quyết định số 2439/QĐ-TTg",
      explanation: "Mục III.3.c Chương II (Hình 6) cấu trúc Mô hình dữ liệu về tài sản gồm 04 nhóm: Bất động sản, Động sản, Tài sản vô hình (quyền giống cây trồng, quyền sở hữu công nghiệp, quyền tác giả và quyền liên quan) và Tài sản khác (như di sản văn hóa xác lập sở hữu riêng, sở hữu chung). Mục III.3.đ Chương II (Hình 8) cấu trúc Mô hình dữ liệu về địa chỉ gồm 07 thành phần: Mã địa chỉ số, Địa chỉ hành chính, Địa chỉ chi tiết, Mã bưu chính, Căn hộ, Thông tin dẫn đường (biển báo, độ rộng, làn đường, tốc độ...) và Tọa độ không gian (kinh độ, vĩ độ).",
      distractorMap: {
        0: "Sai vì bỏ sót nhóm Tài sản vô hình và Tài sản khác trong Mô hình dữ liệu tài sản, đồng thời bỏ sót 04 thành phần của Mô hình dữ liệu địa chỉ.",
        1: "Sai vì Mô hình dữ liệu tài sản không phân chia theo 'tiền gửi ngân hàng' và Mô hình địa chỉ có đầy đủ Căn hộ, Mã địa chỉ số và Thông tin dẫn đường.",
        3: "Sai vì di sản văn hóa thuộc Tài sản khác, quyền sở hữu trí tuệ thuộc Tài sản vô hình, còn Thông tin dẫn đường thuộc Mô hình địa chỉ chứ không thuộc địa chính."
      },
      memoryTip: "QĐ 2439 Hình 6 & 8: Tài sản = 4 nhóm (BĐS, Động sản, Vô hình [SHTT], Khác [di sản VH]); Địa chỉ = 7 thành phần (Mã ĐCS, Hành chính, Chi tiết, Bưu chính, Căn hộ, Dẫn đường, Tọa độ)!"
    },
    {
      id: "V2B-124",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sở KH&CN tỉnh X đang thiết kế kiến trúc triển khai cho 04 nhóm dữ liệu: (1) Danh mục dùng chung và Từ điển dữ liệu; (2) Dữ liệu giao dịch chuyên ngành phục vụ giải quyết dịch vụ công; (3) Dữ liệu tổng hợp phục vụ thống kê, phân tích; (4) Dữ liệu chủ hỗn hợp từ cả phần mềm thương mại và phần mềm nội bộ. Theo Mục IV.5.b và IV.6.d Chương II Quyết định số 2439/QĐ-TTg, phương án lựa chọn mô hình triển khai và tần suất đồng bộ nào ĐÚNG khuyến nghị?",
      options: [
        "Áp dụng Mô hình tập trung cho cả bốn nhóm dữ liệu để bảo đảm một đầu mối duy nhất quản lý chất lượng; đồng bộ toàn bộ dữ liệu giao dịch và dữ liệu thống kê về CSDL tổng hợp quốc gia theo định kỳ hằng tháng",
        "Áp dụng Mô hình phân quyền toàn bộ cho Danh mục dùng chung và Từ điển dữ liệu; áp dụng Mô hình tập trung cho Dữ liệu giao dịch chuyên ngành và Dữ liệu mở; đồng bộ dữ liệu dịch vụ công theo định kỳ hằng tuần",
        "Áp dụng Mô hình phân quyền một phần cho Dữ liệu tổng hợp và Dữ liệu giao dịch chuyên ngành; áp dụng Mô hình phân quyền toàn bộ cho Từ điển dữ liệu; đồng bộ dữ liệu thống kê, phân tích theo thời gian thực",
        "Mô hình tập trung cho Danh mục dùng chung/Từ điển; Mô hình phân quyền toàn bộ cho Dữ liệu giao dịch và Tổng hợp; Mô hình phân quyền một phần cho Dữ liệu chủ hỗn hợp; đồng bộ DVC theo thời gian thực và thống kê hằng ngày"
      ],
      answer: 3,
      citation: "Mục IV.5.b và Mục IV.6.d Chương II Khung ban hành kèm theo Quyết định số 2439/QĐ-TTg",
      explanation: "Bảng khuyến nghị tại Mục IV.6.d Chương II nêu rõ: Mô hình 01 (Quản lý tập trung) khuyến nghị cho Siêu dữ liệu/từ điển và Danh mục dùng chung (KHÔNG khuyến nghị cho dữ liệu giao dịch, tổng hợp, dữ liệu mở); Mô hình 02 (Phân quyền toàn bộ) khuyến nghị cho Dữ liệu giao dịch/chuyên ngành, Dữ liệu tổng hợp và Dữ liệu mở; Mô hình 03 (Phân quyền một phần) khuyến nghị cho Dữ liệu chủ hỗn hợp gồm phần mềm thương mại và nội bộ. Mục IV.5.b quy định đồng bộ chủ động theo thời gian thực cho dữ liệu phục vụ DVC/CĐĐH và định kỳ hằng ngày cho thống kê, phân tích.",
      distractorMap: {
        0: "Sai vì Mô hình tập trung không được khuyến nghị cho dữ liệu giao dịch và dữ liệu tổng hợp, đồng thời tần suất đồng bộ không phải hằng tháng.",
        1: "Sai vì đảo ngược hoàn toàn khuyến nghị giữa Mô hình tập trung (dành cho từ điển, danh mục) với Mô hình phân quyền toàn bộ (dành cho giao dịch, dữ liệu mở).",
        2: "Sai vì Mô hình phân quyền một phần không khuyến nghị cho dữ liệu giao dịch, tổng hợp và dữ liệu thống kê phân tích chỉ cần đồng bộ định kỳ hằng ngày."
      },
      memoryTip: "Mục IV.6.d + IV.5.b QĐ 2439: Tập trung = Metadata/Danh mục; Phân quyền toàn bộ = Giao dịch/Tổng hợp/Mở; Phân quyền 1 phần = DL chủ hỗn hợp; Đồng bộ: DVC = Real-time, Thống kê = Hằng ngày!"
    },
    {
      id: "V2B-125",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC19"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét Kiến trúc an toàn dữ liệu 8 lớp tại Mục III.C.(5) Chương III Quyết định số 2439/QĐ-TTg:\n(I) Xác thực đa yếu tố (MFA) ở Lớp 3 áp dụng với tất cả tài khoản quản trị hệ thống, quản trị dữ liệu và người dùng truy cập dữ liệu thuộc cấp độ nhạy cảm từ cấp 4 trở lên.\n(II) Che giấu dữ liệu (Masking) ở Lớp 4 là bắt buộc đối với dữ liệu cá nhân ở cấp độ 3 trở lên và dữ liệu quan trọng, cốt lõi ở cấp độ 4 và 5; xử lý trong vùng an toàn (Confidential Computing/TEE) yêu cầu từ cấp độ nhạy cảm 4 trở lên.\n(III) Lớp 5 quy định đánh giá tuân thủ theo \"5 yếu tố an toàn\" gồm: Người dùng an toàn (Safe People), Mục đích sử dụng an toàn (Safe Projects), Dữ liệu phù hợp (Safe Data), Môi trường an toàn (Safe Settings) và Kết quả đầu ra an toàn (Safe Outputs).\n(IV) Truy vết dữ liệu (Data Lineage) ở Lớp 4 chỉ là khuyến nghị tự nguyện đối với các hệ thống chia sẻ, tích hợp dữ liệu và không cần kết nối SIEM/DAM.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng"
      ],
      answer: 0,
      citation: "Mục III.C.(5) Chương III Khung ban hành kèm theo Quyết định số 2439/QĐ-TTg",
      explanation: "(I), (II), (III) đúng nguyên văn Lớp 3, Lớp 4, Lớp 5 của Khung an toàn dữ liệu 8 lớp. (IV) SAI vì Truy vết dữ liệu (Data Lineage) là YÊU CẦU BẮT BUỘC đối với tất cả hệ thống có chức năng chia sẻ, tích hợp hoặc phân tích dữ liệu, và phải tổ chức tập trung hoặc tích hợp với giải pháp SIEM/DAM.",
      distractorMap: {
        1: "Sai vì nhận định (IV) biến yêu cầu bắt buộc về Data Lineage thành khuyến nghị tự nguyện và bỏ sót nhận định đúng (III).",
        2: "Sai vì nhận định (IV) sai tính bắt buộc của Data Lineage và bỏ sót nhận định đúng (II) về Masking và TEE.",
        3: "Sai vì nhận định (IV) sai về Data Lineage và bỏ sót nhận định đúng (I) về MFA."
      },
      memoryTip: "8 lớp ATDL (QĐ 2439): MFA & TEE từ cấp 4+; Masking từ cấp 3+ (cá nhân) & 4–5 (cốt lõi); Data Lineage BẮT BUỘC; Lớp 5 = 5 Safe (People, Projects, Data, Settings, Outputs)."
    },
    {
      id: "V2B-126",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC19"],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một kho dữ liệu tập trung cấp tỉnh xử lý dữ liệu cá nhân ở cấp độ nhạy cảm 3 và vừa xảy ra sự cố an toàn thông tin mức độ nghiêm trọng (cấp độ III). Theo Lớp 7 và Lớp 8 của Khung an toàn dữ liệu tại Mục III.C.(5) Chương III Quyết định số 2439/QĐ-TTg, yêu cầu kỹ thuật và phân định trách nhiệm báo cáo nào là ĐÚNG?",
      options: [
        "Hệ thống chưa phải triển khai SIEM và DLP vì mới ở cấp độ nhạy cảm 3; đơn vị vận hành dữ liệu chịu trách nhiệm pháp lý duy nhất về tính chính xác của báo cáo sự cố và gửi định kỳ vào cuối quý",
        "Phải triển khai SIEM, DLP, DAM (và Tokenization nếu dùng định danh cá nhân huấn luyện AI/mở); báo cáo ngay sự cố cấp độ III+, trong đó đơn vị vận hành lập gửi báo cáo, đơn vị sở hữu chịu trách nhiệm pháp lý",
        "Hệ thống chỉ cần triển khai DAM mà được miễn SIEM và Compliance Dashboard; đơn vị điều phối dữ liệu trực tiếp soạn thảo báo cáo và chịu trách nhiệm pháp lý thay hoàn toàn cho đơn vị sở hữu dữ liệu khi có sự cố",
        "Hệ thống không cần tích hợp các công cụ giám sát với nền tảng NDOP; khi có sự cố cấp độ III, đơn vị sở hữu dữ liệu chỉ cần lưu nhật ký nội bộ và tổng hợp vào báo cáo cuối năm thay vì báo cáo ngay"
      ],
      answer: 1,
      citation: "Lớp 7 và Lớp 8 Mục III.C.(5) Chương III Khung ban hành kèm theo Quyết định số 2439/QĐ-TTg",
      explanation: "Lớp 7 bắt buộc: SIEM đối với hệ thống xử lý dữ liệu từ cấp độ nhạy cảm 3 trở lên; DLP đối với dữ liệu chứa thông tin cá nhân/nhạy cảm/QP-AN/BMNN; DAM đối với hệ thống lưu trữ dữ liệu tập trung; Tokenization đối với định danh cá nhân khi huấn luyện AI hoặc dữ liệu mở; và tất cả phải tích hợp NDOP. Lớp 8 yêu cầu báo cáo NGAY khi có sự cố nghiêm trọng (cấp độ III trở lên), trong đó: đơn vị vận hành tổng hợp, gửi báo cáo; đơn vị sở hữu chịu trách nhiệm pháp lý về tính chính xác, đầy đủ; đơn vị điều phối tổng hợp, giám sát và đề xuất cải thiện.",
      distractorMap: {
        0: "Sai vì SIEM bắt buộc ngay từ cấp nhạy cảm 3+, DLP bắt buộc cho dữ liệu cá nhân, sự cố cấp độ III phải báo cáo ngay và đơn vị sở hữu chịu trách nhiệm pháp lý về tính chính xác.",
        2: "Sai vì không miễn SIEM/Compliance Dashboard và đơn vị sở hữu dữ liệu mới là chủ thể chịu trách nhiệm pháp lý về báo cáo, không phải đơn vị điều phối.",
        3: "Sai vì các công cụ Lớp 7 bắt buộc tích hợp NDOP và sự cố cấp độ III trở lên bắt buộc báo cáo ngay."
      },
      memoryTip: "Lớp 7–8 QĐ 2439: SIEM từ cấp 3+, DLP cho DL cá nhân, DAM cho kho tập trung; Báo cáo NGAY từ sự cố cấp III: Vận hành gửi – Sở hữu chịu trách nhiệm pháp lý – Điều phối tổng hợp!"
    },
    {
      id: "V2B-127",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét cấu trúc 04 lớp của Khung quản trị, quản lý dữ liệu quốc gia và mô hình tổ chức quản lý, vận hành dữ liệu tại Mục III Chương III Quyết định số 2439/QĐ-TTg:\n(I) Khung quản trị, quản lý dữ liệu quốc gia gồm 04 lớp: Lớp quản lý nhà nước về dữ liệu, Lớp quản trị dữ liệu, Lớp quản lý dữ liệu và Lớp vận hành dữ liệu.\n(II) Mô hình tổ chức tại Lớp quản trị dữ liệu gồm 05 bộ phận: Bộ phận tuân thủ, Bộ phận quản trị dữ liệu, Bộ phận kỹ thuật dữ liệu, Bộ phận tạo lập dữ liệu và Bộ phận đổi mới sáng tạo.\n(III) Bộ phận kỹ thuật dữ liệu trực tiếp quản trị, vận hành hạ tầng vỏ trạm (thiết bị CNTT, điện, làm mát), trực hệ thống 24/7, khắc phục sự cố và bảo đảm an ninh vật lý.\n(IV) Bộ phận đổi mới sáng tạo giữ chức năng thanh tra, kiểm tra, giải quyết khiếu nại, tố cáo và xử lý vi phạm pháp luật về dữ liệu.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng"
      ],
      answer: 2,
      citation: "Mục III.A–D và Mục III.B.(1) Chương III Khung ban hành kèm theo Quyết định số 2439/QĐ-TTg",
      explanation: "(I), (II), (III) đúng nguyên văn Mục III Chương III QĐ 2439/QĐ-TTg. (IV) SAI vì chức năng thanh tra, kiểm tra, giải quyết khiếu nại, tố cáo và xử lý vi phạm pháp luật về dữ liệu thuộc BỘ PHẬN TUÂN THỦ; còn Bộ phận đổi mới sáng tạo nghiên cứu, triển khai sản phẩm/dịch vụ trung gian dữ liệu, phân tích, sàn dữ liệu và thử nghiệm có kiểm soát.",
      distractorMap: {
        0: "Sai vì nhận định (IV) đánh tráo nhiệm vụ thanh tra, xử lý vi phạm của Bộ phận tuân thủ sang Bộ phận đổi mới sáng tạo và bỏ sót (III).",
        1: "Sai vì nhận định (IV) sai chức năng của Bộ phận đổi mới sáng tạo và bỏ sót (II).",
        3: "Sai vì nhận định (IV) gán nhầm chức năng của Bộ phận tuân thủ và bỏ sót (I)."
      },
      memoryTip: "Mục III Ch.III QĐ 2439: 4 lớp (QLNN – Quản trị – Quản lý – Vận hành); 5 bộ phận: Tuân thủ (thanh tra/xử lý vi phạm) – Quản trị – Kỹ thuật (vỏ trạm, trực 24/7) – Tạo lập – Đổi mới sáng tạo (sàn DL/sandbox)."
    },
    {
      id: "V2B-128",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Mục III.C.(1) và Mục III.C.(7) Chương III Quyết định số 2439/QĐ-TTg, 05 tiêu chí chất lượng dữ liệu tối thiểu và mô hình phân tầng lưu trữ theo tần suất truy cập trên nền tảng dữ liệu được quy định như thế nào?",
      options: [
        "Năm tiêu chí gồm Tính mở, Tính rẻ, Tính phân tán, Tính ẩn danh và Tính nén; lưu trữ phân làm hai tầng là tầng công khai và tầng lưu trữ ngoại tuyến bằng băng từ",
        "Năm tiêu chí gồm Tính đầy đủ, Tính bảo mật, Tính di động, Tính tương thích và Tính dự phòng; lưu trữ chia theo tầng dữ liệu thô, tầng dữ liệu mở và tầng dữ liệu bí mật nhà nước",
        "Năm tiêu chí gồm Tính chính xác, Tính tức thời, Tính tập trung, Tính mã hóa và Tính chia sẻ; lưu trữ chia theo tầng dữ liệu trung ương, tầng dữ liệu bộ ngành và tầng dữ liệu địa phương",
        "Năm tiêu chí gồm Tính đầy đủ, Tính nhất quán, Tính chính xác, Tính kịp thời và Tính duy nhất; lưu trữ theo tần suất truy cập gồm vùng Nóng (Hot), vùng Ấm (Warm) và vùng Lạnh (Cold)"
      ],
      answer: 3,
      citation: "Mục III.C.(1) và Mục III.C.(7) Chương III Khung ban hành kèm theo Quyết định số 2439/QĐ-TTg",
      explanation: "Mục III.C.(1) quy định Bộ tiêu chuẩn chất lượng dữ liệu quốc gia tối thiểu gồm 05 tiêu chí: Tính đầy đủ (Completeness), Tính nhất quán (Consistency), Tính chính xác (Accuracy), Tính kịp thời (Timeliness) và Tính duy nhất (Uniqueness). Mục III.C.(7) quy định tổ chức lưu trữ theo 3 tầng truy cập: vùng Nóng (Hot - truy cập cao, phản hồi tức thì), vùng Ấm (Warm - truy cập trung bình, báo cáo định kỳ) và vùng Lạnh (Cold - lịch sử, kiểm toán, dài hạn).",
      distractorMap: {
        0: "Sai hoàn toàn về cả 05 tiêu chí chất lượng dữ liệu lẫn mô hình phân tầng lưu trữ Hot/Warm/Cold.",
        1: "Sai vì trộn lẫn yêu cầu an toàn thông tin vào 05 tiêu chí chất lượng dữ liệu và nhầm tầng xử lý dữ liệu (raw/refined/curated/analytic-ready) với tầng truy cập.",
        2: "Sai vì không đúng 05 tiêu chí chất lượng chuẩn quốc tế trong QĐ 2439 và nhầm phân cấp hành chính với tầng lưu trữ theo tần suất truy cập."
      },
      memoryTip: "Mục III.C.(1)&(7) QĐ 2439: 5 tiêu chí chất lượng = Đầy đủ – Nhất quán – Chính xác – Kịp thời – Duy nhất; 3 tầng truy cập = Nóng (Hot) – Ấm (Warm) – Lạnh (Cold)."
    },
    {
      id: "V2B-129",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sở KH&CN tỉnh X đang thiết kế Kho dữ liệu tập trung, các kho dữ liệu chuyên biệt (Data Mart) và hệ thống dịch vụ dữ liệu phục vụ chỉ đạo, điều hành. Theo Mục III.C.(9) và Mục III.C.(12) Chương III Quyết định số 2439/QĐ-TTg, phương án thiết kế kỹ thuật nào sau đây đáp ứng ĐÚNG quy định?",
      options: [
        "Tổng hợp chỉ tiêu bằng ETL/ELT lưu theo thời gian, đơn vị, lĩnh vực hỗ trợ OLAP; tổ chức Data Mart theo miền, cơ cấu tổ chức hoặc nghiệp vụ; dịch vụ dữ liệu gồm 06 thành phần (Consumption Layer, BI, Consumption Channels, Data API, Data Search, Data Streaming)",
        "Tổng hợp chỉ tiêu thủ công trên bảng tính rời không cần quy trình quản lý thay đổi (change management); Data Mart chỉ được phép tổ chức duy nhất theo cơ cấu phòng ban hành chính và không cần tuân thủ mô hình dữ liệu logic thống nhất của kho dữ liệu",
        "Chỉ sử dụng kho dữ liệu để lưu trữ sao lưu thụ động không kết nối công cụ Business Intelligence hay bảng điều khiển; dịch vụ dữ liệu chỉ giới hạn ở giao diện lập trình Data API tĩnh mà không hỗ trợ kênh truyền dữ liệu thời gian thực (Data Streaming)",
        "Cho phép mọi đơn vị nghiệp vụ tự thay đổi công thức tính toán chỉ tiêu phân tích trực tiếp trên Data Mart mà không cần ghi nhận truy vết nguồn gốc dữ liệu (data lineage) từ báo cáo ngược về nguồn dữ liệu ban đầu"
      ],
      answer: 0,
      citation: "Mục III.C.(9) và Mục III.C.(12) Chương III Khung ban hành kèm theo Quyết định số 2439/QĐ-TTg",
      explanation: "Mục III.C.(9) Chương III quy định: tổng hợp chỉ tiêu trong kho dữ liệu sử dụng công cụ ETL/ELT, lưu theo thời gian/đơn vị/lĩnh vực hỗ trợ phân tích đa chiều OLAP, kiểm soát thay đổi qua change management và bảo đảm truy vết data lineage từ báo cáo đến nguồn gốc; Data Mart có thể tổ chức theo miền (domain-based), cơ cấu tổ chức (department-based) hoặc nghiệp vụ (subject-oriented). Mục III.C.(12) quy định dịch vụ dữ liệu gồm đúng 06 thành phần (Consumption Layer – Semantic Model, Business Intelligence, Consumption Channels, Data API, Data Search, Data Streaming Channel).",
      distractorMap: {
        1: "Sai vì thay đổi cấu trúc/logic chỉ tiêu bắt buộc qua quy trình quản lý thay đổi (change management) và Data Mart có 03 cách tổ chức phải tuân thủ mô hình logic, vật lý thống nhất.",
        2: "Sai vì kho dữ liệu là trung tâm phục vụ BI/dashboard/dự báo và dịch vụ dữ liệu bao gồm cả Data Streaming Channel thời gian thực.",
        3: "Sai vì hệ thống phân tích bắt buộc có công cụ kiểm soát truy vết dữ liệu từ báo cáo đến nguồn gốc ban đầu (data lineage)."
      },
      memoryTip: "Mục III.C.(9)&(12) QĐ 2439: Kho DL = ETL/ELT + OLAP + Data Lineage; Data Mart = 3 hướng (Domain / Department / Subject); Dịch vụ DL = 6 thành phần (Semantic, BI, Channels, API, Search, Streaming)!"
    },
    {
      id: "V2B-130",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Mục III.2 và III.3 Chương IV Quyết định số 2439/QĐ-TTg về Hệ thống Từ điển dữ liệu dùng chung, khẳng định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Quy trình quản lý vòng đời từ vựng gồm 04 bước: Khởi tạo/Đề xuất, Xây dựng/Rà soát sơ bộ, Tham vấn/Lấy ý kiến liên ngành và Phê duyệt/Đăng ký công khai trên Hệ thống Từ điển",
        "Phiên bản Phụ (Minor Release) phát hành định kỳ 06 tháng một lần và thay đổi toàn diện cả Bộ từ vựng cốt lõi lẫn kiến trúc kỹ thuật ngay trong năm phát hành phiên bản chính",
        "Phiên bản Chính (Major Release) được phát hành theo chu kỳ 03 năm, bao gồm việc cập nhật toàn diện cả Bộ từ vựng cốt lõi và kiến trúc kỹ thuật của Hệ thống Từ điển dữ liệu dùng chung",
        "Các phiên bản cũ của Từ điển dữ liệu dùng chung được duy trì trong một khoảng thời gian xác định để hỗ trợ các hệ thống chưa kịp cập nhật và được đánh giá định kỳ hằng năm hoặc khi có nhu cầu"
      ],
      answer: 1,
      citation: "Mục III.3 Chương IV Khung ban hành kèm theo Quyết định số 2439/QĐ-TTg",
      explanation: "Mục III.3 Chương IV quy định: Phiên bản Phụ (Minor Release) có thể phát hành chu kỳ 12 THÁNG (KHÔNG cùng năm với phiên bản chính) và CHỈ cập nhật nội dung liên quan đến các lĩnh vực chuyên ngành (Domains) và các bảng mã — không được thay đổi toàn diện Bộ từ vựng cốt lõi và kiến trúc kỹ thuật (đó là phạm vi của Major Release chu kỳ 3 năm).",
      distractorMap: {
        0: "Đúng theo quy trình quản lý vòng đời từ vựng gồm 4 bước tại Mục III.3 Chương IV.",
        2: "Đúng theo cơ chế phát hành Phiên bản Chính (Major Release) chu kỳ 3 năm tại Mục III.3 Chương IV.",
        3: "Đúng theo quy định về quản lý thay đổi (duy trì phiên bản cũ trong thời gian xác định) và đánh giá định kỳ hằng năm tại Mục III.3 Chương IV."
      },
      memoryTip: "Mục III.3 Ch.IV QĐ 2439: Major Release = 3 NĂM (cốt lõi + kiến trúc); Minor Release = 12 THÁNG (không trùng năm Major, chỉ Domains + bảng mã)!"
    },
    {
      id: "V2B-131",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: [],
      moduleId: "HP3",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Mục III.5 và Mục IV Chương IV Quyết định số 2439/QĐ-TTg, cấu trúc mô tả từng thuật ngữ và trình tự các bước xây dựng Từ điển dữ liệu dùng chung được quy định như thế nào?",
      options: [
        "Mỗi thuật ngữ mô tả bằng 15 thành phần kỹ thuật thuần túy không cần định nghĩa nghiệp vụ; quy trình xây dựng gồm 04 bước là Thu thập, Mã hóa, Lưu trữ và Kiểm toán",
        "Mỗi thuật ngữ mô tả bằng 20 thành phần chia đều hai nhóm; quy trình xây dựng gồm 05 bước từ Thiết kế cơ sở dữ liệu vật lý trước rồi mới rà soát nhu cầu nghiệp vụ ở bước cuối",
        "Mỗi thuật ngữ mô tả bằng 25 thành phần gồm 14 định nghĩa nghiệp vụ và 11 định nghĩa kỹ thuật (tuân thủ chuẩn ISO/IEC 11179, ISO/IEC 11404, W3C RDF/OWL...); quy trình xây dựng gồm 06 bước từ Phân tích đến Quản trị",
        "Mỗi thuật ngữ chỉ cần 05 thành phần bắt buộc gồm tên tiếng Việt, kiểu dữ liệu, độ dài, đơn vị tạo lập và mã API; quy trình xây dựng gồm 07 bước do từng sở chuyên ngành tự công bố độc lập"
      ],
      answer: 2,
      citation: "Mục III.5 và Mục IV Chương IV Khung ban hành kèm theo Quyết định số 2439/QĐ-TTg",
      explanation: "Mục III.5 Chương IV quy định chi tiết 25 thành phần mô tả từng thuật ngữ chia làm 2 nhóm: Định nghĩa nghiệp vụ (14 thành phần từ mục 1 đến 14) và Định nghĩa kỹ thuật (11 thành phần từ mục 15 đến 25), dẫn chiếu các chuẩn quốc tế như ISO/IEC 11179, ISO/IEC 11404, ISO 8601, ISO 639-1, W3C RDF/OWL. Mục IV quy định đúng 06 bước xây dựng Từ điển dữ liệu: (1) Phân tích → (2) Chuẩn hóa → (3) Mô hình hóa → (4) Xác thực → (5) Công bố → (6) Quản trị.",
      distractorMap: {
        0: "Sai số thành phần mô tả (phải là 25 thành phần gồm cả nghiệp vụ và kỹ thuật) và sai trình tự 06 bước xây dựng Từ điển.",
        1: "Sai số lượng thành phần (không phải 20 chia đều) và đảo ngược logic xây dựng (Phân tích nghiệp vụ là bước 1, không phải bước cuối).",
        3: "Sai vì cắt giảm từ 25 thành phần xuống 05 thành phần và sai quy trình 06 bước công bố tập trung trên cổng Từ điển dữ liệu dùng chung."
      },
      memoryTip: "Mục III.5 & IV Ch.IV QĐ 2439: 25 thành phần (14 Nghiệp vụ + 11 Kỹ thuật); 6 bước xây Từ điển: Phân tích → Chuẩn hóa → Mô hình hóa → Xác thực → Công bố → Quản trị."
    },
    {
      id: "V2B-132",
      round: 2,
      tier: "danh-do",
      docId: "DOC17",
      relatedDocIds: ["DOC16"],
      moduleId: "HP3",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét Phụ lục Danh mục dữ liệu dùng chung quốc gia và Mục IV.4 Chương II Quyết định số 2439/QĐ-TTg:\n(I) Mục I Phụ lục quy định 03 loại Dữ liệu chủ quốc gia là Con người, Tổ chức và Địa điểm, cả ba đều do Bộ Công an là cơ quan thực hiện.\n(II) Mã quản lý duy nhất tương ứng của 03 loại dữ liệu chủ quốc gia lần lượt là Số định danh cá nhân, Số định danh của cơ quan/tổ chức và Mã định danh địa điểm (tọa độ thể hiện trên hệ quy chiếu quốc gia VN-2000).\n(III) Khi xây dựng, cập nhật, chuẩn hóa dữ liệu, các cơ quan phân loại dữ liệu theo 08 tiêu chí phân loại (gồm cấu trúc dữ liệu, mức độ quan trọng, bảo vệ dữ liệu cá nhân, bí mật nhà nước, bí mật kinh doanh...); riêng tài nguyên phi cấu trúc có thể tham khảo chuẩn Dublin Core 1.1 hoặc TCVN 7980-1:2024.\n(IV) Trong Mục II Phụ lục, toàn bộ 171 danh mục dùng chung quốc gia đều thuộc quyền chủ quản duy nhất của Bộ Công an và Bộ Khoa học và Công nghệ.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng"
      ],
      answer: 3,
      citation: "Mục IV.4 Chương II và Mục I, II Phụ lục Quyết định số 2439/QĐ-TTg",
      explanation: "(I), (II) đúng theo Mục I Phụ lục QĐ 2439 (3 loại dữ liệu chủ quốc gia đều do Bộ Công an thực hiện, địa điểm dùng hệ tọa độ VN-2000); (III) đúng theo bảng 8 tiêu chí phân loại dữ liệu và ghi chú Dublin Core 1.1 / TCVN 7980-1:2024 tại Mục IV.4 Chương II. (IV) SAI vì 171 danh mục dùng chung quốc gia ở Mục II Phụ lục được phân công cho nhiều bộ, ngành chủ quản (Bộ Công an, GD&ĐT, KH&CN, NN&MT, Nội vụ, Tài chính, Tư pháp, Xây dựng, Y tế, NHNN, TANDTC).",
      distractorMap: {
        0: "Sai vì nhận định (IV) gom nhầm cả 171 danh mục dùng chung quốc gia về 02 bộ trong khi có tới 11 bộ/ngành/cơ quan chủ quản và bỏ sót (III).",
        1: "Sai vì nhận định (IV) sai phân công chủ quản 171 danh mục dùng chung và bỏ sót (II).",
        2: "Sai vì nhận định (IV) không đúng với bảng phân công Mục II Phụ lục và bỏ sót (I)."
      },
      memoryTip: "Phụ lục QĐ 2439: 3 DL chủ QG (Con người – Tổ chức – Địa điểm/VN-2000) đều do BỘ CÔNG AN; 171 danh mục dùng chung phân cho 11 bộ/cơ quan; 8 tiêu chí phân loại (phi cấu trúc: Dublin Core 1.1 / TCVN 7980-1:2024)."
    },
    {
      id: "V2B-133",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC19", "DOC20"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "luat-cu-moi",
      question: "Theo Điều 44 Luật An ninh mạng số 116/2025/QH15 (thông qua ngày 10/12/2025), thời điểm có hiệu lực thi hành và phạm vi thay thế các đạo luật trước đây được quy định như thế nào?",
      options: [
        "Có hiệu lực từ ngày 01/7/2026; đồng thời làm hết hiệu lực cả Luật An toàn thông tin mạng số 86/2015/QH13 (đã sửa đổi) và Luật An ninh mạng số 24/2018/QH14",
        "Có hiệu lực từ ngày 01/01/2026; chỉ thay thế Luật An ninh mạng số 24/2018/QH14, còn Luật An toàn thông tin mạng số 86/2015/QH13 vẫn giữ hiệu lực độc lập đến hết năm 2027",
        "Có hiệu lực từ ngày 01/7/2026; chỉ bãi bỏ các chương về mật mã dân sự của Luật An toàn thông tin mạng số 86/2015/QH13 và giữ nguyên các điều về cấp độ hệ thống thông tin",
        "Có hiệu lực từ ngày 19/8/2026 trùng ngày ban hành các nghị định hướng dẫn; đồng thời bãi bỏ cả Luật Giao dịch điện tử năm 2023 và Luật An ninh mạng số 24/2018/QH14"
      ],
      answer: 0,
      citation: "Điều 44 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điều 44 Luật An ninh mạng số 116/2025/QH15 đánh dấu bước hợp nhất pháp lý lớn: Luật có hiệu lực thi hành từ ngày 01/7/2026; kể từ ngày này, cả Luật An toàn thông tin mạng số 86/2015/QH13 (sửa đổi theo Luật 35/2018/QH14) và Luật An ninh mạng số 24/2018/QH14 cùng hết hiệu lực.",
      distractorMap: {
        1: "Sai ngày hiệu lực (01/7/2026, không phải 01/01/2026) và sai phạm vi bãi bỏ (Luật ATTTM 2015 cũng hết hiệu lực hoàn toàn).",
        2: "Sai vì toàn bộ Luật ATTTM 2015 hết hiệu lực từ 01/7/2026; Điều 43 đồng loạt thay cụm từ 'an toàn thông tin mạng' bằng 'an ninh mạng' trong 17 luật liên quan.",
        3: "Sai ngày hiệu lực (19/8/2026 là ngày hiệu lực của NĐ 331 và NĐ 333) và Luật Giao dịch điện tử 2023 chỉ được sửa cụm từ tại Khoản 8 Điều 43 chứ không bị bãi bỏ."
      },
      memoryTip: "Đ44 Luật 116/2025 (Hợp nhất 2 trong 1): Hiệu lực 01/7/2026 → KHAI TỬ CẢ Luật ATTTM 2015 VÀ Luật ANM 2018!"
    },
    {
      id: "V2B-134",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điều 1 và Điều 2 Luật An ninh mạng số 116/2025/QH15, nhóm đối tượng áp dụng mới được bổ sung và khái niệm \"Phần cứng độc hại\" được quy định chính xác như thế nào?",
      options: [
        "Chỉ áp dụng cho công dân Việt Nam và pháp nhân có trụ sở chính tại Việt Nam; phần cứng độc hại là mọi linh kiện điện tử cũ hỏng phát sinh lỗi kỹ thuật làm suy giảm hiệu năng máy chủ trong quá trình vận hành",
        "Áp dụng cả với người gốc Việt Nam chưa xác định quốc tịch sinh sống tại Việt Nam đã cấp GCN căn cước; phần cứng độc hại là bộ phận vật lý thiết kế có chủ đích hoặc gắn thêm ngoài cấu thành chuẩn để thu thập trái phép, phá hoại",
        "Chỉ áp dụng cho người nước ngoài đã có thẻ thường trú tại Việt Nam từ 02 năm trở lên; phần cứng độc hại là phần mềm nhúng có mã nguồn đóng cài đặt sẵn trên thiết bị mạng chưa được cấp chứng nhận hợp quy",
        "Áp dụng đối với mọi công dân nước ngoài truy cập Internet toàn cầu dù không liên quan đến Việt Nam; phần cứng độc hại là thiết bị phát sóng vô tuyến điện chưa được cấp phép tần số theo pháp luật viễn thông"
      ],
      answer: 1,
      citation: "Điểm b Khoản 2 Điều 1 và Khoản 10 Điều 2 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điểm b Khoản 2 Điều 1 Luật 116/2025 mở rộng đối tượng áp dụng bao gồm cả người gốc Việt Nam chưa xác định được quốc tịch đang sinh sống tại Việt Nam đã được cấp giấy chứng nhận căn cước (đồng bộ với Luật Căn cước 2023). Khoản 10 Điều 2 bổ sung định nghĩa 'Phần cứng độc hại' là các bộ phận vật lý được thiết kế có chủ đích hoặc gắn thêm ngoài cấu thành của phần cứng tiêu chuẩn nhằm thu thập thông tin, dữ liệu trái phép hoặc can thiệp, gây ngừng trệ, tê liệt, phá hoại hệ thống.",
      distractorMap: {
        0: "Sai vì bỏ sót tổ chức, cá nhân nước ngoài liên quan đến ANM tại Việt Nam và hiểu sai phần cứng độc hại thành linh kiện cũ hỏng tự nhiên.",
        2: "Sai điều kiện đối tượng áp dụng và nhầm lẫn giữa phần cứng vật lý với phần mềm nhúng mã nguồn đóng.",
        3: "Sai phạm vi thẩm quyền tài phán (phải tại Việt Nam hoặc trực tiếp tham gia/liên quan đến bảo vệ ANM, kinh doanh sản phẩm dịch vụ ANM tại Việt Nam) và sai khái niệm phần cứng độc hại."
      },
      memoryTip: "Đ1–Đ2 Luật 116/2025: Đối tượng mới = người gốc VN chưa xác định quốc tịch có GCN căn cước; Phần cứng độc hại = bộ phận VẬT LÝ thiết kế có chủ đích/gắn thêm!"
    },
    {
      id: "V2B-135",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 5 và Điều 6 Luật An ninh mạng số 116/2025/QH15 về các biện pháp bảo vệ an ninh mạng và hợp tác quốc tế về an ninh mạng, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Biện pháp bảo vệ an ninh mạng bao gồm cả việc phong tỏa, hạn chế hoạt động, đình chỉ, tạm đình chỉ hoặc yêu cầu ngừng hoạt động của hệ thống thông tin và thu hồi tên miền theo quy định của pháp luật",
        "Chính phủ quy định chi tiết nội dung, trình tự, thủ tục, thẩm quyền áp dụng các biện pháp bảo vệ an ninh mạng, trừ biện pháp khởi tố, điều tra, truy tố, xét xử theo Bộ luật Tố tụng hình sự và biện pháp khác theo pháp luật an ninh quốc gia, xử lý vi phạm hành chính",
        "Ủy ban nhân dân cấp tỉnh và các bộ, ngành khác được toàn quyền ký kết, triển khai các chương trình hợp tác quốc tế về an ninh mạng trong phạm vi quản lý rồi báo cáo tổng hợp cho Bộ Công an vào cuối năm",
        "Bộ Công an chịu trách nhiệm trước Chính phủ chủ trì, phối hợp thực hiện hợp tác quốc tế về an ninh mạng; trường hợp liên quan trách nhiệm nhiều bộ, ngành do Thủ tướng Chính phủ quyết định"
      ],
      answer: 2,
      citation: "Điều 5 và Khoản 3 Điều 6 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điểm đ Khoản 3 Điều 6 Luật 116/2025 quy định bắt buộc: Hoạt động hợp tác quốc tế về an ninh mạng của Bộ, ngành khác, của địa phương PHẢI CÓ VĂN BẢN THAM GIA Ý KIẾN CỦA BỘ CÔNG AN TRƯỚC KHI TRIỂN KHAI — không được tự triển khai rồi mới báo cáo cuối năm.",
      distractorMap: {
        0: "Đúng theo Điểm m Khoản 1 Điều 5 liệt kê biện pháp phong tỏa, đình chỉ HTTT và thu hồi tên miền.",
        1: "Đúng theo Khoản 2 Điều 5 về hai nhóm biện pháp (điểm n và điểm o) nằm ngoài phạm vi Chính phủ quy định chi tiết.",
        3: "Đúng theo Điểm a và Điểm d Khoản 3 Điều 6 về trách nhiệm chủ trì của Bộ Công an và thẩm quyền quyết định của Thủ tướng Chính phủ."
      },
      memoryTip: "Đ6 k3đ Luật 116/2025: Bộ/ngành khác & địa phương hợp tác quốc tế về ANM → BẮT BUỘC có văn bản tham gia ý kiến của BỘ CÔNG AN TRƯỚC KHI TRIỂN KHAI!"
    },
    {
      id: "V2B-136",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các hành vi bị nghiêm cấm về an ninh mạng được quy định tại Điều 7 Luật An ninh mạng số 116/2025/QH15:\n(I) Sử dụng trí tuệ nhân tạo hoặc công nghệ mới để giả mạo video, hình ảnh, giọng nói của người khác trái quy định của pháp luật.\n(II) Làm giả, lưu hành, trộm cắp, mua bán, thu thập, trao đổi trái phép thông tin thẻ tín dụng, tài khoản ngân hàng, tài sản mã hóa, tài sản số của người khác.\n(III) Tiết lộ thông tin về sản phẩm mật mã dân sự, thông tin khách hàng sử dụng hợp pháp sản phẩm mật mã dân sự; sử dụng, kinh doanh sản phẩm mật mã dân sự không rõ nguồn gốc.\n(IV) Chỉ nghiêm cấm phát tán thư rác và tin nhắn rác, không bao gồm hành vi phát tán cuộc gọi rác vì đã được điều chỉnh riêng tại pháp luật viễn thông.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng"
      ],
      answer: 3,
      citation: "Điểm c, e, g Khoản 2 và Khoản 4 Điều 7 Luật An ninh mạng số 116/2025/QH15",
      explanation: "(I) đúng theo Điểm g Khoản 2 Điều 7 (bổ sung mới chế tài deepfake AI); (II) đúng theo Điểm e Khoản 2 Điều 7 (bổ sung tài sản mã hóa, tài sản số); (III) đúng theo Điểm c Khoản 2 Điều 7 (tích hợp từ Luật ATTTM). (IV) SAI vì Khoản 4 Điều 7 nghiêm cấm phát tán CẢ thư rác, tin nhắn rác VÀ CUỘC GỌI RÁC.",
      distractorMap: {
        0: "Sai vì nhận định (IV) loại trừ sai hành vi phát tán cuộc gọi rác khỏi Khoản 4 Điều 7 và bỏ sót (III).",
        1: "Sai vì nhận định (IV) sai nội dung Khoản 4 Điều 7 và bỏ sót (II).",
        2: "Sai vì nhận định (IV) trái Khoản 4 Điều 7 và bỏ sót (I) về hành vi dùng AI giả mạo."
      },
      memoryTip: "Đ7 Luật 116/2025 (Điểm mới): Cấm Deepfake AI (k2g) + Tài sản mã hóa/tài sản số (k2e) + Mật mã dân sự không rõ nguồn gốc (k2c) + Thư/Tin nhắn/CUỘC GỌI RÁC (k4)!"
    },
    {
      id: "V2B-137",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Khoản 1 Điều 8 và Khoản 4 Điều 9 Luật An ninh mạng số 116/2025/QH15, tiêu chí phân biệt tổn hại của hệ thống thông tin Cấp độ 3, Cấp độ 4, Cấp độ 5 và thẩm quyền lập, quyết định Danh mục hệ thống thông tin quan trọng về an ninh quốc gia được quy định như thế nào?",
      options: [
        "Cấp 3 có thể tổn hại tới ANQG; Cấp 4 tổn hại nghiêm trọng tới ANQG; Cấp 5 tổn hại đặc biệt nghiêm trọng tới ANQG; Bộ Công an chủ trì lập Danh mục HTTT quan trọng về ANQG trình Thủ tướng Chính phủ quyết định",
        "Cấp 3 chỉ tổn hại lợi ích công cộng chưa tác động ANQG; Cấp 4 tổn hại tới ANQG; Cấp 5 tổn hại nghiêm trọng tới ANQG; Bộ Khoa học và Công nghệ chủ trì lập Danh mục trình Chính phủ ban hành bằng Nghị định",
        "Cấp 3 tổn hại nghiêm trọng trật tự an toàn xã hội nhưng không liên quan quyền cá nhân; Cấp 4 và Cấp 5 đều mặc định là HTTT quan trọng về ANQG do Bộ trưởng Bộ Công an trực tiếp ký quyết định ban hành Danh mục",
        "Cấp 3, Cấp 4 và Cấp 5 được phân chia duy nhất theo tổng mức đầu tư ngân sách của dự án CNTT; Ủy ban nhân dân cấp tỉnh quyết định Danh mục HTTT quan trọng về ANQG trên địa bàn quản lý của mình"
      ],
      answer: 0,
      citation: "Khoản 1 Điều 8 và Khoản 1, Khoản 4 Điều 9 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 1 Điều 8 phân nấc tổn hại với an ninh quốc gia rất sắc nét: Cấp 3 làm tổn hại tới ANQG (hoặc đặc biệt nghiêm trọng quyền tổ chức/cá nhân, nghiêm trọng lợi ích công cộng, tổn hại/nghiêm trọng TTATXH); Cấp 4 làm tổn hại NGHIÊM TRỌNG tới ANQG (hoặc đặc biệt nghiêm trọng lợi ích công cộng/TTATXH); Cấp 5 làm tổn hại ĐẶC BIỆT NGHIÊM TRỌNG tới ANQG. Khoản 4 Điều 9 giao Bộ Công an chủ trì lập, trình Thủ tướng Chính phủ xem xét, quyết định Danh mục HTTT quan trọng về ANQG.",
      distractorMap: {
        1: "Sai bậc tổn hại với ANQG (ngay Cấp 3 đã có thể làm tổn hại tới ANQG) và sai cơ quan lập, quyết định Danh mục (Bộ Công an trình Thủ tướng).",
        2: "Sai vì Cấp 3 vẫn bao gồm tổn hại đặc biệt nghiêm trọng tới quyền tổ chức, cá nhân; chỉ Cấp 5 mặc định là HTTT quan trọng về ANQG và do Thủ tướng quyết định Danh mục.",
        3: "Sai vì phân loại cấp độ căn cứ mức độ tổn hại (không theo tổng mức đầu tư) và UBND cấp tỉnh không có thẩm quyền quyết định Danh mục HTTT quan trọng về ANQG."
      },
      memoryTip: "Đ8–Đ9 Luật 116/2025: Bậc ANQG: Cấp 3 = Tổn hại → Cấp 4 = Nghiêm trọng → Cấp 5 = Đặc biệt nghiêm trọng; Danh mục ANQG: BCA lập → THỦ TƯỚNG quyết định!"
    },
    {
      id: "V2B-138",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các quy định về phòng, chống gián điệp mạng và bảo vệ bí mật nhà nước, bí mật công tác, bí mật kinh doanh, bí mật cá nhân, bí mật gia đình và đời sống riêng tư trên không gian mạng tại Điều 15 Luật An ninh mạng số 116/2025/QH15:\n(I) Hành vi cố ý thay đổi, hủy bỏ hoặc làm vô hiệu hóa biện pháp kỹ thuật bảo vệ các loại bí mật nêu trên và hành vi cố ý nghe, ghi âm, ghi hình trái phép các cuộc đàm thoại đều thuộc Khoản 1 Điều 15.\n(II) Bộ Công an có trách nhiệm kiểm tra an ninh mạng đối với thiết bị, sản phẩm, dịch vụ thông tin liên lạc, thiết bị kỹ thuật số, thiết bị điện tử trước khi đưa vào sử dụng trong hệ thống thông tin quan trọng về an ninh quốc gia (trừ hệ thống quân sự, cơ yếu).\n(III) Ban Cơ yếu Chính phủ thực hiện trách nhiệm tại Khoản 4 Điều 15 đối với hệ thống thông tin cơ yếu thuộc Ban và tổ chức thực hiện quy định pháp luật về sử dụng mật mã bảo vệ bí mật nhà nước lưu trữ, trao đổi trên không gian mạng.\n(IV) Chủ quản hệ thống thông tin chỉ phải bảo vệ thông tin thuộc bí mật nhà nước, còn bí mật công tác, bí mật kinh doanh và đời sống riêng tư không thuộc trách nhiệm phòng ngừa, gỡ bỏ trên hệ thống của chủ quản.\nTổ hợp nhận định nào sau đây là ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (III) và (IV) là đúng quy định pháp luật",
        "Chỉ có các nhận định (I), (II) và (III) là đúng",
        "Chỉ có các nhận định (II), (III) và (IV) là đúng quy định pháp luật",
        "Chỉ có các nhận định (I), (II) và (IV) là đúng quy định pháp luật"
      ],
      answer: 1,
      citation: "Khoản 1, Khoản 2, Điểm b Khoản 4 và Khoản 6 Điều 15 Luật An ninh mạng số 116/2025/QH15",
      explanation: "(I) đúng theo điểm c và điểm đ Khoản 1 Điều 15; (II) đúng theo điểm b Khoản 4 Điều 15; (III) đúng theo Khoản 6 Điều 15 (tương tự Bộ Quốc phòng thực hiện Khoản 4 đối với HTTT quân sự tại Khoản 5). (IV) SAI vì điểm b Khoản 2 Điều 15 bắt buộc chủ quản HTTT triển khai biện pháp quản lý, kỹ thuật phòng ngừa, phát hiện, ngăn chặn và kịp thời gỡ bỏ thông tin liên quan đến hành vi gián điệp mạng, xâm phạm cả bí mật nhà nước, bí mật công tác, bí mật kinh doanh, bí mật cá nhân, bí mật gia đình và đời sống riêng tư.",
      distractorMap: {
        0: "Sai vì nhận định (IV) thu hẹp sai phạm vi trách nhiệm của chủ quản tại điểm b Khoản 2 Điều 15 và bỏ sót nhận định đúng (II).",
        2: "Sai vì nhận định (IV) trái với điểm b Khoản 2 Điều 15 và bỏ sót nhận định đúng (I).",
        3: "Sai vì nhận định (IV) loại trừ sai bí mật công tác, kinh doanh, đời sống riêng tư khỏi trách nhiệm chủ quản và bỏ sót nhận định đúng (III)."
      },
      memoryTip: "Đ15 Luật 116/2025: Chủ quản bảo vệ ĐỦ 6 nhóm bí mật (NN, công tác, kinh doanh, cá nhân, gia đình, riêng tư); BCA kiểm tra thiết bị trước khi đưa vào HTTT QG ANQG; Ban Cơ yếu phụ trách mật mã BMNN!"
    },
    {
      id: "V2B-139",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC12"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Sở KH&CN tỉnh X triển khai kế hoạch bảo vệ an ninh mạng nội bộ và xây dựng phương án bảo đảm an ninh dữ liệu cho kho dữ liệu dùng chung có kết nối chia sẻ, chuyển dữ liệu xuyên biên giới phục vụ hợp tác khoa học. Theo Điều 23 và Điều 26 Luật An ninh mạng số 116/2025/QH15, trách nhiệm người đứng đầu và các nội dung cốt lõi về bảo đảm an ninh dữ liệu được quy định như thế nào?",
      options: [
        "Chỉ bộ phận kỹ thuật CNTT chịu trách nhiệm bảo vệ an ninh mạng mà không gắn trách nhiệm người đứng đầu; bảo đảm an ninh dữ liệu chỉ dùng mật mã cơ yếu, cấm sử dụng mật mã dân sự và không kiểm soát nhân sự xử lý dữ liệu",
        "Công an tỉnh X trực tiếp ban hành quy chế dùng mạng nội bộ thay Sở KH&CN tỉnh X; nội dung bảo đảm an ninh dữ liệu chỉ áp dụng cho dữ liệu mật, không bao gồm kiểm tra, đánh giá chuyển dữ liệu xuyên biên giới hay đánh giá rủi ro định kỳ",
        "Người đứng đầu cơ quan chịu trách nhiệm triển khai bảo vệ ANM thuộc quyền quản lý; bảo đảm an ninh dữ liệu gồm chính sách/quy trình, tiêu chuẩn/quy chuẩn, mật mã cơ yếu và dân sự, kiểm soát nhân sự, đánh giá rủi ro định kỳ và kiểm tra chuyển dữ liệu xuyên biên giới",
        "Người đứng đầu chỉ chịu trách nhiệm khi xảy ra sự cố nghiêm trọng gây mất bí mật nhà nước; việc bảo đảm an ninh dữ liệu tại kho dữ liệu dùng chung chỉ gồm sao lưu dự phòng kỹ thuật, còn chuyển dữ liệu xuyên biên giới không thuộc phạm vi Điều 26"
      ],
      answer: 2,
      citation: "Khoản 1, Khoản 2 Điều 23 và Khoản 1, Khoản 2 Điều 26 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 2 Điều 23 Luật 116/2025 quy định rõ Người đứng đầu cơ quan, tổ chức có trách nhiệm triển khai hoạt động bảo vệ an ninh mạng thuộc quyền quản lý (xây dựng quy chế dùng mạng nội bộ/Internet, phương án ANM, bồi dưỡng kiến thức, bảo vệ ANM trong cung cấp dịch vụ công...). Điều 26 (điều mới về Bảo đảm an ninh dữ liệu) xác định 06 nhóm nội dung cốt lõi tại điểm a–e Khoản 2: (a) chính sách, quy trình; (b) biện pháp, tiêu chuẩn, quy chuẩn kỹ thuật ANM; (c) mật mã cơ yếu VÀ mật mã dân sự; (d) cơ chế kiểm soát chặt chẽ nhân sự trực tiếp xử lý dữ liệu; (đ) kiểm tra, đánh giá rủi ro định kỳ; (e) kiểm tra, đánh giá chuyển dữ liệu xuyên biên giới và điều kiện an ninh dữ liệu trong HTTT quan trọng về ANQG, CSDL, trung tâm dữ liệu, hệ thống lưu trữ dữ liệu.",
      distractorMap: {
        0: "Sai vì Khoản 2 Điều 23 gắn trực tiếp trách nhiệm cho người đứng đầu, còn Điều 26 cho phép dùng cả mật mã cơ yếu lẫn mật mã dân sự và bắt buộc kiểm soát nhân sự.",
        1: "Sai vì chủ quản cơ quan tự xây dựng quy chế sử dụng mạng nội bộ theo Điều 23, và điểm đ, e Khoản 2 Điều 26 bao gồm cả đánh giá rủi ro định kỳ lẫn chuyển dữ liệu xuyên biên giới.",
        3: "Sai vì trách nhiệm của người đứng đầu tại Điều 23 là thường xuyên xuyên suốt từ phòng ngừa đến vận hành, và điểm e Khoản 2 Điều 26 quy định trực tiếp việc kiểm tra chuyển dữ liệu xuyên biên giới."
      },
      memoryTip: "Đ23 & Đ26 Luật 116/2025: Người đứng đầu chịu trách nhiệm triển khai; An ninh dữ liệu (Đ26 mới) = Chính sách + TC/QCVN + Mật mã (cơ yếu & dân sự) + Kiểm soát nhân sự + Đánh giá rủi ro định kỳ + Chuyển dữ liệu xuyên biên giới!"
    },
    {
      id: "V2B-140",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điều 12 Luật An ninh mạng số 116/2025/QH15, việc kiểm tra an ninh mạng đối với hệ thống thông tin KHÔNG thuộc Danh mục hệ thống thông tin quan trọng về an ninh quốc gia được thực hiện trong trường hợp nào và đối với những đối tượng nào?",
      options: [
        "Thực hiện định kỳ 06 tháng một lần đối với mọi doanh nghiệp dân sự; đối tượng kiểm tra chỉ gồm tường lửa biên và mã nguồn trang thông tin điện tử công khai, kết quả được công bố rộng rãi trên báo chí",
        "Thực hiện bất cứ khi nào có đơn phản ánh ẩn danh của người dùng Internet; đối tượng kiểm tra chỉ bao gồm thiết bị máy chủ vật lý đặt tại trung tâm dữ liệu, không kiểm tra biện pháp bảo vệ bí mật nhà nước",
        "Chỉ thực hiện khi có quyết định khởi tố vụ án hình sự của Viện kiểm sát nhân dân tối cao; đối tượng kiểm tra chỉ gồm dữ liệu tài chính kế toán và hợp đồng thuê dịch vụ công nghệ thông tin của tổ chức",
        "Thực hiện khi có hành vi tội phạm mạng, tấn công mạng, khủng bố mạng, gián điệp mạng hoặc khi chủ quản đề nghị; kiểm tra phần cứng/phần mềm/thiết bị số, thông tin lưu trữ/xử lý/truyền đưa và biện pháp bảo vệ bí mật nhà nước, kết quả được bảo mật"
      ],
      answer: 3,
      citation: "Điều 12 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 1 Điều 12 quy định đúng 02 căn cứ kiểm tra ANM đối với HTTT không thuộc Danh mục quan trọng về ANQG: (a) Khi có hành vi tại các khoản 12, 13, 14, 15 Điều 2 (tội phạm mạng, tấn công mạng, khủng bố mạng, gián điệp mạng); (b) Khi có đề nghị của chủ quản HTTT. Khoản 2 liệt kê 03 đối tượng kiểm tra (phần cứng/phần mềm/thiết bị số; thông tin lưu trữ/xử lý/truyền đưa; biện pháp bảo vệ BMNN). Khoản 4 quy định kết quả kiểm tra được bảo mật.",
      distractorMap: {
        0: "Sai căn cứ kiểm tra (không phải định kỳ 06 tháng bắt buộc mọi DN), thiếu đối tượng và sai chế độ bảo mật kết quả kiểm tra.",
        1: "Sai căn cứ kiểm tra và bỏ sót 02 đối tượng quan trọng là thông tin lưu trữ/truyền đưa và biện pháp bảo vệ bí mật nhà nước.",
        2: "Sai vì không đòi hỏi phải có quyết định khởi tố của VKSND tối cao mới được kiểm tra an ninh mạng, và sai đối tượng kiểm tra."
      },
      memoryTip: "Đ12 Luật 116/2025 (HTTT không thuộc ANQG): 2 căn cứ (Tội phạm/Tấn công/Khủng bố/Gián điệp mạng HOẶC Chủ quản đề nghị) + 3 đối tượng + Kết quả BẢO MẬT!"
    },
    {
      id: "V2B-141",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Một nền tảng dịch vụ giá trị gia tăng trên không gian mạng tiếp nhận đăng ký tài khoản của người dùng là trẻ em và phát hiện xuất hiện các nhóm chia sẻ nội dung gây nguy hại cho trẻ em. Theo Điều 16 Luật An ninh mạng số 116/2025/QH15, quy định về đăng ký tài khoản cho trẻ em và nghĩa vụ xử lý của doanh nghiệp cung cấp dịch vụ là gì?",
      options: [
        "Cha, mẹ hoặc người giám hộ đăng ký tài khoản bằng thông tin của chính cha, mẹ hoặc người giám hộ và giám sát nội dung trẻ em truy cập; doanh nghiệp kiểm soát, ngăn chặn, xóa bỏ nội dung nguy hại, triển khai hệ thống kỹ thuật hỗ trợ và thông báo Bộ Công an",
        "Trẻ em từ đủ 12 tuổi được tự đăng ký tài khoản bằng giấy khai sinh mà không cần thông tin người giám hộ; doanh nghiệp chỉ xóa bỏ nội dung xâm hại trẻ em sau khi có bản án có hiệu lực pháp luật của Tòa án",
        "Trẻ em bị cấm hoàn toàn việc tiếp cận thông tin và tham gia hoạt động giải trí trên không gian mạng dưới mọi hình thức; doanh nghiệp chỉ cần gửi cảnh báo bằng thư điện tử cho phụ huynh mà không cần báo cơ quan công an",
        "Nhà trường trực tiếp đăng ký và quản lý tài khoản dịch vụ giá trị gia tăng thay cho cha mẹ trẻ em; doanh nghiệp chỉ có trách nhiệm lưu giữ nhật ký truy cập để cung cấp khi có yêu cầu điều tra chứ không phải chủ động ngăn chặn"
      ],
      answer: 0,
      citation: "Khoản 1, Khoản 2 và Khoản 3 Điều 16 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 2 Điều 16 Luật 116/2025 quy định rất mới và cụ thể: Trẻ em sử dụng dịch vụ giá trị gia tăng trên không gian mạng thì cha, mẹ hoặc người giám hộ theo pháp luật dân sự đăng ký tài khoản BẰNG THÔNG TIN CỦA CHA, MẸ HOẶC NGƯỜI GIÁM HỘ và có trách nhiệm giám sát, quản lý nội dung trẻ em truy cập, đăng tải, chia sẻ. Khoản 3 buộc doanh nghiệp kiểm soát nội dung, ngăn chặn chia sẻ và xóa bỏ nội dung nguy hại/xâm hại trẻ em, triển khai hệ thống kỹ thuật hỗ trợ và kịp thời thông báo, phối hợp lực lượng chuyên trách thuộc Bộ Công an.",
      distractorMap: {
        1: "Sai vì Luật không quy định mốc tự đăng ký 12 tuổi và doanh nghiệp phải chủ động ngăn chặn, xóa bỏ ngay chứ không chờ bản án của Tòa án.",
        2: "Sai vì Khoản 1 Điều 16 khẳng định trẻ em có quyền tiếp cận thông tin, vui chơi, giải trí an toàn trên không gian mạng, và doanh nghiệp phải thông báo Bộ Công an.",
        3: "Sai chủ thể đăng ký tài khoản (cha, mẹ hoặc người giám hộ theo pháp luật dân sự, không phải nhà trường) và bỏ sót nghĩa vụ chủ động ngăn chặn, xóa bỏ của doanh nghiệp."
      },
      memoryTip: "Đ16 Luật 116/2025 (Bảo vệ trẻ em): Tài khoản DV GTGT của trẻ em → CHA/MẸ/GIÁM HỘ đăng ký bằng thông tin CỦA CHÍNH HỌ + giám sát; DN phải lọc, xóa & báo Bộ Công an!"
    },
    {
      id: "V2B-142",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 17, Điều 18 và Điều 19 Luật An ninh mạng số 116/2025/QH15 về phòng ngừa mã độc, phòng chống tấn công mạng và khủng bố mạng, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Tổ chức, doanh nghiệp cung cấp dịch vụ thư điện tử, truyền đưa, lưu trữ thông tin phải có hệ thống lọc phần mềm độc hại trong quá trình gửi, nhận, lưu trữ thông tin trên hệ thống của mình và báo cáo cơ quan có thẩm quyền",
        "Bộ Khoa học và Công nghệ chủ trì phòng ngừa, phát hiện, ngăn chặn và xử lý phần mềm độc hại gây tổn hại an ninh quốc gia, còn Bộ Công an chỉ giữ vai trò phối hợp kỹ thuật khi có đề nghị bằng văn bản",
        "Bộ Quốc phòng chủ trì phối hợp với các bộ, ngành liên quan thực hiện phòng, chống tấn công mạng và phòng, chống khủng bố mạng đối với hệ thống thông tin quân sự",
        "Ban Cơ yếu Chính phủ chủ trì phối hợp với các bộ, ngành liên quan thực hiện phòng, chống tấn công mạng và phòng, chống khủng bố mạng đối với hệ thống thông tin cơ yếu thuộc Ban Cơ yếu Chính phủ"
      ],
      answer: 1,
      citation: "Khoản 3, Khoản 5 Điều 17; Khoản 4 Điều 18 và Khoản 4–6 Điều 19 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 5 Điều 17 Luật 116/2025 quy định rõ: BỘ CÔNG AN chủ trì, phối hợp với Bộ Quốc phòng và các bộ, ngành có liên quan tổ chức phòng ngừa, phát hiện, ngăn chặn và xử lý phần mềm độc hại gây tổn hại tới an ninh quốc gia — không phải Bộ Khoa học và Công nghệ.",
      distractorMap: {
        0: "Đúng theo Khoản 3 Điều 17 về nghĩa vụ bắt buộc có hệ thống lọc phần mềm độc hại của tổ chức, DN cung cấp dịch vụ email, truyền đưa, lưu trữ.",
        2: "Đúng theo Điểm b Khoản 4 Điều 18 và Khoản 5 Điều 19 về vai trò chủ trì của Bộ Quốc phòng đối với HTTT quân sự.",
        3: "Đúng theo Điểm c Khoản 4 Điều 18 và Khoản 6 Điều 19 về vai trò chủ trì của Ban Cơ yếu Chính phủ đối với HTTT cơ yếu thuộc Ban."
      },
      memoryTip: "Đ17–Đ19 Luật 116/2025: Mã độc gây hại ANQG → BỘ CÔNG AN chủ trì; Tấn công mạng & Khủng bố mạng → BCA (chung), BQP (quân sự), Ban Cơ yếu (HTTT cơ yếu)."
    },
    {
      id: "V2B-143",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các quy định về phòng ngừa, xử lý tình huống nguy hiểm về an ninh mạng tại Điều 20 Luật An ninh mạng số 116/2025/QH15:\n(I) Một trong các biện pháp xử lý tình huống nguy hiểm về an ninh mạng là ngừng cung cấp thông tin mạng tại khu vực cụ thể hoặc ngắt cổng kết nối mạng quốc tế.\n(II) Thủ tướng Chính phủ xem xét, quyết định hoặc ủy quyền cho Bộ trưởng Bộ Công an quyết định, xử lý tình huống nguy hiểm về an ninh mạng trên phạm vi cả nước, từng địa phương hoặc một mục tiêu cụ thể.\n(III) Đối với hệ thống thông tin quân sự và hệ thống thông tin cơ yếu thuộc Ban Cơ yếu Chính phủ, Thủ tướng Chính phủ xem xét, quyết định hoặc ủy quyền cho Bộ trưởng Bộ Quốc phòng quyết định, xử lý.\n(IV) Chủ tịch Ủy ban nhân dân cấp tỉnh có thẩm quyền trực tiếp ra lệnh ngắt cổng kết nối mạng quốc tế trên địa bàn tỉnh khi phát hiện dấu hiệu tấn công quy mô lớn mà không cần báo cáo trung ương.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng"
      ],
      answer: 2,
      citation: "Điểm đ Khoản 3 và Điểm b Khoản 4 Điều 20 Luật An ninh mạng số 116/2025/QH15",
      explanation: "(I) đúng theo Điểm đ Khoản 3 Điều 20; (II) và (III) đúng nguyên văn Điểm b Khoản 4 Điều 20 (lưu ý: Bộ trưởng Bộ Quốc phòng được Thủ tướng ủy quyền cho CẢ HTTT quân sự VÀ HTTT cơ yếu thuộc Ban Cơ yếu Chính phủ). (IV) SAI vì Chủ tịch UBND cấp tỉnh không có thẩm quyền tự quyết định tình huống nguy hiểm về ANM hay ngắt cổng kết nối mạng quốc tế.",
      distractorMap: {
        0: "Sai vì nhận định (IV) gán sai thẩm quyền ngắt cổng mạng quốc tế cho Chủ tịch UBND tỉnh và bỏ sót (III).",
        1: "Sai vì nhận định (IV) trái thẩm quyền tại Điểm b Khoản 4 Điều 20 và bỏ sót (II).",
        3: "Sai vì nhận định (IV) sai thẩm quyền và bỏ sót (I)."
      },
      memoryTip: "Đ20 Luật 116/2025: Tình huống nguy hiểm ANM → được ngắt cổng kết nối quốc tế; Thẩm quyền: Thủ tướng quyết định hoặc ủy quyền Bộ trưởng BCA (chung) / Bộ trưởng BQP (quân sự + cơ yếu)."
    },
    {
      id: "V2B-144",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Theo Điều 21 và Điều 22 Luật An ninh mạng số 116/2025/QH15, nội dung \"đấu tranh bảo vệ an ninh mạng\" và khái niệm \"xung đột thông tin trên không gian mạng\" được quy định như thế nào?",
      options: [
        "Đấu tranh bảo vệ ANM chỉ dừng ở các biện pháp phòng thủ thụ động, tuyệt đối không bao gồm chủ động tấn công vô hiệu hóa mục tiêu; xung đột thông tin là tranh chấp bản quyền phần mềm giữa các doanh nghiệp công nghệ trong nước",
        "Đấu tranh bảo vệ ANM do mọi chủ quản hệ thống thông tin tự triển khai độc lập không cần phối hợp lực lượng chuyên trách; xung đột thông tin là sự cố nghẽn đường truyền giữa hai nhà cung cấp dịch vụ Internet trong nước",
        "Đấu tranh bảo vệ ANM chỉ do Bộ Quốc phòng thực hiện duy nhất trên toàn không gian mạng quốc gia kể cả hệ thống dân sự; xung đột thông tin là tình trạng mâu thuẫn dữ liệu giữa cơ sở dữ liệu quốc gia với cơ sở dữ liệu địa phương",
        "Đấu tranh bảo vệ ANM do lực lượng chuyên trách thực hiện có tổ chức, gồm cả chủ động tấn công vô hiệu hóa mục tiêu (BCA chủ trì chung, BQP chủ trì quân sự); xung đột thông tin là việc ≥ 2 tổ chức trong, ngoài nước dùng công nghệ gây hại thông tin, HTTT ảnh hưởng ANQG, TTATXH"
      ],
      answer: 3,
      citation: "Điều 21 và Điều 22 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điều 21 quy định Đấu tranh bảo vệ ANM là hoạt động có tổ chức của lực lượng chuyên trách, gồm cả biện pháp làm tê liệt/hạn chế hoạt động gây hại và chủ động tấn công vô hiệu hóa mục tiêu (Điểm đ Khoản 2); Bộ Công an chủ trì chung, Bộ Quốc phòng chủ trì với HTTT quân sự. Khoản 1 Điều 22 định nghĩa Xung đột thông tin là việc hai hoặc nhiều tổ chức trong nước và nước ngoài sử dụng biện pháp công nghệ, kỹ thuật thông tin gây tổn hại đến thông tin, HTTT ảnh hưởng ANQG, TTATXH.",
      distractorMap: {
        0: "Sai vì Điểm đ Khoản 2 Điều 21 cho phép lực lượng chuyên trách chủ động tấn công vô hiệu hóa mục tiêu và xung đột thông tin không phải tranh chấp bản quyền.",
        1: "Sai vì đấu tranh bảo vệ ANM là hoạt động có tổ chức của lực lượng chuyên trách (không phải chủ quản tự thực hiện) và xung đột thông tin không phải lỗi nghẽn mạng.",
        2: "Sai vì Bộ Công an chủ trì đấu tranh bảo vệ ANM (Bộ Quốc phòng chủ trì riêng HTTT quân sự) và xung đột thông tin không phải lỗi đồng bộ CSDL."
      },
      memoryTip: "Đ21–Đ22 Luật 116/2025: Đấu tranh ANM = có cả CHỦ ĐỘNG TẤN CÔNG VÔ HIỆU HÓA mục tiêu (BCA chung, BQP quân sự); Xung đột thông tin = ≥ 2 tổ chức trong & ngoài nước dùng công nghệ gây hại ANQG/TTATXH."
    },
    {
      id: "V2B-145",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Lực lượng chuyên trách bảo vệ an ninh mạng thuộc Bộ Công an gửi hai yêu cầu khẩn cấp liên tiếp tới Doanh nghiệp Z (cung cấp nền tảng mạng xã hội tại Việt Nam): (1) cung cấp thông tin người dùng của tài khoản đang đe dọa tính mạng công dân; (2) ngăn chặn chia sẻ và xóa bỏ thông tin đang đe dọa xâm hại an ninh quốc gia. Theo Khoản 2 Điều 25 Luật An ninh mạng số 116/2025/QH15, cặp thời hạn tối đa Doanh nghiệp Z phải hoàn thành là bao nhiêu?",
      options: [
        "Cung cấp thông tin người dùng chậm nhất 03 giờ (thông thường 24 giờ); ngăn chặn, xóa bỏ thông tin vi phạm chậm nhất 06 giờ (thông thường 24 giờ)",
        "Cung cấp thông tin người dùng chậm nhất 06 giờ (thông thường 48 giờ); ngăn chặn, xóa bỏ thông tin vi phạm chậm nhất 03 giờ (thông thường 24 giờ)",
        "Cả hai yêu cầu khẩn cấp đều có thời hạn thực hiện chậm nhất là 12 giờ kể từ khi nhận được văn bản chính thức, còn yêu cầu thông thường là chậm nhất 72 giờ",
        "Cung cấp thông tin người dùng chậm nhất 01 giờ và ngăn chặn, xóa bỏ thông tin chậm nhất 02 giờ; trường hợp thông thường phải hoàn thành trong 12 giờ kể từ khi nhận yêu cầu"
      ],
      answer: 0,
      citation: "Điểm a và Điểm b Khoản 2 Điều 25 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 2 Điều 25 Luật 116/2025 quy định rất rõ hai cặp mốc thời hạn: (a) Cung cấp thông tin người dùng chậm nhất 24 giờ; trường hợp khẩn cấp đe dọa xâm hại ANQG hoặc đe dọa tính mạng con người: chậm nhất 03 GIỜ; (b) Ngăn chặn chia sẻ, xóa bỏ thông tin, gỡ bỏ dịch vụ/ứng dụng vi phạm chậm nhất 24 giờ; trường hợp khẩn cấp đe dọa xâm hại ANQG: chậm nhất 06 GIỜ.",
      distractorMap: {
        1: "Sai vì tráo ngược cặp mốc khẩn cấp (03 giờ là cung cấp thông tin, 06 giờ là ngăn chặn/xóa bỏ) và kéo dài mốc thông thường thành 48 giờ.",
        2: "Sai vì gộp chung sai mốc khẩn cấp thành 12 giờ và kéo dài mốc thông thường thành 72 giờ.",
        3: "Sai vì rút ngắn tùy tiện các mốc luật định thành 01 giờ, 02 giờ và 12 giờ."
      },
      memoryTip: "Đ25 k2 Luật 116/2025 (24h thường | 3h–6h khẩn): Cung cấp thông tin = 24h (khẩn ANQG/tính mạng = 03 GIỜ); Gỡ/xóa thông tin = 24h (khẩn ANQG = 06 GIỜ)!"
    },
    {
      id: "V2B-146",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "luat-cu-moi",
      question: "Theo Điều 27 Luật An ninh mạng số 116/2025/QH15, thẩm quyền ban hành quy chuẩn kỹ thuật quốc gia về an ninh mạng và quản lý chất lượng, chứng nhận sự phù hợp sản phẩm, dịch vụ an ninh mạng, mật mã dân sự được phân công lại như thế nào?",
      options: [
        "Bộ trưởng Bộ Khoa học và Công nghệ ban hành QCVN về an ninh mạng và trực tiếp quản lý toàn bộ sản phẩm, dịch vụ an ninh mạng trên thị trường; Bộ Công an chỉ thẩm định sản phẩm dùng nội bộ ngành công an",
        "Bộ trưởng Bộ Công an ban hành QCVN về ANM và chỉ định tổ chức chứng nhận; Bộ Quốc phòng chỉ định lĩnh vực quân sự; Ban Cơ yếu Chính phủ giúp Bộ trưởng BQP quản lý chất lượng, chứng nhận mật mã dân sự",
        "Bộ Công an trực tiếp quản lý chất lượng cả sản phẩm an ninh mạng lẫn sản phẩm, dịch vụ mật mã dân sự và tự cấp giấy chứng nhận hợp quy thay cho các tổ chức chứng nhận sự phù hợp độc lập",
        "Ban Cơ yếu Chính phủ trực thuộc Bộ Công an và giúp Bộ trưởng Bộ Công an ban hành QCVN về an ninh mạng cũng như quản lý chất lượng toàn bộ thiết bị công nghệ thông tin kết nối mạng trên toàn quốc"
      ],
      answer: 1,
      citation: "Khoản 3, 4, 5 và 6 Điều 27 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điều 27 Luật 116/2025 tập trung thẩm quyền tiêu chuẩn, quy chuẩn ANM về Bộ Công an (xây dự thảo TCVN, Bộ trưởng Bộ Công an ban hành QCVN về ANM, quản lý chất lượng sản phẩm/dịch vụ ANM TRỪ mật mã dân sự, chỉ định tổ chức chứng nhận hợp chuẩn/hợp quy). Bộ Quốc phòng chỉ định tổ chức chứng nhận trong lĩnh vực quân sự; Ban Cơ yếu Chính phủ giúp Bộ trưởng Bộ Quốc phòng quản lý chất lượng và chỉ định tổ chức chứng nhận đối với sản phẩm, dịch vụ mật mã dân sự.",
      distractorMap: {
        0: "Sai vì theo luật mới 116/2025, thẩm quyền ban hành QCVN về an ninh mạng và quản lý chất lượng sản phẩm ANM đã chuyển sang Bộ Công an.",
        2: "Sai vì Bộ Công an quản lý chất lượng sản phẩm, dịch vụ ANM TRỪ sản phẩm, dịch vụ mật mã dân sự (do Ban Cơ yếu giúp Bộ trưởng BQP quản lý).",
        3: "Sai về vị trí pháp lý và thẩm quyền của Ban Cơ yếu Chính phủ (giúp Bộ trưởng Bộ Quốc phòng về mật mã dân sự, không ban hành QCVN về ANM)."
      },
      memoryTip: "Đ27 Luật 116/2025: QCVN ANM & Chất lượng SP ANM → BỘ CÔNG AN; Quân sự → BQP; Mật mã dân sự → BAN CƠ YẾU giúp Bộ trưởng BQP!"
    },
    {
      id: "V2B-147",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 28 và Điều 29 Luật An ninh mạng số 116/2025/QH15 về sản phẩm, dịch vụ an ninh mạng và trách nhiệm doanh nghiệp kinh doanh, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Doanh nghiệp kinh doanh sản phẩm, dịch vụ an ninh mạng bắt buộc phải có giấy phép kinh doanh sản phẩm, dịch vụ an ninh mạng và bảo đảm chất lượng đúng tiêu chuẩn công bố, quy chuẩn kỹ thuật trước khi lưu thông",
        "Dịch vụ an ninh mạng theo Khoản 2 Điều 28 bao gồm dịch vụ kiểm tra đánh giá, tư vấn, giám sát, ứng cứu sự cố, khôi phục dữ liệu, mật mã dân sự, bảo mật thông tin không dùng mật mã dân sự và phòng ngừa chống tấn công mạng",
        "Doanh nghiệp kinh doanh sản phẩm, dịch vụ an ninh mạng không được từ chối cung cấp dịch vụ cho khách hàng đã thanh toán phí dù phát hiện khách hàng sử dụng dịch vụ vi phạm pháp luật hoặc vi phạm cam kết sử dụng",
        "Doanh nghiệp kinh doanh sản phẩm, dịch vụ an ninh mạng có trách nhiệm lập, lưu giữ, bảo mật thông tin khách hàng và quản lý hồ sơ, tài liệu về giải pháp kỹ thuật, công nghệ của sản phẩm, hoạt động cung cấp dịch vụ"
      ],
      answer: 2,
      citation: "Điều 28 và Khoản 1, Khoản 2 Điều 29 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điểm d Khoản 2 Điều 29 quy định doanh nghiệp kinh doanh sản phẩm, dịch vụ ANM có trách nhiệm TỪ CHỐI cung cấp sản phẩm, dịch vụ ANM khi phát hiện tổ chức, cá nhân vi phạm pháp luật về sử dụng sản phẩm, dịch vụ ANM hoặc vi phạm cam kết đã thỏa thuận. Do đó khẳng định không được từ chối là sai.",
      distractorMap: {
        0: "Đúng theo Khoản 1 và Điểm b Khoản 2 Điều 29 về giấy phép kinh doanh và bảo đảm chất lượng theo tiêu chuẩn, quy chuẩn trước khi lưu thông.",
        1: "Đúng theo liệt kê 09 nhóm dịch vụ an ninh mạng tại Khoản 2 Điều 28.",
        3: "Đúng theo Điểm c Khoản 2 Điều 29 về nghĩa vụ lập, lưu giữ, bảo mật thông tin khách hàng và hồ sơ giải pháp kỹ thuật."
      },
      memoryTip: "Đ29 k2d Luật 116/2025: DN kinh doanh SP/DV ANM có NGHĨA VỤ TỪ CHỐI cung cấp nếu phát hiện khách hàng vi phạm pháp luật hoặc vi phạm cam kết sử dụng!"
    },
    {
      id: "V2B-148",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các quy định về lực lượng bảo vệ an ninh mạng, tập huấn chuyên sâu và phổ biến kiến thức tại Điều 30, Điều 34 và Điều 35 Luật An ninh mạng số 116/2025/QH15:\n(I) Lực lượng bảo vệ an ninh mạng gồm 03 thành phần: lực lượng chuyên trách tại Bộ Công an, Bộ Quốc phòng; lực lượng bố trí tại bộ, ngành, UBND cấp tỉnh, cơ quan quản lý trực tiếp HTTT quan trọng về ANQG; và tổ chức, cá nhân được huy động.\n(II) Người trực tiếp quản trị, vận hành hệ thống thông tin Cấp độ 3, Cấp độ 4, Cấp độ 5 trong cơ quan, tổ chức, doanh nghiệp nhà nước phải được tập huấn kiến thức, kỹ năng chuyên sâu về ANM và được cấp chứng nhận, trừ cá nhân đã được đào tạo chuyên ngành an ninh mạng.\n(III) Công tác phổ biến kiến thức về an ninh mạng ưu tiên phổ biến, hướng dẫn cho trẻ em, người cao tuổi và người khó khăn trong nhận thức để nâng cao khả năng tự bảo vệ trên không gian mạng.\n(IV) Cả người quản trị hệ thống thông tin Cấp độ 1 và Cấp độ 2 trong cơ quan nhà nước đều bắt buộc phải có bằng đại học chuyên ngành an ninh mạng hoặc chứng nhận tập huấn chuyên sâu theo Điều 34.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng"
      ],
      answer: 3,
      citation: "Khoản 1 Điều 30, Khoản 2 Điều 34 và Khoản 1 Điều 35 Luật An ninh mạng số 116/2025/QH15",
      explanation: "(I) đúng theo Khoản 1 Điều 30; (II) đúng theo Khoản 2 Điều 34 (lưu ý: chỉ áp dụng cho người trực tiếp quản trị, vận hành HTTT Cấp 3, 4, 5 trong CQ/TC/DNNN và miễn cho người đã được đào tạo chuyên ngành ANM); (III) đúng theo Khoản 1 Điều 35. (IV) SAI vì Khoản 2 Điều 34 không bắt buộc yêu cầu chứng nhận tập huấn chuyên sâu đối với người quản trị HTTT Cấp độ 1, 2.",
      distractorMap: {
        0: "Sai vì nhận định (IV) mở rộng sai yêu cầu tập huấn bắt buộc sang cả Cấp 1–2 và bỏ sót (III).",
        1: "Sai vì nhận định (IV) trái Khoản 2 Điều 34 và bỏ sót (II).",
        2: "Sai vì nhận định (IV) sai đối tượng bắt buộc tập huấn và bỏ sót (I)."
      },
      memoryTip: "Đ30, Đ34, Đ35 Luật 116/2025: Tập huấn chuyên sâu + chứng nhận bắt buộc cho quản trị HTTT CẤP 3–4–5 trong CQ/TC/DNNN (trừ đào tạo chuyên ngành ANM); Phổ biến ưu tiên: Trẻ em – Người cao tuổi – Người khó khăn nhận thức."
    },
    {
      id: "V2B-149",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC08"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "Theo Khoản 3 Điều 37 và Điều 38 Luật An ninh mạng số 116/2025/QH15, chính sách đầu tư hạ tầng công nghiệp an ninh mạng và định mức kinh phí bảo vệ an ninh mạng trong dự án chuyển đổi số, ứng dụng công nghệ thông tin của khu vực công được quy định như thế nào?",
      options: [
        "Đầu tư xây dựng hạ tầng công nghiệp ANM là ngành, nghề đặc biệt ưu đãi đầu tư và hạ tầng do Nhà nước đầu tư là tài sản kết cấu hạ tầng; bố trí tối thiểu 15% tổng kinh phí chương trình, đề án, dự án chuyển đổi số, ứng dụng CNTT để bảo vệ ANM",
        "Đầu tư xây dựng hạ tầng công nghiệp ANM chỉ hưởng mức ưu đãi đầu tư thông thường của khu công nghiệp; các cơ quan nhà nước bố trí tối thiểu 10% tổng kinh phí dự án chuyển đổi số để bảo vệ an ninh mạng theo mức cũ",
        "Đầu tư xây dựng hạ tầng công nghiệp ANM do Nhà nước độc quyền thực hiện không kêu gọi tư nhân; định mức tối thiểu 15% kinh phí bảo vệ ANM chỉ áp dụng bắt buộc cho dự án hệ thống thông tin Cấp độ 4 và Cấp độ 5",
        "Các doanh nghiệp nhà nước và đơn vị sự nghiệp công lập do ngân sách bảo đảm được tự quyết định tỷ lệ kinh phí bảo vệ ANM tùy khả năng cân đối (không có mức sàn 15%), nhưng bắt buộc mua 100% thiết bị an ninh mạng sản xuất trong nước"
      ],
      answer: 0,
      citation: "Điểm a, c, đ Khoản 3 Điều 37 và Khoản 1 Điều 38 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 3 Điều 37 xác định hoạt động đầu tư xây dựng hạ tầng công nghiệp ANM là ngành, nghề ĐẶC BIỆT ƯU ĐÃI ĐẦU TƯ; hạ tầng do Nhà nước đầu tư là tài sản kết cấu hạ tầng; CQ/TC/DNNN ưu tiên sử dụng sản phẩm, dịch vụ ANM sản xuất trong nước. Khoản 1 Điều 38 nâng chuẩn kinh phí lên TỐI THIỂU 15% tổng kinh phí thực hiện chương trình, đề án, dự án đầu tư chuyển đổi số, ứng dụng CNTT đối với CQ, TC, DNNN, tổ chức chính trị, CT-XH và ĐVSNCL do NSNN bảo đảm.",
      distractorMap: {
        1: "Sai vì Luật xếp hạ tầng công nghiệp ANM vào ngành nghề ĐẶC BIỆT ưu đãi đầu tư và nâng mức sàn kinh phí từ 10% (thông lệ cũ) lên tối thiểu 15%.",
        2: "Sai vì Điều 3 và Điều 37 khuyến khích PPP/tư nhân đầu tư hạ tầng công nghiệp ANM và mức sàn 15% áp dụng cho mọi chương trình, đề án, dự án CĐS, CNTT của các chủ thể tại Khoản 1 Điều 38.",
        3: "Sai vì Khoản 1 Điều 38 áp đặt rõ mức tối thiểu 15% cho cả DNNN và ĐVSNCL do NSNN bảo đảm, và Điểm đ Khoản 3 Điều 37 quy định 'ưu tiên sử dụng' chứ không ép 100%."
      },
      memoryTip: "Đ37–Đ38 Luật 116/2025: Hạ tầng CN ANM = ĐẶC BIỆT ƯU ĐÃI ĐẦU TƯ (tài sản kết cấu hạ tầng); Kinh phí ANM = TỐI THIỂU 15% dự án CĐS/CNTT khu vực công!"
    },
    {
      id: "V2B-150",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC20"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "So với pháp luật cũ, Điều 40, Điều 41 và Điều 42 Luật An ninh mạng số 116/2025/QH15 bổ sung những nghĩa vụ pháp lý mới trọng tâm nào đối với chủ quản hệ thống thông tin, doanh nghiệp cung cấp dịch vụ trên không gian mạng và người sử dụng tài khoản số?",
      options: [
        "Chủ quản HTTT chỉ cần kết nối giám sát an ninh mạng tập trung khi đạt Cấp độ 4 trở lên; doanh nghiệp Internet chỉ định danh địa chỉ IP tĩnh của tổ chức; chủ tài khoản số được miễn trách nhiệm nếu cho người khác mượn tài khoản",
        "Chủ quản HTTT kết nối giám sát ANM, chống mã độc tập trung về Trung tâm ANM quốc gia hoặc cấp tỉnh (dùng NSNN phải thẩm định phương án và chỉ định đầu mối); DN định danh IP; chủ tài khoản số bảo mật, chịu trách nhiệm nếu vi phạm",
        "Chủ quản HTTT sử dụng ngân sách nhà nước chỉ cần tự phê duyệt phương án ANM nội bộ không cần thẩm định khi mở rộng, nâng cấp hệ thống; doanh nghiệp dịch vụ được khai thác thương mại dữ liệu định danh IP để bù đắp chi phí hạ tầng",
        "Chủ quản HTTT kết nối hệ thống phòng chống mã độc tập trung về Bộ Khoa học và Công nghệ; doanh nghiệp cung cấp dịch vụ chỉ báo cáo sự cố an ninh mạng sau khi đã khắc phục xong hoàn toàn để bảo mật hình ảnh và uy tín thương hiệu của mình"
      ],
      answer: 1,
      citation: "Điều 40, Khoản 3, Khoản 5 Điều 41 và Khoản 2 Điều 42 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điều 40 bắt buộc chủ quản HTTT kết nối hệ thống giám sát ANM, phòng chống mã độc tập trung về Trung tâm ANM quốc gia của Bộ Công an hoặc Trung tâm ANM cấp tỉnh; chủ quản HTTT dùng NSNN còn phải có phương án ANM được thẩm định khi thiết lập/mở rộng/nâng cấp và chỉ định cá nhân, bộ phận phụ trách. Khoản 5 Điều 41 bắt buộc doanh nghiệp định danh địa chỉ IP và cung cấp cho lực lượng chuyên trách. Khoản 2 Điều 42 buộc chủ tài khoản số bảo mật thông tin và bị xử lý kỷ luật/hành chính/hình sự, bồi thường nếu sử dụng vi phạm pháp luật.",
      distractorMap: {
        0: "Sai vì Điểm b Khoản 1 Điều 40 không giới hạn ở Cấp 4+, Khoản 5 Điều 41 áp dụng định danh IP cho cả tổ chức và cá nhân, và chủ tài khoản số vẫn phải chịu trách nhiệm pháp lý.",
        2: "Sai vì Khoản 2 Điều 40 yêu cầu thẩm định ANM khi mở rộng/nâng cấp HTTT dùng NSNN, và việc khai thác thương mại thông tin định danh IP bị nghiêm cấm.",
        3: "Sai nơi kết nối (về Trung tâm ANM quốc gia của Bộ Công an hoặc Trung tâm ANM cấp tỉnh) và Khoản 3 Điều 41 yêu cầu báo cáo NGAY khi xảy ra sự cố."
      },
      memoryTip: "Đ40–Đ42 Luật 116/2025: Kết nối giám sát + mã độc tập trung về TT ANM QG (BCA) hoặc TT ANM tỉnh; HTTT dùng NSNN → thẩm định phương án + chỉ định đầu mối; DN → định danh IP; Chủ TK số → bảo mật & chịu trách nhiệm!"
    },
    {
      id: "V2B-151",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Theo Điều 45 Luật An ninh mạng số 116/2025/QH15, cơ chế chuyển tiếp đối với hệ thống thông tin đã xác định cấp độ, giấy phép kinh doanh sản phẩm/dịch vụ an toàn thông tin mạng, mật mã dân sự và các giải pháp kỹ thuật đã đưa vào sử dụng trước ngày 01/7/2026 là gì?",
      options: [
        "Mọi hệ thống đã xác định cấp độ theo Luật ATTTM 2015 phải hủy bỏ quyết định cũ để xác định lại từ đầu trong 06 tháng; các giấy phép kinh doanh sản phẩm, dịch vụ mật mã dân sự đã cấp hết hiệu lực ngay ngày 01/7/2026",
        "Hệ thống đã xác định cấp độ được giữ nguyên trong 24 tháng không cần nâng cấp biện pháp bảo vệ tương ứng; các giấy phép kinh doanh sản phẩm ATTTM đã cấp trước 01/7/2026 chỉ được gia hạn tạm tối đa 06 tháng",
        "HTTT đã xác định cấp độ tiếp tục giữ cấp độ và trong 12 tháng phải bảo đảm điều kiện, biện pháp tương ứng; giấy phép đã cấp có giá trị đến hết thời hạn ghi trên giấy phép; giải pháp cũ tiếp tục dùng và đáp ứng điều kiện trong 12 tháng",
        "Các sản phẩm, dịch vụ, giải pháp kỹ thuật đã sử dụng trước ngày 01/7/2026 được miễn vĩnh viễn mọi điều kiện an ninh mạng của Luật mới; chỉ những giấy phép kinh doanh mới cấp từ sau ngày 01/7/2026 mới chịu điều chỉnh"
      ],
      answer: 2,
      citation: "Điều 45 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Điều 45 Luật 116/2025 quy định 03 nội dung chuyển tiếp mạch lạc: (1) HTTT đã xác định cấp độ theo Luật ATTTM 2015 tiếp tục giữ cấp độ và trong 12 tháng kể từ 01/7/2026 phải bảo đảm điều kiện, tiêu chuẩn, biện pháp tương ứng theo Luật mới; (2) Giấy phép kinh doanh sản phẩm, dịch vụ ATTTM, mật mã dân sự đã cấp trước 01/7/2026 có giá trị đến hết thời hạn ghi trên giấy phép; (3) Sản phẩm, dịch vụ, giải pháp đã đưa vào sử dụng tiếp tục sử dụng và trong 12 tháng phải bảo đảm điều kiện ANM theo Luật mới.",
      distractorMap: {
        0: "Sai vì không bắt hủy bỏ cấp độ cũ để xác định lại từ đầu trong 06 tháng và giấy phép đã cấp vẫn còn giá trị đến hết thời hạn ghi trên giấy phép.",
        1: "Sai cả thời hạn hoàn thiện biện pháp bảo vệ (12 tháng, không phải 24 tháng) lẫn thời hạn hiệu lực giấy phép đã cấp.",
        3: "Sai vì sản phẩm, dịch vụ, giải pháp đang sử dụng không được miễn vĩnh viễn mà có thời hạn 12 tháng để bảo đảm điều kiện ANM theo Luật mới."
      },
      memoryTip: "Đ45 Luật 116/2025 (Chuyển tiếp từ 01/7/2026): Cấp độ giữ nguyên + 12 THÁNG hoàn thiện biện pháp; Giấy phép dùng ĐẾN HẾT HẠN trên phép; Giải pháp cũ tiếp tục dùng + 12 THÁNG đáp ứng điều kiện!"
    },
    {
      id: "V2B-152",
      round: 2,
      tier: "danh-do",
      docId: "DOC18",
      relatedDocIds: ["DOC09", "DOC12"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Theo Điều 39 và Điều 43 Luật An ninh mạng số 116/2025/QH15, quy định về đầu mối quản lý nhà nước, quyền trưng dụng khẩn cấp và kỹ thuật sửa đổi đồng loạt các luật liên quan thể hiện điểm mới nào?",
      options: [
        "Bộ Khoa học và Công nghệ làm đầu mối quản lý nhà nước về an toàn thông tin mạng còn Bộ Công an chỉ phụ trách an ninh mạng; Điều 43 giữ nguyên cụm từ \"an toàn thông tin mạng\" trong Luật Dữ liệu và Luật Giao dịch điện tử",
        "Bộ Công an chỉ có thẩm quyền kiến nghị Chính phủ trưng dụng phương tiện, thiết bị khi ban bố tình trạng khẩn cấp quốc phòng; Ban Cơ yếu Chính phủ trực tiếp giúp Bộ trưởng Bộ Công an quản lý nhà nước về mật mã dân sự",
        "Bộ Quốc phòng là cơ quan đầu mối thống nhất quản lý nhà nước về an ninh mạng trên cả lĩnh vực dân sự lẫn lĩnh vực quân sự; Điều 43 chỉ sửa đổi riêng Luật Viễn thông năm 2023 và Luật Lưu trữ năm 2024",
        "Bộ Công an là đầu mối giúp Chính phủ quản lý nhà nước về ANM, được huy động chuyên gia, trưng dụng hệ thống khi khẩn cấp; Ban Cơ yếu giúp Bộ trưởng BQP về mật mã dân sự; Điều 43 đồng loạt thay cụm từ \"an toàn thông tin mạng\" bằng \"an ninh mạng\" tại 17 luật"
      ],
      answer: 3,
      citation: "Khoản 2, Khoản 4 Điều 39 và Điều 43 Luật An ninh mạng số 116/2025/QH15",
      explanation: "Khoản 2 Điều 39 khẳng định Bộ Công an là cơ quan đầu mối giúp Chính phủ quản lý nhà nước về ANM (bao gồm thẩm quyền huy động chuyên gia, nhà khoa học và trưng dụng hệ thống, phương tiện, thiết bị trong trường hợp khẩn cấp tại điểm h). Khoản 4 Điều 39 giao Ban Cơ yếu Chính phủ giúp Bộ trưởng Bộ Quốc phòng quản lý nhà nước về mật mã dân sự. Điều 43 sửa đổi, thay thế/bãi bỏ đồng loạt cụm từ 'an toàn thông tin mạng' bằng 'an ninh mạng' tại 17 luật liên quan (Luật Lưu trữ, Luật Dữ liệu, Luật GDĐT, Luật Công nghiệp CNS...).",
      distractorMap: {
        0: "Sai vì Luật 116/2025 hợp nhất quản lý nhà nước về một đầu mối là Bộ Công an và Điều 43 sửa đổi trực tiếp cả Luật Dữ liệu và Luật Giao dịch điện tử.",
        1: "Sai vì Điểm h Khoản 2 Điều 39 giao thẩm quyền huy động chuyên gia, trưng dụng hệ thống khẩn cấp cho Bộ Công an và Ban Cơ yếu giúp Bộ trưởng Bộ Quốc phòng.",
        2: "Sai đầu mối quản lý chung (thuộc Bộ Công an, Bộ Quốc phòng quản lý trong phạm vi quân sự) và thu hẹp sai phạm vi sửa đổi của Điều 43."
      },
      memoryTip: "Đ39 & Đ43 Luật 116/2025: 1 đầu mối BỘ CÔNG AN (được trưng dụng khẩn cấp); Mật mã dân sự = Ban Cơ yếu giúp Bộ trưởng BQP; Đ43 sửa đồng loạt 17 luật thay ATTTM → ANM!"
    },
    {
      id: "V2B-153",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 3 và Điều 4 Nghị định số 331/2026/NĐ-CP về bảo vệ an ninh mạng đối với hệ thống thông tin, mối quan hệ giữa \"Bộ phận chuyên trách về an ninh mạng\" và điều kiện ủy quyền trách nhiệm của \"Chủ quản hệ thống thông tin\" được quy định như thế nào?",
      options: [
        "Bộ phận chuyên trách về ANM thuộc đơn vị chuyên trách CNTT hoặc chuyển đổi số (khi không thành lập được đơn vị chuyên trách ANM); việc ủy quyền trách nhiệm chủ quản cho tổ chức trực thuộc đủ năng lực phải bằng văn bản nêu rõ phạm vi, trách nhiệm và thời hạn",
        "Bộ phận chuyên trách về ANM phải tách rời hoàn toàn khỏi đơn vị CNTT hoặc chuyển đổi số ở mọi cơ quan cấp tỉnh; chủ quản hệ thống thông tin tuyệt đối không được ủy quyền trách nhiệm cho tổ chức trực thuộc dưới bất kỳ hình thức nào",
        "Bộ phận chuyên trách về ANM là doanh nghiệp thuê ngoài do Ủy ban nhân dân cấp tỉnh ký hợp đồng dịch vụ; việc ủy quyền trách nhiệm chủ quản chỉ cần thông qua biên bản họp nội bộ không cần ghi thời hạn ủy quyền",
        "Chủ quản hệ thống thông tin ở địa phương mặc định là Giám đốc Sở Khoa học và Công nghệ; khi ủy quyền cho tổ chức trực thuộc thì tổ chức được ủy quyền thay mặt cả trách nhiệm phê duyệt Danh mục hệ thống thông tin quan trọng về an ninh quốc gia"
      ],
      answer: 0,
      citation: "Khoản 3 Điều 3 và Khoản 1, Khoản 3 Điều 4 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 3 Điều 3 NĐ 331/2026/NĐ-CP định nghĩa Bộ phận chuyên trách về ANM là bộ phận thuộc đơn vị chuyên trách CNTT hoặc chuyển đổi số do chủ quản thành lập/chỉ định khi không thành lập được đơn vị chuyên trách ANM. Khoản 3 Điều 4 cho phép chủ quản HTTT ủy quyền cho tổ chức trực thuộc có đủ năng lực thay mặt thực hiện trách nhiệm tại Khoản 2 Điều 31, và việc ủy quyền PHẢI bằng văn bản nêu rõ phạm vi hệ thống, trách nhiệm và thời hạn ủy quyền.",
      distractorMap: {
        1: "Sai vì trường hợp không thành lập được đơn vị chuyên trách ANM thì được thành lập/chỉ định bộ phận chuyên trách thuộc đơn vị CNTT/CĐS, và Khoản 3 Điều 4 cho phép ủy quyền bằng văn bản.",
        2: "Sai vì bộ phận chuyên trách là bộ phận nội bộ của chủ quản (không phải doanh nghiệp thuê ngoài) và văn bản ủy quyền bắt buộc ghi rõ thời hạn ủy quyền.",
        3: "Sai vì chủ quản ở địa phương là UBND cấp tỉnh hoặc cấp quyết định đầu tư (Khoản 1 Điều 4), và thẩm quyền phê duyệt Danh mục HTTT quan trọng về ANQG thuộc Thủ tướng."
      },
      memoryTip: "Đ3–Đ4 NĐ 331/2026: Chưa có Đơn vị chuyên trách ANM → lập Bộ phận chuyên trách thuộc đơn vị CNTT/CĐS; Ủy quyền chủ quản = VĂN BẢN (rõ Phạm vi + Trách nhiệm + Thời hạn)."
    },
    {
      id: "V2B-154",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Ủy ban nhân dân tỉnh X thuê Doanh nghiệp Z cung cấp dịch vụ CNTT cho một hệ thống dùng chung; nay hợp đồng đã hết thời hạn nhưng hệ thống vẫn phải duy trì hoạt động liên tục, trong khi hợp đồng chưa có thỏa thuận mới và cũng không có điều khoản cam kết duy trì, chuyển giao dịch vụ. Theo Điều 5 Nghị định số 331/2026/NĐ-CP, đơn vị nào đóng vai trò là đơn vị vận hành hệ thống thông tin?",
      options: [
        "Doanh nghiệp Z tự động tiếp tục là đơn vị vận hành bắt buộc trong 12 tháng tiếp theo kể cả khi hợp đồng đã hết hiệu lực và không có điều khoản chuyển giao",
        "Đơn vị chủ trì thuê dịch vụ đóng vai trò là đơn vị vận hành hệ thống thông tin khi rơi vào trường hợp khác không có cam kết duy trì, chuyển giao hoặc thỏa thuận mới",
        "Công an tỉnh X trực tiếp tiếp quản làm đơn vị vận hành tạm thời cho đến khi Ủy ban nhân dân tỉnh X đấu thầu lựa chọn được nhà cung cấp dịch vụ mới",
        "Hệ thống thông tin bắt buộc phải tạm ngừng hoạt động hoàn toàn ngay tại thời điểm hợp đồng hết hạn vì pháp luật không quy định đơn vị vận hành thay thế"
      ],
      answer: 1,
      citation: "Điểm b và Điểm c Khoản 3 Điều 5 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 3 Điều 5 NĐ 331/2026/NĐ-CP xử lý chặt chẽ 03 tình huống thuê dịch vụ CNTT: (a) Đã xác định đơn vị cung cấp dịch vụ thì đơn vị vận hành theo thỏa thuận hợp đồng; (b) Hết thời hạn cung cấp dịch vụ mà hệ thống vẫn duy trì thì xác định theo điều khoản cam kết duy trì, chuyển giao trong hợp đồng hoặc thỏa thuận mới; (c) Trường hợp khác thì ĐƠN VỊ CHỦ TRÌ THUÊ DỊCH VỤ đóng vai trò là đơn vị vận hành.",
      distractorMap: {
        0: "Sai vì không có quy định ép doanh nghiệp cung cấp dịch vụ tự động vận hành thêm 12 tháng khi hợp đồng đã hết hạn và không có cam kết chuyển giao.",
        2: "Sai vì cơ quan công an thực hiện quản lý nhà nước, giám sát, kiểm tra ANM chứ không tiếp quản vận hành thay đơn vị thuê dịch vụ.",
        3: "Sai vì Điểm c Khoản 3 Điều 5 đã dự liệu sẵn cơ chế giao đơn vị chủ trì thuê dịch vụ làm đơn vị vận hành để tránh khoảng trống pháp lý."
      },
      memoryTip: "Đ5 k3 NĐ 331/2026 (Thuê DV CNTT): Trong hạn = theo Hợp đồng; Hết hạn vẫn chạy = theo cam kết duy trì/chuyển giao hoặc thỏa thuận mới; Không có cả hai = ĐƠN VỊ CHỦ TRÌ THUÊ làm đơn vị vận hành!"
    },
    {
      id: "V2B-155",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các nguyên tắc bảo đảm an ninh mạng và xác định cấp độ hệ thống thông tin tại Điều 6, Điều 7 và Điều 8 Nghị định số 331/2026/NĐ-CP:\n(I) Việc phân bổ, bố trí nguồn lực bảo đảm an ninh mạng hệ thống thông tin thực hiện theo thứ tự ưu tiên từ cấp độ cao xuống cấp độ thấp.\n(II) Việc xác định phạm vi hệ thống thông tin phải phản ánh đúng bản chất vận hành thực tế, không phụ thuộc vào cách tổ chức hành chính, mô hình triển khai kỹ thuật hoặc cấu trúc hạ tầng vật lý.\n(III) Trường hợp hệ thống thông tin đồng thời đáp ứng nhiều tiêu chí thuộc các cấp độ khác nhau thì áp dụng cấp độ cao nhất; nghiêm cấm phân tách hoặc hợp nhất hình thức nhằm làm thay đổi cấp độ hoặc giảm yêu cầu bảo vệ.\n(IV) Bộ Quốc phòng quản lý về an ninh mạng đối với cả nhiệm vụ quân sự, quốc phòng lẫn toàn bộ các hoạt động dân sự, kinh tế của các đơn vị quân đội.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng"
      ],
      answer: 2,
      citation: "Khoản 3, Khoản 4 Điều 6; Điểm b Khoản 2 Điều 7 và Khoản 2, Khoản 3 Điều 8 Nghị định số 331/2026/NĐ-CP",
      explanation: "(I) đúng theo Khoản 3 Điều 6; (II) đúng theo Điểm b Khoản 2 Điều 7; (III) đúng theo Khoản 2 và Khoản 3 Điều 8. (IV) SAI vì Khoản 4 Điều 6 phân ranh rất rõ: Bộ Quốc phòng quản lý ANM với nhiệm vụ quân sự, quốc phòng; còn BỘ CÔNG AN quản lý ANM đối với các hoạt động DÂN SỰ, KINH TẾ của các đơn vị quân đội theo thẩm quyền (nội dung giao thoa thống nhất bằng quy chế phối hợp).",
      distractorMap: {
        0: "Sai vì nhận định (IV) trái Khoản 4 Điều 6 về thẩm quyền quản lý hoạt động dân sự, kinh tế của đơn vị quân đội và bỏ sót (III).",
        1: "Sai vì nhận định (IV) nhầm thẩm quyền của Bộ Công an sang Bộ Quốc phòng và bỏ sót (II).",
        3: "Sai vì nhận định (IV) sai ranh giới quản lý tại Khoản 4 Điều 6 và bỏ sót (I)."
      },
      memoryTip: "Đ6–Đ8 NĐ 331/2026: Nguồn lực ưu tiên CAO → THẤP; Phạm vi không phụ thuộc hành chính/vật lý; Cấm chia nhỏ hạ cấp; Hoạt động DÂN SỰ/KINH TẾ của đơn vị quân đội → BỘ CÔNG AN quản lý!"
    },
    {
      id: "V2B-156",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 9 Nghị định số 331/2026/NĐ-CP, thông tin xử lý qua hệ thống thông tin được phân làm mấy loại theo thuộc tính bí mật và Bộ Công an phải cập nhật, công bố danh mục các loại hình hệ thống thông tin định kỳ hằng năm trước mốc thời gian nào?",
      options: [
        "Gồm 03 loại thông tin theo thuộc tính bí mật (công khai, nội bộ, bí mật nhà nước); Bộ Công an cập nhật và công bố danh mục hệ thống thông tin định kỳ hằng năm trước ngày 31 tháng 12",
        "Gồm 04 loại thông tin theo thuộc tính bí mật (công cộng, riêng, thương mại, bí mật nhà nước); Bộ Khoa học và Công nghệ cập nhật và công bố danh mục hệ thống thông tin trước ngày 01 tháng 01 hằng năm",
        "Gồm 05 loại thông tin theo thuộc tính bí mật (công cộng, nội bộ, riêng, cá nhân, tuyệt mật); Bộ Công an cập nhật và công bố danh mục hệ thống thông tin định kỳ hằng năm trước ngày 30 tháng 01",
        "Gồm 04 loại thông tin (công cộng, riêng, cá nhân, bí mật nhà nước); Bộ Công an cập nhật, bổ sung và công bố danh mục các hệ thống thông tin trước ngày 15 tháng 01 hằng năm (trừ quân sự, cơ yếu)"
      ],
      answer: 3,
      citation: "Khoản 1 và Điểm e Khoản 2 Điều 9 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 1 Điều 9 NĐ 331/2026/NĐ-CP phân loại thông tin theo thuộc tính bí mật thành đúng 04 loại: thông tin công cộng, thông tin riêng, thông tin cá nhân và thông tin bí mật nhà nước (Mật, Tối Mật, Tuyệt Mật). Điểm e Khoản 2 Điều 9 giao Bộ Công an định kỳ hằng năm (TRƯỚC NGÀY 15 THÁNG 01) cập nhật, bổ sung danh mục các hệ thống thông tin theo 05 loại hình chức năng và công bố trên Cổng TTĐT Bộ Công an (trừ quân sự, cơ yếu).",
      distractorMap: {
        0: "Sai số loại thông tin (04 loại chứ không phải 03) và sai mốc công bố hằng năm (trước 15/01 chứ không phải 31/12).",
        1: "Sai tên loại thông tin (là 'thông tin cá nhân', không phải 'thương mại') và sai cơ quan công bố (Bộ Công an, không phải Bộ KH&CN).",
        2: "Sai số loại thông tin (04 loại, không có nhóm 'nội bộ' tách riêng ở Khoản 1 Điều 9) và sai mốc thời gian (trước 15/01, không phải 30/01)."
      },
      memoryTip: "Đ9 NĐ 331/2026: 4 loại thông tin (Công cộng – Riêng – Cá nhân – BMNN); 5 loại HTTT; Bộ Công an cập nhật công bố TRƯỚC NGÀY 15/01 hằng năm!"
    },
    {
      id: "V2B-157",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về Quản lý rủi ro an ninh mạng đối với hệ thống thông tin tại Điều 10 Nghị định số 331/2026/NĐ-CP:\n(I) Chủ quản hệ thống thông tin phải thực hiện đánh giá rủi ro an ninh mạng trong 05 trường hợp, bao gồm cả khi hệ thống mở rộng quy mô, tích hợp, kết nối liên thông hoặc chia sẻ dữ liệu với hệ thống khác.\n(II) Nếu kết quả đánh giá rủi ro cho thấy mức độ rủi ro cao hơn so với cấp độ đã xác định, chủ quản hệ thống thông tin phải đề xuất áp dụng cấp độ cao hơn để bảo đảm an ninh mạng.\n(III) Việc đánh giá rủi ro an ninh mạng được thực hiện theo quy định của Bộ trưởng Bộ Công an (trừ hệ thống thông tin quân sự và hệ thống thông tin cơ yếu thuộc Ban Cơ yếu Chính phủ).\n(IV) Chủ quản hệ thống thông tin chỉ phải đánh giá rủi ro an ninh mạng một lần duy nhất khi xác định cấp độ lần đầu và không cần lưu giữ hồ sơ đánh giá rủi ro sau khi đã phê duyệt cấp độ.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng"
      ],
      answer: 0,
      citation: "Khoản 2, Khoản 5, Khoản 6 và Khoản 8 Điều 10 Nghị định số 331/2026/NĐ-CP",
      explanation: "(I) đúng theo Khoản 2 Điều 10 (5 trường hợp bắt buộc); (II) đúng theo Khoản 5 Điều 10; (III) đúng theo Khoản 8 Điều 10. (IV) SAI vì chủ quản phải đánh giá lại khi có thay đổi/mở rộng/liên thông/sự cố/yêu cầu CQNN và theo Khoản 6 Điều 10 phải lưu giữ hồ sơ đánh giá rủi ro để cung cấp khi thanh tra, kiểm tra, giám sát.",
      distractorMap: {
        1: "Sai vì nhận định (IV) trái Khoản 2 và Khoản 6 Điều 10 về tái đánh giá rủi ro và nghĩa vụ lưu giữ hồ sơ, đồng thời bỏ sót (III).",
        2: "Sai vì nhận định (IV) sai quy định lưu giữ và tái đánh giá rủi ro, đồng thời bỏ sót (II).",
        3: "Sai vì nhận định (IV) không đúng Điều 10 và bỏ sót (I)."
      },
      memoryTip: "Đ10 NĐ 331/2026: 5 trường hợp đánh giá rủi ro; Rủi ro > Cấp độ → PHẢI đề xuất nâng cấp độ; Lưu giữ hồ sơ thanh kiểm tra; Quy định do Bộ trưởng BỘ CÔNG AN ban hành."
    },
    {
      id: "V2B-158",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "So với ngưỡng cũ tại Nghị định số 85/2016/NĐ-CP, Điều 12 và Điều 13 Nghị định số 331/2026/NĐ-CP đặt ra ngưỡng phân biệt mới giữa hệ thống thông tin Cấp độ 2 và Cấp độ 3 đối với dịch vụ trực tuyến xử lý dữ liệu cá nhân như thế nào?",
      options: [
        "Ngưỡng tách Cấp độ 2 và Cấp độ 3 là 10.000 người sử dụng dùng chung không phân biệt dữ liệu cá nhân cơ bản hay dữ liệu cá nhân nhạy cảm; mọi hệ thống thông tin giải quyết thủ tục hành chính trực tuyến thuộc Cấp độ 2",
        "Dịch vụ trực tuyến xử lý từ 100.000 chủ thể dữ liệu cá nhân cơ bản hoặc từ 10.000 chủ thể dữ liệu cá nhân nhạy cảm trở lên (và HTTT giải quyết TTHC) thuộc Cấp độ 3; dưới hai ngưỡng này (không thuộc ngành có điều kiện) thuộc Cấp độ 2",
        "Dịch vụ trực tuyến xử lý từ 500.000 chủ thể dữ liệu cá nhân cơ bản trở lên hoặc từ 50.000 chủ thể dữ liệu cá nhân nhạy cảm trở lên mới thuộc Cấp độ 3; các dịch vụ trực tuyến thuộc ngành nghề đầu tư kinh doanh có điều kiện chỉ xếp ở Cấp độ 2",
        "Mọi hệ thống thông tin phục vụ hoạt động nội bộ cơ quan có xử lý dữ liệu cá nhân của cán bộ, công chức (không xử lý thông tin bí mật nhà nước) đều bắt buộc xếp Cấp độ 3 thay vì Cấp độ 2 như quy định trước đây"
      ],
      answer: 1,
      citation: "Điều 12 và Điều 13 Nghị định số 331/2026/NĐ-CP",
      explanation: "Điều 12 và Điều 13 NĐ 331/2026/NĐ-CP cập nhật tiêu chí gắn trực tiếp với phân loại dữ liệu cá nhân: dưới 100.000 chủ thể dữ liệu cá nhân cơ bản HOẶC dưới 10.000 chủ thể dữ liệu cá nhân nhạy cảm (không thuộc ngành nghề đầu tư kinh doanh có điều kiện) -> Cấp độ 2; từ 100.000 cơ bản trở lên HOẶC từ 10.000 nhạy cảm trở lên, hoặc dịch vụ trực tuyến thuộc ngành nghề có điều kiện, hoặc hệ thống thông tin giải quyết thủ tục hành chính -> Cấp độ 3!",
      distractorMap: {
        0: "Sai vì lấy ngưỡng cũ 10.000 người chung chung của NĐ 85/2016 mà bỏ phân tách cơ bản (100.000) / nhạy cảm (10.000), và HTTT giải quyết TTHC là Cấp độ 3 (Điểm b Khoản 2 Điều 13).",
        2: "Sai cả hai ngưỡng (đúng là 100.000 cơ bản và 10.000 nhạy cảm) lẫn cấp độ dịch vụ ngành nghề kinh doanh có điều kiện (thuộc Cấp độ 3).",
        3: "Sai vì Khoản 1 Điều 12 quy định HTTT phục vụ hoạt động nội bộ có xử lý thông tin riêng, thông tin cá nhân nhưng không xử lý BMNN vẫn thuộc Cấp độ 2."
      },
      memoryTip: "Đ12–Đ13 NĐ 331/2026 (Mốc mới!): Cấp 2 ↔ Cấp 3: 100.000 DLCN cơ bản | 10.000 DLCN nhạy cảm; Giải quyết TTHC & Ngành nghề có điều kiện → mặc định CẤP ĐỘ 3!"
    },
    {
      id: "V2B-159",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo các Điều 13, Điều 14 và Điều 15 Nghị định số 331/2026/NĐ-CP, mối tương ứng giữa cấp công trình xây dựng (theo pháp luật về xây dựng) với cấp độ của hệ thống thông tin điều khiển công nghiệp trực tiếp vận hành công trình đó là gì?",
      options: [
        "Công trình cấp IV thuộc HTTT Cấp độ 2; công trình cấp III thuộc HTTT Cấp độ 3; công trình cấp II thuộc HTTT Cấp độ 4; công trình cấp I và cấp đặc biệt thuộc HTTT Cấp độ 5",
        "Công trình cấp III và cấp IV thuộc HTTT Cấp độ 3; công trình cấp I và cấp II thuộc HTTT Cấp độ 4; chỉ riêng công trình quan trọng liên quan an ninh quốc gia mới thuộc HTTT Cấp độ 5",
        "Công trình cấp II, cấp III hoặc cấp IV thuộc HTTT Cấp độ 3; công trình cấp I thuộc HTTT Cấp độ 4; công trình cấp đặc biệt hoặc công trình quan trọng liên quan đến an ninh quốc gia thuộc HTTT Cấp độ 5",
        "Mọi hệ thống thông tin điều khiển công nghiệp không phân biệt cấp công trình xây dựng đều bắt buộc áp dụng thống nhất Cấp độ 4, trừ công trình thuộc lực lượng vũ trang áp dụng Cấp độ 5"
      ],
      answer: 2,
      citation: "Khoản 4 Điều 13, Khoản 3 Điều 14 và Khoản 4 Điều 15 Nghị định số 331/2026/NĐ-CP",
      explanation: "Đối chiếu chuẩn xác ba điều luật: Khoản 4 Điều 13: công trình xây dựng cấp II, cấp III hoặc cấp IV -> HTTT Cấp độ 3; Khoản 3 Điều 14: công trình xây dựng cấp I -> HTTT Cấp độ 4; Khoản 4 Điều 15: công trình xây dựng cấp đặc biệt hoặc công trình quan trọng liên quan đến an ninh quốc gia -> HTTT Cấp độ 5.",
      distractorMap: {
        0: "Sai vì đẩy cấp IV xuống Cấp độ 2 và đẩy cấp II lên Cấp độ 4, cấp I lên Cấp độ 5.",
        1: "Sai vì gộp công trình cấp II lên Cấp độ 4 (thực tế cấp II thuộc Cấp độ 3) và bỏ sót công trình xây dựng cấp đặc biệt ở Cấp độ 5.",
        3: "Sai vì NĐ 331 phân tách rành mạch thành 3 nấc Cấp 3 / Cấp 4 / Cấp 5 theo phân cấp công trình xây dựng."
      },
      memoryTip: "Đ13–Đ15 NĐ 331/2026 (Điều khiển công nghiệp): Công trình Cấp II–III–IV → HTTT Cấp 3 | Công trình Cấp I → HTTT Cấp 4 | Cấp Đặc biệt / CT ANQG → HTTT Cấp 5!"
    },
    {
      id: "V2B-160",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 17 và Khoản 3 Điều 28 Nghị định số 331/2026/NĐ-CP về lập hồ sơ đưa hệ thống thông tin vào Danh mục hệ thống thông tin quan trọng về an ninh quốc gia và hoạt động đánh giá điều kiện an ninh mạng, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Ngoài trường hợp chủ quản tự rà soát theo Điều 16 hoặc phát hiện trong quá trình thẩm định cấp độ, lực lượng chuyên trách bảo vệ an ninh mạng có quyền rà soát và yêu cầu chủ quản lập hồ sơ đưa hệ thống vào Danh mục hệ thống thông tin quan trọng về an ninh quốc gia",
        "Hoạt động đánh giá điều kiện an ninh mạng hệ thống thông tin được thực hiện trong 03 trường hợp: trước khi đưa hệ thống vào vận hành; khi có thay đổi lớn về chức năng, quy mô, công nghệ hoặc mức độ rủi ro an ninh mạng; và theo yêu cầu của cơ quan có thẩm quyền",
        "Nội dung đánh giá điều kiện an ninh mạng bao gồm chính sách, quy chế, quy trình; tổ chức bộ máy, nhân sự; biện pháp quản lý và kỹ thuật; khả năng giám sát, phát hiện, ứng phó sự cố và tuân thủ pháp luật, làm căn cứ xác định đủ hay không đủ điều kiện vận hành",
        "Đánh giá điều kiện an ninh mạng chỉ được tiến hành sau khi hệ thống thông tin đã vận hành chính thức ổn định đủ 12 tháng và không cần thực hiện lại khi hệ thống có thay đổi lớn về chức năng, quy mô, công nghệ hay mức độ rủi ro"
      ],
      answer: 3,
      citation: "Điều 17 và Khoản 3 Điều 28 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 3 Điều 28 NĐ 331/2026 định nghĩa rõ Đánh giá điều kiện an ninh mạng là hoạt động xem xét mức độ đáp ứng các điều kiện ANM TRƯỚC KHI ĐƯA VÀO VẬN HÀNH, SỬ DỤNG; đồng thời điểm b Khoản 3 quy định 03 trường hợp thực hiện gồm: trước khi đưa vào vận hành, khi có thay đổi lớn về chức năng/quy mô/công nghệ hoặc mức độ rủi ro ANM, và theo yêu cầu của cơ quan có thẩm quyền. Do đó phương án cho rằng chỉ đánh giá sau 12 tháng vận hành và không đánh giá lại khi thay đổi lớn là KHÔNG ĐÚNG.",
      distractorMap: {
        0: "Đúng theo Khoản 1, Khoản 2 và Khoản 3 Điều 17 NĐ 331/2026 về 03 cơ chế phát hiện và lập hồ sơ đề nghị đưa hệ thống vào Danh mục HTTT quan trọng về ANQG.",
        1: "Đúng theo Điểm b Khoản 3 Điều 28 NĐ 331/2026 về 03 trường hợp thực hiện đánh giá điều kiện an ninh mạng hệ thống thông tin.",
        2: "Đúng theo Điểm a và Điểm c Khoản 3 Điều 28 NĐ 331/2026 về 05 nội dung đánh giá và 03 mục đích sử dụng kết quả đánh giá điều kiện an ninh mạng."
      },
      memoryTip: "Đ17 & Đ28 k3 NĐ 331/2026: Đánh giá điều kiện ANM làm TRƯỚC KHI VẬN HÀNH, khi có THAY ĐỔI LỚN (chức năng/quy mô/công nghệ/rủi ro) hoặc khi cơ quan có thẩm quyền yêu cầu!"
    },
    {
      id: "V2B-161",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét thẩm quyền thẩm định và phê duyệt cấp độ hệ thống thông tin tại Điều 18 Nghị định số 331/2026/NĐ-CP:\n(I) Đối với hệ thống thông tin đề xuất Cấp độ 1 hoặc Cấp độ 2, đơn vị chuyên trách về an ninh mạng của chủ quản hệ thống thông tin thực hiện thẩm định, phê duyệt hồ sơ đề xuất cấp độ và gửi báo cáo chủ quản.\n(II) Đối với hệ thống thông tin đề xuất Cấp độ 3, đơn vị chuyên trách về an ninh mạng của chủ quản thực hiện thẩm định, còn chủ quản hệ thống thông tin phê duyệt hồ sơ đề xuất cấp độ.\n(III) Đối với hệ thống thông tin đề xuất Cấp độ 4 (không thuộc quân sự, cơ yếu), Bộ Công an chủ trì thẩm định, còn chủ quản hệ thống thông tin phê duyệt hồ sơ đề xuất cấp độ.\n(IV) Đối với hệ thống thông tin đề xuất Cấp độ 5, Bộ Công an trực tiếp phê duyệt cả Danh mục hệ thống thông tin Cấp độ 5 lẫn phương án bảo đảm an ninh mạng thay cho Thủ tướng Chính phủ và chủ quản.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng"
      ],
      answer: 0,
      citation: "Khoản 1, Khoản 2 và Khoản 3 Điều 18 Nghị định số 331/2026/NĐ-CP",
      explanation: "(I), (II), (III) đúng hoàn toàn theo Khoản 1, 2 và Điểm a, d Khoản 3 Điều 18. (IV) SAI vì đối với Cấp độ 5: Bộ Công an (hoặc BQP/Ban Cơ yếu) chủ trì THẨM ĐỊNH; THỦ TƯỚNG CHÍNH PHỦ phê duyệt Danh mục HTTT Cấp độ 5 (Danh mục HTTT quan trọng về ANQG); còn CHỦ QUẢN HTTT phê duyệt phương án bảo đảm an ninh mạng (Điểm d, đ Khoản 3 Điều 18).",
      distractorMap: {
        1: "Sai vì nhận định (IV) gán nhầm thẩm quyền phê duyệt Danh mục Cấp độ 5 của Thủ tướng và phê duyệt phương án của chủ quản cho Bộ Công an, đồng thời bỏ sót (III).",
        2: "Sai vì nhận định (IV) trái Điểm d, đ Khoản 3 Điều 18 và bỏ sót (II).",
        3: "Sai vì nhận định (IV) sai thẩm quyền đối với Cấp độ 5 và bỏ sót (I)."
      },
      memoryTip: "Đ18 NĐ 331/2026 (Ai thẩm định – Ai duyệt?): C1–2: ĐV chuyên trách thẩm định & duyệt | C3: ĐV chuyên trách thẩm định, Chủ quản duyệt | C4: BCA thẩm định, Chủ quản duyệt | C5: BCA thẩm định, THỦ TƯỚNG duyệt Danh mục, Chủ quản duyệt Phương án!"
    },
    {
      id: "V2B-162",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Tại Sở X, Trung tâm Công nghệ thông tin vừa được giao làm đơn vị chuyên trách về an ninh mạng, vừa trực tiếp quản lý, vận hành hệ thống thông tin đề xuất Cấp độ 3; đồng thời Sở X còn một hệ thống thông tin Cấp độ 3 khác được xác định thuộc Danh mục hệ thống thông tin quan trọng về an ninh quốc gia. Theo Khoản 4 Điều 18 và Khoản 4 Điều 20 Nghị định số 331/2026/NĐ-CP, cách xử lý đúng đối với hai hệ thống này là gì?",
      options: [
        "Trung tâm CNTT tự thẩm định luôn hồ sơ đề xuất Cấp độ 3 do mình vận hành để bảo đảm tiến độ hành chính; còn hệ thống Cấp độ 3 thuộc Danh mục quan trọng về ANQG vẫn thẩm định tại nội bộ Sở X theo trình tự Cấp độ 3 thông thường",
        "Với HTTT Cấp độ 3 do mình vận hành, trình chủ quản giao đơn vị trực thuộc đủ năng lực chủ trì thẩm định hoặc lập Hội đồng thẩm định độc lập; với HTTT Cấp độ 3 thuộc Danh mục quan trọng về ANQG thực hiện trình tự như Cấp độ 5",
        "Với hệ thống Cấp độ 3 do mình vận hành, bắt buộc chuyển toàn bộ hồ sơ lên Bộ Công an thẩm định thay chủ quản; với hệ thống Cấp độ 3 thuộc Danh mục quan trọng về ANQG chỉ cần xin thêm ý kiến bằng văn bản của Công an tỉnh X",
        "Với cả hai hệ thống thông tin trên, Sở X chỉ cần thuê một doanh nghiệp tư nhân thẩm định và ký phê duyệt thay mặt chủ quản mà không phải áp dụng trình tự của Cấp độ 5 đối với hệ thống thuộc Danh mục quan trọng về ANQG"
      ],
      answer: 1,
      citation: "Khoản 4 Điều 18 và Khoản 4 Điều 20 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 4 Điều 18 giải quyết xung đột 'vừa đá bóng vừa thổi còi' khi đơn vị chuyên trách ANM đồng thời quản lý, vận hành HTTT bằng 01 trong 02 phương án: (a) Trình chủ quản giao một đơn vị trực thuộc đủ năng lực chủ trì thẩm định; hoặc (b) Trình chủ quản thành lập Hội đồng thẩm định độc lập. Khoản 4 Điều 20 quy định HTTT Cấp 3, Cấp 4 thuộc Danh mục HTTT quan trọng về ANQG phải thực hiện trình tự, thủ tục xác định cấp độ NHƯ ĐỐI VỚI CẤP ĐỘ 5.",
      distractorMap: {
        0: "Sai vì vi phạm nguyên tắc độc lập thẩm định tại Khoản 4 Điều 18 và bỏ qua quy định nâng trình tự lên như Cấp độ 5 tại Khoản 4 Điều 20.",
        2: "Sai vì Cấp độ 3 thông thường không chuyển lên Bộ Công an mà xử lý nội bộ bằng đơn vị khác/Hội đồng độc lập, còn Cấp 3 thuộc Danh mục ANQG phải đi theo đủ trình tự Cấp độ 5.",
        3: "Sai vì doanh nghiệp tư nhân không có thẩm quyền phê duyệt cấp độ và không thể bỏ qua trình tự Cấp độ 5 với hệ thống thuộc Danh mục ANQG."
      },
      memoryTip: "Đ18 k4 & Đ20 k4 NĐ 331/2026: Chuyên trách kiêm Vận hành → giao ĐV trực thuộc khác HOẶC Hội đồng thẩm định độc lập; Cấp 3–4 thuộc Danh mục ANQG → làm thủ tục NHƯ CẤP 5!"
    },
    {
      id: "V2B-163",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 21 và Khoản 5 Điều 22 Nghị định số 331/2026/NĐ-CP, thành phần tài liệu bắt buộc chỉ bổ sung riêng cho Hồ sơ đề xuất cấp độ hệ thống thông tin đề xuất Cấp độ 4 hoặc Cấp độ 5 là gì?",
      options: [
        "Giấy chứng nhận kiểm toán tài chính của Kiểm toán nhà nước đối với tổng mức đầu tư dự án và hợp đồng cam kết mua bảo hiểm rủi ro không gian mạng từ doanh nghiệp bảo hiểm trong nước",
        "Quyết định phê duyệt kiến trúc chính quyền số cấp tỉnh đang còn hiệu lực và biên bản nghiệm thu đường truyền kết nối Internet quốc tế từ ít nhất ba nhà mạng viễn thông có hạ tầng truyền dẫn độc lập",
        "Ý kiến chuyên môn của đơn vị chuyên trách ANM của chủ quản và báo cáo đánh giá rủi ro ANM chi tiết (hệ thống liên quan, nguy cơ tấn công, phạm vi ảnh hưởng, yêu cầu vận hành 24/7 nếu có)",
        "Hợp đồng thuê đơn vị tư vấn an ninh mạng nước ngoài đánh giá hộp trắng mã nguồn toàn hệ thống và văn bản xác nhận không sử dụng thiết bị nhập khẩu của Bộ Khoa học và Công nghệ"
      ],
      answer: 2,
      citation: "Khoản 5 Điều 21 và Khoản 5 Điều 22 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 5 Điều 21 yêu cầu riêng với hồ sơ đề xuất Cấp độ 4 hoặc Cấp độ 5 phải có ý kiến về mặt chuyên môn của đơn vị chuyên trách ANM (của chủ quản). Đồng thời Khoản 5 Điều 22 yêu cầu thuyết minh đề xuất Cấp độ 4–5 phải bao gồm báo cáo đánh giá rủi ro ANM chi tiết hơn, làm rõ 04 nội dung: các HTTT khác liên quan/kết nối; nguy cơ tấn công mạng và mức độ ảnh hưởng; đánh giá phạm vi ảnh hưởng đến lợi ích công cộng/TTATXH/ANQG; và thuyết minh yêu cầu vận hành 24/7 (nếu thuộc Khoản 2 Điều 14).",
      distractorMap: {
        0: "Sai vì Hồ sơ đề xuất cấp độ không yêu cầu chứng nhận kiểm toán tài chính hay hợp đồng bảo hiểm không gian mạng.",
        1: "Sai vì đây không phải các thành phần bắt buộc riêng của hồ sơ đề xuất Cấp độ 4–5 theo Điều 21 và Khoản 5 Điều 22.",
        3: "Sai vì không bắt buộc thuê tư vấn nước ngoài hay xin xác nhận không dùng thiết bị nhập khẩu của Bộ KH&CN."
      },
      memoryTip: "Đ21 k5 & Đ22 k5 NĐ 331/2026 (Riêng Cấp 4–5): Thêm Ý kiến chuyên môn ĐV chuyên trách ANM + Báo cáo đánh giá rủi ro chi tiết (4 nội dung bổ sung)!"
    },
    {
      id: "V2B-164",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Đơn vị vận hành của tỉnh X gửi hồ sơ đề xuất cấp độ cho 01 hệ thống Cấp độ 3 và 01 hệ thống Cấp độ 4. Hồ sơ Cấp độ 4 ban đầu còn thiếu tài liệu phải hướng dẫn bổ sung; sau khi nhận đủ hồ sơ hợp lệ, cơ quan thẩm định tiến hành thẩm định và chuyển chủ quản phê duyệt. Theo Điều 23 và Điều 24 Nghị định số 331/2026/NĐ-CP, bộ thời hạn tối đa tương ứng cho từng bước là bao nhiêu?",
      options: [
        "Phản hồi hồ sơ chưa hợp lệ tối đa 03 ngày làm việc; thẩm định Cấp độ 3 tối đa 10 ngày làm việc; thẩm định Cấp độ 4 tối đa 20 ngày làm việc; phê duyệt cấp độ tối đa 05 ngày làm việc",
        "Phản hồi hồ sơ chưa hợp lệ tối đa 07 ngày làm việc; thẩm định Cấp độ 3 tối đa 20 ngày làm việc; thẩm định Cấp độ 4 tối đa 30 ngày làm việc; phê duyệt cấp độ tối đa 10 ngày làm việc",
        "Phản hồi hồ sơ chưa hợp lệ tối đa 05 ngày làm việc; thẩm định Cấp độ 3 tối đa 15 ngày làm việc; thẩm định Cấp độ 4 tối đa 30 ngày làm việc; phê duyệt cấp độ tối đa 15 ngày làm việc",
        "Phản hồi hồ sơ chưa hợp lệ tối đa 05 ngày làm việc; thẩm định Cấp độ 3 tối đa 15 ngày làm việc; thẩm định Cấp độ 4 (hoặc 5) tối đa 25 ngày làm việc; xử lý phê duyệt cấp độ tối đa 07 ngày làm việc"
      ],
      answer: 3,
      citation: "Khoản 2, Khoản 3 Điều 23 và Khoản 2 Điều 24 Nghị định số 331/2026/NĐ-CP",
      explanation: "Bộ mốc thời hạn chuẩn xác của NĐ 331/2026/NĐ-CP: Phản hồi hướng dẫn bổ sung hồ sơ chưa hợp lệ tối đa 05 ngày làm việc (Khoản 2 Điều 23); thẩm định Cấp độ 3 tối đa 15 ngày làm việc (Điểm a Khoản 3 Điều 23); thẩm định Cấp độ 4 hoặc 5 tối đa 25 ngày làm việc (Điểm b Khoản 3 Điều 23); thời gian xử lý hồ sơ phê duyệt cấp độ tối đa 07 ngày làm việc (Khoản 2 Điều 24).",
      distractorMap: {
        0: "Sai toàn bộ bộ mốc thời hạn khi rút ngắn thành 3 – 10 – 20 – 5 ngày làm việc (lẫn với mốc 03 ngày kiểm tra hồ sơ thẩm định ANM của NĐ 333).",
        1: "Sai khi kéo dài thành 7 – 20 – 30 – 10 ngày làm việc (nhầm với mốc thẩm định 20/30 ngày của NĐ 85/2016 cũ).",
        2: "Sai hai mốc cuối vì thẩm định Cấp 4–5 là 25 ngày (không phải 30 ngày) và phê duyệt cấp độ là 07 ngày (không phải 15 ngày)."
      },
      memoryTip: "Bộ số vàng Đ23–Đ24 NĐ 331/2026: 05 – 15 – 25 – 07 ngày làm việc (Phản hồi 05 | Thẩm định C3: 15 | Thẩm định C4–5: 25 | Phê duyệt: 07)!"
    },
    {
      id: "V2B-165",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 19, Điều 25 và Điều 37 Nghị định số 331/2026/NĐ-CP về xác định cấp độ đối với dự án đầu tư mới, thuê dịch vụ CNTT và xác định lại cấp độ, khẳng định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Đối với hệ thống thông tin đã được phê duyệt cấp độ nhưng cần xác định lại cấp độ cho phù hợp thực tế thì chỉ cần gửi thông báo điều chỉnh ngắn gọn, không phải thực hiện theo trình tự, thủ tục xác định lần đầu",
        "Đối với dự án đầu tư xây dựng mới hoặc mở rộng, nâng cấp, chủ đầu tư xây dựng thuyết minh đề xuất cấp độ và lồng ghép vào báo cáo nghiên cứu khả thi, dự án khả thi ứng dụng CNTT hoặc báo cáo đầu tư",
        "Trong trường hợp thuê dịch vụ CNTT, đơn vị chủ trì thuê dịch vụ lồng ghép thuyết minh đề xuất cấp độ vào kế hoạch, dự án thuê dịch vụ; đơn vị cung cấp dịch vụ phối hợp cập nhật hồ sơ theo hiện trạng hạ tầng đã cài đặt",
        "Hồ sơ đề xuất cấp độ hệ thống thông tin được khuyến khích phê duyệt trước khi cấp có thẩm quyền phê duyệt Báo cáo kinh tế - kỹ thuật, thiết kế cơ sở thuộc BCNKT, Kế hoạch thuê dịch vụ CNTT hoặc Đề cương và dự toán chi tiết"
      ],
      answer: 0,
      citation: "Điều 19, Điều 25 và Điều 37 Nghị định số 331/2026/NĐ-CP",
      explanation: "Điều 25 NĐ 331/2026/NĐ-CP quy định ngắn gọn và dứt khoát: Đối với HTTT đã được phê duyệt cấp độ, trong trường hợp phải xác định lại cấp độ cho phù hợp tình hình thực tế thì THỰC HIỆN THEO TRÌNH TỰ, THỦ TỤC XÁC ĐỊNH LẦN ĐẦU — không có thủ tục rút gọn chỉ gửi thông báo.",
      distractorMap: {
        1: "Đúng theo Khoản 1 Điều 19 về lồng ghép thuyết minh đề xuất cấp độ đối với dự án đầu tư xây dựng mới/nâng cấp.",
        2: "Đúng theo Khoản 2 Điều 19 về trách nhiệm của đơn vị chủ trì thuê dịch vụ và đơn vị cung cấp dịch vụ CNTT.",
        3: "Đúng theo Điều 37 về thời điểm khuyến khích phê duyệt Hồ sơ đề xuất cấp độ trước khi phê duyệt BCKT-KT, TKCS, kế hoạch thuê dịch vụ hoặc đề cương dự toán."
      },
      memoryTip: "Đ25 & Đ37 NĐ 331/2026: Xác định LẠI cấp độ = làm ĐỦ trình tự NHƯ LẦN ĐẦU; Dự án mới khuyến khích duyệt HSĐXCĐ TRƯỚC khi duyệt BCKT-KT/TKCS/Kế hoạch thuê!"
    },
    {
      id: "V2B-166",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 26 và Điều 27 Nghị định số 331/2026/NĐ-CP về kiểm tra an ninh mạng đối với hệ thống thông tin không thuộc Danh mục quan trọng về an ninh quốc gia và hoạt động kiểm tra, đánh giá an ninh mạng, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Hình thức kiểm tra, đánh giá phát hiện mã độc, lỗ hổng, điểm yếu, thử nghiệm xâm nhập hệ thống thông tin gồm 03 hình thức: hộp đen (Black box), hộp xám (Gray box) và hộp trắng (White box)",
        "Khi lực lượng chuyên trách Bộ Công an đề nghị tạm ngừng kiểm tra để giữ nguyên hiện trạng phục vụ điều tra, chủ quản hệ thống thông tin được cách ly ngay hiện trạng mà không cần thiết lập phương án dự phòng tính liên tục kể cả trong trường hợp không khẩn cấp",
        "Việc kiểm tra đối với hệ thống thông tin quân sự do Bộ Quốc phòng chủ trì hoặc có sự thống nhất bằng văn bản của Bộ Quốc phòng; đối với hệ thống thông tin cơ yếu thuộc Ban Cơ yếu Chính phủ do Ban Cơ yếu Chính phủ chủ trì hoặc có sự thống nhất bằng văn bản của Ban",
        "Nội dung kiểm tra, đánh giá phát hiện mã độc, lỗ hổng, điểm yếu, thử nghiệm xâm nhập bao gồm cả đánh giá an toàn mã nguồn đối với phần mềm nội bộ và đưa ra phương án, kế hoạch xử lý lỗ hổng, điểm yếu chưa đạt"
      ],
      answer: 1,
      citation: "Khoản 2, 3, 4 Điều 26 và Khoản 3, Khoản 4 Điều 27 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 2 Điều 26 NĐ 331/2026/NĐ-CP quy định: khi giữ nguyên hiện trạng hệ thống để phục vụ điều tra/khắc phục, chủ quản hệ thống thông tin PHẢI THIẾT LẬP PHƯƠNG ÁN DỰ PHÒNG, BẢO ĐẢM TÍNH LIÊN TỤC CỦA HỆ THỐNG trước khi thực hiện cách ly hiện trạng, TRỪ trường hợp khẩn cấp để ngăn chặn ngay hành vi xâm phạm an ninh quốc gia.",
      distractorMap: {
        0: "Đúng theo Khoản 4 Điều 27 quy định đủ 03 hình thức kiểm tra hộp đen, hộp xám và hộp trắng.",
        2: "Đúng theo Khoản 3 và Khoản 4 Điều 26 về thẩm quyền kiểm tra đối với HTTT quân sự và HTTT cơ yếu.",
        3: "Đúng theo Điểm c và Điểm d Khoản 3 Điều 27 về đánh giá an toàn mã nguồn phần mềm nội bộ và phương án xử lý lỗ hổng."
      },
      memoryTip: "Đ26–Đ27 NĐ 331/2026: Cách ly giữ hiện trạng → PHẢI có phương án dự phòng tính liên tục TRƯỚC (trừ khẩn cấp ANQG); Pentest gồm 3 hình thức Black/Gray/White box!"
    },
    {
      id: "V2B-167",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các quy định về Phương án bảo đảm an ninh mạng và Yêu cầu chung bảo đảm an ninh mạng theo cấp độ tại Điều 29 và Khoản 1–7 Điều 30 Nghị định số 331/2026/NĐ-CP:\n(I) Yêu cầu cơ bản về bảo đảm an ninh mạng đối với từng cấp độ tại Nghị định này là yêu cầu tối thiểu gồm yêu cầu cơ bản về quản lý và yêu cầu cơ bản về kỹ thuật, KHÔNG bao gồm các yêu cầu bảo đảm an ninh vật lý.\n(II) Quy chế bảo đảm an ninh mạng cho hệ thống phải được cấp có thẩm quyền phê duyệt, ban hành TRƯỚC KHI Hồ sơ đề xuất cấp độ được phê duyệt.\n(III) Phương án bảo đảm an ninh mạng cho hệ thống Cấp độ 1, 2, 3 phải xem xét khả năng dùng chung giải pháp bảo vệ, chia sẻ tài nguyên để tối ưu hiệu năng, tránh đầu tư thừa, trùng lặp, lãng phí.\n(IV) Hệ thống thông tin xây dựng mới được phép đưa vào vận hành, khai thác chính thức trước rồi hoàn thiện triển khai phương án bảo đảm an ninh mạng trong vòng 06 tháng sau nghiệm thu.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng"
      ],
      answer: 2,
      citation: "Khoản 2, Khoản 5, Khoản 6 và Khoản 7 Điều 30 Nghị định số 331/2026/NĐ-CP",
      explanation: "(I) đúng nguyên văn Khoản 2 Điều 30 (không bao gồm an ninh vật lý); (II) đúng nguyên văn Khoản 7 Điều 30 (Quy chế ANM ban hành TRƯỚC KHI phê duyệt HSĐXCĐ); (III) đúng theo Điểm a Khoản 5 Điều 30. (IV) SAI vì Khoản 6 Điều 30 bắt buộc hệ thống đầu tư mới hoặc mở rộng, nâng cấp phải triển khai ĐẦY ĐỦ phương án bảo đảm ANM đã phê duyệt TRƯỚC KHI ĐƯA VÀO VẬN HÀNH, KHAI THÁC.",
      distractorMap: {
        0: "Sai vì nhận định (IV) trái Khoản 6 Điều 30 (phải triển khai đủ phương án trước khi vận hành) và bỏ sót (III).",
        1: "Sai vì nhận định (IV) sai thời điểm triển khai phương án bảo đảm ANM và bỏ sót (II).",
        3: "Sai vì nhận định (IV) trái quy định tại Khoản 6 Điều 30 và bỏ sót (I)."
      },
      memoryTip: "Đ30 NĐ 331/2026 (3 bẫy cực hiểm!): (1) Yêu cầu cơ bản KHÔNG gồm an ninh vật lý; (2) Quy chế ANM duyệt TRƯỚC HSĐXCĐ; (3) Triển khai ĐỦ phương án TRƯỚC KHI vận hành!"
    },
    {
      id: "V2B-168",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét yêu cầu thiết kế khi triển khai hệ thống thông tin theo hình thức thuê dịch vụ CNTT tại Trung tâm dữ liệu hoặc Điện toán đám mây quy định tại Khoản 8 và Khoản 9 Điều 30 Nghị định số 331/2026/NĐ-CP:\n(I) Hệ thống thông tin Cấp độ 3 và Cấp độ 4 phải được thiết kế tách riêng, độc lập về lô-gic với các hệ thống khác; các vùng mạng và phân vùng lưu trữ cũng tách riêng, độc lập về lô-gic.\n(II) Hệ thống thông tin Cấp độ 5 hoặc hệ thống thông tin quan trọng về an ninh quốc gia phải được thiết kế tách riêng, độc lập về VẬT LÝ với hệ thống khác; phân vùng lưu trữ và thiết bị mạng chính cũng phân tách độc lập về VẬT LÝ.\n(III) Đối với hệ thống Cấp độ 5 hoặc quan trọng về ANQG tách biệt vật lý, các giải pháp an ninh mạng dùng chung vẫn được phép triển khai nếu chỉ thực hiện chức năng giám sát, phát hiện, cảnh báo hoặc bảo vệ lớp biên mà không tạo khả năng truy cập, điều khiển hay can thiệp trực tiếp dữ liệu nội bộ.\n(IV) Trong hệ thống Cấp độ 5 thuê dịch vụ đám mây, các vùng mạng bên trong cùng hệ thống đó cũng bắt buộc phải tách riêng hoàn toàn bằng thiết bị mạng vật lý khác nhau chứ không được tách về lô-gic.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng"
      ],
      answer: 3,
      citation: "Khoản 8 và Khoản 9 Điều 30 Nghị định số 331/2026/NĐ-CP",
      explanation: "(I) đúng theo Khoản 8 Điều 30 (Cấp 3–4 tách độc lập về LÔ-GIC); (II) đúng theo Điểm a, c, d Khoản 9 Điều 30 (Cấp 5/ANQG tách hệ thống, lưu trữ, thiết bị mạng chính về VẬT LÝ); (III) đúng nguyên văn Điểm đ Khoản 9 Điều 30. (IV) SAI vì Điểm b Khoản 9 Điều 30 quy định các vùng mạng TRONG hệ thống Cấp độ 5 được thiết kế tách riêng, độc lập với nhau về LÔ-GIC (không bắt buộc tách vật lý giữa các vùng mạng nội bộ của chính hệ thống đó).",
      distractorMap: {
        0: "Sai vì nhận định (IV) hiểu nhầm Điểm b Khoản 9 Điều 30 (vùng mạng trong hệ thống Cấp 5 tách về lô-gic) và bỏ sót (III).",
        1: "Sai vì nhận định (IV) trái Điểm b Khoản 9 Điều 30 và bỏ sót (II).",
        2: "Sai vì nhận định (IV) sai yêu cầu vùng mạng của Cấp 5 và bỏ sót (I)."
      },
      memoryTip: "Đ30 k8–9 NĐ 331/2026 (Thuê Cloud/TTDL): Cấp 3–4 = Tách LÔ-GIC cả 3; Cấp 5/ANQG = Hệ thống + Lưu trữ + Thiết bị mạng chính tách VẬT LÝ, riêng Vùng mạng nội bộ tách LÔ-GIC; Giải pháp ANM dùng chung chỉ giám sát/cảnh báo/lớp biên!"
    },
    {
      id: "V2B-169",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Chủ quản một hệ thống thông tin Cấp độ 3 dự định giao ngay cho chính đơn vị trực tiếp vận hành hệ thống tự kiểm tra, đánh giá an ninh mạng định kỳ; đồng thời một hệ thống Cấp độ 4 khác vừa nâng cấp thay đổi lớn toàn bộ kiến trúc hệ thống. Theo Điểm c Khoản 2 Điều 31 Nghị định số 331/2026/NĐ-CP, phương án tổ chức kiểm tra, đánh giá nào là ĐÚNG?",
      options: [
        "HTTT Cấp độ 3 có thể tự đánh giá nội bộ nhưng phải do bộ phận, đơn vị độc lập với đơn vị trực tiếp vận hành; HTTT Cấp độ 4 thay đổi lớn kiến trúc do tổ chức chuyên môn cấp phép, chỉ định hoặc ĐVSN nhà nước phù hợp thực hiện",
        "Đơn vị trực tiếp vận hành hệ thống thông tin Cấp độ 3 được phép tự kiểm tra, đánh giá định kỳ hằng năm để tiết kiệm ngân sách; hệ thống Cấp độ 4 có thay đổi lớn về kiến trúc vẫn được tự đánh giá nội bộ hoàn toàn vì chưa đạt Cấp độ 5",
        "Cả hai hệ thống thông tin Cấp độ 3 và Cấp độ 4 đều tuyệt đối không được áp dụng tự đánh giá nội bộ mà bắt buộc phải thuê tổ chức kiểm toán quốc tế độc lập thực hiện đánh giá tuân thủ theo chuẩn ISO/IEC 27001 hằng năm",
        "Chủ quản hệ thống thông tin được miễn hoàn toàn trách nhiệm pháp lý về tính trung thực, đầy đủ của kết quả tự đánh giá nội bộ nếu đã thuê tổ chức chuyên môn bên ngoài kiểm tra một lần trong vòng ba năm gần nhất"
      ],
      answer: 0,
      citation: "Điểm c Khoản 2 Điều 31 Nghị định số 331/2026/NĐ-CP",
      explanation: "Điểm c Khoản 2 Điều 31 đặt ranh giới chuẩn xác: (1) Tự đánh giá nội bộ được phép với điều kiện bắt buộc phải do bộ phận hoặc đơn vị ĐỘC LẬP với đơn vị trực tiếp vận hành thực hiện, tuân thủ biểu mẫu, tiêu chí, phương pháp của CQNN; (2) Kiểm tra, đánh giá bởi tổ chức chuyên môn được cấp phép/chỉ định/ĐVSN nhà nước phù hợp áp dụng trong 05 trường hợp, gồm Cấp 5/ANQG, sự cố nghiêm trọng/nguy cơ cao, THAY ĐỔI LỚN về chức năng/phạm vi/kiến trúc/công nghệ, dấu hiệu tự đánh giá không trung thực hoặc theo yêu cầu CQNN có thẩm quyền.",
      distractorMap: {
        1: "Sai vì cấm đơn vị trực tiếp vận hành tự đánh giá và bỏ qua trường hợp 'thay đổi lớn về kiến trúc' phải đánh giá bởi tổ chức chuyên môn.",
        2: "Sai vì NĐ 331 cho phép tự đánh giá nội bộ (khi bảo đảm tính độc lập) và không bắt buộc thuê tổ chức quốc tế.",
        3: "Sai vì chủ quản luôn chịu trách nhiệm trước pháp luật về tính trung thực, đầy đủ, chính xác của kết quả đánh giá."
      },
      memoryTip: "Đ31 k2c NĐ 331/2026: Tự đánh giá nội bộ = bộ phận ĐỘC LẬP với vận hành; Tổ chức chuyên môn bên ngoài = Cấp 5/ANQG + Sự cố nghiêm trọng + Thay đổi lớn kiến trúc + Dấu hiệu gian dối + Yêu cầu CQNN!"
    },
    {
      id: "V2B-170",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Hệ thống thông tin của Cơ quan A (không thuộc Bộ Quốc phòng) liên tiếp gặp 03 sự cố trong năm: Sự cố 1 là sự cố thông thường không gây gián đoạn nghiêm trọng; Sự cố 2 là sự cố an ninh mạng nghiêm trọng; Sự cố 3 có dấu hiệu xâm phạm an ninh quốc gia và làm gián đoạn nghiêm trọng toàn hệ thống. Theo Điểm d Khoản 2 Điều 31 Nghị định số 331/2026/NĐ-CP, thời hạn báo cáo tương ứng cho 03 sự cố gửi cơ quan chuyên trách Bộ Công an là bao nhiêu?",
      options: [
        "Sự cố 1 báo cáo trong 05 ngày làm việc; Sự cố 2 thông báo ban đầu trong 48 giờ; Sự cố 3 báo cáo trong 12 giờ kể từ khi phát hiện",
        "Sự cố 1 báo cáo nguyên nhân, phạm vi, khắc phục trong 72 giờ; Sự cố 2 thông báo ban đầu trong 24 giờ; Sự cố 3 phải báo cáo NGAY KHI PHÁT HIỆN",
        "Sự cố 1 chỉ tổng hợp vào báo cáo định kỳ cuối năm ngày 25/12; Sự cố 2 báo cáo trong 72 giờ; Sự cố 3 thông báo ban đầu trong 24 giờ kể từ khi phát hiện",
        "Cả ba sự cố đều áp dụng chung một mốc báo cáo duy nhất là trong vòng 24 giờ kể từ khi hoàn thành điều tra, khắc phục xong sự cố"
      ],
      answer: 1,
      citation: "Điểm d Khoản 2 Điều 31 Nghị định số 331/2026/NĐ-CP",
      explanation: "Điểm d Khoản 2 Điều 31 NĐ 331/2026/NĐ-CP thiết kế thang báo cáo 3 nấc cực rõ: (1) Báo cáo nguyên nhân, phạm vi ảnh hưởng, biện pháp khắc phục trong thời hạn 72 GIỜ kể từ khi phát hiện sự cố (sự cố phức tạp thì báo sơ bộ rồi cập nhật/kết thúc); (2) Thông báo ban đầu về sự cố ANM nghiêm trọng trong thời hạn 24 GIỜ kể từ khi phát hiện; (3) Sự cố có dấu hiệu xâm phạm ANQG, TTATXH hoặc gây gián đoạn nghiêm trọng hoạt động HTTT thì báo cáo NGAY KHI PHÁT HIỆN.",
      distractorMap: {
        0: "Sai cả ba mốc thời hạn khi thay thế bằng 05 ngày, 48 giờ và 12 giờ.",
        2: "Sai vì dịch chuyển xuống 1 nấc cả ba loại sự cố (không chờ báo cáo cuối năm và sự cố xâm phạm ANQG phải báo ngay khi phát hiện).",
        3: "Sai vì mốc thời hạn tính từ THỜI ĐIỂM PHÁT HIỆN (không phải sau khi khắc phục xong) và phân thành 3 nấc Ngay / 24h / 72h."
      },
      memoryTip: "Đ31 k2d NĐ 331/2026 (3 nấc báo cáo sự cố tính từ lúc PHÁT HIỆN): Xâm phạm ANQG/gián đoạn nghiêm trọng = NGAY | Nghiêm trọng = 24 GIỜ | Đầy đủ nguyên nhân & khắc phục = 72 GIỜ!"
    },
    {
      id: "V2B-171",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 36 và Phụ lục ban hành kèm theo Nghị định số 331/2026/NĐ-CP về hệ thống mẫu văn bản xác định cấp độ và nội dung báo cáo công tác bảo đảm an ninh mạng hệ thống thông tin, tổ hợp phân biệt nào sau đây ĐÚNG?",
      options: [
        "Phụ lục gồm 05 mẫu văn bản áp dụng riêng cho hệ thống Cấp độ 4 và Cấp độ 5; trong đó Mẫu số 01 là Quyết định phê duyệt cấp độ của Thủ tướng Chính phủ và Mẫu số 05 là biên bản bàn giao hạ tầng kỹ thuật sau nghiệm thu",
        "Phụ lục gồm 10 mẫu văn bản có hiệu lực hướng dẫn tham khảo không bắt buộc; trong đó Mẫu số 06 và Mẫu số 07 dùng chung một biểu mẫu duy nhất để phê duyệt cả cấp độ lẫn phương án bảo đảm an ninh mạng cho mọi cấp độ từ 1 đến 5",
        "Phụ lục gồm 08 mẫu văn bản, tách riêng Mẫu số 01 (đề nghị thẩm định, phê duyệt), Mẫu số 02 (đề nghị thẩm định), Mẫu số 03 (xin ý kiến chuyên môn), Mẫu số 06 (QĐ phê duyệt cấp độ), Mẫu số 07 (QĐ phê duyệt phương án ANM) và Mẫu số 08 (báo cáo)",
        "Phụ lục gồm 06 mẫu văn bản do Bộ Công an ban hành kèm thông tư riêng; trong đó báo cáo tại Điều 36 không yêu cầu liệt kê thông tin Quyết định ban hành Quy chế bảo đảm an ninh mạng hay lộ trình hoàn thiện tiêu chí chưa đáp ứng"
      ],
      answer: 2,
      citation: "Điều 36 và Phụ lục (Mẫu số 01 đến Mẫu số 08) Nghị định số 331/2026/NĐ-CP",
      explanation: "Phụ lục NĐ 331/2026/NĐ-CP ban hành đúng 08 mẫu văn bản tương ứng rành mạch từng bước: Mẫu 01 đề nghị thẩm định, phê duyệt (dùng cho Cấp 1–2 gửi đơn vị chuyên trách ANM); Mẫu 02 đề nghị thẩm định (Cấp 3–4–5); Mẫu 03 xin ý kiến chuyên môn (Cấp 4–5); Mẫu 04 Ý kiến thẩm định; Mẫu 05 Tờ trình phê duyệt; Mẫu 06 QĐ phê duyệt cấp độ; Mẫu 07 QĐ phê duyệt phương án bảo đảm ANM (dùng cho Cấp 5 khi Thủ tướng duyệt Danh mục còn chủ quản duyệt phương án); Mẫu 08 Mẫu báo cáo (phản ánh đủ 12 nhóm nội dung tại Điều 36).",
      distractorMap: {
        0: "Sai số lượng mẫu (08 mẫu chứ không phải 05) và gán sai hoàn toàn tên Mẫu số 01, Mẫu số 05.",
        1: "Sai số lượng mẫu (08 mẫu chứ không phải 10) và gộp nhầm Mẫu số 06 với Mẫu số 07 (tách riêng vì Cấp 5 chủ quản chỉ duyệt phương án ANM theo Mẫu 07).",
        3: "Sai vì Phụ lục 08 mẫu ban hành trực tiếp kèm NĐ 331/2026 và Khoản 10, 11 Điều 36 bắt buộc báo cáo lộ trình hoàn thiện tiêu chí chưa đạt và Quyết định ban hành Quy chế ANM."
      },
      memoryTip: "PL NĐ 331/2026 (08 Mẫu): M01 Thẩm định+Duyệt (C1–2) | M02 Thẩm định | M03 Xin ý kiến CM (C4–5) | M04 Ý kiến TĐ | M05 Tờ trình | M06 QĐ Cấp độ | M07 QĐ Phương án ANM (C5) | M08 Báo cáo (12 mục Đ36)!"
    },
    {
      id: "V2B-172",
      round: 2,
      tier: "danh-do",
      docId: "DOC19",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "Một dự án xây dựng hệ thống thông tin đang trong quá trình đầu tư từ tháng 02/2026 (trước ngày 01/7/2026) nhưng đến thời điểm Nghị định số 331/2026/NĐ-CP có hiệu lực (19/8/2026) vẫn chưa hoàn thành phê duyệt cấp độ. Theo Điều 39 Nghị định số 331/2026/NĐ-CP, chủ đầu tư được xử lý chuyển tiếp như thế nào?",
      options: [
        "Phải hủy bỏ toàn bộ hồ sơ đề xuất cấp độ đã lập theo Nghị định 85/2016/NĐ-CP để lập lại từ đầu theo Nghị định 331/2026/NĐ-CP và hoàn thành thẩm định trong 03 tháng kể từ ngày 19/8/2026",
        "Được miễn hoàn toàn thủ tục phê duyệt cấp độ đến khi hết thời hạn bảo hành hệ thống thông tin, sau đó mới áp dụng các quy chuẩn có cụm từ \"an ninh mạng\" của Nghị định 331/2026/NĐ-CP",
        "Tiếp tục hoàn thành thẩm định, phê duyệt cấp độ theo Nghị định 85/2016/NĐ-CP trong 12 tháng kể từ ngày 19/8/2026 và có thêm 24 tháng tiếp theo để đáp ứng tiêu chuẩn Nghị định 331/2026/NĐ-CP",
        "Trong 06 tháng kể từ 01/7/2026 (ngày Luật 116/2025 có hiệu lực) hoàn thành thẩm định, duyệt cấp độ theo NĐ 85/2016; trong 12 tháng kể từ 01/7/2026 phải bảo đảm điều kiện, tiêu chuẩn, biện pháp theo NĐ 331/2026"
      ],
      answer: 3,
      citation: "Điều 38 và Điều 39 Nghị định số 331/2026/NĐ-CP",
      explanation: "Khoản 1 Điều 39 NĐ 331/2026/NĐ-CP quy định rất chính xác mốc tính là kể từ ngày Luật ANM 116/2025/QH15 có hiệu lực (01/7/2026), KHÔNG phải từ ngày NĐ 331 có hiệu lực (19/8/2026): hệ thống đang đầu tư trước 01/7/2026 có 06 THÁNG (đến 01/01/2027) để hoàn thành thẩm định, phê duyệt cấp độ theo NĐ 85/2016/NĐ-CP, và có 12 THÁNG (đến 01/7/2027) để bảo đảm điều kiện, tiêu chuẩn, biện pháp tương ứng theo NĐ 331/2026/NĐ-CP. Đồng thời Khoản 2 quy định thuật ngữ 'an toàn thông tin mạng'/'an toàn HTTT' trong TCVN/QCVN hiểu tương đương 'an ninh mạng'.",
      distractorMap: {
        0: "Sai vì không bắt hủy bỏ hồ sơ cũ mà cho phép hoàn tất thẩm định, phê duyệt theo NĐ 85/2016 trong 06 tháng kể từ 01/7/2026.",
        1: "Sai vì không có quy định miễn phê duyệt cấp độ đến hết bảo hành và TCVN/QCVN dùng thuật ngữ 'ATTTM' vẫn được hiểu tương đương 'an ninh mạng'.",
        2: "Sai cả mốc bắt đầu tính (tính từ 01/7/2026, không phải 19/8/2026) lẫn thời hạn (06 tháng và 12 tháng, không phải 12 tháng và 24 tháng)."
      },
      memoryTip: "Đ39 NĐ 331/2026 (Chuyển tiếp dự án trước 01/7/2026 — TÍNH TỪ 01/7/2026!): 06 THÁNG duyệt cấp độ theo NĐ 85/2016 → 12 THÁNG đáp ứng đủ chuẩn NĐ 331/2026!"
    },
    {
      id: "V2B-173",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Khoản 7, Khoản 8 Điều 3 và Khoản 2 Điều 4 Nghị định số 333/2026/NĐ-CP, khái niệm \"Chuyên ngành an ninh mạng\", \"Mật mã an ninh\" và điều kiện tiên quyết để áp dụng biện pháp bảo vệ an ninh mạng được quy định như thế nào?",
      options: [
        "Chuyên ngành ANM gồm nhóm ngành ANM, ATTT, ANM và PCTP CNC; mật mã an ninh do Bộ Công an nghiên cứu, phát triển để bảo mật dữ liệu thuộc quản lý của Bộ Công an; biện pháp chỉ áp dụng sau quyết định phê duyệt bằng văn bản",
        "Chuyên ngành ANM bao gồm mọi ngành công nghệ thông tin, điện tử viễn thông và khoa học dữ liệu; mật mã an ninh là tên gọi mới thay thế hoàn toàn mật mã cơ yếu của Ban Cơ yếu Chính phủ; biện pháp áp dụng ngay theo lệnh miệng không cần văn bản",
        "Chuyên ngành ANM chỉ bao gồm duy nhất ngành đào tạo tại các học viện thuộc Bộ Công an; mật mã an ninh là mật mã dân sự thương mại dùng riêng cho ngân hàng; biện pháp bảo vệ ANM chỉ cần sự đồng ý của chủ quản hệ thống thông tin",
        "Chuyên ngành ANM không bao gồm nhóm ngành an toàn thông tin; mật mã an ninh do Bộ Khoa học và Công nghệ nghiên cứu ban hành để bảo vệ dữ liệu mở; biện pháp bảo vệ ANM được áp dụng tự động qua phần mềm không cần phê duyệt"
      ],
      answer: 0,
      citation: "Khoản 7, Khoản 8 Điều 3 và Khoản 2 Điều 4 Nghị định số 333/2026/NĐ-CP",
      explanation: "Khoản 7 Điều 3 NĐ 333/2026 định nghĩa 'Chuyên ngành an ninh mạng' là các chuyên ngành đào tạo thuộc nhóm ngành an ninh mạng, an toàn thông tin, ngành an ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao. Khoản 8 Điều 3 định nghĩa 'Mật mã an ninh' là kỹ thuật mật mã và sản phẩm mật mã do Bộ Công an nghiên cứu, xây dựng, phát triển để bảo mật hoặc xác thực dữ liệu thuộc phạm vi quản lý của Bộ Công an. Khoản 2 Điều 4 khẳng định các biện pháp bảo vệ ANM chỉ được thực hiện sau khi có quyết định phê duyệt bằng văn bản của người có thẩm quyền.",
      distractorMap: {
        1: "Sai vì mở rộng quá phạm vi chuyên ngành ANM sang mọi ngành CNTT, đánh đồng mật mã an ninh với mật mã cơ yếu và bỏ qua yêu cầu quyết định phê duyệt bằng văn bản.",
        2: "Sai vì giới hạn sai chuyên ngành ANM vào trường công an và nhầm mật mã an ninh với mật mã dân sự.",
        3: "Sai vì chuyên ngành ANM có bao gồm nhóm ngành an toàn thông tin và mật mã an ninh do Bộ Công an nghiên cứu phát triển, không phải Bộ KH&CN."
      },
      memoryTip: "Đ3–Đ4 NĐ 333/2026: Chuyên ngành ANM = ANM + ATTT + ANM & PCTP CNC; Mật mã an ninh = của BỘ CÔNG AN; Biện pháp ANM chỉ áp dụng sau QĐ PHÊ DUYỆT BẰNG VĂN BẢN!"
    },
    {
      id: "V2B-174",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Điều 5 Nghị định số 333/2026/NĐ-CP về trình tự, thủ tục thẩm định an ninh mạng đối với hệ thống thông tin quan trọng về an ninh quốc gia, các mốc thời hạn kiểm tra tính hợp lệ hồ sơ, thẩm định an ninh mạng và khảo sát thực tế được quy định như thế nào?",
      options: [
        "Kiểm tra tính hợp lệ hồ sơ trong 05 ngày làm việc; tổ chức thẩm định tối đa 30 ngày làm việc; thời gian khảo sát thực tế không quá 10 ngày làm việc và được tính gộp vào thời hạn thẩm định",
        "Kiểm tra tính hợp lệ hồ sơ trong 03 ngày làm việc; tổ chức thẩm định tối đa 25 ngày làm việc kể từ ngày cấp giấy tiếp nhận hợp lệ; thời gian khảo sát thực tế không quá 07 ngày làm việc và KHÔNG tính vào thời hạn thẩm định 25 ngày",
        "Kiểm tra tính hợp lệ hồ sơ trong 07 ngày làm việc; tổ chức thẩm định tối đa 15 ngày làm việc; nếu kết quả xác định cấp độ đã làm rõ nội dung thì vẫn bắt buộc thẩm định lại toàn bộ từ đầu không được kế thừa",
        "Kiểm tra tính hợp lệ hồ sơ trong 02 ngày làm việc; tổ chức thẩm định tối đa 20 ngày làm việc; trong quá trình khảo sát thực tế cơ quan thẩm định có quyền yêu cầu tạm dừng vận hành hệ thống tối đa 03 ngày"
      ],
      answer: 1,
      citation: "Khoản 2, Khoản 7 và Khoản 8 Điều 5 Nghị định số 333/2026/NĐ-CP",
      explanation: "Điều 5 NĐ 333/2026/NĐ-CP ấn định chuẩn xác: (1) Kế thừa kết quả xác định cấp độ, không thẩm định lại nội dung đã kết luận trừ khi có thay đổi ảnh hưởng cấp độ/ANQG (Khoản 2); (2) Kiểm tra tính hợp lệ hồ sơ trong 03 NGÀY LÀM VIỆC (Điểm b Khoản 7); (3) Thời hạn thẩm định tối đa 25 NGÀY LÀM VIỆC kể từ ngày cấp giấy tiếp nhận hồ sơ hợp lệ (Điểm c Khoản 7); (4) Khảo sát, đánh giá thực tế không ảnh hưởng hoạt động bình thường, tối đa 07 NGÀY LÀM VIỆC và KHÔNG TÍNH vào thời hạn thẩm định 25 ngày (Khoản 8).",
      distractorMap: {
        0: "Sai cả ba con số (05/30/10 thay vì 03/25/07) và sai nguyên tắc tính gộp thời gian khảo sát thực tế.",
        2: "Sai hai con số thời hạn và trái nguyên tắc kế thừa kết quả xác định cấp độ tại Khoản 2 Điều 5.",
        3: "Sai con số thời hạn (03 và 25 ngày) và trái nguyên tắc khảo sát thực tế không được làm ảnh hưởng đến hoạt động bình thường của hệ thống tại Khoản 8 Điều 5."
      },
      memoryTip: "Đ5 NĐ 333/2026 (Thẩm định ANM HTTT QG ANQG): Kế thừa cấp độ | Kiểm tra HS: 03 ngày LV | Thẩm định: ≤ 25 ngày LV | Khảo sát thực tế: ≤ 07 ngày LV (KHÔNG tính vào 25 ngày)!"
    },
    {
      id: "V2B-175",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 6 Nghị định số 333/2026/NĐ-CP về đánh giá, chứng nhận đủ điều kiện an ninh mạng đối với hệ thống thông tin quan trọng về an ninh quốc gia, khẳng định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Hệ thống thông tin quan trọng về an ninh quốc gia phải được đánh giá, chứng nhận đủ điều kiện an ninh mạng trước khi đưa vào vận hành, sử dụng và chủ quản phải duy trì đáp ứng điều kiện suốt quá trình vận hành",
        "Một trong các điều kiện đủ điều kiện ANM là tách biệt môi trường vận hành chính thức với môi trường phát triển, kiểm tra, thử nghiệm; sản phẩm, thiết bị đã bị lực lượng chuyên trách cảnh báo nguy cơ không được đưa vào sử dụng khi chưa khắc phục",
        "Trường hợp hệ thống chưa đáp ứng đủ điều kiện an ninh mạng và nhận thông báo yêu cầu khắc phục, chủ quản vẫn được phép đưa hệ thống vào vận hành tạm thời trong 90 ngày rồi mới bổ sung, hoàn thiện để xin cấp Giấy chứng nhận",
        "Thời hạn kiểm tra tính hợp lệ của hồ sơ đề nghị đánh giá điều kiện ANM tối đa 03 ngày làm việc và thời hạn tổ chức đánh giá tối đa 25 ngày làm việc kể từ ngày cấp giấy tiếp nhận hồ sơ hợp lệ"
      ],
      answer: 2,
      citation: "Khoản 2, Khoản 3, Khoản 7, Khoản 8, Khoản 9 và Khoản 10 Điều 6 Nghị định số 333/2026/NĐ-CP",
      explanation: "Khoản 8, 9, 10 Điều 6 NĐ 333/2026 quy định nghiêm ngặt: khi hệ thống chưa đáp ứng điều kiện ANM, chủ quản phải bổ sung, hoàn thiện, nâng cấp, khắc phục TRƯỚC KHI ĐƯA VÀO VẬN HÀNH, SỬ DỤNG; trường hợp không thực hiện hoặc thực hiện không đầy đủ mà vẫn đưa hệ thống vào vận hành sẽ bị xử lý theo pháp luật; Giấy chứng nhận đủ điều kiện ANM là căn cứ để đưa hệ thống vào vận hành.",
      distractorMap: {
        0: "Đúng theo Khoản 2 Điều 6 về yêu cầu chứng nhận trước khi vận hành và duy trì suốt quá trình vận hành.",
        1: "Đúng theo Điểm e và Điểm h Khoản 3 Điều 6 về điều kiện tách biệt môi trường và kiểm soát thiết bị đã có cảnh báo nguy cơ.",
        3: "Đúng theo Điểm b và Điểm c Khoản 7 Điều 6 về thời hạn 03 ngày làm việc và 25 ngày làm việc."
      },
      memoryTip: "Đ6 NĐ 333/2026: Chưa có Giấy chứng nhận đủ điều kiện ANM → CẤM đưa HTTT QG ANQG vào vận hành (không có ngoại lệ vận hành tạm 90 ngày); Kiểm tra HS 03 ngày LV – Đánh giá 25 ngày LV!"
    },
    {
      id: "V2B-176",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các mốc thời hạn thông báo và báo cáo trong hoạt động giám sát và kiểm tra an ninh mạng đối với hệ thống thông tin quan trọng về an ninh quốc gia tại Điều 7 và Điều 8 Nghị định số 333/2026/NĐ-CP:\n(I) Trong trường hợp khẩn cấp không thể thông báo trước khi giám sát ANM hoặc kiểm tra ANM đột xuất, lực lượng chuyên trách triển khai ngay và gửi văn bản thông báo cho chủ quản trong thời hạn 24 giờ kể từ thời điểm triển khai/bắt đầu.\n(II) Chủ quản HTTT quan trọng về ANQG gửi văn bản thông báo kết quả tự kiểm tra định kỳ hằng năm cho lực lượng chuyên trách có thẩm quyền trước ngày 01 tháng 10 hằng năm.\n(III) Trước khi kiểm tra đột xuất HTTT quan trọng về ANQG, lực lượng chuyên trách thông báo bằng văn bản ít nhất 12 giờ khi xảy ra sự cố/hành vi xâm phạm ANM, và ít nhất 72 giờ khi có yêu cầu quản lý nhà nước hoặc hết thời hạn khắc phục lỗ hổng theo khuyến cáo.\n(IV) Khi kiểm tra đột xuất theo yêu cầu quản lý nhà nước, lực lượng chuyên trách chỉ cần thông báo bằng văn bản trước ít nhất 06 giờ và có tối đa 60 ngày làm việc để thông báo kết quả kiểm tra.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng"
      ],
      answer: 3,
      citation: "Điểm b Khoản 5 Điều 7 và Khoản 5, 6, 8 Điều 8 Nghị định số 333/2026/NĐ-CP",
      explanation: "(I) đúng theo Điểm b Khoản 5 Điều 7 và Khoản 8 Điều 8 (24 giờ); (II) đúng theo Điểm b Khoản 5 Điều 8 (trước ngày 01/10 hằng năm); (III) đúng theo Điểm a Khoản 6 Điều 8 (ít nhất 12 giờ với sự cố/xâm phạm; ít nhất 72 giờ với yêu cầu QLNN/hết hạn khắc phục lỗ hổng). (IV) SAI vì yêu cầu QLNN phải báo trước ít nhất 72 giờ (không phải 06 giờ) và thời hạn thông báo kết quả kiểm tra đột xuất kèm yêu cầu khắc phục là 25 ngày làm việc (Điểm b Khoản 6 Điều 8), không phải 60 ngày.",
      distractorMap: {
        0: "Sai vì nhận định (IV) sai cả mốc báo trước (72 giờ) lẫn mốc thông báo kết quả (25 ngày làm việc) và bỏ sót (III).",
        1: "Sai vì nhận định (IV) trái trực tiếp Khoản 6 Điều 8 và bỏ sót (II).",
        2: "Sai vì nhận định (IV) sai các mốc kiểm tra đột xuất và bỏ sót (I)."
      },
      memoryTip: "Đ7–Đ8 NĐ 333/2026: Tự kiểm tra báo TRƯỚC 01/10; Đột xuất báo trước ≥ 12h (sự cố) / ≥ 72h (QLNN/hết hạn vá lỗ hổng); Khẩn cấp không kịp báo → gửi văn bản trong 24h; Kết quả đột xuất ≤ 25 ngày LV!"
    },
    {
      id: "V2B-177",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 9 và Điều 10 Nghị định số 333/2026/NĐ-CP, đầu mối điều phối Mạng lưới ứng phó, khắc phục sự cố an ninh mạng quốc gia và quy định áp dụng 03 hình thức mật mã để bảo vệ thông tin mạng là gì?",
      options: [
        "Mạng lưới ứng phó sự cố quốc gia do Bộ Công an điều phối thống nhất; mật mã cơ yếu bảo vệ BMNN, mật mã an ninh bảo vệ dữ liệu thuộc Bộ Công an, và có thể yêu cầu bằng văn bản mã hóa thông tin ngoài BMNN trên Internet khi cần",
        "Mạng lưới ứng phó sự cố quốc gia do Bộ Khoa học và Công nghệ điều phối thống nhất; mật mã an ninh được sử dụng thay thế mật mã cơ yếu để bảo vệ toàn bộ thông tin bí mật nhà nước của các bộ, ngành và địa phương trên không gian mạng",
        "Mạng lưới ứng phó sự cố quốc gia do Ủy ban nhân dân từng tỉnh tự điều phối độc lập; lực lượng chuyên trách không có quyền yêu cầu cơ quan, tổ chức mã hóa thông tin không thuộc phạm vi bí mật nhà nước trước khi truyền đưa trên Internet",
        "Mạng lưới ứng phó sự cố quốc gia áp dụng chung nghĩa vụ báo cáo sự cố cho cả hệ thống thông tin quân sự và hệ thống cơ yếu về Bộ Công an; mật mã an ninh chỉ được áp dụng riêng đối với các doanh nghiệp viễn thông nước ngoài"
      ],
      answer: 0,
      citation: "Khoản 4, Khoản 8 Điều 9 và Điều 10 Nghị định số 333/2026/NĐ-CP",
      explanation: "Khoản 8 Điều 9 quy định ứng phó, khắc phục sự cố ANM thực hiện thông qua Mạng lưới ứng phó, khắc phục sự cố ANM quốc gia dưới sự điều phối thống nhất của BỘ CÔNG AN (Khoản 4 loại trừ nghĩa vụ báo cáo cho HTTT quân sự, cơ yếu). Điều 10 phân 03 lớp mật mã: (1) Mật mã cơ yếu bảo vệ thông tin BMNN; (2) Mật mã an ninh bảo mật/xác thực dữ liệu thuộc phạm vi quản lý của Bộ Công an; (3) Khi cần thiết vì ANQG/TTATXH/quyền lợi hợp pháp, lực lượng chuyên trách gửi văn bản yêu cầu mã hóa cả thông tin KHÔNG thuộc BMNN trước khi lưu trữ, truyền đưa trên Internet.",
      distractorMap: {
        1: "Sai cơ quan điều phối (Bộ Công an, không phải Bộ KH&CN) và sai phạm vi mật mã an ninh (không thay thế mật mã cơ yếu bảo vệ BMNN).",
        2: "Sai cơ chế điều phối quốc gia và phủ nhận thẩm quyền tại Khoản 3 Điều 10 yêu cầu mã hóa thông tin ngoài BMNN khi cần thiết.",
        3: "Sai vì Khoản 4 Điều 9 loại trừ nghĩa vụ thông báo/báo cáo của HTTT quân sự và cơ yếu, đồng thời sai đối tượng của mật mã an ninh."
      },
      memoryTip: "Đ9–Đ10 NĐ 333/2026: Mạng lưới ứng phó sự cố QG = BỘ CÔNG AN điều phối thống nhất; 3 tầng mã hóa = Cơ yếu (BMNN) + Mật mã an ninh (dữ liệu BCA) + Yêu cầu bằng văn bản mã hóa thông tin thường khi cần!"
    },
    {
      id: "V2B-178",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Điều 11 và Điều 12 Nghị định số 333/2026/NĐ-CP về biện pháp yêu cầu xóa bỏ thông tin trái pháp luật và biện pháp thu thập dữ liệu điện tử, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Lực lượng chuyên trách bảo vệ an ninh mạng thuộc Bộ Quốc phòng có thẩm quyền quyết định áp dụng biện pháp yêu cầu xóa bỏ thông tin vi phạm và biện pháp thu thập dữ liệu điện tử đối với vụ việc thuộc lĩnh vực quân sự, an ninh quân đội",
        "Quá trình thu thập dữ liệu điện tử cho phép kỹ thuật viên chỉnh sửa, nén lại dữ liệu gốc trên phương tiện lưu trữ để tiết kiệm dung lượng mà không cần lập biên bản, ghi hình hay bảo đảm khả năng lặp lại quy trình",
        "Hoạt động thu thập dữ liệu điện tử phải được người có thẩm quyền phê duyệt, thực hiện bằng thiết bị, phần mềm được công nhận, có thể kiểm chứng, bảo đảm dữ liệu điện tử không bị can thiệp, làm thay đổi tính nguyên vẹn",
        "Quá trình thu thập dữ liệu điện tử phải được ghi nhận bằng biên bản, hình ảnh, khi cần thiết có thể lặp lại quá trình đi tới kết quả tương tự và có thể mời bên thứ ba độc lập tham gia chứng kiến, xác nhận quy trình"
      ],
      answer: 1,
      citation: "Khoản 3 Điều 11 và Khoản 2, Khoản 3 Điều 12 Nghị định số 333/2026/NĐ-CP",
      explanation: "Khoản 3 Điều 12 NĐ 333/2026 đặt ra 04 nguyên tắc nghiêm ngặt của điều tra số (digital forensics): dữ liệu điện tử KHÔNG bị can thiệp, làm thay đổi; thực hiện bằng thiết bị/phần mềm được công nhận, kiểm chứng được, bảo đảm tính nguyên vẹn; người thực hiện có đủ năng lực và được giao nhiệm vụ; phải ghi biên bản, hình ảnh, có thể lặp lại quá trình cho kết quả tương tự và có thể mời bên thứ ba độc lập chứng kiến.",
      distractorMap: {
        0: "Đúng theo Khoản 3 Điều 11 và Điểm b Khoản 2 Điều 12 về thẩm quyền của lực lượng chuyên trách thuộc Bộ Quốc phòng đối với HTTT quân sự, an ninh quân đội.",
        2: "Đúng theo Điểm a và Điểm b Khoản 3 Điều 12 về yêu cầu phê duyệt, công cụ công nhận và bảo đảm tính nguyên vẹn dữ liệu.",
        3: "Đúng theo Điểm d Khoản 3 Điều 12 về ghi biên bản, hình ảnh, khả năng lặp lại quy trình và mời bên thứ ba độc lập."
      },
      memoryTip: "Đ12 NĐ 333/2026 (Thu thập dữ liệu điện tử): Không thay đổi gốc + Công cụ công nhận + Biên bản & hình ảnh + Lặp lại được cùng kết quả + Có thể mời bên thứ 3 chứng kiến!"
    },
    {
      id: "V2B-179",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Trong một tình huống cấp bách cần ngăn chặn ngay hệ thống thông tin của Tổ chức Z đang phát tán mã độc gây nguy hại an ninh quốc gia, Bộ Công an gửi yêu cầu tạm đình chỉ hoạt động qua thư điện tử lúc 09 giờ 00 ngày 10/9/2026, đồng thời xem xét thu hồi tên miền vi phạm. Theo Điều 13 Nghị định số 333/2026/NĐ-CP, quy trình pháp lý và hệ quả nếu quá hạn gửi quyết định bằng văn bản là gì?",
      options: [
        "Bộ Công an có tối đa 72 giờ để gửi văn bản chính thức; nếu quá 72 giờ chưa có văn bản thì hệ thống vẫn tiếp tục bị đình chỉ vô thời hạn; việc thu hồi tên miền do Bộ Công an tự thực thi kỹ thuật không cần đề nghị Bộ Khoa học và Công nghệ",
        "Trường hợp cấp bách chỉ cần yêu cầu qua email có chữ ký số là đủ giá trị thay thế quyết định bằng văn bản; biên bản đình chỉ chỉ lập 01 bản lưu tại cơ quan chức năng; thủ tục thu hồi tên miền gửi Bộ Tư pháp giải quyết",
        "Chậm nhất 24 giờ kể từ khi yêu cầu (09 giờ 00 ngày 11/9/2026), Bộ Công an phải gửi văn bản yêu cầu; nếu quá 24 giờ không có quyết định bằng văn bản thì hệ thống ĐƯỢC TIẾP TỤC HOẠT ĐỘNG; biên bản lập 02 bản; thu hồi tên miền gửi văn bản đề nghị Bộ Khoa học và Công nghệ",
        "Chậm nhất 12 giờ kể từ khi yêu cầu, Thủ tướng Chính phủ phải ký quyết định xác nhận lệnh tạm đình chỉ; nếu tạm đình chỉ không có căn cứ gây thiệt hại thì cơ quan chức năng được miễn trách nhiệm bồi thường vì lý do công vụ khẩn cấp"
      ],
      answer: 2,
      citation: "Khoản 2, Khoản 4 và Khoản 5 Điều 13 Nghị định số 333/2026/NĐ-CP",
      explanation: "Điều 13 NĐ 333/2026 quy định cực kỳ chặt chẽ để chống lạm quyền: Bộ trưởng Bộ Công an trực tiếp quyết định (Khoản 2); trường hợp cấp bách yêu cầu trực tiếp/fax/email thì chậm nhất 24 GIỜ phải gửi văn bản yêu cầu — NẾU QUÁ 24 GIỜ MÀ KHÔNG CÓ QUYẾT ĐỊNH BẰNG VĂN BẢN THÌ HỆ THỐNG THÔNG TIN ĐƯỢC TIẾP TỤC HOẠT ĐỘNG (Điểm d Khoản 4); lập biên bản thành 02 bản mỗi bên giữ 01 bản (Điểm đ); tạm ngừng, thu hồi tên miền gửi văn bản đề nghị BỘ KHOA HỌC VÀ CÔNG NGHỆ (Điểm c, e); đình chỉ không có căn cứ gây thiệt hại phải chịu trách nhiệm và bồi thường (Khoản 5).",
      distractorMap: {
        0: "Sai thời hạn (24 giờ, không phải 72 giờ), sai hệ quả pháp lý (quá hạn hệ thống được tiếp tục hoạt động) và sai cơ quan phối hợp thu hồi tên miền (Bộ KH&CN).",
        1: "Sai vì vẫn bắt buộc gửi văn bản trong 24 giờ, biên bản phải lập 02 bản và cơ quan thu hồi tên miền là Bộ KH&CN (không phải Bộ Tư pháp).",
        3: "Sai thẩm quyền (Bộ trưởng Bộ Công an, không phải Thủ tướng), sai hạn 12 giờ và sai miễn trừ bồi thường (Khoản 5 bắt buộc chịu trách nhiệm và bồi thường nếu không có căn cứ)."
      },
      memoryTip: "Đ13 NĐ 333/2026 (Đình chỉ HTTT & Thu hồi tên miền): Bộ trưởng BCA quyết định; Cấp bách qua email/fax → gửi văn bản ≤ 24h (QUÁ 24h không có QĐ văn bản → HTTT ĐƯỢC CHẠY LẠI!); Biên bản 2 bản; Tên miền đề nghị BỘ KH&CN!"
    },
    {
      id: "V2B-180",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các quy định về xác thực tài khoản người dùng và lưu trữ nhật ký hệ thống tại Khoản 2 và Khoản 6 Điều 16 Nghị định số 333/2026/NĐ-CP:\n(I) Doanh nghiệp cung cấp dịch vụ xác thực tài khoản người dùng bằng số điện thoại di động tại Việt Nam; trường hợp người sử dụng không có số điện thoại di động tại Việt Nam thì xác thực bằng số định danh cá nhân hoặc phương thức định danh điện tử hợp pháp khác.\n(II) Người sử dụng dịch vụ dùng tính năng phát trực tiếp (livestream) nhằm mục đích thương mại bắt buộc phải xác thực tài khoản bằng số định danh cá nhân theo quy định của pháp luật.\n(III) Chỉ cho phép các tài khoản đã được xác thực thực hiện việc đăng tải, chia sẻ thông tin và sử dụng các tính năng tương tác trên hệ thống; nhật ký hệ thống phải bảo đảm truy xuất ít nhất trong vòng 12 tháng.\n(IV) Người sử dụng tính năng livestream nhằm mục đích thương mại chỉ cần xác thực bằng địa chỉ thư điện tử cá nhân để bảo vệ quyền riêng tư, không bắt buộc dùng số định danh cá nhân.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng"
      ],
      answer: 3,
      citation: "Khoản 2 và Khoản 6 Điều 16 Nghị định số 333/2026/NĐ-CP",
      explanation: "(I), (II), (III) đúng nguyên văn Điểm b, c, d Khoản 2 và Điểm c Khoản 6 Điều 16 NĐ 333/2026. (IV) SAI vì trái ngược hoàn toàn Điểm c Khoản 2 Điều 16 — livestream thương mại bắt buộc xác thực bằng số định danh cá nhân.",
      distractorMap: {
        0: "Sai vì (II) và (IV) mâu thuẫn trực tiếp về livestream thương mại và bỏ sót nhận định đúng (III).",
        1: "Sai vì nhận định (IV) trái Điểm c Khoản 2 Điều 16 và bỏ sót nhận định đúng (II).",
        2: "Sai vì nhận định (IV) sai quy định xác thực livestream thương mại và bỏ sót (I)."
      },
      memoryTip: "Đ16 k2 & k6 NĐ 333/2026: Xác thực thường = SĐT di động VN (không có → Số ĐDCN/ĐDĐT); Livestream THƯƠNG MẠI = BẮT BUỘC SỐ ĐỊNH DANH CÁ NHÂN; Chưa xác thực = cấm đăng/tương tác; Log lưu ≥ 12 THÁNG!"
    },
    {
      id: "V2B-181",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Kênh nội dung X trên mạng xã hội có 04 lần đăng tải thông tin vi phạm an ninh thông tin mạng trong vòng 25 ngày; trong khi Kênh nội dung Y đã từng bị khóa tạm thời 03 lần theo yêu cầu của cơ quan có thẩm quyền nay lại tiếp tục tái phạm đăng tải thông tin vi phạm. Theo Điểm d, Điểm đ và Điểm e Khoản 4 Điều 16 Nghị định số 333/2026/NĐ-CP, mức xử lý áp dụng với Kênh X và Kênh Y là gì?",
      options: [
        "Kênh X bị hạn chế hiển thị hoặc khóa tạm thời tối đa 60 ngày (do ≥ 03 lần/30 ngày); Kênh Y bị hạn chế hiển thị hoặc khóa vô thời hạn (và chỉ xem xét khôi phục khi thuộc 04 trường hợp luật định)",
        "Kênh X bị khóa tạm thời tối đa 30 ngày và Kênh Y bị khóa tạm thời tối đa 180 ngày vì chỉ khi đăng tải thông tin xâm phạm an ninh quốc gia mới bị áp dụng biện pháp khóa tài khoản vô thời hạn",
        "Kênh X chưa đạt ngưỡng bị khóa tạm thời (phải vi phạm từ 05 lần trở lên trong 30 ngày mới bị khóa); còn Kênh Y bị khóa vô thời hạn vĩnh viễn và pháp luật hiện hành không có bất kỳ cơ chế xem xét khôi phục nào",
        "Kênh X bị khóa tạm thời tối đa 90 ngày (tương ứng ngưỡng vi phạm trong 30 ngày) và Kênh Y bị khóa tạm thời tối đa 365 ngày trước khi cơ quan có thẩm quyền cân nhắc áp dụng khóa vô thời hạn"
      ],
      answer: 0,
      citation: "Điểm d, Điểm đ và Điểm e Khoản 4 Điều 16 Nghị định số 333/2026/NĐ-CP",
      explanation: "Khoản 4 Điều 16 thiết kế bậc thang xử lý cực kỳ rõ ràng: (1) Trong 30 ngày vi phạm >= 03 lần -> hạn chế hiển thị/khóa tạm thời tối đa 60 NGÀY (Kênh X vi phạm 4 lần trong 25 ngày thuộc nấc này); (2) Trong 90 ngày vi phạm >= 10 lần -> tối đa 180 NGÀY; (3) Khóa VÔ THỜI HẠN khi: xâm phạm ANQG, HOẶC đã bị khóa tạm thời từ 03 lần trở lên mà tiếp tục vi phạm (trường hợp Kênh Y), HOẶC có căn cứ tiếp tục làm công cụ vi phạm; (4) Điểm e quy định 04 trường hợp xem xét khôi phục (không còn căn cứ; có nhầm lẫn; tình tiết mới; xác định không dùng để vi phạm).",
      distractorMap: {
        1: "Sai thời hạn khóa Kênh X (tối đa 60 ngày) và sai điều kiện khóa vô thời hạn (ngoài xâm phạm ANQG còn có trường hợp đã khóa tạm >= 3 lần mà tái phạm).",
        2: "Sai ngưỡng khóa tạm (từ 03 lần trong 30 ngày, không phải 05 lần) và bỏ qua 04 trường hợp xem xét khôi phục tài khoản khóa vô thời hạn tại Điểm e.",
        3: "Sai toàn bộ cặp con số xử lý (90 ngày và 365 ngày không tồn tại trong Khoản 4 Điều 16)."
      },
      memoryTip: "Đ16 k4 NĐ 333/2026 (Thang khóa tài khoản): 30 ngày ≥ 3 lần → khóa ≤ 60 ngày | 90 ngày ≥ 10 lần → khóa ≤ 180 ngày | Đã khóa tạm ≥ 3 lần tái phạm hoặc xâm phạm ANQG → KHÓA VÔ THỜI HẠN (có 4 căn cứ xem xét khôi phục)!"
    },
    {
      id: "V2B-182",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Doanh nghiệp nhà nước Z là chủ quản một hệ thống thông tin Cấp độ 3 có kỹ sư A tốt nghiệp đại học CNTT kèm chứng chỉ an ninh mạng do tổ chức nước ngoài cấp còn hiệu lực, được Bộ Công an công nhận tương đương chuyên sâu; đồng thời doanh nghiệp cần tổ chức tập huấn cho nhân sự thuộc Khoản 1 và Khoản 2 Điều 34 Luật An ninh mạng qua một cơ sở tập huấn đủ điều kiện. Theo Điều 24 và Điều 25 Nghị định số 333/2026/NĐ-CP, phương án áp dụng nào ĐÚNG?",
      options: [
        "Kỹ sư A được miễn toàn bộ cả khối nền tảng lẫn khối chuyên sâu vì đã có chứng chỉ quốc tế; lộ trình tập huấn là 12 tháng cho đối tượng Khoản 1 và 24 tháng cho đối tượng Khoản 2; cơ sở tập huấn lưu hồ sơ 03 năm và báo cáo Bộ Công an trong 15 ngày làm việc",
        "Kỹ sư A chỉ phải tập huấn khối kiến thức, kỹ năng nền tảng; lộ trình tập huấn là 24 tháng đối với đối tượng Khoản 1 và 36 tháng đối với đối tượng Khoản 2 Điều 34 Luật ANM; cơ sở tập huấn lưu hồ sơ tối thiểu 05 năm và báo cáo Bộ Công an trong 25 ngày làm việc",
        "Kỹ sư A vẫn phải học lại đủ cả khối nền tảng và ít nhất 02 chuyên đề chuyên sâu vì chứng chỉ nước ngoài không được công nhận; lộ trình áp dụng thống nhất 18 tháng cho cả hai nhóm; cơ sở tập huấn lưu hồ sơ 10 năm và báo cáo định kỳ vào cuối năm",
        "Kỹ sư A chỉ cần có đủ 03 năm kinh nghiệm CNTT phổ thông là đạt chuẩn mà không cần tập huấn khối nền tảng; lộ trình tập huấn chỉ bắt buộc với hệ thống Cấp độ 4–5 (miễn cho Cấp độ 3); cơ sở tập huấn chỉ lưu hồ sơ 02 năm và báo cáo Sở KH&CN"
      ],
      answer: 1,
      citation: "Khoản 5, Khoản 8 Điều 24 và Điểm b Khoản 2 Điều 25 Nghị định số 333/2026/NĐ-CP",
      explanation: "Khoản 5 Điều 24 NĐ 333/2026 quy định cá nhân có chứng chỉ ANM do tổ chức nước ngoài cấp còn hiệu lực và được Bộ Công an công nhận tương đương chuyên sâu (Khoản 4) thì CHỈ PHẢI tham gia tập huấn khối kiến thức, kỹ năng NỀN TẢNG (Khoản 3). Khoản 8 Điều 24 ấn định lộ trình: 24 THÁNG kể từ ngày Nghị định có hiệu lực cho đối tượng Khoản 1 Điều 34 Luật ANM, và 36 THÁNG cho đối tượng Khoản 2 Điều 34 tại chủ quản HTTT Cấp độ 3, 4, 5 trong cơ quan, tổ chức, DNNN. Điểm b Khoản 2 Điều 25 buộc cơ sở tập huấn lưu hồ sơ khóa học tối thiểu 05 NĂM và gửi báo cáo kết quả về Bộ Công an trong 25 NGÀY LÀM VIỆC kể từ ngày kết thúc khóa học.",
      distractorMap: {
        0: "Sai vì kỹ sư A vẫn phải học khối kiến thức nền tảng (pháp luật, chính sách VN), sai lộ trình 24/36 tháng và sai thời hạn lưu hồ sơ 05 năm, báo cáo 25 ngày làm việc.",
        2: "Sai vì Khoản 5 Điều 24 có cơ chế công nhận chứng chỉ nước ngoài tương đương chuyên sâu, sai lộ trình 24/36 tháng và sai mốc báo cáo 25 ngày làm việc sau khóa học.",
        3: "Sai vì tiêu chí kinh nghiệm tại điểm c Khoản 1 Điều 24 đòi hỏi tối thiểu 05 năm kinh nghiệm bảo vệ ANM/chống tội phạm công nghệ cao, Cấp độ 3 vẫn thuộc diện lộ trình 36 tháng và phải báo cáo Bộ Công an."
      },
      memoryTip: "Đ24–25 NĐ 333/2026: Chứng chỉ quốc tế được BCA công nhận ⇒ chỉ học khối NỀN TẢNG; Lộ trình tập huấn = 24 tháng (K1 Đ34) / 36 tháng (K2 Đ34 Cấp 3–5); Cơ sở tập huấn = lưu 05 năm, báo cáo 25 ngày LV!"
    },
    {
      id: "V2B-183",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 20 Nghị định số 333/2026/NĐ-CP, thời gian tối thiểu lưu trữ dữ liệu tại Việt Nam, thời gian duy trì chi nhánh/văn phòng đại diện tại Việt Nam và thời gian tối thiểu lưu trữ nhật ký hệ thống phục vụ điều tra vi phạm an ninh mạng được quy định tương ứng là bao nhiêu?",
      options: [
        "Lưu trữ dữ liệu tại Việt Nam tối thiểu 12 tháng kể từ khi nhận yêu cầu; duy trì chi nhánh/VPĐD cố định trong 05 năm; lưu trữ nhật ký hệ thống phục vụ điều tra tối thiểu 06 tháng",
        "Lưu trữ dữ liệu tại Việt Nam tối thiểu 36 tháng kể từ khi nhận yêu cầu; đặt chi nhánh/VPĐD tối thiểu 03 năm bất kể còn hoạt động hay không; lưu trữ nhật ký phục vụ điều tra tối thiểu 24 tháng",
        "Lưu trữ dữ liệu tại Việt Nam tối thiểu 24 tháng; đặt chi nhánh/VPĐD đến khi không còn hoạt động hoặc dịch vụ không còn cung cấp tại Việt Nam; lưu nhật ký phục vụ điều tra tối thiểu 12 tháng",
        "Lưu trữ dữ liệu tại Việt Nam tối thiểu 60 tháng kể từ khi nhận yêu cầu; đặt chi nhánh/VPĐD đến khi Bộ Công an có quyết định giải thể; lưu trữ nhật ký phục vụ điều tra tối thiểu 18 tháng"
      ],
      answer: 2,
      citation: "Khoản 1, Khoản 2 và Khoản 3 Điều 20 Nghị định số 333/2026/NĐ-CP",
      explanation: "Điều 20 NĐ 333/2026 tách rạch ròi 03 mốc thời gian: (1) Thời gian lưu trữ dữ liệu tại Việt Nam tối thiểu 24 THÁNG (Khoản 1); (2) Thời gian đặt chi nhánh/văn phòng đại diện từ khi nhận yêu cầu đến khi doanh nghiệp không còn hoạt động tại VN hoặc dịch vụ quy định không còn cung cấp tại VN (Khoản 2); (3) Nhật ký hệ thống phục vụ điều tra theo Điểm b Khoản 2 Điều 25 Luật ANM lưu trữ tối thiểu 12 THÁNG (Khoản 3).",
      distractorMap: {
        0: "Sai cả ba mốc thời gian (giảm một nửa mốc lưu dữ liệu xuống 12 tháng và nhật ký xuống 06 tháng, đồng thời đặt mốc cứng 05 năm cho chi nhánh).",
        1: "Sai khi tăng mốc lưu dữ liệu lên 36 tháng, nhật ký lên 24 tháng và sai điều kiện chấm dứt chi nhánh/VPĐD.",
        3: "Sai cả mốc lưu dữ liệu (24 tháng), nhật ký (12 tháng) lẫn căn cứ kết thúc thời gian đặt chi nhánh/VPĐD."
      },
      memoryTip: "Đ20 NĐ 333/2026 (24 – Đến hết hoạt động – 12): Dữ liệu lưu tại VN ≥ 24 THÁNG | Chi nhánh/VPĐD = đến khi ngừng hoạt động/cung cấp DV tại VN | Nhật ký điều tra ≥ 12 THÁNG!"
    },
    {
      id: "V2B-184",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "luat-cu-moi",
      question: "Chương IV (Điều 21 đến Điều 23) Nghị định số 333/2026/NĐ-CP lần đầu thiết lập cơ chế pháp lý chi tiết về quản lý định danh địa chỉ IP đối với doanh nghiệp viễn thông, Internet. Quy định nào sau đây phản ánh CHÍNH XÁC đầy đủ các yêu cầu kỹ thuật và thời hạn cung cấp thông tin định danh IP?",
      options: [
        "Nhật ký cấp phát IP lưu trữ tối thiểu 06 tháng, không yêu cầu lưu ánh xạ NAT hay Gateway ID; cung cấp thông tin định danh IP trong 48 giờ (khẩn cấp trong 12 giờ); doanh nghiệp được khai thác thương mại dữ liệu định danh IP đã ẩn danh",
        "Nhật ký cấp phát IP chỉ áp dụng cho thuê bao băng rộng cố định, không áp dụng cho mạng viễn thông di động; thời hạn lưu trữ tối thiểu 24 tháng; cung cấp thông tin định danh IP trong 72 giờ kể từ khi nhận văn bản yêu cầu",
        "Nhật ký cấp phát IP lưu trữ tối thiểu 12 tháng nhưng chỉ trích xuất định kỳ cuối tuần; không yêu cầu đồng bộ theo chuẩn thời gian quốc gia; trường hợp khẩn cấp liên quan tấn công mạng phải cung cấp thông tin định danh IP trong 06 giờ",
        "Nhật ký cấp phát IP đồng bộ chuẩn thời gian quốc gia, lưu đủ ánh xạ NAT, Gateway ID, Session ID liên tục tối thiểu 12 tháng và trích xuất được theo thời gian thực; cung cấp thông tin định danh IP chậm nhất 24 giờ (khẩn cấp không quá 03 giờ); nghiêm cấm khai thác vì mục đích thương mại"
      ],
      answer: 3,
      citation: "Điều 21, Điều 22 và Điều 23 Nghị định số 333/2026/NĐ-CP",
      explanation: "Điều 21–23 NĐ 333/2026 quy định toàn diện về định danh địa chỉ IP (cho cả mạng băng rộng cố định lẫn mạng viễn thông di động): nhật ký đồng bộ theo chuẩn thời gian quốc gia, lưu đủ IP/cổng nguồn–đích, giao thức, ánh xạ NAT (nếu có), Gateway ID, Session ID, thông tin thuê bao; lưu trữ đầy đủ, liên tục TỐI THIỂU 12 THÁNG bảo đảm trích xuất theo thời gian thực; cung cấp thông tin chậm nhất 24 GIỜ (trường hợp khẩn cấp ANQG, khủng bố mạng, tấn công mạng, tội phạm đặc biệt nghiêm trọng: KHÔNG QUÁ 03 GIỜ); nghiêm cấm sử dụng, tiết lộ, khai thác vì mục đích thương mại trừ luật khác.",
      distractorMap: {
        0: "Sai thời hạn lưu trữ (12 tháng), bỏ sót NAT/Gateway ID, sai thời hạn cung cấp (24h/03h) và vi phạm điều cấm khai thác thương mại tại Khoản 3 Điều 23.",
        1: "Sai phạm vi (áp dụng cả mạng di động qua số điện thoại đăng ký tại Điều 21), sai thời hạn lưu (12 tháng) và sai thời hạn cung cấp (24h/03h).",
        2: "Sai yêu cầu trích xuất thời gian thực, bỏ yêu cầu đồng bộ chuẩn thời gian quốc gia và sai mốc khẩn cấp (03 giờ, không phải 06 giờ)."
      },
      memoryTip: "Đ21–23 NĐ 333/2026 (Định danh IP): Cố định + Di động | Đồng bộ giờ QG + NAT + Gateway/Session ID | Lưu ≥ 12 THÁNG (real-time) | Cung cấp ≤ 24h (khẩn ≤ 03 GIỜ) | CẤM thương mại hóa!"
    },
    {
      id: "V2B-185",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét trách nhiệm phối hợp bảo vệ an ninh mạng và an ninh thông tin mạng của các cơ quan, tổ chức, doanh nghiệp quy định tại Điều 14 và Điều 18 Nghị định số 333/2026/NĐ-CP:\n(I) Đối với hệ thống thông tin không nằm trong Danh mục HTTT quan trọng về ANQG, Bộ Công an là đầu mối chủ trì các hoạt động dân sự, kinh tế, bảo vệ ANQG, TTATXH, phòng chống tội phạm mạng, khủng bố mạng, gián điệp mạng; còn Bộ Quốc phòng là đầu mối chủ trì các hoạt động bảo vệ Tổ quốc trên không gian mạng.\n(II) Khi doanh nghiệp cung cấp dịch vụ qua biên giới bị cơ quan có thẩm quyền công bố vi phạm pháp luật Việt Nam, tổ chức, doanh nghiệp Việt Nam có trách nhiệm phối hợp ngăn chặn, phòng ngừa, xử lý hành vi vi phạm của doanh nghiệp xuyên biên giới đó.\n(III) Doanh nghiệp viễn thông, Internet, dịch vụ lưu trữ web (hosting), dịch vụ trung tâm dữ liệu (data center) phải ngăn chặn, gỡ bỏ nội dung, dịch vụ, ứng dụng vi phạm chậm nhất 24 giờ kể từ khi có yêu cầu bằng văn bản, điện thoại hoặc thư điện tử của lực lượng chuyên trách thuộc Bộ Công an.\n(IV) Doanh nghiệp cung cấp dịch vụ trung tâm dữ liệu (data center) và lưu trữ web (hosting) được miễn trách nhiệm ngăn chặn, gỡ bỏ nội dung vi phạm trong 24 giờ vì chỉ cho thuê hạ tầng vật lý, không trực tiếp quản trị nội dung.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng"
      ],
      answer: 0,
      citation: "Khoản 3, Khoản 5 Điều 14 và Khoản 2 Điều 18 Nghị định số 333/2026/NĐ-CP",
      explanation: "(I) đúng theo Khoản 5 Điều 14; (II) đúng theo Khoản 3 Điều 14; (III) đúng theo Điểm a Khoản 2 Điều 18 (chú ý: bao gồm cả doanh nghiệp dịch vụ lưu trữ web hosting và trung tâm dữ liệu data center, chấp nhận yêu cầu qua văn bản, điện thoại hoặc thư điện tử). (IV) SAI vì trái ngược trực tiếp với Khoản 2 Điều 18.",
      distractorMap: {
        1: "Sai vì nhận định (IV) miễn sai nghĩa vụ của doanh nghiệp hosting và data center tại Khoản 2 Điều 18, đồng thời bỏ sót (III).",
        2: "Sai vì nhận định (III) và (IV) mâu thuẫn trực tiếp về nghĩa vụ của hosting/data center và bỏ sót (II).",
        3: "Sai vì nhận định (IV) trái Khoản 2 Điều 18 và bỏ sót (I)."
      },
      memoryTip: "Đ14 & Đ18 NĐ 333/2026: HTTT ngoài ANQG → BCA chủ trì dân sự/kinh tế/tội phạm mạng, BQP chủ trì bảo vệ Tổ quốc; Hosting & Data Center VẪN PHẢI ngăn chặn, gỡ bỏ ≤ 24h theo yêu cầu (văn bản/ĐT/email) của BCA!"
    },
    {
      id: "V2B-186",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Khi rà soát hồ sơ đăng ký tham gia Mạng lưới tập huấn, quyền – nghĩa vụ của thành viên Mạng lưới và trách nhiệm quản lý nhà nước của Bộ Công an theo Điều 26 và Điều 29 Nghị định số 333/2026/NĐ-CP, khẳng định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Cơ sở có nhu cầu tham gia Mạng lưới nộp hồ sơ gồm Đơn đăng ký theo Mẫu số 03 Phụ lục, tài liệu chứng minh thành lập hợp pháp và thông tin năng lực cơ sở vật chất, giảng viên, giáo trình, tài liệu giảng dạy",
        "Cơ sở đã được chấp thuận tham gia Mạng lưới được tự do xây dựng khung chương trình và chuẩn kiến thức, kỹ năng riêng khác với khung chương trình do Bộ Công an ban hành và không chịu sự kiểm tra, giám sát của Bộ Công an",
        "Bộ Công an xây dựng, duy trì, cập nhật và quản lý cơ sở dữ liệu tập trung về cơ sở tập huấn, học viên và giảng viên tập huấn an ninh mạng; đồng thời hướng dẫn mẫu chứng nhận và tiêu chuẩn cơ sở vật chất tập huấn",
        "Thành viên Mạng lưới được tiếp cận tài liệu, công cụ, nền tảng hỗ trợ tập huấn và tham gia các hoạt động bồi dưỡng nâng cao năng lực do Bộ Công an tổ chức, đồng thời có thể chủ động xin rút khỏi Mạng lưới bằng văn bản đề nghị"
      ],
      answer: 1,
      citation: "Khoản 2, 4, 5, 6 Điều 26 và Điều 29 Nghị định số 333/2026/NĐ-CP",
      explanation: "Khoản 5 Điều 26 NĐ 333/2026 bắt buộc cơ sở tham gia Mạng lưới phải tổ chức tập huấn ĐÚNG khung chương trình, chuẩn kiến thức, kỹ năng do Bộ Công an ban hành, định kỳ báo cáo kết quả, tham gia hoạt động chung và CHẤP HÀNH việc kiểm tra, giám sát của Bộ Công an (nếu vi phạm nghiêm trọng hoặc cấp chứng nhận sai bị đình chỉ/chấm dứt tham gia Mạng lưới tại Khoản 6).",
      distractorMap: {
        0: "Đúng theo Khoản 2 Điều 26 về 03 thành phần hồ sơ đăng ký tham gia Mạng lưới (Đơn theo Mẫu số 03 Phụ lục).",
        2: "Đúng theo Khoản 2 và Khoản 3 Điều 29 về trách nhiệm của Bộ Công an quản lý CSDL cơ sở tập huấn, học viên, giảng viên và ban hành mẫu chứng nhận.",
        3: "Đúng theo Khoản 4 và Điểm d Khoản 6 Điều 26 về quyền lợi thành viên Mạng lưới và quyền đề nghị rút khỏi Mạng lưới bằng văn bản."
      },
      memoryTip: "Đ26 & Đ29 NĐ 333/2026: Đăng ký Mạng lưới = Mẫu 03; Thành viên Mạng lưới được cấp tài liệu/công cụ NHƯNG phải dạy ĐÚNG khung chương trình & chịu kiểm tra, giám sát của Bộ Công an!"
    },
    {
      id: "V2B-187",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 27 và Điều 28 Nghị định số 333/2026/NĐ-CP, tiêu chuẩn tối thiểu của giảng viên giảng dạy tập huấn và điều kiện để học viên được cấp chứng nhận tập huấn kiến thức, kỹ năng chuyên sâu về an ninh mạng là gì?",
      options: [
        "Giảng viên phải có trình độ thạc sĩ trở lên chuyên ngành an ninh mạng và tối thiểu 05 năm kinh nghiệm thực tiễn; học viên tham dự tối thiểu 70% thời lượng khóa học và không cần bài kiểm tra cuối khóa",
        "Giảng viên chỉ cần có chứng chỉ quốc tế về an ninh mạng mà không yêu cầu trình độ đại học; học viên tham dự đủ 100% thời lượng khóa học mới được dự thi và cấp chứng nhận do Bộ Công an trực tiếp ký, đóng dấu",
        "Giảng viên có trình độ đại học trở lên chuyên ngành phù hợp, năng lực sư phạm và ít nhất 03 năm kinh nghiệm ANM hoặc chứng chỉ phù hợp; học viên dự tối thiểu 80% thời lượng, đủ bài thực hành và đạt kiểm tra cuối khóa",
        "Giảng viên bắt buộc là sĩ quan công an hoặc quân đội đang công tác có ít nhất 02 năm kinh nghiệm giảng dạy; học viên tham dự tối thiểu 75% thời lượng và chỉ cần hoàn thành bài thu hoạch lý thuyết cuối khóa"
      ],
      answer: 2,
      citation: "Điều 27 và Khoản 1, Khoản 2 Điều 28 Nghị định số 333/2026/NĐ-CP",
      explanation: "Điều 27 quy định giảng viên phải có trình độ ĐẠI HỌC trở lên thuộc chuyên ngành ANM, CNTT, ĐTVT hoặc liên quan; có năng lực sư phạm; và đáp ứng 01 trong 02 điều kiện: có ít nhất 03 NĂM kinh nghiệm thực tiễn ANM HOẶC có chứng chỉ chuyên môn phù hợp. Khoản 1 Điều 28 quy định học viên được cấp chứng nhận (do người đứng đầu cơ sở tập huấn ký, đóng dấu) khi: tham dự tối thiểu 80% thời lượng + hoàn thành đủ bài tập/thực hành + đạt kiểm tra, đánh giá cuối khóa.",
      distractorMap: {
        0: "Sai trình độ tối thiểu giảng viên (đại học, không phải thạc sĩ), sai số năm kinh nghiệm (03 năm, không phải 05 năm) và sai tỷ lệ chuyên cần (80% và bắt buộc đạt kiểm tra cuối khóa).",
        1: "Sai vì giảng viên bắt buộc có trình độ đại học trở lên, học viên chỉ cần >= 80% thời lượng và chứng nhận do người đứng đầu cơ sở tập huấn ký, đóng dấu.",
        3: "Sai vì không giới hạn giảng viên phải là sĩ quan công an/quân đội, sai số năm kinh nghiệm (03 năm) và sai tỷ lệ chuyên cần (80% + hoàn thành bài thực hành)."
      },
      memoryTip: "Đ27–28 NĐ 333/2026: Giảng viên = ĐH trở lên + Sư phạm + (≥ 03 năm KN ANM HOẶC Chứng chỉ chuyên môn); Học viên = ≥ 80% thời lượng + đủ bài thực hành + đạt bài kiểm tra cuối khóa (người đứng đầu cơ sở ký)!"
    },
    {
      id: "V2B-188",
      round: 2,
      tier: "danh-do",
      docId: "DOC20",
      relatedDocIds: ["DOC18"],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "luat-cu-moi",
      question: "Đặt trong bước chuyển tiếp từ Nghị định số 53/2022/NĐ-CP sang Nghị định số 333/2026/NĐ-CP (hiệu lực 19/8/2026), quy định tại Khoản 4–5 Điều 19 và Điều 31 xử lý như thế nào đối với quyền chọn hình thức lưu trữ dữ liệu tại Việt Nam, trường hợp doanh nghiệp thu thập bổ sung dữ liệu và hồ sơ đã tiếp nhận hợp lệ trước ngày 19/8/2026?",
      options: [
        "Bộ Công an chỉ định cứng nhà cung cấp máy chủ đặt dữ liệu tại Việt Nam cho doanh nghiệp; doanh nghiệp thu thập bổ sung dữ liệu không cần công khai cho người dùng; hồ sơ nộp theo NĐ 53/2022 trước 19/8/2026 bị hủy phải lập lại toàn bộ",
        "Doanh nghiệp chỉ được tự xây trung tâm dữ liệu vật lý riêng tại Việt Nam chứ không được thuê hạ tầng; trường hợp dữ liệu thu thập chưa đủ theo Khoản 1 Điều 19 thì buộc phải thu thập ép buộc cho đủ danh mục mới được hoạt động",
        "Hình thức lưu trữ dữ liệu tại Việt Nam phải xin giấy phép riêng của Bộ Khoa học và Công nghệ; hồ sơ đánh giá điều kiện ANM đã tiếp nhận hợp lệ theo NĐ 53/2022 trước 19/8/2026 phải tạm đình chỉ để áp dụng hồi tố NĐ 333/2026",
        "Hình thức lưu trữ tại Việt Nam do doanh nghiệp tự quyết (bảo đảm truy xuất và ATTT theo TCVN/QCVN); thu thập chưa đủ hoặc bổ sung thì phối hợp Bộ Công an xác nhận, cập nhật công khai; hồ sơ hợp lệ theo NĐ 53/2022 trước 19/8/2026 giải quyết tiếp theo NĐ 53/2022"
      ],
      answer: 3,
      citation: "Khoản 4, Khoản 5 Điều 19 và Điều 30, Điều 31 Nghị định số 333/2026/NĐ-CP",
      explanation: "Khoản 5 Điều 19 cho phép doanh nghiệp TỰ QUYẾT ĐỊNH hình thức lưu trữ dữ liệu tại Việt Nam miễn bảo đảm truy xuất kịp thời và ATTT theo tiêu chuẩn, quy chuẩn quốc gia. Khoản 4 Điều 19 quy định nếu doanh nghiệp thu thập chưa đầy đủ theo Khoản 1 thì phối hợp lực lượng chuyên trách Bộ Công an xác nhận và lưu các loại đang có; khi thu thập bổ sung thì phối hợp cập nhật danh sách và thông báo công khai cho người dùng. Điều 31 quy định hồ sơ thẩm định/đánh giá điều kiện ANM đã tiếp nhận hợp lệ theo NĐ 53/2022 trước ngày 19/8/2026 tiếp tục giải quyết theo NĐ 53/2022.",
      distractorMap: {
        0: "Sai cả ba vế: doanh nghiệp tự quyết hình thức lưu trữ, thu thập bổ sung phải công khai cho người dùng và hồ sơ hợp lệ theo NĐ 53/2022 tiếp tục giải quyết theo NĐ 53/2022.",
        1: "Sai vì doanh nghiệp tự chọn hình thức lưu trữ phù hợp và khi thu thập chưa đủ danh mục thì chỉ cần xác nhận để lưu những loại hiện đang thu thập, không ép thu thập thêm.",
        2: "Sai vì không phải xin giấy phép riêng của Bộ KH&CN về hình thức lưu trữ và Điều 31 không hồi tố đối với hồ sơ hợp lệ nộp trước 19/8/2026."
      },
      memoryTip: "Đ19 k4–5 & Đ31 NĐ 333/2026: Hình thức lưu tại VN = DN tự quyết; Thiếu loại DL → xác nhận lưu cái đang có (bổ sung thì cập nhật + công khai); Hồ sơ nộp hợp lệ trước 19/8/2026 → chạy tiếp theo NĐ 53/2022!"
    },
    {
      id: "V2B-189",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "luat-cu-moi",
      question: "Theo Điều 1 và Điều 3 Quyết định số 1964/QĐ-TTg ngày 12/10/2026 ban hành Chỉ số bảo đảm an ninh mạng, sự khác biệt pháp lý giữa giai đoạn thử nghiệm (2027–2028) và giai đoạn áp dụng chính thức (từ năm 2029 trở đi) được quy định như thế nào?",
      options: [
        "Giai đoạn 2027–2028 thử nghiệm (sơ kết Quý II/2028), không làm căn cứ thi đua, đánh giá hoàn thành nhiệm vụ; từ 2029 áp dụng chính thức, công bố trước tháng 5 hằng năm và có thể tham khảo đánh giá CBCC",
        "Giai đoạn 2027–2028 bắt buộc lấy kết quả Chỉ số làm căn cứ trừ điểm thi đua và xem xét kỷ luật người đứng đầu nếu xếp Mức 0; từ năm 2029 tổ chức công bố xếp hạng định kỳ trước tháng 10 hằng năm trên toàn quốc",
        "Giai đoạn 2027–2028 chỉ áp dụng thử nghiệm tại 05 bộ trọng điểm và sơ kết vào Quý IV/2028; từ năm 2029 công bố toàn bộ chi tiết lỗ hổng kỹ thuật và điểm thành phần của mọi hệ thống kể cả nội dung bí mật nhà nước",
        "Giai đoạn 2027–2028 kéo dài thử nghiệm đến hết năm 2029 không cần sơ kết; từ năm 2030 trở đi Chỉ số hoàn toàn không được phép sử dụng làm thông tin tham khảo phục vụ công tác đánh giá cán bộ, công chức"
      ],
      answer: 0,
      citation: "Điều 1 và Điều 3 Quyết định số 1964/QĐ-TTg",
      explanation: "Điều 1 và Điều 3 QĐ 1964/QĐ-TTg phân kỳ rõ: (1) Giai đoạn 2027–2028 thử nghiệm 03 nhóm với 29 tiêu chí, sơ kết trong Quý II/2028, kết quả dùng hoàn thiện Chỉ số và KHÔNG tổng hợp làm căn cứ xét thi đua, khen thưởng hoặc đánh giá mức độ hoàn thành nhiệm vụ của bộ/cơ quan/địa phương; (2) Giai đoạn chính thức từ năm 2029 trở đi: tổng hợp báo cáo Thủ tướng, công bố xếp hạng định kỳ TRƯỚC THÁNG 5 hằng năm (nội dung công bố gồm điểm số và mức xếp loại, bảo vệ BMNN) và có thể làm một trong các thông tin tham khảo đánh giá CBCC.",
      distractorMap: {
        1: "Sai vì giai đoạn 2027–2028 tuyệt đối không dùng xét thi đua/đánh giá hoàn thành nhiệm vụ và mốc công bố chính thức là trước tháng 5 (không phải tháng 10).",
        2: "Sai phạm vi (áp dụng các bộ, cơ quan ngang bộ, UBND cấp tỉnh), sai mốc sơ kết (Quý II/2028) và vi phạm quy định bảo vệ BMNN (chỉ công bố điểm số và mức xếp loại).",
        3: "Sai lộ trình sơ kết Quý II/2028 và sai quyền tham khảo đánh giá CBCC từ năm 2029 tại Khoản 3 Điều 3."
      },
      memoryTip: "Đ1 & Đ3 QĐ 1964/QĐ-TTg: 2027–2028 thử nghiệm (sơ kết Quý II/2028, KHÔNG xét thi đua); Từ 2029 chính thức (công bố TRƯỚC THÁNG 5, chỉ công bố điểm số + mức xếp loại, được tham khảo đánh giá CBCC)!"
    },
    {
      id: "V2B-190",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: ["DOC19"],
      moduleId: "HP4",
      level: "nhan-biet",
      trapType: "tieu-tiet",
      question: "Theo Điều 4 và Mục II Phụ lục I Quyết định số 1964/QĐ-TTg, cơ quan thường trực, đầu mối tham mưu tại địa phương, tiêu chuẩn quốc gia trọng tâm làm cơ sở đánh giá và 04 cơ sở chấm điểm kiểm chứng của Chỉ số bảo đảm an ninh mạng là gì?",
      options: [
        "Bộ Khoa học và Công nghệ là cơ quan thường trực; Sở KH&CN là đầu mối tham mưu UBND cấp tỉnh; đánh giá dựa trên tiêu chuẩn TCVN ISO 27001:2022 và chỉ chấm điểm theo 02 cơ sở là phiếu tự khai của chủ quản và tỷ lệ giải ngân kinh phí CNTT",
        "Bộ Công an là cơ quan thường trực; Công an tỉnh, thành phố tham mưu UBND cấp tỉnh; trọng tâm tuân thủ TCVN 14423:2026; chấm điểm theo 04 cơ sở: triển khai thực tế, hồ sơ bằng chứng, duy trì hiệu quả và kiểm tra/giám sát độc lập",
        "Văn phòng Chính phủ là cơ quan thường trực; Văn phòng UBND tỉnh là đầu mối tham mưu triển khai; lấy mức độ tuân thủ QCVN 01:2025/BCA làm trọng tâm; chấm điểm theo 03 cơ sở là số lượng máy chủ, số nhân sự CNTT và tổng mức đầu tư",
        "Bộ Công an và Bộ Quốc phòng đồng thường trực trên toàn quốc; Ban Tuyên giáo tỉnh ủy làm đầu mối tại địa phương; dựa trên tiêu chuẩn NIST CSF 2.0 và chỉ chấm điểm duy nhất dựa vào kết quả kiểm thử xâm nhập đột xuất hằng năm"
      ],
      answer: 1,
      citation: "Khoản 1, Khoản 3 Điều 4 và Mục II Phụ lục I Quyết định số 1964/QĐ-TTg",
      explanation: "Điều 4 QĐ 1964/QĐ-TTg giao Bộ Công an là cơ quan thường trực; ở địa phương, CÔNG AN TỈNH, THÀNH PHỐ là đầu mối tham mưu cho UBND tỉnh, thành phố tổ chức triển khai. Mục II Phụ lục I lấy mức độ tuân thủ TCVN 14423:2026 (An ninh mạng - Hệ thống thông tin - Yêu cầu cơ bản) làm cơ sở trọng tâm và chấm điểm dựa trên đúng 04 cơ sở kiểm chứng: (1) mức độ triển khai thực tế; (2) mức độ đầy đủ của hồ sơ, tài liệu, bằng chứng kiểm chứng; (3) mức độ duy trì, vận hành và hiệu quả áp dụng; (4) kết quả kiểm tra, giám sát, đánh giá độc lập hoặc dữ liệu kỹ thuật liên quan.",
      distractorMap: {
        0: "Sai cơ quan thường trực (Bộ Công an), sai đầu mối địa phương (Công an tỉnh/TP), sai tiêu chuẩn trọng tâm (TCVN 14423:2026) và thiếu 04 cơ sở kiểm chứng.",
        2: "Sai hoàn toàn cơ quan thường trực, đầu mối địa phương, tiêu chuẩn kỹ thuật và 04 cơ sở chấm điểm.",
        3: "Sai đầu mối địa phương (Công an tỉnh, thành phố) và sai tiêu chuẩn trọng tâm (TCVN 14423:2026)."
      },
      memoryTip: "Đ4 & PL I QĐ 1964: Thường trực = BỘ CÔNG AN; Đầu mối tỉnh = CÔNG AN TỈNH; Chuẩn trọng tâm = TCVN 14423:2026; 4 cơ sở chấm = Triển khai thực tế + Hồ sơ bằng chứng + Duy trì hiệu quả + Kiểm tra/giám sát/dữ liệu kỹ thuật!"
    },
    {
      id: "V2B-191",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét cấu trúc tổng thể của Chỉ số bảo đảm an ninh mạng tại Mục III Phụ lục I, Phụ lục II và Phụ lục V Quyết định số 1964/QĐ-TTg:\n(I) Chỉ số gồm 03 nhóm tiêu chí với 29 tiêu chí thành phần, trong đó Nhóm I (02 tiêu chí đánh giá chung) và Nhóm II (18 tiêu chí đánh giá đặc thù) được dùng để tính toán Chỉ số, còn Nhóm III (09 tiêu chí phục vụ chỉ đạo, điều hành) có trọng số 0% và không dùng để tính toán Chỉ số.\n(II) Nhóm I áp dụng đối với mọi hệ thống thông tin và chủ quản HTTT; các tiêu chí trong Nhóm I chỉ ghi nhận đạt khi đáp ứng đầy đủ Mức 3 (3 điểm), nếu chưa đáp ứng Mức 3 thì ghi nhận Mức 0 (không có Mức 1 và Mức 2 trung gian).\n(III) Nhóm II (18 tiêu chí đặc thù, trọng số 80% tại bảng Phụ lục II) chỉ áp dụng đối với hệ thống thông tin Cấp độ 3 trở lên và chủ quản hệ thống thông tin Cấp độ 3 trở lên.\n(IV) Nhóm II áp dụng bắt buộc cho cả hệ thống thông tin Cấp độ 1 và Cấp độ 2 để đánh giá toàn diện 18 tiêu chí kỹ thuật chuyên sâu.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng"
      ],
      answer: 2,
      citation: "Mục III Phụ lục I, Phụ lục II và Phụ lục V Quyết định số 1964/QĐ-TTg",
      explanation: "(I) đúng (2 + 18 + 9 = 29 tiêu chí; Nhóm III trọng số 0% không tính Chỉ số); (II) đúng theo Phụ lục II và Phụ lục V (Nhóm I là tuân thủ pháp luật nên chỉ có Mức 0 hoặc Mức 3, không có Mức 1–2 trung gian); (III) đúng theo Phụ lục II (Nhóm II áp dụng cho HTTT Cấp độ 3 trở lên). (IV) SAI vì trái ngược (III) — HTTT Cấp 1 và Cấp 2 chỉ đánh giá Nhóm I (và thống kê Nhóm III), không đánh giá Nhóm II.",
      distractorMap: {
        0: "Sai vì nhận định (IV) gán sai phạm vi áp dụng của Nhóm II sang Cấp 1–2 và bỏ sót (III).",
        1: "Sai vì nhận định (III) và (IV) mâu thuẫn trực tiếp nhau về phạm vi Cấp độ áp dụng của Nhóm II, đồng thời bỏ sót (II).",
        3: "Sai vì nhận định (IV) trái Phụ lục II và bỏ sót (I)."
      },
      memoryTip: "PL II & V QĐ 1964: 29 tiêu chí = Nhóm I (2 TC, mọi cấp, chỉ 0 hoặc 3 điểm, 20%) + Nhóm II (18 TC, chỉ Cấp 3+, 80%) + Nhóm III (9 TC, 0%, chỉ CĐĐH)!"
    },
    {
      id: "V2B-192",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo Khoản 1 Điều 2, Bước 3 Phụ lục III và Bước 2 Phụ lục IV Quyết định số 1964/QĐ-TTg về căn cứ chuyển tiếp hồ sơ cấp độ và quy tắc tính toán điểm số tổng hợp của Chỉ số, khẳng định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Hồ sơ đề xuất cấp độ hệ thống thông tin đã được phê duyệt trước ngày Quyết định 1964/QĐ-TTg có hiệu lực thi hành tiếp tục được sử dụng làm căn cứ đánh giá Chỉ số cho đến khi được rà soát, điều chỉnh hoặc phê duyệt lại theo quy định",
        "Khi tổng hợp điểm của mục tiêu đánh giá theo Bước 3 Phụ lục III, những nội dung đánh giá không áp dụng sẽ không đưa vào tử số và mẫu số; trường hợp tất cả nội dung của một mục tiêu đều không áp dụng (n' = 0) thì mục tiêu đó cũng không áp dụng để tính điểm",
        "Khi tổng hợp tiêu chí Nhóm III có đơn vị là phần trăm (%) ở cấp cơ quan, tổ chức theo Bước 2 Phụ lục IV, phải tổng hợp số liệu thống kê gốc của tất cả hệ thống thông tin trước rồi sau đó mới tính giá trị thống kê phần trăm",
        "Khi tổng hợp điểm trung bình của một tiêu chí cấp cơ quan theo Bước 2 Phụ lục IV, mọi hệ thống thông tin từ Cấp độ 1 đến Cấp độ 5 đều được gán cùng một hệ số bằng 1,0 để bảo đảm bình đẳng không phân biệt cấp độ"
      ],
      answer: 3,
      citation: "Khoản 1 Điều 2, Bước 3 Phụ lục III và Bước 2 Phụ lục IV Quyết định số 1964/QĐ-TTg",
      explanation: "Bước 2 Phụ lục IV QĐ 1964/QĐ-TTg quy định điểm số trung bình của tiêu chí cấp cơ quan tính theo bình quân gia quyền với hệ số w_i của hệ thống thứ i tương ứng đúng bằng Cấp độ của hệ thống đó: Cấp độ 1 → w_i = 1; Cấp độ 2 → w_i = 2; Cấp độ 3 → w_i = 3; Cấp độ 4 → w_i = 4; Cấp độ 5 → w_i = 5 (không áp dụng thì w_i = 0). Do đó nói mọi cấp độ gán cùng hệ số 1,0 là hoàn toàn sai.",
      distractorMap: {
        0: "Đúng theo Khoản 1 Điều 2 về việc tiếp tục sử dụng HSĐXCĐ đã phê duyệt trước ngày QĐ 1964 có hiệu lực.",
        1: "Đúng theo công thức Bước 3.1 và 3.2 Phụ lục III về loại trừ nội dung không áp dụng (n' = 0 thì mục tiêu không áp dụng).",
        2: "Đúng theo Bước 2 Phụ lục IV về cách cộng dồn số liệu thống kê gốc (không cộng giá trị phần trăm) rồi mới tính tỷ lệ % cho Nhóm III."
      },
      memoryTip: "Đ2 + PL III–IV QĐ 1964: HSĐXCĐ cũ dùng tiếp làm căn cứ; Không áp dụng (n'=0) loại khỏi mẫu số; Cấp cơ quan nhân trọng số w_i = 1, 2, 3, 4, 5 đúng theo Cấp độ HTTT; Nhóm III cộng gốc trước rồi mới chia %!"
    },
    {
      id: "V2B-193",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Hệ thống thông tin Cấp độ 3 của Cơ quan A sau khi tự đánh giá đạt điểm tổng hợp X_TH = 2,85 điểm; tất cả tiêu chí đều lớn hơn 0, tuy nhiên có 01 tiêu chí thành phần (Tiêu chí II.16 Phát triển ứng dụng an toàn) chỉ đạt 1,50 điểm. Theo Bước 4 Phụ lục III Quyết định số 1964/QĐ-TTg, hệ thống này được xác định ở Mức trưởng thành nào?",
      options: [
        "Mức 2 – Trạng thái chủ động (vì đã đạt Mức 1 và X_TH >= 2,1; chưa đạt Mức 3 do vi phạm điều kiện không có tiêu chí nào dưới 2 điểm)",
        "Mức 3 – Trạng thái thích ứng (vì điểm tổng hợp X_TH = 2,85 đã vượt xa ngưỡng 2,7 và chỉ có duy nhất một tiêu chí phụ đạt dưới 2 điểm)",
        "Mức 1 – Trạng thái phản ứng (vì bất kỳ hệ thống nào có tiêu chí thành phần dưới 2 điểm đều không được xếp lên Mức 2 bất kể điểm tổng hợp)",
        "Mức 0 – Trạng thái phơi nhiễm (vì hệ thống có một tiêu chí thành phần không đạt từ 2,0 điểm trở lên theo yêu cầu tuyệt đối của Nhóm II)"
      ],
      answer: 0,
      citation: "Bước 4 Phụ lục III Quyết định số 1964/QĐ-TTg",
      explanation: "Đối chiếu bảng điều kiện 04 Mức trưởng thành của HTTT tại Bước 4 Phụ lục III: Mức 1 (Phản ứng): X_TH >= 1,4 và không có tiêu chí nào bằng 0 (thỏa mãn); Mức 2 (Chủ động): đạt Mức 1 và X_TH >= 2,1 (thỏa mãn vì 2,85 >= 2,1); Mức 3 (Thích ứng): đạt Mức 2, X_TH >= 2,7 VÀ KHÔNG CÓ TIÊU CHÍ NÀO CÓ ĐIỂM DƯỚI 2 (KHÔNG thỏa mãn vì Tiêu chí II.16 = 1,50 < 2). Vì vậy hệ thống đạt mức cao nhất là Mức 2 – Trạng thái chủ động.",
      distractorMap: {
        1: "Sai vì bỏ qua điều kiện chặn cứng của Mức 3 là 'Không có tiêu chí nào có điểm dưới 2'.",
        2: "Sai vì Mức 2 chỉ yêu cầu đạt Mức 1 (không có tiêu chí bằng 0) và X_TH >= 2,1, chưa yêu cầu mọi tiêu chí >= 2.",
        3: "Sai vì Mức 0 chỉ xảy ra khi không đạt Mức 1 (X_TH < 1,4 hoặc có ít nhất một tiêu chí bằng 0)."
      },
      memoryTip: "Bước 4 PL III QĐ 1964 (HTTT): Mức 1 (Phản ứng) ≥ 1,4 & không TC = 0 | Mức 2 (Chủ động) ≥ 2,1 & đạt M1 | Mức 3 (Thích ứng) ≥ 2,7 & KHÔNG TC < 2!"
    },
    {
      id: "V2B-194",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "tinh-huong",
      question: "Tỉnh X quản lý tổng cộng 120 hệ thống thông tin với tổng trọng số cấp độ S = 340, điểm tổng hợp X_TH sau khi nhân hệ số quy mô K đạt 2,78 điểm; không có hệ thống nào ở Mức 0, nhưng có 15 hệ thống đang ở Mức 1 (dưới Mức 2). Theo Bước 4, Bước 5 và Bước 6 Phụ lục IV Quyết định số 1964/QĐ-TTg, hệ số quy mô K và mức xếp loại của tỉnh X là gì?",
      options: [
        "Hệ số quy mô K = 1,10 (vì S > 300); tỉnh X đạt Mức 3 vì X_TH = 2,78 >= 2,7 và không có hệ thống thông tin nào ở Mức 0",
        "Hệ số quy mô K = 1,05 (vì 300 <= S < 500); tỉnh X đạt Mức 2 vì tỷ lệ hệ thống dưới Mức 2 là 15/120 = 12,5% vượt ngưỡng tối đa 10% của Mức 3",
        "Hệ số quy mô K = 1,00 (vì tổng điểm S < 500); tỉnh X vẫn đạt Mức 3 nếu 15 hệ thống ở Mức 1 được cô lập hoàn toàn về mặt vật lý với các hệ thống khác",
        "Hệ số quy mô K = 1,05; tỉnh X chỉ đạt Mức 1 vì muốn lên Mức 2 cơ quan phải bảo đảm không quá 10% số hệ thống thông tin ở Mức 1"
      ],
      answer: 1,
      citation: "Bước 4, Bước 5 và Bước 6 Phụ lục IV Quyết định số 1964/QĐ-TTg",
      explanation: "Theo Bước 4 Phụ lục IV: S < 300 -> K = 1,0; 300 <= S < 500 -> K = 1,05; S >= 500 -> K = 1,10. Với S = 340 -> K = 1,05. Theo Bước 6 Phụ lục IV, điều kiện đạt Mức 3 của cơ quan/tổ chức gồm: đạt Mức 2, X_TH >= 2,7 VÀ KHÔNG QUÁ 10% số hệ thống ở dưới Mức 2 (kèm biện pháp ngăn cách/cô lập rủi ro đối với các hệ thống đó). Tỉnh X có 15/120 = 12,5% > 10% nên KHÔNG đủ điều kiện Mức 3, chỉ đạt Mức 2 (đạt Mức 1 do không có HTTT Mức 0 và X_TH = 2,78 >= 2,1).",
      distractorMap: {
        0: "Sai hệ số K (1,10 chỉ áp dụng khi S >= 500) và bỏ sót điều kiện không quá 10% hệ thống dưới Mức 2 của Mức 3.",
        2: "Sai hệ số K (300 <= 340 < 500 nên K = 1,05) và biện pháp cô lập vật lý chỉ áp dụng bổ sung cho tỷ lệ <= 10% chứ không bù đắp được khi vượt 10%.",
        3: "Sai điều kiện Mức 2 vì ngưỡng 10% dưới Mức 2 là điều kiện của Mức 3, không phải của Mức 2."
      },
      memoryTip: "PL IV QĐ 1964 (Cơ quan): S < 300 → K=1,0 | 300≤S<500 → K=1,05 | S≥500 → K=1,10; Mức 3 cơ quan: X_TH ≥ 2,7 + KHÔNG QUÁ 10% HTTT < Mức 2 (+ ngăn cách/cô lập)!"
    },
    {
      id: "V2B-195",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các mốc tần suất định kỳ theo cấp độ tại Tiêu chí II.1, II.2 và II.3 Phụ lục VI Quyết định số 1964/QĐ-TTg:\n(I) Xác định rủi ro an ninh mạng định kỳ (II.1.2.3) và đánh giá cải thiện biện pháp kiểm soát rủi ro (II.1.4.2): Cấp độ 3 tối thiểu 01 lần/năm; Cấp độ 4 trở lên tối thiểu 01 lần/06 tháng.\n(II) Thông báo kịp thời cho các bên liên quan về thay đổi quan trọng liên quan đến rủi ro (II.1.6.2): Mức 1 trong vòng 07 ngày; Mức 2 trong vòng 03 ngày; Mức 3 trong vòng 24 giờ kể từ khi phát hiện thay đổi.\n(III) Phát hiện và xử lý tài sản phần cứng trái phép (II.2.2.1) và rà soát nhật ký DHCP cập nhật tài sản CNTT (II.2.5.2): Cấp độ 3 tối thiểu 01 lần/06 tháng; Cấp độ 4 tối thiểu 01 lần/quý; Cấp độ 5 tối thiểu 01 lần/tháng.\n(IV) Phát hiện và xử lý phần mềm trái phép định kỳ (II.3.4.1): cả ba Cấp độ 3, 4 và 5 đều chỉ yêu cầu tối thiểu 01 lần/năm để giảm tải vận hành.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng"
      ],
      answer: 2,
      citation: "Mục II.1, II.2 và II.3 Phụ lục VI Quyết định số 1964/QĐ-TTg",
      explanation: "(I), (II), (III) đúng nguyên văn các bảng tại Phụ lục VI QĐ 1964/QĐ-TTg. (IV) SAI vì Mục II.3.4.1 quy định tần suất phát hiện và xử lý phần mềm trái phép phân tầng rõ theo cấp độ: Cấp độ 3 tối thiểu 01 lần/năm; Cấp độ 4 tối thiểu 01 lần/06 tháng; Cấp độ 5 tối thiểu 01 lần/tháng.",
      distractorMap: {
        0: "Sai vì nhận định (IV) gộp sai tần suất phát hiện phần mềm trái phép của Cấp 4 (6 tháng) và Cấp 5 (1 tháng) xuống 1 năm, đồng thời bỏ sót (III).",
        1: "Sai vì nhận định (IV) trái Mục II.3.4.1 và bỏ sót nhận định đúng (II).",
        3: "Sai vì nhận định (IV) sai tần suất II.3.4.1 và bỏ sót (I)."
      },
      memoryTip: "PL VI QĐ 1964 (Mốc II.1–II.3): Thông báo rủi ro = 7 ngày / 3 ngày / 24h; Phần cứng trái phép & DHCP = 6T (C3) / Quý (C4) / Tháng (C5); Phần mềm trái phép = Năm (C3) / 6T (C4) / Tháng (C5)!"
    },
    {
      id: "V2B-196",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "phu-dinh",
      question: "Theo các tiêu chuẩn kỹ thuật chi tiết tại Tiêu chí II.4, II.5 và II.6 Phụ lục VI Quyết định số 1964/QĐ-TTg về quản lý tài sản thông tin, cấu hình an toàn và quản lý tài khoản, nhận định nào sau đây là KHÔNG ĐÚNG?",
      options: [
        "Cấu hình tự động khóa phiên làm việc sau thời gian không sử dụng được hướng dẫn: máy tính người dùng và phần mềm nghiệp vụ xử lý dữ liệu quan trọng không quá 15 phút; phiên quản trị phần mềm, máy chủ, thiết bị mạng, IoT và thiết bị di động không quá 05 phút",
        "Quy định mật khẩu an toàn được hướng dẫn: hệ thống dùng MFA tối thiểu 08 ký tự; hệ thống không dùng MFA tối thiểu 14 ký tự đủ 4 nhóm ký tự; tài khoản quản trị triển khai MFA, đổi mật khẩu tối thiểu 01 lần/02 tháng và không trùng 10 mật khẩu trước đó",
        "Quy định quản lý tài khoản (II.6.3.1) yêu cầu xóa hoặc vô hiệu hóa các tài khoản không hoạt động sau 45 ngày hoặc ngay khi có thay đổi nhân sự quản lý tài khoản; riêng Cấp độ 4 trở lên yêu cầu mã hóa dữ liệu tối thiểu 02 lần khi truyền qua mạng",
        "Giải pháp phòng chống thất thoát dữ liệu (II.4.8.1) chỉ áp dụng từ Cấp độ 5; còn việc sử dụng thiết bị phần cứng chuyên dụng phục vụ mã hóa, giải mã (II.4.4.6) và giải pháp xác thực email DMARC (II.9.5.1) áp dụng bắt buộc từ Cấp độ 3 trở lên"
      ],
      answer: 3,
      citation: "Mục II.4.4, II.4.8, II.5.2, II.6.2, II.6.3 và II.9.5 Phụ lục VI Quyết định số 1964/QĐ-TTg",
      explanation: "Đối chiếu nguyên văn Phụ lục VI: Giải pháp phòng chống thất thoát dữ liệu (II.4.8) và xác thực email DMARC (II.9.5) áp dụng từ CẤP ĐỘ 4 TRỞ LÊN (không phải Cấp 5 hay Cấp 3); còn sử dụng thiết bị phần cứng chuyên dụng mã hóa/giải mã (II.4.4.6) chỉ áp dụng đối với CẤP ĐỘ 5. Do đó nhận định cuối tráo ngược hoàn toàn ngưỡng cấp độ áp dụng.",
      distractorMap: {
        0: "Đúng theo Mục II.5.2.1 về thời gian khóa phiên 15 phút (máy tính/PM nghiệp vụ) và 05 phút (quản trị/máy chủ/mạng/IoT/di động).",
        1: "Đúng theo Mục II.6.2.2 về mật khẩu MFA >= 8 ký tự, không MFA >= 14 ký tự, quản trị đổi 1 lần/2 tháng không trùng 10 mật khẩu cũ.",
        2: "Đúng theo Mục II.6.3.1 (vô hiệu hóa sau 45 ngày không hoạt động) và Mục II.4.4.4 (mã hóa tối thiểu 2 lần khi truyền mạng với Cấp 4+)."
      },
      memoryTip: "PL VI QĐ 1964 (Số kỹ thuật vàng): Khóa phiên 15p / 5p | Mật khẩu 8 (MFA) / 14 (no-MFA) / 2 tháng đổi + không trùng 10 cũ | Tài khoản ngủ đông 45 ngày xóa | DLP & DMARC & Mã hóa 2 lần = Cấp 4+ | Phần cứng mã hóa chuyên dụng = Cấp 5!"
    },
    {
      id: "V2B-197",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "to-hop",
      question: "Xét các thông số kỹ thuật bắt buộc về bản vá, nhật ký an ninh mạng và sao lưu khôi phục dữ liệu tại Tiêu chí II.7, II.8 và II.11 Phụ lục VI Quyết định số 1964/QĐ-TTg:\n(I) Thực hiện kiểm tra và cập nhật bản vá hệ điều hành, ứng dụng cho máy tính, thiết bị di động cấp cho người dùng tối thiểu 01 lần/01 tháng (II.7.2.1); rà soát, cập nhật quy trình và rà quét lỗ hổng bảo mật định kỳ tối thiểu 01 lần/06 tháng (Cấp 3, 4) và 01 lần/01 quý (Cấp 5).\n(II) Duy trì không gian lưu trữ nhật ký an ninh mạng tối thiểu: Cấp độ 3 là 03 tháng; Cấp độ 4 là 06 tháng; Cấp độ 5 là 12 tháng; định kỳ rà soát nhật ký tối thiểu 01 lần/06 tháng (Cấp 3) và 01 lần/01 tháng (Cấp 4, 5).\n(III) Bảo vệ bản sao lưu dữ liệu áp dụng quy tắc sao lưu 3-2-1 hoặc tương đương (II.11.3.1); đối với Cấp độ 5 lưu trữ dự phòng ở vị trí địa lý khác nhau và duy trì ít nhất 02 kết nối mạng giữa hệ thống sao lưu chính với phụ; kiểm tra khôi phục bản sao lưu tối thiểu 01 lần/06 tháng (Cấp 4) và 01 lần/01 quý (Cấp 5).\n(IV) Đối với hệ thống Cấp độ 4 trở lên, dữ liệu nhật ký hệ thống phải được lưu trữ chung trên cùng máy chủ và cùng phân vùng mạng với hệ thống phát sinh nhật ký để tăng tốc độ ghi log.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng"
      ],
      answer: 0,
      citation: "Mục II.7.1–II.7.2, II.8.1–II.8.3 và II.11.3–II.11.5 Phụ lục VI Quyết định số 1964/QĐ-TTg",
      explanation: "(I), (II), (III) đúng nguyên văn Mục II.7, II.8 và II.11 Phụ lục VI. (IV) SAI vì Mục II.8.3.3 bắt buộc đối với Cấp độ 4 trở lên phải lưu trữ dữ liệu nhật ký hệ thống TRÊN HỆ THỐNG RIÊNG BIỆT, KHÔNG CÙNG PHÂN VÙNG MẠNG với hệ thống phát sinh dữ liệu nhật ký (và mã hóa nếu quan trọng) để chống kẻ tấn công xóa dấu vết.",
      distractorMap: {
        1: "Sai vì nhận định (IV) trái ngược yêu cầu tách phân vùng mạng lưu trữ nhật ký tại Mục II.8.3.3 và bỏ sót (III).",
        2: "Sai vì nhận định (IV) sai quy định bảo vệ nhật ký Cấp 4+ và bỏ sót (II).",
        3: "Sai vì nhận định (IV) trái Mục II.8.3.3 và bỏ sót (I)."
      },
      memoryTip: "PL VI QĐ 1964 (II.7–8–11): Vá lỗ hổng ≥ 1 lần/tháng | Lưu log: 3T (C3) – 6T (C4) – 12T (C5), C4+ lưu KHÁC phân vùng mạng | Backup: Quy tắc 3-2-1, C5 khác địa lý + ≥ 2 đường mạng, test khôi phục 6T (C4) / Quý (C5)!"
    },
    {
      id: "V2B-198",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét các yêu cầu kỹ thuật chuyên sâu tại Tiêu chí II.12 (Quản lý hạ tầng mạng), II.13 (Giám sát phòng thủ ANM), II.16 (Phát triển ứng dụng an toàn) và II.18 (Quản lý kiểm tra ANM) trong Phụ lục VI Quyết định số 1964/QĐ-TTg:\n(I) Hệ thống Cấp độ 4 trở lên phải thiết kế kiến trúc mạng theo nguyên tắc Zero Trust (lấy tài nguyên/dữ liệu làm trung tâm, phân đoạn vi mô), duy trì ít nhất 02 hướng kết nối Internet quốc tế từ các nhà cung cấp trong nước có hạ tầng khác nhau, và triển khai toàn bộ Tiêu chí II.13 (gồm trực giám sát 24/7).\n(II) Hệ thống Cấp độ 5 phải có phương án dự phòng hệ thống ở vị trí địa lý khác nhau, cách nhau tối thiểu 30 km và có phương án dự phòng cho kết nối mạng giữa hệ thống chính và hệ thống dự phòng.\n(III) Đối với phần mềm phát triển thuê khoán (II.16.1.3), nếu nhà phát triển không thể cung cấp mã nguồn thì chủ quản yêu cầu chứng chỉ đánh giá an toàn độc lập hoặc kiểm thử xâm nhập, giám sát rủi ro thay thế và ký cam kết chịu trách nhiệm pháp lý về tính an toàn.\n(IV) Tần suất kiểm thử xâm nhập định kỳ từ bên ngoài (II.18.2.1) và từ bên trong (II.18.5.1) đối với Cấp độ 4 là tối thiểu 01 lần/02 năm và Cấp độ 5 là tối thiểu 01 lần/năm.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng"
      ],
      answer: 1,
      citation: "Mục II.12.1–II.12.2, II.13, II.16.1.3, II.18.2.1 và II.18.5.1 Phụ lục VI Quyết định số 1964/QĐ-TTg",
      explanation: "(I), (II), (III) đúng nguyên văn Phụ lục VI QĐ 1964/QĐ-TTg (lưu ý chi tiết cực hay: Cấp 5 dự phòng địa lý cách nhau TỐI THIỂU 30 KM; thuê khoán không giao mã nguồn phải có chứng chỉ độc lập/pentest + cam kết pháp lý). (IV) SAI vì tần suất kiểm thử xâm nhập cả bên ngoài và bên trong tại II.18.2.1 và II.18.5.1 là: Cấp độ 4 tối thiểu 01 lần/01 năm; Cấp độ 5 tối thiểu 01 lần/06 tháng.",
      distractorMap: {
        0: "Sai vì nhận định (IV) kéo giãn sai chu kỳ pentest của Cấp 4 (1 lần/năm) và Cấp 5 (1 lần/6 tháng), đồng thời bỏ sót (III).",
        2: "Sai vì nhận định (IV) trái Mục II.18.2.1 và II.18.5.1, đồng thời bỏ sót (II).",
        3: "Sai vì nhận định (IV) sai tần suất pentest và bỏ sót (I)."
      },
      memoryTip: "PL VI QĐ 1964 (II.12–13–16–18): Zero Trust & 2 hướng Internet QG & SOC 24/7 = Cấp 4+; Dự phòng địa lý ≥ 30 KM = Cấp 5; Pentest ngoài/trong = Năm (C4) / 6 Tháng (C5)!"
    },
    {
      id: "V2B-199",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: [],
      moduleId: "HP4",
      level: "thong-hieu",
      trapType: "tieu-tiet",
      question: "Theo Phụ lục VII Quyết định số 1964/QĐ-TTg về Nhóm III (09 tiêu chí phục vụ chỉ đạo, điều hành), cách phân loại tiêu chí thuận/nghịch, nguyên tắc đối chiếu số liệu và phạm vi tính \"thiệt hại tài chính do sự cố an ninh mạng\" (Tiêu chí III.9) được quy định như thế nào?",
      options: [
        "Gồm 04 tiêu chí thuận và 05 tiêu chí nghịch; số liệu tự thống kê của chủ quản luôn được ưu tiên tuyệt đối kể cả khi thấp hơn số liệu của cơ quan chức năng; Tiêu chí III.9 tính cả ước tính thiệt hại uy tín và thương hiệu",
        "Cả 09 tiêu chí Nhóm III đều là tiêu chí nghịch và được nhân hệ số 20% vào điểm tổng hợp Chỉ số; Tiêu chí III.9 chỉ tính riêng chi phí mua sắm phần cứng thay thế, không bao gồm chi phí thuê chuyên gia hay tiền phạt hợp đồng",
        "Gồm 02 tiêu chí thuận (III.1, III.2) và 07 nghịch (III.3–III.9); số liệu chủ quản từ III.2–III.8 không ít hơn số liệu cơ quan chức năng; III.9 tính chi phí điều tra, ứng cứu, khôi phục, thuê chuyên gia, mua thay thế, đền bù/phạt và KHÔNG tính uy tín, thương hiệu, cơ hội KD",
        "Gồm 03 tiêu chí thuận (III.1, III.2, III.9) và 06 tiêu chí nghịch; khi tính tỷ lệ phần trăm (%) ở cấp cơ quan, chỉ cần lấy trung bình cộng đơn giản các chỉ số phần trăm của từng hệ thống thông tin thành phần trong đơn vị"
      ],
      answer: 2,
      citation: "Bước 2 Phụ lục IV và Phụ lục VII Quyết định số 1964/QĐ-TTg",
      explanation: "Phụ lục VII QĐ 1964/QĐ-TTg quy định cực rõ: (1) Chỉ có 02 tiêu chí thuận là III.1 (% biện pháp xử lý rủi ro đúng hạn) và III.2 (% sự cố kiểm soát xử lý kịp thời); 07 tiêu chí còn lại III.3–III.9 là tiêu chí nghịch; (2) Từ III.2 đến III.8, số liệu chủ quản thống kê KHÔNG ĐƯỢC ÍT HƠN số liệu cơ quan chức năng ghi nhận; (3) Tiêu chí III.9 tính chi phí trực tiếp có chứng minh (điều tra, ứng cứu, khôi phục hệ thống/dữ liệu, thuê chuyên gia/dịch vụ hỗ trợ, mua thiết bị/phần mềm thay thế, đền bù hợp đồng/phạt tiền) và LOẠI TRỪ thiệt hại uy tín, thương hiệu, cơ hội kinh doanh, khoản ước tính không có căn cứ.",
      distractorMap: {
        0: "Sai số tiêu chí thuận/nghịch (2 thuận – 7 nghịch), sai nguyên tắc đối chiếu số liệu và tính sai thiệt hại uy tín/thương hiệu vào III.9.",
        1: "Sai vì Nhóm III trọng số 0% (không tính điểm Chỉ số), có 2 tiêu chí thuận và III.9 bao gồm cả thuê chuyên gia, đền bù/phạt tiền.",
        3: "Sai vì III.9 là tiêu chí nghịch, và Bước 2 Phụ lục IV yêu cầu cộng dồn số liệu thống kê gốc (tử/mẫu) của mọi HTTT trước rồi mới tính %, không cộng bình quân các tỷ lệ %."
      },
      memoryTip: "PL VII QĐ 1964 (Nhóm III): 2 thuận (III.1, III.2) + 7 nghịch (III.3–III.9); Số liệu chủ quản ≥ Số liệu CQ chức năng; III.9 = chi phí thực tế (KHÔNG tính uy tín, thương hiệu, cơ hội KD)!"
    },
    {
      id: "V2B-200",
      round: 2,
      tier: "danh-do",
      docId: "DOC21",
      relatedDocIds: ["DOC08", "DOC15", "DOC16", "DOC17", "DOC18", "DOC19", "DOC20"],
      moduleId: "HP4",
      level: "van-dung",
      trapType: "to-hop",
      question: "Xét tổng thể phân công thẩm quyền và lộ trình đồng bộ xuyên suốt giữa Chuyển đổi số, Quản trị dữ liệu và Bảo vệ an ninh mạng giai đoạn 2025–2029 (Nghị định 194/2025/NĐ-CP, Nghị định 278/2025/NĐ-CP, Luật 116/2025/QH15, Nghị định 331/2026/NĐ-CP, Nghị định 333/2026/NĐ-CP và Quyết định 1964/QĐ-TTg):\n(I) Bộ trưởng Bộ Khoa học và Công nghệ ban hành Khung kiến trúc tổng thể quốc gia số (Điều 24 NĐ 194/2025); trong khi Bộ Công an tham mưu Thủ tướng ban hành Khung kiến trúc dữ liệu quốc gia, Khung quản trị dữ liệu quốc gia và chủ trì vận hành Nền tảng chia sẻ, điều phối dữ liệu quốc gia (NĐ 278/2025, QĐ 2439/QĐ-TTg).\n(II) Từ ngày 01/7/2026, Luật An ninh mạng số 116/2025/QH15 hợp nhất quản lý nhà nước về an toàn thông tin mạng và an ninh mạng về một đầu mối là Bộ Công an, đồng thời bắt buộc bố trí tối thiểu 15% tổng kinh phí chương trình, đề án, dự án đầu tư chuyển đổi số, ứng dụng CNTT khu vực công để bảo vệ an ninh mạng.\n(III) Chậm nhất ngày 31/12/2026 hoàn thành thống nhất kết nối, chia sẻ dữ liệu bắt buộc qua Nền tảng chia sẻ, điều phối dữ liệu (NĐ 278/2025); từ năm 2027–2028 triển khai thử nghiệm và từ năm 2029 áp dụng chính thức Chỉ số bảo đảm an ninh mạng dựa trên TCVN 14423:2026 (QĐ 1964/QĐ-TTg).\n(IV) Ở cấp địa phương, Sở Khoa học và Công nghệ là đầu mối tham mưu Ủy ban nhân dân tỉnh thực hiện Chỉ số bảo đảm an ninh mạng theo Quyết định 1964/QĐ-TTg và trực tiếp thẩm định hồ sơ đề xuất cấp độ hệ thống thông tin Cấp độ 4, Cấp độ 5.\nCác nhận định nào ĐÚNG?",
      options: [
        "Chỉ có các nhận định (I), (II) và (IV) đúng",
        "Chỉ có các nhận định (I), (III) và (IV) đúng",
        "Chỉ có các nhận định (II), (III) và (IV) đúng",
        "Chỉ có các nhận định (I), (II) và (III) đúng"
      ],
      answer: 3,
      citation: "Điều 24 Nghị định 194/2025/NĐ-CP; Điều 24 Nghị định 278/2025/NĐ-CP; Điều 38, 39, 44 Luật 116/2025/QH15; Điều 18 Nghị định 331/2026/NĐ-CP; Điều 1, 4 Quyết định 1964/QĐ-TTg",
      explanation: "(I), (II), (III) tổng hợp chính xác trục phân công và lộ trình pháp lý 2025–2029 xuyên suốt 6 văn bản nền tảng của Vòng 2. (IV) SAI ở cả hai vế: tại địa phương, CÔNG AN TỈNH, THÀNH PHỐ mới là đầu mối tham mưu UBND tỉnh triển khai Chỉ số bảo đảm ANM (Khoản 3 Điều 4 QĐ 1964/QĐ-TTg), và thẩm định hồ sơ đề xuất cấp độ Cấp 4, Cấp 5 thuộc thẩm quyền BỘ CÔNG AN (hoặc BQP/Ban Cơ yếu theo Khoản 3 Điều 18 NĐ 331/2026), không thuộc Sở KH&CN.",
      distractorMap: {
        0: "Sai vì nhận định (IV) gán nhầm thẩm quyền của Công an tỉnh và Bộ Công an sang Sở KH&CN, đồng thời bỏ sót (III).",
        1: "Sai vì nhận định (IV) trái Khoản 3 Điều 4 QĐ 1964 và Khoản 3 Điều 18 NĐ 331, đồng thời bỏ sót (II).",
        2: "Sai vì nhận định (IV) sai phân công đầu mối địa phương và thẩm định Cấp 4–5, đồng thời bỏ sót (I)."
      },
      memoryTip: "Bức tranh lớn Vòng 2 (2025–2029): Khung QGS = Bộ KH&CN | Khung DLQG, NDOP, ANM (≥15%), Thẩm định C4–5, Chỉ số ANM (TCVN 14423:2026) = BỘ CÔNG AN (địa phương: Công an tỉnh tham mưu Chỉ số)!"
    }
  ]
});
