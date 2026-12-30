import { Question } from '../../types';

export interface ReadingPassageOption {
  id: string;
  title: string;
  passageEn: string;
  passageVi: string;
  wordCount: number;
  questions: Question[];
}

export const UNIT_5_READING_PASSAGES: ReadingPassageOption[] = [
  {
    id: 'u5_read_p1',
    title: 'Passage 1: Vietnamese Lunar New Year (Tet) Customs and Family Reunion',
    passageEn: `Tet, or the Lunar New Year, is the most sacred and widely celebrated traditional festival in Viet Nam. It marks the arrival of spring and represents a fresh start filled with hope, prosperity, and joy. According to long-standing custom, no matter how far away people live or work, family members strive to return home before New Year's Eve for a meaningful family reunion. Before Tet arrives, every household cleans and decorates their home with vibrant peach blossom branches in the north or bright yellow apricot flowers in the south. On New Year's Eve, families gather around a warm cooking fire to wrap and boil traditional square Chung cakes made of glutinous rice, green beans, and pork. On the first day of the New Year, children wear their newest clothes and politely wish their grandparents and parents good health and longevity. In return, elders give young children red envelopes containing lucky money to bring them good fortune and happiness in their studies throughout the coming year.`,
    passageVi: `Tết, hay Tết Nguyên Đán, là lễ hội truyền thống thiêng liêng và được tổ chức rộng rãi nhất tại Việt Nam. Tết đánh dấu sự khởi đầu của mùa xuân và đại diện cho một khởi đầu mới tràn ngập hy vọng, thịnh vượng và niềm vui. Theo phong tục lâu đời, dù sống hay làm việc ở xa đến đâu, các thành viên trong gia đình đều cố gắng trở về nhà trước đêm Giao thừa để có một buổi sum họp gia đình ý nghĩa. Trước khi Tết đến, mọi gia đình đều dọn dẹp và trang hoàng nhà cửa với những cành hoa đào rực rỡ ở miền Bắc hoặc hoa mai vàng tươi ở miền Nam. Vào đêm Giao thừa, các gia đình quây quần bên bếp lửa ấm áp để gói và luộc bánh chưng vuông truyền thống làm từ gạo nếp, đậu xanh và thịt lợn. Vào ngày đầu năm mới, trẻ em mặc quần áo mới nhất và lễ phép chúc ông bà, cha mẹ dồi dào sức khỏe, trường thọ. Đáp lại, người lớn tặng trẻ nhỏ những phong bao lì xì đỏ chứa tiền may mắn để mang lại phúc lành và niềm vui học tập cho các em trong suốt cả năm tới.`,
    wordCount: 172,
    questions: [
      {
        id: 'u5_r1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the most sacred and celebrated traditional festival in Viet Nam according to the passage?',
        options: ['Tet (the Lunar New Year)', 'Halloween', 'Christmas', 'The Mid-Autumn Festival only'],
        correctAnswer: 'Tet (the Lunar New Year)',
        explanation: 'Dẫn chứng: "Tet, or the Lunar New Year, is the most sacred and widely celebrated traditional festival in Viet Nam."'
      },
      {
        id: 'u5_r1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does Tet symbolize and mark the arrival of?',
        options: [
          'The arrival of spring and a fresh start with hope and prosperity',
          'The middle of freezing cold winter only',
          'The end of summer holidays',
          'A time to buy expensive electronic computers'
        ],
        correctAnswer: 'The arrival of spring and a fresh start with hope and prosperity',
        explanation: 'Dẫn chứng: "It marks the arrival of spring and represents a fresh start filled with hope, prosperity, and joy."'
      },
      {
        id: 'u5_r1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What custom do family members follow before New Year\'s Eve?',
        options: [
          'Returning home for a meaningful family reunion',
          'Traveling abroad alone without contacting anyone',
          'Staying in hotel rooms to avoid family',
          'Working overtime without taking a holiday'
        ],
        correctAnswer: 'Returning home for a meaningful family reunion',
        explanation: 'Dẫn chứng: "...family members strive to return home before New Year\'s Eve for a meaningful family reunion."'
      },
      {
        id: 'u5_r1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What flowers are traditionally used to decorate homes in the north of Viet Nam?',
        options: ['Peach blossom branches (hoa đào)', 'Yellow apricot flowers (hoa mai)', 'Red roses only', 'Tulips imported from Europe'],
        correctAnswer: 'Peach blossom branches (hoa đào)',
        explanation: 'Dẫn chứng: "...vibrant peach blossom branches in the north..."'
      },
      {
        id: 'u5_r1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What ingredients are used to make traditional Chung cake?',
        options: ['Glutinous rice, green beans, and pork', 'Flour, cheese, and tomato sauce', 'Chocolate, milk, and sugar', 'Potatoes, carrots, and beef'],
        correctAnswer: 'Glutinous rice, green beans, and pork',
        explanation: 'Dẫn chứng: "...traditional square Chung cakes made of glutinous rice, green beans, and pork."'
      },
      {
        id: 'u5_r1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do children do on the first day of the Lunar New Year?',
        options: [
          'Wear newest clothes and wish grandparents and parents health and longevity',
          'Go to school to take difficult examinations',
          'Sleep until the evening',
          'Cook all meals completely by themselves'
        ],
        correctAnswer: 'Wear newest clothes and wish grandparents and parents health and longevity',
        explanation: 'Dẫn chứng: "...children wear their newest clothes and politely wish their grandparents and parents good health and longevity."'
      },
      {
        id: 'u5_r1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do elders give lucky money in red envelopes to young children?',
        options: [
          'To bring them good fortune and happiness in the new year',
          'To ask children to pay taxes',
          'To buy expensive houses',
          'To test if children can count money'
        ],
        correctAnswer: 'To bring them good fortune and happiness in the new year',
        explanation: 'Dẫn chứng: "...give young children red envelopes containing lucky money to bring them good fortune and happiness..."'
      },
      {
        id: 'u5_r1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "sacred" in the opening sentence is closest in meaning to:',
        options: ['Holy and deeply respected', 'Noisy and cheap', 'Dangerous', 'Modern and digital'],
        correctAnswer: 'Holy and deeply respected',
        explanation: '"Sacred" có nghĩa là thiêng liêng, trang trọng, được tôn kính sâu sắc.'
      },
      {
        id: 'u5_r1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "longevity" in the passage refers to:',
        options: ['A long and healthy life', 'Having lots of money', 'Being tall in height', 'Passing exams with top marks'],
        correctAnswer: 'A long and healthy life',
        explanation: '"Longevity" có nghĩa là sự trường thọ, sống lâu khỏe mạnh.'
      },
      {
        id: 'u5_r1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of this passage?',
        options: [
          'The rich cultural customs and meaningful traditions of Vietnamese Tet',
          'How to cook Italian pizza for dinner',
          'The history of high-tech industries in Asia',
          'Different kinds of winter sports in Europe'
        ],
        correctAnswer: 'The rich cultural customs and meaningful traditions of Vietnamese Tet',
        explanation: 'Bài đọc nêu bật các phong tục và nét đẹp truyền thống của ngày Tết Nguyên Đán Việt Nam.'
      }
    ]
  },
  {
    id: 'u5_read_p2',
    title: 'Passage 2: Traditional Table Manners and Dining Etiquette in Viet Nam',
    passageEn: `Dining together as a family is an essential aspect of Vietnamese cultural heritage, accompanied by clear etiquette rules that reflect respect and care. When seated around the dining table, younger family members should always invite grandparents and parents to start eating first before picking up their own chopsticks. It is considered polite to hold your rice bowl with both hands when receiving food from an elder. Furthermore, diners must not point their chopsticks directly at other people or stick them vertically into a bowl of rice, as this looks like burning incense sticks for the deceased and brings bad omens. When serving communal dishes, one should use the clean end of chopsticks or a dedicated serving spoon to pick up food for others. Showing gratitude by saying thank you and helping clear the table after meals demonstrates good upbringing and deep filial piety.`,
    passageVi: `Cùng nhau dùng bữa trong gia đình là một nét văn hóa cốt lõi của người Việt, đi kèm với những quy tắc ứng xử trên bàn ăn thể hiện sự kính trọng và quan tâm. Khi ngồi quanh bàn ăn, con cháu nhỏ tuổi hơn luôn nên mời ông bà và cha mẹ dùng bữa trước khi tự mình cầm đũa. Việc đón nhận bát cơm từ người lớn bằng cả hai tay được coi là cử chỉ lễ phép. Hơn nữa, người ăn không được chĩa thẳng đũa vào người khác hoặc cắm đũa thẳng đứng vào bát cơm, vì điều này trông giống như thắp hương cho người đã khuất và mang lại điềm gở. Khi gắp thức ăn từ đĩa chung, mọi người nên dùng đầu đũa sạch hoặc thìa gắp riêng để gắp thức ăn cho người khác. Thể hiện sự biết ơn bằng lời cảm ơn và giúp dọn dẹp bàn ăn sau bữa cơm thể hiện sự gia giáo tốt đẹp và lòng hiếu thảo sâu sắc.`,
    wordCount: 153,
    questions: [
      {
        id: 'u5_r2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What should younger family members do before starting to eat at the dining table?',
        options: [
          'Invite grandparents and parents to eat first',
          'Eat as fast as possible before everyone arrives',
          'Look at their smartphones in silence',
          'Leave the dining table immediately'
        ],
        correctAnswer: 'Invite grandparents and parents to eat first',
        explanation: 'Dẫn chứng: "...younger family members should always invite grandparents and parents to start eating first..."'
      },
      {
        id: 'u5_r2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How should one receive a bowl of food from an elder to show politeness?',
        options: ['Hold the rice bowl with both hands', 'Take it with one finger', 'Throw it onto the table', 'Ignore the elder'],
        correctAnswer: 'Hold the rice bowl with both hands',
        explanation: 'Dẫn chứng: "It is considered polite to hold your rice bowl with both hands when receiving food from an elder."'
      },
      {
        id: 'u5_r2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why must diners NOT stick chopsticks vertically into a bowl of rice?',
        options: [
          'Because it looks like burning incense sticks for the deceased and brings bad omens',
          'Because it breaks the ceramic bowl',
          'Because it makes the rice too cold',
          'Because chopsticks become too heavy'
        ],
        correctAnswer: 'Because it looks like burning incense sticks for the deceased and brings bad omens',
        explanation: 'Dẫn chứng: "...as this looks like burning incense sticks for the deceased and brings bad omens."'
      },
      {
        id: 'u5_r2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What behavior with chopsticks is considered impolite at the dining table?',
        options: [
          'Pointing chopsticks directly at other people',
          'Holding chopsticks comfortably in hand',
          'Placing chopsticks neatly on a rest',
          'Using wooden chopsticks'
        ],
        correctAnswer: 'Pointing chopsticks directly at other people',
        explanation: 'Dẫn chứng: "...diners must not point their chopsticks directly at other people..."'
      },
      {
        id: 'u5_r2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How should you serve food to others from communal dishes?',
        options: [
          'Use the clean end of chopsticks or a dedicated serving spoon',
          'Grab food with bare dirty hands',
          'Touch every piece of meat with a fork',
          'Spill food across the tablecloth'
        ],
        correctAnswer: 'Use the clean end of chopsticks or a dedicated serving spoon',
        explanation: 'Dẫn chứng: "...use the clean end of chopsticks or a dedicated serving spoon to pick up food for others."'
      },
      {
        id: 'u5_r2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does helping clear the table after meals demonstrate?',
        options: ['Good upbringing and deep filial piety', 'A punishment from parents', 'A lack of appetite', 'Being too tired to speak'],
        correctAnswer: 'Good upbringing and deep filial piety',
        explanation: 'Dẫn chứng: "...helping clear the table after meals demonstrates good upbringing and deep filial piety."'
      },
      {
        id: 'u5_r2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "etiquette" in the passage refers to:',
        options: [
          'Rules of polite and proper social behavior',
          'The price of food in restaurants',
          'Cooking recipes for soup',
          'Cleaning chemicals'
        ],
        correctAnswer: 'Rules of polite and proper social behavior',
        explanation: '"Etiquette" có nghĩa là quy tắc ứng xử lịch sự, phép lịch sự xã giao.'
      },
      {
        id: 'u5_r2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "communal" in paragraph 1 describes dishes that are:',
        options: ['Shared by all people at the table', 'Eaten by only one person secretly', 'Imported from abroad', 'Made of plastic'],
        correctAnswer: 'Shared by all people at the table',
        explanation: '"Communal dishes" là các món ăn chung trên mâm cơm gia đình.'
      },
      {
        id: 'u5_r2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which modal verb expressing strong prohibition is used in the passage for bad dining habits?',
        options: ['must not', 'should', 'can', 'might'],
        correctAnswer: 'must not',
        explanation: '"must not" dùng để diễn đạt sự cấm đoán, điều không được phép làm.'
      },
      {
        id: 'u5_r2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the primary message of this passage?',
        options: [
          'Vietnamese table manners reflect mutual respect, family harmony, and moral values',
          'Chopsticks are the only eating tools in the entire world',
          'Fast food is better than home-cooked family meals',
          'Young people do not need to follow any dining rules'
        ],
        correctAnswer: 'Vietnamese table manners reflect mutual respect, family harmony, and moral values',
        explanation: 'Bài viết nhấn mạnh tầm quan trọng của phép tắc trên bàn ăn trong việc thể hiện sự tôn trọng và giáo dục gia đình.'
      }
    ]
  },
  {
    id: 'u5_read_p3',
    title: 'Passage 3: Ancestor Worship and Pagoda Rituals in Vietnamese Culture',
    passageEn: `Ancestor worship is one of the most prominent and enduring spiritual customs in Vietnamese society. In nearly every Vietnamese home, an ancestral altar occupies the most revered and elevated place in the living room. On the first and fifteenth days of each lunar month, as well as during memorial anniversaries, family members clean the altar, place fresh flowers, ripe fruits, and burning incense sticks. This sacred ritual expresses profound gratitude toward parents and grandparents who laid the foundations for subsequent generations. In addition, visiting Buddhist pagodas during the Lunar New Year or on auspicious days is a beloved tradition. When entering a sacred pagoda, visitors must remove their shoes, dress modestly in clothes with covered shoulders and knees, and speak in soft, respectful tones. They pray for peace, health, and harmony for their beloved families and the entire community.`,
    passageVi: `Thờ cúng tổ tiên là một trong những phong tục tâm linh nổi bật và lâu bền nhất trong xã hội Việt Nam. Trong hầu như mọi ngôi nhà Việt, bàn thờ gia tiên luôn chiếm vị trí tôn nghiêm và cao ráo nhất trong phòng khách. Vào ngày mùng một và ngày rằm hàng tháng theo âm lịch, cũng như trong các ngày giỗ, các thành viên trong gia đình lau dọn bàn thờ, dâng hoa tươi, quả chín và thắp những nén hương thơm. Nghi lễ thiêng liêng này thể hiện lòng biết ơn sâu sắc đối với ông bà, cha mẹ - những người đã đặt nền móng cho các thế hệ tiếp nối. Ngoài ra, đi lễ chùa vào dịp Tết Nguyên Đán hay vào các ngày rằm là một truyền thống được trân quý. Khi bước vào chốn chùa chiền tôn nghiêm, du khách phải cởi giày, mặc trang phục kín đáo che vai và đầu gối, đồng thời nói năng khẽ khàng, cung kính. Họ cầu nguyện cho sự bình an, sức khỏe và sự hòa thuận cho gia đình thân yêu cùng toàn thể cộng đồng.`,
    wordCount: 158,
    questions: [
      {
        id: 'u5_r3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is one of the most prominent spiritual customs in Vietnamese society mentioned in the passage?',
        options: ['Ancestor worship (Thờ cúng tổ tiên)', 'Sun worshiping only', 'Astronomy studies', 'Playing video games'],
        correctAnswer: 'Ancestor worship (Thờ cúng tổ tiên)',
        explanation: 'Dẫn chứng: "Ancestor worship is one of the most prominent and enduring spiritual customs in Vietnamese society."'
      },
      {
        id: 'u5_r3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where is the ancestral altar positioned in a Vietnamese home?',
        options: [
          'In the most revered and elevated place in the living room',
          'Inside the kitchen cupboard',
          'In the garage near cars',
          'In the basement under the floor'
        ],
        correctAnswer: 'In the most revered and elevated place in the living room',
        explanation: 'Dẫn chứng: "...occupies the most revered and elevated place in the living room."'
      },
      {
        id: 'u5_r3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'On which lunar days do families regularly place fresh offerings on the altar?',
        options: [
          'On the first and fifteenth days of each lunar month',
          'Every single hour of the day',
          'Only on Mondays',
          'Once every five years'
        ],
        correctAnswer: 'On the first and fifteenth days of each lunar month',
        explanation: 'Dẫn chứng: "On the first and fifteenth days of each lunar month, as well as during memorial anniversaries..."'
      },
      {
        id: 'u5_r3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What offerings are commonly placed on the ancestral altar?',
        options: ['Fresh flowers, ripe fruits, and burning incense sticks', 'Empty plastic bottles', 'Broken electronic toys', 'Fast food pizzas'],
        correctAnswer: 'Fresh flowers, ripe fruits, and burning incense sticks',
        explanation: 'Dẫn chứng: "...place fresh flowers, ripe fruits, and burning incense sticks."'
      },
      {
        id: 'u5_r3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does the sacred ritual of ancestor worship express?',
        options: [
          'Profound gratitude toward parents and ancestors',
          'A desire to show off wealth to neighbors',
          'A modern fashion trend',
          'An obligation to buy flowers'
        ],
        correctAnswer: 'Profound gratitude toward parents and ancestors',
        explanation: 'Dẫn chứng: "This sacred ritual expresses profound gratitude toward parents and grandparents..."'
      },
      {
        id: 'u5_r3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What must visitors do when entering a sacred pagoda?',
        options: [
          'Remove shoes, dress modestly, and speak in soft tones',
          'Shout loudly and run around',
          'Wear beach swimming clothes',
          'Bring loud speakers and play rock music'
        ],
        correctAnswer: 'Remove shoes, dress modestly, and speak in soft tones',
        explanation: 'Dẫn chứng: "...visitors must remove their shoes, dress modestly in clothes with covered shoulders and knees, and speak in soft, respectful tones."'
      },
      {
        id: 'u5_r3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "revered" in paragraph 1 is closest in meaning to:',
        options: ['Deeply respected and honored', 'Dirty and abandoned', 'Broken and old', 'Cheap'],
        correctAnswer: 'Deeply respected and honored',
        explanation: '"Revered" có nghĩa là tôn kính, trang trọng, được sùng kính.'
      },
      {
        id: 'u5_r3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "modestly" describes dressing in a way that is:',
        options: ['Polite, decent, and not revealing', 'Extremely tight and flashy', 'Dirty and wet', 'Loud and shiny'],
        correctAnswer: 'Polite, decent, and not revealing',
        explanation: '"Dress modestly" có nghĩa là ăn mặc kín đáo, lịch sự, đúng mực.'
      },
      {
        id: 'u5_r3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do people pray for when visiting pagodas?',
        options: ['Peace, health, and harmony for family and community', 'Winning car races', 'High scores in video games', 'Cold weather only'],
        correctAnswer: 'Peace, health, and harmony for family and community',
        explanation: 'Dẫn chứng: "They pray for peace, health, and harmony for their beloved families and the entire community."'
      },
      {
        id: 'u5_r3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main idea of this passage?',
        options: [
          'The spiritual values and proper conduct in ancestor worship and pagoda visits in Viet Nam',
          'How to build a modern Buddhist temple with steel',
          'The chemical structure of incense sticks',
          'Shopping in big markets during summer'
        ],
        correctAnswer: 'The spiritual values and proper conduct in ancestor worship and pagoda visits in Viet Nam',
        explanation: 'Bài viết đề cập đến ý nghĩa tâm linh và các phép tắc trang nghiêm khi thờ cúng tổ tiên và đi lễ chùa.'
      }
    ]
  },
  {
    id: 'u5_read_p4',
    title: 'Passage 4: Mid-Autumn Festival (Tet Trung Thu) and Children\'s Customs',
    passageEn: `The Mid-Autumn Festival, celebrated on the fifteenth day of the eighth lunar month, is one of the most delightful cultural festivals for Vietnamese children. Under the enchanting radiance of the full harvest moon, children carry illuminated star-shaped lanterns and fish lanterns, parading through village alleys and neighborhood streets with joyful songs. Energetic lion dances (Mua Lan) accompanied by the rhythmic beat of drums create an exuberant festive atmosphere. Families prepare a special feast with sweet mooncakes, including baked mooncakes (Banh Nuong) and snow-skin mooncakes (Banh Deo), alongside ripe pomelos shaped into playful animals. Children eagerly gather around the fruit tray to partake in the "pha co" ritual (sharing the midnight feast) while listening to legendary folk stories about Uncle Cuoi and the Moon Lady (Chi Hang). The festival fosters family bonding and keeps cherished folklore alive for generations.`,
    passageVi: `Tết Trung Thu, được tổ chức vào ngày rằm tháng 8 âm lịch, là một trong những lễ hội văn hóa thú vị nhất dành cho trẻ em Việt Nam. Dưới ánh sáng lung linh mê hoặc của đêm trăng tròn mùa thu, trẻ em rước những chiếc đèn ông sao và đèn cá chép thắp sáng, diễu hành qua các ngõ làng và đường phố với những bài ca vui tươi. Các màn múa Lân tràn đầy năng lượng cùng tiếng trống rộn ràng tạo nên một bầu không khí lễ hội tưng bừng. Các gia đình chuẩn bị một mâm cỗ đặc biệt với những chiếc bánh trung thu ngọt ngào, bao gồm bánh nướng và bánh dẻo, cùng những quả bưởi chín mọng được tỉa thành hình các con vật ngộ nghĩnh. Trẻ em háo hức quây quần bên mâm cỗ để cùng nhau "phá cỗ" trông trăng trong khi lắng nghe những câu chuyện cổ tích huyền thoại về chú Cuội và chị Hằng. Lễ hội thắt chặt tình cảm gia đình và gìn giữ văn hóa dân gian quý báu cho muôn đời sau.`,
    wordCount: 156,
    questions: [
      {
        id: 'u5_r4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'When is the Mid-Autumn Festival celebrated according to the lunar calendar?',
        options: ['On the fifteenth day of the eighth lunar month', 'On the first day of the first lunar month', 'In the middle of winter', 'On May Day'],
        correctAnswer: 'On the fifteenth day of the eighth lunar month',
        explanation: 'Dẫn chứng: "...celebrated on the fifteenth day of the eighth lunar month..."'
      },
      {
        id: 'u5_r4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What kind of lanterns do children carry in the parade under the full moon?',
        options: ['Star-shaped lanterns and fish lanterns', 'Flashlights from smartphones only', 'Heavy metal streetlamps', 'Electric car headlights'],
        correctAnswer: 'Star-shaped lanterns and fish lanterns',
        explanation: 'Dẫn chứng: "...children carry illuminated star-shaped lanterns and fish lanterns..."'
      },
      {
        id: 'u5_r4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What energetic performance accompanied by loud drums excites the crowd during Mid-Autumn?',
        options: ['Lion dances (Mua Lan)', 'Ballet dancing', 'Rock guitar solos', 'Gymnastics competitions'],
        correctAnswer: 'Lion dances (Mua Lan)',
        explanation: 'Dẫn chứng: "Energetic lion dances (Mua Lan) accompanied by the rhythmic beat of drums..."'
      },
      {
        id: 'u5_r4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What two main types of mooncakes are prepared for the festival?',
        options: ['Baked mooncakes (Banh Nuong) and snow-skin mooncakes (Banh Deo)', 'Pizzas and hamburgers', 'Ice creams and fruit pies', 'Chung cakes and Day cakes'],
        correctAnswer: 'Baked mooncakes (Banh Nuong) and snow-skin mooncakes (Banh Deo)',
        explanation: 'Dẫn chứng: "...including baked mooncakes (Banh Nuong) and snow-skin mooncakes (Banh Deo)..."'
      },
      {
        id: 'u5_r4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What ritual do children take part in around the fruit tray at midnight?',
        options: ['The "pha co" ritual (sharing the feast)', 'A formal written exam', 'Cooking soup for the entire city', 'A running race'],
        correctAnswer: 'The "pha co" ritual (sharing the feast)',
        explanation: 'Dẫn chứng: "Children eagerly gather around the fruit tray to partake in the \'pha co\' ritual..."'
      },
      {
        id: 'u5_r4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which legendary folklore characters are associated with the Mid-Autumn Festival?',
        options: ['Uncle Cuoi and the Moon Lady (Chi Hang)', 'Santa Claus and elves', 'Robin Hood and kings', 'Hercules and dragons'],
        correctAnswer: 'Uncle Cuoi and the Moon Lady (Chi Hang)',
        explanation: 'Dẫn chứng: "...listening to legendary folk stories about Uncle Cuoi and the Moon Lady (Chi Hang)."'
      },
      {
        id: 'u5_r4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "exuberant" in paragraph 1 is closest in meaning to:',
        options: ['Filled with lively energy and excitement', 'Quiet and sleepy', 'Dangerous and scary', 'Cold and boring'],
        correctAnswer: 'Filled with lively energy and excitement',
        explanation: '"Exuberant" có nghĩa là tưng bừng, tràn đầy năng lượng và hào hứng.'
      },
      {
        id: 'u5_r4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "fosters" in the concluding sentence means:',
        options: ['Encourages and strengthens', 'Stops and breaks', 'Hides away', 'Forgets'],
        correctAnswer: 'Encourages and strengthens',
        explanation: '"Fosters" có nghĩa là bồi đắp, nuôi dưỡng, thắt chặt thêm.'
      },
      {
        id: 'u5_r4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What fruit is frequently carved into fun animal shapes on the Mid-Autumn tray?',
        options: ['Ripe pomelos (Bưởi)', 'Apples only', 'Watermelons only', 'Bananas only'],
        correctAnswer: 'Ripe pomelos (Bưởi)',
        explanation: 'Dẫn chứng: "...alongside ripe pomelos shaped into playful animals."'
      },
      {
        id: 'u5_r4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main purpose of the Mid-Autumn Festival according to the text?',
        options: [
          'Bringing joy to children, fostering family bonding, and preserving folklore',
          'Selling expensive lanterns for profit',
          'Staying up all night to watch TV',
          'Testing students\' knowledge of astronomy'
        ],
        correctAnswer: 'Bringing joy to children, fostering family bonding, and preserving folklore',
        explanation: 'Bài viết nhấn mạnh giá trị của Tết Trung thu trong việc đem lại niềm vui cho trẻ thơ, gắn kết gia đình và gìn giữ văn hóa dân gian.'
      }
    ]
  },
  {
    id: 'u5_read_p5',
    title: 'Passage 5: The Hung Kings Temple Commemoration Festival',
    passageEn: `Every year on the tenth day of the third lunar month, millions of Vietnamese citizens from all parts of the country and overseas make a solemn pilgrimage to the Hung Kings Temple on Nghia Linh Mountain in Phu Tho province. This national commemoration honors the legendary Hung Kings, who founded the ancient state of Van Lang, establishing the roots of the Vietnamese nation. The festival begins with an elaborate incense-offering ceremony led by state leaders and village elders at Thuong Temple on the mountaintop. Offerings presented to the ancestral kings include square Chung cakes, symbolizing the Earth, and round Day cakes, symbolizing the Sky. Alongside sacred rituals, vibrant folk activities such as bronze drum playing, traditional boat racing, wrestling competitions, and Xoan folk singing performances take place. The festival reinforces the profound national ethos: "When you drink water, remember its source" (Uong nuoc nho nguon).`,
    passageVi: `Hàng năm vào ngày mùng 10 tháng 3 âm lịch, hàng triệu người dân Việt Nam từ khắp mọi miền đất nước và kiều bào nước ngoài lại hành hương trang nghiêm về Đền Hùng trên núi Nghĩa Lĩnh, tỉnh Phú Thọ. Ngày quốc lễ này tôn vinh các vị Vua Hùng huyền thoại, những người đã có công dựng nên nhà nước Văn Lang cổ đại, đặt nền móng cho dân tộc Việt Nam. Lễ hội bắt đầu bằng nghi lễ dâng hương long trọng do các nhà lãnh đạo và các bậc bô lão chủ trì tại Đền Thượng trên đỉnh núi. Các lễ vật dâng lên các vị Vua Hùng bao gồm bánh chưng vuông tượng trưng cho Đất và bánh giầy tròn tượng trưng cho Trời. Cùng với các nghi lễ thiêng liêng, nhiều hoạt động dân gian sôi nổi như đánh trống đồng, đua thuyền truyền thống, thi đấu vật và hát Xoan được tổ chức. Lễ hội khắc sâu đạo lý thiêng liêng của dân tộc: "Uống nước nhớ nguồn".`,
    wordCount: 167,
    questions: [
      {
        id: 'u5_r5_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'On which lunar date is the Hung Kings Temple Festival commemorated annually?',
        options: [
          'On the tenth day of the third lunar month',
          'On the first day of the first lunar month',
          'On the fifteenth day of the eighth lunar month',
          'On December 31st'
        ],
        correctAnswer: 'On the tenth day of the third lunar month',
        explanation: 'Dẫn chứng: "Every year on the tenth day of the third lunar month..."'
      },
      {
        id: 'u5_r5_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where is the historic Hung Kings Temple situated?',
        options: ['On Nghia Linh Mountain in Phu Tho province', 'In Ba Dinh Square in Hanoi', 'On Son Tra peninsula in Da Nang', 'In the Mekong Delta'],
        correctAnswer: 'On Nghia Linh Mountain in Phu Tho province',
        explanation: 'Dẫn chứng: "...to the Hung Kings Temple on Nghia Linh Mountain in Phu Tho province."'
      },
      {
        id: 'u5_r5_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who did the Hung Kings establish the roots of by founding which ancient state?',
        options: ['The ancient state of Van Lang', 'The Roman Empire', 'The Kingdom of Siam', 'The state of Joseon'],
        correctAnswer: 'The ancient state of Van Lang',
        explanation: 'Dẫn chứng: "...who founded the ancient state of Van Lang, establishing the roots of the Vietnamese nation."'
      },
      {
        id: 'u5_r5_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do the square Chung cake and round Day cake symbolize in traditional belief?',
        options: [
          'Chung cake symbolizes the Earth; Day cake symbolizes the Sky',
          'Chung cake symbolizes water; Day cake symbolizes fire',
          'Chung cake symbolizes winter; Day cake symbolizes summer',
          'Both symbolize gold coins'
        ],
        correctAnswer: 'Chung cake symbolizes the Earth; Day cake symbolizes the Sky',
        explanation: 'Dẫn chứng: "...square Chung cakes, symbolizing the Earth, and round Day cakes, symbolizing the Sky."'
      },
      {
        id: 'u5_r5_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where does the main incense-offering ceremony take place on the mountain?',
        options: ['At Thuong Temple on the mountaintop', 'Inside an underground tunnel', 'At a modern railway station', 'On a floating ship'],
        correctAnswer: 'At Thuong Temple on the mountaintop',
        explanation: 'Dẫn chứng: "...ceremony led by state leaders and village elders at Thuong Temple on the mountaintop."'
      },
      {
        id: 'u5_r5_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What traditional folk singing genre recognized by UNESCO is performed during the festival?',
        options: ['Xoan folk singing (Hát Xoan)', 'Rap singing', 'Opera singing', 'Rock and roll'],
        correctAnswer: 'Xoan folk singing (Hát Xoan)',
        explanation: 'Dẫn chứng: "...and Xoan folk singing performances take place."'
      },
      {
        id: 'u5_r5_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "pilgrimage" in the opening paragraph refers to:',
        options: [
          'A journey to a sacred or historic religious site',
          'A business shopping trip to the mall',
          'A vacation on a luxury beach',
          'A daily bus ride to work'
        ],
        correctAnswer: 'A journey to a sacred or historic religious site',
        explanation: '"Pilgrimage" có nghĩa là cuộc hành hương về chốn linh thiêng / cội nguồn.'
      },
      {
        id: 'u5_r5_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The phrase "When you drink water, remember its source" teaches people to:',
        options: [
          'Show gratitude and respect to ancestors and historical origins',
          'Drink pure bottled water only',
          'Build water dams across rivers',
          'Never share water with others'
        ],
        correctAnswer: 'Show gratitude and respect to ancestors and historical origins',
        explanation: 'Đạo lý "Uống nước nhớ nguồn" răn dạy lòng biết ơn cội nguồn, tổ tiên và thế hệ đi trước.'
      },
      {
        id: 'u5_r5_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which folk sporting competitions take place during the festival?',
        options: ['Traditional boat racing and wrestling competitions', 'Formula 1 motor racing', 'Ice hockey and skiing', 'Golf tournaments'],
        correctAnswer: 'Traditional boat racing and wrestling competitions',
        explanation: 'Dẫn chứng: "...traditional boat racing, wrestling competitions, and Xoan folk singing..."'
      },
      {
        id: 'u5_r5_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the overarching significance of the Hung Kings Commemoration Festival?',
        options: [
          'Uniting the Vietnamese nation and remembering ancestral origins and national founders',
          'Introducing foreign fast food chains',
          'Practicing driving cars up mountain slopes',
          'Selling tickets for amusement parks'
        ],
        correctAnswer: 'Uniting the Vietnamese nation and remembering ancestral origins and national founders',
        explanation: 'Ý nghĩa to lớn của Giỗ Tổ Hùng Vương là gắn kết khối đại đoàn kết dân tộc và hướng về cội nguồn dựng nước.'
      }
    ]
  }
];
