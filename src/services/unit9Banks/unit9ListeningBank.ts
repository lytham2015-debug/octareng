import { Question, ListeningDialogueLine } from '../../types';

export interface ListeningDialogueOption {
  id: string;
  title: string;
  description: string;
  dialogue: ListeningDialogueLine[];
  questions: Question[];
}

export const UNIT_9_LISTENING_DIALOGUES: ListeningDialogueOption[] = [
  {
    id: 'u9_list_d1',
    title: 'Dialogue 1: Surviving a Sudden Flash Flood and Calling for Rescue',
    description: 'Listen to a telephone conversation between Phong, a resident in a flooded village in Central Viet Nam, and an emergency relief operator.',
    dialogue: [
      {
        speaker: 'Operator',
        text: 'Emergency Disaster Relief Hotline, Operator 12 speaking. Please state your exact location and situation calmly.',
        translation: 'Đường dây nóng Cứu trợ thiên tai khẩn cấp, tổng đài viên số 12 xin nghe. Xin vui lòng báo rõ địa điểm chính xác và tình hình của bạn một cách bình tĩnh.'
      },
      {
        speaker: 'Phong',
        text: 'Hello! I am calling from Hamlet 3, Tan Hoa commune, Quang Binh province. While our family was having dinner last night, torrential rains caused rapid flash floods. The floodwater is currently two meters deep!',
        translation: 'A lô! Tôi gọi từ thôn 3, xã Tân Hóa, tỉnh Quảng Bình. Khi gia đình tôi đang ăn tối tối qua thì mưa như trút nước gây lũ quét dâng nhanh. Mực nước lũ hiện đã sâu 2 mét!'
      },
      {
        speaker: 'Operator',
        text: 'Are all family members in a safe position right now? How many people are with you?',
        translation: 'Mọi thành viên trong gia đình hiện đã ở vị trí an toàn chưa? Có bao nhiêu người đang ở cùng bạn?'
      },
      {
        speaker: 'Phong',
        text: 'There are five of us, including my elderly grandparents and my six-year-old sister. We managed to climb up to our floating attic with flashlights and bottled water, but our food supply is running very low.',
        translation: 'Có 5 người chúng tôi, gồm ông bà đã lớn tuổi và em gái 6 tuổi của tôi. Chúng tôi đã kịp trèo lên nhà bè gác lửng tránh lũ cùng đèn pin và nước đóng chai, nhưng lương thực đang cạn dần.'
      },
      {
        speaker: 'Operator',
        text: 'Stay where you are and keep your emergency flashlights on to signal rescue boats. A motorized motorboat rescue unit is navigating towards Hamlet 3 with food rations, warm dry clothes, and life jackets right now.',
        translation: 'Hãy ở yên vị trí và bật đèn pin khẩn cấp để phát tín hiệu cho thuyền cứu hộ. Một đội ca nô cứu hộ đang tiến về thôn 3 với lương thực cứu trợ, quần áo ấm khô ráo và áo phao ngay lúc này.'
      },
      {
        speaker: 'Phong',
        text: 'Thank goodness! We will turn on the red signal light on our rooftop. Thank you so much!',
        translation: 'Ơn trời! Chúng tôi sẽ bật đèn tín hiệu màu đỏ trên mái nhà. Cảm ơn các bạn rất nhiều!'
      }
    ],
    questions: [
      {
        id: 'u9_l1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where is Phong calling from?',
        options: [
          'Hamlet 3, Tan Hoa commune, Quang Binh province',
          'A luxury ski resort in Switzerland',
          'A desert oasis in North Africa',
          'A skyscraper office in Tokyo'
        ],
        correctAnswer: 'Hamlet 3, Tan Hoa commune, Quang Binh province',
        explanation: 'Dẫn chứng: "I am calling from Hamlet 3, Tan Hoa commune, Quang Binh province."'
      },
      {
        id: 'u9_l1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What was Phong\'s family doing when torrential rains caused the flash flood?',
        options: ['Having dinner last night', 'Sleeping in a tent on the beach', 'Watching movies at the cinema', 'Playing soccer at school'],
        correctAnswer: 'Having dinner last night',
        explanation: 'Dẫn chứng: "While our family was having dinner last night, torrential rains caused rapid flash floods."'
      },
      {
        id: 'u9_l1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How deep is the floodwater around Phong\'s house?',
        options: ['Two meters deep', 'Ten centimeters deep', 'Fifty meters deep', 'Zero meters'],
        correctAnswer: 'Two meters deep',
        explanation: 'Dẫn chứng: "The floodwater is currently two meters deep!"'
      },
      {
        id: 'u9_l1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How many family members are staying together in the shelter?',
        options: ['Five people (including grandparents and a sister)', 'Only one person', 'Twenty people', 'Fifty people'],
        correctAnswer: 'Five people (including grandparents and a sister)',
        explanation: 'Dẫn chứng: "There are five of us, including my elderly grandparents and my six-year-old sister."'
      },
      {
        id: 'u9_l1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where did Phong\'s family take shelter from the rising water?',
        options: ['In their floating attic (nhà bè gác lửng)', 'In the underground basement', 'In a small wooden boat on the river', 'In the garden'],
        correctAnswer: 'In their floating attic (nhà bè gác lửng)',
        explanation: 'Dẫn chứng: "We managed to climb up to our floating attic..."'
      },
      {
        id: 'u9_l1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What supplies did the family bring with them to the attic?',
        options: ['Flashlights and bottled water', 'Heavy televisions and computers', 'Musical instruments', 'Garden shovels'],
        correctAnswer: 'Flashlights and bottled water',
        explanation: 'Dẫn chứng: "...climbed up to our floating attic with flashlights and bottled water..."'
      },
      {
        id: 'u9_l1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What advice does the operator give Phong to help rescue boats spot them?',
        options: [
          'Keep emergency flashlights on and stay in place',
          'Jump into the floodwater and swim across the river',
          'Scream loudly in the dark',
          'Turn off all lights and hide'
        ],
        correctAnswer: 'Keep emergency flashlights on and stay in place',
        explanation: 'Dẫn chứng: "Stay where you are and keep your emergency flashlights on to signal rescue boats."'
      },
      {
        id: 'u9_l1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What relief supplies are being transported by the rescue motorboat?',
        options: [
          'Food rations, warm dry clothes, and life jackets',
          'Gold coins and diamond rings',
          'Video games and toy cars',
          'Textbooks and homework sheets'
        ],
        correctAnswer: 'Food rations, warm dry clothes, and life jackets',
        explanation: 'Dẫn chứng: "...with food rations, warm dry clothes, and life jackets right now."'
      },
      {
        id: 'u9_l1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "torrential" describes rain that is:',
        options: ['Extremely heavy and non-stop', 'Very light and gentle', 'Occurring as light snow', 'Warm and pleasant'],
        correctAnswer: 'Extremely heavy and non-stop',
        explanation: 'Torrential rain: mưa như trút nước, mưa xối xả liên tục.'
      },
      {
        id: 'u9_l1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What grammar structure is used in: "While our family was having dinner, torrential rains caused flash floods"?',
        options: [
          'Past continuous (was having) interrupted by Past simple (caused)',
          'Present simple with future meaning',
          'Past perfect continuous',
          'Conditional sentence type 3'
        ],
        correctAnswer: 'Past continuous (was having) interrupted by Past simple (caused)',
        explanation: 'Cấu trúc While + QKTD (hành động đang diễn ra), QKĐ (hành động xen vào).'
      }
    ]
  },
  {
    id: 'u9_list_d2',
    title: 'Dialogue 2: School Drill and Building an Emergency Survival Kit',
    description: 'Listen to a conversation between an emergency management instructor, Mr. Armstrong, and eighth-grade students during a disaster preparedness workshop.',
    dialogue: [
      {
        speaker: 'Mr. Armstrong',
        text: 'Good morning, class! Today we are practicing how to assemble a comprehensive 72-hour family emergency survival kit.',
        translation: 'Chào buổi sáng cả lớp! Hôm nay chúng ta sẽ thực hành cách chuẩn bị một bộ dụng cụ sinh tồn khẩn cấp 72 giờ cho gia đình.'
      },
      {
        speaker: 'An',
        text: 'Mr. Armstrong, how much drinking water should each person store in the emergency backpack?',
        translation: 'Thưa thầy Armstrong, mỗi người nên dự trữ bao nhiêu nước uống trong ba lô khẩn cấp ạ?'
      },
      {
        speaker: 'Mr. Armstrong',
        text: 'A minimum of three liters per person per day. So for 72 hours, each person needs at least nine liters of clean drinking water.',
        translation: 'Tối thiểu 3 lít cho mỗi người một ngày. Vậy trong 72 giờ, mỗi người cần ít nhất 9 lít nước uống sạch.'
      },
      {
        speaker: 'Liam',
        text: 'What types of food are recommended for long-term disaster storage?',
        translation: 'Những loại thực phẩm nào được khuyên dùng để dự trữ thiên tai lâu dài ạ?'
      },
      {
        speaker: 'Mr. Armstrong',
        text: 'Always choose non-perishable foods that require no cooking or refrigeration—such as canned tuna, dry biscuits, protein energy bars, and dried fruit.',
        translation: 'Hãy luôn chọn thực phẩm không dễ hỏng mà không cần nấu nướng hay giữ lạnh—như cá ngừ đóng hộp, bánh quy khô, thanh năng lượng protein và trái cây sấy.'
      },
      {
        speaker: 'An',
        text: 'What about medical supplies and electronic equipment?',
        translation: 'Thế còn dụng cụ y tế và thiết bị điện tử thì sao ạ?'
      },
      {
        speaker: 'Mr. Armstrong',
        text: 'A standard first-aid kit with antiseptic wipes and sterile bandages is essential, along with a hand-crank emergency radio, a waterproof LED flashlight, a loud whistle, and a power bank.',
        translation: 'Bộ sơ cứu chuẩn với khăn lau sát khuẩn và băng gạc vô trùng là tối cần thiết, cùng với đài radio quay tay khẩn cấp, đèn pin LED chống nước, còi thổi cứu hộ to và sạc dự phòng.'
      }
    ],
    questions: [
      {
        id: 'u9_l2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the workshop topic led by Mr. Armstrong?',
        options: [
          'Assembling a 72-hour family emergency survival kit',
          'Cooking Italian gourmet meals',
          'Painting watercolor landscape portraits',
          'Writing English detective poems'
        ],
        correctAnswer: 'Assembling a 72-hour family emergency survival kit',
        explanation: 'Dẫn chứng: "...how to assemble a comprehensive 72-hour family emergency survival kit."'
      },
      {
        id: 'u9_l2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How much water does one person need per day during emergencies?',
        options: ['A minimum of three liters', 'Ten milliliters', 'Fifty liters', 'Zero liters'],
        correctAnswer: 'A minimum of three liters',
        explanation: 'Dẫn chứng: "A minimum of three liters per person per day."'
      },
      {
        id: 'u9_l2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'For a 72-hour period, how much total water should be prepared for one person?',
        options: ['At least nine liters', 'Two liters', 'Twenty liters', 'Fifty liters'],
        correctAnswer: 'At least nine liters',
        explanation: 'Dẫn chứng: "...for 72 hours, each person needs at least nine liters of clean drinking water."'
      },
      {
        id: 'u9_l2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What characteristics should emergency survival food possess?',
        options: [
          'Non-perishable, requiring no cooking or refrigeration',
          'Fresh ice cream requiring sub-zero freezers',
          'Hot fresh soups cooked on stove',
          'Fresh raw meat and seafood'
        ],
        correctAnswer: 'Non-perishable, requiring no cooking or refrigeration',
        explanation: 'Dẫn chứng: "Always choose non-perishable foods that require no cooking or refrigeration..."'
      },
      {
        id: 'u9_l2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which foods are examples of ideal emergency survival rations?',
        options: [
          'Canned tuna, dry biscuits, protein bars, and dried fruit',
          'Fresh milkshakes and soft cakes',
          'Raw frozen steaks',
          'Hot pizzas'
        ],
        correctAnswer: 'Canned tuna, dry biscuits, protein bars, and dried fruit',
        explanation: 'Dẫn chứng: "...canned tuna, dry biscuits, protein energy bars, and dried fruit."'
      },
      {
        id: 'u9_l2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What items should be in the emergency first-aid kit?',
        options: [
          'Antiseptic wipes and sterile bandages',
          'Expensive perfumes and cosmetics',
          'Gold watches',
          'Heavy metal scissors'
        ],
        correctAnswer: 'Antiseptic wipes and sterile bandages',
        explanation: 'Dẫn chứng: "A standard first-aid kit with antiseptic wipes and sterile bandages..."'
      },
      {
        id: 'u9_l2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why is a hand-crank radio useful when power grids collapse during disasters?',
        options: [
          'It can be powered manually by hand without relying on electricity grid',
          'It can play high-definition video games',
          'It serves as a cooking stove',
          'It turns into a life raft'
        ],
        correctAnswer: 'It can be powered manually by hand without relying on electricity grid',
        explanation: 'Đài quay tay (hand-crank radio) có thể phát thanh tin tức khẩn cấp bằng cơ năng quay tay khi mất điện.'
      },
      {
        id: 'u9_l2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why is a loud whistle included in emergency kits?',
        options: [
          'To signal search and rescue teams without straining vocal cords',
          'To play musical songs for entertainment',
          'To scare away harmless small birds',
          'To call taxi drivers'
        ],
        correctAnswer: 'To signal search and rescue teams without straining vocal cords',
        explanation: 'Còi cứu hộ giúp phát tín hiệu âm thanh vang xa cho đội cứu nạn mà không làm kiệt sức cổ họng.'
      },
      {
        id: 'u9_l2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "non-perishable" means foods that:',
        options: ['Do not decay or spoil easily over a long time', 'Must be eaten within one hour', 'Are completely liquid', 'Are poisonous to animals'],
        correctAnswer: 'Do not decay or spoil easily over a long time',
        explanation: 'Non-perishable: để được lâu, không bị ôi thiu hỏng mốc nhanh.'
      },
      {
        id: 'u9_l2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the key takeaway from this dialogue?',
        options: [
          'Being prepared with water, rations, and first-aid tools is vital for disaster survival',
          'Natural disasters never happen in Asia',
          'People should rely entirely on others during crises',
          'Only firefighters need emergency survival kits'
        ],
        correctAnswer: 'Being prepared with water, rations, and first-aid tools is vital for disaster survival',
        explanation: 'Thông điệp chính là sự chủ động chuẩn bị kỹ lưỡng bộ sinh tồn giúp bảo vệ tính mạng khi thiên tai xảy ra.'
      }
    ]
  },
  {
    id: 'u9_list_d3',
    title: 'Dialogue 3: Earthquake Evacuation Drill at Quang Trung Secondary School',
    description: 'Listen to a conversation between Teacher Ha and her Grade 8 students during a school-wide earthquake emergency drill.',
    dialogue: [
      {
        speaker: 'Teacher Ha',
        text: 'Attention everyone! The earthquake emergency alarm is ringing right now. Do not panic! Remember our safety protocol immediately.',
        translation: 'Các em chú ý! Chuông báo động động đất khẩn cấp đang reo ngay lúc này. Không được hoảng loạn! Hãy nhớ ngay quy tắc an toàn của chúng ta.'
      },
      {
        speaker: 'Minh',
        text: 'Teacher, should we run toward the staircase right away?',
        translation: 'Thưa cô, chúng em có nên chạy ngay ra cầu thang không ạ?'
      },
      {
        speaker: 'Teacher Ha',
        text: 'No, absolutely not! Stay inside the classroom during the shaking. Perform the "Drop, Cover, and Hold On" drill under your heavy wooden desks. Protect your head and neck with your school bags.',
        translation: 'Không, tuyệt đối không! Hãy ở trong lớp khi đang rung lắc. Thực hiện động tác "Quỳ xuống, Che chắn và Giữ chặt" dưới gầm bàn gỗ chắc chắn. Dùng cặp sách bảo vệ đầu và cổ.'
      },
      {
        speaker: 'Lan',
        text: 'The shaking simulation has stopped, teacher. What is our next step?',
        translation: 'Mô phỏng rung chấn đã kết thúc rồi thưa cô. Bước tiếp theo của chúng ta là gì ạ?'
      },
      {
        speaker: 'Teacher Ha',
        text: 'Now line up in single file quietly. Walk swiftly down the stairs without pushing. Head straight to the open school playground away from glass windows, tall trees, and light poles.',
        translation: 'Bây giờ các em hãy xếp hàng một cách trật tự. Đi bộ nhanh xuống cầu thang và không xô đẩy. Tiến thẳng ra sân trường rộng thoáng cách xa cửa sổ kính, cây cao và cột đèn.'
      },
      {
        speaker: 'Minh',
        text: 'Everyone in our class has reached the soccer field safely, teacher!',
        translation: 'Tất cả các bạn lớp mình đã ra sân bóng an toàn rồi thưa cô!'
      },
      {
        speaker: 'Teacher Ha',
        text: 'Excellent job, Grade 8A. Practicing these drills regularly helps us react instinctively and stay safe if a real earthquake ever strikes.',
        translation: 'Lớp 8A làm rất xuất sắc. Luyện tập diễn tập thường xuyên giúp chúng ta phản xạ theo bản năng và giữ an toàn nếu động đất thực sự xảy ra.'
      }
    ],
    questions: [
      {
        id: 'u9_l3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What event is taking place at Quang Trung Secondary School?',
        options: [
          'An earthquake emergency evacuation drill',
          'A graduation party',
          'A basketball championship match',
          'A school music concert'
        ],
        correctAnswer: 'An earthquake emergency evacuation drill',
        explanation: 'Dẫn chứng: "...earthquake emergency alarm is ringing right now... during a school-wide earthquake emergency drill."'
      },
      {
        id: 'u9_l3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Minh ask Teacher Ha when the alarm rang?',
        options: [
          'Whether they should run to the staircase immediately',
          'Whether they could eat lunch early',
          'If they could play computer games',
          'Whether the exam was canceled'
        ],
        correctAnswer: 'Whether they should run to the staircase immediately',
        explanation: 'Dẫn chứng: Minh asked: "Teacher, should we run toward the staircase right away?"'
      },
      {
        id: 'u9_l3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is Teacher Ha\'s instruction during the shaking?',
        options: [
          'Drop, Cover, and Hold On under heavy wooden desks',
          'Jump through the window to the garden',
          'Stand on top of the teacher\'s podium',
          'Turn on music and dance'
        ],
        correctAnswer: 'Drop, Cover, and Hold On under heavy wooden desks',
        explanation: 'Dẫn chứng: "Perform the \'Drop, Cover, and Hold On\' drill under your heavy wooden desks."'
      },
      {
        id: 'u9_l3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did students use to shield their head and neck?',
        options: ['Their school backpacks', 'Plastic rulers', 'Notebooks only', 'Jackets tied to chairs'],
        correctAnswer: 'Their school backpacks',
        explanation: 'Dẫn chứng: "Protect your head and neck with your school bags."'
      },
      {
        id: 'u9_l3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How should students move down the stairs after the shaking stops?',
        options: [
          'In a quiet single line swiftly without pushing',
          'Running and shoving each other down',
          'Sliding down the handrails',
          'Using the electric elevator'
        ],
        correctAnswer: 'In a quiet single line swiftly without pushing',
        explanation: 'Dẫn chứng: "Now line up in single file quietly. Walk swiftly down the stairs without pushing."'
      },
      {
        id: 'u9_l3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where is the designated safe assembly area for the school?',
        options: [
          'The open school playground / soccer field away from glass and poles',
          'Inside the chemical laboratory',
          'Under tall concrete water towers',
          'Inside the basement garage'
        ],
        correctAnswer: 'The open school playground / soccer field away from glass and poles',
        explanation: 'Dẫn chứng: "Head straight to the open school playground away from glass windows, tall trees, and light poles."'
      },
      {
        id: 'u9_l3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why should elevators NOT be used during earthquake emergencies?',
        options: [
          'Power failures can cause elevators to stall and trap occupants inside',
          'Elevators are reserved for teachers only',
          'Elevators are too slow for normal days',
          'Elevator buttons are hard to press'
        ],
        correctAnswer: 'Power failures can cause elevators to stall and trap occupants inside',
        explanation: 'Khi động đất, thang máy có thể bị đứt điện hoặc kẹt cáp gây mắc kẹt nguy hiểm.'
      },
      {
        id: 'u9_l3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The phrase "single file" means:',
        options: [
          'A line of people moving one behind another',
          'A computer document with text',
          'A stack of examination papers',
          'A pair of scissors'
        ],
        correctAnswer: 'A line of people moving one behind another',
        explanation: 'Single file = hàng một (xếp hàng nối đuôi nhau trật tự).'
      },
      {
        id: 'u9_l3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which class was praised for completing the drill smoothly?',
        options: ['Grade 8A', 'Grade 6B', 'Grade 9C', 'Grade 12D'],
        correctAnswer: 'Grade 8A',
        explanation: 'Dẫn chứng: "Excellent job, Grade 8A."'
      },
      {
        id: 'u9_l3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the primary objective of regular emergency drills in schools?',
        options: [
          'Building instinctive, calm survival habits for real emergencies',
          'Giving students free play time',
          'Testing school fire alarms once a day',
          'Taking photos for school yearbooks'
        ],
        correctAnswer: 'Building instinctive, calm survival habits for real emergencies',
        explanation: 'Dẫn chứng: "Practicing these drills regularly helps us react instinctively and stay safe if a real earthquake ever strikes."'
      }
    ]
  },
  {
    id: 'u9_list_d4',
    title: 'Dialogue 4: Volunteer Coordination and Post-Typhoon Relief Distribution',
    description: 'Listen to a discussion between Mr. Tuan, a youth union volunteer leader, and Mai, a volunteer coordinator, in the aftermath of a tropical typhoon.',
    dialogue: [
      {
        speaker: 'Mr. Tuan',
        text: 'Good morning, volunteer team! Super Typhoon Yagi passed through our district last night, leaving many fallen trees, damaged rooftops, and localized flooding in coastal hamlets.',
        translation: 'Chào buổi sáng các bạn tình nguyện viên! Siêu bão Yagi đã quét qua huyện chúng ta tối qua, để lại nhiều cây đổ, tốc mái và ngập úng cục bộ ở các thôn ven biển.'
      },
      {
        speaker: 'Mai',
        text: 'Good morning, Mr. Tuan. We have twenty high school volunteers ready. What are our highest priority tasks today?',
        translation: 'Chào chú Tuấn. Chúng cháu có 20 bạn tình nguyện viên học sinh sẵn sàng. Nhiệm vụ ưu tiên hàng đầu hôm nay của chúng cháu là gì ạ?'
      },
      {
        speaker: 'Mr. Tuan',
        text: 'First, Team A will assist the municipal workers in clearing debris and tree branches off the main access roads to let emergency ambulances pass through.',
        translation: 'Thứ nhất, Đội A sẽ hỗ trợ công nhân môi trường dọn dẹp mảnh vỡ và cành cây trên các tuyến đường huyết mạch để xe cứu thương đi qua.'
      },
      {
        speaker: 'Mai',
        text: 'Understood. And what about the relief supplies arriving at the community center warehouse?',
        translation: 'Cháu hiểu rồi ạ. Còn hàng cứu trợ đang chuyển về kho nhà văn hóa thì sao ạ?'
      },
      {
        speaker: 'Mr. Tuan',
        text: 'Team B will unload cartons of clean water, instant porridge, milk, and blankets from relief trucks, and package them into individual family disaster kits for two hundred affected households.',
        translation: 'Đội B sẽ bốc dỡ các thùng nước sạch, cháo ăn liền, sữa và chăn từ xe tải cứu trợ, rồi đóng gói thành các suất sinh tồn cho 200 hộ gia đình bị ảnh hưởng.'
      },
      {
        speaker: 'Mai',
        text: 'Should volunteers bring protective rubber boots and thick work gloves?',
        translation: 'Tình nguyện viên có cần mang ủng cao su và găng tay bảo hộ dày không chú?'
      },
      {
        speaker: 'Mr. Tuan',
        text: 'Yes, safety comes first! Everyone must wear protective gloves, boots, and face masks to prevent scratches and infections from dirty flood debris.',
        translation: 'Có chứ, an toàn là trên hết! Mọi người phải mang găng tay bảo hộ, ủng và khẩu trang để tránh trầy xước và nhiễm khuẩn từ rác bẩn sau lũ.'
      }
    ],
    questions: [
      {
        id: 'u9_l4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What natural disaster had just struck the district last night?',
        options: ['Super Typhoon Yagi', 'A desert sandstorm', 'A heavy blizzard', 'A volcanic eruption'],
        correctAnswer: 'Super Typhoon Yagi',
        explanation: 'Dẫn chứng: "Super Typhoon Yagi passed through our district last night..."'
      },
      {
        id: 'u9_l4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How many student volunteers were ready to assist in the relief effort?',
        options: ['Twenty volunteers', 'Fifty volunteers', 'Five volunteers', 'One hundred volunteers'],
        correctAnswer: 'Twenty volunteers',
        explanation: 'Dẫn chứng: "We have twenty high school volunteers ready."'
      },
      {
        id: 'u9_l4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What was the primary task assigned to Team A?',
        options: [
          'Clearing debris and fallen branches off roads for emergency ambulances',
          'Painting the local post office',
          'Cooking seafood banquets for tourists',
          'Planting new flower pots in the park'
        ],
        correctAnswer: 'Clearing debris and fallen branches off roads for emergency ambulances',
        explanation: 'Dẫn chứng: "Team A will assist the municipal workers in clearing debris and tree branches off the main access roads..."'
      },
      {
        id: 'u9_l4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where was the disaster relief distribution center located?',
        options: ['At the community center warehouse', 'Inside an airport hangar', 'On a cruise ship', 'In a cinema complex'],
        correctAnswer: 'At the community center warehouse',
        explanation: 'Dẫn chứng: "...relief supplies arriving at the community center warehouse."'
      },
      {
        id: 'u9_l4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which relief items were included in the emergency packages?',
        options: [
          'Clean water, instant porridge, milk, and warm blankets',
          'Expensive diamond rings and smartphones',
          'Video games and fashion magazines',
          'Heavy metal furniture'
        ],
        correctAnswer: 'Clean water, instant porridge, milk, and warm blankets',
        explanation: 'Dẫn chứng: "...clean water, instant porridge, milk, and blankets from relief trucks..."'
      },
      {
        id: 'u9_l4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How many affected households were slated to receive family relief kits?',
        options: ['Two hundred households', 'Five households', 'Ten thousand households', 'One household only'],
        correctAnswer: 'Two hundred households',
        explanation: 'Dẫn chứng: "...for two hundred affected households."'
      },
      {
        id: 'u9_l4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What protective gear were all volunteers instructed to wear?',
        options: [
          'Rubber boots, thick work gloves, and face masks',
          'Sunglasses and swimming flippers',
          'Formal suits and leather shoes',
          'No protective gear at all'
        ],
        correctAnswer: 'Rubber boots, thick work gloves, and face masks',
        explanation: 'Dẫn chứng: "...wear protective gloves, boots, and face masks to prevent scratches and infections..."'
      },
      {
        id: 'u9_l4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why is it dangerous to clear storm debris without gloves and boots?',
        options: [
          'Sharp nails, broken glass, and dirty floodwater can cause dangerous infections',
          'It makes hands smell like flowers',
          'It causes clothes to become too clean',
          'It makes walking too easy'
        ],
        correctAnswer: 'Sharp nails, broken glass, and dirty floodwater can cause dangerous infections',
        explanation: 'Mảnh kính vỡ, đinh gỉ và nước bẩn sau lũ có thể gây uốn ván và nhiễm trùng nặng.'
      },
      {
        id: 'u9_l4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "unloading" in the dialogue means:',
        options: [
          'Removing cargo or goods from a truck or vehicle',
          'Putting more heavy boxes onto a truck',
          'Driving a vehicle at high speed',
          'Selling goods at high prices'
        ],
        correctAnswer: 'Removing cargo or goods from a truck or vehicle',
        explanation: 'Unload có nghĩa là bốc dỡ hàng hóa ra khỏi phương tiện vận chuyển.'
      },
      {
        id: 'u9_l4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What core value does this dialogue illustrate?',
        options: [
          'Community solidarity and mutual assistance during disaster recovery',
          'The benefits of individual isolation',
          'Why people should avoid doing charity work',
          'How to sell second-hand clothes'
        ],
        correctAnswer: 'Community solidarity and mutual assistance during disaster recovery',
        explanation: 'Đoạn hội thoại làm nổi bật tinh thần tình nguyện, sẻ chia và tương thân tương ái của cộng đồng khắc phục hậu quả thiên tai.'
      }
    ]
  }
];
