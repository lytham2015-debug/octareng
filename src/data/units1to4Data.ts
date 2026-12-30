import { UnitTopicComprehensive } from '../types';

export const UNITS_1_TO_4: UnitTopicComprehensive[] = [
  // ================= UNIT 1 =================
  {
    id: 1,
    number: 1,
    title: 'Leisure time',
    titleVi: 'Thời gian rảnh rỗi',
    topic: 'Hobbies & Free-time Activities',
    description: 'Khám phá các hoạt động giải trí lành mạnh và làm chủ cấu trúc động từ chỉ sự yêu thích (Verbs of liking + V-ing).',
    icon: '⚽',
    color: '#EC4899',

    vocabularySection: {
      title: 'Từ vựng chủ đề Thời gian rảnh rỗi',
      words: [
        {
          id: 'u1_v1',
          word: 'origami',
          phonetic: '/ˌɒr.ɪˈɡɑː.mi/',
          partOfSpeech: 'noun',
          meaning: 'nghệ thuật gấp giấy Nhật Bản',
          exampleEn: 'My sister spends her leisure time folding origami cranes.',
          exampleVi: 'Chị gái tôi dành thời gian rảnh để gấp hạc giấy origami.'
        },
        {
          id: 'u1_v2',
          word: 'craft kit',
          phonetic: '/krɑːft kɪt/',
          partOfSpeech: 'noun',
          meaning: 'bộ dụng cụ làm đồ thủ công',
          exampleEn: 'She received a DIY craft kit to make jewelry.',
          exampleVi: 'Cô ấy đã nhận được một bộ dụng cụ thủ công để làm trang sức.'
        },
        {
          id: 'u1_v3',
          word: 'knitting',
          phonetic: '/ˈnɪt.ɪŋ/',
          partOfSpeech: 'noun',
          meaning: 'việc đan len',
          exampleEn: 'Knitting helps improve concentration and patience.',
          exampleVi: 'Đan len giúp cải thiện sự tập trung và tính kiên nhẫn.'
        },
        {
          id: 'u1_v4',
          word: 'surfing the net',
          phonetic: '/ˈsɜː.fɪŋ ðə net/',
          partOfSpeech: 'phrase',
          meaning: 'lướt mạng Internet',
          exampleEn: 'Teenagers shouldn\'t spend too much time surfing the net.',
          exampleVi: 'Thanh thiếu niên không nên dành quá nhiều thời gian lướt mạng.'
        },
        {
          id: 'u1_v5',
          word: 'hang out',
          phonetic: '/hæŋ aʊt/',
          partOfSpeech: 'phrasal verb',
          meaning: 'đi chơi, tụ tập bạn bè',
          exampleEn: 'They usually hang out at the school garden on weekends.',
          exampleVi: 'Họ thường tụ tập đi chơi ở vườn trường vào cuối tuần.'
        }
      ],
      practiceQuestions: [
        {
          id: 'u1_vp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ nào dưới đây có nghĩa là "nghệ thuật gấp giấy truyền thống của Nhật Bản"?',
          options: ['Origami', 'Knitting', 'Craft kit', 'Painting'],
          correctAnswer: 'Origami',
          explanation: 'Origami là nghệ thuật gấp giấy truyền thống nổi tiếng của Nhật Bản.'
        },
        {
          id: 'u1_vp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chọn cụm từ tiếng Anh thích hợp có nghĩa là "bộ dụng cụ làm đồ thủ công":',
          options: ['Tool box', 'Craft kit', 'Medical kit', 'School bag'],
          correctAnswer: 'Craft kit',
          explanation: 'Craft kit là bộ dụng cụ làm đồ thủ công DIY (bao gồm giấy, hạt cườm, kéo, keo dán...).'
        },
        {
          id: 'u1_vp3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Điền từ thích hợp: "After finishing all homework, Minh loves ______ with his close friends at the park."',
          options: ['hanging out', 'hangs out', 'hung out', 'to hanging out'],
          correctAnswer: 'hanging out',
          explanation: 'Cụm từ "hang out" (đi chơi, tụ tập) đi sau động từ "love" được chia ở dạng V-ing -> hanging out.'
        },
        {
          id: 'u1_vp4',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Thành ngữ nào chỉ người lười biếng, chỉ thích nằm/ngồi một chỗ xem tivi hoặc lướt điện thoại cả ngày?',
          options: ['A couch potato', 'A bookworm', 'An athlete', 'A volunteer'],
          correctAnswer: 'A couch potato',
          explanation: 'Thành ngữ "a couch potato" trong tiếng Anh chỉ người lười vận động, dành quá nhiều thời gian ngồi xem tivi/màn hình.'
        },
        {
          id: 'u1_vp5',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Cụm từ viết tắt nào mang nghĩa là "tự tay làm đồ thủ công/sửa chữa tại nhà" (Do-It-Yourself)?',
          options: ['DIY', 'IT', 'AI', 'PE'],
          correctAnswer: 'DIY',
          explanation: 'DIY là viết tắt của "Do-It-Yourself" - phong trào tự tay sáng tạo và làm các sản phẩm thủ công.'
        }
      ]
    },

    grammarSection: {
      title: 'Động từ chỉ sự yêu thích (Verbs of Liking / Disliking)',
      rules: [
        {
          id: 'u1_g1',
          title: 'Cấu trúc Verbs of liking + V-ing / To-infinitive',
          explanation: 'Các động từ chỉ sở thích: love, like, enjoy, fancy, adore, prefer + V-ing. Các động từ chỉ sự không thích: dislike, hate, detest + V-ing.',
          formula: 'S + love / like / enjoy / fancy / detest + V-ing',
          examples: [
            { en: 'She enjoys making DIY paper flowers.', vi: 'Cô ấy thích làm hoa giấy thủ công.' },
            { en: 'Nam detests washing the dishes after dinner.', vi: 'Nam rất ghét rửa bát sau bữa tối.' }
          ],
          note: 'Lưu ý: "fancy", "enjoy", "detest" luôn luôn đi với V-ing (không dùng to-V).'
        }
      ],
      practiceQuestions: [
        {
          id: 'u1_gp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chia động từ: My brother fancies ______ (play) video games on Sunday mornings.',
          options: ['playing', 'to play', 'play', 'plays'],
          correctAnswer: 'playing',
          explanation: 'Động từ "fancy" luôn luôn đi với danh động từ V-ing (fancy + V-ing) -> playing.'
        },
        {
          id: 'u1_gp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Lan detests ______ up early in the cold winter morning.',
          options: ['getting', 'get', 'to get', 'got'],
          correctAnswer: 'getting',
          explanation: 'Sau động từ "detest" (cực kỳ ghét) bắt buộc dùng V-ing -> getting.'
        },
        {
          id: 'u1_gp3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chọn giới từ chính xác: "Linh is very fond ______ knitting warm woolen scarves for her family."',
          options: ['of', 'on', 'in', 'at'],
          correctAnswer: 'of',
          explanation: 'Cấu trúc chỉ sự yêu thích: be fond of + V-ing / noun (rất thích làm điều gì).'
        },
        {
          id: 'u1_gp4',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chọn câu viết đúng cấu trúc ngữ pháp so sánh sở thích:',
          options: [
            'Tim prefers playing badminton to playing football.',
            'Tim prefers play badminton than football.',
            'Tim prefer to play badminton to playing football.',
            'Tim prefers playing badminton than to play football.'
          ],
          correctAnswer: 'Tim prefers playing badminton to playing football.',
          explanation: 'Cấu trúc so sánh sở thích: prefer + V-ing + TO + V-ing (thích làm việc này hơn việc kia).'
        },
        {
          id: 'u1_gp5',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
          correctAnswer: 'I adore doing DIY crafts with my sister',
          wordsToOrder: ['adore', 'I', 'crafts', 'DIY', 'doing', 'my', 'sister', 'with'],
          explanation: 'Cấu trúc chuẩn: S + adore + V-ing + with someone (Tôi rất thích làm đồ thủ công DIY cùng chị gái).'
        }
      ]
    },

    readingSection: {
      title: 'Teenagers and Modern Leisure Activities',
      passageEn: `Today, teenagers have various leisure activities to enjoy after stressful school hours. Many students are into indoor activities like doing DIY projects, making origami, or playing chess to boost their creativity. Meanwhile, other teens fancy outdoor sports such as cycling, football, and skateboarding to stay physically fit. In addition, surfing social media is also popular, but experts advise students to balance screen time with active hobbies to protect their health. Spending free time meaningfully in sports and craft clubs not only relieves stress but also strengthens friendships among classmates.`,
      passageVi: `Ngày nay, thanh thiếu niên có nhiều hoạt động giải trí đa dạng sau những giờ học căng thẳng. Nhiều bạn thích các hoạt động trong nhà như làm đồ thủ công DIY, gấp giấy origami, hoặc chơi cờ vua để phát triển sự sáng tạo. Trong khi đó, những bạn khác lại thích các môn thể thao ngoài trời như đạp xe, đá bóng và trượt ván để rèn luyện sức khỏe. Ngoài ra, lướt mạng xã hội cũng rất phổ biến, nhưng các chuyên gia khuyên học sinh nên cân bằng thời gian sử dụng màn hình với các sở thích vận động để bảo vệ sức khỏe. Dành thời gian rảnh rỗi một cách ý nghĩa trong các câu lạc bộ thể thao và thủ công không chỉ giúp giải tỏa căng thẳng mà còn thắt chặt tình bạn giữa các bạn cùng lớp.`,
      wordCount: 92,
      questions: [
        {
          id: 'u1_rq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Why do many students enjoy indoor activities like DIY projects or chess?',
          options: ['To boost their creativity', 'To waste free time', 'To stay up late', 'To avoid homework'],
          correctAnswer: 'To boost their creativity',
          explanation: 'Dẫn chứng trong bài đọc: "...playing chess to boost their creativity."'
        },
        {
          id: 'u1_rq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Which outdoor sports are mentioned in the passage?',
          options: ['Cycling, football, and skateboarding', 'Swimming, tennis, and golf', 'Origami and knitting', 'Gaming and watching movies'],
          correctAnswer: 'Cycling, football, and skateboarding',
          explanation: 'Dẫn chứng trong bài đọc: "...outdoor sports such as cycling, football, and skateboarding to stay physically fit."'
        },
        {
          id: 'u1_rq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What do health experts advise students regarding social media and screen time?',
          options: ['Balance screen time with active hobbies', 'Stop using computers completely', 'Play video games 10 hours a day', 'Only do origami alone'],
          correctAnswer: 'Balance screen time with active hobbies',
          explanation: 'Dẫn chứng trong bài đọc: "...experts advise students to balance screen time with active hobbies to protect their health."'
        },
        {
          id: 'u1_rq4',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What does the phrase "stay physically fit" in the passage mean?',
          options: [
            'Keep healthy and in good physical condition',
            'Spend all day resting on the sofa',
            'Become sleepy and tired during school',
            'Gain weight very quickly'
          ],
          correctAnswer: 'Keep healthy and in good physical condition',
          explanation: 'Cụm từ "stay physically fit" có nghĩa là giữ gìn thể lực khỏe khoắn, vóc dáng cân đối và dẻo dai.'
        },
        {
          id: 'u1_rq5',
          type: 'MULTIPLE_CHOICE',
          prompt: 'According to the passage, what is a social benefit of participating in sports and craft clubs?',
          options: [
            'It strengthens friendships among classmates',
            'It makes students lose contact with friends',
            'It causes more stress and anxiety',
            'It replaces all school exams'
          ],
          correctAnswer: 'It strengthens friendships among classmates',
          explanation: 'Dẫn chứng trong bài đọc: "...not only relieves stress but also strengthens friendships among classmates."'
        }
      ]
    },

    listeningSection: {
      title: 'Hội thoại: Leisure Time & Creative Hobbies',
      description: 'Lắng nghe toàn bộ đoạn hội thoại giữa Mai và Phong về các hoạt động giải trí lành mạnh (DIY, thể thao ngoài trời và giảm thời gian dùng mạng xã hội), sau đó trả lời các câu hỏi trắc nghiệm A/B/C/D.',
      dialogue: [
        { speaker: 'Mai', text: 'Hi Phong! What do you usually like doing in your free time on weekends?', textVi: 'Chào Phong! Cậu thường thích làm gì vào thời gian rảnh rỗi cuối tuần?', avatarEmoji: '👧' },
        { speaker: 'Phong', text: 'Hello Mai! I used to spend hours surfing social media, but now I prefer doing DIY crafts and building wooden model planes.', textVi: 'Chào Mai! Mình từng dành hàng giờ lướt mạng xã hội, nhưng giờ mình thích làm đồ thủ công DIY và lắp ráp mô hình máy bay gỗ hơn.', avatarEmoji: '👦' },
        { speaker: 'Mai', text: 'That sounds so creative and fun! How did you get into making DIY models?', textVi: 'Nghe sáng tạo và thú vị quá! Làm sao mà cậu bắt đầu thích làm mô hình DIY thế?', avatarEmoji: '👧' },
        { speaker: 'Phong', text: 'My uncle gave me a craft kit on my birthday. Building models helps me improve my patience and keeps me away from phone screens.', textVi: 'Chú của mình đã tặng mình một bộ dụng cụ thủ công vào ngày sinh nhật. Việc lắp mô hình giúp mình rèn luyện tính kiên nhẫn và tránh xa màn hình điện thoại.', avatarEmoji: '👦' },
        { speaker: 'Mai', text: 'That is so true. Too much screen time often makes our eyes tired. I love doing outdoor leisure activities like badminton and cycling in the park.', textVi: 'Đúng vậy luôn. Dùng màn hình quá nhiều thường làm mắt chúng mình mỏi. Mình thích các hoạt động giải trí ngoài trời như chơi cầu lông và đạp xe trong công viên.', avatarEmoji: '👧' },
        { speaker: 'Phong', text: 'Great choice! Outdoor physical activities keep us healthy and energetic. Do you want to go cycling together this Sunday morning?', textVi: 'Lựa chọn tuyệt vời! Hoạt động thể chất ngoài trời giúp chúng mình khỏe khoắn và tràn đầy năng lượng. Sáng Chủ nhật này cậu có muốn cùng đi đạp xe không?', avatarEmoji: '👦' },
        { speaker: 'Mai', text: 'I would love to! Let us meet in front of the town library at 8:00 AM.', textVi: 'Mình rất thích! Hẹn gặp nhau trước thư viện thị trấn lúc 8:00 sáng nhé.', avatarEmoji: '👧' }
      ],
      questions: [
        {
          id: 'u1_lq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What did Phong use to do during his free time before doing DIY crafts?',
          options: [
            'He spent hours surfing social media',
            'He played professional basketball',
            'He watched cartoons all night',
            'He practiced playing the piano'
          ],
          correctAnswer: 'He spent hours surfing social media',
          explanation: 'Dẫn chứng trong bài nghe: Phong nói "I used to spend hours surfing social media, but now I prefer doing DIY crafts..."'
        },
        {
          id: 'u1_lq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Who gave Phong the craft kit on his birthday?',
          options: [
            'His uncle',
            'His teacher',
            'His classmate Mai',
            'His older brother'
          ],
          correctAnswer: 'His uncle',
          explanation: 'Dẫn chứng trong bài nghe: Phong chia sẻ "My uncle gave me a craft kit on my birthday."'
        },
        {
          id: 'u1_lq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'According to Phong, how does building DIY models help him?',
          options: [
            'It improves his patience and keeps him away from phone screens',
            'It helps him learn how to fly a real airplane',
            'It makes him become famous online',
            'It helps him finish his homework in five minutes'
          ],
          correctAnswer: 'It improves his patience and keeps him away from phone screens',
          explanation: 'Dẫn chứng trong bài nghe: Phong nói "Building models helps me improve my patience and keeps me away from phone screens."'
        },
        {
          id: 'u1_lq4',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What outdoor leisure activities does Mai love doing to stay active?',
          options: [
            'Badminton and cycling in the park',
            'Cooking and sewing at home',
            'Playing video games in her room',
            'Skiing and ice skating'
          ],
          correctAnswer: 'Badminton and cycling in the park',
          explanation: 'Dẫn chứng trong bài nghe: Mai nói "I love doing outdoor leisure activities like badminton and cycling in the park."'
        },
        {
          id: 'u1_lq5',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Where and at what time will Mai and Phong meet on Sunday morning?',
          options: [
            'In front of the town library at 8:00 AM',
            'At the central school gate at 3:30 PM',
            'Inside the amusement park at 10:00 AM',
            'At Phong\'s house at 7:00 AM'
          ],
          correctAnswer: 'In front of the town library at 8:00 AM',
          explanation: 'Dẫn chứng trong bài nghe: Mai chốt lịch "Let us meet in front of the town library at 8:00 AM."'
        }
      ]
    },

    sentenceSection: {
      title: 'Hoàn thành câu & Chia động từ',
      instruction: 'Điền từ hoặc sắp xếp từ thích hợp để hoàn thành câu chuẩn ngữ pháp.',
      questions: [
        {
          id: 'u1_sq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Hoàn thành câu: Mai prefers ______ (read) comic books to ______ (watch) TV.',
          options: ['reading / watching', 'to read / watch', 'read / watching', 'reading / watch'],
          correctAnswer: 'reading / watching',
          explanation: 'Cấu trúc: prefer V-ing to V-ing (thích làm cái gì hơn cái gì).'
        },
        {
          id: 'u1_sq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Hoàn thành câu: We are keen ______ joining the school photography and DIY craft club.',
          options: ['on', 'in', 'at', 'about'],
          correctAnswer: 'on',
          explanation: 'Cụm tính từ đi với giới từ: be keen on + V-ing (hăng hái, đam mê việc gì).'
        },
        {
          id: 'u1_sq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chọn dạng đúng của động từ: "Does your younger brother fancy ______ (build) Lego models?"',
          options: ['building', 'to build', 'build', 'built'],
          correctAnswer: 'building',
          explanation: 'Sau động từ fancy luôn chia ở dạng V-ing -> building.'
        },
        {
          id: 'u1_sq4',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Điền cụm từ thích hợp: "Minh is ______ on playing the guitar; he practices it every afternoon."',
          options: ['hooked', 'fond', 'interested', 'crazy'],
          correctAnswer: 'hooked',
          explanation: 'Cụm từ "be hooked on something" mang nghĩa say mê, nghiện một sở thích lành mạnh nào đó.'
        },
        {
          id: 'u1_sq5',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
          correctAnswer: 'She loves spending her free time in the garden',
          wordsToOrder: ['free', 'garden', 'her', 'in', 'loves', 'She', 'spending', 'the', 'time'],
          explanation: 'Cấu trúc câu: S + love + spending + time + place.'
        }
      ]
    },

    writingSection: {
      title: 'Viết đoạn văn về hoạt động giải trí yêu thích',
      prompt: 'Write a short paragraph (50 - 80 words) about your favorite leisure activity.',
      promptVi: 'Viết một đoạn văn ngắn (50 - 80 từ) về hoạt động giải trí yêu thích của em trong thời gian rảnh rỗi.',
      targetWords: 65,
      suggestedKeywords: ['leisure time', 'fancy', 'enjoy', 'relieve stress', 'creativity', 'with friends'],
      suggestedStructures: [
        'In my free time, I really enjoy...',
        'It helps me relax and...',
        'I usually do this activity with...',
        'I feel very happy because...'
      ],
      guide: 'Nêu rõ tên hoạt động, tần suất làm, làm cùng ai, cảm xúc và lợi ích của hoạt động đó.',
      sampleEssay: 'In my leisure time, I really enjoy folding origami and making DIY paper crafts. I often do this on weekends with my younger sister. Making colorful paper animals helps me improve my patience and boost creativity. Moreover, it is a great way to relieve stress after busy school days. I love my hobby very much because it makes me feel joyful and relaxed.'
    },

    gameSection: {
      gameType: 'ROCKET_RACE',
      title: 'Đua Tên Lửa Vui Nhộn: Trùm Giải Trí 🚀',
      description: 'Trả lời nhanh và chính xác các câu hỏi để tăng tốc tên lửa về đích và giành trọn 100 điểm thưởng!',
      gameQuestions: [
        {
          id: 'u1_gq1',
          type: 'MULTIPLE_CHOICE',
          prompt: '🚀 Sau động từ "enjoy" và "fancy", động từ theo sau chia ở dạng nào?',
          options: ['V-ing', 'to V', 'V nguyên thể', 'V-ed'],
          correctAnswer: 'V-ing',
          explanation: 'Sau enjoy và fancy luôn đi với danh động từ V-ing.'
        },
        {
          id: 'u1_gq2',
          type: 'MULTIPLE_CHOICE',
          prompt: '🚀 Động từ "detest" trong tiếng Anh có nghĩa là gì?',
          options: ['Cực kỳ ghét', 'Rất yêu thích', 'Đan len', 'Lướt mạng'],
          correctAnswer: 'Cực kỳ ghét',
          explanation: 'Detest = hate very much (cực kỳ ghét).'
        },
        {
          id: 'u1_gq3',
          type: 'MULTIPLE_CHOICE',
          prompt: '🚀 Cụm từ "be into something" mang ý nghĩa gì?',
          options: ['Rất thích / Đam mê điều gì', 'Rất ghét điều gì', 'Không quan tâm', 'Cảm thấy buồn ngủ'],
          correctAnswer: 'Rất thích / Đam mê điều gì',
          explanation: 'To be into something = to like or be interested in something.'
        },
        {
          id: 'u1_gq4',
          type: 'MULTIPLE_CHOICE',
          prompt: '🚀 Chọn câu viết đúng ngữ pháp tiếng Anh:',
          options: [
            'He loves hanging out with classmates on weekends.',
            'He loves hang out with classmates on weekends.',
            'He fancies to hang out with classmates on weekends.',
            'He detests to wake up early on cold mornings.'
          ],
          correctAnswer: 'He loves hanging out with classmates on weekends.',
          explanation: 'He loves + V-ing -> loves hanging out. Lưu ý: fancy và detest không đi với to-V.'
        },
        {
          id: 'u1_gq5',
          type: 'MULTIPLE_CHOICE',
          prompt: '🚀 Điền từ thích hợp: "Lan is fond ______ making DIY bead bracelets for her best friends."',
          options: ['of', 'on', 'with', 'at'],
          correctAnswer: 'of',
          explanation: 'Cấu trúc: be fond of + V-ing (rất thích làm điều gì).'
        }
      ]
    }
  },

  // ================= UNIT 2 =================
  {
    id: 2,
    number: 2,
    title: 'Life in the countryside',
    titleVi: 'Cuộc sống ở nông thôn',
    topic: 'Rural Life & Nature',
    description: 'Khám phá vẻ đẹp bình yên của làng quê và thành thạo So sánh hơn của trạng từ (Comparative forms of Adverbs).',
    icon: '🌾',
    color: '#10B981',

    vocabularySection: {
      title: 'Từ vựng chủ đề Nông thôn',
      words: [
        {
          id: 'u2_v1',
          word: 'paddy field',
          phonetic: '/ˈpæd.i fiːld/',
          partOfSpeech: 'noun',
          meaning: 'cánh đồng lúa nước',
          exampleEn: 'The golden paddy fields look beautiful during harvest time.',
          exampleVi: 'Những cánh đồng lúa chín vàng trông tuyệt đẹp vào mùa thu hoạch.'
        },
        {
          id: 'u2_v2',
          word: 'harvest time',
          phonetic: '/ˈhɑː.vɪst taɪm/',
          partOfSpeech: 'noun',
          meaning: 'mùa gặt, vụ thu hoạch',
          exampleEn: 'Farmers are very busy during harvest time.',
          exampleVi: 'Những người nông dân rất bận rộn trong vụ thu hoạch.'
        },
        {
          id: 'u2_v3',
          word: 'herd the cattle',
          phonetic: '/hɜːd ðə ˈkæt.əl/',
          partOfSpeech: 'phrase',
          meaning: 'chăn dắt gia súc (trâu, bò)',
          exampleEn: 'Village children often help their parents herd the cattle.',
          exampleVi: 'Trẻ em trong làng thường giúp cha mẹ chăn trâu bò.'
        },
        {
          id: 'u2_v4',
          word: 'hospitable',
          phonetic: '/hɒsˈpɪt.ə.bəl/',
          partOfSpeech: 'adjective',
          meaning: 'hiếu khách, mến khách',
          exampleEn: 'Local villagers are always warm and hospitable to visitors.',
          exampleVi: 'Dân làng địa phương luôn ấm áp và hiếu khách với du khách.'
        },
        {
          id: 'u2_v5',
          word: 'peaceful',
          phonetic: '/ˈpiːs.fəl/',
          partOfSpeech: 'adjective',
          meaning: 'yên bình, thanh bình',
          exampleEn: 'I love the peaceful atmosphere of my hometown.',
          exampleVi: 'Tôi yêu bầu không khí yên bình của quê hương tôi.'
        },
        {
          id: 'u2_v6',
          word: 'combine harvester',
          phonetic: '/kəmˈbaɪn ˈhɑː.vɪ.stər/',
          partOfSpeech: 'noun',
          meaning: 'máy gặt đập liên hợp',
          exampleEn: 'A modern combine harvester works much faster than ten farmers.',
          exampleVi: 'Một chiếc máy gặt đập liên hợp hiện đại làm việc nhanh hơn mười bác nông dân.'
        },
        {
          id: 'u2_v7',
          word: 'vast',
          phonetic: '/vɑːst/',
          partOfSpeech: 'adjective',
          meaning: 'rộng lớn, bao la, bát ngát',
          exampleEn: 'The vast green pastures stretch to the distant horizon.',
          exampleVi: 'Những đồng cỏ xanh bao la trải dài đến tận chân trời xa.'
        },
        {
          id: 'u2_v8',
          word: 'canal',
          phonetic: '/kəˈnæl/',
          partOfSpeech: 'noun',
          meaning: 'kênh đào, kênh rạch dẫn nước',
          exampleEn: 'The village irrigation canal provides water for all crop fields.',
          exampleVi: 'Kênh đào thủy lợi của làng cung cấp nước cho tất cả các cánh đồng hoa màu.'
        },
        {
          id: 'u2_v9',
          word: 'orchard',
          phonetic: '/ˈɔː.tʃəd/',
          partOfSpeech: 'noun',
          meaning: 'vườn cây ăn quả',
          exampleEn: 'My grandfather grows sweet oranges and mangos in his fruit orchard.',
          exampleVi: 'Ông tôi trồng cam ngọt và xoài trong vườn cây ăn quả của mình.'
        },
        {
          id: 'u2_v10',
          word: 'feed the poultry',
          phonetic: '/fiːd ðə ˈpəʊl.tri/',
          partOfSpeech: 'phrase',
          meaning: 'cho gia cầm (gà, vịt) ăn',
          exampleEn: 'Lan usually helps her mother feed the poultry before going to school.',
          exampleVi: 'Lan thường giúp mẹ cho gia cầm ăn trước khi đến trường.'
        }
      ],
      practiceQuestions: [
        {
          id: 'u2_vp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ nào có nghĩa là "cánh đồng lúa"?',
          options: ['Paddy field', 'Orchard', 'Meadow', 'Farmhouse'],
          correctAnswer: 'Paddy field',
          explanation: 'Paddy field là cánh đồng lúa nước.'
        },
        {
          id: 'u2_vp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ "hospitable" đồng nghĩa với nét tính cách nào?',
          options: ['Welcoming and friendly', 'Selfish and quiet', 'Noisy and angry', 'Busy and tired'],
          correctAnswer: 'Welcoming and friendly',
          explanation: 'Hospitable nghĩa là hiếu khách, niềm nở và thân thiện.'
        },
        {
          id: 'u2_vp3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Điền từ: "During ______, farmers work hard from dawn to dusk."',
          options: ['harvest time', 'winter break', 'traffic jam', 'cloudy day'],
          correctAnswer: 'harvest time',
          explanation: 'Harvest time là mùa thu hoạch nông sản.'
        },
        {
          id: 'u2_vp4',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Cụm từ "herd the cattle" có nghĩa là gì?',
          options: ['Chăn dắt gia súc (trâu bò)', 'Cho gia cầm ăn', 'Bắt cá dưới ao', 'Thả diều ngoài đê'],
          correctAnswer: 'Chăn dắt gia súc (trâu bò)',
          explanation: 'Herd the cattle: chăn dắt đàn gia súc (trâu, bò).'
        },
        {
          id: 'u2_vp5',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ nào trái nghĩa với tính từ "peaceful"?',
          options: ['Noisy', 'Quiet', 'Calm', 'Relaxed'],
          correctAnswer: 'Noisy',
          explanation: 'Peaceful (yên bình) đối nghĩa với Noisy (ồn ào).'
        },
        {
          id: 'u2_vp6',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Thiết bị nông nghiệp hiện đại giúp gặt và tuốt lúa nhanh chóng là:',
          options: ['Combine harvester', 'Electric car', 'Microwave', 'Laptop'],
          correctAnswer: 'Combine harvester',
          explanation: 'Combine harvester là máy gặt đập liên hợp.'
        },
        {
          id: 'u2_vp7',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Tính từ "vast" có nghĩa là:',
          options: ['Rộng lớn, bao la', 'Chật chội, nhỏ bé', 'Đông đúc, ồn ào', 'Tối tăm, ẩm ướt'],
          correctAnswer: 'Rộng lớn, bao la',
          explanation: 'Vast: rộng lớn, mênh mông, bát ngát.'
        },
        {
          id: 'u2_vp8',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Khu vườn chuyên canh các loại cây ăn trái được gọi là:',
          options: ['Orchard', 'Paddy field', 'Canal', 'Dike'],
          correctAnswer: 'Orchard',
          explanation: 'Orchard là vườn cây ăn trái.'
        },
        {
          id: 'u2_vp9',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Kênh đào dẫn nước tưới tiêu cho các cánh đồng là:',
          options: ['Canal', 'Road', 'Tunnel', 'Bridge'],
          correctAnswer: 'Canal',
          explanation: 'Canal là kênh rạch, kênh đào thủy lợi.'
        },
        {
          id: 'u2_vp10',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Hành động "cho gia cầm (gà, vịt) ăn" trong tiếng Anh là:',
          options: ['feed the poultry', 'herd the cattle', 'dry the rice', 'catch the fish'],
          correctAnswer: 'feed the poultry',
          explanation: 'Feed the poultry: cho gia cầm ăn.'
        }
      ]
    },

    grammarSection: {
      title: 'So sánh hơn của Trạng từ (Comparative Adverbs)',
      rules: [
        {
          id: 'u2_g1',
          title: 'So sánh hơn của trạng từ ngắn và trạng từ dài',
          explanation: 'Trạng từ ngắn (fast, hard, early, late): thêm -er -> faster, harder, earlier, later. Trạng từ dài kết thúc bằng -ly (fluently, carefully, quietly): thêm "more" -> more fluently, more quietly.',
          formula: 'S1 + V + Adverb-er / more Adverb + than + S2',
          examples: [
            { en: 'A combine harvester works faster than ten farmers.', vi: 'Máy gặt đập liên hợp làm việc nhanh hơn mười người nông dân.' },
            { en: 'People in the countryside live more peacefully than city dwellers.', vi: 'Người ở nông thôn sống yên bình hơn người thành thị.' }
          ],
          note: 'Trường hợp đặc biệt: well -> better, badly -> worse, far -> farther/further.'
        }
      ],
      practiceQuestions: [
        {
          id: 'u2_gp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chia trạng từ: Buffaloes run ______ (slowly) than horses.',
          options: ['more slowly', 'slowlier', 'slowly', 'most slowly'],
          correctAnswer: 'more slowly',
          explanation: 'Slowly là trạng từ 2 âm tiết -> dùng "more slowly".'
        },
        {
          id: 'u2_gp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Farmers in my village work ______ (hard) than before.',
          options: ['harder', 'more hard', 'more hardly', 'hardest'],
          correctAnswer: 'harder',
          explanation: 'Hard là trạng từ ngắn -> so sánh hơn là harder.'
        },
        {
          id: 'u2_gp3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu so sánh hơn đúng:',
          correctAnswer: 'Life in the countryside moves more slowly than in the city',
          wordsToOrder: ['countryside', 'in', 'in', 'Life', 'more', 'moves', 'slowly', 'than', 'the', 'the', 'city'],
          explanation: 'Cấu trúc: Life in the countryside + moves + more slowly + than in the city.'
        }
      ]
    },

    readingSection: {
      title: 'Peaceful Life in My Grandparents\' Village',
      passageEn: `Every summer, I visit my grandparents in a small village in An Giang. The countryside is famous for its vast green paddy fields and fresh air. Life here is much more peaceful than in the crowded city. People wake up early, and children ride bicycles along the riverbanks or help herd the buffaloes. During harvest time, modern combine harvesters help farmers collect rice more quickly. The villagers are extremely hospitable, and I always feel warm whenever I stay here.`,
      passageVi: `Mỗi mùa hè, tôi đều về thăm ông bà tại một ngôi làng nhỏ ở An Giang. Miền quê này nổi tiếng với những cánh đồng lúa xanh bạt ngàn và không khí trong lành. Cuộc sống ở đây yên bình hơn nhiều so với thành phố đông đúc. Mọi người thức dậy sớm, và trẻ em đạp xe dọc theo bờ sông hoặc giúp chăn trâu. Vào mùa gặt, những chiếc máy gặt đập liên hợp hiện đại giúp nông dân thu hoạch lúa nhanh hơn. Dân làng vô cùng hiếu khách, và tôi luôn cảm thấy ấm áp mỗi khi ở đây.`,
      wordCount: 82,
      questions: [
        {
          id: 'u2_rq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Where does the author visit grandparents every summer?',
          options: ['In a small village in An Giang', 'In a big shopping mall', 'In Ha Noi city center', 'In a modern factory'],
          correctAnswer: 'In a small village in An Giang',
          explanation: 'Dẫn chứng: "...visit my grandparents in a small village in An Giang."'
        },
        {
          id: 'u2_rq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'How do modern combine harvesters help farmers?',
          options: ['Collect rice more quickly', 'Make noisy music', 'Herd cattle faster', 'Cook meals'],
          correctAnswer: 'Collect rice more quickly',
          explanation: 'Dẫn chứng: "...help farmers collect rice more quickly."'
        },
        {
          id: 'u2_rq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What is the personality of the villagers?',
          options: ['Extremely hospitable', 'Unfriendly and cold', 'Strict and angry', 'Lazy'],
          correctAnswer: 'Extremely hospitable',
          explanation: 'Dẫn chứng: "The villagers are extremely hospitable..."'
        }
      ]
    },

    listeningSection: {
      title: 'Hội thoại: Life in the Countryside',
      description: 'Lắng nghe cuộc đối thoại giữa Lan và Peter về cuộc sống thanh bình ở vùng nông thôn và trả lời các câu hỏi trắc nghiệm A/B/C/D.',
      dialogue: [
        { speaker: 'Peter', text: 'Lan, how was your summer vacation at your grandparents\' village?', textVi: 'Lan ơi, kỳ nghỉ hè ở quê ông bà của cậu thế nào?', avatarEmoji: '👦' },
        { speaker: 'Lan', text: 'It was wonderful, Peter! The air was so fresh, and I helped my cousins feed the ducks and herd buffaloes.', textVi: 'Tuyệt vời lắm Peter! Không khí rất trong lành, và mình đã giúp các anh chị em họ cho vịt ăn và chăn trâu.', avatarEmoji: '👧' },
        { speaker: 'Peter', text: 'Was it boring without modern video games or fast internet?', textVi: 'Không có trò chơi điện tử hay mạng internet nhanh thì có chán không cậu?', avatarEmoji: '👦' },
        { speaker: 'Lan', text: 'Not at all! We flew kites on the vast dike, swam in the clean canal, and picked ripe mangoes.', textVi: 'Không hề nha! Tụi mình thả diều trên bờ đê rộng lớn, bơi ở con kênh sạch và hái xoài chín.', avatarEmoji: '👧' },
        { speaker: 'Peter', text: 'That sounds so peaceful and fun. I hope I can visit a Vietnamese village someday!', textVi: 'Nghe thanh bình và vui quá. Mình mong một ngày nào đó có thể đến thăm một làng quê Việt Nam!', avatarEmoji: '👦' }
      ],
      questions: [
        {
          id: 'u2_lq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What animals did Lan help feed and herd in the village?',
          options: ['Ducks and buffaloes', 'Lions and tigers', 'Elephants and horses', 'Sheep and camels'],
          correctAnswer: 'Ducks and buffaloes',
          explanation: 'Dẫn chứng trong bài nghe: Lan nói "...helped my cousins feed the ducks and herd buffaloes."'
        },
        {
          id: 'u2_lq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Where did Lan and her cousins fly kites?',
          options: ['On the vast dike', 'On the roof of the house', 'In the classroom', 'Inside a supermarket'],
          correctAnswer: 'On the vast dike',
          explanation: 'Dẫn chứng trong bài nghe: Lan nói "We flew kites on the vast dike..."'
        },
        {
          id: 'u2_lq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'How did Lan feel about her time in the countryside?',
          options: ['She found it wonderful and exciting', 'She felt bored and lonely', 'She wanted to leave immediately', 'She disliked the fresh air'],
          correctAnswer: 'She found it wonderful and exciting',
          explanation: 'Dẫn chứng trong bài nghe: Lan nói "It was wonderful, Peter!" và "Not at all! We flew kites..."'
        }
      ]
    },

    sentenceSection: {
      title: 'Luyện tập So sánh trạng từ & Hoàn thành câu',
      instruction: 'Chọn đáp án chính xác để hoàn thành các câu so sánh trạng từ nông thôn.',
      questions: [
        {
          id: 'u2_sq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Country children can fly kites ______ (skillfully) than city kids.',
          options: ['more skillfully', 'skillfullier', 'most skillfully', 'skillfully'],
          correctAnswer: 'more skillfully',
          explanation: 'Skillfully là trạng từ dài -> more skillfully.'
        },
        {
          id: 'u2_sq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'My uncle drives ______ (carefully) than my father.',
          options: ['more carefully', 'carefullier', 'careful', 'most carefully'],
          correctAnswer: 'more carefully',
          explanation: 'Carefully là trạng từ dài -> more carefully.'
        },
        {
          id: 'u2_sq3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp các từ thành câu hoàn chỉnh:',
          correctAnswer: 'He speaks English better than his brother',
          wordsToOrder: ['better', 'brother', 'English', 'He', 'his', 'speaks', 'than'],
          explanation: 'So sánh hơn của well là better -> He speaks English better than his brother.'
        }
      ]
    },

    writingSection: {
      title: 'Viết đoạn văn về Cuộc sống ở Nông thôn',
      prompt: 'Write a paragraph (50 - 80 words) about life in the countryside or a memorable trip to a village.',
      promptVi: 'Viết đoạn văn (50 - 80 từ) miêu tả cuộc sống ở nông thôn hoặc chuyến thăm làng quê đáng nhớ của em.',
      targetWords: 70,
      suggestedKeywords: ['countryside', 'paddy field', 'peaceful', 'fresh air', 'hospitable villagers', 'harvest time'],
      suggestedStructures: [
        'Life in the countryside is very peaceful and...',
        'The air is fresher and the environment is...',
        'People live more simply and...',
        'I love visiting the village because...'
      ],
      guide: 'Mô tả phong cảnh (đồng lúa, sông nước), lối sống con người và cảm xúc yêu mến thiên nhiên làng quê.',
      sampleEssay: 'Life in the countryside is peaceful and close to nature. There are vast green paddy fields, fresh air, and open blue skies. In the morning, birds sing sweetly and villagers start their farming day early. The local people are warm, friendly, and hospitable. In the evening, children enjoy flying kites in the gentle breeze. I love the countryside because it brings me calm and happiness.'
    },

    gameSection: {
      gameType: 'WORD_MATCH',
      title: 'Ghép Thẻ Nhanh: Sắc Màu Làng Quê 🌾',
      description: 'Nhanh mắt ghép đúng các từ vựng và câu so sánh trạng từ để ghi điểm tuyệt đối!',
      pairs: [
        { id: 'p1', left: 'Paddy field', right: 'Cánh đồng lúa' },
        { id: 'p2', left: 'Herd the cattle', right: 'Chăn dắt gia súc' },
        { id: 'p3', left: 'Hospitable', right: 'Hiếu khách, mến khách' },
        { id: 'p4', left: 'More quietly', right: 'Yên tĩnh hơn' }
      ],
      gameQuestions: [
        {
          id: 'u2_gq1',
          type: 'MULTIPLE_CHOICE',
          prompt: '🌾 Dạng so sánh hơn của "well" là gì?',
          options: ['better', 'weller', 'more well', 'best'],
          correctAnswer: 'better',
          explanation: 'Well -> better là dạng bất quy tắc.'
        },
        {
          id: 'u2_gq2',
          type: 'MULTIPLE_CHOICE',
          prompt: '🌾 Trạng từ so sánh hơn của "fast" là gì?',
          options: ['faster', 'more fast', 'fastly', 'fastest'],
          correctAnswer: 'faster',
          explanation: 'Fast là trạng từ ngắn -> faster.'
        }
      ]
    }
  },

  // ================= UNIT 3 =================
  {
    id: 3,
    number: 3,
    title: 'Teenagers',
    titleVi: 'Thanh thiếu niên',
    topic: 'School Clubs, Stress & Social Media',
    description: 'Thấu hiểu tâm lý lứa tuổi học trò và làm chủ Câu ghép (Compound sentences) cùng Liên từ nối (Conjunctions).',
    icon: '🎒',
    color: '#8B5CF6',

    vocabularySection: {
      title: 'Từ vựng chủ đề Tuổi Teen',
      words: [
        {
          id: 'u3_v1',
          word: 'peer pressure',
          phonetic: '/pɪər ˈpreʃ.ər/',
          partOfSpeech: 'noun',
          meaning: 'áp lực từ bạn bè cùng trang lứa',
          exampleEn: 'Many teens suffer from peer pressure to get good grades.',
          exampleVi: 'Nhiều bạn trẻ chịu áp lực từ bạn bè cùng trang lứa để đạt điểm cao.'
        },
        {
          id: 'u3_v2',
          word: 'school club',
          phonetic: '/skuːl klʌb/',
          partOfSpeech: 'noun',
          meaning: 'câu lạc bộ trường học',
          exampleEn: 'Joining an arts club helps students develop teamwork skills.',
          exampleVi: 'Tham gia câu lạc bộ mỹ thuật giúp học sinh phát triển kỹ năng làm việc nhóm.'
        },
        {
          id: 'u3_v3',
          word: 'stressful',
          phonetic: '/ˈstres.fəl/',
          partOfSpeech: 'adjective',
          meaning: 'căng thẳng, gây áp lực',
          exampleEn: 'Exam periods can be very stressful for 8th graders.',
          exampleVi: 'Các kỳ thi có thể rất căng thẳng đối với học sinh lớp 8.'
        },
        {
          id: 'u3_v4',
          word: 'browse website',
          phonetic: '/braʊz ˈweb.saɪt/',
          partOfSpeech: 'phrase',
          meaning: 'lướt xem thông tin trên trang web',
          exampleEn: 'Students browse educational websites to find project ideas.',
          exampleVi: 'Học sinh lướt các trang web giáo dục để tìm ý tưởng cho dự án.'
        },
        {
          id: 'u3_v5',
          word: 'forum',
          phonetic: '/ˈfɔː.rəm/',
          partOfSpeech: 'noun',
          meaning: 'diễn đàn trực tuyến thảo luận',
          exampleEn: 'Our class has an online forum to discuss English homework.',
          exampleVi: 'Lớp chúng tôi có diễn đàn trực tuyến để thảo luận bài tập tiếng Anh.'
        },
        {
          id: 'u3_v6',
          word: 'social media',
          phonetic: '/ˌsəʊ.ʃəl ˈmiː.di.ə/',
          partOfSpeech: 'noun',
          meaning: 'mạng xã hội (Facebook, TikTok, v.v.)',
          exampleEn: 'Teenagers shouldn\'t spend too much time scrolling through social media.',
          exampleVi: 'Thanh thiếu niên không nên dành quá nhiều thời gian lướt mạng xã hội.'
        },
        {
          id: 'u3_v7',
          word: 'bully',
          phonetic: '/ˈbʊl.i/',
          partOfSpeech: 'verb / noun',
          meaning: 'bắt nạt bạn bè / kẻ bắt nạt',
          exampleEn: 'Students must speak up if they see anyone trying to bully a classmate.',
          exampleVi: 'Học sinh phải lên tiếng nếu nhìn thấy ai đó cố tình bắt nạt bạn cùng lớp.'
        },
        {
          id: 'u3_v8',
          word: 'expectation',
          phonetic: '/ˌek.spekˈteɪ.ʃən/',
          partOfSpeech: 'noun',
          meaning: 'sự kỳ vọng, mong đợi',
          exampleEn: 'High expectations from parents can create pressure for teenagers.',
          exampleVi: 'Sự kỳ vọng cao từ cha mẹ có thể tạo ra áp lực cho thanh thiếu niên.'
        },
        {
          id: 'u3_v9',
          word: 'guidance counsellor',
          phonetic: '/ˈɡaɪ.dəns ˈkaʊn.səl.ər/',
          partOfSpeech: 'noun',
          meaning: 'chuyên viên tư vấn tâm lý học đường',
          exampleEn: 'The guidance counsellor helps students overcome exam stress and anxiety.',
          exampleVi: 'Chuyên viên tư vấn tâm lý giúp học sinh vượt qua căng thẳng và lo âu thi cử.'
        },
        {
          id: 'u3_v10',
          word: 'teamwork skills',
          phonetic: '/ˈtiːm.wɜːk skɪlz/',
          partOfSpeech: 'noun',
          meaning: 'kỹ năng làm việc nhóm',
          exampleEn: 'Group projects help develop essential teamwork skills.',
          exampleVi: 'Các dự án nhóm giúp phát triển kỹ năng làm việc nhóm thiết yếu.'
        }
      ],
      practiceQuestions: [
        {
          id: 'u3_vp1',
          type: 'MULTIPLE_CHOICE',
          prompt: '"Peer pressure" mang ý nghĩa là gì?',
          options: ['Áp lực từ bạn bè cùng trang lứa', 'Áp lực từ thời tiết', 'Điểm thi cao', 'Hoạt động thể thao'],
          correctAnswer: 'Áp lực từ bạn bè cùng trang lứa',
          explanation: 'Peer pressure = áp lực từ bạn bè cùng lứa tuổi.'
        },
        {
          id: 'u3_vp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ nào chỉ nơi mọi người lên mạng cùng trao đổi, thảo luận ý kiến?',
          options: ['Forum', 'Notebook', 'Library card', 'Paddy field'],
          correctAnswer: 'Forum',
          explanation: 'Forum là diễn đàn thảo luận trực tuyến.'
        },
        {
          id: 'u3_vp3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chọn tính từ: "Studying all night before exams is very ______."',
          options: ['stressful', 'peaceful', 'crafty', 'origami'],
          correctAnswer: 'stressful',
          explanation: 'Stressful = căng thẳng, mệt mỏi.'
        },
        {
          id: 'u3_vp4',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Các nền tảng trực tuyến như Facebook, Instagram được gọi chung là:',
          options: ['Social media', 'Craft kit', 'School club', 'Paddy field'],
          correctAnswer: 'Social media',
          explanation: 'Social media là mạng xã hội.'
        },
        {
          id: 'u3_vp5',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Hành vi "bắt nạt, ức hiếp bạn bè" trong tiếng Anh là:',
          options: ['Bully', 'Praise', 'Support', 'Guide'],
          correctAnswer: 'Bully',
          explanation: 'Bully là bắt nạt, ức hiếp.'
        },
        {
          id: 'u3_vp6',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ "expectation" có nghĩa là:',
          options: ['Sự kỳ vọng, mong đợi', 'Sự thất vọng', 'Sự lười biếng', 'Kỳ nghỉ ngơi'],
          correctAnswer: 'Sự kỳ vọng, mong đợi',
          explanation: 'Expectation: sự kỳ vọng, mong mỏi.'
        },
        {
          id: 'u3_vp7',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Người tư vấn tâm lý và định hướng cho học sinh ở trường là:',
          options: ['Guidance counsellor', 'Tour guide', 'Doctor', 'Pilot'],
          correctAnswer: 'Guidance counsellor',
          explanation: 'Guidance counsellor là chuyên viên tư vấn tâm lý học đường.'
        },
        {
          id: 'u3_vp8',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Cụm từ "browse website" có nghĩa là:',
          options: ['Lướt xem trang web', 'Đọc sách in', 'Viết thư tay', 'Xem tivi'],
          correctAnswer: 'Lướt xem trang web',
          explanation: 'Browse website: lướt xem thông tin trên trang web.'
        },
        {
          id: 'u3_vp9',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Kỹ năng cùng phối hợp làm việc ăn ý với các thành viên trong nhóm là:',
          options: ['Teamwork skills', 'Cooking skills', 'Driving skills', 'Dancing skills'],
          correctAnswer: 'Teamwork skills',
          explanation: 'Teamwork skills: kỹ năng làm việc nhóm.'
        },
        {
          id: 'u3_vp10',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Nơi tập hợp các học sinh có chung sở thích để cùng sinh hoạt là:',
          options: ['School club', 'Market', 'Cinema', 'Hospital'],
          correctAnswer: 'School club',
          explanation: 'School club: câu lạc bộ trường học.'
        }
      ]
    },

    grammarSection: {
      title: 'Câu ghép và Liên từ (Coordinating & Conjunctive Adverbs)',
      rules: [
        {
          id: 'u3_g1',
          title: 'Liên từ đẳng lập (FANBOYS) & Trạng từ liên kết (however, therefore, otherwise)',
          explanation: 'Liên từ kết hợp: and (và), but (nhưng), so (vì vậy), or (hoặc). Trạng từ liên kết: however (tuy nhiên), therefore (do đó), otherwise (nếu không thì). Dấu câu: S1 + V1; however, S2 + V2.',
          formula: 'S1 + V1, and/but/so/or + S2 + V2 | S1 + V1; therefore/however, S2 + V2',
          examples: [
            { en: 'She studied hard, so she passed the English test.', vi: 'Cô ấy đã học chăm chỉ, vì vậy cô ấy đã đỗ bài kiểm tra tiếng Anh.' },
            { en: 'He was tired; however, he finished his project on time.', vi: 'Cậu ấy rất mệt; tuy nhiên, cậu ấy đã hoàn thành dự án đúng hạn.' }
          ]
        }
      ],
      practiceQuestions: [
        {
          id: 'u3_gp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Điền liên từ: Mai felt tired, ______ she tried her best to finish the group presentation.',
          options: ['but', 'so', 'or', 'for'],
          correctAnswer: 'but',
          explanation: 'Hai vế tương phản (mệt mỏi nhưng vẫn cố gắng) -> dùng "but".'
        },
        {
          id: 'u3_gp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'You should manage your time wisely; ______, you will feel overwhelmed by deadlines.',
          options: ['otherwise', 'therefore', 'and', 'so'],
          correctAnswer: 'otherwise',
          explanation: 'Otherwise = nếu không thì (chỉ hậu quả nếu không làm điều trước).'
        },
        {
          id: 'u3_gp3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu ghép hoàn chỉnh:',
          correctAnswer: 'Nam loves music so he joined the arts club',
          wordsToOrder: ['arts', 'club', 'he', 'joined', 'loves', 'music', 'Nam', 'so', 'the'],
          explanation: 'Cấu trúc câu ghép nguyên nhân - kết quả với "so".'
        }
      ]
    },

    readingSection: {
      title: 'School Clubs and Managing Teen Stress',
      passageEn: `Secondary school can be an exciting yet challenging time for many teenagers. Beside daily schoolwork, students often face peer pressure and high expectations from parents. To cope with stress, participating in school clubs is a wonderful solution. For example, joining a sports club helps teens stay energetic and healthy, while music or debate clubs develop confidence and communication skills. Working in a team also teaches students how to make new friends and solve problems together.`,
      passageVi: `Trường trung học cơ sở là khoảng thời gian thú vị nhưng cũng đầy thử thách đối với nhiều bạn thanh thiếu niên. Bên cạnh việc học hàng ngày, học sinh thường phải đối mặt với áp lực từ bạn bè và kỳ vọng cao từ phụ huynh. Để đối phó với căng thẳng, tham gia các câu lạc bộ trường học là một giải pháp tuyệt vời. Ví dụ, tham gia câu lạc bộ thể thao giúp tuổi teen luôn tràn đầy năng lượng và khỏe mạnh, trong khi các câu lạc bộ âm nhạc hoặc tranh biện giúp phát triển sự tự tin và kỹ năng giao tiếp. Làm việc nhóm cũng dạy học sinh cách kết bạn mới và cùng nhau giải quyết vấn đề.`,
      wordCount: 80,
      questions: [
        {
          id: 'u3_rq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What do teenagers often face besides daily schoolwork?',
          options: ['Peer pressure and high expectations', 'Finding a job', 'Building houses', 'Operating machines'],
          correctAnswer: 'Peer pressure and high expectations',
          explanation: 'Dẫn chứng: "...face peer pressure and high expectations from parents."'
        },
        {
          id: 'u3_rq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'How do sports clubs help teenagers?',
          options: ['Stay energetic and healthy', 'Make them sleep all day', 'Avoid homework', 'Spend money'],
          correctAnswer: 'Stay energetic and healthy',
          explanation: 'Dẫn chứng: "...joining a sports club helps teens stay energetic and healthy."'
        },
        {
          id: 'u3_rq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What skills do music or debate clubs develop?',
          options: ['Confidence and communication skills', 'Cooking skills', 'Driving cars', 'Knitting sweaters'],
          correctAnswer: 'Confidence and communication skills',
          explanation: 'Dẫn chứng: "...music or debate clubs develop confidence and communication skills."'
        }
      ]
    },

    listeningSection: {
      title: 'Hội thoại: Managing Teen Stress & School Clubs',
      description: 'Lắng nghe cuộc trò chuyện giữa Minh và cô giáo tư vấn về việc cân bằng học tập và tham gia câu lạc bộ trường học.',
      dialogue: [
        { speaker: 'Minh', text: 'Teacher, I feel a bit overwhelmed with school exams and homework lately.', textVi: 'Thưa cô, dạo này em cảm thấy hơi quá tải với các bài kiểm tra và bài tập về nhà.', avatarEmoji: '👦' },
        { speaker: 'Teacher', text: 'I understand, Minh. It is very common for teenagers to feel stress. How do you spend your free time?', textVi: 'Cô hiểu mà Minh. Việc học sinh cảm thấy áp lực là rất phổ biến. Em thường dành thời gian rảnh làm gì?', avatarEmoji: '👩‍🏫' },
        { speaker: 'Minh', text: 'I usually stay in my room scrolling on social media, but it makes me more tired.', textVi: 'Em thường ở trong phòng lướt mạng xã hội, nhưng nó lại khiến em mệt mỏi hơn.', avatarEmoji: '👦' },
        { speaker: 'Teacher', text: 'Why don\'t you join our school basketball club or the arts workshop? Physical activities and music relieve stress very well.', textVi: 'Sao em không thử tham gia CLB bóng rổ hoặc xưởng nghệ thuật của trường? Vận động thể chất và âm nhạc xả stress rất tốt đấy.', avatarEmoji: '👩‍🏫' },
        { speaker: 'Minh', text: 'Thank you for the advice, teacher! I will sign up for the basketball team today.', textVi: 'Em cảm ơn lời khuyên của cô ạ! Em sẽ đăng ký vào đội bóng rổ hôm nay.', avatarEmoji: '👦' }
      ],
      questions: [
        {
          id: 'u3_lq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What problem is Minh facing?',
          options: ['Feeling stressed with exams and homework', 'Losing his school bag', 'Having no friends', 'Failing a driving test'],
          correctAnswer: 'Feeling stressed with exams and homework',
          explanation: 'Dẫn chứng trong bài nghe: Minh nói "I feel a bit overwhelmed with school exams and homework lately."'
        },
        {
          id: 'u3_lq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What does the teacher suggest Minh do to relieve stress?',
          options: ['Join a school sports club or arts workshop', 'Sleep 15 hours a day', 'Stop going to school', 'Play computer games alone'],
          correctAnswer: 'Join a school sports club or arts workshop',
          explanation: 'Dẫn chứng trong bài nghe: Cô giáo khuyên "Why don\'t you join our school basketball club or the arts workshop?"'
        },
        {
          id: 'u3_lq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Which team does Minh decide to sign up for?',
          options: ['The basketball team', 'The cooking club', 'The chess club', 'The swimming team'],
          correctAnswer: 'The basketball team',
          explanation: 'Dẫn chứng trong bài nghe: Minh nói "I will sign up for the basketball team today."'
        }
      ]
    },

    sentenceSection: {
      title: 'Luyện tập Câu ghép & Liên từ nối',
      instruction: 'Chọn từ nối chính xác để liên kết hai mệnh đề.',
      questions: [
        {
          id: 'u3_sq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'He likes playing sports, ______ his brother prefers reading books.',
          options: ['while', 'so', 'because', 'for'],
          correctAnswer: 'while',
          explanation: 'While / but diễn tả sự đối lập giữa hai đối tượng.'
        },
        {
          id: 'u3_sq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Lan was sick; ______, she could not attend the science club meeting.',
          options: ['therefore', 'however', 'otherwise', 'but'],
          correctAnswer: 'therefore',
          explanation: 'Therefore = vì vậy, do đó (kết quả của việc bị ốm).'
        },
        {
          id: 'u3_sq3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu hoàn chỉnh:',
          correctAnswer: 'Join the club or you will miss the fun',
          wordsToOrder: ['club', 'fun', 'Join', 'miss', 'or', 'the', 'the', 'will', 'you'],
          explanation: 'Cấu trúc mệnh lệnh + or + S + will V.'
        }
      ]
    },

    writingSection: {
      title: 'Viết đoạn văn về Câu lạc bộ học đường hoặc Quản lý Stress',
      prompt: 'Write a paragraph (50 - 80 words) about your favorite school club or how you reduce stress after school.',
      promptVi: 'Viết đoạn văn (50 - 80 từ) về câu lạc bộ trường học em yêu thích hoặc cách em giảm căng thẳng sau giờ học.',
      targetWords: 68,
      suggestedKeywords: ['school club', 'peer pressure', 'stress', 'relax', 'teamwork', 'confidence'],
      suggestedStructures: [
        'Being a teenager has both fun and...',
        'To reduce stress after classes, I usually...',
        'I am an active member of...',
        'It helps me gain confidence and...'
      ],
      guide: 'Nêu câu lạc bộ tham gia hoặc cách giải tỏa stress, lợi ích đối với bản thân và thông điệp tích cực.',
      sampleEssay: 'As an 8th-grade student, I sometimes feel stressed because of tests and homework. To reduce stress, I joined our school English speaking club. We meet every Thursday to play word games, debate interesting topics, and practice conversations. This club not only helps me improve my English pronunciation but also allows me to make wonderful friends. Joining this club makes my school life joyful and exciting.'
    },

    gameSection: {
      gameType: 'STAR_CATCHER',
      title: 'Thử Thách Bắt Sao: Tuổi Teen Thông Thái ⭐',
      description: 'Bắt đúng các ngôi sao câu ghép và liên từ nối để thu thập 100 điểm thưởng!',
      gameQuestions: [
        {
          id: 'u3_gq1',
          type: 'MULTIPLE_CHOICE',
          prompt: '⭐ Từ nối nào mang nghĩa "tuy nhiên"?',
          options: ['however', 'therefore', 'otherwise', 'because'],
          correctAnswer: 'however',
          explanation: 'However = tuy nhiên.'
        },
        {
          id: 'u3_gq2',
          type: 'MULTIPLE_CHOICE',
          prompt: '⭐ Chọn câu ghép đúng ngữ pháp:',
          options: [
            'She was tired, but she finished her homework.',
            'She was tired, because she finished homework.',
            'She was tired so she but happy.',
            'She tired however happy.'
          ],
          correctAnswer: 'She was tired, but she finished her homework.',
          explanation: 'Liên từ "but" nối 2 mệnh đề tương phản.'
        }
      ]
    }
  },

  // ================= UNIT 4 =================
  {
    id: 4,
    number: 4,
    title: 'Ethnic groups of Viet Nam',
    titleVi: 'Các dân tộc Việt Nam',
    topic: 'Culture, Traditions & Costumes',
    description: 'Tìm hiểu nét văn hóa đặc sắc của 54 dân tộc anh em và nắm vững Các loại câu hỏi (Yes/No & Wh-questions).',
    icon: '🏮',
    color: '#F59E0B',

    vocabularySection: {
      title: 'Từ vựng chủ đề Dân tộc Việt Nam',
      words: [
        {
          id: 'u4_v1',
          word: 'stilt house',
          phonetic: '/stɪlt haʊs/',
          partOfSpeech: 'noun',
          meaning: 'nhà sàn truyền thống',
          exampleEn: 'Many ethnic minority groups live in traditional stilt houses.',
          exampleVi: 'Nhiều dân tộc thiểu số sống trong những ngôi nhà sàn truyền thống.'
        },
        {
          id: 'u4_v2',
          word: 'terraced field',
          phonetic: '/ˈter.əst fiːld/',
          partOfSpeech: 'noun',
          meaning: 'ruộng bậc thang trên sườn núi',
          exampleEn: 'Terraced fields in Mu Cang Chai attract thousands of tourists.',
          exampleVi: 'Ruộng bậc thang ở Mù Cang Chải thu hút hàng ngàn khách du lịch.'
        },
        {
          id: 'u4_v3',
          word: 'communal house',
          phonetic: '/ˈkɒm.jə.nəl haʊs/',
          partOfSpeech: 'noun',
          meaning: 'nhà rông / nhà cộng đồng',
          exampleEn: 'The communal house is the center of village cultural events.',
          exampleVi: 'Nhà rông là trung tâm sinh hoạt văn hóa của cả buôn làng.'
        },
        {
          id: 'u4_v4',
          word: 'costume',
          phonetic: '/ˈkɒs.tjuːm/',
          partOfSpeech: 'noun',
          meaning: 'trang phục truyền thống',
          exampleEn: 'Hmong women wear colorful handmade costumes with embroidery.',
          exampleVi: 'Phụ nữ H\'Mông mặc những bộ trang phục thổ cẩm thêu tay sặc sỡ.'
        },
        {
          id: 'u4_v5',
          word: 'open-air market',
          phonetic: '/ˈəʊ.pən eər ˈmɑː.kɪt/',
          partOfSpeech: 'noun',
          meaning: 'chợ phiên ngoài trời vùng cao',
          exampleEn: 'People come to the open-air market to trade goods and meet friends.',
          exampleVi: 'Bà con đến chợ phiên ngoài trời để trao đổi hàng hóa và gặp gỡ bạn bè.'
        },
        {
          id: 'u4_v6',
          word: 'ethnic minority',
          phonetic: '/ˈeθ.nɪk maɪˈnɒr.ə.ti/',
          partOfSpeech: 'noun',
          meaning: 'dân tộc thiểu số',
          exampleEn: 'Viet Nam has 53 ethnic minority groups with rich cultures.',
          exampleVi: 'Việt Nam có 53 dân tộc thiểu số với nền văn hóa phong phú.'
        },
        {
          id: 'u4_v7',
          word: 'weave',
          phonetic: '/wiːv/',
          partOfSpeech: 'verb',
          meaning: 'dệt (vải thổ cẩm), đan lát',
          exampleEn: 'Local women weave beautiful brocade patterns on wooden looms.',
          exampleVi: 'Phụ nữ địa phương dệt những hoa văn thổ cẩm tuyệt đẹp trên khung cửi gỗ.'
        },
        {
          id: 'u4_v8',
          word: 'musical instrument',
          phonetic: '/ˈmjuː.zɪ.kəl ˈɪn.strə.mənt/',
          partOfSpeech: 'noun',
          meaning: 'nhạc cụ truyền thống',
          exampleEn: 'The bamboo flute is a popular musical instrument among ethnic youths.',
          exampleVi: 'Sáo trúc là nhạc cụ phổ biến trong giới trẻ các dân tộc.'
        },
        {
          id: 'u4_vw_9',
          word: 'gong',
          phonetic: '/ɡɒŋ/',
          partOfSpeech: 'noun',
          meaning: 'cồng, chiêng',
          exampleEn: 'The gong is played during important village festivals.',
          exampleVi: 'Cồng chiêng được tấu lên trong các lễ hội quan trọng của buôn làng.'
        },
        {
          id: 'u4_vw_10',
          word: 'five-colour sticky rice',
          phonetic: '/faɪv ˈkʌl.ər ˈstɪk.i raɪs/',
          partOfSpeech: 'noun',
          meaning: 'xôi ngũ sắc',
          exampleEn: 'Five-colour sticky rice is a famous delicacy of the northern mountainous area.',
          exampleVi: 'Xôi ngũ sắc là món ăn nổi tiếng của vùng núi phía Bắc.'
        }
      ],
      practiceQuestions: [
        {
          id: 'u4_vp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Từ nào có nghĩa là "ruộng bậc thang"?',
          options: ['Terraced field', 'Stilt house', 'Paddy field', 'Open-air market'],
          correctAnswer: 'Terraced field',
          explanation: 'Terraced field là ruộng bậc thang ở vùng núi.'
        },
        {
          id: 'u4_vp2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Nhà rông của đồng bào Tây Nguyên trong tiếng Anh gọi là gì?',
          options: ['Communal house', 'Stilt house', 'Modern apartment', 'Tent'],
          correctAnswer: 'Communal house',
          explanation: 'Communal house là nhà sinh hoạt cộng đồng / nhà rông.'
        },
        {
          id: 'u4_vp3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chọn từ: "Ethnic minorities often wear unique traditional ______ during festivals."',
          options: ['costumes', 'uniforms', 'swimsuits', 'helmets'],
          correctAnswer: 'costumes',
          explanation: 'Costumes = trang phục truyền thống dân tộc.'
        },
        {
          id: 'u4_vp4',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Ngôi nhà sàn truyền thống dựng trên các cột gỗ cao được gọi là:',
          options: ['Stilt house', 'Apartment building', 'Tent', 'Villa'],
          correctAnswer: 'Stilt house',
          explanation: 'Stilt house là nhà sàn.'
        },
        {
          id: 'u4_vp5',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Cụm từ "ethnic minority" trong tiếng Việt có nghĩa là:',
          options: ['Dân tộc thiểu số', 'Dân cư thành thị', 'Người nước ngoài', 'Dân số đa số'],
          correctAnswer: 'Dân tộc thiểu số',
          explanation: 'Ethnic minority là dân tộc thiểu số.'
        },
        {
          id: 'u4_vp6',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Hành động "dệt vải thổ cẩm" trên khung cửi trong tiếng Anh là:',
          options: ['Weave', 'Cook', 'Swim', 'Drive'],
          correctAnswer: 'Weave',
          explanation: 'Weave là dệt vải.'
        },
        {
          id: 'u4_vp7',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Chợ phiên vùng cao ngoài trời họp định kỳ được gọi là:',
          options: ['Open-air market', 'Supermarket', 'Bakery', 'Cinema'],
          correctAnswer: 'Open-air market',
          explanation: 'Open-air market là chợ phiên ngoài trời.'
        },
        {
          id: 'u4_vp8',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Cụm từ "musical instrument" mang ý nghĩa là:',
          options: ['Nhạc cụ âm nhạc', 'Dụng cụ thể thao', 'Vũ khí săn bắn', 'Đồ gia dụng'],
          correctAnswer: 'Nhạc cụ âm nhạc',
          explanation: 'Musical instrument là nhạc cụ truyền thống.'
        },
        {
          id: 'u4_vp9',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Món "xôi ngũ sắc" đặc sản Tây Bắc trong tiếng Anh là:',
          options: ['Five-colour sticky rice', 'Fried noodle', 'Pizza', 'Bread'],
          correctAnswer: 'Five-colour sticky rice',
          explanation: 'Five-colour sticky rice là xôi ngũ sắc.'
        },
        {
          id: 'u4_vp10',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Nhạc khí cồng chiêng bằng đồng của đồng bào Tây Nguyên là:',
          options: ['Gong', 'Piano', 'Drum kit', 'Violin'],
          correctAnswer: 'Gong',
          explanation: 'Gong là cồng chiêng.'
        }
      ]
    },

    grammarSection: {
      title: 'Câu hỏi Yes/No và Câu hỏi có từ để hỏi (Wh-questions)',
      rules: [
        {
          id: 'u4_g1',
          title: 'Cấu trúc câu hỏi Wh-question và Yes/No question',
          explanation: 'Wh-questions: What (Cái gì), Where (Ở đâu), When (Khi nào), Why (Tại sao), Who (Ai), Whose (Của ai), How many (Bao nhiêu), Which (Cái nào). Đảo trợ động từ lên trước chủ ngữ.',
          formula: 'Wh-word + do/does/did/is/are + S + V-inf...? | Do/Does/Did + S + V-inf...?',
          examples: [
            { en: 'Where do the Tay people mainly live?', vi: 'Người Tày chủ yếu sống ở đâu?' },
            { en: 'Do they wear colorful costumes during festivals? - Yes, they do.', vi: 'Họ có mặc trang phục sặc sỡ trong lễ hội không? - Có.' }
          ]
        }
      ],
      practiceQuestions: [
        {
          id: 'u4_gp1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Đặt câu hỏi cho gạch chân (In Mu Cang Chai): "______ are the most famous terraced fields located?"',
          options: ['Where', 'When', 'Who', 'Why'],
          correctAnswer: 'Where',
          explanation: 'Hỏi về địa điểm (Mù Cang Chải) -> dùng "Where".'
        },
        {
          id: 'u4_gp2',
          type: 'MULTIPLE_CHOICE',
          prompt: '______ ethnic groups are there in Viet Nam? - There are 54 ethnic groups.',
          options: ['How many', 'How much', 'How often', 'How far'],
          correctAnswer: 'How many',
          explanation: 'Hỏi số lượng danh từ đếm được (ethnic groups) -> dùng "How many".'
        },
        {
          id: 'u4_gp3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp thành câu hỏi hoàn chỉnh:',
          correctAnswer: 'Which ethnic group has the largest population in Viet Nam',
          wordsToOrder: ['ethnic', 'group', 'has', 'in', 'largest', 'Nam', 'population', 'the', 'Viet', 'Which'],
          explanation: 'Cấu trúc: Which ethnic group has the largest population in Viet Nam?'
        }
      ]
    },

    readingSection: {
      title: 'The Diverse Ethnic Cultures of Viet Nam',
      passageEn: `Viet Nam is home to 54 ethnic groups, each with its own rich culture, language, and customs. The Kinh people make up the largest percentage of the population, mainly living in deltas and coastal cities. In mountainous regions of the North and Central Highlands, ethnic minorities such as the Tay, Hmong, Dao, and Ede live in harmony with nature. They are famous for constructing magnificent terraced fields and unique stilt houses. During cultural festivals, villagers gather around the communal house to dance, play traditional musical instruments, and wear colorful handmade costumes.`,
      passageVi: `Việt Nam là ngôi nhà chung của 54 dân tộc anh em, mỗi dân tộc mang một nền văn hóa, ngôn ngữ và phong tục tập quán phong phú. Người Kinh chiếm tỷ lệ dân số lớn nhất, chủ yếu sinh sống ở các vùng đồng bằng và thành phố ven biển. Ở các vùng miền núi phía Bắc và Tây Nguyên, các dân tộc thiểu số như Tày, H\'Mông, Dao, Ê Đê sống chan hòa với thiên nhiên. Họ nổi tiếng với việc tạo nên những thửa ruộng bậc thang kỳ vĩ và những ngôi nhà sàn độc đáo. Trong các dịp lễ hội văn hóa, bà con tập trung quanh nhà rông để nhảy múa, chơi nhạc cụ dân tộc và diện những bộ trang phục thổ cẩm rực rỡ.`,
      wordCount: 88,
      questions: [
        {
          id: 'u4_rq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'How many ethnic groups are there in Viet Nam?',
          options: ['54 ethnic groups', '12 ethnic groups', '64 ethnic groups', '5 ethnic groups'],
          correctAnswer: '54 ethnic groups',
          explanation: 'Dẫn chứng: "Viet Nam is home to 54 ethnic groups..."'
        },
        {
          id: 'u4_rq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Where do the Kinh people mainly live?',
          options: ['In deltas and coastal cities', 'Only high in mountains', 'In caves', 'On boats'],
          correctAnswer: 'In deltas and coastal cities',
          explanation: 'Dẫn chứng: "...mainly living in deltas and coastal cities."'
        },
        {
          id: 'u4_rq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What do villagers do during cultural festivals?',
          options: [
            'Gather around communal house, dance, and play instruments',
            'Stay inside and sleep',
            'Travel to foreign countries',
            'Cut down terraced fields'
          ],
          correctAnswer: 'Gather around communal house, dance, and play instruments',
          explanation: 'Dẫn chứng: "...villagers gather around the communal house to dance, play traditional musical instruments..."'
        }
      ]
    },

    listeningSection: {
      title: 'Hội thoại: Ethnic Minority Groups & Costumes',
      description: 'Lắng nghe cuộc trao đổi giữa An và H’Hen về nét độc đáo của nhà sàn và trang phục thổ cẩm truyền thống và chọn đáp án đúng A/B/C/D.',
      dialogue: [
        { speaker: 'An', text: 'H\'Hen, your traditional costume is so colorful and beautiful! Did your mother weave it?', textVi: 'H’Hen ơi, trang phục truyền thống của bạn nhiều màu sắc và đẹp quá! Mẹ bạn dệt nó à?', avatarEmoji: '👧' },
        { speaker: 'H\'Hen', text: 'Yes, An! In my village, girls learn how to spin thread and weave brocade from a young age.', textVi: 'Đúng rồi An! Ở làng mình, các bạn gái học kéo sợi và dệt thổ cẩm từ khi còn nhỏ.', avatarEmoji: '👱‍♀️' },
        { speaker: 'An', text: 'And do you live in a traditional stilt house?', textVi: 'Thế bạn có sống trong một ngôi nhà sàn truyền thống không?', avatarEmoji: '👧' },
        { speaker: 'H\'Hen', text: 'Yes, we do. Stilt houses are built on high wooden columns to protect us from wild animals and damp ground.', textVi: 'Có chứ. Nhà sàn được dựng trên những cột gỗ cao để bảo vệ khỏi thú dữ và đất ẩm ướt.', avatarEmoji: '👱‍♀️' },
        { speaker: 'An', text: 'That is truly fascinating! Vietnamese ethnic culture is so rich.', textVi: 'Thật sự thú vị quá! Văn hóa các dân tộc Việt Nam thật phong phú.', avatarEmoji: '👧' }
      ],
      questions: [
        {
          id: 'u4_lq1',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What do girls in H\'Hen\'s village learn from a young age?',
          options: ['How to spin thread and weave brocade', 'How to fly airplanes', 'How to write computer programs', 'How to repair cars'],
          correctAnswer: 'How to spin thread and weave brocade',
          explanation: 'Dẫn chứng trong bài nghe: H\'Hen nói "...girls learn how to spin thread and weave brocade from a young age."'
        },
        {
          id: 'u4_lq2',
          type: 'MULTIPLE_CHOICE',
          prompt: 'Why are stilt houses built on high wooden columns?',
          options: [
            'To protect people from wild animals and damp ground',
            'To look taller than modern skyscrapers',
            'To catch more sunlight for solar panels',
            'To store cars underneath'
          ],
          correctAnswer: 'To protect people from wild animals and damp ground',
          explanation: 'Dẫn chứng trong bài nghe: "...to protect us from wild animals and damp ground."'
        },
        {
          id: 'u4_lq3',
          type: 'MULTIPLE_CHOICE',
          prompt: 'What does An think about Vietnamese ethnic culture?',
          options: ['It is truly fascinating and rich', 'It is boring and simple', 'It has no traditional costumes', 'It only has one culture'],
          correctAnswer: 'It is truly fascinating and rich',
          explanation: 'Dẫn chứng trong bài nghe: An nói "That is truly fascinating! Vietnamese ethnic culture is so rich."'
        }
      ]
    },

    sentenceSection: {
      title: 'Luyện tập Đặt câu hỏi & Hoàn thành câu',
      instruction: 'Chọn từ để hỏi thích hợp hoặc sắp xếp câu.',
      questions: [
        {
          id: 'u4_sq1',
          type: 'MULTIPLE_CHOICE',
          prompt: '______ do the Hmong celebrate their New Year festival? - In December.',
          options: ['When', 'Where', 'Who', 'Whose'],
          correctAnswer: 'When',
          explanation: 'Hỏi về thời gian (In December) -> dùng "When".'
        },
        {
          id: 'u4_sq2',
          type: 'MULTIPLE_CHOICE',
          prompt: '______ stilt house is this? - It belongs to the village chief.',
          options: ['Whose', 'What', 'Which', 'Why'],
          correctAnswer: 'Whose',
          explanation: 'Hỏi về sở hữu (của ai) -> dùng "Whose".'
        },
        {
          id: 'u4_sq3',
          type: 'SENTENCE_BUILDING',
          prompt: 'Sắp xếp câu hỏi:',
          correctAnswer: 'Do you know how to weave traditional cloth',
          wordsToOrder: ['cloth', 'Do', 'how', 'know', 'to', 'traditional', 'weave', 'you'],
          explanation: 'Cấu trúc câu hỏi Yes/No: Do you know how to + V-inf?'
        }
      ]
    },

    writingSection: {
      title: 'Viết đoạn văn về Nét đẹp Dân tộc Việt Nam',
      prompt: 'Write a paragraph (50 - 80 words) about an ethnic minority group in Viet Nam or their traditional festival.',
      promptVi: 'Viết đoạn văn (50 - 80 từ) giới thiệu về một dân tộc thiểu số ở Việt Nam hoặc lễ hội truyền thống của họ.',
      targetWords: 70,
      suggestedKeywords: ['ethnic minority', 'stilt house', 'costume', 'festival', 'terraced field', 'rich culture'],
      suggestedStructures: [
        'Viet Nam is famous for its 54 ethnic groups, including...',
        'They mainly live in...',
        'Their traditional costume is made of...',
        'I really admire their unique heritage because...'
      ],
      guide: 'Giới thiệu tên dân tộc, nơi sinh sống, trang phục, nhà ở hoặc lễ hội đặc sắc.',
      sampleEssay: 'The Hmong people are one of the most famous ethnic minority groups in Viet Nam. They mainly live in the high mountainous areas of northern provinces like Ha Giang and Lao Cai. Hmong women are very skillful at weaving colorful traditional costumes decorated with delicate embroidery. They also build magnificent terraced fields on mountain slopes. I love their unique culture and vibrant spring festivals.'
    },

    gameSection: {
      gameType: 'ROCKET_RACE',
      title: 'Đua Tên Lửa: Khám Phá 54 Dân Tộc 🏮',
      description: 'Vượt qua các câu hỏi văn hóa và ngữ pháp để tên lửa chạm đích chiến thắng!',
      gameQuestions: [
        {
          id: 'u4_gq1',
          type: 'MULTIPLE_CHOICE',
          prompt: '🏮 Nhà sàn trong tiếng Anh là gì?',
          options: ['Stilt house', 'Terraced field', 'Communal house', 'Palace'],
          correctAnswer: 'Stilt house',
          explanation: 'Stilt house = Nhà sàn.'
        },
        {
          id: 'u4_gq2',
          type: 'MULTIPLE_CHOICE',
          prompt: '🏮 Từ để hỏi về nguồn gốc xuất xứ hoặc địa điểm là:',
          options: ['Where', 'When', 'Why', 'Who'],
          correctAnswer: 'Where',
          explanation: 'Where = Ở đâu.'
        }
      ]
    }
  }
];
