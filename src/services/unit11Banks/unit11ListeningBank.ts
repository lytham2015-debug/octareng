import { Question, ListeningDialogueLine } from '../../types';

export interface ListeningDialogueOption {
  id: string;
  title: string;
  description: string;
  dialogue: ListeningDialogueLine[];
  questions: Question[];
}

export const UNIT_11_LISTENING_DIALOGUES: ListeningDialogueOption[] = [
  {
    id: 'u11_list_d1',
    title: 'Dialogue 1: An Interview with an AI & Robotics Engineer at a Youth Tech Expo',
    description: 'Listen to an interview between student reporter Phong and Ms. Ha, an AI and robotics engineer, discussing next-generation humanoid assistants.',
    dialogue: [
      {
        speaker: 'Phong',
        text: 'Good morning, Ms. Ha! Could you introduce your team\'s new humanoid robot assistant to our school science magazine?',
        translation: 'Chào buổi sáng cô Hà! Cô có thể giới thiệu về robot trợ lý hình người mới của đội cô cho tạp chí khoa học của trường em được không ạ?'
      },
      {
        speaker: 'Ms. Ha',
        text: 'Hello Phong! This is "Nova", our latest autonomous humanoid robot. Nova said that it could recognize over fifty human emotional expressions and converse fluently in twelve languages.',
        translation: 'Chào Phong! Đây là "Nova", robot hình người tự hành mới nhất của chúng tôi. Nova nói rằng nó có thể nhận diện hơn năm mươi biểu cảm cảm xúc của con người và trò chuyện trôi chảy bằng mười hai thứ tiếng.'
      },
      {
        speaker: 'Phong',
        text: 'That\'s unbelievable! What practical tasks can Nova perform to help human workers?',
        translation: 'Thật khó tin! Nova có thể thực hiện những công việc thực tế nào để giúp đỡ người lao động ạ?'
      },
      {
        speaker: 'Ms. Ha',
        text: 'Nova told our researchers that it was designed to carry heavy medical equipment in hospitals, assist elderly patients with physical exercises, and patrol warehouse facilities at night.',
        translation: 'Nova đã nói với các nhà nghiên cứu của chúng tôi rằng nó được thiết kế để mang thiết bị y tế nặng trong bệnh viện, hỗ trợ bệnh nhân cao tuổi tập thể dục và tuần tra các kho hàng vào ban đêm.'
      },
      {
        speaker: 'Phong',
        text: 'How does Nova perceive its surroundings so accurately without bumping into obstacles?',
        translation: 'Làm thế nào mà Nova cảm nhận môi trường xung quanh chính xác như vậy mà không va vào chướng ngại vật ạ?'
      },
      {
        speaker: 'Ms. Ha',
        text: 'It utilizes an array of 360-degree lidar sensors and machine vision cameras powered by an ultra-fast AI microchip processor.',
        translation: 'Nó sử dụng một hệ thống cảm biến lidar 360 độ và camera thị giác máy tính được vận hành bởi bộ vi xử lý AI siêu nhanh.'
      }
    ],
    questions: [
      {
        id: 'u11_l1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who is Phong interviewing at the Youth Tech Expo?',
        options: [
          'Ms. Ha, an AI and robotics engineer',
          'A famous pop music singer',
          'A supermarket cashier',
          'A historical museum tour guide'
        ],
        correctAnswer: 'Ms. Ha, an AI and robotics engineer',
        explanation: 'Dẫn chứng: Ms. Ha là kỹ sư AI và robot học ("...Ms. Ha, an AI and robotics engineer...").'
      },
      {
        id: 'u11_l1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the name of the new humanoid robot assistant?',
        options: ['Nova', 'Titan', 'Apollo', 'Zeus'],
        correctAnswer: 'Nova',
        explanation: 'Dẫn chứng: "This is \'Nova\', our latest autonomous humanoid robot."'
      },
      {
        id: 'u11_l1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How many human emotional expressions can Nova recognize?',
        options: ['Over fifty', 'Only two', 'Ten', 'None at all'],
        correctAnswer: 'Over fifty',
        explanation: 'Dẫn chứng: "...it could recognize over fifty human emotional expressions..."'
      },
      {
        id: 'u11_l1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'In how many languages can Nova converse fluently?',
        options: ['Twelve languages', 'Only one language', 'One hundred languages', 'Three languages'],
        correctAnswer: 'Twelve languages',
        explanation: 'Dẫn chứng: "...and converse fluently in twelve languages."'
      },
      {
        id: 'u11_l1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which practical tasks was Nova designed to perform in hospitals?',
        options: [
          'Carrying heavy equipment and assisting elderly patients with exercises',
          'Cooking soup in the cafeteria',
          'Operating on patients alone without doctors',
          'Writing hospital bills'
        ],
        correctAnswer: 'Carrying heavy equipment and assisting elderly patients with exercises',
        explanation: 'Dẫn chứng: "...carry heavy medical equipment in hospitals, assist elderly patients with physical exercises..."'
      },
      {
        id: 'u11_l1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What security task can Nova perform at night?',
        options: [
          'Patrolling warehouse facilities',
          'Sleeping in a charging bed',
          'Locking front doors manually',
          'Calling the police station randomly'
        ],
        correctAnswer: 'Patrolling warehouse facilities',
        explanation: 'Dẫn chứng: "...and patrol warehouse facilities at night."'
      },
      {
        id: 'u11_l1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What technology enables Nova to navigate without colliding with obstacles?',
        options: [
          '360-degree lidar sensors and machine vision cameras',
          'A long wooden walking stick',
          'A metal bell ringing constantly',
          'Paper maps pasted on its chest'
        ],
        correctAnswer: '360-degree lidar sensors and machine vision cameras',
        explanation: 'Dẫn chứng: "It utilizes an array of 360-degree lidar sensors and machine vision cameras..."'
      },
      {
        id: 'u11_l1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What powers Nova\'s sensor data processing unit?',
        options: [
          'An ultra-fast AI microchip processor',
          'A steam boiler',
          'A manual hand crank',
          'A wind propeller'
        ],
        correctAnswer: 'An ultra-fast AI microchip processor',
        explanation: 'Dẫn chứng: "...powered by an ultra-fast AI microchip processor."'
      },
      {
        id: 'u11_l1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which reported speech transformation is used in "Nova said that it could recognize..."?',
        options: [
          'Can -> Could (lùi thì quá khứ của modal verb)',
          'Will -> Would',
          'Must -> Had to',
          'May -> Might'
        ],
        correctAnswer: 'Can -> Could (lùi thì quá khứ của modal verb)',
        explanation: 'Động từ gốc "can" được lùi thành "could" trong câu tường thuật gián tiếp.'
      },
      {
        id: 'u11_l1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of this interview?',
        options: [
          'The capabilities and practical applications of an advanced humanoid robot assistant',
          'How to repair household television screens',
          'The history of 19th-century steam locomotives',
          'Why students should study abroad in London'
        ],
        correctAnswer: 'The capabilities and practical applications of an advanced humanoid robot assistant',
        explanation: 'Chủ đề của buổi phỏng vấn là khả năng và ứng dụng thực tiễn của robot hình người tiên tiến.'
      }
    ]
  },
  {
    id: 'u11_list_d2',
    title: 'Dialogue 2: A Biology Class Discussion on 3D Bioprinting and Medical Nanotechnology',
    description: 'Listen to a science lesson where teacher Mr. Vinh explains cutting-edge biomedical engineering to his students Mai and Nam.',
    dialogue: [
      {
        speaker: 'Mr. Vinh',
        text: 'Welcome to our advanced science seminar, class. Yesterday, a leading biomedical scientist said that 3D bioprinting was revolutionizing organ transplantation.',
        translation: 'Chào mừng các em đến với hội thảo khoa học nâng cao. Hôm qua, một nhà khoa học y sinh hàng đầu cho biết in sinh học 3D đang cách mạng hóa việc cấy ghép nội tạng.'
      },
      {
        speaker: 'Mai',
        text: 'Teacher, does bioprinting use plastic ink like normal 3D printers in our computer lab?',
        translation: 'Thưa thầy, in sinh học có sử dụng mực nhựa giống như máy in 3D bình thường trong phòng máy tính của chúng em không ạ?'
      },
      {
        speaker: 'Mr. Vinh',
        text: 'No, Mai. Bioprinters use specialized "bio-ink", which consists of living stem cells suspended in a nutrient-rich hydrogel matrix.',
        translation: 'Không đâu Mai. Máy in sinh học sử dụng "mực sinh học" chuyên dụng, bao gồm các tế bào gốc sống lơ lửng trong chất nền hydrogel giàu dinh dưỡng.'
      },
      {
        speaker: 'Nam',
        text: 'My doctor uncle told me that nanotechnology nanoparticles could deliver cancer medication straight to cancer tumors without poisoning healthy cells.',
        translation: 'Bác sĩ là chú của em đã nói với em rằng các hạt nano công nghệ nano có thể đưa thuốc trị ung thư trực tiếp đến các khối u ung thư mà không gây độc cho các tế bào khỏe mạnh.'
      },
      {
        speaker: 'Mr. Vinh',
        text: 'Exactly right, Nam! Nanoparticles act like microscopic smart couriers navigating through our blood vessels.',
        translation: 'Hoàn toàn chính xác, Nam! Các hạt nano hoạt động như những người giao hàng thông minh siêu nhỏ di chuyển qua các mạch máu của chúng ta.'
      },
      {
        speaker: 'Mai',
        text: 'These discoveries will save millions of lives once they become widely available in clinical hospitals!',
        translation: 'Những phát hiện này sẽ cứu sống hàng triệu sinh mạng một khi chúng được áp dụng rộng rãi tại các bệnh viện lâm sàng!'
      }
    ],
    questions: [
      {
        id: 'u11_l2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What field of medicine is being discussed in Mr. Vinh\'s seminar?',
        options: [
          '3D bioprinting and medical nanotechnology',
          'Traditional dental tooth extraction',
          'Ancient herbal potion making',
          'Veterinary farm care'
        ],
        correctAnswer: '3D bioprinting and medical nanotechnology',
        explanation: 'Dẫn chứng: "...3D bioprinting was revolutionizing organ transplantation... nanotechnology nanoparticles..."'
      },
      {
        id: 'u11_l2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did the leading scientist state about 3D bioprinting yesterday?',
        options: [
          'That it was revolutionizing organ transplantation',
          'That it was too expensive to ever work',
          'That it was only useful for printing plastic toys',
          'That it had failed all safety tests'
        ],
        correctAnswer: 'That it was revolutionizing organ transplantation',
        explanation: 'Dẫn chứng: "...a leading biomedical scientist said that 3D bioprinting was revolutionizing organ transplantation."'
      },
      {
        id: 'u11_l2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is "bio-ink" composed of according to Mr. Vinh?',
        options: [
          'Living stem cells suspended in a nutrient hydrogel',
          'Melted colored plastic filaments',
          'Crushed charcoal and chemical solvent',
          'Ordinary fountain pen black ink'
        ],
        correctAnswer: 'Living stem cells suspended in a nutrient hydrogel',
        explanation: 'Dẫn chứng: "...consists of living stem cells suspended in a nutrient-rich hydrogel matrix."'
      },
      {
        id: 'u11_l2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Nam\'s doctor uncle tell him about nanotechnology?',
        options: [
          'Nanoparticles could deliver cancer medication directly to tumors without harming healthy cells',
          'Nanoparticles could change people\'s hair color permanently',
          'Nanoparticles make bones heavier than iron',
          'Nanotechnology was completely useless in medicine'
        ],
        correctAnswer: 'Nanoparticles could deliver cancer medication directly to tumors without harming healthy cells',
        explanation: 'Dẫn chứng: "...nanoparticles could deliver cancer medication straight to cancer tumors without poisoning healthy cells."'
      },
      {
        id: 'u11_l2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How did Mr. Vinh metaphorically describe the function of medical nanoparticles?',
        options: [
          'Like microscopic smart couriers navigating through blood vessels',
          'Like giant bulldozers clearing roads',
          'Like fireworks exploding in the sky',
          'Like heavy magnets pulling iron'
        ],
        correctAnswer: 'Like microscopic smart couriers navigating through blood vessels',
        explanation: 'Dẫn chứng: "Nanoparticles act like microscopic smart couriers navigating through our blood vessels."'
      },
      {
        id: 'u11_l2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What major medical outcome did Mai highlight at the end of the lesson?',
        options: [
          'Saving millions of lives once implemented in clinical hospitals',
          'Making hospital stays three times longer',
          'Doubling the price of pharmaceutical pills',
          'Closing down all biology research institutes'
        ],
        correctAnswer: 'Saving millions of lives once implemented in clinical hospitals',
        explanation: 'Dẫn chứng: "These discoveries will save millions of lives once they become widely available in clinical hospitals!"'
      },
      {
        id: 'u11_l2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which reported speech rule is demonstrated in "My uncle told me that nanoparticles could deliver..."?',
        options: [
          'Can -> Could (lùi thì trong câu gián tiếp)',
          'Will -> Would',
          'Shall -> Should',
          'Do -> Did'
        ],
        correctAnswer: 'Can -> Could (lùi thì trong câu gián tiếp)',
        explanation: 'Động từ chỉ khả năng "can" lùi thành "could" sau "told me that".'
      },
      {
        id: 'u11_l2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "matrix" in Mr. Vinh\'s explanation refers to:',
        options: [
          'A surrounding structure or substance in which cells grow',
          'A movie theater screen',
          'A math puzzle',
          'A type of car engine'
        ],
        correctAnswer: 'A surrounding structure or substance in which cells grow',
        explanation: 'Matrix trong sinh học là chất nền bao quanh nâng đỡ tế bào.'
      },
      {
        id: 'u11_l2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why are side effects minimized with targeted nanoparticle therapy?',
        options: [
          'Because healthy surrounding cells are spared from toxicity',
          'Because the medicine is made of pure sugar',
          'Because the dosage is given in liters',
          'Because patients sleep for a week'
        ],
        correctAnswer: 'Because healthy surrounding cells are spared from toxicity',
        explanation: 'Thuốc được đưa trực tiếp vào tế bào bệnh mà không gây hại cho mô lành xung quanh.'
      },
      {
        id: 'u11_l2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main takeaway of this science discussion?',
        options: [
          'Biotechnology and nanotechnology are creating targeted, life-saving therapies',
          'Traditional surgery will never change',
          '3D printers are only useful for art projects',
          'Living cells cannot be manipulated by scientists'
        ],
        correctAnswer: 'Biotechnology and nanotechnology are creating targeted, life-saving therapies',
        explanation: 'Nội dung cốt lõi là công nghệ sinh học và nano đang mở ra các phương pháp điều trị trúng đích cứu sống nhiều người.'
      }
    ]
  },
  {
    id: 'u11_list_d3',
    title: 'Dialogue 3: Two Students Demonstrating Their Solar Smart Home Project',
    description: 'Listen to Minh and Linh presenting their prize-winning science fair project: an energy-independent eco-smart home.',
    dialogue: [
      {
        speaker: 'Minh',
        text: 'Good afternoon, judges! Linh and I designed this model to prove that residential houses could produce 100% of their own clean energy.',
        translation: 'Kính chào ban giám khảo! Em và Linh đã thiết kế mô hình này để chứng minh rằng các ngôi nhà dân cư có thể tự sản xuất 100% năng lượng sạch của chính mình.'
      },
      {
        speaker: 'Linh',
        text: 'Our physics teacher told us that solar photovoltaic tiles on the roof could convert up to 24% of sunlight into electrical current.',
        translation: 'Giáo viên vật lý của chúng em đã nói với chúng em rằng ngói quang điện mặt trời trên mái có thể chuyển đổi tới 24% ánh sáng mặt trời thành dòng điện.'
      },
      {
        speaker: 'Minh',
        text: 'During the day, excess electricity charges a home lithium battery. At night, an AI energy management system powers the LED lighting, heat pumps, and induction cooktops.',
        translation: 'Vào ban ngày, lượng điện dư thừa sẽ sạc cho khối pin lithium gia đình. Ban đêm, hệ thống quản lý năng lượng AI sẽ cấp điện cho đèn LED, bơm nhiệt và bếp từ.'
      },
      {
        speaker: 'Linh',
        text: 'Furthermore, the smart home monitors weather forecasts. If stormy weather is expected the next day, the system conserves battery reserves automatically.',
        translation: 'Hơn nữa, ngôi nhà thông minh theo dõi dự báo thời tiết. Nếu dự kiến có thời tiết bão vào ngày hôm sau, hệ thống sẽ tự động tiết kiệm năng lượng pin dự trữ.'
      },
      {
        speaker: 'Minh',
        text: 'Any surplus green power can be sent back to the municipal city grid in exchange for utility credits.',
        translation: 'Bất kỳ lượng điện xanh dư thừa nào cũng có thể được truyền ngược lại vào lưới điện thành phố để đổi lấy các khoản khấu trừ tiền điện.'
      },
      {
        speaker: 'Linh',
        text: 'We believe that widespread adoption of solar smart homes will significantly slash urban carbon emissions.',
        translation: 'Chúng em tin rằng việc áp dụng rộng rãi các ngôi nhà thông minh năng lượng mặt trời sẽ cắt giảm đáng kể lượng phát thải carbon đô thị.'
      }
    ],
    questions: [
      {
        id: 'u11_l3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Minh and Linh design for the science competition?',
        options: [
          'An energy-independent solar eco-smart home model',
          'A gas-powered racing car',
          'A wooden sailing boat',
          'A coal-burning mini furnace'
        ],
        correctAnswer: 'An energy-independent solar eco-smart home model',
        explanation: 'Dẫn chứng: "...designed this model to prove that residential houses could produce 100% of their own clean energy."'
      },
      {
        id: 'u11_l3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did their physics teacher tell them about solar photovoltaic tiles?',
        options: [
          'That they could convert up to 24% of sunlight into electricity',
          'That they only work during heavy rain',
          'That they consume large amounts of gasoline',
          'That they must be painted blue with oil paint'
        ],
        correctAnswer: 'That they could convert up to 24% of sunlight into electricity',
        explanation: 'Dẫn chứng: "...physics teacher told us that solar photovoltaic tiles on the roof could convert up to 24% of sunlight into electrical current."'
      },
      {
        id: 'u11_l3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where is excess daytime electricity stored in their smart home model?',
        options: [
          'In a home lithium battery unit',
          'In paper envelopes',
          'In plastic buckets in the garden',
          'Inside the kitchen sink'
        ],
        correctAnswer: 'In a home lithium battery unit',
        explanation: 'Dẫn chứng: "During the day, excess electricity charges a home lithium battery."'
      },
      {
        id: 'u11_l3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What manages the electrical devices inside the house at night?',
        options: [
          'An AI energy management system',
          'A manual hand switch turned every 5 minutes',
          'A grandfather clock pendulum',
          'A diesel generator'
        ],
        correctAnswer: 'An AI energy management system',
        explanation: 'Dẫn chứng: "At night, an AI energy management system powers the LED lighting..."'
      },
      {
        id: 'u11_l3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does the smart home do if stormy weather is forecasted for the next day?',
        options: [
          'It automatically conserves battery energy reserves',
          'It turns on all lights at full brightness',
          'It sounds a loud fire alarm non-stop',
          'It disconnects the rooftop completely'
        ],
        correctAnswer: 'It automatically conserves battery energy reserves',
        explanation: 'Dẫn chứng: "If stormy weather is expected the next day, the system conserves battery reserves automatically."'
      },
      {
        id: 'u11_l3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How can homeowners benefit from surplus green power?',
        options: [
          'By sending it back to the city grid for utility credits',
          'By throwing it into the household trash',
          'By turning it into boiling water',
          'By burying it underground'
        ],
        correctAnswer: 'By sending it back to the city grid for utility credits',
        explanation: 'Dẫn chứng: "Any surplus green power can be sent back to the municipal city grid in exchange for utility credits."'
      },
      {
        id: 'u11_l3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What major environmental impact do the students predict from solar smart homes?',
        options: [
          'Significantly slashing urban carbon emissions',
          'Increasing air pollution by 50%',
          'Causing severe coal shortages',
          'Making cities colder during winter'
        ],
        correctAnswer: 'Significantly slashing urban carbon emissions',
        explanation: 'Dẫn chứng: "...solar smart homes will significantly slash urban carbon emissions."'
      },
      {
        id: 'u11_l3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The phrase "slash urban carbon emissions" means:',
        options: [
          'Dramatically cut or reduce carbon pollution in cities',
          'Cut trees with sharp knives',
          'Increase smoke from vehicles',
          'Build more coal mines'
        ],
        correctAnswer: 'Dramatically cut or reduce carbon pollution in cities',
        explanation: 'Slash emissions là cắt giảm mạnh lượng khí phát thải.'
      },
      {
        id: 'u11_l3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which reported speech phrase was used in Linh\'s speech?',
        options: [
          '"Our physics teacher told us that solar tiles could convert..."',
          '"Our physics teacher is telling us to play sports"',
          '"We are told to go home now"',
          '"Teacher said: do your homework"'
        ],
        correctAnswer: '"Our physics teacher told us that solar tiles could convert..."',
        explanation: 'Cấu trúc câu gián tiếp: S + told + O + that + S + could + V.'
      },
      {
        id: 'u11_l3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What makes this home model an "eco-smart" home?',
        options: [
          'Integrating solar renewable energy with AI automated power conservation',
          'Being built entirely of green paper',
          'Using candles instead of light bulbs',
          'Having no electronic devices inside'
        ],
        correctAnswer: 'Integrating solar renewable energy with AI automated power conservation',
        explanation: 'Nhà thông minh sinh thái kết hợp năng lượng tái tạo mặt trời với quản lý tiết kiệm điện tự động bằng AI.'
      }
    ]
  },
  {
    id: 'u11_list_d4',
    title: 'Dialogue 4: A Conversation with an Astronomer About Mars Exploration',
    description: 'Listen to a discussion between student Khoa and astronomer Dr. Brian about the latest Mars rover discoveries and space telescopes.',
    dialogue: [
      {
        speaker: 'Khoa',
        text: 'Dr. Brian, thank you for welcoming our astronomy club! What exciting discoveries did the Martian rovers make recently?',
        translation: 'Tiến sĩ Brian, cảm ơn bác đã chào đón câu lạc bộ thiên văn của chúng cháu! Những robot thám hiểm sao Hỏa gần đây đã có những phát hiện thú vị nào ạ?'
      },
      {
        speaker: 'Dr. Brian',
        text: 'Hello Khoa! Last month, NASA scientists reported that the Perseverance rover had discovered organic carbon compounds inside ancient lake sediments on Mars.',
        translation: 'Chào Khoa! Tháng trước, các nhà khoa học NASA đã báo cáo rằng robot thám hiểm Perseverance đã phát hiện ra các hợp chất carbon hữu cơ bên trong các lớp trầm tích hồ cổ xưa trên sao Hỏa.'
      },
      {
        speaker: 'Khoa',
        text: 'Does that prove that microscopic life existed on Mars millions of years ago?',
        translation: 'Điều đó có chứng minh rằng sự sống vi sinh vật từng tồn tại trên sao Hỏa hàng triệu năm trước không ạ?'
      },
      {
        speaker: 'Dr. Brian',
        text: 'It is a promising clue! Dr. Elena told me that future sample-return spacecraft would bring those Martian rock tubes back to Earth laboratories for precise chemical analysis.',
        translation: 'Đó là một manh mối đầy hứa hẹn! Tiến sĩ Elena đã nói với tôi rằng các tàu vũ trụ mang mẫu vật trong tương lai sẽ mang những ống đá sao Hỏa đó về phòng thí nghiệm Trái Đất để phân tích hóa học chính xác.'
      },
      {
        speaker: 'Khoa',
        text: 'What about the James Webb Space Telescope? What has it observed in deep outer space?',
        translation: 'Còn Kính viễn vọng Không gian James Webb thì sao ạ? Nó đã quan sát được những gì trong không gian sâu ngoài vũ trụ?'
      },
      {
        speaker: 'Dr. Brian',
        text: 'Astronomers said that the telescope had captured infrared light from the earliest galaxies formed over 13 billion years ago.',
        translation: 'Các nhà thiên văn học cho biết kính viễn vọng đã chụp được ánh sáng hồng ngoại từ những thiên hà đầu tiên được hình thành hơn 13 tỷ năm trước.'
      }
    ],
    questions: [
      {
        id: 'u11_l4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who is Khoa interviewing in the astronomy observatory?',
        options: [
          'Dr. Brian, an astronomer',
          'A pilot of a commercial airliner',
          'A deep-sea submarine captain',
          'A coal mine manager'
        ],
        correctAnswer: 'Dr. Brian, an astronomer',
        explanation: 'Dẫn chứng: Dr. Brian là nhà thiên văn học ("...astronomer Dr. Brian...").'
      },
      {
        id: 'u11_l4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did NASA scientists report about the Perseverance rover last month?',
        options: [
          'That it had discovered organic carbon compounds in ancient lake sediments',
          'That it had crashed into a Martian mountain',
          'That it had run out of battery power permanently',
          'That it had found liquid oceans with fish on Mars'
        ],
        correctAnswer: 'That it had discovered organic carbon compounds in ancient lake sediments',
        explanation: 'Dẫn chứng: "...NASA scientists reported that the Perseverance rover had discovered organic carbon compounds inside ancient lake sediments on Mars."'
      },
      {
        id: 'u11_l4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Dr. Elena tell Dr. Brian about future Mars missions?',
        options: [
          'That sample-return spacecraft would bring rock tubes back to Earth for analysis',
          'That all Mars missions would be cancelled immediately',
          'That humans would never travel to Mars',
          'That rovers would be left behind without retrieving data'
        ],
        correctAnswer: 'That sample-return spacecraft would bring rock tubes back to Earth for analysis',
        explanation: 'Dẫn chứng: "Dr. Elena told me that future sample-return spacecraft would bring those Martian rock tubes back to Earth laboratories..."'
      },
      {
        id: 'u11_l4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which famous deep space telescope was discussed by Khoa and Dr. Brian?',
        options: [
          'The James Webb Space Telescope',
          'A handheld binocular',
          'A wooden nautical spyglass',
          'A microscope lens'
        ],
        correctAnswer: 'The James Webb Space Telescope',
        explanation: 'Dẫn chứng: "What about the James Webb Space Telescope?"'
      },
      {
        id: 'u11_l4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did astronomers state that the James Webb telescope had captured?',
        options: [
          'Infrared light from early galaxies formed over 13 billion years ago',
          'Radio songs from local FM stations',
          'Photographs of flying airplanes over London',
          'Sunlight reflected off city buildings'
        ],
        correctAnswer: 'Infrared light from early galaxies formed over 13 billion years ago',
        explanation: 'Dẫn chứng: "Astronomers said that the telescope had captured infrared light from the earliest galaxies formed over 13 billion years ago."'
      },
      {
        id: 'u11_l4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the significance of finding organic carbon compounds on Mars?',
        options: [
          'It provides a promising clue about potential ancient microscopic life',
          'It means humans can breathe Martian air without suits',
          'It proves that trees are growing on Mars',
          'It shows that Mars is made of solid diamonds'
        ],
        correctAnswer: 'It provides a promising clue about potential ancient microscopic life',
        explanation: 'Dẫn chứng: "It is a promising clue! ...microscopic life existed on Mars..."'
      },
      {
        id: 'u11_l4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which reported speech tense change is used in "scientists reported that the rover had discovered..."?',
        options: [
          'Past Simple / Present Perfect -> Past Perfect (had discovered)',
          'Present Simple -> Past Simple',
          'Future Simple -> Conditional',
          'Present Continuous -> Past Continuous'
        ],
        correctAnswer: 'Past Simple / Present Perfect -> Past Perfect (had discovered)',
        explanation: 'Thì Quá khứ đơn / Hiện tại hoàn thành lùi thành Quá khứ hoàn thành (had + V3/ed).'
      },
      {
        id: 'u11_l4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "sediments" in geological and planetary science means:',
        options: [
          'Layers of mineral and organic particles deposited by water or wind',
          'Metallic coins found in sand',
          'Drops of fresh rainwater',
          'Small electrical sparks'
        ],
        correctAnswer: 'Layers of mineral and organic particles deposited by water or wind',
        explanation: 'Sediments là các lớp trầm tích do nước hoặc gió lắng đọng.'
      },
      {
        id: 'u11_l4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'In reported speech, "will bring" changes to:',
        options: ['would bring', 'brought', 'has brought', 'had bring'],
        correctAnswer: 'would bring',
        explanation: '"will" lùi thì thành "would" trong câu gián tiếp.'
      },
      {
        id: 'u11_l4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the primary subject of this astronomical dialogue?',
        options: [
          'Scientific exploration of Mars and deep space observations through modern telescopes',
          'How to launch fireworks safely',
          'The best materials for building kites',
          'Why the moon looks smaller in the daytime'
        ],
        correctAnswer: 'Scientific exploration of Mars and deep space observations through modern telescopes',
        explanation: 'Chủ đề chính là khám phá khoa học sao Hỏa và quan sát không gian sâu qua kính viễn vọng hiện đại.'
      }
    ]
  }
];
