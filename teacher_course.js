/**
 * BÀI GIẢNG VIDEO
 * Lộ trình chính của app: mỗi bài tóm tắt 1 video, đã sửa lỗi nhận dạng giọng nói trong transcript.
 * id cố định theo số video (hw01 = Writing video 1, hs01 = Speaking video 1) để giữ tiến độ học;
 * thêm bài mới thì chèn đúng vị trí theo số video, không sửa id bài cũ.
 * Kiểm tra định dạng: node tools/check_teacher_course.js
 */
window.TEACHER_COURSE = {
  expected: { writing: 30, speaking: 40 },
  writing: [
    {
      id: 'hw01', video: 1, unit: 'Task 1: Tổng quan', minutes: 20,
      title: 'Giới thiệu IELTS Writing Task 1',
      goal: 'Biết đề Task 1 trông thế nào, 7 dạng biểu đồ, 4 tiêu chí chấm và bố cục 4 đoạn.',
      points: [
        "Trong IELTS Academic Task 1, bạn viết báo cáo ít nhất 150 từ. Nên dành khoảng 20 phút trong 60 phút thi Writing cho phần này. Các bài tập ngắn dưới đây chỉ luyện từng bước, chưa cần viết đủ 150 từ.",
        "Nhìn đề để biết phải tìm gì. Với biểu đồ đường (line graph), cột (bar chart), tròn (pie chart), bảng (table) hoặc dạng kết hợp (mixed charts), tìm điểm nổi bật và so sánh. Với quy trình (process), lần theo các bước. Với bản đồ (map), tìm vị trí và thay đổi chính.",
        "Một cách chia bài dễ nhớ: mở bài nói hình cho biết gì; tổng quan nêu điều đáng chú ý nhất; hai đoạn thân bài đưa bằng chứng theo nhóm. Khi đã có tổng quan rõ ràng, bạn không cần lặp lại ý đó ở cuối.",
        "Ví dụ: Năm 2020, thư viện A cho mượn 800 cuốn sách, B cho mượn 400 cuốn. Mở bài: “The table compares the number of books lent by two libraries in 2020.” Tổng quan: “Overall, Library A lent twice as many books as Library B.”",
        "Tự rà theo bốn tiêu chí: nêu đúng trọng tâm và số liệu; sắp xếp ý dễ theo dõi; dùng từ đúng nghĩa; viết câu đa dạng, đúng ngữ pháp. Nếu bảng chỉ cho biết số sách, đừng tự giải thích vì sao người đọc thích thư viện A.",
        "Thử ngay: Biểu đồ cột cho biết số sinh viên ba khoa năm 2023: Luật 600, Kinh tế 900, Toán 300. Viết một câu mở bài và một câu tổng quan bằng tiếng Anh. Câu đầu đã nêu đối tượng và năm chưa? Câu sau đã so sánh thay vì chỉ nhắc lại đề chưa?"
      ],
      examples: [
        { kind: 'note', text: 'Paraphrase là dùng từ đồng nghĩa và cấu trúc khác để viết lại đề mà giữ nguyên nghĩa. Đây là cách viết câu mở bài.' },
        { kind: 'note', text: 'Collocation là những từ thường đi cùng nhau: tóc vàng là "blonde hair", không nói "yellow hair" dù yellow nghĩa là màu vàng.' },
        { kind: 'bad', text: 'In my opinion, the number of visitors increased sharply.', vi: 'Task 1 không nêu ý kiến cá nhân.' },
        { kind: 'good', text: 'The number of visitors increased sharply.' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Không nhìn lại bài, viết ra (tiếng Việt hoặc tiếng Anh): 7 dạng đề Task 1 bằng tên tiếng Anh, 4 tiêu chí chấm, và bố cục 4 đoạn (mỗi đoạn mấy câu, viết gì).',
        check: 'recall of the video content: the 7 Task 1 types (line graph, pie chart, bar chart, table, process, map, mixed charts); the 4 criteria (task achievement, coherence and cohesion, lexical resource, grammatical range and accuracy, 25% each); the 4-paragraph structure (one-sentence paraphrased introduction, an overview of about 2 sentences with no numbers, two body paragraphs of 2–3 sentences with 3–5 figures each, no conclusion, no personal opinion, at least 150 words). The learner may answer in Vietnamese.'
      }
    },
    {
      id: 'hw02', video: 2, unit: 'Task 1: Từ vựng xu hướng', minutes: 28,
      title: 'Từ vựng và cấu trúc miêu tả xu hướng',
      goal: 'Viết được câu tăng, giảm, dao động, ổn định và tại 1 điểm bằng 3 công thức khác nhau, đúng giới từ khi đưa số liệu.',
      points: [
        "Đọc các mốc từ trái sang phải. Tăng dùng rise hoặc increase; giảm dùng fall hoặc drop; lên xuống nhiều lần dùng fluctuate; không đổi dùng remain stable. Nếu chỉ biết một mốc, dùng stood at để nêu giá trị tại đó.",
        "Giới từ quyết định người đọc hiểu con số thế nào. “From 50 to 80” là từ 50 lên 80; “by 30” là tăng thêm 30. Với năm, ghép “from… to…” hoặc “between… and…”.",
        "Ví dụ: Năm 2018 có 50 cửa hàng, năm 2022 có 80. “The number of shops rose from 50 to 80 between 2018 and 2022.” Hai cách khác: “There was a rise of 30 in the number of shops.” Hoặc: “The period from 2018 to 2022 saw an increase in the number of shops from 50 to 80.”",
        "Đổi động từ thành danh từ thì đổi cả từ bổ nghĩa: “rose slightly” thành “a slight rise”. Không kết luận tăng đều nếu chỉ có số đầu và cuối. Nếu đường lên xuống quanh một mức, dùng “fluctuated between 50 and 60”; nếu nằm ngang, dùng “remained stable at 50”.",
        "Thử ngay: Số cửa hàng năm 2019, 2020, 2021, 2022 lần lượt là 90, 65, 65, 75. Viết hai câu: dùng “by” để nêu mức giảm ban đầu, rồi mô tả giai đoạn không đổi và mức cuối. Kiểm tra xem bạn có nhầm số cửa hàng còn lại với số đã giảm không."
      ],
      examples: [
        { kind: 'model', text: 'Between 1990 and 1993, the number of X increased gradually from around 2 to about 10.', vi: 'Công thức 1.' },
        { kind: 'model', text: 'From 1990 to 1993, there was a gradual increase in the number of X from around 2 to about 10.', vi: 'Công thức 2.' },
        { kind: 'model', text: 'The period from 1990 to 1993 saw a gradual decline in the number of X from around 10 to about 2.', vi: 'Công thức 3.' },
        { kind: 'model', text: 'From 1990 to 1993, the number of X fluctuated slightly between 1.7 and 3.' },
        { kind: 'model', text: 'From 1990 to 1993, the number of X remained relatively stable at around 5.' },
        { kind: 'model', text: 'In 1992, the number of X reached a peak of around 20, while in 1993 it hit a low of only 2.' },
        { kind: 'bad', text: 'From 1990 to 1993, the number of X increased gradually by around 2 to about 10.', vi: 'by chỉ dùng cho số chênh lệch (by around 8), không đi với số bắt đầu/kết thúc.' }
      ],
      practice: {
        type: 'write', rows: 7,
        task: 'Số lượng khách du lịch tới thị trấn A (nghìn người) từ 2000 đến 2010. Viết 6 câu: 3 câu cho giai đoạn tăng dùng đủ 3 công thức, 1 câu dao động, 1 câu ổn định, 1 câu về điểm cao nhất.',
        items: ['2000: 20; 2004: 60 (tăng mạnh)', '2004–2007: dao động trong khoảng 55–65', '2007–2010: giữ ở mức khoảng 60', 'Cao nhất: 65 vào năm 2005'],
        check: 'only what this lesson teaches: the three trend formulas (Time, S + V + adv + number; Time, there was a/an + adj + n + in + S + number; Time saw a/an + adj + n + in + S + number), correct past tense verbs (rose, grew, fell, dropped), adverb vs adjective forms, correct prepositions for figures (from...to / to / by for rises and falls, between...and for fluctuation, at for stability, reached a peak of, hit a low of), between...and for time. Point out each error and give a corrected sentence.'
      }
    },
    {
      id: 'hw03', video: 3, unit: 'Task 1: Cấu trúc so sánh', minutes: 20,
      title: 'Cấu trúc so sánh đơn giản',
      goal: 'So sánh số liệu bằng 5 cấu trúc: nối 2 câu, 2 vế trong 1 câu, so sánh nhất, hơn, bằng.',
      points: [
        "Trước khi so sánh, kiểm tra hai số có cùng đơn vị và cùng đo một thứ không. Dùng “the number of” với thứ đếm được như cars, “the amount of” với thứ không đếm được như water. Cả hai cụm thường đi với động từ số ít.",
        "Nếu muốn viết hai câu, dùng “Similarly,” khi hai nhóm giống nhau hoặc “By contrast,” khi chúng trái ngược. Nếu gộp vào một câu, đặt “while” hoặc “whereas” giữa hai vế có đủ chủ ngữ và động từ.",
        "Ví dụ: Năm 2022, lớp A có 30 sinh viên, B có 20, C có 20. “Class A had the most students, whereas classes B and C each had 20.” Từ “each” cho biết mỗi lớp có 20 người, không phải cả hai lớp cộng lại.",
        "Muốn so hai con số, có thể viết “The figure for A was higher than that for B.” Với hai số bằng nhau, dùng “The figures for B and C were the same.” Dùng “similar” nếu chúng chỉ gần bằng nhau.",
        "Thử ngay: Năm 2024, số người đi làm bằng xe buýt, tàu và xe đạp lần lượt là 900, 600 và 600. Viết hai câu, một câu so sánh hơn và một câu nói hai nhóm bằng nhau. Đọc lại xem mỗi con số thuộc phương tiện nào."
      ],
      examples: [
        { kind: 'model', text: 'The number of X increased to around 600 in 1990. Similarly, the number of Y rose to about 700 in the same year.' },
        { kind: 'model', text: 'The number of X increased to around 600 in 1990. By contrast, the number of Y decreased to about 200 in the same year.' },
        { kind: 'model', text: 'In 1990, the number of X increased to around 600, while the number of Y decreased to about 200.' },
        { kind: 'model', text: 'In 1990, the number of cars was significantly higher than that of trains.' },
        { kind: 'model', text: 'In 1990, the figures for cars and trains were similar.' },
        { kind: 'bad', text: 'The number of cars highest in 1990.', vi: 'Thiếu to be: The number of cars was highest in 1990.' },
        { kind: 'bad', text: 'The amount of cars was lower than the number of trains.', vi: 'cars đếm được nên dùng the number of; và nên viết than that of trains.' }
      ],
      practice: {
        type: 'write', rows: 6,
        task: 'Số người dùng các phương tiện đi làm ở thành phố B năm 2020 (nghìn người). Viết 5 câu, mỗi câu dùng một cấu trúc khác nhau: Similarly/Likewise, By contrast, while/whereas, so sánh nhất, so sánh hơn (có significantly hoặc slightly) hoặc so sánh bằng.',
        items: ['Xe máy: 800 (tăng so với năm trước)', 'Ô tô: 300 (tăng so với năm trước)', 'Xe buýt: 300 (giảm so với năm trước)', 'Xe đạp: 50 (giảm so với năm trước)'],
        check: 'only the comparison structures taught: Similarly/Likewise for the same trend and By contrast/In contrast for opposite trends between two sentences (followed by a comma), "clause, while/whereas clause" punctuation, be + highest/lowest, be + higher/lower than that of, significantly/slightly before higher/lower, the same as / the figures for X and Y were the same or similar, and the number of vs the amount of. Point out each error and give a corrected sentence.'
      }
    },
    {
      id: 'hw04', video: 4, unit: 'Task 1: Line graph', minutes: 32,
      title: 'Line graph (quá khứ)',
      goal: 'Viết trọn một bài line graph ở thì quá khứ: mở bài paraphrase, tổng quan 2 điểm nổi bật, dàn ý và 2 đoạn thân bài không lặp từ.',
      points: [
        "Với biểu đồ đường trong quá khứ, ghi ra đại lượng, đơn vị, tên từng đường và giai đoạn. Mở bài có thể dùng “The line graph compares…” vì bạn đang giới thiệu hình. Khi kể điều đã xảy ra, dùng quá khứ đơn.",
        "Nhìn toàn bộ đường trước khi chép số: đường nào tăng hoặc giảm, có đổi vị trí dẫn đầu không? Dùng phần tổng quan để nêu bức tranh đó. Thân bài có thể chia theo nhóm đường hoặc theo hai giai đoạn trước và sau một thay đổi lớn.",
        "Ví dụ: Năm 2010, điện gió đạt 10 GWh, điện than 40 GWh. Năm 2020, hai số này là 50 và 30 GWh. “Overall, wind power overtook coal as the larger source of electricity. Electricity generation from wind rose from 10 to 50 GWh.”",
        "“Overtook” cho thấy thứ hạng đã đảo ngược; câu sau đưa số để chứng minh. Nếu chỉ có hai năm, bạn biết đến năm cuối vị trí đã đổi, nhưng không biết chính xác năm nào hai đường cắt nhau.",
        "Thử ngay: Lượt khách đến hai bảo tàng năm 2005 và 2015, tính bằng nghìn lượt: A 80 → 60, B 40 → 90. Viết một câu tổng quan và hai câu chi tiết. Kiểm tra thì quá khứ, đơn vị và tên bảo tàng dẫn đầu ở mỗi mốc."
      ],
      examples: [
        { kind: 'model', text: 'The line graph compares the amount of electricity produced in France over a period of 32 years.', vi: 'Mở bài.' },
        { kind: 'model', text: 'Overall, electricity production from nuclear power was highest, while the amount of electricity produced from renewable energy was lowest during the period shown.', vi: 'Tổng quan.' },
        { kind: 'model', text: 'In 1980, about 120 terawatt hours of electricity was produced from thermal power. In the same year, nuclear and hydroelectric power stations produced around 75 terawatt hours of electricity each. Renewable energy provided a negligible amount. One year later, nuclear energy overtook thermal energy as the primary source of electricity.', vi: 'Thân bài 1.' },
        { kind: 'model', text: 'From 1980 to 2005, electricity production from nuclear power increased constantly and reached a peak of some 430 terawatt hours. By contrast, the figure for thermal energy declined to only 50 terawatt hours in 1985 and remained almost unchanged for the rest of the period. The production of electricity from hydroelectric power stayed relatively stable, between around 50 and 80 terawatt hours, over the whole 32-year period. The amount of electricity produced from renewable energy rose slightly during the last seven years.', vi: 'Thân bài 2.' },
        { kind: 'bad', text: 'Overall, nuclear power was highest.', vi: 'Bài nói về lượng điện, không phải về năng lượng: electricity production from nuclear power was highest.' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Viết trọn bài line graph (mở bài, tổng quan, 2 thân bài) cho đề: "The graph below shows the number of visitors (in millions) to three museums in a city between 2000 and 2020." Dùng thì quá khứ, không lặp chủ ngữ.',
        items: ['Bảo tàng Lịch sử: 2000: 4; tăng đều lên đỉnh 9 năm 2015; 2020: 8', 'Bảo tàng Nghệ thuật: 2000: 5 (cao nhất năm đầu); giảm còn 2 năm 2005; sau đó gần như không đổi', 'Bảo tàng Khoa học: 2000: 1; giữ khoảng 1–2 tới 2013; tăng nhẹ 7 năm cuối lên 3', 'Năm 2003: Bảo tàng Lịch sử vượt Bảo tàng Nghệ thuật'],
        check: 'only what this lesson teaches: an introduction that paraphrases the prompt (line graph, no "below", shows→compares/illustrates, between...and→from...to or over a period of 20 years); an overview starting with Overall that names the highest and lowest lines without figures and refers to visitors to the museums, not the museums themselves; body 1 = first year + the overtaking point (A overtook B as the most visited museum); body 2 = remaining trends with peaks; past tense; varied subjects to avoid repeating "the number of visitors" (the figure for, number-first sentences); phrases such as In the same year, One year later, for the rest of the period. Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw05', video: 5, unit: 'Task 1: Line graph', minutes: 26,
      title: 'Line graph (quá khứ và tương lai)',
      goal: 'Viết bài line graph có cả năm quá khứ và tương lai: tổng quan ở hiện tại đơn, thân bài 1 ở quá khứ, thân bài 2 dùng công thức dự đoán.',
      points: [
        "Tìm ranh giới giữa số đã ghi nhận và số dự báo, thường nằm ở chỗ đường liền chuyển thành đường đứt hoặc có nhãn “projected”. Đừng mặc định mọi mốc trên biểu đồ đều là kết quả thực tế.",
        "Mở bài nêu đại lượng và khoảng thời gian. Tổng quan chọn xu hướng lớn, nói rõ phần nào chỉ là dự kiến. Thân bài có thể chia thành số đã có và số dự báo để tránh lẫn thì.",
        "Ví dụ: Số người đi tàu mỗi ngày là 2 triệu năm 2010, 3 triệu năm 2020 và dự báo 5 triệu năm 2030. “The number of daily rail passengers rose from 2 million in 2010 to 3 million in 2020. It is projected to reach 5 million by 2030.”",
        "“It” chỉ “the number”, nên viết “is projected to reach”. Nếu chủ ngữ là “passenger numbers”, hãy dùng “are expected to reach”. Khi đứng sau một số cụ thể, “million” không thêm s.",
        "Thử ngay: Lượt khách tàu điện mỗi ngày: 600.000 năm 2015, 750.000 năm 2025, dự báo 1 triệu năm 2035. Viết hai câu tách phần đã ghi nhận và phần dự báo. Kiểm tra xem câu cuối có khiến người đọc tưởng con số đó đã xảy ra không."
      ],
      examples: [
        { kind: 'model', text: 'The line graph compares figures for daily travel by people in the UK using three different forms of transport over a period of 60 years.', vi: 'Mở bài.' },
        { kind: 'model', text: 'Overall, the car is by far the most popular means of transport for UK commuters during the period shown. Also, the numbers of people who use the car and train increase gradually, while the number of bus users falls steadily.', vi: 'Tổng quan (hiện tại đơn vì nói cả giai đoạn).' },
        { kind: 'model', text: 'In 1970, around 5 million UK commuters travelled by car on a daily basis, while the bus and train were used by about 4 million and 2 million people respectively. In the year 2000, the number of people driving to work rose to 7 million and the number of commuting rail passengers climbed to 3 million. However, there was a small drop in the number of bus users.', vi: 'Thân bài 1 (quá khứ).' },
        { kind: 'model', text: 'By 2030, the number of people who commute by car is expected to increase to almost 9 million, and the number of train users is also predicted to rise to nearly 5 million. By contrast, buses are likely to become a less popular choice, with only 3 million daily users.', vi: 'Thân bài 2 (tương lai, công thức dự đoán).' },
        { kind: 'bad', text: 'In 1970, around 5 millions UK commuters travelled by car.', vi: 'Có số cụ thể thì million không thêm s: 5 million.' },
        { kind: 'bad', text: 'By 2030, the number of car users are expected to increase to 9 million.', vi: 'The number of... là chủ ngữ số ít: is expected.' },
        { kind: 'note', text: 'By contrast (ngược lại), không viết By contract (contract là hợp đồng).' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Viết trọn bài (mở bài, tổng quan, 2 thân bài) cho đề: "The graph below shows the number of tourists (in millions) visiting a country by plane, ship and train between 1990 and 2030." Tổng quan dùng hiện tại đơn, Body 1 viết giai đoạn quá khứ, Body 2 viết năm 2030 bằng công thức dự đoán.',
        items: ['Máy bay: 1990: 5; 2010: 8; 2030 (dự đoán): 12, cao nhất cả giai đoạn', 'Tàu hoả: 1990: 1; 2010: 2; 2030 (dự đoán): 4', 'Tàu biển: 1990: 3; 2010: 2,5; 2030 (dự đoán): 1,5'],
        check: 'only what this lesson teaches: an introduction that paraphrases the prompt (line graph, compares, figures for, three different forms of transport, over a period of 40 years); an overview in the present simple that names the most popular form of transport (by far the most popular) and the general trends without figures; body 1 in the past tense starting with the first year; body 2 for 2030 using prediction structures (is expected / predicted / projected / likely to + verb, is likely to become a less popular choice); avoiding repetition of "the number of" (number-first subjects, passive "were used by ... respectively", train users, there was a small drop in); "million" without s after a number; "the number of" with a singular verb. Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw06', video: 6, unit: 'Task 1: Pie chart', minutes: 28,
      title: 'Pie chart (không có thời gian)',
      goal: 'Viết bài pie chart không có năm: dùng cấu trúc so sánh thay cho từ xu hướng, diễn đạt phần trăm theo nhiều cách, chia thân bài theo phần nổi bật.',
      points: [
        "Biểu đồ tròn cho biết mỗi phần chiếm bao nhiêu trong một tổng. Trước hết, hỏi “100% ở đây là gì?”. Nếu hai hình cùng mô tả một thời điểm, bạn chỉ so sánh tỷ trọng giữa các nhóm, không viết “tăng” hay “giảm”.",
        "Với từng hình, chọn phần lớn nhất và nhỏ nhất. Xem hai hình giống nhau ở đâu, khác nhau ở đâu. Đưa khác biệt lớn vào tổng quan; thân bài có thể nhóm các phần chênh lệch rõ trước, những phần gần nhau sau.",
        "Ví dụ: Ở A, các hộ gia đình dùng 60% lượng nước; ở B là 25%. “Households account for 60% of water use in A, compared with a quarter in B.” Cũng có thể viết “In A, 60% of the water is used by households.”",
        "“A quarter” là 25%, “half” là 50%, “a majority” là trên một nửa. Tỷ trọng cao hơn chưa chắc đồng nghĩa với dùng nhiều lít nước hơn, vì tổng lượng nước của hai nơi có thể khác nhau.",
        "Thử ngay: Hai biểu đồ tròn không ghi năm. Cơ cấu rác theo cách xử lý ở A: tái chế 55%, chôn lấp 30%, đốt 15%; ở B: 25%, 60%, 15%. Viết hai câu: so sánh cách xử lý phổ biến nhất ở mỗi nơi và nêu điểm giống nhau. Bạn đã so đúng tỷ lệ của từng thành phố chưa?"
      ],
      examples: [
        { kind: 'model', text: 'The three pie charts show the amount of water used for three different sectors (the residential sector, industry and agriculture) in San Diego County, California, and the world as a whole.', vi: 'Mở bài.' },
        { kind: 'model', text: 'Overall, in San Diego and California, water use for households accounts for the highest proportion. By contrast, agriculture consumes the majority of water used in the world.', vi: 'Tổng quan.' },
        { kind: 'model', text: 'In San Diego and California, water usage for households takes up around 60% and 39% respectively. The amount of water used for this sector worldwide is only 8%. The opposite trend can be seen when we look at water consumption in agriculture. This sector consumes around 69% of global water use, whereas the figures for San Diego and California are significantly lower, at only 17% and 28%.', vi: 'Thân bài 1: hai lĩnh vực nổi nhất.' },
        { kind: 'model', text: 'Turning to the remaining sector, we can see that water usage for the industrial sector in San Diego and the world is the same (23%), while the figure for California is slightly higher, at 33%.', vi: 'Thân bài 2: lĩnh vực còn lại.' },
        { kind: 'model', text: 'In San Diego, around 60% of water is used for the residential sector. / In San Diego, the residential sector consumes about 60% of the total amount of water used.', vi: 'Cùng một ý: bị động và chủ động.' },
        { kind: 'bad', text: 'In San Diego, around 60% of water are used for the residential sector.', vi: 'water không đếm được nên dùng is.' },
        { kind: 'bad', text: 'This sector consumes around 69% global water use.', vi: 'Thiếu of: around 69% of global water use.' },
        { kind: 'bad', text: 'The figure for San Diego and California are significantly lower.', vi: 'Hai nơi thì viết the figures for.' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Viết trọn bài (mở bài, tổng quan, 2 thân bài) cho đề: "The pie charts below compare the ways household waste is treated in City A, City B and the country as a whole." Không dùng từ tăng, giảm. Body 1 viết 2 cách xử lý nổi nhất, Body 2 viết cách còn lại.',
        items: ['Thành phố A: tái chế (recycled) 60%, đốt (burned) 25%, chôn lấp (landfill) 15%', 'Thành phố B: tái chế 45%, đốt 35%, chôn lấp 20%', 'Cả nước: tái chế 10%, đốt 25%, chôn lấp 65%'],
        check: 'only what this lesson teaches: no trend verbs because there is no time period; an introduction that paraphrases the prompt (the three pie charts, show, three different methods named in brackets, the country as a whole); an overview starting with Overall that names the largest part of each chart without figures, joined with By contrast; body 1 about the most noticeable methods (recycling and landfill) using a link such as "The opposite trend can be seen when we look at..."; body 2 about the remaining method starting with "Turning to the remaining..."; varied ways to give percentages (account for / take up / make up, passive "60% of waste is recycled", the majority of, active "City A recycles 60% of its waste"), respectively at the end, "the figures for" with two places vs "the figure for" with one, singular verbs with uncountable nouns, significantly/slightly higher. Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw07', video: 7, unit: 'Task 1: Pie chart', minutes: 26,
      title: 'Pie chart (có thời gian)',
      goal: 'Viết bài pie chart qua nhiều năm: từ vựng chi tiêu, 3 cách nói một tỷ lệ, tổng quan lớn nhất/nhỏ nhất, gấp đôi, gấp ba, gấp bốn.',
      points: [
        "Khi mỗi hình tròn đại diện cho một năm, hãy đọc theo hai hướng: khoản nào chiếm nhiều nhất trong từng năm và tỷ trọng của cùng một khoản đổi ra sao qua các năm.",
        "Với ngân sách, có thể chọn chủ ngữ là người chi, khoản chi hoặc phần ngân sách: “The school spent… on books”, “Spending on books accounted for…” hoặc “… of the budget was spent on books”. Chọn cấu trúc giúp người đọc nhận ra ngay bạn đang so sánh gì.",
        "Ví dụ: Tỷ trọng dành cho sách tăng từ 10% năm 2010 lên 20% năm 2020. “The share of the school budget spent on books doubled from 10% to 20%.” Cùng số liệu đó, có thể viết “It rose by 10 percentage points.”",
        "Phân biệt “gấp đôi” với “tăng 10 điểm phần trăm”. Đây là hai cách nói về cùng một thay đổi. Không kết luận số tiền mua sách đã gấp đôi nếu không biết ngân sách từng năm. Gấp ba dùng “tripled”, gấp bốn dùng “increased fourfold”.",
        "Thử ngay: Tỷ trọng ngân sách gia đình năm 2000 và 2020: nhà ở 40% → 45%, đi lại 5% → 15%, các khoản khác 55% → 40%. Viết hai câu: khoản nào đứng đầu mỗi năm và tỷ trọng đi lại tăng gấp mấy lần. Kiểm tra bạn đang tả tỷ trọng, không phải số tiền."
      ],
      examples: [
        { kind: 'model', text: 'The pie charts compare the changes in annual expenditure by a school in the UK in three different years.', vi: 'Mở bài.' },
        { kind: 'model', text: 'Overall, teachers\' salaries made up the largest proportion of the school\'s spending in all three years (1981, 1991 and 2001). By contrast, insurance accounted for the smallest percentage.', vi: 'Tổng quan.' },
        { kind: 'model', text: 'In 1981, around 40% of the school\'s budget was spent on teachers\' salaries. This figure rose to 50% in 1991, but fell again to 45% in 2001. Expenditure on other workers\' salaries decreased gradually over the 20-year period, from 28% in 1981 to only 15% in 2001.', vi: 'Thân bài 1: hai khoản lương.' },
        { kind: 'model', text: 'In 1981, the proportion of the school\'s budget spent on insurance was only 2%. However, this figure increased fourfold to 8% in 2001. The percentage of spending on resources and furniture/equipment fluctuated. The figure for resources was highest in 1991, at 20%, and the figure for furniture/equipment reached a peak of 23% in 2001.', vi: 'Thân bài 2: các khoản còn lại.' },
        { kind: 'bad', text: 'The school\'s spending for insurance was only 2%.', vi: 'spending đi với on: spending on insurance.' },
        { kind: 'bad', text: 'Around 40% of the budget was spent on teacher\'s salaries.', vi: 'Lương của nhiều giáo viên: teachers\' salaries (dấu nháy sau s).' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Viết trọn bài (mở bài, tổng quan, 2 thân bài) cho đề: "The pie charts below show how an average family in a country spent its household budget in 1990, 2005 and 2020." Viết thì quá khứ, Body 1 viết 2 khoản lớn nhất, Body 2 viết các khoản còn lại.',
        items: ['Nhà ở (housing): 1990: 35%; 2005: 42%; 2020: 40%, lớn nhất cả 3 năm', 'Đồ ăn (food): 30%; 25%; 20%', 'Đi lại (transport): 17%; 12%; 16%', 'Giáo dục (education): 15%; 16%; 15%', 'Giải trí (entertainment): 3%; 5%; 9%, nhỏ nhất cả 3 năm'],
        check: 'only what this lesson teaches: past simple; an introduction that paraphrases the prompt (compare without s, expenditure, in three different years); an overview naming the largest and smallest categories in all three years without figures (made up / accounted for the largest proportion, the smallest percentage, By contrast); body 1 for the two largest categories and body 2 for the rest; spending/expenditure followed by "on", not "for"; varied sentence patterns (X accounted for..., 40% of the budget was spent on..., the family spent ...% of its budget on...); "This figure..."; double/triple/increase fourfold + to + figure; "fluctuated" with only the highest or lowest point; was highest at / reached a peak of. Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw08', video: 8, unit: 'Task 1: Table', minutes: 24,
      title: 'Table (không có thời gian)',
      goal: 'Viết bài table chỉ có một năm: đọc bảng theo hàng và cột để tìm điểm nổi bật, chọn lọc số liệu, dùng spend the most/the least on.',
      points: [
        "Với bảng chỉ có một năm, đọc từng hàng để tìm khoản lớn nhất của mỗi nơi. Sau đó đọc xuống một cột để biết nơi nào chiếm tỷ lệ cao nhất cho cùng một khoản. Không có mốc thứ hai để nói tăng hay giảm.",
        "Mở bài nêu bảng so sánh gì, ở đâu, năm nào và theo đơn vị nào. Tổng quan có thể nêu điểm chung của các hàng. Trong thân bài, nhóm theo khoản mục để so sánh các nơi mà không phải liệt kê từng ô.",
        "Ví dụ: Năm 2021, tiền thuê nhà chiếm 28,9% thu nhập của các hộ ở A và 18% ở B. “Households in A spent nearly 29% of their income on rent, compared with 18% in B.” “Nearly” cho biết số thật thấp hơn 29% một chút.",
        "Khi chỉ có tỷ lệ, hãy viết “spent the largest share of their income on…” thay vì khẳng định nơi đó chi nhiều tiền nhất. Hai tỷ lệ giống nhau có thể gộp bằng “both” hoặc “each”.",
        "Thử ngay: Năm 2022, tỷ lệ thu nhập dành cho nhà ở và đi lại lần lượt là A: 35% và 12%; B: 25% và 12%; C: 20% và 8%. Viết một câu nêu điểm chung của cả ba nơi và một câu so sánh chi phí đi lại. Đã gộp được hai nơi cùng tỷ lệ chưa?"
      ],
      examples: [
        { kind: 'model', text: 'The table compares consumer expenditure on three different categories in Ireland, Italy, Spain, Sweden and Turkey in 2002.', vi: 'Mở bài.' },
        { kind: 'model', text: 'Overall, all countries spent the most on food, drinks and tobacco, while expenditure on leisure and education was the lowest. The expenditure of Turkey was generally higher than that of the other countries.', vi: 'Tổng quan.' },
        { kind: 'model', text: 'Turkey spent the most money on food/drinks/tobacco, at around 32%, while the figure for Ireland was slightly lower, at nearly 29%. Sweden spent the least money on these items, at only 15.8% of the total expenditure. The proportion of spending on leisure/education was highest in Turkey, at 4.35%, whereas the figure for Spain was lowest, at only 1.98%.', vi: 'Thân bài 1: khoản lớn nhất và nhỏ nhất.' },
        { kind: 'model', text: 'In terms of clothing and footwear, Italy spent more than the other countries, at about 9%, while the lowest proportion was seen in Sweden, at 5.4%. The other countries spent around 6.5% each on average.', vi: 'Thân bài 2: khoản còn lại.' },
        { kind: 'bad', text: 'The table gives compares information on consumer spending.', vi: 'Thay cả cụm gives information on bằng compares: The table compares consumer expenditure on...' },
        { kind: 'bad', text: 'The expenditure of Turkey was higher than the other countries.', vi: 'So sánh chi tiêu với chi tiêu: higher than that of the other countries.' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Viết trọn bài (mở bài, tổng quan, 2 thân bài) cho đề: "The table below gives information on the percentage of household income spent on rent, transport and entertainment in five Asian cities in 2020." Chỉ chọn khoảng 8 số liệu nổi bật, không dùng từ tăng, giảm.',
        items: ['Hà Nội: tiền nhà (rent) 25.4%, đi lại (transport) 8.2%, giải trí (entertainment) 3.1%', 'Bangkok: 22.8%, 8.4%, 4.6%', 'Seoul: 30.1%, 6.0%, 5.2%', 'Tokyo: 33.6%, 8.1%, 6.7%', 'Jakarta: 20.3%, 12.4%, 2.5%'],
        check: 'only what this lesson teaches: no trend verbs (one year only); an introduction that paraphrases the prompt (compares replacing "gives information on", expenditure, categories, the city names); an overview from reading rows and columns (rent highest and entertainment lowest in every city; Tokyo generally spent more, using "than that of"); body 1 for the largest and smallest categories, body 2 for the remaining one opened with "In terms of" or "Turning to"; spend the most / the least on, A spent more than B, was slightly lower / was highest / was lowest, the lowest proportion was seen in; selecting only the most noticeable figures (about 8) and grouping similar ones (around 8% each on average); rounding (nearly, around). Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw09', video: 9, unit: 'Task 1: Table', minutes: 23,
      title: 'Table (có thời gian)',
      goal: 'Viết bài table qua nhiều năm: tổng quan có số lớn nhất và xu hướng chung, chia thân bài theo nhóm nước cùng xu hướng, giảm bớt số liệu bằng by.',
      points: [
        "Với bảng có nhiều năm, đọc ngang từng hàng để tìm xu hướng của một đối tượng, rồi đọc dọc từng năm để tìm đối tượng dẫn đầu. Xem chú thích trước: ô không có dữ liệu không đồng nghĩa với số 0.",
        "Tổng quan nêu xu hướng chung và ngoại lệ đáng chú ý. Thân bài có thể dành một đoạn cho nhóm cùng tăng, đoạn sau cho nhóm giảm hoặc đổi hướng. Chọn mốc giữa nếu nó giúp chỉ ra một bước ngoặt.",
        "Ví dụ: Lượng rác của A tăng từ 4 lên 7 triệu tấn trong giai đoạn 2000–2020. B giảm từ 5 xuống 3 triệu tấn. “Between 2000 and 2020, waste output rose by 3 million tonnes in A but fell by 2 million tonnes in B.”",
        "Sau “by” là mức chênh lệch, không phải số cuối. Nếu thiếu mốc đầu, chỉ so sánh những năm có đủ số và nêu rõ giai đoạn ngắn hơn. Đừng điền số cho năm bị thiếu.",
        "Thử ngay: Lượt khách tàu điện, đơn vị triệu lượt, năm 2000 / 2010 / 2020: A 10 / 14 / 18; B 8 / 7 / 5; C không có số / 3 / 6. Viết hai câu: so mức thay đổi của A và B bằng “by”, rồi nêu thay đổi của C. Kiểm tra mốc bắt đầu của C."
      ],
      examples: [
        { kind: 'model', text: 'The table compares waste production (in millions of tonnes) in six nations in three different years (1980, 1990 and 2000).', vi: 'Mở bài.' },
        { kind: 'model', text: 'Overall, the US produced the largest amount of waste in all three years. It is also noticeable that Korea was the only country that cut its waste output.', vi: 'Tổng quan.' },
        { kind: 'model', text: 'Between 1980 and 2000, waste production in the US rose from 131 to 192 million tonnes. Similarly, Japan saw a considerable increase in its waste output, from 28 to 53 million tonnes. During the same period, the amounts of waste produced in Poland and Portugal climbed by 2.6 and 3 million tonnes respectively.', vi: 'Thân bài 1: các nước cùng tăng.' },
        { kind: 'model', text: 'The trends for Ireland and Korea were noticeably different. In Ireland, waste production rose more than eightfold, from only 0.6 million tonnes in 1980 to 5 million tonnes in 2000. By contrast, there was a significant decline in Korea\'s waste output, from 31 million tonnes in 1990 to only 19 million tonnes in 2000.', vi: 'Thân bài 2: hai nước khác hẳn.' },
        { kind: 'bad', text: 'In 1990, Ireland produced 0 tonnes of waste.', vi: 'Dấu * là không có số liệu, không phải 0: bỏ năm đó, chỉ viết các năm có số.' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Viết trọn bài (mở bài, tổng quan, 2 thân bài) cho đề: "The table below shows the number of passengers (in millions) using the metro systems of six cities in 2000, 2010 and 2020." Body 1 các thành phố cùng xu hướng, Body 2 các thành phố khác hẳn; dùng by để bớt số liệu.',
        items: ['Tokyo: 2,900 / 3,200 / 3,500 (lớn nhất cả 3 năm)', 'Seoul: 1,500 / 1,900 / 2,200', 'Paris: 1,100 / 1,300 / 1,450', 'London: 900 / * / 1,300 (* = không có số liệu)', 'Bangkok: 40 / 180 / 330', 'Buenos Aires: 280 / 240 / 190 (thành phố duy nhất giảm)'],
        check: 'only what this lesson teaches: past simple; an introduction that paraphrases the prompt (compares, the unit kept in brackets, in three different years); an overview with the largest figure in all three years and the general trend, noting the only city that declined, linked with "It is also noticeable that"; body 1 for cities with the same trend and body 2 for the noticeably different ones, linked with "The trends for ... were noticeably different"; only first and last years; differences with "by" plus respectively to reduce the number of figures; varied structures (rose from...to, saw a considerable increase in, there was a significant decline in, rose more than eightfold, During the same period); not treating "*" as zero. Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw10', video: 10, unit: 'Task 1: Bar chart', minutes: 23,
      title: 'Bar chart (không có thời gian)',
      goal: 'Viết bài bar chart một năm: tổng quan bằng cách so sánh khoản mục và so màu cột, chia thân bài theo các cột có cùng kiểu, dùng gấp đôi that of.',
      points: [
        "Với biểu đồ cột chỉ có một năm, đọc tên nhóm trên trục ngang, đơn vị trên trục dọc và chú giải màu. So chiều cao các cột cùng màu để tìm mức cao nhất của từng nơi. Sau đó so hai cột đứng cạnh nhau để biết nơi nào cao hơn ở mỗi khoản.",
        "Tổng quan nêu điểm chung hoặc khác biệt lớn nhất. Trong thân bài, nhóm các khoản mà A chi nhiều hơn B rồi chuyển sang các khoản ngược lại. A dẫn đầu ở nhiều khoản hơn chưa đủ để khẳng định tổng chi của A lớn hơn.",
        "Ví dụ: Năm 2020, A chi 8 triệu đô la cho công viên, B chi 4 triệu. “In 2020, spending on parks in A was double that in B, at $8 million and $4 million respectively.”",
        "“That” thay cho “spending on parks”. “Respectively” nghĩa là lần lượt, nên thứ tự số liệu phải khớp với thứ tự hai nơi. Nếu số thứ nhất chỉ xấp xỉ gấp đôi, dùng “almost double” hoặc “just over double” tùy hướng chênh lệch.",
        "Thử ngay: Chi ngân sách năm 2021, đơn vị triệu đô la, theo thứ tự thành phố A / B: đường sá 18 / 9, trường học 12 / 10, thư viện 3 / 6. Viết hai câu, gộp hai khoản A chi nhiều hơn và so sánh khoản còn lại bằng “double”. Kiểm tra tên nơi đứng trước “double”."
      ],
      examples: [
        { kind: 'model', text: 'The bar chart compares the spending of France and the UK on five categories (cars, computers, books, perfumes and cameras) in 2010.', vi: 'Mở bài.' },
        { kind: 'model', text: 'Overall, France and the UK spent the most on cars in 2010. It is also noticeable that the British spent more money on consumer goods than the French.', vi: 'Tổng quan.' },
        { kind: 'model', text: 'People in the UK spent about £450,000 on cars, while expenditure on this category in France was slightly lower, around £400,000. The amounts of money that the British and the French spent on books were some £400,000 and £300,000 respectively. Expenditure on cameras in the UK, around £350,000, was over double that of France.', vi: 'Thân bài 1: các khoản Anh cao hơn.' },
        { kind: 'model', text: 'France spent more money on the remaining goods than the UK. Above £380,000 was spent by the French on computers, while spending on this category by the British was lower, approximately £350,000. Expenditure on perfumes in France was higher than that of the UK, around £200,000 and £150,000 respectively.', vi: 'Thân bài 2: các khoản Pháp cao hơn.' },
        { kind: 'bad', text: 'France and UK spent the most on cars.', vi: 'Thiếu the: the UK.' },
        { kind: 'bad', text: 'Expenditure on cameras in the UK was over double France.', vi: 'So chi tiêu với chi tiêu: over double that of France.' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Viết trọn bài (mở bài, tổng quan, 2 thân bài) cho đề: "The bar chart below compares the amount of money (in millions of dollars) that two cities, Linton and Marsfield, spent on five public services in 2020." Body 1 viết các khoản Linton chi nhiều hơn, Body 2 viết các khoản còn lại.',
        items: ['Giáo dục (education): Linton 450, Marsfield 400', 'Y tế (healthcare): Linton 380, Marsfield 300', 'Giao thông công cộng (public transport): Linton 300, Marsfield 140', 'Công viên (parks): Linton 90, Marsfield 150', 'Cảnh sát (police): Linton 200, Marsfield 240'],
        check: 'only what this lesson teaches: no trend verbs (one year only); an introduction that paraphrases the prompt (the bar chart, compares, naming the two cities, five categories listed in brackets); an overview that compares the categories (both cities spent the most on education) and compares the bars within each category (Linton spent more overall), linked with "It is also noticeable that"; body 1 for the categories with the same pattern and body 2 for the opposite pattern, opened with a topic sentence such as "Marsfield spent more money on the remaining services than Linton"; spend + money + on, expenditure/spending on, this category, the amounts of money ... respectively, was over double that of, was higher than that of, a passive sentence (... was spent by ... on ...), approximation words (about, around, some, approximately, above). Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw11', video: 11, unit: 'Task 1: Bar chart', minutes: 24,
      title: 'Bar chart (có thời gian)',
      goal: 'Viết bài bar chart qua nhiều năm: tổng quan có cột dẫn đầu và xu hướng nổi bật nhất, nhóm cột lớn và cột nhỏ, dùng các cụm doanh số, vượt qua, dẫn đầu.',
      points: [
        "Với biểu đồ cột qua nhiều năm, tìm cột cao nhất ở mốc đầu và mốc cuối. Sau đó theo dõi từng nhóm để thấy nhóm nào tăng nhiều nhất, nhóm nào giảm hoặc gần như không đổi.",
        "Nếu vị trí dẫn đầu thay đổi, đưa việc đổi ngôi vào tổng quan. Dành một đoạn thân bài cho hai nhóm cạnh tranh vị trí này, rồi so sánh các nhóm còn lại. Nhìn kỹ trục: “units sold” là số sản phẩm bán ra, không phải số tiền thu được.",
        "Ví dụ: Năm 2015, A bán 8 triệu điện thoại, B bán 5 triệu. Năm 2020, A bán 6 triệu, B bán 9 triệu. “By 2020, B had overtaken A, selling 9 million phones compared with A’s 6 million.”",
        "“By 2020” cho biết đến mốc đó B đã vượt A, không khẳng định thời điểm chính xác. Nếu so mức thay đổi, lấy số cuối trừ số đầu: doanh số tính theo số máy của B tăng 4 triệu chiếc, không phải 9 triệu.",
        "Thử ngay: Lượt khách ba công viên năm 2010 / 2015 / 2020, đơn vị triệu lượt: X 7 / 6 / 5, Y 4 / 5 / 8, Z 2 / 2 / 2. Viết một câu tổng quan và hai câu chi tiết. Kiểm tra bạn đã chỉ ra việc đổi ngôi, có số chứng minh và không bỏ quên Z."
      ],
      examples: [
        { kind: 'model', text: 'The bar chart compares the number of mobile phones sold worldwide by the five most popular brands in the years 2009, 2011 and 2013.', vi: 'Mở bài.' },
        { kind: 'model', text: 'Overall, Nokia sold the most mobile phones between 2009 and 2011, but Samsung became the best-selling brand in 2013. Samsung and Apple saw the biggest rises in sales over the period shown.', vi: 'Tổng quan.' },
        { kind: 'model', text: 'In 2009, Nokia sold close to 450 million mobile phones, which was almost double the number of handsets sold by Samsung. Over the following four years, however, Nokia\'s sales figures fell by approximately 200 million units, whereas Samsung saw a rise in its sales by a similar amount. In 2013, Samsung became the market leader with the figure reaching 450 million units.', vi: 'Thân bài 1: hai thương hiệu lớn.' },
        { kind: 'model', text: 'Turning to the other three mobile phone brands, we can see that in 2009 LG, ZTE and Apple sold around 125 million, 50 million and 25 million mobile handsets respectively, but Apple overtook the other two vendors in 2011. In 2013, Apple\'s sales figures rose to 150 million units, while LG saw a decline in its sales and the figures for ZTE grew only slightly.', vi: 'Thân bài 2: ba thương hiệu nhỏ.' },
        { kind: 'bad', text: 'Samsung became the market leader with the figure reached 450 million units.', vi: 'with the figure + V-ing: with the figure reaching 450 million units.' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Viết trọn bài (mở bài, tổng quan, 2 thân bài) cho đề: "The bar chart below shows the number of visitors (in millions) to five theme parks in Asia in 2010, 2015 and 2020." Body 1 viết 2 công viên lớn, Body 2 viết 3 công viên nhỏ, đoạn nào cũng bắt đầu bằng năm đầu.',
        items: ['SunWorld: 2010: 18; 2015: 15; 2020: 9', 'Dream Park: 2010: 9; 2015: 14; 2020: 18', 'Ocean Land: 2010: 6; 2015: 5; 2020: 4', 'Jungle World: 2010: 3; 2015: 3.5; 2020: 4', 'Star City: 2010: 2; 2015: 6; 2020: 8 (vượt 2 công viên nhỏ kia năm 2015)'],
        check: 'only what this lesson teaches: past simple; an introduction that paraphrases the prompt (the bar chart, compares, the number of visitors to..., over a period of ten years or in the years 2010, 2015 and 2020); an overview naming the leader and the change of leader (became the most visited park) plus the most noticeable trend (saw the biggest rises) without figures; body 1 for the two large parks and body 2 for the three small ones, each starting with the first year; structures such as "which was double/half the number of...", "Over the following ten years", "fell by approximately...", "saw a rise in ... by a similar amount", "with the figure reaching...", "Turning to the other three parks, we can see that...", overtook/surpassed, saw a decline in, grew only slightly; million without s after a number. Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw12', video: 12, unit: 'Task 1: Mixed charts', minutes: 26,
      title: 'Mixed charts (biểu đồ tròn và bảng)',
      goal: 'Viết bài kết hợp 2 biểu đồ: mỗi biểu đồ một đoạn thân bài, đúng thì cho từng biểu đồ, nói nguyên nhân bằng nhiều cấu trúc.',
      points: [
        "Khi đề có biểu đồ tròn và bảng, hãy hỏi từng hình đang chia cái gì cho cái gì. Một hình có thể cho biết tỷ trọng của từng nguyên nhân trong tổng số vụ, còn bảng cho biết tỷ lệ khu vực chịu ảnh hưởng. Hai loại phần trăm này không cộng được với nhau.",
        "Mở bài có thể nối hai vế bằng “while”. Tổng quan nêu một điểm nổi bật của mỗi hình. Dành một đoạn thân bài cho từng hình; nếu bảng có cột tổng, so cột đó trước rồi mới chọn chi tiết. Chọn thì dựa vào mốc thời gian riêng của từng hình.",
        "Ví dụ: Biểu đồ không ghi năm: phá rừng gây ra 40% số vụ sạt lở. Bảng năm 2015: vùng A có 12% diện tích bị sạt lở, vùng B có 5%. “Deforestation accounts for 40% of landslides. In 2015, landslides affected 12% of the land in A, compared with 5% in B.”",
        "“The main cause of…” là nguyên nhân chính của một hiện tượng; “because of” đi với cụm danh từ. Chỉ nêu nguyên nhân khi đề đã cho. Đừng gán tỷ lệ của toàn bộ biểu đồ cho riêng một vùng.",
        "Thử ngay: Biểu đồ không ghi năm: nguyên nhân các chuyến bay bị hủy ở một hãng gồm thời tiết 60%, kỹ thuật 25%, lý do khác 15%. Bảng năm 2024: tỷ lệ chuyến bị hủy tại sân bay A là 8%, B là 3%. Viết hai câu, mỗi hình một ý. Kiểm tra 60% là tỷ lệ trong nhóm chuyến nào."
      ],
      examples: [
        { kind: 'model', text: 'The pie chart indicates the major causes of farmland degradation, while the table illustrates how these factors affected North America, Europe and Oceania during the 1990s.', vi: 'Mở bài.' },
        { kind: 'model', text: 'Overall, the primary cause of land degradation is over-grazing. It is also noticeable that Europe had a higher proportion of unproductive land than the other two regions in the 1990s.', vi: 'Tổng quan.' },
        { kind: 'model', text: 'Around 35% of land is degraded because of over-grazing. Deforestation causes about 30% of unproductive land, while the proportion of degraded land due to over-cultivation is slightly lower, at around 28%. Other causes account for only 7%.', vi: 'Thân bài 1: biểu đồ tròn (hiện tại đơn).' },
        { kind: 'model', text: 'During the 1990s, about 23% of Europe\'s land became unproductive and the main reason for this was deforestation. Degraded land in North America accounted for a very small proportion, only 5%, and over-cultivation was the main cause. The figure for Oceania was higher, some 13%, and the majority of land in this region was degraded due to over-grazing.', vi: 'Thân bài 2: bảng (quá khứ đơn).' },
        { kind: 'bad', text: 'Agricultural land is degraded because deforestation.', vi: 'because + mệnh đề; trước danh từ dùng because of / due to.' },
        { kind: 'bad', text: 'Around 35% land is degraded because of over-grazing.', vi: 'Thiếu of: 35% of land.' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Viết trọn bài cho đề: "The pie chart below shows the main causes of forest fires worldwide. The table shows how these causes affected three regions of the world in the 2010s." Body 1 viết biểu đồ tròn (hiện tại đơn), Body 2 viết bảng (quá khứ đơn, nói cột tổng trước).',
        items: ['Biểu đồ tròn: đốt nương rẫy (burning farmland) 40%, lửa trại và thuốc lá của du khách (careless campers) 25%, sét (lightning) 20%, nguyên nhân khác 15%', 'Bảng, % diện tích rừng bị cháy: Đông Nam Á: burning farmland 6.1, campers 0.8, lightning 0.3, tổng 7.2', 'Bắc Mỹ: 0.4, 1.2, 2.6, tổng 4.2', 'Châu Âu: 0.2, 1.0, 0.3, tổng 1.5'],
        check: 'only what this lesson teaches: present simple for the pie chart (no time) and past simple for the table (the 2010s); an introduction of two clauses joined by while (the pie chart indicates..., while the table illustrates...) with causes/factors as synonyms and the regions named; an overview with one main point from each chart (the primary cause of forest fires is..., Southeast Asia had a higher proportion of burned forest than the other two regions), using the total column; body 1 for the pie chart and body 2 for the table (totals first, then the main cause in each region); cause structures: the main reason for, the cause of, is caused by, because of / due to + noun (never because + noun), cause / lead to / result in, account for a very small proportion, the majority of. Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw13', video: 13, unit: 'Task 1: Mixed charts', minutes: 22,
      title: 'Mixed charts (biểu đồ đường và bảng)',
      goal: 'Viết bài kết hợp biểu đồ đường và bảng nhiều cột khác chủ đề: chọn đúng ý cho tổng quan, dùng phân số, "gấp ... lần" và câu giải thích nối 2 dữ liệu.',
      points: [
        "Với biểu đồ đường và bảng, xác định điểm chung trước. Chẳng hạn, cả hai hình đều nói về nước, nhưng đường biểu diễn tổng lượng nước qua các năm, còn bảng so sánh lượng dùng trên mỗi người tại một thời điểm.",
        "Ở phần tổng quan, chọn một xu hướng nổi bật từ biểu đồ và một so sánh sát chủ đề từ bảng. Thân bài đầu mô tả các đường; thân bài sau so từng cột có cùng đơn vị. Không đem số dân so trực tiếp với số mét khối.",
        "Ví dụ: Nước dùng cho nông nghiệp tăng từ 6 lên 9 km³ trong giai đoạn 2000–2020. Năm 2020, A dùng 300 m³/người, B dùng 100 m³/người. “Agricultural water use rose by 3 km³ over the period. In 2020, water use per person in A was three times that in B.”",
        "Cùng một tỷ lệ, có thể đảo chiều: “The figure for B was one third of that for A.” Nếu bảng còn cho biết dân số, bạn có thể so sánh thêm nhưng không tự kết luận dân số là nguyên nhân của khác biệt.",
        "Thử ngay: Điện dùng trong công nghiệp cả nước tăng từ 40 lên 65 TWh từ 2000 đến 2020. Năm 2020, mức tiêu thụ điện bình quân ở A là 4.000 kWh/người, B là 2.000 kWh/người. Viết một câu về mức tăng và một câu so sánh theo bội số. Kiểm tra đơn vị của từng câu."
      ],
      examples: [
        { kind: 'model', text: 'The charts compare the amount of water used for agriculture, industry and homes around the world and water use in Brazil and the Democratic Republic of Congo.', vi: 'Mở bài.' },
        { kind: 'model', text: 'Overall, global water consumption rose significantly between 1900 and 2000, and agriculture accounted for the largest proportion of water used. It is also noticeable that water consumption was considerably higher in Brazil than in the Congo.', vi: 'Tổng quan.' },
        { kind: 'model', text: 'In 1900, around 500 km³ of water was used by the agricultural sector worldwide. The figures for industrial and domestic water consumption were around one fifth of that amount. From 1900 to 2000, water use for agriculture increased to around 3000 km³, industrial water use rose to nearly 1500 km³, and domestic water consumption reached approximately 500 km³.', vi: 'Thân bài 1: biểu đồ đường.' },
        { kind: 'model', text: 'In the year 2000, the populations of Brazil and the Congo were 176 million and 5.2 million respectively. Water consumption per person in Brazil, at 359 m³, was significantly higher than that in the Congo, at only 8 m³, and this could be explained by the fact that Brazil had 265 times more irrigated land.', vi: 'Thân bài 2: bảng.' },
        { kind: 'bad', text: 'Brazil had 265 time more irrigated land than the Congo.', vi: 'times (lần) luôn có s khi số lần lớn hơn 1.' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Viết trọn bài cho đề: "The graph and table below give information about electricity use by sector in a country between 1980 and 2020 and electricity use in two cities, Pemberton and Lowfield, in 2020." Body 1 viết biểu đồ đường, Body 2 viết bảng; dùng phân số và "gấp ... lần".',
        items: ['Biểu đồ đường (TWh): 1980: công nghiệp 100, hộ gia đình 20, giao thông 20', '2020: công nghiệp 350, hộ gia đình 150, giao thông 80', 'Bảng năm 2020, Pemberton: dân số 8 triệu, ô tô điện 400,000 chiếc, điện dùng mỗi người 3,200 kWh', 'Lowfield: dân số 1.5 triệu, ô tô điện 2,000 chiếc, điện dùng mỗi người 600 kWh'],
        check: 'only what this lesson teaches: an introduction that paraphrases the prompt (The charts compare..., the amount of electricity used for industry, households and transport, naming both cities); an overview with one point from each chart (overall rise and the largest sector from the line graph; electricity use per person considerably higher in one city, using only the main column of the table); body 1 for the line graph starting with the first year and body 2 for the table; adjective forms (industrial / domestic electricity use); fractions ("one fifth of that amount"); "A had + number + times more + noun + than B"; "was significantly higher than that in..."; reach + figure; "this could be explained by the fact that..."; "populations" with s for two cities. Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw14', video: 14, unit: 'Task 1: Process', minutes: 25,
      title: 'Process (quy trình do con người tạo ra)',
      goal: 'Viết bài quy trình bằng dàn mẫu có sẵn: mở bài, tổng quan đếm số bước, 2 thân bài theo giai đoạn, câu bị động ở hiện tại đơn.',
      points: [
        "Lần theo mũi tên của quy trình sản xuất. Ghi nguyên liệu đầu vào, sản phẩm cuối và các bước biến đổi ở giữa. Nếu sơ đồ chia sẵn thành giai đoạn lớn, có thể dùng cách chia đó để tóm tắt rồi mô tả chi tiết.",
        "Mở bài có thể dùng “The diagram shows how…”. Tổng quan nêu điểm đầu và cuối. Trong thân bài, nhóm các bước chuẩn bị nguyên liệu rồi chuyển sang khâu chế biến hoặc đóng gói. Không thêm máy móc, nhiệt độ hay mục đích mà sơ đồ không nêu.",
        "Ví dụ: Chai thủy tinh cũ được thu gom, rửa rồi nghiền. “First, used glass bottles are collected and washed. They are then crushed into small pieces.” “They” chỉ những chiếc chai, giúp câu sau nối tự nhiên với câu trước.",
        "Khi vật liệu được xử lý, dùng bị động hiện tại: “is/are + phân từ quá khứ”. So sánh “the bottles are washed” với “the glass is heated”. Nếu không biết ai làm, không cần tự thêm “workers”.",
        "Thử ngay: Quy trình làm nước táo có bốn bước: rửa táo → ép lấy nước → lọc nước táo → đóng chai. Viết một câu tổng quan và hai câu mô tả các bước bằng tiếng Anh. Kiểm tra thứ tự, rồi rà xem “apples” và “juice” đã đi với đúng “are/is” chưa."
      ],
      examples: [
        { kind: 'model', text: 'The diagram illustrates the process of recycling glass bottles.', vi: 'Mở bài.' },
        { kind: 'model', text: 'Overall, there are three main stages in this process, beginning with the collection of waste glass bottles and ending with the delivery of new bottles.', vi: 'Tổng quan.' },
        { kind: 'model', text: 'In the first stage of the process, waste glass bottles are collected at a collection point. After that, they are transported by truck to a glass treatment plant, where they undergo further processing.', vi: 'Thân bài 1: giai đoạn 1.' },
        { kind: 'model', text: 'In the next stage of the process, the glass bottles are washed with high-pressure water to remove any impurities. Following this, they are sorted by colour into brown, green and clear bottles. They are then crushed into pieces and heated at a high temperature (between 600 and 800 degrees) in a furnace to create molten glass. This molten glass is mixed with new liquid glass and moulded into new bottles. These bottles are filled with liquid, packaged and delivered to supermarkets, ready for sale.', vi: 'Thân bài 2: các giai đoạn còn lại.' },
        { kind: 'bad', text: 'The bottles are wash by high-pressure water.', vi: 'Bị động là be + V3, và dụng cụ dùng with: are washed with high-pressure water.' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Viết trọn bài theo dàn mẫu cho đề: "The diagram below shows the process of recycling plastic bottles." Dùng hiện tại đơn, câu bị động, và các từ nối In the first stage..., After that, Next, In the next stage..., Following this, Then.',
        items: ['Giai đoạn 1: chai nhựa đã dùng được bỏ vào thùng tái chế (recycling bins) → xe tải chở tới nhà máy tái chế (recycling plant)', 'Giai đoạn 2: phân loại theo loại nhựa và màu → rửa bằng nước nóng → cắt thành mảnh nhỏ (flakes)', 'Giai đoạn 3: nung chảy ở khoảng 260°C → tạo thành hạt nhựa (pellets) → làm thành sản phẩm mới (sợi vải, chai mới) → chuyển tới cửa hàng'],
        check: 'only what this lesson teaches: the template introduction (The diagram illustrates the process of recycling plastic bottles); an overview counting the main stages, "beginning with the collection of ... and ending with the delivery of ..."; body 1 with "In the first stage of the process", After that, Next; body 2 with "In the next stage of the process", Following this, Then; present simple passive verbs (are collected, are transported to, are sorted by, are washed with ... to remove any impurities, are cut into, are melted at, are formed into, are delivered to ... ready for sale); details from the diagram in brackets; a where-clause for a place; nouns or -ing forms after "of" and "with". Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw15', video: 15, unit: 'Task 1: Process', minutes: 24,
      title: 'Process (quy trình tự nhiên, vòng đời)',
      goal: 'Viết bài vòng đời một con vật bằng dàn mẫu: tổng quan có số giai đoạn và tổng thời gian, thân bài dùng cụm sinh học và mốc thời gian.',
      points: [
        "Đọc sơ đồ vòng đời theo mũi tên cho đến khi quay về điểm xuất phát. Phân biệt các dạng sống với hành động chuyển tiếp: “egg” là trứng, “hatches” là nở. Không đếm lại bước đầu khi vòng lặp khép kín.",
        "Tổng quan nêu các giai đoạn chính, điểm đầu và lúc chu kỳ lặp lại. Chỉ nêu tổng thời gian nếu sơ đồ cho đủ thông tin. Đừng lấy thời gian từ trứng đến con trưởng thành làm thời gian của cả vòng đời nếu còn giai đoạn sinh sản.",
        "Ví dụ: Sơ đồ bướm có trứng → sâu → nhộng → bướm trưởng thành → đẻ trứng. “Each egg hatches into a caterpillar, which later develops into a pupa. An adult butterfly then emerges, and the cycle repeats when females lay eggs.”",
        "Quá trình tự nhiên thường dùng hiện tại đơn chủ động. “Each egg hatches” có chủ ngữ số ít, còn “the eggs hatch” là số nhiều. Nếu đề cho mốc thời gian, dùng “three days later” để tính từ sự kiện vừa nêu.",
        "Thử ngay: Sơ đồ vòng đời ếch: trứng → nòng nọc → ếch con → ếch trưởng thành → ếch cái đẻ trứng. Viết ba câu bằng tiếng Anh, dùng “tadpole” cho nòng nọc và “froglet” cho ếch con. Kiểm tra có đủ các giai đoạn, có quay về trứng và không tự thêm thời gian."
      ],
      examples: [
        { kind: 'model', text: 'The diagram illustrates different stages in the life of a honey bee.', vi: 'Mở bài.' },
        { kind: 'model', text: 'Overall, there are five main stages in the development of the honey bee, from egg to mature adult insect. It is also noticeable that the complete life cycle lasts between 34 and 36 days.', vi: 'Tổng quan.' },
        { kind: 'model', text: 'In the first stage of the life cycle, the female honey bee lays one or two eggs every three days. Between nine and ten days later, each egg hatches into a nymph.', vi: 'Thân bài 1: hai giai đoạn đầu.' },
        { kind: 'model', text: 'In the next stage of the life cycle, the nymph experiences some physical changes. It grows quickly in size and sheds its skin three times. First, this moulting takes place 5 days after the egg hatches, then 7 days later, and again another 9 days later. After the moulting stage, the nymph develops into the young adult honey bee. In the following four days, it reaches full maturity and the life cycle starts again.', vi: 'Thân bài 2: ba giai đoạn còn lại.' },
        { kind: 'bad', text: 'Between nine and ten days later, each egg hatch into a nymph.', vi: 'each egg là số ít: hatches.' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Viết trọn bài theo dàn mẫu cho đề: "The diagram below shows the life cycle of a frog." Tổng quan có số giai đoạn và tổng thời gian; Body 2 kết bằng "and the life cycle starts again".',
        items: ['Ếch cái đẻ khoảng 2,000 trứng trong nước', '6–10 ngày sau: trứng nở thành nòng nọc (tadpole)', 'Khoảng 5 tuần: mọc chân sau (back legs); khoảng 9 tuần: mọc chân trước (front legs), đuôi ngắn dần', 'Khoảng 12 tuần: thành ếch con (froglet), rời nước lên cạn', 'Ếch con lớn thành ếch trưởng thành (adult frog). Ghi chú giữa hình: từ trứng tới ếch con mất 12–16 tuần'],
        check: 'only what this lesson teaches: the template introduction (The diagram illustrates different stages in the life of a frog); an overview counting the main stages "in the development of the frog, from egg to adult" (with a synonym such as amphibian to avoid repeating frog) and the total time with last/take; body 1 starting "In the first stage of the life cycle", body 2 starting "In the next stage of the life cycle" and ending "and the life cycle starts again"; present simple with third-person -s; life-cycle phrases (lays ... eggs, hatches into, experiences some physical changes, grows in size, develops into, reaches full maturity, takes place); time phrases (... days later, between six and ten days later, in the following ... weeks). Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw16', video: 16, unit: 'Task 1: Map', minutes: 26,
      title: 'Từ vựng và cấu trúc cho Map',
      goal: 'Nắm 5 nhóm cấu trúc tả bản đồ: dân số, tuyến đường, vị trí, chiều dài và 6 kiểu thay đổi (giữ nguyên, mở rộng, thu hẹp, phá bỏ thay thế, di chuyển, xây mới).',
      points: [
        "Chọn một mốc cố định để người đọc hình dung vị trí. “In the north of the town” là trong khu phía bắc thị trấn; “north of the station” là ở phía bắc nhà ga. Đường nối hai phía có thể tả bằng “runs from west to east”.",
        "Để tả quy mô, dùng “has a population of 30,000” cho dân số và “is 2 km long” cho chiều dài. Nếu bản đồ ghi năm đã qua, đổi thành “had” và “was”. Chỉ đưa số được cung cấp, không đoán khoảng cách trên hình.",
        "Ví dụ: Năm 2005 có nhà kho ở phía đông bến xe. Năm 2020 vị trí ấy là công viên. “In 2005, a warehouse stood east of the bus station. By 2020, it had been replaced by a park.”",
        "Đối chiếu từng vị trí: giữ nguyên dùng “remained unchanged”; mở rộng “was expanded”; thu hẹp “was narrowed” với đường; chuyển chỗ “was relocated”; xây mới “was built”. Với “A was replaced by B”, A là cái cũ, B là cái mới.",
        "Thử ngay: Năm 2010, một trường học nằm ở phía bắc con sông. Đến 2020, trường vẫn ở đó, đường ven sông được mở rộng và chợ cũ được thay bằng nhà ga. Viết ba câu tả vị trí và thay đổi. Kiểm tra xem bạn có đảo ngược chợ và nhà ga không."
      ],
      examples: [
        { kind: 'model', text: 'Lakeside has a population of 60,000.' },
        { kind: 'model', text: 'The main road runs through Lakeside from north to south.' },
        { kind: 'model', text: 'The industrial zone is located in the north of the town.' },
        { kind: 'model', text: 'The housing area remained unchanged from 2000 to 2010.' },
        { kind: 'model', text: 'The industrial area was significantly extended, and the main road was slightly lengthened.' },
        { kind: 'model', text: 'The woodland was cut down to make way for a new car park. / A new car park was constructed on the original site of the woodland.' },
        { kind: 'model', text: 'The industrial area was relocated to the east of the town, and a new school was built nearby.' },
        { kind: 'note', text: 'in the north of the town = nằm trong thị trấn, ở phía bắc; to the north of the town = nằm bên ngoài thị trấn, về phía bắc.' },
        { kind: 'bad', text: 'The woodland was chop down.', vi: 'Bị động dùng V3: was chopped down.' },
        { kind: 'bad', text: 'Lakeside has the population of 60,000.', vi: 'has a population of...' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Bản đồ thị trấn Riverside năm 2005 và 2025. Viết 8 câu, mỗi câu dùng một nhóm cấu trúc khác nhau: dân số, tuyến đường, vị trí, chiều dài, giữ nguyên, mở rộng hoặc kéo dài, phá bỏ và thay thế, di chuyển hoặc xây mới.',
        items: ['Dân số: 2005: 20,000; 2025: 45,000', 'Đường sắt chạy từ tây sang đông qua thị trấn (cả hai năm). Đường chính dài 12 km năm 2005, năm 2025 được kéo dài nhiều', 'Khu dân cư ở phía nam: không đổi', 'Công viên ở trung tâm: rộng ra một chút', 'Khu rừng nhỏ ở phía đông bắc: bị chặt để xây sân golf (golf course)', 'Nhà máy ở phía tây: chuyển lên phía bắc', 'Năm 2025: có thêm bệnh viện mới ở phía tây nam'],
        check: 'only the map structures taught in this lesson: population (has a population of / The population of ... is / has ... inhabitants), roads (runs through / passes through / crosses ... from west to east), location (is located / is situated / lies in the north of, in the middle of), length (has a length of / is ... km long / total length), no change (remained unchanged / still existed), extension (was slightly/significantly extended, lengthened, expanded), demolition and replacement (was cut down / cleared to make way for, was built on the original site of), relocation (was moved / relocated to), new construction (was built / constructed); past simple passive with correct V3 forms. Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw17', video: 17, unit: 'Task 1: Map', minutes: 23,
      title: 'Map (bài mẫu thị trấn Lakeside)',
      goal: 'Viết trọn bài map bằng dàn mẫu: tổng quan bằng danh từ (the expansion of...), chia thân bài theo vị trí, áp các cấu trúc thay đổi của bài 16.',
      points: [
        "Với hai bản đồ, tìm đường ranh không đổi như sông hoặc đường chính. So từng khu trước và sau: công trình nào còn, công trình nào mất, mặt bằng nào đổi mục đích sử dụng? Cách này giúp bạn tránh kể cả bản đồ cũ rồi lặp lại từng vị trí ở bản đồ mới.",
        "Mở bài nêu địa điểm và hai năm. Tổng quan nêu thay đổi có thể hình dung được, chẳng hạn khu dân cư mở rộng và đất nông nghiệp thu hẹp. “The town changed considerably” chưa cho người đọc biết thay đổi đó là gì.",
        "Ví dụ: Từ 2000 đến 2015, khu công nghiệp mở rộng và rừng phía tây biến mất. “The most striking changes were the expansion of the industrial area and the loss of woodland in the west.” Hai cụm danh từ sau “were” đặt hai thay đổi ngang hàng.",
        "Trong hai đoạn thân bài, mỗi đoạn theo một phía của đường ranh. Gộp các thay đổi giống nhau nếu không làm mất vị trí. “The woods disappeared” là câu chủ động; “the woods were cleared” là câu bị động và chỉ dùng khi có căn cứ cho thấy rừng bị dọn.",
        "Thử ngay: Năm 1990, phía bắc đường chính có ruộng và trường học; phía nam có hai nhà kho. Năm 2020, khu nhà ở thay ruộng, trường còn nguyên, cả hai kho được thay bằng một bãi xe. Viết một câu tổng quan, rồi mỗi phía một câu. Rà lại vị trí trường và số nhà kho."
      ],
      examples: [
        { kind: 'model', text: 'The maps illustrate some changes to the town of Lakeside over a period of nine years (2000-2009).', vi: 'Mở bài.' },
        { kind: 'model', text: 'Overall, the town experienced considerable changes during the period shown. The most noticeable differences between the two maps are the expansion of the industrial complex and the disappearance of the southern residential area.', vi: 'Tổng quan.' },
        { kind: 'model', text: 'As can be seen from the maps, from 2000 to 2009 the housing area in the northwest of Lakeside remained unchanged. During the same period, the derelict warehouses and the old town were demolished to make way for a new car park and offices. The arts centre and the western residential area were also destroyed and replaced by a new multi-screen cinema and a shopping centre. The school next to the arts centre was relocated a little closer to the river.', vi: 'Thân bài 1: một bên dòng sông.' },
        { kind: 'model', text: 'Turning to the other features, we can see that the southern residential area disappeared, while the industrial complex in the southeast was significantly expanded. A large area of the woodland was cleared, whereas the lake became a small pond.', vi: 'Thân bài 2: bên còn lại.' },
        { kind: 'bad', text: 'The southern residential area was disappeared.', vi: 'disappear không dùng bị động: The southern residential area disappeared.' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Viết trọn bài theo dàn mẫu cho đề: "The maps below show the village of Seaview in 1990 and 2020." Chia thân bài theo 2 bên con đường chính (phía bắc / phía nam), gộp các thay đổi cùng loại vào một câu.',
        items: ['Phía bắc đường chính: khu dân cư ở tây bắc giữ nguyên; trang trại (farmland) bị thay bằng khu nhà ở mới (housing estate); trường học nhỏ chuyển lại gần đường chính hơn; nhà ga cũ bị phá để làm bãi đỗ xe', 'Phía nam đường chính: bãi biển giữ nguyên; một phần rừng ven biển bị chặt để xây khách sạn; cảng cá (fishing port) được mở rộng nhiều; hồ nhỏ biến mất; có thêm sân golf mới ở phía đông nam'],
        check: 'only what this lesson teaches: the template introduction (The maps illustrate some changes to the village of Seaview over a period of 30 years); an overview "Overall, the village experienced considerable changes during the period shown. The most noticeable differences between the two maps are..." using nouns (the expansion of, the disappearance of, the construction of); body 1 starting "As can be seen from the maps," and body 2 starting "Turning to the other features, we can see that", divided by the main road; map structures from the previous lesson (remained unchanged, was demolished to make way for, was replaced by, was relocated, was significantly expanded, was cleared, disappeared without "was"); combining two similar changes in one sentence; During the same period; past simple. Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw18', video: 18, unit: 'Task 1: Map', minutes: 21,
      title: 'Map (3 bản đồ: quá khứ và hiện tại)',
      goal: 'Viết bài 3 bản đồ có cả năm quá khứ và hiện tại: đúng thì cho từng đoạn, chia thân bài theo giai đoạn, dùng cấu trúc tách rời, nhập vào, kết nối.',
      points: [
        "Ba bản đồ có hai lần chuyển mốc. Đánh dấu thay đổi giữa năm đầu và năm giữa, rồi giữa năm giữa và hiện tại. Một công trình đã có trên bản đồ thứ hai thì không thể được mô tả là mới xuất hiện ở bản đồ thứ ba.",
        "Khi nói về năm đã kết thúc, dùng quá khứ đơn: “was built in 1980”. Khi nhìn từ mốc đó đến nay, dùng hiện tại hoàn thành: “has been extended since 1980”. Để tả vị trí hiện nay, dùng hiện tại đơn: “now runs through…”.",
        "Ví dụ: Hai làng tách biệt năm 1950, có cầu nối năm 1980, nay cầu đã được mở rộng. “In 1950, the two villages were separate. A bridge was built between them in 1980. Since then, the bridge has been widened.”",
        "Tổng quan có thể nhấn vào giao thông hoặc sự mở rộng khu dân cư. Phân biệt “are connected by a road” (có đường nối) với “have merged into one town” (đã nhập thành một thị trấn). Một con đường không đủ để kết luận hai nơi đã nhập lại.",
        "Thử ngay: Năm 1960 làng A và B chưa có đường nối. Năm 1990 có đường nối hai làng. Từ đó đến nay đường được kéo dài đến bờ biển và hai trạm xe buýt được xây thêm. Viết ba câu theo thứ tự thời gian. Kiểm tra thì sau “in 1990” và “since then”, cùng số ít hoặc nhiều của chủ ngữ."
      ],
      examples: [
        { kind: 'model', text: 'The maps illustrate some changes to Headly village and Fonton in three different time periods (1925, 1975 and the present).', vi: 'Mở bài.' },
        { kind: 'model', text: 'Overall, Headly village and Fonton have experienced considerable changes during the period shown. The main developments are the expansion of transportation routes and the appearance of new facilities.', vi: 'Tổng quan (hiện tại hoàn thành).' },
        { kind: 'model', text: 'In 1925, Headly village and Fonton were completely separated. Fonton had a railway line running through it from east to north, while Headly had a small road crossing it from west to north. In 1975, Headly and Fonton were significantly expanded. In Headly, the small road was replaced by a bigger road and was extended to the east to connect with Fonton. A housing estate, a leisure centre and a local shop were constructed in Headly.', vi: 'Thân bài 1: 1925–1975 (quá khứ đơn).' },
        { kind: 'model', text: 'Since then, Headly village has merged with Fonton to become Headly suburbs. The railway line in Fonton has been extended to the west, and a railway station, a hotel and a business park have been built near the railway line.', vi: 'Thân bài 2: đến nay (hiện tại hoàn thành).' },
        { kind: 'bad', text: 'In 1925, Headly has a small road crossing it.', vi: 'Năm quá khứ dùng quá khứ đơn: had.' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Viết trọn bài theo dàn mẫu cho đề: "The maps below show the development of Greenhill and Marston in 1960, 1990 and today." Tổng quan và Body 2 dùng hiện tại hoàn thành, Body 1 dùng quá khứ đơn.',
        items: ['1960: Greenhill và Marston tách rời; Greenhill có một con đường nhỏ chạy từ bắc xuống nam; Marston có một con sông chảy qua', '1990: đường nhỏ được thay bằng đường lớn hơn và kéo dài về phía đông để nối với Marston; xây thêm trường học và chợ ở Greenhill', 'Hôm nay: hai nơi nhập thành một thị trấn; đường được kéo dài về phía tây; xây cầu qua sông, bệnh viện và trung tâm thương mại gần cầu'],
        check: 'only what this lesson teaches: the template introduction with "in three different time periods (1960, 1990 and the present)"; an overview in the present perfect (have experienced considerable changes) with noun phrases (the expansion of transportation routes, the appearance of new facilities); body 1 for 1960–1990 in the past simple and body 2 for the present in the present perfect; structures: were completely separated, had a road running through it / crossing it from north to south, was replaced by, was extended to the east to connect with, were constructed, has merged with ... to become, has been extended, have been built. Point out errors, especially wrong tenses, and give corrected sentences.'
      }
    },
    {
      id: 'hw19', video: 19, unit: 'Task 2: Tổng quan', minutes: 15,
      title: 'Giới thiệu chung về IELTS Writing Task 2',
      goal: 'Nắm format đề, cấu trúc 4 đoạn, 4 tiêu chí chấm và 7 dạng đề của Writing Task 2.',
      points: [
        "Task 2 là bài luận ít nhất 250 từ, thường dành khoảng 40 phút trong 60 phút thi Writing. Điểm phần này có trọng số gấp đôi Task 1. Khi tập từng kỹ năng dưới đây, bạn chỉ cần viết đúng phần được giao.",
        "Đọc câu cuối trước để biết phải làm gì. Sau đó quay lại gạch chân chủ đề và những từ giới hạn phạm vi như “all” (tất cả) hay “only” (chỉ). Chẳng hạn, thích đọc sách là một chuyện; có nên bắt mọi sinh viên đọc cùng một cuốn lại là chuyện khác.",
        "Khóa học chia đề thành bảy nhóm để dễ luyện: nguyên nhân và giải pháp, vấn đề và giải pháp, bàn hai quan điểm, đồng ý đến mức nào, đánh giá một xu hướng, cân nhắc lợi hại và trả lời hai câu hỏi. Có đề kết hợp nhiều yêu cầu.",
        "Bạn có thể chia bài thành bốn đoạn. Mở bài nêu vấn đề và câu trả lời của bạn. Mỗi đoạn thân bài giải thích một ý bằng lý do và ví dụ. Kết bài nhắc lại điều bạn đã chứng minh, không thêm một ý mới.",
        "Ví dụ: “Should all university students take a course in personal finance?” → “I believe every student should learn to manage a budget because even those who live at home need to make everyday spending decisions.” Cụm “every student” trả lời đúng phạm vi “all”, còn “because” mở đường cho phần giải thích.",
        "Thử ngay: “Should students be allowed to use phones during lessons?” Viết hai câu mở bài bằng tiếng Anh: giới thiệu vấn đề rồi nêu quan điểm. Tự kiểm theo bốn tiêu chí: đã trả lời đúng chuyện dùng điện thoại trong giờ chưa, hai câu có nối ý không, dùng từ có đúng không, ngữ pháp và dấu câu có ổn không?"
      ],
      examples: [
        { kind: 'note', text: 'Some people think that all university students should study whatever they like. Others, however, believe that they should only be allowed to study subjects that will be useful in the future, such as those related to science and technology. Discuss both these views and give your own opinion.', vi: 'Đề mẫu: 2 câu đầu là chủ đề, câu cuối là yêu cầu.' },
        { kind: 'note', text: 'Introduction: 2 sentences (paraphrase + answer) / Body 1: ~5 sentences / Body 2: ~5 sentences / Conclusion: ~1 sentence', vi: 'Khung bài Task 2.' },
        { kind: 'bad', text: 'Students don\'t always choose useful subjects.', vi: 'Không viết tắt trong bài thi: Students do not always choose useful subjects.' }
      ],
      practice: {
        type: 'write', rows: 5,
        task: 'Với đề mẫu (sinh viên học môn mình thích hay chỉ học môn hữu ích như khoa học, công nghệ), hãy: (1) chỉ ra phần chủ đề và phần yêu cầu của đề; (2) viết câu 1 của mở bài, paraphrase phần chủ đề bằng từ đồng nghĩa; (3) viết câu 2 trả lời yêu cầu (nêu quan điểm của bạn). Không viết tắt.',
        items: ['Chủ đề: some people think university students should study whatever they like; others believe they should only study useful subjects such as science and technology', 'Yêu cầu: Discuss both these views and give your own opinion'],
        check: 'only what this lesson teaches: the learner correctly separates the topic part and the task part of the prompt; sentence 1 paraphrases the topic with synonyms and different structures instead of copying the prompt words; sentence 2 directly answers the task (mentions both views and gives a clear opinion); formal style with no contractions; basic grammar and present simple tense. Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw20', video: 20, unit: 'Task 2: Tổng quan', minutes: 18,
      title: 'Cách lập dàn ý thân bài hiệu quả',
      goal: 'Biết cách triển khai một đoạn thân bài khoảng 5 câu khi có 1, 2 hoặc 3 ý tưởng.',
      points: [
        "Trước khi viết thân bài, thử nói gọn điều bạn muốn người đọc tin trong một câu. Nếu câu đó là “Đi xe buýt giúp sinh viên tiết kiệm”, các câu sau cần giải thích họ tiết kiệm khoản nào, chứ chưa cần bàn về ô nhiễm.",
        "Khi chỉ có một ý, tự hỏi “Vì sao?”, “Bằng cách nào?” rồi “Điều đó dẫn tới gì?”. Nếu vẫn bí, thử hình dung tình huống ngược lại: không có xe buýt thì sinh viên phải trả thêm tiền gì?",
        "Ví dụ: “A student bus pass can reduce travel costs. It covers unlimited trips for a fixed monthly fee. A student who attends classes on two campuses can therefore travel between them without paying for each extra journey.”",
        "Câu đầu nêu lợi ích, câu thứ hai giải thích cách tính tiền, câu cuối cho thấy ai thực sự được lợi. Nếu có hai hoặc ba ý, chỉ giữ những ý cùng làm rõ luận điểm và có thể giải thích được. Không cần cố viết cho đủ năm câu.",
        "Thử ngay: “Why do some students prefer studying in a library?” Chọn một lý do. Viết ba câu tiếng Anh: nêu lý do, giải thích rồi kể một tình huống cụ thể. Đọc lại câu cuối: nếu đổi “library” thành “café” mà ví dụ vẫn y hệt, bạn có thể làm rõ đặc điểm nào của thư viện?"
      ],
      examples: [
        { kind: 'note', text: 'Ý chính: chế độ ăn không lành mạnh gây béo phì → người ta quá bận, không nấu ở nhà nên ăn thức ăn nhanh → thức ăn nhanh nhiều dầu mỡ nên tăng cân nhanh → ví dụ: trẻ em ăn nhiều gà rán, khoai tây chiên ở KFC → chốt: ngày càng nhiều người bị thừa cân, béo phì.', vi: '1 ý, cách 1 (hỏi tại sao liên tục).' },
        { kind: 'note', text: 'Ý chính: học sinh nên chọn môn mình đam mê → học môn yêu thích thì kết quả tốt hơn → ngược lại, học môn không thích sẽ chán nản, có thể bỏ học, phí thời gian và tiền bạc → ví dụ: một người bạn đại học bỏ khoá tài chính sau 3 tháng vì không thích → chốt: tốt hơn hết là để học sinh tự do chọn môn yêu thích.', vi: '1 ý, cách 2 (điều ngược lại).' },
        { kind: 'note', text: 'Giới thiệu: có vài giải pháp chính để bảo vệ môi trường → chính phủ áp hạn mức khí thải cho nhà máy, xí nghiệp → chính phủ khuyến khích nhà sản xuất dùng năng lượng tái tạo thay vì nhiên liệu hoá thạch → người dân nên tái chế, tái sử dụng nhiều hơn → chốt: thực hiện các giải pháp trên thì vấn đề môi trường có thể được giải quyết hiệu quả.', vi: '3 ý (giới thiệu + 3 giải pháp + chốt).' }
      ],
      practice: {
        type: 'write', rows: 6,
        task: 'Viết một đoạn thân bài tiếng Anh khoảng 5 câu theo cách "1 ý, hỏi tại sao liên tục": ý chính → triển khai → triển khai tiếp → ví dụ → câu chốt. Dùng ý tưởng gợi ý bên dưới.',
        items: ['Đề: Why do more and more young people feel stressed nowadays?', 'Ý chính: áp lực học tập (academic pressure)', 'Gợi ý triển khai: phụ huynh kỳ vọng điểm cao → học thêm nhiều, ít thời gian nghỉ ngơi → thiếu ngủ, lo âu', 'Ví dụ: nhiều học sinh lớp 12 ở Việt Nam học thêm đến 10 giờ tối'],
        check: 'only what this lesson teaches: the paragraph has about 5 sentences following the order main idea → development → further development (answering why/how) → specific example → concluding or result sentence; each sentence logically follows from the previous one; the example is relevant to the main idea; only one main idea. Point out missing or illogical steps and give corrected sentences.'
      }
    },
    {
      id: 'hw21', video: 21, unit: 'Task 2: Causes – Solutions', minutes: 32,
      title: 'Dạng Causes – Solutions (nguyên nhân và giải pháp)',
      goal: 'Nắm khung bài mẫu cho dạng nêu nguyên nhân và giải pháp, rồi viết được bài về béo phì ở trẻ em với từ vựng ghi điểm.',
      points: [
        "“What causes this problem?” hỏi vì sao vấn đề xảy ra. “What can be done about it?” hỏi ai có thể làm gì để thay đổi nguyên nhân đó. Hãy ghép từng nguyên nhân với một giải pháp trước khi viết.",
        "Với đề về béo phì ở trẻ em, một hướng là: ít chỗ chơi an toàn → trẻ ít vận động → trường mở sân sau giờ học và bố trí người trông coi. Đây là một nguyên nhân có thể góp phần vào vấn đề, không phải lời giải thích duy nhất.",
        "Ví dụ: “A lack of safe play areas can discourage children from exercising outdoors. Schools could keep their playgrounds open after class so that children have a safe place to be active.”",
        "“Discourage somebody from doing something” nghĩa là khiến ai ngại làm gì. “So that” cho thấy biện pháp sẽ giúp ích thế nào. Khi viết cả bài, bạn có thể gom nguyên nhân vào đoạn đầu, rồi nêu cách xử lý theo đúng thứ tự ở đoạn sau.",
        "Thử ngay: “Many students arrive late for their first class. What causes this, and how could the problem be solved?” Viết ba câu: nguyên nhân, cách nguyên nhân đó làm sinh viên đi muộn, giải pháp. Kiểm tra: giải pháp có nhắm đúng nguyên nhân bạn vừa giải thích không?"
      ],
      examples: [
        { kind: 'model', text: 'Child obesity is becoming a serious public health challenge in many nations. This essay will look at the primary causes of this and suggest some possible solutions to this problem.', vi: 'Mở bài.' },
        { kind: 'model', text: 'There are a number of reasons for the rising levels of child obesity. The first reason is unhealthy eating habits. Children nowadays tend to consume too much fast food, candy and sugary drinks. These foods can cause kids to gain weight quickly, as they are very high in fat and sugars but low in vitamins and minerals. Another reason is sedentary lifestyles. Children tend to watch television, browse the Internet or play computer games instead of playing outside or doing sport. As a consequence, they are becoming increasingly obese.', vi: 'Thân bài 1: nguyên nhân.' },
        { kind: 'model', text: 'There are several actions that could be taken to mitigate the problem mentioned above. Firstly, it is important for parents to control what children eat to make sure that they have a healthy diet. Parents should also educate them about the detrimental effects of an imbalanced diet, so that they can make healthier food choices. Secondly, unhealthy junk food should be banned from school menus, and fast food advertising should be limited. Finally, it is necessary for parents to restrict the time that their children spend on sedentary activities and encourage them to take regular exercise. Physical activity would help them to control their weight by burning excess calories that would otherwise be stored as fat.', vi: 'Thân bài 2: giải pháp nối với từng nguyên nhân.' },
        { kind: 'model', text: 'In conclusion, there are various factors leading to the increase in child obesity, and measures can be implemented to tackle this issue.', vi: 'Kết bài.' },
        { kind: 'bad', text: 'These foods can cause kids gain weight quickly.', vi: 'Thiếu to: cause kids to gain weight.' },
        { kind: 'bad', text: 'Children play games instead of play outside.', vi: 'Sau giới từ of dùng V-ing: instead of playing outside.' }
      ],
      practice: {
        type: 'essay', taskType: 'task2', promptId: 't2-03',
        task: 'Viết bài Task 2 dạng Causes – Solutions theo đúng khung của cô: mở bài 2 câu, thân bài 1 nêu 2 nguyên nhân có triển khai, thân bài 2 nêu giải pháp nối với từng nguyên nhân, kết bài 1 câu. Cố dùng ít nhất 3 cấu trúc: cause somebody to, It is important for somebody to, encourage somebody to, so that + S + V, should be + V3.'
      }
    },
    {
      id: 'hw22', video: 22, unit: 'Task 2: Problems – Solutions', minutes: 30,
      title: 'Dạng Problems – Solutions (vấn đề và giải pháp)',
      goal: 'Viết bài vấn đề – giải pháp theo dàn mẫu của cô: mở bài 2 câu, thân bài 1 nêu vấn đề, thân bài 2 nêu giải pháp, kết luận 1 câu.',
      points: [
        "Đề “What problems does this cause?” đã cho sẵn một sự thay đổi và hỏi nó gây khó khăn gì. Nếu đề nói dân số đang già đi, giải thích vì sao tuổi thọ tăng sẽ lệch câu hỏi. Hãy nghĩ xem dịch vụ nào có thể chịu thêm áp lực.",
        "Chọn một nhóm chịu ảnh hưởng rồi tả khó khăn họ gặp. Khi đề hỏi tiếp về giải pháp, nêu người thực hiện, hành động cụ thể và cách hành động ấy giảm khó khăn.",
        "Ví dụ: “As more people need regular check-ups, patients may have to wait longer for appointments. Local clinics could offer evening consultations to make more appointments available.”",
        "Khó khăn cụ thể là bệnh nhân phải đợi lâu. Mở thêm giờ khám giúp tăng số lượt hẹn. Khi lập dàn ý, thử nối từng vấn đề ở đoạn đầu với một biện pháp ở đoạn sau; bỏ biện pháp không giải quyết được vấn đề nào đã nêu.",
        "Thử ngay: “More tourists are visiting a small coastal town. What problems can this cause for residents, and how could they be addressed?” Viết bốn câu: hai câu tả một khó khăn của người dân, hai câu đề xuất và giải thích biện pháp. Bạn có vô tình chỉ kể vì sao khách thích đến đây không?"
      ],
      examples: [
        { kind: 'model', text: 'It is true that in industrialized nations, people are living longer than ever before. Although there will undoubtedly be some negative consequences of this trend, measures can be taken to mitigate these potential problems.', vi: 'Mở bài.' },
        { kind: 'model', text: 'There are a number of problems related to this trend. The main issue is that there will obviously be more people of retirement age who will be eligible to receive a pension. The proportion of younger, working adults will be smaller, and governments will therefore receive less money in taxes. Another problem is a rise in the demand for healthcare. This would mean that more money would need to be allocated to healthcare for the ageing population. Finally, there would be a decline in population growth as young adults will increasingly have to look after their elderly relatives, which could prevent them from having a family of their own.', vi: 'Thân bài 1: vấn đề.' },
        { kind: 'model', text: 'However, there are several actions that could be taken to solve the problems mentioned above. Firstly, it is important for the government to increase the retirement age for working adults, perhaps from 65 to 70. If people worked longer, they would pay more in taxes, reducing the cost of government pensions. Secondly, the government should encourage immigration of working people in order to increase the number of working adults who pay taxes. Finally, money from national budgets will need to be taken from other areas and spent on vital healthcare, accommodation and transport facilities for the rising numbers of older citizens.', vi: 'Thân bài 2: giải pháp.' },
        { kind: 'model', text: 'In conclusion, various measures can be implemented to tackle the problems that are certain to arise as the populations of countries grow older.', vi: 'Kết luận.' },
        { kind: 'bad', text: 'This could prevent them to have a family of their own.', vi: 'prevent sb from + V-ing: prevent them from having a family of their own.' }
      ],
      practice: {
        type: 'essay', taskType: 'task2', promptId: 't2-13',
        task: 'Viết trọn bài vấn đề – giải pháp theo đúng dàn mẫu của cô: mở bài 2 câu (câu 2 học thuộc), thân bài 1 nêu 2–3 vấn đề theo chuỗi nguyên nhân → hậu quả, thân bài 2 nêu giải pháp cho từng vấn đề, kết luận 1 câu.'
      }
    },
    {
      id: 'hw23', video: 23, unit: 'Task 2: Discuss both views', minutes: 31,
      title: 'Dạng Discuss both views and give your opinion',
      goal: 'Viết bài thảo luận 2 quan điểm và nêu ý kiến riêng: thân bài 1 cho quan điểm mình không theo, thân bài 2 cho quan điểm mình chọn.',
      points: [
        "“Discuss both views and give your own opinion” giao ba việc: giải thích vì sao người ta chọn A, vì sao người khác chọn B, rồi nói rõ bạn thấy cách nào thuyết phục hơn. Chép lại hai quan điểm chưa phải là thảo luận.",
        "Bạn có thể nêu lựa chọn ngay trong mở bài. Ở thân bài, dành một đoạn cho phía bạn không chọn và trình bày lý do tốt nhất của họ. Dùng đoạn sau để giải thích điều khiến bạn nghiêng về phía còn lại.",
        "Ví dụ: “Some parents prefer single-sex schools because they believe their children may feel more comfortable speaking up in class. I favour mixed schools because pupils can practise working with classmates of different genders on everyday tasks.”",
        "“They believe” cho thấy đây là lý do của một nhóm phụ huynh, không phải kết luận về mọi trẻ em. “I favour” đánh dấu quan điểm của người viết. Khi phát triển đoạn sau, hãy kể một hoạt động cụ thể để minh họa việc hợp tác.",
        "Thử ngay: “Some people prefer to study alone, while others prefer group study. Discuss both views and give your own opinion.” Viết ba câu: một lý do cho mỗi bên, rồi một câu nêu lựa chọn và điều khiến bạn chọn. Che câu cuối đi: người của mỗi bên có nhận ra lập luận của họ không?"
      ],
      examples: [
        { kind: 'model', text: 'It would be argued by some that it is more beneficial to send students to single-sex schools. In my opinion, however, they should enter mixed-gender education.', vi: 'Mở bài.' },
        { kind: 'model', text: 'On the one hand, there are a number of reasons why some think that students should study in single-gender schools. The first reason is that when boys and girls are taught separately, there is little chance for early relationships. Without worrying about these distractions, students might be able to focus more on their studies and therefore might get higher academic results than those in mixed schools. Another reason is that boys and girls have different learning needs. It is therefore better for them to be taught separately as single-sex schools can offer teaching styles and subject choices that are focused entirely on either boys or girls.', vi: 'Thân bài 1: quan điểm mình không theo.' },
        { kind: 'model', text: 'On the other hand, I would argue that it would be better for students to attend co-ed schools. Firstly, students in mixed schools have the opportunity to interact and participate in group work activities with opposite-sex classmates. This may help them learn a wide range of skills, such as communication or teamwork, which are necessary for their future jobs. Secondly, co-ed schools teach them about co-existence and gender equality. This is because male and female students have the chance to explore each other\'s perspectives, and the similarities and differences between them.', vi: 'Thân bài 2: quan điểm của mình.' },
        { kind: 'model', text: 'In conclusion, while some people think that students should be sent to single-sex schools, I personally believe that co-ed schools bring more benefits to students.', vi: 'Kết luận.' },
        { kind: 'bad', text: 'Because boys and girls have different learning needs.', vi: 'Câu cụt khi mở bằng Because; viết: This is because boys and girls have different learning needs.' }
      ],
      practice: {
        type: 'essay', taskType: 'task2', promptId: 't2-08',
        task: 'Viết trọn bài thảo luận 2 quan điểm theo dàn mẫu của cô: mở bài 2 câu (It would be argued by some that... In my opinion, however,...), thân bài 1 cho quan điểm bạn không theo (2 lý do), thân bài 2 cho quan điểm của bạn, kết luận 1 câu.'
      }
    },
    {
      id: 'hw24', video: 24, unit: 'Task 2: Agree or Disagree', minutes: 30,
      title: 'Dạng Agree or Disagree (đồng ý hoàn toàn)',
      goal: 'Chọn 1 trong 3 hướng trả lời đề đồng ý hay không, viết bài đồng ý hoàn toàn: mỗi thân bài 1 lý do, có ví dụ cá nhân.',
      points: [
        "Đề “To what extent do you agree or disagree?” hỏi bạn đồng ý đến mức nào. Nếu hoàn toàn đồng ý, hãy nói rõ bạn ủng hộ chính xác điều gì, sau đó chọn hai lý do thực sự khác nhau để bảo vệ quan điểm ấy.",
        "Đọc kỹ mọi vế. Nếu đề cho rằng giờ làm quá dài gây hại cho người lao động và gia đình nên cần giới hạn, hãy giải thích cả hai tác động và chỉ ra việc giới hạn giờ làm giúp ích ra sao.",
        "Ví dụ: “I fully support limits on overtime. After a long shift, even an experienced driver may struggle to stay alert. A cap on overtime would give drivers more time to rest before returning to work.”",
        "Ví dụ về tài xế làm rõ mối liên hệ giữa thời gian nghỉ và khả năng tập trung. Ở đoạn tiếp theo, có thể chuyển sang chuyện cha mẹ có thời gian chăm con. Kết bài nên giữ cùng mức độ đồng ý như mở bài.",
        "Thử ngay: “All secondary schools should teach first aid. To what extent do you agree or disagree?” Tập viết theo hướng hoàn toàn đồng ý: một câu nêu lập trường và hai câu mở đầu cho hai đoạn thân bài. Kiểm tra xem hai lý do có khác nhau hay chỉ là hai cách nói “rất hữu ích”."
      ],
      examples: [
        { kind: 'model', text: 'Working longer hours is getting more common in today\'s society. I personally believe that this trend has a severe impact not only on the workers themselves but also on their families and the community as a whole. Therefore, I totally agree with the idea of limiting working hours.', vi: 'Mở bài.' },
        { kind: 'model', text: 'A few decades ago, a person normally worked an average of eight hours per day. Average daily working hours in recent years, however, have significantly increased to ten or even fourteen hours. This, in my opinion, adversely affects employees\' health and productivity. For example, people who spend longer at work are more likely to suffer from various health issues, ranging from fatigue to more serious problems like anxiety disorders or even stroke. Failing health leads to more sick leave, poor work performance and low productivity. My cousin is a case in point. Working nearly twelve hours on a daily basis, he frequently feels exhausted and makes more errors at work than he used to.', vi: 'Thân bài 1: lý do 1.' },
        { kind: 'model', text: 'I also think that extended hours of work have serious consequences for families and communities. At the family level, busy working schedules prevent people from taking frequent family trips or even just having meals together. Relationships among members are greatly weakened if they cannot make time for each other. In terms of community life, overworked people do not devote time to voluntary activities that bring benefits to their society. My uncle, for example, hardly has time for local community service projects such as conservation work or working with a charity because he works more than sixty hours per week.', vi: 'Thân bài 2: lý do 2.' },
        { kind: 'model', text: 'In conclusion, I would argue that working time should be reduced since the frequency of long working hours exerts an adverse effect on employees, their family bonds and their community.', vi: 'Kết luận.' },
        { kind: 'bad', text: 'Extended hours of work has serious consequences for families.', vi: 'Chủ ngữ hours là số nhiều: have serious consequences.' }
      ],
      practice: {
        type: 'essay', taskType: 'task2', promptId: 't2-15',
        task: 'Viết trọn bài theo hướng đồng ý hoàn toàn (hoặc không đồng ý hoàn toàn): mở bài 2–3 câu có I completely agree / disagree with this point of view, mỗi thân bài 1 lý do có triển khai và 1 ví dụ cá nhân (... is a case in point), kết luận 1 câu.'
      }
    },
    {
      id: 'hw25', video: 25, unit: 'Task 2: Positive or negative', minutes: 28,
      title: 'Dạng Positive or negative development',
      goal: 'Trả lời đề "xu hướng này tích cực hay tiêu cực" theo 1 trong 3 hướng, viết bài vừa có lợi vừa có hại theo dàn mẫu của cô.',
      points: [
        "“Is this a positive or negative development?” hỏi bạn đánh giá một xu hướng như thế nào. Nêu rõ xu hướng đó tốt, xấu hay có cả hai mặt, rồi giải thích tác động lên những người liên quan.",
        "Muốn viết cả hai mặt, hãy tìm một thay đổi có thể dẫn đến hai kết quả khác nhau. Chẳng hạn, sống một mình đồng nghĩa với tự lo mọi việc. Điều này giúp một người rèn tính tự lập nhưng cũng khiến họ khó xoay xở khi ốm.",
        "Ví dụ: “Living alone can help young adults become more independent, as they have to manage their own bills and meals. However, the same responsibilities can become a burden when they fall ill.”",
        "“The same responsibilities” nối việc tự trả hóa đơn và tự lo bữa ăn với bất lợi ở câu sau. Khi kết bài, nói rõ bạn đánh giá thế nào sau khi cân nhắc hai mặt. Nếu đề hỏi thêm “Why?”, nhớ giải thích cả nguyên nhân của xu hướng.",
        "Thử ngay: “More people are choosing to work from home. Is this a positive or negative development?” Viết ba câu: nêu một lợi ích, một bất lợi và đánh giá của bạn. Gạch chân cụm từ cho thấy bạn đánh giá xu hướng này ra sao, thay vì chỉ kể hai mặt."
      ],
      examples: [
        { kind: 'model', text: 'In some nations, an increasing number of people are choosing to live by themselves. I personally believe that this trend has both benefits and drawbacks.', vi: 'Mở bài.' },
        { kind: 'model', text: 'There are two major disadvantages of the rise in one-person households. The first drawback is that people who decide to live alone may experience feelings of loneliness, isolation and worry because they live without the daily support from their family. Elderly people and the divorced are a case in point. These groups are more at risk of depression, which is becoming an increasingly severe problem in society. Another drawback is that the safety of people living alone could be at risk since there would be no one to help them out of a dangerous situation. If a person had a heart attack or any other sudden illness, there would be no one to discover him and take him to the hospital.', vi: 'Thân bài 1: nhược điểm.' },
        { kind: 'model', text: 'Despite the negatives mentioned above, living alone brings a wide range of benefits. Firstly, people who choose to live alone may become more independent and self-reliant than those who live with family members. This is because they may need to learn to pay bills, manage their budget and take care of themselves. Secondly, living alone can provide inner peace and the freedom to design their own lives. They can create their own rules and make their own decisions without worrying about other people\'s opinions. A person living alone, for instance, is free to decorate his own room in his favourite way and do whatever he wants to do.', vi: 'Thân bài 2: lợi ích.' },
        { kind: 'model', text: 'In conclusion, in my opinion, the increase in one-person households has both beneficial and detrimental effects.', vi: 'Kết luận.' },
        { kind: 'bad', text: 'If a person has a heart attack, there would be no one to take him to the hospital.', vi: 'Câu điều kiện loại 2 lệch thì: If a person had a heart attack, there would be no one...' }
      ],
      practice: {
        type: 'essay', taskType: 'task2', promptId: 't2-10',
        task: 'Viết trọn bài theo dàn mẫu của cô. Phần "tích cực hay tiêu cực" chọn hướng vừa có lợi vừa có hại: thân bài 1 viết 2 nhược điểm (The first drawback is that... Another drawback is that...), thân bài 2 viết lợi ích (Despite the negatives mentioned above,...). Đề này hỏi thêm "vì sao", hãy nêu ngắn nguyên nhân ngay trong mở bài hoặc đầu thân bài 1.'
      }
    },
    {
      id: 'hw26', video: 26, unit: 'Task 2: Advantages outweigh', minutes: 28,
      title: 'Dạng Advantages outweigh disadvantages',
      goal: 'Viết bài "lợi ích có lớn hơn bất lợi không": thân bài 1 nêu bất lợi, thân bài 2 nêu lợi ích lớn hơn, mỗi ý có ví dụ cụ thể.',
      points: [
        "“Do the advantages outweigh the disadvantages?” hỏi liệu lợi ích có đáng kể hơn bất lợi hay không. Hai lợi ích nhỏ chưa chắc đã bù được một hậu quả lớn. Hãy chọn tiêu chí so sánh: tác động kéo dài bao lâu, ảnh hưởng tới ai hoặc có dễ khắc phục không.",
        "Ở mở bài, nói rõ bên nào nặng ký hơn. Có thể trình bày bất lợi trước, sau đó giải thích lợi ích và so sánh trực tiếp. Nếu nghiêng về bất lợi, làm ngược lại.",
        "Ví dụ: “A coding club can mean extra screen time for children. However, if sessions are short and supervised, I believe the lasting benefit of learning to solve problems outweighs this limited increase in screen time.”",
        "Câu sau cho biết vì sao tác giả coi lợi ích lớn hơn: thời gian nhìn màn hình có thể giới hạn, còn kỹ năng giải quyết vấn đề dùng được lâu dài. Chú ý thứ tự: “A outweighs B” nghĩa là A đáng kể hơn B.",
        "Thử ngay: “Some cities are replacing parking spaces with cycle lanes. Do the advantages outweigh the disadvantages?” Viết ba câu: nêu một bất lợi, một lợi ích và lý do bạn coi một bên quan trọng hơn. Nếu bỏ từ “outweigh”, người đọc còn hiểu vì sao bạn chọn bên đó không?"
      ],
      examples: [
        { kind: 'model', text: 'Novel technological developments have altered how children spend their leisure time. Despite some obvious disadvantages of this trend, I believe that these are outweighed by the advantages.', vi: 'Mở bài.' },
        { kind: 'model', text: 'On the one hand, there are a number of major drawbacks when children spend too much time playing with technological devices. The first drawback is that this trend would have an adverse impact on their health. Children who devote a large amount of their time to video games or screen time activities are more likely to suffer from various health problems such as eye strain, short-sightedness or obesity. Another negative effect is that more time spent on online entertainment activities means less time for other social activities. Children tend to play electronic games or browse the Internet instead of hanging out with their peers. This would lead to social isolation, which seriously affects their later lives.', vi: 'Thân bài 1: bất lợi.' },
        { kind: 'model', text: 'On the other hand, I believe that the benefits are more significant than such disadvantages. Firstly, new technologies help kids enrich their knowledge and learn a wide range of valuable skills. My young niece, for example, knows more about animals and their natural habitats by watching the Discovery Channel on her iPad. Secondly, hi-tech gadgets stimulate children\'s creativity and imagination. A child, for instance, could learn to conduct simple experiments by watching educational programmes like Minute Earth or Best of Science. Finally, children have more opportunities to make friends from all over the world by using social networking sites such as Facebook, Twitter or Instagram.', vi: 'Thân bài 2: lợi ích.' },
        { kind: 'model', text: 'In conclusion, I would argue that the appearance of new technological improvements brings more benefits than drawbacks.', vi: 'Kết luận.' },
        { kind: 'bad', text: 'Children tend to play electronic games instead of hang out with their peers.', vi: 'Sau instead of dùng V-ing: instead of hanging out with their peers.' }
      ],
      practice: {
        type: 'essay', taskType: 'task2', promptId: 't2-23',
        task: 'Viết trọn bài theo dàn mẫu: mở bài 2 câu (Despite some obvious disadvantages of this..., I believe that these are outweighed by the advantages), thân bài 1 nêu 2 bất lợi, thân bài 2 nêu 2–3 lợi ích có ví dụ cụ thể, kết luận 1 câu.'
      }
    },
    {
      id: 'hw27', video: 27, unit: 'Task 2: 2-part question', minutes: 29,
      title: 'Dạng 2-part question (đề có 2 câu hỏi)',
      goal: 'Viết bài cho đề có 2 câu hỏi: mở bài trả lời ngắn cả 2, mỗi thân bài trả lời đầy đủ 1 câu hỏi, không bỏ sót vế nào.',
      points: [
        "Với đề có hai câu hỏi, ghi nháp 1 và 2 rồi viết một câu trả lời ngắn cho mỗi câu. Kiểm tra thêm chữ “and”: đôi khi ngay trong câu thứ nhất đã có hai nội dung cần bàn.",
        "Ví dụ: “How have family size and the roles of parents changed? Are these changes positive?” → “In some households, parents are raising fewer children and sharing childcare more evenly. I see these changes as positive because they can give each parent more time with each child.”",
        "“Fewer children” trả lời phần quy mô gia đình, “sharing childcare” trả lời phần vai trò cha mẹ. Câu tiếp theo đánh giá hai thay đổi. Chỉ viết về số con sẽ bỏ sót một nửa câu hỏi đầu tiên.",
        "Khi viết cả bài, dùng đoạn thân bài thứ nhất để phát triển câu trả lời 1, đoạn thứ hai để phát triển câu trả lời 2. Nếu đoạn sau đánh giá thay đổi, nhớ đánh giá đúng những thay đổi đã nêu ở đoạn trước.",
        "Thử ngay: “How has online shopping changed the way people choose and pay for goods? Are these changes beneficial?” Viết ba câu: một câu về cách chọn, một câu về cách trả tiền, một câu đánh giá kèm lý do. So lại với ba từ “choose”, “pay” và “beneficial”."
      ],
      examples: [
        { kind: 'model', text: 'In the past few decades, the structure of a family and the responsibilities of its members have altered greatly. There are some important changes that have taken place, and I believe that these changes have both benefits and drawbacks.', vi: 'Mở bài.' },
        { kind: 'model', text: 'Families at present have undergone two main changes compared to the past. In terms of family size, a few decades ago, there were normally three or four generations living under the same roof. These days, however, nuclear families and one-person households are becoming increasingly popular. The cost of living has risen considerably, and this prevents people from having too many children. Regarding the responsibilities of family members, fathers traditionally took on the role of the primary breadwinner, while the job of homemaker was done by mothers. Many women in today\'s society have the opportunity to gain qualifications and pursue their own careers, and family financial burdens are now shared by both fathers and mothers.', vi: 'Thân bài 1: trả lời câu hỏi 1 (cả 2 vế).' },
        { kind: 'model', text: 'In my opinion, those changes have both positive and negative consequences. The major benefit is that children of small families are given better education opportunities. Many children have the chance to study abroad and gain international qualifications, which would ensure them a better job after graduation. However, working parents are now too busy to take care of their offspring. Without parental care and guidance, children may suffer from various problems, ranging from loneliness to bad behaviour. Some children even engage in criminal activities such as illegal drug use or unlawful gambling, which may ruin their future.', vi: 'Thân bài 2: trả lời câu hỏi 2.' },
        { kind: 'model', text: 'In conclusion, there are several changes in family structure and the role of its members, and I would argue that these changes are both beneficial and detrimental.', vi: 'Kết luận.' },
        { kind: 'bad', text: 'Families at present have undergone two main differences.', vi: 'undergo đi với changes: have undergone two main changes.' }
      ],
      practice: {
        type: 'essay', taskType: 'task2', promptId: 't2-24',
        task: 'Viết trọn bài cho đề 2 câu hỏi: mở bài 2 câu (câu 2 trả lời ngắn cả 2 câu hỏi), thân bài 1 trả lời câu hỏi 1, thân bài 2 trả lời câu hỏi 2, kết bài paraphrase lại mở bài. Kiểm tra lại xem đã trả lời đủ mọi vế của đề chưa.'
      }
    },
    {
      id: 'hw28', video: 28, unit: 'Task 2: Cấu trúc quan trọng', minutes: 24,
      title: 'Những cấu trúc quan trọng trong Writing Task 2',
      goal: 'Viết cùng một ý bằng nhiều cấu trúc khác nhau: nguyên nhân, giải pháp không dùng should, ảnh hưởng tốt và xấu.',
      points: [
        "Muốn viết lại câu mà không đổi nghĩa, trước hết xác định đâu là nguyên nhân A, đâu là kết quả B. “A results in B” đi từ nguyên nhân tới kết quả. “B results from A” đi theo chiều ngược lại. “B is caused by A” cũng đặt kết quả lên đầu.",
        "Ví dụ: “A shortage of buses can result in longer waits.” → “Longer waits can result from a shortage of buses.” Cả hai câu đều nói thiếu xe có thể khiến khách chờ lâu; giữ “can” để không biến một khả năng thành điều chắc chắn.",
        "Để nói về tác động, chọn động từ “affect” hoặc danh từ “effect”: “Noise can affect sleep” và “Noise can have a negative effect on sleep”. Muốn nhấn mạnh lợi ích, có thể dùng “have a positive effect on”.",
        "Đề xuất giải pháp không nhất thiết phải dùng “should”. Thử “One solution is for schools to start later.” Sau “for” là người thực hiện; sau “to” là động từ nguyên mẫu. Chỉ dùng “It is necessary for…” khi thực sự muốn nói biện pháp đó là cần thiết.",
        "Thử ngay: Viết lại “Late-night deliveries can result in noise complaints” bằng “result from”. Sau đó viết một câu dùng “One solution is for…” để đề xuất cách giảm tiếng ồn. Tự kiểm: đã giữ đúng chiều nguyên nhân, giữ “can” và nêu rõ ai thực hiện chưa?"
      ],
      examples: [
        { kind: 'model', text: 'Deforestation causes global warming. / Deforestation leads to global warming. / Deforestation results in global warming. / Deforestation contributes to global warming.', vi: 'A gây ra B: 4 cách.' },
        { kind: 'model', text: 'Global warming is caused by increased carbon dioxide in the atmosphere. / Global warming results from increased carbon dioxide in the atmosphere.', vi: 'B do A gây ra.' },
        { kind: 'model', text: 'One of the primary reasons for global warming is deforestation. / One of the main causes of global warming is forest clearance.', vi: 'Một trong những nguyên nhân chính.' },
        { kind: 'model', text: 'It is necessary for the government to spend more money on education. / One of the most effective solutions to tackle this problem would be for the government to spend more money on education. / More money should be spent on education.', vi: 'Giải pháp: 3 cách thay should.' },
        { kind: 'model', text: 'Smoking has an adverse effect on health. / Smoking negatively affects health.', vi: 'Ảnh hưởng xấu.' },
        { kind: 'model', text: 'Technological advances have a beneficial effect on our lives. / Technological advances positively affect our lives.', vi: 'Ảnh hưởng tốt.' },
        { kind: 'bad', text: 'One of the most effective solution to tackle this problem would be for the government to spend more money on education.', vi: 'One of + danh từ số nhiều: one of the most effective solutions.' },
        { kind: 'bad', text: 'Smoking has a negative affect on health.', vi: 'Danh từ là effect; affect là động từ (Smoking negatively affects health).' }
      ],
      practice: {
        type: 'write', rows: 8,
        task: 'Viết lại mỗi câu dưới đây theo 2 cách khác, dùng đúng cấu trúc trong bài và giữ nguyên nghĩa.',
        items: ['Fast food causes obesity in children. (viết lại bằng: B do A gây ra; Một trong những nguyên nhân chính)', 'The government should build more public parks. (viết lại bằng: It is necessary for...; One of the most effective solutions...)', 'Social media has a negative effect on teenagers\' sleep. (đổi từ đồng nghĩa; dùng affect)', 'Regular exercise has a positive effect on mental health. (đổi từ đồng nghĩa; dùng affect)'],
        check: 'only the structures taught: cause / lead to / result in / contribute to; is caused by / results from; One of the primary reasons for / causes of; It is necessary for sb to V; One of the most effective solutions to tackle this problem would be for sb to V; passive "should be + V3"; has a negative / an adverse / a harmful / a detrimental effect on; negatively / adversely affects; has a positive / beneficial effect on; positively affects. Check subject–verb agreement, "effect" (noun) vs "affect" (verb), "for" after reasons and "of" after causes, a/an, and that every rewrite keeps the original meaning. Point out errors and give corrected sentences.'
      }
    },
    {
      id: 'hw29', video: 29, unit: 'Task 2: Agree or Disagree', minutes: 31,
      title: 'Dạng Agree or Disagree (không đồng ý hoàn toàn)',
      goal: 'Viết bài không đồng ý hoàn toàn: tách nhận định của đề thành từng phần, mỗi thân bài phản bác một phần bằng 2 lý do có ví dụ.',
      points: [
        "Khi hoàn toàn phản đối, xác định chính xác kết luận bạn bác bỏ và lý do đề dùng để bảo vệ nó. Chẳng hạn, “Nên cấm mọi quảng cáo vì quảng cáo vô ích” gồm một đề xuất và một nhận định. Hãy xử lý cả hai.",
        "Trong đoạn đầu, giải thích vì sao lệnh cấm toàn diện có thể gây bất lợi. Sang đoạn sau, nêu một trường hợp quảng cáo thực sự có ích. Một ví dụ cụ thể đủ để bác bỏ chữ “mọi”; bạn không cần chứng minh tất cả quảng cáo đều tốt.",
        "Ví dụ: “I completely disagree with a blanket ban on advertising. A new café, for instance, may rely on local adverts to reach its first customers. An advert that lists prices also helps customers compare options before they visit.”",
        "“A blanket ban” là lệnh cấm không chừa trường hợp nào. Hai câu sau nhìn từ phía quán và phía khách. Khi đề còn nói quảng cáo có thể gây hại, hãy giải thích vì sao xử lý quảng cáo sai lệch phù hợp hơn cấm tất cả.",
        "Thử ngay: “All homework should be abolished because it serves no purpose. To what extent do you agree or disagree?” Viết ba câu theo hướng phản đối: bác đề xuất, nêu một hậu quả nếu bỏ hết bài tập, rồi cho một ví dụ về bài tập có ích. Bạn đã trả lời cả “all” và “no purpose” chưa?"
      ],
      examples: [
        { kind: 'model', text: 'Some people believe that a complete prohibition on all kinds of advertising would benefit society because it is totally useless and can even cause a lot of damage. I totally disagree with this point of view.', vi: 'Mở bài.' },
        { kind: 'model', text: 'I believe that society would suffer a great deal if all forms of advertising were made illegal. The first reason is that the advertising industry creates a range of job opportunities for many people. A complete ban on this industry means that millions of people would have to face unemployment, which would have a severe impact on their lives. Another reason is that the advertising industry makes significant contributions to the development of any nation. Therefore, the government would lose a huge amount of tax revenue from advertising agencies if they did not issue these companies with a business licence.', vi: 'Thân bài 1: phản bác phần 1.' },
        { kind: 'model', text: 'I also think that advertising brings a wide range of benefits to society without causing any harm. This can be explained by the fact that advertisements provide people with information about products or services so that they can make better shopping choices. For example, by watching TV commercials about different brands of shampoo products, I can choose the one that works best for me. Moreover, advertising could help enrich people\'s knowledge about various aspects of life. My nephew, for instance, knows a lot about technological devices such as smartphones or iPads because he watches many adverts about digital gadgets.', vi: 'Thân bài 2: phản bác phần 2.' },
        { kind: 'model', text: 'In conclusion, for the reasons mentioned above, I would argue that a total ban on advertising would have an adverse effect on society because it serves many useful purposes and does not harm anybody.', vi: 'Kết luận.' },
        { kind: 'bad', text: 'The advertising industry makes significant contributions to the development of any nations.', vi: 'any + danh từ số ít: any nation (hoặc all nations).' }
      ],
      practice: {
        type: 'essay', taskType: 'task2', promptId: 't2-18',
        task: 'Viết trọn bài theo hướng không đồng ý hoàn toàn: mở bài kết thúc bằng I totally disagree with this point of view; tách nhận định của đề thành 2 phần, mỗi thân bài phản bác 1 phần bằng câu giới thiệu + 2 lý do có ví dụ; kết luận In conclusion, for the reasons mentioned above, I would argue that...'
      }
    },
    {
      id: 'hw30', video: 30, unit: 'Task 2: Agree or Disagree', minutes: 27,
      title: 'Dạng Agree or Disagree (đồng ý một phần)',
      goal: 'Viết bài đồng ý một phần: thân bài 1 nói vì sao bạn đồng ý một phần, thân bài 2 nêu ý kiến riêng mà bạn cho là tốt hơn.',
      points: [
        "Đồng ý một phần nghĩa là chỉ rõ bạn chấp nhận điều gì và dừng ở đâu. Với nhận định “Tăng giá nhiên liệu là cách tốt nhất để giảm ô nhiễm”, bạn có thể đồng ý rằng biện pháp này có ích nhưng không cho rằng nó tốt nhất.",
        "Ví dụ: “While higher fuel prices may discourage some people from driving, I believe reliable public transport is a more effective way to reduce car use.”",
        "“While” mở đầu phần bạn thừa nhận; sau dấu phẩy là quan điểm chính. Ở thân bài đầu, giải thích vì sao chi phí cao có thể khiến một số người bớt lái xe. Sang đoạn sau, xét những người vẫn phải đi làm nhưng không có tuyến xe buýt phù hợp.",
        "Để bảo vệ lựa chọn, giải thích vì sao biện pháp thay thế khắc phục được hạn chế vừa nêu. Với ví dụ này, một tuyến xe đúng giờ giúp người đi làm có lựa chọn khác ngoài ô tô. Kết bài giữ nguyên mức độ đồng ý, đừng đổi thành phản đối hoàn toàn.",
        "Thử ngay: “The best way to help students learn is to reduce class sizes. To what extent do you agree or disagree?” Viết ba câu: thừa nhận một lợi ích của lớp ít người, nêu một giới hạn, rồi đề xuất cách bạn thấy hiệu quả hơn và giải thích vì sao. Bạn đã trả lời chữ “best” chưa?"
      ],
      examples: [
        { kind: 'model', text: 'It is believed that the most effective solution to combat environmental issues is to raise fuel prices. While I accept that this measure could have some effects in the short run, I believe that raising people\'s environmental awareness is by far the best approach to deal with these problems.', vi: 'Mở bài.' },
        { kind: 'model', text: 'On the one hand, I think that increasing fuel costs such as petrol, oil and natural gas could help address some of the world\'s environmental problems nowadays. Industries, especially power plants, might find alternative energy sources such as nuclear or renewables to replace fossil fuels. This would lead to fewer greenhouse gases and emissions released into the atmosphere, mitigating global warming and air pollution. Another point that needs to be mentioned is that rising fuel prices mean that commuting costs would rapidly climb. People might take public transport, carpool or cycle to work rather than use their private vehicles. This could also help reduce the amount of exhaust fumes released into the environment.', vi: 'Thân bài 1: vì sao đồng ý một phần.' },
        { kind: 'model', text: 'On the other hand, I personally believe that this is not the best solution to various environmental issues facing the world today. This is because in recent years, the cost of fuel has grown enormously, but the number of private cars has still increased at alarming rates. Therefore, I think that in order to properly solve environmental problems, we need to increase public awareness about the importance of protecting the earth. When everyone is fully aware of this, they would be willing to take action to tackle environmental pollution and other related issues.', vi: 'Thân bài 2: ý kiến riêng.' },
        { kind: 'model', text: 'In conclusion, although increasing fuel costs could somewhat contribute to environmental protection, it seems to me that raising people\'s awareness of environmental protection is by far the most practical solution.', vi: 'Kết luận.' },
        { kind: 'bad', text: 'This would lead to less greenhouse gases.', vi: 'gases đếm được nên dùng fewer: fewer greenhouse gases.' }
      ],
      practice: {
        type: 'essay', taskType: 'task2', promptId: 't2-19',
        task: 'Viết trọn bài theo hướng đồng ý một phần: mở bài có While I accept that..., I also believe that...; thân bài 1 (On the one hand) nói vì sao bạn đồng ý một phần; thân bài 2 (On the other hand) nêu ý kiến riêng và lý do; kết luận Although..., it seems to me that...'
      }
    }
  ],
  speaking: [
    {
      id: 'hs01', video: 1, unit: 'Tổng quan Speaking', minutes: 20,
      title: 'Giới thiệu kỳ thi IELTS Speaking và cách học khóa học',
      goal: 'Biết cấu trúc 3 phần thi, 4 tiêu chí chấm, những gì xảy ra trong phòng thi và cách tự học khóa này.',
      points: [
        "Bạn sẽ nói chuyện với giám khảo trong 11–14 phút. Lúc chào hỏi và xác nhận họ tên, cứ trả lời ngắn gọn. Khi được hỏi về cuộc sống của mình, hãy thêm một chi tiết để người nghe hiểu bạn hơn.",
        "Part 1 (4–5 phút) là hỏi đáp về những chuyện quen thuộc. Sang Part 2, bạn có 1 phút ghi ý theo thẻ đề, rồi tự nói 1–2 phút. Part 3 (4–5 phút) mở rộng chủ đề đó thành các câu hỏi cần giải thích hoặc so sánh.",
        "Ví dụ: “Where do you study best?” → “I study best in the library. At home, I keep getting distracted by my phone.” Câu đầu trả lời ở đâu; câu sau cho biết vì sao bạn chọn chỗ đó.",
        "Cùng chủ đề học tập, Part 2 có thể yêu cầu kể về một nơi bạn thích học. Sang Part 3, nếu được hỏi vì sao sinh viên cần thư viện, hãy nghĩ đến cả những bạn không có chỗ học yên tĩnh ở nhà.",
        "Cả bài được đánh giá qua bốn mặt: nói có trôi chảy và dễ theo dõi không, dùng từ có đúng ý không, cấu trúc câu có đa dạng và chính xác không, phát âm có dễ nghe không. Không cần bắt chước một giọng cụ thể.",
        "Thử ngay: Trả lời lại câu hỏi trên, đổi địa điểm và lý do. Nghe lại xem có chỗ nào phải đoán ý không. Ghi một cụm bạn muốn dùng lại, rồi hôm sau thử nói mà không nhìn mẫu."
      ],
      examples: [
        { kind: 'model', text: 'Good afternoon. I\'m fine, thanks. And you?', vi: 'Chào và trả lời "How are you?" đơn giản.' },
        { kind: 'model', text: 'My full name is Nguyen Van An, but you can call me An.', vi: 'Trả lời "What\'s your full name?"' },
        { kind: 'model', text: 'Yes, sure. Here you are.', vi: 'Khi giám khảo hỏi "Can I see your identification, please?"' },
        { kind: 'note', say: false, text: 'Now, in this first part of the test, I\'m going to ask you some questions about yourself. Let\'s talk about... → chuyển từ xác nhận thông tin sang câu hỏi về bạn.' }
      ],
      practice: {
        type: 'speak',
        task: 'Tập phần mở đầu phòng thi: nói đuổi các câu mẫu, rồi trả lời các câu hỏi như thật. Phần mở đầu chỉ cần ngắn gọn, tự nhiên.',
        shadow: [
          'Good morning. I\'m great, thanks. And you?',
          'My full name is Tran Thi Mai, but you can call me Mai.',
          'Yes, sure. Here you are.'
        ],
        questions: [
          { part: 1, q: 'How are you today?', vi: 'Hôm nay bạn thế nào?' },
          { part: 1, q: 'What\'s your full name?', vi: 'Họ tên đầy đủ của bạn là gì?' },
          { part: 1, q: 'Can I see your identification, please?', vi: 'Cho tôi xem giấy tờ tuỳ thân của bạn được không?' }
        ]
      }
    },
    {
      id: 'hs02', video: 2, unit: 'Part 1: Nền tảng lý do', minutes: 30,
      title: 'Bảng lý do thích và không thích',
      goal: 'Có sẵn một bảng lý do giải trí, giáo dục, sức khoẻ để giải thích "tại sao" cho hầu hết câu hỏi Speaking.',
      points: [
        "Khi bí lý do, hãy nghĩ đến lần gần nhất bạn làm việc đó. Sau khi làm xong, tâm trạng, kỹ năng hay sức khỏe của bạn thay đổi thế nào? Chọn một thay đổi dễ kể nhất.",
        "Muốn nói về thư giãn, dùng “clear my head” (để đầu óc nhẹ nhõm hơn). Nếu học được cách làm gì, dùng “learn how to…”; nếu muốn nói về vận động, thử “keep fit” (giữ dáng, duy trì thể lực).",
        "Ví dụ: “I like walking home after class. It helps me clear my head before I start my homework.” Chi tiết “trước khi làm bài tập” cho thấy đi bộ giúp bạn lúc nào, thay vì chỉ nói chung chung là “tốt”.",
        "Nếu không thích, gọi tên điều gây khó chịu rồi nói nó ảnh hưởng đến bạn ra sao: “I don’t enjoy running in the heat. It makes me feel dizzy.” Người nói thấy chóng mặt khi chạy dưới trời nóng.",
        "Thử ngay: Chọn một việc bạn thích và một việc bạn ngại làm. Nói mỗi việc thành hai câu. Sau “It helps me…” dùng động từ như “relax”; sau “It makes me feel…” dùng tính từ như “tired”."
      ],
      examples: [
        { kind: 'model', text: 'I think people like gardening because it\'s a great way to relax. Being in nature helps you temporarily forget all the pressures or worries from your daily life.' },
        { kind: 'model', text: 'Yes, because it helps me learn various skills. For example, by reading books about finance and banking, I learn how to manage my money better and set personal financial goals.' },
        { kind: 'model', text: 'Yes, because it\'s a great way to burn excess calories, maintain a healthy weight, and prevent various health problems such as high blood pressure, stroke, heart attack or even cancer.' },
        { kind: 'model', text: 'I don\'t like working overtime because it makes me exhausted.' },
        { kind: 'model', text: 'No, because it doesn\'t give me the chance to challenge myself.' },
        { kind: 'bad', text: 'It doesn\'t gives me the chance to learn new skills.', vi: 'Sau doesn\'t dùng động từ nguyên mẫu: give.' }
      ],
      practice: {
        type: 'speak',
        task: 'Trả lời từng câu trong 2–3 câu: Yes/No + lý do lấy từ bảng (giải trí, giáo dục hoặc sức khoẻ) + giải thích thêm. Mỗi câu thử một khung khác nhau (It helps me / It\'s a great way to / It gives me the chance to / It makes me...).',
        shadow: [
          'It helps me unwind and recharge my batteries.',
          'It\'s a great way to widen my horizons and enrich my knowledge.',
          'It gives me the chance to meet people from all walks of life.',
          'I don\'t like it because I have to deal with the same tasks every day.'
        ],
        questions: [
          { part: 1, q: 'Do you like reading?', vi: 'Bạn có thích đọc sách không?' },
          { part: 1, q: 'Do you like playing sports?', vi: 'Bạn có thích chơi thể thao không?' },
          { part: 1, q: 'Do you like your job or your studies?', vi: 'Bạn có thích công việc hoặc việc học của mình không?' },
          { part: 1, q: 'Why do some people like travelling?', vi: 'Tại sao một số người thích đi du lịch?' }
        ]
      }
    },
    {
      id: 'hs03', video: 3, unit: 'Part 1: Do you like X?', minutes: 20,
      title: 'Dạng câu hỏi Do you like X?',
      goal: 'Trả lời Do you like X? bằng câu mở đầu Yes/No đa dạng cộng lý do từ bảng lý do thích và không thích.',
      points: [
        "“Do you like…?” hỏi bạn có thích không. Nêu thái độ trước, rồi kể điều khiến bạn thích hoặc ngại. “Yes, I do” và “Not really” đều là những câu mở đầu tự nhiên.",
        "Khi nói về hoạt động, có thể dùng “I enjoy cooking” hoặc “I’m keen on cooking”. Nếu nói về một thứ, dùng “I’m a big fan of jazz”. Muốn nói không thích lắm, thêm “not”: “I’m not a big fan of jazz.”",
        "Ví dụ: “Do you like cooking?” → “Yes, I do. I enjoy cooking because I can make dishes just the way I like them.” Bạn thích nấu vì có thể nêm nếm đúng ý mình.",
        "Sau “because” là một mệnh đề có chủ ngữ và động từ: “because I can choose the ingredients”. Sau “because of” chỉ cần một cụm danh từ: “because of the fresh ingredients”. Tránh ghép thành “because of I can…”.",
        "Thử ngay: Trả lời “Do you like crowded cafés?” theo cả hai hướng. Chọn một câu rồi đổi lý do từ “because it’s noisy” sang “because of the noise”."
      ],
      examples: [
        { kind: 'model', text: 'Yes, definitely. I really love travelling because it gives me the chance to meet different people and explore different cultures and traditions. I also get the opportunity to learn various skills such as problem-solving or money management skills.' },
        { kind: 'model', text: 'No, definitely not, because it\'s not good for my health. Consuming too much fast food can lead to various health problems such as diabetes, heart attack, high blood pressure or even cancer.' },
        { kind: 'model', text: 'Yes, absolutely. I\'m a big fan of music. This is because listening to music helps me relax, unwind and temporarily forget all the pressures from my work.' },
        { kind: 'model', text: 'Yes, definitely, because it\'s a great way to keep fit and stay healthy. It also helps me strengthen my muscles, burn excess calories and maintain a healthy weight.' },
        { kind: 'model', text: 'Well, not really, because my job is quite boring. It doesn\'t give me the chance to try anything new. I have to deal with the same tasks and the same clients every day.' },
        { kind: 'bad', text: 'I don\'t like fast food because of it is unhealthy.', vi: 'because of + cụm danh từ: because of its harmful effects on my health; hoặc because it is unhealthy.' }
      ],
      practice: {
        type: 'speak',
        task: 'Trả lời mỗi câu trong 2–3 câu: câu mở đầu Yes/No (không lặp lại like) + lý do bằng because/this is because + giải thích thêm từ bảng lý do.',
        shadow: [
          'Yes, absolutely. I\'m a big fan of music.',
          'No, definitely not, because of its harmful effects on my health.',
          'Watching movies is a great way to relax.'
        ],
        questions: [
          { part: 1, q: 'Do you like music?', vi: 'Bạn có thích âm nhạc không?' },
          { part: 1, q: 'Do you like fast food?', vi: 'Bạn có thích đồ ăn nhanh không?' },
          { part: 1, q: 'Do you like travelling?', vi: 'Bạn có thích đi du lịch không?' },
          { part: 1, q: 'Do you like your job?', vi: 'Bạn có thích công việc của mình không?' }
        ]
      }
    },
    {
      id: 'hs04', video: 4, unit: 'Part 1: Do you like X?', minutes: 17,
      title: 'Chiến thuật Favourite và Hardly ever',
      goal: 'Có phương án dự phòng để kéo dài câu trả lời Yes/No khi không nghĩ ra lý do.',
      points: [
        "Nếu nghe “Do you like…?” mà chưa nghĩ ra lý do, hãy kể một thói quen. Khi thích, chọn thứ mình thích nhất trong nhóm đó. Khi không thích, kể việc mình thường làm thay thế.",
        "Ví dụ: “Do you like sport?” → “Yes. My favourite sport is badminton. I play with my flatmate on Friday evenings.” Từ một chủ đề rộng, bạn đã thu hẹp thành một môn, một người chơi cùng và một thời điểm.",
        "Nếu không thích: “Not really. I hardly ever watch football. I’d rather play it with friends.” Bạn hầu như không xem bóng đá vì thích tự đá hơn. “Hardly ever” đã có nghĩa là rất hiếm khi, không thêm “don’t”.",
        "Nhớ phân biệt sở thích với tần suất. Nếu rất thích nhưng không có thời gian, bạn vẫn có thể nói “I love it, but I hardly ever get the chance.”",
        "Thử ngay: Với “Do you like watching films?”, nói một lần theo hướng phim yêu thích và một lần theo hướng ít xem, thích làm gì khác. Mỗi lần thêm một chi tiết thật."
      ],
      examples: [
        { kind: 'model', text: 'Yes, definitely. I love playing sports. My favourite sport is badminton. I usually play badminton with my brother at the weekend at a sports centre near where I live.' },
        { kind: 'model', text: 'Yes, absolutely. My favourite country is South Korea. I would visit this country with my friends one day in the future.' },
        { kind: 'model', text: 'No, not really. I hardly ever read books about start-ups, entrepreneurship or things like that. I prefer novels or literature books rather than business books.' },
        { kind: 'model', text: 'No, not really. I hardly ever listen to this kind of music. I prefer pop and country music rather than rock.' },
        { kind: 'bad', text: 'I prefer read novels rather than read business books.', vi: 'Sau prefer và rather than dùng V-ing: I prefer reading novels rather than reading business books.' }
      ],
      practice: {
        type: 'speak',
        task: 'Câu Yes thì dùng Favourite + ví dụ who/when/where; câu No thì dùng I hardly ever... + I prefer... rather than... Không dùng lý do trong bảng, chỉ dùng 2 chiến thuật này.',
        shadow: [
          'My favourite sport is badminton.',
          'I would visit this country with my friends one day in the future.',
          'I hardly ever listen to this kind of music.',
          'I prefer pop music rather than rock.'
        ],
        questions: [
          { part: 1, q: 'Do you like watching films?', vi: 'Bạn có thích xem phim không?' },
          { part: 1, q: 'Do you like cooking?', vi: 'Bạn có thích nấu ăn không?' },
          { part: 1, q: 'Do you like classical music?', vi: 'Bạn có thích nhạc cổ điển không?' },
          { part: 1, q: 'Do you like playing computer games?', vi: 'Bạn có thích chơi trò chơi điện tử không?' }
        ]
      }
    },
    {
      id: 'hs05', video: 5, unit: 'Part 1: What kind of X?', minutes: 20,
      title: 'Dạng câu hỏi What kind of X do you like most?',
      goal: 'Trả lời câu hỏi "thích loại nào nhất" bằng câu mở đầu dài, tự nhiên rồi thêm lý do từ bảng lý do.',
      points: [
        "“What kind of…?” hoặc “What type of…?” hỏi về một loại cụ thể. Nếu đề hỏi sách, “I like reading” chưa đủ rõ. Hãy chọn truyện trinh thám, tiểu sử, truyện tranh hoặc một thể loại bạn biết.",
        "Nói thẳng bằng “I like … best”. Nếu bạn thích nhiều loại, mở bằng “If I had to choose, I’d go for…” (nếu phải chọn, mình sẽ chọn…). Sau đó giải thích nét riêng của loại ấy.",
        "Ví dụ: “What kind of books do you like most?” → “I’d go for detective stories. I like trying to solve the mystery before the detective does.” Điểm hấp dẫn ở đây là được tự đoán lời giải, không chỉ là “sách thú vị”.",
        "Đổi chủ đề thì đổi cả lý do: với đồ ăn có thể nói về hương vị, với quần áo nói về cảm giác khi mặc. “Home-cooked food” là đồ ăn nấu ở nhà nói chung; “different foods” là các loại thức ăn khác nhau.",
        "Thử ngay: Trả lời “What kind of music do you like most?” Nêu thể loại, rồi thêm một lúc bạn thường nghe và lý do nó hợp với lúc đó."
      ],
      examples: [
        { kind: 'model', text: 'Well, I love to read all kinds of books, but if I had to choose one, I would opt for business books, because by reading business books, I can learn how to deal with difficult situations more effectively, how to work as a team and how to think more independently.' },
        { kind: 'model', text: 'Well, I love all kinds of movies, but if I had to choose one, it\'d have to be adventure movies. This is because they are so interesting and thrilling. Watching adventure films helps me relax and temporarily forget all the pressures from my daily life.' },
        { kind: 'model', text: 'Well, I love all kinds of music, but if I had to choose one, I would opt for country music. This kind of music is very relaxing, which helps me curb stress very effectively.' },
        { kind: 'model', text: 'Well, I love all kinds of food, but if I had to choose one, I would opt for home-cooked food. This is because I think home-cooked food is much healthier than restaurant food. I try not to eat out too often.' },
        { kind: 'model', text: 'I love shorts and T-shirts most because they are comfortable and easy to wear. I wear them whenever I hang out with my friends. I think they will never be out of fashion. They are always trendy and stylish.' },
        { kind: 'bad', text: 'I love all kinds of music, but if I had to choose one, it will have to be pop music.', vi: 'Sau if I had to... dùng would: it would have to be / I would go for.' }
      ],
      practice: {
        type: 'speak',
        task: 'Trả lời mỗi câu: câu mở đầu "I love all kinds of X, but if I had to choose one, it would have to be... / I would opt for..." + lý do từ bảng lý do + 1 chi tiết (khi nào, với ai). Thử dùng câu ngắn I love... most ở 1 câu.',
        shadow: [
          'I love all kinds of music, but if I had to choose one, I would opt for pop music.',
          'Well, I love all kinds of movies, but if I had to choose one, it\'d have to be adventure movies.',
          'I try not to eat out too often.',
          'They are comfortable and easy to wear.'
        ],
        questions: [
          { part: 1, q: 'What kinds of music do you like most?', vi: 'Bạn thích thể loại nhạc nào nhất?' },
          { part: 1, q: 'What kind of food do you like to eat most?', vi: 'Bạn thích ăn loại đồ ăn nào nhất?' },
          { part: 1, q: 'What types of clothes do you like to wear most?', vi: 'Bạn thích mặc loại quần áo nào nhất?' },
          { part: 1, q: 'What kinds of books do you like to read most?', vi: 'Bạn thích đọc thể loại sách nào nhất?' }
        ]
      }
    },
    {
      id: 'hs06', video: 6, unit: 'Part 1: Do you prefer X or Y?', minutes: 22,
      title: 'Dạng câu hỏi Do you prefer X or Y?',
      goal: 'Chọn một phương án, nêu ưu điểm của cái mình thích (và nhược điểm của cái kia) rồi thêm một ví dụ cụ thể.',
      points: [
        "“Do you prefer X or Y?” yêu cầu chọn giữa hai phương án. Chọn một tiêu chí để so, chẳng hạn thời gian, chi phí hoặc khả năng tập trung. Như vậy lý do của bạn sẽ giải thích được vì sao X hợp hơn Y.",
        "Dùng “I prefer X to Y”. Giữ hai vế cùng dạng: “I prefer tea to coffee” hoặc “I prefer studying alone to studying in a group”. Không dùng “prefer X than Y”.",
        "Ví dụ: “Do you prefer studying in the morning or at night?” → “I prefer studying in the morning. I can finish a chapter before breakfast, whereas at night I keep rereading the same page.”",
        "“Whereas” nối hai điều trái ngược. Đọc xong một chương vào buổi sáng nhưng tối cứ phải đọc lại một trang là cách cho thấy sự khác biệt về mức độ tập trung.",
        "Thử ngay: Chọn nhắn tin hay gọi điện. Dùng “I prefer … to …”, rồi kể một tình huống bạn cần báo tin gấp. Bạn còn chọn cách cũ không? Vì sao?"
      ],
      examples: [
        { kind: 'model', text: 'I prefer sending emails to writing letters because it\'s much faster, while writing letters is more time-consuming. For example, it can take several days or even weeks for the recipients to receive them, whereas it only takes several seconds or so to receive an email.' },
        { kind: 'model', text: 'I prefer watching films in the cinema to watching films at home because it\'s more interesting. I love the feeling of sitting in a comfortable seat, eating popcorn and drinking cola while enjoying the film.' },
        { kind: 'model', text: 'I prefer chatting online to talking on the phone because it\'s more interesting. You can chat with more than one person at the same time, and you can even send photos, videos or funny icons to the people you are chatting with.' },
        { kind: 'model', text: 'I prefer travelling with my friends to travelling on my own because it\'s more interesting if you have someone to share experiences with during your journey, and it\'s much safer when you have someone to help you in case of an emergency.' },
        { kind: 'model', text: 'I prefer studying in the morning because I feel that my brain functions most effectively from 8 am to 11 am. I remember things better during that time of day.' },
        { kind: 'model', text: 'When nutrients are in short supply, the body cannot function normally.', vi: 'Ví dụ về function (v): cơ thể hoạt động.' },
        { kind: 'bad', text: 'I prefer send emails to write letters.', vi: 'Sau prefer và to (hơn là) dùng V-ing: I prefer sending emails to writing letters.' }
      ],
      practice: {
        type: 'speak',
        task: 'Mỗi câu: I prefer X to Y / rather than Y (động từ thêm -ing) + ưu điểm của X, while/whereas + nhược điểm của Y + một ví dụ cụ thể. Thay từ trong câu hỏi bằng từ khác (alone → on my own...).',
        shadow: [
          'I prefer sending emails to writing letters because it\'s much faster.',
          'It only takes several seconds or so to receive an email.',
          'I love the feeling of sitting in a comfortable seat while enjoying the film.',
          'It\'s much safer when you have someone to help you in case of an emergency.'
        ],
        questions: [
          { part: 1, q: 'Do you prefer reading books or watching TV?', vi: 'Bạn thích đọc sách hay xem TV hơn?' },
          { part: 1, q: 'Do you prefer eating at home or eating out?', vi: 'Bạn thích ăn ở nhà hay ăn ngoài hơn?' },
          { part: 1, q: 'Do you prefer living in a city or in the countryside?', vi: 'Bạn thích sống ở thành phố hay nông thôn hơn?' },
          { part: 1, q: 'Do you prefer travelling alone or in a group?', vi: 'Bạn thích đi du lịch một mình hay theo nhóm hơn?' }
        ]
      }
    },
    {
      id: 'hs07', video: 7, unit: 'Part 1: Is X popular?', minutes: 26,
      title: 'Dạng câu hỏi Is X popular in your country?',
      goal: 'Trả lời Có, Không hoặc Còn tuỳ, kèm chi tiết về số lượng hoặc chia trường hợp theo người, thể loại, khu vực.',
      points: [
        "“Is X popular in your country?” hỏi nhiều người có thích hoặc thường làm việc đó không, chứ không chỉ hỏi về bạn. Hãy nghĩ xem bạn thường thấy ai làm việc đó, ở đâu.",
        "Nếu khá phổ biến, dùng “a lot of people…”; nếu ít gặp, dùng “very few people…”. Khi chỉ biết tình hình ở nơi mình sống, nói rõ “where I live”. Đừng tự đặt ra một tỷ lệ phần trăm.",
        "Ví dụ: “Are bikes popular where you live?” → “It depends on the area. I see lots of students cycling around campus, but very few people ride bikes on the main road.”",
        "“It depends on the area” nghĩa là tùy khu vực. Hai nơi trong ví dụ là khuôn viên trường và đường lớn. Bạn cũng có thể so hai nhóm tuổi hoặc hai hoàn cảnh, miễn chúng liên quan đến câu hỏi.",
        "Thử ngay: Trả lời “Is street food popular in your country?” bằng một cảnh bạn nhìn thấy gần trường. Nếu chọn “It depends”, hãy nói rõ tùy điều gì và cho thấy hai trường hợp khác nhau."
      ],
      examples: [
        { kind: 'model', text: 'Yes, they are very popular in Vietnam. I think foreign movies account for about 60 to 70 percent of the total number of movies shown every month.' },
        { kind: 'model', text: 'No, not really. There are not many zoos in Vietnam. There are a few in major cities, but you hardly ever find a zoo in rural areas. My town, for example, doesn\'t have any zoos or wildlife parks or anything like that.' },
        { kind: 'model', text: 'Well, I think it really depends. Men are much more interested in football, while women prefer badminton or jogging, and older people seem to love yoga.', vi: 'jogging = chạy bộ.' },
        { kind: 'model', text: 'I think it depends. Bikes are more popular in rural areas. You can see many rural dwellers commuting by bike on a daily basis, while in major cities like Ho Chi Minh City, the main types of transport are cars and motorbikes.' },
        { kind: 'model', text: 'I think it depends. People who love sweet things usually love chocolate, but those who don\'t like anything sweet, like me for example, can\'t stand the taste of chocolate.' },
        { kind: 'bad', text: 'You can see many rural dwellers commute by bike everyday.', vi: 'can see sb + V-ing: commuting; trạng từ viết tách every day (hoặc on a daily basis).' }
      ],
      practice: {
        type: 'speak',
        task: 'Mỗi câu chọn một hướng (Có, Không hoặc Còn tuỳ), cố dùng đủ cả 3 hướng trong bài. Có/Không thì thêm từ chỉ số lượng; Còn tuỳ thì chia ít nhất 2 nhóm người hoặc 2 khu vực, nối bằng while.',
        shadow: [
          'Yes, they are very popular in Vietnam.',
          'There are a few in major cities, but you hardly ever find a zoo in rural areas.',
          'Well, I think it really depends.',
          'You can see many rural dwellers commuting by bike on a daily basis.'
        ],
        questions: [
          { part: 1, q: 'Is tea popular in your country?', vi: 'Trà có phổ biến ở nước bạn không?' },
          { part: 1, q: 'Are pets popular in your country?', vi: 'Nuôi thú cưng có phổ biến ở nước bạn không?' },
          { part: 1, q: 'Is online shopping popular in your country?', vi: 'Mua sắm trực tuyến có phổ biến ở nước bạn không?' },
          { part: 1, q: 'Are museums popular in your country?', vi: 'Bảo tàng có được nhiều người ghé thăm ở nước bạn không?' }
        ]
      }
    },
    {
      id: 'hs08', video: 8, unit: 'Part 1: What is the best time to do X?', minutes: 25,
      title: 'Dạng câu hỏi What is the best time to do X?',
      goal: 'Nói thời điểm tốt nhất kèm lý do, hoặc trả lời Còn tuỳ (tôi thấy thế này, người khác thấy thế kia), biết kéo dài bằng cách so sánh với thời điểm không tốt.',
      points: [
        "Trước khi chọn thời điểm, nghe xem đề hỏi lúc nào trong ngày (“time of day”) hay mùa, tháng nào trong năm (“time of year”). Nêu thời điểm rồi giải thích vì sao làm việc đó lúc ấy thuận lợi.",
        "Hai cách nói tự nhiên: “Morning is the best time to study” và “Morning is the best time for studying”. Sau “to” dùng động từ nguyên mẫu, sau “for” có thể dùng danh từ hoặc động từ thêm đuôi -ing.",
        "Ví dụ: “What’s the best time of day to go running?” → “For me, it’s just after sunrise. The streets are quiet then, and it’s not too hot yet.” Đường vắng và trời còn mát là hai lý do cụ thể để chọn sáng sớm.",
        "Nếu mỗi người một lịch, nói “It depends on your schedule”, rồi đối chiếu: bạn chạy sáng vì vào học muộn, còn bạn cùng phòng chỉ rảnh sau giờ làm.",
        "Thử ngay: Chọn thời điểm phù hợp để đến thăm quê bạn. Nêu một hoạt động du khách có thể làm lúc ấy và một bất tiện nếu đến vào mùa khác."
      ],
      examples: [
        { kind: 'model', text: 'I think the summer months, which last from April to July, are the greatest time to travel around my country. This is because the weather during these months is hot and sunny, which is very suitable for outdoor activities, such as mountain climbing, camping, fishing or sightseeing.' },
        { kind: 'model', text: 'I think it really depends on people\'s preferences. For me, for example, morning is the ideal time of day to study because I feel that my brain functions most effectively from 8 to 11 am. However, some people think evening is the greatest time to study because they find themselves more focused on their work during this time.' },
        { kind: 'model', text: 'It depends on people\'s schedules and preferences. I feel that evening is the best time to work out because I find myself most energetic during this time. However, some people think early morning is the ideal time to exercise because this is when they find themselves most relaxed. They don\'t have to worry about work or anything like that.' },
        { kind: 'model', text: 'I think the ideal time for rock climbing or mountain biking is the period from June to August. This is because during these months the weather is hot and sunny, making it safer to do these activities. During the rainy season, the ground is very slippery, so it\'s quite dangerous.' },
        { kind: 'model', text: 'It depends on the type of job you are talking about. You can easily find a well-paid job in restaurants, hotels or bars during the summer months because of the dramatic increase in the number of tourists. However, generally speaking, you can find jobs all year round as long as you have the relevant degrees or something to show that you\'re qualified for the job you\'re applying for.' },
        { kind: 'bad', text: 'Evening is the best time to work out because I find me most energetic.', vi: 'find + đại từ phản thân: I find myself most energetic.' }
      ],
      practice: {
        type: 'speak',
        task: 'Trả lời 2 câu theo Hướng 1 (thời điểm + lý do + chi tiết, thêm so sánh với thời điểm không tốt) và 2 câu theo Hướng 2 (It depends on... + For me... However, some people think...). Đổi best thành ideal, greatest, perfect.',
        shadow: [
          'I think the ideal time for camping is the period from June to August.',
          'I find myself most energetic during this time.',
          'It depends on people\'s schedules and preferences.',
          'During the rainy season, the ground is very slippery, so it\'s quite dangerous.'
        ],
        questions: [
          { part: 1, q: 'What is the best time of year to visit your hometown?', vi: 'Thời điểm nào trong năm là tốt nhất để đến thăm quê bạn?' },
          { part: 1, q: 'What is the best time of day to go jogging?', vi: 'Thời điểm nào trong ngày là tốt nhất để chạy bộ?' },
          { part: 1, q: 'What is the best time of day to study?', vi: 'Thời điểm nào trong ngày là tốt nhất để học?' },
          { part: 1, q: 'What is the best time to go shopping?', vi: 'Thời điểm nào là tốt nhất để đi mua sắm?' }
        ]
      }
    },
    {
      id: 'hs09', video: 9, unit: 'Part 1: When was the first/last time?', minutes: 22,
      title: 'Dạng câu hỏi When was the first/last time you did X?',
      goal: 'Nói thời điểm bằng 4 cách (hoặc "không nhớ rõ nhưng đoán là"), rồi kể ngắn chi tiết và cảm nhận.',
      points: [
        "Nghe kỹ “first” (lần đầu) hay “last” (lần gần nhất). Mở bằng một mốc thời gian, rồi kể một chuyện nhỏ xảy ra lần đó. Tập trung vào lần được hỏi, đừng chuyển sang kể thói quen.",
        "Bạn có thể nói “Last Sunday”, “I first tried it when I was ten”, “The last time I went was in June” hoặc “It’s been a year since I last went”. Chọn một cách là đủ.",
        "Ví dụ: “When did you last take a train?” → “About three months ago. I took the night train to Hue and woke up just in time to see the sunrise.” Bạn đi tàu đêm và thức dậy vừa kịp ngắm bình minh.",
        "Không nhớ chính xác? Dùng “I can’t remember exactly, but I think…” rồi ước lượng. Kể việc đã xảy ra bằng thì quá khứ: “take” thành “took”, “wake up” thành “woke up”.",
        "Thử ngay: Kể lần đầu bạn nói tiếng Anh với người lạ. Nêu lúc nào, ở đâu và một cảm giác lúc đó. Sau đó đổi “first” thành “last” và kể một lần khác."
      ],
      examples: [
        { kind: 'model', text: 'Well, as far as I can remember, I first used a computer when I was in Grade 9. My dad bought me a desktop computer for my birthday and I was very excited.' },
        { kind: 'model', text: 'Just two months ago, I went to Dalat City with a group of friends. We spent three days there doing lots of activities, such as sightseeing, camping and mountain climbing. It was an exciting trip, and we had a great time together.' },
        { kind: 'model', text: 'Last month, some of my friends came over to celebrate my 26th birthday. We sang, danced, played music and played some games together. We were all happy and really enjoyed the party.' },
        { kind: 'model', text: 'I can\'t remember exactly, but I guess the first time I spoke with a foreigner was when I was in my second year of university. I remember I could only hold the conversation for five minutes, and then I said goodbye because I didn\'t know what else to talk about. What a shame!' },
        { kind: 'model', text: 'This morning, I got up a bit late, and I was afraid that I would be late for the IELTS exam. So I skipped breakfast, ran for a taxi, and fortunately, I was just on time.' },
        { kind: 'bad', text: 'We spent three days there to do lots of activities.', vi: 'spend + time + V-ing: We spent three days there doing lots of activities.' }
      ],
      practice: {
        type: 'speak',
        task: 'Mỗi câu dùng một cách nói thời điểm khác nhau (có 1 câu mở đầu bằng I can\'t remember exactly, but I guess...), rồi thêm 2 câu chi tiết (ở đâu, với ai, làm gì) và 1 câu cảm nhận.',
        shadow: [
          'As far as I can remember, the first time I used a computer was 10 years ago.',
          'It\'s been 10 years since I first used a computer.',
          'I can\'t remember exactly, but I guess it was when I was in Grade 9.',
          'It was an exciting trip, and we had a great time together.'
        ],
        questions: [
          { part: 1, q: 'When was the last time you watched a film at the cinema?', vi: 'Lần gần nhất bạn xem phim ở rạp là khi nào?' },
          { part: 1, q: 'When was the first time you used a smartphone?', vi: 'Lần đầu bạn dùng điện thoại thông minh là khi nào?' },
          { part: 1, q: 'When did you last visit a museum?', vi: 'Lần gần nhất bạn đến bảo tàng là khi nào?' },
          { part: 1, q: 'When was the last time you did something in a hurry?', vi: 'Lần gần nhất bạn làm việc gì đó vội vã là khi nào?' }
        ]
      }
    },
    {
      id: 'hs10', video: 10, unit: 'Part 1: Did you do X as a child?', minutes: 23,
      title: 'Dạng câu hỏi Did you do X when you were a child?',
      goal: 'Trả lời Có hoặc Không ở thì quá khứ, đổi cách nói "khi còn nhỏ" và thêm chi tiết bằng các cấu trúc find, record, help, encourage.',
      points: [
        "“Did you… when you were a child?” hỏi về tuổi thơ. Trả lời “Yes, I did” hoặc “No, I didn’t”, rồi đưa người nghe về một thời điểm cụ thể như “when I was in primary school” (khi mình học tiểu học).",
        "Khi kể chuyện đã qua, dùng “I helped” hoặc “I sang”. Sau “didn’t” thì động từ trở về dạng gốc: “I didn’t sing”, không phải “I didn’t sang”.",
        "Ví dụ: “Did you help with the housework as a child?” → “Yes, I did. My dad taught me to cook rice when I was eight. After that, I helped him with dinner most evenings.”",
        "Ở đây bạn kể được ai chỉ mình việc gì và thói quen sau đó. “Help someone with something” là giúp ai một việc; “encourage someone to do something” là khuyến khích ai làm gì.",
        "Thử ngay: Hồi nhỏ bạn có thích hát không? Thêm một ký ức cụ thể. Nếu muốn kể cảm giác lúc đó, dùng “I found it fun” (mình thấy vui) hoặc “I found it embarrassing” (mình thấy ngượng)."
      ],
      examples: [
        { kind: 'model', text: 'Yes, I did. My mom told me that when I was three years old, I sang a lot. She even recorded me singing, and we still have the recording at home.' },
        { kind: 'model', text: 'No, not really. When I was a kid, I was not really interested in art because I found it quite boring. I remember I usually felt sleepy during my art lessons, and I got quite low marks in that subject.' },
        { kind: 'model', text: 'No, I didn\'t. When I was little, I spent most of my time playing with dolls. I did listen to some children\'s songs sometimes, but not too often.' },
        { kind: 'model', text: 'Yes, I did. Sometimes I helped my mom with some household chores, like sweeping the floor or doing the dishes. My mom always encouraged me to do that because she wanted me to become more independent and responsible.' },
        { kind: 'model', text: 'Yes, when I was a kid, we met almost every day, because they lived quite near my house, just a 15-minute walk away. They took very good care of me and they taught me a lot.' },
        { kind: 'bad', text: 'They lived just a 15-minutes walk away.', vi: '15-minute là tính từ nên minute không thêm s: a 15-minute walk.' }
      ],
      practice: {
        type: 'speak',
        task: 'Trả lời ở quá khứ đơn: Yes, I did / No, not really + một cách nói "khi còn nhỏ" khác nhau ở mỗi câu + 1–2 câu chi tiết. Thử dùng find it + tính từ, did + V để nhấn mạnh, và encourage sb to V.',
        shadow: [
          'I can\'t remember exactly how old I was, but I was probably about four or five years old.',
          'I found it quite boring.',
          'I did listen to some children\'s songs sometimes, but not too often.',
          'My mom always encouraged me to do that.'
        ],
        questions: [
          { part: 1, q: 'Did you watch a lot of cartoons when you were a child?', vi: 'Hồi nhỏ bạn có xem nhiều phim hoạt hình không?' },
          { part: 1, q: 'Did you like going to school when you were younger?', vi: 'Hồi nhỏ bạn có thích đi học không?' },
          { part: 1, q: 'Did you play any sports when you were a child?', vi: 'Hồi nhỏ bạn có chơi môn thể thao nào không?' },
          { part: 1, q: 'Did you do household work when you were a child?', vi: 'Hồi nhỏ bạn có làm việc nhà không?' }
        ]
      }
    },
    {
      id: 'hs11', video: 11, unit: 'Part 1: Is X suitable for...?', minutes: 22,
      title: 'Dạng câu hỏi Is X suitable for...?',
      goal: 'Trả lời Có, Không hoặc Còn tuỳ cho câu hỏi "có phù hợp không", đưa 1–2 lý do và chia trường hợp bằng If..., then...',
      points: [
        "Khi nghe “Is X suitable for…?” hoặc “Is X appropriate for…?”, hãy xác định hai điều: phù hợp với ai và để làm gì. Ví dụ, một nơi yên tĩnh có thể hợp để học nhưng chưa chắc hợp để tổ chức tiệc.",
        "Nếu câu trả lời rõ ràng, chọn “Yes, I think so” hoặc “I don’t think so” rồi nêu lý do. Nếu còn tùy, dùng “It depends on…” và nói rõ điều kiện làm bạn đổi ý.",
        "Ví dụ: “Are bicycles suitable for young children?” → “It depends on where they ride. A quiet park is fine if an adult is with them, but a busy road is too risky.”",
        "Cùng một chiếc xe, công viên và đường đông lại cho hai kết luận khác nhau. Khi đặt điều kiện, dùng “if” (nếu). Muốn nói “đủ lớn để…”, dùng “old enough to…”, đặt “enough” sau tính từ.",
        "Thử ngay: Quê bạn có phù hợp với sinh viên không? Hãy xét tiền thuê nhà và đường đi học. Nếu câu trả lời là “tùy”, nêu hai trường hợp có kết luận khác nhau."
      ],
      examples: [
        { kind: 'model', text: 'Yes, it would be a great idea because museums need money for their operation and maintenance. Plus, many people want to buy something at the places they visit to give to their loved ones as a gift.' },
        { kind: 'model', text: 'No, I don\'t think so, because there are not many job opportunities in my town. That\'s the reason why many young people leave the town and move to major cities in search of a better job.' },
        { kind: 'model', text: 'Well, I think it depends on what they use computers for. If they use their computers to take online courses or watch educational TV shows, then I would say yes. But if they use computers mainly for recreational activities, like chatting online or playing online games, then computers are not really suitable for them.' },
        { kind: 'model', text: 'Yes, I think so, because they are easy to use and environmentally friendly. Anyone from kids to the elderly can ride a bicycle. It\'s also a great way to relax and to be more active.' },
        { kind: 'model', text: 'No, I don\'t think so. For example, extreme sports such as rock climbing or bungee jumping are not for everyone. They are only suitable for those who have undergone appropriate training to ensure that they are physically and mentally strong enough to take part in those risky sports.' },
        { kind: 'bad', text: 'They are only suitable for people who are enough strong.', vi: 'enough đứng sau tính từ: strong enough (to take part in...).' }
      ],
      practice: {
        type: 'speak',
        task: 'Dùng đủ 3 hướng trong bài: 1 câu Có (2 lý do, nối bằng Plus/Moreover), 1 câu Không (có ví dụ), 1 câu Còn tuỳ (If..., then I would say yes. But if...). Thử dùng adj + enough + to V.',
        shadow: [
          'Yes, it would be a great idea.',
          'That\'s the reason why many young people move to major cities in search of a better job.',
          'Well, I think it depends on what they use computers for.',
          'They are physically and mentally strong enough to take part in those risky sports.'
        ],
        questions: [
          { part: 1, q: 'Are smartphones suitable for young children?', vi: 'Điện thoại thông minh có phù hợp với trẻ nhỏ không?' },
          { part: 1, q: 'Is your city suitable for elderly people to live in?', vi: 'Thành phố của bạn có phù hợp cho người già sống không?' },
          { part: 1, q: 'Do you think it\'s appropriate for students to have part-time jobs?', vi: 'Bạn có nghĩ sinh viên đi làm thêm là phù hợp không?' },
          { part: 1, q: 'Is swimming suitable for people of all ages?', vi: 'Bơi lội có phù hợp với mọi lứa tuổi không?' }
        ]
      }
    },
    {
      id: 'hs12', video: 12, unit: 'Part 1: Is it easy or difficult?', minutes: 20,
      title: 'Dạng câu hỏi Is it easy/difficult to do X?',
      goal: 'Trả lời Dễ, Khó hoặc "Ban đầu khó, lúc sau dễ" (cách cô dùng nhiều nhất), kèm chi tiết hoặc phần khó nhất.',
      points: [
        "“Is it easy to…?” và “Is it difficult to…?” hỏi mức độ khó. Đừng chỉ nói “Yes” vì câu hỏi có thể đảo chiều. Gọi tên việc dễ hoặc khó nhất để người nghe hiểu bạn đang nói phần nào.",
        "Nếu thấy khó, thử “The hardest part is…” (phần khó nhất là…). Nếu ban đầu khó nhưng sau đó đỡ hơn, dùng “At first…” để kể trở ngại và “After a while…” để kể điều đã thay đổi.",
        "Ví dụ: “Is it hard to learn to swim?” → “At first, I kept swallowing water. Once I learnt to breathe out underwater, swimming got much easier.”",
        "Bạn đã chỉ ra bước ngoặt: học cách thở ra dưới nước. Muốn bổ sung thời gian, nói “It took me two weeks to get the hang of it” (mình mất hai tuần mới quen cách làm).",
        "Thử ngay: Việc nghe tiếng Anh có khó không? Chọn một chỗ bạn hay vấp, như không nghe ra ranh giới giữa các từ. Kể một cách bạn đã thử và nó giúp được gì."
      ],
      examples: [
        { kind: 'model', text: 'Yes, it\'s very easy to travel around Ho Chi Minh City. You can catch a bus, take a taxi or hire a motorbike to get around the city. However, the traffic is not always good. It gets crazy during rush hour.' },
        { kind: 'model', text: 'No, it\'s very difficult, especially for people who are afraid of water like me. I think the hardest part is learning to breathe underwater, which took me nearly two weeks.' },
        { kind: 'model', text: 'I think it\'s always quite difficult at the beginning when you try something new. Learning to play a musical instrument is not an exception. Take learning to play the guitar as an example. At first, your fingers can hurt a lot, but after a while, things begin to get a bit easier.' },
        { kind: 'model', text: 'Yes, it\'s quite difficult because you have to memorise new words, sentence structures, grammatical points and so on. I think pronunciation is the hardest part for beginners who want to learn a foreign language.' },
        { kind: 'model', text: 'It\'s always quite difficult at the beginning when you try something new. Learning to ride a bike is not an exception. At first, you can fall off your bike several times, but after a while, things begin to get a bit easier.' },
        { kind: 'bad', text: 'It took for me three hours to get there.', vi: 'It took me three hours to get there (hoặc It took three hours for me to get there).' }
      ],
      practice: {
        type: 'speak',
        task: 'Dùng cả 3 cách: 1 câu Dễ (+ chi tiết, thêm However...), 1 câu Khó (+ I think the hardest part is...), và ít nhất 1 câu "It\'s always quite difficult at the beginning... X is not an exception. At first..., but after a while...".',
        shadow: [
          'It\'s always quite difficult at the beginning when you try something new.',
          'Learning to cook is not an exception.',
          'At first, things can be quite hard, but after a while, things begin to get a bit easier.',
          'I think the hardest part is learning to breathe underwater.'
        ],
        questions: [
          { part: 1, q: 'Is it difficult to learn to cook?', vi: 'Học nấu ăn có khó không?' },
          { part: 1, q: 'Is it easy to find a job in your city?', vi: 'Tìm việc ở thành phố của bạn có dễ không?' },
          { part: 1, q: 'Is it hard to learn to drive a car?', vi: 'Học lái ô tô có khó không?' },
          { part: 1, q: 'Is it easy to make new friends?', vi: 'Kết bạn mới có dễ không?' }
        ]
      }
    },
    {
      id: 'hs13', video: 13, unit: 'Part 1: What do you dislike about X?', minutes: 20,
      title: 'Dạng câu hỏi What do you dislike about X?',
      goal: 'Nói điều mình không thích bằng 3 cách: nói thẳng, nói vòng (thích nói chung nhưng...), hoặc liệt kê vài điều.',
      points: [
        "“What do you dislike about…?” hỏi cụ thể điểm nào khiến bạn không thích. Nêu đúng điểm đó, rồi cho biết nó gây bất tiện gì. Bạn vẫn có thể thích những mặt khác của cùng một việc.",
        "Nói thẳng bằng “I don’t really like…”. Nếu nhìn chung vẫn thích, dùng “I enjoy…, but…”. Nếu có nhiều điều muốn nói, chọn hai ý rõ nhất thay vì đọc cả danh sách.",
        "Ví dụ: “What do you dislike about going to concerts?” → “I love live music, but I hate the queues. Last time, I missed the first song because I was still waiting outside.”",
        "Người nói thích nghe nhạc trực tiếp nhưng ngại xếp hàng. Chi tiết lỡ mất bài đầu tiên giúp người nghe hiểu hàng dài gây phiền thế nào.",
        "Thử ngay: Chọn một điểm bạn không thích ở thành phố mình sống. Nói tác động của nó theo mẫu “It’s hard for me to…” (mình khó mà…). Đừng dừng ở câu “The traffic is bad”."
      ],
      examples: [
        { kind: 'model', text: 'Well, I don\'t really like going to parties where there\'s loud music and too much drinking. People talk a lot and even behave weirdly when they get drunk.' },
        { kind: 'model', text: 'Generally speaking, I love eating in restaurants. The only thing that I don\'t like about some restaurants here is that they don\'t take cards. It means that I have to pay in cash, and it\'s really hard for me to calculate my spending at the end of the month.' },
        { kind: 'model', text: 'I love my job, but sometimes it\'s really stressful. Sometimes, I have to work overtime, which makes me really exhausted, but apart from that, I\'m fine.' },
        { kind: 'model', text: 'Well, there are a few things that I don\'t really love about living in a large city. First, the air is seriously polluted, and I always have to put on a face mask whenever I go out. The second thing is the traffic. I often have to spend at least an hour getting stuck in traffic jams on the way to and from work.' },
        { kind: 'model', text: 'Well, generally speaking, I love live music, but the only thing I don\'t really like about some live music concerts is that they are too noisy, and the crowd often shout and even scream. I can\'t really enjoy the music.' },
        { kind: 'bad', text: 'It\'s really hard to me to calculate my spending.', vi: 'Khó cho ai làm gì: It\'s really hard for me to...' }
      ],
      practice: {
        type: 'speak',
        task: 'Dùng mỗi cách ít nhất 1 lần: nói thẳng (I don\'t really like...), nói vòng (Generally speaking, I love X, but the only thing I don\'t really like... is that...), và liệt kê (There are a few things... First... The second thing is...).',
        shadow: [
          'Well, generally speaking, I love my hometown, but sometimes it\'s a bit boring.',
          'The only thing I don\'t really like about it is that it\'s too noisy.',
          'Well, there are a few things that I don\'t really love about living in a large city.',
          'But apart from that, I\'m fine.'
        ],
        questions: [
          { part: 1, q: 'What do you dislike about your hometown?', vi: 'Bạn không thích điều gì ở quê mình?' },
          { part: 1, q: 'What don\'t you like about public transport in your city?', vi: 'Bạn không thích điều gì ở giao thông công cộng trong thành phố của bạn?' },
          { part: 1, q: 'What do you dislike about shopping in supermarkets?', vi: 'Bạn không thích điều gì khi mua sắm ở siêu thị?' },
          { part: 1, q: 'What don\'t you like about social media?', vi: 'Bạn không thích điều gì ở mạng xã hội?' }
        ]
      }
    },
    {
      id: 'hs14', video: 14, unit: 'Part 1: How often do you do X?', minutes: 22,
      title: 'Dạng câu hỏi How often do you do X?',
      goal: 'Nói mức độ thường xuyên bằng đúng từ chỉ tần suất, rồi thêm chi tiết khi nào, với ai, làm gì.',
      points: [
        "“How often…?” hỏi bao lâu một lần. Nói tần suất trước. “On Sundays” cho biết bạn làm vào hôm nào; “every Sunday” mới nói rõ tuần nào bạn cũng làm.",
        "Nếu nhớ số lần, dùng “once a week” (mỗi tuần một lần), “twice a month” (mỗi tháng hai lần) hoặc “every two weeks” (hai tuần một lần). Không nhớ chính xác thì dùng “often”, “sometimes”, “hardly ever” hoặc “never”.",
        "Ví dụ: “How often do you call your parents?” → “I usually call them twice a week, on Wednesdays and Sundays. That’s when we’re all free after dinner.” Lịch cả nhà cùng rảnh giải thích vì sao bạn gọi vào hai ngày đó.",
        "“Usually” thường đứng trước động từ chính: “I usually call home”. Với động từ “be”, đặt sau: “I’m usually free after dinner”. “Hardly ever” là hầu như không, khác với “never” là không bao giờ.",
        "Thử ngay: Trả lời “How often do you eat out?” một lần bằng số lần cụ thể, một lần bằng từ chỉ tần suất. Thêm người bạn hay đi cùng hoặc lý do khiến lịch thay đổi."
      ],
      examples: [
        { kind: 'model', text: 'We just meet once a week at the weekend when none of us have to work. We usually go out for dinner or go to see a movie.' },
        { kind: 'model', text: 'I have to call my clients every day to confirm the products they ordered. I also call my parents very often, I\'d say every two days, because I miss them so much.' },
        { kind: 'model', text: 'Well, I love watching programmes about wildlife and their habitats, so I often watch programmes like Planet Earth or ones about prey and predators. But I hardly ever read articles about wildlife because it\'s much more interesting to watch documentaries than to read articles.' },
        { kind: 'model', text: 'I\'m not a big fan of shopping, so I think I buy new clothes every two or three months. I usually buy clothes that feel comfortable, like jeans or T-shirts.' },
        { kind: 'model', text: 'Well, when I\'m alone, I sing a lot. It helps me relax and temporarily forget all the worries that I have at the time. But when I\'m with friends or other people, I\'m too shy to sing.' },
        { kind: 'bad', text: 'I call to my parents every two days.', vi: 'call (động từ) + người, không có to: I call my parents...; hoặc I make a call to my parents.' }
      ],
      practice: {
        type: 'speak',
        task: 'Mỗi câu dùng một từ chỉ tần suất khác nhau (every two days, once in a while, hardly ever...) + 1–2 câu chi tiết. Có 1 câu dùng too... to... và 1 câu dùng call/contact đúng cách.',
        shadow: [
          'We just meet once a week at the weekend when none of us have to work.',
          'I\'d say every two days.',
          'I hardly ever read articles about wildlife.',
          'When I\'m with friends or other people, I\'m too shy to sing.'
        ],
        questions: [
          { part: 1, q: 'How often do you use public transport?', vi: 'Bạn có thường đi phương tiện công cộng không?' },
          { part: 1, q: 'How often do you cook at home?', vi: 'Bạn có thường nấu ăn ở nhà không?' },
          { part: 1, q: 'How often do you read books?', vi: 'Bạn có thường đọc sách không?' },
          { part: 1, q: 'How often do you visit your relatives?', vi: 'Bạn có thường đi thăm họ hàng không?' }
        ]
      }
    },
    {
      id: 'hs15', video: 15, unit: 'Part 1: How has X changed?', minutes: 26,
      title: 'Dạng câu hỏi How has X changed?',
      goal: 'Nói X thay đổi nhiều hay ít, so sánh quá khứ với hiện tại bằng đúng thì (quá khứ đơn, hiện tại, hiện tại hoàn thành).',
      points: [
        "“How has X changed?” hỏi sự khác nhau giữa trước đây và bây giờ. Chọn một điểm dễ hình dung, như thời gian đi học. So cùng điểm đó ở cả hai mốc thì người nghe sẽ thấy điều gì thực sự thay đổi.",
        "Nhìn từ quá khứ đến nay, nói “It has changed a lot” hoặc “It hasn’t changed much”. Đến mốc đã qua như “five years ago”, kể bằng thì quá khứ. Chuyển sang “now” thì nói về hiện tại.",
        "Ví dụ: “How has transport in your neighbourhood changed?” → “It’s improved a lot. Five years ago, I had to take two buses to campus. Now there’s a direct bus.”",
        "“It’s improved” là “It has improved”. Việc trước đây phải đổi xe, bây giờ có tuyến đi thẳng giải thích rõ chữ “improved”. Nếu thay đổi ít, dùng “The only change is that…” rồi nêu đúng một điểm.",
        "Thử ngay: So sánh cách bạn học tiếng Anh hồi cấp ba và hiện nay. Ghi hai từ khóa “then” và “now”, nói về cùng một việc ở cả hai mốc rồi kiểm tra thì của động từ."
      ],
      examples: [
        { kind: 'model', text: 'I have to say that it has changed a great deal. A few decades ago, the main streets were very narrow, and there were not many tall buildings. But recently, the main streets have become much wider, and lots of shopping malls and high-rise buildings have been constructed.' },
        { kind: 'model', text: 'They haven\'t changed much. Most of them are still quite small and family-run. The only change is that several years ago, they didn\'t take credit or debit card payments, so I had to pay in cash. But recently, some shops have started taking card payments.' },
        { kind: 'model', text: 'I think education has changed quite a lot over the past 10 years. A decade ago, students studied mainly through textbooks, and they had to go to class because e-learning was not as popular as it is now. In recent years, an increasing number of students have decided to take online courses instead of attending traditional classes. It\'s much easier for them to access online materials to serve their learning needs.' },
        { kind: 'model', text: 'Well, they have changed a lot. In the past, TV shows were mostly locally produced. There were not many international TV programmes. But in recent years, international TV shows and movies have dominated our television screens. I think this is because of globalisation and the influence of Western cultures.' },
        { kind: 'model', text: 'Well, families have changed a great deal over the past few decades. In the past, normally three or four generations lived under the same roof. But now, nuclear and single-parent families are becoming more popular.' },
        { kind: 'model', text: 'In the past, fathers traditionally took on the role of the family breadwinner, while mothers stayed at home and took on childcare responsibilities. But now, more men are deciding to stay at home and take care of their children, while their wives go to work.', vi: 'Cách khác: nói về vai trò trong gia đình.' },
        { kind: 'bad', text: 'Recently, the main streets became much wider.', vi: 'recently / in recent years đi với hiện tại hoàn thành: have become.' }
      ],
      practice: {
        type: 'speak',
        task: 'Mỗi câu: nói thay đổi nhiều hay ít + 1 câu quá khứ (A decade ago... / In the past...) ở quá khứ đơn + 1 câu hiện tại (But recently... / But now...) ở hiện tại hoàn thành hoặc hiện tại tiếp diễn.',
        shadow: [
          'I have to say that it has changed a great deal.',
          'A few decades ago, there were not many tall buildings.',
          'But recently, lots of high-rise buildings have been constructed.',
          'E-learning was not as popular as it is now.'
        ],
        questions: [
          { part: 1, q: 'How has your city changed in recent years?', vi: 'Thành phố của bạn đã thay đổi thế nào trong những năm gần đây?' },
          { part: 1, q: 'How has transport in your city changed over the past few years?', vi: 'Giao thông ở thành phố bạn đã thay đổi thế nào vài năm qua?' },
          { part: 1, q: 'How has the way people shop changed in recent years?', vi: 'Cách mọi người mua sắm đã thay đổi thế nào gần đây?' },
          { part: 1, q: 'In what ways have families in your country changed in recent years?', vi: 'Gia đình ở nước bạn đã thay đổi theo những cách nào gần đây?' }
        ]
      }
    },
    {
      id: 'hs16', video: 16, unit: 'Part 2: Describe a person', minutes: 31,
      title: 'Part 2: Tả người, khung 5 phần (bài mẫu: ông của tôi)',
      goal: 'Nói đủ 2 phút cho mọi đề tả người bằng khung 5 phần: mở đầu, thông tin cơ bản, cốt lõi (tính cách), cảm nhận, kết.',
      points: [
        "Đề Part 2: Kể về người đã chăm sóc bạn hồi nhỏ. Trong 1 phút chuẩn bị, đọc các gợi ý trên thẻ rồi ghi từ khóa. Với đề này, bạn có thể ghi: ông ngoại, sau giờ học, kiên nhẫn, tập đi xe đạp, tự tin.",
        "Có thể xếp ý thành năm phần: giới thiệu người đó, kể hai người thường ở bên nhau khi nào, kể một chuyện cho thấy tính cách, nói cảm nhận rồi khép lại bằng điều bạn còn nhớ. Đây là cách sắp ý, không phải khuôn bắt buộc.",
        "Dành phần lớn thời gian cho câu chuyện. Thay vì kể ông tốt bụng và kiên nhẫn rồi dừng lại, hãy nhớ lúc bạn gặp khó khăn, ông đã làm gì và chuyện kết thúc ra sao.",
        "Ví dụ: “My grandpa taught me to ride a bike. Every time I fell off, he helped me up and asked if I wanted another go. He never made me feel slow.”",
        "“Another go” là thử thêm lần nữa. Việc ông để bạn tự quyết định có tập tiếp hay không khiến người nghe thấy ông kiên nhẫn, ngay cả khi bạn không nói từ “patient”.",
        "Thử ngay: Dùng năm từ khóa của riêng bạn để nói 1–2 phút. Nghe lại: người đó đã chăm sóc bạn thế nào? Nếu mới kể tuổi và nghề nghiệp, bớt một chi tiết để kể thêm một kỷ niệm."
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about my grandpa, who took very good care of me when I was little.', vi: 'Mở đầu.' },
        { kind: 'model', text: 'He\'s 75 years old now, and he lives with my parents in Dong Nai province, which is not far from here.', vi: 'Thông tin cơ bản.' },
        { kind: 'model', text: 'First, he\'s a very knowledgeable person. He travelled a lot during his younger years. I know he has encountered various problems, so he has lots of valuable experience and life lessons to pass on to his children and grandchildren.', vi: 'Cốt lõi, tính cách 1: chi tiết, giải thích.' },
        { kind: 'model', text: 'I remember when I first started learning to ride a bike, I fell off my bike several times. Every time I fell, I just wanted to give up, but he told me, "No matter how hard a situation is, never give up. If you fail, that\'s okay! If you put your heart into whatever you\'re doing, you can do anything." What he said is so inspirational and means so much to me.', vi: 'Cốt lõi, tính cách 1: kể câu chuyện.' },
        { kind: 'model', text: 'Second, he\'s a caring person. When I was a kid, my parents were very busy with work, so I stayed at home with grandpa most of the time. My grandpa told me that when I was small, I was very naughty. If I wanted something, I cried for hours until I got it. I know he loves me very much because he often gave me what I wanted without telling my parents about it.', vi: 'Cốt lõi, tính cách 2.' },
        { kind: 'model', text: 'Finally, he\'s very kind and generous. He spends lots of time engaging in voluntary activities such as local environmental campaigns or other community service projects.', vi: 'Cốt lõi, tính cách 3.' },
        { kind: 'model', text: 'Although I\'m quite busy with work now, I still manage to go back home to visit him every two months. I miss him so much, and I know he misses me, too.', vi: 'Cảm nhận.' },
        { kind: 'model', text: 'So, if I had to talk about a person who looked after me when I was a kid, it would have to be my grandpa.', vi: 'Kết.' },
        { kind: 'model', text: 'His name\'s Mike. Actually, Mike is his English name. His Vietnamese name is Minh, but I\'ll use Mike because I know he likes that. He\'s 70 years old now, but he\'ll turn 71 next month, and I\'ll definitely come home and celebrate his birthday.', vi: 'Mẹo kéo dài phần thông tin cơ bản (tên, tuổi).' }
      ],
      practice: {
        type: 'speak',
        task: 'Chuẩn bị 1 phút: ghi từ khoá cho 5 phần. Rồi nói khoảng 2 phút: mở đầu (paraphrase đề), thông tin cơ bản (dùng 1–2 mẹo kéo dài), 2–3 tính cách (mỗi tính cách có chi tiết hoặc 1 câu chuyện), cảm nhận, câu kết So, if I had to talk about..., it would have to be...',
        shadow: [
          'I\'m going to talk about my grandpa, who took very good care of me when I was little.',
          'He\'s 70 years old now, but he\'ll turn 71 next month.',
          'First, he\'s a very knowledgeable person.',
          'So, if I had to talk about a person who looked after me when I was a kid, it would have to be my grandpa.'
        ],
        questions: [
          { part: 2, q: 'Describe a person who looked after you as a child.', vi: 'Hãy tả một người đã chăm sóc bạn khi bạn còn nhỏ.', bullets: ['who this person is', 'what he or she is like', 'how he or she looked after you', 'and explain how you feel about this person'] },
          { part: 2, q: 'Describe a family member you admire.', vi: 'Hãy tả một người trong gia đình mà bạn ngưỡng mộ.', bullets: ['who the person is', 'what he or she is like', 'what he or she has done', 'and explain why you admire him or her'] },
          { part: 2, q: 'Describe a friend who is important to you.', vi: 'Hãy tả một người bạn quan trọng với bạn.', bullets: ['who this friend is', 'how you met', 'what he or she is like', 'and explain why this friend is important to you'] }
        ]
      }
    },
    {
      id: 'hs17', video: 17, unit: 'Part 2: Describe a person', minutes: 23,
      title: 'Part 2: Tả người nổi tiếng bạn muốn gặp (Emma Watson)',
      goal: 'Áp khung 5 phần cho đề người nổi tiếng, học thêm 3 nhóm tính cách: mạnh mẽ và truyền cảm hứng, tốt bụng và hào phóng, có khiếu hài hước.',
      points: [
        "Đề Part 2: Tả một người nổi tiếng bạn muốn gặp. Chọn người bạn có điều thật sự muốn hỏi. Nêu tên, bạn biết họ qua đâu, điều khiến bạn chú ý, ảnh hưởng đến bạn và lý do muốn gặp.",
        "Chọn một nét dễ minh họa. Người truyền cảm hứng khiến bạn muốn làm gì? Người hào phóng đã dành thời gian giúp ai? Người có khiếu hài hước từng làm bạn bật cười trong hoàn cảnh nào?",
        "Ví dụ: “I’d love to meet Emma Watson. I first saw her in a film, but what stayed with me was a speech she gave about equal rights. I’d ask her how she stays calm in front of a large audience.”",
        "“What stayed with me” là điều khiến mình nhớ mãi. Câu cuối chuyển từ kể về người nổi tiếng sang lý do cá nhân: muốn học cách bình tĩnh khi đứng trước đám đông.",
        "Muốn giải thích tác động, nói “I was inspired by…” rồi kể một việc bạn đã thử làm. Nếu không nhớ chính xác lời của người đó, diễn đạt bằng lời mình thay vì đặt câu trong ngoặc kép.",
        "Thử ngay: Chọn người khác và viết ba từ khóa: lần đầu biết đến, điều bạn nhớ, câu muốn hỏi. Nói lại mà không đọc tiểu sử. Người nghe có hiểu vì sao bạn muốn gặp chính người này không?"
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about Emma Watson, who I\'ve always wanted to meet. She\'s a successful actress and also an activist who takes part in many campaigns about gender equality.', vi: 'Mở đầu và thông tin cơ bản.' },
        { kind: 'model', text: 'First, she\'s a very strong, independent and inspiring woman. I was really inspired by the speech she gave at the UN about gender equality and women\'s empowerment. I feel that Emma is willing to stand up for anything that she thinks is right.', vi: 'Tính cách 1.' },
        { kind: 'model', text: 'I\'ve learned a lot from her and from the characters that she\'s played in her movies. What I\'ve learned from her is that women can do anything they want as long as they are passionate about it and put their heart into what they\'re doing. I still remember one of her inspirational quotes: "I don\'t want other people to decide who I am. I want to decide that for myself."', vi: 'Tính cách 1: điều học được và câu nói truyền cảm hứng.' },
        { kind: 'model', text: 'Second, she is very kind and generous. Although she\'s super busy with her work, she manages to spend time engaging in lots of charity work. For example, a few years ago, Emma donated $1 million to help support victims of sexual harassment.', vi: 'Tính cách 2.' },
        { kind: 'model', text: 'Finally, she has a good sense of humour. I\'ve watched many of her interviews and talk shows on YouTube, and I have to say that she\'s very good at making people laugh.', vi: 'Tính cách 3.' },
        { kind: 'model', text: 'I really admire Emma and want to meet her one day in the future. So, if I had to talk about a celebrity I\'d love to meet, it would have to be Emma Watson.', vi: 'Cảm nhận và kết.' },
        { kind: 'bad', text: 'She is very good at make people laugh.', vi: 'be good at + V-ing: good at making people laugh.' }
      ],
      practice: {
        type: 'speak',
        task: 'Chuẩn bị 1 phút rồi nói khoảng 2 phút theo khung 5 phần. Phần cốt lõi chọn 2–3 tính cách trong các bài đã học (knowledgeable, caring, kind and generous, strong and inspiring, a good sense of humour), mỗi tính cách có 1 chi tiết hoặc ví dụ.',
        shadow: [
          'I\'m going to talk about Emma Watson, who I\'ve always wanted to meet.',
          'I feel that she is willing to stand up for anything that she thinks is right.',
          'She has a good sense of humour.',
          'So, if I had to talk about a celebrity I\'d love to meet, it would have to be Emma Watson.'
        ],
        questions: [
          { part: 2, q: 'Describe a famous person you would like to meet.', vi: 'Hãy tả một người nổi tiếng bạn muốn gặp.', bullets: ['who this person is', 'what he or she is famous for', 'what he or she is like', 'and explain why you would like to meet him or her'] },
          { part: 2, q: 'Describe a successful person you know or have heard about.', vi: 'Hãy tả một người thành công mà bạn biết hoặc từng nghe nói tới.', bullets: ['who this person is', 'what he or she does', 'how he or she became successful', 'and explain how you feel about this person'] },
          { part: 2, q: 'Describe a person who has a good sense of humour.', vi: 'Hãy tả một người có khiếu hài hước.', bullets: ['who this person is', 'how you know him or her', 'what he or she does to make people laugh', 'and explain how you feel when you are with this person'] }
        ]
      }
    },
    {
      id: 'hs18', video: 18, unit: 'Part 2: Describe a person', minutes: 25,
      title: 'Part 2: Tả một giáo viên bạn biết (thầy Vinh)',
      goal: 'Áp khung 5 phần cho đề giáo viên và học thêm cách nói về phương pháp dạy, khả năng giải thích, sự truyền cảm hứng.',
      points: [
        "Đề Part 2: Tả một giáo viên bạn biết. Giới thiệu tên thầy cô, môn học và thời điểm bạn học. Sau đó kể một tiết học khiến bạn nhớ đến người ấy, bạn cảm thấy thế nào và bây giờ còn áp dụng được gì.",
        "Hãy bắt đầu từ chuyện bạn từng không hiểu. Thầy cô đã làm gì khác đi? Sau đó bạn tự làm được gì? Ba câu hỏi này giúp bạn kể cụ thể thay vì chỉ khen “dạy rất hay”.",
        "Ví dụ: “Mr Vinh was good at explaining grammar. I used to mix up ‘since’ and ‘for’, so he drew a timeline on the board. Suddenly, I could see the difference.”",
        "Trên trục thời gian, “since Monday” chỉ mốc bắt đầu, còn “for three days” chỉ khoảng thời gian. “Was good at explaining” nghĩa là giỏi giải thích. “Was able to explain” nghĩa là đã có thể giải thích được.",
        "Thử ngay: Nhớ lại một lần thầy cô giúp bạn hiểu bài hoặc khiến bạn muốn học tiếp. Kể sự việc bằng thì quá khứ, rồi chốt bằng một thói quen bạn vẫn giữ đến nay: “I still…”"
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about Mr Vinh, who was one of the greatest teachers I\'ve ever had. He was my English teacher in secondary school. He used to live near my house, but his family moved to the US several years ago.', vi: 'Mở đầu và thông tin cơ bản.' },
        { kind: 'model', text: 'First, I was really impressed by his unique way of teaching English. He didn\'t force us to memorise long lists of new words or grammatical points. Instead, he told us stories and attached each word to an image, so we could remember that word more easily.', vi: 'Điểm nổi bật 1: phương pháp dạy.' },
        { kind: 'model', text: 'Second, he\'s able to explain something complicated in a much simpler way. I remember that lots of my friends in other classes found it hard to memorise the usage of 12 basic tenses in English. But in my class, it was not really difficult to do that because Mr Vinh explained it very clearly and in the simplest way.', vi: 'Điểm nổi bật 2: giải thích đơn giản.' },
        { kind: 'model', text: 'Third, he\'s so inspiring. He gave us the motivation to learn English, to try harder and to not give up by telling us motivational stories of famous people who have failed thousands of times before accomplishing their goals. I still remember one of his inspirational quotes: "If you don\'t believe in yourself, how can you expect others to believe in you?"', vi: 'Điểm nổi bật 3: truyền cảm hứng.' },
        { kind: 'model', text: 'I haven\'t met him since I finished secondary school. I really hope to see him again one day. So, if I had to talk about one of my favourite teachers, it would have to be Mr Vinh.', vi: 'Cảm nhận và kết.' },
        { kind: 'note', say: false, text: 'Knowledgeable → travel a lot + encounter lots of challenges → have lots of experience, life lessons\nKind & generous → spend lots of time engaging in charity work (e.g. environmental campaigns)', vi: 'Cách ghi vở: tính cách → ý triển khai.' },
        { kind: 'bad', text: 'He attached each word with an image.', vi: 'attach A to B: attached each word to an image.' }
      ],
      practice: {
        type: 'speak',
        task: 'Chuẩn bị 1 phút rồi nói khoảng 2 phút theo khung 5 phần về một thầy cô của bạn. Phần cốt lõi dùng ít nhất 2 trong 3 cách nói mới: I was really impressed by his/her..., He/She is able to..., He/She gave us the motivation to..., mỗi ý có một ví dụ cụ thể.',
        shadow: [
          'I\'m going to talk about Mr Vinh, who was one of the greatest teachers I\'ve ever had.',
          'I was really impressed by his unique way of teaching English.',
          'He\'s able to explain something complicated in a much simpler way.',
          'He gave us the motivation to learn English, to try harder and to not give up.',
          'So, if I had to talk about one of my favourite teachers, it would have to be Mr Vinh.'
        ],
        questions: [
          { part: 2, q: 'Describe a teacher you know.', vi: 'Hãy tả một giáo viên mà bạn biết.', bullets: ['who this teacher is', 'what subject he or she teaches', 'what he or she is like', 'and explain how you feel about this teacher'] },
          { part: 2, q: 'Describe a teacher who has greatly influenced you.', vi: 'Hãy tả một giáo viên có ảnh hưởng lớn đến bạn.', bullets: ['who this teacher is', 'when and where you met him or her', 'what he or she taught you', 'and explain how he or she influenced you'] },
          { part: 2, q: 'Describe a person who inspired you to do something.', vi: 'Hãy tả một người đã truyền cảm hứng cho bạn làm một việc gì đó.', bullets: ['who this person is', 'how you know him or her', 'what he or she inspired you to do', 'and explain why he or she inspired you'] }
        ]
      }
    },
    {
      id: 'hs19', video: 19, unit: 'Part 2: Describe a building', minutes: 30,
      title: 'Part 2: Tả một toà nhà / nơi chốn (phòng trà Teaspoon)',
      goal: 'Áp khung 5 phần cho đề Describe a building: tả thiết kế, bầu không khí, sản phẩm dịch vụ và nhân viên.',
      points: [
        "Đề Part 2: Tả một nơi bạn thường đến để thư giãn. Với một quán trà như Teaspoon, mở đầu bằng tên quán, vị trí và dịp bạn thường đến. Sau đó dẫn người nghe đi từ cửa quán đến chỗ bạn hay ngồi.",
        "Chọn một chi tiết nhìn thấy và một điều bạn cảm nhận được. “Decorated with” dùng để tả đồ trang trí, “made of” nói về chất liệu. Sau khi tả, giải thích chi tiết đó khiến bạn muốn ở lại thế nào.",
        "Ví dụ: “There’s a little table by the window at Teaspoon. From there, I can watch the rain without hearing the traffic. That’s where I go when I need a quiet hour.”",
        "Chiếc bàn cạnh cửa sổ giúp người nghe hình dung chỗ ngồi. Nhìn được mưa mà không bị tiếng xe làm phiền giải thích vì sao bạn thấy thư giãn.",
        "Nối sang trải nghiệm: bạn gọi món gì, nhân viên làm gì khiến bạn nhớ? Kết bằng người bạn muốn rủ đi cùng và lý do. “I’d recommend it to…” nghĩa là “mình sẽ giới thiệu chỗ này cho…”.",
        "Thử ngay: Ghi năm ý về một quán bạn biết: ở đâu, chỗ ngồi, âm thanh, món quen, cảm giác khi ra về. Nói 1–2 phút. Nếu bỏ tên quán, người nghe còn hình dung được nơi ấy không?"
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about a tearoom which I usually go to if I need some relaxation. It has a very nice name – Teaspoon. It\'s located on Ly Tu Trong Street, District 1. It\'s quite small; I think it can hold a maximum of 20 people.', vi: 'Mở đầu và thông tin cơ bản.' },
        { kind: 'model', text: 'Although it\'s right in the city centre, it\'s on a quiet corner of the street, which makes it a perfect place for those who need a little silence to unwind or escape from the hustle and bustle of the city.', vi: 'Câu đánh giá.' },
        { kind: 'model', text: 'I really love the windows, which are decorated with tiny flowers and coloured string lights. I also love the ceiling, which is nicely decorated with moon and star ornaments, making the atmosphere even cosier. Also, the chairs, the tables, the candles... everything there creates a very relaxing atmosphere that I can\'t really describe in words.', vi: 'Thiết kế và bầu không khí.' },
        { kind: 'model', text: 'Speaking of tea, it serves a wide range of teas, including black tea, green tea, herbal tea and fermented tea, but I often order herbal tea because I love the taste and the smell. The thing that I love most about this tearoom is its staff. They are so fast and friendly. They always welcome their customers with a smile, and they show them to the best seat to enjoy their tea.', vi: 'Sản phẩm và nhân viên.' },
        { kind: 'model', text: 'This tearoom is the first place I think of whenever I want to relax. I would recommend this tearoom to anyone who loves drinking tea and who wants to find a place to relax or to escape for a while from their work or their stressful lives. So, if I had to talk about a place where I usually go to relax, it would have to be Teaspoon.', vi: 'Cảm nhận và kết.' },
        { kind: 'note', say: false, text: 'Building: tên → vị trí → diện tích (hold a maximum of...) → câu đánh giá → thiết kế (decorated with / surrounded by / made of) → không khí → sản phẩm, giá, nhân viên → recommend... to... → kết', vi: 'Dàn ý nhanh.' },
        { kind: 'bad', text: 'I would recommend this tearoom for my friends.', vi: 'recommend something to somebody: to my friends.' }
      ],
      practice: {
        type: 'speak',
        task: 'Chuẩn bị 1 phút rồi nói khoảng 2 phút theo khung 5 phần về một quán cà phê / nhà hàng / nơi bạn hay đến. Bắt buộc có: It\'s located on..., can hold a maximum of..., ít nhất 2 cấu trúc thiết kế (decorated with / surrounded by / made of), câu về bầu không khí, It serves a wide range of... và recommend... to...',
        shadow: [
          'It\'s quite small; I think it can hold a maximum of 20 people.',
          'I really love the windows, which are decorated with tiny flowers and coloured string lights.',
          'Everything there creates a very relaxing atmosphere that I can\'t really describe in words.',
          'They always welcome their customers with a smile.',
          'This tearoom is the first place I think of whenever I want to relax.'
        ],
        questions: [
          { part: 2, q: 'Describe a place where you often go to relax.', vi: 'Hãy tả một nơi bạn thường đến để thư giãn.', bullets: ['where it is', 'what it is like', 'what you do there', 'and explain why you go there to relax'] },
          { part: 2, q: 'Describe a café that you have been to.', vi: 'Hãy tả một quán cà phê bạn từng đến.', bullets: ['where it is', 'why you went there', 'what you ate or drank', 'and explain why you liked or disliked the café'] },
          { part: 2, q: 'Describe a restaurant you like.', vi: 'Hãy tả một nhà hàng bạn thích.', bullets: ['where it is', 'what kind of food it serves', 'how often you go there', 'and explain why you like it'] }
        ]
      }
    },
    {
      id: 'hs20', video: 20, unit: 'Part 2: Describe a building', minutes: 23,
      title: 'Part 2: Tả một nhà hàng bạn thích (Marukame Udon)',
      goal: 'Tả một nhà hàng theo khung 5 phần, thêm 3 cách kéo dài mới: so sánh với nơi khác, món chưa thử, đã giới thiệu cho bạn bè.',
      points: [
        "Đề Part 2: Tả nhà hàng bạn thích. Giới thiệu tên, vị trí và dịp bạn thường ghé. Chọn một nét của không gian, một món ăn và một trải nghiệm khiến bạn muốn quay lại, rồi nói bạn muốn giới thiệu quán cho ai.",
        "Muốn so sánh, dùng “Unlike…” (khác với…). Chỉ so một điểm mà bạn từng trải nghiệm: chẳng hạn quán này có bếp mở nên khách được xem đầu bếp làm mì, còn quán bạn hay đến trước kia thì không.",
        "Ví dụ: “I usually order beef udon at Marukame Udon. I love watching the cooks make the noodles. I’ve never tried the curry udon, though. Maybe I’ll give it a try next time.”",
        "“I usually order…” nói về món quen. “I’ve never tried…” là chưa thử lần nào tính đến nay. “I’ll give it a try” chuyển sang điều muốn thử lần tới. Ba ý nối với nhau mà không cần đọc cả thực đơn.",
        "Nếu đã giới thiệu quán, kể thêm phản ứng của bạn mình: “I recommended it to my roommate, and now we go there together.” Nếu mới nghĩ đến việc giới thiệu, dùng “I’d recommend it to…”.",
        "Thử ngay: Chọn quán gần nhà. Nói về một điểm khác quán bên cạnh, một món bạn hay gọi và một người bạn muốn rủ đi. Nghe lại xem mỗi chi tiết có góp phần giải thích vì sao bạn thích quán không."
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about Marukame Udon, which is one of my favourite restaurants so far.', vi: 'Mở đầu.' },
        { kind: 'model', text: 'It\'s located on Hai Ba Trung Street, District 3. It\'s quite spacious. I think it can hold a maximum of 100 people. Unlike some other Japanese restaurants that are quite small, this one is very spacious. I think this is because the owner wants to create a comfortable environment for his customers.', vi: 'Thông tin cơ bản và so sánh.' },
        { kind: 'model', text: 'Although it\'s right in the city centre, it\'s on a quiet corner of the street, which makes it a perfect place for those who need a little silence to unwind or escape from the hustle and bustle of the city.', vi: 'Câu đánh giá.' },
        { kind: 'model', text: 'It doesn\'t have any windows, but the walls are made of glass, which makes it look even more spacious. I really love the ceiling, which is beautifully decorated with coloured string lights and moon and star ornaments, creating a very cosy and relaxing atmosphere that I can\'t really describe in words.', vi: 'Cốt lõi: thiết kế.' },
        { kind: 'model', text: 'Speaking of food, it serves a wide range of dishes, including chicken, pork, beef and seafood noodles, but I often order beef noodles because I love the taste and the smell. Oh, it\'s so good! I\'ve never tried the seafood noodles; maybe next time I\'ll give it a try.', vi: 'Cốt lõi: đồ ăn.' },
        { kind: 'model', text: 'The thing that I love most about this restaurant is its staff. They are so fast and friendly. They always welcome their customers with a smile, and they show them to the best seat to enjoy their food.', vi: 'Cốt lõi: nhân viên.' },
        { kind: 'model', text: 'I\'ve recommended this restaurant to many of my friends, and they all said good things about it. So, if I had to talk about one of my favourite restaurants, it would have to be Marukame Udon.', vi: 'Cảm nhận và kết.' },
        { kind: 'bad', text: 'It is one of my most favourite restaurants.', vi: 'favourite đã mang nghĩa nhất: one of my favourite restaurants.' }
      ],
      practice: {
        type: 'speak',
        task: 'Chuẩn bị 1 phút theo 5 phần rồi nói khoảng 2 phút. Cố dùng 3 cách kéo dài mới: so sánh với nơi khác (Unlike...), món chưa thử (I\'ve never tried...; maybe next time I\'ll give it a try), và đã giới thiệu cho bạn bè (I\'ve recommended... to...).',
        shadow: [
          'I\'m going to talk about Marukame Udon, which is one of my favourite restaurants so far.',
          'Unlike some other Japanese restaurants that are quite small, this one is very spacious.',
          'I\'ve never tried the seafood noodles; maybe next time I\'ll give it a try.',
          'I\'ve recommended this restaurant to many of my friends, and they all said good things about it.'
        ],
        questions: [
          { part: 2, q: 'Describe a restaurant you like.', vi: 'Hãy tả một nhà hàng bạn thích.', bullets: ['where it is', 'what kind of food it serves', 'how often you go there', 'and explain why you like it'] },
          { part: 2, q: 'Describe a shop you like to visit.', vi: 'Hãy tả một cửa hàng bạn thích ghé.', bullets: ['where it is', 'what it sells', 'what it looks like', 'and explain why you like visiting it'] },
          { part: 2, q: 'Describe a place where you like to relax.', vi: 'Hãy tả một nơi bạn thích đến để thư giãn.', bullets: ['where it is', 'what it looks like', 'what you do there', 'and explain why it helps you relax'] }
        ]
      }
    },
    {
      id: 'hs21', video: 21, unit: 'Part 2: Describe a building', minutes: 23,
      title: 'Part 2: Tả một công trình lịch sử (Bảo tàng Chứng tích Chiến tranh)',
      goal: 'Tả một địa điểm lịch sử theo khung 5 phần, phần cốt lõi tập trung vào cái đặc trưng nhất của nơi đó.',
      points: [
        "Khi tả một công trình lịch sử, hãy dẫn người nghe đi cùng bạn. Gọi tên nơi đó, nói nó ở đâu rồi chọn một thứ khiến bạn dừng lại lâu nhất. Với bảo tàng, đó có thể là một bức ảnh.",
        "Đi từ ngoài vào trong: “Outside, there’s…” để giới thiệu một vật ở sân, “Inside, there are…” để chuyển sang nhiều phòng trưng bày. Đừng dừng ở tên phòng. Trong phòng ấy, bạn thấy gì?",
        "Ví dụ: “At the War Remnants Museum, I stopped in front of a photograph of a family. What struck me was how young the children were.”",
        "“What struck me was…” nghĩa là “Điều khiến tôi ấn tượng là…”. Người nghe hiểu vì sao bạn nhớ bức ảnh ấy. Từ đó, nói xem bạn sẽ giới thiệu nơi này cho ai và vì sao.",
        "Thử ngay: Ghi bốn từ khóa: địa điểm, bên ngoài, bên trong, ấn tượng. Nói lại mà không nhìn mẫu. Người nghe có hình dung được một chi tiết riêng của nơi này không?"
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about the War Remnants Museum, which is one of the most famous tourist attractions here in Ho Chi Minh City. It\'s located on Vo Van Tan Street, District 3. Although it\'s right in the city centre, it\'s on a quiet corner of the street.', vi: 'Mở đầu và thông tin cơ bản.' },
        { kind: 'model', text: 'There is a collection of some military equipment, such as helicopters, tanks and fighter planes, outside the museum. There are several themed rooms inside the museum. Some rooms display a wide range of photos from the Vietnam War. These photos show how Vietnamese soldiers fought in battle, the weapons they used and the military equipment their enemies used.', vi: 'Cốt lõi: bên ngoài và bên trong.' },
        { kind: 'model', text: 'I\'ve watched lots of interviews and TV shows about this museum, and I remember the majority of the people who were interviewed said the thing that they remembered most was the tiger cages. They\'re like prisons where political prisoners were kept and tortured very brutally. There are various kinds of torture, and they are so frightening and brutal that they can\'t be described in words.', vi: 'Cốt lõi: phần ấn tượng nhất.' },
        { kind: 'model', text: 'The admission fee is only 40,000 dong for an adult. I think the local government wants to encourage more people to visit the city\'s historic sites and to learn more about the history of the country.', vi: 'Cốt lõi: giá vé và lý do.' },
        { kind: 'model', text: 'I would recommend this museum to anyone who loves history or who wants to learn more about the Vietnam War. So, if I had to talk about a historic building in Vietnam, it would have to be the War Remnants Museum.', vi: 'Cảm nhận và kết.' },
        { kind: 'bad', text: 'There are some helicopters and tankers outside the museum.', vi: 'Xe tăng là tanks; tanker là tàu hoặc xe chở dầu.' }
      ],
      practice: {
        type: 'speak',
        task: 'Chuẩn bị 1 phút rồi nói khoảng 2 phút theo khung 5 phần. Phần cốt lõi: tả bên ngoài (There is/are... outside...), bên trong (There are several themed rooms...), rồi đi sâu vào 1 phần ấn tượng nhất hoặc liệt kê các phần khác; thêm giá vé và lý do.',
        shadow: [
          'It\'s one of the most important historic sites in my country.',
          'There are several themed rooms inside the museum.',
          'They are so frightening that they can\'t be described in words.',
          'I would recommend this museum to anyone who loves history.'
        ],
        questions: [
          { part: 2, q: 'Describe a historic building in your country.', vi: 'Hãy tả một công trình lịch sử ở nước bạn.', bullets: ['what it is', 'where it is', 'what it looks like', 'and explain why it is important'] },
          { part: 2, q: 'Describe a museum you have visited.', vi: 'Hãy tả một bảo tàng bạn từng đến.', bullets: ['what museum it was', 'when you went there', 'what you saw there', 'and explain how you felt about it'] },
          { part: 2, q: 'Describe a place in your city that tourists like to visit.', vi: 'Hãy tả một nơi ở thành phố bạn mà du khách thích đến.', bullets: ['where it is', 'what people can see or do there', 'why it is popular', 'and explain whether you would recommend it'] }
        ]
      }
    },
    {
      id: 'hs22', video: 22, unit: 'Part 2: Describe a place', minutes: 33,
      title: 'Part 2: Tả một đất nước, thành phố (Hàn Quốc)',
      goal: 'Tả một vùng đất theo khung 5 phần với 4 mảng cốt lõi: cảnh đẹp, ẩm thực, thời tiết theo mùa, lễ hội.',
      points: [
        "Đề hỏi một đất nước bạn muốn đến, nên hãy kể như đang lên kế hoạch. Nêu tên nước, vị trí và điều đầu tiên khiến bạn muốn đi. “I’d love to visit…” và “I’ve always dreamt of visiting…” đều diễn tả mong muốn.",
        "Chọn từ bốn ý: cảnh đẹp, món ăn, mùa trong năm và lễ hội. Ghép hai ý có liên quan, chẳng hạn muốn ngắm lá đổi màu nên chọn đi vào mùa thu. Không cần kể hết cả bốn.",
        "Ví dụ: “I’d love to visit South Korea in autumn. I’ve seen photos of the red and gold leaves, and I’d like to walk through a park in Seoul to see them for myself.”",
        "“See them for myself” là muốn tận mắt thấy. Với món ăn, bạn cũng có thể đối chiếu hai trải nghiệm: đã ăn ở Việt Nam nhưng muốn thử ở nơi món đó ra đời.",
        "Thử ngay: Chọn một nước, một mùa và một món ăn. Trả lời “Why then?” và “Why there?”. Nếu đổi tên nước mà bài vẫn đúng nguyên xi, hãy thêm một địa điểm hoặc trải nghiệm cụ thể."
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about South Korea, which I\'ve always dreamt of visiting. It\'s one of the most beautiful countries in East Asia.', vi: 'Mở đầu và thông tin cơ bản.' },
        { kind: 'model', text: 'South Korea is famous for its spectacular natural landscapes such as colourful flower fields, stunning sea views and breathtaking mountain scenery. If you visit the countryside in the spring, you can enjoy colourful flowers blooming, rivers flowing and birds singing. You can also visit some beautiful sandy beaches. I really love the idea of sitting on the beach and watching the sunset and the sunrise.', vi: 'Cốt lõi: cảnh đẹp miền quê.' },
        { kind: 'model', text: 'I\'d love to try South Korean food, such as kimchi, bibimbap or japchae. I know I can try these dishes in Vietnam because many restaurants have them on their menus, but it would be great if I could try them right in the country where those dishes originated.', vi: 'Cốt lõi: ẩm thực.' },
        { kind: 'model', text: 'The country has four amazing seasons. I\'ve watched some travel vlogs and documentaries about the four seasons in South Korea, and I\'m really amazed by the beauty of seasonal changes in nature. Each season has its own unique beauty. For example, we can enjoy cherry blossoms in spring, flowers blooming in summer, colourful foliage in autumn and celebrate a white Christmas in winter.', vi: 'Cốt lõi: thời tiết theo mùa.' },
        { kind: 'model', text: 'I would like to visit this country one day in the future. I think I would travel with a group of friends because it is much more exciting when you have someone to talk to and share experiences with during your journey. So, if I had to talk about a country I\'d love to visit in the future, it would have to be South Korea.', vi: 'Cảm nhận và kết.' },
        { kind: 'model', text: 'Ho Chi Minh City is a multicultural city that attracts millions of tourists every year. It is famous for its modern facilities and famous landmarks such as Bitexco Financial Tower, large shopping centres and many 5-star hotels and restaurants.', vi: 'Mẫu cho thành phố.' },
        { kind: 'bad', text: 'Seoul is one of the most famous tourist destinations that attracts millions of tourists.', vi: 'that thay cho destinations (số nhiều) nên dùng attract.' }
      ],
      practice: {
        type: 'speak',
        task: 'Chuẩn bị 1 phút rồi nói khoảng 2 phút. Phần cốt lõi chọn 2–3 trong 4 mảng: cảnh đẹp (thành thị hoặc miền quê), ẩm thực (dùng cách kéo dài "I know I can try these dishes in Vietnam, but..."), thời tiết theo mùa, lễ hội.',
        shadow: [
          'I\'m going to talk about South Korea, which I\'ve always dreamt of visiting.',
          'It is famous for its spectacular natural landscapes.',
          'It would be great if I could try them right in the country where those dishes originated.',
          'Each season has its own unique beauty.'
        ],
        questions: [
          { part: 2, q: 'Describe a country you would like to visit in the future.', vi: 'Hãy tả một đất nước bạn muốn đến trong tương lai.', bullets: ['which country it is', 'where it is', 'what you would like to do there', 'and explain why you would like to visit it'] },
          { part: 2, q: 'Describe a city you have recently visited.', vi: 'Hãy tả một thành phố bạn mới đến gần đây.', bullets: ['where it is', 'when you went there', 'what you did there', 'and explain how you felt about it'] },
          { part: 2, q: 'Describe a country where you would like to work for a short time.', vi: 'Hãy tả một đất nước bạn muốn đến làm việc trong thời gian ngắn.', bullets: ['which country it is', 'what job you would like to do there', 'how long you would like to stay', 'and explain why you would like to work there'] }
        ]
      }
    },
    {
      id: 'hs23', video: 23, unit: 'Part 2: Describe a place', minutes: 21,
      title: 'Part 2: Tả một thành phố bạn vừa đến (Đà Nẵng)',
      goal: 'Dùng lại khung tả vùng đất cho một chuyến đi đã qua: chuyển sang quá khứ, kể hoạt động theo từng ngày, đổi cách kéo dài phần ẩm thực.',
      points: [
        "Đề hỏi thành phố bạn vừa đến. Mở bằng nơi nào, đi với ai, khi nào. Dùng quá khứ cho chuyến đi, nhưng vẫn dùng hiện tại để giới thiệu đặc điểm còn đúng: “Da Nang is a coastal city.”",
        "Chọn hai khoảnh khắc theo thứ tự, thay vì đọc toàn bộ lịch trình. “We spent the first morning swimming” nghĩa là cả sáng đầu tiên chúng tôi đi bơi. Sau khoảng thời gian, động từ chỉ hoạt động có đuôi -ing.",
        "Ví dụ: “We spent our first morning swimming at My Khe Beach. That evening, we had dinner overlooking the beach. We could have ordered the same dishes back home, but we wouldn’t have had that view.”",
        "“Could have ordered” nói về một lựa chọn đã có nhưng bạn không chọn. Chi tiết “that view” giải thích vì sao bữa ăn ở Đà Nẵng đáng nhớ. Có thể kết bằng điều bạn muốn quay lại làm.",
        "Thử ngay: Kể một chuyến đi qua ba mốc: sáng đầu tiên, tối hôm đó, hôm sau. Kiểm tra xem bạn đã nói điều mình thích nhất hay mới chỉ kể tên địa điểm."
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about Da Nang, which my friends and I visited last month. It\'s a coastal city in Central Vietnam, and it is one of the most famous tourist destinations that attract millions of tourists every year.', vi: 'Mở đầu và thông tin cơ bản.' },
        { kind: 'model', text: 'This city is famous for its landmarks, such as Dragon Bridge, Linh Ung Pagoda and Marble Mountains, and its spectacular natural landscapes, from beautiful sandy beaches to stunning mountain scenery. We spent five days there exploring many interesting places and doing loads of things together. We spent the first day swimming and sunbathing at the beach. We also tried various water sports, such as scuba diving, parasailing and windsurfing.', vi: 'Cốt lõi: cảnh đẹp và hoạt động.' },
        { kind: 'model', text: 'We had dinner in a very nice restaurant by the seaside and tried famous Da Nang dishes, like mi Quang, bun cha ca and bun mam. Actually, we could have tried these dishes here in Ho Chi Minh City because many restaurants have them on their menus, but it was great to try them right in the city where they originated.', vi: 'Cốt lõi: ẩm thực (quá khứ).' },
        { kind: 'model', text: 'We spent the next two days exploring Ba Na Hills, which is one of Da Nang\'s most popular tourist attractions. We strolled around the French Village and took lots of photos. On the second day, we visited the Wax Museum, which was an amazing experience, and explored some other interesting places before heading back to the city centre. There, we did some shopping in a famous night market, visited a rooftop bar and enjoyed the city\'s lively nightlife.', vi: 'Cốt lõi: các ngày tiếp theo.' },
        { kind: 'model', text: 'I would definitely visit this beautiful coastal city again because there are still many places for us to discover. So, if I had to talk about a city I\'ve recently visited, it would have to be Da Nang.', vi: 'Cảm nhận và kết.' },
        { kind: 'bad', text: 'We spent five days there to explore many interesting places.', vi: 'spend + thời gian + V-ing: We spent five days there exploring...' }
      ],
      practice: {
        type: 'speak',
        task: 'Kể về một nơi bạn đã đến, dùng quá khứ đơn. Cốt lõi kể theo ngày (We spent the first day... On the second day...), mỗi địa điểm thêm "which is one of...\'s most popular tourist attractions", ẩm thực dùng "we could have tried... but it was great to...".',
        shadow: [
          'I\'m going to talk about Da Nang, which my friends and I visited last month.',
          'We spent five days there exploring many interesting places.',
          'Actually, we could have tried these dishes here in Ho Chi Minh City.',
          'I would definitely visit this beautiful coastal city again.'
        ],
        questions: [
          { part: 2, q: 'Describe a city you have recently visited.', vi: 'Hãy tả một thành phố bạn mới đến gần đây.', bullets: ['where it is', 'when you went there', 'what you did there', 'and explain how you felt about it'] },
          { part: 2, q: 'Describe a holiday you really enjoyed.', vi: 'Hãy tả một kỳ nghỉ bạn rất thích.', bullets: ['where you went', 'who you went with', 'what you did there', 'and explain why you enjoyed it'] },
          { part: 2, q: 'Describe a place you visited that left a strong impression on you.', vi: 'Hãy tả một nơi bạn từng đến để lại ấn tượng mạnh.', bullets: ['where it is', 'when you went there', 'what you did there', 'and explain why it impressed you'] }
        ]
      }
    },
    {
      id: 'hs24', video: 24, unit: 'Part 2: Describe a place', minutes: 21,
      title: 'Part 2: Tả một đất nước bạn muốn đến làm việc (nước Anh)',
      goal: 'Xoay khung tả vùng đất sang chủ đề công việc mà không lạc đề, vẫn dùng lại được các cụm của bài du lịch.',
      points: [
        "Từ quyết định ở đề này là “work”. Hãy nêu quốc gia, việc bạn muốn làm ở đó và trong bao lâu. Cảnh đẹp chỉ là ý phụ, không thay được lý do chọn nơi làm việc.",
        "Nối mỗi đặc điểm của nơi đó với một việc bạn sẽ làm: có nhóm nghiên cứu phù hợp → bạn muốn tham gia dự án nào → bạn sẽ học được gì. “Work in the field of…” là làm trong lĩnh vực nào đó.",
        "Ví dụ: “I’d like to spend six months in England working with a transport research team. I’d love to see how they use traffic data to redesign busy junctions.”",
        "Câu đầu cho biết nơi, thời gian và công việc. Câu sau chỉ ra kỹ năng muốn học. Nếu kể thêm chuyện đi chơi, hãy đặt nó vào lịch của mình: “At weekends, I’d explore the nearby villages.”",
        "Thử ngay: Nói về một công việc bạn muốn thử ở nước ngoài. Bỏ hết câu tả du lịch rồi nghe lại: người nghe còn biết bạn muốn làm gì và vì sao chọn nước đó không?"
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about England, where I\'ve always dreamt of living and working for a couple of years. I\'ve watched lots of documentaries about this beautiful country, and I think it\'s one of the best countries to live and work in.', vi: 'Mở đầu và thông tin cơ bản.' },
        { kind: 'model', text: 'It\'s famous for its modern facilities, professional work environments, generous social benefits and high average salaries.', vi: 'Cốt lõi 1: vì sao đến làm việc.' },
        { kind: 'model', text: 'I\'ve always wanted to work in the field of education, and England has many prestigious universities, such as the University of Oxford and the University of Manchester, which offer a range of great job opportunities for non-native English speakers. I\'m obsessed with British accents, and working in England would be a golden opportunity for me to practise my English and improve my accent.', vi: 'Cốt lõi 2: công việc cụ thể.' },
        { kind: 'model', text: 'This country is also well-known for its spectacular landscapes and famous landmarks. It would be great if you could combine working and travelling at the same time. I would like to work in the city centre during the week and take trips to lovely little villages at weekends to enjoy the beautiful nature and to escape from the hustle and bustle of the city for a little while.', vi: 'Cốt lõi 3: kết hợp làm việc và du lịch.' },
        { kind: 'model', text: 'I\'d love to work in this amazing country one day in the future. So, if I had to talk about a country where I\'d like to work for a short time, it would have to be England.', vi: 'Cảm nhận và kết.' },
        { kind: 'bad', text: 'I\'ve always dreamt of live and work in England.', vi: 'dream of + V-ing: I\'ve always dreamt of living and working in England.' }
      ],
      practice: {
        type: 'speak',
        task: 'Nói khoảng 2 phút theo khung 5 phần, mọi phần đều gắn với công việc hoặc việc học (đúng đề). Dùng: is famous for its professional work environments..., work in the field of..., offer a range of great job opportunities for..., combine working and travelling.',
        shadow: [
          'I\'m going to talk about England, where I\'ve always dreamt of living and working for a couple of years.',
          'It\'s famous for its professional work environments and high average salaries.',
          'Working there would be a golden opportunity for me to improve my English.',
          'It would be great if you could combine working and travelling at the same time.'
        ],
        questions: [
          { part: 2, q: 'Describe a country where you would like to work for a short time.', vi: 'Hãy tả một đất nước bạn muốn đến làm việc trong thời gian ngắn.', bullets: ['which country it is', 'what job you would like to do there', 'how long you would like to stay', 'and explain why you would like to work there'] },
          { part: 2, q: 'Describe a job you would like to do in the future.', vi: 'Hãy tả một công việc bạn muốn làm trong tương lai.', bullets: ['what the job is', 'where you would like to do it', 'what skills it needs', 'and explain why you would like to do this job'] },
          { part: 2, q: 'Describe a foreign country you would like to study in.', vi: 'Hãy tả một nước ngoài bạn muốn đến du học.', bullets: ['which country it is', 'what you would like to study there', 'how long you would stay', 'and explain why you would like to study there'] }
        ]
      }
    },
    {
      id: 'hs25', video: 25, unit: 'Part 2: Describe an event', minutes: 24,
      title: 'Part 2: Tả một sự kiện, lễ hội (Tết)',
      goal: 'Tả một sự kiện theo khung 5 phần: thông tin cơ bản là thời gian và ý nghĩa, cốt lõi chia TRƯỚC và TRONG sự kiện, có 3 cách kéo dài.',
      points: [
        "Khi tả một lễ hội, mở bằng tên, thời điểm và ý nghĩa. Với Tết, bạn có thể nói đó là dịp gia đình đoàn tụ. Dùng hiện tại đơn cho những việc lặp lại mỗi năm.",
        "Chia câu chuyện thành trước và trong dịp lễ. “Before Tet…” kể việc chuẩn bị; “During Tet…” kể việc mọi người làm cùng nhau. Chọn một hoạt động và giải thích ý nghĩa của nó.",
        "Ví dụ: “Before Tet, we make enough food for a house full of people. During the holiday, my cousins come home, and for once we all sit down at the same table.”",
        "“For once” ở đây gợi ý rằng bình thường hiếm khi cả nhà ăn cùng nhau. Một chi tiết như vậy giúp người nghe hiểu chữ “đoàn tụ”. Bạn cũng có thể kể một kỷ niệm riêng bằng quá khứ.",
        "Thử ngay: Kể một việc trước Tết và một việc trong Tết. Thêm một câu bắt đầu bằng “I still remember…” rồi nói vì sao kỷ niệm đó khiến bạn mong đến Tết."
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about the Tet holiday, which is one of the most important festivals in Vietnam. It usually starts in late January or early February, depending on the lunar calendar.', vi: 'Mở đầu và thông tin cơ bản.' },
        { kind: 'model', text: 'Two weeks before Tet, people clean their houses because they believe that cleaning helps get rid of all the bad things of the old year to prepare for the new year. I really love the atmosphere during this time when everyone, from children to the elderly, is busy shopping for new clothes, new shoes and new household items. People living far away return home to celebrate Tet with their families.', vi: 'Cốt lõi: trước sự kiện.' },
        { kind: 'model', text: 'During this time, loads of activities take place across the country. There are firework displays, late-night parties and family gatherings on New Year\'s Eve. I live in a small town where there are no fireworks, so my family and I usually stay at home, have dinner together and watch the Tao Quan show, which is one of the most popular shows to watch then.', vi: 'Cốt lõi: trong sự kiện, nói ngược để thêm hoạt động.' },
        { kind: 'model', text: 'On the first day of the new year, we often visit our grandparents. I remember when I was a child, the thing that I found most interesting was that the children were given lucky money! Our grandparents, parents, aunts and uncles all gave us lucky money, which we were all waiting for. There are also many other activities. People go to the pagoda to pray for their families and share meals with friends or family members.', vi: 'Cốt lõi: hoạt động gắn với kỷ niệm.' },
        { kind: 'model', text: 'Last year, I went out with some of my friends, and we played cards together. You know, I lost all of my lucky money, but we had a great time together. So, if I had to talk about a festival that is important in Vietnam, it would have to be the Tet holiday.', vi: 'Cảm nhận và kết.' },
        { kind: 'model', text: 'Over 2,000 years ago, people believed that on the night of the 31st of October, the boundary between the world of the living and the world of the dead disappeared, and spirits could cross into the world of the living. People were very scared, so they wore handmade masks and scary costumes to disguise themselves from the spirits.', vi: 'Mẫu nói về nguồn gốc một lễ hội (Halloween).' },
        { kind: 'bad', text: 'Everyone is busy to shop for new clothes.', vi: 'be busy + V-ing: is busy shopping for new clothes.' }
      ],
      practice: {
        type: 'speak',
        task: 'Nói khoảng 2 phút về một sự kiện: thông tin cơ bản (thời gian + ý nghĩa), cốt lõi chia TRƯỚC (chuẩn bị, kèm ý nghĩa) và TRONG (liệt kê hoạt động, thêm 1 kỷ niệm hoặc 1 câu "nói ngược"), cảm nhận chọn 1 hướng, rồi câu kết.',
        shadow: [
          'It usually starts in late January or early February, depending on the lunar calendar.',
          'During this time, loads of activities take place across the country.',
          'I remember when I was a child, the thing that I found most interesting was the lucky money.',
          'We had a great time together.'
        ],
        questions: [
          { part: 2, q: 'Describe a festival that is important in your country.', vi: 'Hãy tả một lễ hội quan trọng ở nước bạn.', bullets: ['what the festival is', 'when it is celebrated', 'what people do during it', 'and explain why it is important'] },
          { part: 2, q: 'Describe an important event in your life.', vi: 'Hãy tả một sự kiện quan trọng trong đời bạn.', bullets: ['what the event was', 'when and where it happened', 'who was there', 'and explain why it was important to you'] },
          { part: 2, q: 'Describe an event that changed you in a positive way.', vi: 'Hãy tả một sự kiện đã thay đổi bạn theo hướng tích cực.', bullets: ['what happened', 'when it happened', 'who was involved', 'and explain how it changed you'] }
        ]
      }
    },
    {
      id: 'hs26', video: 26, unit: 'Part 2: Describe an event', minutes: 20,
      title: 'Part 2: Tả một sự kiện quan trọng (sinh nhật 18 tuổi)',
      goal: 'Tả một sự kiện đã qua ở thì quá khứ, thêm chiến thuật đổi ý và cách kéo dài bằng "phần thú vị nhất".',
      points: [
        "Một sinh nhật quan trọng khác sinh nhật bình thường ở điểm nào? Nêu dịp đó, rồi kể theo ba mốc: dự định ban đầu, điều thực sự xảy ra và khoảnh khắc bạn nhớ nhất.",
        "Nếu kế hoạch có thay đổi, dùng “At first, we thought…” để kể ý định và “but then…” để cho biết lý do đổi ý. Sau đó kể ngắn gọn ai chuẩn bị gì và chuyện gì xảy ra trong buổi tiệc.",
        "Ví dụ: “At first, we thought we’d eat out, but then we decided to cook at home. The best part was watching Dad try to write my name on the cake.”",
        "Sau “The best part was”, bạn có thể dùng động từ đuôi -ing để gọi tên khoảnh khắc đáng nhớ. Kết bằng ý nghĩa của nó, chẳng hạn đây là sinh nhật cuối trước khi bạn đi học xa.",
        "Thử ngay: Kể một dịp quan trọng bằng quá khứ. Thay câu “It was special” bằng một khoảnh khắc cụ thể, rồi nói “It meant a lot to me because…” và giải thích."
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about my 18th birthday party, which I think was one of the most important events in my life.', vi: 'Mở đầu.' },
        { kind: 'model', text: 'At first, we thought we would hold the party at a nice restaurant near my house. But after a while, we realized that our home was the best place to do that, so we decided to celebrate my birthday at home.', vi: 'Thông tin cơ bản: chiến thuật đổi ý.' },
        { kind: 'model', text: 'We spent all day decorating the living room with colourful balloons, tiny flowers and a big poster with my name and my family\'s wishes on it. My mom and my sisters prepared a special meal for dinner, while my dad went to a shop nearby to buy me a big birthday cake.', vi: 'Cốt lõi: trước sự kiện.' },
        { kind: 'model', text: 'Some of my best friends also came over for dinner. We did lots of things that evening. They sang me birthday songs and gave me their best wishes. Then, we danced, played music and sang together.', vi: 'Cốt lõi: trong sự kiện.' },
        { kind: 'model', text: 'The most exciting part for me was opening my presents. I can\'t remember them all, but I remember some. My dad bought me a bag that I used for the first two years at uni, and my mom gave me a book called Awaken the Giant Within, which I still have today. I also got things like a T-shirt, a hat and a pair of shoes. Yeah, those are all the gifts I can remember.', vi: 'Kéo dài: phần thú vị nhất.' },
        { kind: 'model', text: 'Now, I\'m very busy with my work and I live far away from my family, so I hardly ever have a chance to celebrate my birthday with them. Therefore, that birthday meant so much to me. So, if I had to talk about an important event in my life, it would have to be my 18th birthday.', vi: 'Cảm nhận và kết.' },
        { kind: 'bad', text: 'We spent all day to decorate the living room.', vi: 'spend + thời gian + V-ing: spent all day decorating.' }
      ],
      practice: {
        type: 'speak',
        task: 'Kể một sự kiện đã qua ở thì quá khứ trong khoảng 2 phút. Bắt buộc dùng: chiến thuật đổi ý (At first, we thought... But after a while, we realized that...), phần TRƯỚC và TRONG sự kiện, và 1 câu "The most exciting part for me was...".',
        shadow: [
          'At first, we thought we would hold the party at a nice restaurant.',
          'But after a while, we realized that our home was the best place to do that.',
          'The most exciting part for me was opening my presents.',
          'That birthday meant so much to me.'
        ],
        questions: [
          { part: 2, q: 'Describe an important event in your life.', vi: 'Hãy tả một sự kiện quan trọng trong đời bạn.', bullets: ['what the event was', 'when and where it happened', 'who was there', 'and explain why it was important to you'] },
          { part: 2, q: 'Describe a birthday celebration you enjoyed.', vi: 'Hãy tả một buổi mừng sinh nhật bạn thích.', bullets: ['whose birthday it was', 'where it was celebrated', 'what people did', 'and explain why you enjoyed it'] },
          { part: 2, q: 'Describe a party you attended.', vi: 'Hãy tả một bữa tiệc bạn từng tham dự.', bullets: ['whose party it was', 'where it was held', 'what happened at the party', 'and explain how you felt about it'] }
        ]
      }
    },
    {
      id: 'hs27', video: 27, unit: 'Part 2: Describe an event', minutes: 24,
      title: 'Part 2: Tả một sự kiện thay đổi bạn (buổi workshop quản lý tiền)',
      goal: 'Tả một sự kiện tích cực: lý do dẫn tới sự kiện, nội dung chính, rồi cảm nhận theo hướng "học được gì và áp dụng ra sao".',
      points: [
        "Đề hỏi một sự kiện làm bạn thay đổi theo hướng tích cực. Câu chuyện cần cho thấy trước đó bạn gặp khó khăn gì, ở sự kiện bạn học được gì và sau đó bạn làm khác đi thế nào.",
        "Nêu lý do tham dự trước khi kể diễn biến. “I struggled to…” nghĩa là tôi thấy khó khi làm việc gì. Với một buổi chia sẻ về tiền bạc, chỉ chọn một lời khuyên bạn thật sự áp dụng được.",
        "Ví dụ: “I used to run out of money before the end of the month. At a workshop, I learnt to put my rent money aside first. Now I set aside the full amount as soon as I get paid, so I never have to borrow it.”",
        "“Used to” nêu thói quen cũ, “learnt” kể điều đã học, còn “now” dẫn sang hiện tại. “Set aside” là để riêng một khoản cho một mục đích. Nêu thêm kết quả để người nghe thấy thay đổi có ích thế nào.",
        "Thử ngay: Chọn một buổi học hoặc sự kiện. Kể theo ba từ khóa “Before → That day → Now”. Nếu bỏ câu “It changed my life”, người nghe vẫn thấy bạn thay đổi ở điểm nào chứ?"
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about an event which has brought a positive change to my life. It was the day I attended a workshop on money management.', vi: 'Mở đầu.' },
        { kind: 'model', text: 'Back in September 2015, when I was struggling to find a better way to manage my money, I suddenly saw an advert on the internet about a workshop on how to manage personal finances more effectively, which was exactly what I was looking for. I clicked the link and registered without any hesitation. It cost me around $50 for three hours, but it was absolutely worth it.', vi: 'Thông tin cơ bản: lý do dẫn tới sự kiện.' },
        { kind: 'model', text: 'I can\'t remember the exact date the workshop took place, but it was held in a large meeting room of a big hotel right in the city centre.', vi: 'Thông tin cơ bản: thời gian, địa điểm.' },
        { kind: 'model', text: 'I got up quite early that day because I was so excited about the workshop. After breakfast, I went to the bus station near my flat, and it took me nearly an hour to get there. There were two speakers who had lots of experience with financial management. I remember the first speaker talked about the factors leading to financial stress, credit card debt and other money-related issues that we were dealing with, while the second one showed us the most effective ways to tackle those problems. I learned a great deal from them.', vi: 'Cốt lõi: trước và trong sự kiện.' },
        { kind: 'model', text: 'I knew more about why I always struggled financially even though I earned quite a good salary. I learned more about how to track my daily spending more wisely and how much I needed to set aside as soon as I got my paycheck.', vi: 'Cảm nhận: học được gì.' },
        { kind: 'model', text: 'I still apply those methods to my daily life, and I feel that I\'m becoming much better at money management than I was before. I make more careful decisions when it comes to shopping, especially shopping for clothes and beauty products. I save at least 10% of my total income every month, and I set aside a certain amount for emergencies or unexpected events. So, if I had to talk about an event that changed me in a positive way, it would have to be this workshop.', vi: 'Cảm nhận: áp dụng, và kết.' },
        { kind: 'bad', text: 'I still apply those methods into my daily life.', vi: 'apply sth to sth: apply those methods to my daily life.' }
      ],
      practice: {
        type: 'speak',
        task: 'Kể về một sự kiện giúp bạn thay đổi tích cực trong khoảng 2 phút: lý do dẫn tới sự kiện (struggle to...), thời gian địa điểm (có thể dùng "I can\'t remember the exact date..."), nội dung chính, rồi cảm nhận theo hướng học được gì và áp dụng thế nào.',
        shadow: [
          'I\'m going to talk about an event which has brought a positive change to my life.',
          'I clicked the link and registered without any hesitation.',
          'It cost me around $50, but it was absolutely worth it.',
          'I still apply those methods to my daily life.'
        ],
        questions: [
          { part: 2, q: 'Describe an event that changed you in a positive way.', vi: 'Hãy tả một sự kiện đã thay đổi bạn theo hướng tích cực.', bullets: ['what the event was', 'when and where it happened', 'what happened', 'and explain how it changed you'] },
          { part: 2, q: 'Describe a course or workshop you attended.', vi: 'Hãy tả một khoá học hoặc buổi hội thảo bạn từng tham gia.', bullets: ['what it was about', 'when and where it took place', 'what you learned', 'and explain how it helped you'] },
          { part: 2, q: 'Describe a time when you learned something useful.', vi: 'Hãy tả một lần bạn học được điều gì đó hữu ích.', bullets: ['what you learned', 'when and where you learned it', 'how you learned it', 'and explain why it was useful'] }
        ]
      }
    },
    {
      id: 'hs28', video: 28, unit: 'Part 2: Describe a situation', minutes: 27,
      title: 'Part 2: Tả một tình huống (lần đi lạc trong rừng)',
      goal: 'Kể một tình huống thành câu chuyện có đầu, diễn biến, kết quả, dùng từ nối thời gian và từ chỉ cảm xúc.',
      points: [
        "Kể một lần đi lạc như một câu chuyện. Trong lúc chuẩn bị, ghi ba mốc: định đi đâu, nhận ra mình lạc khi nào, cuối cùng tìm được đường bằng cách nào.",
        "Dùng “We were walking…” để dựng cảnh đang diễn ra, rồi “when…” để đưa vào sự việc bất ngờ. Chọn một dấu hiệu cụ thể, chẳng hạn đi vòng lại đúng cái cây đã thấy.",
        "Ví dụ: “We were looking for our campsite when we passed the same fallen tree for the third time. That’s when I started to worry. Eventually, a ranger showed us the way back.”",
        "“That’s when…” chỉ thời điểm cảm xúc thay đổi. “Eventually” báo hiệu cuối cùng cũng có cách giải quyết. Hãy nối cảm xúc với nguyên nhân: lúc đầu hào hứng, sau đó lo và cuối cùng nhẹ nhõm vì có người giúp.",
        "Thử ngay: Kể một lần lạc đường trong rừng hoặc trong thành phố. Nói rõ điều khiến bạn biết mình đi sai và ai hoặc điều gì giúp bạn quay về. Kết bằng một việc bạn sẽ làm khác lần sau."
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about a situation when my friends and I got lost during our trip to explore the Black Forest.', vi: 'Mở đầu.' },
        { kind: 'model', text: 'About two years ago, some of my friends and I decided to go camping in the Black Forest, which is one of the most famous tourist attractions in our town. It has an area called the safe zone where people are allowed to go camping or to explore plants and animals. I remember it took us nearly two hours to get to the forest and half an hour to set up our camp.', vi: 'Câu chuyện: phần đầu.' },
        { kind: 'model', text: 'After lunch, we set out to explore the safe zone. We did lots of things such as mushroom hunting and bird watching. We were all so excited that we forgot about the time. When we finally realised that we needed to get back to our camp, it was getting dark. We forgot to bring torches, so we had to use the lights on our mobile phones.', vi: 'Câu chuyện: diễn biến (1).' },
        { kind: 'model', text: 'If we had got lost in the city, it would have been much easier to find the way back thanks to GPS, but in the forest, we couldn\'t use it. It was almost impossible to find our way back because we couldn\'t find any traces or signs. We were all very scared and hoped that we hadn\'t gone beyond the safe zone.', vi: 'Câu chuyện: diễn biến (2), có so sánh.' },
        { kind: 'model', text: 'After nearly an hour of going around and feeling hopeless, we suddenly saw some lights. It seemed that someone else was also lost. Luckily for us, it was two forest rangers who were on patrol. They found us and took us back to our camp.', vi: 'Câu chuyện: kết quả.' },
        { kind: 'model', text: 'Whenever I think of that time when I was lost in the forest, I still feel scared. So, this is the situation that I wanted to tell you about today.', vi: 'Cảm nhận và kết.' },
        { kind: 'bad', text: 'We were all so excited so we forgot about the time.', vi: 'Cấu trúc so... that...: We were all so excited that we forgot about the time.' }
      ],
      practice: {
        type: 'speak',
        task: 'Chuẩn bị 1 phút: ghi 3 từ khoá cho đầu – diễn biến – kết quả và 2–3 cảm xúc. Rồi kể khoảng 2 phút, dùng ít nhất 4 từ nối thời gian (At first, After that, At that moment, Finally...) và kết bằng câu cố định của dạng situation.',
        shadow: [
          'We were all so excited that we forgot about the time.',
          'When we finally realised that we needed to get back, it was getting dark.',
          'Luckily for us, it was two forest rangers who were on patrol.',
          'Whenever I think of that time, I still feel scared.'
        ],
        questions: [
          { part: 2, q: 'Describe a situation when you got lost.', vi: 'Hãy tả một lần bạn bị lạc.', bullets: ['where you were', 'what you were doing', 'how you got lost', 'and explain how you felt and what happened in the end'] },
          { part: 2, q: 'Describe a situation when you were late for something.', vi: 'Hãy tả một lần bạn bị trễ.', bullets: ['what you were late for', 'why you were late', 'what happened', 'and explain how you felt about it'] },
          { part: 2, q: 'Describe a situation when you had to be polite.', vi: 'Hãy tả một lần bạn phải cư xử lịch sự.', bullets: ['when and where it happened', 'who you were with', 'why you had to be polite', 'and explain how you felt about it'] }
        ]
      }
    },
    {
      id: 'hs29', video: 29, unit: 'Part 2: Describe a situation', minutes: 23,
      title: 'Part 2: Tả một lần bạn bị trễ (lỡ hẹn bác sĩ)',
      goal: 'Kể tình huống bị trễ theo đầu – diễn biến – kết quả, có so sánh để kéo dài và cụm diễn tả sự vội vã.',
      points: [
        "Để người nghe thấy bạn trễ thế nào, cho họ hai mốc: giờ hẹn và giờ bạn thực sự đến. Nói ngắn gọn vì sao việc đến đúng giờ lại quan trọng.",
        "Kể nguyên nhân rồi mới kể lúc cuống lên. “I was so… that…” nghĩa là tôi… đến mức…; “grabbed my bag” là vội chộp lấy túi, “rushed out” là lao ra ngoài.",
        "Ví dụ: “My appointment was at nine. I was so caught up in a film that I lost track of time. I grabbed my bag and rushed out, but I didn’t get there until nine twenty.”",
        "“I didn’t get there until…” nhấn vào việc mãi đến lúc ấy mới tới. Đi tiếp một bước: bạn còn được gặp bác sĩ hay phải hẹn lại? Cảm giác có lỗi sẽ dễ hiểu hơn khi người nghe biết hậu quả.",
        "Thử ngay: Kể lại với một giờ hẹn và một giờ đến cụ thể. So sánh thời gian đi đường bình thường với hôm đó, rồi nghe xem các mốc giờ có khớp với số phút bạn đến trễ không."
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about a situation when I was late for my appointment with my doctor.', vi: 'Mở đầu.' },
        { kind: 'model', text: 'I suffered from gastritis a year ago, so I had to visit my doctor every month for a check-up to make sure that it was not getting worse. I didn\'t want to go to hospital because it was always overcrowded, so I decided to go to a private health centre. The doctors there were very experienced, but they were also very busy. So, I needed to turn up on time if I didn\'t want to miss my appointment, which would mean that I would have to wait for at least a week for a new appointment.', vi: 'Câu chuyện: phần đầu (có so sánh).' },
        { kind: 'model', text: 'I remember it was a Sunday morning. I got up quite early because I knew that I had an appointment with my doctor at 9 am. After breakfast, I looked at the clock and it was only 7:30. The health centre was just 20 minutes from my house by taxi, so I had plenty of time to do other things. I turned on my laptop, opened YouTube and watched my favourite TV show about Vietnamese celebrities.', vi: 'Câu chuyện: diễn biến (1).' },
        { kind: 'model', text: 'I was so immersed in the show that I forgot about the appointment. When I looked at the clock, it was 8:45. I grabbed my bag, rushed out of the house and called a taxi. The traffic was crazy, and it took me 45 minutes to get to the health centre.', vi: 'Câu chuyện: diễn biến (2).' },
        { kind: 'model', text: 'You can guess what happened next. I missed my appointment and had to wait for two weeks, because at that time, the number of patients had increased quickly.', vi: 'Câu chuyện: kết quả.' },
        { kind: 'model', text: 'Whenever I think of that time when I missed my appointment with my doctor, I still feel guilty. On the way home that day, I constantly blamed myself for what had happened. So, this is the situation that I wanted to tell you about today.', vi: 'Cảm nhận và kết.' },
        { kind: 'bad', text: 'I was so immersed on the show that I forgot the appointment.', vi: 'be immersed in sth: so immersed in the show that I forgot about the appointment.' }
      ],
      practice: {
        type: 'speak',
        task: 'Kể một lần bạn bị trễ hoặc lỡ hẹn trong khoảng 2 phút: đầu câu chuyện (có 1 câu so sánh), diễn biến (có so... that... và cụm vội vã grabbed / rushed out of), kết quả (You can guess what happened next...), cảm nhận (guilty, blamed myself for...).',
        shadow: [
          'I needed to turn up on time if I didn\'t want to miss my appointment.',
          'I was so immersed in the show that I forgot about the appointment.',
          'I grabbed my bag, rushed out of the house and called a taxi.',
          'You can guess what happened next.'
        ],
        questions: [
          { part: 2, q: 'Describe a situation when you were late for something.', vi: 'Hãy tả một lần bạn bị trễ.', bullets: ['what you were late for', 'why you were late', 'what happened', 'and explain how you felt about it'] },
          { part: 2, q: 'Describe a time when you missed an important appointment.', vi: 'Hãy tả một lần bạn lỡ một cuộc hẹn quan trọng.', bullets: ['what the appointment was', 'why you missed it', 'what happened after that', 'and explain how you felt'] },
          { part: 2, q: 'Describe a time when you forgot something important.', vi: 'Hãy tả một lần bạn quên một việc quan trọng.', bullets: ['what you forgot', 'when it happened', 'what you did about it', 'and explain how you felt'] }
        ]
      }
    },
    {
      id: 'hs30', video: 30, unit: 'Part 2: Describe a situation', minutes: 23,
      title: 'Part 2: Tả một lần bạn phải cư xử lịch sự (xếp hàng ở sân bay)',
      goal: 'Kể tình huống phải lịch sự có hội thoại ngắn, cảm xúc thay đổi và bài học rút ra, mọi chi tiết bám đúng đề.',
      points: [
        "Đề hỏi lúc bạn phải giữ lịch sự. Chọn một tình huống khiến bạn dễ nổi nóng, chẳng hạn bị chen hàng ở sân bay. Chỉ kể đủ bối cảnh để người nghe hiểu vì sao bạn bực.",
        "Cho thấy bạn đã kiềm chế bằng chính câu bạn nói. Thay vì ra lệnh “Go to the back!”, mở lời bằng “Excuse me…” rồi nhắc quy tắc hoặc đưa ra một lời đề nghị.",
        "Ví dụ: “I nearly lost my temper when a man stepped in front of me. Instead, I said, ‘Excuse me, the queue starts just over there.’ He apologised and moved to the back.”",
        "“I nearly lost my temper” là suýt nổi nóng. “Instead” đánh dấu điều bạn chọn làm thay cho phản ứng ban đầu. Nói thêm mình cảm thấy thế nào khi sự việc kết thúc và vì sao.",
        "Thử ngay: Có người nói chuyện lớn trong thư viện. Kể bạn thấy thế nào, nói nguyên văn một câu nhắc khéo bằng tiếng Anh rồi kể phản ứng của người đó. Câu nào cho thấy bạn đã giữ lịch sự?"
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about a situation when I was queueing at the airport. Last month, I went to visit Thailand with some of my friends. I remembered that our return flight would be taking off at 7:30, so we had to be at the airport at least an hour in advance for check-in.', vi: 'Mở đầu và đầu câu chuyện.' },
        { kind: 'model', text: 'When we got to the airport, we were amazed at the long lines of people waiting for check-in. We went to queue in line 1, and I couldn\'t imagine how long we would have to wait for our turn. Everything was going normally when a man came out of nowhere and suddenly cut in front of me in the queue. I was shocked and almost lost my temper, but I knew that I needed to stay calm and be polite.', vi: 'Diễn biến (1).' },
        { kind: 'model', text: 'I said politely, "Excuse me, there is a queue, and we need to wait in line." Then he said, "I know, but I\'m tired of waiting." After hearing what he said, I became very angry, but I needed to behave in the right way. It would have been rude if I had shouted or yelled at him in front of so many people, so I smiled and said, "I know, we\'re all tired. No one likes waiting, but we have to. I\'ve been waiting for nearly an hour."', vi: 'Diễn biến (2): hội thoại.' },
        { kind: 'model', text: 'After learning that I had been waiting for that length of time, he slowly returned to the back of the queue.', vi: 'Kết quả.' },
        { kind: 'model', text: 'Whenever I think of that time, I still feel glad. I was very glad that I had controlled my temper and behaved politely. Now, I constantly remind myself that I have to stay calm in every situation, whether it\'s good or bad, so that I don\'t regret anything. So, this is the situation that I wanted to tell you about today.', vi: 'Cảm nhận và kết.' },
        { kind: 'bad', text: 'It would have been rude if I shouted at him.', vi: 'Điều kiện loại 3 (việc trong quá khứ): if I had shouted at him.' }
      ],
      practice: {
        type: 'speak',
        task: 'Kể một tình huống bạn phải giữ lịch sự hoặc bình tĩnh trong khoảng 2 phút. Có ít nhất 1 câu hội thoại trích dẫn (I said politely, "..."), 2 cảm xúc khác nhau (shocked → glad...), và 1 bài học (Now, I constantly remind myself that...).',
        shadow: [
          'Everything was going normally when a man came out of nowhere.',
          'I was shocked and almost lost my temper, but I knew that I needed to stay calm.',
          'It would have been rude if I had shouted at him in front of so many people.',
          'I was very glad that I had controlled my temper.'
        ],
        questions: [
          { part: 2, q: 'Describe a situation when you had to be polite.', vi: 'Hãy tả một lần bạn phải cư xử lịch sự.', bullets: ['when and where it happened', 'who you were with', 'why you had to be polite', 'and explain how you felt about it'] },
          { part: 2, q: 'Describe a time when you had to stay calm.', vi: 'Hãy tả một lần bạn phải giữ bình tĩnh.', bullets: ['what happened', 'when and where it happened', 'why it was hard to stay calm', 'and explain how you felt afterwards'] },
          { part: 2, q: 'Describe a time when someone was rude to you.', vi: 'Hãy tả một lần có người cư xử thô lỗ với bạn.', bullets: ['who the person was', 'what they did', 'how you reacted', 'and explain how you felt about it'] }
        ]
      }
    },
    {
      id: 'hs31', video: 31, unit: 'Part 2: Describe an object', minutes: 27,
      title: 'Part 2: Tả một đồ vật (chiếc ghế lười trong nhà)',
      goal: 'Tả một đồ vật bằng khung 5 phần: nguồn gốc, vẻ bề ngoài (kích thước, màu, trọng lượng, chất liệu, hình dáng), công dụng và cảm nhận.',
      points: [
        "Nêu món đồ và bạn có nó từ đâu. “Furniture” là danh từ không đếm được: một món đồ nội thất là “a piece of furniture”. Nếu biết tên cụ thể, cứ nói “a beanbag chair” (ghế lười).",
        "Hãy tưởng tượng người nghe phải nhận ra chiếc ghế trong một căn phòng. Chọn màu, hình dáng, chất liệu hoặc kích thước, rồi nối một đặc điểm với cách bạn dùng nó. Chẳng hạn, ghế nhẹ nên dễ di chuyển.",
        "Ví dụ: “My sister gave me a round blue beanbag. It’s much lighter than my old chair, so I can move it over to the window whenever I want to read.”",
        "“Lighter than” giúp hình dung trọng lượng qua so sánh. Để nói công dụng, dùng “I use it to read” hoặc “I use it for reading”. Để nói dự định, dùng “I’m thinking of buying…” (tôi đang tính mua…).",
        "Thử ngay: Nhìn quanh phòng, chọn một món đồ. Nói ai mua, ba đặc điểm, bạn dùng vào việc gì và có định thay không. Thử bỏ tên món đồ xem người nghe có đoán được không."
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about my beanbag chair, which my friend gave me on my last birthday. She told me that at first, she didn\'t know what gift to give me because there were so many choices. But she knew that I had just moved into a new apartment and I had always wanted to have a big beanbag chair in my living room. So she decided to buy me one.', vi: 'Mở đầu và thông tin cơ bản (Ban đầu – Lúc sau).' },
        { kind: 'model', text: 'It\'s blue, but not exactly plain blue. It has some images of stars on it. It\'s huge. It\'s even bigger than me! But it\'s not too heavy. I think it weighs around 5 or 6 kilograms. It\'s made of natural cotton, so it\'s very soft and easy to wash.', vi: 'Cốt lõi: vẻ bề ngoài.' },
        { kind: 'model', text: 'I put it by the window because I thought it was the perfect spot to relax and enjoy fresh air and the beautiful view of my rose garden. I use it almost every day to read books, watch movies, or sometimes, I just sit and enjoy the view and do nothing.', vi: 'Cốt lõi: chỗ đặt và công dụng.' },
        { kind: 'model', text: 'I\'m not the only one in my family who uses that chair. All of my family members use it, and they really love it, especially my little brother. I think he could sit on that chair all day without feeling bored.', vi: 'Kéo dài: người khác cũng dùng.' },
        { kind: 'model', text: 'I have to say that I really love it; it\'s so comfortable, and it makes our living room more relaxing. I\'m thinking of buying another one for my bedroom, but my room is quite small for a big chair like that. I don\'t want to buy a small one because for me, when it comes to beanbag chairs, the bigger the better. So, if I had to talk about a piece of furniture in my home, it would have to be my beanbag chair.', vi: 'Cảm nhận và kết.' },
        { kind: 'bad', text: 'It\'s very huge, and it\'s the most perfect spot to relax.', vi: 'huge, perfect đã là mức cao nhất: It\'s huge; the perfect spot.' }
      ],
      practice: {
        type: 'speak',
        task: 'Tả một đồ vật trong khoảng 2 phút. Bắt buộc có: nguồn gốc (tự mua hoặc được tặng, kéo dài bằng At first... Then... So...), ít nhất 3 đặc điểm bề ngoài (có 1 câu so sánh hoặc số đo), công dụng (I use it to...), và 1 câu "I\'m thinking of...".',
        shadow: [
          'It\'s blue, but not exactly plain blue.',
          'It\'s even bigger than me!',
          'It\'s made of natural cotton, so it\'s very soft and easy to wash.',
          'When it comes to beanbag chairs, the bigger the better.'
        ],
        questions: [
          { part: 2, q: 'Describe a piece of furniture in your home.', vi: 'Hãy tả một món đồ nội thất trong nhà bạn.', bullets: ['what it is', 'where you got it', 'what it looks like', 'and explain why it is important to you'] },
          { part: 2, q: 'Describe a useful object you use every day.', vi: 'Hãy tả một đồ vật hữu ích bạn dùng mỗi ngày.', bullets: ['what it is', 'where you got it', 'how you use it', 'and explain why it is useful'] },
          { part: 2, q: 'Describe something you bought recently that you are happy with.', vi: 'Hãy tả một món bạn mới mua mà bạn rất hài lòng.', bullets: ['what it is', 'where you bought it', 'how much it cost', 'and explain why you are happy with it'] }
        ]
      }
    },
    {
      id: 'hs32', video: 32, unit: 'Part 2: Describe an object', minutes: 20,
      title: 'Part 2: Tả một món quần áo được tặng (chiếc áo phông)',
      goal: 'Tả quần áo bằng khung đồ vật: kéo dài từng câu một chút, tả kiểu dáng, màu, chất liệu, cách mặc và tặng ngược lại.',
      points: [
        "Đề hỏi một món quần áo có người mua cho bạn. Mở bằng tên món đồ, người tặng và dịp tặng. Nói thêm vì sao họ chọn đúng kiểu ấy: màu bạn hay mặc, môn thể thao bạn chơi hoặc một câu bạn thích.",
        "Tả từ cái nhìn thấy đến cảm giác khi mặc: “short sleeves” là tay ngắn, “a round neck” là cổ tròn, “made of cotton” là làm bằng vải cotton. Nếu áo có chữ, hãy chọn dòng chữ có ý nghĩa với bạn.",
        "Ví dụ: “My friend gave me a white cotton T-shirt with the words ‘One more try’ on the front. I wear it with jeans on exam days because the message helps me relax.”",
        "“Wear it with…” cho biết bạn phối món đồ với gì. Câu sau giải thích vì sao một chiếc áo đơn giản lại đặc biệt. Muốn kể chuyện tặng lại, có thể nói “I’m thinking of buying her a similar one.”",
        "Thử ngay: Tả một món đồ bạn được tặng. Thay “It’s nice” bằng một chi tiết về kiểu dáng, một chi tiết về chất liệu và một lần bạn mặc nó. Vì sao người tặng lại chọn món này cho bạn?"
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about a T-shirt that one of my best friends gave me on my last birthday, which was three months ago. She told me that at first, she didn\'t know what gift to give me because there were so many choices. But she knew that I liked wearing white T-shirts with some motivational quotes on them, so she decided to buy me one.', vi: 'Mở đầu và thông tin cơ bản.' },
        { kind: 'model', text: 'It\'s a basic T-shirt with short sleeves and a round neckline. It is quite simple; it\'s white, but not exactly plain white. It has some images of stars and an inspirational quote on it. I really love the quote, which is "Your dream doesn\'t have an expiration date. Take a deep breath and try again." It\'s made of pure cotton, so it\'s very soft and easy to wash.', vi: 'Cốt lõi: vẻ bề ngoài.' },
        { kind: 'model', text: 'I usually wear it when I hang out with my friends. It\'s very comfortable and easy to mix and match with my jeans. I can wear it with almost everything I have: jeans, shorts or skirts. I think it will never be out of fashion. We can see that white T-shirts are always trendy and stylish.', vi: 'Cốt lõi: cách mặc.' },
        { kind: 'model', text: 'I have to say that I really love it. Whenever I wear that T-shirt, I feel like I have more motivation, and whenever I fail to do something, I often look at the quote printed on the T-shirt, and it immediately lifts my spirits.', vi: 'Cảm nhận.' },
        { kind: 'model', text: 'My friend\'s birthday is coming, and I\'m thinking of buying her a similar T-shirt with a different quote. One of the quotes that I love most is "Push yourself, because no one else is going to do it for you." I think I\'ll buy her a T-shirt with that quote. So, if I had to talk about an item of clothing bought for me, it would have to be this T-shirt.', vi: 'Kéo dài bằng tặng ngược lại, và kết.' },
        { kind: 'bad', text: 'I usually use it when I hang out with my friends.', vi: 'Với quần áo dùng wear: I usually wear it when...' }
      ],
      practice: {
        type: 'speak',
        task: 'Tả một món quần áo trong khoảng 2 phút: mở đầu kéo dài dần, nguồn gốc (At first... But... so...), kiểu dáng – màu – chất liệu, cách mặc (wear, mix and match with), cảm nhận, và 1 câu "I\'m thinking of buying..." cho mình hoặc để tặng người khác.',
        shadow: [
          'It\'s a basic T-shirt with short sleeves and a round neckline.',
          'It\'s white, but not exactly plain white.',
          'It\'s very comfortable and easy to mix and match with my jeans.',
          'I\'m thinking of buying her a similar T-shirt with a different quote.'
        ],
        questions: [
          { part: 2, q: 'Describe an item of clothing bought for you.', vi: 'Hãy tả một món quần áo ai đó đã mua cho bạn.', bullets: ['what it is', 'who bought it for you', 'when you wear it', 'and explain how you feel about it'] },
          { part: 2, q: 'Describe your favourite piece of clothing.', vi: 'Hãy tả món quần áo bạn thích nhất.', bullets: ['what it is', 'when you got it', 'when you wear it', 'and explain why it is your favourite'] },
          { part: 2, q: 'Describe something you wear on special occasions.', vi: 'Hãy tả thứ bạn mặc vào những dịp đặc biệt.', bullets: ['what it is', 'where you got it', 'when you wear it', 'and explain why you like wearing it'] }
        ]
      }
    },
    {
      id: 'hs33', video: 33, unit: 'Part 2: Describe an object', minutes: 21,
      title: 'Part 2: Tả một món quà bạn đã tặng (bức hình có câu nói truyền cảm hứng)',
      goal: 'Tả món quà đã tặng: giữ bí mật món quà để kéo dài, kể quá trình mua, câu chuyện của người nhận và thông điệp bạn muốn gửi.',
      points: [
        "Lần này bạn là người tặng. Giới thiệu người nhận và dịp tặng, rồi kể họ đang cần gì. Bạn có thể đợi đến lúc kể xong lý do mới tiết lộ món quà, miễn là người nghe vẫn theo được câu chuyện.",
        "Kể bạn đã cân nhắc gì và vì sao chọn món này. Chỉ tả chi tiết liên quan đến thông điệp: nếu đó là ảnh có dòng chữ, “It read…” nghĩa là trên đó có viết…",
        "Ví dụ: “My sister was moving away for university, so I gave her a framed photo of us. On the back, I wrote, ‘Call me any time.’ She keeps it next to her desk.”",
        "Dòng chữ và chỗ đặt ảnh cho thấy món quà có ý nghĩa với cả người tặng lẫn người nhận. Nói rõ điều bạn muốn gửi gắm bằng “I wanted her to know…” (tôi muốn em ấy biết…).",
        "Thử ngay: Chọn một người bạn sắp đi xa. Bạn sẽ mua gì, vì sao bỏ qua lựa chọn ban đầu, và muốn người ấy nhớ điều gì khi dùng món quà? Kể lại bằng chính lời của bạn."
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about a gift that I gave to my younger sister on her 18th birthday, which was two months ago.', vi: 'Mở đầu.' },
        { kind: 'model', text: 'At first, I didn\'t know what gift to give her because there were so many choices. Then, I realised that after her birthday, she would enter university, which meant that she would have to live far from home. So, I decided to choose a gift that she could bring with her anywhere she went, and it had to be something meaningful. After two days of thinking, I eventually decided to buy her a photo with an inspirational quote on it.', vi: 'Thông tin cơ bản: giữ bí mật món quà.' },
        { kind: 'model', text: 'There was a souvenir shop near where I live, so I went to the shop that afternoon. After looking for a while, I stopped at a photo with a quote that I found really inspiring. It read: "There are no limits to what you can accomplish, except the limits you place on your own thinking."', vi: 'Quá trình mua.' },
        { kind: 'model', text: 'It\'s a simple photo. The quote is written in black on a white background. The frame is made of metal and painted black, but not exactly plain black. It has some images of stars on it.', vi: 'Cốt lõi: vẻ bề ngoài.' },
        { kind: 'model', text: 'She told me that she hung it above her desk because that was where she worked every day. Last month, she called me and said, "Hey sis, do you remember the quote in the photo you gave me on my 18th birthday? It\'s so meaningful. Whenever I feel like quitting, I look at the photo, and it lifts my spirits immediately."', vi: 'Cốt lõi: câu chuyện của người nhận.' },
        { kind: 'model', text: 'The reason why I chose this photo is that I wanted my sister to have faith in herself, to believe that she can do anything as long as she puts her heart into it. I knew that living far away from home for the first time would be very difficult, and I wanted my sister to be stronger and more confident in her abilities. So, if I had to talk about a gift I recently gave to someone, it would have to be this photo.', vi: 'Cảm nhận (thông điệp) và kết.' },
        { kind: 'bad', text: 'I wanted my sister has faith in herself.', vi: 'want sb to V: I wanted my sister to have faith in herself.' }
      ],
      practice: {
        type: 'speak',
        task: 'Tả một món quà trong khoảng 2 phút: chưa nói ngay món quà (nói hoàn cảnh và ý nghĩa trước), kể quá trình mua, tả vẻ bề ngoài, 1 câu chuyện của người nhận, rồi thông điệp (The reason why I chose... is that I wanted... to...).',
        shadow: [
          'So, I decided to choose a gift that she could bring with her anywhere she went.',
          'After two days of thinking, I eventually decided to buy her a photo.',
          'The quote is written in black on a white background.',
          'I wanted my sister to have faith in herself.'
        ],
        questions: [
          { part: 2, q: 'Describe a gift you recently gave to someone.', vi: 'Hãy tả một món quà bạn mới tặng ai đó.', bullets: ['what the gift was', 'who you gave it to', 'why you chose it', 'and explain how the person felt about it'] },
          { part: 2, q: 'Describe a gift you received that was special to you.', vi: 'Hãy tả một món quà bạn nhận được và rất đặc biệt với bạn.', bullets: ['what it was', 'who gave it to you', 'when you received it', 'and explain why it was special'] },
          { part: 2, q: 'Describe a present you would like to give to a friend.', vi: 'Hãy tả một món quà bạn muốn tặng một người bạn.', bullets: ['who the friend is', 'what the present is', 'why you would choose it', 'and explain how you think your friend would feel'] }
        ]
      }
    },
    {
      id: 'hs34', video: 34, unit: 'Part 2: Describe your favourite', minutes: 27,
      title: 'Part 2: Tả thứ bạn yêu thích (trang web yêu thích)',
      goal: 'Biết đề "favourite" nào dùng lại khung cũ, đề nào phải tự lập dàn ý từ gợi ý You should say, và tả một trang web yêu thích.',
      points: [
        "Gặp đề “favourite”, trước hết xem mình cần tả người, nơi chốn hay đồ vật. Nếu không có sẵn cách kể, như khi tả một trang web, hãy biến từng gợi ý sau “You should say” thành câu hỏi ngắn.",
        "Với trang web, ghi bốn ý: trang gì, biết đến từ đâu, thường làm gì trên đó và vì sao quay lại. Dành nhiều thời gian nhất cho một lần bạn dùng trang đó để giải quyết một việc cụ thể.",
        "Ví dụ: “I first heard about this website when a friend sent me a link. The listening clips were so short that I could finish one while I was waiting for the bus.”",
        "“So short that…” nối đặc điểm với lợi ích: vì đoạn nghe ngắn nên tranh thủ học được. Thay vì chỉ nói trang web hữu ích, hãy nói thói quen hoặc kỹ năng nào của bạn đã thay đổi.",
        "Thử ngay: Tả trang bạn mở nhiều nhất tuần này. Trả lời “How did you find it?” rồi “What did you learn from it?”. Thử đổi trang web thành một ứng dụng mà vẫn giữ cách sắp xếp ý trên."
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about a website called tonyrobbins.com, which is one of the most useful websites that I\'ve ever visited.', vi: 'Mở đầu.' },
        { kind: 'model', text: 'I first heard about the website about two years ago when my friend gave me a book written by Tony Robbins on my birthday. The book is called Awaken the Giant Within. I have to say that this book is so inspirational and helpful that I decided to do more research about the author. That is how I found out about his useful website, which provides its readers with a wide range of skills, tips and strategies to make life more meaningful.', vi: 'Thông tin cơ bản: kể vòng.' },
        { kind: 'model', text: 'This website has thousands of articles about different aspects of life, such as career and business, love and relationships, leadership and impact, or health and vitality. If I have a problem, I feel like I can just go to his website and find the solution there. I\'m more interested in business and leadership, so I usually read articles related to these areas.', vi: 'Cốt lõi: nội dung.' },
        { kind: 'model', text: 'I\'ve learned a great deal from those articles. For example, the articles about productivity have taught me how to use time more wisely to get more things done, how to increase my work performance and how to have more energy to work more effectively. Another example is that I really want to start my own business in the future, and reading articles about business on his website helps me to know more about the steps that I could take to accomplish my goals.', vi: 'Cảm nhận: học được gì.' },
        { kind: 'model', text: 'So, if I had to talk about one of my favourite websites, it would have to be tonyrobbins.com.', vi: 'Kết.' },
        { kind: 'bad', text: 'It provides its readers a wide range of skills.', vi: 'provide sb with sth: provides its readers with a wide range of skills.' }
      ],
      practice: {
        type: 'speak',
        task: 'Trước khi nói, đọc các gợi ý của đề và xếp chúng vào thông tin cơ bản, cốt lõi, cảm nhận; tự thêm 1–2 câu hỏi. Rồi nói khoảng 2 phút, có "I first heard about... when...", một câu "so... that... I decided to..." và phần "I\'ve learned a great deal from...".',
        shadow: [
          'I first heard about the website about two years ago.',
          'That is how I found out about his useful website.',
          'I\'m more interested in business, so I usually read articles related to this area.',
          'I\'ve learned a great deal from those articles.'
        ],
        questions: [
          { part: 2, q: 'Describe your favourite website.', vi: 'Hãy tả trang web bạn yêu thích.', bullets: ['what type of website it is', 'how you found out about it', 'what it allows you to do', 'and explain why you find it useful'] },
          { part: 2, q: 'Describe your favourite book.', vi: 'Hãy tả cuốn sách bạn yêu thích.', bullets: ['what book it is', 'how you found out about it', 'what it is about', 'and explain why you like it'] },
          { part: 2, q: 'Describe a TV programme you enjoy watching.', vi: 'Hãy tả một chương trình TV bạn thích xem.', bullets: ['what it is', 'how you first heard about it', 'what it is about', 'and explain why you enjoy it'] }
        ]
      }
    },
    {
      id: 'hs35', video: 35, unit: 'Part 2: Describe your favourite', minutes: 26,
      title: 'Part 2: Tả khoảng thời gian yêu thích trong ngày (buổi sáng)',
      goal: 'Tự lập dàn ý cho đề "favourite" lạ: lý do 1 là một câu chuyện, lý do 2 là các hoạt động có chi tiết, cảm nhận về thói quen.',
      points: [
        "Chọn một khoảng giờ cụ thể trong ngày. Đừng chỉ kể từ lúc thức dậy đến khi đi học. Hãy cho người nghe hiểu điều gì bạn làm được vào giờ ấy mà những lúc khác khó làm.",
        "Bạn có thể kể hai lý do: một lần bạn nhận ra mình cần đổi thói quen và một hoạt động bạn thích làm vào giờ đó. Dùng “I spend ten minutes reading” để nói mình dành mười phút đọc sách.",
        "Ví dụ: “I used to check my phone as soon as I woke up. Now I spend the first ten minutes reading by the window. It’s the only time nobody needs me to reply to anything.”",
        "“I used to check” là trước đây thường xem, giờ đã khác. “I’m used to getting up early” lại có nghĩa là đã quen dậy sớm. Câu cuối của ví dụ giải thích vì sao mười phút ấy đáng quý.",
        "Thử ngay: Chọn giờ bạn thích nhất. Kể một thay đổi bằng “I used to…”, rồi kể hai việc bạn làm bây giờ. Kết bằng câu trả lời cho “Why is that the best time for you?”."
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about the morning, which is my favourite part of the day. I love the morning, especially the early morning, from 5 to 6 am, which I think is the ideal time of the day to watch the sunrise and enjoy the tranquillity of the city before it wakes up.', vi: 'Mở đầu và thông tin cơ bản.' },
        { kind: 'model', text: 'One of the reasons why I love the morning is that I have a story associated with it that I want to tell you. I consider myself a morning person. I get up quite early, at around 5:30 am every morning, but I used to get up very late, around 9 or 10 am. After a long period of getting up late and skipping breakfast, I realised that my health was getting worse and I always felt tired. That period was really a nightmare for me. Then one day, I decided to make a positive change, which was getting up early, because I wanted to improve my health as well as my work productivity. And I did it.', vi: 'Cốt lõi, lý do 1: câu chuyện.' },
        { kind: 'model', text: 'Another reason is that I think the early morning is the best time of the day when I can have some real "me time". It\'s very quiet, so I can easily concentrate on anything I want to do. I love spending the first 10 minutes doing some basic exercises. It\'s a great way to kick off a productive day. Then, I spend the next 5 to 10 minutes looking at my vision board, which reminds me of the goals I need to accomplish this month or this year.', vi: 'Cốt lõi, lý do 2: hoạt động (1).' },
        { kind: 'model', text: 'Next, I look through my daily to-do list, which I usually prepare the night before. After that, I go straight to the kitchen and prepare a healthy breakfast. I usually have tuna salad or boiled eggs with lots of veggies for breakfast. After breakfast, I often read a book or listen to an audio book for 20 minutes before starting my work.', vi: 'Cốt lõi, lý do 2: hoạt động (2).' },
        { kind: 'model', text: 'I know it looks like a perfect morning, but I have to say that it took me a very long time to get into the habits of getting up early, exercising regularly, having a healthy breakfast and reading books in the morning. Now, I\'m still trying to maintain these habits. So, if I had to talk about my favourite part of the day, it would have to be the morning.', vi: 'Cảm nhận và kết.' },
        { kind: 'bad', text: 'I used to getting up very late.', vi: 'used to + V nguyên mẫu (đã từng): I used to get up very late. Còn quen với: I\'m used to getting up early.' }
      ],
      practice: {
        type: 'speak',
        task: 'Lập dàn ý từ gợi ý của đề (thời điểm → thông tin cơ bản; làm gì và vì sao thích → cốt lõi; cảm nhận). Nói khoảng 2 phút, có 1 câu chuyện "I used to... Then one day, I decided to...", 2–3 hoạt động với spend + thời gian + V-ing, mỗi hoạt động thêm 1 chi tiết.',
        shadow: [
          'I consider myself a morning person.',
          'I used to get up very late, around 9 or 10 am.',
          'It\'s a great way to kick off a productive day.',
          'It took me a very long time to get into the habit of getting up early.'
        ],
        questions: [
          { part: 2, q: 'Describe your favourite part of the day.', vi: 'Hãy tả khoảng thời gian bạn thích nhất trong ngày.', bullets: ['what time of the day it is', 'what you usually do then', 'and explain why it is your favourite'] },
          { part: 2, q: 'Describe a good habit you have.', vi: 'Hãy tả một thói quen tốt của bạn.', bullets: ['what the habit is', 'when you started it', 'how it helps you', 'and explain how you keep it'] },
          { part: 2, q: 'Describe a time of the year you enjoy most.', vi: 'Hãy tả khoảng thời gian trong năm bạn thích nhất.', bullets: ['what time of the year it is', 'what the weather is like', 'what you do then', 'and explain why you enjoy it'] }
        ]
      }
    },
    {
      id: 'hs36', video: 36, unit: 'Part 2: Describe your favourite', minutes: 27,
      title: 'Part 2: Tả loài động vật hoang dã yêu thích (con báo)',
      goal: 'Tả một loài động vật: nơi sống, vẻ ngoài, cách săn mồi và cảm nhận, với các cụm dùng được cho hầu hết loài vật.',
      points: [
        "Khi tả một loài, có thể dùng số nhiều “Leopards are…” hoặc số ít “The leopard is…”. Nêu nơi loài ấy sống và bạn từng thấy nó ở đâu. Nếu chỉ thấy trong phim, cứ nói rõ như vậy.",
        "Chọn một đặc điểm nhìn thấy được rồi giải thích nó giúp con vật làm gì. Với báo hoa mai, nói vì sao hoa văn trên lông giúp nó ẩn mình. Không cần đoán cân nặng hay các số liệu mình không chắc.",
        "Ví dụ: “I’ve only seen leopards in documentaries. In one scene, I couldn’t spot a leopard among the trees until it moved. Its coat blended in so well with the shadows.”",
        "“Spot” ở đây là nhìn ra, còn “blend in with” là hòa vào cảnh xung quanh. Kể tiếp cách nó lặng lẽ đến gần con mồi rồi giải thích vì sao bạn ấn tượng với sự kiên nhẫn ấy.",
        "Thử ngay: Chọn một loài khác. Ghi nơi sống, hai đặc điểm ngoại hình, một hành vi và cảm nhận. Hãy nối ngoại hình với hành vi bằng “This helps it…” để tránh chỉ liệt kê."
      ],
      examples: [
        { kind: 'model', text: 'I\'m going to talk about leopards, which are one of my favourite wild animals. Leopards can be found in various places such as sub-Saharan Africa, eastern and southern Asia, India and China. They live in a variety of habitats including rainforests, mountains, grasslands and deserts. I\'ve never had the chance to see a leopard in the wild, but I saw one at the zoo near where I live.', vi: 'Mở đầu và thông tin cơ bản.' },
        { kind: 'model', text: 'They are quite small compared to lions or tigers. An adult leopard can weigh between 30 and 90 kilograms. They have relatively short limbs and a long body. They are distinguished by their unique and attractive fur. I think this is the reason why a large number of leopards have been hunted, which is so sad.', vi: 'Cốt lõi: vẻ bề ngoài.' },
        { kind: 'model', text: 'When it comes to their hunting techniques, leopards are supremely skilled hunters. I\'ve watched lots of videos about leopards hunting in the wild, and I\'m really amazed by their strategies to stalk and kill their prey. They choose their target very carefully and are willing to wait until they think it\'s the right time to attack. They try to approach as close as possible and take down their prey with a bite to the neck or throat.', vi: 'Cốt lõi: cách săn mồi.' },
        { kind: 'model', text: 'The sad thing is that in recent years, the number of wild leopards has declined dramatically because of habitat loss, illegal hunting and poaching. I really hope that governments and wildlife conservationists will do more to protect these animals. So, if I had to talk about my favourite wild animal, it would have to be the leopard.', vi: 'Cảm nhận và kết.' },
        { kind: 'model', text: 'I\'ve learned a great deal from leopards. By watching documentaries about them, I\'ve learned how to make more careful decisions and how to be more patient.', vi: 'Cảm nhận theo hướng học được gì.' },
        { kind: 'bad', text: 'The number of wild leopards have declined dramatically.', vi: 'The number of... là chủ ngữ số ít: has declined.' }
      ],
      practice: {
        type: 'speak',
        task: 'Tả một loài động vật trong khoảng 2 phút: nơi sống và môi trường sống, đã thấy chưa, vẻ bề ngoài (kích thước, cân nặng, 2–3 bộ phận, đặc điểm nhận dạng), một điều đặc biệt (cách săn mồi hoặc cách sống), rồi cảm nhận.',
        shadow: [
          'Leopards can be found in various places such as Africa and Asia.',
          'They are distinguished by their unique and attractive fur.',
          'When it comes to their hunting techniques, leopards are supremely skilled hunters.',
          'The number of wild leopards has declined dramatically because of habitat loss.'
        ],
        questions: [
          { part: 2, q: 'Describe your favourite wild animal.', vi: 'Hãy tả loài động vật hoang dã bạn yêu thích.', bullets: ['what the animal is and what it looks like', 'where it lives', 'and explain how you feel about this animal'] },
          { part: 2, q: 'Describe an animal that is important in your country.', vi: 'Hãy tả một loài vật quan trọng ở nước bạn.', bullets: ['what animal it is', 'what it looks like', 'why it is important', 'and explain how you feel about it'] },
          { part: 2, q: 'Describe a zoo or wildlife park you have visited.', vi: 'Hãy tả một sở thú hoặc công viên động vật hoang dã bạn từng đến.', bullets: ['where it is', 'when you went there', 'what animals you saw', 'and explain how you felt about the visit'] }
        ]
      }
    },
    {
      id: 'hs37', video: 37, unit: 'Part 3', minutes: 30,
      title: 'Part 3: Lưu ý quan trọng và 4 cách trả lời (dạng Agree or Disagree)',
      goal: 'Biết cách xin giám khảo nhắc lại, câu kéo dài thời gian suy nghĩ, và 4 cách triển khai câu trả lời Part 3: liệt kê, tuỳ trường hợp, nói điều ngược lại, ví dụ.',
      points: [
        "Part 3 thường mở rộng từ chuyện cá nhân sang vấn đề chung. Nếu nghe chưa rõ, hỏi “Could you repeat that, please?”. Nếu đã hiểu, nói ngay bạn đồng ý, không đồng ý hay chỉ đồng ý trong trường hợp nào.",
        "Có bốn cách phát triển ý: thêm một lý do khác, chia theo từng hoàn cảnh, thử hình dung điều ngược lại hoặc đưa một ví dụ. Chọn cách làm rõ quan điểm của bạn, không cần dùng cả bốn.",
        "Ví dụ: “Should all students have a part-time job?” → “Not necessarily. A weekend job can teach students to manage money, but late shifts can leave them too tired to concentrate in class.”",
        "“Not necessarily” nghĩa là “không nhất thiết”. Cùng một việc đi làm, nhưng ca cuối tuần và ca khuya có thể dẫn đến hai kết quả khác nhau. Câu trả lời đã nêu rõ khi nào bạn đồng tình, khi nào bạn dè dặt.",
        "Thử ngay: “Should schools teach children how to manage money?” Nêu ý kiến và một lý do. Nói lại lần hai bằng cách thêm một ví dụ hoặc hình dung điều gì xảy ra nếu trường không dạy."
      ],
      examples: [
        { kind: 'model', text: 'I\'m sorry, I didn\'t catch that. Could you speak more slowly, please? / Could you repeat that, please? / Could you explain the word "workaholics" to me, please?', vi: 'Đề nghị giám khảo.' },
        { kind: 'model', text: 'That\'s a difficult question. To be honest, I don\'t know much about this topic, but if I had to guess, I would say...', vi: 'Kéo dài thời gian suy nghĩ.' },
        { kind: 'model', text: 'I don\'t really agree with that. First, a lot of celebrities don\'t actually use the products they advertise, so they don\'t really know whether those products are good or bad. Another reason is that they do it mainly because of the money they get. Celebrities have a great impact on the spending habits of ordinary people, especially their fans. So, companies are willing to pay huge amounts of money to hire famous people to advertise their products on TV.', vi: 'Cách 1, liệt kê. Câu hỏi: Do you agree that famous people should be used to advertise products on TV?' },
        { kind: 'model', text: 'I think it really depends. If they have to meet with clients every day, then I would say yes. They should definitely dress up for their clients. However, if their work only involves sitting at their desks and doing paperwork, then I don\'t think they need to wear very formal clothes because it is not necessary, and it would make them feel uncomfortable.', vi: 'Cách 2, tuỳ trường hợp. Câu hỏi: Should office workers all wear very formal clothes?' },
        { kind: 'model', text: 'Yes, it would be a great idea for children to learn about money management skills at school. I think if we teach children about financial management at an early age, they might not face the problems that many young adults do now. These days, a lot of young adults are struggling financially and are burdened with thousands of dollars in credit card debt. I think the main reason for this is that they didn\'t have a chance to learn how to manage their money at school.', vi: 'Cách 3, điều ngược lại. Câu hỏi: Should schools teach children how to manage money?' },
        { kind: 'model', text: 'Yes, I think 18 is the perfect age for young adults to live on their own. This is because when we reach the age of 18, I think we are mature enough to make our own decisions and to explore the outside world. At that age, I don\'t think we need our parents to be with us all the time. We can actually do basic things, such as cooking, paying bills and managing our own money.', vi: 'Cách 4, ví dụ. Câu hỏi: Is there a right age for young adults to stop living with their parents?' },
        { kind: 'bad', text: 'We are enough mature to make our own decisions.', vi: 'enough đứng sau tính từ: mature enough to make our own decisions.' }
      ],
      practice: {
        type: 'speak',
        task: 'Mỗi câu: trả lời trực tiếp (agree / disagree / it depends) rồi triển khai bằng ít nhất 1 trong 4 cách (liệt kê, tuỳ trường hợp, điều ngược lại, ví dụ), cố kết hợp 2 cách. Bí ý thì dùng câu kéo dài thời gian suy nghĩ trước.',
        shadow: [
          'I\'m sorry, I didn\'t catch that. Could you repeat that, please?',
          'That\'s a difficult question, but if I had to guess, I would say...',
          'I think it really depends.',
          'Another reason is that they do it mainly because of the money they get.'
        ],
        questions: [
          { part: 3, q: 'Do you agree that children should be allowed to use smartphones at school?', vi: 'Bạn có đồng ý rằng trẻ em nên được dùng điện thoại ở trường không?' },
          { part: 3, q: 'Do you agree that celebrities should be role models for young people?', vi: 'Bạn có đồng ý rằng người nổi tiếng nên là hình mẫu cho người trẻ không?' },
          { part: 3, q: 'Do you agree or disagree that people should retire at the age of 60?', vi: 'Bạn đồng ý hay không với việc mọi người nên nghỉ hưu ở tuổi 60?' },
          { part: 3, q: 'Do you agree that it is better to work for a big company than a small one?', vi: 'Bạn có đồng ý rằng làm cho công ty lớn tốt hơn công ty nhỏ không?' }
        ]
      }
    },
    {
      id: 'hs38', video: 38, unit: 'Part 3', minutes: 40,
      title: 'Part 3: Dạng Advantages and disadvantages',
      goal: 'Trả lời câu hỏi lợi ích, bất lợi ở Part 3 bằng câu giới thiệu + liệt kê có triển khai, kết hợp ví dụ và câu chốt.',
      points: [
        "Trước khi nghĩ ý, nghe xem câu hỏi cần mặt nào. “Benefits” hoặc “advantages” là lợi ích; “drawbacks” hoặc “disadvantages” là bất lợi. Nếu chỉ hỏi bất lợi, hãy tập trung vào khó khăn. Nếu hỏi “pros and cons”, cần nói cả hai mặt.",
        "Với mỗi ý, hỏi tiếp: ai bị ảnh hưởng, điều đó xảy ra thế nào và kết quả là gì? Chẳng hạn, làm ở nhà → không phải đi lại → có thêm thời gian ăn sáng cùng con.",
        "Ví dụ: “What are the pros and cons of working from home?” → “One benefit is that you save time on the commute. The downside is that a quick question can turn into a long wait for a reply.”",
        "“The downside is…” báo hiệu chuyển sang mặt bất lợi. Ví dụ dùng cùng một khía cạnh là thời gian: tiết kiệm lúc đi lại nhưng có thể mất thời gian chờ đồng nghiệp. Không cần kết luận bên nào hơn nếu đề không hỏi.",
        "Thử ngay: “What are the advantages of wearing a uniform at work?” Nêu hai lợi ích, mỗi lợi ích kèm một lý do hoặc ví dụ. Đổi “advantages” thành “pros and cons” rồi sửa nửa sau cho đúng đề."
      ],
      examples: [
        { kind: 'model', text: 'Wearing uniforms at work has some benefits. Firstly, it helps create a sense of team spirit. When I walk into an office and see all the employees wearing uniforms, I feel like they are a team trying to reach a common goal. Secondly, it can boost work productivity because employees, especially those who love fashion, don\'t have to spend time wondering what they should wear every day, so they have more time to focus on their work.', vi: 'Đồng phục: lợi ích.' },
        { kind: 'model', text: 'Regarding the drawbacks, some people who are required to wear uniforms every day may feel uncomfortable and unfashionable. Uniforms may also prevent creativity. It\'s really hard for me to be creative if I work in an environment where everyone looks the same. So, those are some of the pros and cons that I can think of when it comes to wearing uniforms at work.', vi: 'Đồng phục: bất lợi và câu chốt.' },
        { kind: 'model', text: 'I think working from home has some drawbacks. Firstly, those who work from home are easily distracted by things like movies, games or social media. Instead of focusing on work, they may spend hours on these distractions, which can lower their work productivity. Secondly, they have fewer opportunities to develop social skills because they have little time to interact directly with their colleagues or clients.', vi: 'Làm việc ở nhà: bất lợi.' },
        { kind: 'model', text: 'There are loads of drawbacks when we live in a society with a big gap between the rich and the poor. First, if the gap between the wealthy and the poor increases, this can lead to social instability. For example, we can see protests and strikes taking place more frequently in impoverished areas. Second, growing income inequality can lead to higher levels of crime. Those who can hardly afford even their most basic needs, such as food, may be willing to do anything, regardless of whether it is legal or not, just to survive.', vi: 'Khoảng cách giàu nghèo: bất lợi.' },
        { kind: 'model', text: 'Living in the countryside brings a wide range of benefits compared to living in major cities. First, there\'s less traffic, so there\'s less pollution. The air is much cleaner, and not too many people suffer from respiratory problems such as asthma. Second, it\'s beneficial for mental health because the pace of life is slower and more peaceful than in the city, where an increasing number of people suffer from stress and anxiety disorders.', vi: 'Sống ở nông thôn: lợi ích.' },
        { kind: 'model', text: 'International sporting events such as the World Cup or the Olympic Games can bring a great number of benefits. First, the host country receives a huge number of tourists, which boosts the tourism industry and the local economy. Second, before the event, the host country needs to invest money in improving infrastructure and facilities such as roads and stadiums, and local residents will benefit from these improvements. Finally, the preparation provides more job opportunities for local people, helping them increase their income and improve their living standards.', vi: 'Sự kiện thể thao quốc tế: lợi ích.' },
        { kind: 'bad', text: 'Instead of focus on work, they engage in distractions.', vi: 'Sau instead of dùng V-ing: instead of focusing on work; "engage in distractions" không tự nhiên, nói: they spend hours on these distractions.' }
      ],
      practice: {
        type: 'speak',
        task: 'Mỗi câu: 1 câu giới thiệu (There are several benefits / drawbacks of... hoặc X brings numerous benefits), 2–3 ý liệt kê có triển khai hoặc ví dụ, đề hỏi cả hai mặt thì dùng Regarding the drawbacks, và kết bằng câu chốt.',
        shadow: [
          'There are several drawbacks of working from home.',
          'Regarding the drawbacks, some people may feel uncomfortable.',
          'So, those are some of the pros and cons that I can think of.',
          'It helps create a sense of team spirit.'
        ],
        questions: [
          { part: 3, q: 'What are the advantages and disadvantages of online shopping?', vi: 'Mua sắm trực tuyến có những lợi ích và bất lợi gì?' },
          { part: 3, q: 'Are there any disadvantages of living in a big city?', vi: 'Sống ở thành phố lớn có bất lợi gì không?' },
          { part: 3, q: 'What benefits does tourism bring to a country?', vi: 'Du lịch mang lại lợi ích gì cho một đất nước?' },
          { part: 3, q: 'What are the pros and cons of children having smartphones?', vi: 'Trẻ em có điện thoại thông minh có những mặt lợi và hại gì?' }
        ]
      }
    },
    {
      id: 'hs39', video: 39, unit: 'Part 3', minutes: 29,
      title: 'Part 3: Dạng Predictions (dự đoán tương lai)',
      goal: 'Trả lời câu hỏi dự đoán tương lai bằng câu mở rào đón, 2–3 dự đoán có lý do và câu chốt, đúng ngữ pháp will / might / bị động tương lai.',
      points: [
        "Nghe mốc thời gian và điều cần dự đoán. Nếu đề hỏi nhà ở trong mười năm tới sẽ thay đổi thế nào, hãy chọn một thay đổi có thể hình dung được và một dấu hiệu hiện nay khiến bạn nghĩ vậy.",
        "Dùng “will” khi bạn khá tin vào dự đoán, “may” hoặc “might” nếu chỉ nêu khả năng. Sau các từ này là động từ nguyên mẫu: “homes might change”, không phải “might changes”.",
        "Ví dụ: “I think more flats will be built near train stations because people want shorter journeys to work. Some might also have shared workspaces for residents who work from home.”",
        "“Will be built” nghĩa là sẽ được xây. Dùng “will be” hoặc “might be” với động từ ở dạng quá khứ phân từ khi muốn nhấn vào thứ được làm ra, không cần nói ai làm. Dự đoán thứ hai dùng “might” vì ít chắc chắn hơn.",
        "Thử ngay: “How might homes change in the next ten years?” Nêu hai thay đổi, mỗi thay đổi có một lý do. Thử dùng “might be designed…” cho một ý. Nghe lại xem bạn đã giải thích căn cứ hay chỉ đoán."
      ],
      examples: [
        { kind: 'model', text: 'Well, I\'m not sure because I don\'t know much about architecture, but I guess houses will be designed in a more environmentally friendly way. Natural building materials might be used instead of artificial ones. Houses may also have more storeys because of overpopulation and a scarcity of land. I think houses will be more energy-efficient; maybe they will have more windows to take advantage of natural light. That\'s all I can think of.', vi: 'Thiết kế nhà trong tương lai.' },
        { kind: 'model', text: 'Yes, I think so. I think the world population will continue to increase, so there\'ll be more people competing for jobs, houses and many other things. Life will be extremely hard, especially for poor people who might find it more difficult to make ends meet. And I think the cost of living will also rise dramatically. People will have to work much harder to cope with it.', vi: 'Cuộc sống sẽ căng thẳng hơn?' },
        { kind: 'model', text: 'Well, it\'s hard to say what the future will bring, but I think some major events might happen, such as nuclear wars, fatal epidemics or asteroid collisions. I hope these events never ever happen, but like I said earlier, we don\'t know what the future holds. Perhaps thanks to technological and scientific breakthroughs, future generations will live on another planet where there will be less pollution and less traffic, and life will be much easier compared to life on Earth.', vi: 'Sự kiện quan trọng trong tương lai.' },
        { kind: 'model', text: 'I don\'t think people\'s hobbies will change much in the next decade because I think people hardly ever change their hobbies. When they love to do something, I think they will continue to do it even when they\'re older. The one thing that I can think of is that there\'ll be more people engaging in online free-time activities, such as browsing the internet or watching online movies, rather than reading or playing outdoor games.', vi: 'Hoạt động lúc rảnh trong 10 năm tới.' },
        { kind: 'model', text: 'I think there\'ll be stricter regulations when it comes to censorship. I think movies, TV programmes and newspapers will be censored more carefully to reduce the amount of violence, especially when it comes to programmes for children. I also think some new laws will be introduced to increase internet censorship. Internet users will have less privacy, so people will have to be more careful when they want to post or write something on Facebook or in comment sections.', vi: 'Luật kiểm duyệt trong 20 năm tới.' },
        { kind: 'bad', text: 'In the future, houses will design in a more environmentally friendly way.', vi: 'Nhà được thiết kế nên dùng bị động: houses will be designed...' }
      ],
      practice: {
        type: 'speak',
        task: 'Mỗi câu: mở bằng 1 câu rào đón (Well, it\'s hard to say what the future will bring, but I think...), nêu 2–3 dự đoán có lý do (dùng will / might / may và ít nhất 1 câu bị động tương lai), kết bằng That\'s all I can think of.',
        shadow: [
          'Well, it\'s hard to say what the future will bring, but I think...',
          'Well, no one knows what the future holds.',
          'Natural building materials might be used instead of artificial ones.',
          'That\'s all I can think of.'
        ],
        questions: [
          { part: 3, q: 'How do you think transport will change in the future?', vi: 'Bạn nghĩ giao thông sẽ thay đổi thế nào trong tương lai?' },
          { part: 3, q: 'Do you think people will read fewer books in the future?', vi: 'Bạn có nghĩ trong tương lai người ta sẽ đọc ít sách hơn không?' },
          { part: 3, q: 'How might schools be different in 20 years?', vi: 'Trường học có thể khác đi thế nào sau 20 năm nữa?' },
          { part: 3, q: 'What jobs do you think will disappear in the future?', vi: 'Bạn nghĩ những nghề nào sẽ biến mất trong tương lai?' }
        ]
      }
    },
    {
      id: 'hs40', video: 40, unit: 'Part 3', minutes: 30,
      title: 'Part 3: Dạng Differences (sự khác nhau)',
      goal: 'Nói sự khác nhau giữa 2 đối tượng bằng câu mở, 2 vế so sánh có chi tiết và câu chốt, dùng lại cụm từ các bài trước.',
      points: [
        "Đề hỏi hai đối tượng khác nhau thế nào. Chọn một tiêu chí mà cả hai đều có, chẳng hạn giờ học, chi phí hoặc mức độ tự chủ. Nói về A và B theo cùng tiêu chí rồi mới chuyển sang điểm khác.",
        "Nối hai vế tương phản bằng “while” hoặc “whereas” (trong khi). Nếu tách thành hai câu, có thể mở câu sau bằng “However,…”. Khi so sánh trước và nay, chú ý đổi từ quá khứ sang hiện tại.",
        "Ví dụ: “In the past, students had to be in the classroom at a fixed time, whereas many students today can watch recorded lectures whenever they’re free.”",
        "Hai vế cùng nói về thời gian học. “Many students” tránh khẳng định ai cũng học như vậy. Muốn thêm ý về tài liệu, hãy so sánh việc mượn sách trước đây với tải tài liệu hiện nay.",
        "Thử ngay: “How is running a business different from working for someone else?” So sánh lần lượt thu nhập và trách nhiệm. Mỗi lần nói xong một điểm, kiểm tra xem bạn đã nhắc đến cả hai bên chưa."
      ],
      examples: [
        { kind: 'model', text: 'I think there are many differences between working as a boss and working as an employee. When you are the CEO of a company, for example, you have to worry about all sorts of things, such as sales figures, monthly profits, monthly expenses and marketing strategies. Even when you\'re at home, it\'s hard for you not to think about your business. However, if you are an employee, you just need to get your work done, and then you can be completely relaxed at home. You earn a stable income every month, while if you work for yourself, your income depends on how your business is growing.', vi: 'Làm chủ và làm thuê.' },
        { kind: 'model', text: 'I think nowadays it\'s much easier for people to become famous. Some people become celebrities overnight just by creating a big scandal, and they will be in the headlines of famous newspapers, so everyone knows them. In the past, it was much more difficult for ordinary people to appear in the media. They needed to have real talent if they wanted to appear in newspapers or on TV.', vi: 'Người nổi tiếng xưa và nay.' },
        { kind: 'model', text: 'I think the main difference is that youngsters are the ones who tend to follow fashion, so they choose clothes that are considered trendy and stylish. They don\'t pay much attention to the traditional values attached to the clothes they wear, while elderly people are more likely to wear clothes that are associated with their traditions. For example, on special occasions like Tet or weddings, we can see old people wearing ao dai, which is a traditional Vietnamese garment, while young people hardly ever wear it.', vi: 'Quần áo của người trẻ và người già.' },
        { kind: 'model', text: 'Several decades ago, if people wanted to get a university qualification, they had to attend classes. Now, many universities and colleges offer online learning courses, which allow students to study at their own pace and at any time they prefer. Another thing is that in the past, the main learning materials were textbooks. Nowadays, tonnes of materials are available online. With an internet-connected laptop, you can download lots of e-books in almost every area that you want.', vi: 'Giáo dục truyền thống và hiện đại.' },
        { kind: 'model', text: 'I think in the past, houses just had one or two floors, but now due to a scarcity of land and overpopulation, the number of high-rise buildings is rising dramatically. Another thing is that several decades ago, houses often had a yard or a garden where children could play. But now, it\'s really hard to find houses like that in major cities, where skyscrapers and tall apartment blocks dominate. That\'s all I can think of when it comes to the differences between houses built in the past and now.', vi: 'Nhà ở xưa và nay, có câu chốt.' },
        { kind: 'bad', text: 'Ao dai is a Vietnamese traditional garment.', vi: 'Thứ tự tính từ: a traditional Vietnamese garment.' }
      ],
      practice: {
        type: 'speak',
        task: 'Mỗi câu: mở bằng I think the main difference is that... hoặc I think there are many differences between A and B, nêu 2 khác biệt có chi tiết (nối bằng while / however), kết bằng That\'s all I can think of when it comes to... Cố dùng lại câu, cụm của các bài trước.',
        shadow: [
          'I think there are many differences between A and B.',
          'I think the main difference is that youngsters tend to follow fashion.',
          'It was much more difficult for ordinary people to appear in the media.',
          'That\'s all I can think of when it comes to the differences between them.'
        ],
        questions: [
          { part: 3, q: 'What are the differences between shopping online and shopping in stores?', vi: 'Mua sắm trực tuyến và mua ở cửa hàng khác nhau thế nào?' },
          { part: 3, q: 'What is the difference between living in a city and living in the countryside?', vi: 'Sống ở thành phố và sống ở nông thôn khác nhau thế nào?' },
          { part: 3, q: 'How are children\'s games today different from those in the past?', vi: 'Trò chơi của trẻ em ngày nay khác ngày xưa thế nào?' },
          { part: 3, q: 'What are the differences between studying alone and studying in a group?', vi: 'Học một mình và học nhóm khác nhau thế nào?' }
        ]
      }
    }
  ]
};
