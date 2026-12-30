import { Question, ListeningDialogueLine } from '../../types';

export interface ListeningDialogueOption {
  id: string;
  title: string;
  description: string;
  dialogue: ListeningDialogueLine[];
  questions: Question[];
}

export const UNIT_12_LISTENING_DIALOGUES: ListeningDialogueOption[] = [
  {
    id: 'u12_list_d1',
    title: 'Dialogue 1: An Astronomy Club Interview on Exoplanets and Space Telescopes',
    description: 'Listen to an interview between student reporter Mai and Dr. Long, an astrophysicist at the National Space Observatory, discussing exoplanet discoveries.',
    dialogue: [
      {
        speaker: 'Mai',
        text: 'Good morning, Dr. Long! Our secondary school astronomy club is studying Unit 12: Life on Other Planets. Could you tell us how astronomers discover planets beyond our solar system?',
        translation: 'Chào buổi sáng Tiến sĩ Long! Câu lạc bộ thiên văn trường chúng em đang học Unit 12: Cuộc sống trên các hành tinh khác. Bác có thể cho chúng em biết làm thế nào các nhà thiên văn học phát hiện các hành tinh ngoài hệ Mặt Trời không ạ?'
      },
      {
        speaker: 'Dr. Long',
        text: 'Hello Mai! That is an exciting topic. We mainly use space telescopes to observe the "transit method". When an exoplanet passes directly in front of its parent star, the star\'s brightness dims by a tiny fraction. By measuring that slight dip in light, we can calculate the planet\'s size and orbit.',
        translation: 'Chào Mai! Đó là một chủ đề rất thú vị. Chúng tôi chủ yếu sử dụng kính thiên văn vũ trụ để quan sát "phương pháp quá cảnh". Khi một ngoại hành tinh đi qua ngay phía trước ngôi sao mẹ, độ sáng của ngôi sao giảm một phần nhỏ. Bằng cách đo độ giảm ánh sáng nhẹ đó, chúng tôi có thể tính toán kích thước và quỹ đạo của hành tinh.'
      },
      {
        speaker: 'Mai',
        text: 'Mai asked Dr. Long if scientists had found any planet with liquid water and breathable air.',
        translation: 'Mai đã hỏi Tiến sĩ Long liệu các nhà khoa học đã tìm thấy hành tinh nào có nước dạng lỏng và không khí có thể thở được chưa.'
      },
      {
        speaker: 'Dr. Long',
        text: 'We have identified several rocky planets inside the habitable zone, such as Trappist-1e and Proxima Centauri b. Our latest spectroscopic data indicates there might be water vapor in their atmospheres, but we need more observations before confirming liquid oceans.',
        translation: 'Chúng tôi đã xác định được một số hành tinh đất đá nằm trong vùng có thể sống được, chẳng hạn như Trappist-1e và Proxima Centauri b. Dữ liệu quang phổ mới nhất cho thấy có thể có hơi nước trong khí quyển của chúng, nhưng chúng tôi cần thêm nhiều quan sát trước khi xác nhận các đại dương dạng lỏng.'
      },
      {
        speaker: 'Mai',
        text: 'Mai asked why searching for water was so essential for extraterrestrial life.',
        translation: 'Mai đã hỏi tại sao việc tìm kiếm nước lại thiết yếu đối với sự sống ngoài Trái Đất như vậy.'
      },
      {
        speaker: 'Dr. Long',
        text: 'Because water is the universal solvent that allows organic molecules to combine and create biological life. If we locate liquid water on an exoplanet, microbial life might easily exist there!',
        translation: 'Bởi vì nước là dung môi phổ quát cho phép các phân tử hữu cơ kết hợp và tạo ra sự sống sinh học. Nếu chúng ta tìm thấy nước dạng lỏng trên một ngoại hành tinh, sự sống vi sinh vật có thể rất dễ dàng tồn tại ở đó!'
      }
    ],
    questions: [
      {
        id: 'u12_l1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who is Mai interviewing in the listening dialogue?',
        options: [
          'Dr. Long, an astrophysicist at the National Space Observatory',
          'A tourist guide at a seaside resort',
          'A flight attendant at an international airport',
          'A computer programmer at a local game company'
        ],
        correctAnswer: 'Dr. Long, an astrophysicist at the National Space Observatory',
        explanation: 'Dẫn chứng: Dr. Long là nhà vật lý thiên văn tại Đài quan sát vũ trụ quốc gia.'
      },
      {
        id: 'u12_l1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What unit topic is Mai\'s school astronomy club currently studying?',
        options: [
          'Life on Other Planets',
          'Traditional Folk Music',
          'Shopping in Supermarkets',
          'Ancient History of Rome'
        ],
        correctAnswer: 'Life on Other Planets',
        explanation: 'Dẫn chứng: "...studying Unit 12: Life on Other Planets."'
      },
      {
        id: 'u12_l1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What astronomical method does Dr. Long explain for detecting exoplanets?',
        options: [
          'The transit method (measuring the slight dip in stellar brightness)',
          'Shouting with loudspeakers into space',
          'Throwing metal nets into the sky',
          'Looking through ordinary sunglasses'
        ],
        correctAnswer: 'The transit method (measuring the slight dip in stellar brightness)',
        explanation: 'Dẫn chứng: "...observe the \'transit method\'. When an exoplanet passes directly in front of its parent star, the star\'s brightness dims..."'
      },
      {
        id: 'u12_l1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What two properties can astronomers calculate when a star\'s brightness dims during a transit?',
        options: [
          'The planet\'s size and orbital path',
          'The price of telescope tickets',
          'The astronaut\'s favorite food',
          'The color of space uniforms'
        ],
        correctAnswer: 'The planet\'s size and orbital path',
        explanation: 'Dẫn chứng: "...calculate the planet\'s size and orbit."'
      },
      {
        id: 'u12_l1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which specific rocky exoplanets located in habitable zones are mentioned by Dr. Long?',
        options: [
          'Trappist-1e and Proxima Centauri b',
          'Pluto and the Moon',
          'Saturn and Jupiter',
          'Apollo 13 and Sputnik 1'
        ],
        correctAnswer: 'Trappist-1e and Proxima Centauri b',
        explanation: 'Dẫn chứng: "...such as Trappist-1e and Proxima Centauri b."'
      },
      {
        id: 'u12_l1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What have recent spectroscopic observations suggested about these exoplanets?',
        options: [
          'There might be water vapor in their atmospheres',
          'There are huge neon billboard lights',
          'They are made of pure cheese',
          'They have disappeared completely'
        ],
        correctAnswer: 'There might be water vapor in their atmospheres',
        explanation: 'Dẫn chứng: "...spectroscopic data indicates there might be water vapor in their atmospheres..."'
      },
      {
        id: 'u12_l1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why did Mai ask Dr. Long why liquid water was so crucial for life?',
        options: [
          'Because water allows organic molecules to combine and support biochemistry',
          'Because astronauts like swimming on weekends',
          'Because water makes rockets fly faster than light',
          'Because telescopes run on mineral water'
        ],
        correctAnswer: 'Because water allows organic molecules to combine and support biochemistry',
        explanation: 'Dẫn chứng: "Because water is the universal solvent that allows organic molecules to combine and create biological life."'
      },
      {
        id: 'u12_l1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How was Mai\'s question reported: "Mai asked Dr. Long if scientists ______ (find) any planet with liquid water"?',
        options: ['had found', 'will find', 'has found', 'find'],
        correctAnswer: 'had found',
        explanation: 'Câu tường thuật quá khứ hoàn thành: "Mai asked Dr. Long if scientists had found..."'
      },
      {
        id: 'u12_l1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What kind of extraterrestrial life might easily exist if liquid water is confirmed?',
        options: ['Microbial life (vi sinh vật)', 'Giant fire-breathing dragons', 'Talking computers', 'Plastic robots'],
        correctAnswer: 'Microbial life (vi sinh vật)',
        explanation: 'Dẫn chứng: "...microbial life might easily exist there!"'
      },
      {
        id: 'u12_l1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the tone of Dr. Long during the interview?',
        options: [
          'Encouraging, knowledgeable, and scientifically inspiring',
          'Angry and annoyed',
          'Bored and uninterested',
          'Confused and scared'
        ],
        correctAnswer: 'Encouraging, knowledgeable, and scientifically inspiring',
        explanation: 'Tiến sĩ Long giải thích nhiệt tình, khích lệ và đầy cảm hứng khoa học cho học sinh.'
      }
    ]
  },
  {
    id: 'u12_list_d2',
    title: 'Dialogue 2: Preparing for a Mars Simulation Expedition at the Space Training Center',
    description: 'Listen to a conversation between astronaut trainees Nam and Sarah as they prepare for a simulated Mars survival mission.',
    dialogue: [
      {
        speaker: 'Nam',
        text: 'Hey Sarah! Are you ready for our 48-hour Mars habitat simulation inside the bio-dome facility today?',
        translation: 'Chào Sarah! Cậu đã sẵn sàng cho buổi mô phỏng sinh tồn 48 giờ trong môi trường Sao Hỏa tại khu phức hợp mái vòm sinh học hôm nay chưa?'
      },
      {
        speaker: 'Sarah',
        text: 'I am thrilled, Nam! Commander Davis asked us whether we had checked our oxygen recycling packs and pressurized spacesuit seals.',
        translation: 'Tớ rất hào hứng Nam à! Chỉ huy Davis đã hỏi chúng ta liệu chúng ta đã kiểm tra ba lô tái chế oxy và vòng đệm bộ đồ vũ trụ điều áp chưa.'
      },
      {
        speaker: 'Nam',
        text: 'Yes, I double-checked them this morning. He also asked what emergency procedures we would follow if the dome lost pressure.',
        translation: 'Rồi, tớ đã kiểm tra kỹ sáng nay. Thầy ấy cũng hỏi chúng ta sẽ thực hiện quy trình khẩn cấp nào nếu mái vòm bị mất áp suất.'
      },
      {
        speaker: 'Sarah',
        text: 'I told him that we would immediately seal the airlock doors and activate the backup oxygen generators. Do you know what scientific experiments we must conduct inside the dome?',
        translation: 'Tớ đã nói với thầy rằng chúng ta sẽ ngay lập tức đóng kín cửa khoang khí và kích hoạt máy tạo oxy dự phòng. Cậu có biết chúng ta phải thực hiện những thí nghiệm khoa học nào bên trong mái vòm không?'
      },
      {
        speaker: 'Nam',
        text: 'We must test growing fast-growing vegetables in simulated Martian soil and analyze the rover\'s mineral samples under the electron microscope.',
        translation: 'Chúng ta phải thử nghiệm trồng các loại rau sinh trưởng nhanh trong đất Sao Hỏa mô phỏng và phân tích các mẫu khoáng vật của xe tự hành dưới kính hiển vi điện tử.'
      },
      {
        speaker: 'Sarah',
        text: 'Growing fresh plants in Martian regolith might be the key to feeding real astronauts when humans colonize Mars by 2040!',
        translation: 'Trồng cây tươi trong đất cát Sao Hỏa có thể là chìa khóa nuôi sống các phi hành gia thực sự khi con người định cư trên Sao Hỏa vào năm 2040!'
      }
    ],
    questions: [
      {
        id: 'u12_l2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What training activity are Nam and Sarah preparing for?',
        options: [
          'A 48-hour Mars habitat simulation in a bio-dome facility',
          'A submarine deep-sea dive',
          'A mountain climbing trip',
          'A high school bicycle race'
        ],
        correctAnswer: 'A 48-hour Mars habitat simulation in a bio-dome facility',
        explanation: 'Dẫn chứng: "...48-hour Mars habitat simulation inside the bio-dome facility today?"'
      },
      {
        id: 'u12_l2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Commander Davis ask the trainees to check before entering?',
        options: [
          'Oxygen recycling packs and pressurized spacesuit seals',
          'Their school homework notebooks',
          'Their mobile phone games',
          'Their lunch sandwiches'
        ],
        correctAnswer: 'Oxygen recycling packs and pressurized spacesuit seals',
        explanation: 'Dẫn chứng: "...asked us whether we had checked our oxygen recycling packs and pressurized spacesuit seals."'
      },
      {
        id: 'u12_l2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What emergency protocol will Sarah and Nam execute if the dome loses air pressure?',
        options: [
          'Seal the airlock doors and activate backup oxygen generators immediately',
          'Run outside into the parking lot',
          'Open all windows to let in fresh air',
          'Turn off all electrical lights'
        ],
        correctAnswer: 'Seal the airlock doors and activate backup oxygen generators immediately',
        explanation: 'Dẫn chứng: "...we would immediately seal the airlock doors and activate the backup oxygen generators."'
      },
      {
        id: 'u12_l2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What agricultural experiment will the trainees conduct inside the bio-dome?',
        options: [
          'Testing growing fast-growing vegetables in simulated Martian soil',
          'Planting giant apple trees',
          'Raising cows and horses',
          'Harvesting wild mushrooms'
        ],
        correctAnswer: 'Testing growing fast-growing vegetables in simulated Martian soil',
        explanation: 'Dẫn chứng: "...test growing fast-growing vegetables in simulated Martian soil..."'
      },
      {
        id: 'u12_l2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What instrument will they use to analyze the rover\'s mineral samples?',
        options: ['An electron microscope', 'A pair of wooden chopsticks', 'A magnifying glass', 'A pocket calculator'],
        correctAnswer: 'An electron microscope',
        explanation: 'Dẫn chứng: "...analyze the rover\'s mineral samples under the electron microscope."'
      },
      {
        id: 'u12_l2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why is plant cultivation on Martian regolith considered so vital by Sarah?',
        options: [
          'It might be the key to feeding astronauts during future colonization',
          'It makes the space dome smell like roses',
          'It replaces the need for space engines',
          'It creates wooden furniture for rovers'
        ],
        correctAnswer: 'It might be the key to feeding astronauts during future colonization',
        explanation: 'Dẫn chứng: "...might be the key to feeding real astronauts when humans colonize Mars by 2040!"'
      },
      {
        id: 'u12_l2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which reported question matches Sarah\'s statement about Commander Davis?',
        options: [
          'Commander Davis asked them if they had checked their equipment.',
          'Commander Davis said that do they check their equipment.',
          'Commander Davis told whether checked equipment.',
          'Commander Davis asked why did they check equipment.'
        ],
        correctAnswer: 'Commander Davis asked them if they had checked their equipment.',
        explanation: 'Cấu trúc câu hỏi Yes/No gián tiếp: Commander Davis asked them if they had checked...'
      },
      {
        id: 'u12_l2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How long will the simulated Martian mission last?',
        options: ['48 hours (2 days)', 'Ten minutes', 'One month', 'One full year'],
        correctAnswer: '48 hours (2 days)',
        explanation: 'Dẫn chứng: "48-hour Mars habitat simulation..."'
      },
      {
        id: 'u12_l2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "regolith" mentioned in the dialogue refers to:',
        options: [
          'The layer of loose rock and dust on a planetary surface',
          'A type of space ice cream',
          'A rocket engine nozzle',
          'A radio frequency'
        ],
        correctAnswer: 'The layer of loose rock and dust on a planetary surface',
        explanation: 'Regolith là lớp đất đá vụn/bụi bề mặt trên các thiên thể như Mặt Trăng hoặc Sao Hỏa.'
      },
      {
        id: 'u12_l2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What target year does Sarah mention for potential human colonization of Mars?',
        options: ['By 2040', 'By 2020', 'By 3000', 'By 1999'],
        correctAnswer: 'By 2040',
        explanation: 'Dẫn chứng: "...when humans colonize Mars by 2040!"'
      }
    ]
  },
  {
    id: 'u12_list_d3',
    title: 'Dialogue 3: Discussing Mysterious Cosmic Radio Signals and Extraterrestrial Theories',
    description: 'Listen to a science classroom discussion between student Minh and teacher Mr. Quang about deep space radio signals and the SETI project.',
    dialogue: [
      {
        speaker: 'Minh',
        text: 'Teacher Quang, I read an intriguing science article yesterday about fast radio bursts detected from deep galaxies. Could these signals be messages from intelligent alien civilizations?',
        translation: 'Thầy Quang ơi, hôm qua em đọc một bài báo khoa học rất hấp dẫn về các chớp sóng vô tuyến nhanh phát ra từ các thiên hà xa xôi. Liệu những tín hiệu này có thể là thông điệp từ các nền văn minh ngoài hành tinh thông minh không thầy?'
      },
      {
        speaker: 'Mr. Quang',
        text: 'Minh asked me if fast radio bursts were alien communication. In reality, most astrophysicists believe these intense energy bursts originate from magnetized neutron stars called magnetars.',
        translation: 'Minh đã hỏi thầy liệu các chớp sóng vô tuyến nhanh có phải là liên lạc của người ngoài hành tinh không. Trên thực tế, hầu hết các nhà vật lý thiên văn tin rằng những vụ bùng nổ năng lượng dữ dội này bắt nguồn từ các ngôi sao neutron có từ tính cực mạnh gọi là magnetar.'
      },
      {
        speaker: 'Minh',
        text: 'Then what about the SETI project? What methods do SETI scientists use to search for extraterrestrial intelligence?',
        translation: 'Vậy còn dự án SETI thì sao ạ? Các nhà khoa học SETI sử dụng phương pháp nào để tìm kiếm trí thông minh ngoài Trái Đất?'
      },
      {
        speaker: 'Mr. Quang',
        text: 'SETI stands for "Search for Extraterrestrial Intelligence". They employ massive radio telescope arrays to scan the sky for narrow-band radio frequencies that cannot be produced by natural cosmic events.',
        translation: 'SETI là viết tắt của "Tìm kiếm Trí thông minh Ngoài Trái Đất". Họ sử dụng các mảng kính thiên văn vô tuyến khổng lồ để quét bầu trời nhằm tìm các tần số vô tuyến dải hẹp không thể được tạo ra bởi các hiện tượng vũ trụ tự nhiên.'
      },
      {
        speaker: 'Minh',
        text: 'Minh asked Mr. Quang what humanity would do if we received an authenticated alien signal.',
        translation: 'Minh đã hỏi thầy Quang nhân loại sẽ làm gì nếu chúng ta nhận được một tín hiệu ngoài hành tinh đã được xác thực.'
      },
      {
        speaker: 'Mr. Quang',
        text: 'International scientific protocols dictate that researchers must verify the signal with independent observatories worldwide, share the discovery openly with the United Nations, and formulate a global response together.',
        translation: 'Các quy ước khoa học quốc tế quy định rằng các nhà nghiên cứu phải xác minh tín hiệu với các đài quan sát độc lập trên toàn thế giới, công khai phát hiện với Liên Hợp Quốc và cùng nhau xây dựng phản hồi toàn cầu.'
      }
    ],
    questions: [
      {
        id: 'u12_l3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What intriguing astronomical phenomenon did Minh ask Mr. Quang about?',
        options: [
          'Fast radio bursts detected from deep space galaxies',
          'Earthquake waves in the ocean',
          'Solar eclipse visible in Vietnam',
          'Volcano eruptions on Hawaii islands'
        ],
        correctAnswer: 'Fast radio bursts detected from deep space galaxies',
        explanation: 'Dẫn chứng: "...fast radio bursts detected from deep galaxies."'
      },
      {
        id: 'u12_l3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What natural cosmic source do astrophysicists believe produces these fast radio bursts?',
        options: [
          'Magnetized neutron stars called magnetars',
          'Secret alien radio broadcast stations',
          'Exploding petrol tanks on space probes',
          'Comets colliding with satellites'
        ],
        correctAnswer: 'Magnetized neutron stars called magnetars',
        explanation: 'Dẫn chứng: "...originate from magnetized neutron stars called magnetars."'
      },
      {
        id: 'u12_l3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does the acronym SETI stand for?',
        options: [
          'Search for Extraterrestrial Intelligence',
          'Solar Energy Testing Institution',
          'Space Engine Technology International',
          'Satellite Exploration Telescopes Institute'
        ],
        correctAnswer: 'Search for Extraterrestrial Intelligence',
        explanation: 'Dẫn chứng: "SETI stands for \'Search for Extraterrestrial Intelligence\'."'
      },
      {
        id: 'u12_l3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What equipment do SETI researchers operate to scan deep cosmic space?',
        options: [
          'Massive radio telescope arrays',
          'Submarine sonars',
          'Small handheld walkie-talkies',
          'Traditional paper binoculars'
        ],
        correctAnswer: 'Massive radio telescope arrays',
        explanation: 'Dẫn chứng: "...employ massive radio telescope arrays to scan the sky..."'
      },
      {
        id: 'u12_l3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What type of radio signals are scientists specifically seeking in the cosmic background?',
        options: [
          'Narrow-band frequencies that cannot be produced by natural events',
          'Loud rock music songs',
          'Morse code sent by ship captains',
          'Random static white noise'
        ],
        correctAnswer: 'Narrow-band frequencies that cannot be produced by natural events',
        explanation: 'Dẫn chứng: "...narrow-band radio frequencies that cannot be produced by natural cosmic events."'
      },
      {
        id: 'u12_l3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What must scientists do first if an alien radio signal is received according to international protocol?',
        options: [
          'Verify the signal with independent observatories worldwide',
          'Sell the news to a private television company',
          'Keep it secret and delete all recorded data',
          'Launch a military missile into space immediately'
        ],
        correctAnswer: 'Verify the signal with independent observatories worldwide',
        explanation: 'Dẫn chứng: "...researchers must verify the signal with independent observatories worldwide..."'
      },
      {
        id: 'u12_l3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which international organization will be formally notified when an extraterrestrial signal is authenticated?',
        options: ['The United Nations (Liên Hợp Quốc)', 'FIFA', 'Interpol', 'World Bank'],
        correctAnswer: 'The United Nations (Liên Hợp Quốc)',
        explanation: 'Dẫn chứng: "...share the discovery openly with the United Nations..."'
      },
      {
        id: 'u12_l3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Choose the correct reported speech for Minh\'s question to Mr. Quang:',
        options: [
          'Minh asked Mr. Quang what humanity would do if we received an alien signal.',
          'Minh asked Mr. Quang what will humanity do if we received an alien signal.',
          'Minh told Mr. Quang what humanity would do.',
          'Minh asked whether what humanity would do.'
        ],
        correctAnswer: 'Minh asked Mr. Quang what humanity would do if we received an alien signal.',
        explanation: 'Cấu trúc Wh-question gián tiếp: Minh asked + O + what humanity would do...'
      },
      {
        id: 'u12_l3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "authenticated" in the conversation is closest in meaning to:',
        options: ['proven genuine and real', 'fake / invented', 'erased', 'broken'],
        correctAnswer: 'proven genuine and real',
        explanation: 'Authenticated = Đã được xác thực, chứng minh là thật và chuẩn xác.'
      },
      {
        id: 'u12_l3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main takeaway from the discussion?',
        options: [
          'Searching for extraterrestrial intelligence requires rigorous scientific verification and global cooperation',
          'Aliens are already living inside our computers',
          'Radio telescopes are completely useless tools',
          'Space signals should always be kept private'
        ],
        correctAnswer: 'Searching for extraterrestrial intelligence requires rigorous scientific verification and global cooperation',
        explanation: 'Thông điệp cốt lõi là việc tìm kiếm tín hiệu vũ trụ đòi hỏi sự kiểm chứng khoa học khắt khe và sự hợp tác toàn cầu.'
      }
    ]
  },
  {
    id: 'u12_list_d4',
    title: 'Dialogue 4: Everyday Life and Zero Gravity Inside an Orbital Space Habitat',
    description: 'Listen to a radio interview between student reporter An and astronaut Elena, broadcasting live from the International Space Station.',
    dialogue: [
      {
        speaker: 'An',
        text: 'Welcome astronaut Elena to our live broadcast from the space station! An asked Elena how long she had lived in orbit.',
        translation: 'Chào mừng phi hành gia Elena đến với buổi phát sóng trực tiếp từ trạm vũ trụ! An đã hỏi Elena cô ấy đã sống trên quỹ đạo bao lâu rồi.'
      },
      {
        speaker: 'Elena',
        text: 'Hello An and all listeners! I have been living on the ISS for nearly five months now. It is truly magical to see sixteen sunrises and sunsets every twenty-four hours!',
        translation: 'Chào An và tất cả quý thính giả! Tôi đã sống trên ISS gần năm tháng rồi. Thật kỳ diệu khi được ngắm mười sáu lần bình minh và hoàng hôn mỗi hai mươi bốn giờ!'
      },
      {
        speaker: 'An',
        text: 'An asked Elena what the most challenging aspect of living in zero gravity was.',
        translation: 'An đã hỏi Elena khía cạnh thử thách nhất của việc sống trong môi trường không trọng lực là gì.'
      },
      {
        speaker: 'Elena',
        text: 'The most difficult part is adapting to weightlessness. When eating, you cannot place a fork on a table because it will float away! We use magnetic trays and adhesive velcro strips to keep tools anchored.',
        translation: 'Phần khó nhất là thích nghi với tình trạng không trọng lượng. Khi ăn, bạn không thể đặt một chiếc nĩa lên bàn vì nó sẽ trôi mất! Chúng tôi sử dụng khay từ tính và các dải khóa nhám dán để giữ cố định các dụng cụ.'
      },
      {
        speaker: 'An',
        text: 'An asked Elena whether astronauts felt homesick being so far away from Earth.',
        translation: 'An đã hỏi Elena liệu các phi hành gia có cảm thấy nhớ nhà khi ở xa Trái Đất như vậy không.'
      },
      {
        speaker: 'Elena',
        text: 'Sometimes we miss our families and fresh fruit, but we can make video calls to our loved ones every weekend. Looking down at our blue planet through the cupola window reminds us of how interconnected and fragile our home is.',
        translation: 'Đôi khi chúng tôi nhớ gia đình và trái cây tươi, nhưng chúng tôi có thể gọi video cho người thân vào mỗi dịp cuối tuần. Nhìn xuống hành tinh xanh của chúng ta qua cửa sổ vòm nhắc nhở chúng tôi về việc ngôi nhà của chúng ta gắn kết và mong manh đến nhường nào.'
      }
    ],
    questions: [
      {
        id: 'u12_l4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where is astronaut Elena currently broadcasting from?',
        options: [
          'From the International Space Station (ISS)',
          'From a television studio in London',
          'From a submarine in the Pacific Ocean',
          'From an airport lounge'
        ],
        correctAnswer: 'From the International Space Station (ISS)',
        explanation: 'Dẫn chứng: "...broadcasting live from the International Space Station."'
      },
      {
        id: 'u12_l4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How long has Elena lived in orbital space?',
        options: ['Nearly five months', 'Two days', 'Ten years', 'Three hours'],
        correctAnswer: 'Nearly five months',
        explanation: 'Dẫn chứng: "I have been living on the ISS for nearly five months now."'
      },
      {
        id: 'u12_l4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How many sunrises and sunsets do astronauts experience every 24 hours on the ISS?',
        options: ['Sixteen sunrises and sunsets', 'Only one', 'Seven', 'A hundred'],
        correctAnswer: 'Sixteen sunrises and sunsets',
        explanation: 'Dẫn chứng: "...to see sixteen sunrises and sunsets every twenty-four hours!"'
      },
      {
        id: 'u12_l4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What happens to loose utensils like forks in microgravity if they are not secured?',
        options: ['They float away into the air', 'They stick to the floor', 'They melt instantly', 'They turn into gold'],
        correctAnswer: 'They float away into the air',
        explanation: 'Dẫn chứng: "...you cannot place a fork on a table because it will float away!"'
      },
      {
        id: 'u12_l4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What special items do astronauts use to anchor tools to surfaces?',
        options: [
          'Magnetic trays and adhesive velcro strips',
          'Sticky bubblegum and wet paper',
          'Heavy metal chains',
          'Superglue on every finger'
        ],
        correctAnswer: 'Magnetic trays and adhesive velcro strips',
        explanation: 'Dẫn chứng: "We use magnetic trays and adhesive velcro strips to keep tools anchored."'
      },
      {
        id: 'u12_l4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do astronauts stay in touch with their families on Earth?',
        options: [
          'Through weekly video calls',
          'By sending paper postcards in bottles',
          'Using carrier pigeons',
          'By shouting loudly into microphones'
        ],
        correctAnswer: 'Through weekly video calls',
        explanation: 'Dẫn chứng: "...we can make video calls to our loved ones every weekend."'
      },
      {
        id: 'u12_l4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What part of the space station offers panoramic views of planet Earth?',
        options: [
          'The cupola observation window module',
          'The rocket fuel tank',
          'The engine exhaust pipe',
          'The storage closet'
        ],
        correctAnswer: 'The cupola observation window module',
        explanation: 'Dẫn chứng: "...looking down at our blue planet through the cupola window..."'
      },
      {
        id: 'u12_l4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Choose the correct reported question for: "An asked Elena how long ______ in orbit."',
        options: ['she had lived', 'had she lived', 'she has lived', 'does she live'],
        correctAnswer: 'she had lived',
        explanation: 'Câu tường thuật: Wh-word + S + had lived (lùi thì từ hiện tại hoàn thành sang quá khứ hoàn thành).'
      },
      {
        id: 'u12_l4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What feeling does seeing Earth from space give Elena about our home planet?',
        options: [
          'It reminds her of how interconnected and fragile Earth is',
          'It makes her want to build factories on Mars',
          'It shows that Earth is completely black and dark',
          'It proves that Earth is flat'
        ],
        correctAnswer: 'It reminds her of how interconnected and fragile Earth is',
        explanation: 'Dẫn chứng: "...reminds us of how interconnected and fragile our home is."'
      },
      {
        id: 'u12_l4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What foods do astronauts miss most according to Elena?',
        options: ['Fresh fruit and home meals', 'Instant noodles and soda', 'Space protein bars', 'Cold tap water'],
        correctAnswer: 'Fresh fruit and home meals',
        explanation: 'Dẫn chứng: "Sometimes we miss our families and fresh fruit..."'
      }
    ]
  }
];
