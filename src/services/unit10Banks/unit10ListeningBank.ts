import { Question, ListeningDialogueLine } from '../../types';

export interface ListeningDialogueOption {
  id: string;
  title: string;
  description: string;
  dialogue: ListeningDialogueLine[];
  questions: Question[];
}

export const UNIT_10_LISTENING_DIALOGUES: ListeningDialogueOption[] = [
  {
    id: 'u10_list_d1',
    title: 'Dialogue 1: Testing a 3D Hologram Video Call Between London and Hanoi',
    description: 'Listen to an exciting conversation between Phong in Hanoi and his friend Nick in London as they test their new 3D holographic projection devices.',
    dialogue: [
      {
        speaker: 'Phong',
        text: 'Hi Nick! Can you see and hear me clearly? I have just turned on my new 3D holographic projector in my study room.',
        translation: 'Chào Nick! Cậu có nhìn thấy và nghe tớ rõ không? Tớ vừa bật máy chiếu hình ba chiều 3D mới trong phòng học nè.'
      },
      {
        speaker: 'Nick',
        text: 'Wow, this is unbelievable, Phong! Your 3D hologram is appearing right in the middle of my room in London! It looks like you are standing right in front of me.',
        translation: 'Ồ, thật không thể tin được, Phong ơi! Hình ảnh 3D của cậu đang hiện lên ngay giữa phòng tớ ở London! Cứ như cậu đang đứng trước mặt tớ vậy.'
      },
      {
        speaker: 'Phong',
        text: 'It is amazing, isn\'t it? I can see your full-body avatar with zero delay thanks to the high-speed 6G wireless connection.',
        translation: 'Tuyệt vời quá đúng không? Tớ có thể nhìn thấy hình ảnh toàn thân của cậu mà không hề bị trễ nhờ kết nối không dây 6G tốc độ cao.'
      },
      {
        speaker: 'Nick',
        text: 'At 8 o\'clock tomorrow evening, our science club will be holding our first international hologram meeting to discuss climate change solutions.',
        translation: 'Vào 8 giờ tối mai, câu lạc bộ khoa học của chúng ta sẽ tổ chức buổi họp 3D quốc tế đầu tiên để thảo luận các giải pháp chống biến đổi khí hậu.'
      },
      {
        speaker: 'Phong',
        text: 'I have already added the schedule to my smart calendar. See you in cyberspace tomorrow night, Nick!',
        translation: 'Tớ đã thêm lịch vào lịch thông minh rồi. Hẹn gặp cậu trong không gian mạng tối mai nhé Nick!'
      },
      {
        speaker: 'Nick',
        text: 'See you tomorrow! Don\'t forget to charge your holographic lens battery!',
        translation: 'Hẹn gặp ngày mai! Đừng quên sạc pin cho thấu kính 3D của cậu nhé!'
      }
    ],
    questions: [
      {
        id: 'u10_l1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where are Phong and Nick located during their conversation?',
        options: [
          'Phong is in Hanoi and Nick is in London',
          'Both are in a classroom in New York',
          'Phong is in Tokyo and Nick is in Paris',
          'Both are on a spaceship to Mars'
        ],
        correctAnswer: 'Phong is in Hanoi and Nick is in London',
        explanation: 'Dẫn chứng: Phong ở Hà Nội và Nick ở London ("...in my room in London").'
      },
      {
        id: 'u10_l1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What technology were the two friends testing?',
        options: [
          'A 3D holographic projection video call',
          'An old cassette tape recorder',
          'A landline wired telephone',
          'A carrier pigeon system'
        ],
        correctAnswer: 'A 3D holographic projection video call',
        explanation: 'Dẫn chứng: "...turned on my new 3D holographic projector... Your 3D hologram is appearing right in the middle of my room..."'
      },
      {
        id: 'u10_l1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why was there zero lag or delay in their holographic transmission?',
        options: [
          'Thanks to a high-speed 6G wireless connection',
          'Because they were connected by a long copper wire',
          'Because they were in the same room',
          'Because they used batteries from 1990'
        ],
        correctAnswer: 'Thanks to a high-speed 6G wireless connection',
        explanation: 'Dẫn chứng: "...with zero delay thanks to the high-speed 6G wireless connection."'
      },
      {
        id: 'u10_l1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'When will their science club hold their international meeting?',
        options: [
          'At 8 o\'clock tomorrow evening',
          'At 6 o\'clock this morning',
          'Next month on Sunday',
          'In three weeks'
        ],
        correctAnswer: 'At 8 o\'clock tomorrow evening',
        explanation: 'Dẫn chứng: "At 8 o\'clock tomorrow evening, our science club will be holding our first international hologram meeting..."'
      },
      {
        id: 'u10_l1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the topic of tomorrow\'s club meeting?',
        options: [
          'Climate change solutions',
          'Cooking Italian pizza',
          'Buying second-hand clothes',
          'Playing football video games'
        ],
        correctAnswer: 'Climate change solutions',
        explanation: 'Dẫn chứng: "...to discuss climate change solutions."'
      },
      {
        id: 'u10_l1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Nick remind Phong to do before the meeting?',
        options: [
          'Charge his holographic lens battery',
          'Clean his classroom blackboard',
          'Buy a new telephone',
          'Print 100 pages of notes'
        ],
        correctAnswer: 'Charge his holographic lens battery',
        explanation: 'Dẫn chứng: "Don\'t forget to charge your holographic lens battery!"'
      },
      {
        id: 'u10_l1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How did Nick describe seeing Phong\'s hologram?',
        options: [
          'It looked like Phong was standing right in front of him',
          'It was blurry and hard to recognize',
          'It was like a tiny cartoon drawing',
          'It was completely black and white'
        ],
        correctAnswer: 'It looked like Phong was standing right in front of him',
        explanation: 'Dẫn chứng: "It looks like you are standing right in front of me."'
      },
      {
        id: 'u10_l1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which phrase describes communicating over the internet in the future?',
        options: ['In cyberspace', 'In physical envelopes', 'Via paper telegrams', 'Through smoke signals'],
        correctAnswer: 'In cyberspace',
        explanation: 'Dẫn chứng: "See you in cyberspace tomorrow night, Nick!"'
      },
      {
        id: 'u10_l1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which verb tense did Nick use in "our science club will be holding our meeting"?',
        options: [
          'Future Continuous tense (Thì tương lai tiếp diễn)',
          'Past Simple tense',
          'Present Perfect tense',
          'Past Continuous tense'
        ],
        correctAnswer: 'Future Continuous tense (Thì tương lai tiếp diễn)',
        explanation: 'Cấu trúc "will be holding" là thì Tương lai tiếp diễn.'
      },
      {
        id: 'u10_l1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main benefit of holographic calls demonstrated in this conversation?',
        options: [
          'Enabling realistic, real-time presence across continents without travel',
          'Making phone bills completely free forever',
          'Eliminating the need to study English',
          'Allowing people to travel physically through space'
        ],
        correctAnswer: 'Enabling realistic, real-time presence across continents without travel',
        explanation: 'Lợi ích chính là tạo cảm giác hiện diện chân thực xuyên lục địa mà không cần phải di chuyển.'
      }
    ]
  },
  {
    id: 'u10_list_d2',
    title: 'Dialogue 2: A Tour of the Virtual Reality Science Lab',
    description: 'Listen to a science teacher, Ms. Thu, guiding her students Linh and Duong through a virtual reality biology simulation.',
    dialogue: [
      {
        speaker: 'Ms. Thu',
        text: 'Welcome to our school\'s smart VR laboratory, Linh and Duong. Put on your VR goggles and haptic sensor gloves now.',
        translation: 'Chào mừng các em đến với phòng thí nghiệm thực tế ảo thông minh của trường, Linh và Dương. Bây giờ hãy đeo kính thực tế ảo và găng tay cảm biến xúc giác vào.'
      },
      {
        speaker: 'Linh',
        text: 'Teacher, this is unbelievable! The classroom has transformed into a giant 3D human body. We are standing right inside a blood vessel!',
        translation: 'Cô ơi, thật không thể tin nổi! Lớp học đã biến thành một cơ thể người 3D khổng lồ. Chúng em đang đứng ngay trong một mạch máu!'
      },
      {
        speaker: 'Duong',
        text: 'Look, Linh! Those red blood cells are floating past us carrying oxygen. Can I touch them with my sensor gloves, teacher?',
        translation: 'Nhìn kìa Linh! Những tế bào hồng cầu đang trôi qua mang theo oxy. Em có thể dùng găng tay cảm biến chạm vào chúng không thưa cô?'
      },
      {
        speaker: 'Ms. Thu',
        text: 'Yes, Duong. The haptic feedback will let you feel their texture and movement. In 20 minutes, our guest speaker from Harvard will be joining us via hologram to explain immune responses.',
        translation: 'Được chứ Dương. Phản hồi xúc giác sẽ cho em cảm nhận được kết cấu và chuyển động của chúng. Trong 20 phút nữa, diễn giả khách mời từ Harvard sẽ tham gia cùng chúng ta qua hình 3 chiều để giải thích về phản ứng miễn dịch.'
      },
      {
        speaker: 'Linh',
        text: 'Learning science in virtual reality makes difficult medical concepts so vivid and easy to understand!',
        translation: 'Học khoa học trong thực tế ảo khiến các khái niệm y khoa phức tạp trở nên thật sinh động và dễ hiểu!'
      },
      {
        speaker: 'Ms. Thu',
        text: 'That\'s right! Tomorrow morning, we will be exploring the solar system and walking on Mars virtually.',
        translation: 'Đúng vậy! Sáng mai chúng ta sẽ khám phá hệ mặt trời và bước đi trên sao Hỏa trong không gian ảo.'
      }
    ],
    questions: [
      {
        id: 'u10_l2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where are Ms. Thu and her students conducting their science lesson?',
        options: [
          'In the school\'s smart VR laboratory',
          'At a traditional outdoor farm',
          'Inside a crowded supermarket',
          'On a public bus'
        ],
        correctAnswer: 'In the school\'s smart VR laboratory',
        explanation: 'Dẫn chứng: "Welcome to our school\'s smart VR laboratory..."'
      },
      {
        id: 'u10_l2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What equipment did the students put on?',
        options: [
          'VR goggles and haptic sensor gloves',
          'Swimming goggles and flippers',
          'Heavy winter coats and boots',
          'Paper masks and headphones'
        ],
        correctAnswer: 'VR goggles and haptic sensor gloves',
        explanation: 'Dẫn chứng: "Put on your VR goggles and haptic sensor gloves now."'
      },
      {
        id: 'u10_l2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What environment was simulated in the virtual world?',
        options: [
          'Inside a giant 3D human blood vessel',
          'Deep inside the Amazon river',
          'On top of Mount Everest',
          'Inside a medieval castle'
        ],
        correctAnswer: 'Inside a giant 3D human blood vessel',
        explanation: 'Dẫn chứng: "...transformed into a giant 3D human body. We are standing right inside a blood vessel!"'
      },
      {
        id: 'u10_l2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What were the red blood cells doing in the simulation?',
        options: [
          'Floating past carrying oxygen',
          'Building wooden houses',
          'Singing songs in English',
          'Sleeping on the floor'
        ],
        correctAnswer: 'Floating past carrying oxygen',
        explanation: 'Dẫn chứng: "...red blood cells are floating past us carrying oxygen."'
      },
      {
        id: 'u10_l2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does the haptic feedback in sensor gloves allow users to do?',
        options: [
          'Feel the physical texture and movement of virtual objects',
          'Listen to radio stations',
          'Shoot laser beams at enemies',
          'Change the room temperature'
        ],
        correctAnswer: 'Feel the physical texture and movement of virtual objects',
        explanation: 'Dẫn chứng: "The haptic feedback will let you feel their texture and movement."'
      },
      {
        id: 'u10_l2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who will be joining the class via hologram in 20 minutes?',
        options: [
          'A guest speaker from Harvard',
          'A famous pop singer',
          'A movie actor',
          'A professional football player'
        ],
        correctAnswer: 'A guest speaker from Harvard',
        explanation: 'Dẫn chứng: "...our guest speaker from Harvard will be joining us via hologram..."'
      },
      {
        id: 'u10_l2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What will the class be exploring tomorrow morning in VR?',
        options: [
          'The solar system and walking on Mars',
          'A fast-food restaurant kitchen',
          'A car manufacturing plant',
          'A shopping mall in London'
        ],
        correctAnswer: 'The solar system and walking on Mars',
        explanation: 'Dẫn chứng: "Tomorrow morning, we will be exploring the solar system and walking on Mars virtually."'
      },
      {
        id: 'u10_l2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "vivid" in Linh\'s sentence means:',
        options: ['Clear, lively, and realistic', 'Dull and boring', 'Dark and scary', 'Silent and frozen'],
        correctAnswer: 'Clear, lively, and realistic',
        explanation: 'Vivid có nghĩa là sống động, trực quan và rõ ràng.'
      },
      {
        id: 'u10_l2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main advantage of VR science education highlighted by Linh?',
        options: [
          'It makes complex concepts vivid and easy to understand',
          'It means students never have to take tests',
          'It allows students to skip going to school',
          'It costs less than drawing paper'
        ],
        correctAnswer: 'It makes complex concepts vivid and easy to understand',
        explanation: 'Dẫn chứng: "Learning science in virtual reality makes difficult medical concepts so vivid and easy to understand!"'
      },
      {
        id: 'u10_l2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which future tense sentence is used in the dialogue?',
        options: [
          'Tomorrow morning, we will be exploring the solar system',
          'Yesterday we explored the solar system',
          'We have explored the solar system last week',
          'We are explore the solar system now'
        ],
        correctAnswer: 'Tomorrow morning, we will be exploring the solar system',
        explanation: '"will be exploring" là thì Tương lai tiếp diễn biểu thị hành động sẽ đang diễn ra vào sáng mai.'
      }
    ]
  },
  {
    id: 'u10_list_d3',
    title: 'Dialogue 3: Discussing AI Neural Translators and Future Telepathy',
    description: 'Listen to a discussion between two high school tech enthusiasts, Khoa and An, about smart translation earbuds and brain-wave telepathy.',
    dialogue: [
      {
        speaker: 'Khoa',
        text: 'An, have you seen the new wireless AI translation earbuds that my brother brought home yesterday?',
        translation: 'An ơi, cậu đã thấy chiếc tai nghe dịch thuật AI không dây mà anh trai tớ mang về hôm qua chưa?'
      },
      {
        speaker: 'An',
        text: 'Not yet! How does it work? Can it translate conversations in real time?',
        translation: 'Chưa! Nó hoạt động thế nào vậy? Nó có thể dịch các cuộc trò chuyện theo thời gian thực không?'
      },
      {
        speaker: 'Khoa',
        text: 'Yes! When a Spanish tourist spoke to him, the earbud translated Spanish into Vietnamese directly into his ear with a latency of only 0.2 seconds.',
        translation: 'Có chứ! Khi một du khách Tây Ban Nha nói chuyện với anh ấy, tai nghe đã dịch tiếng Tây Ban Nha sang tiếng Việt trực tiếp vào tai anh ấy với độ trễ chỉ 0,2 giây.'
      },
      {
        speaker: 'An',
        text: 'That\'s incredible. Scientists say that in twenty years, we might not even need audio earbuds because brain-computer interfaces will enable direct neural telepathy.',
        translation: 'Tuyệt thật đấy. Các nhà khoa học nói rằng trong 20 năm nữa, chúng ta thậm chí có thể không cần tai nghe vì giao diện não-máy tính sẽ cho phép thần giao cách cảm trực tiếp.'
      },
      {
        speaker: 'Khoa',
        text: 'You mean we will be transmitting thoughts, images, and feelings directly from brain to brain?',
        translation: 'Ý cậu là chúng ta sẽ truyền suy nghĩ, hình ảnh và cảm xúc trực tiếp từ não này sang não khác ư?'
      },
      {
        speaker: 'An',
        text: 'Exactly! But we will still need strong cybersecurity and privacy firewalls so nobody can read our private thoughts without permission.',
        translation: 'Chính xác! Nhưng chúng ta vẫn sẽ cần an ninh mạng mạnh mẽ và tường lửa bảo mật để không ai có thể đọc được suy nghĩ riêng tư của chúng ta nếu chưa được phép.'
      }
    ],
    questions: [
      {
        id: 'u10_l3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What smart gadget was Khoa\'s brother using?',
        options: [
          'Wireless AI real-time translation earbuds',
          'A solar-powered calculator',
          'A cassette tape player',
          'A wired landline phone'
        ],
        correctAnswer: 'Wireless AI real-time translation earbuds',
        explanation: 'Dẫn chứng: "...wireless AI translation earbuds that my brother brought home..."'
      },
      {
        id: 'u10_l3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which language did the earbud translate into Vietnamese for Khoa\'s brother?',
        options: ['Spanish', 'French', 'Russian', 'Arabic'],
        correctAnswer: 'Spanish',
        explanation: 'Dẫn chứng: "When a Spanish tourist spoke to him, the earbud translated Spanish into Vietnamese..."'
      },
      {
        id: 'u10_l3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How fast was the translation latency of the smart earbud?',
        options: ['Only 0.2 seconds', 'Ten minutes', 'One hour', 'Five seconds'],
        correctAnswer: 'Only 0.2 seconds',
        explanation: 'Dẫn chứng: "...with a latency of only 0.2 seconds."'
      },
      {
        id: 'u10_l3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What technology does An predict will emerge in twenty years?',
        options: [
          'Direct neural telepathy via brain-computer interfaces',
          'Writing letters on tree leaves',
          'Carrying paper dictionaries everywhere',
          'Returning to telegraph wires'
        ],
        correctAnswer: 'Direct neural telepathy via brain-computer interfaces',
        explanation: 'Dẫn chứng: "...brain-computer interfaces will enable direct neural telepathy."'
      },
      {
        id: 'u10_l3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What could people transmit directly through neural telepathy?',
        options: [
          'Thoughts, images, and feelings from brain to brain',
          'Physical food parcels',
          'Heavy wooden furniture',
          'Rainwater'
        ],
        correctAnswer: 'Thoughts, images, and feelings from brain to brain',
        explanation: 'Dẫn chứng: "...transmitting thoughts, images, and feelings directly from brain to brain..."'
      },
      {
        id: 'u10_l3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What crucial concern did An raise regarding future telepathy?',
        options: [
          'Cybersecurity, privacy firewalls, and unauthorized thought reading',
          'The price of paper notebooks',
          'The weight of physical backpacks',
          'The color of earbud cables'
        ],
        correctAnswer: 'Cybersecurity, privacy firewalls, and unauthorized thought reading',
        explanation: 'Dẫn chứng: "...we will still need strong cybersecurity and privacy firewalls so nobody can read our private thoughts without permission."'
      },
      {
        id: 'u10_l3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "latency" in technical communication refers to:',
        options: ['Time delay in data transmission', 'The volume of sound', 'The color of a screen', 'The battery size'],
        correctAnswer: 'Time delay in data transmission',
        explanation: 'Latency là độ trễ thời gian trong truyền tải dữ liệu số.'
      },
      {
        id: 'u10_l3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The term "telepathy" literally means:',
        options: [
          'Mind-to-mind communication without speech or physical contact',
          'Sending postcards by post',
          'Taking photos with digital cameras',
          'Listening to classical music'
        ],
        correctAnswer: 'Mind-to-mind communication without speech or physical contact',
        explanation: 'Telepathy là thần giao cách cảm (truyền suy nghĩ không qua lời nói hay tiếp xúc vật lý).'
      },
      {
        id: 'u10_l3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does "firewall" mean in digital security context?',
        options: [
          'A security system that blocks unauthorized access to data',
          'A wall built of fire bricks',
          'A kitchen oven',
          'A fireplace in a wooden cabin'
        ],
        correctAnswer: 'A security system that blocks unauthorized access to data',
        explanation: 'Firewall trong an ninh mạng là tường lửa ngăn chặn truy cập trái phép.'
      },
      {
        id: 'u10_l3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the overall theme of Khoa and An\'s dialogue?',
        options: [
          'The revolutionary potential and privacy considerations of future communication tech',
          'How to learn Spanish in three days',
          'The best brand of headphones for gaming',
          'Why tourists visit Vietnam'
        ],
        correctAnswer: 'The revolutionary potential and privacy considerations of future communication tech',
        explanation: 'Chủ đề đối thoại là tiềm năng vượt bậc và những lưu ý bảo mật riêng tư của công nghệ giao tiếp tương lai.'
      }
    ]
  },
  {
    id: 'u10_list_d4',
    title: 'Dialogue 4: A Classroom Debate on Screen Time and Netiquette',
    description: 'Listen to a homeroom discussion led by Teacher Mr. Nam with students Mai and Binh about netiquette and healthy digital boundaries.',
    dialogue: [
      {
        speaker: 'Mr. Nam',
        text: 'Class, as we spend more time communicating online and learning in virtual classrooms, understanding netiquette has become essential. What does netiquette mean to you, Mai?',
        translation: 'Cả lớp, khi chúng ta dành nhiều thời gian giao tiếp trực tuyến và học trong lớp ảo, việc hiểu văn hóa mạng là điều thiết yếu. Văn hóa mạng có ý nghĩa gì đối với em, Mai?'
      },
      {
        speaker: 'Mai',
        text: 'To me, netiquette means being courteous and respectful in online chat groups. We should avoid writing in ALL CAPS because it looks like we are shouting at others.',
        translation: 'Đối với em, văn hóa mạng nghĩa là lịch sự và tôn trọng trong các nhóm chat trực tuyến. Chúng ta nên tránh viết HOA TẤT CẢ các chữ vì trông giống như đang quát tháo vào mặt người khác.'
      },
      {
        speaker: 'Mr. Nam',
        text: 'Excellent point, Mai. And what about managing our digital screen time, Binh?',
        translation: 'Điểm rất hay, Mai. Còn việc quản lý thời gian sử dụng màn hình thì sao hả Bình?'
      },
      {
        speaker: 'Binh',
        text: 'Many students in our grade stay glued to their phones late into the night. I think we should set a rule: no screens during dinner and turning off smart devices at 10 p.m. to protect our eyesight and sleep.',
        translation: 'Nhiều bạn khối mình dán mắt vào điện thoại đến tận khuya. Em nghĩ chúng ta nên đặt quy tắc: không dùng màn hình trong bữa ăn và tắt thiết bị thông minh lúc 10 giờ tối để bảo vệ thị lực và giấc ngủ.'
      },
      {
        speaker: 'Mr. Nam',
        text: 'Wonderful suggestions! Remember, digital communication is a powerful tool to connect humanity, but genuine face-to-face friendships remain irreplaceable.',
        translation: 'Những đề xuất tuyệt vời! Hãy nhớ rằng, truyền thông số là công cụ đắc lực kết nối nhân loại, nhưng tình bạn mặt đối mặt ngoài đời thực vẫn luôn là điều không thể thay thế.'
      }
    ],
    questions: [
      {
        id: 'u10_l4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What topic is Teacher Mr. Nam discussing with his class?',
        options: [
          'Netiquette and healthy screen time management',
          'How to repair bicycle tires',
          'History of ancient Roman roads',
          'Playing professional basketball'
        ],
        correctAnswer: 'Netiquette and healthy screen time management',
        explanation: 'Dẫn chứng: "...understanding netiquette has become essential... managing our digital screen time..."'
      },
      {
        id: 'u10_l4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why did Mai suggest avoiding writing messages in ALL CAPS?',
        options: [
          'Because typing in ALL CAPS looks like shouting angrily at others',
          'Because it uses too much battery',
          'Because keyboards break easily',
          'Because vowels disappear'
        ],
        correctAnswer: 'Because typing in ALL CAPS looks like shouting angrily at others',
        explanation: 'Dẫn chứng: "...avoid writing in ALL CAPS because it looks like we are shouting at others."'
      },
      {
        id: 'u10_l4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What negative habit among students did Binh mention?',
        options: [
          'Staying glued to phones late into the night',
          'Eating too many vegetables',
          'Waking up at 5 a.m. to run',
          'Reading too many paper books'
        ],
        correctAnswer: 'Staying glued to phones late into the night',
        explanation: 'Dẫn chứng: "Many students in our grade stay glued to their phones late into the night."'
      },
      {
        id: 'u10_l4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What specific digital boundary did Binh propose?',
        options: [
          'No screens during family dinner and turning off devices at 10 p.m.',
          'Using phones 24 hours non-stop',
          'Throwing away all computers',
          'Never replying to teachers\' messages'
        ],
        correctAnswer: 'No screens during family dinner and turning off devices at 10 p.m.',
        explanation: 'Dẫn chứng: "...no screens during dinner and turning off smart devices at 10 p.m. to protect our eyesight and sleep."'
      },
      {
        id: 'u10_l4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What key benefit of turning off devices at 10 p.m. was noted by Binh?',
        options: [
          'Protecting eyesight and ensuring healthy sleep',
          'Making the house colder',
          'Getting free Wi-Fi passwords',
          'Making alarms louder'
        ],
        correctAnswer: 'Protecting eyesight and ensuring healthy sleep',
        explanation: 'Dẫn chứng: "...to protect our eyesight and sleep."'
      },
      {
        id: 'u10_l4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Mr. Nam say remains irreplaceable despite high-tech tools?',
        options: [
          'Genuine face-to-face friendships',
          'Expensive smartphones',
          'Fast internet speed',
          'Social media likes'
        ],
        correctAnswer: 'Genuine face-to-face friendships',
        explanation: 'Dẫn chứng: "...genuine face-to-face friendships remain irreplaceable."'
      },
      {
        id: 'u10_l4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "courteous" is closest in meaning to:',
        options: ['Polite and well-mannered', 'Rude and aggressive', 'Loud and funny', 'Lazy and slow'],
        correctAnswer: 'Polite and well-mannered',
        explanation: 'Courteous đồng nghĩa với polite (lịch sự, nhã nhặn).'
      },
      {
        id: 'u10_l4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The phrase "glued to their phones" means:',
        options: [
          'Looking at or using phones constantly and obsessively',
          'Applying sticky glue on phone cases',
          'Losing a phone in the garden',
          'Repairing a cracked phone screen'
        ],
        correctAnswer: 'Looking at or using phones constantly and obsessively',
        explanation: 'Glued to phones là thành ngữ chỉ việc dán mắt vào điện thoại liên tục không dứt.'
      },
      {
        id: 'u10_l4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which of the following violates good netiquette in online groups?',
        options: [
          'Posting offensive comments and spreading unverified rumors',
          'Saying thank you when receiving help',
          'Using emojis politely',
          'Listening quietly during a video lecture'
        ],
        correctAnswer: 'Posting offensive comments and spreading unverified rumors',
        explanation: 'Bình luận xúc phạm và lan truyền tin đồn thất thiệt là hành vi vi phạm nghiêm trọng văn hóa mạng.'
      },
      {
        id: 'u10_l4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main takeaway lesson from this homeroom debate?',
        options: [
          'Use digital technology respectfully and balance screen time with real-life connections',
          'Stop using internet completely in school',
          'Typing in ALL CAPS is the best way to chat',
          'Sleep less to spend more time on social media'
        ],
        correctAnswer: 'Use digital technology respectfully and balance screen time with real-life connections',
        explanation: 'Bài học chính là sử dụng công nghệ văn minh và cân bằng cuộc sống số với các mối quan hệ đời thực.'
      }
    ]
  }
];
