import { Question } from '../../types';

export interface ReadingPassageOption {
  id: string;
  title: string;
  passageEn: string;
  passageVi: string;
  wordCount: number;
  questions: Question[];
}

export const UNIT_4_READING_PASSAGES: ReadingPassageOption[] = [
  {
    id: 'u4_read_p1',
    title: 'Passage 1: Traditional Stilt Houses of Ethnic Groups in Northern Viet Nam',
    passageEn: `In the northern mountainous regions of Viet Nam, many ethnic minority groups such as the Tay, Nung, and Thai live in traditional stilt houses. These distinctive houses are usually built on tall, sturdy wooden or bamboo posts. Raising the main living floor off the damp ground protects the residents from wild animals, dangerous reptiles, and severe tropical flash floods during the monsoon season. The roof is often thatched with palm leaves, dry grass, or curved terracotta tiles. Underneath the spacious stilt floor, families traditionally keep farming tools, weaving looms, and firewood. The heart of every stilt house is the central cooking hearth, where family members gather after a hard day of agricultural work to share hot home-cooked meals, drink fragrant wild tea, and pass down ancestral folk tales to young children.`,
    passageVi: `Tại các vùng núi phía Bắc Việt Nam, nhiều dân tộc thiểu số như Tày, Nùng và Thái sinh sống trong những ngôi nhà sàn truyền thống. Những ngôi nhà đặc trưng này thường được dựng trên các cột trụ bằng gỗ hoặc tre cao và vững chãi. Việc nâng sàn sinh hoạt chính cách xa mặt đất ẩm ướt giúp bảo vệ cư dân khỏi thú dữ, bò sát nguy hiểm và các đợt lũ quét nhiệt đới dữ dội trong mùa mưa bão. Mái nhà thường được lợp bằng lá cọ, cỏ tranh khô hoặc ngói âm dương uốn cong. Bên dưới gầm sàn rộng rãi, các gia đình theo truyền thống cất giữ nông cụ, khung cửi dệt vải và củi khô. Trái tim của mỗi ngôi nhà sàn là bếp lửa trung tâm, nơi các thành viên trong gia đình quây quần sau một ngày lao động nương rẫy vất vả để cùng ăn bữa cơm gia đình nóng hổi, uống trà rừng thơm ngát và truyền dạy những câu chuyện dân gian của tổ tiên cho con cháu.`,
    wordCount: 142,
    questions: [
      {
        id: 'u4_r1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which ethnic groups in northern Viet Nam commonly live in traditional stilt houses?',
        options: ['Tay, Nung, and Thai', 'Kinh, Cham, and Khmer', 'Inuit and Mongolians', 'Foreign tourists only'],
        correctAnswer: 'Tay, Nung, and Thai',
        explanation: 'Dẫn chứng: "...many ethnic minority groups such as the Tay, Nung, and Thai live in traditional stilt houses."'
      },
      {
        id: 'u4_r1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What are traditional stilt houses built on to keep them elevated?',
        options: ['Tall, sturdy wooden or bamboo posts', 'Concrete pillars with steel', 'Piles of heavy stones', 'Sand dunes'],
        correctAnswer: 'Tall, sturdy wooden or bamboo posts',
        explanation: 'Dẫn chứng: "...built on tall, sturdy wooden or bamboo posts."'
      },
      {
        id: 'u4_r1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do ethnic people raise the main living floor off the damp ground?',
        options: [
          'To protect from wild animals, reptiles, and flash floods',
          'To have a better view of television screens',
          'To avoid talking to friendly neighbours',
          'To catch strong winds for kites'
        ],
        correctAnswer: 'To protect from wild animals, reptiles, and flash floods',
        explanation: 'Dẫn chứng: "Raising the main living floor... protects the residents from wild animals, dangerous reptiles, and severe tropical flash floods."'
      },
      {
        id: 'u4_r1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What materials are commonly used to thatch the roof of a stilt house?',
        options: ['Palm leaves, dry grass, or terracotta tiles', 'Plastic sheets and glass', 'Iron sheets and canvas', 'Cement and bricks'],
        correctAnswer: 'Palm leaves, dry grass, or terracotta tiles',
        explanation: 'Dẫn chứng: "The roof is often thatched with palm leaves, dry grass, or curved terracotta tiles."'
      },
      {
        id: 'u4_r1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is stored underneath the spacious stilt floor?',
        options: ['Farming tools, weaving looms, and firewood', 'Motorbikes and cars', 'Modern electronic computers', 'Gold and expensive jewelry'],
        correctAnswer: 'Farming tools, weaving looms, and firewood',
        explanation: 'Dẫn chứng: "Underneath the spacious stilt floor, families traditionally keep farming tools, weaving looms, and firewood."'
      },
      {
        id: 'u4_r1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is considered the heart of every traditional stilt house?',
        options: ['The central cooking hearth', 'The front wooden staircase', 'The guest bedroom', 'The rooftop balcony'],
        correctAnswer: 'The central cooking hearth',
        explanation: 'Dẫn chứng: "The heart of every stilt house is the central cooking hearth..."'
      },
      {
        id: 'u4_r1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do family members do around the central hearth in the evening?',
        options: [
          'Share meals, drink tea, and share ancestral folk tales',
          'Play video games until midnight',
          'Watch foreign blockbuster movies',
          'Repair motorbikes'
        ],
        correctAnswer: 'Share meals, drink tea, and share ancestral folk tales',
        explanation: 'Dẫn chứng: "...share hot home-cooked meals, drink fragrant wild tea, and pass down ancestral folk tales to young children."'
      },
      {
        id: 'u4_r1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "sturdy" in the passage is closest in meaning to:',
        options: ['Strong and solid', 'Weak and shaky', 'Expensive', 'Temporary'],
        correctAnswer: 'Strong and solid',
        explanation: '"Sturdy" có nghĩa là chắc chắn, vững chãi, kiên cố (= strong and solid).'
      },
      {
        id: 'u4_r1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "residents" refers to:',
        options: ['The people living in the house', 'Tourists visiting for a day', 'Wild animals in the forest', 'Builders of stilt houses'],
        correctAnswer: 'The people living in the house',
        explanation: '"Residents" có nghĩa là cư dân / người sinh sống trong ngôi nhà.'
      },
      {
        id: 'u4_r1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of this reading passage?',
        options: [
          'The architecture, purpose, and cultural life of traditional stilt houses',
          'How to build modern skyscrapers in big cities',
          'The history of high-speed railways in Viet Nam',
          'Different kinds of fast foods in supermarkets'
        ],
        correctAnswer: 'The architecture, purpose, and cultural life of traditional stilt houses',
        explanation: 'Bài đọc giới thiệu toàn diện về kiến trúc, công dụng và nếp sống văn hóa trong nhà sàn truyền thống.'
      }
    ]
  },
  {
    id: 'u4_read_p2',
    title: 'Passage 2: The Intricate Art of Brocade Weaving and Costumes',
    passageEn: `Traditional costumes of Vietnamese ethnic minority groups are among the most colorful and exquisite in the world. Among them, the Hmong and Dao women are renowned for their incredible skills in brocade weaving and embroidery. From early childhood, young girls are patiently taught by their mothers and grandmothers how to cultivate flax plants, harvest fibers, spin durable threads, and operate wooden handlooms. They dye the woven fabrics using natural organic plant extracts, especially dark blue indigo leaves gathered from high mountain slopes. The patterns embroidered onto collars, sleeves, and skirts depict daily life, wild animals, geometric stars, and pine trees. A single complete handmade costume can take up to four months of meticulous daily labor. Wearing these vibrant costumes during festive occasions is not only a matter of fashion, but also an expression of deep cultural pride and heritage.`,
    passageVi: `Trang phục truyền thống của các dân tộc thiểu số Việt Nam nằm trong số những trang phục sặc sỡ và tinh xảo bậc nhất thế giới. Trong số đó, phụ nữ H\'Mông và Dao nổi tiếng với kỹ năng dệt vải thổ cẩm và thêu thùa đáng kinh ngạc. Từ khi còn thơ ấu, các bé gái đã được mẹ và bà kiên nhẫn dạy cách trồng cây lanh, thu hoạch sợi, se sợi bền chắc và vận hành khung cửi gỗ. Họ nhuộm vải đã dệt bằng các chiết xuất thực vật hữu cơ tự nhiên, đặc biệt là lá chàm xanh thẫm hái từ sườn núi cao. Những hoa văn thêu trên cổ áo, tay áo và vạt váy miêu tả cuộc sống hàng ngày, muông thú hoang dã, các ngôi sao hình học và cây thông. Một bộ trang phục hoàn chỉnh làm thủ công có thể mất tới bốn tháng lao động tỉ mỉ mỗi ngày. Mặc những bộ trang phục rực rỡ này trong các dịp lễ hội không chỉ là về thời trang, mà còn là sự thể hiện niềm tự hào văn hóa và di sản sâu sắc.`,
    wordCount: 147,
    questions: [
      {
        id: 'u4_r2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which ethnic minority women are famous for their brocade weaving and embroidery in the passage?',
        options: ['Hmong and Dao women', 'Foreign designers', 'Urban dressmakers', 'Modern factory workers'],
        correctAnswer: 'Hmong and Dao women',
        explanation: 'Dẫn chứng: "Among them, the Hmong and Dao women are renowned for their incredible skills in brocade weaving and embroidery."'
      },
      {
        id: 'u4_r2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who teaches young girls the traditional craft of weaving?',
        options: ['Their mothers and grandmothers', 'Online video teachers', 'School science professors', 'Tour guides'],
        correctAnswer: 'Their mothers and grandmothers',
        explanation: 'Dẫn chứng: "...young girls are patiently taught by their mothers and grandmothers..."'
      },
      {
        id: 'u4_r2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What plant is cultivated to make durable threads for weaving?',
        options: ['Flax plants', 'Rose bushes', 'Corn stalks', 'Apple trees'],
        correctAnswer: 'Flax plants',
        explanation: 'Dẫn chứng: "...cultivate flax plants, harvest fibers, spin durable threads..."'
      },
      {
        id: 'u4_r2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do ethnic women dye their woven fabrics?',
        options: ['Using natural organic plant extracts like indigo leaves', 'Using artificial chemical paint', 'Buying colored ink from markets', 'Using seawater'],
        correctAnswer: 'Using natural organic plant extracts like indigo leaves',
        explanation: 'Dẫn chứng: "They dye the woven fabrics using natural organic plant extracts, especially dark blue indigo leaves..."'
      },
      {
        id: 'u4_r2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What motifs and patterns are commonly embroidered onto costumes?',
        options: [
          'Daily life, wild animals, geometric stars, and pine trees',
          'Computer logos and sports cars',
          'English letters and numbers',
          'Abstract modern oil paintings'
        ],
        correctAnswer: 'Daily life, wild animals, geometric stars, and pine trees',
        explanation: 'Dẫn chứng: "The patterns... depict daily life, wild animals, geometric stars, and pine trees."'
      },
      {
        id: 'u4_r2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How long can it take to hand-make a single complete traditional costume?',
        options: ['Up to four months of meticulous daily labor', 'Only two hours in a factory', 'Ten minutes', 'A couple of days'],
        correctAnswer: 'Up to four months of meticulous daily labor',
        explanation: 'Dẫn chứng: "A single complete handmade costume can take up to four months of meticulous daily labor."'
      },
      {
        id: 'u4_r2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does wearing vibrant costumes during festivals represent?',
        options: [
          'An expression of deep cultural pride and heritage',
          'A desire to sell clothes to tourists',
          'A mandatory government uniform',
          'A temporary costume party'
        ],
        correctAnswer: 'An expression of deep cultural pride and heritage',
        explanation: 'Dẫn chứng: "...also an expression of deep cultural pride and heritage."'
      },
      {
        id: 'u4_r2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "renowned" in paragraph 1 is closest in meaning to:',
        options: ['Famous and well-known', 'Unknown and hidden', 'Careless', 'Afraid'],
        correctAnswer: 'Famous and well-known',
        explanation: '"Renowned" có nghĩa là nổi tiếng, lừng danh (= famous / well-known).'
      },
      {
        id: 'u4_r2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "meticulous" in the passage describes labor that is:',
        options: ['Very careful and detailed', 'Quick and sloppy', 'Noisy and loud', 'Cheap and simple'],
        correctAnswer: 'Very careful and detailed',
        explanation: '"Meticulous" có nghĩa là tỉ mỉ, cẩn thận từng chi tiết nhỏ.'
      },
      {
        id: 'u4_r2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which would be the most suitable title for this passage?',
        options: [
          'Brocade Weaving and Traditional Costumes of Mountain Ethnic Minorities',
          'How to Buy Clothing Online',
          'The History of Synthetic Fabrics',
          'Modern Fashion Shows in Europe'
        ],
        correctAnswer: 'Brocade Weaving and Traditional Costumes of Mountain Ethnic Minorities',
        explanation: 'Tiêu đề phù hợp nhất là Nghệ thuật dệt thổ cẩm và trang phục truyền thống của đồng bào miền núi.'
      }
    ]
  },
  {
    id: 'u4_read_p3',
    title: 'Passage 3: The Spectacular Terraced Rice Fields of Mu Cang Chai',
    passageEn: `Carved into the steep mountainsides of Yen Bai and Ha Giang provinces, terraced rice fields are recognized as true agricultural wonders of Viet Nam. For hundreds of years, ethnic minority farmers, especially the Hmong and Dao people, have shaped rugged mountains into thousands of magnificent curved steps. Because flat arable land is extremely scarce in highland areas, terraced fields allow farmers to cultivate wet rice effectively on steep slopes. Ingenious irrigation systems made from hollowed bamboo pipes and wooden waterwheels channel fresh mountain spring water evenly from top terraces down to lower fields. In autumn, between September and October, the entire valley turns into a glowing yellow sea of ripe golden rice. Thousands of travelers and photographers from around the world visit Mu Cang Chai to marvel at this breathtaking blend of human ingenuity and natural beauty.`,
    passageVi: `Được khắc tạc vào những sườn núi dốc đứng của tỉnh Yên Bái và Hà Giang, ruộng bậc thang được công nhận là những kỳ quan nông nghiệp thực sự của Việt Nam. Hàng trăm năm qua, những người nông dân dân tộc thiểu số, đặc biệt là người H\'Mông và Dao, đã biến những ngọn núi hiểm trở thành hàng ngàn bậc thang uốn lượn tuyệt đẹp. Bởi vì đất bằng canh tác vô cùng khan hiếm ở vùng cao, ruộng bậc thang cho phép nông dân trồng lúa nước hiệu quả trên sườn dốc. Hệ thống tưới tiêu tài tình làm từ ống tre khoét rỗng và cọn nước bằng gỗ dẫn nước suối mát lành từ các bậc trên cùng xuống đều các thửa ruộng bên dưới. Vào mùa thu, từ tháng 9 đến tháng 10, toàn bộ thung lũng biến thành một biển vàng rực rỡ của lúa chín. Hàng ngàn du khách và nhiếp ảnh gia từ khắp nơi trên thế giới tìm đến Mù Cang Chải để chiêm ngưỡng sự hòa quyện ngoạn mục giữa tài hoa con người và vẻ đẹp thiên nhiên.`,
    wordCount: 148,
    questions: [
      {
        id: 'u4_r3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where are the famous terraced rice fields mentioned in the passage located?',
        options: ['Yen Bai and Ha Giang provinces', 'Mekong Delta provinces', 'Coastal plains of Da Nang', 'Urban outskirts of Ha Noi'],
        correctAnswer: 'Yen Bai and Ha Giang provinces',
        explanation: 'Dẫn chứng: "Carved into the steep mountainsides of Yen Bai and Ha Giang provinces..."'
      },
      {
        id: 'u4_r3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which ethnic groups have shaped the rugged mountains into terraced fields for centuries?',
        options: ['The Hmong and Dao people', 'The Kinh and Khmer people', 'Foreign engineers', 'Urban tourists'],
        correctAnswer: 'The Hmong and Dao people',
        explanation: 'Dẫn chứng: "...especially the Hmong and Dao people, have shaped rugged mountains..."'
      },
      {
        id: 'u4_r3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do highland farmers build terraced fields on mountain slopes?',
        options: [
          'Because flat arable land is extremely scarce in highland areas',
          'To make sports tracks for racing cars',
          'To stop wild birds from singing',
          'To build shopping supermarkets'
        ],
        correctAnswer: 'Because flat arable land is extremely scarce in highland areas',
        explanation: 'Dẫn chứng: "Because flat arable land is extremely scarce in highland areas, terraced fields allow farmers to cultivate wet rice effectively..."'
      },
      {
        id: 'u4_r3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How is fresh mountain water channeled into the terraced fields?',
        options: [
          'Using hollowed bamboo pipes and wooden waterwheels',
          'Using diesel-powered heavy trucks',
          'Carrying water in small plastic bottles by hand',
          'Waiting only for snow to melt'
        ],
        correctAnswer: 'Using hollowed bamboo pipes and wooden waterwheels',
        explanation: 'Dẫn chứng: "Ingenious irrigation systems made from hollowed bamboo pipes and wooden waterwheels channel fresh mountain spring water..."'
      },
      {
        id: 'u4_r3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'When does the harvest season turn Mu Cang Chai into a glowing yellow sea?',
        options: ['Between September and October in autumn', 'In January during winter', 'In June during mid-summer', 'In March during early spring'],
        correctAnswer: 'Between September and October in autumn',
        explanation: 'Dẫn chứng: "In autumn, between September and October, the entire valley turns into a glowing yellow sea..."'
      },
      {
        id: 'u4_r3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "scarce" in paragraph 1 is closest in meaning to:',
        options: ['Hard to find and in short supply', 'Abundant and everywhere', 'Cheap and useless', 'Deep and blue'],
        correctAnswer: 'Hard to find and in short supply',
        explanation: '"Scarce" có nghĩa là khan hiếm, ít có, khó tìm (= in short supply / rare).'
      },
      {
        id: 'u4_r3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "ingenious" in the passage means:',
        options: ['Very clever and inventive', 'Lazy and unhelpful', 'Expensive and modern', 'Dangerous and broken'],
        correctAnswer: 'Very clever and inventive',
        explanation: '"Ingenious" có nghĩa là tài tình, thông minh, sáng tạo.'
      },
      {
        id: 'u4_r3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do travelers and photographers marvel at when visiting Mu Cang Chai?',
        options: [
          'The blend of human ingenuity and natural landscape',
          'The modern skyscrapers and elevators',
          'The busy metro subway lines',
          'The large electronic factories'
        ],
        correctAnswer: 'The blend of human ingenuity and natural landscape',
        explanation: 'Dẫn chứng: "...marvel at this breathtaking blend of human ingenuity and natural beauty."'
      },
      {
        id: 'u4_r3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What crop is cultivated on these mountain steps?',
        options: ['Wet rice', 'Coffee beans only', 'Wheat and barley', 'Strawberries only'],
        correctAnswer: 'Wet rice',
        explanation: 'Dẫn chứng: "...terraced fields allow farmers to cultivate wet rice effectively on steep slopes."'
      },
      {
        id: 'u4_r3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which of the following is TRUE according to the passage?',
        options: [
          'Terraced fields solve the problem of scarce flat land in mountainous areas',
          'Terraced fields were built just two years ago for tourism',
          'No water is needed to grow rice on terraces',
          'Only one person lives in Mu Cang Chai'
        ],
        correctAnswer: 'Terraced fields solve the problem of scarce flat land in mountainous areas',
        explanation: 'Thông tin trong bài: Ruộng bậc thang giải quyết bài toán thiếu đất bằng ở vùng cao.'
      }
    ]
  },
  {
    id: 'u4_read_p4',
    title: 'Passage 4: Communal Rong Houses and Gong Culture in the Central Highlands',
    passageEn: `The Central Highlands (Tay Nguyen) of Viet Nam is famous for its rich and vibrant ethnic heritage. At the center of every Gia Rai and Ba Na village stands a magnificent communal building known as the Rong house. Built on massive wooden pillars with a soaring, axe-shaped thatched roof, the Rong house serves as the heart of community life. Here, village elders hold important meetings, resolve disputes, and organize traditional festivities. In front of the Rong house, villagers perform the sacred Gong music during spring celebrations and buffalo-stabbing rituals. The Space of Gong Culture in the Central Highlands has been officially recognized by UNESCO as an Intangible Cultural Heritage of Humanity. Gongs of various sizes produce majestic rhythmic sounds that echo across mountains, connecting human prayers with sacred ancestors and spirits of nature.`,
    passageVi: `Vùng Tây Nguyên của Việt Nam nổi tiếng với di sản văn hóa dân tộc phong phú và sôi động. Ở trung tâm của mỗi ngôi làng người Gia Rai và Ba Na sừng sững một ngôi nhà cộng đồng tráng lệ được gọi là nhà Rông. Được dựng trên những cột gỗ đồ sộ với mái tranh hình lưỡi rìu vút cao, nhà Rông đóng vai trò là trái tim của đời sống cộng đồng. Tại đây, các già làng tổ chức các cuộc họp quan trọng, hòa giải tranh chấp và tổ chức các lễ hội truyền thống. Trước sân nhà Rông, dân làng biểu diễn âm nhạc Cồng Chiêng linh thiêng trong các dịp mừng xuân và nghi lễ đâm trâu. Không gian văn hóa Cồng chiêng Tây Nguyên đã được UNESCO chính thức công nhận là Di sản văn hóa phi vật thể của nhân loại. Những bộ cồng chiêng với nhiều kích cỡ khác nhau tạo ra những thanh âm nhịp nhàng hùng tráng vang vọng khắp núi rừng, kết nối lời cầu nguyện của con người với tổ tiên linh thiêng và thần linh của thiên nhiên.`,
    wordCount: 143,
    questions: [
      {
        id: 'u4_r4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where are traditional communal Rong houses found in Viet Nam?',
        options: ['In the Central Highlands (Tay Nguyen)', 'In the Red River Delta', 'In coastal fishing islands', 'In the Mekong floating markets'],
        correctAnswer: 'In the Central Highlands (Tay Nguyen)',
        explanation: 'Dẫn chứng: "The Central Highlands (Tay Nguyen) of Viet Nam... center of every Gia Rai and Ba Na village stands a magnificent communal building known as the Rong house."'
      },
      {
        id: 'u4_r4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What distinctive shape does the thatched roof of a Rong house have?',
        options: ['A soaring, axe-shaped roof', 'A completely flat roof', 'A round dome like an igloo', 'A pyramid shape'],
        correctAnswer: 'A soaring, axe-shaped roof',
        explanation: 'Dẫn chứng: "...with a soaring, axe-shaped thatched roof..."'
      },
      {
        id: 'u4_r4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What activities take place inside the communal Rong house?',
        options: [
          'Elders hold meetings, resolve disputes, and organize festivities',
          'Selling commercial cars and airplanes',
          'Students take computer programming exams',
          'Storing chemicals for factories'
        ],
        correctAnswer: 'Elders hold meetings, resolve disputes, and organize festivities',
        explanation: 'Dẫn chứng: "...village elders hold important meetings, resolve disputes, and organize traditional festivities."'
      },
      {
        id: 'u4_r4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What musical instrument is played during sacred celebrations in front of the Rong house?',
        options: ['Gongs of various sizes', 'Pianos and violins', 'Electric guitars', 'Modern synthesizers'],
        correctAnswer: 'Gongs of various sizes',
        explanation: 'Dẫn chứng: "villagers perform the sacred Gong music during spring celebrations..."'
      },
      {
        id: 'u4_r4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How has the Space of Gong Culture in the Central Highlands been honored globally?',
        options: [
          'Recognized by UNESCO as an Intangible Cultural Heritage of Humanity',
          'Given an Olympic gold medal',
          'Named the fastest music in the world',
          'Banned in international theaters'
        ],
        correctAnswer: 'Recognized by UNESCO as an Intangible Cultural Heritage of Humanity',
        explanation: 'Dẫn chứng: "The Space of Gong Culture... has been officially recognized by UNESCO as an Intangible Cultural Heritage of Humanity."'
      },
      {
        id: 'u4_r4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do the rhythmic sounds of gongs symbolize in traditional beliefs?',
        options: [
          'Connecting human prayers with ancestors and nature spirits',
          'Calling cars to park in the village',
          'Warning people to stay inside their homes',
          'Starting a football match'
        ],
        correctAnswer: 'Connecting human prayers with ancestors and nature spirits',
        explanation: 'Dẫn chứng: "...connecting human prayers with sacred ancestors and spirits of nature."'
      },
      {
        id: 'u4_r4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "disputes" in paragraph 1 is closest in meaning to:',
        options: ['Arguments or disagreements', 'Gifts and presents', 'Songs and melodies', 'Festivals'],
        correctAnswer: 'Arguments or disagreements',
        explanation: '"Disputes" có nghĩa là những bất đồng, tranh chấp hoặc xích mích.'
      },
      {
        id: 'u4_r4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "massive" in the passage describes wooden pillars that are:',
        options: ['Extremely large and heavy', 'Very thin and fragile', 'Painted bright red', 'Short and plastic'],
        correctAnswer: 'Extremely large and heavy',
        explanation: '"Massive" có nghĩa là to lớn, đồ sộ, vững chắc.'
      },
      {
        id: 'u4_r4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which ethnic groups are explicitly named in the passage regarding Rong houses?',
        options: ['Gia Rai and Ba Na', 'Kinh and Cham', 'Inuit and Maori', 'Hmong only'],
        correctAnswer: 'Gia Rai and Ba Na',
        explanation: 'Dẫn chứng: "...center of every Gia Rai and Ba Na village..."'
      },
      {
        id: 'u4_r4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the central theme of this passage?',
        options: [
          'The cultural significance of Rong communal houses and Gong music in the Central Highlands',
          'How to play modern pop music on keyboards',
          'The architecture of high-rise shopping centers',
          'Traditional farming techniques in the Mekong Delta'
        ],
        correctAnswer: 'The cultural significance of Rong communal houses and Gong music in the Central Highlands',
        explanation: 'Bài viết nêu bật giá trị văn hóa của nhà Rông và không gian văn hóa cồng chiêng Tây Nguyên.'
      }
    ]
  },
  {
    id: 'u4_read_p5',
    title: 'Passage 5: High Mountain Open-Air Markets and Cultural Exchange',
    passageEn: `In the northern highlands of Viet Nam, such as Sa Pa, Bac Ha, and Dong Van, weekend open-air markets are much more than commercial trading places. Once a week, ethnic people from distant mountain hamlets wake up before dawn and walk miles over rugged ridges to attend the fair. Men lead sturdy mountain horses loaded with homegrown agricultural produce like cardamom, dried mushrooms, and honey. Women and teenage daughters dress in their most dazzling handmade brocade costumes, carrying hand-woven bags filled with silver jewelry and colorful embroidered scarves. Besides buying and selling essentials, the open-air market is a joyful social gathering where youth play bamboo flutes, sing folk love ballads, and socialize. Visitors can savor boiling bowls of traditional Thang Co stew and aromatic roasted corn while enjoying the warm and welcoming mountain atmosphere.`,
    passageVi: `Tại các vùng cao phía Bắc Việt Nam như Sa Pa, Bắc Hà và Đồng Văn, các phiên chợ ngoài trời cuối tuần không chỉ đơn thuần là nơi buôn bán thương mại. Mỗi tuần một lần, đồng bào dân tộc từ các bản làng xa xôi thức dậy từ lúc rạng đông và đi bộ nhiều dặm qua những sống núi hiểm trở để đi chợ phiên. Những người đàn ông dắt những chú ngựa thồ vùng cao chở đầy nông sản cây nhà lá vườn như thảo quả, nấm hương khô và mật ong rừng. Phụ nữ và các thiếu nữ diện những bộ trang phục thổ cẩm thêu tay rực rỡ nhất của mình, mang theo những chiếc túi dệt tay chứa đầy trang sức bạc và khăn thêu sặc sỡ. Bên cạnh việc mua bán các nhu yếu phẩm, chợ phiên còn là ngày hội tụ vui tươi nơi các bạn trẻ thổi sáo trúc, hát giao duyên và kết bạn. Du khách có thể thưởng thức những bát thắng cố nghi ngút khói và ngô nướng thơm lừng trong khi tận hưởng bầu không khí vùng cao ấm áp và mến khách.`,
    wordCount: 149,
    questions: [
      {
        id: 'u4_r5_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where are the famous highland open-air markets located in Viet Nam?',
        options: ['Sa Pa, Bac Ha, and Dong Van', 'Ho Chi Minh City downtown', 'Vung Tau coastal beach', 'Phu Quoc international airport'],
        correctAnswer: 'Sa Pa, Bac Ha, and Dong Van',
        explanation: 'Dẫn chứng: "In the northern highlands of Viet Nam, such as Sa Pa, Bac Ha, and Dong Van..."'
      },
      {
        id: 'u4_r5_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How often do these traditional highland open-air markets take place?',
        options: ['Once a week on weekends', 'Every single hour', 'Once every ten years', 'Only on national election day'],
        correctAnswer: 'Once a week on weekends',
        explanation: 'Dẫn chứng: "Once a week, ethnic people... attend the fair."'
      },
      {
        id: 'u4_r5_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do ethnic villagers travel from distant hamlets to the market?',
        options: [
          'They wake up before dawn and walk miles over rugged ridges',
          'They take high-speed bullet trains',
          'They take commercial helicopters',
          'They stay at home and order online'
        ],
        correctAnswer: 'They wake up before dawn and walk miles over rugged ridges',
        explanation: 'Dẫn chứng: "...wake up before dawn and walk miles over rugged ridges to attend the fair."'
      },
      {
        id: 'u4_r5_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What homegrown agricultural produce do mountain men bring to sell?',
        options: ['Cardamom, dried mushrooms, and honey', 'Frozen seafood and ice cream', 'Imported luxury electronics', 'Fast food hamburgers'],
        correctAnswer: 'Cardamom, dried mushrooms, and honey',
        explanation: 'Dẫn chứng: "...homegrown agricultural produce like cardamom, dried mushrooms, and honey."'
      },
      {
        id: 'u4_r5_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What items do ethnic women and girls carry in their hand-woven bags?',
        options: ['Silver jewelry and colorful embroidered scarves', 'Video game consoles', 'Chemistry lab test tubes', 'Office computers'],
        correctAnswer: 'Silver jewelry and colorful embroidered scarves',
        explanation: 'Dẫn chứng: "...carrying hand-woven bags filled with silver jewelry and colorful embroidered scarves."'
      },
      {
        id: 'u4_r5_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Besides trading goods, what makes the market a joyful social gathering?',
        options: [
          'Youth play bamboo flutes, sing folk love ballads, and socialize',
          'People watch television quietly in rooms',
          'Tourists take formal written exams',
          'Factory managers hire thousands of workers'
        ],
        correctAnswer: 'Youth play bamboo flutes, sing folk love ballads, and socialize',
        explanation: 'Dẫn chứng: "...youth play bamboo flutes, sing folk love ballads, and socialize."'
      },
      {
        id: 'u4_r5_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What traditional mountain specialty food is mentioned in the passage?',
        options: ['Boiling bowls of Thang Co stew and roasted corn', 'Italian pizza and pasta', 'French bakery baguettes', 'American hotdogs'],
        correctAnswer: 'Boiling bowls of Thang Co stew and roasted corn',
        explanation: 'Dẫn chứng: "Visitors can savor boiling bowls of traditional Thang Co stew and aromatic roasted corn..."'
      },
      {
        id: 'u4_r5_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "dazzling" in the passage is closest in meaning to:',
        options: ['Extremely bright, colorful, and impressive', 'Dark and dusty', 'Torn and old', 'Plain and boring'],
        correctAnswer: 'Extremely bright, colorful, and impressive',
        explanation: '"Dazzling" có nghĩa là rực rỡ, lộng lẫy, làm lóa mắt (= bright and impressive).'
      },
      {
        id: 'u4_r5_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "essentials" refers to:',
        options: ['Things that are necessary for daily living', 'Unnecessary luxury items', 'Broken machines', 'Plastic toys'],
        correctAnswer: 'Things that are necessary for daily living',
        explanation: '"Essentials" là các nhu yếu phẩm cần thiết cho cuộc sống hàng ngày.'
      },
      {
        id: 'u4_r5_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the primary message conveyed by this passage?',
        options: [
          'Highland open-air markets are vibrant centers of commerce, culture, and community life',
          'Supermarkets are replacing all traditional markets in Viet Nam',
          'People in the mountains do not like visitors',
          'Winter in the mountains is too cold for any outdoor activity'
        ],
        correctAnswer: 'Highland open-air markets are vibrant centers of commerce, culture, and community life',
        explanation: 'Bài đọc tôn vinh nét đẹp văn hóa, giao lưu cộng đồng và thương mại độc đáo của chợ phiên vùng cao.'
      }
    ]
  }
];
