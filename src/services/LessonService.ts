import { Unit, Lesson } from '../types';

// Vietnamese Grade 8 English Curriculum Units & Lessons
export const GRADE_8_UNITS: Unit[] = [
  {
    id: 1,
    number: 1,
    title: "Unit 1: Leisure Activities",
    titleVi: "Hoạt động giải trí & Sở thích",
    topic: "Leisure & Hobbies",
    description: "Học từ vựng và cấu trúc nói về sở thích rảnh rỗi, động từ chỉ sở thích đi kèm V-ing và To-V.",
    icon: "🎨",
    color: "from-emerald-500 to-green-600",
    lessons: [
      {
        id: "u1_l1",
        unitId: 1,
        unitNumber: 1,
        title: "Vocabulary: Leisure Activities",
        titleVi: "Từ vựng: Hoạt động thời gian rảnh",
        type: "VOCABULARY",
        description: "Từ vựng về các hoạt động giải trí phổ biến ở lứa tuổi học sinh lớp 8.",
        icon: "📚",
        xpReward: 30,
        coinReward: 15,
        vocabularies: [
          {
            id: "v1",
            word: "craft kit",
            phonetic: "/krɑːft kɪt/",
            meaning: "bộ dụng cụ làm thủ công",
            partOfSpeech: "n",
            exampleEn: "My dad bought me a craft kit to make paper flowers.",
            exampleVi: "Bố mua cho mình một bộ dụng cụ làm thủ công để làm hoa giấy."
          },
          {
            id: "v2",
            word: "DIY (Do It Yourself)",
            phonetic: "/ˌdiː aɪ ˈwaɪ/",
            meaning: "đồ tự làm, tự chế",
            partOfSpeech: "n",
            exampleEn: "She loves doing DIY projects in her free time.",
            exampleVi: "Cô ấy thích thực hiện các dự án tự làm vào thời gian rảnh."
          },
          {
            id: "v3",
            word: "socialise",
            phonetic: "/ˈsəʊʃəlaɪz/",
            meaning: "giao lưu, kết bạn",
            partOfSpeech: "v",
            exampleEn: "Teenagers like to socialise with their friends at school.",
            exampleVi: "Thanh thiếu niên thích giao lưu với bạn bè ở trường."
          },
          {
            id: "v4",
            word: "rely on",
            phonetic: "/rɪˈlaɪ ɒn/",
            meaning: "phụ thuộc vào, dựa vào",
            partOfSpeech: "phr v",
            exampleEn: "Don't rely on virtual reality too much.",
            exampleVi: "Đừng quá phụ thuộc vào thực tế ảo."
          }
        ],
        questions: [
          {
            id: "q1_1",
            type: "MULTIPLE_CHOICE",
            prompt: "Từ nào trong tiếng Anh có nghĩa là 'bộ dụng cụ làm đồ thủ công'?",
            options: ["DIY project", "craft kit", "virtual reality", "socialise"],
            correctAnswer: "craft kit",
            explanation: "'craft kit' có nghĩa là bộ dụng cụ làm đồ thủ công."
          },
          {
            id: "q1_2",
            type: "MATCHING",
            prompt: "Ghép từ tiếng Anh tương ứng với nghĩa tiếng Việt:",
            correctAnswer: "match",
            matchPairs: [
              { id: "m1", left: "socialise", right: "giao lưu, kết bạn" },
              { id: "m2", left: "rely on", right: "dựa vào, phụ thuộc" },
              { id: "m3", left: "DIY", right: "đồ tự làm" }
            ],
            explanation: "Ghép đúng từ vựng Unit 1."
          }
        ]
      },
      {
        id: "u1_l2",
        unitId: 1,
        unitNumber: 1,
        title: "Grammar: Verbs of liking + V-ing / To-V",
        titleVi: "Ngữ pháp: Động từ chỉ sự yêu thích",
        type: "GRAMMAR",
        description: "Cách sử dụng like, love, enjoy, fancy, prefer, hate + V-ing hoặc To-V.",
        icon: "✍️",
        xpReward: 35,
        coinReward: 20,
        grammarRules: [
          {
            id: "g1",
            title: "Verbs of liking followed by Gerunds (V-ing)",
            explanation: "Sau các động từ chỉ sở thích như enjoy, fancy, mind, detest, ta luôn dùng V-ing.",
            formula: "S + enjoy / fancy / mind / detest + V-ing",
            examples: [
              { en: "I enjoy making crafts on Sundays.", vi: "Tôi thích làm đồ thủ công vào Chủ Nhật." },
              { en: "He doesn't mind helping his sister.", vi: "Anh ấy không phiền giúp đỡ em gái." }
            ]
          },
          {
            id: "g2",
            title: "Verbs of liking followed by V-ing or To-V",
            explanation: "Sau like, love, prefer, hate, ta có thể dùng cả V-ing hoặc To-Infinitive mà nghĩa không đổi nhiều.",
            formula: "S + like / love / prefer / hate + V-ing / To V",
            examples: [
              { en: "She likes reading books / She likes to read books.", vi: "Cô ấy thích đọc sách." }
            ]
          }
        ],
        questions: [
          {
            id: "q2_1",
            type: "MULTIPLE_CHOICE",
            prompt: "Chọn đáp án đúng điền vào chỗ trống: 'My brother enjoys _____ football in the park.'",
            options: ["play", "playing", "to play", "played"],
            correctAnswer: "playing",
            explanation: "Sau động từ 'enjoy' ta phải chia động từ ở dạng V-ing ('playing')."
          },
          {
            id: "q2_2",
            type: "SENTENCE_BUILDING",
            prompt: "Sắp xếp các từ sau thành câu hoàn chỉnh:",
            wordsToOrder: ["She", "fancies", "doing", "DIY", "projects", "with", "her", "friends."],
            correctAnswer: "She fancies doing DIY projects with her friends.",
            explanation: "Cấu trúc: S + fancy + V-ing + O."
          }
        ]
      },
      {
        id: "u1_l3",
        unitId: 1,
        unitNumber: 1,
        title: "Listening & Pronunciation: /u:/ and /ʊ/",
        titleVi: "Nghe & Phát âm: Âm /u:/ và /ʊ/",
        type: "LISTENING",
        description: "Luyện nghe phân biệt âm u dài /u:/ và u ngắn /ʊ/.",
        icon: "🎧",
        xpReward: 40,
        coinReward: 20,
        listeningScript: {
          title: "Leisure Time Habits",
          audioText: "Nam loves listening to music and playing basketball. On weekends, he goes to the youth club with Minh."
        },
        questions: [
          {
            id: "q3_1",
            type: "LISTENING",
            prompt: "Nghe đoạn hội thoại và chọn đáp án đúng: Nam làm gì vào cuối tuần?",
            audioText: "Nam loves listening to music and playing basketball. On weekends, he goes to the youth club with Minh.",
            options: ["Xem tivi ở nhà", "Đến câu lạc bộ thanh thiếu niên với Minh", "Đi làm đồ thủ công một mình", "Chơi game trực tuyến"],
            correctAnswer: "Đến câu lạc bộ thanh thiếu niên với Minh",
            explanation: "Trong bài nghe nói: 'On weekends, he goes to the youth club with Minh.'"
          }
        ]
      },
      {
        id: "u1_l4",
        unitId: 1,
        unitNumber: 1,
        title: "Speaking: Talk About Your Favorite Hobby",
        titleVi: "Nói: Giới thiệu sở thích của em",
        type: "SPEAKING",
        description: "Luyện nói câu tiếng Anh biểu đạt sở thích cùng HeroBot AI.",
        icon: "🎙️",
        xpReward: 40,
        coinReward: 20,
        questions: [
          {
            id: "q4_1",
            type: "SPEAKING",
            prompt: "Nhấn nút micro và đọc rõ câu sau:",
            content: "I really enjoy socialising with my friends in my free time.",
            audioText: "I really enjoy socialising with my friends in my free time.",
            correctAnswer: "I really enjoy socialising with my friends in my free time.",
            explanation: "Chú ý phát âm rõ từ 'socialising' (/ˈsəʊʃəlaɪzɪŋ/)."
          }
        ]
      },
      {
        id: "u1_boss",
        unitId: 1,
        unitNumber: 1,
        title: "Boss Challenge: Leisure Master",
        titleVi: "Thử thách Boss: Thủ Lĩnh Giải Trí",
        type: "BOSS_CHALLENGE",
        description: "Đánh bại Boss 'Hobby Dragon' bằng cách trả lời đúng liên tiếp các câu hỏi của Unit 1!",
        icon: "🐲",
        xpReward: 100,
        coinReward: 50,
        isBossLesson: true,
        bossName: "Hobby Dragon 🐉",
        bossHp: 3,
        questions: [
          {
            id: "qb_1",
            type: "MULTIPLE_CHOICE",
            prompt: "Đâu là dạng động từ đúng sau 'detest'?",
            options: ["V-ing", "To V", "V nguyên thể", "V-ed"],
            correctAnswer: "V-ing",
            explanation: "Detest + V-ing (Cực kỳ ghét làm gì)."
          },
          {
            id: "qb_2",
            type: "TYPING",
            prompt: "Điền từ tiếng Anh còn thiếu vào chỗ trống: 'I love making paper models using my new _____ kit.' (gợi ý: c... k...)",
            correctAnswer: "craft",
            explanation: "Chính xác là 'craft kit'."
          },
          {
            id: "qb_3",
            type: "TRUE_FALSE",
            prompt: "Đúng hay Sai: 'Fancy' có thể đi kèm với 'To-V'?",
            options: ["Đúng", "Sai"],
            correctAnswer: "Sai",
            explanation: "'Fancy' BẮT BUỘC đi với V-ing, không dùng To-V."
          }
        ]
      }
    ]
  },
  {
    id: 2,
    number: 2,
    title: "Unit 2: Life in the Countryside",
    titleVi: "Cuộc sống ở vùng nông thôn",
    topic: "Countryside Life",
    description: "Khám phá từ vựng phong cảnh nông thôn, trâu bò, mùa vụ và so sánh hơn của trạng từ (Comparative Adverbs).",
    icon: "🌾",
    color: "from-amber-500 to-yellow-600",
    lessons: [
      {
        id: "u2_l1",
        unitId: 2,
        unitNumber: 2,
        title: "Vocabulary: Countryside & Harvesting",
        titleVi: "Từ vựng: Nông thôn & Mùa thu hoạch",
        type: "VOCABULARY",
        description: "Học các từ vựng về nông thôn Lớp 8 như: paddy field, herd buffalo, harvest, vast, hospitable.",
        icon: "🚜",
        xpReward: 30,
        coinReward: 15,
        vocabularies: [
          {
            id: "v21",
            word: "paddy field",
            phonetic: "/ˈpædi fiːld/",
            meaning: "cánh đồng lúa",
            partOfSpeech: "n",
            exampleEn: "The paddy fields stretch as far as the eye can see.",
            exampleVi: "Cánh đồng lúa trải dài ngút tầm mắt."
          },
          {
            id: "v22",
            word: "herd buffalo",
            phonetic: "/hɜːd ˈbʌfələʊ/",
            meaning: "chăn trâu",
            partOfSpeech: "v phr",
            exampleEn: "Children in the countryside often help their parents herd buffalo.",
            exampleVi: "Trẻ em ở nông thôn thường giúp cha mẹ chăn trâu."
          },
          {
            id: "v23",
            word: "vast",
            phonetic: "/vɑːst/",
            meaning: "bát ngát, rộng lớn",
            partOfSpeech: "adj",
            exampleEn: "The countryside is vast and peaceful.",
            exampleVi: "Vùng quê thật bát ngát và thanh bình."
          },
          {
            id: "v24",
            word: "hospitable",
            phonetic: "/hɒsˈpɪtəbl/",
            meaning: "hiếu khách, mến khách",
            partOfSpeech: "adj",
            exampleEn: "Local people in Viet Nam are very friendly and hospitable.",
            exampleVi: "Người dân địa phương ở Việt Nam rất thân thiện và hiếu khách."
          }
        ],
        questions: [
          {
            id: "q21_1",
            type: "MULTIPLE_CHOICE",
            prompt: "Từ nào mô tả người dân luôn rộng mở đón tiếp khách khứa chu đáo?",
            options: ["vast", "hospitable", "paddy field", "inconvenient"],
            correctAnswer: "hospitable",
            explanation: "'hospitable' nghĩa là hiếu khách, mến khách."
          }
        ]
      },
      {
        id: "u2_l2",
        unitId: 2,
        unitNumber: 2,
        title: "Grammar: Comparative Forms of Adverbs",
        titleVi: "Ngữ pháp: So sánh hơn của Trạng từ",
        type: "GRAMMAR",
        description: "Cấu trúc so sánh hơn của trạng từ ngắn và trạng từ dài (more quickly, faster, more carefully).",
        icon: "📊",
        xpReward: 35,
        coinReward: 20,
        grammarRules: [
          {
            id: "g21",
            title: "Comparative Short & Long Adverbs",
            explanation: "Trạng từ ngắn thêm -er (fast -> faster, hard -> harder). Trạng từ kết thúc bằng -ly thêm 'more' phía trước (more happily, more efficiently).",
            formula: "Short Adv: Adv + er + than | Long Adv: more + Adv + than",
            examples: [
              { en: "A horse runs faster than a buffalo.", vi: "Một con ngựa chạy nhanh hơn một con trâu." },
              { en: "People in the countryside live more peacefully than city dwellers.", vi: "Người dân ở quê sống yên bình hơn người thành thị." }
            ]
          }
        ],
        questions: [
          {
            id: "q22_1",
            type: "MULTIPLE_CHOICE",
            prompt: "Chọn từ đúng: 'Farmers have to work _____ during harvest time.'",
            options: ["harder", "more hard", "hardly", "more harder"],
            correctAnswer: "harder",
            explanation: "'hard' là trạng từ ngắn, dạng so sánh hơn là 'harder'."
          }
        ]
      },
      {
        id: "u2_boss",
        unitId: 2,
        unitNumber: 2,
        title: "Boss Challenge: Countryside Guardian",
        titleVi: "Thử thách Boss: Vệ Binh Nông Thôn",
        type: "BOSS_CHALLENGE",
        description: "Vượt qua thử thách kiến thức Unit 2 cùng Boss Buffalo King!",
        icon: "🦬",
        xpReward: 100,
        coinReward: 50,
        isBossLesson: true,
        bossName: "Buffalo King 🦬",
        bossHp: 3,
        questions: [
          {
            id: "q2b_1",
            type: "TYPING",
            prompt: "Điền từ tiếng Anh chỉ 'cánh đồng lúa': 'paddy _____'",
            correctAnswer: "field",
            explanation: "Chính xác là 'paddy field'."
          },
          {
            id: "q2b_2",
            type: "MULTIPLE_CHOICE",
            prompt: "So sánh hơn của trạng từ 'carefully' là gì?",
            options: ["more carefully", "carefullyer", "carefullier", "most carefully"],
            correctAnswer: "more carefully",
            explanation: "'carefully' là trạng từ dài kết thúc đuôi -ly -> dùng 'more carefully'."
          },
          {
            id: "q2b_3",
            type: "TRUE_FALSE",
            prompt: "Đúng hay Sai: Trạng từ 'fast' chuyển sang so sánh hơn thành 'more fast'?",
            options: ["Đúng", "Sai"],
            correctAnswer: "Sai",
            explanation: "'fast' là trạng từ ngắn -> chuyển thành 'faster'."
          }
        ]
      }
    ]
  },
  {
    id: 3,
    number: 3,
    title: "Unit 3: Peoples of Viet Nam",
    titleVi: "Các dân tộc Việt Nam",
    topic: "Ethnic Groups",
    description: "Từ vựng về 54 dân tộc anh em, trang phục truyền thống, nhà sàn, câu hỏi Yes/No và Wh-questions.",
    icon: "🏔️",
    color: "from-sky-500 to-blue-600",
    lessons: [
      {
        id: "u3_l1",
        unitId: 3,
        unitNumber: 3,
        title: "Vocabulary: Ethnic Groups & Culture",
        titleVi: "Từ vựng: Dân tộc & Văn hóa",
        type: "VOCABULARY",
        description: "Học các từ vựng như stilt house, terraced field, costume, ethnic minority.",
        icon: "🏕️",
        xpReward: 30,
        coinReward: 15,
        vocabularies: [
          {
            id: "v31",
            word: "stilt house",
            phonetic: "/stɪlt haʊs/",
            meaning: "nhà sàn",
            partOfSpeech: "n",
            exampleEn: "Many ethnic minorities live in traditional stilt houses.",
            exampleVi: "Nhiều dân tộc thiểu số sống trong những ngôi nhà sàn truyền thống."
          },
          {
            id: "v32",
            word: "terraced field",
            phonetic: "/ˈterəst fiːld/",
            meaning: "ruộng bậc thang",
            partOfSpeech: "n",
            exampleEn: "Sapa is famous for magnificent terraced fields.",
            exampleVi: "Sa Pa nổi tiếng với những thửa ruộng bậc thang tuyệt đẹp."
          }
        ],
        questions: [
          {
            id: "q31_1",
            type: "MULTIPLE_CHOICE",
            prompt: "Loại nhà đặc trưng dựng trên các cọc gỗ cao ở vùng núi gọi là gì?",
            options: ["stilt house", "townhouse", "apartment", "villa"],
            correctAnswer: "stilt house",
            explanation: "'stilt house' là nhà sàn."
          }
        ]
      },
      {
        id: "u3_boss",
        unitId: 3,
        unitNumber: 3,
        title: "Boss Challenge: Mountain Chief",
        titleVi: "Thử thách Boss: Tù Trưởng Cao Nguyên",
        type: "BOSS_CHALLENGE",
        description: "Thử thách kiến thức về các dân tộc Việt Nam cùng Boss Eagle Chief!",
        icon: "🦅",
        xpReward: 100,
        coinReward: 50,
        isBossLesson: true,
        bossName: "Eagle Chief 🦅",
        bossHp: 3,
        questions: [
          {
            id: "q3b_1",
            type: "MULTIPLE_CHOICE",
            prompt: "Việt Nam có bao nhiêu dân tộc anh em?",
            options: ["54", "50", "63", "12"],
            correctAnswer: "54",
            explanation: "Việt Nam gồm 54 dân tộc anh em."
          },
          {
            id: "q3b_2",
            type: "TYPING",
            prompt: "Điền từ tiếng Anh chỉ 'ruộng bậc thang': '_____ field'",
            correctAnswer: "terraced",
            explanation: "'terraced field' là ruộng bậc thang."
          },
          {
            id: "q3b_3",
            type: "MULTIPLE_CHOICE",
            prompt: "Từ hỏi nào dùng để hỏi về số lượng danh từ đếm được?",
            options: ["How many", "How much", "How long", "How far"],
            correctAnswer: "How many",
            explanation: "'How many' dùng cho danh từ đếm được số nhiều."
          }
        ]
      }
    ]
  },
  {
    id: 4,
    number: 4,
    title: "Unit 4: Our Customs and Traditions",
    titleVi: "Phong tục & Truyền thống của chúng ta",
    topic: "Traditions & Etiquette",
    description: "Tìm hiểu câu trúc should / shouldn't, have to / don't have to khi nói về phong tục tập quán.",
    icon: "🏮",
    color: "from-rose-500 to-red-600",
    lessons: [
      {
        id: "u4_l1",
        unitId: 4,
        unitNumber: 4,
        title: "Grammar: Modals Should & Have To",
        titleVi: "Ngữ pháp: Động từ khuyết thiếu Should & Have To",
        type: "GRAMMAR",
        description: "Phân biệt khuyên nên làm (should) và nghĩa vụ bắt buộc theo truyền thống (have to).",
        icon: "📜",
        xpReward: 35,
        coinReward: 20,
        grammarRules: [
          {
            id: "g41",
            title: "Should vs Have To in Traditions",
            explanation: "'Should' khuyên nên làm việc gì theo phép lịch sự. 'Have to' thể hiện quy tắc bắt buộc.",
            examples: [
              { en: "You should take off your shoes when entering a house.", vi: "Bạn nên cởi giày khi vào nhà." },
              { en: "We have to follow the family tradition.", vi: "Chúng tôi phải tuân theo truyền thống gia đình." }
            ]
          }
        ],
        questions: [
          {
            id: "q41_1",
            type: "MULTIPLE_CHOICE",
            prompt: "Chọn từ phù hợp: 'You _____ wear shorts when visiting a pagoda or temple.'",
            options: ["shouldn't", "should", "must", "have to"],
            correctAnswer: "shouldn't",
            explanation: "Không nên mặc quần đùi khi đi chùa chiền (lời khuyên lịch sự: shouldn't)."
          }
        ]
      }
    ]
  },
  {
    id: 5,
    number: 5,
    title: "Unit 5: Festivals in Viet Nam",
    titleVi: "Các lễ hội ở Việt Nam",
    topic: "Festivals",
    description: "Lễ hội Giống, Tết Nguyên Đán, Lễ hội Chùa Hương, câu phức với khi, mặc dù, vì (when, although, because).",
    icon: "🎉",
    color: "from-purple-500 to-indigo-600",
    lessons: [
      {
        id: "u5_l1",
        unitId: 5,
        unitNumber: 5,
        title: "Vocabulary: Traditional Festivals",
        titleVi: "Từ vựng: Lễ hội truyền thống",
        type: "VOCABULARY",
        description: "Học các từ vựng như procession, commemorate, reunion, lantern.",
        icon: "🎏",
        xpReward: 30,
        coinReward: 15,
        vocabularies: [
          {
            id: "v51",
            word: "commemorate",
            phonetic: "/kəˈmeməreɪt/",
            meaning: "kỷ niệm, tưởng nhớ",
            partOfSpeech: "v",
            exampleEn: "The festival is held to commemorate Saint Giong.",
            exampleVi: "Lễ hội được tổ chức để tưởng nhớ Thánh Gióng."
          }
        ],
        questions: [
          {
            id: "q51_1",
            type: "MULTIPLE_CHOICE",
            prompt: "Từ nào có nghĩa là 'tưởng nhớ, kỷ niệm' công ơn anh hùng?",
            options: ["commemorate", "rely on", "socialise", "harvest"],
            correctAnswer: "commemorate",
            explanation: "'commemorate' nghĩa là tưởng nhớ, kỷ niệm."
          }
        ]
      }
    ]
  }
];

export class LessonService {
  public static getUnits(): Unit[] {
    return GRADE_8_UNITS;
  }

  public static getUnitById(id: number): Unit | undefined {
    return GRADE_8_UNITS.find(u => u.id === id);
  }

  public static getLessonById(id: string): Lesson | undefined {
    for (const unit of GRADE_8_UNITS) {
      const found = unit.lessons.find(l => l.id === id);
      if (found) return found;
    }
    return undefined;
  }

  public static getNextLesson(currentLessonId: string): Lesson | undefined {
    let foundCurrent = false;
    for (const unit of GRADE_8_UNITS) {
      for (const lesson of unit.lessons) {
        if (foundCurrent) return lesson;
        if (lesson.id === currentLessonId) {
          foundCurrent = true;
        }
      }
    }
    return undefined;
  }
}
