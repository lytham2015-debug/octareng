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

export const UNIT_5_LISTENING_DIALOGUES: ListeningDialogueOption[] = [
  {
    id: 'u5_list_d1',
    title: 'Dialogue 1: Preparing for Tet and Wrapping Chung Cake',
    description: 'Lắng nghe cuộc trò chuyện giữa Mark và Lan về các phong tục chuẩn bị đón Tết và trải nghiệm gói bánh chưng cùng gia đình.',
    dialogue: [
      {
        speaker: 'Mark',
        avatarEmoji: '👦',
        text: 'Lan, why is your whole family so busy cleaning the house and cooking today?',
        textVi: 'Lan ơi, sao hôm nay cả nhà cậu bận rộn dọn dẹp nhà cửa và nấu nướng thế?'
      },
      {
        speaker: 'Lan',
        avatarEmoji: '👧',
        text: 'Tet is just two days away, Mark! We have the custom of cleaning everything thoroughly to sweep away bad luck from the old year.',
        textVi: 'Chỉ còn hai ngày nữa là Tết rồi Mark à! Nhà mình có phong tục dọn sạch mọi thứ để xua đi những điều không may của năm cũ.'
      },
      {
        speaker: 'Mark',
        avatarEmoji: '👦',
        text: 'What are those green leaves and square wooden frames on the mat?',
        textVi: 'Những chiếc lá xanh và khung gỗ vuông trên chiếu kia là gì thế?'
      },
      {
        speaker: 'Lan',
        avatarEmoji: '👧',
        text: 'Those are Dong leaves (la dong) used to wrap Chung cake. We put sticky rice, seasoned pork belly, and mung beans inside.',
        textVi: 'Đó là lá dong dùng để gói bánh chưng. Tụi mình cho gạo nếp, thịt ba chỉ ướp gia vị và đậu xanh vào bên trong.'
      },
      {
        speaker: 'Mark',
        avatarEmoji: '👦',
        text: 'How long do you have to boil the cakes?',
        textVi: 'Cậu phải luộc bánh trong bao lâu?'
      },
      {
        speaker: 'Lan',
        avatarEmoji: '👧',
        text: 'We must boil them continuously for at least ten to twelve hours over a big wood fire. Sitting by the pot overnight is our favorite family tradition!',
        textVi: 'Nhà mình phải luộc liên tục ít nhất từ 10 đến 12 tiếng trên bếp củi lớn. Ngồi trông nồi bánh chưng qua đêm là truyền thống yêu thích của gia đình mình!'
      },
      {
        speaker: 'Mark',
        avatarEmoji: '👦',
        text: 'That sounds so cozy and warm. May I join you tonight to wrap one cake?',
        textVi: 'Nghe ấm cúng quá. Tối nay mình có thể cùng cậu gói thử một chiếc bánh được không?'
      },
      {
        speaker: 'Lan',
        avatarEmoji: '👧',
        text: 'Certainly! My grandfather will gladly teach you the proper technique.',
        textVi: 'Chắc chắn rồi! Ông mình sẽ rất vui được hướng dẫn cậu kỹ thuật gói bánh đúng chuẩn.'
      }
    ],
    questions: [
      {
        id: 'u5_l1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why was Lan\'s family busy cleaning the house?',
        options: [
          'To prepare for Tet and sweep away bad luck of the old year',
          'Because they were moving to another city',
          'To sell their house to a company',
          'Because of a school inspection'
        ],
        correctAnswer: 'To prepare for Tet and sweep away bad luck of the old year',
        explanation: 'Dẫn chứng: "...have the custom of cleaning everything thoroughly to sweep away bad luck from the old year."'
      },
      {
        id: 'u5_l1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What kind of leaves are used to wrap Chung cake according to Lan?',
        options: ['Dong leaves (la dong)', 'Banana leaves only', 'Lotus leaves only', 'Oak leaves'],
        correctAnswer: 'Dong leaves (la dong)',
        explanation: 'Dẫn chứng: "Those are Dong leaves (la dong) used to wrap Chung cake."'
      },
      {
        id: 'u5_l1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What ingredients are packed inside the Chung cake?',
        options: ['Sticky rice, seasoned pork belly, and mung beans', 'Beef, cheese, and pasta', 'Potatoes, fish, and tomato sauce', 'Chocolate, bread, and sugar'],
        correctAnswer: 'Sticky rice, seasoned pork belly, and mung beans',
        explanation: 'Dẫn chứng: "We put sticky rice, seasoned pork belly, and mung beans inside."'
      },
      {
        id: 'u5_l1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How long must the cakes be boiled continuously?',
        options: ['At least ten to twelve hours', 'Only twenty minutes', 'Two days without fire', 'One hour'],
        correctAnswer: 'At least ten to twelve hours',
        explanation: 'Dẫn chứng: "We must boil them continuously for at least ten to twelve hours over a big wood fire."'
      },
      {
        id: 'u5_l1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is Lan\'s favorite family tradition during Tet preparations?',
        options: [
          'Sitting by the boiling Chung cake pot overnight with family',
          'Watching advertisements on TV',
          'Going to bed very early',
          'Shopping alone in the supermarket'
        ],
        correctAnswer: 'Sitting by the boiling Chung cake pot overnight with family',
        explanation: 'Dẫn chứng: "Sitting by the pot overnight is our favorite family tradition!"'
      },
      {
        id: 'u5_l1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who will teach Mark how to wrap the Chung cake properly?',
        options: ['Lan\'s grandfather', 'Mark\'s foreign teacher', 'A neighbor child', 'A restaurant chef'],
        correctAnswer: 'Lan\'s grandfather',
        explanation: 'Dẫn chứng: "My grandfather will gladly teach you the proper technique."'
      },
      {
        id: 'u5_l1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which modal verb expresses the strict necessity of boiling time?',
        options: ['must', 'might', 'could', 'shouldn\'t'],
        correctAnswer: 'must',
        explanation: 'Lan dùng: "We must boil them continuously..." để nhấn mạnh sự cần thiết bắt buộc.'
      },
      {
        id: 'u5_l1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "cozy" in Mark\'s comment is closest in meaning to:',
        options: ['Warm, comfortable and pleasant', 'Cold and wet', 'Loud and crowded', 'Scary'],
        correctAnswer: 'Warm, comfortable and pleasant',
        explanation: '"Cozy" có nghĩa là ấm cúng, dễ chịu, tạo cảm giác thân mật.'
      },
      {
        id: 'u5_l1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'When is this conversation happening?',
        options: ['Two days before Tet arrives', 'In the middle of summer vacation', 'On Halloween night', 'On Easter morning'],
        correctAnswer: 'Two days before Tet arrives',
        explanation: 'Dẫn chứng: "Tet is just two days away, Mark!"'
      },
      {
        id: 'u5_l1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main subject of this listening dialogue?',
        options: [
          'Experiencing Vietnamese Tet preparation customs and the ritual of making Chung cake',
          'Learning how to bake European bread',
          'Buying furniture for a new apartment',
          'Cleaning a school classroom'
        ],
        correctAnswer: 'Experiencing Vietnamese Tet preparation customs and the ritual of making Chung cake',
        explanation: 'Đoạn hội thoại tập trung vào phong tục dọn dẹp đón Tết và truyền thống gói bánh chưng ấm cúng.'
      }
    ]
  },
  {
    id: 'u5_list_d2',
    title: 'Dialogue 2: Vietnamese Dining Table Etiquette with a Guest',
    description: 'Cuộc trò chuyện giữa Alex và Minh về các phép tắc lịch sự và điều cấm kỵ trên bàn ăn của người Việt.',
    dialogue: [
      {
        speaker: 'Alex',
        avatarEmoji: '👦',
        text: 'Minh, thank you for inviting me to dinner with your family! Are there any table manners I should follow?',
        textVi: 'Minh ơi, cảm ơn cậu đã mời mình ăn tối cùng gia đình nhé! Có quy tắc ứng xử trên bàn ăn nào mình nên làm theo không?'
      },
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'You should wait for the elders to sit down and invite them to eat before taking your own first bite.',
        textVi: 'Cậu nên đợi người lớn tuổi ngồi xuống và mời mọi người dùng bữa trước khi tự mình bắt đầu ăn miếng đầu tiên.'
      },
      {
        speaker: 'Alex',
        avatarEmoji: '👦',
        text: 'Got it! How should I hold my bowl when your mother offers me some braised fish?',
        textVi: 'Mình hiểu rồi! Mình nên cầm bát thế nào khi mẹ cậu gắp cho mình món cá kho?'
      },
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'You should hold your bowl with both hands and say "Cam on" politely. It shows great respect.',
        textVi: 'Cậu nên đỡ bát bằng cả hai tay và nói "Cảm ơn" lễ phép. Điều đó thể hiện sự tôn trọng rất lớn.'
      },
      {
        speaker: 'Alex',
        avatarEmoji: '👦',
        text: 'Is there anything I must not do with my chopsticks?',
        textVi: 'Có điều gì mình tuyệt đối không được làm với đũa không?'
      },
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'You must never stick chopsticks vertically into your rice bowl, and you mustn\'t point chopsticks at anyone.',
        textVi: 'Cậu không bao giờ được cắm đũa thẳng đứng vào bát cơm, và không được chĩa đũa vào người khác.'
      },
      {
        speaker: 'Alex',
        avatarEmoji: '👦',
        text: 'Thank you for explaining these helpful customs! I will be very respectful at dinner.',
        textVi: 'Cảm ơn cậu đã giải thích những phong tục hữu ích này! Mình sẽ cư xử thật lễ phép trong bữa ăn.'
      }
    ],
    questions: [
      {
        id: 'u5_l2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Alex ask Minh before having dinner with Minh\'s family?',
        options: [
          'About table manners and customs he should follow',
          'How much the meal cost',
          'Where the nearest supermarket was',
          'How to cook rice on a smartphone'
        ],
        correctAnswer: 'About table manners and customs he should follow',
        explanation: 'Dẫn chứng: "Are there any table manners I should follow?"'
      },
      {
        id: 'u5_l2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What should a guest do before starting to eat at the dining table?',
        options: [
          'Wait for elders to sit down and invite them to eat',
          'Eat immediately without saying anything',
          'Start singing loudly',
          'Take photos for one hour'
        ],
        correctAnswer: 'Wait for elders to sit down and invite them to eat',
        explanation: 'Dẫn chứng: "You should wait for the elders to sit down and invite them to eat..."'
      },
      {
        id: 'u5_l2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How should Alex hold his rice bowl when receiving food from Minh\'s mother?',
        options: ['With both hands', 'With one finger', 'Behind his back', 'On his head'],
        correctAnswer: 'With both hands',
        explanation: 'Dẫn chứng: "You should hold your bowl with both hands and say \'Cam on\' politely."'
      },
      {
        id: 'u5_l2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What strict taboo with chopsticks was mentioned by Minh?',
        options: [
          'Never stick chopsticks vertically into a rice bowl',
          'Never wash chopsticks with water',
          'Never put chopsticks on the table',
          'Never use wooden chopsticks'
        ],
        correctAnswer: 'Never stick chopsticks vertically into a rice bowl',
        explanation: 'Dẫn chứng: "You must never stick chopsticks vertically into your rice bowl..."'
      },
      {
        id: 'u5_l2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What other chopsticks behavior is strictly forbidden at the table?',
        options: [
          'Pointing chopsticks directly at anyone',
          'Holding chopsticks in the right hand',
          'Using chopsticks to pick up meat',
          'Resting chopsticks next to the bowl'
        ],
        correctAnswer: 'Pointing chopsticks directly at anyone',
        explanation: 'Dẫn chứng: "...and you mustn\'t point chopsticks at anyone."'
      },
      {
        id: 'u5_l2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What modal verb is used to give advice on polite dining etiquette?',
        options: ['should', 'mustn\'t', 'won\'t', 'didn\'t'],
        correctAnswer: 'should',
        explanation: '"should" được dùng để đưa ra lời khuyên lịch sự: "You should wait... You should hold your bowl..."'
      },
      {
        id: 'u5_l2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What modal verb is used to state strict prohibitions with chopsticks?',
        options: ['must never / mustn\'t', 'should', 'can', 'might'],
        correctAnswer: 'must never / mustn\'t',
        explanation: '"must never / mustn\'t" diễn tả sự cấm kỵ tuyệt đối trên bàn ăn.'
      },
      {
        id: 'u5_l2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "braised" in the dialogue (braised fish) means:',
        options: ['Cooked slowly in a rich savory sauce (kho)', 'Raw with ice', 'Burned to ash', 'Fried in deep oil only'],
        correctAnswer: 'Cooked slowly in a rich savory sauce (kho)',
        explanation: '"Braised fish" là món cá kho truyền thống đậm đà của người Việt.'
      },
      {
        id: 'u5_l2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How did Alex react to Minh\'s cultural explanations?',
        options: [
          'He was thankful and promised to be very respectful',
          'He was angry and refused to eat',
          'He laughed and ignored the advice',
          'He left the house immediately'
        ],
        correctAnswer: 'He was thankful and promised to be very respectful',
        explanation: 'Dẫn chứng: "Thank you for explaining these helpful customs! I will be very respectful at dinner."'
      },
      {
        id: 'u5_l2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of this dialogue?',
        options: [
          'Understanding Vietnamese dining etiquette and table manners',
          'How to order fast food online',
          'The history of ceramic bowls in Asia',
          'How to go fishing in a river'
        ],
        correctAnswer: 'Understanding Vietnamese dining etiquette and table manners',
        explanation: 'Chủ đề chính là tìm hiểu văn hóa và phép tắc lịch sự trong bữa cơm gia đình Việt Nam.'
      }
    ]
  },
  {
    id: 'u5_list_d3',
    title: 'Dialogue 3: Visiting a Sacred Pagoda during Spring',
    description: 'Cuộc trò chuyện giữa Emma và chú Hoàng về phong tục đi lễ chùa đầu năm, trang phục kín đáo và quy tắc ứng xử.',
    dialogue: [
      {
        speaker: 'Emma',
        avatarEmoji: '👧',
        text: 'Uncle Hoang, the pagoda looks so peaceful and ancient! Do many people visit it during spring?',
        textVi: 'Chú Hoàng ơi, ngôi chùa trông thật yên bình và cổ kính! Có nhiều người đến viếng chùa vào mùa xuân không chú?'
      },
      {
        speaker: 'Uncle Hoang',
        avatarEmoji: '👨',
        text: 'Yes Emma. Vietnamese people have a deep tradition of visiting pagodas at the beginning of the Lunar New Year to pray for health and peace.',
        textVi: 'Có chứ Emma. Người Việt có truyền thống sâu sắc đi lễ chùa vào đầu năm mới để cầu chúc sức khỏe và bình an.'
      },
      {
        speaker: 'Emma',
        avatarEmoji: '👧',
        text: 'Are there any rules we must follow before stepping inside the main prayer hall?',
        textVi: 'Có quy tắc nào chúng cháu phải tuân theo trước khi bước vào chính điện không ạ?'
      },
      {
        speaker: 'Uncle Hoang',
        avatarEmoji: '👨',
        text: 'You must take off your shoes and hats. Also, visitors should wear modest clothes that cover shoulders and knees.',
        textVi: 'Cháu phải cởi giày và mũ. Ngoài ra, khách viếng nên mặc trang phục kín đáo che kín vai và đầu gối.'
      },
      {
        speaker: 'Emma',
        avatarEmoji: '👧',
        text: 'I see people walking quietly and bowing respectfully. Should I whisper?',
        textVi: 'Cháu thấy mọi người đi lại nhẹ nhàng và cúi đầu cung kính. Cháu có nên nói nhỏ không ạ?'
      },
      {
        speaker: 'Uncle Hoang',
        avatarEmoji: '👨',
        text: 'Yes, we should speak softly to maintain the solemn and tranquil atmosphere of the sacred sanctuary.',
        textVi: 'Đúng vậy, chúng ta nên nói năng khẽ khàng để giữ gìn bầu không khí trang nghiêm và thanh tịnh của chốn linh thiêng.'
      },
      {
        speaker: 'Emma',
        avatarEmoji: '👧',
        text: 'I feel such calm and tranquility in my heart here.',
        textVi: 'Cháu cảm thấy lòng mình thật bình yên và thanh thản khi ở đây.'
      }
    ],
    questions: [
      {
        id: 'u5_l3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do Vietnamese people visit pagodas at the beginning of the Lunar New Year?',
        options: [
          'To pray for health, peace, and good fortune for their families',
          'To buy expensive electronic devices',
          'To watch sports games on stadium screens',
          'To take mathematics exams'
        ],
        correctAnswer: 'To pray for health, peace, and good fortune for their families',
        explanation: 'Dẫn chứng: "...visiting pagodas at the beginning of the Lunar New Year to pray for health and peace."'
      },
      {
        id: 'u5_l3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What must visitors remove before stepping into the main prayer hall?',
        options: ['Shoes and hats', 'Watches and rings', 'Backpacks only', 'Glasses'],
        correctAnswer: 'Shoes and hats',
        explanation: 'Dẫn chứng: "You must take off your shoes and hats."'
      },
      {
        id: 'u5_l3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What kind of clothing should visitors wear when visiting a pagoda?',
        options: [
          'Modest clothes covering shoulders and knees',
          'Swimsuits and beach clothes',
          'Pajamas',
          'Halloween monster costumes'
        ],
        correctAnswer: 'Modest clothes covering shoulders and knees',
        explanation: 'Dẫn chứng: "...visitors should wear modest clothes that cover shoulders and knees."'
      },
      {
        id: 'u5_l3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How should people speak inside the temple grounds?',
        options: ['Softly and in low tones', 'Loudly through a megaphone', 'Shouting and screaming', 'Singing rock songs'],
        correctAnswer: 'Softly and in low tones',
        explanation: 'Dẫn chứng: "...we should speak softly to maintain the solemn and tranquil atmosphere..."'
      },
      {
        id: 'u5_l3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "tranquil" in Uncle Hoang\'s explanation means:',
        options: ['Calm, serene and peaceful', 'Noisy and wild', 'Dangerous and cold', 'Dirty'],
        correctAnswer: 'Calm, serene and peaceful',
        explanation: '"Tranquil" có nghĩa là thanh tịnh, yên bình, êm ả.'
      },
      {
        id: 'u5_l3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "solemn" describes an atmosphere that is:',
        options: ['Serious, dignified, and deeply respectful', 'Funny and silly', 'Careless', 'Cheap'],
        correctAnswer: 'Serious, dignified, and deeply respectful',
        explanation: '"Solemn" có nghĩa là trang nghiêm, tôn kính.'
      },
      {
        id: 'u5_l3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How did Emma feel when staying inside the pagoda grounds?',
        options: [
          'She felt calm and tranquility in her heart',
          'She felt frightened and nervous',
          'She felt angry and bored',
          'She felt hungry and wanted fast food'
        ],
        correctAnswer: 'She felt calm and tranquility in her heart',
        explanation: 'Dẫn chứng: "I feel such calm and tranquility in my heart here."'
      },
      {
        id: 'u5_l3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which modal verb expresses strong obligation when removing shoes at a temple?',
        options: ['must', 'might', 'could', 'won\'t'],
        correctAnswer: 'must',
        explanation: '"You must take off your shoes" - bắt buộc phải cởi giày.'
      },
      {
        id: 'u5_l3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What season is mentioned as the popular time for pagoda pilgrimages?',
        options: ['Spring (early Lunar New Year)', 'Mid-summer', 'Late autumn only', 'Winter midnight'],
        correctAnswer: 'Spring (early Lunar New Year)',
        explanation: 'Mùa xuân (dịp đầu năm mới) là mùa trẩy hội đi chùa truyền thống của người Việt.'
      },
      {
        id: 'u5_l3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main idea of this conversation?',
        options: [
          'The spiritual tradition and respectful etiquette of visiting pagodas in Viet Nam',
          'How to construct ancient pagoda roofs',
          'The history of bells in Europe',
          'Buying flowers for city parks'
        ],
        correctAnswer: 'The spiritual tradition and respectful etiquette of visiting pagodas in Viet Nam',
        explanation: 'Đoạn đối thoại làm rõ nét đẹp văn hóa và các quy tắc ứng xử tôn nghiêm khi viếng chùa.'
      }
    ]
  },
  {
    id: 'u5_list_d4',
    title: 'Dialogue 4: The Magic of Mid-Autumn Festival Lantern Parade',
    description: 'Cuộc trò chuyện giữa Lucas và Hà về các hoạt động rước đèn ông sao, múa lân và thưởng thức bánh trung thu.',
    dialogue: [
      {
        speaker: 'Lucas',
        avatarEmoji: '👦',
        text: 'Ha, what are all the neighborhood children holding as they walk down the street tonight?',
        textVi: 'Hà ơi, tất cả các bạn nhỏ trong xóm đang cầm gì khi đi dọc đường phố tối nay thế?'
      },
      {
        speaker: 'Ha',
        avatarEmoji: '👧',
        text: 'Those are illuminated star lanterns and carp lanterns for the Mid-Autumn Festival, Lucas!',
        textVi: 'Đó là đèn ông sao và đèn cá chép thắp sáng nhân dịp Tết Trung Thu đấy Lucas!'
      },
      {
        speaker: 'Lucas',
        avatarEmoji: '👦',
        text: 'I hear intense drumbeats and see dancers under a huge colorful dragon head! What is that?',
        textVi: 'Mình nghe thấy tiếng trống dồn dập và thấy các vũ công dưới đầu rồng to lớn đầy màu sắc! Đó là gì thế?'
      },
      {
        speaker: 'Ha',
        avatarEmoji: '👧',
        text: 'That is the traditional Lion Dance (Mua Lan). It is believed to bring good fortune, luck, and prosperity to our neighborhood.',
        textVi: 'Đó là màn múa Lân truyền thống đấy. Mọi người tin rằng múa Lân sẽ đem lại may mắn, phúc lộc và thịnh vượng cho khu phố.'
      },
      {
        speaker: 'Lucas',
        avatarEmoji: '👦',
        text: 'What kind of delicious cakes are placed on your family\'s table?',
        textVi: 'Những chiếc bánh thơm ngon đặt trên bàn nhà cậu là loại bánh gì thế?'
      },
      {
        speaker: 'Ha',
        avatarEmoji: '👧',
        text: 'Those are traditional mooncakes! We have baked mooncakes with lotus seeds and soft snow-skin mooncakes with sweet bean paste.',
        textVi: 'Đó là bánh trung thu truyền thống! Tụi mình có bánh nướng nhân hạt sen và bánh dẻo mềm nhân đậu xanh ngọt ngào.'
      },
      {
        speaker: 'Lucas',
        avatarEmoji: '👦',
        text: 'Can I carry a star lantern and join the parade with you?',
        textVi: 'Mình có thể cầm một chiếc đèn ông sao và tham gia đoàn rước đèn cùng cậu không?'
      },
      {
        speaker: 'Ha',
        avatarEmoji: '👧',
        text: 'Of course! Here is a glowing star lantern for you. Let\'s sing folk songs together under the full moon!',
        textVi: 'Tất nhiên rồi! Đây là chiếc đèn ông sao sáng lung linh dành cho cậu. Tụi mình cùng hát vang các bài đồng dao dưới trăng rằm nhé!'
      }
    ],
    questions: [
      {
        id: 'u5_l4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What were the children carrying during the night parade?',
        options: ['Illuminated star lanterns and carp lanterns', 'Smartphones and tablets', 'Heavy school backpacks', 'Flashlights from cars'],
        correctAnswer: 'Illuminated star lanterns and carp lanterns',
        explanation: 'Dẫn chứng: "Those are illuminated star lanterns and carp lanterns for the Mid-Autumn Festival..."'
      },
      {
        id: 'u5_l4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What performance was accompanied by intense drumbeats in the street?',
        options: ['The traditional Lion Dance (Mua Lan)', 'A violin symphony', 'A pop rock concert', 'An opera show'],
        correctAnswer: 'The traditional Lion Dance (Mua Lan)',
        explanation: 'Dẫn chứng: "That is the traditional Lion Dance (Mua Lan)."'
      },
      {
        id: 'u5_l4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the Lion Dance believed to bring to the community?',
        options: [
          'Good fortune, luck, and prosperity',
          'Heavy rain and storms',
          'Cold winter weather',
          'Commercial advertisements'
        ],
        correctAnswer: 'Good fortune, luck, and prosperity',
        explanation: 'Dẫn chứng: "It is believed to bring good fortune, luck, and prosperity to our neighborhood."'
      },
      {
        id: 'u5_l4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What two types of traditional mooncakes did Ha introduce?',
        options: [
          'Baked mooncakes and snow-skin mooncakes',
          'Chocolate brownies and apple pies',
          'Chung cakes and Day cakes',
          'Donuts and pancakes'
        ],
        correctAnswer: 'Baked mooncakes and snow-skin mooncakes',
        explanation: 'Dẫn chứng: "...baked mooncakes with lotus seeds and soft snow-skin mooncakes with sweet bean paste."'
      },
      {
        id: 'u5_l4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What fillings were inside Ha\'s family mooncakes?',
        options: ['Lotus seeds and sweet bean paste', 'Cheese and spicy meat', 'Vanilla ice cream', 'Salt and pepper only'],
        correctAnswer: 'Lotus seeds and sweet bean paste',
        explanation: 'Dẫn chứng: "...lotus seeds and soft snow-skin mooncakes with sweet bean paste."'
      },
      {
        id: 'u5_l4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Lucas ask Ha if he could do?',
        options: ['Carry a star lantern and join the parade', 'Go home to sleep', 'Sell mooncakes in the street', 'Play video games'],
        correctAnswer: 'Carry a star lantern and join the parade',
        explanation: 'Dẫn chứng: "Can I carry a star lantern and join the parade with you?"'
      },
      {
        id: 'u5_l4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "illuminated" in Ha\'s description means:',
        options: ['Lit up with glowing light', 'Dark and unlit', 'Broken and useless', 'Heavy'],
        correctAnswer: 'Lit up with glowing light',
        explanation: '"Illuminated" có nghĩa là được thắp sáng rực rỡ, lung linh ánh sáng.'
      },
      {
        id: 'u5_l4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Under what moon phase is the Mid-Autumn Festival celebrated?',
        options: ['The full moon (trăng rằm tròn)', 'The new moon (no light)', 'A half crescent moon', 'During daytime'],
        correctAnswer: 'The full moon (trăng rằm tròn)',
        explanation: 'Dẫn chứng: "...sing folk songs together under the full moon!"'
      },
      {
        id: 'u5_l4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'On what lunar day is the Mid-Autumn Festival held each year?',
        options: ['15th day of the 8th lunar month', '1st day of the 1st lunar month', '10th day of the 3rd lunar month', '30th of April'],
        correctAnswer: '15th day of the 8th lunar month',
        explanation: 'Tết Trung thu diễn ra vào ngày rằm (15) tháng 8 âm lịch.'
      },
      {
        id: 'u5_l4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of this dialogue?',
        options: [
          'Experiencing the vibrant customs of Mid-Autumn Festival with lanterns, lion dances, and mooncakes',
          'How to make paper crafts for school art class',
          'The chemical structure of candles',
          'Shopping in big supermarkets at night'
        ],
        correctAnswer: 'Experiencing the vibrant customs of Mid-Autumn Festival with lanterns, lion dances, and mooncakes',
        explanation: 'Đoạn đối thoại miêu tả không khí rộn rã và phong tục đón Tết Trung Thu truyền thống.'
      }
    ]
  },
  {
    id: 'u5_list_d5',
    title: 'Dialogue 5: The Pilgrimage to Hung Kings Temple',
    description: 'Cuộc trò chuyện giữa Kevin và cô Mai về ngày Giỗ Tổ Hùng Vương, truyền thuyết dựng nước và đạo lý uống nước nhớ nguồn.',
    dialogue: [
      {
        speaker: 'Kevin',
        avatarEmoji: '👦',
        text: 'Teacher Mai, why do Vietnamese people have a national public holiday on the tenth of the third lunar month?',
        textVi: 'Thưa cô Mai, tại sao người Việt Nam lại có ngày quốc lễ vào mùng 10 tháng 3 âm lịch ạ?'
      },
      {
        speaker: 'Ms. Mai',
        avatarEmoji: '👩‍🏫',
        text: 'That is the Hung Kings Temple Commemoration Festival, Kevin. We honor the legendary first kings who founded the ancient state of Van Lang.',
        textVi: 'Đó là Lễ Giỗ Tổ Hùng Vương đấy Kevin. Chúng ta tưởng nhớ các vị vua đầu tiên huyền thoại đã có công lập nên nhà nước Văn Lang cổ đại.'
      },
      {
        speaker: 'Kevin',
        avatarEmoji: '👦',
        text: 'Where do people go to participate in the solemn memorial ceremonies?',
        textVi: 'Mọi người đi đến đâu để tham gia các nghi lễ tưởng niệm trang nghiêm ạ?'
      },
      {
        speaker: 'Ms. Mai',
        avatarEmoji: '👩‍🏫',
        text: 'Millions make a pilgrimage to Nghia Linh Mountain in Phu Tho province. The national incense ceremony is held at the top Thuong Temple.',
        textVi: 'Hàng triệu người hành hương về núi Nghĩa Lĩnh ở tỉnh Phú Thọ. Lễ dâng hương cấp quốc gia được tổ chức tại Đền Thượng trên đỉnh núi.'
      },
      {
        speaker: 'Kevin',
        avatarEmoji: '👦',
        text: 'What traditional offerings do people present to the ancestral founders?',
        textVi: 'Người dân dâng những lễ vật truyền thống nào lên các vị vua tổ tiên ạ?'
      },
      {
        speaker: 'Ms. Mai',
        avatarEmoji: '👩‍🏫',
        text: 'Square Chung cakes symbolizing the Earth and round Day cakes symbolizing the Sky.',
        textVi: 'Bánh chưng hình vuông tượng trưng cho Đất và bánh giầy hình tròn tượng trưng cho Trời.'
      },
      {
        speaker: 'Kevin',
        avatarEmoji: '👦',
        text: 'What moral lesson does this historic festival pass down to younger generations?',
        textVi: 'Lễ hội lịch sử này truyền dạy bài học đạo đức nào cho thế hệ trẻ ạ?'
      },
      {
        speaker: 'Ms. Mai',
        avatarEmoji: '👩‍🏫',
        text: 'It teaches the core value: "When drinking water, remember its source" — always honoring our roots, ancestors, and national unity.',
        textVi: 'Lễ hội răn dạy giá trị cốt lõi: "Uống nước nhớ nguồn" — luôn biết ơn cội nguồn, tổ tiên và tinh thần đoàn kết dân tộc.'
      }
    ],
    questions: [
      {
        id: 'u5_l5_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What national commemoration is held on the tenth day of the third lunar month in Viet Nam?',
        options: [
          'The Hung Kings Temple Commemoration Festival',
          'The Mid-Autumn Festival',
          'Teachers\' Day celebration',
          'International Children\'s Day'
        ],
        correctAnswer: 'The Hung Kings Temple Commemoration Festival',
        explanation: 'Dẫn chứng: "That is the Hung Kings Temple Commemoration Festival, Kevin."'
      },
      {
        id: 'u5_l5_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who founded the ancient state of Van Lang according to historical legend?',
        options: ['The legendary Hung Kings', 'The Roman emperors', 'Ancient Greek philosophers', 'Foreign explorers'],
        correctAnswer: 'The legendary Hung Kings',
        explanation: 'Dẫn chứng: "...who founded the ancient state of Van Lang."'
      },
      {
        id: 'u5_l5_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where is the historic Hung Kings Temple located?',
        options: [
          'On Nghia Linh Mountain in Phu Tho province',
          'In Ba Dinh Square in Hanoi',
          'In Da Lat flower gardens',
          'On Phu Quoc island'
        ],
        correctAnswer: 'On Nghia Linh Mountain in Phu Tho province',
        explanation: 'Dẫn chứng: "Millions make a pilgrimage to Nghia Linh Mountain in Phu Tho province."'
      },
      {
        id: 'u5_l5_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where on the mountain is the national incense-offering ceremony held?',
        options: ['At Thuong Temple on the mountaintop', 'At the base bus station', 'In an underground cave', 'At a local school'],
        correctAnswer: 'At Thuong Temple on the mountaintop',
        explanation: 'Dẫn chứng: "The national incense ceremony is held at the top Thuong Temple."'
      },
      {
        id: 'u5_l5_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do square Chung cakes and round Day cakes represent in ancestral belief?',
        options: [
          'Square Chung cakes symbolize the Earth; round Day cakes symbolize the Sky',
          'Chung cakes symbolize money; Day cakes symbolize food',
          'Chung cakes symbolize winter; Day cakes symbolize summer',
          'Both represent gold coins'
        ],
        correctAnswer: 'Square Chung cakes symbolize the Earth; round Day cakes symbolize the Sky',
        explanation: 'Dẫn chứng: "Square Chung cakes symbolizing the Earth and round Day cakes symbolizing the Sky."'
      },
      {
        id: 'u5_l5_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What proverb embodies the moral lesson passed down by this festival?',
        options: [
          '"When drinking water, remember its source" (Uong nuoc nho nguon)',
          '"Time is money"',
          '"Look before you leap"',
          '"Practice makes perfect"'
        ],
        correctAnswer: '"When drinking water, remember its source" (Uong nuoc nho nguon)',
        explanation: 'Dẫn chứng: "It teaches the core value: \'When drinking water, remember its source\'..."'
      },
      {
        id: 'u5_l5_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "solemn" in Kevin\'s question means:',
        options: ['Dignified, formal, and deeply respectful', 'Funny and hilarious', 'Cheap and noisy', 'Dangerous'],
        correctAnswer: 'Dignified, formal, and deeply respectful',
        explanation: '"Solemn" có nghĩa là trang nghiêm, thành kính, long trọng.'
      },
      {
        id: 'u5_l5_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does the festival strengthen among all Vietnamese people?',
        options: ['National unity and connection to ancestral roots', 'Commercial sales of cars', 'Competition between provinces', 'Travel abroad'],
        correctAnswer: 'National unity and connection to ancestral roots',
        explanation: 'Dẫn chứng: "...always honoring our roots, ancestors, and national unity."'
      },
      {
        id: 'u5_l5_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which Wh-question asks for the date of the Hung Kings commemoration?',
        options: [
          'When is the Hung Kings Temple Festival held?',
          'Where is the Hung Kings Temple Festival held?',
          'Why is the Hung Kings Temple Festival held?',
          'How is the Hung Kings Temple Festival held?'
        ],
        correctAnswer: 'When is the Hung Kings Temple Festival held?',
        explanation: 'Hỏi ngày/thời gian tổ chức dùng "When is...".'
      },
      {
        id: 'u5_l5_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of this dialogue?',
        options: [
          'The historical origin, sacred rituals, and moral importance of the Hung Kings Commemoration Festival',
          'How to climb mountains for exercise',
          'The history of rice farming in ancient Egypt',
          'Taking photos in Phu Tho'
        ],
        correctAnswer: 'The historical origin, sacred rituals, and moral importance of the Hung Kings Commemoration Festival',
        explanation: 'Đoạn đối thoại giải thích nguồn gốc lịch sử, nghi lễ thiêng liêng và bài học đạo đức của Giỗ Tổ Hùng Vương.'
      }
    ]
  }
];
