import { UnitTopicComprehensive } from '../types';

export const UNITS_5_TO_8: UnitTopicComprehensive[] = [
  // ================= UNIT 5 =================
  {
    id: 5,
    number: 5,
    title: 'Our customs and traditions',
    titleVi: 'Phong tục và truyền thống của chúng ta',
    topic: 'Heritage, Manners & Celebrations',
    description: 'Khám phá các phong tục tập quán tốt đẹp và thành thạo Động từ khuyết thiếu chỉ bổn phận & lời khuyên (Modal verbs: should, must, have to).',
    icon: '🧧',
    color: '#EF4444',

    vocabularySection: {
      title: 'Từ vựng chủ đề Phong tục & Truyền thống',
      words: [
        {
          id: 'u5_v1',
          word: 'custom',
          phonetic: '/ˈkʌs.təm/',
          partOfSpeech: 'noun',
          meaning: 'phong tục, tập quán',
          exampleEn: 'It is a custom in Viet Nam to give lucky money during Tet.',
          exampleVi: 'Đó là một phong tục ở Việt Nam lì xì may mắn vào dịp Tết.'
        },
        {
          id: 'u5_v2',
          word: 'tradition',
          phonetic: '/trəˈdɪʃ.ən/',
          partOfSpeech: 'noun',
          meaning: 'truyền thống (được lưu truyền qua nhiều thế hệ)',
          exampleEn: 'We have a long tradition of honoring teachers and ancestors.',
          exampleVi: 'Chúng ta có truyền thống lâu đời tôn sư trọng đạo và nhớ ơn tổ tiên.'
        },
        {
          id: 'u5_v3',
          word: 'table manners',
          phonetic: '/ˈteɪ.bəl ˈmæn.əz/',
          partOfSpeech: 'noun phrase',
          meaning: 'quy tắc ứng xử trong bàn ăn',
          exampleEn: 'Children are taught good table manners from an early age.',
          exampleVi: 'Trẻ em được dạy các quy tắc ứng xử trên bàn ăn từ khi còn nhỏ.'
        },
        {
          id: 'u5_v4',
          word: 'worship ancestors',
          phonetic: '/ˈwɜː.ʃɪp ˈæn.ses.təz/',
          partOfSpeech: 'phrase',
          meaning: 'thờ cúng tổ tiên',
          exampleEn: 'Vietnamese families worship their ancestors on special holidays.',
          exampleVi: 'Các gia đình Việt Nam thờ cúng tổ tiên vào những ngày lễ đặc biệt.'
        },
        {
          id: 'u5_v5',
          word: 'family reunion',
          phonetic: '/ˈfæm.əl.i ˌriːˈjuː.njən/',
          partOfSpeech: 'noun',
          meaning: 'buổi đoàn tụ gia đình',
          exampleEn: 'Tet is the most important occasion for a warm family reunion.',
          exampleVi: 'Tết là dịp quan trọng nhất cho buổi sum họp gia đình ấm cúng.'
        }
      ],
      practiceQuestions: [
        {
          id: 'u5_vp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ nào có nghĩa là "quy tắc ứng xử trên bàn ăn"?',
          options: ['Table manners', 'Family reunion', 'Ancestors', 'Lucky money'],
          correctAnswer: 'Table manners',
          explanation: 'Table manners là phép lịch sự / quy tắc ứng xử trên bàn ăn.'
        },
        {
          id: 'u5_vp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chọn từ: "During Tet, members gather together for a warm ______."',
          options: ['family reunion', 'craft kit', 'paddy field', 'traffic jam'],
          correctAnswer: 'family reunion',
          explanation: 'Family reunion là buổi đoàn tụ gia đình ấm cúng.'
        },
        {
          id: 'u5_vp3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Thờ cúng tổ tiên trong tiếng Anh là:',
          options: ['Worship ancestors', 'Fold origami', 'Herd the cattle', 'Browse website'],
          correctAnswer: 'Worship ancestors',
          explanation: 'Worship ancestors = Thờ cúng tổ tiên.'
        }
      ]
    },

    grammarSection: {
      title: 'Động từ khuyết thiếu: Should, Must, Have to',
      rules: [
        {
          id: 'u5_g1',
          title: 'Modal Verbs: Should / Shouldn\'t, Must / Mustn\'t, Have to',
          explanation: '1. Should / Shouldn\'t: Lời khuyên nên / không nên làm gì.\n2. Must / Mustn\'t: Quy định bắt buộc / cấm đoán nghiêm ngặt.\n3. Have to / Don\'t have to: Bổn phận theo quy định khách quan / không cần thiết.',
          formula: 'S + should / must / have to + V-inf',
          examples: [
            { en: 'You should invite elders before eating.', vi: 'Bạn nên mời người lớn trước khi ăn.' },
            { en: 'You mustn\'t sweep the floor on the first day of Tet.', vi: 'Bạn không được quét nhà vào ngày mùng Một Tết.' }
          ]
        }
      ],
      practiceQuestions: [
        {
          id: 'u5_gp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'According to tradition, you ______ invite adults before you start eating.',
          options: ['should', 'mustn\'t', 'shouldn\'t', 'don\'t have to'],
          correctAnswer: 'should',
          explanation: 'Đây là lời khuyên về phép lịch sự (table manners) -> dùng "should".'
        },
        {
          id: 'u5_gp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'In pagodas, visitors ______ take off their shoes before entering the main hall.',
          options: ['have to', 'shouldn\'t', 'mustn\'t', 'cannot'],
          correctAnswer: 'have to',
          explanation: 'Quy định bắt buộc tại nơi tôn nghiêm -> dùng "have to".'
        },
        {
          id: 'u5_gp3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu khuyên nhủ:',
          correctAnswer: 'You should respect elderly people in your family',
          wordsToOrder: ['elderly', 'family', 'in', 'people', 'respect', 'should', 'You', 'your'],
          explanation: 'Cấu trúc: S + should + V-inf + O.'
        }
      ]
    },

    readingSection: {
      title: 'Tet Customs and Traditions in Viet Nam',
      passageEn: `Tet, or the Lunar New Year, is the most sacred and celebrated traditional holiday in Viet Nam. Weeks before Tet, families clean and decorate their houses with peach blossoms or yellow apricot flowers. People also gather to make traditional square sticky rice cakes called "banh chung". During Tet, it is a custom for children to wish their grandparents health and receive red envelopes containing lucky money. Moreover, there is a tradition of wearing new clothes and visiting pagodas to pray for peace and prosperity for the entire year.`,
      passageVi: `Tết Nguyên Đán là ngày lễ truyền thống thiêng liêng và được mong đợi nhất ở Việt Nam. Nhiều tuần trước Tết, các gia đình dọn dẹp và trang hoàng nhà cửa bằng cành hoa đào hay hoa mai vàng. Mọi người cũng cùng nhau gói bánh chưng truyền thống. Trong dịp Tết, có phong tục trẻ em chúc thọ ông bà và nhận những phong bao lì xì đỏ may mắn. Ngoài ra, còn có truyền thống mặc quần áo mới và đi chùa cầu bình an, thịnh vượng cho cả năm.`,
      wordCount: 85,
      questions: [
        {
          id: 'u5_rq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What traditional cake do Vietnamese families make for Tet?',
          options: ['Banh chung', 'Pizza', 'Origami cake', 'Pancake'],
          correctAnswer: 'Banh chung',
          explanation: 'Dẫn chứng: "...make traditional square sticky rice cakes called banh chung."'
        },
        {
          id: 'u5_rq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What do children receive when wishing grandparents good health?',
          options: ['Red envelopes containing lucky money', 'School homework', 'Tools', 'Tickets'],
          correctAnswer: 'Red envelopes containing lucky money',
          explanation: 'Dẫn chứng: "...receive red envelopes containing lucky money."'
        },
        {
          id: 'u5_rq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Why do people visit pagodas during Tet?',
          options: ['To pray for peace and prosperity', 'To buy computers', 'To play games', 'To sleep'],
          correctAnswer: 'To pray for peace and prosperity',
          explanation: 'Dẫn chứng: "...visiting pagodas to pray for peace and prosperity..."'
        }
      ]
    },

    listeningSection: {
      title: 'Hội thoại: Vietnamese Traditional Festivals',
      description: 'Lắng nghe cuộc trao đổi giữa Phong và Mai về các lễ hội truyền thống đặc sắc của Việt Nam và trả lời câu hỏi trắc nghiệm A/B/C/D.',
      dialogue: [
        { speaker: 'Phong', text: 'Mai, which festival in Viet Nam do you look forward to the most?', textVi: 'Mai ơi, lễ hội nào ở Việt Nam mà bạn mong đợi nhất?', avatarEmoji: '👦' },
        { speaker: 'Mai', text: 'I really love the Mid-Autumn Festival! Children carry glowing star lanterns and watch vibrant lion dances.', textVi: 'Mình cực kỳ thích Tết Trung Thu! Trẻ em rước đèn ông sao lấp lánh và xem múa lân sôi động.', avatarEmoji: '👧' },
        { speaker: 'Phong', text: 'My family always visits Phu Tho for the Hung King Temple Festival in spring to remember our ancestors.', textVi: 'Gia đình mình luôn về Phú Thọ dự Giỗ Tổ Hùng Vương vào mùa xuân để tưởng nhớ tổ tiên.', avatarEmoji: '👦' },
        { speaker: 'Mai', text: 'That is a meaningful tradition. Do they also organize boat racing competitions?', textVi: 'Đó là một truyền thống rất ý nghĩa. Họ có tổ chức cả các cuộc đua thuyền không?', avatarEmoji: '👧' },
        { speaker: 'Phong', text: 'Yes, thousands of people gather along the river to cheer for the rowing teams!', textVi: 'Có chứ, hàng nghìn người tụ họp dọc bờ sông để cổ vũ cho các đội chèo thuyền!', avatarEmoji: '👦' }
      ],
      questions: [
        {
          id: 'u5_lq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What do children carry during the Mid-Autumn Festival?',
          options: ['Glowing star lanterns', 'School bags', 'Fishing rods', 'Paintings'],
          correctAnswer: 'Glowing star lanterns',
          explanation: 'Dẫn chứng trong bài nghe: Mai nói "Children carry glowing star lanterns and watch vibrant lion dances."'
        },
        {
          id: 'u5_lq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Where does Phong\'s family go for the Hung King Temple Festival?',
          options: ['Phu Tho province', 'Da Nang city', 'Can Tho', 'Nha Trang'],
          correctAnswer: 'Phu Tho province',
          explanation: 'Dẫn chứng trong bài nghe: Phong nói "My family always visits Phu Tho for the Hung King Temple Festival..."'
        },
        {
          id: 'u5_lq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What competition is held with thousands of spectators cheering along the river?',
          options: ['Boat racing competition', 'Car racing', 'Chess tournament', 'Kite flying contest'],
          correctAnswer: 'Boat racing competition',
          explanation: 'Dẫn chứng trong bài nghe: Phong nói "...thousands of people gather along the river to cheer for the rowing teams!"'
        }
      ]
    },

    sentenceSection: {
      title: 'Luyện tập Động từ khuyết thiếu & Hoàn thành câu',
      instruction: 'Chọn từ khuyết thiếu chính xác theo ngữ cảnh phong tục.',
      questions: [
        {
          id: 'u5_sq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'You ______ use both hands when offering something to elderly people.',
          options: ['should', 'mustn\'t', 'shouldn\'t', 'don\'t need'],
          correctAnswer: 'should',
          explanation: 'Nên dùng cả hai tay khi đưa đồ cho người lớn tuổi (kính trọng).'
        },
        {
          id: 'u5_sq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Students ______ wear uniforms when they attend the school flag-raising ceremony.',
          options: ['must', 'shouldn\'t', 'may not', 'mustn\'t'],
          correctAnswer: 'must',
          explanation: 'Quy định bắt buộc của nhà trường -> dùng "must".'
        },
        {
          id: 'u5_sq3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu:',
          correctAnswer: 'We must preserve our beautiful customs and traditions',
          wordsToOrder: ['and', 'beautiful', 'customs', 'must', 'our', 'preserve', 'traditions', 'We'],
          explanation: 'Cấu trúc: We must preserve our beautiful customs and traditions.'
        }
      ]
    },

    writingSection: {
      title: 'Viết đoạn văn về Phong tục Tết hoặc Lễ hội gia đình',
      prompt: 'Write a paragraph (50 - 80 words) about a custom or tradition your family follows during Tet holiday.',
      promptVi: 'Viết đoạn văn (50 - 80 từ) về một phong tục hoặc truyền thống gia đình em thực hiện vào dịp Tết.',
      targetWords: 68,
      suggestedKeywords: ['tradition', 'Tet holiday', 'banh chung', 'family reunion', 'lucky money', 'ancestors'],
      suggestedStructures: [
        'My family has a meaningful tradition of...',
        'On the eve of Tet, all family members...',
        'We believe that this custom brings...',
        'I am proud of our cultural heritage because...'
      ],
      guide: 'Mô tả hoạt động truyền thống của gia đình, cảm xúc sum vầy và ý nghĩa gắn kết tình cảm.',
      sampleEssay: 'In my family, wrapping banh chung before Tet is our most cherished tradition. Every year on the 28th of December in the lunar calendar, all members gather around the warm fire. My grandfather guides us how to fold green dong leaves and place sticky rice, pork, and mung beans neatly inside. This tradition brings us together, sharing stories and laughter. I truly love this custom because it preserves our Vietnamese cultural identity.'
    },

    gameSection: {
      gameType: 'WORD_MATCH',
      title: 'Ghép Thẻ: Nét Đẹp Phong Tục Việt 🧧',
      description: 'Nhanh chóng nối các phong tục và quy tắc ứng xử để hoàn thành màn chơi xuất sắc!',
      pairs: [
        { id: 'p1', left: 'Worship ancestors', right: 'Thờ cúng tổ tiên' },
        { id: 'p2', left: 'Table manners', right: 'Phép tắc bàn ăn' },
        { id: 'p3', left: 'Family reunion', right: 'Đoàn tụ gia đình' },
        { id: 'p4', left: 'Lucky money', right: 'Tiền lì xì may mắn' }
      ],
      gameQuestions: [
        {
          id: 'u5_gq1',
          type: 'MULTIPLE_CHOICE',
          prompt: '🧧 Khi đưa ra lời khuyên lịch sự, ta dùng động từ khuyết thiếu nào?',
          options: ['should', 'mustn\'t', 'cannot', 'will not'],
          correctAnswer: 'should',
          explanation: 'Should dùng để khuyên ai nên làm gì.'
        },
        {
          id: 'u5_gq2',
          type: 'MULTIPLE_CHOICE',
          prompt: '🧧 "Mustn\'t" diễn tả điều gì?',
          options: ['Điều cấm kỵ, không được phép làm', 'Lời khuyên nhẹ nhàng', 'Sở thích cá nhân', 'Dự đoán tương lai'],
          correctAnswer: 'Điều cấm kỵ, không được phép làm',
          explanation: 'Mustn\'t = Cấm làm.'
        }
      ]
    }
  },

  // ================= UNIT 6 =================
  {
    id: 6,
    number: 6,
    title: 'Lifestyles',
    titleVi: 'Lối sống',
    topic: 'Modern vs Traditional Ways of Living',
    description: 'So sánh lối sống hiện đại và truyền thống và làm chủ Câu điều kiện loại 1 (First Conditional: If + S + V, S + will + V).',
    icon: '🧘',
    color: '#06B6D4',

    vocabularySection: {
      title: 'Từ vựng chủ đề Lối sống',
      words: [
        {
          id: 'u6_v1',
          word: 'nomadic life',
          phonetic: '/nəʊˈmæd.ɪk laɪf/',
          partOfSpeech: 'noun',
          meaning: 'lối sống du mục (di chuyển theo mùa)',
          exampleEn: 'Mongolian herders still maintain their traditional nomadic life across vast steppes.',
          exampleVi: 'Những người du mục Mông Cổ vẫn duy trì lối sống du mục truyền thống trên thảo nguyên bao la.'
        },
        {
          id: 'u6_v2',
          word: 'healthy habit',
          phonetic: '/ˈhel.θi ˈhæb.ɪt/',
          partOfSpeech: 'noun',
          meaning: 'thói quen lành mạnh',
          exampleEn: 'Exercising daily and drinking enough water are healthy habits.',
          exampleVi: 'Tập thể dục hàng ngày và uống đủ nước là những thói quen lành mạnh.'
        },
        {
          id: 'u6_v3',
          word: 'tech addict',
          phonetic: '/tek ˈæd.ɪkt/',
          partOfSpeech: 'noun',
          meaning: 'người nghiện công nghệ / thiết bị điện tử',
          exampleEn: 'Being a tech addict can make people feel isolated and sleepless.',
          exampleVi: 'Nghiện công nghệ có thể khiến con người cảm thấy bị cô lập và mất ngủ.'
        },
        {
          id: 'u6_v4',
          word: 'online learning',
          phonetic: '/ˈɒnˌlaɪn ˈlɜː.nɪŋ/',
          partOfSpeech: 'noun',
          meaning: 'học tập trực tuyến',
          exampleEn: 'Online learning allows students to access knowledge anywhere.',
          exampleVi: 'Học trực tuyến cho phép học sinh tiếp cận kiến thức ở bất kỳ đâu.'
        },
        {
          id: 'u6_v5',
          word: 'street food',
          phonetic: '/striːt fuːd/',
          partOfSpeech: 'noun',
          meaning: 'ẩm thực đường phố',
          exampleEn: 'Vietnamese street food is famous worldwide for delicious flavors.',
          exampleVi: 'Ẩm thực đường phố Việt Nam nổi tiếng khắp thế giới bởi hương vị thơm ngon.'
        },
        {
          id: 'u6_v6',
          word: 'tribal lifestyle',
          phonetic: '/ˈtraɪ.bəl ˈlaɪf.staɪl/',
          partOfSpeech: 'noun',
          meaning: 'lối sống bộ lạc / bộ tộc',
          exampleEn: 'Some indigenous people in the Amazon still lead a tribal lifestyle.',
          exampleVi: 'Một số người bản địa ở Amazon vẫn sống theo lối sống bộ lạc.'
        },
        {
          id: 'u6_v7',
          word: 'dogsled',
          phonetic: '/ˈdɒɡ.sled/',
          partOfSpeech: 'noun',
          meaning: 'xe trượt tuyết do chó kéo',
          exampleEn: 'The Inuit people used to rely on dogsleds for transportation.',
          exampleVi: 'Người Inuit từng dựa vào xe trượt tuyết do chó kéo để đi lại.'
        },
        {
          id: 'u6_v8',
          word: 'igloo',
          phonetic: '/ˈɪɡ.luː/',
          partOfSpeech: 'noun',
          meaning: 'nhà băng / lều tuyết hình vòm của người Inuit',
          exampleEn: 'An igloo is a temporary dome-shaped shelter built from blocks of snow.',
          exampleVi: 'Lều tuyết igloo là nơi trú ẩn tạm thời hình vòm làm từ các khối tuyết.'
        },
        {
          id: 'u6_v9',
          word: 'offline',
          phonetic: '/ˌɒfˈlaɪn/',
          partOfSpeech: 'adjective / adverb',
          meaning: 'ngoại tuyến / không kết nối mạng',
          exampleEn: 'Spending time offline helps teenagers relax and stay refreshed.',
          exampleVi: 'Dành thời gian ngoại tuyến giúp thanh thiếu niên thư giãn và sảng khoái.'
        },
        {
          id: 'u6_v10',
          word: 'home-cooked food',
          phonetic: '/həʊm kʊkt fuːd/',
          partOfSpeech: 'noun',
          meaning: 'món ăn nấu tại nhà / cơm gia đình',
          exampleEn: 'Home-cooked food is generally healthier than fast food.',
          exampleVi: 'Món ăn tự nấu ở nhà nhìn chung tốt cho sức khỏe hơn đồ ăn nhanh.'
        }
      ],
      practiceQuestions: [
        {
          id: 'u6_vp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Lối sống du mục di chuyển theo đàn gia súc gọi là:',
          options: ['Nomadic life', 'Online learning', 'Table manners', 'Street food'],
          correctAnswer: 'Nomadic life',
          explanation: 'Nomadic life = Lối sống du mục.'
        },
        {
          id: 'u6_vp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Cụm từ chỉ người dành quá nhiều thời gian dùng điện thoại, máy tính:',
          options: ['Tech addict', 'Farmer', 'Doctor', 'Chef'],
          correctAnswer: 'Tech addict',
          explanation: 'Tech addict = Người nghiện công nghệ.'
        },
        {
          id: 'u6_vp3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Điền từ: "Eating more vegetables and sleeping early are ______."',
          options: ['healthy habits', 'street foods', 'peer pressures', 'stilt houses'],
          correctAnswer: 'healthy habits',
          explanation: 'Healthy habits = Những thói quen lành mạnh.'
        },
        {
          id: 'u6_vp4',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Hình thức học tập qua mạng Internet trên máy tính hoặc điện thoại là:',
          options: ['Online learning', 'Nomadic life', 'Dogsled', 'Igloo'],
          correctAnswer: 'Online learning',
          explanation: 'Online learning là học tập trực tuyến.'
        },
        {
          id: 'u6_vp5',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Phương tiện trượt trên băng tuyết do đàn chó kéo của người vùng Bắc Cực là:',
          options: ['Dogsled', 'Bicycle', 'Helicopter', 'Subway'],
          correctAnswer: 'Dogsled',
          explanation: 'Dogsled là xe trượt tuyết do chó kéo.'
        },
        {
          id: 'u6_vp6',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Ngôi nhà vòm dựng bằng các khối băng tuyết của người Inuit gọi là:',
          options: ['Igloo', 'Skyscraper', 'Stilt house', 'Apartment'],
          correctAnswer: 'Igloo',
          explanation: 'Igloo là nhà băng hình vòm của người Inuit.'
        },
        {
          id: 'u6_vp7',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ "offline" chỉ trạng thái nào sau đây?',
          options: ['Ngoại tuyến / không kết nối mạng', 'Đang livestream', 'Đang gửi email', 'Đang lướt web'],
          correctAnswer: 'Ngoại tuyến / không kết nối mạng',
          explanation: 'Offline: ngoại tuyến, không có kết nối mạng Internet.'
        },
        {
          id: 'u6_vp8',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Bữa cơm do gia đình tự nấu ấm cúng tại nhà được gọi là:',
          options: ['Home-cooked food', 'Fast food', 'Junk food', 'Canned food'],
          correctAnswer: 'Home-cooked food',
          explanation: 'Home-cooked food là món ăn tự nấu tại nhà.'
        },
        {
          id: 'u6_vp9',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Lối sống của các bộ lạc bản địa sống gắn liền với thiên nhiên gọi là:',
          options: ['Tribal lifestyle', 'Modern lifestyle', 'Digital lifestyle', 'Urban lifestyle'],
          correctAnswer: 'Tribal lifestyle',
          explanation: 'Tribal lifestyle: lối sống bộ lạc.'
        },
        {
          id: 'u6_vp10',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Các món ăn vặt, ăn nhanh bán ở vỉa hè đường phố như bánh mì, trà chanh là:',
          options: ['Street food', 'Frozen food', 'Medicine', 'Stationery'],
          correctAnswer: 'Street food',
          explanation: 'Street food là ẩm thực đường phố.'
        }
      ]
    },

    grammarSection: {
      title: 'Câu điều kiện loại 1 (First Conditional)',
      rules: [
        {
          id: 'u6_g1',
          title: 'Cấu trúc If + Hiện tại đơn, Tương lai đơn (will + V)',
          explanation: 'Dùng để diễn tả một điều kiện có thể xảy ra ở hiện tại hoặc tương lai và kết quả của nó.',
          formula: 'If + S + V(s/es), S + will / can + V-inf',
          examples: [
            { en: 'If you exercise regularly, you will stay energetic.', vi: 'Nếu bạn tập thể dục đều đặn, bạn sẽ luôn tràn đầy năng lượng.' },
            { en: 'If she spends too much time on screen, she will hurt her eyes.', vi: 'Nếu cô ấy dùng màn hình quá nhiều, cô ấy sẽ bị hại mắt.' }
          ]
        }
      ],
      practiceQuestions: [
        {
          id: 'u6_gp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chia động từ: If Nam ______ (eat) too much fast food, he will gain weight.',
          options: ['eats', 'will eat', 'ate', 'eating'],
          correctAnswer: 'eats',
          explanation: 'Mệnh đề If ở câu điều kiện loại 1 chia Hiện tại đơn với chủ ngữ số ít (Nam) -> eats.'
        },
        {
          id: 'u6_gp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'If we live a healthy lifestyle, we ______ (feel) much happier.',
          options: ['will feel', 'felt', 'feels', 'feeling'],
          correctAnswer: 'will feel',
          explanation: 'Mệnh đề chính dùng "will + V-inf" -> will feel.'
        },
        {
          id: 'u6_gp3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu điều kiện loại 1:',
          correctAnswer: 'If you practice English daily you will speak fluently',
          wordsToOrder: ['daily', 'English', 'fluently', 'If', 'practice', 'speak', 'will', 'you', 'you'],
          explanation: 'Cấu trúc: If you practice English daily, you will speak fluently.'
        }
      ]
    },

    readingSection: {
      title: 'Balancing Digital and Traditional Lifestyles',
      passageEn: `In today\'s digital era, technology has dramatically changed the way we live, study, and communicate. Many teenagers spend hours studying online, playing mobile games, and chatting with friends through social platforms. While technology brings immense convenience, leading a balanced lifestyle is essential for overall well-being. Practicing healthy habits such as doing morning yoga, riding bicycles in parks, and enjoying family meals helps teens maintain good physical and mental health. If students balance tech use with physical outdoor activities, they will stay much healthier and happier.`,
      passageVi: `Trong kỷ nguyên số ngày nay, công nghệ đã thay đổi mạnh mẽ cách chúng ta sống, học tập và giao tiếp. Nhiều bạn trẻ dành hàng giờ để học trực tuyến, chơi game di động và trò chuyện với bạn bè qua các nền tảng mạng xã hội. Mặc dù công nghệ mang lại sự tiện lợi to lớn, việc duy trì một lối sống cân bằng là vô cùng cần thiết cho sức khỏe toàn diện. Thực hành các thói quen lành mạnh như tập yoga buổi sáng, đạp xe trong công viên và tận hưởng các bữa cơm gia đình giúp tuổi teen duy trì sức khỏe thể chất và tinh thần tốt. Nếu học sinh cân bằng việc sử dụng công nghệ với các hoạt động thể chất ngoài trời, các em sẽ khỏe mạnh và hạnh phúc hơn nhiều.`,
      wordCount: 88,
      questions: [
        {
          id: 'u6_rq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What has technology dramatically changed?',
          options: ['The way we live, study, and communicate', 'The weather of the world', 'The height of mountains', 'The color of sky'],
          correctAnswer: 'The way we live, study, and communicate',
          explanation: 'Dẫn chứng: "...technology has dramatically changed the way we live, study, and communicate."'
        },
        {
          id: 'u6_rq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Which healthy habits are mentioned in the text?',
          options: ['Morning yoga, riding bicycles, and family meals', 'Staying up late and drinking soda', 'Skipping breakfast', 'Sitting all day'],
          correctAnswer: 'Morning yoga, riding bicycles, and family meals',
          explanation: 'Dẫn chứng: "...doing morning yoga, riding bicycles in parks, and enjoying family meals..."'
        },
        {
          id: 'u6_rq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What will happen if students balance tech use with outdoor activities?',
          options: ['They will stay much healthier and happier', 'They will get sick', 'They will forget everything', 'They will fail exams'],
          correctAnswer: 'They will stay much healthier and happier',
          explanation: 'Dẫn chứng: "...they will stay much healthier and happier."'
        }
      ]
    },

    listeningSection: {
      title: 'Hội thoại: Modern vs Nomadic Lifestyles',
      description: 'Lắng nghe cuộc trao đổi giữa Alex và Linh về sự khác biệt giữa nhịp sống thành thị hiện đại và lối sống du mục hòa mình với thiên nhiên và làm bài tập trắc nghiệm A/B/C/D.',
      dialogue: [
        { speaker: 'Alex', text: 'Linh, have you ever watched a documentary about Mongolian nomadic people?', textVi: 'Linh ơi, cậu đã bao giờ xem phim tài liệu về người du mục Mông Cổ chưa?', avatarEmoji: '👦' },
        { speaker: 'Linh', text: 'Yes, Alex! They live in circular felt tents called yurts and move across the grasslands with their horses and sheep.', textVi: 'Rồi chứ Alex! Họ sống trong những căn lều tròn bằng nỉ gọi là yurt và di chuyển qua các thảo nguyên cùng bầy ngựa và cừu.', avatarEmoji: '👧' },
        { speaker: 'Alex', text: 'Their lifestyle seems so connected with nature, unlike our busy city life with traffic jams and smartphones.', textVi: 'Lối sống của họ có vẻ rất gắn kết với tự nhiên, khác hẳn với nhịp sống thành phố bận rộn nhiều kẹt xe và điện thoại thông minh của chúng ta.', avatarEmoji: '👦' },
        { speaker: 'Linh', text: 'True, but modern life gives us better healthcare, schools, and online learning tools.', textVi: 'Đúng vậy, nhưng cuộc sống hiện đại lại mang đến cho chúng ta y tế, trường học và công cụ học trực tuyến tốt hơn.', avatarEmoji: '👧' },
        { speaker: 'Alex', text: 'I agree. The key is to enjoy modern benefits while keeping healthy habits!', textVi: 'Mình đồng ý. Điều quan trọng là tận hưởng tiện ích hiện đại trong khi vẫn giữ những thói quen lành mạnh!', avatarEmoji: '👦' }
      ],
      questions: [
        {
          id: 'u6_lq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What are the circular felt tents of Mongolian nomadic people called?',
          options: ['Yurts', 'Skyscrapers', 'Castles', 'Igloos'],
          correctAnswer: 'Yurts',
          explanation: 'Dẫn chứng trong bài nghe: Linh nói "...live in circular felt tents called yurts..."'
        },
        {
          id: 'u6_lq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What advantages of modern city life does Linh mention?',
          options: ['Better healthcare, schools, and online learning tools', 'More dust and noise', 'Heavy traffic jams', 'No electricity'],
          correctAnswer: 'Better healthcare, schools, and online learning tools',
          explanation: 'Dẫn chứng trong bài nghe: Linh nói "...gives us better healthcare, schools, and online learning tools."'
        },
        {
          id: 'u6_lq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What conclusion do Alex and Linh agree on?',
          options: [
            'Enjoy modern benefits while keeping healthy habits',
            'Move to the grassland immediately',
            'Stop studying at school',
            'Use smartphones 24 hours a day'
          ],
          correctAnswer: 'Enjoy modern benefits while keeping healthy habits',
          explanation: 'Dẫn chứng trong bài nghe: Alex nói "The key is to enjoy modern benefits while keeping healthy habits!"'
        }
      ]
    },

    sentenceSection: {
      title: 'Luyện tập Câu điều kiện loại 1 & Hoàn thành câu',
      instruction: 'Chọn dạng đúng của động từ để hoàn thành câu điều kiện.',
      questions: [
        {
          id: 'u6_sq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'If the weather ______ (be) fine this weekend, we will go cycling in the countryside.',
          options: ['is', 'will be', 'are', 'was'],
          correctAnswer: 'is',
          explanation: 'Mệnh đề If với chủ ngữ số ít (the weather) -> is.'
        },
        {
          id: 'u6_sq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'You ______ healthier if you drink plenty of clean water every day.',
          options: ['will become', 'became', 'becomes', 'becoming'],
          correctAnswer: 'will become',
          explanation: 'Mệnh đề kết quả dùng will + V -> will become.'
        },
        {
          id: 'u6_sq3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu điều kiện:',
          correctAnswer: 'If we eat well we will have great energy',
          wordsToOrder: ['eat', 'energy', 'great', 'have', 'If', 'we', 'we', 'well', 'will'],
          explanation: 'Cấu trúc: If we eat well, we will have great energy.'
        }
      ]
    },

    writingSection: {
      title: 'Viết đoạn văn về Lối sống Lành mạnh',
      prompt: 'Write a paragraph (50 - 80 words) about your daily lifestyle and how to make it healthier.',
      promptVi: 'Viết đoạn văn (50 - 80 từ) miêu tả lối sống hàng ngày của em và cách để xây dựng lối sống lành mạnh hơn.',
      targetWords: 65,
      suggestedKeywords: ['lifestyle', 'healthy habit', 'exercise', 'balanced diet', 'screen time', 'well-being'],
      suggestedStructures: [
        'To have a healthy lifestyle, I always try to...',
        'Every morning, I start my day by...',
        'I also limit my screen time to...',
        'If I maintain these habits, I will...'
      ],
      guide: 'Nêu thói quen ăn uống, tập thể dục, cách kiểm soát thời gian dùng điện thoại và lợi ích sức khỏe.',
      sampleEssay: 'To build a healthy lifestyle, I always maintain positive daily habits. Every morning, I wake up at six o\'clock and do fifteen minutes of light stretching. I eat a balanced breakfast with milk and fruits. After school, I play badminton with my friends instead of playing video games. If I maintain these good habits, I will stay strong, energetic, and perform better in my studies.'
    },

    gameSection: {
      gameType: 'SPEED_QUIZ',
      title: 'Thử Thách Tốc Độ: Lối Sống Thông Minh 🧘',
      description: 'Trả lời nhanh trong 60 giây các câu hỏi về câu điều kiện loại 1 để giành 100 điểm thưởng!',
      gameQuestions: [
        {
          id: 'u6_gq1',
          type: 'MULTIPLE_CHOICE',
          prompt: '🧘 Công thức mệnh đề If loại 1 là:',
          options: ['If + S + V(hiện tại đơn)', 'If + S + will V', 'If + S + V-ed', 'If + S + had V3'],
          correctAnswer: 'If + S + V(hiện tại đơn)',
          explanation: 'Mệnh đề If loại 1 luôn chia ở thì Hiện tại đơn.'
        },
        {
          id: 'u6_gq2',
          type: 'MULTIPLE_CHOICE',
          prompt: '🧘 "Nomadic life" có nghĩa là gì?',
          options: ['Lối sống du mục', 'Nghiện máy tính', 'Ăn kiêng', 'Tập thể hình'],
          correctAnswer: 'Lối sống du mục',
          explanation: 'Nomadic life = Lối sống du mục.'
        }
      ]
    }
  },

  // ================= UNIT 7 =================
  {
    id: 7,
    number: 7,
    title: 'Environmental protection',
    titleVi: 'Bảo vệ môi trường',
    topic: 'Eco Habits, Recycling & Conservation',
    description: 'Chung tay bảo vệ hành tinh xanh và làm chủ Mệnh đề trạng ngữ chỉ nguyên nhân - kết quả (Clauses of Cause & Effect: because, since, as, so).',
    icon: '🌱',
    color: '#10B981',

    vocabularySection: {
      title: 'Từ vựng chủ đề Bảo vệ Môi trường',
      words: [
        {
          id: 'u7_v1',
          word: 'single-use plastic',
          phonetic: '/ˌsɪŋ.ɡəl juːs ˈplæs.tɪk/',
          partOfSpeech: 'noun',
          meaning: 'đồ nhựa dùng một lần',
          exampleEn: 'We should stop using single-use plastic bags and straws.',
          exampleVi: 'Chúng ta nên ngừng sử dụng túi và ống hút nhựa dùng một lần.'
        },
        {
          id: 'u7_v2',
          word: 'endangered species',
          phonetic: '/ɪnˈdeɪn.dʒəd ˈspiː.ʃiːz/',
          partOfSpeech: 'noun',
          meaning: 'các loài sinh vật có nguy cơ tuyệt chủng',
          exampleEn: 'Protecting natural habitats saves endangered species from extinction.',
          exampleVi: 'Bảo vệ môi trường sống tự nhiên cứu các loài có nguy cơ tuyệt chủng.'
        },
        {
          id: 'u7_v3',
          word: 'carbon footprint',
          phonetic: '/ˌkɑː.bən ˈfʊt.prɪnt/',
          partOfSpeech: 'noun',
          meaning: 'dấu chân carbon / lượng khí thải nhà kính',
          exampleEn: 'Riding bikes to school helps reduce your carbon footprint.',
          exampleVi: 'Đạp xe đến trường giúp giảm lượng phát thải carbon của bạn.'
        },
        {
          id: 'u7_v4',
          word: 'recycle',
          phonetic: '/ˌriːˈsaɪ.kəl/',
          partOfSpeech: 'verb',
          meaning: 'tái chế (rác thải, chai lọ, giấy)',
          exampleEn: 'Students collect empty bottles and cans to recycle.',
          exampleVi: 'Học sinh thu gom chai lọ và lon rỗng để tái chế.'
        },
        {
          id: 'u7_v5',
          word: 'ecosystem',
          phonetic: '/ˈiː.kəʊˌsɪs.təm/',
          partOfSpeech: 'noun',
          meaning: 'hệ sinh thái tự nhiên',
          exampleEn: 'Coral reefs are vital to the marine ecosystem.',
          exampleVi: 'Các rạn san hô đóng vai trò sống còn đối với hệ sinh thái biển.'
        },
        {
          id: 'u7_v6',
          word: 'natural habitat',
          phonetic: '/ˈnætʃ.ər.əl ˈhæb.ɪ.tæt/',
          partOfSpeech: 'noun',
          meaning: 'môi trường sống tự nhiên',
          exampleEn: 'Deforestation destroys the natural habitat of wild animals.',
          exampleVi: 'Nạn phá rừng phá hủy môi trường sống tự nhiên của động vật hoang dã.'
        },
        {
          id: 'u7_v7',
          word: 'extinction',
          phonetic: '/ɪkˈstɪŋk.ʃən/',
          partOfSpeech: 'noun',
          meaning: 'sự tuyệt chủng',
          exampleEn: 'Anti-poaching laws help save rare animals from extinction.',
          exampleVi: 'Luật chống săn trộm giúp cứu các loài động vật quý hiếm khỏi nạn tuyệt chủng.'
        },
        {
          id: 'u7_v8',
          word: 'decompose',
          phonetic: '/ˌdiː.kəmˈpəʊz/',
          partOfSpeech: 'verb',
          meaning: 'phân hủy tự nhiên',
          exampleEn: 'Plastic bags take hundreds of years to decompose.',
          exampleVi: 'Túi nilon mất hàng trăm năm để phân hủy tự nhiên.'
        },
        {
          id: 'u7_v9',
          word: 'biodiversity',
          phonetic: '/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/',
          partOfSpeech: 'noun',
          meaning: 'sự đa dạng sinh học',
          exampleEn: 'Tropical rainforests have exceptionally high biodiversity.',
          exampleVi: 'Rừng mưa nhiệt đới có độ đa dạng sinh học đặc biệt cao.'
        },
        {
          id: 'u7_v10',
          word: 'eco-friendly',
          phonetic: '/ˈiː.kəʊˌfrend.li/',
          partOfSpeech: 'adjective',
          meaning: 'thân thiện với môi trường',
          exampleEn: 'Using eco-friendly bags helps reduce plastic waste.',
          exampleVi: 'Sử dụng túi thân thiện với môi trường giúp giảm rác thải nhựa.'
        }
      ],
      practiceQuestions: [
        {
          id: 'u7_vp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ nào chỉ "đồ nhựa dùng một lần"?',
          options: ['Single-use plastic', 'Carbon footprint', 'Endangered species', 'Ecosystem'],
          correctAnswer: 'Single-use plastic',
          explanation: 'Single-use plastic = Nhựa dùng một lần.'
        },
        {
          id: 'u7_vp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Hành động thu gom rác thải giấy, chai nhựa để xử lý thành sản phẩm mới gọi là:',
          options: ['Recycle', 'Pollute', 'Cut down', 'Evacuate'],
          correctAnswer: 'Recycle',
          explanation: 'Recycle = Tái chế.'
        },
        {
          id: 'u7_vp3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chọn từ: "Giant pandas are one of the most famous ______ in the world."',
          options: ['endangered species', 'single-use plastics', 'craft kits', 'table manners'],
          correctAnswer: 'endangered species',
          explanation: 'Endangered species = Các loài có nguy cơ tuyệt chủng.'
        },
        {
          id: 'u7_vp4',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Tổng lượng khí thải nhà kính do hoạt động của con người tạo ra là:',
          options: ['Carbon footprint', 'Natural habitat', 'Biodiversity', 'Landfill'],
          correctAnswer: 'Carbon footprint',
          explanation: 'Carbon footprint là dấu chân carbon.'
        },
        {
          id: 'u7_vp5',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Nơi sinh sống tự nhiên của các loài động vật hoang dã gọi là:',
          options: ['Natural habitat', 'Cinema', 'Shopping mall', 'Classroom'],
          correctAnswer: 'Natural habitat',
          explanation: 'Natural habitat là môi trường sống tự nhiên.'
        },
        {
          id: 'u7_vp6',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ "extinction" trong "save animals from extinction" có nghĩa là:',
          options: ['Sự tuyệt chủng', 'Sự ô nhiễm', 'Sự phát triển', 'Sự khám phá'],
          correctAnswer: 'Sự tuyệt chủng',
          explanation: 'Extinction: sự tuyệt chủng.'
        },
        {
          id: 'u7_vp7',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Động từ chỉ quá trình rác thải bị phân hủy tự nhiên theo thời gian là:',
          options: ['Decompose', 'Multiply', 'Freeze', 'Rebuild'],
          correctAnswer: 'Decompose',
          explanation: 'Decompose: phân hủy tự nhiên.'
        },
        {
          id: 'u7_vp8',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Sự phong phú về các giống loài sinh vật trên Trái Đất là:',
          options: ['Biodiversity', 'Electricity', 'Traffic', 'Machinery'],
          correctAnswer: 'Biodiversity',
          explanation: 'Biodiversity: sự đa dạng sinh học.'
        },
        {
          id: 'u7_vp9',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Tính từ miêu tả sản phẩm "thân thiện với môi trường" là:',
          options: ['Eco-friendly', 'Poisonous', 'Harmful', 'Polluted'],
          correctAnswer: 'Eco-friendly',
          explanation: 'Eco-friendly: thân thiện với môi trường.'
        },
        {
          id: 'u7_vp10',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Cụm từ "flora and fauna" có nghĩa là:',
          options: ['Hệ thực vật và hệ động vật', 'Đất đá và khoáng sản', 'Máy móc và thiết bị', 'Bão lũ và thiên tai'],
          correctAnswer: 'Hệ thực vật và hệ động vật',
          explanation: 'Flora and fauna là hệ thực vật và hệ động vật.'
        }
      ]
    },

    grammarSection: {
      title: 'Mệnh đề chỉ Nguyên nhân và Kết quả (Because, Since, So)',
      rules: [
        {
          id: 'u7_g1',
          title: 'Adverbial Clauses of Cause (Because / Since / As) and Result (So)',
          explanation: 'Mệnh đề chỉ nguyên nhân: Because / Since / As + S + V (Bởi vì...). Mệnh đề chỉ kết quả: S + V, so + S + V (Vì vậy...).',
          formula: 'Because / Since + Clause 1, Clause 2 | Clause 1, so + Clause 2',
          examples: [
            { en: 'Because people throw plastic into rivers, aquatic animals are poisoned.', vi: 'Bởi vì con người xả rác nhựa xuống sông, động vật thủy sinh bị nhiễm độc.' },
            { en: 'The air is polluted, so we should plant more green trees.', vi: 'Không khí bị ô nhiễm, vì vậy chúng ta nên trồng thêm cây xanh.' }
          ]
        }
      ],
      practiceQuestions: [
        {
          id: 'u7_gp1',
          type: 'MULTIPLE_CHOICE',
          prompt: '______ plastic bags take hundreds of years to decompose, we should use cloth bags instead.',
          options: ['Because', 'So', 'Although', 'However'],
          correctAnswer: 'Because',
          explanation: 'Because / Since chỉ nguyên nhân (vì túi nilon mất hàng trăm năm phân hủy).'
        },
        {
          id: 'u7_gp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Forests are being destroyed, ______ many wild animals lose their natural habitats.',
          options: ['so', 'because', 'since', 'as'],
          correctAnswer: 'so',
          explanation: 'So diễn tả kết quả (rừng bị tàn phá -> vì vậy động vật mất nơi ở).'
        },
        {
          id: 'u7_gp3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu:',
          correctAnswer: 'We should plant trees because they produce clean oxygen',
          wordsToOrder: ['because', 'clean', 'oxygen', 'plant', 'produce', 'should', 'they', 'trees', 'We'],
          explanation: 'Cấu trúc: We should plant trees because they produce clean oxygen.'
        }
      ]
    },

    readingSection: {
      title: 'Green School Campaign to Protect Our Planet',
      passageEn: `Our school recently launched the "Go Green" project to raise environmental awareness among students. Everyone took part in picking up plastic litter around the schoolyard, planting forty new trees, and sorting garbage into recyclable and organic bins. Teachers encouraged students to bring refillable water bottles and reusable cloth bags instead of using single-use plastic. By taking these small everyday actions, we can conserve natural resources, reduce our carbon footprint, and build a cleaner, greener earth for future generations.`,
      passageVi: `Trường học của chúng tôi gần đây đã phát động dự án "Sống Xanh" nhằm nâng cao nhận thức bảo vệ môi trường cho học sinh. Mọi người đều tham gia nhặt rác thải nhựa quanh sân trường, trồng 40 cây xanh mới và phân loại rác thành thùng tái chế và thùng hữu cơ. Các thầy cô giáo khuyến khích học sinh mang theo bình nước cá nhân và túi vải tái sử dụng thay vì dùng nhựa dùng một lần. Bằng cách thực hiện những hành động nhỏ mỗi ngày, chúng ta có thể bảo tồn tài nguyên thiên nhiên, giảm dấu chân carbon và xây dựng một Trái Đất sạch hơn, xanh hơn cho các thế hệ tương lai.`,
      wordCount: 88,
      questions: [
        {
          id: 'u7_rq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What was the goal of the "Go Green" project?',
          options: ['To raise environmental awareness among students', 'To build a new stadium', 'To sell plastic bags', 'To cut down trees'],
          correctAnswer: 'To raise environmental awareness among students',
          explanation: 'Dẫn chứng: "...to raise environmental awareness among students."'
        },
        {
          id: 'u7_rq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What did teachers encourage students to bring?',
          options: ['Refillable water bottles and reusable cloth bags', 'Plastic straws', 'Mobile phones', 'Fireworks'],
          correctAnswer: 'Refillable water bottles and reusable cloth bags',
          explanation: 'Dẫn chứng: "...bring refillable water bottles and reusable cloth bags..."'
        },
        {
          id: 'u7_rq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What can we achieve by taking small green actions?',
          options: ['Conserve resources and reduce carbon footprint', 'Create more trash', 'Pollute rivers', 'Spend more money'],
          correctAnswer: 'Conserve resources and reduce carbon footprint',
          explanation: 'Dẫn chứng: "...conserve natural resources, reduce our carbon footprint..."'
        }
      ]
    },

    listeningSection: {
      title: 'Hội thoại: Green School & Environmental Protection',
      description: 'Lắng nghe cuộc trao đổi giữa Nam và Elena về chiến dịch Giờ Trái Đất và câu lạc bộ tái chế rác thải tại trường học và trả lời trắc nghiệm A/B/C/D.',
      dialogue: [
        { speaker: 'Nam', text: 'Elena, is your class joining the Green School Campaign this Friday?', textVi: 'Elena ơi, lớp bạn có tham gia Chiến dịch Trường học Xanh vào thứ Sáu này không?', avatarEmoji: '👦' },
        { speaker: 'Elena', text: 'Definitely, Nam! We are collecting used plastic bottles and paper cartons to make eco-bricks and flower pots.', textVi: 'Chắc chắn rồi Nam! Tụi mình đang thu gom chai nhựa và vỏ hộp giấy đã qua sử dụng để làm gạch sinh thái và chậu hoa.', avatarEmoji: '👧' },
        { speaker: 'Nam', text: 'That is awesome! Our class is planting 20 new shady trees around the schoolyard.', textVi: 'Tuyệt vời quá! Lớp mình thì đang trồng 20 cây bóng mát mới xung quanh sân trường.', avatarEmoji: '👦' },
        { speaker: 'Elena', text: 'Trees will absorb carbon dioxide and provide cool fresh air for all students.', textVi: 'Cây xanh sẽ hấp thụ khí CO2 và mang lại không khí mát lành cho tất cả học sinh.', avatarEmoji: '👧' },
        { speaker: 'Nam', text: 'Remember to turn off all fans and lights before going to the schoolyard to save electricity!', textVi: 'Nhớ tắt hết quạt và đèn trước khi ra sân trường để tiết kiệm điện nhé!', avatarEmoji: '👦' }
      ],
      questions: [
        {
          id: 'u7_lq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What is Elena\'s class doing with used plastic bottles and paper cartons?',
          options: ['Making eco-bricks and flower pots', 'Throwing them into the river', 'Burning them', 'Selling them for toys'],
          correctAnswer: 'Making eco-bricks and flower pots',
          explanation: 'Dẫn chứng trong bài nghe: Elena nói "...make eco-bricks and flower pots."'
        },
        {
          id: 'u7_lq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'How many new shady trees is Nam\'s class planting?',
          options: ['20 trees', '5 trees', '100 trees', '2 trees'],
          correctAnswer: '20 trees',
          explanation: 'Dẫn chứng trong bài nghe: Nam nói "Our class is planting 20 new shady trees..."'
        },
        {
          id: 'u7_lq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What reminder does Nam give before leaving the classroom?',
          options: ['Turn off all fans and lights to save electricity', 'Leave the door open', 'Bring snacks', 'Turn on music'],
          correctAnswer: 'Turn off all fans and lights to save electricity',
          explanation: 'Dẫn chứng trong bài nghe: Nam nói "Remember to turn off all fans and lights before going to the schoolyard to save electricity!"'
        }
      ]
    },

    sentenceSection: {
      title: 'Luyện tập Mệnh đề nguyên nhân - kết quả & Hoàn thành câu',
      instruction: 'Chọn liên từ thích hợp để hoàn thành câu bảo vệ môi trường.',
      questions: [
        {
          id: 'u7_sq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'We turn off the lights before leaving the classroom ______ we want to save electricity.',
          options: ['because', 'so', 'although', 'but'],
          correctAnswer: 'because',
          explanation: 'Because chỉ lý do tại sao tắt đèn (để tiết kiệm điện).'
        },
        {
          id: 'u7_sq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'The oceans are filled with trash, ______ marine creatures are in severe danger.',
          options: ['so', 'because', 'since', 'as'],
          correctAnswer: 'so',
          explanation: 'So diễn tả kết quả của việc biển ngập rác.'
        },
        {
          id: 'u7_sq3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu hoàn chỉnh:',
          correctAnswer: 'Since trees absorb carbon dioxide they help reduce global warming',
          wordsToOrder: ['absorb', 'carbon', 'dioxide', 'global', 'help', 'reduce', 'Since', 'they', 'trees', 'warming'],
          explanation: 'Cấu trúc: Since S + V, S + V.'
        }
      ]
    },

    writingSection: {
      title: 'Viết đoạn văn về Hành động Bảo vệ Môi trường',
      prompt: 'Write a paragraph (50 - 80 words) about what students can do to protect the local environment.',
      promptVi: 'Viết đoạn văn (50 - 80 từ) nêu những việc học sinh có thể làm để bảo vệ môi trường sống xung quanh.',
      targetWords: 68,
      suggestedKeywords: ['protect environment', 'plant trees', 'recycle plastic', 'save electricity', 'cloth bags', 'green school'],
      suggestedStructures: [
        'To protect our local environment, students should...',
        'Firstly, we can stop using single-use plastic by...',
        'Secondly, we should turn off electric devices when...',
        'If everyone joins hands, our planet will be...'
      ],
      guide: 'Đề xuất 2-3 giải pháp thiết thực (trồng cây, tiết kiệm điện nước, hạn chế rác thải nhựa) và thông điệp chung tay.',
      sampleEssay: 'As secondary school students, there are many simple actions we can take to protect our environment. First, we should stop using single-use plastic bags and bring reusable water bottles to school. Second, we ought to turn off lights and air conditioners before leaving classrooms to save electricity. In addition, planting more green flowers and trees makes our school fresh and clean. Together, we can protect our beloved Mother Earth.'
    },

    gameSection: {
      gameType: 'ROCKET_RACE',
      title: 'Đua Tên Lửa Xanh: Chiến Binh Môi Trường 🌱',
      description: 'Trả lời đúng các câu hỏi về môi trường để nạp năng lượng sinh học cho tên lửa bay thẳng về đích!',
      gameQuestions: [
        {
          id: 'u7_gq1',
          type: 'MULTIPLE_CHOICE',
          prompt: '🌱 Liên từ nào mang nghĩa "bởi vì"?',
          options: ['Because / Since / As', 'So / Therefore', 'Although / Even though', 'However / But'],
          correctAnswer: 'Because / Since / As',
          explanation: 'Because, since, as đều dùng để chỉ nguyên nhân.'
        },
        {
          id: 'u7_gq2',
          type: 'MULTIPLE_CHOICE',
          prompt: '🌱 "Endangered species" có nghĩa là gì?',
          options: ['Các loài có nguy cơ tuyệt chủng', 'Rác thải nhựa', 'Cây xanh', 'Năng lượng mặt trời'],
          correctAnswer: 'Các loài có nguy cơ tuyệt chủng',
          explanation: 'Endangered species = Loài động thực vật nguy cấp.'
        }
      ]
    }
  },

  // ================= UNIT 8 =================
  {
    id: 8,
    number: 8,
    title: 'Shopping',
    titleVi: 'Mua sắm',
    topic: 'Smart Consumer & Retail Experiences',
    description: 'Học cách mua sắm thông minh và thành thạo Thì Hiện tại đơn diễn tả lịch trình/thời gian biểu tương lai (Present Simple for future events).',
    icon: '🛍️',
    color: '#EC4899',

    vocabularySection: {
      title: 'Từ vựng chủ đề Mua sắm',
      words: [
        {
          id: 'u8_v1',
          word: 'bargain',
          phonetic: '/ˈbɑː.ɡɪn/',
          partOfSpeech: 'verb / noun',
          meaning: 'mặc cả, trả giá / món hời giá rẻ',
          exampleEn: 'My mother knows how to bargain at traditional open-air markets.',
          exampleVi: 'Mẹ tôi biết cách mặc cả ở các khu chợ truyền thống.'
        },
        {
          id: 'u8_v2',
          word: 'discount',
          phonetic: '/ˈdɪs.kaʊnt/',
          partOfSpeech: 'noun',
          meaning: 'sự giảm giá, chiết khấu',
          exampleEn: 'The bookstore offers a 20% discount on English books this week.',
          exampleVi: 'Hiệu sách đang giảm giá 20% sách tiếng Anh trong tuần này.'
        },
        {
          id: 'u8_v3',
          word: 'price tag',
          phonetic: '/ˈpraɪs tæɡ/',
          partOfSpeech: 'noun',
          meaning: 'mác giá, nhãn dán giá tiền',
          exampleEn: 'In supermarkets, all goods have clear price tags attached.',
          exampleVi: 'Trong siêu thị, tất cả hàng hóa đều có nhãn giá rõ ràng.'
        },
        {
          id: 'u8_v4',
          word: 'shopaholic',
          phonetic: '/ˌʃɒp.əˈhɒl.ɪk/',
          partOfSpeech: 'noun',
          meaning: 'người nghiện mua sắm',
          exampleEn: 'A shopaholic often buys unnecessary things on impulse.',
          exampleVi: 'Người nghiện mua sắm thường mua những thứ không cần thiết theo cảm tính.'
        },
        {
          id: 'u8_v5',
          word: 'convenience store',
          phonetic: '/kənˈviː.ni.əns stɔːr/',
          partOfSpeech: 'noun',
          meaning: 'cửa hàng tiện lợi 24/7',
          exampleEn: 'You can buy snacks and drinks at the convenience store nearby.',
          exampleVi: 'Bạn có thể mua đồ ăn vặt và nước uống ở cửa hàng tiện lợi gần đây.'
        },
        {
          id: 'u8_v6',
          word: 'shopping mall',
          phonetic: '/ˈʃɒp.ɪŋ mɔːl/',
          partOfSpeech: 'noun',
          meaning: 'trung tâm thương mại lớn',
          exampleEn: 'The shopping mall has cinemas, clothes stores, and a food court.',
          exampleVi: 'Trung tâm thương mại có rạp chiếu phim, các cửa hàng quần áo và khu ẩm thực.'
        },
        {
          id: 'u8_v7',
          word: 'open-air market',
          phonetic: '/ˌəʊ.pənˈeər ˈmɑː.kɪt/',
          partOfSpeech: 'noun',
          meaning: 'chợ ngoài trời / chợ truyền thống',
          exampleEn: 'People often buy fresh vegetables and fruits at the open-air market.',
          exampleVi: 'Mọi người thường mua rau củ quả tươi tại chợ ngoài trời.'
        },
        {
          id: 'u8_v8',
          word: 'specialty shop',
          phonetic: '/ˈspeʃ.əl.ti ʃɒp/',
          partOfSpeech: 'noun',
          meaning: 'cửa hàng chuyên doanh',
          exampleEn: 'That specialty shop only sells organic honey and teas.',
          exampleVi: 'Cửa hàng chuyên doanh đó chỉ bán mật ong hữu cơ và các loại trà.'
        },
        {
          id: 'u8_v9',
          word: 'receipt',
          phonetic: '/rɪˈsiːt/',
          partOfSpeech: 'noun',
          meaning: 'hóa đơn, biên lai thanh toán',
          exampleEn: 'Always keep your receipt in case you want to return an item.',
          exampleVi: 'Luôn giữ lại hóa đơn trong trường hợp bạn muốn đổi trả một món đồ.'
        },
        {
          id: 'u8_v10',
          word: 'refund',
          phonetic: '/ˈriː.fʌnd/',
          partOfSpeech: 'noun / verb',
          meaning: 'tiền hoàn lại / hoàn lại tiền',
          exampleEn: 'The shop offered a full refund for the broken item.',
          exampleVi: 'Cửa hàng đã hoàn lại toàn bộ tiền cho món đồ bị hỏng.'
        }
      ],
      practiceQuestions: [
        {
          id: 'u8_vp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ nào có nghĩa là "mặc cả, trả giá"?',
          options: ['Bargain', 'Discount', 'Price tag', 'Receipt'],
          correctAnswer: 'Bargain',
          explanation: 'Bargain = Mặc cả, trả giá khi mua sắm.'
        },
        {
          id: 'u8_vp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Người nghiện mua sắm quá mức trong tiếng Anh gọi là:',
          options: ['Shopaholic', 'Craftkit', 'Teacher', 'Farmer'],
          correctAnswer: 'Shopaholic',
          explanation: 'Shopaholic = Người nghiện shopping.'
        },
        {
          id: 'u8_vp3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Điền từ: "Look at the ______, this T-shirt is only 100,000 VND."',
          options: ['price tag', 'table manners', 'terraced field', 'carbon footprint'],
          correctAnswer: 'price tag',
          explanation: 'Price tag = Nhãn ghi giá tiền.'
        },
        {
          id: 'u8_vp4',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Cửa hàng mở cửa 24/7 bán các mặt hàng đồ ăn, thức uống thiết yếu là:',
          options: ['Convenience store', 'Farmers market', 'Craft village', 'Igloo'],
          correctAnswer: 'Convenience store',
          explanation: 'Convenience store là cửa hàng tiện lợi.'
        },
        {
          id: 'u8_vp5',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Tòa nhà phức hợp nhiều tầng với nhiều gian hàng mua sắm, rạp phim và ẩm thực là:',
          options: ['Shopping mall', 'Classroom', 'Stilt house', 'Pasture'],
          correctAnswer: 'Shopping mall',
          explanation: 'Shopping mall là trung tâm thương mại.'
        },
        {
          id: 'u8_vp6',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Khu chợ truyền thống họp ở không gian ngoài trời bày bán nông sản tươi gọi là:',
          options: ['Open-air market', 'Supermarket', 'Specialty shop', 'Dollar store'],
          correctAnswer: 'Open-air market',
          explanation: 'Open-air market là chợ trời / chợ ngoài trời.'
        },
        {
          id: 'u8_vp7',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Cửa hàng chuyên chỉ bán một loại mặt hàng cụ thể được gọi là:',
          options: ['Specialty shop', 'Supermarket', 'Department store', 'Grocery store'],
          correctAnswer: 'Specialty shop',
          explanation: 'Specialty shop là cửa hàng chuyên doanh.'
        },
        {
          id: 'u8_vp8',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Tờ giấy in ghi lại danh sách các món đồ và số tiền đã trả sau khi thanh toán là:',
          options: ['Receipt', 'Price tag', 'Ticket', 'Poster'],
          correctAnswer: 'Receipt',
          explanation: 'Receipt là hóa đơn mua hàng.'
        },
        {
          id: 'u8_vp9',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Số tiền mà cửa hàng trả lại cho bạn khi bạn trả lại hàng hóa bị lỗi là:',
          options: ['Refund', 'Discount', 'Tip', 'Price tag'],
          correctAnswer: 'Refund',
          explanation: 'Refund là tiền hoàn lại khi trả hàng.'
        },
        {
          id: 'u8_vp10',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Cụm từ "on sale" trong mua sắm có nghĩa là:',
          options: ['Đang được bán giảm giá khuyến mãi', 'Đã hết hàng hoàn toàn', 'Hàng không bán', 'Hàng đắt tiền'],
          correctAnswer: 'Đang được bán giảm giá khuyến mãi',
          explanation: 'On sale: đang được giảm giá khuyến mãi.'
        }
      ]
    },

    grammarSection: {
      title: 'Hiện tại đơn diễn tả Lịch trình / Thời khóa biểu Tương lai',
      rules: [
        {
          id: 'u8_g1',
          title: 'Present Simple for Timetables and Schedules',
          explanation: 'Dùng thì Hiện tại đơn (V/Vs/Ves) để nói về sự việc trong tương lai theo lịch trình, thời khóa biểu cố định (giờ mở cửa siêu thị, giờ tàu xe chạy, lịch chiếu phim).',
          formula: 'S + V(s/es) + time in the future',
          examples: [
            { en: 'The shopping mall opens at 8:00 AM tomorrow.', vi: 'Trung tâm mua sắm mở cửa lúc 8:00 sáng mai.' },
            { en: 'The promotional sale ends next Sunday.', vi: 'Đợt giảm giá khuyến mãi kết thúc vào Chủ Nhật tới.' }
          ]
        }
      ],
      practiceQuestions: [
        {
          id: 'u8_gp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chia động từ theo lịch trình: The supermarket ______ (close) at 10 PM tonight.',
          options: ['closes', 'will close', 'closed', 'closing'],
          correctAnswer: 'closes',
          explanation: 'Lịch trình cố định dùng Hiện tại đơn với ngôi thứ 3 số ít -> closes.'
        },
        {
          id: 'u8_gp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'The express train to Ha Noi ______ (depart) at 6:30 AM tomorrow.',
          options: ['departs', 'is departing', 'will depart', 'departed'],
          correctAnswer: 'departs',
          explanation: 'Lịch tàu chạy theo thời khóa biểu -> departs.'
        },
        {
          id: 'u8_gp3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu lịch trình đúng:',
          correctAnswer: 'The book sale starts at nine tomorrow morning',
          wordsToOrder: ['at', 'book', 'morning', 'nine', 'sale', 'starts', 'The', 'tomorrow'],
          explanation: 'Cấu trúc lịch trình: The book sale starts at nine tomorrow morning.'
        }
      ]
    },

    readingSection: {
      title: 'Online Shopping vs In-Store Shopping Experience',
      passageEn: `Nowadays, consumer shopping habits have evolved significantly with the rise of e-commerce. Online shopping allows customers to compare price tags, read customer reviews, and order items from home with just a few clicks. Furthermore, online platforms often offer attractive discount vouchers during big shopping festivals. However, many people still prefer going to traditional markets or modern shopping malls because they can try on clothes, touch products directly, and practice bargaining with shop owners. Being a smart shopper means managing your budget well and avoiding impulsive purchases.`,
      passageVi: `Ngày nay, thói quen mua sắm của người tiêu dùng đã phát triển đáng kể với sự gia tăng của thương mại điện tử. Mua sắm trực tuyến cho phép khách hàng so sánh nhãn giá, đọc đánh giá của người mua và đặt hàng ngay tại nhà chỉ với vài cú nhấp chuột. Hơn nữa, các nền tảng trực tuyến thường cung cấp các phiếu giảm giá hấp dẫn trong các dịp lễ hội mua sắm lớn. Tuy nhiên, nhiều người vẫn thích đến các chợ truyền thống hoặc trung tâm thương mại hiện đại vì họ có thể thử quần áo, chạm trực tiếp vào sản phẩm và thực hành mặc cả với chủ tiệm. Trở thành một người mua sắm thông minh có nghĩa là quản lý tốt ngân sách của bạn và tránh mua sắm bốc đồng.`,
      wordCount: 92,
      questions: [
        {
          id: 'u8_rq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What is a major advantage of online shopping mentioned in the text?',
          options: ['Comparing price tags and ordering from home', 'Tasting food in advance', 'Running on paddy fields', 'Making crafts'],
          correctAnswer: 'Comparing price tags and ordering from home',
          explanation: 'Dẫn chứng: "...compare price tags, read customer reviews, and order items from home..."'
        },
        {
          id: 'u8_rq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Why do many people still prefer in-store shopping?',
          options: ['They can try on clothes and touch products directly', 'It is always free', 'Stores are open 24/7 everywhere', 'To sleep'],
          correctAnswer: 'They can try on clothes and touch products directly',
          explanation: 'Dẫn chứng: "...because they can try on clothes, touch products directly..."'
        },
        {
          id: 'u8_rq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What does being a smart shopper mean?',
          options: ['Managing budget well and avoiding impulsive buying', 'Buying everything on sale', 'Borrowing money to shop', 'Refusing to buy anything'],
          correctAnswer: 'Managing budget well and avoiding impulsive buying',
          explanation: 'Dẫn chứng: "...managing your budget well and avoiding impulsive purchases."'
        }
      ]
    },

    listeningSection: {
      title: 'Hội thoại: Shopping at the Weekend Night Market',
      description: 'Lắng nghe cuộc đối thoại giữa Trang và Tom khi dạo chơi và mua sắm tại chợ đêm và trả lời các câu hỏi trắc nghiệm A/B/C/D.',
      dialogue: [
        { speaker: 'Tom', text: 'Trang, the weekend night market is so crowded and full of dazzling colorful stalls!', textVi: 'Trang ơi, chợ đêm cuối tuần đông đúc và tràn ngập những gian hàng rực rỡ sắc màu quá!', avatarEmoji: '👦' },
        { speaker: 'Trang', text: 'Yes, Tom! You can find everything from handmade scarves to delicious local street food here.', textVi: 'Đúng vậy Tom! Cậu có thể tìm thấy mọi thứ từ khăn choàng thủ công đến các món ăn đường phố địa phương thơm ngon.', avatarEmoji: '👧' },
        { speaker: 'Tom', text: 'I really love this bamboo dragonfly souvenir. Is the price fixed, or can I bargain?', textVi: 'Mình cực kỳ thích món quà lưu niệm chuồn chuồn tre này. Giá này là cố định hay mình có thể mặc cả được?', avatarEmoji: '👦' },
        { speaker: 'Trang', text: 'At traditional open markets, you can politely bargain with sellers for a friendlier price.', textVi: 'Tại các khu chợ truyền thống, cậu có thể lịch sự trả giá với người bán để có mức giá ưu đãi hơn.', avatarEmoji: '👧' },
        { speaker: 'Tom', text: 'Awesome! The shopkeeper agreed to give me a 20% discount because I bought two dragonflies.', textVi: 'Tuyệt quá! Cô chủ quán đã đồng ý giảm giá 20% vì mình mua hai con chuồn chuồn tre.', avatarEmoji: '👦' }
      ],
      questions: [
        {
          id: 'u8_lq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What souvenir does Tom want to buy at the night market?',
          options: ['A bamboo dragonfly', 'A silk dress', 'A leather shoe', 'A smartphone'],
          correctAnswer: 'A bamboo dragonfly',
          explanation: 'Dẫn chứng trong bài nghe: Tom nói "I really love this bamboo dragonfly souvenir."'
        },
        {
          id: 'u8_lq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What advice does Trang give about shopping at traditional open markets?',
          options: [
            'Politely bargain with sellers for a friendlier price',
            'Never talk to shopkeepers',
            'Only pay in foreign currencies',
            'Prices are strictly fixed like in luxury malls'
          ],
          correctAnswer: 'Politely bargain with sellers for a friendlier price',
          explanation: 'Dẫn chứng trong bài nghe: Trang nói "...you can politely bargain with sellers for a friendlier price."'
        },
        {
          id: 'u8_lq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'How much discount did Tom get for buying two dragonflies?',
          options: ['20% discount', '50% discount', 'No discount', 'Free of charge'],
          correctAnswer: '20% discount',
          explanation: 'Dẫn chứng trong bài nghe: Tom nói "...agreed to give me a 20% discount because I bought two dragonflies."'
        }
      ]
    },

    sentenceSection: {
      title: 'Luyện tập Thì Hiện tại đơn lịch trình & Mua sắm',
      instruction: 'Chọn thì chính xác của động từ cho các lịch trình mua sắm.',
      questions: [
        {
          id: 'u8_sq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'The summer clearance fair ______ (open) on June 1st.',
          options: ['opens', 'will open', 'is opening', 'opened'],
          correctAnswer: 'opens',
          explanation: 'Lịch trình sự kiện cố định dùng Hiện tại đơn -> opens.'
        },
        {
          id: 'u8_sq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What time ______ the department store ______ (close) on weekends?',
          options: ['does / close', 'will / close', 'is / closing', 'did / close'],
          correctAnswer: 'does / close',
          explanation: 'Hiện tại đơn câu hỏi lịch trình: What time does the department store close?'
        },
        {
          id: 'u8_sq3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu:',
          correctAnswer: 'Always check the price tag before you buy goods',
          wordsToOrder: ['Always', 'before', 'buy', 'check', 'goods', 'price', 'tag', 'the', 'you'],
          explanation: 'Cấu trúc mệnh lệnh: Always check the price tag before you buy goods.'
        }
      ]
    },

    writingSection: {
      title: 'Viết đoạn văn về Thói quen Mua sắm Thông minh',
      prompt: 'Write a paragraph (50 - 80 words) about your shopping habits and tips for being a smart consumer.',
      promptVi: 'Viết đoạn văn (50 - 80 từ) chia sẻ về thói quen mua sắm của em và những lời khuyên để trở thành người tiêu dùng thông thái.',
      targetWords: 68,
      suggestedKeywords: ['shopping', 'discount', 'budget', 'price tag', 'smart consumer', 'compare prices'],
      suggestedStructures: [
        'When I go shopping, I always try to be a smart consumer by...',
        'Before purchasing anything, I check the price tag and...',
        'I also wait for discount seasons to...',
        'Managing my pocket money helps me...'
      ],
      guide: 'Chia sẻ cách lập danh sách trước khi mua sắm, so sánh giá, không mua theo cảm tính và tiết kiệm tiền.',
      sampleEssay: 'I always try to be a smart shopper whenever I buy clothes or school supplies. Before going to the store, I make a shopping list to avoid buying unnecessary items. I always check the price tags carefully and compare prices between different shops. During big holiday sales, I look for discount vouchers to save money. By managing my budget wisely, I can buy useful items without wasting my pocket money.'
    },

    gameSection: {
      gameType: 'WORD_MATCH',
      title: 'Ghép Thẻ Mua Sắm Siêu Tốc 🛍️',
      description: 'Nối đúng các thuật ngữ mua sắm và câu lịch trình để nhận thưởng 100 điểm!',
      pairs: [
        { id: 'p1', left: 'Bargain', right: 'Mặc cả, trả giá' },
        { id: 'p2', left: 'Price tag', right: 'Mác giá, nhãn giá' },
        { id: 'p3', left: 'Discount', right: 'Giảm giá, chiết khấu' },
        { id: 'p4', left: 'Shopaholic', right: 'Người nghiện mua sắm' }
      ],
      gameQuestions: [
        {
          id: 'u8_gq1',
          type: 'MULTIPLE_CHOICE',
          prompt: '🛍️ Thì nào được dùng để nói về lịch trình tàu xe, giờ mở cửa cố định?',
          options: ['Hiện tại đơn', 'Quá khứ đơn', 'Tương lai tiếp diễn', 'Hiện tại hoàn thành'],
          correctAnswer: 'Hiện tại đơn',
          explanation: 'Hiện tại đơn diễn tả lịch trình cố định trong tương lai.'
        },
        {
          id: 'u8_gq2',
          type: 'MULTIPLE_CHOICE',
          prompt: '🛍️ "Price tag" nghĩa là gì?',
          options: ['Nhãn ghi giá tiền', 'Túi vải', 'Máy tính tiền', 'Thẻ thành viên'],
          correctAnswer: 'Nhãn ghi giá tiền',
          explanation: 'Price tag = Nhãn giá dán trên hàng hóa.'
        }
      ]
    }
  }
];
