import { Question } from '../../types';

export interface ReadingPassageOption {
  id: string;
  title: string;
  passageEn: string;
  passageVi: string;
  wordCount: number;
  questions: Question[];
}

export const UNIT_6_READING_PASSAGES: ReadingPassageOption[] = [
  {
    id: 'u6_read_p1',
    title: 'Passage 1: Nomadic Lifestyles Across the Mongolian Steppes',
    passageEn: `For thousands of years, nomadic pastoralists on the vast Mongolian steppes have preserved a lifestyle intimately attuned to nature and the rhythm of the four seasons. Nomads rely entirely on their five main herds of livestock: horses, cattle, camels, sheep, and goats, which provide them with nutritious dairy products, wool, leather, and meat. Because grass pasture becomes scarce after prolonged grazing and harsh winters freeze the land, nomadic families dismantle their circular felt tents, called yurts or gers, several times a year and migrate to fresh pastures. A traditional ger can be completely taken down and packed onto camels or trucks within two hours. Nomadic children learn to ride horses bareback across open valleys almost as soon as they learn to walk, developing an enduring bond with their animals. If severe winter snowstorms (known as dzuds) strike the steppes, herders must work tirelessly around the clock to protect their herds from extreme freezing temperatures.`,
    passageVi: `Trong hàng ngàn năm qua, những người du mục chăn thả trên các thảo nguyên Mông Cổ bao la đã gìn giữ một lối sống gắn bó mật thiết với thiên nhiên và nhịp điệu của bốn mùa. Người du mục phụ thuộc hoàn toàn vào năm đàn gia súc chính: ngựa, bò, lạc đà, cừu và dê - những loài cung cấp cho họ các sản phẩm bơ sữa bổ dưỡng, len, da và thịt. Bởi vì các đồng cỏ trở nên khan hiếm sau thời gian dài chăn thả và những mùa đông khắc nghiệt làm đóng băng mặt đất, các gia đình du mục tháo dỡ những túp lều tròn bằng nỉ, gọi là lều yurt hay ger, vài lần mỗi năm và di cư đến những vùng đồng cỏ mới tươi tốt. Một chiếc lều ger truyền thống có thể được tháo dỡ hoàn toàn và xếp gọn lên lưng lạc đà hoặc xe tải chỉ trong vòng hai giờ. Trẻ em du mục học cưỡi ngựa không cần yên trên những thung lũng rộng lớn gần như ngay khi các em biết đi, hình thành một mối gắn kết bền chặt với loài vật. Nếu những trận bão tuyết mùa đông khắc nghiệt (gọi là dzud) ập xuống thảo nguyên, những người chăn gia súc phải làm việc không biết mệt mỏi suốt ngày đêm để bảo vệ đàn vật nuôi khỏi nhiệt độ băng giá cực độ.`,
    wordCount: 168,
    questions: [
      {
        id: 'u6_r1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What kind of lifestyle do Mongolian pastoralists lead according to the passage?',
        options: ['A nomadic lifestyle attuned to nature and the four seasons', 'A modern factory worker lifestyle', 'A high-rise apartment lifestyle', 'An ocean fisherman lifestyle'],
        correctAnswer: 'A nomadic lifestyle attuned to nature and the four seasons',
        explanation: 'Dẫn chứng: "...nomadic pastoralists on the vast Mongolian steppes have preserved a lifestyle intimately attuned to nature..."'
      },
      {
        id: 'u6_r1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What are the five main types of livestock raised by Mongolian nomads?',
        options: ['Horses, cattle, camels, sheep, and goats', 'Dogs, cats, rabbits, chickens, and ducks', 'Lions, tigers, bears, wolves, and foxes', 'Elephants, giraffes, zebras, monkeys, and deer'],
        correctAnswer: 'Horses, cattle, camels, sheep, and goats',
        explanation: 'Dẫn chứng: "...five main herds of livestock: horses, cattle, camels, sheep, and goats..."'
      },
      {
        id: 'u6_r1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the traditional circular felt tent used by nomads called?',
        options: ['A yurt or ger', 'A skyscraper', 'A brick cottage', 'A wooden cabin'],
        correctAnswer: 'A yurt or ger',
        explanation: 'Dẫn chứng: "...circular felt tents, called yurts or gers..."'
      },
      {
        id: 'u6_r1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do nomadic families migrate several times a year?',
        options: [
          'Because grass pastures become scarce and to find fresh grazing land',
          'To go shopping in modern department stores',
          'To attend university lectures in capital cities',
          'Because they dislike staying outdoors'
        ],
        correctAnswer: 'Because grass pastures become scarce and to find fresh grazing land',
        explanation: 'Dẫn chứng: "Because grass pasture becomes scarce after prolonged grazing... migrate to fresh pastures."'
      },
      {
        id: 'u6_r1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How quickly can a traditional ger be taken down and packed?',
        options: ['Within two hours', 'In two weeks', 'In two minutes', 'It takes one full year'],
        correctAnswer: 'Within two hours',
        explanation: 'Dẫn chứng: "A traditional ger can be completely taken down and packed... within two hours."'
      },
      {
        id: 'u6_r1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What special skill do nomadic children learn very early in their childhood?',
        options: ['Riding horses bareback across valleys', 'Operating supercomputers', 'Driving luxury racing cars', 'Playing the piano in orchestras'],
        correctAnswer: 'Riding horses bareback across valleys',
        explanation: 'Dẫn chứng: "Nomadic children learn to ride horses bareback across open valleys almost as soon as they learn to walk..."'
      },
      {
        id: 'u6_r1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What are "dzuds" on the Mongolian steppes?',
        options: ['Severe winter snowstorms with extreme freezing cold', 'Warm tropical rain showers', 'Earthquakes under the sea', 'Desert sandstorms in summer'],
        correctAnswer: 'Severe winter snowstorms with extreme freezing cold',
        explanation: 'Dẫn chứng: "...severe winter snowstorms (known as dzuds)..."'
      },
      {
        id: 'u6_r1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which First Conditional sentence matches the herders\' situation?',
        options: [
          'If severe winter storms strike, herders will work tirelessly to protect their animals.',
          'If herders worked, the animals will die.',
          'Unless herders sleep, animals freeze.',
          'If they are nomads, they never move.'
        ],
        correctAnswer: 'If severe winter storms strike, herders will work tirelessly to protect their animals.',
        explanation: 'Câu điều kiện loại 1: If + hiện tại đơn, tương lai đơn.'
      },
      {
        id: 'u6_r1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "scarce" in paragraph 1 is closest in meaning to:',
        options: ['Hard to find and in short supply', 'Abundant and unlimited', 'Wet and warm', 'Heavy'],
        correctAnswer: 'Hard to find and in short supply',
        explanation: '"Scarce" có nghĩa là khan hiếm, không đủ dùng.'
      },
      {
        id: 'u6_r1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of this passage?',
        options: [
          'The traditional nomadic way of life on the Mongolian steppes',
          'How to build concrete houses in modern cities',
          'The development of subway trains in Asia',
          'Modern shopping trends in Europe'
        ],
        correctAnswer: 'The traditional nomadic way of life on the Mongolian steppes',
        explanation: 'Bài đọc mô tả lối sống du mục truyền thống của người chăn gia súc trên thảo nguyên Mông Cổ.'
      }
    ]
  },
  {
    id: 'u6_read_p2',
    title: 'Passage 2: The Modern Digital Nomad Lifestyle',
    passageEn: `In the twenty-first century, rapid advancements in digital communication, cloud computing, and portable technology have given rise to a new global lifestyle: digital nomads. Digital nomads are professionals who use laptops, smartphones, and wireless internet connections to work remotely from anywhere in the world while continuously traveling. Instead of being bound to a conventional corporate office or commuter schedule, a digital nomad can design software on a tropical beach in Bali, write marketing articles in a mountain café in Da Lat, or manage online stores from a historic city in Europe. This flexible lifestyle offers tremendous freedom, opportunities to immerse oneself in diverse cultures, and personal independence. However, digital nomads also face notable challenges, including irregular work hours, unstable internet connections in remote areas, occasional loneliness, and the constant need to adapt to new environments. If a remote worker manages their time effectively, they will achieve a fulfilling balance between career productivity and adventure.`,
    passageVi: `Trong thế kỷ hai mươi mốt, những tiến bộ vượt bậc trong công nghệ liên lạc kỹ thuật số, điện toán đám mây và thiết bị di động đã khai sinh một lối sống toàn cầu mới: dân du mục kỹ thuật số (digital nomads). Digital nomads là những chuyên gia sử dụng máy tính xách tay, điện thoại thông minh và kết nối internet không dây để làm việc từ xa từ bất kỳ đâu trên thế giới trong khi liên tục đi du lịch. Thay vì bị ràng buộc vào một văn phòng công ty truyền thống hay lịch trình đi làm hàng ngày, một người du mục kỹ thuật số có thể thiết kế phần mềm trên bãi biển nhiệt đới ở Bali, viết bài tiếp thị tại một quán cà phê trên núi ở Đà Lạt, hoặc quản lý các cửa hàng trực tuyến từ một thành phố cổ kính ở châu Âu. Lối sống linh hoạt này mang lại sự tự do to lớn, cơ hội hòa mình vào các nền văn hóa đa dạng và sự độc lập cá nhân. Tuy nhiên, họ cũng đối mặt với những thách thức đáng kể, bao gồm giờ làm việc không cố định, đường truyền internet không ổn định ở vùng xa, sự cô đơn đôi khi xuất hiện và nhu cầu liên tục phải thích nghi với môi trường mới. Nếu một người làm việc từ xa quản lý thời gian hiệu quả, họ sẽ đạt được sự cân bằng trọn vẹn giữa hiệu suất công việc và sự phiêu lưu.`,
    wordCount: 169,
    questions: [
      {
        id: 'u6_r2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who are "digital nomads" according to the passage?',
        options: [
          'Professionals who work remotely using portable technology while traveling the world',
          'Nomads who herd sheep across mountain steppes with horses',
          'Factory workers who operate heavy industrial machinery daily',
          'Tourists who never work on their trips'
        ],
        correctAnswer: 'Professionals who work remotely using portable technology while traveling the world',
        explanation: 'Dẫn chứng: "Digital nomads are professionals who use laptops, smartphones, and wireless internet connections to work remotely... while continuously traveling."'
      },
      {
        id: 'u6_r2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What essential tools do digital nomads rely on to perform their jobs remotely?',
        options: ['Laptops, smartphones, and wireless internet', 'Heavy paper ledgers and typewriters', 'Farm tractors and shovels', 'Subway tickets only'],
        correctAnswer: 'Laptops, smartphones, and wireless internet',
        explanation: 'Dẫn chứng: "...use laptops, smartphones, and wireless internet connections..."'
      },
      {
        id: 'u6_r2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What major advantage does the digital nomad lifestyle provide?',
        options: [
          'Tremendous freedom, cultural immersion, and personal independence',
          'A fixed 9-to-5 desk cubicle in one city forever',
          'Free hotel rooms paid for by governments',
          'Zero responsibility to finish work projects'
        ],
        correctAnswer: 'Tremendous freedom, cultural immersion, and personal independence',
        explanation: 'Dẫn chứng: "This flexible lifestyle offers tremendous freedom, opportunities to immerse oneself in diverse cultures, and personal independence."'
      },
      {
        id: 'u6_r2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What are some key challenges faced by digital nomads?',
        options: [
          'Irregular work hours, unstable internet, loneliness, and constant adaptation',
          'Having too many boss meetings in person',
          'Never being allowed to use laptops',
          'Being trapped in traffic jams daily'
        ],
        correctAnswer: 'Irregular work hours, unstable internet, loneliness, and constant adaptation',
        explanation: 'Dẫn chứng: "...irregular work hours, unstable internet connections in remote areas, occasional loneliness, and the constant need to adapt..."'
      },
      {
        id: 'u6_r2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Complete the First Conditional sentence from the text: "If a remote worker manages their time effectively, they ______ a fulfilling balance."',
        options: ['will achieve', 'achieved', 'would achieve', 'achieve'],
        correctAnswer: 'will achieve',
        explanation: 'Cấu trúc câu điều kiện loại 1: If + S + V(hiện tại đơn), S + will + V(nguyên thể).'
      },
      {
        id: 'u6_r2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which Vietnamese city is mentioned as a scenic mountain location for remote work?',
        options: ['Da Lat', 'Can Tho', 'Hai Phong', 'Vung Tau'],
        correctAnswer: 'Da Lat',
        explanation: 'Dẫn chứng: "...write marketing articles in a mountain café in Da Lat..."'
      },
      {
        id: 'u6_r2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "conventional" in paragraph 1 is closest in meaning to:',
        options: ['Traditional and standard', 'Futuristic and robotic', 'Bizarre and abnormal', 'Dangerous'],
        correctAnswer: 'Traditional and standard',
        explanation: '"Conventional" có nghĩa là thông thường, truyền thống theo quy chuẩn.'
      },
      {
        id: 'u6_r2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "immerse" in the text means to:',
        options: ['Deeply involve and engage oneself in something', 'Avoid and escape from', 'Throw away', 'Completely ignore'],
        correctAnswer: 'Deeply involve and engage oneself in something',
        explanation: '"Immerse oneself in diverse cultures" có nghĩa là hòa mình, đắm chìm vào các nền văn hóa.'
      },
      {
        id: 'u6_r2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Unless a digital nomad maintains strong self-discipline, what will happen?',
        options: [
          'They will struggle with deadlines and work-life balance.',
          'They will become rich instantly without working.',
          'They will forget how to use laptops.',
          'They will never need to connect to the internet.'
        ],
        correctAnswer: 'They will struggle with deadlines and work-life balance.',
        explanation: 'Nếu không có tính tự giác và kỷ luật, người làm việc từ xa sẽ gặp khó khăn với thời hạn và cân bằng cuộc sống.'
      },
      {
        id: 'u6_r2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main purpose of this passage?',
        options: [
          'To introduce the digital nomad lifestyle, highlighting its perks and practical challenges',
          'To convince everyone to stop using smartphones',
          'To explain how to repair computer motherboards',
          'To promote airline ticket sales'
        ],
        correctAnswer: 'To introduce the digital nomad lifestyle, highlighting its perks and practical challenges',
        explanation: 'Bài viết phân tích lối sống làm việc từ xa kết hợp du lịch (digital nomad), nêu cả ưu điểm và thử thách.'
      }
    ]
  },
  {
    id: 'u6_read_p3',
    title: 'Passage 3: The Eco-Friendly Zero-Waste Lifestyle',
    passageEn: `In response to rising environmental pollution and plastic waste in oceans, more people across the globe are embracing a zero-waste, eco-friendly lifestyle. The core philosophy of this sustainable way of living centers around the "5 Rs": Refuse single-use plastics, Reduce unnecessary consumption, Reuse existing items, Recycle materials properly, and Rot (compost) organic food scraps. Zero-waste practitioners carry reusable canvas tote bags to grocery markets, drink from stainless steel thermal water bottles, and purchase bulk grains in glass jars to eliminate plastic packaging. In their kitchens, they turn leftover vegetable peelings and fruit skins into rich organic fertilizer for home gardens instead of sending them to landfills. If every citizen makes small daily adjustments to their consumption habits, our communities will significantly lower carbon emissions and protect biodiversity for future generations. Living sustainably is not about perfection; it is about making conscious, responsible choices every single day.`,
    passageVi: `Trước tình trạng ô nhiễm môi trường gia tăng và rác thải nhựa tràn ngập đại dương, ngày càng có nhiều người trên toàn cầu theo đuổi lối sống không rác thải (zero-waste) và thân thiện với môi trường. Triết lý cốt lõi của lối sống bền vững này xoay quanh nguyên tắc "5R": Từ chối (Refuse) đồ nhựa dùng một lần, Giảm thiểu (Reduce) tiêu dùng không cần thiết, Tái sử dụng (Reuse) các món đồ hiện có, Tái chế (Recycle) vật liệu đúng cách và Ủ phân hữu cơ (Rot/compost) từ rác thực phẩm. Những người theo lối sống zero-waste mang theo túi vải tái sử dụng khi đi chợ, dùng bình giữ nhiệt inox và mua ngũ cốc theo khối lượng lớn trong hũ thủy tinh để loại bỏ bao bì nhựa. Trong nhà bếp, họ biến vỏ rau củ thừa thành phân bón hữu cơ màu mỡ cho khu vườn tại nhà thay vì vứt ra bãi rác. Nếu mỗi công dân thực hiện những điều chỉnh nhỏ hàng ngày trong thói quen tiêu dùng, cộng đồng chúng ta sẽ giảm đáng kể lượng khí thải carbon và bảo vệ đa dạng sinh học cho các thế hệ tương lai. Sống bền vững không phải là sự hoàn hảo; đó là việc đưa ra những lựa chọn có ý thức và trách nhiệm mỗi ngày.`,
    wordCount: 167,
    questions: [
      {
        id: 'u6_r3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What global environmental issue inspired people to adopt an eco-friendly zero-waste lifestyle?',
        options: [
          'Rising environmental pollution and plastic waste in oceans',
          'A shortage of smartphones in big cities',
          'Too many parks being planted',
          'Having too much free time'
        ],
        correctAnswer: 'Rising environmental pollution and plastic waste in oceans',
        explanation: 'Dẫn chứng: "In response to rising environmental pollution and plastic waste in oceans..."'
      },
      {
        id: 'u6_r3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What are the "5 Rs" of the zero-waste philosophy mentioned in the text?',
        options: [
          'Refuse, Reduce, Reuse, Recycle, and Rot (compost)',
          'Read, Run, Rest, Ride, and Race',
          'Request, Refill, Remove, Record, and Reset',
          'Reach, React, Repair, Rent, and Repeat'
        ],
        correctAnswer: 'Refuse, Reduce, Reuse, Recycle, and Rot (compost)',
        explanation: 'Dẫn chứng: "...the \'5 Rs\': Refuse single-use plastics, Reduce unnecessary consumption, Reuse existing items, Recycle materials properly, and Rot (compost)..."'
      },
      {
        id: 'u6_r3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What everyday items do zero-waste practitioners carry to avoid single-use plastics?',
        options: [
          'Reusable canvas tote bags and stainless steel water bottles',
          'Single-use plastic straws and disposable cups',
          'Plastic shopping bags and disposable forks',
          'Styrofoam boxes and canned sodas'
        ],
        correctAnswer: 'Reusable canvas tote bags and stainless steel water bottles',
        explanation: 'Dẫn chứng: "...carry reusable canvas tote bags to grocery markets, drink from stainless steel thermal water bottles..."'
      },
      {
        id: 'u6_r3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do practitioners do with kitchen vegetable peelings instead of sending them to landfills?',
        options: [
          'Turn them into rich organic compost fertilizer for gardens',
          'Burn them in open plastic bins',
          'Flush them down city drains',
          'Pack them in plastic bags forever'
        ],
        correctAnswer: 'Turn them into rich organic compost fertilizer for gardens',
        explanation: 'Dẫn chứng: "...turn leftover vegetable peelings and fruit skins into rich organic fertilizer for home gardens..."'
      },
      {
        id: 'u6_r3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Complete the First Conditional rule: "If every citizen ______ small daily adjustments, our communities will lower carbon emissions."',
        options: ['makes', 'made', 'will make', 'making'],
        correctAnswer: 'makes',
        explanation: 'Mệnh đề If ở hiện tại đơn (chủ ngữ số ít "every citizen"): "makes".'
      },
      {
        id: 'u6_r3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which sentence with "unless" is equivalent to "If we do not reduce plastic waste, oceans will be polluted"?',
        options: [
          'Unless we reduce plastic waste, oceans will be polluted.',
          'Unless we do not reduce plastic waste, oceans will be clean.',
          'Unless oceans are polluted, we reduce plastic.',
          'If we reduce plastic, oceans will be polluted.'
        ],
        correctAnswer: 'Unless we reduce plastic waste, oceans will be polluted.',
        explanation: '"Unless" = "If... not". Cấu trúc chuẩn: Unless we reduce plastic waste, oceans will be polluted.'
      },
      {
        id: 'u6_r3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "sustainable" describes practices that:',
        options: [
          'Do not damage the environment and can continue long-term',
          'Waste massive natural resources quickly',
          'Cost millions of dollars daily',
          'Create dangerous chemical smoke'
        ],
        correctAnswer: 'Do not damage the environment and can continue long-term',
        explanation: '"Sustainable" có nghĩa là bền vững, thân thiện với môi trường dài hạn.'
      },
      {
        id: 'u6_r3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "biodiversity" in the concluding part refers to:',
        options: [
          'The variety of plant and animal life in a habitat or the world',
          'The number of cars in a city',
          'The speed of internet connections',
          'The price of electricity'
        ],
        correctAnswer: 'The variety of plant and animal life in a habitat or the world',
        explanation: '"Biodiversity" là sự đa dạng sinh học của các loài động thực vật.'
      },
      {
        id: 'u6_r3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does the author conclude about living sustainably at the end of the text?',
        options: [
          'It is about making conscious, responsible choices every day, not about perfection',
          'It is impossible for ordinary people to do anything',
          'Only scientists in laboratories can save the planet',
          'It requires spending all your money'
        ],
        correctAnswer: 'It is about making conscious, responsible choices every day, not about perfection',
        explanation: 'Dẫn chứng: "Living sustainably is not about perfection; it is about making conscious, responsible choices every single day."'
      },
      {
        id: 'u6_r3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main theme of this passage?',
        options: [
          'Understanding and adopting practical steps for an eco-friendly zero-waste lifestyle',
          'How to open a large shopping mall in town',
          'The history of plastic manufacturing machines',
          'Cooking soup with imported canned food'
        ],
        correctAnswer: 'Understanding and adopting practical steps for an eco-friendly zero-waste lifestyle',
        explanation: 'Bài viết truyền tải thông điệp và các hành động cụ thể để xây dựng lối sống xanh, giảm thiểu rác thải.'
      }
    ]
  },
  {
    id: 'u6_read_p4',
    title: 'Passage 4: Rural Village Life vs Busy Megacity Routine',
    passageEn: `There is a profound contrast between the tranquil rhythms of rural village life and the fast-paced, high-pressure routine of a modern megacity. In peaceful rural hamlets, people wake up early to the soothing sounds of birdsong and gentle morning breezes. Villagers enjoy fresh air, eat wholesome vegetables grown in their own backyard gardens, and foster close-knit neighborly relationships where everyone knows and assists one another. The pace of life is relaxed and unhurried. In contrast, urban dwellers in bustling metropolises navigate crowded subway trains, endure noisy traffic congestion, and frequently work late into the night beneath fluorescent office lights. However, city living provides immense advantages, such as world-class healthcare, prestigious universities, thriving job opportunities, and rich entertainment centers. If urbanites feel overwhelmed by chronic stress, they will often travel to the countryside on weekends to recharge their mental well-being in serene nature.`,
    passageVi: `Có một sự tương phản sâu sắc giữa nhịp sống thanh bình của làng quê nông thôn và nhịp sống hối hả, áp lực cao của một siêu đô thị hiện đại. Tại các thôn xóm làng quê yên ả, mọi người thức dậy sớm trong tiếng chim hót êm dịu và làn gió sớm mai mát lành. Dân làng tận hưởng bầu không khí trong lành, ăn rau sạch tự trồng trong vườn nhà và xây dựng mối quan hệ xóm giềng gắn bó thân thiết, nơi mọi người đều quen biết và sẵn sàng giúp đỡ lẫn nhau. Nhịp sống rất thư thái và không vội vã. Ngược lại, những người sống ở các đô thị nhộn nhịp phải chen chúc trên các chuyến tàu điện ngầm đông đúc, chịu đựng cảnh tắc đường ồn ào và thường xuyên làm việc đến tận khuya dưới ánh đèn văn phòng. Tuy nhiên, cuộc sống thành thị cũng mang lại những lợi thế to lớn, như hệ thống y tế đẳng cấp, các trường đại học danh tiếng, cơ hội việc làm phong phú và các trung tâm giải trí đa dạng. Nếu người thành phố cảm thấy quá tải vì căng thẳng kéo dài, họ sẽ thường về vùng nông thôn vào cuối tuần để tái tạo năng lượng tinh thần giữa thiên nhiên thanh bình.`,
    wordCount: 161,
    questions: [
      {
        id: 'u6_r4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What characterizes rural village mornings according to the passage?',
        options: [
          'Soothing sounds of birdsong, gentle morning breezes, and fresh air',
          'Loud car horns and bumper-to-bumper traffic jams',
          'Rushing to crowded underground subway trains',
          'Flashing neon lights and blaring sirens'
        ],
        correctAnswer: 'Soothing sounds of birdsong, gentle morning breezes, and fresh air',
        explanation: 'Dẫn chứng: "...wake up early to the soothing sounds of birdsong and gentle morning breezes. Villagers enjoy fresh air..."'
      },
      {
        id: 'u6_r4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How are neighborly relationships described in rural villages?',
        options: [
          'Close-knit relationships where people know and help one another',
          'Cold and distant where nobody talks to neighbors',
          'Competitive and hostile',
          'Strictly commercial through mobile apps'
        ],
        correctAnswer: 'Close-knit relationships where people know and help one another',
        explanation: 'Dẫn chứng: "...foster close-knit neighborly relationships where everyone knows and assists one another."'
      },
      {
        id: 'u6_r4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What daily challenges do city dwellers commonly face?',
        options: [
          'Crowded subways, traffic congestion, and late office hours',
          'Having too much free time to fish in clean rivers',
          'Picking vegetables in organic gardens daily',
          'Sleeping in complete silence all day'
        ],
        correctAnswer: 'Crowded subways, traffic congestion, and late office hours',
        explanation: 'Dẫn chứng: "...navigate crowded subway trains, endure noisy traffic congestion, and frequently work late into the night..."'
      },
      {
        id: 'u6_r4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What distinct advantages does modern city living provide?',
        options: [
          'World-class healthcare, prestigious universities, jobs, and entertainment',
          'Completely free housing and zero electric bills',
          'Zero traffic and completely empty streets',
          'Endless farm fields for raising horses'
        ],
        correctAnswer: 'World-class healthcare, prestigious universities, jobs, and entertainment',
        explanation: 'Dẫn chứng: "...provides immense advantages, such as world-class healthcare, prestigious universities, thriving job opportunities, and rich entertainment..."'
      },
      {
        id: 'u6_r4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Complete the First Conditional sentence: "If urbanites feel overwhelmed, they ______ to the countryside on weekends."',
        options: ['will travel', 'travels', 'would travel', 'traveling'],
        correctAnswer: 'will travel',
        explanation: 'Mệnh đề chính của câu điều kiện loại 1 dùng: "will + V".'
      },
      {
        id: 'u6_r4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The phrase "close-knit" in paragraph 1 means:',
        options: ['Bound together by strong relationships and mutual support', 'Separated by high brick walls', 'Very loosely connected', 'Made of cheap knitting wool'],
        correctAnswer: 'Bound together by strong relationships and mutual support',
        explanation: '"Close-knit" có nghĩa là gắn bó khăng khít, đoàn kết hỗ trợ nhau.'
      },
      {
        id: 'u6_r4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "serene" in the final sentence is closest in meaning to:',
        options: ['Peaceful, calm, and untroubled', 'Chaotic and frightening', 'Extremely noisy', 'Dirty and dark'],
        correctAnswer: 'Peaceful, calm, and untroubled',
        explanation: '"Serene nature" có nghĩa là thiên nhiên thanh bình, tĩnh lặng.'
      },
      {
        id: 'u6_r4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which sentence correctly uses "unless" to describe health?',
        options: [
          'Unless you take time to rest, you will suffer from chronic stress.',
          'Unless you take time to rest, you won\'t be tired.',
          'If you take time to rest, you will suffer from stress.',
          'Unless stress attacks, you will never sleep.'
        ],
        correctAnswer: 'Unless you take time to rest, you will suffer from chronic stress.',
        explanation: '"Unless you take time to rest..." nghĩa là "Nếu bạn không dành thời gian nghỉ ngơi, bạn sẽ bị căng thẳng kéo dài."'
      },
      {
        id: 'u6_r4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do city people escape to the countryside on weekends?',
        options: [
          'To recharge their mental well-being in peaceful nature',
          'To buy heavy machinery for factories',
          'To attend city office meetings',
          'To drive on crowded highways'
        ],
        correctAnswer: 'To recharge their mental well-being in peaceful nature',
        explanation: 'Dẫn chứng: "...travel to the countryside on weekends to recharge their mental well-being in serene nature."'
      },
      {
        id: 'u6_r4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main idea of this passage?',
        options: [
          'Contrasting the peaceful pace of rural life with the convenience and pressure of modern city living',
          'Explaining how subway train engines operate',
          'How to grow cabbage in home gardens',
          'The architecture of ancient European castles'
        ],
        correctAnswer: 'Contrasting the peaceful pace of rural life with the convenience and pressure of modern city living',
        explanation: 'Bài đọc so sánh sự khác biệt, ưu và nhược điểm giữa lối sống làng quê thanh bình và nhịp sống đô thị hiện đại.'
      }
    ]
  },
  {
    id: 'u6_read_p5',
    title: 'Passage 5: Healthy Active Lifestyles and Daily Wellness Habits',
    passageEn: `Adopting a healthy, balanced lifestyle is essential for sustaining physical fitness, mental sharpness, and emotional well-being throughout life. In today's digital era, many individuals spend long hours sitting sedentary in front of computer monitors and smartphone screens, leading to poor posture, fatigue, and elevated stress levels. Health experts emphasize that cultivating simple daily habits can dramatically transform overall vitality. Engaging in at least thirty minutes of moderate physical exercise every day—such as brisk walking, cycling, swimming, or yoga—boosts cardiovascular stamina and releases uplifting endorphins. Furthermore, nourishing the body with balanced meals rich in fresh vegetables, whole grains, and lean proteins while drinking sufficient pure water provides sustained energy. Getting seven to eight hours of sound sleep each night enables cellular recovery and mental clarity. If you prioritize daily wellness habits consistently, you will build robust immunity against illnesses and enjoy a high quality of life.`,
    passageVi: `Theo đuổi một lối sống lành mạnh và cân bằng là điều thiết yếu để duy trì thể lực, sự minh mẫn và sức khỏe tinh thần trong suốt cuộc đời. Trong kỷ nguyên số ngày nay, nhiều người dành hàng giờ ngồi thụ động trước màn hình máy tính và điện thoại, dẫn đến tư thế xấu, mệt mỏi và gia tăng mức độ căng thẳng. Các chuyên gia y tế nhấn mạnh rằng việc bồi đắp những thói quen nhỏ hàng ngày có thể biến đổi ngoạn mục nguồn sinh lực tổng thể. Tham gia ít nhất ba mươi phút vận động thể chất vừa phải mỗi ngày—chẳng hạn như đi bộ nhanh, đạp xe, bơi lội hoặc tập yoga—sẽ tăng cường sức bền tim mạch và giải phóng hormone hạnh phúc endorphin. Hơn nữa, việc nuôi dưỡng cơ thể bằng các bữa ăn cân bằng giàu rau xanh, ngũ cốc nguyên hạt và protein nạc kết hợp uống đủ nước lọc sẽ cung cấp năng lượng bền bỉ. Ngủ đủ bảy đến tám tiếng mỗi đêm giúp phục hồi tế bào và tăng cường sự minh mẫn. Nếu bạn kiên trì ưu tiên các thói quen chăm sóc sức khỏe hàng ngày, bạn sẽ xây dựng được hệ miễn dịch vững chắc chống lại bệnh tật và tận hưởng chất lượng cuộc sống tuyệt vời.`,
    wordCount: 164,
    questions: [
      {
        id: 'u6_r5_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What negative consequences can sitting sedentary for long hours cause?',
        options: [
          'Poor posture, fatigue, and elevated stress levels',
          'Extreme physical strength and agility',
          'Increased eyesight clarity',
          'Zero tiredness forever'
        ],
        correctAnswer: 'Poor posture, fatigue, and elevated stress levels',
        explanation: 'Dẫn chứng: "...leading to poor posture, fatigue, and elevated stress levels."'
      },
      {
        id: 'u6_r5_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How much physical exercise do health experts recommend per day?',
        options: ['At least 30 minutes of moderate exercise', 'Ten continuous hours without stopping', 'Only one minute per week', 'Zero minutes'],
        correctAnswer: 'At least 30 minutes of moderate exercise',
        explanation: 'Dẫn chứng: "Engaging in at least thirty minutes of moderate physical exercise every day..."'
      },
      {
        id: 'u6_r5_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What types of moderate exercise are listed in the passage?',
        options: ['Brisk walking, cycling, swimming, or yoga', 'Playing video games with fingers', 'Watching action movies', 'Sleeping in an armchair'],
        correctAnswer: 'Brisk walking, cycling, swimming, or yoga',
        explanation: 'Dẫn chứng: "...such as brisk walking, cycling, swimming, or yoga..."'
      },
      {
        id: 'u6_r5_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What types of foods should a balanced nutritious diet include?',
        options: [
          'Fresh vegetables, whole grains, and lean proteins',
          'Salty chips, sweet candies, and sugary soft drinks only',
          'Deep-fried junk foods exclusively',
          'Fast food burgers for all three meals'
        ],
        correctAnswer: 'Fresh vegetables, whole grains, and lean proteins',
        explanation: 'Dẫn chứng: "...meals rich in fresh vegetables, whole grains, and lean proteins..."'
      },
      {
        id: 'u6_r5_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How many hours of sound sleep are recommended for cellular recovery and mental clarity?',
        options: ['Seven to eight hours each night', 'Two hours only', 'Fifteen hours during the day', 'Zero hours'],
        correctAnswer: 'Seven to eight hours each night',
        explanation: 'Dẫn chứng: "Getting seven to eight hours of sound sleep each night enables cellular recovery and mental clarity."'
      },
      {
        id: 'u6_r5_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Complete the First Conditional rule: "If you ______ daily wellness habits consistently, you will build robust immunity."',
        options: ['prioritize', 'prioritized', 'will prioritize', 'prioritizing'],
        correctAnswer: 'prioritize',
        explanation: 'Mệnh đề If ở hiện tại đơn (chủ ngữ "you"): "prioritize".'
      },
      {
        id: 'u6_r5_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "sedentary" in paragraph 1 describes a lifestyle that involves:',
        options: ['Sitting down a lot with little or no physical activity', 'Running marathons every day', 'Climbing high mountains', 'Swimming across lakes'],
        correctAnswer: 'Sitting down a lot with little or no physical activity',
        explanation: '"Sedentary" có nghĩa là ít vận động, ngồi nhiều một chỗ.'
      },
      {
        id: 'u6_r5_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "vitality" in the passage refers to:',
        options: ['Physical and mental energy, strength, and life force', 'The price of gym tickets', 'The weight of a barbell', 'The speed of running shoes'],
        correctAnswer: 'Physical and mental energy, strength, and life force',
        explanation: '"Vitality" có nghĩa là sinh lực, sức sống, sự sung mãn về thể chất lẫn tinh thần.'
      },
      {
        id: 'u6_r5_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Unless a person exercises regularly and eats well, what will happen?',
        options: [
          'They will easily feel fatigued and face health risks.',
          'They will automatically win sports medals.',
          'They will never need to sleep.',
          'Their body will become invincible.'
        ],
        correctAnswer: 'They will easily feel fatigued and face health risks.',
        explanation: 'Nếu không rèn luyện và ăn uống lành mạnh, cơ thể sẽ suy giảm sức đề kháng và mệt mỏi.'
      },
      {
        id: 'u6_r5_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main message of this passage?',
        options: [
          'Cultivating consistent daily wellness habits of exercise, nutrition, and sleep leads to a healthy active life',
          'How to manufacture modern computer monitors',
          'The benefits of drinking sweet carbonated drinks',
          'Why staying indoors all day is entertaining'
        ],
        correctAnswer: 'Cultivating consistent daily wellness habits of exercise, nutrition, and sleep leads to a healthy active life',
        explanation: 'Bài viết nhấn mạnh tầm quan trọng của việc duy trì lối sống lành mạnh qua tập luyện, dinh dưỡng và giấc ngủ.'
      }
    ]
  }
];
