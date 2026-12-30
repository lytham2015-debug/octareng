import { Unit } from '../types';

export const CURRICULUM_UNITS: Unit[] = [
  {
    id: 1,
    number: 1,
    title: 'Leisure time',
    titleVi: 'Thời gian rảnh rỗi',
    topic: 'Hobbies & Activities',
    description: 'Học từ vựng về hoạt động giải trí và cấu trúc động từ chỉ sự yêu thích (Verbs of liking + V-ing / to V).',
    icon: '⚽',
    color: '#4F46E5',
    lessons: [
      {
        id: 'u1_l1',
        unitId: 1,
        unitNumber: 1,
        title: 'Vocabulary: Hobbies',
        titleVi: 'Từ vựng: Sở thích giải trí',
        type: 'VOCABULARY',
        description: 'Học các từ vựng phổ biến về sở thích thời gian rảnh rỗi Lớp 8.',
        icon: '📚',
        xpReward: 20,
        coinReward: 10,
        vocabularies: [
          {
            id: 'v1',
            word: 'knitting',
            phonetic: '/ˈnɪt.ɪŋ/',
            partOfSpeech: 'noun',
            meaning: 'việc đan len',
            exampleEn: 'My grandmother enjoys knitting sweaters in winter.',
            exampleVi: 'Bà tôi thích đan áo len vào mùa đông.'
          },
          {
            id: 'v2',
            word: 'craftkit',
            phonetic: '/ˈkrɑːft kɪt/',
            partOfSpeech: 'noun',
            meaning: 'bộ dụng cụ làm thủ công',
            exampleEn: 'She bought a DIY craft kit to make paper flowers.',
            exampleVi: 'Cô ấy mua một bộ dụng cụ làm đồ thủ công để làm hoa giấy.'
          },
          {
            id: 'v3',
            word: 'origami',
            phonetic: '/ˌɒr.ɪˈɡɑː.mi/',
            partOfSpeech: 'noun',
            meaning: 'nghệ thuật gấp giấy Nhật Bản',
            exampleEn: 'Origami helps students improve concentration.',
            exampleVi: 'Gấp giấy Origami giúp học sinh tăng khả năng tập trung.'
          },
          {
            id: 'v4',
            word: 'surfing the net',
            phonetic: '/ˈsɜː.fɪŋ ðə net/',
            partOfSpeech: 'phrase',
            meaning: 'lướt mạng Internet',
            exampleEn: 'Teens spend a lot of leisure time surfing the net.',
            exampleVi: 'Giới trẻ dành nhiều thời gian rảnh lướt mạng.'
          }
        ],
        questions: [
          {
            id: 'q1_1',
            type: 'MULTIPLE_CHOICE',
            prompt: 'Từ nào có nghĩa là "nghệ thuật gấp giấy"?',
            options: ['Knitting', 'Origami', 'Craft kit', 'Melody'],
            correctAnswer: 'Origami',
            explanation: 'Origami là nghệ thuật gấp giấy truyền thống của Nhật Bản.'
          },
          {
            id: 'q1_2',
            type: 'SENTENCE_BUILDING',
            prompt: 'Sắp xếp các từ thành câu hoàn chỉnh:',
            correctAnswer: 'I like knitting in my leisure time',
            wordsToOrder: ['in', 'I', 'knitting', 'leisure', 'like', 'my', 'time'],
            explanation: 'Cấu trúc: S + like + V-ing + in my leisure time.'
          }
        ]
      },
      {
        id: 'u1_l2',
        unitId: 1,
        unitNumber: 1,
        title: 'Grammar: Verbs of liking',
        titleVi: 'Ngữ pháp: Động từ chỉ sự yêu thích',
        type: 'GRAMMAR',
        description: 'Sử dụng like, love, enjoy, fancy, prefer, detest + V-ing.',
        icon: '✍️',
        xpReward: 25,
        coinReward: 15,
        grammarRules: [
          {
            id: 'g1',
            title: 'Verbs of liking + V-ing / To-infinitive',
            explanation: 'Các động từ chỉ sở thích như love, like, enjoy, fancy, adore, prefer + V-ing (hoặc to V cho like/love/prefer). Động từ chỉ sự ghét: dislike, hate, detest + V-ing.',
            formula: 'S + love / like / enjoy / fancy / detest + V-ing',
            examples: [
              { en: 'I enjoy making models.', vi: 'Tôi thích làm mô hình.' },
              { en: 'He detests doing housework.', vi: 'Anh ấy ghét làm việc nhà.' }
            ]
          }
        ],
        questions: [
          {
            id: 'q1_3',
            type: 'MULTIPLE_CHOICE',
            prompt: 'Chia động từ trong ngoặc: She fancies ______ (hang out) with her friends.',
            options: ['hanging out', 'to hang out', 'hang out', 'hung out'],
            correctAnswer: 'hanging out',
            explanation: 'Sau động từ "fancy" ta dùng động từ ở dạng V-ing.'
          },
          {
            id: 'q1_4',
            type: 'MULTIPLE_CHOICE',
            prompt: 'Nam hates ______ early on rainy days.',
            options: ['getting up', 'get up', 'got up', 'gets up'],
            correctAnswer: 'getting up',
            explanation: 'Sau "hate" ta dùng động từ dạng V-ing.'
          }
        ]
      },
      {
        id: 'u1_l3',
        unitId: 1,
        unitNumber: 1,
        title: 'Boss Challenge: Unit 1 Master',
        titleVi: 'Thử thách Boss: Trùm Giải Trí',
        type: 'BOSS_CHALLENGE',
        description: 'Đánh bại Boss Octar Monster bằng cách trả lời đúng tất cả các câu hỏi Unit 1!',
        icon: '👑',
        xpReward: 50,
        coinReward: 30,
        isBossLesson: true,
        bossName: 'Lord Sloth (Chúa Tể Lười Biếng)',
        bossHp: 100,
        questions: [
          {
            id: 'q1_b1',
            type: 'MULTIPLE_CHOICE',
            prompt: 'My brother is fond of ______ board games with his classmates.',
            options: ['playing', 'play', 'played', 'to play'],
            correctAnswer: 'playing',
            explanation: 'Cấu trúc: be fond of + V-ing (thích làm gì).'
          },
          {
            id: 'q1_b2',
            type: 'MULTIPLE_CHOICE',
            prompt: 'Which word means "bộ đồ làm thủ công"?',
            options: ['Craft kit', 'Leisure', 'Fold paper', 'Origami'],
            correctAnswer: 'Craft kit',
            explanation: 'Craft kit = bộ dụng cụ làm thủ công.'
          }
        ]
      }
    ]
  },
  {
    id: 2,
    number: 2,
    title: 'Life in the countryside',
    titleVi: 'Cuộc sống ở nông thôn',
    topic: 'Country Life & Comparative Adverbs',
    description: 'Học về cuộc sống làng quê, gặt hái lúa, cưỡi ngựa và cấu trúc so sánh hơn của trạng từ (Comparative Adverbs).',
    icon: '🌾',
    color: '#22C55E',
    lessons: [
      {
        id: 'u2_l1',
        unitId: 2,
        unitNumber: 2,
        title: 'Vocabulary: Countryside',
        titleVi: 'Từ vựng: Làng quê Việt Nam',
        type: 'VOCABULARY',
        description: 'Học các từ vựng đặc trưng về miền quê.',
        icon: '🚜',
        xpReward: 20,
        coinReward: 10,
        vocabularies: [
          {
            id: 'v2_1',
            word: 'harvest time',
            phonetic: '/ˈhɑː.vɪst taɪm/',
            partOfSpeech: 'noun',
            meaning: 'mùa thu hoạch / mùa gặt',
            exampleEn: 'Farmers are very busy during harvest time.',
            exampleVi: 'Nông dân rất bận rộn trong mùa thu hoạch.'
          },
          {
            id: 'v2_2',
            word: 'paddy field',
            phonetic: '/ˈpæd.i fiːld/',
            partOfSpeech: 'noun',
            meaning: 'cánh đồng lúa',
            exampleEn: 'The paddy fields look like a golden carpet.',
            exampleVi: 'Những cánh đồng lúa trông như một tấm thảm vàng.'
          },
          {
            id: 'v2_3',
            word: 'vast',
            phonetic: '/vɑːst/',
            partOfSpeech: 'adjective',
            meaning: 'bao la, rộng lớn',
            exampleEn: 'The vast sky over the country is breathtaking.',
            exampleVi: 'Bầu trời bao la ở nông thôn đẹp đến nao lòng.'
          },
          {
            id: 'v2_4',
            word: 'herding cattle',
            phonetic: '/ˈhɜː.dɪŋ ˈkæt.əl/',
            partOfSpeech: 'phrase',
            meaning: 'chăn thả gia súc',
            exampleEn: 'Children enjoy herding cattle after school.',
            exampleVi: 'Trẻ em thích chăn gia súc sau giờ học.'
          }
        ],
        questions: [
          {
            id: 'q2_1',
            type: 'MULTIPLE_CHOICE',
            prompt: 'Từ nào có nghĩa là "cánh đồng lúa"?',
            options: ['Paddy field', 'Harvest time', 'Hometown', 'Orchard'],
            correctAnswer: 'Paddy field',
            explanation: 'Paddy field chính là cánh đồng trồng lúa.'
          }
        ]
      },
      {
        id: 'u2_l2',
        unitId: 2,
        unitNumber: 2,
        title: 'Grammar: Comparative Adverbs',
        titleVi: 'Ngữ pháp: So sánh hơn của trạng từ',
        type: 'GRAMMAR',
        description: 'Trạng từ ngắn + -er (faster, earlier) và more + trạng từ dài (more peacefully).',
        icon: '📈',
        xpReward: 25,
        coinReward: 15,
        grammarRules: [
          {
            id: 'g2',
            title: 'Comparative Adverbs (So sánh hơn của trạng từ)',
            explanation: '1. Trạng từ ngắn (1 âm tiết): adv + er + than (fast -> faster, hard -> harder, early -> earlier).\n2. Trạng từ dài (2 âm tiết trở lên kết thúc bằng -ly): more + adv + than (more peacefully, more quickly).',
            formula: 'S1 + V + adv-er / more + adv + than + S2',
            examples: [
              { en: 'People in the countryside live more peacefully than city dwellers.', vi: 'Người ở nông thôn sống thanh bình hơn người thành thị.' },
              { en: 'Farmers get up earlier than office workers.', vi: 'Nông dân dậy sớm hơn nhân viên văn phòng.' }
            ]
          }
        ],
        questions: [
          {
            id: 'q2_2',
            type: 'MULTIPLE_CHOICE',
            prompt: 'Life in the countryside moves ______ than in big cities.',
            options: ['more slowly', 'slowlier', 'slow', 'most slowly'],
            correctAnswer: 'more slowly',
            explanation: 'Slowly là trạng từ 2 âm tiết nên dùng "more slowly than".'
          },
          {
            id: 'q2_3',
            type: 'SENTENCE_BUILDING',
            prompt: 'Sắp xếp câu so sánh hơn hoàn chỉnh:',
            correctAnswer: 'He runs faster than his brother',
            wordsToOrder: ['brother', 'faster', 'He', 'his', 'runs', 'than'],
            explanation: 'Fast -> faster than.'
          }
        ]
      }
    ]
  },
  {
    id: 3,
    number: 3,
    title: 'Teenagers',
    titleVi: 'Tuổi thiếu niên',
    topic: 'Teen Pressure & Social Media',
    description: 'Học từ vựng về áp lực đồng lứa (peer pressure), mạng xã hội, và các động từ khuyết thiếu (modal verbs) & câu ghép.',
    icon: '🎧',
    color: '#F59E0B',
    lessons: [
      {
        id: 'u3_l1',
        unitId: 3,
        unitNumber: 3,
        title: 'Vocabulary: Teen Life',
        titleVi: 'Từ vựng: Cuộc sống lứa tuổi học sinh',
        type: 'VOCABULARY',
        description: 'Học từ vựng về áp lực học tập, bạn bè và câu lạc bộ.',
        icon: '🎒',
        xpReward: 20,
        coinReward: 10,
        vocabularies: [
          {
            id: 'v3_1',
            word: 'peer pressure',
            phonetic: '/pɪər ˈpreʃ.ər/',
            partOfSpeech: 'noun',
            meaning: 'áp lực từ bạn bè cùng lứa',
            exampleEn: 'Many teenagers suffer from peer pressure at school.',
            exampleVi: 'Nhiều thiếu niên chịu áp lực từ bạn bè ở trường.'
          },
          {
            id: 'v3_2',
            word: 'forum',
            phonetic: '/ˈfɔː.rəm/',
            partOfSpeech: 'noun',
            meaning: 'diễn đàn trực tuyến',
            exampleEn: 'Our school set up an online forum for students.',
            exampleVi: 'Trường chúng tôi lập một diễn đàn trực tuyến cho học sinh.'
          }
        ],
        questions: [
          {
            id: 'q3_1',
            type: 'MULTIPLE_CHOICE',
            prompt: '"Peer pressure" nghĩa là gì trong Tiếng Việt?',
            options: ['Áp lực từ bạn bè cùng lứa', 'Áp lực thời gian', 'Áp lực tài chính', 'Kỳ thi học kỳ'],
            correctAnswer: 'Áp lực từ bạn bè cùng lứa',
            explanation: 'Peer pressure nghĩa là áp lực đến từ sự kỳ vọng/so sánh với bạn bè đồng trang lứa.'
          }
        ]
      },
      {
        id: 'u3_l2',
        unitId: 3,
        unitNumber: 3,
        title: 'Grammar: Compound Sentences & Modal Verbs',
        titleVi: 'Ngữ pháp: Câu ghép & Động từ khuyết thiếu',
        type: 'GRAMMAR',
        description: 'Ôn tập từ nối FANBOYS (for, and, nor, but, or, yet, so) và nên/phải (should, must, have to).',
        icon: '🔗',
        xpReward: 25,
        coinReward: 15,
        grammarRules: [
          {
            id: 'g3',
            title: 'Compound Sentences & Modal Verbs',
            explanation: 'Câu ghép nối 2 mệnh đề độc lập bằng phẩy + liên từ: and, but, or, so, for, yet. Động từ khuyết thiếu: should (nên), must (phải - bắt buộc), have to (phải - do hoàn cảnh).',
            examples: [
              { en: 'Teenagers want to be independent, so they make their own choices.', vi: 'Thiếu niên muốn tự lập, nên họ tự đưa ra lựa chọn.' }
            ]
          }
        ],
        questions: [
          {
            id: 'q3_2',
            type: 'MULTIPLE_CHOICE',
            prompt: 'Choose the correct conjunctive word: Lan trained very hard, ______ she won the swimming match.',
            options: ['so', 'but', 'or', 'for'],
            correctAnswer: 'so',
            explanation: 'Chỉ kết quả nên dùng "so" (vì vậy, cho nên).'
          }
        ]
      }
    ]
  },
  {
    id: 4,
    number: 4,
    title: 'Ethnic groups of Viet Nam',
    titleVi: 'Các dân tộc Việt Nam',
    topic: 'Culture & Diversity',
    description: 'Khám phá văn hóa các dân tộc anh em Việt Nam, câu hỏi Yes/No, Wh- questions và danh từ đếm được/không đếm được.',
    icon: '🏛️',
    color: '#8B5CF6',
    lessons: [
      {
        id: 'u4_l1',
        unitId: 4,
        unitNumber: 4,
        title: 'Vocabulary: Ethnic Culture',
        titleVi: 'Từ vựng: Văn hóa dân tộc',
        type: 'VOCABULARY',
        description: 'Học từ vựng nhà sàn, trang phục thổ cẩm, ruộng bậc thang.',
        icon: '🏡',
        xpReward: 20,
        coinReward: 10,
        vocabularies: [
          {
            id: 'v4_1',
            word: 'stilt house',
            phonetic: '/stɪlt haʊs/',
            partOfSpeech: 'noun',
            meaning: 'nhà sàn',
            exampleEn: 'The Tay and Thai people live in traditional stilt houses.',
            exampleVi: 'Người Tày và người Thái sống trong những ngôi nhà sàn truyền thống.'
          },
          {
            id: 'v4_2',
            word: 'terraced field',
            phonetic: '/ˈter.əst fiːld/',
            partOfSpeech: 'noun',
            meaning: 'ruộng bậc thang',
            exampleEn: 'Mu Cang Chai is famous for impressive terraced fields.',
            exampleVi: 'Mù Cang Chải nổi tiếng với những thửa ruộng bậc thang hùng vĩ.'
          }
        ],
        questions: [
          {
            id: 'q4_1',
            type: 'MULTIPLE_CHOICE',
            prompt: 'Ngôi nhà được dựng trên các cột gỗ cao khỏi mặt đất gọi là gì?',
            options: ['Stilt house', 'Terraced field', 'Communal house', 'Villa'],
            correctAnswer: 'Stilt house',
            explanation: 'Stilt house chính là nhà sàn.'
          }
        ]
      }
    ]
  },
  {
    id: 5,
    number: 5,
    title: 'Our customs and traditions',
    titleVi: 'Phong tục và truyền thống',
    topic: 'Traditions & Articles',
    description: 'Học về phong tục Tết, cúng bái, lễ hội và quy tắc mạo từ (a / an / the / zero article).',
    icon: '🎏',
    color: '#EC4899',
    lessons: [
      {
        id: 'u5_l1',
        unitId: 5,
        unitNumber: 5,
        title: 'Grammar: Articles (a/an/the)',
        titleVi: 'Ngữ pháp: Mạo từ a/an/the',
        type: 'GRAMMAR',
        description: 'Sử dụng mạo từ xác định và không xác định trong tiếng Anh.',
        icon: '📖',
        xpReward: 25,
        coinReward: 15,
        grammarRules: [
          {
            id: 'g5',
            title: 'Articles: a, an, the, zero article',
            explanation: 'a/an dùng cho danh từ đếm được số ít chưa xác định. "the" dùng cho vật đã xác định hoặc duy nhất (the Sun, the Moon). Không dùng mạo từ trước danh từ số nhiều nói chung.',
            examples: [
              { en: 'It is a tradition to give red envelopes at Tet.', vi: 'Mừng tuổi là một truyền thống vào dịp Tết.' },
              { en: 'The Kinh people account for the majority of the population.', vi: 'Người Kinh chiếm đa số dân số.' }
            ]
          }
        ],
        questions: [
          {
            id: 'q5_1',
            type: 'MULTIPLE_CHOICE',
            prompt: 'Vietnamese people have ______ custom of worshipping ancestors.',
            options: ['a', 'an', 'the', 'x (no article)'],
            correctAnswer: 'a',
            explanation: 'Custom bắt đầu bằng phụ âm /k/ nên dùng mạo từ "a".'
          }
        ]
      }
    ]
  },
  {
    id: 6,
    number: 6,
    title: 'Lifestyles',
    titleVi: 'Phong cách sống',
    topic: 'Modern vs Traditional Lifestyles',
    description: 'So sánh phong cách sống xưa và nay. Thì Tương lai đơn (Will) vs. Be going to.',
    icon: '🚲',
    color: '#06B6D4',
    lessons: [
      {
        id: 'u6_l1',
        unitId: 6,
        unitNumber: 6,
        title: 'Grammar: Will vs Be Going To',
        titleVi: 'Ngữ pháp: Tương lai đơn vs Be going to',
        type: 'GRAMMAR',
        description: 'Phân biệt quyết định bộc phát (will) và kế hoạch đã dự định (be going to).',
        icon: '🔮',
        xpReward: 25,
        coinReward: 15,
        questions: [
          {
            id: 'q6_1',
            type: 'MULTIPLE_CHOICE',
            prompt: 'Look at those dark clouds! It ______ rain soon.',
            options: ['is going to', 'will', 'rains', 'is raining'],
            correctAnswer: 'is going to',
            explanation: 'Dự đoán có bằng chứng hiện tại (mây đen) -> dùng "is going to".'
          }
        ]
      }
    ]
  },
  {
    id: 7,
    number: 7,
    title: 'Environmental protection',
    titleVi: 'Bảo vệ môi trường',
    topic: 'Ecology & Pollution',
    description: 'Từ vựng về ô nhiễm, phân loại rác, năng lượng tái tạo và câu phức với mệnh đề trạng ngữ.',
    icon: '🌱',
    color: '#10B981',
    lessons: [
      {
        id: 'u7_l1',
        unitId: 7,
        unitNumber: 7,
        title: 'Vocabulary: Eco Protection',
        titleVi: 'Từ vựng: Bảo vệ Trái Đất',
        type: 'VOCABULARY',
        description: 'Học về single-use plastic, carbon footprint, biodiversity.',
        icon: '♻️',
        xpReward: 20,
        coinReward: 10,
        vocabularies: [
          {
            id: 'v7_1',
            word: 'single-use plastic',
            phonetic: '/ˌsɪŋ.ɡəl.juːs ˈplæs.tɪk/',
            partOfSpeech: 'noun',
            meaning: 'nhựa dùng một lần',
            exampleEn: 'We should reduce single-use plastic straws and bags.',
            exampleVi: 'Chúng ta nên giảm bớt ống hút và túi nhựa dùng một lần.'
          }
        ],
        questions: [
          {
            id: 'q7_1',
            type: 'MULTIPLE_CHOICE',
            prompt: 'Hành động nào giúp giảm ô nhiễm nhựa?',
            options: ['Recycling bottles', 'Littering', 'Burning plastic', 'Using single-use cups'],
            correctAnswer: 'Recycling bottles',
            explanation: 'Recycling bottles (tái chế chai nhựa) giúp giảm thiểu ô nhiễm môi trường.'
          }
        ]
      }
    ]
  },
  {
    id: 8,
    number: 8,
    title: 'Shopping',
    titleVi: 'Mua sắm',
    topic: 'Stores & Price Bargaining',
    description: 'Từ vựng mua sắm trực tuyến, chợ truyền thống, siêu thị và Hiện tại đơn chỉ lịch trình cố định.',
    icon: '🛍️',
    color: '#F43F5E',
    lessons: [
      {
        id: 'u8_l1',
        unitId: 8,
        unitNumber: 8,
        title: 'Vocabulary: Smart Shopping',
        titleVi: 'Từ vựng: Mua sắm thông minh',
        type: 'VOCABULARY',
        description: 'Học từ vựng về bargain, price tag, discount coupon.',
        icon: '🏷️',
        xpReward: 20,
        coinReward: 10,
        questions: [
          {
            id: 'q8_1',
            type: 'MULTIPLE_CHOICE',
            prompt: 'The train to the shopping mall ______ at 8:30 AM tomorrow.',
            options: ['leaves', 'will leave', 'leaving', 'left'],
            correctAnswer: 'leaves',
            explanation: 'Thì Hiện tại đơn dùng cho lịch trình tàu xe cố định trong tương lai.'
          }
        ]
      }
    ]
  },
  {
    id: 9,
    number: 9,
    title: 'Natural disasters',
    titleVi: 'Thiên tai',
    topic: 'Disasters & Safety Precautions',
    description: 'Học từ vựng bão lũ, động đất, núi lửa và thì Quá khứ tiếp diễn (Past Continuous) kết hợp Quá khứ đơn (Past Simple).',
    icon: '🌪️',
    color: '#3B82F6',
    lessons: [
      {
        id: 'u9_l1',
        unitId: 9,
        unitNumber: 9,
        title: 'Grammar: Past Continuous with When/While',
        titleVi: 'Ngữ pháp: Quá khứ tiếp diễn với When/While',
        type: 'GRAMMAR',
        description: 'Hành động đang diễn ra trong quá khứ thì có hành động khác xen vào.',
        icon: '⚡',
        xpReward: 25,
        coinReward: 15,
        grammarRules: [
          {
            id: 'g9',
            title: 'Past Continuous (S + was/were + V-ing) + When/While',
            explanation: 'Dùng Quá khứ tiếp diễn cho hành động đang xảy ra (kéo dài) và Quá khứ đơn cho hành động bất ngờ chen vào.',
            formula: 'S + was/were + V-ing + WHEN + S + V2/ed',
            examples: [
              { en: 'We were having dinner when the typhoon struck.', vi: 'Chúng tôi đang ăn tối thì cơn bão đổ bộ.' }
            ]
          }
        ],
        questions: [
          {
            id: 'q9_1',
            type: 'MULTIPLE_CHOICE',
            prompt: 'While my family ______ TV, the earthquake started.',
            options: ['was watching', 'watched', 'were watching', 'watch'],
            correctAnswer: 'was watching',
            explanation: 'Mệnh đề chứa "While" diễn tả hành động đang xảy ra trong quá khứ -> was watching.'
          }
        ]
      }
    ]
  },
  {
    id: 10,
    number: 10,
    title: 'Communication in the future',
    titleVi: 'Giao tiếp trong tương lai',
    topic: 'Tech & Future Devices',
    description: 'Học từ vựng về thần giao cách cảm, thực tế ảo, holography và Thì Tương lai tiếp diễn (Future Continuous).',
    icon: '📡',
    color: '#6366F1',
    lessons: [
      {
        id: 'u10_l1',
        unitId: 10,
        unitNumber: 10,
        title: 'Grammar: Future Continuous',
        titleVi: 'Ngữ pháp: Thì Tương lai tiếp diễn',
        type: 'GRAMMAR',
        description: 'S + will be + V-ing diễn tả hành động đang xảy ra tại một thời điểm xác định trong tương lai.',
        icon: '🤖',
        xpReward: 25,
        coinReward: 15,
        questions: [
          {
            id: 'q10_1',
            type: 'MULTIPLE_CHOICE',
            prompt: 'At 9 PM tomorrow, I ______ a video call with my English teacher.',
            options: ['will be having', 'will have', 'have', 'had'],
            correctAnswer: 'will be having',
            explanation: 'Thời điểm cụ thể trong tương lai (at 9 PM tomorrow) -> Tương lai tiếp diễn.'
          }
        ]
      }
    ]
  },
  {
    id: 11,
    number: 11,
    title: 'Science and technology',
    titleVi: 'Khoa học và công nghệ',
    topic: 'Inventions & AI Robots',
    description: 'Học từ vựng về trí tuệ nhân tạo, robot, phát minh và Câu gián tiếp dạng trần thuật (Reported Speech - Statements).',
    icon: '🔬',
    color: '#14B8A6',
    lessons: [
      {
        id: 'u11_l1',
        unitId: 11,
        unitNumber: 11,
        title: 'Grammar: Reported Speech (Statements)',
        titleVi: 'Ngữ pháp: Câu gián tiếp (Trần thuật)',
        type: 'GRAMMAR',
        description: 'Lùi thì, đổi đại từ và đổi từ chỉ thời gian/nơi chốn khi tường thuật lại câu nói.',
        icon: '🗣️',
        xpReward: 25,
        coinReward: 15,
        grammarRules: [
          {
            id: 'g11',
            title: 'Reported Speech: S + said (that) / told + O + (that) + S + V (lùi thì)',
            explanation: 'Khi chuyển sang câu gián tiếp:\n- Hiện tại đơn -> Quá khứ đơn\n- Hiện tại tiếp diễn -> Quá khứ tiếp diễn\n- will -> would, can -> could\n- today -> that day, tomorrow -> the next day.',
            examples: [
              { en: 'Nam said: "I am studying AI."', vi: '-> Nam said that he was studying AI.' }
            ]
          }
        ],
        questions: [
          {
            id: 'q11_1',
            type: 'MULTIPLE_CHOICE',
            prompt: 'Peter said: "I want to invent a smart robot." -> Peter said that he ______ to invent a smart robot.',
            options: ['wanted', 'wants', 'will want', 'want'],
            correctAnswer: 'wanted',
            explanation: 'Lùi thì từ Hiện tại đơn (want) về Quá khứ đơn (wanted).'
          }
        ]
      }
    ]
  },
  {
    id: 12,
    number: 12,
    title: 'Life on other planets',
    titleVi: 'Sự sống trên các hành tinh khác',
    topic: 'Space Exploration & Aliens',
    description: 'Khám phá vũ trụ, UFO, hành tinh và Câu hỏi gián tiếp (Reported Questions - Yes/No & Wh- questions).',
    icon: '🚀',
    color: '#A855F7',
    lessons: [
      {
        id: 'u12_l1',
        unitId: 12,
        unitNumber: 12,
        title: 'Grammar: Reported Questions',
        titleVi: 'Ngữ pháp: Câu hỏi gián tiếp',
        type: 'GRAMMAR',
        description: 'S + asked + O + if / whether (Yes/No) hoặc Wh-word + S + V (lùi thì).',
        icon: '🛸',
        xpReward: 30,
        coinReward: 20,
        questions: [
          {
            id: 'q12_1',
            type: 'MULTIPLE_CHOICE',
            prompt: 'She asked me: "Do aliens exist?" -> She asked me ______ aliens existed.',
            options: ['if', 'that', 'what', 'which'],
            correctAnswer: 'if',
            explanation: 'Câu hỏi Yes/No chuyển sang câu gián tiếp dùng "if" hoặc "whether".'
          }
        ]
      }
    ]
  }
];
