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

export const UNIT_3_LISTENING_DIALOGUES: ListeningDialogueOption[] = [
  {
    id: 'u3_list_d1',
    title: 'Dialogue 1: Choosing an Extracurricular School Club',
    description: 'Lắng nghe cuộc trao đổi giữa Nick và Mai về việc lựa chọn câu lạc bộ ngoại khóa phù hợp: CLB Tranh biện (Debate) hay CLB Nghệ thuật (Arts).',
    dialogue: [
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'Mai, have you decided which school club to join this semester?',
        textVi: 'Mai ơi, cậu đã quyết định tham gia câu lạc bộ nào của trường trong học kỳ này chưa?'
      },
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'I am torn between the Debate Club and the Arts and Crafts Club. What about you, Nick?',
        textVi: 'Mình đang phân vân giữa CLB Tranh biện và CLB Thủ công Nghệ thuật. Còn cậu thì sao Nick?'
      },
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'I joined the Robotics and Coding Club last week because I want to build competitive robots with my teammates.',
        textVi: 'Tuần trước mình đã tham gia CLB Robotics và Lập trình vì mình muốn cùng đồng đội chế tạo robot đi thi đấu.'
      },
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'That sounds challenging! I used to be quite shy when speaking in front of the class, so my teacher advised me to try debate.',
        textVi: 'Nghe đầy thử thách đấy! Trước đây mình khá nhút nhát khi nói trước lớp, nên cô giáo khuyên mình nên thử tranh biện.'
      },
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'The Debate Club is wonderful! It trains your critical thinking; however, you must prepare speech arguments carefully before each session.',
        textVi: 'CLB Tranh biện tuyệt vời lắm! Nó rèn luyện tư duy phản biện; tuy nhiên, cậu phải chuẩn bị lập luận kỹ lưỡng trước mỗi buổi sinh hoạt.'
      },
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'You are right! I will sign up for Debate Club today so I can improve my public speaking and gain more confidence.',
        textVi: 'Cậu nói đúng! Mình sẽ đăng ký CLB Tranh biện hôm nay để cải thiện khả năng thuyết trình và tự tin hơn.'
      }
    ],
    questions: [
      {
        id: 'u3_l1_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which two clubs was Mai torn between initially?',
        options: [
          'The Debate Club and the Arts and Crafts Club',
          'The Football Club and the Swimming Club',
          'The Cooking Club and the Music Club',
          'The Chess Club and the Math Club'
        ],
        correctAnswer: 'The Debate Club and the Arts and Crafts Club',
        explanation: 'Dẫn chứng: Mai nói "I am torn between the Debate Club and the Arts and Crafts Club."'
      },
      {
        id: 'u3_l1_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which club did Nick join last week?',
        options: [
          'Robotics and Coding Club',
          'Drama Club',
          'Eco Green Club',
          'Martial Arts Club'
        ],
        correctAnswer: 'Robotics and Coding Club',
        explanation: 'Dẫn chứng: Nick nói "I joined the Robotics and Coding Club last week..."'
      },
      {
        id: 'u3_l1_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why did Nick join the Robotics Club?',
        options: [
          'To build competitive robots with teammates',
          'To avoid doing homework',
          'Because his parents forced him',
          'To play video games all day'
        ],
        correctAnswer: 'To build competitive robots with teammates',
        explanation: 'Dẫn chứng: Nick giải thích "...because I want to build competitive robots with my teammates."'
      },
      {
        id: 'u3_l1_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why did Mai\'s teacher advise her to try debate?',
        options: [
          'Because she used to be quite shy when speaking in front of the class',
          'Because she won a national art prize',
          'Because debate has no rules',
          'Because she wants to be an engineer'
        ],
        correctAnswer: 'Because she used to be quite shy when speaking in front of the class',
        explanation: 'Dẫn chứng: Mai nói "I used to be quite shy when speaking in front of the class, so my teacher advised me to try debate."'
      },
      {
        id: 'u3_l1_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What conjunctive adverb of contrast does Nick use in his advice?',
        options: ['however', 'therefore', 'otherwise', 'furthermore'],
        correctAnswer: 'however',
        explanation: 'Dẫn chứng: Nick nói "...trains your critical thinking; however, you must prepare speech arguments carefully..."'
      },
      {
        id: 'u3_l1_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What must debate members do before each session?',
        options: [
          'Prepare speech arguments carefully',
          'Buy expensive uniforms',
          'Memorize the whole dictionary',
          'Run five miles'
        ],
        correctAnswer: 'Prepare speech arguments carefully',
        explanation: 'Dẫn chứng: "...you must prepare speech arguments carefully before each session."'
      },
      {
        id: 'u3_l1_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which club did Mai finally decide to register for?',
        options: ['Debate Club', 'Arts Club', 'Robotics Club', 'None of them'],
        correctAnswer: 'Debate Club',
        explanation: 'Dẫn chứng: Mai khẳng định "I will sign up for Debate Club today..."'
      },
      {
        id: 'u3_l1_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does Mai hope to gain from joining the Debate Club?',
        options: [
          'Improve public speaking and gain more confidence',
          'Learn to cook new dishes',
          'Get high scores without studying',
          'Become a singer'
        ],
        correctAnswer: 'Improve public speaking and gain more confidence',
        explanation: 'Dẫn chứng: "...so I can improve my public speaking and gain more confidence."'
      },
      {
        id: 'u3_l1_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What type of clause is introduced by "so" in "...so I can improve my public speaking"?',
        options: ['Clause of purpose / result', 'Clause of time', 'Clause of condition', 'Relative clause'],
        correctAnswer: 'Clause of purpose / result',
        explanation: 'Liên từ "so" diễn đạt mục đích / kết quả hướng tới.'
      },
      {
        id: 'u3_l1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The phrase "torn between" in line 2 means:',
        options: [
          'Unable to decide easily between two attractive choices',
          'Extremely angry with both choices',
          'Ripped clothes',
          'Completely bored'
        ],
        correctAnswer: 'Unable to decide easily between two attractive choices',
        explanation: '"Torn between" nghĩa là phân vân, khó lựa chọn giữa hai điều.'
      }
    ]
  },
  {
    id: 'u3_list_d2',
    title: 'Dialogue 2: Managing Exam Anxiety and Study Timetables',
    description: 'Lắng nghe cuộc nói chuyện giữa Peter và Lan khi chia sẻ về áp lực bài vở trước kỳ thi giữa kỳ và phương pháp phân chia thời gian biểu thông minh.',
    dialogue: [
      {
        speaker: 'Lan',
        avatarEmoji: '👧',
        text: 'Peter, you look really stressed and tired today. Is everything okay?',
        textVi: 'Peter ơi, hôm nay trông cậu căng thẳng và mệt mỏi quá. Mọi chuyện ổn chứ?'
      },
      {
        speaker: 'Peter',
        avatarEmoji: '👦',
        text: 'The midterm examinations are next week, but I still have three history essays and two math projects to submit.',
        textVi: 'Tuần tới là thi giữa kỳ rồi, nhưng mình vẫn còn ba bài luận lịch sử và hai dự án toán chưa nộp.'
      },
      {
        speaker: 'Lan',
        avatarEmoji: '👧',
        text: 'I understand! You should not cram everything at night, or you will burn out and forget your knowledge.',
        textVi: 'Mình hiểu mà! Cậu không nên nhồi nhét mọi thứ vào ban đêm, nếu không cậu sẽ bị kiệt sức và quên hết kiến thức đấy.'
      },
      {
        speaker: 'Peter',
        avatarEmoji: '👦',
        text: 'What study method do you use to manage your time so efficiently, Lan?',
        textVi: 'Cậu dùng phương pháp học nào mà quản lý thời gian hiệu quả thế Lan?'
      },
      {
        speaker: 'Lan',
        avatarEmoji: '👧',
        text: 'I create a daily revision checklist and use the 25-minute Pomodoro technique. After 25 minutes of focus, I take a 5-minute break to stretch.',
        textVi: 'Mình lập danh sách việc cần ôn mỗi ngày và dùng kỹ thuật Pomodoro 25 phút. Sau 25 phút tập trung, mình nghỉ 5 phút để vươn vai.'
      },
      {
        speaker: 'Peter',
        avatarEmoji: '👦',
        text: 'That sounds very practical! I will start dividing my revision into smaller steps right this afternoon.',
        textVi: 'Nghe rất thực tế! Mình sẽ bắt đầu chia nhỏ việc ôn tập thành từng bước ngay chiều nay.'
      }
    ],
    questions: [
      {
        id: 'u3_l2_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why was Peter looking stressed and tired?',
        options: [
          'Because midterm examinations are next week and he has unfinished essays and projects',
          'Because he lost his bicycle',
          'Because he had to wake up at 4:00 AM for sports',
          'Because his computer broke down'
        ],
        correctAnswer: 'Because midterm examinations are next week and he has unfinished essays and projects',
        explanation: 'Dẫn chứng: Peter nói "...midterm examinations are next week, but I still have three history essays and two math projects to submit."'
      },
      {
        id: 'u3_l2_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Lan warn Peter against doing at night?',
        options: [
          'Cramming everything at night',
          'Drinking fresh water',
          'Listening to soothing music',
          'Going to sleep early'
        ],
        correctAnswer: 'Cramming everything at night',
        explanation: 'Dẫn chứng: Lan khuyên "You should not cram everything at night..."'
      },
      {
        id: 'u3_l2_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which coordinating conjunction of condition/warning is used in "...or you will burn out"?',
        options: ['or (nếu không thì)', 'and (và)', 'but (nhưng)', 'so (vì vậy)'],
        correctAnswer: 'or (nếu không thì)',
        explanation: 'Liên từ "or" mang nghĩa cảnh báo: nếu không thì...'
      },
      {
        id: 'u3_l2_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What study method does Lan use to organize her study time?',
        options: [
          'Daily revision checklist and 25-minute Pomodoro technique',
          'Studying 10 hours continuously without standing up',
          'Memorizing books without taking notes',
          'Listening to lectures while playing computer games'
        ],
        correctAnswer: 'Daily revision checklist and 25-minute Pomodoro technique',
        explanation: 'Dẫn chứng: Lan nói "I create a daily revision checklist and use the 25-minute Pomodoro technique."'
      },
      {
        id: 'u3_l2_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How long does Lan take a break after 25 minutes of focused study?',
        options: ['5 minutes to stretch', '1 hour', '30 minutes', 'No break at all'],
        correctAnswer: '5 minutes to stretch',
        explanation: 'Dẫn chứng: "...I take a 5-minute break to stretch."'
      },
      {
        id: 'u3_l2_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Peter decide to do after hearing Lan\'s advice?',
        options: [
          'Divide his revision into smaller steps starting this afternoon',
          'Give up on his exams completely',
          'Stay up all night gaming',
          'Ask his teacher to cancel the tests'
        ],
        correctAnswer: 'Divide his revision into smaller steps starting this afternoon',
        explanation: 'Dẫn chứng: Peter nói "I will start dividing my revision into smaller steps right this afternoon."'
      },
      {
        id: 'u3_l2_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The idiom "burn out" in line 3 means:',
        options: [
          'Become physically and mentally exhausted from overwork',
          'Catch fire literally',
          'Gain super strength',
          'Become very wealthy'
        ],
        correctAnswer: 'Become physically and mentally exhausted from overwork',
        explanation: '"Burn out" nghĩa là kiệt sức vì làm việc / học hành quá tải.'
      },
      {
        id: 'u3_l2_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How many history essays does Peter need to complete?',
        options: ['Three history essays', 'One history essay', 'Ten history essays', 'Zero'],
        correctAnswer: 'Three history essays',
        explanation: 'Dẫn chứng: "...three history essays and two math projects..."'
      },
      {
        id: 'u3_l2_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How many math projects does Peter have to submit?',
        options: ['Two math projects', 'Five math projects', 'None', 'Twelve math projects'],
        correctAnswer: 'Two math projects',
        explanation: 'Dẫn chứng: "...two math projects to submit."'
      },
      {
        id: 'u3_l2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which word best describes Lan\'s attitude toward Peter?',
        options: ['Sympathetic and helpful', 'Mocking and rude', 'Indifferent', 'Envious'],
        correctAnswer: 'Sympathetic and helpful',
        explanation: 'Lan lắng nghe và nhiệt tình chia sẻ phương pháp học hữu ích để giúp bạn.'
      }
    ]
  },
  {
    id: 'u3_list_d3',
    title: 'Dialogue 3: Talking to the School Guidance Counsellor',
    description: 'Lắng nghe cuộc tư vấn tâm lý giữa bạn học sinh Minh và cô tư vấn viên Hoa về việc đối mặt với áp lực kỳ vọng từ gia đình.',
    dialogue: [
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'Good morning, Ms. Hoa. Thank you for making time to talk with me today.',
        textVi: 'Em chào Cô Hoa ạ. Cảm ơn cô đã dành thời gian trò chuyện với em hôm nay.'
      },
      {
        speaker: 'Ms. Hoa',
        avatarEmoji: '👩‍🏫',
        text: 'Good morning, Minh! Please sit down. Everything we discuss here is completely safe and confidential. What is on your mind?',
        textVi: 'Chào Minh! Em ngồi đi. Mọi điều chúng ta chia sẻ ở đây đều hoàn toàn an toàn và bảo mật. Em đang có băn khoăn gì nào?'
      },
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'Lately, I feel immense pressure because my parents expect me to get top marks in every single science subject.',
        textVi: 'Dạo này em cảm thấy áp lực nặng nề vì bố mẹ luôn kỳ vọng em phải đạt điểm cao nhất ở tất cả các môn tự nhiên.'
      },
      {
        speaker: 'Ms. Hoa',
        avatarEmoji: '👩‍🏫',
        text: 'It is understandable that you feel stressed. Have you ever shared your true feelings and passion for literature with them?',
        textVi: 'Cô rất thấu hiểu việc em bị căng thẳng. Đã bao giờ em bộc bạch cảm xúc thật và niềm đam mê văn học của mình với bố mẹ chưa?'
      },
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'I was afraid they might be disappointed; therefore, I kept everything to myself and felt increasingly anxious.',
        textVi: 'Em sợ bố mẹ sẽ thất vọng; do đó, em giấu kín mọi chuyện trong lòng và ngày càng cảm thấy lo âu.'
      },
      {
        speaker: 'Ms. Hoa',
        avatarEmoji: '👩‍🏫',
        text: 'Parents want the best for you, but they cannot know your inner feelings unless you communicate honestly. Let us practice how to express your thoughts calmly.',
        textVi: 'Cha mẹ luôn muốn điều tốt nhất cho em, nhưng họ không thể hiểu được nỗi lòng của em trừ khi em chia sẻ chân thành. Chúng ta hãy cùng tập cách bày tỏ suy nghĩ một cách bình tĩnh nhé.'
      }
    ],
    questions: [
      {
        id: 'u3_l3_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who is Ms. Hoa in the conversation?',
        options: [
          'The school guidance counsellor',
          'Minh\'s strict science teacher',
          'A shop assistant',
          'Minh\'s older sister'
        ],
        correctAnswer: 'The school guidance counsellor',
        explanation: 'Cô Hoa là chuyên viên tư vấn tâm lý học đường (school guidance counsellor).'
      },
      {
        id: 'u3_l3_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What assurance does Ms. Hoa give Minh at the beginning?',
        options: [
          'Everything discussed is safe and confidential',
          'Minh will be punished if he speaks',
          'The conversation will be recorded on social media',
          'His parents will be called immediately'
        ],
        correctAnswer: 'Everything discussed is safe and confidential',
        explanation: 'Dẫn chứng: Ms. Hoa nói "Everything we discuss here is completely safe and confidential."'
      },
      {
        id: 'u3_l3_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What was causing immense pressure for Minh?',
        options: [
          'His parents\' expectation for top marks in every science subject',
          'Bullying by older classmates',
          'Lack of school uniform',
          'A long daily bus commute'
        ],
        correctAnswer: 'His parents\' expectation for top marks in every science subject',
        explanation: 'Dẫn chứng: Minh nói "...my parents expect me to get top marks in every single science subject."'
      },
      {
        id: 'u3_l3_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What subject is Minh actually passionate about?',
        options: ['Literature', 'Computer science', 'Chemistry', 'Physics'],
        correctAnswer: 'Literature',
        explanation: 'Dẫn chứng: Ms. Hoa hỏi "...passion for literature with them?"'
      },
      {
        id: 'u3_l3_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why did Minh keep everything to himself instead of talking to parents?',
        options: [
          'He was afraid they might be disappointed',
          'He forgot their phone numbers',
          'His parents live in another country',
          'He didn\'t care about his grades'
        ],
        correctAnswer: 'He was afraid they might be disappointed',
        explanation: 'Dẫn chứng: Minh nói "I was afraid they might be disappointed; therefore, I kept everything to myself..."'
      },
      {
        id: 'u3_l3_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which conjunctive adverb of result did Minh use in line 5?',
        options: ['therefore', 'however', 'otherwise', 'although'],
        correctAnswer: 'therefore',
        explanation: 'Dẫn chứng: "...I was afraid they might be disappointed; therefore, I kept everything to myself..."'
      },
      {
        id: 'u3_l3_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does Ms. Hoa suggest practicing together?',
        options: [
          'How to express thoughts calmly and communicate honestly with parents',
          'How to solve complex chemistry equations',
          'How to run faster during physical education',
          'How to avoid eating dinner with family'
        ],
        correctAnswer: 'How to express thoughts calmly and communicate honestly with parents',
        explanation: 'Dẫn chứng: Ms. Hoa nói "Let us practice how to express your thoughts calmly."'
      },
      {
        id: 'u3_l3_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The conjunction "unless" in "...unless you communicate honestly" means:',
        options: ['If not / except if', 'Because', 'Although', 'While'],
        correctAnswer: 'If not / except if',
        explanation: '"Unless" = If... not (Trừ khi / Nếu không).'
      },
      {
        id: 'u3_l3_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "immense" in line 3 is closest in meaning to:',
        options: ['Extremely large or great', 'Very small and insignificant', 'Temporary', 'Funny'],
        correctAnswer: 'Extremely large or great',
        explanation: '"Immense" có nghĩa là to lớn, nặng nề, vô cùng lớn.'
      },
      {
        id: 'u3_l3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the primary message of Ms. Hoa\'s guidance?',
        options: [
          'Honest and calm communication bridges the gap between teens and parents',
          'Teens should never tell parents what they think',
          'Parents do not love their children',
          'Science is the only useful subject in school'
        ],
        correctAnswer: 'Honest and calm communication bridges the gap between teens and parents',
        explanation: 'Thông điệp cốt lõi là giao tiếp chân thành và bình tĩnh giúp giải tỏa áp lực và kết nối tình cảm gia đình.'
      }
    ]
  },
  {
    id: 'u3_list_d4',
    title: 'Dialogue 4: Setting Boundaries on Social Media and Screen Time',
    description: 'Lắng nghe cuộc đối thoại giữa Tom và An về thói quen lướt mạng xã hội khuya, hội chứng sợ bỏ lỡ (FOMO) và giải pháp cai nghiện màn hình.',
    dialogue: [
      {
        speaker: 'Tom',
        avatarEmoji: '👦',
        text: 'An, did you see the viral dance videos posted on TikTok last night around 1:00 AM?',
        textVi: 'An ơi, tối qua khoảng 1 giờ sáng cậu có xem mấy video nhảy theo trào lưu trên TikTok không?'
      },
      {
        speaker: 'An',
        avatarEmoji: '👧',
        text: 'No, Tom! I turned off all phone notifications and went to sleep at 10:00 PM. Why were you up so late?',
        textVi: 'Không Tom ơi! Tớ đã tắt hết thông báo điện thoại và đi ngủ lúc 10 giờ tối rồi. Sao cậu thức khuya thế?'
      },
      {
        speaker: 'Tom',
        avatarEmoji: '👦',
        text: 'I always suffer from FOMO—fear of missing out—so I kept checking message notifications repeatedly.',
        textVi: 'Tớ luôn bị hội chứng sợ bỏ lỡ FOMO, nên tớ cứ liên tục kiểm tra các thông báo tin nhắn.'
      },
      {
        speaker: 'An',
        avatarEmoji: '👧',
        text: 'Scrolling late into the night harms your eyes; moreover, it ruins your memory and focus during class.',
        textVi: 'Lướt điện thoại khuya hại mắt lắm; hơn nữa, nó còn hủy hoại trí nhớ và sự tập trung trong giờ học nữa.'
      },
      {
        speaker: 'Tom',
        avatarEmoji: '👦',
        text: 'You are right. Today during the English listening test, I could barely keep my eyes open.',
        textVi: 'Cậu nói đúng. Hôm nay trong bài kiểm tra nghe tiếng Anh, mắt tớ suýt nữa thì nhắm nghiền lại vì buồn ngủ.'
      },
      {
        speaker: 'An',
        avatarEmoji: '👧',
        text: 'You should activate bedtime mode on your smartphone; otherwise, you will continue this unhealthy habit.',
        textVi: 'Cậu nên bật chế độ giờ đi ngủ trên điện thoại đi; nếu không thì cậu sẽ tiếp tục thói quen không lành mạnh này đấy.'
      },
      {
        speaker: 'Tom',
        avatarEmoji: '👦',
        text: 'Good suggestion! I will set a 10:00 PM screen limit starting tonight!',
        textVi: 'Gợi ý hay đấy! Tớ sẽ đặt giới hạn màn hình lúc 10 giờ tối bắt đầu từ đêm nay!'
      }
    ],
    questions: [
      {
        id: 'u3_l4_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What was Tom doing at 1:00 AM last night?',
        options: [
          'Watching viral videos on TikTok and checking notifications',
          'Studying for a math test',
          'Sleeping peacefully in bed',
          'Doing laundry'
        ],
        correctAnswer: 'Watching viral videos on TikTok and checking notifications',
        explanation: 'Dẫn chứng: Tom hỏi "...viral dance videos posted on TikTok last night around 1:00 AM?"'
      },
      {
        id: 'u3_l4_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What healthy bedtime routine did An follow?',
        options: [
          'Turned off notifications and went to sleep at 10:00 PM',
          'Played video games until 3:00 AM',
          'Drank two cans of energy soda',
          'Kept her phone under her pillow with sound on'
        ],
        correctAnswer: 'Turned off notifications and went to sleep at 10:00 PM',
        explanation: 'Dẫn chứng: An nói "I turned off all phone notifications and went to sleep at 10:00 PM."'
      },
      {
        id: 'u3_l4_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does the acronym "FOMO" stand for according to Tom?',
        options: ['Fear of missing out', 'Free online mobile order', 'Fast outcome modern output', 'Full of modern opinions'],
        correctAnswer: 'Fear of missing out',
        explanation: 'Dẫn chứng: Tom giải thích "FOMO—fear of missing out..."'
      },
      {
        id: 'u3_l4_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which conjunctive adverb of addition does An use in line 4?',
        options: ['moreover', 'however', 'otherwise', 'therefore'],
        correctAnswer: 'moreover',
        explanation: 'Dẫn chứng: An nói "...harms your eyes; moreover, it ruins your memory..."'
      },
      {
        id: 'u3_l4_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How did late-night screen time affect Tom during the English listening test?',
        options: [
          'He could barely keep his eyes open due to exhaustion',
          'He got 100% on the test effortlessly',
          'He felt wide awake and sharp',
          'He finished 20 minutes early'
        ],
        correctAnswer: 'He could barely keep his eyes open due to exhaustion',
        explanation: 'Dẫn chứng: Tom nói "...I could barely keep my eyes open."'
      },
      {
        id: 'u3_l4_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which conjunctive adverb of condition/warning did An use when recommending bedtime mode?',
        options: ['otherwise (nếu không thì)', 'therefore (do đó)', 'however (tuy nhiên)', 'furthermore (hơn nữa)'],
        correctAnswer: 'otherwise (nếu không thì)',
        explanation: 'Dẫn chứng: "...activate bedtime mode on your smartphone; otherwise, you will continue this unhealthy habit."'
      },
      {
        id: 'u3_l4_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What screen limit did Tom decide to set starting tonight?',
        options: ['10:00 PM screen limit', '2:00 AM limit', 'No limit at all', '12:00 PM noon limit'],
        correctAnswer: '10:00 PM screen limit',
        explanation: 'Dẫn chứng: Tom khẳng định "I will set a 10:00 PM screen limit starting tonight!"'
      },
      {
        id: 'u3_l4_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "repeatedly" means:',
        options: ['Again and again many times', 'Only once', 'Never', 'Quietly'],
        correctAnswer: 'Again and again many times',
        explanation: '"Repeatedly" có nghĩa là lặp đi lặp lại nhiều lần liên tục.'
      },
      {
        id: 'u3_l4_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main danger of screen addiction discussed in this dialogue?',
        options: [
          'Decreased sleep quality, eye strain, and poor classroom concentration',
          'Higher phone battery life',
          'Too many friends online',
          'Cheaper internet fees'
        ],
        correctAnswer: 'Decreased sleep quality, eye strain, and poor classroom concentration',
        explanation: 'Cuộc trò chuyện nhấn mạnh tác hại tới giấc ngủ, thị lực và sự tập trung trong học tập.'
      },
      {
        id: 'u3_l4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which punctuation mark typically precedes a conjunctive adverb like "moreover" or "otherwise" when connecting two independent clauses?',
        options: ['A semicolon (;)', 'A question mark (?)', 'An exclamation mark (!)', 'A hyphen (-)'],
        correctAnswer: 'A semicolon (;)',
        explanation: 'Quy tắc ngữ pháp tiếng Anh: Hai mệnh đề độc lập nối bằng trạng từ liên kết (moreover, however, otherwise, therefore) dùng dấu chấm phẩy (;) phía trước và dấu phẩy (,) phía sau.'
      }
    ]
  },
  {
    id: 'u3_list_d5',
    title: 'Dialogue 5: Organizing a School Charity Fair',
    description: 'Lắng nghe cuộc họp giữa các thành viên ban chấp hành đoàn trường Phong và Linh khi phân công công việc tổ chức hội chợ từ thiện gây quỹ.',
    dialogue: [
      {
        speaker: 'Phong',
        avatarEmoji: '👦',
        text: 'Welcome everyone to our Youth Union committee meeting for the upcoming Mid-Autumn Charity Fair!',
        textVi: 'Chào mừng các bạn đến với buổi họp BCH Đoàn trường cho Hội chợ từ thiện Trung Thu sắp tới!'
      },
      {
        speaker: 'Linh',
        avatarEmoji: '👧',
        text: 'Thanks Phong! Have we finalized the plan to raise funds for children in mountainous remote areas?',
        textVi: 'Cảm ơn Phong! Chúng mình đã chốt kế hoạch gây quỹ cho các bạn nhỏ vùng cao chưa?'
      },
      {
        speaker: 'Phong',
        avatarEmoji: '👦',
        text: 'Yes! The Arts Club will sell handmade lanterns and bookmarks, while the Culinary Club will prepare traditional sticky rice cakes.',
        textVi: 'Rồi nha! CLB Mỹ thuật sẽ bán lồng đèn và thẻ kẹp sách handmade, còn CLB Ẩm thực sẽ làm bánh nếp truyền thống.'
      },
      {
        speaker: 'Linh',
        avatarEmoji: '👧',
        text: 'That sounds fantastic! We must advertise the event enthusiastically on the school bulletin board; otherwise, not many students will participate.',
        textVi: 'Nghe tuyệt quá! Chúng mình phải quảng bá sự kiện thật nhiệt tình trên bảng tin của trường; nếu không thì sẽ không có nhiều học sinh tham gia đâu.'
      },
      {
        speaker: 'Phong',
        avatarEmoji: '👦',
        text: 'I completely agree. Furthermore, the Music Club has agreed to perform an acoustic live concert during the opening ceremony!',
        textVi: 'Mình hoàn toàn đồng ý. Hơn nữa, CLB Âm nhạc đã đồng ý biểu diễn một buổi hòa nhạc acoustic trong lễ khai mạc đấy!'
      },
      {
        speaker: 'Linh',
        avatarEmoji: '👧',
        text: 'Wonderful! Teamwork makes everything possible. Let us coordinate closely and make this charity fair a huge success!',
        textVi: 'Tuyệt vời! Làm việc nhóm sẽ biến mọi điều thành hiện thực. Chúng mình hãy phối hợp chặt chẽ để hội chợ thành công rực rỡ nhé!'
      }
    ],
    questions: [
      {
        id: 'u3_l5_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What event are Phong and Linh organizing with their committee?',
        options: [
          'The Mid-Autumn Charity Fair',
          'A school sports championship',
          'A science lab competition',
          'A graduation party'
        ],
        correctAnswer: 'The Mid-Autumn Charity Fair',
        explanation: 'Dẫn chứng: Phong nói "...for the upcoming Mid-Autumn Charity Fair!"'
      },
      {
        id: 'u3_l5_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who will receive the funds raised from the charity fair?',
        options: [
          'Children in mountainous remote areas',
          'Professional sports teams',
          'Famous celebrities',
          'Foreign tourist companies'
        ],
        correctAnswer: 'Children in mountainous remote areas',
        explanation: 'Dẫn chứng: Linh hỏi "...raise funds for children in mountainous remote areas?"'
      },
      {
        id: 'u3_l5_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What items will the Arts Club sell at the fair?',
        options: [
          'Handmade lanterns and bookmarks',
          'Electronic smartphones',
          'Expensive luxury watches',
          'Cars and motorcycles'
        ],
        correctAnswer: 'Handmade lanterns and bookmarks',
        explanation: 'Dẫn chứng: Phong nói "The Arts Club will sell handmade lanterns and bookmarks..."'
      },
      {
        id: 'u3_l5_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What will the Culinary Club prepare?',
        options: [
          'Traditional sticky rice cakes',
          'Western burgers and fries only',
          'Ice cream cones',
          'Bottled fizzy drinks'
        ],
        correctAnswer: 'Traditional sticky rice cakes',
        explanation: 'Dẫn chứng: "...while the Culinary Club will prepare traditional sticky rice cakes."'
      },
      {
        id: 'u3_l5_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why must they advertise enthusiastically on the school bulletin board?',
        options: [
          'Otherwise, not many students will participate',
          'Because the principal ordered them to',
          'To spend school money',
          'To show off their handwriting'
        ],
        correctAnswer: 'Otherwise, not many students will participate',
        explanation: 'Dẫn chứng: Linh nói "...otherwise, not many students will participate."'
      },
      {
        id: 'u3_l5_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What special performance will take place during the opening ceremony?',
        options: [
          'An acoustic live concert by the Music Club',
          'A magic fireworks show',
          'A fashion runway show by models',
          'A heavy metal rock contest'
        ],
        correctAnswer: 'An acoustic live concert by the Music Club',
        explanation: 'Dẫn chứng: Phong thông báo "...the Music Club has agreed to perform an acoustic live concert..."'
      },
      {
        id: 'u3_l5_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which conjunctive adverb of addition does Phong use in line 5?',
        options: ['Furthermore (Hơn nữa)', 'However (Tuy nhiên)', 'Although (Mặc dù)', 'Otherwise (Nếu không thì)'],
        correctAnswer: 'Furthermore (Hơn nữa)',
        explanation: 'Dẫn chứng: Phong nói "Furthermore, the Music Club has agreed to perform..."'
      },
      {
        id: 'u3_l5_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "coordinate" in line 6 means:',
        options: [
          'Work together harmoniously toward a common goal',
          'Compete against one another',
          'Stop working completely',
          'Argue about duties'
        ],
        correctAnswer: 'Work together harmoniously toward a common goal',
        explanation: '"Coordinate" có nghĩa là phối hợp, đồng bộ làm việc nhóm.'
      },
      {
        id: 'u3_l5_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the Youth Union (Đoàn trường) responsible for in this context?',
        options: [
          'Leading and organizing student activities and charity projects',
          'Writing school textbooks',
          'Repairing school electrical wires',
          'Grading exam papers'
        ],
        correctAnswer: 'Leading and organizing student activities and charity projects',
        explanation: 'Ban chấp hành Đoàn trường chịu trách nhiệm khởi xướng và điều phối các phong trào học sinh.'
      },
      {
        id: 'u3_l5_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which saying is quoted by Linh to praise the power of collaboration?',
        options: [
          'Teamwork makes everything possible',
          'Every cloud has a silver lining',
          'Time is gold',
          'Silence is golden'
        ],
        correctAnswer: 'Teamwork makes everything possible',
        explanation: 'Dẫn chứng: Linh nói "Teamwork makes everything possible."'
      }
    ]
  }
];
