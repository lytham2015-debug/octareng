import { Question } from '../../types';

export interface ReadingPassageOption {
  id: string;
  title: string;
  passageEn: string;
  passageVi: string;
  wordCount: number;
  questions: Question[];
}

export const UNIT_3_READING_PASSAGES: ReadingPassageOption[] = [
  {
    id: 'u3_read_p1',
    title: 'Passage 1: Teenagers and Peer Pressure',
    passageEn: `During adolescence, teenagers face numerous physical and emotional changes that can cause significant stress. One of the most common challenges is peer pressure, which occurs when teens feel compelled to conform to the behaviors, fashion styles, or attitudes of their friend group. For instance, some students may feel pressured to spend excessive hours on social media or buy trendy gadgets just to fit in. Although peer pressure can lead to anxiety and distraction from schoolwork, it can also have positive effects if friends encourage each other to study diligently and participate in healthy sports clubs. To manage negative pressure effectively, psychologists recommend that teenagers openly communicate with their parents, set personal boundaries, and build self-confidence.`,
    passageVi: `Trong độ tuổi vị thành niên, các bạn trẻ phải đối mặt với nhiều thay đổi về thể chất và cảm xúc có thể gây ra căng thẳng đáng kể. Một trong những thách thức phổ biến nhất là áp lực đồng trang lứa (peer pressure), xảy ra khi các bạn cảm thấy bị thúc ép phải tuân theo hành vi, phong cách thời trang hoặc thái độ của nhóm bạn. Chẳng hạn, một số học sinh có thể cảm thấy bị áp lực phải dành quá nhiều giờ trên mạng xã hội hoặc mua những thiết bị công nghệ thời thượng chỉ để hòa nhập. Mặc dù áp lực bạn bè có thể dẫn đến lo âu và xao nhãng bài vở, nó cũng có thể mang lại những tác động tích cực nếu bạn bè cùng nhau khích lệ học tập chăm chỉ và tham gia các câu lạc bộ thể thao lành mạnh. Để kiểm soát áp lực tiêu cực một cách hiệu quả, các chuyên gia tâm lý khuyên thanh thiếu niên nên cởi mở trò chuyện với cha mẹ, thiết lập ranh giới cá nhân và bồi đắp sự tự tin.`,
    wordCount: 139,
    questions: [
      {
        id: 'u3_r1_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What common challenge do teenagers face when trying to conform to friends?',
        options: ['Peer pressure', 'Lack of textbooks', 'Heavy physical labor', 'Natural disasters'],
        correctAnswer: 'Peer pressure',
        explanation: 'Dẫn chứng: "One of the most common challenges is peer pressure..."'
      },
      {
        id: 'u3_r1_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'When does peer pressure occur according to the text?',
        options: [
          'When teens feel compelled to conform to behaviors or styles of their friend group',
          'When students score 100% on all exams',
          'When parents buy gifts on birthdays',
          'When teachers give no homework'
        ],
        correctAnswer: 'When teens feel compelled to conform to behaviors or styles of their friend group',
        explanation: 'Dẫn chứng: "...which occurs when teens feel compelled to conform to the behaviors, fashion styles, or attitudes of their friend group."'
      },
      {
        id: 'u3_r1_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What negative consequences can peer pressure cause?',
        options: [
          'Anxiety and distraction from schoolwork',
          'Better sleep and improved appetite',
          'Higher exam grades in all subjects',
          'More free time for hobbies'
        ],
        correctAnswer: 'Anxiety and distraction from schoolwork',
        explanation: 'Dẫn chứng: "Although peer pressure can lead to anxiety and distraction from schoolwork..."'
      },
      {
        id: 'u3_r1_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Under what condition can peer influence have positive effects?',
        options: [
          'If friends encourage each other to study diligently and play sports',
          'If friends force each other to skip classes',
          'If students play video games all night',
          'If teens stop talking to their parents'
        ],
        correctAnswer: 'If friends encourage each other to study diligently and play sports',
        explanation: 'Dẫn chứng: "...it can also have positive effects if friends encourage each other to study diligently and participate in healthy sports clubs."'
      },
      {
        id: 'u3_r1_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do psychologists recommend teens do to handle negative pressure?',
        options: [
          'Openly communicate with parents, set boundaries, and build confidence',
          'Hide in their rooms and ignore everyone',
          'Follow everything their friends tell them to do',
          'Drop out of school immediately'
        ],
        correctAnswer: 'Openly communicate with parents, set boundaries, and build confidence',
        explanation: 'Dẫn chứng: "...psychologists recommend that teenagers openly communicate with their parents, set personal boundaries, and build self-confidence."'
      },
      {
        id: 'u3_r1_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "conform" in the passage means:',
        options: ['Behave in the same way as most other people', 'Fight against everyone', 'Travel to another country', 'Invent new technology'],
        correctAnswer: 'Behave in the same way as most other people',
        explanation: '"Conform" có nghĩa là tuân theo, làm theo số đông để hòa nhập.'
      },
      {
        id: 'u3_r1_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which conjunction is used in "Although peer pressure can lead to anxiety... it can also have positive effects"?',
        options: ['Although (Nhượng bộ)', 'Because (Nguyên nhân)', 'So (Kết quả)', 'And (Thêm vào)'],
        correctAnswer: 'Although (Nhượng bộ)',
        explanation: 'Liên từ "Although" dùng để diễn đạt sự tương phản / nhượng bộ giữa hai vế.'
      },
      {
        id: 'u3_r1_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "compelled" is closest in meaning to:',
        options: ['Forced or pressured', 'Delighted and happy', 'Ignored and left alone', 'Allowed freely'],
        correctAnswer: 'Forced or pressured',
        explanation: '"Compelled" nghĩa là cảm thấy bị thúc ép, bắt buộc.'
      },
      {
        id: 'u3_r1_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What example of peer pressure is specifically mentioned in the text?',
        options: [
          'Spending excessive hours on social media or buying trendy gadgets',
          'Planting trees in the school garden',
          'Washing dishes after dinner',
          'Writing poems about nature'
        ],
        correctAnswer: 'Spending excessive hours on social media or buying trendy gadgets',
        explanation: 'Dẫn chứng: "...pressured to spend excessive hours on social media or buy trendy gadgets just to fit in."'
      },
      {
        id: 'u3_r1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of this passage?',
        options: [
          'Understanding peer pressure and ways for teenagers to manage it',
          'The history of social media platforms',
          'How to design trendy gadgets for students',
          'The benefits of playing computer games'
        ],
        correctAnswer: 'Understanding peer pressure and ways for teenagers to manage it',
        explanation: 'Bài viết tập trung phân tích bản chất của áp lực đồng trang lứa và cách giải quyết cho thanh thiếu niên.'
      }
    ]
  },
  {
    id: 'u3_read_p2',
    title: 'Passage 2: School Clubs - A Gateway to Teamwork and Confidence',
    passageEn: `Joining extracurricular clubs at secondary school is one of the most effective ways for students to develop soft skills and make lasting friendships. Schools offer a broad variety of clubs, ranging from arts and drama to robotics, debate, and sports. Participating in club activities allows teenagers to discover their hidden talents and express their creativity in a supportive environment. Furthermore, working on group projects helps students learn how to negotiate, compromise, and collaborate efficiently with teammates. Many shy students find that public speaking in debate clubs or performing on stage significantly boosts their self-esteem. As a result, club members often achieve better academic balance and exhibit higher emotional resilience when facing exam stress.`,
    passageVi: `Tham gia các câu lạc bộ ngoại khóa tại trường trung học cơ sở là một trong những cách hiệu quả nhất giúp học sinh phát triển kỹ năng mềm và xây dựng những tình bạn lâu dài. Các trường học cung cấp nhiều câu lạc bộ đa dạng, từ nghệ thuật, kịch nghệ đến chế tạo robot, tranh biện và thể thao. Việc tham gia các hoạt động câu lạc bộ cho phép các bạn trẻ khám phá những tài năng tiềm ẩn và thể hiện sự sáng tạo trong một môi trường tương trợ lẫn nhau. Hơn nữa, làm việc trong các dự án nhóm giúp học sinh học cách thương lượng, thỏa hiệp và hợp tác hiệu quả với đồng đội. Nhiều học sinh nhút nhát nhận thấy rằng việc nói trước đám đông trong CLB tranh biện hoặc biểu diễn trên sân khấu giúp nâng cao đáng kể lòng tự trọng và sự tự tin. Kết quả là, các thành viên câu lạc bộ thường đạt được sự cân bằng học tập tốt hơn và thể hiện sự vững vàng về mặt cảm xúc khi đối mặt với áp lực thi cử.`,
    wordCount: 138,
    questions: [
      {
        id: 'u3_r2_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is a major benefit of joining extracurricular clubs at school?',
        options: [
          'Develop soft skills and make lasting friendships',
          'Avoid doing all homework assignments',
          'Get permission to skip examinations',
          'Earn money immediately'
        ],
        correctAnswer: 'Develop soft skills and make lasting friendships',
        explanation: 'Dẫn chứng: "...most effective ways for students to develop soft skills and make lasting friendships."'
      },
      {
        id: 'u3_r2_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which types of school clubs are listed in the passage?',
        options: [
          'Arts, drama, robotics, debate, and sports',
          'Car driving and airplane flying',
          'Hunting and deep-sea diving',
          'Gambling and video gaming'
        ],
        correctAnswer: 'Arts, drama, robotics, debate, and sports',
        explanation: 'Dẫn chứng: "...ranging from arts and drama to robotics, debate, and sports."'
      },
      {
        id: 'u3_r2_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do students discover by taking part in club activities?',
        options: [
          'Their hidden talents and creative potential',
          'How to sleep during class',
          'Secrets about school teachers',
          'Expensive items to buy'
        ],
        correctAnswer: 'Their hidden talents and creative potential',
        explanation: 'Dẫn chứng: "...allows teenagers to discover their hidden talents and express their creativity..."'
      },
      {
        id: 'u3_r2_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does working on group projects help teenagers?',
        options: [
          'Learn how to negotiate, compromise, and collaborate',
          'Compete aggressively and fight with peers',
          'Work alone in complete isolation',
          'Blame teammates for any mistakes'
        ],
        correctAnswer: 'Learn how to negotiate, compromise, and collaborate',
        explanation: 'Dẫn chứng: "...helps students learn how to negotiate, compromise, and collaborate efficiently with teammates."'
      },
      {
        id: 'u3_r2_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do debate clubs or performing on stage help shy students?',
        options: [
          'Significantly boosts their self-esteem and confidence',
          'Makes them feel even more afraid and embarrassed',
          'Causes them to stop speaking English',
          'Has no influence on their personality'
        ],
        correctAnswer: 'Significantly boosts their self-esteem and confidence',
        explanation: 'Dẫn chứng: "...debate clubs or performing on stage significantly boosts their self-esteem."'
      },
      {
        id: 'u3_r2_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The conjunctive adverb "Furthermore" in line 4 is used to:',
        options: ['Add additional supporting information', 'Show an opposite contrast', 'State a bad consequence', 'Ask a question'],
        correctAnswer: 'Add additional supporting information',
        explanation: '"Furthermore" (Hơn nữa) là trạng từ liên kết dùng để bổ sung thêm luận điểm, thông tin.'
      },
      {
        id: 'u3_r2_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What connector of result is used in "As a result, club members often achieve..."?',
        options: ['As a result (Kết quả là)', 'However (Tuy nhiên)', 'Although (Mặc dù)', 'Otherwise (Nếu không thì)'],
        correctAnswer: 'As a result (Kết quả là)',
        explanation: '"As a result" diễn đạt kết quả logic của quá trình rèn luyện kỹ năng trong câu lạc bộ.'
      },
      {
        id: 'u3_r2_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "self-esteem" in the text means:',
        options: ['Confidence in one\'s own worth or abilities', 'Pride in expensive possessions', 'Fear of difficult challenges', 'Physical strength'],
        correctAnswer: 'Confidence in one\'s own worth or abilities',
        explanation: '"Self-esteem" là lòng tự trọng, sự tự tin vào giá trị bản thân.'
      },
      {
        id: 'u3_r2_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What kind of resilience do active club members exhibit during exam periods?',
        options: ['Higher emotional resilience', 'Physical weakness', 'Lack of focus', 'Complete indifference'],
        correctAnswer: 'Higher emotional resilience',
        explanation: 'Dẫn chứng: "...exhibit higher emotional resilience when facing exam stress."'
      },
      {
        id: 'u3_r2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which statement is TRUE according to the passage?',
        options: [
          'Club members often achieve better academic balance',
          'Extracurricular clubs harm students\' grades',
          'Only top students are allowed to join school clubs',
          'Debate clubs prevent students from speaking'
        ],
        correctAnswer: 'Club members often achieve better academic balance',
        explanation: 'Dẫn chứng: "As a result, club members often achieve better academic balance..."'
      }
    ]
  },
  {
    id: 'u3_read_p3',
    title: 'Passage 3: Social Media - Benefits and Pitfalls for Teens',
    passageEn: `Social media platforms have become an inseparable part of modern teenage life. On the positive side, these networks enable teenagers to maintain contact with distant friends, join helpful study forums, and share creative ideas globally. Many students collaborate on homework assignments and exchange revision materials through class chat groups. However, excessive use of social networking can lead to serious drawbacks. Constant comparison with idealized online profiles often causes feelings of inferiority and low self-esteem. In addition, spending hours scrolling through feeds late at night reduces sleep quality, so students feel exhausted and cannot concentrate in class next morning. Therefore, teens should develop digital literacy, set strict daily time limits, and prioritize real-life face-to-face interactions.`,
    passageVi: `Các nền tảng mạng xã hội đã trở thành một phần không thể thiếu trong cuộc sống của thanh thiếu niên hiện đại. Về mặt tích cực, các mạng này cho phép các bạn trẻ duy trì liên lạc với bạn bè ở xa, tham gia các diễn đàn học tập hữu ích và chia sẻ các ý tưởng sáng tạo trên toàn cầu. Nhiều học sinh cùng nhau thảo luận bài tập về nhà và trao đổi tài liệu ôn tập qua các nhóm trò chuyện lớp học. Tuy nhiên, việc sử dụng mạng xã hội quá mức có thể dẫn đến những tác hại nghiêm trọng. Việc liên tục so sánh bản thân với những hồ sơ cá nhân lý tưởng trên mạng thường gây ra cảm giác tự ti và giảm lòng tự trọng. Ngoài ra, việc dành hàng giờ lướt bảng tin vào đêm muộn làm giảm chất lượng giấc ngủ, khiến học sinh cảm thấy kiệt sức và không thể tập trung trong lớp vào sáng hôm sau. Do đó, các bạn trẻ nên trang bị kỹ năng số, đặt giới hạn thời gian nghiêm ngặt mỗi ngày và ưu tiên các tương tác trực tiếp ngoài đời thực.`,
    wordCount: 141,
    questions: [
      {
        id: 'u3_r3_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What are the positive aspects of social media for teenagers?',
        options: [
          'Keeping in touch with friends, joining study forums, and sharing ideas',
          'Replacing all school classes and teachers',
          'Allowing teens to stay awake all night without consequences',
          'Giving free money to all users'
        ],
        correctAnswer: 'Keeping in touch with friends, joining study forums, and sharing ideas',
        explanation: 'Dẫn chứng: "...enable teenagers to maintain contact with distant friends, join helpful study forums, and share creative ideas globally."'
      },
      {
        id: 'u3_r3_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do students use class chat groups for their schoolwork?',
        options: [
          'Collaborate on homework and exchange revision materials',
          'Cheat on national examinations',
          'Argue with school principals',
          'Sell commercial products'
        ],
        correctAnswer: 'Collaborate on homework and exchange revision materials',
        explanation: 'Dẫn chứng: "Many students collaborate on homework assignments and exchange revision materials through class chat groups."'
      },
      {
        id: 'u3_r3_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What problem arises from constantly comparing oneself with idealized online profiles?',
        options: [
          'Feelings of inferiority and low self-esteem',
          'Greater physical energy',
          'Improved athletic abilities',
          'Better memory for math formulas'
        ],
        correctAnswer: 'Feelings of inferiority and low self-esteem',
        explanation: 'Dẫn chứng: "Constant comparison with idealized online profiles often causes feelings of inferiority and low self-esteem."'
      },
      {
        id: 'u3_r3_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does late-night screen scrolling affect students in the morning?',
        options: [
          'Reduces sleep quality, causing exhaustion and lack of concentration',
          'Makes them feel alert and energetic',
          'Helps them score top marks on tests',
          'Improves their eyesight'
        ],
        correctAnswer: 'Reduces sleep quality, causing exhaustion and lack of concentration',
        explanation: 'Dẫn chứng: "...spending hours scrolling through feeds late at night reduces sleep quality, so students feel exhausted and cannot concentrate in class next morning."'
      },
      {
        id: 'u3_r3_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What conjunctive adverb of contrast is used in line 4 to introduce the drawbacks?',
        options: ['However', 'Therefore', 'Furthermore', 'Otherwise'],
        correctAnswer: 'However',
        explanation: '"However" (Tuy nhiên) đứng đầu câu để chuyển ý sang những nhược điểm của mạng xã hội.'
      },
      {
        id: 'u3_r3_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What conjunctive adverb of result is used in the final sentence?',
        options: ['Therefore', 'Although', 'Because', 'While'],
        correctAnswer: 'Therefore',
        explanation: '"Therefore" (Do đó/Vì vậy) dùng để đưa ra kết luận và lời khuyên giải pháp.'
      },
      {
        id: 'u3_r3_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "inferiority" in the text is closest in meaning to:',
        options: ['Feeling lower or less valuable than others', 'Feeling extremely proud and superior', 'Physical fitness', 'Being generous'],
        correctAnswer: 'Feeling lower or less valuable than others',
        explanation: '"Inferiority" có nghĩa là sự tự ti, cảm giác mình yếu kém hơn người khác.'
      },
      {
        id: 'u3_r3_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What three recommendations are suggested for teenagers in the concluding sentence?',
        options: [
          'Develop digital literacy, set time limits, and prioritize face-to-face contact',
          'Delete all accounts and never touch smartphones again',
          'Spend at least eight hours online every evening',
          'Follow thousands of unknown strangers'
        ],
        correctAnswer: 'Develop digital literacy, set time limits, and prioritize face-to-face contact',
        explanation: 'Dẫn chứng câu cuối: "...develop digital literacy, set strict daily time limits, and prioritize real-life face-to-face interactions."'
      },
      {
        id: 'u3_r3_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'In the compound sentence "...reduces sleep quality, so students feel exhausted...", which coordinating conjunction is used?',
        options: ['so (kết quả)', 'but (tương phản)', 'or (lựa chọn)', 'for (nguyên nhân)'],
        correctAnswer: 'so (kết quả)',
        explanation: '"so" là liên từ chỉ kết quả nối hai mệnh đề độc lập trong câu ghép.'
      },
      {
        id: 'u3_r3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the author\'s main purpose in this passage?',
        options: [
          'To present a balanced view of social media\'s pros and cons for teens and advise healthy habits',
          'To advertise a new social media application for smartphones',
          'To convince schools to ban all internet use',
          'To criticize parents for buying phones'
        ],
        correctAnswer: 'To present a balanced view of social media\'s pros and cons for teens and advise healthy habits',
        explanation: 'Tác giả trình bày khách quan cả lợi ích lẫn tác hại của mạng xã hội và đưa ra lời khuyên sử dụng lành mạnh.'
      }
    ]
  },
  {
    id: 'u3_read_p4',
    title: 'Passage 4: The Crucial Role of School Guidance Counsellors',
    passageEn: `Secondary school can be an overwhelming period filled with academic expectations, interpersonal conflicts, and future career uncertainties. To support students during these challenging years, many schools now employ dedicated school guidance counsellors. Counsellors provide a safe and confidential environment where students can freely discuss their anxieties, exam pressure, or bullying concerns. Unlike judging figures, counsellors listen empathetically and guide students toward constructive problem-solving strategies. For example, they teach time-management techniques and deep-breathing exercises to cope with panic before major tests. Additionally, counsellors organize workshops on career orientation and conflict resolution. When students feel heard and supported, their emotional well-being improves noticeably, enabling them to achieve their full academic potential.`,
    passageVi: `Giai đoạn trung học cơ sở có thể là khoảng thời gian đầy áp lực với những kỳ vọng học tập, mâu thuẫn trong các mối quan hệ và những băn khoăn về định hướng nghề nghiệp tương lai. Để hỗ trợ học sinh trong những năm tháng đầy thử thách này, nhiều trường học hiện nay có đội ngũ chuyên viên tư vấn tâm lý học đường tận tâm. Các chuyên viên tư vấn mang đến một môi trường an toàn và bảo mật, nơi các em học sinh có thể thoải mái giãi bày những âu lo, áp lực thi cử hay mối bận tâm về bắt nạt học đường. Khác với những người hay phán xét, chuyên viên tư vấn lắng nghe với sự thấu cảm và hướng dẫn học sinh các chiến lược giải quyết vấn đề mang tính xây dựng. Chẳng hạn, họ hướng dẫn các kỹ thuật quản lý thời gian và các bài tập thở sâu để đối phó với sự hoảng sợ trước các kỳ thi lớn. Ngoài ra, họ còn tổ chức các buổi hội thảo về định hướng nghề nghiệp và giải quyết xung đột. Khi học sinh cảm thấy được lắng nghe và hỗ trợ, sức khỏe cảm xúc của các em cải thiện rõ rệt, giúp các em phát huy tối đa tiềm năng học tập của mình.`,
    wordCount: 137,
    questions: [
      {
        id: 'u3_r4_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why can secondary school be an overwhelming period for teenagers?',
        options: [
          'Due to academic expectations, conflicts, and career uncertainties',
          'Because there are no sports facilities',
          'Because school uniforms are too colorful',
          'Because lessons only last ten minutes'
        ],
        correctAnswer: 'Due to academic expectations, conflicts, and career uncertainties',
        explanation: 'Dẫn chứng: "...filled with academic expectations, interpersonal conflicts, and future career uncertainties."'
      },
      {
        id: 'u3_r4_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What kind of environment do guidance counsellors provide for students?',
        options: [
          'A safe and confidential environment',
          'A noisy public hall',
          'A strict examination room',
          'An online gaming server'
        ],
        correctAnswer: 'A safe and confidential environment',
        explanation: 'Dẫn chứng: "Counsellors provide a safe and confidential environment where students can freely discuss..."'
      },
      {
        id: 'u3_r4_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do school counsellors listen to students?',
        options: [
          'Empathetically and without judging',
          'Angrily and strictly',
          'With complete indifference',
          'While laughing at their problems'
        ],
        correctAnswer: 'Empathetically and without judging',
        explanation: 'Dẫn chứng: "...counsellors listen empathetically and guide students toward constructive problem-solving strategies."'
      },
      {
        id: 'u3_r4_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which practical techniques do counsellors teach to cope with test panic?',
        options: [
          'Time-management techniques and deep-breathing exercises',
          'Playing video games during tests',
          'Skipping all breakfast meals',
          'Staying up all night before exams'
        ],
        correctAnswer: 'Time-management techniques and deep-breathing exercises',
        explanation: 'Dẫn chứng: "...teach time-management techniques and deep-breathing exercises to cope with panic..."'
      },
      {
        id: 'u3_r4_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What topics do counsellors cover in their school workshops?',
        options: [
          'Career orientation and conflict resolution',
          'How to hack computer games',
          'Car maintenance and engine repair',
          'Cooking fast food'
        ],
        correctAnswer: 'Career orientation and conflict resolution',
        explanation: 'Dẫn chứng: "...organize workshops on career orientation and conflict resolution."'
      },
      {
        id: 'u3_r4_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "confidential" in line 3 means:',
        options: ['Private and kept secret', 'Broadcasted on TV', 'Told to all classmates', 'Written on school walls'],
        correctAnswer: 'Private and kept secret',
        explanation: '"Confidential" có nghĩa là bảo mật, kín đáo, không tiết lộ ra ngoài.'
      },
      {
        id: 'u3_r4_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What happens when students feel heard and supported?',
        options: [
          'Their emotional well-being improves and they reach their full potential',
          'They become lazy and stop doing homework',
          'They demand to change schools',
          'They lose confidence in teachers'
        ],
        correctAnswer: 'Their emotional well-being improves and they reach their full potential',
        explanation: 'Dẫn chứng câu cuối: "When students feel heard and supported, their emotional well-being improves noticeably, enabling them to achieve their full academic potential."'
      },
      {
        id: 'u3_r4_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "empathetically" means:',
        options: [
          'With deep understanding and sharing of feelings',
          'In a very loud voice',
          'With severe punishment',
          'Without paying attention'
        ],
        correctAnswer: 'With deep understanding and sharing of feelings',
        explanation: '"Empathetically" nghĩa là với sự đồng cảm, thấu hiểu cảm xúc của người khác.'
      },
      {
        id: 'u3_r4_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The conjunctive adverb "Additionally" in line 6 is used to:',
        options: ['Add further information or examples', 'Express contradiction', 'Show negative condition', 'Express cause and effect'],
        correctAnswer: 'Add further information or examples',
        explanation: '"Additionally" (Ngoài ra) được dùng để bổ sung thông tin liên kết giữa các câu.'
      },
      {
        id: 'u3_r4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the best summary of the text?',
        options: [
          'School counsellors play a crucial role in supporting students\' mental health and personal growth',
          'High school exams are too easy for most students',
          'Why students should never talk to counsellors',
          'How to become a professional athlete in secondary school'
        ],
        correctAnswer: 'School counsellors play a crucial role in supporting students\' mental health and personal growth',
        explanation: 'Bài viết nhấn mạnh tầm quan trọng của chuyên viên tư vấn tâm lý học đường trong việc hỗ trợ sức khỏe tinh thần cho học sinh.'
      }
    ]
  },
  {
    id: 'u3_read_p5',
    title: 'Passage 5: Balancing Study Deadlines and Healthy Leisure Time',
    passageEn: `Achieving a healthy balance between rigorous academic deadlines and recreational leisure time is a vital skill that every teenager must master. When exam weeks approach, many students make the mistake of sacrificing all sleep and hobbies to cram textbook facts. However, scientific studies demonstrate that continuous studying without adequate rest actually decreases memory retention and cognitive performance. Taking short 15-minute breaks after every hour of focused study refreshes the brain and enhances concentration. Engaging in physical exercise, such as cycling or playing basketball, stimulates endorphin release, which reduces stress and elevates mood. Furthermore, maintaining a consistent sleep schedule of eight hours per night ensures peak mental sharpness. By planning a weekly timetable smartly, students can attain high academic results while enjoying a vibrant, stress-free teenage life.`,
    passageVi: `Đạt được sự cân bằng lành mạnh giữa các hạn nộp bài học tập dày đặc và thời gian thư giãn giải trí là một kỹ năng sống còn mà mọi thanh thiếu niên đều cần làm chủ. Khi các tuần thi đến gần, nhiều học sinh mắc sai lầm là hy sinh toàn bộ giấc ngủ và sở thích để nhồi nhét kiến thức sách giáo khoa. Tuy nhiên, các nghiên cứu khoa học chứng minh rằng việc học liên tục mà không có sự nghỉ ngơi hợp lý thực sự làm giảm khả năng ghi nhớ và hiệu suất tư duy. Việc nghỉ ngơi ngắn 15 phút sau mỗi giờ học tập trung giúp làm mới não bộ và nâng cao khả năng tập trung. Tham gia các hoạt động thể chất như đạp xe hay chơi bóng rổ kích thích sản sinh hormone endorphin, giúp giảm căng thẳng và cải thiện tâm trạng. Hơn nữa, duy trì lịch trình giấc ngủ đều đặn 8 tiếng mỗi đêm đảm bảo sự minh mẫn tối đa cho trí não. Bằng cách lập thời gian biểu hàng tuần một cách thông minh, học sinh có thể đạt kết quả học tập cao trong khi vẫn tận hưởng một tuổi thanh xuân rạng rỡ và không bị stress.`,
    wordCount: 141,
    questions: [
      {
        id: 'u3_r5_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What common mistake do many students make before exam weeks?',
        options: [
          'Sacrificing all sleep and hobbies to cram textbook facts',
          'Studying only ten minutes per week',
          'Going on long beach vacations',
          'Eating too many organic vegetables'
        ],
        correctAnswer: 'Sacrificing all sleep and hobbies to cram textbook facts',
        explanation: 'Dẫn chứng: "...many students make the mistake of sacrificing all sleep and hobbies to cram textbook facts."'
      },
      {
        id: 'u3_r5_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do scientific studies say about continuous studying without rest?',
        options: [
          'It decreases memory retention and cognitive performance',
          'It turns students into instant geniuses',
          'It guarantees 100% test scores',
          'It eliminates all need for sleep'
        ],
        correctAnswer: 'It decreases memory retention and cognitive performance',
        explanation: 'Dẫn chứng: "...continuous studying without adequate rest actually decreases memory retention and cognitive performance."'
      },
      {
        id: 'u3_r5_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How long should a recommended study break be after one hour of focused study?',
        options: ['15 minutes', '2 hours', '5 seconds', 'Whole day'],
        correctAnswer: '15 minutes',
        explanation: 'Dẫn chứng: "Taking short 15-minute breaks after every hour of focused study..."'
      },
      {
        id: 'u3_r5_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What benefit does engaging in physical exercise provide according to the text?',
        options: [
          'Stimulates endorphin release, reduces stress, and elevates mood',
          'Makes the brain fall asleep immediately',
          'Causes severe memory loss',
          'Increases exam anxiety'
        ],
        correctAnswer: 'Stimulates endorphin release, reduces stress, and elevates mood',
        explanation: 'Dẫn chứng: "...stimulates endorphin release, which reduces stress and elevates mood."'
      },
      {
        id: 'u3_r5_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How many hours of sleep per night are recommended for peak mental sharpness?',
        options: ['Eight hours', 'Two hours', 'Twelve hours', 'Zero hours'],
        correctAnswer: 'Eight hours',
        explanation: 'Dẫn chứng: "...maintaining a consistent sleep schedule of eight hours per night..."'
      },
      {
        id: 'u3_r5_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "cram" in line 3 means:',
        options: [
          'Study intensively in a short time before an exam',
          'Throw away textbooks',
          'Play video games secretly',
          'Draw colorful comic pictures'
        ],
        correctAnswer: 'Study intensively in a short time before an exam',
        explanation: '"Cram" có nghĩa là học nhồi nhét, học vội trước kỳ thi.'
      },
      {
        id: 'u3_r5_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the function of the conjunctive adverb "However" in line 3?',
        options: [
          'Introduces a contrasting scientific fact that refutes cramming',
          'Gives an example of a good breakfast',
          'Concludes the paragraph',
          'Shows a sequential time step'
        ],
        correctAnswer: 'Introduces a contrasting scientific fact that refutes cramming',
        explanation: '"However" được dùng để chỉ sự tương phản đối lập với quan niệm sai lầm về việc học nhồi nhét.'
      },
      {
        id: 'u3_r5_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What tool helps students achieve high grades while enjoying free time?',
        options: [
          'Planning a weekly timetable smartly',
          'Buying expensive exam cheat sheets',
          'Skipping all school lessons',
          'Staying online until 3:00 AM'
        ],
        correctAnswer: 'Planning a weekly timetable smartly',
        explanation: 'Dẫn chứng câu kết: "By planning a weekly timetable smartly, students can attain high academic results..."'
      },
      {
        id: 'u3_r5_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'In the compound sentence "...reduces stress, and elevates mood", which coordinating conjunction connects the two verb phrases?',
        options: ['and', 'but', 'or', 'so'],
        correctAnswer: 'and',
        explanation: 'Liên từ "and" nối hai vế song song chỉ lợi ích của việc tập thể dục.'
      },
      {
        id: 'u3_r5_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main message of this passage?',
        options: [
          'Smart time management, adequate sleep, and exercise help teens balance study and leisure',
          'Teenagers should never do sports during secondary school',
          'Examinations should be completely abolished',
          'Sleeping more than four hours is a waste of time'
        ],
        correctAnswer: 'Smart time management, adequate sleep, and exercise help teens balance study and leisure',
        explanation: 'Thông điệp cốt lõi là quản lý thời gian thông minh, ngủ đủ giấc và vận động giúp học sinh cân bằng học tập và thư giãn.'
      }
    ]
  }
];
