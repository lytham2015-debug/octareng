import { Question } from '../../types';

export const UNIT_6_GRAMMAR_POOL: Question[] = [
  // --- MULTIPLE CHOICE ---
  {
    id: 'u6_g_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chia động từ trong câu điều kiện loại 1: "If you ______ (eat) more fresh vegetables, your health will improve significantly."',
    options: ['eat', 'will eat', 'ate', 'eats'],
    correctAnswer: 'eat',
    explanation: 'Mệnh đề If của câu điều kiện loại 1 dùng thì Hiện tại đơn với chủ ngữ "you" -> "eat".'
  },
  {
    id: 'u6_g_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'If teenagers spend too much time on smartphones, they ______ eye strain and poor sleep.',
    options: ['will suffer', 'suffer', 'suffered', 'would suffer'],
    correctAnswer: 'will suffer',
    explanation: 'Mệnh đề chính của câu điều kiện loại 1 dùng "will + V-inf" -> "will suffer".'
  },
  {
    id: 'u6_g_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'I think people ______ more online shopping from home in the next decade.',
    options: ['will do', 'do', 'did', 'are doing'],
    correctAnswer: 'will do',
    explanation: 'Dự đoán về tương lai với "I think" dùng thì Tương lai đơn -> "will do".'
  },
  {
    id: 'u6_g_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'If she ______ (not exercise) regularly, she won\'t stay in good physical shape.',
    options: ['doesn\'t exercise', 'don\'t exercise', 'won\'t exercise', 'didn\'t exercise'],
    correctAnswer: 'doesn\'t exercise',
    explanation: 'Mệnh đề If phủ định với chủ ngữ số ít "she" dùng "doesn\'t + V-inf" -> "doesn\'t exercise".'
  },
  {
    id: 'u6_g_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Unless you wake up early, you ______ the morning yoga class.',
    options: ['will miss', 'miss', 'missed', 'would miss'],
    correctAnswer: 'will miss',
    explanation: 'Cấu trúc "Unless = If ... not", mệnh đề chính dùng "will + V-inf" -> "will miss".'
  },
  {
    id: 'u6_g_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'My grandfather used to ______ up before sunrise when he lived in the countryside.',
    options: ['get', 'getting', 'got', 'gets'],
    correctAnswer: 'get',
    explanation: 'Cấu trúc chỉ thói quen trong quá khứ: "used to + V-inf" -> "get".'
  },
  {
    id: 'u6_g_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'City dwellers are accustomed to ______ public transport such as metro trains and electric buses.',
    options: ['using', 'use', 'used', 'to use'],
    correctAnswer: 'using',
    explanation: 'Cấu trúc quen với điều gì: "be accustomed to / be used to + V-ing" -> "using".'
  },
  {
    id: 'u6_g_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'What ______ if more students adopt a zero-waste lifestyle?',
    options: ['will happen', 'happens', 'happened', 'would happen'],
    correctAnswer: 'will happen',
    explanation: 'Câu hỏi ở mệnh đề chính câu điều kiện loại 1: "What will happen if...?"'
  },
  {
    id: 'u6_g_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'If we ______ (cycle) to school every day, we will reduce our carbon footprint.',
    options: ['cycle', 'will cycle', 'cycled', 'cycles'],
    correctAnswer: 'cycle',
    explanation: 'Mệnh đề If (chủ ngữ "we") dùng thì Hiện tại đơn -> "cycle".'
  },
  {
    id: 'u6_g_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Many young adults prefer cooking at home ______ ordering fast food from restaurants.',
    options: ['to', 'than', 'from', 'with'],
    correctAnswer: 'to',
    explanation: 'Cấu trúc so sánh sở thích: "prefer V-ing + TO + V-ing".'
  },
  {
    id: 'u6_g_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Don\'t worry! I ______ you how to prepare healthy smoothies.',
    options: ['will show', 'show', 'showed', 'shows'],
    correctAnswer: 'will show',
    explanation: 'Quyết định đưa ra tại thời điểm nói -> dùng thì Tương lai đơn "will show".'
  },
  {
    id: 'u6_g_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'If he ______ (study) through interactive online apps, he will find learning much more fun.',
    options: ['studies', 'study', 'will study', 'studied'],
    correctAnswer: 'studies',
    explanation: 'Chủ ngữ "he" trong mệnh đề If chia hiện tại đơn thêm -es -> "studies".'
  },
  {
    id: 'u6_g_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'People ______ more sustainable energy sources in the near future.',
    options: ['will adopt', 'adopt', 'adopted', 'are adopting'],
    correctAnswer: 'will adopt',
    explanation: 'Dấu hiệu "in the near future" chỉ tương lai -> dùng "will adopt".'
  },
  {
    id: 'u6_g_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'If you join our community gardening club, you ______ how to grow organic vegetables.',
    options: ['will learn', 'learn', 'learned', 'learning'],
    correctAnswer: 'will learn',
    explanation: 'Mệnh đề chính câu điều kiện loại 1 -> "will learn".'
  },
  {
    id: 'u6_g_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'He spends two hours every evening ______ educational podcasts.',
    options: ['listening to', 'to listen', 'listen', 'listened'],
    correctAnswer: 'listening to',
    explanation: 'Cấu trúc: "spend time + V-ing" (dành thời gian làm gì).'
  },
  {
    id: 'u6_g_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu viết đúng câu điều kiện loại 1:',
    options: [
      'If you drink enough water, your skin will look healthier.',
      'If you will drink enough water, your skin looks healthier.',
      'If you drink enough water, your skin looked healthier.',
      'If you drank enough water, your skin will look healthier.'
    ],
    correctAnswer: 'If you drink enough water, your skin will look healthier.',
    explanation: 'Cấu trúc chuẩn loại 1: If + S + V(hiện tại), S + will + V-inf.'
  },
  {
    id: 'u6_g_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'If the weather ______ (be) pleasant tomorrow, we will go on a bike tour around the lake.',
    options: ['is', 'will be', 'was', 'are'],
    correctAnswer: 'is',
    explanation: 'Động từ to be ở hiện tại đơn với danh từ không đếm được "the weather" là "is".'
  },
  {
    id: 'u6_g_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'You ______ sleep well if you drink coffee late in the evening.',
    options: ['won\'t', 'don\'t', 'aren\'t', 'didn\'t'],
    correctAnswer: 'won\'t',
    explanation: 'Mệnh đề chính phủ định ở tương lai: "won\'t + V-inf" -> "won\'t sleep well".'
  },
  {
    id: 'u6_g_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai: "If modern life becomes too stressful, you will needed to take a vacation."',
    options: ['will needed', 'becomes', 'too stressful', 'to take'],
    correctAnswer: 'will needed',
    explanation: 'Sau "will" là động từ nguyên thể -> sửa "will needed" thành "will need".'
  },
  {
    id: 'u6_g_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'She ______ yoga every morning to maintain inner peace and flexibility.',
    options: ['practices', 'practice', 'will practice', 'practicing'],
    correctAnswer: 'practices',
    explanation: 'Thói quen hàng ngày ("every morning") chia thì Hiện tại đơn -> "practices".'
  },
  {
    id: 'u6_g_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'If we turn off unnecessary lights, we ______ save electricity for our household.',
    options: ['can', 'could', 'would', 'shall to'],
    correctAnswer: 'can',
    explanation: 'Trong câu điều kiện loại 1, "can" có thể thay thế "will" để chỉ khả năng.'
  },
  {
    id: 'u6_g_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nowadays, more nomadic tribes are getting used to ______ in permanent settlements.',
    options: ['living', 'live', 'lived', 'to live'],
    correctAnswer: 'living',
    explanation: 'Cấu trúc: "get used to + V-ing" (dần quen với việc sống cố định).'
  },
  {
    id: 'u6_g_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Unless they ______ (reduce) screen time, their academic performance will decline.',
    options: ['reduce', 'will reduce', 'reduces', 'reduced'],
    correctAnswer: 'reduce',
    explanation: 'Mệnh đề "Unless" đi với Hiện tại đơn (chủ ngữ "they") -> "reduce".'
  },
  {
    id: 'u6_g_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'What will you do if you ______ (have) free time this weekend?',
    options: ['have', 'will have', 'had', 'having'],
    correctAnswer: 'have',
    explanation: 'Mệnh đề If của câu điều kiện loại 1 dùng thì Hiện tại đơn -> "have".'
  },

  // --- SENTENCE BUILDING (SẮP XẾP TỪ THÀNH CÂU HOÀN CHỈNH) ---
  {
    id: 'u6_g_sb_01',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu điều kiện loại 1 đúng ngữ pháp:',
    correctAnswer: 'If you exercise regularly you will feel much healthier',
    wordsToOrder: ['exercise', 'feel', 'healthier', 'If', 'much', 'regularly', 'will', 'you', 'you'],
    explanation: 'Cấu trúc câu điều kiện loại 1: If you exercise regularly, you will feel much healthier.'
  },
  {
    id: 'u6_g_sb_02',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'Many people prefer living in the peaceful countryside',
    wordsToOrder: ['countryside', 'in', 'living', 'Many', 'peaceful', 'people', 'prefer', 'the'],
    explanation: 'Cấu trúc: S + prefer + V-ing + in + place.'
  },
  {
    id: 'u6_g_sb_03',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu điều kiện loại 1 đúng ngữ pháp:',
    correctAnswer: 'If we recycle plastic bags we will protect our environment',
    wordsToOrder: ['bags', 'environment', 'If', 'our', 'plastic', 'protect', 'recycle', 'we', 'we', 'will'],
    explanation: 'Cấu trúc: If we recycle plastic bags, we will protect our environment.'
  },
  {
    id: 'u6_g_sb_04',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'He used to spend hours playing online computer games',
    wordsToOrder: ['computer', 'games', 'He', 'hours', 'online', 'playing', 'spend', 'to', 'used'],
    explanation: 'Cấu trúc: S + used to spend hours V-ing.'
  },
  {
    id: 'u6_g_sb_05',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu điều kiện loại 1 đúng ngữ pháp:',
    correctAnswer: 'She won\'t pass the exam if she doesn\'t study',
    wordsToOrder: ['doesn\'t', 'exam', 'if', 'pass', 'she', 'she', 'study', 'the', 'won\'t'],
    explanation: 'Cấu trúc: S + won\'t + V if S + doesn\'t + V.'
  },
  {
    id: 'u6_g_sb_06',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'They are getting used to the modern city lifestyle',
    wordsToOrder: ['are', 'city', 'getting', 'lifestyle', 'modern', 'the', 'They', 'to', 'used'],
    explanation: 'Cấu trúc: S + be getting used to + Noun phrase.'
  },
  {
    id: 'u6_g_sb_07',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu điều kiện loại 1 đúng ngữ pháp:',
    correctAnswer: 'If you eat well you will have more energy',
    wordsToOrder: ['eat', 'energy', 'have', 'If', 'more', 'well', 'will', 'you', 'you'],
    explanation: 'Cấu trúc: If + S + V, S + will + V.'
  },
  {
    id: 'u6_g_sb_08',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'Teenagers should balance study time with outdoor sports activities',
    wordsToOrder: ['activities', 'balance', 'outdoor', 'should', 'sports', 'study', 'Teenagers', 'time', 'with'],
    explanation: 'Cấu trúc: S + should balance A with B.'
  },
  {
    id: 'u6_g_sb_09',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu điều kiện loại 1 đúng ngữ pháp:',
    correctAnswer: 'Unless you wake up early you will miss breakfast',
    wordsToOrder: ['breakfast', 'early', 'miss', 'Unless', 'up', 'wake', 'will', 'you', 'you'],
    explanation: 'Cấu trúc: Unless you wake up early, you will miss breakfast.'
  },
  {
    id: 'u6_g_sb_10',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'More families will adopt a green lifestyle in the future',
    wordsToOrder: ['a', 'adopt', 'families', 'future', 'green', 'in', 'lifestyle', 'More', 'the', 'will'],
    explanation: 'Cấu trúc: S + will + V + O + in the future.'
  }
];
