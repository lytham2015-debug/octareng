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

export const UNIT_6_LISTENING_DIALOGUES: ListeningDialogueOption[] = [
  {
    id: 'u6_list_d1',
    title: 'Dialogue 1: Living with a Nomadic Family in a Mongolian Yurt',
    description: 'Lắng nghe cuộc trò chuyện giữa Daniel và Batbayar về trải nghiệm sống trong lều Ger, chăn thả gia súc và cưỡi ngựa trên thảo nguyên Mông Cổ.',
    dialogue: [
      {
        speaker: 'Daniel',
        avatarEmoji: '👦',
        text: 'Batbayar, your yurt is surprisingly warm and cozy despite the freezing wind outside!',
        textVi: 'Batbayar ơi, lều ger của cậu ấm cúng đến bất ngờ dù ngoài trời gió lạnh buốt giá!'
      },
      {
        speaker: 'Batbayar',
        avatarEmoji: '👦',
        text: 'The thick sheep wool felt insulates our ger perfectly. In summer it keeps us cool, and in winter it keeps us warm.',
        textVi: 'Lớp nỉ len cừu dày cách nhiệt cho lều ger hoàn hảo. Vào mùa hè nó giữ cho lều mát mẻ, còn mùa đông thì giữ ấm.'
      },
      {
        speaker: 'Daniel',
        avatarEmoji: '👦',
        text: 'How often does your family move your home to new pastures?',
        textVi: 'Bao lâu thì gia đình cậu lại di chuyển nhà đến các đồng cỏ mới một lần?'
      },
      {
        speaker: 'Batbayar',
        avatarEmoji: '👦',
        text: 'We migrate four times a year with the seasons. If the grass runs out, our livestock will not have enough food to survive.',
        textVi: 'Tụi mình di cư 4 lần một năm theo mùa. Nếu cỏ cạn kiệt, đàn gia súc sẽ không có đủ thức ăn để sống sót.'
      },
      {
        speaker: 'Daniel',
        avatarEmoji: '👦',
        text: 'What do you eat every day out here on the steppes?',
        textVi: 'Cậu ăn những món gì hàng ngày ở ngoài thảo nguyên này?'
      },
      {
        speaker: 'Batbayar',
        avatarEmoji: '👦',
        text: 'We drink hot milk tea, eat dried curd (aaruul), and make fresh yogurt from our mares and cows.',
        textVi: 'Tụi mình uống trà sữa nóng, ăn sữa chua khô (aaruul) và làm sữa chua tươi từ sữa ngựa và sữa bò.'
      },
      {
        speaker: 'Daniel',
        avatarEmoji: '👦',
        text: 'Can you teach me how to ride a horse across the valley this afternoon?',
        textVi: 'Chiều nay cậu dạy mình cách cưỡi ngựa băng qua thung lũng được không?'
      },
      {
        speaker: 'Batbayar',
        avatarEmoji: '👦',
        text: 'Of course! If you hold the reins firmly, the horse will obey your commands gently.',
        textVi: 'Tất nhiên rồi! Nếu cậu cầm chắc dây cương, chú ngựa sẽ ngoan ngoãn nghe theo lệnh của cậu.'
      }
    ],
    questions: [
      {
        id: 'u6_l1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What material insulates the Mongolian ger to keep it warm in winter and cool in summer?',
        options: ['Thick sheep wool felt', 'Glass and cement', 'Plastic wrap only', 'Aluminum foil'],
        correctAnswer: 'Thick sheep wool felt',
        explanation: 'Dẫn chứng: "The thick sheep wool felt insulates our ger perfectly."'
      },
      {
        id: 'u6_l1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How often does Batbayar\'s nomadic family migrate to new pastures?',
        options: ['Four times a year with the seasons', 'Once every ten years', 'Every single day', 'Never'],
        correctAnswer: 'Four times a year with the seasons',
        explanation: 'Dẫn chứng: "We migrate four times a year with the seasons."'
      },
      {
        id: 'u6_l1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Complete the First Conditional sentence: "If the grass runs out, our livestock ______ enough food."',
        options: ['will not have', 'would not have', 'does not have', 'had not'],
        correctAnswer: 'will not have',
        explanation: 'Dẫn chứng: "If the grass runs out, our livestock will not have enough food to survive."'
      },
      {
        id: 'u6_l1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What traditional dairy products did Batbayar mention eating?',
        options: ['Hot milk tea, dried curd (aaruul), and fresh yogurt', 'Chocolate ice cream and pizzas', 'Fried french fries', 'Canned soda and hotdogs'],
        correctAnswer: 'Hot milk tea, dried curd (aaruul), and fresh yogurt',
        explanation: 'Dẫn chứng: "We drink hot milk tea, eat dried curd (aaruul), and make fresh yogurt..."'
      },
      {
        id: 'u6_l1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What skill did Daniel ask Batbayar to teach him in the afternoon?',
        options: ['How to ride a horse across the valley', 'How to cook pizza', 'How to drive a truck', 'How to play chess'],
        correctAnswer: 'How to ride a horse across the valley',
        explanation: 'Dẫn chứng: "Can you teach me how to ride a horse across the valley this afternoon?"'
      },
      {
        id: 'u6_l1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What will happen if Daniel holds the horse reins firmly?',
        options: [
          'The horse will obey his commands gently',
          'The horse will run away into the mountains',
          'The horse will fall asleep',
          'The reins will break'
        ],
        correctAnswer: 'The horse will obey his commands gently',
        explanation: 'Dẫn chứng: "If you hold the reins firmly, the horse will obey your commands gently."'
      },
      {
        id: 'u6_l1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "insulates" in Batbayar\'s explanation means:',
        options: ['Protects against heat and cold', 'Destroys completely', 'Pollutes with smoke', 'Colors with dye'],
        correctAnswer: 'Protects against heat and cold',
        explanation: '"Insulates" có nghĩa là cách nhiệt, ngăn chặn thoát nhiệt hoặc khí lạnh.'
      },
      {
        id: 'u6_l1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What animal produces milk for making nomadic yogurt and tea?',
        options: ['Mares (female horses) and cows', 'Bears and wolves', 'Eagles and hawks', 'Lions and tigers'],
        correctAnswer: 'Mares (female horses) and cows',
        explanation: 'Dẫn chứng: "...from our mares and cows."'
      },
      {
        id: 'u6_l1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which condition with "unless" has the same meaning as "If you don\'t feed livestock, they will starve"?',
        options: [
          'Unless you feed livestock, they will starve.',
          'Unless you don\'t feed livestock, they starve.',
          'If you feed livestock, they will starve.',
          'Unless livestock starve, you feed them.'
        ],
        correctAnswer: 'Unless you feed livestock, they will starve.',
        explanation: '"Unless you feed..." = "If you do not feed...".'
      },
      {
        id: 'u6_l1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of this dialogue?',
        options: [
          'Exploring the traditional nomadic lifestyle and culture in a Mongolian yurt',
          'Buying sheep at a European farm auction',
          'Building modern hotels in Mongolia',
          'How to repair wool coats'
        ],
        correctAnswer: 'Exploring the traditional nomadic lifestyle and culture in a Mongolian yurt',
        explanation: 'Nội dung xoay quanh trải nghiệm thực tế về lối sống du mục, lều ger và sinh hoạt trên thảo nguyên.'
      }
    ]
  },
  {
    id: 'u6_list_d2',
    title: 'Dialogue 2: Transitioning to an Eco-Friendly Zero-Waste Lifestyle',
    description: 'Cuộc trò chuyện giữa Sarah và Nam về cách giảm rác thải nhựa, sử dụng túi vải, bình giữ nhiệt và làm phân bón hữu cơ tại nhà.',
    dialogue: [
      {
        speaker: 'Sarah',
        avatarEmoji: '👧',
        text: 'Nam, I noticed you always carry a canvas bag and a reusable metal flask with you. Are you living zero-waste?',
        textVi: 'Nam ơi, mình thấy lúc nào cậu cũng mang theo túi vải và bình giữ nhiệt kim loại. Cậu đang theo lối sống zero-waste à?'
      },
      {
        speaker: 'Nam',
        avatarEmoji: '👦',
        text: 'Yes Sarah! I started this lifestyle six months ago to reduce single-use plastic pollution in our city.',
        textVi: 'Đúng rồi Sarah! Mình bắt đầu lối sống này từ 6 tháng trước để giảm bớt ô nhiễm rác thải nhựa dùng một lần trong thành phố.'
      },
      {
        speaker: 'Sarah',
        avatarEmoji: '👧',
        text: 'Is it difficult to change daily habits so completely?',
        textVi: 'Có khó để thay đổi hoàn toàn những thói quen hàng ngày không cậu?'
      },
      {
        speaker: 'Nam',
        avatarEmoji: '👦',
        text: 'Not at all! If you take small steps one by one, you will form green habits easily.',
        textVi: 'Không hề khó đâu! Nếu cậu thực hiện từng bước nhỏ một, cậu sẽ hình thành các thói quen xanh rất dễ dàng.'
      },
      {
        speaker: 'Sarah',
        avatarEmoji: '👧',
        text: 'What do you do with kitchen food scraps like vegetable peels and coffee grounds?',
        textVi: 'Cậu làm gì với rác thực phẩm trong bếp như vỏ rau củ và bã cà phê?'
      },
      {
        speaker: 'Nam',
        avatarEmoji: '👦',
        text: 'I compost them in a small bin on my balcony. It turns into fantastic fertilizer for my potted herb garden.',
        textVi: 'Mình ủ phân hữu cơ trong một chiếc thùng nhỏ ngoài ban công. Nó biến thành loại phân bón tuyệt vời cho vườn rau thơm trồng chậu của mình.'
      },
      {
        speaker: 'Sarah',
        avatarEmoji: '👧',
        text: 'That sounds inspiring! If I start carrying my own water bottle today, will it make a real difference?',
        textVi: 'Nghe truyền cảm hứng quá! Nếu hôm nay mình bắt đầu mang bình nước riêng thì có tạo ra sự khác biệt thực sự không?'
      },
      {
        speaker: 'Nam',
        avatarEmoji: '👦',
        text: 'Definitely! If everyone saves just one plastic bottle a day, millions of plastic bottles will stay out of our oceans every year.',
        textVi: 'Chắc chắn rồi! Nếu mỗi người bớt dùng chỉ 1 chai nhựa mỗi ngày, hàng triệu chai nhựa sẽ không bị thải ra đại dương mỗi năm.'
      }
    ],
    questions: [
      {
        id: 'u6_l2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why did Nam start adopting an eco-friendly zero-waste lifestyle?',
        options: [
          'To reduce single-use plastic pollution in the city',
          'To save money for buying a luxury sports car',
          'Because his school ordered him to do it',
          'Because stores refused to sell plastic bags'
        ],
        correctAnswer: 'To reduce single-use plastic pollution in the city',
        explanation: 'Dẫn chứng: "...to reduce single-use plastic pollution in our city."'
      },
      {
        id: 'u6_l2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What everyday items does Nam regularly carry with him?',
        options: ['A canvas bag and a reusable metal flask', 'Plastic disposable cups and straws', 'Paper newspapers', 'Plastic cutlery in boxes'],
        correctAnswer: 'A canvas bag and a reusable metal flask',
        explanation: 'Dẫn chứng: "...carry a canvas bag and a reusable metal flask with you."'
      },
      {
        id: 'u6_l2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Complete the First Conditional statement: "If you take small steps one by one, you ______ green habits easily."',
        options: ['will form', 'formed', 'would form', 'forms'],
        correctAnswer: 'will form',
        explanation: 'Dẫn chứng: "If you take small steps one by one, you will form green habits easily."'
      },
      {
        id: 'u6_l2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does Nam process kitchen vegetable peels and coffee grounds?',
        options: [
          'Composts them in a bin on his balcony into organic fertilizer',
          'Burns them in the fireplace',
          'Flushes them down the kitchen sink drain',
          'Packs them into black plastic bags'
        ],
        correctAnswer: 'Composts them in a bin on his balcony into organic fertilizer',
        explanation: 'Dẫn chứng: "I compost them in a small bin on my balcony. It turns into fantastic fertilizer..."'
      },
      {
        id: 'u6_l2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What plants does Nam grow using the composted fertilizer?',
        options: ['A potted herb garden on his balcony', 'A giant oak tree', 'Pine trees', 'Cotton fields'],
        correctAnswer: 'A potted herb garden on his balcony',
        explanation: 'Dẫn chứng: "...for my potted herb garden."'
      },
      {
        id: 'u6_l2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What impact will occur if everyone saves just one plastic bottle a day?',
        options: [
          'Millions of plastic bottles will stay out of the oceans each year',
          'Water prices will increase tenfold',
          'Beverage companies will close down',
          'No impact at all'
        ],
        correctAnswer: 'Millions of plastic bottles will stay out of the oceans each year',
        explanation: 'Dẫn chứng: "...millions of plastic bottles will stay out of our oceans every year."'
      },
      {
        id: 'u6_l2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "compost" in Nam\'s response means to:',
        options: [
          'Decompose organic waste naturally into nutrient-rich soil fertilizer',
          'Throw trash on the street',
          'Melt plastic at high heat',
          'Paint walls'
        ],
        correctAnswer: 'Decompose organic waste naturally into nutrient-rich soil fertilizer',
        explanation: '"Compost" có nghĩa là ủ rác hữu cơ thành phân bón tự nhiên.'
      },
      {
        id: 'u6_l2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Complete the sentence with "unless": "We will ruin marine ecosystems ______ we cut down plastic pollution."',
        options: ['unless', 'if', 'because', 'although'],
        correctAnswer: 'unless',
        explanation: '"unless we cut down..." = "if we do not cut down plastic pollution".'
      },
      {
        id: 'u6_l2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How did Sarah feel after hearing Nam\'s eco-friendly practices?',
        options: ['She felt inspired to start carrying her own water bottle', 'She felt bored and uninterested', 'She felt angry with Nam', 'She refused to listen'],
        correctAnswer: 'She felt inspired to start carrying her own water bottle',
        explanation: 'Dẫn chứng: "That sounds inspiring! If I start carrying my own water bottle today..."'
      },
      {
        id: 'u6_l2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the primary message of this listening dialogue?',
        options: [
          'Small, practical daily habits in a zero-waste lifestyle create significant positive environmental impact',
          'Plastic bottles are superior to metal flasks',
          'How to build a balcony garden fence',
          'Buying canvas bags in fashion stores'
        ],
        correctAnswer: 'Small, practical daily habits in a zero-waste lifestyle create significant positive environmental impact',
        explanation: 'Nội dung đối thoại lan tỏa lối sống xanh và khẳng định những hành động nhỏ hàng ngày sẽ mang lại thay đổi lớn cho môi trường.'
      }
    ]
  },
  {
    id: 'u6_list_d3',
    title: 'Dialogue 3: Exploring the Digital Nomad Lifestyle',
    description: 'Cuộc trò chuyện giữa Maya và Chris về công việc từ xa, du lịch khắp nơi và bí quyết quản lý thời gian của một digital nomad.',
    dialogue: [
      {
        speaker: 'Maya',
        avatarEmoji: '👧',
        text: 'Chris, I saw your photos working with a laptop on a terrace overlooking the beach in Da Nang! Are you a digital nomad?',
        textVi: 'Chris ơi, mình thấy ảnh cậu làm việc với laptop trên sân thượng nhìn ra bãi biển Đà Nẵng! Cậu là digital nomad à?'
      },
      {
        speaker: 'Chris',
        avatarEmoji: '👦',
        text: 'Yes Maya! I work as a freelance web designer, so I can work from anywhere as long as I have a stable internet connection.',
        textVi: 'Đúng vậy Maya! Mình làm thiết kế web tự do, nên mình có thể làm việc từ bất cứ đâu miễn là có kết nối internet ổn định.'
      },
      {
        speaker: 'Maya',
        avatarEmoji: '👧',
        text: 'What do you love most about this nomadic lifestyle?',
        textVi: 'Cậu thích nhất điều gì ở lối sống du mục này?'
      },
      {
        speaker: 'Chris',
        avatarEmoji: '👦',
        text: 'The freedom to explore new cultures and cities without taking time off work. Every month, I can live in a different beautiful place.',
        textVi: 'Sự tự do khám phá các nền văn hóa và thành phố mới mà không phải xin nghỉ phép. Mỗi tháng mình có thể sống ở một địa điểm tươi đẹp khác nhau.'
      },
      {
        speaker: 'Maya',
        avatarEmoji: '👧',
        text: 'Doesn\'t it get lonely or stressful meeting project deadlines on the road?',
        textVi: 'Thế đi lại liên tục như vậy có cô đơn hay áp lực khi phải chạy hạn chót dự án không?'
      },
      {
        speaker: 'Chris',
        avatarEmoji: '👦',
        text: 'It can be. If you don\'t manage your schedule strictly, you will easily fall behind on work or burn out.',
        textVi: 'Đôi khi cũng có. Nếu cậu không quản lý lịch trình nghiêm ngặt, cậu sẽ rất dễ bị trễ việc hoặc kiệt sức.'
      },
      {
        speaker: 'Maya',
        avatarEmoji: '👧',
        text: 'Where are you traveling next month?',
        textVi: 'Tháng tới cậu dự định đi đâu?'
      },
      {
        speaker: 'Chris',
        avatarEmoji: '👦',
        text: 'If my current project finishes on time, I will fly to Hoi An to experience the lantern festival and historic ancient town.',
        textVi: 'Nếu dự án hiện tại hoàn thành đúng hạn, mình sẽ bay vào Hội An để trải nghiệm lễ hội hoa đăng và phố cổ lịch sử.'
      }
    ],
    questions: [
      {
        id: 'u6_l3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What profession does Chris work in remotely?',
        options: ['Freelance web designer', 'Airline pilot', 'Hotel chef', 'Bus driver'],
        correctAnswer: 'Freelance web designer',
        explanation: 'Dẫn chứng: "I work as a freelance web designer..."'
      },
      {
        id: 'u6_l3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What essential requirement does Chris need to work from anywhere?',
        options: ['A stable internet connection', 'A huge desktop computer tower', 'A private limousine', 'A fax machine'],
        correctAnswer: 'A stable internet connection',
        explanation: 'Dẫn chứng: "...as long as I have a stable internet connection."'
      },
      {
        id: 'u6_l3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does Chris consider the greatest perk of his lifestyle?',
        options: [
          'Freedom to explore new cultures and cities without quitting work',
          'Free hotel meals every day',
          'Never having to do any work',
          'Receiving free airline tickets from clients'
        ],
        correctAnswer: 'Freedom to explore new cultures and cities without quitting work',
        explanation: 'Dẫn chứng: "The freedom to explore new cultures and cities without taking time off work."'
      },
      {
        id: 'u6_l3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What risk did Chris mention if a digital nomad does not manage time strictly?',
        options: [
          'Falling behind on work projects and burning out',
          'Losing their laptop immediately',
          'Forgetting how to design websites',
          'Gaining too much weight'
        ],
        correctAnswer: 'Falling behind on work projects and burning out',
        explanation: 'Dẫn chứng: "If you don\'t manage your schedule strictly, you will easily fall behind on work or burn out."'
      },
      {
        id: 'u6_l3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Complete the First Conditional: "If my current project ______ on time, I will fly to Hoi An."',
        options: ['finishes', 'finished', 'will finish', 'finishing'],
        correctAnswer: 'finishes',
        explanation: 'Dẫn chứng: "If my current project finishes on time, I will fly to Hoi An..."'
      },
      {
        id: 'u6_l3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which city was Chris working in when Maya saw his photo?',
        options: ['Da Nang', 'Ha Noi', 'Can Tho', 'Phu Quoc'],
        correctAnswer: 'Da Nang',
        explanation: 'Dẫn chứng: "...working with a laptop on a terrace overlooking the beach in Da Nang..."'
      },
      {
        id: 'u6_l3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The phrase "burn out" in Chris\'s explanation means:',
        options: [
          'Become physically and emotionally exhausted from prolonged stress',
          'Set fire to something with matches',
          'Turn off computer monitors',
          'Run out of laptop battery'
        ],
        correctAnswer: 'Become physically and emotionally exhausted from prolonged stress',
        explanation: '"Burn out" có nghĩa là kiệt sức, suy sụp năng lượng vì làm việc quá sức.'
      },
      {
        id: 'u6_l3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What cultural experience does Chris want to enjoy in Hoi An?',
        options: ['The lantern festival and historic ancient town', 'A modern car exhibition', 'A ski resort', 'An amusement park roller coaster'],
        correctAnswer: 'The lantern festival and historic ancient town',
        explanation: 'Dẫn chứng: "...to experience the lantern festival and historic ancient town."'
      },
      {
        id: 'u6_l3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which sentence with "unless" is correct for Chris\'s work condition?',
        options: [
          'Unless Chris has a stable internet connection, he cannot work remotely.',
          'Unless Chris works, he will fly to Da Nang.',
          'If Chris has internet, he cannot work.',
          'Unless Hoi An is ancient, he flies there.'
        ],
        correctAnswer: 'Unless Chris has a stable internet connection, he cannot work remotely.',
        explanation: '"Unless Chris has..." = "If Chris does not have a stable internet connection...".'
      },
      {
        id: 'u6_l3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of this dialogue?',
        options: [
          'The advantages, requirements, and self-discipline needed for a digital nomad lifestyle',
          'How to build websites using HTML code only',
          'Buying beach apartments in Da Nang',
          'Taking photography lessons in Hoi An'
        ],
        correctAnswer: 'The advantages, requirements, and self-discipline needed for a digital nomad lifestyle',
        explanation: 'Chủ đề đối thoại làm rõ cơ hội và tính kỷ luật cần có của lối sống làm việc từ xa kết hợp du lịch.'
      }
    ]
  },
  {
    id: 'u6_list_d4',
    title: 'Dialogue 4: Comparing Village Tranquility to City Energy',
    description: 'Cuộc trò chuyện giữa Trang và Tom về sự khác biệt giữa cuộc sống thanh bình ở nông thôn và sự tiện nghi, sôi động của thành phố.',
    dialogue: [
      {
        speaker: 'Tom',
        avatarEmoji: '👦',
        text: 'Trang, you spent your summer break at your grandparents\' village. Did you enjoy the quiet country life?',
        textVi: 'Trang ơi, cậu đã dành kỳ nghỉ hè ở làng quê của ông bà. Cậu có thích cuộc sống thôn quê yên ả không?'
      },
      {
        speaker: 'Trang',
        avatarEmoji: '👧',
        text: 'I loved it so much, Tom! The air was crisp and pure, and we ate sweet organic vegetables picked right from the garden.',
        textVi: 'Mình thích lắm Tom à! Không khí trong lành, sảng khoái và tụi mình được ăn rau củ hữu cơ tươi ngon hái ngay tại vườn.'
      },
      {
        speaker: 'Tom',
        avatarEmoji: '👦',
        text: 'Didn\'t you miss the exciting shopping centers and cinemas in the city?',
        textVi: 'Cậu không thấy nhớ những trung tâm mua sắm và rạp chiếu phim sôi động ở thành phố à?'
      },
      {
        speaker: 'Trang',
        avatarEmoji: '👧',
        text: 'A little bit. In the city, everything is convenient and fast, but traffic jams and noisy horns give me headaches.',
        textVi: 'Một chút thôi. Ở thành phố mọi thứ đều tiện lợi và nhanh chóng, nhưng tắc đường và tiếng còi xe ầm ĩ làm mình đau đầu.'
      },
      {
        speaker: 'Tom',
        avatarEmoji: '👦',
        text: 'If I have a chance next holiday, I will definitely visit the countryside to escape city noise.',
        textVi: 'Nếu có cơ hội trong kỳ nghỉ tới, mình nhất định sẽ về quê chơi để tránh xa sự ồn ào của thành phố.'
      },
      {
        speaker: 'Trang',
        avatarEmoji: '👧',
        text: 'You should come with me! If we go fishing at the river at sunset, you will feel completely relaxed and refreshed.',
        textVi: 'Cậu nên đi cùng mình! Nếu tụi mình đi câu cá bên bờ sông lúc hoàng hôn, cậu sẽ thấy hoàn toàn thư thái và sảng khoái.'
      }
    ],
    questions: [
      {
        id: 'u6_l4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where did Trang spend her summer break?',
        options: ['At her grandparents\' village in the countryside', 'In a bustling skyscraper in Tokyo', 'At a winter ski resort', 'In a hotel near the airport'],
        correctAnswer: 'At her grandparents\' village in the countryside',
        explanation: 'Dẫn chứng: "...spent your summer break at your grandparents\' village."'
      },
      {
        id: 'u6_l4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Trang enjoy most about village life?',
        options: ['Crisp pure air and fresh organic garden vegetables', 'Riding crowded underground trains', 'Watching movies in huge IMAX cinemas', 'Fast food deliveries'],
        correctAnswer: 'Crisp pure air and fresh organic garden vegetables',
        explanation: 'Dẫn chứng: "The air was crisp and pure, and we ate sweet organic vegetables picked right from the garden."'
      },
      {
        id: 'u6_l4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What aspect of city living causes headaches for Trang?',
        options: ['Traffic jams and loud car horns', 'Fresh garden vegetables', 'Quiet mornings with birdsong', 'Riding bicycles on paths'],
        correctAnswer: 'Traffic jams and loud car horns',
        explanation: 'Dẫn chứng: "...traffic jams and noisy horns give me headaches."'
      },
      {
        id: 'u6_l4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Complete the First Conditional: "If I have a chance next holiday, I ______ the countryside."',
        options: ['will definitely visit', 'visited', 'would visit', 'visiting'],
        correctAnswer: 'will definitely visit',
        explanation: 'Dẫn chứng: "If I have a chance next holiday, I will definitely visit the countryside..."'
      },
      {
        id: 'u6_l4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What relaxing activity did Trang invite Tom to do at sunset?',
        options: ['Fishing at the river at sunset', 'Running a city marathon', 'Shopping at the mall', 'Studying math formulas'],
        correctAnswer: 'Fishing at the river at sunset',
        explanation: 'Dẫn chứng: "If we go fishing at the river at sunset, you will feel completely relaxed..."'
      },
      {
        id: 'u6_l4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "crisp" when describing air means:',
        options: ['Cool, fresh, and invigorating', 'Dirty and smoggy', 'Hot and oily', 'Smoky and dry'],
        correctAnswer: 'Cool, fresh, and invigorating',
        explanation: '"Crisp air" có nghĩa là không khí mát mẻ, trong trẻo, sảng khoái.'
      },
      {
        id: 'u6_l4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What main advantage of city life did Tom and Trang agree upon?',
        options: ['Convenience, fast services, shopping, and cinemas', 'Endless quiet fields', 'Clean river water', 'Growing vegetables in gardens'],
        correctAnswer: 'Convenience, fast services, shopping, and cinemas',
        explanation: 'Dẫn chứng: "...In the city, everything is convenient and fast..."'
      },
      {
        id: 'u6_l4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Complete the sentence with "unless": "You will remain stressed ______ you take time to rest in nature."',
        options: ['unless', 'if', 'because', 'when'],
        correctAnswer: 'unless',
        explanation: '"unless you take time..." = "if you do not take time to rest".'
      },
      {
        id: 'u6_l4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How will Tom feel if they go fishing at sunset according to Trang?',
        options: ['Completely relaxed and refreshed', 'Bored and exhausted', 'Frightened of water', 'Very busy'],
        correctAnswer: 'Completely relaxed and refreshed',
        explanation: 'Dẫn chứng: "...you will feel completely relaxed and refreshed."'
      },
      {
        id: 'u6_l4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main subject of this dialogue?',
        options: [
          'Contrasting rural peace and freshness with urban convenience and noise',
          'How to catch fish with bamboo poles',
          'Cooking organic soup recipes',
          'Planning a movie night in the city'
        ],
        correctAnswer: 'Contrasting rural peace and freshness with urban convenience and noise',
        explanation: 'Đoạn đối thoại so sánh những trải nghiệm giữa sự bình yên thôn quê và tiện ích hiện đại nơi phố thị.'
      }
    ]
  },
  {
    id: 'u6_list_d5',
    title: 'Dialogue 5: Healthy Daily Routines and Active Living',
    description: 'Cuộc trò chuyện giữa Jack và An về việc duy trì thói quen tập thể dục, uống đủ nước và ngủ đủ giấc để có lối sống khỏe mạnh.',
    dialogue: [
      {
        speaker: 'Jack',
        avatarEmoji: '👦',
        text: 'An, you always seem full of positive energy and vitality in class! What is your secret?',
        textVi: 'An ơi, lúc nào trong lớp cậu cũng tràn đầy năng lượng tích cực và sức sống! Bí quyết của cậu là gì thế?'
      },
      {
        speaker: 'An',
        avatarEmoji: '👧',
        text: 'I maintain a strict active morning routine, Jack. I wake up at six, do thirty minutes of jogging, and eat a hearty breakfast.',
        textVi: 'Mình duy trì thói quen vận động nghiêm túc vào buổi sáng đấy Jack. Mình dậy lúc 6 giờ, chạy bộ 30 phút và ăn bữa sáng thịnh soạn.'
      },
      {
        speaker: 'Jack',
        avatarEmoji: '👦',
        text: 'I often stay up past midnight scrolling on my phone, and in the morning I feel exhausted and sleepy.',
        textVi: 'Mình thường thức khuya quá nửa đêm lướt điện thoại, nên buổi sáng mình thấy kiệt sức và buồn ngủ lắm.'
      },
      {
        speaker: 'An',
        avatarEmoji: '👧',
        text: 'If you put your phone away thirty minutes before bedtime, you will fall asleep much faster and sleep deeply.',
        textVi: 'Nếu cậu cất điện thoại trước khi đi ngủ 30 phút, cậu sẽ ngủ nhanh hơn và có giấc ngủ sâu hơn rất nhiều.'
      },
      {
        speaker: 'Jack',
        avatarEmoji: '👦',
        text: 'What about daily nutrition and water intake?',
        textVi: 'Thế còn về chế độ dinh dưỡng và lượng nước uống hàng ngày thì sao?'
      },
      {
        speaker: 'An',
        avatarEmoji: '👧',
        text: 'Unless you drink at least two liters of water a day, your body will easily suffer from dehydration and headaches.',
        textVi: 'Nếu cậu không uống ít nhất 2 lít nước mỗi ngày, cơ thể cậu sẽ rất dễ bị thiếu nước và đau đầu đấy.'
      },
      {
        speaker: 'Jack',
        avatarEmoji: '👦',
        text: 'I will start adjusting my daily habits tonight! Can I jog with you tomorrow morning?',
        textVi: 'Mình sẽ bắt đầu điều chỉnh thói quen ngay tối nay! Sáng mai mình có thể chạy bộ cùng cậu được không?'
      },
      {
        speaker: 'An',
        avatarEmoji: '👧',
        text: 'Sure! If we jog together around the park, we will motivate each other to stay fit and healthy.',
        textVi: 'Chắc chắn rồi! Nếu tụi mình cùng chạy quanh công viên, tụi mình sẽ truyền động lực cho nhau để giữ gìn vóc dáng và sức khỏe.'
      }
    ],
    questions: [
      {
        id: 'u6_l5_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is An\'s morning routine that keeps her energetic?',
        options: [
          'Waking up at six, jogging for 30 minutes, and eating a hearty breakfast',
          'Sleeping until noon and skipping breakfast',
          'Playing computer games until 8 AM',
          'Drinking three cups of black coffee without food'
        ],
        correctAnswer: 'Waking up at six, jogging for 30 minutes, and eating a hearty breakfast',
        explanation: 'Dẫn chứng: "I wake up at six, do thirty minutes of jogging, and eat a hearty breakfast."'
      },
      {
        id: 'u6_l5_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why did Jack often feel exhausted and sleepy in the morning?',
        options: [
          'Because he stayed up past midnight scrolling on his phone',
          'Because he ran a marathon every night',
          'Because he had no bed to sleep in',
          'Because he drank too much milk'
        ],
        correctAnswer: 'Because he stayed up past midnight scrolling on his phone',
        explanation: 'Dẫn chứng: "I often stay up past midnight scrolling on my phone, and in the morning I feel exhausted..."'
      },
      {
        id: 'u6_l5_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Complete the First Conditional: "If you put your phone away before bedtime, you ______ much faster."',
        options: ['will fall asleep', 'fell asleep', 'would fall asleep', 'falling asleep'],
        correctAnswer: 'will fall asleep',
        explanation: 'Dẫn chứng: "If you put your phone away thirty minutes before bedtime, you will fall asleep much faster..."'
      },
      {
        id: 'u6_l5_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How much water does An recommend drinking daily to prevent dehydration?',
        options: ['At least two liters a day', 'Only one tiny cup a week', 'Ten liters every hour', 'Zero water'],
        correctAnswer: 'At least two liters a day',
        explanation: 'Dẫn chứng: "Unless you drink at least two liters of water a day..."'
      },
      {
        id: 'u6_l5_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What condition using "unless" did An explain about water intake?',
        options: [
          'Unless you drink at least two liters of water a day, your body will suffer from dehydration.',
          'Unless you drink water, you will have energy.',
          'If you drink water, you will have headaches.',
          'Unless dehydration happens, you drink juice.'
        ],
        correctAnswer: 'Unless you drink at least two liters of water a day, your body will suffer from dehydration.',
        explanation: 'Dẫn chứng: "Unless you drink at least two liters of water a day, your body will easily suffer from dehydration and headaches."'
      },
      {
        id: 'u6_l5_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What activity did Jack ask to join An in tomorrow morning?',
        options: ['Jogging together around the park', 'Playing video games', 'Eating fast food', 'Watching television'],
        correctAnswer: 'Jogging together around the park',
        explanation: 'Dẫn chứng: "Can I jog with you tomorrow morning?"'
      },
      {
        id: 'u6_l5_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "vitality" in Jack\'s observation refers to:',
        options: ['Lively energy, health, and strength', 'The cost of running shoes', 'The brightness of smartphone screens', 'Being tall'],
        correctAnswer: 'Lively energy, health, and strength',
        explanation: '"Vitality" có nghĩa là nguồn sinh lực, sự khỏe khoắn và dồi dào sức sống.'
      },
      {
        id: 'u6_l5_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "dehydration" means:',
        options: [
          'A harmful lack of sufficient water in the body',
          'Drinking too much fresh milk',
          'Having too much exercise',
          'Being very hungry'
        ],
        correctAnswer: 'A harmful lack of sufficient water in the body',
        explanation: '"Dehydration" là tình trạng cơ thể bị mất nước, thiếu nước.'
      },
      {
        id: 'u6_l5_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What benefit will occur if they jog together around the park?',
        options: [
          'They will motivate each other to stay fit and healthy',
          'They will win cash prizes immediately',
          'They will become professional track athletes overnight',
          'They will never feel tired again'
        ],
        correctAnswer: 'They will motivate each other to stay fit and healthy',
        explanation: 'Dẫn chứng: "...we will motivate each other to stay fit and healthy."'
      },
      {
        id: 'u6_l5_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of this dialogue?',
        options: [
          'Building healthy active routines through exercise, good sleep hygiene, and proper hydration',
          'How to buy the latest smartphone model',
          'The rules of professional track and field competitions',
          'Cooking heavy late-night snacks'
        ],
        correctAnswer: 'Building healthy active routines through exercise, good sleep hygiene, and proper hydration',
        explanation: 'Đoạn đối thoại thảo luận về cách xây dựng lối sống lành mạnh thông qua tập thể dục, giấc ngủ và uống đủ nước.'
      }
    ]
  }
];
