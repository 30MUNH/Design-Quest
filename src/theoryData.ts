export interface StageTheory {
  stage: 'empathize' | 'define' | 'ideate' | 'prototype' | 'test';
  stageNumber: string;
  titleVi: string;
  titleEn: string;
  summary: string;
  userGuide: {
    goal: string;
    steps: string[];
    proTips: string[];
    commonMistakes: string[];
  };
  uxTheory: {
    corePrinciples: string[];
    lawsAndHeuristics: { name: string; description: string; application: string }[];
    methodologies: string[];
  };
  uiFrontendTheory: {
    designTokens: string[];
    accessibilityRules: string[];
    componentPatterns: string[];
    antiPatterns: string[];
  };
}

export const stageTheories: Record<string, StageTheory> = {
  empathize: {
    stage: 'empathize',
    stageNumber: '01',
    titleVi: 'Thấu cảm (Empathize) & Nghiên cứu người dùng',
    titleEn: 'Empathize & Qualitative User Research',
    summary:
      'Giai đoạn lắng nghe, quan sát hành vi thực tế và thấu cảm sâu sắc với khó khăn của người dùng mục tiêu mà không đưa ra phán xét hay giải pháp sớm.',
    userGuide: {
      goal: 'Thu thập sự thật (Facts) và quan sát khách quan từ người dùng thử mô phỏng để xây dựng nền tảng bằng chứng vững chắc.',
      steps: [
        'Chọn từng Persona (Maya, Jordan, Samira) từ danh sách người tham gia để hiểu bối cảnh và ràng buộc riêng biệt.',
        'Đọc kỹ các câu hỏi nghiên cứu và ưu tiên đặt Câu hỏi Mở (Open Questions) để người dùng chia sẻ hành trình thực tế.',
        'Nhận biết và hạn chế đặt Câu hỏi Định hướng (Leading Questions) hoặc Đề xuất Giải pháp sớm (Solution-First).',
        'Quan sát phản hồi và cảm xúc của người dùng, sau đó bấm phân loại thẻ bằng chứng: Fact (Sự thật), Interpretation (Diễn giải) hoặc Assumption (Giả định).',
        'Nhấn "Open transcript" để xem lại toàn bộ biên bản phỏng vấn đối chiếu khi cần.',
      ],
      proTips: [
        'Thẻ màu Xanh lá (Open Questions) luôn mang lại nhiều dữ liệu chất lượng cao nhất.',
        'Tỷ lệ Fact cao sẽ giúp bạn đạt điểm Nghiên cứu vững chắc (Research Rigor) trong báo cáo cuối kỳ.',
      ],
      commonMistakes: [
        'Vội vàng lưu giả định chủ quan của bản thân thành Fact.',
        'Đặt câu hỏi đóng (Yes/No) khiến người dùng không có cơ hội bộc lộ bối cảnh sâu xa.',
      ],
    },
    uxTheory: {
      corePrinciples: [
        'Say vs. Do Discrepancy: Lời người dùng nói đôi khi khác với việc họ thực sự làm. Quan sát hành vi quan trọng hơn nghe ý kiến.',
        'Confirmation Bias Mitigation: Tránh đặt câu hỏi để tìm kiếm sự đồng thuận cho ý tưởng có sẵn trong đầu nhà thiết kế.',
        'Extreme User Representation: Nghiên cứu cả người dùng bình thường lẫn người dùng có nhu cầu đặc biệt (khuyết tật, người mới đến, người tổ chức nhóm đông).',
      ],
      lawsAndHeuristics: [
        {
          name: 'Hawthorne Effect',
          description:
            'Người dùng có xu hướng thay đổi câu trả lời khi họ biết mình đang được phỏng vấn/đánh giá.',
          application:
            'Dùng câu hỏi mở, tạo không khí tự nhiên để họ kể lại câu chuyện quá khứ thay vì hỏi ý kiến tương lai.',
        },
        {
          name: "Jakob's Law of Internet User Experience",
          description:
            'Người dùng dành phần lớn thời gian trên các trang web/ứng dụng khác, họ mong đợi sản phẩm của bạn hoạt động theo cùng quy chuẩn quen thuộc.',
          application:
            'Tìm hiểu thói quen tìm phòng và định vị quen thuộc của sinh viên trên các nền tảng phổ biến.',
        },
      ],
      methodologies: [
        'In-Depth Semi-Structured Interview (Phỏng vấn bán cấu trúc).',
        'Empathy Mapping (Says, Thinks, Does, Feels).',
        'Persona Archetype Modeling.',
      ],
    },
    uiFrontendTheory: {
      designTokens: [
        'Color Semantics: Xanh lá cho Fact/Open, Vàng cho Interpretation/Needs, San hô/Đỏ cho Assumption/Leading questions.',
        'Visual Weight: Tạo độ tương phản cao giữa câu hỏi chính và lời trích dẫn của người dùng.',
      ],
      accessibilityRules: [
        'WCAG 1.3.1 Info and Relationships: Cấu trúc câu hỏi - câu trả lời bằng semantic markup (`<article>`, `<button aria-label="...">`).',
        'Focus-visible: Đảm bảo có thể duyệt qua toàn bộ danh sách câu hỏi chỉ bằng bàn phím (Tab/Enter/Space).',
      ],
      componentPatterns: [
        'Interactive Interview Card: Thẻ câu hỏi có trạng thái mở rộng khi bấm hỏi.',
        'Evidence Badge Pills: Huy hiệu hiển thị số lượng bằng chứng theo thời gian thực.',
      ],
      antiPatterns: [
        'Không ẩn bớt nội dung bằng animation quá dài gây mất kiên nhẫn.',
        'Tránh dùng màu đơn thuần để biểu đạt trạng thái mà không có nhãn văn bản đi kèm.',
      ],
    },
  },
  define: {
    stage: 'define',
    stageNumber: '02',
    titleVi: 'Xác định vấn đề (Define) & Khung phát biểu POV / HMW',
    titleEn: 'Define & Problem Framing',
    summary:
      'Giai đoạn tổng hợp các dữ liệu thô từ phỏng vấn thành các cụm chủ đề (Affinity Clustering), rút ra Insight cốt lõi và đóng khung vấn đề chính xác bằng Point of View (POV) và câu hỏi How Might We (HMW).',
    userGuide: {
      goal: 'Liên kết bằng chứng thực tế vào phát biểu POV và tạo câu hỏi HMW kích thích sáng tạo mà không bị bó hẹp vào một giải pháp cụ thể.',
      steps: [
        'Quan sát 4 nhóm chủ đề tổng hợp (Affinity Clusters): Access & Availability, Noise & Fit, Finding Confidence, Navigation.',
        'Bấm vào các thẻ bằng chứng để đưa vào từng nhóm chủ đề tương ứng.',
        'Nhấn "Build insight from clusters" để hệ thống chuyển hóa dữ liệu gom nhóm thành phát biểu Insight.',
        'Điền 3 thành phần của Point of View: [User] + [Need] + [Insight].',
        'Soạn câu hỏi "How Might We [Hỗ trợ nhu cầu] so that [Kết quả mong muốn]?"',
        'Đánh dấu chọn các bằng chứng hỗ trợ bên dưới để kích hoạt liên kết Evidence Chain.',
        'Kiểm tra mục Framing Checks: Đảm bảo không vi phạm lỗi cài cắm giải pháp sớm (premature solution bias).',
      ],
      proTips: [
        'Khung phát biểu chuẩn POV: "Sinh viên năm nhất [User] cần nhận biết độ phù hợp của phòng học trước khi đi bộ đến [Need] bởi vì thông tin tên toà nhà không phản ánh được tiếng ồn và chỗ trống thực tế [Insight]".',
        'HMW tốt phải mở rộng không gian giải pháp, ví dụ: "Làm thế nào để sinh viên so sánh nhanh các lựa chọn phòng học?" thay vì "Làm thế nào để làm app đặt phòng?".',
      ],
      commonMistakes: [
        'Đưa thẳng giải pháp "xây app", "làm bản đồ 3D" vào câu hỏi HMW.',
        'Phát biểu vấn đề quá rộng không thể kiểm thử hoặc quá hẹp làm triệt tiêu sự sáng tạo.',
      ],
    },
    uxTheory: {
      corePrinciples: [
        'Problem Space vs. Solution Space: Dành trọn vẹn giai đoạn Define trong Problem Space. Đừng nhảy sang Solution Space quá sớm.',
        'Root Cause Analysis: Đi tìm nguyên nhân gốc rễ (người dùng sợ mất thời gian đi bộ uổng công) thay vì triệu chứng bề mặt (thiếu bảng tên phòng).',
        'Actionable Point of View: Một POV sắc bén sẽ tự động dẫn dắt hàng chục ý tưởng thiết kế độc đáo ở bước sau.',
      ],
      lawsAndHeuristics: [
        {
          name: "Miller's Law",
          description:
            'Bộ nhớ ngắn hạn của con người chỉ có thể xử lý khoảng 7 ± 2 mẩu thông tin cùng lúc.',
          application:
            'Gom nhóm hàng chục dữ liệu phỏng vấn thành 3-5 cụm chủ đề chính để giảm tải nhận thức (Cognitive Load).',
        },
        {
          name: "Hick's Law",
          description:
            'Thời gian đưa ra quyết định tăng theo cấp số cộng với số lượng và độ phức tạp của các lựa chọn.',
          application:
            'Định hình bài toán tập trung vào việc giúp người dùng lọc và ra quyết định nhanh nhất.',
        },
      ],
      methodologies: [
        'Affinity Diagramming (Sơ đồ tương đồng KJ Method).',
        'Stanford d.school POV Madlib Formulation.',
        'HMW (How Might We) Divergence Catalyst.',
      ],
    },
    uiFrontendTheory: {
      designTokens: [
        'Sticky Whiteboard Layout: Thiết kế dạng thẻ post-it màu vàng/cam với viền đậm Neo-Brutalist tạo cảm giác xưởng làm việc thực tế.',
        'Live Preview Banner: Thẻ tóm tắt POV cập nhật tức thì theo từng ký tự người dùng gõ.',
      ],
      accessibilityRules: [
        'WCAG 3.3.2 Labels or Instructions: Cung cấp nhãn và văn bản gợi ý rõ ràng cho từng ô input POV/HMW.',
        'Live Region Announcements: Thông báo tự động cho Screen Reader khi một insight mới được tạo thành công.',
      ],
      componentPatterns: [
        'Dropzone Cluster Cards: Khối nhận thẻ bằng chứng có viền nét đứt và hiển thị bộ đếm.',
        'Real-time Framing Quality Indicator: Hộp cảnh báo màu đỏ/xanh kiểm tra độ chuẩn xác của câu từ.',
      ],
      antiPatterns: [
        'Tránh tạo form quá dài không phân chia ranh giới thị giác rõ ràng.',
        'Không để người dùng gõ văn bản mà không có khung xem trước kết quả trực quan.',
      ],
    },
  },
  ideate: {
    stage: 'ideate',
    stageNumber: '03',
    titleVi: 'Lên ý tưởng (Ideate) & Đánh giá ma trận giải pháp',
    titleEn: 'Ideate & Solution Divergence',
    summary:
      'Giai đoạn bùng nổ ý tưởng đa dạng (Divergence) bằng các kỹ thuật kích thích tư duy, sau đó chọn lọc và hội tụ (Convergence) ý tưởng khả thi nhất để mang đi tạo mẫu thử.',
    userGuide: {
      goal: 'Tạo ra nhiều ý tưởng đa dạng giải quyết đúng bài toán POV, chấm điểm 3 chiều và chọn ra 1 ý tưởng xuất sắc nhất để Prototype.',
      steps: [
        'Sử dụng thanh gợi ý Brainstorming Prompts (Đảo ngược vấn đề, Xoá bỏ rào cản, Kết hợp 2 ý tưởng, Thiết kế cho Extreme User).',
        'Xem xét các ý tưởng mẫu có sẵn, kiểm tra điểm số Desirability (Độ mong muốn), Feasibility (Tính khả thi), Viability (Tính bền vững).',
        'Tự nhập ý tưởng tùy chỉnh (Custom Idea) hoặc kết hợp 2 ý tưởng có sẵn (Combine Ideas).',
        'Bấm "Select to prototype" trên thẻ ý tưởng mà bạn cảm thấy giải quyết trọn vẹn nhất nhu cầu đã tìm thấy.',
        'Nhấn "Complete Ideate stage" hoặc chuyển sang tab Prototype.',
      ],
      proTips: [
        'Ý tưởng có gắn kết bằng chứng ("Evidence linked") sẽ được cộng điểm trực tiếp trong báo cáo năng lực.',
        'Ý tưởng độc đáo thường đến từ việc loại bỏ các định kiến thông thường (ví dụ: tìm phòng không cần nhớ tên toà nhà).',
      ],
      commonMistakes: [
        'Chỉ nghĩ ra 1 ý tưởng duy nhất rồi vội vàng đi làm mẫu thử.',
        'Chọn ý tưởng phức tạp về kỹ thuật nhưng không giải quyết đúng nỗi đau của người dùng.',
      ],
    },
    uxTheory: {
      corePrinciples: [
        'Divergent vs. Convergent Thinking: Đầu tiên mở rộng số lượng ý tưởng tối đa, sau đó mới dùng ma trận tiêu chí để thu hẹp lựa chọn.',
        'Quantity Breeds Quality: Ý tưởng đầu tiên thường là ý tưởng hiển nhiên nhất. Ý tưởng thứ 5, thứ 10 mới thực sự đột phá.',
        'IDEO 3-Lens Innovation Matrix: Đổi mới sáng tạo nằm ở giao điểm của Con người mong muốn (Desirability), Kỹ thuật khả thi (Feasibility) và Kinh tế bền vững (Viability).',
      ],
      lawsAndHeuristics: [
        {
          name: "Tesler's Law (Law of Conservation of Complexity)",
          description:
            'Mọi hệ thống đều có một mức độ phức tạp cơ bản không thể giảm bớt, câu hỏi là ai sẽ gánh chịu sự phức tạp đó: hệ thống hay người dùng.',
          application:
            'Ý tưởng tốt sẽ chuyển độ phức tạp từ vai người dùng (phải tự đi bộ tìm kiếm) sang hệ thống (tự lọc và cảnh báo độ ồn/chỗ trống).',
        },
        {
          name: 'Aesthetic-Usability Effect',
          description:
            'Người dùng có xu hướng tin rằng các thiết kế có giao diện đẹp, trực quan sẽ hoạt động hiệu quả hơn.',
          application: 'Trình bày ý tưởng dưới dạng thẻ trực quan có chỉ số đánh giá rõ ràng.',
        },
      ],
      methodologies: [
        'SCAMPER Creative Ideation Framework.',
        'Crazy Eights & Brainwriting.',
        'Weighted Decision Matrix (Điểm đánh giá đa tiêu chí).',
      ],
    },
    uiFrontendTheory: {
      designTokens: [
        'Selected State Affirmation: Thẻ ý tưởng được chọn có nền sáng xanh lá, viền dày và đổ bóng màu xanh lá đậm (`5px 5px 0px var(--green-dark)`).',
        'Category Pill Badges: Sử dụng màu tím nhẹ cho các thẻ prompt sáng tạo.',
      ],
      accessibilityRules: [
        'WCAG 4.1.2 Name, Role, Value: Các nút chọn ý tưởng có nhãn trạng thái rõ ràng (`aria-pressed` hoặc nhãn `Selected to prototype`).',
        'Sufficient Touch Target: Vùng bấm chọn ý tưởng tối thiểu 44x44px đảm bảo tương tác trên thiết bị cảm ứng.',
      ],
      componentPatterns: [
        'Bento Idea Grid: Bố cục lưới ý tưởng tự co giãn theo chiều rộng màn hình.',
        'Concept Combiner Dropdown: Form kết hợp 2 ý tưởng với menu chọn lựa tức thì.',
      ],
      antiPatterns: [
        'Không để người dùng bị mất dấu ý tưởng đang được chọn khi chuyển đổi giữa các tab.',
        'Tránh để điểm số hiển thị dạng số trần mà không có thanh tỷ lệ hoặc ngữ cảnh.',
      ],
    },
  },
  prototype: {
    stage: 'prototype',
    stageNumber: '04',
    titleVi: 'Tạo mẫu thử (Prototype) & Dựng khung Wireframe 3 màn hình',
    titleEn: 'Prototype & UI Architecture Wireframing',
    summary:
      'Giai đoạn hiện thực hóa ý tưởng thành mô hình wireframe tương tác trên điện thoại gồm 3 màn hình liên tiếp, cấu hình các khối thành phần UI và kiểm soát lỗi thiếu sót (Defect detection).',
    userGuide: {
      goal: 'Dựng khung giao diện cho 3 màn hình (Tìm kiếm, So sánh, Chi tiết), bổ sung các khối UI cần thiết và liên kết bằng chứng.',
      steps: [
        'Kiểm tra Banner "Selected idea" ở đầu trang để ghi nhớ ý tưởng bạn đang tạo mẫu thử.',
        'Quan sát 3 khung điện thoại: Screen 1 (Find a space), Screen 2 (Compare options), Screen 3 (Confirm fit).',
        'Thêm các khối UI quan trọng bằng menu "Add block" (ví dụ: Group-size selector, Noise-level indicator, Accessibility info, Campus map).',
        'Dùng các nút [Up], [Down] để sắp xếp thứ tự ưu tiên thị giác của các khối.',
        'Điền giả định kiểm thử (Assumption to test) vào từng khối để phục vụ đo lường ở bước Test.',
        'Kiểm tra hộp thoại "Prototype checks": Nếu thấy cảnh báo thiếu thông tin Accessibility hoặc Group size, hãy bổ sung ngay vào màn hình.',
        'Xem luồng hành trình người dùng tại bảng "Prototype preview" phía dưới cùng.',
      ],
      proTips: [
        'Một prototype tốt cho bài toán tìm phòng phải có đủ: Bộ lọc yên tĩnh, Báo chỗ trống, Chỉ dẫn đường đi và Thông tin thang máy/lối đi xe lăn.',
        'Nếu bạn để lại lỗ hổng trong prototype (ví dụ quên thông tin tiếp cận cho người khuyết tật), bài test ở bước 5 sẽ thất bại và chỉ ra chính xác lỗi này!',
      ],
      commonMistakes: [
        'Nhồi nhét quá nhiều khối không liên quan khiến màn hình bị loãng.',
        'Bỏ qua thông tin hỗ trợ tiếp cận (Accessibility) dẫn đến việc người dùng thử gặp bế tắc.',
      ],
    },
    uxTheory: {
      corePrinciples: [
        'Low-Fidelity Speed over Pixel Perfection: Mục tiêu của Low-Fi prototype là kiểm chứng luồng thông tin và giả định nhanh nhất có thể.',
        'Visual Hierarchy & Flow: Màn hình 1 dẫn dắt sang Màn hình 2 và kết thúc ở Màn hình 3 với lời kêu gọi hành động (Call To Action) rõ ràng.',
        'Error Prevention (Nielsen Heuristic #5): Thiết kế các khối hiển thị trạng thái phòng rõ ràng để ngăn người dùng chọn nhầm phòng đã kín chỗ.',
      ],
      lawsAndHeuristics: [
        {
          name: "Fitts's Law",
          description:
            'Thời gian để chạm tới một mục tiêu phụ thuộc vào khoảng cách và kích thước của mục tiêu đó.',
          application:
            'Đặt các nút hành động chính (như Start directions, Add block) ở vị trí dễ bấm, kích thước đủ lớn.',
        },
        {
          name: 'Law of Proximity (Gestalt)',
          description:
            'Các đối tượng ở gần nhau được não bộ nhóm lại thành một khối có liên quan mật thiết.',
          application:
            'Gom nhóm nhãn, menu chọn loại khối và nút di chuyển vào cùng một thẻ component có đường viền bao bọc.',
        },
      ],
      methodologies: [
        'Screen-by-Screen User Journey Wireframing.',
        'Assumption-Driven Component Annotation.',
        'Interactive Defect & Usability Heuristic Checklist.',
      ],
    },
    uiFrontendTheory: {
      designTokens: [
        'Mobile Device Frame Mockup: Khung bo góc 26px với viền 3.5px solid, thanh trạng thái 9:41 5G tạo cảm giác môi trường chạy thực tế.',
        'Component Block Affordance: Nền màu xanh dương nhạt (`--accent-soft`) tạo sự phân biệt rõ giữa khung nền điện thoại và thành phần UI.',
      ],
      accessibilityRules: [
        'WCAG 2.5.5 Target Size: Các nút di chuyển Up/Down/Remove đạt diện tích tiếp xúc ngón tay tiêu chuẩn.',
        'Accessible Form Controls: Mọi dropdown chọn loại khối và ô input nhãn đều có `aria-label` tương ứng với từng màn hình.',
      ],
      componentPatterns: [
        'Reorderable Stacked List: Khối UI có nút đẩy lên/xuống kèm hiệu ứng chuyển động mượt mà.',
        'Live Journey Preview Strip: Dãy thẻ tóm tắt 3 bước tuần tự có badge số bước nổi bật.',
      ],
      antiPatterns: [
        'Tránh để các nút thao tác xoá hoặc di chuyển quá sát nhau gây bấm nhầm.',
        'Không để form thêm thành phần không có thông báo lỗi khi nhập rỗng.',
      ],
    },
  },
  test: {
    stage: 'test',
    stageNumber: '05',
    titleVi: 'Kiểm thử (Test) & Vòng lặp cải tiến (Iteration)',
    titleEn: 'Usability Testing & Iterative Optimization',
    summary:
      'Giai đoạn cho người dùng thực hiện nhiệm vụ trên bản mẫu, lắng nghe suy nghĩ thành tiếng (Think-Aloud), phát hiện điểm nghẽn, ghi nhận phát hiện và áp dụng cải tiến để kiểm thử lại vòng 2.',
    userGuide: {
      goal: 'Chạy thử nghiệm Usability Test, phân tích phản hồi, ghi nhận phát hiện và bấm "Apply iteration" để kiểm chứng kết quả cải tiến rõ rệt ở Vòng 2.',
      steps: [
        'Đọc kỹ nhiệm vụ thử nghiệm (Usability Task) trong khung màu vàng.',
        'Nhấn "Run simulated test" để khởi động phiên kiểm thử với người dùng mô phỏng.',
        'Quan sát kết quả: Trạng thái hoàn thành (Completed/Not completed), Thời gian làm bài (Time taken) và Điểm hài lòng (Satisfaction score).',
        'Đọc Timeline hành động và các câu nói thành tiếng (Think-aloud Quotes) để hiểu tại sao người dùng gặp khó khăn.',
        'Phân loại các phát hiện (Findings): Chọn giữa "Observed behavior", "Participant said", hoặc "Researcher inference".',
        'Bấm nút "Apply iteration" để tự động bổ sung khối thành phần bị thiếu vào prototype.',
        'Nhấn "Run simulated test" lần 2 để kiểm chứng kết quả: Thời gian làm bài giảm, điểm hài lòng tăng lên và nhiệm vụ thành công!',
        'Nhấn "View final report" để xem bảng tổng kết năng lực Design Thinking toàn diện.',
      ],
      proTips: [
        'Vòng lặp kép (Double Test Loop): Test lần 1 phát hiện lỗi → Sửa prototype → Test lần 2 đạt kết quả cao là minh chứng thực tế rõ nhất của tư duy thiết kế.',
        'Các phát hiện được phân loại chuẩn xác sẽ nâng cao chỉ số Usability Analysis trong bảng điểm.',
      ],
      commonMistakes: [
        'Bỏ qua lời nói của người dùng thử và tự ý kết luận mà không có căn cứ.',
        'Chỉ chạy test 1 lần duy nhất mà không thực hiện vòng lặp cải tiến (iteration).',
      ],
    },
    uxTheory: {
      corePrinciples: [
        'Think-Aloud Protocol: Phương pháp yêu cầu người dùng liên tục nói ra suy nghĩ trong đầu khi thao tác, giúp bộc lộ mô hình tâm lý (Mental Model).',
        "Nielsen's 5-User Rule: Chỉ cần thử nghiệm với 5 người dùng là có thể phát hiện tới 85% các vấn đề về khả dụng của sản phẩm.",
        'Iterative Refinement Cycle: Bản thiết kế đầu tiên không bao giờ hoàn hảo; giá trị cốt lõi nằm ở tốc độ học hỏi từ sai sót và cải tiến liên tục.',
      ],
      lawsAndHeuristics: [
        {
          name: "Jakob Nielsen's 10 Usability Heuristics",
          description:
            'Hệ thống 10 nguyên tắc vàng đánh giá độ khả dụng: Hiển thị trạng thái hệ thống, Tương thích thế giới thực, Quyền kiểm soát của người dùng, Nhận biết thay vì nhớ lại, v.v.',
          application:
            'Đối chiếu các câu nói phàn nàn của người dùng với 10 nguyên tắc để tìm ra điểm gãy trải nghiệm.',
        },
        {
          name: 'Peak-End Rule',
          description:
            'Người dùng đánh giá toàn bộ trải nghiệm dựa trên cảm xúc ở thời điểm cao trào nhất (Peak) và thời điểm kết thúc (End).',
          application:
            'Đảm bảo bước xác nhận phòng cuối cùng (Confirm fit & Directions) diễn ra suôn sẻ, tạo cảm giác an tâm tuyệt đối.',
        },
      ],
      methodologies: [
        'Concurrent Think-Aloud Usability Testing.',
        'Task Completion & Error Metric Logging.',
        'Double-Loop Design Thinking Iteration Matrix.',
      ],
    },
    uiFrontendTheory: {
      designTokens: [
        'Timeline Visual Nodes: Điểm tròn màu xanh nổi bật kết nối danh sách hành động theo trình tự thời gian.',
        'Callout Quote Cards: Khối trích dẫn in nghiêng có viền rõ rệt mô phỏng trực tiếp âm thanh phòng lab.',
      ],
      accessibilityRules: [
        'WCAG 4.1.3 Status Messages: Các cập nhật về kết quả kiểm thử và số liệu vòng 2 được thông báo rõ ràng mà không làm mất focus của người dùng.',
        'Color Contrast for Result Badges: Badge kết quả hoàn thành (Xanh lá) và chưa hoàn thành (Đỏ cam) đều đạt tỷ lệ tương phản > 4.5:1.',
      ],
      componentPatterns: [
        'Split Test Comparison Card: Bảng so sánh trực quan giữa Round 1 và Round 2 trong trang báo cáo.',
        'Finding Classification Dropdown: Menu phân loại nhanh bằng chứng quan sát tại chỗ.',
      ],
      antiPatterns: [
        'Không ẩn đi dữ liệu của lần test trước khi chạy lần test mới; cần hiển thị so sánh đối chiếu để người học thấy rõ tiến bộ.',
        'Tránh làm sai lệch dữ liệu thử nghiệm bằng cách bỏ qua các phản hồi tiêu cực của người dùng.',
      ],
    },
  },
};
