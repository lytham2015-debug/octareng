import { Question } from '../../types';

export interface ReadingPassageOption {
  id: string;
  title: string;
  passageEn: string;
  passageVi: string;
  wordCount: number;
  questions: Question[];
}

export const UNIT_10_READING_PASSAGES: ReadingPassageOption[] = [
  {
    id: 'u10_read_p1',
    title: 'Passage 1: The Evolution of Human Communication: From Smoke Signals to 3D Holograms',
    passageEn: `Human communication has undergone astonishing transformations over the past centuries. In ancient times, civilizations relied on primitive methods such as smoke signals, drum beats, and homing carrier pigeons to transmit messages across vast territories. The invention of the telegraph and the postal mail system in the 19th century accelerated long-distance connectivity, followed by Alexander Graham Bell's telephone, which allowed real-time voice conversations. Today, smartphones, ultra-fast fiber optics, and instant messaging apps connect billions of people in mere milliseconds. However, communication engineers are already looking far beyond flat 2D glass screens. By the middle of the 21st century, interactive 3D holograms will project life-sized, high-definition digital personas right into your living room. Instead of holding a smartphone, users will engage in realistic, holographic conversations where subtle facial expressions and gestures feel completely natural.`,
    passageVi: `Giao tiếp của nhân loại đã trải qua những bước biến chuyển đáng kinh ngạc qua nhiều thế kỷ. Vào thời cổ đại, các nền văn minh dựa vào các phương pháp sơ khai như tín hiệu khói, tiếng trống và chim bồ câu đưa thư để truyền thông điệp qua các vùng lãnh thổ rộng lớn. Việc phát minh ra điện báo và hệ thống bưu chính vào thế kỷ 19 đã đẩy nhanh sự kết nối cự ly xa, tiếp nối bởi điện thoại của Alexander Graham Bell, cho phép trò chuyện bằng giọng nói theo thời gian thực. Ngày nay, điện thoại thông minh, cáp quang siêu tốc và các ứng dụng nhắn tin tức thời kết nối hàng tỷ người chỉ trong vài phần nghìn giây. Tuy nhiên, các kỹ sư truyền thông đang hướng tầm nhìn xa hơn nhiều so với những màn hình kính phẳng 2D. Đến giữa thế kỷ 21, hình ảnh 3D nổi ba chiều tương tác sẽ chiếu các nhân vật kỹ thuật số kích thước thật, độ nét cao ngay vào phòng khách của bạn. Thay vì cầm điện thoại, người dùng sẽ tham gia vào các cuộc trò chuyện ba chiều chân thực, nơi các biểu cảm gương mặt và cử chỉ tinh tế đem lại cảm giác hoàn toàn tự nhiên.`,
    wordCount: 156,
    questions: [
      {
        id: 'u10_r1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which ancient communication methods were mentioned in the passage?',
        options: [
          'Smoke signals, drum beats, and homing pigeons',
          'Satellite video calls and fiber-optic cables',
          '3D holograms and virtual headsets',
          'Social media apps and email'
        ],
        correctAnswer: 'Smoke signals, drum beats, and homing pigeons',
        explanation: 'Dẫn chứng: "...relied on primitive methods such as smoke signals, drum beats, and homing carrier pigeons..."'
      },
      {
        id: 'u10_r1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What major communication breakthrough occurred in the 19th century?',
        options: [
          'The invention of the telegraph and postal mail systems',
          'The launch of commercial space rockets',
          'The creation of 3D contact lenses',
          'The discovery of nuclear energy'
        ],
        correctAnswer: 'The invention of the telegraph and postal mail systems',
        explanation: 'Dẫn chứng: "The invention of the telegraph and the postal mail system in the 19th century accelerated long-distance connectivity..."'
      },
      {
        id: 'u10_r1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who invented the telephone that enabled real-time voice conversations?',
        options: ['Alexander Graham Bell', 'Thomas Edison', 'Isaac Newton', 'Albert Einstein'],
        correctAnswer: 'Alexander Graham Bell',
        explanation: 'Dẫn chứng: "...Alexander Graham Bell\'s telephone, which allowed real-time voice conversations."'
      },
      {
        id: 'u10_r1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How quickly do modern instant messaging apps transmit data across the globe?',
        options: ['In mere milliseconds', 'In several weeks', 'In two hours', 'In six months'],
        correctAnswer: 'In mere milliseconds',
        explanation: 'Dẫn chứng: "...connect billions of people in mere milliseconds."'
      },
      {
        id: 'u10_r1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What technology is expected to replace flat 2D screens by the mid-21st century?',
        options: [
          'Interactive 3D holograms',
          'Black-and-white paper faxes',
          'Morse code telegraphs',
          'Stone carved tablets'
        ],
        correctAnswer: 'Interactive 3D holograms',
        explanation: 'Dẫn chứng: "By the middle of the 21st century, interactive 3D holograms will project life-sized, high-definition digital personas..."'
      },
      {
        id: 'u10_r1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What makes holographic conversations superior to traditional screen calls?',
        options: [
          'They display subtle facial expressions and gestures in 3D realism',
          'They do not require electricity',
          'They only work in total darkness',
          'They can only be used once per year'
        ],
        correctAnswer: 'They display subtle facial expressions and gestures in 3D realism',
        explanation: 'Dẫn chứng: "...where subtle facial expressions and gestures feel completely natural."'
      },
      {
        id: 'u10_r1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "primitive" in the first paragraph is closest in meaning to:',
        options: ['Ancient and simple', 'Modern and complex', 'Expensive and shiny', 'Dangerous and toxic'],
        correctAnswer: 'Ancient and simple',
        explanation: 'Từ "primitive" có nghĩa là sơ khai, cổ xưa và đơn giản.'
      },
      {
        id: 'u10_r1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does the word "personas" refer to in the passage?',
        options: [
          'Digital representations or avatars of people',
          'Computer viruses',
          'Physical wooden tables',
          'Paper envelopes'
        ],
        correctAnswer: 'Digital representations or avatars of people',
        explanation: 'Digital personas là hình ảnh đại diện kỹ thuật số của con người.'
      },
      {
        id: 'u10_r1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which of the following is NOT true according to the passage?',
        options: [
          'Carrier pigeons are faster than modern fiber-optic internet',
          'Alexander Graham Bell invented the telephone',
          'Telegraphs accelerated 19th-century communications',
          'Future holograms will appear life-sized'
        ],
        correctAnswer: 'Carrier pigeons are faster than modern fiber-optic internet',
        explanation: 'Bồ câu đưa thư chắc chắn không thể nhanh hơn internet cáp quang hiện đại.'
      },
      {
        id: 'u10_r1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of the passage?',
        options: [
          'The historical development and future trends of human communication',
          'How to build a wooden telephone',
          'The life of carrier pigeons in Europe',
          'Why people should stop using smartphones'
        ],
        correctAnswer: 'The historical development and future trends of human communication',
        explanation: 'Chủ đề chính xuyên suốt bài là hành trình tiến hóa và xu hướng tương lai của giao tiếp loài người.'
      }
    ]
  },
  {
    id: 'u10_read_p2',
    title: 'Passage 2: Virtual Classrooms and Immersive Learning in the Metaverse',
    passageEn: `Education is on the brink of an unprecedented revolution thanks to virtual reality (VR) and augmented reality (AR) technology. In tomorrow's schools, physical classroom walls will no longer limit where students can learn. By strapping on lightweight VR headsets and tactile sensor gloves, students from across continents will gather inside shared metaverse classrooms. Instead of reading about ancient Egypt from a flat textbook, learners will be walking through the grand hallways of the Pyramids of Giza alongside their digital teacher avatar. During biology classes, students can resize a beating human heart into a giant hologram, stepping inside each ventricle to observe blood flow in microscopic detail. Real-time language translation earbuds will automatically translate foreign languages into the student's native tongue, allowing Japanese, Brazilian, and Vietnamese classmates to discuss projects effortlessly without language barriers.`,
    passageVi: `Giáo dục đang đứng trước thềm một cuộc cách mạng chưa từng có nhờ công nghệ thực tế ảo (VR) và thực tế tăng cường (AR). Trong các trường học tương lai, các bức tường lớp học vật lý sẽ không còn giới hạn nơi học sinh có thể tiếp thu kiến thức. Bằng cách đeo kính thực tế ảo siêu nhẹ và găng tay cảm biến xúc giác, học sinh từ khắp các châu lục sẽ cùng hội tụ trong các lớp học không gian ảo chia sẻ. Thay vì chỉ đọc về Ai Cập cổ đại từ một cuốn sách giáo khoa phẳng, người học sẽ được trực tiếp rảo bước qua những hành lang vĩ đại của Kim tự tháp Giza cùng nhân vật đại diện của giáo viên. Trong các tiết học sinh học, học sinh có thể phóng to một trái tim đang đập thành một hình ảnh ba chiều khổng lồ, bước vào từng tâm thất để quan sát dòng máu chảy với độ chi tiết hiển vi. Tai nghe dịch ngôn ngữ thời gian thực sẽ tự động chuyển đổi tiếng nước ngoài sang tiếng mẹ đẻ của học sinh, giúp các bạn cùng lớp người Nhật, Brazil và Việt Nam thảo luận dự án một cách dễ dàng mà không gặp rào cản ngôn ngữ.`,
    wordCount: 153,
    questions: [
      {
        id: 'u10_r2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which two core technologies are transforming education according to the passage?',
        options: [
          'Virtual reality (VR) and augmented reality (AR)',
          'Diesel engines and steam turbines',
          'Blackboards and chalk',
          'Paper dictionaries and cassette tapes'
        ],
        correctAnswer: 'Virtual reality (VR) and augmented reality (AR)',
        explanation: 'Dẫn chứng: "...thanks to virtual reality (VR) and augmented reality (AR) technology."'
      },
      {
        id: 'u10_r2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What equipment will students wear to enter metaverse classrooms?',
        options: [
          'Lightweight VR headsets and tactile sensor gloves',
          'Heavy metal diving suits',
          'Raincoats and rubber boots',
          'Sunglasses and leather jackets'
        ],
        correctAnswer: 'Lightweight VR headsets and tactile sensor gloves',
        explanation: 'Dẫn chứng: "By strapping on lightweight VR headsets and tactile sensor gloves..."'
      },
      {
        id: 'u10_r2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How will history lessons about ancient Egypt be conducted in the metaverse?',
        options: [
          'Students will virtually walk through the grand Pyramids with their teacher avatar',
          'Students will memorize fifty dates from old encyclopedias',
          'Students will draw pyramids on paper',
          'Students will fly on a real airplane to Cairo every morning'
        ],
        correctAnswer: 'Students will virtually walk through the grand Pyramids with their teacher avatar',
        explanation: 'Dẫn chứng: "...learners will be walking through the grand hallways of the Pyramids of Giza alongside their digital teacher avatar."'
      },
      {
        id: 'u10_r2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What can students do during virtual biology lessons?',
        options: [
          'Resize a beating heart into a giant hologram and step inside it',
          'Dissect real frogs on wooden desks',
          'Draw pictures of plants with colored pencils',
          'Only listen to radio broadcasts'
        ],
        correctAnswer: 'Resize a beating heart into a giant hologram and step inside it',
        explanation: 'Dẫn chứng: "...resize a beating human heart into a giant hologram, stepping inside each ventricle..."'
      },
      {
        id: 'u10_r2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How will students from different nations overcome language barriers?',
        options: [
          'Using real-time language translation earbuds',
          'Communicating only with hand gestures',
          'Hiring professional interpreters for each desk',
          'Learning ten new languages before each class'
        ],
        correctAnswer: 'Using real-time language translation earbuds',
        explanation: 'Dẫn chứng: "Real-time language translation earbuds will automatically translate foreign languages into the student\'s native tongue..."'
      },
      {
        id: 'u10_r2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "tactile" in the text refers to the sense of:',
        options: ['Touch and physical sensation', 'Smell', 'Hearing', 'Taste'],
        correctAnswer: 'Touch and physical sensation',
        explanation: 'Tactile liên quan đến xúc giác (cảm giác chạm vào đồ vật).'
      },
      {
        id: 'u10_r2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is a key benefit of virtual metaverse learning?',
        options: [
          'It provides immersive, borderless, and experiential education',
          'It completely replaces the need for any teachers or students',
          'It makes computers much heavier',
          'It eliminates the need for electricity'
        ],
        correctAnswer: 'It provides immersive, borderless, and experiential education',
        explanation: 'Metaverse giúp việc học trở nên sống động, không biên giới và mang tính trải nghiệm thực tế cao.'
      },
      {
        id: 'u10_r2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The phrase "on the brink of" means:',
        options: ['Very close to experiencing or starting something', 'Far away from', 'Forgetting about', 'Opposed to'],
        correctAnswer: 'Very close to experiencing or starting something',
        explanation: 'On the brink of = cận kề trước ngưỡng cửa một sự kiện/thay đổi lớn.'
      },
      {
        id: 'u10_r2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which nationalities were mentioned as examples of multinational classmates?',
        options: ['Japanese, Brazilian, and Vietnamese', 'French, German, and Spanish', 'Egyptian and Canadian', 'Russian and Italian'],
        correctAnswer: 'Japanese, Brazilian, and Vietnamese',
        explanation: 'Dẫn chứng: "...allowing Japanese, Brazilian, and Vietnamese classmates to discuss projects effortlessly..."'
      },
      {
        id: 'u10_r2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the primary conclusion of the passage?',
        options: [
          'Emerging VR/AR tools will make future learning immersive, interactive, and globally connected',
          'Textbooks should be banned in all schools today',
          'Students will no longer need to study science',
          'Virtual reality only causes headaches'
        ],
        correctAnswer: 'Emerging VR/AR tools will make future learning immersive, interactive, and globally connected',
        explanation: 'Tác giả kết luận công nghệ tương lai sẽ biến đổi việc học thành một trải nghiệm tương tác, nhập vai và kết nối toàn cầu.'
      }
    ]
  },
  {
    id: 'u10_read_p3',
    title: 'Passage 3: The Breakthrough of Brain-to-Brain Telepathy and Neural Links',
    passageEn: `For centuries, telepathy—the direct transmission of thoughts from one mind to another—was considered purely the realm of science fiction and fantasy. However, recent advances in neuroscience and brain-computer interfaces (BCI) are turning this dream into scientific reality. Scientists have developed tiny micro-sensors that can decode brainwave frequencies with incredible precision. When a person imagines a specific word, concept, or emotional feeling, the neural link translates these electrical impulses into encrypted digital signals. These signals are instantly transmitted across wireless networks to a receiver\'s brain-wave headset, where gentle electrical pulses recreate the intended message. In medical trials, this technology is already helping paralyzed individuals communicate with family members simply through thought. In the future, telepathy could allow humans to exchange rich complex memories, artistic inspirations, and technical solutions without uttering a single spoken word.`,
    passageVi: `Trong nhiều thế kỷ, thần giao cách cảm—sự truyền suy nghĩ trực tiếp từ tâm trí người này sang người khác—được coi là hoàn toàn thuộc về lĩnh vực khoa học viễn tưởng và tưởng tượng. Tuy nhiên, những tiến bộ gần đây trong khoa học thần kinh và giao diện não-máy tính (BCI) đang biến ước mơ này thành hiện thực khoa học. Các nhà khoa học đã phát triển những vi cảm biến siêu nhỏ có thể giải mã tần số sóng não với độ chính xác đáng kinh ngạc. Khi một người hình dung một từ, khái niệm hoặc cảm xúc cụ thể, liên kết thần kinh sẽ dịch các xung điện này thành tín hiệu số được mã hóa. Các tín hiệu này được truyền ngay lập tức qua mạng không dây tới tai nghe sóng não của người nhận, nơi các xung điện nhẹ nhàng tái hiện lại thông điệp dự kiến. Trong các thử nghiệm y tế, công nghệ này đã và đang giúp những người bị liệt giao tiếp với người thân chỉ bằng suy nghĩ. Trong tương lai, thần giao cách cảm có thể cho phép con người trao đổi những ký ức phong phú, cảm hứng nghệ thuật và giải pháp kỹ thuật mà không cần nói ra một từ ngữ nào.`,
    wordCount: 157,
    questions: [
      {
        id: 'u10_r3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What was telepathy historically regarded as for centuries?',
        options: [
          'A concept of science fiction and fantasy',
          'A mandatory school subject',
          'A commercial banking tool',
          'An Olympic sports discipline'
        ],
        correctAnswer: 'A concept of science fiction and fantasy',
        explanation: 'Dẫn chứng: "...telepathy—the direct transmission of thoughts... was considered purely the realm of science fiction and fantasy."'
      },
      {
        id: 'u10_r3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What technological system is making brain-to-brain telepathy possible?',
        options: [
          'Brain-computer interfaces (BCI) and micro-sensors',
          'Steam pressure engines',
          'Diesel generators',
          'Rotary landline telephones'
        ],
        correctAnswer: 'Brain-computer interfaces (BCI) and micro-sensors',
        explanation: 'Dẫn chứng: "...advances in neuroscience and brain-computer interfaces (BCI)... micro-sensors that can decode brainwave frequencies..."'
      },
      {
        id: 'u10_r3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does the neural link process a person\'s thoughts?',
        options: [
          'It converts electrical brain impulses into encrypted digital signals',
          'It takes a photograph of the person\'s face',
          'It writes letters with black ink on paper',
          'It converts speech into loud siren alarms'
        ],
        correctAnswer: 'It converts electrical brain impulses into encrypted digital signals',
        explanation: 'Dẫn chứng: "...translates these electrical impulses into encrypted digital signals."'
      },
      {
        id: 'u10_r3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How is the digital signal recreated in the receiver\'s mind?',
        options: [
          'Via gentle electrical pulses on a brain-wave headset',
          'Through a megaphone',
          'By flashing neon lights on a screen',
          'By printing a receipt'
        ],
        correctAnswer: 'Via gentle electrical pulses on a brain-wave headset',
        explanation: 'Dẫn chứng: "...where gentle electrical pulses recreate the intended message."'
      },
      {
        id: 'u10_r3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who is currently benefiting from medical trials of this neural technology?',
        options: [
          'Paralyzed individuals who cannot speak or move',
          'Professional race car drivers',
          'Scuba divers swimming with sharks',
          'Construction crane operators'
        ],
        correctAnswer: 'Paralyzed individuals who cannot speak or move',
        explanation: 'Dẫn chứng: "In medical trials, this technology is already helping paralyzed individuals communicate with family members simply through thought."'
      },
      {
        id: 'u10_r3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What could future telepathy enable beyond simple text messages?',
        options: [
          'Sharing rich memories, artistic inspirations, and technical solutions',
          'Printing money from home',
          'Traveling back in time to the prehistoric era',
          'Stopping raindrops from falling'
        ],
        correctAnswer: 'Sharing rich memories, artistic inspirations, and technical solutions',
        explanation: 'Dẫn chứng: "...allow humans to exchange rich complex memories, artistic inspirations, and technical solutions..."'
      },
      {
        id: 'u10_r3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "encrypted" in the text means:',
        options: ['Protected by secure secret coding', 'Broken into useless pieces', 'Painted in bright colors', 'Spoken out loud'],
        correctAnswer: 'Protected by secure secret coding',
        explanation: 'Encrypted nghĩa là được mã hóa bảo mật.'
      },
      {
        id: 'u10_r3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "uttering" is closest in meaning to:',
        options: ['Saying or speaking', 'Ignoring', 'Buying', 'Carrying'],
        correctAnswer: 'Saying or speaking',
        explanation: 'Utter = thốt ra, nói ra bằng lời.'
      },
      {
        id: 'u10_r3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which phrase best summarizes the tone of the passage regarding neural interfaces?',
        options: ['Optimistic and scientifically grounded', 'Fearful and angry', 'Bored and uninterested', 'Skeptical and dismissive'],
        correctAnswer: 'Optimistic and scientifically grounded',
        explanation: 'Bài viết có giọng văn lạc quan, khoa học về triển vọng của giao diện não-máy tính.'
      },
      {
        id: 'u10_r3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main idea of Passage 3?',
        options: [
          'Neural interfaces are turning telepathy from sci-fi into groundbreaking reality',
          'Telephones are better than thoughts',
          'Why humans should stop thinking',
          'The history of micro-sensors in watches'
        ],
        correctAnswer: 'Neural interfaces are turning telepathy from sci-fi into groundbreaking reality',
        explanation: 'Chủ đề chính: Các giao diện thần kinh đang biến thần giao cách cảm từ viễn tưởng thành hiện thực đột phá.'
      }
    ]
  },
  {
    id: 'u10_read_p4',
    title: 'Passage 4: Balancing Digital Screen Time and Online Netiquette in the 21st Century',
    passageEn: `While modern telecommunication provides unprecedented convenience, it also brings significant psychological and social challenges for teenagers. Excessive daily screen time—spending eight or ten hours continuously glued to smartphones, tablets, and gaming consoles—can cause severe eye strain, sleep disorders, and physical fatigue. Furthermore, virtual communication lacks the warmth of face-to-face body language, which sometimes leads to misunderstandings and feelings of loneliness. To build a healthy digital lifestyle, experts emphasize the practice of good "netiquette" (network etiquette). This includes being polite in group chats, verifying information before sharing news, respecting others\' privacy, and refraining from cyberbullying or offensive language. Setting clear daily digital boundaries—such as "screen-free family dinners" and turning off electronic notifications one hour before sleeping—helps adolescents maintain meaningful real-life relationships alongside their digital existence.`,
    passageVi: `Mặc dù viễn thông hiện đại mang lại sự thuận tiện chưa từng có, nó cũng đem đến những thách thức đáng kể về mặt tâm lý và xã hội cho giới trẻ. Thời lượng sử dụng màn hình quá mức hàng ngày—dành 8 đến 10 tiếng liên tục dán mắt vào điện thoại thông minh, máy tính bảng và máy chơi game—có thể gây mỏi mắt nghiêm trọng, rối loạn giấc ngủ và kiệt sức thể chất. Hơn nữa, giao tiếp ảo thiếu đi sự ấm áp của ngôn ngữ cơ thể mặt đối mặt, đôi khi dẫn đến hiểu lầm và cảm giác cô đơn. Để xây dựng lối sống kỹ thuật số lành mạnh, các chuyên gia nhấn mạnh việc thực hành quy tắc ứng xử mạng (netiquette). Điều này bao gồm lịch sự trong các nhóm chat, kiểm chứng thông tin trước khi chia sẻ tin tức, tôn trọng quyền riêng tư của người khác, và tránh hành vi bắt nạt qua mạng hoặc ngôn từ xúc phạm. Đặt ra các ranh giới kỹ thuật số rõ ràng mỗi ngày—chẳng hạn như "bữa tối gia đình không màn hình" và tắt thông báo điện tử một tiếng trước khi đi ngủ—sẽ giúp thanh thiếu niên duy trì các mối quan hệ đời thực ý nghĩa song hành cùng cuộc sống số.`,
    wordCount: 148,
    questions: [
      {
        id: 'u10_r4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What negative health effects can result from excessive screen time?',
        options: [
          'Eye strain, sleep disorders, and physical fatigue',
          'Better athletic endurance and strong muscles',
          'Improved natural eyesight',
          'Instant weight loss'
        ],
        correctAnswer: 'Eye strain, sleep disorders, and physical fatigue',
        explanation: 'Dẫn chứng: "...cause severe eye strain, sleep disorders, and physical fatigue."'
      },
      {
        id: 'u10_r4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is a major limitation of virtual communication compared to in-person talks?',
        options: [
          'It lacks the warmth of face-to-face body language',
          'It is always too quiet',
          'It requires writing with fountain pens',
          'It only works during weekends'
        ],
        correctAnswer: 'It lacks the warmth of face-to-face body language',
        explanation: 'Dẫn chứng: "...virtual communication lacks the warmth of face-to-face body language..."'
      },
      {
        id: 'u10_r4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does the term "netiquette" mean?',
        options: [
          'Network etiquette (code of polite and respectful online behavior)',
          'A special computer programming language',
          'An expensive high-speed Wi-Fi router',
          'A type of viral computer game'
        ],
        correctAnswer: 'Network etiquette (code of polite and respectful online behavior)',
        explanation: 'Netiquette = quy tắc ứng xử văn minh, tôn trọng và lịch sự trên môi trường mạng.'
      },
      {
        id: 'u10_r4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which of the following is an example of good netiquette?',
        options: [
          'Verifying information before sharing and being polite in chats',
          'Spamming hundreds of messages in capital letters',
          'Sharing fake news and rumors to get likes',
          'Insulting classmates anonymously'
        ],
        correctAnswer: 'Verifying information before sharing and being polite in chats',
        explanation: 'Dẫn chứng: "...being polite in group chats, verifying information before sharing news, respecting others\' privacy..."'
      },
      {
        id: 'u10_r4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is a recommended healthy digital boundary mentioned in the text?',
        options: [
          'Having screen-free family dinners and turning off notifications before bedtime',
          'Checking notifications every 30 seconds while sleeping',
          'Playing video games during all school hours',
          'Never talking to family members at dinner'
        ],
        correctAnswer: 'Having screen-free family dinners and turning off notifications before bedtime',
        explanation: 'Dẫn chứng: "...\'screen-free family dinners\' and turning off electronic notifications one hour before sleeping..."'
      },
      {
        id: 'u10_r4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why should teenagers turn off notifications one hour before sleeping?',
        options: [
          'To prevent blue light and alerts from disrupting sleep cycles',
          'To save electricity on light bulbs',
          'Because the internet turns off worldwide at night',
          'To make phones charge faster'
        ],
        correctAnswer: 'To prevent blue light and alerts from disrupting sleep cycles',
        explanation: 'Tắt thông báo giúp não bộ thư giãn và tránh ánh sáng xanh làm gián đoạn chu kỳ giấc ngủ.'
      },
      {
        id: 'u10_r4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "adolescents" in the last sentence is synonymous with:',
        options: ['Teenagers and young people', 'Infants and babies', 'Senior citizens', 'College professors'],
        correctAnswer: 'Teenagers and young people',
        explanation: 'Adolescents là thanh thiếu niên (tuổi teen).'
      },
      {
        id: 'u10_r4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "refraining from" means:',
        options: ['Deliberately avoiding or stopping oneself from doing something', 'Encouraging', 'Promoting', 'Demanding'],
        correctAnswer: 'Deliberately avoiding or stopping oneself from doing something',
        explanation: 'Refrain from = kiềm chế, tự giác tránh làm điều gì đó xấu.'
      },
      {
        id: 'u10_r4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What danger of social networks does the passage highlight?',
        options: [
          'Cyberbullying and the spread of unverified fake information',
          'Too many library books',
          'Expensive bus tickets',
          'Rainy weather'
        ],
        correctAnswer: 'Cyberbullying and the spread of unverified fake information',
        explanation: 'Dẫn chứng: "...refraining from cyberbullying or offensive language... verifying information before sharing..."'
      },
      {
        id: 'u10_r4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the core message of Passage 4?',
        options: [
          'Technology should be balanced with healthy netiquette and genuine real-life connections',
          'All digital communication should be completely banned',
          'Teenagers should never speak to their friends online',
          'Screen time has no effects on human health'
        ],
        correctAnswer: 'Technology should be balanced with healthy netiquette and genuine real-life connections',
        explanation: 'Thông điệp cốt lõi là cân bằng thời gian sử dụng công nghệ số với quy tắc văn minh và các mối quan hệ đời thực.'
      }
    ]
  }
];
