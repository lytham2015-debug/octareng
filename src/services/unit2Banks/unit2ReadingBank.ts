import { Question } from '../../types';

export interface ReadingPassageOption {
  id: string;
  title: string;
  passageEn: string;
  passageVi: string;
  wordCount: number;
  questions: Question[];
}

export const UNIT_2_READING_PASSAGES: ReadingPassageOption[] = [
  {
    id: 'u2_read_p1',
    title: 'Passage 1: Peaceful Life in My Grandparents\' Village',
    passageEn: `Every summer, I visit my grandparents in a small village in the Red River Delta. The countryside is famous for its vast golden paddy fields and fresh, unpolluted air. Life here moves much more slowly and peacefully than in the crowded city. In the early morning, villagers wake up earlier than city dwellers to tend to their vegetable gardens and feed the poultry. During harvest time, modern combine harvesters help farmers collect ripe rice much faster and more efficiently than in the past. Village children enjoy flying colorful kites on the river dike and herding cattle on vast green pastures. Local people are extremely hospitable and always welcome visitors with sweet green tea and fresh fruits from their orchards.`,
    passageVi: `Mỗi mùa hè, tôi đều về thăm ông bà tại một ngôi làng nhỏ ở đồng bằng sông Hồng. Miền quê này nổi tiếng với những cánh đồng lúa vàng bao la và bầu không khí trong lành, không ô nhiễm. Cuộc sống ở đây trôi qua chậm rãi và thanh bình hơn nhiều so với thành phố đông đúc. Vào sáng sớm, dân làng thức dậy sớm hơn người thành phố để chăm sóc vườn rau và cho gia cầm ăn. Vào mùa thu hoạch, máy gặt đập liên hợp hiện đại giúp nông dân thu hoạch lúa chín nhanh hơn và hiệu quả hơn nhiều so với trước đây. Trẻ em trong làng thích thả những cánh diều rực rỡ sắc màu trên bờ đê và chăn gia súc trên những đồng cỏ xanh bao la. Người dân địa phương vô cùng hiếu khách và luôn đón tiếp du khách bằng trà xanh ngọt mát cùng hoa quả tươi hái từ vườn cây ăn trái.`,
    wordCount: 138,
    questions: [
      {
        id: 'u2_r1_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where does the writer visit grandparents every summer?',
        options: [
          'In a small village in the Red River Delta',
          'In a busy urban downtown center',
          'In an industrial chemical factory',
          'In a crowded tourist resort abroad'
        ],
        correctAnswer: 'In a small village in the Red River Delta',
        explanation: 'Dẫn chứng trong bài đọc: "...visit my grandparents in a small village in the Red River Delta."'
      },
      {
        id: 'u2_r1_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does life in the village move compared to the city?',
        options: [
          'Much more slowly and peacefully',
          'Much more dangerously and noisily',
          'Faster and more stressful',
          'Extremely boring with nothing to do'
        ],
        correctAnswer: 'Much more slowly and peacefully',
        explanation: 'Dẫn chứng: "Life here moves much more slowly and peacefully than in the crowded city."'
      },
      {
        id: 'u2_r1_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do villagers do early in the morning?',
        options: [
          'Tend to vegetable gardens and feed the poultry',
          'Drive cars in heavy traffic jams',
          'Stay in bed until noon',
          'Shop in large supermarkets'
        ],
        correctAnswer: 'Tend to vegetable gardens and feed the poultry',
        explanation: 'Dẫn chứng: "...villagers wake up earlier... to tend to their vegetable gardens and feed the poultry."'
      },
      {
        id: 'u2_r1_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do combine harvesters assist farmers during harvest time?',
        options: [
          'They collect ripe rice faster and more efficiently',
          'They make loud music for the village party',
          'They cook meals for all the farmers',
          'They transport children to school'
        ],
        correctAnswer: 'They collect ripe rice faster and more efficiently',
        explanation: 'Dẫn chứng: "...modern combine harvesters help farmers collect ripe rice much faster and more efficiently..."'
      },
      {
        id: 'u2_r1_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What activities do village children enjoy doing in their free time?',
        options: [
          'Flying kites on the dike and herding cattle',
          'Playing online multiplayer computer games',
          'Watching TV all day long indoors',
          'Working in office buildings'
        ],
        correctAnswer: 'Flying kites on the dike and herding cattle',
        explanation: 'Dẫn chứng: "Village children enjoy flying colorful kites on the river dike and herding cattle..."'
      },
      {
        id: 'u2_r1_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "hospitable" in the passage is closest in meaning to:',
        options: ['Friendly and welcoming', 'Unkind and cold', 'Strict and angry', 'Lazy and quiet'],
        correctAnswer: 'Friendly and welcoming',
        explanation: '"Hospitable" có nghĩa là hiếu khách, niềm nở và thân thiện với khách đến chơi.'
      },
      {
        id: 'u2_r1_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do villagers treat their visitors with?',
        options: [
          'Sweet green tea and fresh fruits from orchards',
          'Fast food and canned soda',
          'Expensive imported luxury wine',
          'Cold coffee and french fries'
        ],
        correctAnswer: 'Sweet green tea and fresh fruits from orchards',
        explanation: 'Dẫn chứng: "...always welcome visitors with sweet green tea and fresh fruits from their orchards."'
      },
      {
        id: 'u2_r1_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the comparative adverb form of "efficiently" used in the text?',
        options: ['more efficiently', 'efficientlier', 'most efficiently', 'efficiently'],
        correctAnswer: 'more efficiently',
        explanation: 'Efficiently là trạng từ dài, dạng so sánh hơn là "more efficiently".'
      },
      {
        id: 'u2_r1_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why is the countryside air described as unpolluted?',
        options: [
          'Because there are vast fields and fewer vehicles and factories',
          'Because it has too many tall skyscrapers',
          'Because farmers use chemical sprays daily',
          'Because no wind blows there'
        ],
        correctAnswer: 'Because there are vast fields and fewer vehicles and factories',
        explanation: 'Không khí trong lành vì làng quê có nhiều không gian xanh, ít khói bụi xe cộ và nhà máy công nghiệp.'
      },
      {
        id: 'u2_r1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which of the following is TRUE according to the passage?',
        options: [
          'Villagers wake up earlier than city dwellers',
          'Harvesting rice is done completely by hand today',
          'There are no paddy fields in the village',
          'The writer dislikes visiting grandparents'
        ],
        correctAnswer: 'Villagers wake up earlier than city dwellers',
        explanation: 'Dẫn chứng: "In the early morning, villagers wake up earlier than city dwellers..."'
      }
    ]
  },
  {
    id: 'u2_read_p2',
    title: 'Passage 2: The Busy Harvest Season in the Mekong Delta',
    passageEn: `The harvest season is the busiest yet most joyful time of the year in the Mekong Delta. From early morning until sunset, the golden paddy fields are filled with the energetic sounds of working farmers and modern machinery. Farmers drive combine harvesters across vast fields, cutting and threshing paddy rice in one smooth operation. Because the weather can change quickly, farmers work more urgently than usual to store the grain safely in dry warehouses. In the canals, wooden boats carry heavy loads of newly harvested rice to floating markets. Even after a long day of strenuous labor, the villagers gather happily in the evening to share home-cooked meals and talk about their bountiful crop yields.`,
    passageVi: `Mùa thu hoạch là khoảng thời gian bận rộn nhất nhưng cũng rộn rã niềm vui nhất trong năm ở đồng bằng sông Cửu Long. Từ sáng sớm tinh mơ đến lúc hoàng hôn buông xuống, những cánh đồng lúa chín vàng rộn ràng âm thanh sôi động của bà con nông dân và máy móc hiện đại. Nông dân điều khiển máy gặt đập liên hợp băng qua những cánh đồng bao la, vừa cắt vừa tuốt lúa chỉ trong một quy trình nhịp nhàng. Vì thời tiết có thể thay đổi nhanh chóng, người nông dân làm việc khẩn trương hơn bình thường để cất trữ lúa an toàn vào kho khô ráo. Trên các con kênh, những chiếc ghe gỗ chở đầy ắp lúa vừa gặt đến các chợ nổi. Dù sau một ngày lao động vất vả, dân làng vẫn quây quần vui vẻ vào buổi tối để cùng thưởng thức bữa cơm gia đình và trò chuyện về vụ mùa bội thu.`,
    wordCount: 136,
    questions: [
      {
        id: 'u2_r2_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which region of Viet Nam is described during the harvest season?',
        options: ['The Mekong Delta', 'The Central Highlands', 'The Northern Mountains', 'Da Nang City'],
        correctAnswer: 'The Mekong Delta',
        explanation: 'Dẫn chứng: "...time of the year in the Mekong Delta."'
      },
      {
        id: 'u2_r2_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What machines do farmers drive to cut and thresh rice simultaneously?',
        options: ['Combine harvesters', 'Electric trains', 'Helicopters', 'Submarines'],
        correctAnswer: 'Combine harvesters',
        explanation: 'Dẫn chứng: "Farmers drive combine harvesters across vast fields, cutting and threshing paddy rice..."'
      },
      {
        id: 'u2_r2_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do farmers work more urgently than usual during harvest?',
        options: [
          'Because weather can change quickly',
          'Because they want to watch sports on TV',
          'Because they are late for school',
          'Because machines are too expensive'
        ],
        correctAnswer: 'Because weather can change quickly',
        explanation: 'Dẫn chứng: "Because the weather can change quickly, farmers work more urgently than usual..."'
      },
      {
        id: 'u2_r2_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What means of transport carries newly harvested rice through the canals?',
        options: ['Wooden boats', 'Airplanes', 'Bicycles', 'High-speed trains'],
        correctAnswer: 'Wooden boats',
        explanation: 'Dẫn chứng: "In the canals, wooden boats carry heavy loads of newly harvested rice..."'
      },
      {
        id: 'u2_r2_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where do the wooden boats take the rice to be traded?',
        options: ['Floating markets', 'City airports', 'Mountain caves', 'Supermarket rooftops'],
        correctAnswer: 'Floating markets',
        explanation: 'Dẫn chứng: "...wooden boats carry heavy loads of newly harvested rice to floating markets."'
      },
      {
        id: 'u2_r2_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do villagers do in the evening after strenuous labor?',
        options: [
          'Gather happily to share meals and discuss crop yields',
          'Go to sleep immediately without eating',
          'Argue with their neighbors about money',
          'Travel to the city center for nightlife'
        ],
        correctAnswer: 'Gather happily to share meals and discuss crop yields',
        explanation: 'Dẫn chứng: "...villagers gather happily in the evening to share home-cooked meals and talk about their bountiful crop yields."'
      },
      {
        id: 'u2_r2_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the comparative adverb form of "urgently" in the text?',
        options: ['more urgently', 'urgentlier', 'most urgently', 'urgenter'],
        correctAnswer: 'more urgently',
        explanation: 'Urgently là trạng từ dài, dạng so sánh hơn là "more urgently".'
      },
      {
        id: 'u2_r2_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "strenuous" in the passage means:',
        options: ['Requiring great effort and energy', 'Very easy and effortless', 'Boring and dull', 'Pleasant and cool'],
        correctAnswer: 'Requiring great effort and energy',
        explanation: '"Strenuous" có nghĩa là vất vả, nặng nhọc, tốn nhiều sức lực.'
      },
      {
        id: 'u2_r2_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What phrase best describes the atmosphere of the harvest season?',
        options: ['Busy yet joyful', 'Quiet and depressing', 'Dangerous and scary', 'Silent and empty'],
        correctAnswer: 'Busy yet joyful',
        explanation: 'Dẫn chứng câu mở đầu: "The harvest season is the busiest yet most joyful time of the year..."'
      },
      {
        id: 'u2_r2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which statement is NOT true according to the passage?',
        options: [
          'Farmers work alone without any modern machinery',
          'The golden fields are full of energetic sounds',
          'Rice is stored safely in dry warehouses',
          'Mekong Delta farmers celebrate bountiful harvests'
        ],
        correctAnswer: 'Farmers work alone without any modern machinery',
        explanation: 'Bài viết khẳng định nông dân sử dụng máy gặt đập liên hợp (combine harvesters) hiện đại.'
      }
    ]
  },
  {
    id: 'u2_read_p3',
    title: 'Passage 3: Nomadic Life and Pastoral Traditions',
    passageEn: `In many vast grasslands across the world, nomadic people live in harmony with nature. Instead of residing in permanent concrete houses, they live in portable circular tents called yurts or gers. Nomadic families move from one pasture to another several times a year so their livestock can graze on fresh grass. Children learn to ride horses and herd sheep at an early age. They can control sturdy horses more skillfully than most professional riders in cities. Daily life requires strong resilience because the climate on the steppes is harsh. However, nomads are exceptionally generous and hospitable. Whenever a traveler passes by their camp, the family warmly offers hot milk tea, dried cheese, and a cozy resting spot by the stove.`,
    passageVi: `Trên nhiều thảo nguyên bao la khắp thế giới, những người du mục sống hòa hợp với thiên nhiên. Thay vì định cư trong những ngôi nhà bê tông kiên cố, họ sống trong những chiếc lều tròn di động gọi là yurt hoặc ger. Các gia đình du mục chuyển từ đồng cỏ này sang đồng cỏ khác vài lần mỗi năm để đàn gia súc có thể gặm cỏ tươi. Trẻ em học cưỡi ngựa và chăn cừu từ khi còn nhỏ. Các em có thể điều khiển những chú ngựa khỏe khoắn khéo léo hơn hầu hết các tay đua chuyên nghiệp ở thành phố. Cuộc sống hàng ngày đòi hỏi sự kiên cường bền bỉ vì khí hậu trên thảo nguyên rất khắc nghiệt. Tuy nhiên, người du mục đặc biệt hào sảng và mến khách. Bất cứ khi nào có lữ khách đi ngang qua lều, gia đình đều nồng hậu mời trà sữa nóng, phô mai khô và chỗ nghỉ ấm cúng bên bếp lò.`,
    wordCount: 137,
    questions: [
      {
        id: 'u2_r3_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What kind of shelter do nomadic families live in?',
        options: [
          'Portable circular tents called yurts or gers',
          'Skyscrapers made of glass and steel',
          'Underground brick tunnels',
          'Wooden houseboats on the ocean'
        ],
        correctAnswer: 'Portable circular tents called yurts or gers',
        explanation: 'Dẫn chứng: "...they live in portable circular tents called yurts or gers."'
      },
      {
        id: 'u2_r3_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do nomadic families move their camps several times a year?',
        options: [
          'So their livestock can graze on fresh grass',
          'To avoid going to school',
          'To find modern shopping malls',
          'Because they dislike their neighbors'
        ],
        correctAnswer: 'So their livestock can graze on fresh grass',
        explanation: 'Dẫn chứng: "...move from one pasture to another several times a year so their livestock can graze on fresh grass."'
      },
      {
        id: 'u2_r3_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What skills do nomadic children learn at an early age?',
        options: [
          'Riding horses and herding sheep',
          'Writing computer software code',
          'Driving modern sports cars',
          'Playing electric video games'
        ],
        correctAnswer: 'Riding horses and herding sheep',
        explanation: 'Dẫn chứng: "Children learn to ride horses and herd sheep at an early age."'
      },
      {
        id: 'u2_r3_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do nomadic children ride horses compared to city riders?',
        options: [
          'More skillfully than most professional city riders',
          'More slowly and fearfully',
          'Worse and with less confidence',
          'Exactly the same as beginners'
        ],
        correctAnswer: 'More skillfully than most professional city riders',
        explanation: 'Dẫn chứng: "They can control sturdy horses more skillfully than most professional riders in cities."'
      },
      {
        id: 'u2_r3_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why does daily life on the steppe require strong resilience?',
        options: [
          'Because the climate is harsh',
          'Because food is overly sweet',
          'Because there are too many traffic lights',
          'Because wild tigers live inside tents'
        ],
        correctAnswer: 'Because the climate is harsh',
        explanation: 'Dẫn chứng: "Daily life requires strong resilience because the climate on the steppes is harsh."'
      },
      {
        id: 'u2_r3_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do nomadic people treat passing travelers?',
        options: [
          'They warmly offer hot milk tea, cheese, and rest',
          'They ignore them and close the doors',
          'They ask travelers to pay heavy fees',
          'They chase travelers away with dogs'
        ],
        correctAnswer: 'They warmly offer hot milk tea, cheese, and rest',
        explanation: 'Dẫn chứng: "...warmly offers hot milk tea, dried cheese, and a cozy resting spot by the stove."'
      },
      {
        id: 'u2_r3_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "resilience" in the text is closest in meaning to:',
        options: ['Ability to endure difficult conditions and recover', 'Physical weakness', 'Laziness and doubt', 'Fear of nature'],
        correctAnswer: 'Ability to endure difficult conditions and recover',
        explanation: '"Resilience" nghĩa là sức bền bỉ, tính kiên cường vượt qua nghịch cảnh khó khăn.'
      },
      {
        id: 'u2_r3_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the comparative form of the adverb "skillfully"?',
        options: ['more skillfully', 'skillfullier', 'most skillfully', 'skillful'],
        correctAnswer: 'more skillfully',
        explanation: 'Skillfully là trạng từ dài, so sánh hơn dùng "more skillfully".'
      },
      {
        id: 'u2_r3_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "pasture" in line 4 refers to:',
        options: ['Land covered with grass suitable for grazing animals', 'A paved highway', 'A crowded city street', 'A deep swimming pool'],
        correctAnswer: 'Land covered with grass suitable for grazing animals',
        explanation: '"Pasture" là đồng cỏ chăn thả gia súc.'
      },
      {
        id: 'u2_r3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main idea of the entire passage?',
        options: [
          'The traditional and resilient lifestyle of nomadic people on grasslands',
          'The best way to buy modern furniture for yurts',
          'Why horseback riding is dangerous in big cities',
          'How to build concrete houses in cold weather'
        ],
        correctAnswer: 'The traditional and resilient lifestyle of nomadic people on grasslands',
        explanation: 'Toàn bộ bài đọc miêu tả cuộc sống du mục truyền thống, hòa hợp thiên nhiên và lòng hiếu khách của người dân thảo nguyên.'
      }
    ]
  },
  {
    id: 'u2_read_p4',
    title: 'Passage 4: Modern Changes and Technology in the Countryside',
    passageEn: `Over the past decade, Vietnamese countryside villages have undergone remarkable positive transformations. Today, paved concrete roads have replaced muddy dirt tracks, enabling villagers to travel more conveniently and safely. Electricity and broadband internet now reach remote hamlets, allowing rural students to study online just as effectively as urban peers. In agriculture, farmers utilize automated watering systems and combine harvesters, which help them cultivate crops more productively while reducing hard physical labor. Despite these modern conveniences, rural communities proudly preserve their cultural heritage, ancient banyan trees, and close-knit neighborly solidarity. Life in the modern countryside offers a perfect blend of high-tech efficiency and peaceful natural tranquility.`,
    passageVi: `Trong thập kỷ qua, các làng quê Việt Nam đã trải qua những chuyển biến tích cực đáng ghi nhận. Ngày nay, đường bê tông trải nhựa đã thay thế các con đường đất lầy lội, giúp người dân đi lại thuận tiện và an toàn hơn. Điện lưới và mạng internet băng thông rộng đã về đến các thôn xóm vùng sâu vùng xa, tạo điều kiện cho học sinh nông thôn học trực tuyến hiệu quả không kém học sinh thành phố. Trong nông nghiệp, bà con nông dân sử dụng hệ thống tưới tiêu tự động và máy gặt đập liên hợp, giúp canh tác năng suất hơn mà lại giảm bớt sức lao động chân tay nặng nhọc. Bất chấp những tiện nghi hiện đại này, các làng quê vẫn tự hào gìn giữ di sản văn hóa, cây đa cổ thụ và tình làng nghĩa xóm gắn bó bền chặt. Cuộc sống ở vùng nông thôn hiện đại đem lại sự kết hợp hoàn hảo giữa hiệu quả công nghệ cao và sự thanh bình yên ả của thiên nhiên.`,
    wordCount: 139,
    questions: [
      {
        id: 'u2_r4_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What has replaced muddy dirt tracks in modern Vietnamese villages?',
        options: ['Paved concrete roads', 'Deep water canals', 'Wooden bridges only', 'Railway tracks'],
        correctAnswer: 'Paved concrete roads',
        explanation: 'Dẫn chứng: "...paved concrete roads have replaced muddy dirt tracks..."'
      },
      {
        id: 'u2_r4_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do paved concrete roads help villagers?',
        options: [
          'Travel more conveniently and safely',
          'Stop people from driving bicycles',
          'Make farming impossible',
          'Increase travel costs five times'
        ],
        correctAnswer: 'Travel more conveniently and safely',
        explanation: 'Dẫn chứng: "...enabling villagers to travel more conveniently and safely."'
      },
      {
        id: 'u2_r4_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How has broadband internet helped rural students?',
        options: [
          'Study online effectively just like urban peers',
          'Play video games 24 hours a day',
          'Forget about school exams',
          'Stop reading textbooks'
        ],
        correctAnswer: 'Study online effectively just like urban peers',
        explanation: 'Dẫn chứng: "...allowing rural students to study online just as effectively as urban peers."'
      },
      {
        id: 'u2_r4_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which agricultural technologies are mentioned in the passage?',
        options: [
          'Automated watering systems and combine harvesters',
          'Nuclear generators and robotic tractors',
          'Space satellites and weather rockets',
          'Electric cooking pots and ovens'
        ],
        correctAnswer: 'Automated watering systems and combine harvesters',
        explanation: 'Dẫn chứng: "...farmers utilize automated watering systems and combine harvesters..."'
      },
      {
        id: 'u2_r4_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do modern machines help farmers in crop cultivation?',
        options: [
          'Cultivate crops more productively and reduce physical labor',
          'Make crops grow slower and cost more',
          'Destroy all paddy fields',
          'Force farmers to work all night long'
        ],
        correctAnswer: 'Cultivate crops more productively and reduce physical labor',
        explanation: 'Dẫn chứng: "...help them cultivate crops more productively while reducing hard physical labor."'
      },
      {
        id: 'u2_r4_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What cultural elements do rural communities continue to preserve proudly?',
        options: [
          'Cultural heritage, ancient banyan trees, and close-knit solidarity',
          'Polluted canals and old dirt roads',
          'Expensive imported luxury cars',
          'High concrete walls separating neighbors'
        ],
        correctAnswer: 'Cultural heritage, ancient banyan trees, and close-knit solidarity',
        explanation: 'Dẫn chứng: "...proudly preserve their cultural heritage, ancient banyan trees, and close-knit neighborly solidarity."'
      },
      {
        id: 'u2_r4_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the comparative form of the adverb "productively"?',
        options: ['more productively', 'productivelier', 'most productively', 'productive'],
        correctAnswer: 'more productively',
        explanation: 'Productively là trạng từ dài, so sánh hơn là "more productively".'
      },
      {
        id: 'u2_r4_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "hamlets" in line 3 means:',
        options: ['Small settlements or villages', 'Large industrial ports', 'Huge shopping complexes', 'High mountain peaks'],
        correctAnswer: 'Small settlements or villages',
        explanation: '"Hamlet" có nghĩa là xóm nhỏ, thôn ấp ở vùng quê.'
      },
      {
        id: 'u2_r4_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the comparative adverb form of "conveniently"?',
        options: ['more conveniently', 'convenientlier', 'convenienter', 'most conveniently'],
        correctAnswer: 'more conveniently',
        explanation: 'Trạng từ nhiều âm tiết: more conveniently.'
      },
      {
        id: 'u2_r4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does modern countryside life offer according to the concluding sentence?',
        options: [
          'A blend of high-tech efficiency and peaceful natural tranquility',
          'Complete isolation from modern science and medicine',
          'Excessive air pollution and loud city traffic',
          'High stress and lack of healthy food'
        ],
        correctAnswer: 'A blend of high-tech efficiency and peaceful natural tranquility',
        explanation: 'Dẫn chứng câu kết: "Life in the modern countryside offers a perfect blend of high-tech efficiency and peaceful natural tranquility."'
      }
    ]
  },
  {
    id: 'u2_read_p5',
    title: 'Passage 5: Eco-tourism and Pastoral Farm Experiences',
    passageEn: `In recent years, eco-tourism in the countryside has become a popular holiday choice for urban families. Tired of hectic work schedules and polluted city traffic, city dwellers travel to rural farmstays to recharge their energy. Visitors can participate directly in agricultural activities, such as catching fish in muddy ponds, harvesting organic vegetables, and feeding ducks. Many tourists find that doing farm chores helps them sleep more deeply and feel much more relaxed than staying in luxurious urban hotels. Furthermore, farmstays support local farmers by increasing their household income and motivating them to protect the surrounding natural environment. Through these meaningful experiences, young people learn to appreciate the hard work of farmers and value organic agriculture.`,
    passageVi: `Trong những năm gần đây, du lịch sinh thái ở nông thôn đã trở thành lựa chọn nghỉ dưỡng phổ biến của nhiều gia đình thành thị. Mệt mỏi với lịch trình làm việc bận rộn và giao thông ô nhiễm ở thành phố, người dân thành thị tìm về các khu nông trại nghỉ dưỡng (farmstay) để tái tạo năng lượng. Du khách có thể trực tiếp tham gia vào các hoạt động nông nghiệp như tát mương bắt cá, thu hoạch rau hữu cơ và cho vịt ăn. Nhiều du khách nhận thấy rằng làm việc nông trại giúp họ ngủ sâu hơn và cảm thấy thư thái hơn nhiều so với việc ở trong các khách sạn xa hoa tại đô thị. Hơn nữa, mô hình farmstay còn hỗ trợ bà con nông dân địa phương bằng cách nâng cao thu nhập hộ gia đình và khuyến khích họ bảo vệ môi trường tự nhiên xung quanh. Qua những trải nghiệm ý nghĩa này, thế hệ trẻ học được cách trân trọng sự lao động vất vả của người nông dân và quý trọng nền nông nghiệp hữu cơ.`,
    wordCount: 138,
    questions: [
      {
        id: 'u2_r5_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do urban families choose eco-tourism in the countryside?',
        options: [
          'To escape hectic city life and recharge energy',
          'To build factories in the forest',
          'To buy expensive designer clothes',
          'To attend loud rock music festivals'
        ],
        correctAnswer: 'To escape hectic city life and recharge energy',
        explanation: 'Dẫn chứng: "Tired of hectic work schedules and polluted city traffic, city dwellers travel to rural farmstays to recharge their energy."'
      },
      {
        id: 'u2_r5_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which hands-on farm activities can visitors take part in?',
        options: [
          'Catching fish in ponds, harvesting vegetables, and feeding ducks',
          'Operating airplanes and helicopters',
          'Building high-rise buildings and bridges',
          'Mining coal in underground caves'
        ],
        correctAnswer: 'Catching fish in ponds, harvesting vegetables, and feeding ducks',
        explanation: 'Dẫn chứng: "...catching fish in muddy ponds, harvesting organic vegetables, and feeding ducks."'
      },
      {
        id: 'u2_r5_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does doing farm chores affect visitors\' sleep and feelings?',
        options: [
          'Helps them sleep more deeply and feel much more relaxed',
          'Causes severe insomnia and high anxiety',
          'Makes them feel angry and frustrated',
          'Has no positive effect at all'
        ],
        correctAnswer: 'Helps them sleep more deeply and feel much more relaxed',
        explanation: 'Dẫn chứng: "...helps them sleep more deeply and feel much more relaxed than staying in luxurious urban hotels."'
      },
      {
        id: 'u2_r5_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the comparative form of the adverb "deeply"?',
        options: ['more deeply', 'deeplier', 'most deeply', 'deeplyer'],
        correctAnswer: 'more deeply',
        explanation: 'Deeply là trạng từ có đuôi -ly, dạng so sánh hơn là "more deeply".'
      },
      {
        id: 'u2_r5_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do farmstays benefit local farmers economically?',
        options: [
          'By increasing their household income',
          'By taking away their agricultural land',
          'By forcing them to move to cities',
          'By making them pay higher taxes'
        ],
        correctAnswer: 'By increasing their household income',
        explanation: 'Dẫn chứng: "...support local farmers by increasing their household income..."'
      },
      {
        id: 'u2_r5_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does eco-tourism encourage local farmers to protect?',
        options: [
          'The surrounding natural environment',
          'Heavy industrial factories',
          'Large concrete highways',
          'Shopping mall billboards'
        ],
        correctAnswer: 'The surrounding natural environment',
        explanation: 'Dẫn chứng: "...motivating them to protect the surrounding natural environment."'
      },
      {
        id: 'u2_r5_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What lesson do young tourists learn from these farmstay experiences?',
        options: [
          'To appreciate farmers\' hard work and value organic food',
          'To waste more food at school',
          'To stay away from plants and nature',
          'To demand more expensive gadgets'
        ],
        correctAnswer: 'To appreciate farmers\' hard work and value organic food',
        explanation: 'Dẫn chứng: "...young people learn to appreciate the hard work of farmers and value organic agriculture."'
      },
      {
        id: 'u2_r5_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "hectic" in line 2 is closest in meaning to:',
        options: ['Full of busy, frenetic activity', 'Calm and quiet', 'Empty and silent', 'Cold and snowy'],
        correctAnswer: 'Full of busy, frenetic activity',
        explanation: '"Hectic" có nghĩa là bận rộn, tất bật và hối hả.'
      },
      {
        id: 'u2_r5_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the comparative adjective/adverb structure used in "...sleep more deeply and feel much more relaxed than..."?',
        options: ['Comparative of adverbs and adjectives', 'Superlative form', 'Equal comparison (as...as)', 'Past perfect tense'],
        correctAnswer: 'Comparative of adverbs and adjectives',
        explanation: 'Cấu trúc so sánh hơn: more deeply (trạng từ) và more relaxed (tính từ).'
      },
      {
        id: 'u2_r5_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the best title for this passage?',
        options: [
          'Eco-tourism: Connecting City Dwellers with Countryside Life',
          'How to Build Five-Star Hotels in Big Cities',
          'The Dangers of Swimming in Village Canals',
          'Why Shopping in Malls Is the Best Holiday'
        ],
        correctAnswer: 'Eco-tourism: Connecting City Dwellers with Countryside Life',
        explanation: 'Tiêu đề phù hợp nhất khái quát toàn bộ nội dung về xu hướng du lịch sinh thái kết nối người thành thị với trải nghiệm đồng quê.'
      }
    ]
  }
];
