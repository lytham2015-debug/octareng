import { Question } from '../../types';

export const UNIT_10_GRAMMAR_POOL: Question[] = [
  // --- MULTIPLE CHOICE ---
  {
    id: 'u10_g_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chia động từ ở thì Tương lai tiếp diễn: "By the year 2050, humans ______ (communicate) using high-speed telepathy devices."',
    options: ['will be communicating', 'are communicating', 'communicated', 'will communicate to'],
    correctAnswer: 'will be communicating',
    explanation: 'Hành động đang diễn ra tại một mốc thời gian cụ thể trong tương lai ("By the year 2050") dùng thì Tương lai tiếp diễn ("will be communicating").'
  },
  {
    id: 'u10_g_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền giới từ thích hợp: "We will hold an international virtual hologram conference ______ 9:00 a.m. ______ Monday morning."',
    options: ['at / on', 'in / on', 'on / at', 'at / in'],
    correctAnswer: 'at / on',
    explanation: 'Giờ giấc dùng giới từ "at" (at 9:00 a.m.), ngày trong tuần / buổi cụ thể trong ngày dùng "on" (on Monday morning).'
  },
  {
    id: 'u10_g_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'This time tomorrow, our class ______ (attend) an interactive 3D virtual classroom session.',
    options: ['will be attending', 'attends', 'attended', 'has attended'],
    correctAnswer: 'will be attending',
    explanation: 'Cụm từ "This time tomorrow" là dấu hiệu đặc trưng của thì Tương lai tiếp diễn -> "will be attending".'
  },
  {
    id: 'u10_g_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Millions of users will be connecting with each other ______ cyberspace in the metaverse.',
    options: ['in', 'at', 'on', 'with'],
    correctAnswer: 'in',
    explanation: 'Không gian ảo dùng "in cyberspace" (trong không gian mạng).'
  },
  {
    id: 'u10_g_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'What ______ you be doing at 3 p.m. tomorrow afternoon?',
    options: ['will', 'are', 'were', 'did'],
    correctAnswer: 'will',
    explanation: 'Cấu trúc câu hỏi thì Tương lai tiếp diễn: "What will + S + be + V-ing...?"'
  },
  {
    id: 'u10_g_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Future students ______ (not write) notes on physical paper; they will be typing on smart desks.',
    options: ['won\'t be writing', 'aren\'t writing', 'don\'t write', 'didn\'t write'],
    correctAnswer: 'won\'t be writing',
    explanation: 'Phủ định của Tương lai tiếp diễn: "won\'t be writing".'
  },
  {
    id: 'u10_g_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The space telescope will be transmitting high-resolution images ______ Earth throughout next month.',
    options: ['to', 'at', 'in', 'on'],
    correctAnswer: 'to',
    explanation: 'Cụm từ: "transmit something TO somewhere" (truyền tín hiệu về Trái Đất).'
  },
  {
    id: 'u10_g_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'In fifty years, people ______ (wear) smart translation earbuds to converse with anyone in the world.',
    options: ['will be wearing', 'wear', 'wore', 'have worn'],
    correctAnswer: 'will be wearing',
    explanation: 'Hành động trong tương lai ("In fifty years") dùng Tương lai tiếp diễn -> "will be wearing".'
  },
  {
    id: 'u10_g_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền giới từ: "The live stream presentation will start ______ 8:30 p.m. sharp."',
    options: ['at', 'in', 'on', 'by'],
    correctAnswer: 'at',
    explanation: 'Mốc thời gian cụ thể (8:30 p.m.) đi với giới từ "at".'
  },
  {
    id: 'u10_g_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Next Sunday, engineers ______ (test) the first voice-operated hologram communication booth.',
    options: ['will be testing', 'tested', 'are tested', 'were testing'],
    correctAnswer: 'will be testing',
    explanation: 'Hành động lên kế hoạch diễn ra trong tương lai -> "will be testing".'
  },
  {
    id: 'u10_g_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Information will appear instantly ______ the transparent smart glass screen.',
    options: ['on', 'in', 'at', 'under'],
    correctAnswer: 'on',
    explanation: 'Hiển thị trên bề mặt màn hình dùng giới từ "on the screen".'
  },
  {
    id: 'u10_g_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Will humans ______ (travel) in flying solar cars by the mid-21st century?',
    options: ['be traveling', 'traveling', 'traveled', 'travels'],
    correctAnswer: 'be traveling',
    explanation: 'Câu nghi vấn thì Tương lai tiếp diễn: "Will + S + be + V-ing...?"'
  },
  {
    id: 'u10_g_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'They will be living on a newly constructed space habitat ______ 2080.',
    options: ['in', 'on', 'at', 'of'],
    correctAnswer: 'in',
    explanation: 'Năm trong tương lai (2080) đi với giới từ "in".'
  },
  {
    id: 'u10_g_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai: "At 10 a.m. tomorrow, we will discussing the future of AI translation."',
    options: ['will discussing', 'At 10 a.m.', 'tomorrow', 'future of AI'],
    correctAnswer: 'will discussing',
    explanation: 'Cấu trúc Tương lai tiếp diễn phải có "be": "will be discussing", không dùng "will discussing".'
  },
  {
    id: 'u10_g_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The digital technology summit takes place ______ June 15th every year.',
    options: ['on', 'at', 'in', 'by'],
    correctAnswer: 'on',
    explanation: 'Ngày tháng cụ thể (June 15th) đi với giới từ "on".'
  },
  {
    id: 'u10_g_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'While you are sleeping tonight, artificial intelligence ______ (update) your device software.',
    options: ['will be updating', 'updated', 'is updating', 'updates'],
    correctAnswer: 'will be updating',
    explanation: 'Mệnh đề chính chỉ hành động đang diễn ra trong tương lai -> "will be updating".'
  },
  {
    id: 'u10_g_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'People will be using video chat avatars ______ their smartphones all day long.',
    options: ['on', 'in', 'at', 'with'],
    correctAnswer: 'on',
    explanation: 'Trên điện thoại thông minh dùng "on their smartphones".'
  },
  {
    id: 'u10_g_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'At midnight on New Year\'s Eve, thousands of drones ______ (create) light shows in the sky.',
    options: ['will be creating', 'created', 'are created', 'creates'],
    correctAnswer: 'will be creating',
    explanation: 'Thời điểm cụ thể trong tương lai ("At midnight on New Year\'s Eve") -> "will be creating".'
  },
  {
    id: 'u10_g_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The conference is scheduled to run ______ 8 a.m. ______ 5 p.m.',
    options: ['from / to', 'between / to', 'at / at', 'in / on'],
    correctAnswer: 'from / to',
    explanation: 'Cụm giới từ chỉ khoảng thời gian từ mấy giờ đến mấy giờ: "from ... to ...".'
  },
  {
    id: 'u10_g_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'In the future, will doctors ______ (examine) patients remotely via 5G holographic links?',
    options: ['be examining', 'examining', 'examined', 'examines'],
    correctAnswer: 'be examining',
    explanation: 'Cấu trúc Tương lai tiếp diễn: "will doctors be examining...?"'
  },
  {
    id: 'u10_g_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'We will be sitting ______ the robotics lab during the live broadcast tomorrow.',
    options: ['in', 'on', 'onto', 'for'],
    correctAnswer: 'in',
    explanation: 'Bên trong phòng thí nghiệm dùng "in the robotics lab".'
  },
  {
    id: 'u10_g_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Don\'t call her at 7 p.m. tomorrow because she ______ (participate) in an online webinar.',
    options: ['will be participating', 'participates', 'participated', 'is participated'],
    correctAnswer: 'will be participating',
    explanation: 'Thời điểm xác định trong tương lai sẽ đang bận tham gia hội thảo -> "will be participating".'
  },
  {
    id: 'u10_g_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Which sentence correctly uses the future continuous tense?',
    options: [
      'By next year, they will be using holographic video calls.',
      'By next year, they will using holographic video calls.',
      'By next year, they will be use holographic video calls.',
      'By next year, they are will be using holographic video calls.'
    ],
    correctAnswer: 'By next year, they will be using holographic video calls.',
    explanation: 'Cấu trúc đúng: S + will be + V-ing.'
  },
  {
    id: 'u10_g_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The technology seminar will begin ______ 2 o\'clock ______ the afternoon.',
    options: ['at / in', 'in / at', 'on / in', 'at / on'],
    correctAnswer: 'at / in',
    explanation: 'Giờ dùng "at 2 o\'clock", buổi trong ngày dùng "in the afternoon".'
  },
  {
    id: 'u10_g_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'At 10:00 a.m. next Tuesday, the scientific team ______ (demonstrate) real-time telepathy helmets.',
    options: ['will be demonstrating', 'demonstrated', 'demonstrates', 'is demonstrated'],
    correctAnswer: 'will be demonstrating',
    explanation: 'Thời điểm cụ thể trong tương lai ("At 10:00 a.m. next Tuesday") dùng thì Tương lai tiếp diễn -> "will be demonstrating".'
  },
  {
    id: 'u10_g_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền giới từ: "The international VR expo will take place ______ 15th October ______ Hanoi National Convention Center."',
    options: ['on / at', 'in / on', 'at / in', 'on / in'],
    correctAnswer: 'on / at',
    explanation: 'Ngày tháng cụ thể dùng "on 15th October", địa điểm trung tâm hội nghị dùng "at...".'
  },
  {
    id: 'u10_g_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'By 2040, teenagers ______ (not send) text messages; they will be exchanging 3D emotional holograms.',
    options: ['won\'t be sending', 'aren\'t sending', 'didn\'t send', 'haven\'t sent'],
    correctAnswer: 'won\'t be sending',
    explanation: 'Phủ định của Tương lai tiếp diễn: "won\'t be sending".'
  },
  {
    id: 'u10_g_28',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ you ______ (attend) the virtual reality workshop at 3 p.m. tomorrow?',
    options: ['Will / be attending', 'Are / attend', 'Do / attend', 'Were / attending'],
    correctAnswer: 'Will / be attending',
    explanation: 'Câu hỏi Yes/No ở thì Tương lai tiếp diễn: "Will + S + be + V-ing...?"'
  },
  {
    id: 'u10_g_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai: "At this time next year, my sister will be study artificial intelligence in Japan."',
    options: ['will be study', 'At this time', 'next year', 'in Japan'],
    correctAnswer: 'will be study',
    explanation: 'Phải đổi "will be study" thành "will be studying" theo cấu trúc Tương lai tiếp diễn (will be + V-ing).'
  },
  {
    id: 'u10_g_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Information and notifications will be projected directly ______ smart contact lenses.',
    options: ['onto', 'with', 'under', 'between'],
    correctAnswer: 'onto',
    explanation: 'Chiếu hình ảnh lên bề mặt kính áp tròng dùng giới từ "onto".'
  },
  {
    id: 'u10_g_31',
    type: 'MULTIPLE_CHOICE',
    prompt: 'From 2 p.m. to 4 p.m. this Sunday, we ______ (participate) in a global online gaming tournament.',
    options: ['will be participating', 'participated', 'participate', 'are participating to'],
    correctAnswer: 'will be participating',
    explanation: 'Khoảng thời gian xác định trong tương lai dùng thì Tương lai tiếp diễn -> "will be participating".'
  },
  {
    id: 'u10_g_32',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền giới từ: "Our class discussion on netiquette is scheduled ______ 8 o\'clock ______ the morning."',
    options: ['at / in', 'on / at', 'in / on', 'at / on'],
    correctAnswer: 'at / in',
    explanation: 'Giờ dùng "at 8 o\'clock", buổi trong ngày dùng "in the morning".'
  },
  {
    id: 'u10_g_33',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Who ______ (wear) the translation headset during the live multinational interview tomorrow?',
    options: ['will be wearing', 'wears', 'wore', 'is worn'],
    correctAnswer: 'will be wearing',
    explanation: 'Câu hỏi chủ ngữ với thì Tương lai tiếp diễn -> "Who will be wearing...?"'
  },
  {
    id: 'u10_g_34',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Modern smart badges allow staff to connect instantly ______ each other in the corporate building.',
    options: ['with', 'at', 'on', 'of'],
    correctAnswer: 'with',
    explanation: 'Cấu trúc "connect with each other" (kết nối với nhau).'
  },
  {
    id: 'u10_g_35',
    type: 'MULTIPLE_CHOICE',
    prompt: 'This time next month, astronaut engineers ______ (test) laser communication systems in space.',
    options: ['will be testing', 'are testing', 'tested', 'have tested'],
    correctAnswer: 'will be testing',
    explanation: 'Dấu hiệu "This time next month" đi với thì Tương lai tiếp diễn: "will be testing".'
  },

  // --- SENTENCE BUILDING (SẮP XẾP TỪ THÀNH CÂU HOÀN CHỈNH) ---
  {
    id: 'u10_g_sb_01',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tương lai tiếp diễn đúng ngữ pháp:',
    correctAnswer: 'In 2050 humans will be communicating through telepathy',
    wordsToOrder: ['be', 'communicating', 'humans', 'In', 'telepathy', 'through', 'will', '2050'],
    explanation: 'Cấu trúc Tương lai tiếp diễn: In 2050 humans will be communicating through telepathy.'
  },
  {
    id: 'u10_g_sb_02',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'This time tomorrow we will be attending a virtual class',
    wordsToOrder: ['a', 'attending', 'be', 'class', 'This', 'time', 'tomorrow', 'virtual', 'we', 'will'],
    explanation: 'Cấu trúc: This time tomorrow we will be attending a virtual class.'
  },
  {
    id: 'u10_g_sb_03',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'People will be using 3D holograms for daily meetings',
    wordsToOrder: ['be', 'daily', 'for', 'holograms', 'meetings', 'People', 'using', 'will', '3D'],
    explanation: 'Cấu trúc: People will be using 3D holograms for daily meetings.'
  },
  {
    id: 'u10_g_sb_04',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'The international webinar starts at eight on Monday morning',
    wordsToOrder: ['at', 'eight', 'international', 'Monday', 'morning', 'on', 'starts', 'The', 'webinar'],
    explanation: 'Giới từ thời gian: starts at eight on Monday morning.'
  },
  {
    id: 'u10_g_sb_05',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'Smart translation devices will be worn in our ears',
    wordsToOrder: ['be', 'devices', 'ears', 'in', 'our', 'Smart', 'translation', 'will', 'worn'],
    explanation: 'Cấu trúc: Smart translation devices will be worn in our ears.'
  },
  {
    id: 'u10_g_sb_06',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'What will you be doing at this time tomorrow',
    wordsToOrder: ['at', 'be', 'doing', 'this', 'time', 'tomorrow', 'What', 'will', 'you'],
    explanation: 'Câu hỏi: What will you be doing at this time tomorrow?'
  },
  {
    id: 'u10_g_sb_07',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'Doctors will be examining patients through video links',
    wordsToOrder: ['be', 'Doctors', 'examining', 'links', 'patients', 'through', 'video', 'will'],
    explanation: 'Tương lai tiếp diễn: Doctors will be examining patients through video links.'
  },
  {
    id: 'u10_g_sb_08',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'We will be sending messages in cyberspace every second',
    wordsToOrder: ['be', 'cyberspace', 'every', 'in', 'messages', 'second', 'sending', 'We', 'will'],
    explanation: 'Cấu trúc: We will be sending messages in cyberspace every second.'
  },
  {
    id: 'u10_g_sb_09',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'AI robots will be assisting teachers in the classroom',
    wordsToOrder: ['AI', 'assisting', 'be', 'classroom', 'in', 'robots', 'teachers', 'the', 'will'],
    explanation: 'Cấu trúc: AI robots will be assisting teachers in the classroom.'
  },
  {
    id: 'u10_g_sb_10',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'Messages will appear on the transparent smart display screen',
    wordsToOrder: ['appear', 'display', 'Messages', 'on', 'screen', 'smart', 'the', 'transparent', 'will'],
    explanation: 'Cấu trúc: Messages will appear on the transparent smart display screen.'
  }
];
