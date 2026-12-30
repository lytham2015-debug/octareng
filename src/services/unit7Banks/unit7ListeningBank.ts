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

export const UNIT_7_LISTENING_DIALOGUES: ListeningDialogueOption[] = [
  {
    id: 'u7_list_d1',
    title: 'Dialogue 1: Organizing a School Green Club and Waste Sorting Campaign',
    description: 'Listen to a conversation between Minh, the president of the Youth Green Club, and Ms. Ha, the biology teacher, discussing a new recycling initiative at school.',
    dialogue: [
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'Good morning, Ms. Ha! Our club wants to launch a new green project to reduce plastic waste in our school yard.',
        textVi: 'Chào cô Hà! Câu lạc bộ chúng em muốn khởi động một dự án xanh mới để giảm rác thải nhựa trong sân trường.'
      },
      {
        speaker: 'Ms. Ha',
        avatarEmoji: '👩‍🏫',
        text: 'That is a fantastic initiative, Minh. What specific activities are you planning to organize?',
        textVi: 'Đó là một sáng kiến tuyệt vời đấy Minh. Các em dự định tổ chức những hoạt động cụ thể nào?'
      },
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'We plan to place three separate color-coded bins in every classroom: green for organic food scraps, blue for recyclable paper and plastic bottles, and grey for general residual waste.',
        textVi: 'Chúng em dự định đặt 3 thùng rác phân loại theo màu trong mỗi lớp học: màu xanh lá cho rác hữu cơ, màu xanh dương cho giấy và chai nhựa tái chế, và màu xám cho rác vô cơ còn lại.'
      },
      {
        speaker: 'Ms. Ha',
        avatarEmoji: '👩‍🏫',
        text: 'Excellent. Color-coding makes waste segregation very intuitive for students. Will you also ban single-use plastic in the school cafeteria?',
        textVi: 'Rất tốt. Phân loại theo màu sắc giúp học sinh dễ dàng phân loại rác. Các em có cấm đồ nhựa dùng một lần ở căng tin trường không?'
      },
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'Yes! We have already spoken to the cafeteria manager. From next Monday, they will replace disposable plastic cups with reusable glassware and paper straws.',
        textVi: 'Vâng ạ! Chúng em đã trao đổi với quản lý căng tin. Từ thứ Hai tới, họ sẽ thay cốc nhựa dùng một lần bằng cốc thủy tinh tái sử dụng và ống hút giấy.'
      },
      {
        speaker: 'Ms. Ha',
        avatarEmoji: '👩‍🏫',
        text: 'That will significantly slash our school carbon footprint. Let us present this proposal during the morning assembly this Friday.',
        textVi: 'Điều đó sẽ cắt giảm đáng kể lượng phát thải carbon của trường chúng ta. Hãy cùng trình bày đề xuất này trong buổi chào cờ sáng thứ Sáu nhé.'
      }
    ],
    questions: [
      {
        id: 'u7_l1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main purpose of the project proposed by Minh\'s club?',
        options: [
          'To reduce plastic waste in the school yard',
          'To raise money for an expensive overseas vacation',
          'To paint the classroom walls bright yellow',
          'To organize an after-school video game tournament'
        ],
        correctAnswer: 'To reduce plastic waste in the school yard',
        explanation: 'Minh nói: "Our club wants to launch a new green project to reduce plastic waste in our school yard."'
      },
      {
        id: 'u7_l1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How many color-coded bins will be placed in each classroom?',
        options: ['Three bins', 'Two bins', 'Five bins', 'Ten bins'],
        correctAnswer: 'Three bins',
        explanation: 'Minh đề xuất đặt 3 thùng rác phân loại riêng biệt trong mỗi lớp học (green, blue, grey).'
      },
      {
        id: 'u7_l1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which color bin is designated for recyclable paper and plastic bottles?',
        options: ['Blue bin', 'Green bin', 'Grey bin', 'Red bin'],
        correctAnswer: 'Blue bin',
        explanation: 'Minh nói: "...blue for recyclable paper and plastic bottles..."'
      },
      {
        id: 'u7_l1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What type of waste goes into the green bin?',
        options: ['Organic food scraps', 'Electronic batteries', 'Plastic wrappers', 'Metal wires'],
        correctAnswer: 'Organic food scraps',
        explanation: 'Minh nêu rõ: "...green for organic food scraps..."'
      },
      {
        id: 'u7_l1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What change will happen in the school cafeteria from next Monday?',
        options: [
          'Replacing disposable plastic cups with glassware and paper straws',
          'Serving only fast food and instant noodles',
          'Closing the cafeteria during lunch break',
          'Doubling the price of all snacks'
        ],
        correctAnswer: 'Replacing disposable plastic cups with glassware and paper straws',
        explanation: 'Minh cho biết căng tin sẽ thay cốc nhựa dùng một lần bằng đồ thủy tinh và ống hút giấy.'
      },
      {
        id: 'u7_l1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'According to Ms. Ha, what positive effect will this project have on the school?',
        options: [
          'It will significantly slash the school carbon footprint',
          'It will make exams much easier',
          'It will cancel homework assignments',
          'It will double the school electricity bill'
        ],
        correctAnswer: 'It will significantly slash the school carbon footprint',
        explanation: 'Cô Hà nhận định: "That will significantly slash our school carbon footprint."'
      },
      {
        id: 'u7_l1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'When will Minh and Ms. Ha present the proposal to the whole school?',
        options: ['During the morning assembly this Friday', 'Next month on Sunday', 'Never', 'During the summer holiday'],
        correctAnswer: 'During the morning assembly this Friday',
        explanation: 'Cô Hà gợi ý: "Let us present this proposal during the morning assembly this Friday."'
      },
      {
        id: 'u7_l1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "slash" in Ms. Ha\'s remark is closest in meaning to:',
        options: ['Cut down / reduce dramatically', 'Increase rapidly', 'Ignore completely', 'Paint colorful lines'],
        correctAnswer: 'Cut down / reduce dramatically',
        explanation: 'Slash trong ngữ cảnh "slash carbon footprint" có nghĩa là cắt giảm mạnh mẽ.'
      },
      {
        id: 'u7_l1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who is Minh in the conversation?',
        options: [
          'President of the Youth Green Club',
          'The cafeteria chef',
          'The school bus driver',
          'A new transfer student'
        ],
        correctAnswer: 'President of the Youth Green Club',
        explanation: 'Phần mô tả và đối thoại giới thiệu Minh là chủ nhiệm CLB Xanh (Youth Green Club).'
      },
      {
        id: 'u7_l1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What attitude does Ms. Ha express toward the student initiative?',
        options: ['Very supportive and encouraging', 'Disinterested and bored', 'Angry and dismissive', 'Fearful'],
        correctAnswer: 'Very supportive and encouraging',
        explanation: 'Cô Hà khen ngợi: "That is a fantastic initiative, Minh. Excellent..." thể hiện sự ủng hộ nhiệt tình.'
      }
    ]
  },
  {
    id: 'u7_list_d2',
    title: 'Dialogue 2: Participating in a Community Coastal Cleanup Day',
    description: 'Listen to a dialogue between Elena and Nick as they prepare for a Sunday volunteer beach cleanup organized by the local environmental agency.',
    dialogue: [
      {
        speaker: 'Elena',
        avatarEmoji: '👧',
        text: 'Nick, are you ready for our volunteer beach cleanup tomorrow morning at Da Nang beach?',
        textVi: 'Nick ơi, bạn đã sẵn sàng cho buổi tình nguyện dọn rác bãi biển sáng mai tại bãi biển Đà Nẵng chưa?'
      },
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'I am all set! I have prepared heavy-duty protective gloves, a stainless steel water bottle, and a sunhat. What supplies will the organizers provide?',
        textVi: 'Mình đã chuẩn bị xong hết rồi! Mình đã chuẩn bị găng tay bảo hộ dày, bình nước inox và mũ che nắng. Ban tổ chức sẽ cung cấp những vật dụng gì?'
      },
      {
        speaker: 'Elena',
        avatarEmoji: '👧',
        text: 'The environmental officers will provide biodegradable trash bags, long metal litter grabbers, and first-aid kits.',
        textVi: 'Các cán bộ môi trường sẽ cung cấp túi rác tự phân hủy sinh học, kẹp gắp rác bằng kim loại dài và bộ dụng cụ sơ cứu.'
      },
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'That is great. We must be especially careful when picking up broken glass shards or sharp plastic pieces buried under the sand.',
        textVi: 'Tuyệt quá. Chúng ta phải đặc biệt cẩn thận khi nhặt mảnh thủy tinh vỡ hoặc mảnh nhựa sắc nhọn vùi dưới cát.'
      },
      {
        speaker: 'Elena',
        avatarEmoji: '👧',
        text: 'Exactly. After collecting the waste, we will weigh all the bags and categorize them so researchers can record data on coastal pollution sources.',
        textVi: 'Chính xác. Sau khi thu gom rác, chúng ta sẽ cân tất cả các túi và phân loại để các nhà nghiên cứu ghi nhận dữ liệu về nguồn ô nhiễm bờ biển.'
      },
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'Sounds meaningful! Let us meet at the beachfront pavilion at 6:30 a.m. to beat the midday heat.',
        textVi: 'Thật ý nghĩa! Hãy hẹn nhau ở nhà chờ ven biển lúc 6:30 sáng để tránh cái nóng giữa trưa nhé.'
      }
    ],
    questions: [
      {
        id: 'u7_l2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where will the volunteer cleanup event take place?',
        options: ['At Da Nang beach', 'In a mountain forest in Sapa', 'At a busy supermarket in Hanoi', 'Inside a movie theater'],
        correctAnswer: 'At Da Nang beach',
        explanation: 'Dẫn chứng: "...our volunteer beach cleanup tomorrow morning at Da Nang beach."'
      },
      {
        id: 'u7_l2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What items has Nick personally prepared for the event?',
        options: [
          'Heavy-duty gloves, stainless steel bottle, and a sunhat',
          'A television set and video game console',
          'Plastic straws and disposable bags',
          'A swimsuit and surfboard'
        ],
        correctAnswer: 'Heavy-duty gloves, stainless steel bottle, and a sunhat',
        explanation: 'Dẫn chứng: "I have prepared heavy-duty protective gloves, a stainless steel water bottle, and a sunhat."'
      },
      {
        id: 'u7_l2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What will the event organizers supply to the volunteers?',
        options: [
          'Biodegradable trash bags, metal grabbers, and first-aid kits',
          'Brand-new motorbikes for everyone',
          'Loud rock music speakers and fireworks',
          'Styrofoam food packaging'
        ],
        correctAnswer: 'Biodegradable trash bags, metal grabbers, and first-aid kits',
        explanation: 'Dẫn chứng: "...biodegradable trash bags, long metal litter grabbers, and first-aid kits."'
      },
      {
        id: 'u7_l2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why must volunteers be cautious while picking up items in the sand?',
        options: [
          'There may be sharp broken glass and plastic shards',
          'The sand is filled with precious gold jewels',
          'Wild tigers may jump out of the sea',
          'The water level will freeze into ice'
        ],
        correctAnswer: 'There may be sharp broken glass and plastic shards',
        explanation: 'Dẫn chứng: "...careful when picking up broken glass shards or sharp plastic pieces buried under the sand."'
      },
      {
        id: 'u7_l2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What will volunteers do after collecting all the trash bags?',
        options: [
          'Weigh and categorize them for pollution research',
          'Throw all bags directly back into the ocean',
          'Bury the bags under the sand',
          'Leave the bags open in the wind'
        ],
        correctAnswer: 'Weigh and categorize them for pollution research',
        explanation: 'Dẫn chứng: "...we will weigh all the bags and categorize them so researchers can record data on coastal pollution sources."'
      },
      {
        id: 'u7_l2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What time do Elena and Nick agree to meet at the beachfront pavilion?',
        options: ['At 6:30 a.m.', 'At 12:00 p.m. noon', 'At 9:00 p.m. at night', 'At 4:00 a.m.'],
        correctAnswer: 'At 6:30 a.m.',
        explanation: 'Dẫn chứng: "Let us meet at the beachfront pavilion at 6:30 a.m..."'
      },
      {
        id: 'u7_l2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do they choose to start early in the morning?',
        options: ['To beat the midday heat', 'Because the beach closes at 8:00 a.m.', 'To watch the sunset', 'To catch fish for breakfast'],
        correctAnswer: 'To beat the midday heat',
        explanation: 'Dẫn chứng: "...at 6:30 a.m. to beat the midday heat."'
      },
      {
        id: 'u7_l2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "heavy-duty" describes equipment that is:',
        options: ['Sturdy and built for tough work', 'Flimsy and easily torn', 'Made of cheap paper', 'Extremely lightweight and thin'],
        correctAnswer: 'Sturdy and built for tough work',
        explanation: 'Heavy-duty: dày dặn, bền chắc, chịu lực tốt.'
      },
      {
        id: 'u7_l2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why is using biodegradable trash bags better than ordinary plastic bags?',
        options: [
          'They decompose naturally without harming the soil or sea',
          'They are made of toxic radioactive minerals',
          'They cannot hold any litter inside',
          'They cost more than airplanes'
        ],
        correctAnswer: 'They decompose naturally without harming the soil or sea',
        explanation: 'Túi phân hủy sinh học (biodegradable) tự phân rã an toàn cho môi trường.'
      },
      {
        id: 'u7_l2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the overarching theme of Elena and Nick\'s conversation?',
        options: [
          'Community participation in environmental preservation',
          'Buying expensive sunhats for beach parties',
          'Learning competitive water sports',
          'Studying marine biology in university'
        ],
        correctAnswer: 'Community participation in environmental preservation',
        explanation: 'Chủ đề bao trùm là tinh thần tình nguyện chung tay bảo vệ môi trường biển.'
      }
    ]
  },
  {
    id: 'u7_list_d3',
    title: 'Dialogue 3: Visiting a Wildlife Rescue and Conservation Center',
    description: 'Listen to a conversation between An and Ranger Tuan at Cuc Phuong National Park about rescuing pangolins and primates from illegal trafficking.',
    dialogue: [
      {
        speaker: 'An',
        avatarEmoji: '👧',
        text: 'Hello Ranger Tuan! How many endangered animals are currently undergoing rehabilitation here?',
        textVi: 'Chào chú kiểm lâm Tuấn! Hiện tại có bao nhiêu động vật có nguy cơ tuyệt chủng đang được phục hồi ở đây ạ?'
      },
      {
        speaker: 'Ranger Tuan',
        avatarEmoji: '👮‍♂️',
        text: 'We are caring for over 60 individuals, including rescued pangolins, gibbons, and rare Owston\'s civets.',
        textVi: 'Chúng tôi đang chăm sóc hơn 60 cá thể, bao gồm tê tê, vượn và cầy vằn quý hiếm được giải cứu.'
      },
      {
        speaker: 'An',
        avatarEmoji: '👧',
        text: 'What is the biggest threat to these wild species in nature?',
        textVi: 'Mối đe dọa lớn nhất đối với các loài động vật hoang dã này trong tự nhiên là gì ạ?'
      },
      {
        speaker: 'Ranger Tuan',
        avatarEmoji: '👮‍♂️',
        text: 'Habitat loss due to illegal deforestation and commercial poaching traps set in the deep jungle.',
        textVi: 'Mất môi trường sống do phá rừng trái phép và bẫy săn trộm thương mại đặt trong rừng sâu.'
      },
      {
        speaker: 'An',
        avatarEmoji: '👧',
        text: 'When will these healthy animals be released back into the wild?',
        textVi: 'Khi nào những động vật khỏe mạnh này sẽ được thả về tự nhiên ạ?'
      },
      {
        speaker: 'Ranger Tuan',
        avatarEmoji: '👮‍♂️',
        text: 'As soon as they recover their natural foraging instincts, we release them into strictly protected core zones of the national park.',
        textVi: 'Ngay khi chúng phục hồi được bản năng tìm kiếm thức ăn tự nhiên, chúng tôi sẽ thả chúng về các phân khu bảo vệ nghiêm ngặt của vườn quốc gia.'
      }
    ],
    questions: [
      {
        id: 'u7_l3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where does the conversation between An and Ranger Tuan take place?',
        options: ['At Cuc Phuong National Park', 'At a pet shop in the city', 'Inside a crowded circus', 'On a commercial cargo ship'],
        correctAnswer: 'At Cuc Phuong National Park',
        explanation: 'Địa điểm là trung tâm cứu hộ tại Vườn quốc gia Cúc Phương.'
      },
      {
        id: 'u7_l3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Approximately how many animals are being rehabilitated at the center?',
        options: ['Over 60 individuals', 'Only 2 animals', 'Around 500 birds', 'More than 1,000 fish'],
        correctAnswer: 'Over 60 individuals',
        explanation: 'Kiểm lâm Tuấn nói: "We are caring for over 60 individuals..."'
      },
      {
        id: 'u7_l3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which rare animals are mentioned by Ranger Tuan?',
        options: ['Pangolins, gibbons, and Owston\'s civets', 'Polar bears and penguins', 'Lions and zebras', 'Domestic cats and hamsters'],
        correctAnswer: 'Pangolins, gibbons, and Owston\'s civets',
        explanation: 'Chú Tuấn nhắc đến tê tê, vượn và cầy vằn.'
      },
      {
        id: 'u7_l3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What are the two major threats to wild animal species in nature?',
        options: [
          'Deforestation and commercial poaching traps',
          'Heavy snow and freezing blizzards',
          'Tourists taking selfies',
          'Animals eating too much fruit'
        ],
        correctAnswer: 'Deforestation and commercial poaching traps',
        explanation: 'Dẫn chứng: "Habitat loss due to illegal deforestation and commercial poaching traps..."'
      },
      {
        id: 'u7_l3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What condition must animals meet before being released back to the wild?',
        options: [
          'Recovering their natural foraging instincts',
          'Learning human language',
          'Wearing metal necklaces',
          'Becoming friendly with tourists'
        ],
        correctAnswer: 'Recovering their natural foraging instincts',
        explanation: 'Dẫn chứng: "As soon as they recover their natural foraging instincts..."'
      },
      {
        id: 'u7_l3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where are the rehabilitated animals released?',
        options: [
          'Into strictly protected core zones of the national park',
          'Into busy downtown markets',
          'Near highway intersections',
          'On school sports fields'
        ],
        correctAnswer: 'Into strictly protected core zones of the national park',
        explanation: 'Dẫn chứng: "...into strictly protected core zones of the national park."'
      },
      {
        id: 'u7_l3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "foraging" in the dialogue means:',
        options: ['Searching for wild food and prey', 'Sleeping in a cage', 'Swimming across oceans', 'Singing loud songs'],
        correctAnswer: 'Searching for wild food and prey',
        explanation: 'Foraging là hành vi tìm kiếm thức ăn tự nhiên của động vật.'
      },
      {
        id: 'u7_l3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What role does Ranger Tuan play in protecting nature?',
        options: [
          'Rescuing and rehabilitating wildlife',
          'Cutting trees for commercial timber',
          'Selling rare animals to private owners',
          'Building highways through the jungle'
        ],
        correctAnswer: 'Rescuing and rehabilitating wildlife',
        explanation: 'Chú Tuấn là kiểm lâm tận tụy chăm sóc và cứu hộ thú rừng.'
      },
      {
        id: 'u7_l3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why is illegal poaching severely condemned by environmentalists?',
        options: [
          'Because it pushes endangered species towards extinction',
          'Because it costs too little money',
          'Because animals run too fast',
          'Because forest trees grow too tall'
        ],
        correctAnswer: 'Because it pushes endangered species towards extinction',
        explanation: 'Săn trộm đẩy các loài sinh vật quý hiếm tới bờ vực tuyệt chủng.'
      },
      {
        id: 'u7_l3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What can students do to support wildlife conservation?',
        options: [
          'Refuse to buy wild animal products and raise awareness',
          'Buy wild animals as exotic home pets',
          'Encourage hunters to set more traps',
          'Ignore environmental news completely'
        ],
        correctAnswer: 'Refuse to buy wild animal products and raise awareness',
        explanation: 'Học sinh có thể từ chối dùng sản phẩm từ thú hoang và nâng cao nhận thức cộng đồng.'
      }
    ]
  },
  {
    id: 'u7_list_d4',
    title: 'Dialogue 4: Discussing Renewable Energy and Reducing Carbon Footprint at Home',
    description: 'Listen to Mai and her father talking about adopting green energy habits and installing rooftop solar panels to cut electricity costs and protect the climate.',
    dialogue: [
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'Dad, our science teacher taught us about carbon footprints today. How can our family reduce our household emissions?',
        textVi: 'Bố ơi, hôm nay cô giáo dạy chúng con về dấu chân carbon. Gia đình mình có thể làm gì để giảm phát thải khí nhà kính ạ?'
      },
      {
        speaker: 'Dad',
        avatarEmoji: '👨',
        text: 'First, we can replace our old incandescent light bulbs with energy-efficient LED lights. They consume up to 80% less power.',
        textVi: 'Trước hết, chúng ta có thể thay bóng đèn sợi đốt cũ bằng đèn LED tiết kiệm năng lượng. Chúng tiêu thụ ít hơn tới 80% điện năng.'
      },
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'That is easy to do! What about electricity generation? Could we install solar panels on our roof?',
        textVi: 'Việc đó dễ làm quá! Còn việc phát điện thì sao ạ? Nhà mình có thể lắp pin mặt trời trên mái không bố?'
      },
      {
        speaker: 'Dad',
        avatarEmoji: '👨',
        text: 'Yes! I have contacted an eco-energy technician. Solar panels will supply enough clean energy for our air conditioning and water heater.',
        textVi: 'Có chứ! Bố đã liên hệ với kỹ thuật viên năng lượng xanh. Pin mặt trời sẽ cung cấp đủ điện sạch cho điều hòa và bình nóng lạnh nhà mình.'
      },
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'Wonderful! And I will also ride my bicycle to school every morning instead of asking you to drive me by motorbike.',
        textVi: 'Tuyệt vời ạ! Và con cũng sẽ đạp xe đi học mỗi sáng thay vì nhờ bố chở bằng xe máy.'
      },
      {
        speaker: 'Dad',
        avatarEmoji: '👨',
        text: 'I am proud of you, Mai. Small daily changes make a tremendous difference for our environment!',
        textVi: 'Bố rất tự hào về con, Mai. Những thay đổi nhỏ mỗi ngày tạo nên sự khác biệt to lớn cho môi trường đấy!'
      }
    ],
    questions: [
      {
        id: 'u7_l4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Mai learn about at school today?',
        options: ['Carbon footprints and emissions', 'How to fly airplanes', 'Deep-sea oil drilling', 'Cooking foreign dishes'],
        correctAnswer: 'Carbon footprints and emissions',
        explanation: 'Mai nói: "...our science teacher taught us about carbon footprints today."'
      },
      {
        id: 'u7_l4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the first step suggested by Mai\'s father?',
        options: [
          'Replacing old light bulbs with energy-efficient LED lights',
          'Buying three new motorcycles',
          'Leaving all lights on 24 hours a day',
          'Selling the family home'
        ],
        correctAnswer: 'Replacing old light bulbs with energy-efficient LED lights',
        explanation: 'Bố Mai đề xuất: "First, we can replace our old incandescent light bulbs with energy-efficient LED lights."'
      },
      {
        id: 'u7_l4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How much less power do LED light bulbs consume compared to incandescent lamps?',
        options: ['Up to 80% less power', 'Only 5% less power', '50% more power', 'Zero reduction'],
        correctAnswer: 'Up to 80% less power',
        explanation: 'Bố Mai cho biết: "They consume up to 80% less power."'
      },
      {
        id: 'u7_l4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What clean technology does Mai propose installing on their roof?',
        options: ['Solar panels', 'A satellite dish', 'A swimming pool', 'A giant billboard'],
        correctAnswer: 'Solar panels',
        explanation: 'Mai hỏi: "Could we install solar panels on our roof?"'
      },
      {
        id: 'u7_l4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which household appliances will be powered by the rooftop solar panels?',
        options: ['Air conditioning and water heater', 'Only the TV remote', 'A commercial bakery oven', 'A factory assembly line'],
        correctAnswer: 'Air conditioning and water heater',
        explanation: 'Dẫn chứng: "Solar panels will supply enough clean energy for our air conditioning and water heater."'
      },
      {
        id: 'u7_l4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How will Mai travel to school to reduce emissions?',
        options: ['Riding her bicycle', 'Taking a private helicopter', 'Driving a sports car', 'Riding a horse'],
        correctAnswer: 'Riding her bicycle',
        explanation: 'Mai nói: "And I will also ride my bicycle to school every morning..."'
      },
      {
        id: 'u7_l4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why does riding a bicycle help the environment?',
        options: [
          'It produces zero exhaust fumes and consumes no fossil fuel',
          'It creates heavy noise pollution',
          'It burns gasoline faster',
          'It clears mountain forests'
        ],
        correctAnswer: 'It produces zero exhaust fumes and consumes no fossil fuel',
        explanation: 'Đi xe đạp không thải khí nhà kính và không dùng xăng dầu.'
      },
      {
        id: 'u7_l4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What message does Mai\'s father conclude with?',
        options: [
          'Small daily actions make a tremendous difference for the planet',
          'Protecting the environment is completely impossible',
          'Only scientists need to care about nature',
          'Using more electricity is always good'
        ],
        correctAnswer: 'Small daily actions make a tremendous difference for the planet',
        explanation: 'Bố Mai nhấn mạnh: "Small daily changes make a tremendous difference for our environment!"'
      },
      {
        id: 'u7_l4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "tremendous" in the dialogue is closest in meaning to:',
        options: ['Huge and remarkable', 'Tiny and negligible', 'Boring', 'Dangerous'],
        correctAnswer: 'Huge and remarkable',
        explanation: 'Tremendous: to lớn, phi thường, đáng kể.'
      },
      {
        id: 'u7_l4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which source of energy is solar power categorized under?',
        options: ['Renewable energy', 'Fossil fuel', 'Nuclear chemical', 'Non-renewable'],
        correctAnswer: 'Renewable energy',
        explanation: 'Điện mặt trời là nguồn năng lượng tái tạo sạch.'
      },
      {
        id: 'u7_l4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of the conversation between Mai and her father?',
        options: [
          'Practical ways to adopt a green lifestyle at home',
          'Planning a shopping trip for new furniture',
          'Watching science fiction movies',
          'Repairing a broken motorbike engine'
        ],
        correctAnswer: 'Practical ways to adopt a green lifestyle at home',
        explanation: 'Chủ đề chính là các giải pháp thực tế để sống xanh và tiết kiệm năng lượng trong gia đình.'
      }
    ]
  }
];
