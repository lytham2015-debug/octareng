import { Question } from '../../types';

export const UNIT_8_GRAMMAR_POOL: Question[] = [
  // --- MULTIPLE CHOICE ---
  {
    id: 'u8_g_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chia động từ diễn tả lịch trình cố định: "The new shopping mall ______ (open) at 9:00 a.m. tomorrow morning."',
    options: ['opens', 'will open', 'opened', 'is opening'],
    correctAnswer: 'opens',
    explanation: 'Thì Hiện tại đơn được dùng để diễn tả sự kiện theo lịch trình, thời khóa biểu đã định sẵn trong tương lai -> "opens".'
  },
  {
    id: 'u8_g_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn vị trí đúng của trạng từ chỉ tần suất: "My mother ______ bargains at open-air flea markets."',
    options: ['rarely', 'is rarely', 'rarelys', 'rare'],
    correctAnswer: 'rarely',
    explanation: 'Trạng từ chỉ tần suất đứng trước động từ thường "bargains" -> "rarely bargains".'
  },
  {
    id: 'u8_g_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The mega annual discount fair ______ (end) on Sunday evening next week.',
    options: ['ends', 'will end', 'ended', 'is ended'],
    correctAnswer: 'ends',
    explanation: 'Sự kiện có lịch trình cố định dùng thì Hiện tại đơn -> "ends".'
  },
  {
    id: 'u8_g_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Customers ______ check customer reviews before purchasing electronic gadgets online.',
    options: ['usually', 'usual', 'is usually', 'are usually'],
    correctAnswer: 'usually',
    explanation: 'Trạng từ chỉ tần suất "usually" đứng trước động từ thường "check".'
  },
  {
    id: 'u8_g_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'What time ______ the midnight flash sale start tonight?',
    options: ['does', 'will', 'is', 'did'],
    correctAnswer: 'does',
    explanation: 'Câu hỏi về lịch trình sự kiện trong tương lai dùng trợ động từ hiện tại đơn: "What time does ... start?"'
  },
  {
    id: 'u8_g_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'These organic winter fruits are ______ sale at a 20% discount at the farmers\' market.',
    options: ['on', 'in', 'at', 'for'],
    correctAnswer: 'on',
    explanation: 'Cụm từ "on sale" nghĩa là đang được giảm giá/bày bán giảm giá.'
  },
  {
    id: 'u8_g_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'He cannot afford ______ that high-end designer jacket because it is excessively pricey.',
    options: ['to buy', 'buying', 'buy', 'bought'],
    correctAnswer: 'to buy',
    explanation: 'Cấu trúc: "afford + TO + V-inf" (đủ tiền/khả năng để mua thứ gì).'
  },
  {
    id: 'u8_g_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The express grocery delivery service ______ (arrive) at your doorstep at 3:30 p.m.',
    options: ['arrives', 'will be arrived', 'arrived', 'is arrive'],
    correctAnswer: 'arrives',
    explanation: 'Lịch trình giao hàng cố định dùng thì Hiện tại đơn -> "arrives".'
  },
  {
    id: 'u8_g_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Supermarkets ______ crowded during weekend peak hours.',
    options: ['are always', 'always are', 'is always', 'always is'],
    correctAnswer: 'are always',
    explanation: 'Trạng từ chỉ tần suất đứng SAU động từ to be: "are always".'
  },
  {
    id: 'u8_g_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Online shopping is generally ______ than buying goods in traditional specialty stores.',
    options: ['more convenient', 'convenienter', 'most convenient', 'as convenient'],
    correctAnswer: 'more convenient',
    explanation: 'So sánh hơn với tính từ dài "convenient" -> "more convenient than".'
  },
  {
    id: 'u8_g_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The bookshop ______ (close) at 10:00 p.m. every day including national holidays.',
    options: ['closes', 'close', 'will close', 'is closing'],
    correctAnswer: 'closes',
    explanation: 'Lịch trình hoạt động hàng ngày dùng Hiện tại đơn với chủ ngữ số ít "The bookshop" -> "closes".'
  },
  {
    id: 'u8_g_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'She is a smart shopper; she ______ compares prices across multiple websites before ordering.',
    options: ['always', 'never', 'rarely', 'seldom'],
    correctAnswer: 'always',
    explanation: 'Ngữ cảnh người mua sắm thông thái: luôn luôn so sánh giá trước khi đặt mua -> "always".'
  },
  {
    id: 'u8_g_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The bus taking shoppers to the regional outlet centre ______ (leave) at 8:15 a.m.',
    options: ['leaves', 'leave', 'is leaving', 'will leave'],
    correctAnswer: 'leaves',
    explanation: 'Lịch trình khởi hành của xe bus dùng Hiện tại đơn -> "leaves".'
  },
  {
    id: 'u8_g_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai: "The department store open at 8:00 a.m. and closes at 9:30 p.m. tomorrow."',
    options: ['open', 'at', 'closes', 'tomorrow'],
    correctAnswer: 'open',
    explanation: 'Chủ ngữ số ít "The department store" cần chia động từ thêm -s -> sửa "open" thành "opens".'
  },
  {
    id: 'u8_g_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'This convenience store is open 24/7, so it ______ closes its doors.',
    options: ['never', 'always', 'often', 'frequently'],
    correctAnswer: 'never',
    explanation: 'Mở cửa 24/7 nghĩa là không bao giờ đóng cửa -> dùng "never".'
  },
  {
    id: 'u8_g_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Which sentence uses the correct word order of frequency adverbs?',
    options: [
      'They sometimes go grocery shopping on Thursday afternoons.',
      'They go sometimes grocery shopping on Thursday afternoons.',
      'Sometimes they go grocery shopping on Thursday afternoons not.',
      'They grocery shopping sometimes go on Thursday afternoons.'
    ],
    correctAnswer: 'They sometimes go grocery shopping on Thursday afternoons.',
    explanation: 'Trạng từ "sometimes" đứng trước động từ chính "go": "They sometimes go...".'
  },
  {
    id: 'u8_g_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'This set of wireless earphones provides the ______ value for money among all tested brands.',
    options: ['best', 'good', 'better', 'well'],
    correctAnswer: 'best',
    explanation: 'So sánh nhất: "the best value for money" (đáng đồng tiền nhất).'
  },
  {
    id: 'u8_g_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'When ______ the fashion exhibition take place next Friday?',
    options: ['does', 'is', 'did', 'was'],
    correctAnswer: 'does',
    explanation: 'Câu hỏi lịch trình tương lai: "When does the fashion exhibition take place...?"'
  },
  {
    id: 'u8_g_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'My parents ______ shop at high-end boutiques because they prefer local budget markets.',
    options: ['rarely', 'always', 'constantly', 'regularly'],
    correctAnswer: 'rarely',
    explanation: 'Thích mua ở chợ bình dân nên hiếm khi mua ở các cửa hàng đắt đỏ -> "rarely".'
  },
  {
    id: 'u8_g_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'All remaining winter coats are being offered ______ a 50% discount today.',
    options: ['at', 'on', 'with', 'in'],
    correctAnswer: 'at',
    explanation: 'Cụm từ cố định: "at a discount of [percentage]" (được giảm giá ở mức...).'
  },
  {
    id: 'u8_g_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The weekend clearance event ______ (start) at 7:00 a.m. this Saturday.',
    options: ['starts', 'started', 'starting', 'start'],
    correctAnswer: 'starts',
    explanation: 'Lịch trình sự kiện cuối tuần dùng thì Hiện tại đơn -> "starts".'
  },
  {
    id: 'u8_g_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'We can ______ with local souvenir vendors for a more reasonable price.',
    options: ['bargain', 'bargaining', 'bargained', 'to bargain'],
    correctAnswer: 'bargain',
    explanation: 'Sau động từ khuyết thiếu "can" là động từ nguyên thể -> "bargain".'
  },
  {
    id: 'u8_g_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Window shopping ______ enjoyable when you go with close friends.',
    options: ['is usually', 'usually is', 'are usually', 'usually are'],
    correctAnswer: 'is usually',
    explanation: 'Danh động từ "Window shopping" là số ít đi với "is", trạng từ "usually" đứng sau "is" -> "is usually".'
  },
  {
    id: 'u8_g_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The train to the downtown shopping district ______ (depart) at 10:45 a.m.',
    options: ['departs', 'depart', 'departed', 'is departed'],
    correctAnswer: 'departs',
    explanation: 'Lịch trình khởi hành tàu xe dùng Hiện tại đơn -> "departs".'
  },
  {
    id: 'u8_g_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The convenience store near my house ______ (open) 24 hours a day.',
    options: ['is open', 'opens', 'opened', 'opening'],
    correctAnswer: 'is open',
    explanation: '"is open" là tính từ chỉ trạng thái mở cửa 24/7 của cửa hàng tiện lợi.'
  },
  {
    id: 'u8_g_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'What time ______ the midnight flash sale ______ (conclude)?',
    options: ['does / conclude', 'will / conclude', 'is / concluding', 'did / conclude'],
    correctAnswer: 'does / conclude',
    explanation: 'Câu hỏi lịch trình hiện tại đơn: "What time does [subject] conclude?"'
  },
  {
    id: 'u8_g_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Shoppers ______ check return policies before making expensive purchases.',
    options: ['should always', 'always should', 'should never', 'never should'],
    correctAnswer: 'should always',
    explanation: 'Trạng từ chỉ tần suất đứng SAU động từ khuyết thiếu "should": "should always".'
  },
  {
    id: 'u8_g_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The holiday discount fair ______ (take place) from December 20th to 25th.',
    options: ['takes place', 'will take place', 'took place', 'taking place'],
    correctAnswer: 'takes place',
    explanation: 'Lịch trình sự kiện đã định sẵn dùng thì Hiện tại đơn -> "takes place".'
  },
  {
    id: 'u8_g_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'She ______ shops at traditional open markets because she prefers air-conditioned supermarkets.',
    options: ['seldom', 'always', 'constantly', 'regularly'],
    correctAnswer: 'seldom',
    explanation: 'Thích đi siêu thị có máy lạnh nên hiếm khi ("seldom") đi chợ truyền thống.'
  },
  {
    id: 'u8_g_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The next delivery truck ______ (arrive) at the central warehouse at 4:00 p.m.',
    options: ['arrives', 'arrive', 'is arrived', 'arrived'],
    correctAnswer: 'arrives',
    explanation: 'Lịch trình giao nhận dùng Hiện tại đơn với chủ ngữ số ít -> "arrives".'
  },
  {
    id: 'u8_g_31',
    type: 'MULTIPLE_CHOICE',
    prompt: 'This handmade leather wallet is much ______ than the factory-made one.',
    options: ['more durable', 'durabler', 'most durable', 'as durable'],
    correctAnswer: 'more durable',
    explanation: 'So sánh hơn với tính từ dài "durable" -> "much more durable than".'
  },
  {
    id: 'u8_g_32',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The shopping center ______ (not close) early on New Year\'s Eve.',
    options: ['does not close', 'will not close', 'is not closing', 'did not close'],
    correctAnswer: 'does not close',
    explanation: 'Hiện tại đơn phủ định diễn tả lịch hoạt động: "does not close".'
  },
  {
    id: 'u8_g_33',
    type: 'MULTIPLE_CHOICE',
    prompt: 'I always ______ to the cashier using a digital e-wallet on my smartphone.',
    options: ['pay', 'pays', 'paying', 'paid'],
    correctAnswer: 'pay',
    explanation: 'Hiện tại đơn với chủ ngữ "I": "I always pay".'
  },
  {
    id: 'u8_g_34',
    type: 'MULTIPLE_CHOICE',
    prompt: 'When ______ the organic food exhibition ______ (start) this weekend?',
    options: ['does / start', 'will / start', 'is / starting', 'did / start'],
    correctAnswer: 'does / start',
    explanation: 'Lịch trình sự kiện cuối tuần dùng trợ động từ "does ... start".'
  },

  // --- SENTENCE BUILDING (SẮP XẾP TỪ THÀNH CÂU HOÀN CHỈNH) ---
  {
    id: 'u8_g_sb_01',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'The supermarket opens at eight every morning',
    wordsToOrder: ['at', 'eight', 'every', 'morning', 'opens', 'supermarket', 'The'],
    explanation: 'Cấu trúc hiện tại đơn chỉ lịch trình: The supermarket opens at eight every morning.'
  },
  {
    id: 'u8_g_sb_02',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'My mother always compares prices before buying groceries',
    wordsToOrder: ['always', 'before', 'buying', 'compares', 'groceries', 'mother', 'My', 'prices'],
    explanation: 'Trạng từ chỉ tần suất: S + always + V + O + before V-ing.'
  },
  {
    id: 'u8_g_sb_03',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'These clothes are on sale at a discount',
    wordsToOrder: ['a', 'are', 'at', 'clothes', 'discount', 'on', 'sale', 'These'],
    explanation: 'Cấu trúc: S + are on sale at a discount (Những bộ quần áo này đang giảm giá).'
  },
  {
    id: 'u8_g_sb_04',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'The summer sale ends next Sunday evening',
    wordsToOrder: ['ends', 'evening', 'next', 'sale', 'summer', 'Sunday', 'The'],
    explanation: 'Cấu trúc lịch trình: The summer sale ends next Sunday evening.'
  },
  {
    id: 'u8_g_sb_05',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'Online shopping is often cheaper than shopping in stores',
    wordsToOrder: ['cheaper', 'in', 'is', 'often', 'Online', 'shopping', 'shopping', 'stores', 'than'],
    explanation: 'Cấu trúc so sánh hơn: Online shopping is often cheaper than shopping in stores.'
  },
  {
    id: 'u8_g_sb_06',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'He rarely goes to the shopping mall on weekends',
    wordsToOrder: ['goes', 'He', 'mall', 'on', 'rarely', 'shopping', 'the', 'to', 'weekends'],
    explanation: 'Vị trí trạng từ: S + rarely + goes to + place.'
  },
  {
    id: 'u8_g_sb_07',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'What time does the department store close tonight',
    wordsToOrder: ['close', 'department', 'does', 'store', 'the', 'time', 'tonight', 'What'],
    explanation: 'Cấu trúc câu hỏi lịch trình: What time does the department store close tonight?'
  },
  {
    id: 'u8_g_sb_08',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'You can bargain for a better price at the market',
    wordsToOrder: ['a', 'at', 'bargain', 'better', 'can', 'for', 'market', 'price', 'the', 'You'],
    explanation: 'Cấu trúc: You can bargain for a better price at the market.'
  },
  {
    id: 'u8_g_sb_09',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'The discount festival starts at nine tomorrow',
    wordsToOrder: ['at', 'discount', 'festival', 'nine', 'starts', 'The', 'tomorrow'],
    explanation: 'Cấu trúc: The discount festival starts at nine tomorrow.'
  },
  {
    id: 'u8_g_sb_10',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'She usually reads customer reviews before ordering online',
    wordsToOrder: ['before', 'customer', 'online', 'ordering', 'reads', 'reviews', 'She', 'usually'],
    explanation: 'Cấu trúc: She usually reads customer reviews before ordering online.'
  }
];
