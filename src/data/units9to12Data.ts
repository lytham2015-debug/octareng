import { UnitTopicComprehensive } from '../types';

export const UNITS_9_TO_12: UnitTopicComprehensive[] = [
  // ================= UNIT 9 =================
  {
    id: 9,
    number: 9,
    title: 'Natural disasters',
    titleVi: 'Thảm họa thiên nhiên',
    topic: 'Severe Weather & Emergency Preparedness',
    description: 'Tìm hiểu cách phòng tránh thiên tai và làm chủ Thì Quá khứ tiếp diễn (Past Continuous: was/were + V-ing) với When & While.',
    icon: '🌪️',
    color: '#3B82F6',

    vocabularySection: {
      title: 'Từ vựng chủ đề Thảm họa Thiên nhiên',
      words: [
        {
          id: 'u9_v1',
          word: 'tropical storm',
          phonetic: '/ˈtrɒp.ɪ.kəl stɔːm/',
          partOfSpeech: 'noun',
          meaning: 'cơn bão nhiệt đới',
          exampleEn: 'A powerful tropical storm hit the central coast of Viet Nam yesterday.',
          exampleVi: 'Một cơn bão nhiệt đới mạnh đã đổ bộ vào bờ biển miền Trung Việt Nam hôm qua.'
        },
        {
          id: 'u9_v2',
          word: 'volcanic eruption',
          phonetic: '/vɒlˈkæn.ɪk ɪˈrʌp.ʃən/',
          partOfSpeech: 'noun',
          meaning: 'sự phun trào núi lửa',
          exampleEn: 'The volcanic eruption forced thousands of residents to evacuate.',
          exampleVi: 'Vụ phun trào núi lửa đã buộc hàng ngàn cư dân phải sơ tán.'
        },
        {
          id: 'u9_v3',
          word: 'evacuate',
          phonetic: '/ɪˈvæk.ju.eɪt/',
          partOfSpeech: 'verb',
          meaning: 'sơ tán, di tản đến nơi an toàn',
          exampleEn: 'Villagers had to evacuate to high ground during the severe flood.',
          exampleVi: 'Dân làng đã phải sơ tán lên vùng đất cao trong trận lũ lụt lớn.'
        },
        {
          id: 'u9_v4',
          word: 'emergency kit',
          phonetic: '/ɪˈmɜː.dʒən.si kɪt/',
          partOfSpeech: 'noun',
          meaning: 'bộ dụng cụ cứu hộ khẩn cấp',
          exampleEn: 'Every household should prepare an emergency kit with first-aid supplies.',
          exampleVi: 'Mỗi hộ gia đình nên chuẩn bị một bộ đồ cứu hộ khẩn cấp kèm vật tư y tế.'
        },
        {
          id: 'u9_v5',
          word: 'tsunami',
          phonetic: '/tsuːˈnɑː.mi/',
          partOfSpeech: 'noun',
          meaning: 'sóng thần',
          exampleEn: 'The undersea earthquake triggered a devastating tsunami.',
          exampleVi: 'Trận động đất dưới đáy biển đã gây ra một cơn sóng thần tàn khốc.'
        },
        {
          id: 'u9_v6',
          word: 'earthquake',
          phonetic: '/ˈɜːθ.kweɪk/',
          partOfSpeech: 'noun',
          meaning: 'trận động đất',
          exampleEn: 'The earthquake shook buildings and cracked local roads.',
          exampleVi: 'Trận động đất làm rung chuyển các tòa nhà và nứt nẻ đường xá.'
        },
        {
          id: 'u9_v7',
          word: 'landslide',
          phonetic: '/ˈlænd.slaɪd/',
          partOfSpeech: 'noun',
          meaning: 'sạt lở đất đá',
          exampleEn: 'Heavy continuous rain caused a dangerous landslide on the hill.',
          exampleVi: 'Mưa lớn liên tục gây sạt lở đất đá nguy hiểm trên sườn đồi.'
        },
        {
          id: 'u9_v8',
          word: 'drought',
          phonetic: '/draʊt/',
          partOfSpeech: 'noun',
          meaning: 'nạn hạn hán kéo dài',
          exampleEn: 'The long drought dried up the village river and damaged crops.',
          exampleVi: 'Nạn hạn hán kéo dài làm cạn con sông của làng và gây hại hoa màu.'
        },
        {
          id: 'u9_v9',
          word: 'rescue worker',
          phonetic: '/ˈres.kjuː ˈwɜː.kər/',
          partOfSpeech: 'noun',
          meaning: 'nhân viên cứu nạn, cứu hộ',
          exampleEn: 'Brave rescue workers helped stranded victims during the flood.',
          exampleVi: 'Những nhân viên cứu hộ dũng cảm đã giúp đỡ nạn nhân bị mắc kẹt trong lũ.'
        },
        {
          id: 'u9_v10',
          word: 'temporary shelter',
          phonetic: '/ˈtem.pər.ər.i ˈʃel.tər/',
          partOfSpeech: 'noun',
          meaning: 'nơi trú ẩn tạm thời',
          exampleEn: 'Families were moved to a temporary shelter before the typhoon arrived.',
          exampleVi: 'Các gia đình được chuyển đến nơi trú ẩn tạm thời trước khi bão ập tới.'
        }
      ],
      practiceQuestions: [
        {
          id: 'u9_vp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ nào có nghĩa là "sơ tán khẩn cấp"?',
          options: ['Evacuate', 'Bargain', 'Origami', 'Worship'],
          correctAnswer: 'Evacuate',
          explanation: 'Evacuate = Sơ tán, di dời đến nơi an toàn.'
        },
        {
          id: 'u9_vp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Bộ dụng cụ bao gồm đèn pin, thuốc men, nước uống dùng khi xảy ra bão lũ gọi là:',
          options: ['Emergency kit', 'Craft kit', 'Price tag', 'School uniform'],
          correctAnswer: 'Emergency kit',
          explanation: 'Emergency kit = Bộ dụng cụ khẩn cấp.'
        },
        {
          id: 'u9_vp3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Sóng thần khổng lồ do động đất dưới đáy biển gây ra trong tiếng Anh là:',
          options: ['Tsunami', 'Drought', 'Lightning', 'Rainfall'],
          correctAnswer: 'Tsunami',
          explanation: 'Tsunami = Sóng thần.'
        },
        {
          id: 'u9_vp4',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Hiện tượng rung lắc mạnh của mặt đất do sự dịch chuyển kiến tạo là:',
          options: ['Earthquake', 'Flood', 'Drought', 'Tornado'],
          correctAnswer: 'Earthquake',
          explanation: 'Earthquake là động đất.'
        },
        {
          id: 'u9_vp5',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Hiện tượng đất đá trên núi sạt trôi sau mưa bão lớn được gọi là:',
          options: ['Landslide', 'Volcanic eruption', 'Wildfire', 'Tsunami'],
          correctAnswer: 'Landslide',
          explanation: 'Landslide là sạt lở đất.'
        },
        {
          id: 'u9_vp6',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Thời kỳ nắng nóng khô hạn kéo dài gây cạn kiệt nguồn nước là:',
          options: ['Drought', 'Flood', 'Tropical storm', 'Earthquake'],
          correctAnswer: 'Drought',
          explanation: 'Drought là hạn hán.'
        },
        {
          id: 'u9_vp7',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Người làm công tác cứu giúp các nạn nhân trong bão lũ là:',
          options: ['Rescue worker', 'Shopaholic', 'Cashier', 'Tour guide'],
          correctAnswer: 'Rescue worker',
          explanation: 'Rescue worker là nhân viên cứu hộ cứu nạn.'
        },
        {
          id: 'u9_vp8',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Địa điểm an toàn cho người dân trú tạm qua cơn bão là:',
          options: ['Temporary shelter', 'Open-air market', 'Supermarket', 'Cinema'],
          correctAnswer: 'Temporary shelter',
          explanation: 'Temporary shelter là nơi trú ẩn tạm thời.'
        },
        {
          id: 'u9_vp9',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Vụ núi lửa phun trào dung nham nóng và tro bụi gọi là:',
          options: ['Volcanic eruption', 'Tornado', 'Landslide', 'Flood'],
          correctAnswer: 'Volcanic eruption',
          explanation: 'Volcanic eruption là sự phun trào núi lửa.'
        },
        {
          id: 'u9_vp10',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Cơn bão nhiệt đới dữ dội mang theo mưa to và gió giật là:',
          options: ['Tropical storm', 'Gentle breeze', 'Rainbow', 'Sunshine'],
          correctAnswer: 'Tropical storm',
          explanation: 'Tropical storm là bão nhiệt đới.'
        }
      ]
    },

    grammarSection: {
      title: 'Thì Quá khứ tiếp diễn (Past Continuous: was/were + V-ing)',
      rules: [
        {
          id: 'u9_g1',
          title: 'Past Continuous with When & While',
          explanation: '1. Diễn tả hành động đang diễn ra tại một thời điểm xác định trong quá khứ.\n2. Hành động đang diễn ra (Quá khứ tiếp diễn) thì một hành động khác xen vào (Quá khứ đơn): When + Quá khứ đơn, Quá khứ tiếp diễn | While + Quá khứ tiếp diễn, Quá khứ đơn.',
          formula: 'S + was / were + V-ing (at 8 PM yesterday) | While S was/were V-ing, S + V-ed',
          examples: [
            { en: 'While my father was fixing the roof, the heavy rain started.', vi: 'Trong khi bố tôi đang sửa mái nhà thì cơn mưa to ập đến.' },
            { en: 'At 7 PM last night, we were listening to the storm warning on the radio.', vi: 'Vào lúc 7 giờ tối qua, chúng tôi đang nghe bản tin cảnh báo bão trên đài phát thanh.' }
          ]
        }
      ],
      practiceQuestions: [
        {
          id: 'u9_gp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chia động từ: While the flood water ______ (rise), rescue teams arrived.',
          options: ['was rising', 'rose', 'is rising', 'were rising'],
          correctAnswer: 'was rising',
          explanation: 'Chủ ngữ "flood water" (không đếm được) đi với "was rising".'
        },
        {
          id: 'u9_gp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'When the earthquake struck, many people ______ (sleep) in their beds.',
          options: ['were sleeping', 'slept', 'was sleeping', 'are sleeping'],
          correctAnswer: 'were sleeping',
          explanation: 'Chủ ngữ số nhiều "many people" -> were sleeping.'
        },
        {
          id: 'u9_gp3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu quá khứ tiếp diễn:',
          correctAnswer: 'They were preparing emergency food when the storm hit',
          wordsToOrder: ['emergency', 'food', 'hit', 'preparing', 'storm', 'the', 'They', 'were', 'when'],
          explanation: 'Cấu trúc: They were preparing emergency food when the storm hit.'
        }
      ]
    },

    readingSection: {
      title: 'How Communities Prepare for Tropical Storms',
      passageEn: `Tropical storms and typhoons frequently strike coastal provinces during the monsoon season. To minimize property damage and protect human lives, local authorities always issue storm warnings via radio and mobile apps several days in advance. Before the typhoon arrives, residents work together to reinforce house roofs, trim high tree branches, and prepare emergency kits with bottled water, non-perishable food, and first-aid medicines. Rescue forces and local volunteers stand ready to help vulnerable families evacuate to safe shelters. Thanks to effective preparation, communities can overcome disasters safely.`,
      passageVi: `Bão nhiệt đới thường xuyên tấn công các tỉnh ven biển trong mùa mưa bão. Để giảm thiểu thiệt hại về tài sản và bảo vệ tính mạng con người, chính quyền địa phương luôn phát đi những cảnh báo bão qua đài phát thanh và ứng dụng di động trước nhiều ngày. Trước khi bão đến, người dân cùng nhau chằng chống mái nhà, cắt tỉa cành cây cao và chuẩn bị các bộ dụng cụ khẩn cấp với nước đóng chai, thực phẩm đồ hộp và thuốc sơ cứu. Lực lượng cứu hộ và tình nguyện viên luôn sẵn sàng hỗ trợ các gia đình dễ bị tổn thương sơ tán đến nơi trú ẩn an toàn. Nhờ có sự chuẩn bị hiệu quả, cộng đồng có thể vượt qua thiên tai một cách an toàn.`,
      wordCount: 92,
      questions: [
        {
          id: 'u9_rq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'How do local authorities issue storm warnings?',
          options: ['Via radio and mobile apps', 'By shouting on the street', 'Through folded origami', 'By sending letters'],
          correctAnswer: 'Via radio and mobile apps',
          explanation: 'Dẫn chứng: "...issue storm warnings via radio and mobile apps..."'
        },
        {
          id: 'u9_rq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What do residents prepare before the typhoon arrives?',
          options: ['Emergency kits with water, canned food, and first-aid supplies', 'New luxury cars', 'Beach parties', 'Fireworks'],
          correctAnswer: 'Emergency kits with water, canned food, and first-aid supplies',
          explanation: 'Dẫn chứng: "...prepare emergency kits with bottled water, non-perishable food, and first-aid medicines."'
        },
        {
          id: 'u9_rq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Who helps vulnerable families evacuate to safe shelters?',
          options: ['Rescue forces and local volunteers', 'Robots from Mars', 'Foreign tourists', 'Pilots'],
          correctAnswer: 'Rescue forces and local volunteers',
          explanation: 'Dẫn chứng: "Rescue forces and local volunteers stand ready to help..."'
        }
      ]
    },

    listeningSection: {
      title: 'Hội thoại: Staying Safe During Natural Disasters',
      description: 'Lắng nghe cuộc đối thoại giữa Kiên và Mia về các biện pháp chuẩn bị an toàn khi có bão lớn và trả lời câu hỏi trắc nghiệm A/B/C/D.',
      dialogue: [
        { speaker: 'Kiên', text: 'Mia, did you listen to the radio forecast about Typhoon Superstorm heading towards our coast?', textVi: 'Mia ơi, bạn có nghe đài dự báo về siêu bão đang hướng vào bờ biển của chúng ta không?', avatarEmoji: '👦' },
        { speaker: 'Mia', text: 'Yes, Kiên! My dad secured all window shutters and prepared flashlights with extra batteries.', textVi: 'Có chứ Kiên! Bố mình đã chằng chống hết các cửa sổ và chuẩn bị đèn pin cùng pin dự phòng.', avatarEmoji: '👧' },
        { speaker: 'Kiên', text: 'We also stored enough bottled water and non-perishable canned food for three days.', textVi: 'Nhà mình cũng đã dự trữ đủ nước đóng chai và đồ ăn hộp dùng trong 3 ngày.', avatarEmoji: '👦' },
        { speaker: 'Mia', text: 'That is very wise. If heavy flooding occurs, local rescue teams will guide families to the central community shelter.', textVi: 'Chuẩn bị vậy rất thông minh. Nếu ngập lụt nặng xảy ra, đội cứu hộ địa phương sẽ hướng dẫn các gia đình đến nơi trú ẩn tập trung.', avatarEmoji: '👧' },
        { speaker: 'Kiên', text: 'Remember to stay indoors and avoid standing near old trees during the storm!', textVi: 'Hãy nhớ ở yên trong nhà và tránh đứng gần cây cổ thụ trong suốt cơn bão nhé!', avatarEmoji: '👦' }
      ],
      questions: [
        {
          id: 'u9_lq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What did Mia\'s father do to prepare for the typhoon?',
          options: ['Secured window shutters and prepared flashlights', 'Went fishing in the sea', 'Opened all windows wide', 'Planted flowers'],
          correctAnswer: 'Secured window shutters and prepared flashlights',
          explanation: 'Dẫn chứng trong bài nghe: Mia nói "...secured all window shutters and prepared flashlights with extra batteries."'
        },
        {
          id: 'u9_lq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'How many days of bottled water and canned food did Kiên\'s family store?',
          options: ['For three days', 'For one month', 'For only one hour', 'None at all'],
          correctAnswer: 'For three days',
          explanation: 'Dẫn chứng trong bài nghe: Kiên nói "...stored enough bottled water and non-perishable canned food for three days."'
        },
        {
          id: 'u9_lq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What safety advice does Kiên emphasize during the storm?',
          options: ['Stay indoors and avoid standing near old trees', 'Go swimming in the ocean', 'Climb up high trees', 'Drive motorbikes outside'],
          correctAnswer: 'Stay indoors and avoid standing near old trees',
          explanation: 'Dẫn chứng trong bài nghe: Kiên nhắc "Remember to stay indoors and avoid standing near old trees during the storm!"'
        }
      ]
    },

    sentenceSection: {
      title: 'Luyện tập Thì Quá khứ tiếp diễn & Hoàn thành câu',
      instruction: 'Chọn đáp án đúng theo quy tắc When và While trong quá khứ.',
      questions: [
        {
          id: 'u9_sq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'At 8 PM yesterday, my family ______ (watch) the weather forecast.',
          options: ['was watching', 'watched', 'were watching', 'is watching'],
          correctAnswer: 'was watching',
          explanation: 'Thời điểm cụ thể trong quá khứ (at 8 PM yesterday) với my family -> was watching.'
        },
        {
          id: 'u9_sq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'While the rescue team was helping the villagers, the rain ______ (stop).',
          options: ['stopped', 'was stopping', 'stops', 'is stopping'],
          correctAnswer: 'stopped',
          explanation: 'Hành động xen vào chia Quá khứ đơn -> stopped.'
        },
        {
          id: 'u9_sq3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu:',
          correctAnswer: 'We must prepare an emergency kit before the storm arrives',
          wordsToOrder: ['an', 'arrives', 'before', 'emergency', 'kit', 'must', 'prepare', 'storm', 'the', 'We'],
          explanation: 'Cấu trúc: We must prepare an emergency kit before the storm arrives.'
        }
      ]
    },

    writingSection: {
      title: 'Viết đoạn văn về Phòng chống Thiên tai',
      prompt: 'Write a paragraph (50 - 80 words) about how people should prepare for a natural disaster like a storm or flood.',
      promptVi: 'Viết đoạn văn (50 - 80 từ) về những việc mọi người nên chuẩn bị để đối phó với thảm họa thiên tai như bão lũ.',
      targetWords: 68,
      suggestedKeywords: ['natural disaster', 'tropical storm', 'emergency kit', 'evacuate', 'reinforce house', 'safety'],
      suggestedStructures: [
        'To prepare for a severe storm or flood, we should...',
        'First, we need to prepare an emergency kit with...',
        'Second, residents ought to reinforce their roofs and...',
        'Following local emergency warnings ensures...'
      ],
      guide: 'Nêu các bước chuẩn bị (chằng chống nhà cửa, dự trữ lương thực thuốc men, theo dõi dự báo thời tiết).',
      sampleEssay: 'To protect ourselves during natural disasters such as storms or floods, careful preparation is essential. First, every family should prepare an emergency kit containing flashlights, bottled drinking water, canned food, and first-aid supplies. Second, we need to reinforce our roofs and trim tree branches around our houses. Finally, we must follow weather forecasts closely and evacuate immediately if instructed by local rescue teams.'
    },

    gameSection: {
      gameType: 'STAR_CATCHER',
      title: 'Thử Thách Vượt Bão: Cứu Hộ Khẩn Cấp 🌪️',
      description: 'Trả lời chính xác các câu hỏi về thì quá khứ tiếp diễn và kỹ năng sinh tồn để giành 100 điểm thưởng!',
      gameQuestions: [
        {
          id: 'u9_gq1',
          type: 'MULTIPLE_CHOICE',
          prompt: '🌪️ Cấu trúc Quá khứ tiếp diễn là:',
          options: ['S + was/were + V-ing', 'S + will + V', 'S + has/have + V3', 'S + is/are + V-ing'],
          correctAnswer: 'S + was/were + V-ing',
          explanation: 'Quá khứ tiếp diễn = S + was/were + V-ing.'
        },
        {
          id: 'u9_gq2',
          type: 'MULTIPLE_CHOICE',
          prompt: '🌪️ "Evacuate" có nghĩa là gì?',
          options: ['Sơ tán đến nơi an toàn', 'Xây nhà sàn', 'Đi mua sắm', 'Tập yoga'],
          correctAnswer: 'Sơ tán đến nơi an toàn',
          explanation: 'Evacuate = Sơ tán khẩn cấp.'
        }
      ]
    }
  },

  // ================= UNIT 10 =================
  {
    id: 10,
    number: 10,
    title: 'Communication in the future',
    titleVi: 'Giao tiếp trong tương lai',
    topic: 'Future Devices, Telepathy & Holography',
    description: 'Khám phá công nghệ tương lai và làm chủ Thì Tương lai tiếp diễn (Future Continuous: will be + V-ing).',
    icon: '📡',
    color: '#6366F1',

    vocabularySection: {
      title: 'Từ vựng chủ đề Giao tiếp Tương lai',
      words: [
        {
          id: 'u10_v1',
          word: 'telepathy',
          phonetic: '/təˈlep.ə.θi/',
          partOfSpeech: 'noun',
          meaning: 'thần giao cách cảm (truyền suy nghĩ từ xa)',
          exampleEn: 'Scientists predict that humans might communicate through telepathy in 2050.',
          exampleVi: 'Các nhà khoa học dự đoán con người có thể giao tiếp qua thần giao cách cảm vào năm 2050.'
        },
        {
          id: 'u10_v2',
          word: 'hologram',
          phonetic: '/ˈhɒl.ə.ɡræm/',
          partOfSpeech: 'noun',
          meaning: 'hình ảnh không gian 3 chiều (holography)',
          exampleEn: '3D hologram video calls will make you feel like your friends are in the same room.',
          exampleVi: 'Cuộc gọi video hologram 3D sẽ khiến bạn cảm thấy bạn bè đang ở cùng một căn phòng.'
        },
        {
          id: 'u10_v3',
          word: 'virtual reality headset',
          phonetic: '/ˈvɜː.tʃu.əl riˈæl.ə.ti ˈhed.set/',
          partOfSpeech: 'noun',
          meaning: 'kính thực tế ảo VR',
          exampleEn: 'Students wear virtual reality headsets to explore outer space in science class.',
          exampleVi: 'Học sinh đeo kính thực tế ảo để khám phá vũ trụ trong giờ khoa học.'
        },
        {
          id: 'u10_v4',
          word: 'body language',
          phonetic: '/ˈbɒd.i ˈlæŋ.ɡwɪdʒ/',
          partOfSpeech: 'noun',
          meaning: 'ngôn ngữ cơ thể (cử chỉ, dáng điệu)',
          exampleEn: 'Eye contact and smiling are positive forms of body language.',
          exampleVi: 'Giao tiếp bằng mắt và nụ cười là những dạng ngôn ngữ cơ thể tích cực.'
        },
        {
          id: 'u10_v5',
          word: 'smart translator',
          phonetic: '/smɑːt trænzˈleɪ.tər/',
          partOfSpeech: 'noun',
          meaning: 'thiết bị dịch thuật thông minh',
          exampleEn: 'A smart translator can instantly convert foreign speech into your mother tongue.',
          exampleVi: 'Thiết bị dịch thông minh có thể chuyển đổi tức thì tiếng nước ngoài sang tiếng mẹ đẻ.'
        },
        {
          id: 'u10_v6',
          word: 'instant messaging',
          phonetic: '/ˌɪn.stənt ˈmes.ɪ.dʒɪŋ/',
          partOfSpeech: 'noun',
          meaning: 'nhắn tin tức thời',
          exampleEn: 'Instant messaging apps allow us to chat, send photos, and share files in seconds.',
          exampleVi: 'Các ứng dụng nhắn tin tức thời cho phép chúng ta nhắn tin, gửi ảnh trong vài giây.'
        },
        {
          id: 'u10_v7',
          word: 'video conference',
          phonetic: '/ˈvɪd.i.əʊ ˌkɒn.fər.əns/',
          partOfSpeech: 'noun',
          meaning: 'hội nghị truyền hình trực tuyến',
          exampleEn: 'Our international team holds a weekly video conference to coordinate projects.',
          exampleVi: 'Đội ngũ quốc tế của chúng tôi tổ chức hội nghị truyền hình hàng tuần.'
        },
        {
          id: 'u10_v8',
          word: 'non-verbal communication',
          phonetic: '/nɒn ˈvɜː.bəl kəˌmjuː.nɪˈkeɪ.ʃən/',
          partOfSpeech: 'noun',
          meaning: 'giao tiếp phi ngôn ngữ (cử chỉ, ánh mắt)',
          exampleEn: 'Hand gestures and facial expressions are important forms of non-verbal communication.',
          exampleVi: 'Cử chỉ tay và nét mặt là những dạng giao tiếp phi ngôn ngữ quan trọng.'
        },
        {
          id: 'u10_v9',
          word: 'carrier pigeon',
          phonetic: '/ˈkær.i.ər ˈpɪdʒ.ən/',
          partOfSpeech: 'noun',
          meaning: 'chim bồ câu đưa thư',
          exampleEn: 'In ancient history, people used carrier pigeons to send secret letters.',
          exampleVi: 'Vào thời cổ đại, con người sử dụng chim bồ câu đưa thư để gửi thư mật.'
        },
        {
          id: 'u10_v10',
          word: '3D contact lenses',
          phonetic: '/ˌθriːˈdiː ˈkɒn.tækt len.zɪz/',
          partOfSpeech: 'noun',
          meaning: 'kính áp tròng 3D hiển thị thông tin ảo',
          exampleEn: 'Future 3D contact lenses will display navigation maps right before your eyes.',
          exampleVi: 'Kính áp tròng 3D tương lai sẽ hiển thị bản đồ chỉ đường ngay trước mắt bạn.'
        }
      ],
      practiceQuestions: [
        {
          id: 'u10_vp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Khả năng giao tiếp bằng suy nghĩ trực tiếp mà không cần nói gọi là:',
          options: ['Telepathy', 'Hologram', 'Body language', 'Knitting'],
          correctAnswer: 'Telepathy',
          explanation: 'Telepathy = Thần giao cách cảm.'
        },
        {
          id: 'u10_vp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Hình ảnh 3 chiều chiếu trực tiếp vào không gian gọi là:',
          options: ['Hologram', 'Paddy field', 'Emergency kit', 'Price tag'],
          correctAnswer: 'Hologram',
          explanation: 'Hologram = Ảnh 3D ảo giác không gian.'
        },
        {
          id: 'u10_vp3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Điền từ: "Wearing a ______ lets you attend virtual classrooms anywhere."',
          options: ['VR headset', 'stilt house', 'craft kit', 'terraced field'],
          correctAnswer: 'VR headset',
          explanation: 'VR headset = Kính thực tế ảo.'
        },
        {
          id: 'u10_vp4',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Giao tiếp thông qua cử chỉ, ánh mắt và điệu bộ cơ thể là:',
          options: ['Body language', 'Carrier pigeon', 'Telepathy', 'Snail mail'],
          correctAnswer: 'Body language',
          explanation: 'Body language = Ngôn ngữ cơ thể.'
        },
        {
          id: 'u10_vp5',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Thiết bị dịch tự động tức thì giọng nói sang tiếng mẹ đẻ là:',
          options: ['Smart translator', 'Cash register', 'Shopping cart', 'First-aid kit'],
          correctAnswer: 'Smart translator',
          explanation: 'Smart translator = Thiết bị dịch thông minh.'
        },
        {
          id: 'u10_vp6',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Hình thức gửi nhận tin nhắn văn bản tức thì qua ứng dụng mạng là:',
          options: ['Instant messaging', 'Snail mail', 'Carrier pigeon', 'Postcard'],
          correctAnswer: 'Instant messaging',
          explanation: 'Instant messaging = Nhắn tin tức thời.'
        },
        {
          id: 'u10_vp7',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Cuộc họp trực tuyến nhiều điểm cầu nhìn thấy nhau qua màn hình gọi là:',
          options: ['Video conference', 'Snail mail', 'Telegram', 'Landslide'],
          correctAnswer: 'Video conference',
          explanation: 'Video conference = Hội nghị truyền hình trực tuyến.'
        },
        {
          id: 'u10_vp8',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Hình thức giao tiếp phi ngôn ngữ (không dùng lời nói) là:',
          options: ['Non-verbal communication', 'Verbal speech', 'Oral story', 'Audio podcast'],
          correctAnswer: 'Non-verbal communication',
          explanation: 'Non-verbal communication = Giao tiếp phi ngôn ngữ.'
        },
        {
          id: 'u10_vp9',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Phương tiện chuyển phát thư tín bằng loài chim thời xưa là:',
          options: ['Carrier pigeon', 'VR headset', 'Smart translator', 'Emoji'],
          correctAnswer: 'Carrier pigeon',
          explanation: 'Carrier pigeon = Chim bồ câu đưa thư.'
        },
        {
          id: 'u10_vp10',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Kính áp tròng thông minh có thể chiếu trực tiếp bản đồ trước mắt là:',
          options: ['3D contact lenses', 'Safety goggles', 'Sunglasses', 'Swimming goggles'],
          correctAnswer: '3D contact lenses',
          explanation: '3D contact lenses = Kính áp tròng 3D.'
        }
      ]
    },

    grammarSection: {
      title: 'Thì Tương lai tiếp diễn (Future Continuous: will be + V-ing)',
      rules: [
        {
          id: 'u10_g1',
          title: 'Cấu trúc S + will be + V-ing',
          explanation: 'Dùng để diễn tả một hành động ĐANG XẢY RA tại một thời điểm xác định cụ thể trong tương lai.',
          formula: 'S + will be + V-ing + (at 9 PM tomorrow / this time next year / by 2050)',
          examples: [
            { en: 'At 8 PM tomorrow, I will be having a 3D hologram meeting with my classmate.', vi: 'Vào lúc 8 giờ tối mai, tôi sẽ đang họp 3D hologram với bạn cùng lớp.' },
            { en: 'By 2050, millions of people will be using AI devices to communicate.', vi: 'Đến năm 2050, hàng triệu người sẽ đang sử dụng thiết bị AI để giao tiếp.' }
          ]
        }
      ],
      practiceQuestions: [
        {
          id: 'u10_gp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chia động từ: At this time next week, we ______ (attend) the international technology expo.',
          options: ['will be attending', 'attended', 'will attend', 'attend'],
          correctAnswer: 'will be attending',
          explanation: 'Thời điểm cụ thể trong tương lai (At this time next week) -> will be attending.'
        },
        {
          id: 'u10_gp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'By 2040, humans ______ (use) holographic phones instead of regular smartphones.',
          options: ['will be using', 'used', 'are using', 'have used'],
          correctAnswer: 'will be using',
          explanation: 'Hành động đang diễn tiến trong tương lai -> will be using.'
        },
        {
          id: 'u10_gp3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu tương lai tiếp diễn:',
          correctAnswer: 'I will be chatting with an AI robot at nine tonight',
          wordsToOrder: ['AI', 'an', 'at', 'be', 'chatting', 'I', 'nine', 'robot', 'tonight', 'will', 'with'],
          explanation: 'Cấu trúc: I will be chatting with an AI robot at nine tonight.'
        }
      ]
    },

    readingSection: {
      title: 'Future Communication in the Year 2050',
      passageEn: `Communication technology is advancing at an unprecedented speed. By the year 2050, standard flat-screen smartphones may become obsolete relics of the past. Instead, people will be wearing ultra-light smart glasses and contact lenses that display interactive 3D holograms directly before their eyes. When making a call, a lifelike 3D image of your friend will appear right beside you, making distance feel non-existent. Furthermore, scientists are developing brain-computer interfaces that allow telepathy, enabling humans to exchange ideas and emotions instantly with pure thought.`,
      passageVi: `Công nghệ giao tiếp đang tiến bộ với tốc độ chưa từng có. Đến năm 2050, những chiếc điện thoại thông minh màn hình phẳng thông thường có thể trở thành những di tích lỗi thời của quá khứ. Thay vào đó, con người sẽ đeo những chiếc kính thông minh siêu nhẹ và kính áp tròng hiển thị hình ảnh 3D hologram tương tác trực tiếp trước mắt. Khi thực hiện cuộc gọi, hình ảnh 3D sống động của bạn bè sẽ xuất hiện ngay bên cạnh bạn, khiến khoảng cách địa lý dường như biến mất. Hơn nữa, các nhà khoa học đang phát triển giao diện não - máy tính cho phép thần giao cách cảm, giúp con người trao đổi ý tưởng và cảm xúc tức thì bằng suy nghĩ thuần túy.`,
      wordCount: 95,
      questions: [
        {
          id: 'u10_rq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What device will people wear to see 3D holograms in 2050?',
          options: ['Ultra-light smart glasses and contact lenses', 'Heavy helmets', 'Raincoats', 'Wooden goggles'],
          correctAnswer: 'Ultra-light smart glasses and contact lenses',
          explanation: 'Dẫn chứng: "...wearing ultra-light smart glasses and contact lenses that display interactive 3D holograms..."'
        },
        {
          id: 'u10_rq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'How will 3D video calls make people feel about distance?',
          options: ['Making distance feel non-existent', 'Making distance further', 'Making people lonely', 'Causing traffic jams'],
          correctAnswer: 'Making distance feel non-existent',
          explanation: 'Dẫn chứng: "...making distance feel non-existent."'
        },
        {
          id: 'u10_rq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What will brain-computer interfaces enable humans to do?',
          options: ['Exchange ideas and emotions instantly with pure thought', 'Fold origami faster', 'Cook food', 'Drive boats'],
          correctAnswer: 'Exchange ideas and emotions instantly with pure thought',
          explanation: 'Dẫn chứng: "...allow telepathy, enabling humans to exchange ideas and emotions instantly with pure thought."'
        }
      ]
    },

    listeningSection: {
      title: 'Hội thoại: Futuristic Communication & 3D Holograms',
      description: 'Lắng nghe cuộc trao đổi giữa David và Trang về công nghệ hình chiếu 3D ba chiều và tai nghe dịch thuật thời gian thực và trả lời câu hỏi trắc nghiệm A/B/C/D.',
      dialogue: [
        { speaker: 'David', text: 'Trang, imagine holding a meeting with friends across the globe where everyone appears as a 3D hologram in your living room!', textVi: 'Trang ơi, hãy tưởng tượng một buổi họp mặt bạn bè khắp địa cầu nơi mọi người xuất hiện như hình chiếu không gian 3D ngay trong phòng khách của bạn!', avatarEmoji: '👦' },
        { speaker: 'Trang', text: 'That sounds like science fiction, David! But with high-speed quantum internet, it will soon become real.', textVi: 'Nghe như phim viễn tưởng vậy David! Nhưng với mạng internet lượng tử tốc độ cao, điều đó sẽ sớm thành hiện thực.', avatarEmoji: '👧' },
        { speaker: 'David', text: 'Also, smart earbuds will instantly translate foreign languages in real time with the speaker\'s original tone of voice.', textVi: 'Ngoài ra, tai nghe thông minh sẽ dịch tức thì các ngôn ngữ theo thời gian thực với đúng ngữ điệu gốc của người nói.', avatarEmoji: '👦' },
        { speaker: 'Trang', text: 'Language barriers will completely disappear! People worldwide will connect more closely than ever.', textVi: 'Rào cản ngôn ngữ sẽ hoàn toàn biến mất! Mọi người trên toàn thế giới sẽ kết nối gần gũi hơn bao giờ hết.', avatarEmoji: '👧' },
        { speaker: 'David', text: 'Technology is making our world a truly united global village.', textVi: 'Công nghệ đang biến thế giới chúng ta thành một ngôi làng toàn cầu thực sự đoàn kết.', avatarEmoji: '👦' }
      ],
      questions: [
        {
          id: 'u10_lq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'How will friends appear in your living room during future meetings?',
          options: ['As 3D holograms', 'As robot toys', 'As painted pictures', 'As paper letters'],
          correctAnswer: 'As 3D holograms',
          explanation: 'Dẫn chứng trong bài nghe: David nói "...where everyone appears as a 3D hologram in your living room!"'
        },
        {
          id: 'u10_lq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What will smart earbuds be able to do in real time?',
          options: [
            'Instantly translate foreign languages with original voice tones',
            'Play only loud rock music',
            'Take photographs of buildings',
            'Cook dinner for users'
          ],
          correctAnswer: 'Instantly translate foreign languages with original voice tones',
          explanation: 'Dẫn chứng trong bài nghe: David nói "...smart earbuds will instantly translate foreign languages in real time..."'
        },
        {
          id: 'u10_lq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What major barrier will completely disappear according to Trang?',
          options: ['Language barriers', 'Mountain barriers', 'Ocean barriers', 'Traffic lights'],
          correctAnswer: 'Language barriers',
          explanation: 'Dẫn chứng trong bài nghe: Trang nói "Language barriers will completely disappear!"'
        }
      ]
    },

    sentenceSection: {
      title: 'Luyện tập Thì Tương lai tiếp diễn & Công nghệ',
      instruction: 'Chọn đáp án chính xác chia động từ ở thì tương lai tiếp diễn.',
      questions: [
        {
          id: 'u10_sq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'At 10 AM tomorrow, our class ______ (test) a new VR learning program.',
          options: ['will be testing', 'tested', 'tests', 'is testing'],
          correctAnswer: 'will be testing',
          explanation: 'Thời điểm cụ thể trong tương lai (At 10 AM tomorrow) -> will be testing.'
        },
        {
          id: 'u10_sq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'In twenty years, people ______ (communicate) through digital brain chips.',
          options: ['will be communicating', 'communicated', 'communicates', 'are communicate'],
          correctAnswer: 'will be communicating',
          explanation: 'Hành động trong tương lai xa -> will be communicating.'
        },
        {
          id: 'u10_sq3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu:',
          correctAnswer: 'Hologram technology will change how we interact with friends',
          wordsToOrder: ['change', 'friends', 'Hologram', 'how', 'interact', 'technology', 'we', 'will', 'with'],
          explanation: 'Cấu trúc: Hologram technology will change how we interact with friends.'
        }
      ]
    },

    writingSection: {
      title: 'Viết đoạn văn Dự đoán Giao tiếp trong Tương lai',
      prompt: 'Write a paragraph (50 - 80 words) predicting how teenagers will communicate in 20 years.',
      promptVi: 'Viết đoạn văn (50 - 80 từ) dự đoán cách các bạn thanh thiếu niên sẽ giao tiếp với nhau trong 20 năm tới.',
      targetWords: 68,
      suggestedKeywords: ['communication', '3D hologram', 'telepathy', 'VR glasses', 'AI translator', 'future device'],
      suggestedStructures: [
        'In twenty years, I believe communication will be completely transformed by...',
        'Instead of using phones, students will be wearing...',
        'We will be having 3D hologram conversations where...',
        'Technology will make connecting with friends faster and...'
      ],
      guide: 'Dự đoán các thiết bị tương lai (kính thông minh, hologram 3D, thần giao cách cảm) và trải nghiệm kết nối bạn bè.',
      sampleEssay: 'In twenty years, I believe teenagers will communicate in exciting new ways. Instead of using smartphones, students will wear compact smart glasses that project realistic 3D holograms. When we want to chat with friends across the globe, their lifelike images will appear right in our room. Furthermore, real-time AI smart translators will eliminate all language barriers. Future technology will bring people closer together than ever before.'
    },

    gameSection: {
      gameType: 'ROCKET_RACE',
      title: 'Đua Tên Lửa Không Gian: Công Nghệ 2050 📡',
      description: 'Khám phá tương lai bằng cách trả lời chuẩn xác các câu hỏi công nghệ và thì tương lai tiếp diễn!',
      gameQuestions: [
        {
          id: 'u10_gq1',
          type: 'MULTIPLE_CHOICE',
          prompt: '📡 Công thức Thì Tương lai tiếp diễn là:',
          options: ['S + will be + V-ing', 'S + was/were + V-ing', 'S + has/have + V3', 'S + do/does + V'],
          correctAnswer: 'S + will be + V-ing',
          explanation: 'Future Continuous = S + will be + V-ing.'
        },
        {
          id: 'u10_gq2',
          type: 'MULTIPLE_CHOICE',
          prompt: '📡 "Hologram" là gì?',
          options: ['Hình ảnh không gian 3 chiều', 'Mạng xã hội', 'Điện thoại dây', 'Bức thư tay'],
          correctAnswer: 'Hình ảnh không gian 3 chiều',
          explanation: 'Hologram = Ảnh không gian 3D.'
        }
      ]
    }
  },

  // ================= UNIT 11 =================
  {
    id: 11,
    number: 11,
    title: 'Science and technology',
    titleVi: 'Khoa học và công nghệ',
    topic: 'AI Robots, Inventions & Scientific Breakthroughs',
    description: 'Khám phá thế giới phát minh vĩ đại và thành thạo Câu gián tiếp dạng trần thuật (Reported Speech - Statements).',
    icon: '🔬',
    color: '#14B8A6',

    vocabularySection: {
      title: 'Từ vựng chủ đề Khoa học & Công nghệ',
      words: [
        {
          id: 'u11_v1',
          word: 'artificial intelligence',
          phonetic: '/ˌɑː.tɪˈfɪʃ.əl ɪnˈtel.ɪ.dʒəns/',
          partOfSpeech: 'noun',
          meaning: 'trí tuệ nhân tạo (AI)',
          exampleEn: 'Artificial intelligence helps doctors diagnose diseases accurately.',
          exampleVi: 'Trí tuệ nhân tạo giúp các bác sĩ chẩn đoán bệnh chính xác.'
        },
        {
          id: 'u11_v2',
          word: 'humanoid robot',
          phonetic: '/ˈhjuː.mə.nɔɪd ˈrəʊ.bɒt/',
          partOfSpeech: 'noun',
          meaning: 'robot hình người',
          exampleEn: 'Humanoid robots can perform complex household chores.',
          exampleVi: 'Robot hình người có thể thực hiện những công việc nhà phức tạp.'
        },
        {
          id: 'u11_v3',
          word: 'invention',
          phonetic: '/ɪnˈven.ʃən/',
          partOfSpeech: 'noun',
          meaning: 'phát minh, sáng chế',
          exampleEn: 'The light bulb was a revolutionary invention by Thomas Edison.',
          exampleVi: 'Bóng đèn là một phát minh mang tính cách mạng của Thomas Edison.'
        },
        {
          id: 'u11_v4',
          word: 'laboratory',
          phonetic: '/ləˈbɒr.ə.tər.i/',
          partOfSpeech: 'noun',
          meaning: 'phòng thí nghiệm khoa học',
          exampleEn: 'Scientists conduct experiments in modern laboratories.',
          exampleVi: 'Các nhà khoa học tiến hành thí nghiệm trong các phòng thí nghiệm hiện đại.'
        },
        {
          id: 'u11_v5',
          word: 'solar energy',
          phonetic: '/ˈsəʊ.lər ˈen.ə.dʒi/',
          partOfSpeech: 'noun',
          meaning: 'năng lượng mặt trời (tái tạo)',
          exampleEn: 'Using solar energy is an eco-friendly way to generate electricity.',
          exampleVi: 'Sử dụng năng lượng mặt trời là cách thân thiện với môi trường để tạo ra điện.'
        },
        {
          id: 'u11_v6',
          word: 'biotechnology',
          phonetic: '/ˌbaɪ.əʊ.tekˈnɒl.ə.dʒi/',
          partOfSpeech: 'noun',
          meaning: 'công nghệ sinh học',
          exampleEn: 'Biotechnology is used to develop pest-resistant crops and new vaccines.',
          exampleVi: 'Công nghệ sinh học được sử dụng để phát triển cây trồng kháng sâu bệnh và vắc-xin mới.'
        },
        {
          id: 'u11_v7',
          word: 'nanotechnology',
          phonetic: '/ˌnæn.əʊ.tekˈnɒl.ə.dʒi/',
          partOfSpeech: 'noun',
          meaning: 'công nghệ nano (siêu vi phân tử)',
          exampleEn: 'Nanotechnology creates materials that can deliver medicine inside human cells.',
          exampleVi: 'Công nghệ nano tạo ra các vật liệu có thể đưa thuốc vào bên trong tế bào con người.'
        },
        {
          id: 'u11_v8',
          word: 'breakthrough',
          phonetic: '/ˈbreɪk.θruː/',
          partOfSpeech: 'noun',
          meaning: 'bước đột phá khoa học',
          exampleEn: 'The discovery of penicillin was a major breakthrough in modern medicine.',
          exampleVi: 'Việc phát hiện ra penicillin là một bước đột phá lớn trong y học hiện đại.'
        },
        {
          id: 'u11_v9',
          word: '3D printing',
          phonetic: '/ˌθriːˈdiː ˈprɪn.tɪŋ/',
          partOfSpeech: 'noun',
          meaning: 'công nghệ in không gian ba chiều',
          exampleEn: 'Doctors use 3D printing to manufacture artificial bone prosthetics.',
          exampleVi: 'Các bác sĩ sử dụng công nghệ in 3D để sản xuất các bộ phận xương nhân tạo.'
        },
        {
          id: 'u11_v10',
          word: 'driverless car',
          phonetic: '/ˌdraɪ.və.ləs ˈkɑːr/',
          partOfSpeech: 'noun',
          meaning: 'xe tự lái / xe tự hành',
          exampleEn: 'Driverless cars utilize smart sensors to navigate city streets safely.',
          exampleVi: 'Xe tự lái sử dụng cảm biến thông minh để lưu thông trên đường phố an toàn.'
        }
      ],
      practiceQuestions: [
        {
          id: 'u11_vp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ viết tắt "AI" là viết tắt của cụm từ nào?',
          options: ['Artificial Intelligence', 'Automated Internet', 'Aerial Industry', 'Advanced Instrument'],
          correctAnswer: 'Artificial Intelligence',
          explanation: 'AI = Artificial Intelligence (Trí tuệ nhân tạo).'
        },
        {
          id: 'u11_vp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Nơi các nhà khoa học tiến hành thí nghiệm và nghiên cứu gọi là:',
          options: ['Laboratory', 'Paddy field', 'Convenience store', 'Communal house'],
          correctAnswer: 'Laboratory',
          explanation: 'Laboratory = Phòng thí nghiệm.'
        },
        {
          id: 'u11_vp3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chọn từ: "Thomas Edison was famous for his great ______ of the electric light bulb."',
          options: ['invention', 'craft kit', 'table manners', 'evacuation'],
          correctAnswer: 'invention',
          explanation: 'Invention = Phát minh, sáng chế.'
        },
        {
          id: 'u11_vp4',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Robot có hình dáng và biểu cảm giống như con người là:',
          options: ['Humanoid robot', 'Solar panel', 'Carrier pigeon', 'Paddy field'],
          correctAnswer: 'Humanoid robot',
          explanation: 'Humanoid robot = Robot hình người.'
        },
        {
          id: 'u11_vp5',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Nguồn năng lượng sạch thu được từ ánh sáng mặt trời là:',
          options: ['Solar energy', 'Fossil fuel', 'Coal energy', 'Plastic waste'],
          correctAnswer: 'Solar energy',
          explanation: 'Solar energy = Năng lượng mặt trời.'
        },
        {
          id: 'u11_vp6',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Ngành công nghệ ứng dụng tế bào sống để tạo ra thuốc và giống cây mới là:',
          options: ['Biotechnology', 'Archaeology', 'Astrology', 'Nomadic life'],
          correctAnswer: 'Biotechnology',
          explanation: 'Biotechnology = Công nghệ sinh học.'
        },
        {
          id: 'u11_vp7',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Công nghệ chế tạo vật liệu ở kích thước siêu vi phân tử là:',
          options: ['Nanotechnology', 'Snail mail', 'Origami kit', 'Tsunami'],
          correctAnswer: 'Nanotechnology',
          explanation: 'Nanotechnology = Công nghệ nano.'
        },
        {
          id: 'u11_vp8',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ "breakthrough" trong nghiên cứu khoa học có nghĩa là:',
          options: ['Bước đột phá quan trọng', 'Sự cố mất điện', 'Thảm họa thiên nhiên', 'Món đồ thủ công'],
          correctAnswer: 'Bước đột phá quan trọng',
          explanation: 'Breakthrough = Bước đột phá khoa học.'
        },
        {
          id: 'u11_vp9',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Công nghệ tạo vật thể 3 chiều bằng cách đắp từng lớp vật liệu là:',
          options: ['3D printing', 'Snail mail', 'Telepathy', 'Carrier pigeon'],
          correctAnswer: '3D printing',
          explanation: '3D printing = Công nghệ in 3D.'
        },
        {
          id: 'u11_vp10',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Phương tiện ô tô thông minh tự động lưu thông không cần tài xế là:',
          options: ['Driverless car', 'Wooden cart', 'Handmade boat', 'Bicycle'],
          correctAnswer: 'Driverless car',
          explanation: 'Driverless car = Xe tự lái.'
        }
      ]
    },

    grammarSection: {
      title: 'Câu gián tiếp dạng Trần thuật (Reported Speech - Statements)',
      rules: [
        {
          id: 'u11_g1',
          title: 'Quy tắc lùi thì, đổi đại từ và trạng từ trong Câu gián tiếp',
          explanation: 'Cấu trúc: S + said (that) / told + O + (that) + S + V (lùi thì).\n- Hiện tại đơn -> Quá khứ đơn (am/is/are -> was/were, play -> played)\n- Hiện tại tiếp diễn -> Quá khứ tiếp diễn (is playing -> was playing)\n- will -> would, can -> could\n- today -> that day, tomorrow -> the following day / the next day.',
          formula: 'S + said that + S + V(lùi thì)...',
          examples: [
            { en: 'Nam said: "I want to become a robotic engineer."', vi: '-> Nam said that he wanted to become a robotic engineer.' },
            { en: 'The teacher said: "Technology is changing our world."', vi: '-> The teacher said that technology was changing our world.' }
          ]
        }
      ],
      practiceQuestions: [
        {
          id: 'u11_gp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chuyển sang câu gián tiếp: Peter said: "I am researching AI."',
          options: [
            'Peter said that he was researching AI.',
            'Peter said that he is researching AI.',
            'Peter said that I was researching AI.',
            'Peter said that he will research AI.'
          ],
          correctAnswer: 'Peter said that he was researching AI.',
          explanation: 'Lùi thì "am researching" -> "was researching", đổi "I" -> "he".'
        },
        {
          id: 'u11_gp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Mai told me: "My sister will invent a smart assistant robot." -> Mai told me that her sister ______ a smart assistant robot.',
          options: ['would invent', 'will invent', 'invented', 'invents'],
          correctAnswer: 'would invent',
          explanation: 'Trong câu gián tiếp, "will" lùi thì thành "would".'
        },
        {
          id: 'u11_gp3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu tường thuật đúng:',
          correctAnswer: 'She said that solar energy was very useful',
          wordsToOrder: ['energy', 'said', 'She', 'solar', 'that', 'useful', 'very', 'was'],
          explanation: 'Cấu trúc: She said that solar energy was very useful.'
        }
      ]
    },

    readingSection: {
      title: 'AI Assistants and Robots in Modern Education',
      passageEn: `Science and technology have revolutionized the field of education worldwide. In modern classrooms, artificial intelligence assistants and humanoid robots are being introduced to support both teachers and students. AI systems can personalize learning paths according to each student's pace, identify weaknesses, and provide instant interactive feedback. Moreover, smart robotics labs enable students to practice coding, build automated devices, and develop critical problem-solving skills. As technology continues to evolve, education will become more accessible, engaging, and creative for everyone.`,
      passageVi: `Khoa học và công nghệ đã tạo nên cuộc cách mạng trong lĩnh vực giáo dục trên toàn thế giới. Trong các lớp học hiện đại, các trợ lý trí tuệ nhân tạo và robot hình người đang được đưa vào để hỗ trợ cả giáo viên và học sinh. Các hệ thống AI có thể cá nhân hóa lộ trình học tập theo tốc độ của từng học sinh, nhận biết các điểm yếu và cung cấp phản hồi tương tác tức thì. Hơn nữa, các phòng thực hành robot thông minh cho phép học sinh luyện tập lập trình, chế tạo các thiết bị tự động và phát triển kỹ năng giải quyết vấn đề quan trọng. Khi công nghệ tiếp tục phát triển, giáo dục sẽ trở nên dễ tiếp cận, hấp dẫn và sáng tạo hơn cho tất cả mọi người.`,
      wordCount: 90,
      questions: [
        {
          id: 'u11_rq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'How do AI systems help students according to the text?',
          options: ['Personalize learning paths and give instant feedback', 'Take tests for students', 'Replace human food', 'Sleep in class'],
          correctAnswer: 'Personalize learning paths and give instant feedback',
          explanation: 'Dẫn chứng: "...personalize learning paths according to each student\'s pace, identify weaknesses, and provide instant interactive feedback."'
        },
        {
          id: 'u11_rq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What skills do smart robotics labs help students develop?',
          options: ['Coding, building devices, and problem-solving skills', 'Knitting sweaters', 'Farming paddy fields', 'Swimming in rivers'],
          correctAnswer: 'Coding, building devices, and problem-solving skills',
          explanation: 'Dẫn chứng: "...practice coding, build automated devices, and develop critical problem-solving skills."'
        },
        {
          id: 'u11_rq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What will happen to education as technology continues to evolve?',
          options: ['Become more accessible, engaging, and creative', 'Become boring and impossible', 'Disappear completely', 'Only exist for robots'],
          correctAnswer: 'Become more accessible, engaging, and creative',
          explanation: 'Dẫn chứng: "...education will become more accessible, engaging, and creative for everyone."'
        }
      ]
    },

    listeningSection: {
      title: 'Hội thoại: AI Tutors and Modern Science Labs',
      description: 'Lắng nghe cuộc trao đổi giữa Giáo sư Alan và học sinh Hoa về ứng dụng của trí tuệ nhân tạo và thiết bị tự hành trong phòng thí nghiệm khoa học và làm bài tập trắc nghiệm A/B/C/D.',
      dialogue: [
        { speaker: 'Professor Alan', text: 'Hoa, what experiment are you working on in our smart robotics laboratory?', textVi: 'Hoa ơi, em đang làm thí nghiệm gì trong phòng thí nghiệm robot thông minh của chúng ta thế?', avatarEmoji: '👨‍🏫' },
        { speaker: 'Hoa', text: 'Professor Alan, I am testing an AI-guided sensor that detects water purity levels in just three seconds!', textVi: 'Thưa Giáo sư Alan, em đang thử nghiệm một cảm biến điều khiển bởi AI giúp đo độ tinh khiết của nước chỉ trong 3 giây!', avatarEmoji: '👧' },
        { speaker: 'Professor Alan', text: 'Remarkable work! Autonomous sensors and AI models will soon help scientists monitor global water ecosystems accurately.', textVi: 'Công trình rất đáng khen! Các cảm biến tự hành và mô hình AI sẽ sớm giúp các nhà khoa học giám sát hệ sinh thái nguồn nước toàn cầu một cách chuẩn xác.', avatarEmoji: '👨‍🏫' },
        { speaker: 'Hoa', text: 'Also, our AI tutor answered all my complex chemistry questions instantly last night.', textVi: 'Ngoài ra, gia sư AI cũng đã giải đáp mọi câu hỏi hóa học phức tạp của em ngay tức thì tối qua.', avatarEmoji: '👧' },
        { speaker: 'Professor Alan', text: 'Science and technology are here to empower your curiosity and creativity. Keep exploring!', textVi: 'Khoa học và công nghệ sinh ra để tiếp sức cho sự tò mò và sáng tạo của các em. Hãy tiếp tục khám phá nhé!', avatarEmoji: '👨‍🏫' }
      ],
      questions: [
        {
          id: 'u11_lq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What is Hoa testing in the smart robotics laboratory?',
          options: [
            'An AI-guided sensor that detects water purity in three seconds',
            'A toy racing car',
            'A video game console',
            'A new musical instrument'
          ],
          correctAnswer: 'An AI-guided sensor that detects water purity in three seconds',
          explanation: 'Dẫn chứng trong bài nghe: Hoa nói "...testing an AI-guided sensor that detects water purity levels in just three seconds!"'
        },
        {
          id: 'u11_lq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'How will autonomous sensors help scientists according to Professor Alan?',
          options: [
            'Monitor global water ecosystems accurately',
            'Make tasty ice cream',
            'Draw cartoons',
            'Clean carpets'
          ],
          correctAnswer: 'Monitor global water ecosystems accurately',
          explanation: 'Dẫn chứng trong bài nghe: Giáo sư nói "...help scientists monitor global water ecosystems accurately."'
        },
        {
          id: 'u11_lq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What did the AI tutor do for Hoa last night?',
          options: [
            'Answered all her complex chemistry questions instantly',
            'Ate her dinner',
            'Turned off the lights',
            'Lost her textbook'
          ],
          correctAnswer: 'Answered all her complex chemistry questions instantly',
          explanation: 'Dẫn chứng trong bài nghe: Hoa nói "...answered all my complex chemistry questions instantly last night."'
        }
      ]
    },

    sentenceSection: {
      title: 'Luyện tập Câu gián tiếp & Khoa học công nghệ',
      instruction: 'Chọn câu gián tiếp chính xác nhất.',
      questions: [
        {
          id: 'u11_sq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'The scientist said: "We have discovered a new clean energy source." -> The scientist said that they ______ a new clean energy source.',
          options: ['had discovered', 'have discovered', 'discover', 'will discover'],
          correctAnswer: 'had discovered',
          explanation: 'Hiện tại hoàn thành (have discovered) lùi về Quá khứ hoàn thành (had discovered).'
        },
        {
          id: 'u11_sq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Tom said: "I can program this smart robot." -> Tom said that he ______ program that smart robot.',
          options: ['could', 'can', 'will', 'may'],
          correctAnswer: 'could',
          explanation: 'Can lùi thì thành could, this đổi thành that.'
        },
        {
          id: 'u11_sq3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu tường thuật:',
          correctAnswer: 'He told me that he loved studying science',
          wordsToOrder: ['He', 'loved', 'me', 'science', 'studying', 'that', 'told'],
          explanation: 'Cấu trúc: He told me that he loved studying science.'
        }
      ]
    },

    writingSection: {
      title: 'Viết đoạn văn về một Phát minh Khoa học Hữu ích',
      prompt: 'Write a paragraph (50 - 80 words) about a scientific invention that you think is most useful in daily life.',
      promptVi: 'Viết đoạn văn (50 - 80 từ) giới thiệu về một phát minh khoa học công nghệ mà em cho là hữu ích nhất trong đời sống.',
      targetWords: 68,
      suggestedKeywords: ['invention', 'artificial intelligence', 'solar panels', 'smart devices', 'convenient', 'human life'],
      suggestedStructures: [
        'In my opinion, the most useful invention in modern life is...',
        'It allows us to...',
        'Moreover, it helps people save time and...',
        'Thanks to this breakthrough, our lives become...'
      ],
      guide: 'Nêu tên phát minh (smartphone, năng lượng mặt trời, AI), công dụng và ý nghĩa đối với cuộc sống con người.',
      sampleEssay: 'In my opinion, solar energy panels are one of the most beneficial inventions in modern science. Solar panels convert natural sunlight directly into clean electricity without polluting the environment. They help households save money on energy bills while reducing greenhouse gas emissions. Thanks to this renewable energy technology, we can protect our planet from climate change and create a sustainable green future.'
    },

    gameSection: {
      gameType: 'SPEED_QUIZ',
      title: 'Thử Thách Nhà Khoa Học Nhí: AI & Phát Minh 🔬',
      description: 'Kiểm tra độ nhạy bén với các câu hỏi về câu gián tiếp và phát minh công nghệ để giành 100 điểm thưởng!',
      gameQuestions: [
        {
          id: 'u11_gq1',
          type: 'MULTIPLE_CHOICE',
          prompt: '🔬 Trong câu gián tiếp, "will" đổi thành gì?',
          options: ['would', 'shall', 'can', 'must'],
          correctAnswer: 'would',
          explanation: 'Will -> Would trong câu gián tiếp.'
        },
        {
          id: 'u11_gq2',
          type: 'MULTIPLE_CHOICE',
          prompt: '🔬 "Laboratory" có nghĩa là gì?',
          options: ['Phòng thí nghiệm', 'Trạm vũ trụ', 'Cánh đồng lúa', 'Chợ phiên'],
          correctAnswer: 'Phòng thí nghiệm',
          explanation: 'Laboratory = Phòng thí nghiệm khoa học.'
        }
      ]
    }
  },

  // ================= UNIT 12 =================
  {
    id: 12,
    number: 12,
    title: 'Life on other planets',
    titleVi: 'Sự sống trên các hành tinh khác',
    topic: 'Space Exploration, Aliens & Solar System',
    description: 'Chinh phục không gian vũ trụ bí ẩn và làm chủ Câu hỏi gián tiếp (Reported Questions - Yes/No & Wh-questions).',
    icon: '🚀',
    color: '#A855F7',

    vocabularySection: {
      title: 'Từ vựng chủ đề Vũ trụ & Sự sống Ngoài Trái Đất',
      words: [
        {
          id: 'u12_v1',
          word: 'alien',
          phonetic: '/ˈeɪ.li.ən/',
          partOfSpeech: 'noun',
          meaning: 'người ngoài hành tinh',
          exampleEn: 'Many sci-fi movies depict aliens with advanced technologies.',
          exampleVi: 'Nhiều bộ phim khoa học viễn tưởng miêu tả người ngoài hành tinh với công nghệ tối tân.'
        },
        {
          id: 'u12_v2',
          word: 'UFO',
          phonetic: '/ˌjuː.efˈəʊ/',
          partOfSpeech: 'noun',
          meaning: 'vật thể bay không xác định (đĩa bay)',
          exampleEn: 'Several witnesses claimed they spotted a mysterious glowing UFO in the night sky.',
          exampleVi: 'Vài nhân chứng khẳng định họ đã nhìn thấy một đĩa bay UFO bí ẩn phát sáng trên bầu trời đêm.'
        },
        {
          id: 'u12_v3',
          word: 'spacecraft',
          phonetic: '/ˈspeɪs.krɑːft/',
          partOfSpeech: 'noun',
          meaning: 'tàu vũ trụ, phi thuyền',
          exampleEn: 'The unmanned spacecraft successfully landed on Mars to collect rock samples.',
          exampleVi: 'Tàu vũ trụ không người lái đã hạ cánh thành công lên sao Hỏa để thu thập mẫu đá.'
        },
        {
          id: 'u12_v4',
          word: 'solar system',
          phonetic: '/ˈsəʊ.lər ˌsɪs.təm/',
          partOfSpeech: 'noun',
          meaning: 'hệ Mặt Trời',
          exampleEn: 'There are eight planets orbiting the Sun in our solar system.',
          exampleVi: 'Có tám hành tinh quay quanh Mặt Trời trong hệ Mặt Trời của chúng ta.'
        },
        {
          id: 'u12_v5',
          word: 'telescope',
          phonetic: '/ˈtel.ɪ.skəʊp/',
          partOfSpeech: 'noun',
          meaning: 'kính thiên văn',
          exampleEn: 'Astronomers use powerful space telescopes to discover distant galaxies.',
          exampleVi: 'Các nhà thiên văn học sử dụng kính thiên văn vũ trụ công suất lớn để khám phá các thiên hà xa xôi.'
        },
        {
          id: 'u12_v6',
          word: 'astronaut',
          phonetic: '/ˈæs.trə.nɔːt/',
          partOfSpeech: 'noun',
          meaning: 'phi hành gia',
          exampleEn: 'Astronauts undergo rigorous physical training before flying into space.',
          exampleVi: 'Các phi hành gia trải qua quá trình huấn luyện thể lực nghiêm ngặt trước khi bay vào không gian.'
        },
        {
          id: 'u12_v7',
          word: 'galaxy',
          phonetic: '/ˈɡæl.ək.si/',
          partOfSpeech: 'noun',
          meaning: 'thiên hà (tập hợp hàng tỷ vì sao)',
          exampleEn: 'The Milky Way is the vast galaxy that contains our solar system.',
          exampleVi: 'Dải Ngân Hà là thiên hà bao la chứa hệ Mặt Trời của chúng ta.'
        },
        {
          id: 'u12_v8',
          word: 'weightless',
          phonetic: '/ˈweɪt.ləs/',
          partOfSpeech: 'adjective',
          meaning: 'không trọng lượng, lơ lửng trong không gian',
          exampleEn: 'Astronauts float effortlessly because they are completely weightless in space.',
          exampleVi: 'Các phi hành gia lơ lửng nhẹ nhàng vì họ hoàn toàn không có trọng lượng trong không gian.'
        },
        {
          id: 'u12_v9',
          word: 'gravity',
          phonetic: '/ˈɡræv.ə.ti/',
          partOfSpeech: 'noun',
          meaning: 'trọng lực, lực hút của hành tinh',
          exampleEn: 'The Moon has much weaker surface gravity than Earth.',
          exampleVi: 'Mặt Trăng có lực hấp dẫn bề mặt yếu hơn nhiều so với Trái Đất.'
        },
        {
          id: 'u12_v10',
          word: 'habitable',
          phonetic: '/ˈhæb.ɪ.tə.bəl/',
          partOfSpeech: 'adjective',
          meaning: 'có thể sinh sống được',
          exampleEn: 'Scientists are searching for habitable exoplanets that have liquid water.',
          exampleVi: 'Các nhà khoa học đang tìm kiếm các hành tinh có thể sinh sống được với nguồn nước lỏng.'
        }
      ],
      practiceQuestions: [
        {
          id: 'u12_vp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ nào chỉ "người ngoài hành tinh"?',
          options: ['Alien', 'Astronaut', 'Shopaholic', 'Farmer'],
          correctAnswer: 'Alien',
          explanation: 'Alien = Người ngoài hành tinh.'
        },
        {
          id: 'u12_vp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Kính ngắm quang học chuyên dùng để quan sát các vì sao và hành tinh xa xôi gọi là:',
          options: ['Telescope', 'VR headset', 'Craft kit', 'Price tag'],
          correctAnswer: 'Telescope',
          explanation: 'Telescope = Kính thiên văn.'
        },
        {
          id: 'u12_vp3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'UFO là viết tắt của cụm từ nào?',
          options: [
            'Unidentified Flying Object',
            'Underground Flying Ocean',
            'Universal Fast Orbit',
            'United Future Organization'
          ],
          correctAnswer: 'Unidentified Flying Object',
          explanation: 'UFO = Unidentified Flying Object (Vật thể bay không xác định).'
        },
        {
          id: 'u12_vp4',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Người du hành vào không gian vũ trụ và làm việc trên trạm không gian gọi là:',
          options: ['Astronaut', 'Nomad', 'Cashier', 'Driver'],
          correctAnswer: 'Astronaut',
          explanation: 'Astronaut = Phi hành gia.'
        },
        {
          id: 'u12_vp5',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Hệ thống gồm Mặt Trời và 8 hành tinh quay quanh là:',
          options: ['Solar system', 'Ecosystem', 'Social network', 'Forest'],
          correctAnswer: 'Solar system',
          explanation: 'Solar system = Hệ Mặt Trời.'
        },
        {
          id: 'u12_vp6',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Tập hợp khổng lồ gồm hàng tỷ vì sao và hệ hành tinh gọi là:',
          options: ['Galaxy', 'Crater', 'Telescope', 'Spacesuit'],
          correctAnswer: 'Galaxy',
          explanation: 'Galaxy = Thiên hà (ví dụ Milky Way).'
        },
        {
          id: 'u12_vp7',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Trạng thái lơ lửng trôi bồng bềnh không có sức nặng trong không gian là:',
          options: ['Weightless', 'Heavy', 'Crowded', 'Harmful'],
          correctAnswer: 'Weightless',
          explanation: 'Weightless = Không trọng lượng.'
        },
        {
          id: 'u12_vp8',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Lực hút kéo mọi vật về phía tâm Trái Đất hoặc các hành tinh gọi là:',
          options: ['Gravity', 'Atmosphere', 'Telepathy', 'Netiquette'],
          correctAnswer: 'Gravity',
          explanation: 'Gravity = Trọng lực, lực hấp dẫn.'
        },
        {
          id: 'u12_vp9',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Tính từ "habitable" miêu tả một hành tinh có nghĩa là:',
          options: ['Có thể sinh sống được', 'Bị đóng băng', 'Bị phá hủy', 'Đầy khí độc'],
          correctAnswer: 'Có thể sinh sống được',
          explanation: 'Habitable = Có thể cư trú, sinh sống được.'
        },
        {
          id: 'u12_vp10',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Vết lõm hình tròn trên bề mặt Mặt Trăng do thiên thạch rơi xuống gọi là:',
          options: ['Crater', 'Hologram', 'Solar panel', 'Shelter'],
          correctAnswer: 'Crater',
          explanation: 'Crater = Hố thiên thạch va chạm.'
        }
      ]
    },

    grammarSection: {
      title: 'Câu hỏi gián tiếp (Reported Questions)',
      rules: [
        {
          id: 'u12_g1',
          title: 'Reported Questions: Yes/No questions & Wh-questions',
          explanation: '1. Câu hỏi Yes/No: S + asked + O + if / whether + S + V (lùi thì, đổi về dạng câu khẳng định - KHÔNG đảo trợ động từ).\n2. Câu hỏi Wh-: S + asked + O + Wh-word + S + V (lùi thì).',
          formula: 'S + asked (O) + if/whether + S + V(lùi thì) | S + asked (O) + Wh-word + S + V(lùi thì)',
          examples: [
            { en: 'Lan asked me: "Do aliens exist?"', vi: '-> Lan asked me if aliens existed.' },
            { en: 'The astronaut asked: "Where is the spacecraft landing?"', vi: '-> The astronaut asked where the spacecraft was landing.' }
          ]
        }
      ],
      practiceQuestions: [
        {
          id: 'u12_gp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chuyển sang câu hỏi gián tiếp: Nam asked: "Are there eight planets in our solar system?"',
          options: [
            'Nam asked if there were eight planets in our solar system.',
            'Nam asked if were there eight planets in our solar system.',
            'Nam asked that there are eight planets.',
            'Nam asked if there are eight planets.'
          ],
          correctAnswer: 'Nam asked if there were eight planets in our solar system.',
          explanation: 'Yes/No question dùng "if", lùi thì "are" -> "were" và giữ trật tự S + V.'
        },
        {
          id: 'u12_gp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'She asked me: "Why do scientists explore Mars?" -> She asked me why scientists ______ Mars.',
          options: ['explored', 'explore', 'did explore', 'exploring'],
          correctAnswer: 'explored',
          explanation: 'Câu hỏi Wh- bỏ trợ động từ "do", lùi thì "explore" -> "explored".'
        },
        {
          id: 'u12_gp3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu hỏi gián tiếp đúng:',
          correctAnswer: 'He asked if humans could live on Mars',
          wordsToOrder: ['asked', 'could', 'He', 'humans', 'if', 'live', 'Mars', 'on'],
          explanation: 'Cấu trúc: He asked if humans could live on Mars.'
        }
      ]
    },

    readingSection: {
      title: 'The Search for Life Beyond Earth',
      passageEn: `For centuries, human beings have gazed up at the night sky and wondered whether we are alone in the universe. Today, astronomers use modern space telescopes like the James Webb Telescope to observe distant exoplanets orbiting distant stars. Scientists search for signs of liquid water, oxygen, and organic molecules, which are essential building blocks of biological life. Robotic rovers on Mars are drilling into ancient lakebeds to look for fossilized microorganisms. Many scientists believe that discovering microbial or intelligent extraterrestrial life will be one of humanity's greatest milestones.`,
      passageVi: `Trong nhiều thế kỷ, con người đã ngước nhìn bầu trời đêm và tự hỏi liệu chúng ta có cô đơn trong vũ trụ bao la hay không. Ngày nay, các nhà thiên văn học sử dụng các kính thiên văn không gian hiện đại như Kính viễn vọng James Webb để quan sát các ngoại hành tinh quay quanh các ngôi sao xa xôi. Các nhà khoa học tìm kiếm dấu hiệu của nước lỏng, oxy và các phân tử hữu cơ, những yếu tố cấu tạo thiết yếu của sự sống sinh học. Các robot thám hiểm trên sao Hỏa đang khoan vào các đáy hồ cổ đại để tìm kiếm vi sinh vật hóa thạch. Nhiều nhà khoa học tin rằng việc phát hiện ra sự sống vi sinh hoặc sinh vật ngoài Trái Đất thông minh sẽ là một trong những cột mốc vĩ đại nhất của nhân loại.`,
      wordCount: 95,
      questions: [
        {
          id: 'u12_rq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What modern space telescope is mentioned in the text?',
          options: ['James Webb Space Telescope', 'Craft kit', 'Origami scope', 'Stilt house'],
          correctAnswer: 'James Webb Space Telescope',
          explanation: 'Dẫn chứng: "...modern space telescopes like the James Webb Telescope..."'
        },
        {
          id: 'u12_rq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What essential signs of life do scientists search for on distant planets?',
          options: ['Liquid water, oxygen, and organic molecules', 'Gold and diamonds', 'Plastic bags', 'Supermarkets'],
          correctAnswer: 'Liquid water, oxygen, and organic molecules',
          explanation: 'Dẫn chứng: "...signs of liquid water, oxygen, and organic molecules..."'
        },
        {
          id: 'u12_rq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What are robotic rovers on Mars doing?',
          options: ['Drilling into ancient lakebeds to find fossilized microorganisms', 'Building houses for sale', 'Planting rice', 'Playing sports'],
          correctAnswer: 'Drilling into ancient lakebeds to find fossilized microorganisms',
          explanation: 'Dẫn chứng: "Robotic rovers on Mars are drilling into ancient lakebeds to look for fossilized microorganisms."'
        }
      ]
    },

    listeningSection: {
      title: 'Hội thoại: Exploring Life on Mars and Space Stations',
      description: 'Lắng nghe cuộc đàm thoại giữa Phi hành gia Leo và Chỉ huy Sarah từ trạm vũ trụ không gian về dấu vết nước đóng băng trên Sao Hỏa và chọn đáp án trắc nghiệm A/B/C/D.',
      dialogue: [
        { speaker: 'Leo', text: 'Commander Sarah, the orbital spectrometer detected massive underground ice sheets beneath the Martian red soil!', textVi: 'Chỉ huy Sarah, máy quang phổ quỹ đạo vừa phát hiện những lớp băng ngầm khổng lồ bên dưới lớp đất đỏ Sao Hỏa!', avatarEmoji: '👨‍🚀' },
        { speaker: 'Sarah', text: 'Incredible news, Leo! Water ice means future astronaut missions can produce drinkable water and oxygen on-site.', textVi: 'Tin tức tuyệt vời, Leo! Băng nước đồng nghĩa với việc các sứ mệnh phi hành gia tương lai có thể tự tạo nước uống và khí oxy ngay tại chỗ.', avatarEmoji: '👩‍🚀' },
        { speaker: 'Leo', text: 'Our rover also collected soil samples containing organic carbon compounds inside the crater.', textVi: 'Xe tự hành của chúng ta cũng đã thu thập mẫu đất chứa các hợp chất cacbon hữu cơ bên trong miệng núi lửa.', avatarEmoji: '👨‍🚀' },
        { speaker: 'Sarah', text: 'These findings bring humanity one giant step closer to discovering ancient microbial life beyond Earth!', textVi: 'Những phát hiện này đưa nhân loại tiến thêm một bước tiến lớn gần hơn đến việc khám phá sự sống vi sinh cổ đại ngoài Trái Đất!', avatarEmoji: '👩‍🚀' },
        { speaker: 'Leo', text: 'Space exploration will unlock the greatest secrets of our universe.', textVi: 'Thám hiểm không gian sẽ mở khóa những bí mật vĩ đại nhất của vũ trụ chúng ta.', avatarEmoji: '👨‍🚀' }
      ],
      questions: [
        {
          id: 'u12_lq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What did the orbital spectrometer detect beneath the Martian red soil?',
          options: ['Massive underground ice sheets', 'A gold mine', 'An ancient wooden boat', 'A shopping mall'],
          correctAnswer: 'Massive underground ice sheets',
          explanation: 'Dẫn chứng trong bài nghe: Leo nói "...detected massive underground ice sheets beneath the Martian red soil!"'
        },
        {
          id: 'u12_lq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Why is finding water ice so important for future astronaut missions?',
          options: [
            'It can produce drinkable water and oxygen on-site',
            'To make ice sculptures for decoration',
            'To turn Mars into a skiing resort',
            'It has no practical use'
          ],
          correctAnswer: 'It can produce drinkable water and oxygen on-site',
          explanation: 'Dẫn chứng trong bài nghe: Sarah nói "...can produce drinkable water and oxygen on-site."'
        },
        {
          id: 'u12_lq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What did the rover collect inside the crater?',
          options: [
            'Soil samples containing organic carbon compounds',
            'Electronic plastic toys',
            'Printed paper books',
            'Seeds of flowers'
          ],
          correctAnswer: 'Soil samples containing organic carbon compounds',
          explanation: 'Dẫn chứng trong bài nghe: Leo nói "...collected soil samples containing organic carbon compounds inside the crater."'
        }
      ]
    },

    sentenceSection: {
      title: 'Luyện tập Câu hỏi gián tiếp & Vũ trụ',
      instruction: 'Chọn dạng đúng của câu hỏi gián tiếp.',
      questions: [
        {
          id: 'u12_sq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'The student asked the teacher: "How many moons does Jupiter have?" -> The student asked how many moons Jupiter ______.',
          options: ['had', 'has', 'have', 'having'],
          correctAnswer: 'had',
          explanation: 'Lùi thì từ "does have" thành "had".'
        },
        {
          id: 'u12_sq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'My brother asked me ______ I believed in aliens.',
          options: ['if', 'that', 'what', 'which'],
          correctAnswer: 'if',
          explanation: 'Câu hỏi Yes/No gián tiếp dùng "if" hoặc "whether".'
        },
        {
          id: 'u12_sq3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu hỏi gián tiếp:',
          correctAnswer: 'She asked where the spacecraft was flying to',
          wordsToOrder: ['asked', 'flying', 'She', 'spacecraft', 'the', 'to', 'was', 'where'],
          explanation: 'Cấu trúc: She asked where the spacecraft was flying to.'
        }
      ]
    },

    writingSection: {
      title: 'Viết đoạn văn Tưởng tượng Cuộc sống trên Hành tinh Khác',
      prompt: 'Write a paragraph (50 - 80 words) imagining what life on Mars or another habitable planet would look like.',
      promptVi: 'Viết đoạn văn (50 - 80 từ) tưởng tượng về cuộc sống của con người trên sao Hỏa hoặc một hành tinh khác trong tương lai.',
      targetWords: 68,
      suggestedKeywords: ['Mars', 'spacecraft', 'gravity', 'oxygen dome', 'space settlement', 'extraterrestrial'],
      suggestedStructures: [
        'In the future, I imagine humans might live on Mars in...',
        'People will reside inside giant glass domes with...',
        'Special rovers and spacecraft will transport residents across...',
        'Living on another planet will be a thrilling adventure because...'
      ],
      guide: 'Tưởng tượng về nhà ở (mái vòm oxy), phương tiện đi lại, trọng lực và trải nghiệm ngắm nhìn các vì sao.',
      sampleEssay: 'In the future, I imagine humans will establish thriving colonies on Mars. People will live inside giant glass bio-domes with artificial oxygen and lush green gardens. Due to lower gravity, walking on Mars will feel light and bouncy like floating. We will travel across the red rocky landscapes in solar-powered rovers. Looking at the dark sky filled with countless glowing galaxies will be an unforgettable experience.'
    },

    gameSection: {
      gameType: 'STAR_CATCHER',
      title: 'Thử Thách Vũ Trụ: Chinh Phục Hành Tinh Bí Ẩn 🚀',
      description: 'Thu thập tất cả các ngôi sao kiến thức vũ trụ và câu hỏi gián tiếp để hoàn thành chủ đề với 100 điểm tuyệt đối!',
      gameQuestions: [
        {
          id: 'u12_gq1',
          type: 'MULTIPLE_CHOICE',
          prompt: '🚀 Khi chuyển câu hỏi Yes/No sang câu gián tiếp, ta dùng từ nối nào?',
          options: ['if / whether', 'that', 'because', 'so'],
          correctAnswer: 'if / whether',
          explanation: 'Câu hỏi Yes/No trong câu gián tiếp luôn dùng "if" hoặc "whether".'
        },
        {
          id: 'u12_gq2',
          type: 'MULTIPLE_CHOICE',
          prompt: '🚀 Kính thiên văn dùng để ngắm các hành tinh trong tiếng Anh là:',
          options: ['Telescope', 'Microscope', 'Flashlight', 'Submarine'],
          correctAnswer: 'Telescope',
          explanation: 'Telescope = Kính thiên văn.'
        }
      ]
    }
  }
];
