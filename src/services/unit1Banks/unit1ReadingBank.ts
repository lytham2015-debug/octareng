import { Question } from '../../types';

export interface ReadingPassageOption {
  id: string;
  title: string;
  passageEn: string;
  passageVi: string;
  wordCount: number;
  questions: Question[];
}

export const UNIT_1_READING_PASSAGES: ReadingPassageOption[] = [
  {
    id: 'u1_read_p1',
    title: 'Passage 1: Teenagers and Modern Leisure Activities',
    passageEn: `Today, teenagers have various leisure activities to enjoy after stressful school hours. Many students are into indoor activities like doing DIY projects, making origami, or playing chess to boost their creativity. Meanwhile, other teens fancy outdoor sports such as cycling, football, and skateboarding to stay physically fit. In addition, surfing social media is also popular, but experts advise students to balance screen time with active hobbies to protect their health. Spending free time meaningfully in sports and craft clubs not only relieves stress but also strengthens friendships among classmates. Active participation in creative pastimes builds confidence and valuable life skills for the future.`,
    passageVi: `Ngày nay, thanh thiếu niên có nhiều hoạt động giải trí đa dạng sau những giờ học căng thẳng. Nhiều bạn thích các hoạt động trong nhà như làm đồ thủ công DIY, gấp giấy origami, hoặc chơi cờ vua để phát triển sự sáng tạo. Trong khi đó, những bạn khác lại thích các môn thể thao ngoài trời như đạp xe, đá bóng và trượt ván để rèn luyện sức khỏe. Ngoài ra, lướt mạng xã hội cũng rất phổ biến, nhưng các chuyên gia khuyên học sinh nên cân bằng thời gian sử dụng màn hình với các sở thích vận động để bảo vệ sức khỏe. Dành thời gian rảnh rỗi một cách ý nghĩa trong các câu lạc bộ thể thao và thủ công không chỉ giúp giải tỏa căng thẳng mà còn thắt chặt tình bạn giữa các bạn cùng lớp. Sự tham gia tích cực vào các thú vui sáng tạo còn bồi đắp sự tự tin và những kỹ năng sống quý báu cho tương lai.`,
    wordCount: 115,
    questions: [
      {
        id: 'u1_r1_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do many students enjoy indoor activities like DIY projects or chess?',
        options: ['To boost their creativity', 'To waste free time', 'To stay up late', 'To avoid homework'],
        correctAnswer: 'To boost their creativity',
        explanation: 'Dẫn chứng trong bài đọc: "...playing chess to boost their creativity."'
      },
      {
        id: 'u1_r1_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which outdoor sports are mentioned in the passage?',
        options: ['Cycling, football, and skateboarding', 'Swimming, tennis, and golf', 'Origami and knitting', 'Gaming and watching movies'],
        correctAnswer: 'Cycling, football, and skateboarding',
        explanation: 'Dẫn chứng trong bài đọc: "...outdoor sports such as cycling, football, and skateboarding to stay physically fit."'
      },
      {
        id: 'u1_r1_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do health experts advise students regarding social media and screen time?',
        options: ['Balance screen time with active hobbies', 'Stop using computers completely', 'Play video games 10 hours a day', 'Only do origami alone'],
        correctAnswer: 'Balance screen time with active hobbies',
        explanation: 'Dẫn chứng trong bài đọc: "...experts advise students to balance screen time with active hobbies to protect their health."'
      },
      {
        id: 'u1_r1_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does the phrase "stay physically fit" in the passage mean?',
        options: [
          'Keep healthy and in good physical condition',
          'Spend all day resting on the sofa',
          'Become sleepy and tired during school',
          'Gain weight very quickly'
        ],
        correctAnswer: 'Keep healthy and in good physical condition',
        explanation: 'Cụm từ "stay physically fit" có nghĩa là giữ gìn thể lực khỏe khoắn, vóc dáng cân đối và dẻo dai.'
      },
      {
        id: 'u1_r1_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'According to the passage, what is a social benefit of participating in sports and craft clubs?',
        options: [
          'It strengthens friendships among classmates',
          'It makes students lose contact with friends',
          'It causes more stress and anxiety',
          'It replaces all school exams'
        ],
        correctAnswer: 'It strengthens friendships among classmates',
        explanation: 'Dẫn chứng trong bài đọc: "...not only relieves stress but also strengthens friendships among classmates."'
      },
      {
        id: 'u1_r1_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which indoor activity in the text is related to paper folding?',
        options: ['Origami', 'Skateboarding', 'Cycling', 'Football'],
        correctAnswer: 'Origami',
        explanation: 'Dẫn chứng: "...making origami, or playing chess..."'
      },
      {
        id: 'u1_r1_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does active participation in creative pastimes help teens build for the future?',
        options: ['Confidence and valuable life skills', 'Eye fatigue and boredom', 'Fear and loneliness', 'Extreme exhaustion'],
        correctAnswer: 'Confidence and valuable life skills',
        explanation: 'Dẫn chứng câu cuối: "Active participation in creative pastimes builds confidence and valuable life skills for the future."'
      },
      {
        id: 'u1_r1_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does the word "various" in the first line mean?',
        options: ['Many different types', 'Only one single type', 'Very boring', 'Extremely difficult'],
        correctAnswer: 'Many different types',
        explanation: '"Various" có nghĩa là đa dạng, nhiều loại khác nhau.'
      },
      {
        id: 'u1_r1_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do meaningful leisure activities help students after school hours?',
        options: ['They relieve stress', 'They create more school tests', 'They double their homework load', 'They prevent all sleep'],
        correctAnswer: 'They relieve stress',
        explanation: 'Dẫn chứng: "...not only relieves stress but also strengthens friendships..."'
      },
      {
        id: 'u1_r1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of this passage?',
        options: [
          'A variety of leisure activities and their benefits for teenagers',
          'How to repair old bicycles',
          'Why students should never use smartphones',
          'The history of professional football leagues'
        ],
        correctAnswer: 'A variety of leisure activities and their benefits for teenagers',
        explanation: 'Bài đọc bao quát các hoạt động giải trí lành mạnh của học sinh và những lợi ích về thể chất, trí tuệ và tinh thần.'
      }
    ]
  },
  {
    id: 'u1_read_p2',
    title: 'Passage 2: The Rise of DIY and Crafting among Youth',
    passageEn: `In recent years, DIY (Do-It-Yourself) crafting has become one of the most beloved hobbies among middle school students. Instead of spending hours as couch potatoes watching television, young people are excited to make handmade gifts like bead bracelets, paper lamps, and knitted beanies. Crafting requires patience and focus, which helps students train their minds while relaxing. Furthermore, creating something unique with their own hands gives teenagers a deep sense of accomplishment. Many schools have now established DIY craft clubs where members exchange creative ideas and donate handmade items to charity fairs. By sharing their passion, young crafters inspire others to turn recycled items into artistic masterpieces.`,
    passageVi: `Trong những năm gần đây, phong trào tự làm đồ thủ công DIY đã trở thành một trong những sở thích được yêu thích nhất của học sinh THCS. Thay vì dành hàng giờ làm "củ khoai tây trên ghế" xem tivi thụ động, các bạn trẻ rất hào hứng tự làm quà tặng thủ công như vòng tay hạt cườm, đèn lồng giấy và mũ len. Làm đồ thủ công đòi hỏi sự kiên nhẫn và tập trung, giúp học sinh rèn luyện tư duy trong khi thư giãn. Hơn nữa, tự tay tạo ra sản phẩm độc đáo mang lại cho thanh thiếu niên cảm giác tự hào và thành tựu sâu sắc. Nhiều trường học hiện đã thành lập câu lạc bộ thủ công DIY để các thành viên trao đổi ý tưởng sáng tạo và quyên góp sản phẩm handmade cho hội chợ từ thiện. Bằng cách chia sẻ niềm đam mê, các thợ thủ công trẻ truyền cảm hứng cho người khác biến những món đồ tái chế thành các kiệt tác nghệ thuật.`,
    wordCount: 118,
    questions: [
      {
        id: 'u1_r2_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What has become one of the most beloved hobbies among middle school students?',
        options: ['DIY crafting', 'Playing violent video games', 'Sleeping in all afternoon', 'Shopping alone online'],
        correctAnswer: 'DIY crafting',
        explanation: 'Dẫn chứng: "DIY crafting has become one of the most beloved hobbies among middle school students."'
      },
      {
        id: 'u1_r2_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What handmade gifts are mentioned in the passage?',
        options: ['Bead bracelets, paper lamps, and knitted beanies', 'Cars, motorbikes, and laptops', 'Gold watches and diamonds', 'Plastic toys bought from stores'],
        correctAnswer: 'Bead bracelets, paper lamps, and knitted beanies',
        explanation: 'Dẫn chứng: "...handmade gifts like bead bracelets, paper lamps, and knitted beanies."'
      },
      {
        id: 'u1_r2_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What mental qualities does crafting help train in students?',
        options: ['Patience and focus', 'Carelessness and anger', 'Laziness and greed', 'Forgetfulness'],
        correctAnswer: 'Patience and focus',
        explanation: 'Dẫn chứng: "Crafting requires patience and focus, which helps students train their minds while relaxing."'
      },
      {
        id: 'u1_r2_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does the idiom "couch potatoes" refer to in the text?',
        options: [
          'People who sit lazily and watch TV for long hours',
          'Farmers who plant potatoes in gardens',
          'Chefs making potato soup in restaurants',
          'Athletes running marathons'
        ],
        correctAnswer: 'People who sit lazily and watch TV for long hours',
        explanation: '"Couch potatoes" chỉ những người lười biếng, chỉ ngồi xem tivi hàng giờ.'
      },
      {
        id: 'u1_r2_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do members in school DIY clubs do with their handmade items?',
        options: [
          'Donate them to charity fairs',
          'Throw them away immediately',
          'Hide them in closed closets',
          'Sell them at huge commercial prices'
        ],
        correctAnswer: 'Donate them to charity fairs',
        explanation: 'Dẫn chứng: "...and donate handmade items to charity fairs."'
      },
      {
        id: 'u1_r2_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does creating something unique with their own hands make teenagers feel?',
        options: ['It gives them a deep sense of accomplishment', 'It makes them very anxious', 'It makes them feel disappointed', 'It makes them angry'],
        correctAnswer: 'It gives them a deep sense of accomplishment',
        explanation: 'Dẫn chứng: "...gives teenagers a deep sense of accomplishment."'
      },
      {
        id: 'u1_r2_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What can young crafters turn into artistic masterpieces?',
        options: ['Recycled items', 'Expensive diamond rings', 'Computer hardware', 'Gasoline engines'],
        correctAnswer: 'Recycled items',
        explanation: 'Dẫn chứng câu cuối: "...turn recycled items into artistic masterpieces."'
      },
      {
        id: 'u1_r2_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does "DIY" stand for?',
        options: ['Do-It-Yourself', 'Drive-In-Youth', 'Daily-Internet-Yard', 'Direct-Input-Yellow'],
        correctAnswer: 'Do-It-Yourself',
        explanation: 'DIY là viết tắt của Do-It-Yourself (tự tay làm lấy).'
      },
      {
        id: 'u1_r2_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which word in the text is closest in meaning to "most favorite / popular"?',
        options: ['Beloved', 'Lazy', 'Expensive', 'Difficult'],
        correctAnswer: 'Beloved',
        explanation: '"Beloved" mang nghĩa là được yêu mến, rất được yêu thích.'
      },
      {
        id: 'u1_r2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the author\'s main attitude towards DIY crafting for teens?',
        options: ['Encouraging and positive', 'Critical and negative', 'Disappointed and angry', 'Indifferent'],
        correctAnswer: 'Encouraging and positive',
        explanation: 'Tác giả nêu bật những tác dụng tuyệt vời của DIY và khuyến khích học sinh tham gia.'
      }
    ]
  },
  {
    id: 'u1_read_p3',
    title: 'Passage 3: Active Weekends: Outdoor Sports vs Screen Time',
    passageEn: `Every weekend, teenagers face a choice between staying indoors with digital screens or heading outside for physical recreation. While video games and online videos offer instant entertainment, spending too much screen time often leads to eye fatigue and poor physical health. In contrast, outdoor activities like skateboarding in the town square, cycling through quiet parks, or playing badminton with neighbors bring tremendous health benefits. Regular exercise strengthens muscles, improves mental mood, and builds strong teamwork skills. Many teens now set a weekend rule: two hours of outdoor activities for every hour of screen entertainment. This healthy routine keeps them energetic and ready for new school challenges.`,
    passageVi: `Mỗi dịp cuối tuần, thanh thiếu niên đứng trước lựa chọn giữa việc ở trong nhà với màn hình kỹ thuật số hay ra ngoài tham gia các hoạt động giải trí thể chất. Mặc dù trò chơi điện tử và video trực tuyến mang lại sự giải trí tức thì, việc dành quá nhiều thời gian trước màn hình thường dẫn đến mỏi mắt và thể lực suy giảm. Ngược lại, các hoạt động ngoài trời như trượt ván ở quảng trường, đạp xe qua công viên yên tĩnh, hay đánh cầu lông cùng hàng xóm mang lại lợi ích sức khỏe to lớn. Tập thể dục đều đặn giúp tăng cường cơ bắp, cải thiện tâm trạng và xây dựng kỹ năng làm việc nhóm. Nhiều bạn trẻ hiện nay đặt ra quy tắc cuối tuần: dành hai giờ hoạt động ngoài trời cho mỗi giờ giải trí trước màn hình. Thói quen lành mạnh này giúp các bạn luôn tràn đầy năng lượng và sẵn sàng đón nhận những thử thách mới ở trường.`,
    wordCount: 116,
    questions: [
      {
        id: 'u1_r3_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What negative consequences can too much screen time cause?',
        options: ['Eye fatigue and poor physical health', 'Winning Olympic medals', 'Speaking ten languages', 'Gaining high stamina'],
        correctAnswer: 'Eye fatigue and poor physical health',
        explanation: 'Dẫn chứng: "...spending too much screen time often leads to eye fatigue and poor physical health."'
      },
      {
        id: 'u1_r3_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which outdoor activities are listed in this passage?',
        options: [
          'Skateboarding, cycling, and playing badminton',
          'Playing online games and chatting',
          'Sleeping and watching movies alone',
          'Origami and knitting indoors'
        ],
        correctAnswer: 'Skateboarding, cycling, and playing badminton',
        explanation: 'Dẫn chứng: "...skateboarding in the town square, cycling through quiet parks, or playing badminton with neighbors..."'
      },
      {
        id: 'u1_r3_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does regular physical exercise benefit teenagers?',
        options: [
          'Strengthens muscles and improves mental mood',
          'Makes them feel bored and angry',
          'Stops them from having friends',
          'Increases screen addiction'
        ],
        correctAnswer: 'Strengthens muscles and improves mental mood',
        explanation: 'Dẫn chứng: "Regular exercise strengthens muscles, improves mental mood..."'
      },
      {
        id: 'u1_r3_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What weekend rule have many teenagers established?',
        options: [
          'Two hours of outdoor activities for every hour of screen entertainment',
          'Never going outside on Saturdays',
          'Playing video games for 24 hours straight',
          'Only doing homework with no leisure time'
        ],
        correctAnswer: 'Two hours of outdoor activities for every hour of screen entertainment',
        explanation: 'Dẫn chứng: "...two hours of outdoor activities for every hour of screen entertainment."'
      },
      {
        id: 'u1_r3_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main message of the reading passage?',
        options: [
          'Teens should balance digital screen time with active outdoor recreation',
          'Digital screens should replace all outdoor sports completely',
          'Outdoor sports are dangerous and should be avoided',
          'Weekends should only be spent studying math'
        ],
        correctAnswer: 'Teens should balance digital screen time with active outdoor recreation',
        explanation: 'Thông điệp xuyên suốt bài đọc là khuyên học sinh cân bằng giữa thời gian giải trí màn hình và hoạt động thể chất ngoài trời.'
      },
      {
        id: 'u1_r3_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where do teenagers in the passage ride their skateboards?',
        options: ['In the town square', 'In their bedrooms', 'On the school roof', 'Inside the supermarket'],
        correctAnswer: 'In the town square',
        explanation: 'Dẫn chứng: "...skateboarding in the town square..."'
      },
      {
        id: 'u1_r3_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'With whom do teenagers play badminton in the neighborhood?',
        options: ['With neighbors', 'Alone in the dark', 'With robots', 'With strangers online'],
        correctAnswer: 'With neighbors',
        explanation: 'Dẫn chứng: "...playing badminton with neighbors..."'
      },
      {
        id: 'u1_r3_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does regular exercise help build in terms of social ability?',
        options: ['Strong teamwork skills', 'Fear of talking', 'Isolation from classmates', 'Aggressive behavior'],
        correctAnswer: 'Strong teamwork skills',
        explanation: 'Dẫn chứng: "...and builds strong teamwork skills."'
      },
      {
        id: 'u1_r3_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does maintaining a healthy weekend routine help students during the school week?',
        options: [
          'Keeps them energetic and ready for new school challenges',
          'Makes them miss their morning classes',
          'Makes them forget their homework',
          'Causes them to fail exams'
        ],
        correctAnswer: 'Keeps them energetic and ready for new school challenges',
        explanation: 'Dẫn chứng câu cuối: "This healthy routine keeps them energetic and ready for new school challenges."'
      },
      {
        id: 'u1_r3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "tremendous" in the passage is closest in meaning to:',
        options: ['Enormous / Huge', 'Tiny / Small', 'Harmful', 'Useless'],
        correctAnswer: 'Enormous / Huge',
        explanation: '"Tremendous" có nghĩa là to lớn, vĩ đại (tremendous health benefits = lợi ích sức khỏe to lớn).'
      }
    ]
  },
  {
    id: 'u1_read_p4',
    title: 'Passage 4: The Art of Origami: Folding Joy from Paper',
    passageEn: `Origami, the traditional Japanese art of paper folding, has gained international fame and become a favorite pastime for young people worldwide. With just a single square sheet of paper and no scissors or glue, a crafter can fold delicate birds, flowers, frogs, and airplanes. Practicing origami trains hand-eye coordination, spatial reasoning, and mindfulness. According to an ancient Japanese legend, anyone who folds one thousand paper cranes will be granted a special wish for good health or peace. In many school clubs today, students collaborate to fold hundreds of colorful cranes to decorate hospitals and bring smiles to patients.`,
    passageVi: `Origami, nghệ thuật gấp giấy truyền thống của Nhật Bản, đã nổi tiếng khắp thế giới và trở thành thú vui yêu thích của giới trẻ toàn cầu. Chỉ với một tờ giấy vuông duy nhất mà không cần kéo hay keo dán, người gấp có thể tạo ra những chú chim, bông hoa, chú ếch và máy bay tinh xảo. Luyện tập origami rèn luyện sự phối hợp tay-mắt, tư duy không gian và sự tĩnh tâm. Theo truyền thuyết cổ xưa của Nhật Bản, người nào gấp đủ 1.000 con hạc giấy sẽ được ban tặng một điều ước về sức khỏe hoặc hòa bình. Trong nhiều câu lạc bộ trường học ngày nay, học sinh cùng nhau gấp hàng trăm cánh hạc rực rỡ để trang trí bệnh viện và mang lại nụ cười cho các bệnh nhân.`,
    wordCount: 114,
    questions: [
      {
        id: 'u1_r4_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is Origami according to the text?',
        options: [
          'The traditional Japanese art of paper folding',
          'A modern video game on smartphones',
          'An extreme winter outdoor sport',
          'A traditional Vietnamese folk dance'
        ],
        correctAnswer: 'The traditional Japanese art of paper folding',
        explanation: 'Dẫn chứng: "Origami, the traditional Japanese art of paper folding..."'
      },
      {
        id: 'u1_r4_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What basic material is needed to fold Origami models?',
        options: ['A single square sheet of paper', 'A large wooden board', 'A pair of golden scissors', 'A bottle of strong glue'],
        correctAnswer: 'A single square sheet of paper',
        explanation: 'Dẫn chứng: "With just a single square sheet of paper and no scissors or glue..."'
      },
      {
        id: 'u1_r4_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which skills does practicing origami help train?',
        options: ['Hand-eye coordination and spatial reasoning', 'Car driving skills', 'Cooking and baking', 'High speed running'],
        correctAnswer: 'Hand-eye coordination and spatial reasoning',
        explanation: 'Dẫn chứng: "Practicing origami trains hand-eye coordination, spatial reasoning, and mindfulness."'
      },
      {
        id: 'u1_r4_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'According to the ancient legend, how many paper cranes should one fold to receive a wish?',
        options: ['One thousand (1,000)', 'Ten (10)', 'One hundred (100)', 'Fifty (50)'],
        correctAnswer: 'One thousand (1,000)',
        explanation: 'Dẫn chứng: "...anyone who folds one thousand paper cranes will be granted a special wish..."'
      },
      {
        id: 'u1_r4_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where do school club students donate their paper cranes to bring joy?',
        options: ['To decorate hospitals and cheer patients', 'To the town landfill', 'To car factories', 'To swimming pools'],
        correctAnswer: 'To decorate hospitals and cheer patients',
        explanation: 'Dẫn chứng: "...to decorate hospitals and bring smiles to patients."'
      },
      {
        id: 'u1_r4_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Are scissors and glue typically required in traditional origami?',
        options: ['No, neither scissors nor glue is needed', 'Yes, both are compulsory', 'Only electric scissors are used', 'Only super glue is used'],
        correctAnswer: 'No, neither scissors nor glue is needed',
        explanation: 'Dẫn chứng: "...and no scissors or glue..."'
      },
      {
        id: 'u1_r4_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which models can be created by folding paper as stated in the passage?',
        options: ['Birds, flowers, frogs, and airplanes', 'Computers, motorbikes, and rockets', 'Shoes, hats, and coats', 'Gold coins and rings'],
        correctAnswer: 'Birds, flowers, frogs, and airplanes',
        explanation: 'Dẫn chứng: "...can fold delicate birds, flowers, frogs, and airplanes."'
      },
      {
        id: 'u1_r4_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does the word "mindfulness" in the passage mean?',
        options: ['Mental calm and focused awareness', 'Careless rushing', 'Extreme anger', 'Sleep disorder'],
        correctAnswer: 'Mental calm and focused awareness',
        explanation: 'Mindfulness là sự tĩnh tâm và chú tâm trong chánh niệm.'
      },
      {
        id: 'u1_r4_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do paper cranes symbolize in Japanese tradition?',
        options: ['Health and peace', 'War and anger', 'Commercial wealth only', 'Fear and storms'],
        correctAnswer: 'Health and peace',
        explanation: 'Dẫn chứng: "...a special wish for good health or peace."'
      },
      {
        id: 'u1_r4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the overall tone of this reading passage?',
        options: ['Informative and inspirational', 'Critical and condemning', 'Humorous and sarcastic', 'Scary'],
        correctAnswer: 'Informative and inspirational',
        explanation: 'Bài viết cung cấp thông tin hấp dẫn và truyền cảm hứng về nghệ thuật gấp giấy origami.'
      }
    ]
  },
  {
    id: 'u1_read_p5',
    title: 'Passage 5: Board Games and Mental Fitness for Youth',
    passageEn: `Board games have experienced a tremendous comeback among secondary school students seeking engaging offline entertainment. Classic games like chess, Scrabble, and strategic modern board games offer a fun way to socialize without staring at glowing smartphone screens. Playing board games enhances logical thinking, expands vocabulary, and sharpens problem-solving abilities. Furthermore, board games teach valuable lessons about good sportsmanship: learning how to celebrate a win politely and accept defeat gracefully. Many communities and libraries now organize weekend board game tournaments where teens can make new friends, collaborate, and test their analytical skills in a warm atmosphere.`,
    passageVi: `Trò chơi cờ bàn (Board games) đã có sự trở lại ngoạn mục trong giới học sinh THCS đang tìm kiếm các hình thức giải trí trực tiếp hấp dẫn. Những trò chơi kinh điển như cờ vua, cờ ghép chữ Scrabble, và các trò chơi chiến thuật hiện đại mang lại cách giao lưu thú vị mà không phải nhìn chằm chằm vào màn hình điện thoại. Chơi board games nâng cao tư duy logic, mở rộng vốn từ vựng và rèn giũa khả năng giải quyết vấn đề. Hơn nữa, board games dạy những bài học quý giá về tinh thần thể thao đẹp: học cách ăn mừng chiến thắng lịch sự và chấp nhận thất bại một cách hòa nhã. Nhiều cộng đồng và thư viện hiện nay tổ chức các giải đấu board game cuối tuần, nơi các bạn trẻ có thể kết bạn mới, hợp tác và thử thách tư duy phân tích của mình trong bầu không khí ấm cúng.`,
    wordCount: 117,
    questions: [
      {
        id: 'u1_r5_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why have board games made a huge comeback among teenagers?',
        options: [
          'They offer engaging offline entertainment and social connection',
          'They are required for university graduation exams',
          'Students are banned from all sports',
          'They are the only way to charge phone batteries'
        ],
        correctAnswer: 'They offer engaging offline entertainment and social connection',
        explanation: 'Dẫn chứng: "...seeking engaging offline entertainment."'
      },
      {
        id: 'u1_r5_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which classic board games are mentioned in the text?',
        options: ['Chess and Scrabble', 'Football and basketball', 'Minecraft and Roblox', 'Skiing and surfing'],
        correctAnswer: 'Chess and Scrabble',
        explanation: 'Dẫn chứng: "Classic games like chess, Scrabble, and strategic modern board games..."'
      },
      {
        id: 'u1_r5_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What mental benefits do board games provide according to the passage?',
        options: [
          'Enhances logical thinking and problem-solving abilities',
          'Causes immediate eye damage',
          'Makes students forget their names',
          'Lowers intelligence'
        ],
        correctAnswer: 'Enhances logical thinking and problem-solving abilities',
        explanation: 'Dẫn chứng: "Playing board games enhances logical thinking, expands vocabulary, and sharpens problem-solving abilities."'
      },
      {
        id: 'u1_r5_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is an important moral lesson taught by playing board games?',
        options: ['Good sportsmanship in victory and defeat', 'How to cheat without being caught', 'How to get angry at friends', 'How to break the game board'],
        correctAnswer: 'Good sportsmanship in victory and defeat',
        explanation: 'Dẫn chứng: "...teach valuable lessons about good sportsmanship: learning how to celebrate a win politely and accept defeat gracefully."'
      },
      {
        id: 'u1_r5_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where are weekend board game tournaments often hosted?',
        options: ['In communities and libraries', 'On highway roads', 'At airport runways', 'Inside dark caves'],
        correctAnswer: 'In communities and libraries',
        explanation: 'Dẫn chứng: "Many communities and libraries now organize weekend board game tournaments..."'
      },
      {
        id: 'u1_r5_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which board game is especially helpful for expanding English vocabulary?',
        options: ['Scrabble', 'Skateboarding', 'Origami', 'Badminton'],
        correctAnswer: 'Scrabble',
        explanation: 'Scrabble là trò chơi ghép chữ kinh điển giúp mở rộng vốn từ vựng tiếng Anh.'
      },
      {
        id: 'u1_r5_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How should players accept defeat when losing a board game according to the text?',
        options: ['Gracefully and politely', 'By shouting and crying', 'By throwing the pieces', 'By leaving angrily'],
        correctAnswer: 'Gracefully and politely',
        explanation: 'Dẫn chứng: "...accept defeat gracefully."'
      },
      {
        id: 'u1_r5_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What can teens do when attending weekend board game tournaments?',
        options: ['Make new friends and test analytical skills', 'Buy expensive cars', 'Play video games alone', 'Sleep all afternoon'],
        correctAnswer: 'Make new friends and test analytical skills',
        explanation: 'Dẫn chứng: "...where teens can make new friends, collaborate, and test their analytical skills..."'
      },
      {
        id: 'u1_r5_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "comeback" in the passage means:',
        options: ['A return to popularity and fame', 'Going back home from school', 'An angry response', 'A backward jump'],
        correctAnswer: 'A return to popularity and fame',
        explanation: '"Comeback" trong ngữ cảnh này là sự trở lại thịnh hành và được yêu thích trở lại.'
      },
      {
        id: 'u1_r5_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main advantage of board games over smartphone gaming mentioned here?',
        options: [
          'They offer fun offline social interaction without staring at digital screens',
          'They cost zero electricity and run on gasoline',
          'They replace physical school teachers',
          'They are played with real gold pieces'
        ],
        correctAnswer: 'They offer fun offline social interaction without staring at digital screens',
        explanation: 'Dẫn chứng: "...offer a fun way to socialize without staring at glowing smartphone screens."'
      }
    ]
  }
];
