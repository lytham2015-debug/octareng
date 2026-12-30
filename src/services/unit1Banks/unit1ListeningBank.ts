import { Question } from '../../types';

export interface ListeningDialogueLine {
  speaker: string;
  avatarEmoji?: string;
  text: string;
  textVi?: string;
  translation?: string;
}

export interface ListeningDialogueOption {
  id: string;
  title: string;
  description: string;
  dialogue: ListeningDialogueLine[];
  questions: Question[];
}

export const UNIT_1_LISTENING_DIALOGUES: ListeningDialogueOption[] = [
  {
    id: 'u1_list_d1',
    title: 'Dialogue 1: Weekend Hobbies & Craft Projects',
    description: 'Nghe cuộc trò chuyện giữa Mai và Phong về các sở thích thời gian rảnh rỗi và dự án DIY cuối tuần.',
    dialogue: [
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'Hi Phong! What do you usually do in your leisure time?',
        textVi: 'Chào Phong! Cậu thường làm gì vào thời gian rảnh rỗi?'
      },
      {
        speaker: 'Phong',
        avatarEmoji: '👦',
        text: 'Well, I used to be a couch potato and spent hours surfing social media. But recently, I have been hooked on making DIY airplane models!',
        textVi: 'À, tớ từng là một người lười biếng ngồi lướt mạng xã hội hàng giờ. Nhưng gần đây, tớ cực kỳ say mê làm các mô hình máy bay DIY!'
      },
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'Really? That sounds exciting! How did you start making models?',
        textVi: 'Thật sao? Nghe thú vị quá! Cậu đã bắt đầu làm mô hình như thế nào?'
      },
      {
        speaker: 'Phong',
        avatarEmoji: '👦',
        text: 'My uncle gave me a craft kit on my birthday. Making models trains my patience and keeps me away from phone screens. What about you, Mai?',
        textVi: 'Chú tớ tặng tớ một bộ dụng cụ thủ công nhân dịp sinh nhật. Làm mô hình rèn luyện tính kiên nhẫn và giúp tớ tránh xa màn hình điện thoại. Còn cậu thì sao Mai?'
      },
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'I love doing outdoor leisure activities like badminton and cycling in the park with my sister to stay healthy.',
        textVi: 'Tớ thích các hoạt động giải trí ngoài trời như đánh cầu lông và đạp xe ở công viên cùng chị gái để giữ gìn sức khỏe.'
      },
      {
        speaker: 'Phong',
        avatarEmoji: '👦',
        text: 'That is great! Let\'s go cycling together this Sunday morning at 8:00 AM!',
        textVi: 'Tuyệt quá! Chủ nhật này chúng mình cùng đi đạp xe lúc 8 giờ sáng nhé!'
      },
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'Awesome idea! I will meet you in front of the town library.',
        textVi: 'Ý tưởng tuyệt vời! Tớ sẽ gặp cậu trước cổng thư viện thị trấn.'
      }
    ],
    questions: [
      {
        id: 'u1_l1_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Phong use to do before he started making DIY models?',
        options: [
          'He was a couch potato surfing social media for hours',
          'He played football for the school team',
          'He read English books at the library',
          'He went swimming every morning'
        ],
        correctAnswer: 'He was a couch potato surfing social media for hours',
        explanation: 'Dẫn chứng trong bài nghe: Phong nói "I used to be a couch potato and spent hours surfing social media."'
      },
      {
        id: 'u1_l1_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who gave Phong the DIY craft kit for his birthday?',
        options: ['His uncle', 'His sister', 'His teacher', 'His classmate Mai'],
        correctAnswer: 'His uncle',
        explanation: 'Dẫn chứng trong bài nghe: Phong nói "My uncle gave me a craft kit on my birthday."'
      },
      {
        id: 'u1_l1_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What are the two main benefits of making DIY models for Phong?',
        options: [
          'It trains his patience and keeps him away from screens',
          'It helps him earn a lot of money quickly',
          'It makes him stay up late every night',
          'It helps him sleep during class'
        ],
        correctAnswer: 'It trains his patience and keeps him away from screens',
        explanation: 'Dẫn chứng trong bài nghe: "...trains my patience and keeps me away from phone screens."'
      },
      {
        id: 'u1_l1_q4',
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
        id: 'u1_l1_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where and at what time will Mai and Phong meet on Sunday morning?',
        options: [
          'In front of the town library at 8:00 AM',
          'At the local supermarket at 9:30 AM',
          'Inside the school canteen at 7:00 AM',
          'At Phong\'s house at 6:00 AM'
        ],
        correctAnswer: 'In front of the town library at 8:00 AM',
        explanation: 'Dẫn chứng trong bài nghe: "Sunday morning at 8:00 AM... in front of the town library."'
      },
      {
        id: 'u1_l1_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What type of DIY models is Phong currently hooked on making?',
        options: ['Airplane models', 'Motorbike models', 'Dollhouse dresses', 'Robot submarines'],
        correctAnswer: 'Airplane models',
        explanation: 'Dẫn chứng: Phong nói "...hooked on making DIY airplane models!"'
      },
      {
        id: 'u1_l1_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'With whom does Mai usually do outdoor activities?',
        options: ['Her sister', 'Her grandfather', 'Her dog only', 'Her school principal'],
        correctAnswer: 'Her sister',
        explanation: 'Dẫn chứng: Mai nói "...with my sister to stay healthy."'
      },
      {
        id: 'u1_l1_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why does Mai like doing outdoor leisure activities?',
        options: ['To stay healthy', 'To win cash prizes', 'Because she hates the park', 'To avoid talking to friends'],
        correctAnswer: 'To stay healthy',
        explanation: 'Dẫn chứng: "...to stay healthy."'
      },
      {
        id: 'u1_l1_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What day of the week are Mai and Phong going to ride bicycles together?',
        options: ['Sunday', 'Monday', 'Friday', 'Wednesday'],
        correctAnswer: 'Sunday',
        explanation: 'Dẫn chứng: "Let\'s go cycling together this Sunday morning..."'
      },
      {
        id: 'u1_l1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What phrase did Phong use to describe his past lazy screen habits?',
        options: ['A couch potato', 'An outdoor athlete', 'A paper crane', 'A craft artist'],
        correctAnswer: 'A couch potato',
        explanation: 'Dẫn chứng: Phong nói "I used to be a couch potato..."'
      }
    ]
  },
  {
    id: 'u1_list_d2',
    title: 'Dialogue 2: Joining the School Hobbies Club',
    description: 'Nghe cuộc trò chuyện giữa Nam và Tom về việc đăng ký câu lạc bộ sở thích và gấp giấy Origami.',
    dialogue: [
      {
        speaker: 'Nam',
        avatarEmoji: '👦',
        text: 'Tom, have you decided which school hobby club to join this semester?',
        textVi: 'Tom, cậu đã quyết định tham gia câu lạc bộ sở thích nào của trường kỳ này chưa?'
      },
      {
        speaker: 'Tom',
        avatarEmoji: '👱',
        text: 'I am really fond of Japanese origami and paper folding crafts, so I am joining the Arts & Crafts Club!',
        textVi: 'Tớ rất thích nghệ thuật gấp giấy Origami Nhật Bản và đồ thủ công, nên tớ sẽ tham gia CLB Mỹ thuật & Thủ công!'
      },
      {
        speaker: 'Nam',
        avatarEmoji: '👦',
        text: 'Cool! I fancy playing chess because it helps improve strategic thinking.',
        textVi: 'Tuyệt thật! Tớ thì thích chơi cờ vua vì nó giúp nâng cao tư duy chiến thuật.'
      },
      {
        speaker: 'Tom',
        avatarEmoji: '👱',
        text: 'The club meets every Wednesday afternoon in room 204. Would you like to check it out with me?',
        textVi: 'CLB sinh hoạt vào mỗi chiều thứ Tư tại phòng 204. Cậu có muốn qua xem cùng tớ không?'
      },
      {
        speaker: 'Nam',
        avatarEmoji: '👦',
        text: 'Sure! Let\'s go together right after our last English lesson.',
        textVi: 'Chắc chắn rồi! Chúng mình cùng đi ngay sau tiết Tiếng Anh cuối nhé.'
      }
    ],
    questions: [
      {
        id: 'u1_l2_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which school club does Tom want to join?',
        options: ['The Arts & Crafts Club', 'The Chess Club', 'The Football Club', 'The Music Club'],
        correctAnswer: 'The Arts & Crafts Club',
        explanation: 'Dẫn chứng: Tom nói "...so I am joining the Arts & Crafts Club!"'
      },
      {
        id: 'u1_l2_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What hobby is Tom specifically fond of?',
        options: ['Japanese origami and paper crafts', 'Playing video games', 'Riding skateboards', 'Cooking Italian food'],
        correctAnswer: 'Japanese origami and paper crafts',
        explanation: 'Dẫn chứng: Tom nói "I am really fond of Japanese origami and paper folding crafts."'
      },
      {
        id: 'u1_l2_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why does Nam fancy playing chess in his free time?',
        options: [
          'Because it improves strategic thinking',
          'Because it requires no thinking at all',
          'Because he can sleep while playing',
          'Because his parents force him'
        ],
        correctAnswer: 'Because it improves strategic thinking',
        explanation: 'Dẫn chứng: Nam nói "I fancy playing chess because it helps improve strategic thinking."'
      },
      {
        id: 'u1_l2_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'When and where does the Arts & Crafts Club meet?',
        options: [
          'Every Wednesday afternoon in room 204',
          'Every Friday night in the school gym',
          'On Sunday morning at the sports field',
          'Every Monday morning in the library'
        ],
        correctAnswer: 'Every Wednesday afternoon in room 204',
        explanation: 'Dẫn chứng: Tom nói "The club meets every Wednesday afternoon in room 204."'
      },
      {
        id: 'u1_l2_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'When will Nam and Tom go to visit the club together?',
        options: [
          'Right after their last English lesson',
          'Next month during winter break',
          'At midnight after dinner',
          'Before 6:00 AM tomorrow'
        ],
        correctAnswer: 'Right after their last English lesson',
        explanation: 'Dẫn chứng: Nam nói "Let\'s go together right after our last English lesson."'
      },
      {
        id: 'u1_l2_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What semester are the boys talking about joining clubs for?',
        options: ['This semester', 'Next year', 'Summer vacation', 'Three years ago'],
        correctAnswer: 'This semester',
        explanation: 'Dẫn chứng: "...join this semester?"'
      },
      {
        id: 'u1_l2_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which country\'s traditional art form is origami?',
        options: ['Japan', 'France', 'Brazil', 'Egypt'],
        correctAnswer: 'Japan',
        explanation: 'Dẫn chứng: "Japanese origami and paper folding crafts."'
      },
      {
        id: 'u1_l2_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the room number where the Arts & Crafts club meets?',
        options: ['Room 204', 'Room 101', 'Room 500', 'Room 302'],
        correctAnswer: 'Room 204',
        explanation: 'Dẫn chứng: Tom nói "...in room 204."'
      },
      {
        id: 'u1_l2_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What subject is their last lesson before heading to the club?',
        options: ['English', 'Chemistry', 'Physical Education', 'History'],
        correctAnswer: 'English',
        explanation: 'Dẫn chứng: "...after our last English lesson."'
      },
      {
        id: 'u1_l2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What verb did Nam use to express his interest in chess?',
        options: ['fancy', 'detest', 'hate', 'dread'],
        correctAnswer: 'fancy',
        explanation: 'Dẫn chứng: Nam nói "I fancy playing chess..."'
      }
    ]
  },
  {
    id: 'u1_list_d3',
    title: 'Dialogue 3: Preparing for the School Charity Craft Fair',
    description: 'Nghe cuộc trò chuyện giữa Lan và Nick về việc làm vòng hạt cườm và đan khăn len gây quỹ từ thiện.',
    dialogue: [
      {
        speaker: 'Lan',
        avatarEmoji: '👧',
        text: 'Nick, are you preparing anything for the school charity fair this Saturday?',
        textVi: 'Nick, cậu có chuẩn bị món đồ gì cho hội chợ từ thiện của trường thứ Bảy này không?'
      },
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'Yes! My sister and I adore making bead bracelets and keychains. We made twenty colorful bracelets yesterday!',
        textVi: 'Có chứ! Chị gái và tớ rất thích làm vòng tay hạt cườm và móc khóa. Hôm qua chúng tớ đã làm được 20 chiếc vòng rực rỡ sắc màu!'
      },
      {
        speaker: 'Lan',
        avatarEmoji: '👧',
        text: 'That is wonderful! I am knitting two warm wool scarves to sell at the fair.',
        textVi: 'Tuyệt vời quá! Tớ thì đang đan 2 chiếc khăn len ấm áp để bán tại hội chợ.'
      },
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'Knitting requires so much patience! All money from the fair will support children in the mountain villages.',
        textVi: 'Đan len đòi hỏi nhiều kiên nhẫn lắm! Toàn bộ số tiền thu được từ hội chợ sẽ hỗ trợ trẻ em ở các bản làng vùng cao.'
      },
      {
        speaker: 'Lan',
        avatarEmoji: '👧',
        text: 'I am so glad our leisure hobbies can help others in need!',
        textVi: 'Tớ rất vui vì những sở thích lúc rảnh rỗi của chúng mình có thể giúp đỡ những người có hoàn cảnh khó khăn!'
      }
    ],
    questions: [
      {
        id: 'u1_l3_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What event are Lan and Nick preparing for this Saturday?',
        options: ['The school charity fair', 'A math competition', 'A sports festival', 'A school camping trip'],
        correctAnswer: 'The school charity fair',
        explanation: 'Dẫn chứng: Lan nói "...preparing anything for the school charity fair this Saturday?"'
      },
      {
        id: 'u1_l3_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What handmade items did Nick and his sister make yesterday?',
        options: ['Twenty colorful bead bracelets and keychains', 'Ten paper airplanes', 'A large wooden table', 'Five knitted hats'],
        correctAnswer: 'Twenty colorful bead bracelets and keychains',
        explanation: 'Dẫn chứng: Nick nói "We made twenty colorful bracelets yesterday!"'
      },
      {
        id: 'u1_l3_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is Lan currently making for the fair?',
        options: ['Knitting two warm wool scarves', 'Baking chocolate cakes', 'Drawing landscape paintings', 'Building a robot model'],
        correctAnswer: 'Knitting two warm wool scarves',
        explanation: 'Dẫn chứng: Lan nói "I am knitting two warm wool scarves to sell at the fair."'
      },
      {
        id: 'u1_l3_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who will receive support from the money raised at the school charity fair?',
        options: [
          'Children in the mountain villages',
          'Professional football players',
          'Game developers',
          'Tourists visiting the city'
        ],
        correctAnswer: 'Children in the mountain villages',
        explanation: 'Dẫn chứng: Nick nói "...will support children in the mountain villages."'
      },
      {
        id: 'u1_l3_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why does Lan feel so glad and proud?',
        options: [
          'Because their leisure hobbies can help others in need',
          'Because she won first prize in gaming',
          'Because she does not have to go to school',
          'Because she made a lot of money for herself'
        ],
        correctAnswer: 'Because their leisure hobbies can help others in need',
        explanation: 'Dẫn chứng: Lan nói "I am so glad our leisure hobbies can help others in need!"'
      },
      {
        id: 'u1_l3_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How many bead bracelets did Nick and his sister make yesterday?',
        options: ['20', '10', '5', '50'],
        correctAnswer: '20',
        explanation: 'Dẫn chứng: "We made twenty colorful bracelets yesterday!"'
      },
      {
        id: 'u1_l3_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What material are Lan\'s scarves made of?',
        options: ['Wool', 'Plastic', 'Silk', 'Paper'],
        correctAnswer: 'Wool',
        explanation: 'Dẫn chứng: "...two warm wool scarves..."'
      },
      {
        id: 'u1_l3_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'According to Nick, what mental quality does knitting require?',
        options: ['Patience', 'Speed', 'Rudeness', 'Carelessness'],
        correctAnswer: 'Patience',
        explanation: 'Dẫn chứng: Nick nói "Knitting requires so much patience!"'
      },
      {
        id: 'u1_l3_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'On which day of the week will the charity fair take place?',
        options: ['Saturday', 'Sunday', 'Friday', 'Tuesday'],
        correctAnswer: 'Saturday',
        explanation: 'Dẫn chứng: "...this Saturday?"'
      },
      {
        id: 'u1_l3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What verb does Nick use to show his passion for making bead bracelets?',
        options: ['adore', 'detest', 'hate', 'refuse'],
        correctAnswer: 'adore',
        explanation: 'Dẫn chứng: Nick nói "My sister and I adore making bead bracelets..."'
      }
    ]
  },
  {
    id: 'u1_list_d4',
    title: 'Dialogue 4: Outdoor Skateboarding & Weekend Sports',
    description: 'Nghe cuộc đối thoại giữa Huy và Brian về việc rèn luyện thể thao trượt ván và tránh xa màn hình điện thoại.',
    dialogue: [
      {
        speaker: 'Huy',
        avatarEmoji: '👦',
        text: 'Hey Brian, do you want to play video games online with me this afternoon?',
        textVi: 'Này Brian, chiều nay cậu có muốn chơi game online với tớ không?'
      },
      {
        speaker: 'Brian',
        avatarEmoji: '👱',
        text: 'Thanks Huy, but I promised myself to reduce my screen time. I am crazy about skateboarding and I am heading to the square!',
        textVi: 'Cảm ơn Huy, nhưng tớ đã tự hứa sẽ giảm thời gian dùng màn hình. Tớ cực mê trượt ván và tớ đang chuẩn bị ra quảng trường đây!'
      },
      {
        speaker: 'Huy',
        avatarEmoji: '👦',
        text: 'Is skateboarding difficult to learn? I am afraid of falling down.',
        textVi: 'Trượt ván có khó học không? Tớ hơi sợ bị ngã.'
      },
      {
        speaker: 'Brian',
        avatarEmoji: '👱',
        text: 'Not if you wear proper safety gear like knee pads and a helmet. I can teach you the basics!',
        textVi: 'Không hề nếu cậu đeo đủ đồ bảo hộ như đệm đầu gối và mũ bảo hiểm. Tớ có thể dạy cậu những động tác cơ bản!'
      },
      {
        speaker: 'Huy',
        avatarEmoji: '👦',
        text: 'That sounds great! Let me grab my sneakers and meet you at the central park in 15 minutes.',
        textVi: 'Nghe hay đấy! Để tớ lấy giày thể thao và gặp cậu ở công viên trung tâm sau 15 phút nhé.'
      }
    ],
    questions: [
      {
        id: 'u1_l4_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Huy initially invite Brian to do this afternoon?',
        options: ['Play video games online', 'Go to the movie theater', 'Do math homework', 'Cook dinner'],
        correctAnswer: 'Play video games online',
        explanation: 'Dẫn chứng: Huy nói "Hey Brian, do you want to play video games online with me this afternoon?"'
      },
      {
        id: 'u1_l4_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why did Brian decline the video game invitation?',
        options: [
          'Because he promised himself to reduce screen time and go skateboarding',
          'Because he had to wash dishes',
          'Because his computer was broken',
          'Because he was sleepy'
        ],
        correctAnswer: 'Because he promised himself to reduce screen time and go skateboarding',
        explanation: 'Dẫn chứng: Brian nói "...I promised myself to reduce my screen time. I am crazy about skateboarding..."'
      },
      {
        id: 'u1_l4_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What was Huy worried about when thinking of learning skateboarding?',
        options: ['He was afraid of falling down', 'He had no money', 'He had no time', 'He hated fresh air'],
        correctAnswer: 'He was afraid of falling down',
        explanation: 'Dẫn chứng: Huy nói "Is skateboarding difficult to learn? I am afraid of falling down."'
      },
      {
        id: 'u1_l4_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What safety gear did Brian advise Huy to wear?',
        options: ['Knee pads and a helmet', 'A heavy winter coat', 'Swim goggles and fins', 'A golden watch'],
        correctAnswer: 'Knee pads and a helmet',
        explanation: 'Dẫn chứng: Brian nói "...wear proper safety gear like knee pads and a helmet."'
      },
      {
        id: 'u1_l4_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where and when will Huy and Brian meet?',
        options: [
          'At the central park in 15 minutes',
          'At school tomorrow morning',
          'At the library next week',
          'In front of the hospital at midnight'
        ],
        correctAnswer: 'At the central park in 15 minutes',
        explanation: 'Dẫn chứng: Huy nói "...meet you at the central park in 15 minutes."'
      },
      {
        id: 'u1_l4_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What shoes will Huy put on before going out?',
        options: ['Sneakers', 'High heels', 'Snow boots', 'Slippers'],
        correctAnswer: 'Sneakers',
        explanation: 'Dẫn chứng: Huy nói "Let me grab my sneakers..."'
      },
      {
        id: 'u1_l4_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What phrase did Brian use to describe his enthusiasm for skateboarding?',
        options: ['crazy about', 'scared of', 'tired of', 'annoyed with'],
        correctAnswer: 'crazy about',
        explanation: 'Dẫn chứng: Brian nói "I am crazy about skateboarding..."'
      },
      {
        id: 'u1_l4_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Brian offer to teach Huy?',
        options: ['The basics of skateboarding', 'Advanced piano music', 'French grammar', 'Rocket science'],
        correctAnswer: 'The basics of skateboarding',
        explanation: 'Dẫn chứng: Brian nói "I can teach you the basics!"'
      },
      {
        id: 'u1_l4_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does "safety gear" mean in Vietnamese?',
        options: ['Đồ bảo hộ an toàn', 'Dụng cụ sửa xe đạp', 'Bộ đồ chơi điện tử', 'Thùng rác công cộng'],
        correctAnswer: 'Đồ bảo hộ an toàn',
        explanation: 'Safety gear là trang thiết bị/đồ bảo hộ an toàn.'
      },
      {
        id: 'u1_l4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What positive change does Huy make during the dialogue?',
        options: [
          'He shifts from playing video games indoors to trying an active outdoor sport',
          'He cancels all his school classes',
          'He decides to buy an expensive television',
          'He refuses to exercise forever'
        ],
        correctAnswer: 'He shifts from playing video games indoors to trying an active outdoor sport',
        explanation: 'Huy chuyển từ ý định chơi game trên màn hình sang hào hứng tham gia trượt ván ngoài trời cùng bạn.'
      }
    ]
  },
  {
    id: 'u1_list_d5',
    title: 'Dialogue 5: The Weekend DIY Dollhouse Workshop',
    description: 'Nghe cuộc nói chuyện giữa Hoa và Lisa về buổi workshop làm nhà búp bê mini và đồ thủ công.',
    dialogue: [
      {
        speaker: 'Hoa',
        avatarEmoji: '👧',
        text: 'Lisa, look at this tiny wooden chair! I made it at the DIY dollhouse workshop.',
        textVi: 'Lisa, nhìn chiếc ghế gỗ mini này đi! Tớ đã tự làm nó tại buổi workshop nhà búp bê DIY đấy.'
      },
      {
        speaker: 'Lisa',
        avatarEmoji: '👱‍♀️',
        text: 'Wow, it is so cute and delicate! How long did it take you to assemble?',
        textVi: 'Chao ôi, nó dễ thương và tinh xảo quá! Cậu mất bao lâu để lắp ráp xong?'
      },
      {
        speaker: 'Hoa',
        avatarEmoji: '👧',
        text: 'About two hours. Building miniatures requires a lot of patience, but it really relieves stress.',
        textVi: 'Khoảng hai tiếng. Làm đồ mô hình mini đòi hỏi rất nhiều kiên nhẫn, nhưng nó thực sự giúp giải tỏa căng thẳng.'
      },
      {
        speaker: 'Lisa',
        avatarEmoji: '👱‍♀️',
        text: 'Are they organizing another workshop next Saturday? I would love to make a miniature bookshelf!',
        textVi: 'Họ có tổ chức buổi workshop nào khác vào thứ Bảy tới không? Tớ rất muốn làm một chiếc giá sách mini!'
      },
      {
        speaker: 'Hoa',
        avatarEmoji: '👧',
        text: 'Yes, at the community youth center from 2:00 PM to 4:30 PM. I will register for both of us!',
        textVi: 'Có đấy, tại trung tâm thanh thiếu niên cộng đồng từ 2h chiều đến 4h30 chiều. Tớ sẽ đăng ký cho cả hai chúng mình nhé!'
      }
    ],
    questions: [
      {
        id: 'u1_l5_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What miniature item did Hoa make at the DIY workshop?',
        options: ['A tiny wooden chair', 'A full-size car', 'A glass water bottle', 'A paper airplane'],
        correctAnswer: 'A tiny wooden chair',
        explanation: 'Dẫn chứng: Hoa nói "look at this tiny wooden chair! I made it at the DIY dollhouse workshop."'
      },
      {
        id: 'u1_l5_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How long did it take Hoa to assemble the tiny wooden chair?',
        options: ['About two hours', 'Five minutes', 'Three days', 'One full month'],
        correctAnswer: 'About two hours',
        explanation: 'Dẫn chứng: Hoa nói "About two hours."'
      },
      {
        id: 'u1_l5_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What miniature craft does Lisa want to build at the next workshop?',
        options: ['A miniature bookshelf', 'A giant bicycle', 'A large television', 'A winter scarf'],
        correctAnswer: 'A miniature bookshelf',
        explanation: 'Dẫn chứng: Lisa nói "I would love to make a miniature bookshelf!"'
      },
      {
        id: 'u1_l5_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where will the next workshop take place?',
        options: [
          'At the community youth center',
          'At the city airport',
          'At the train station',
          'In a supermarket basement'
        ],
        correctAnswer: 'At the community youth center',
        explanation: 'Dẫn chứng: Hoa nói "...at the community youth center..."'
      },
      {
        id: 'u1_l5_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What time does the Saturday workshop start and finish?',
        options: [
          'From 2:00 PM to 4:30 PM',
          'From 6:00 AM to 8:00 AM',
          'From 8:00 PM to midnight',
          'From 12:00 PM to 1:00 PM'
        ],
        correctAnswer: 'From 2:00 PM to 4:30 PM',
        explanation: 'Dẫn chứng: "...from 2:00 PM to 4:30 PM."'
      },
      {
        id: 'u1_l5_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What adjectives did Lisa use to describe Hoa\'s miniature chair?',
        options: ['Cute and delicate', 'Ugly and dirty', 'Broken and heavy', 'Dangerous and sharp'],
        correctAnswer: 'Cute and delicate',
        explanation: 'Dẫn chứng: Lisa nói "Wow, it is so cute and delicate!"'
      },
      {
        id: 'u1_l5_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'According to Hoa, what does building miniatures help do after stressful study?',
        options: ['It relieves stress', 'It creates headache', 'It wastes study time', 'It causes sadness'],
        correctAnswer: 'It relieves stress',
        explanation: 'Dẫn chứng: Hoa nói "...it really relieves stress."'
      },
      {
        id: 'u1_l5_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who will register for the workshop for both girls?',
        options: ['Hoa', 'Lisa\'s mom', 'Their English teacher', 'The workshop manager'],
        correctAnswer: 'Hoa',
        explanation: 'Dẫn chứng: Hoa nói "I will register for both of us!"'
      },
      {
        id: 'u1_l5_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What mental attribute is essential for assembling miniatures?',
        options: ['Patience', 'Carelessness', 'Impatience', 'Laziness'],
        correctAnswer: 'Patience',
        explanation: 'Dẫn chứng: "Building miniatures requires a lot of patience..."'
      },
      {
        id: 'u1_l5_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of this dialogue?',
        options: [
          'Participating in a DIY miniature dollhouse crafting workshop',
          'Cooking Italian pizza at home',
          'Repairing electrical lights in the bedroom',
          'Buying expensive furniture at the mall'
        ],
        correctAnswer: 'Participating in a DIY miniature dollhouse crafting workshop',
        explanation: 'Cuộc trò chuyện xoay quanh trải nghiệm và đăng ký tham gia workshop làm nhà búp bê thủ công DIY.'
      }
    ]
  }
];
