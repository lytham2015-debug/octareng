import { Question } from '../../types';

export interface ListeningDialogueLine {
  speaker: string;
  avatarEmoji: string;
  text: string;
  textVi: string;
}

export interface ListeningDialogueOption {
  id: string;
  title: string;
  description: string;
  dialogue: ListeningDialogueLine[];
  questions: Question[];
}

export const UNIT_4_LISTENING_DIALOGUES: ListeningDialogueOption[] = [
  {
    id: 'u4_list_d1',
    title: 'Dialogue 1: Exploring a Traditional Tay Village in Cao Bang',
    description: 'Lắng nghe cuộc trò chuyện giữa Nick và Mai về chuyến tham quan bản làng người Tày, kiến trúc nhà sàn và các nhạc cụ dân tộc độc đáo.',
    dialogue: [
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'Mai, how was your field trip to the Tay ethnic village in Cao Bang last weekend?',
        textVi: 'Mai ơi, chuyến đi thực tế đến bản người Tày ở Cao Bằng cuối tuần qua của cậu thế nào?'
      },
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'It was fantastic, Nick! We stayed in a genuine stilt house built entirely of wood and bamboo.',
        textVi: 'Tuyệt vời lắm Nick! Tụi mình ở trong một ngôi nhà sàn đích thực làm hoàn toàn bằng gỗ và tre.'
      },
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'Why do the Tay people build their houses on tall stilts?',
        textVi: 'Tại sao người Tày lại dựng nhà trên những cây cột sàn cao thế?'
      },
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'Our host explained that it keeps the living area dry and safe from reptiles, wild animals, and heavy monsoon rains.',
        textVi: 'Gia chủ giải thích rằng việc đó giúp khu sinh hoạt khô ráo và an toàn khỏi bò sát, thú hoang và mưa bão lớn.'
      },
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'Did you experience any traditional musical instruments during the evening?',
        textVi: 'Cậu có được trải nghiệm nhạc cụ truyền thống nào vào buổi tối không?'
      },
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'Yes! The village elders played the Dan Tinh and sang melodious Then folk songs around the central hearth.',
        textVi: 'Có chứ! Các già làng đã gảy đàn Tính và hát những điệu hát Then ngọt ngào bên bếp lửa trung tâm.'
      },
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'That sounds so authentic and peaceful. I would love to visit that village too!',
        textVi: 'Nghe thật đậm đà bản sắc và thanh bình. Mình cũng rất muốn được đến thăm ngôi làng đó!'
      }
    ],
    questions: [
      {
        id: 'u4_l1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which ethnic village did Mai visit in Cao Bang?',
        options: ['A Tay ethnic village', 'A Khmer coastal village', 'An Inuit snow village', 'A modern beach resort'],
        correctAnswer: 'A Tay ethnic village',
        explanation: 'Dẫn chứng: "Mai, how was your field trip to the Tay ethnic village in Cao Bang..."'
      },
      {
        id: 'u4_l1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What kind of house did Mai and her group stay in?',
        options: ['A genuine wooden and bamboo stilt house', 'A concrete five-star hotel', 'A camping tent', 'A brick apartment'],
        correctAnswer: 'A genuine wooden and bamboo stilt house',
        explanation: 'Dẫn chứng: "We stayed in a genuine stilt house built entirely of wood and bamboo."'
      },
      {
        id: 'u4_l1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why are Tay houses built on tall stilts according to the host?',
        options: [
          'To keep the living area dry and safe from wild animals and monsoon floods',
          'To catch sunlight for solar panels',
          'To see airplanes in the sky',
          'To make room for swimming pools'
        ],
        correctAnswer: 'To keep the living area dry and safe from wild animals and monsoon floods',
        explanation: 'Dẫn chứng: "...keeps the living area dry and safe from reptiles, wild animals, and heavy monsoon rains."'
      },
      {
        id: 'u4_l1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What musical instrument was played by the village elders?',
        options: ['The Dan Tinh', 'The violin', 'The electric piano', 'The modern saxophone'],
        correctAnswer: 'The Dan Tinh',
        explanation: 'Dẫn chứng: "The village elders played the Dan Tinh..."'
      },
      {
        id: 'u4_l1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What genre of traditional folk songs did the elders sing?',
        options: ['Then folk songs', 'Modern pop rock songs', 'Opera songs', 'Jazz melodies'],
        correctAnswer: 'Then folk songs',
        explanation: 'Dẫn chứng: "...and sang melodious Then folk songs around the central hearth."'
      },
      {
        id: 'u4_l1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where did the villagers gather to play music and sing in the evening?',
        options: ['Around the central hearth', 'On the top roof', 'In an underground garage', 'Outside by the highway'],
        correctAnswer: 'Around the central hearth',
        explanation: 'Dẫn chứng: "...around the central hearth."'
      },
      {
        id: 'u4_l1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "genuine" in Mai\'s response means:',
        options: ['Real, authentic and original', 'Fake and plastic', 'Very small and cheap', 'Dangerous'],
        correctAnswer: 'Real, authentic and original',
        explanation: '"Genuine" có nghĩa là thực thụ, chân thật, nguyên bản (= authentic / real).'
      },
      {
        id: 'u4_l1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What materials were used to build the stilt house?',
        options: ['Wood and bamboo', 'Steel and glass', 'Plastic and foam', 'Iron and stone'],
        correctAnswer: 'Wood and bamboo',
        explanation: 'Dẫn chứng: "...built entirely of wood and bamboo."'
      },
      {
        id: 'u4_l1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How did Nick feel after listening to Mai\'s story?',
        options: [
          'He found it authentic and wanted to visit the village too',
          'He felt bored and disliked the story',
          'He was scared of the musical instruments',
          'He wanted to buy a stilt house in Cao Bang immediately'
        ],
        correctAnswer: 'He found it authentic and wanted to visit the village too',
        explanation: 'Dẫn chứng: "That sounds so authentic and peaceful. I would love to visit that village too!"'
      },
      {
        id: 'u4_l1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which Wh-question correctly asks for the location of the village?',
        options: [
          'Where is the Tay ethnic village located?',
          'What is the Tay ethnic village located?',
          'When does the Tay ethnic village located?',
          'Why the Tay ethnic village located?'
        ],
        correctAnswer: 'Where is the Tay ethnic village located?',
        explanation: 'Cấu trúc hỏi địa điểm dùng "Where is + S + located?".'
      }
    ]
  },
  {
    id: 'u4_list_d2',
    title: 'Dialogue 2: Learning Brocade Weaving in a Hmong Village',
    description: 'Cuộc trò chuyện giữa Elena và cô giáo Hương về quy trình dệt thổ cẩm và nhuộm chàm tự nhiên của người H\'Mông.',
    dialogue: [
      {
        speaker: 'Elena',
        avatarEmoji: '👧',
        text: 'Teacher Huong, I am fascinated by the colorful skirt you showed us today. How is it crafted?',
        textVi: 'Thưa cô Hương, em rất thích chiếc váy rực rỡ cô cho chúng em xem hôm nay. Nó được làm ra như thế nào ạ?'
      },
      {
        speaker: 'Ms. Huong',
        avatarEmoji: '👩‍🏫',
        text: 'It is a traditional Hmong costume, Elena. Hmong women make it entirely by hand from natural flax fibers.',
        textVi: 'Đó là trang phục truyền thống của người H\'Mông, Elena à. Phụ nữ H\'Mông làm thủ công hoàn toàn từ sợi lanh tự nhiên.'
      },
      {
        speaker: 'Elena',
        avatarEmoji: '👧',
        text: 'How do they get that deep, rich indigo blue color?',
        textVi: 'Làm thế nào mà họ có được màu xanh chàm sâu đậm và đẹp như vậy ạ?'
      },
      {
        speaker: 'Ms. Huong',
        avatarEmoji: '👩‍🏫',
        text: 'They harvest wild indigo leaves, ferment them in large wooden vats, and dip the woven cloth many times.',
        textVi: 'Họ thu hoạch lá chàm rừng, ngâm ủ trong thùng gỗ lớn và nhúng vải đã dệt nhiều lần.'
      },
      {
        speaker: 'Elena',
        avatarEmoji: '👧',
        text: 'How long does a woman need to complete such an intricate skirt?',
        textVi: 'Một phụ nữ cần bao lâu để hoàn thành chiếc váy tinh xảo như vậy ạ?'
      },
      {
        speaker: 'Ms. Huong',
        avatarEmoji: '👩‍🏫',
        text: 'It can take between three to four months of patient embroidery and beeswax pattern drawing.',
        textVi: 'Có thể mất từ ba đến bốn tháng thêu thùa kiên nhẫn và vẽ hoa văn bằng sáp ong.'
      },
      {
        speaker: 'Elena',
        avatarEmoji: '👧',
        text: 'That requires unbelievable patience and artistic talent!',
        textVi: 'Điều đó đòi hỏi sự kiên nhẫn và tài năng nghệ thuật đáng kinh ngạc!'
      }
    ],
    questions: [
      {
        id: 'u4_l2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Whose traditional costume was Elena admiring in class?',
        options: ['The Hmong ethnic group', 'The Cham ethnic group', 'Modern Japanese anime character', 'Traditional European dancers'],
        correctAnswer: 'The Hmong ethnic group',
        explanation: 'Dẫn chứng: "It is a traditional Hmong costume, Elena."'
      },
      {
        id: 'u4_l2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What raw material is used to make the threads for the costume?',
        options: ['Natural flax fibers', 'Synthetic polyester', 'Cotton from plastic bottles', 'Silk from caterpillars only'],
        correctAnswer: 'Natural flax fibers',
        explanation: 'Dẫn chứng: "...make it entirely by hand from natural flax fibers."'
      },
      {
        id: 'u4_l2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How is the deep indigo blue color produced?',
        options: [
          'By fermenting wild indigo leaves and dipping the cloth many times',
          'By buying blue ink from bookstores',
          'By painting with acrylic colors',
          'By soaking in blueberry juice'
        ],
        correctAnswer: 'By fermenting wild indigo leaves and dipping the cloth many times',
        explanation: 'Dẫn chứng: "They harvest wild indigo leaves, ferment them in large wooden vats, and dip the woven cloth many times."'
      },
      {
        id: 'u4_l2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What special technique is used to draw patterns before dyeing?',
        options: ['Beeswax pattern drawing (batik)', 'Digital laser printing', 'Pencil sketching only', 'Using oil markers'],
        correctAnswer: 'Beeswax pattern drawing (batik)',
        explanation: 'Dẫn chứng: "...patient embroidery and beeswax pattern drawing."'
      },
      {
        id: 'u4_l2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How long does it typically take to finish a complete intricate skirt?',
        options: ['Three to four months', 'One single afternoon', 'Two days', 'Ten years'],
        correctAnswer: 'Three to four months',
        explanation: 'Dẫn chứng: "It can take between three to four months of patient embroidery..."'
      },
      {
        id: 'u4_l2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What qualities did Elena admire in Hmong craftswomen?',
        options: ['Unbelievable patience and artistic talent', 'Speed and hurry', 'Strength in weightlifting', 'Ability to drive fast cars'],
        correctAnswer: 'Unbelievable patience and artistic talent',
        explanation: 'Dẫn chứng: "That requires unbelievable patience and artistic talent!"'
      },
      {
        id: 'u4_l2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "intricate" in the conversation is closest in meaning to:',
        options: ['Complicated and delicately detailed', 'Simple and plain', 'Rough and coarse', 'Broken'],
        correctAnswer: 'Complicated and delicately detailed',
        explanation: '"Intricate" có nghĩa là tinh xảo, tỉ mỉ, phức tạp nhiều chi tiết tinh tế.'
      },
      {
        id: 'u4_l2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What vessel is used to ferment indigo leaves?',
        options: ['Large wooden vats', 'Plastic cups', 'Glass bottles', 'Metal frying pans'],
        correctAnswer: 'Large wooden vats',
        explanation: 'Dẫn chứng: "...ferment them in large wooden vats..."'
      },
      {
        id: 'u4_l2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which Wh-question asks for the duration of making the skirt?',
        options: [
          'How long does it take to make the skirt?',
          'How far is the skirt made?',
          'How many is the skirt made?',
          'How often does the skirt take?'
        ],
        correctAnswer: 'How long does it take to make the skirt?',
        explanation: 'Hỏi độ dài thời gian dùng "How long does it take...?".'
      },
      {
        id: 'u4_l2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main subject of this listening dialogue?',
        options: [
          'The traditional process of Hmong textile craftsmanship and natural dyeing',
          'Shopping in big department stores in London',
          'How to repair sewing machines',
          'Chemical dyes in modern factories'
        ],
        correctAnswer: 'The traditional process of Hmong textile craftsmanship and natural dyeing',
        explanation: 'Cuộc trò chuyện giới thiệu quy trình làm trang phục thổ cẩm và nhuộm chàm truyền thống của người H\'Mông.'
      }
    ]
  },
  {
    id: 'u4_list_d3',
    title: 'Dialogue 3: Visiting the Gong Festival in Dak Lak',
    description: 'Cuộc trò chuyện giữa Tom và Bác An về không gian văn hóa cồng chiêng và nhà rông của đồng bào Tây Nguyên.',
    dialogue: [
      {
        speaker: 'Tom',
        avatarEmoji: '👦',
        text: 'Uncle An, what is that tall, majestic building in the center of the village with an axe-shaped roof?',
        textVi: 'Bác An ơi, ngôi nhà cao lớn, uy nghiêm ở giữa làng có mái hình lưỡi rìu kia là gì vậy ạ?'
      },
      {
        speaker: 'Uncle An',
        avatarEmoji: '👨',
        text: 'That is the Rong house, Tom. It is the communal house where all important village events and celebrations take place.',
        textVi: 'Đó là nhà Rông đấy Tom. Đó là ngôi nhà chung nơi diễn ra mọi sự kiện và lễ hội quan trọng của dân làng.'
      },
      {
        speaker: 'Tom',
        avatarEmoji: '👦',
        text: 'I hear powerful, echoing musical beats outside. What are the villagers playing?',
        textVi: 'Cháu nghe thấy những tiếng nhạc vang dội, hào hùng bên ngoài. Dân làng đang chơi nhạc cụ gì thế ạ?'
      },
      {
        speaker: 'Uncle An',
        avatarEmoji: '👨',
        text: 'They are playing bronze gongs! The Gong Culture of the Central Highlands is recognized by UNESCO as world cultural heritage.',
        textVi: 'Họ đang đánh cồng chiêng bằng đồng đấy! Văn hóa Cồng chiêng Tây Nguyên được UNESCO công nhận là di sản văn hóa thế giới.'
      },
      {
        speaker: 'Tom',
        avatarEmoji: '👦',
        text: 'Why do they perform gong music during festivals?',
        textVi: 'Tại sao họ lại biểu diễn cồng chiêng trong các dịp lễ hội ạ?'
      },
      {
        speaker: 'Uncle An',
        avatarEmoji: '👨',
        text: 'The sound of gongs communicates with the gods, wishing for abundant harvests, good health, and peace for everyone.',
        textVi: 'Tiếng cồng chiêng giúp giao tiếp với thần linh, cầu mong mùa màng bội thu, sức khỏe và sự bình an cho mọi người.'
      },
      {
        speaker: 'Tom',
        avatarEmoji: '👦',
        text: 'The rhythm is so energizing! Can I join the dance circle around the bonfire?',
        textVi: 'Giai điệu truyền nhiều năng lượng quá! Cháu có thể tham gia vòng xòe múa quanh đống lửa không ạ?'
      },
      {
        speaker: 'Uncle An',
        avatarEmoji: '👨',
        text: 'Of course! Central Highlands villagers are always warm and hospitable to guests.',
        textVi: 'Tất nhiên rồi! Đồng bào Tây Nguyên luôn nồng hậu và hiếu khách với khách phương xa.'
      }
    ],
    questions: [
      {
        id: 'u4_l3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What building in the center of the village did Tom ask about?',
        options: ['The Rong house', 'A modern church', 'A school gymnasium', 'A movie theater'],
        correctAnswer: 'The Rong house',
        explanation: 'Dẫn chứng: "That is the Rong house, Tom."'
      },
      {
        id: 'u4_l3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What distinctive shape does the roof of the Rong house have?',
        options: ['An axe blade shape', 'A pyramid shape', 'A sphere shape', 'A completely flat square'],
        correctAnswer: 'An axe blade shape',
        explanation: 'Dẫn chứng: "...with an axe-shaped roof?"'
      },
      {
        id: 'u4_l3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What musical instruments were producing the powerful echoing sounds?',
        options: ['Bronze gongs', 'Electric keyboards', 'Trumpets and tubas', 'Modern synthesizers'],
        correctAnswer: 'Bronze gongs',
        explanation: 'Dẫn chứng: "They are playing bronze gongs!"'
      },
      {
        id: 'u4_l3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How has the Gong Culture of the Central Highlands been honored internationally?',
        options: [
          'Recognized by UNESCO as world cultural heritage',
          'Broadcast only on local radio',
          'Entered into a pop song competition',
          'Kept secret from foreign tourists'
        ],
        correctAnswer: 'Recognized by UNESCO as world cultural heritage',
        explanation: 'Dẫn chứng: "The Gong Culture of the Central Highlands is recognized by UNESCO as world cultural heritage."'
      },
      {
        id: 'u4_l3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'According to Uncle An, what does gong music communicate with?',
        options: [
          'The gods and spirits for abundant harvests and peace',
          'Radio stations in distant cities',
          'Cars driving on highways',
          'Wild birds in the trees only'
        ],
        correctAnswer: 'The gods and spirits for abundant harvests and peace',
        explanation: 'Dẫn chứng: "The sound of gongs communicates with the gods, wishing for abundant harvests, good health, and peace..."'
      },
      {
        id: 'u4_l3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What activity did Tom want to join during the festival?',
        options: ['The dance circle around the bonfire', 'A cooking competition inside', 'An online chess match', 'Driving a tractor'],
        correctAnswer: 'The dance circle around the bonfire',
        explanation: 'Dẫn chứng: "Can I join the dance circle around the bonfire?"'
      },
      {
        id: 'u4_l3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How did Uncle An describe the attitude of the Central Highlands villagers?',
        options: ['Warm and hospitable to guests', 'Angry and quiet', 'Busy and impatient', 'Unfriendly and shy'],
        correctAnswer: 'Warm and hospitable to guests',
        explanation: 'Dẫn chứng: "Central Highlands villagers are always warm and hospitable to guests."'
      },
      {
        id: 'u4_l3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "energizing" in Tom\'s comment means:',
        options: ['Making someone feel full of energy and excitement', 'Making people fall asleep', 'Annoying and stressful', 'Expensive'],
        correctAnswer: 'Making someone feel full of energy and excitement',
        explanation: '"Energizing" có nghĩa là tiếp thêm sinh lực, hào hứng, tràn đầy năng lượng.'
      },
      {
        id: 'u4_l3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which Wh-question asks for the reason of playing gongs?',
        options: [
          'Why do they perform gong music during festivals?',
          'Where do they perform gong music during festivals?',
          'When do they perform gong music during festivals?',
          'Which do they perform gong music during festivals?'
        ],
        correctAnswer: 'Why do they perform gong music during festivals?',
        explanation: 'Hỏi lý do/nguyên nhân dùng từ để hỏi "Why".'
      },
      {
        id: 'u4_l3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where was this conversation taking place?',
        options: ['In a Central Highlands village (Dak Lak)', 'In a supermarket in Hanoi', 'On a ferry in Ha Long Bay', 'At a ski resort'],
        correctAnswer: 'In a Central Highlands village (Dak Lak)',
        explanation: 'Bối cảnh: Ngôi làng Tây Nguyên tại Đắk Lắk trong dịp lễ hội cồng chiêng.'
      }
    ]
  },
  {
    id: 'u4_list_d4',
    title: 'Dialogue 4: Experiencing the Bac Ha Weekend Market',
    description: 'Cuộc trò chuyện giữa David và H\'Hen về trải nghiệm đi chợ phiên vùng cao Bắc Hà, mua sắm nông sản và giao lưu văn hóa.',
    dialogue: [
      {
        speaker: 'David',
        avatarEmoji: '👦',
        text: 'H\'Hen, why did we have to wake up at five in the morning to go to Bac Ha market?',
        textVi: 'H\'Hen ơi, sao tụi mình phải dậy từ 5 giờ sáng để đi chợ Bắc Hà vậy?'
      },
      {
        speaker: 'H\'Hen',
        avatarEmoji: '👧',
        text: 'Because ethnic villagers walk several hours from high mountain hamlets to get here early. By 7 AM, the market is already bustling!',
        textVi: 'Bởi vì bà con dân tộc đi bộ vài tiếng từ các bản trên núi cao để đến đây sớm. Đến 7 giờ sáng là chợ đã tấp nập rồi!'
      },
      {
        speaker: 'David',
        avatarEmoji: '👦',
        text: 'Look at the vibrant colors everywhere! Which ethnic groups are here today?',
        textVi: 'Nhìn những màu sắc rực rỡ khắp nơi kìa! Có những dân tộc nào ở đây hôm nay thế?'
      },
      {
        speaker: 'H\'Hen',
        avatarEmoji: '👧',
        text: 'You can see Flower Hmong, Dao, Tay, and Nung people in their best traditional outfits.',
        textVi: 'Cậu có thể thấy người H\'Mông Hoa, Dao, Tày và Nùng trong những bộ trang phục truyền thống đẹp nhất của họ.'
      },
      {
        speaker: 'David',
        avatarEmoji: '👦',
        text: 'What are those men over there doing with the sturdy mountain ponies?',
        textVi: 'Những người đàn ông đằng kia đang làm gì với những chú ngựa vùng cao vậy?'
      },
      {
        speaker: 'H\'Hen',
        avatarEmoji: '👧',
        text: 'They use pack horses to carry heavy sacks of wild cardamom, mountain honey, and fresh herbs to trade.',
        textVi: 'Họ dùng ngựa thồ để chở những bao thảo quả rừng, mật ong và thảo mộc tươi đến trao đổi buôn bán.'
      },
      {
        speaker: 'David',
        avatarEmoji: '👦',
        text: 'Can we try some local food here?',
        textVi: 'Tụi mình có thể thử vài món ăn địa phương ở đây không?'
      },
      {
        speaker: 'H\'Hen',
        avatarEmoji: '👧',
        text: 'Definitely! Let\'s go taste steaming five-colored sticky rice and sweet roasted sweet potatoes.',
        textVi: 'Chắc chắn rồi! Tụi mình cùng đi thưởng thức xôi ngũ sắc nóng hổi và khoai nướng ngọt lịm nhé.'
      }
    ],
    questions: [
      {
        id: 'u4_l4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why did David and H\'Hen wake up early at 5 AM?',
        options: [
          'To arrive before the market becomes bustling at 7 AM',
          'To catch a flight to Da Nang',
          'To study for a math test',
          'To swim in the river'
        ],
        correctAnswer: 'To arrive before the market becomes bustling at 7 AM',
        explanation: 'Dẫn chứng: "...villagers walk several hours... By 7 AM, the market is already bustling!"'
      },
      {
        id: 'u4_l4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which ethnic groups did H\'Hen point out at Bac Ha market?',
        options: ['Flower Hmong, Dao, Tay, and Nung', 'Inuit and Scottish', 'Kinh and Cham only', 'Foreign tourists only'],
        correctAnswer: 'Flower Hmong, Dao, Tay, and Nung',
        explanation: 'Dẫn chứng: "You can see Flower Hmong, Dao, Tay, and Nung people..."'
      },
      {
        id: 'u4_l4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What animals are used to transport agricultural produce across mountain trails?',
        options: ['Sturdy mountain pack horses (ponies)', 'Elephants and camels', 'Motorbikes with trailers only', 'Bicycles only'],
        correctAnswer: 'Sturdy mountain pack horses (ponies)',
        explanation: 'Dẫn chứng: "They use pack horses to carry heavy sacks of wild cardamom..."'
      },
      {
        id: 'u4_l4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What mountain goods do local farmers bring to trade?',
        options: ['Wild cardamom, mountain honey, and herbs', 'Computers and televisions', 'Plastic containers', 'Frozen fish'],
        correctAnswer: 'Wild cardamom, mountain honey, and herbs',
        explanation: 'Dẫn chứng: "...wild cardamom, mountain honey, and fresh herbs to trade."'
      },
      {
        id: 'u4_l4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What delicious local specialty food did H\'Hen suggest tasting?',
        options: ['Steaming five-colored sticky rice and roasted sweet potatoes', 'Sushi rolls', 'Hamburgers and chips', 'Italian spaghetti'],
        correctAnswer: 'Steaming five-colored sticky rice and roasted sweet potatoes',
        explanation: 'Dẫn chứng: "Let\'s go taste steaming five-colored sticky rice and sweet roasted sweet potatoes."'
      },
      {
        id: 'u4_l4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "bustling" in the conversation is closest in meaning to:',
        options: ['Full of lively activity and crowds', 'Completely empty and silent', 'Dark and scary', 'Dangerous'],
        correctAnswer: 'Full of lively activity and crowds',
        explanation: '"Bustling" có nghĩa là tấp nập, nhộn nhịp, đông vui náo nhiệt.'
      },
      {
        id: 'u4_l4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What are Flower Hmong women famous for wearing?',
        options: ['Dazzling colorful handmade traditional outfits', 'Plain white uniforms', 'Black suits', 'Sportswear'],
        correctAnswer: 'Dazzling colorful handmade traditional outfits',
        explanation: 'Dẫn chứng: "...in their best traditional outfits."'
      },
      {
        id: 'u4_l4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which Wh-question asks how villagers travel from remote hamlets?',
        options: [
          'How do ethnic villagers travel to the market?',
          'Why do ethnic villagers travel to the market?',
          'What do ethnic villagers travel to the market?',
          'When do ethnic villagers travel to the market?'
        ],
        correctAnswer: 'How do ethnic villagers travel to the market?',
        explanation: 'Hỏi phương thức/cách thức di chuyển dùng "How do...".'
      },
      {
        id: 'u4_l4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where is Bac Ha market located?',
        options: ['In the northern highland region of Viet Nam', 'In the southern Mekong Delta', 'In central coastal Da Nang', 'In a foreign country'],
        correctAnswer: 'In the northern highland region of Viet Nam',
        explanation: 'Chợ Bắc Hà thuộc vùng núi cao tỉnh Lào Cai, phía Bắc Việt Nam.'
      },
      {
        id: 'u4_l4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main idea of this dialogue?',
        options: [
          'Discovering the lively atmosphere and rich cultural diversity at Bac Ha weekend fair',
          'Complaining about waking up early in the morning',
          'Selling horses for profit',
          'Learning how to cook rice'
        ],
        correctAnswer: 'Discovering the lively atmosphere and rich cultural diversity at Bac Ha weekend fair',
        explanation: 'Đoạn hội thoại miêu tả sự sôi động và nét đẹp văn hóa đa dạng tại chợ phiên Bắc Hà.'
      }
    ]
  },
  {
    id: 'u4_list_d5',
    title: 'Dialogue 5: The Ok Om Bok Moon Festival of the Khmer People',
    description: 'Cuộc trò chuyện giữa Minh và Danh về lễ hội cúng Trăng Ok Om Bok và cuộc đua ghe Ngo sôi nổi ở Sóc Trăng.',
    dialogue: [
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'Danh, what is the most important annual festival for your Khmer community in Soc Trang?',
        textVi: 'Danh ơi, lễ hội thường niên quan trọng nhất của cộng đồng người Khmer ở Sóc Trăng là gì thế?'
      },
      {
        speaker: 'Danh',
        avatarEmoji: '👦',
        text: 'It is the Ok Om Bok Festival, also known as the Moon Worshiping Festival, held in the tenth lunar month.',
        textVi: 'Đó là Lễ hội Ok Om Bok, hay còn gọi là Lễ Cúng Trăng, diễn ra vào tháng 10 âm lịch.'
      },
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'Why do the Khmer people worship the Moon deity?',
        textVi: 'Tại sao người Khmer lại thờ cúng Thần Mặt Trăng vậy?'
      },
      {
        speaker: 'Danh',
        avatarEmoji: '👦',
        text: 'We believe the Moon god regulates the weather, crops, and seasons. We offer young pounded rice (Com Dep), coconuts, and fruits to thank the Moon.',
        textVi: 'Tụi mình tin Thần Mặt Trăng cai quản thời tiết, mùa màng và các mùa. Mọi người dâng cốm dẹp (Cốm Dẹp), dừa và hoa quả để tạ ơn Mặt Trăng.'
      },
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'I saw exciting boat races on television! Is that part of the festival too?',
        textVi: 'Mình thấy các cuộc đua thuyền sôi nổi trên tivi! Đó cũng là một phần của lễ hội à?'
      },
      {
        speaker: 'Danh',
        avatarEmoji: '👦',
        text: 'Yes! The Ngo Boat Race (Ghe Ngo) is the most thrilling sporting event. Dozens of long boats race along the Maspero river with enthusiastic cheering!',
        textVi: 'Đúng vậy! Đua Ghe Ngo là sự kiện thể thao gay cấn nhất. Hàng chục chiếc thuyền dài đua dọc sông Maspero cùng tiếng reo hò cổ vũ nhiệt tình!'
      },
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'That sounds incredible! I hope to attend Ok Om Bok with you this year.',
        textVi: 'Nghe tuyệt vời quá! Mình hy vọng được cùng cậu đi dự lễ hội Ok Om Bok năm nay.'
      }
    ],
    questions: [
      {
        id: 'u4_l5_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the most important annual festival for the Khmer community mentioned in the dialogue?',
        options: ['The Ok Om Bok Festival', 'The Mid-Autumn Festival', 'The Elephant Race Festival', 'The Kate Festival'],
        correctAnswer: 'The Ok Om Bok Festival',
        explanation: 'Dẫn chứng: "It is the Ok Om Bok Festival, also known as the Moon Worshiping Festival..."'
      },
      {
        id: 'u4_l5_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'When does the Ok Om Bok Festival take place?',
        options: ['In the tenth lunar month', 'In the first lunar month', 'In the middle of summer', 'On New Year\'s Eve only'],
        correctAnswer: 'In the tenth lunar month',
        explanation: 'Dẫn chứng: "...held in the tenth lunar month."'
      },
      {
        id: 'u4_l5_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'According to Khmer belief, what does the Moon deity regulate?',
        options: ['Weather, crops, and agricultural seasons', 'Internet connections', 'Traffic on roads', 'The price of clothes'],
        correctAnswer: 'Weather, crops, and agricultural seasons',
        explanation: 'Dẫn chứng: "We believe the Moon god regulates the weather, crops, and seasons."'
      },
      {
        id: 'u4_l5_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What traditional offerings are presented to the Moon deity?',
        options: [
          'Young pounded rice (Com Dep), coconuts, and fruits',
          'Canned soda and pizza',
          'Gold watches and computers',
          'Imported chocolates'
        ],
        correctAnswer: 'Young pounded rice (Com Dep), coconuts, and fruits',
        explanation: 'Dẫn chứng: "We offer young pounded rice (Com Dep), coconuts, and fruits to thank the Moon."'
      },
      {
        id: 'u4_l5_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the most thrilling sporting competition during Ok Om Bok?',
        options: ['The Ngo Boat Race (Ghe Ngo)', 'A football championship', 'A marathon race', 'A horse jumping contest'],
        correctAnswer: 'The Ngo Boat Race (Ghe Ngo)',
        explanation: 'Dẫn chứng: "The Ngo Boat Race (Ghe Ngo) is the most thrilling sporting event."'
      },
      {
        id: 'u4_l5_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where do the long Ngo boats race in Soc Trang?',
        options: ['Along the Maspero river', 'In an indoor swimming pool', 'In the South China Sea', 'On a dry racetrack'],
        correctAnswer: 'Along the Maspero river',
        explanation: 'Dẫn chứng: "Dozens of long boats race along the Maspero river..."'
      },
      {
        id: 'u4_l5_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "thrilling" in Danh\'s description means:',
        options: ['Extremely exciting and suspenseful', 'Boring and slow', 'Sad and tearful', 'Quiet'],
        correctAnswer: 'Extremely exciting and suspenseful',
        explanation: '"Thrilling" có nghĩa là hồi hộp, gay cấn, cực kỳ hào hứng (= exciting).'
      },
      {
        id: 'u4_l5_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which ethnic group celebrates Ok Om Bok festival in southern Viet Nam?',
        options: ['The Khmer people', 'The Hmong people', 'The Tay people', 'The Thai people'],
        correctAnswer: 'The Khmer people',
        explanation: 'Dẫn chứng: "Danh, what is the most important annual festival for your Khmer community in Soc Trang?"'
      },
      {
        id: 'u4_l5_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which Wh-question asks when the festival is held?',
        options: [
          'When is the Ok Om Bok festival celebrated?',
          'Where is the Ok Om Bok festival celebrated?',
          'Why is the Ok Om Bok festival celebrated?',
          'Who is the Ok Om Bok festival celebrated?'
        ],
        correctAnswer: 'When is the Ok Om Bok festival celebrated?',
        explanation: 'Hỏi thời gian tổ chức dùng "When is...".'
      },
      {
        id: 'u4_l5_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of this dialogue?',
        options: [
          'The customs, significance, and boat racing of the Khmer Ok Om Bok festival',
          'How to row a small canoe alone',
          'The history of rice farming in Japan',
          'Buying boats in Soc Trang'
        ],
        correctAnswer: 'The customs, significance, and boat racing of the Khmer Ok Om Bok festival',
        explanation: 'Đoạn hội thoại giới thiệu ý nghĩa tâm linh và các hoạt động đặc sắc trong lễ hội Ok Om Bok của người Khmer.'
      }
    ]
  }
];
