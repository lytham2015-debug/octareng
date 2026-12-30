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

export const UNIT_2_LISTENING_DIALOGUES: ListeningDialogueOption[] = [
  {
    id: 'u2_list_d1',
    title: 'Dialogue 1: Visiting Grandparents\' Orchard in the Countryside',
    description: 'Lắng nghe cuộc trò chuyện giữa Peter và Lan về chuyến về quê thăm ông bà, thu hoạch trái cây và cho gia cầm ăn.',
    dialogue: [
      {
        speaker: 'Peter',
        avatarEmoji: '👦',
        text: 'Hi Lan! How was your weekend trip to your grandparents\' village in Bac Giang?',
        textVi: 'Chào Lan! Chuyến đi cuối tuần về quê ông bà ở Bắc Giang của cậu thế nào?'
      },
      {
        speaker: 'Lan',
        avatarEmoji: '👧',
        text: 'It was fantastic, Peter! The countryside air is so fresh, and life feels much more peaceful than in Ha Noi.',
        textVi: 'Tuyệt vời lắm Peter! Không khí ở làng quê rất trong lành, và cuộc sống cảm giác yên bình hơn ở Hà Nội nhiều.'
      },
      {
        speaker: 'Peter',
        avatarEmoji: '👦',
        text: 'What activities did you do while you were there?',
        textVi: 'Cậu đã làm những hoạt động gì khi ở đó?'
      },
      {
        speaker: 'Lan',
        avatarEmoji: '👧',
        text: 'In the morning, I woke up earlier than usual to help my grandmother feed the poultry and pick ripe lychees in the fruit orchard.',
        textVi: 'Buổi sáng, mình thức dậy sớm hơn thường lệ để giúp bà cho gia cầm ăn và hái vải chín trong vườn cây ăn quả.'
      },
      {
        speaker: 'Peter',
        avatarEmoji: '👦',
        text: 'Did you meet the local village children?',
        textVi: 'Cậu có gặp các bạn nhỏ trong làng không?'
      },
      {
        speaker: 'Lan',
        avatarEmoji: '👧',
        text: 'Yes! In the afternoon, we flew colorful kites along the vast river dike. Country kids can control big kites much more skillfully than I can!',
        textVi: 'Có chứ! Buổi chiều, tụi mình thả những cánh diều rực rỡ dọc bờ đê sông bao la. Các bạn nhỏ ở quê điều khiển diều khéo léo hơn mình nhiều!'
      },
      {
        speaker: 'Peter',
        avatarEmoji: '👦',
        text: 'That sounds amazing! I really hope to visit your grandparents\' village during the next harvest season.',
        textVi: 'Nghe tuyệt quá! Mình thực sự hy vọng được đến thăm quê ông bà cậu vào mùa gặt tới.'
      }
    ],
    questions: [
      {
        id: 'u2_l1_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where did Lan go for her weekend trip?',
        options: [
          'To her grandparents\' village in Bac Giang',
          'To a beach resort in Da Nang',
          'To a crowded shopping mall in Ha Noi',
          'To an amusement park in Singapore'
        ],
        correctAnswer: 'To her grandparents\' village in Bac Giang',
        explanation: 'Dẫn chứng: Peter hỏi "...trip to your grandparents\' village in Bac Giang?"'
      },
      {
        id: 'u2_l1_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How did Lan describe the countryside atmosphere compared to Ha Noi?',
        options: [
          'Fresh air and much more peaceful',
          'Noisy and full of traffic jams',
          'Boring and extremely dark',
          'Cold and polluted'
        ],
        correctAnswer: 'Fresh air and much more peaceful',
        explanation: 'Dẫn chứng: Lan nói "...fresh, and life feels much more peaceful than in Ha Noi."'
      },
      {
        id: 'u2_l1_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Lan help her grandmother do in the morning?',
        options: [
          'Feed the poultry and pick ripe lychees in the orchard',
          'Cook food in a luxury city restaurant',
          'Fix an electric motorbike',
          'Buy clothes in a supermarket'
        ],
        correctAnswer: 'Feed the poultry and pick ripe lychees in the orchard',
        explanation: 'Dẫn chứng: Lan nói "...help my grandmother feed the poultry and pick ripe lychees in the fruit orchard."'
      },
      {
        id: 'u2_l1_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What time did Lan wake up in the village?',
        options: [
          'Earlier than usual',
          'At 12:00 PM noon',
          'Later than in the city',
          'At midnight'
        ],
        correctAnswer: 'Earlier than usual',
        explanation: 'Dẫn chứng: Lan nói "In the morning, I woke up earlier than usual..."'
      },
      {
        id: 'u2_l1_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where did Lan and the village children fly kites in the afternoon?',
        options: [
          'Along the vast river dike',
          'On the roof of the school',
          'Inside a sports stadium',
          'At the airport runway'
        ],
        correctAnswer: 'Along the vast river dike',
        explanation: 'Dẫn chứng: Lan nói "...flew colorful kites along the vast river dike."'
      },
      {
        id: 'u2_l1_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do village children control kites compared to Lan?',
        options: [
          'Much more skillfully than Lan',
          'More awkwardly and slowly',
          'Less enthusiastically',
          'Exactly the same'
        ],
        correctAnswer: 'Much more skillfully than Lan',
        explanation: 'Dẫn chứng: Lan nhận xét "Country kids can control big kites much more skillfully than I can!"'
      },
      {
        id: 'u2_l1_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What comparative form of the adverb "skillfully" is used by Lan?',
        options: ['more skillfully', 'skillfullier', 'most skillfully', 'skillfully'],
        correctAnswer: 'more skillfully',
        explanation: 'Trạng từ nhiều âm tiết dùng: more skillfully.'
      },
      {
        id: 'u2_l1_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What fruit did Lan harvest with her grandmother?',
        options: ['Lychees', 'Apples', 'Grapes', 'Durians'],
        correctAnswer: 'Lychees',
        explanation: 'Dẫn chứng: Lan nói "...pick ripe lychees in the fruit orchard."'
      },
      {
        id: 'u2_l1_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does Peter hope to do in the future?',
        options: [
          'Visit Lan\'s grandparents\' village during harvest season',
          'Buy a house in downtown Ha Noi',
          'Stop going on weekend trips',
          'Learn to drive a train'
        ],
        correctAnswer: 'Visit Lan\'s grandparents\' village during harvest season',
        explanation: 'Dẫn chứng: Peter nói "I really hope to visit your grandparents\' village during the next harvest season."'
      },
      {
        id: 'u2_l1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which phrase best summarizes the tone of this conversation?',
        options: [
          'Enthusiastic and joyful about rural life experiences',
          'Angry and disappointed with bad weather',
          'Scared and nervous about country animals',
          'Bored and uninterested in traveling'
        ],
        correctAnswer: 'Enthusiastic and joyful about rural life experiences',
        explanation: 'Cả hai bạn đều rất hào hứng và thích thú khi nói về vẻ đẹp và trải nghiệm ở vùng nông thôn.'
      }
    ]
  },
  {
    id: 'u2_list_d2',
    title: 'Dialogue 2: Helping During the Busy Rice Harvest',
    description: 'Lắng nghe cuộc trao đổi giữa Minh và chú Tuấn về công việc gặt lúa bằng máy đập liên hợp và sự nhộn nhịp của ngày mùa.',
    dialogue: [
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'Uncle Tuan, the paddy fields look so golden today! Are we starting the harvest now?',
        textVi: 'Chú Tuấn ơi, hôm nay cánh đồng lúa trông vàng rực rỡ quá! Chúng ta bắt đầu gặt lúa bây giờ phải không chú?'
      },
      {
        speaker: 'Uncle Tuan',
        avatarEmoji: '👨‍🌾',
        text: 'Yes, Minh! The combine harvester has just arrived. It can harvest and thresh ten tons of rice in just one hour.',
        textVi: 'Đúng rồi Minh! Máy gặt đập liên hợp vừa mới tới. Nó có thể gặt và tuốt 10 tấn lúa chỉ trong một giờ.'
      },
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'Wow, that is fast! Did people use to harvest everything by hand?',
        textVi: 'Oa, nhanh thật đấy! Ngày xưa mọi người đều gặt bằng tay hết ạ?'
      },
      {
        speaker: 'Uncle Tuan',
        avatarEmoji: '👨‍🌾',
        text: 'That is right. In the past, we had to work much harder with sickles under the hot sun. Now, machines do the heavy work more efficiently.',
        textVi: 'Đúng vậy cháu. Trước kia, các bác phải làm việc vất vả hơn nhiều bằng liềm dưới trời nắng gắt. Giờ đây, máy móc làm các việc nặng nhọc hiệu quả hơn nhiều.'
      },
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'How can I help you today, Uncle Tuan?',
        textVi: 'Hôm nay cháu có thể giúp chú việc gì ạ?'
      },
      {
        speaker: 'Uncle Tuan',
        avatarEmoji: '👨‍🌾',
        text: 'You and your cousins can load the dry rice bags onto the tractor trailer. Remember to stack them carefully so they won\'t fall.',
        textVi: 'Cháu và các anh chị em có thể bốc các bao thóc khô lên rơ-moóc máy kéo. Nhớ xếp cẩn thận để không bị rơi nhé.'
      },
      {
        speaker: 'Minh',
        avatarEmoji: '👦',
        text: 'Got it, Uncle Tuan! We will work as quickly and carefully as possible!',
        textVi: 'Dạ cháu hiểu rồi chú Tuấn! Tụi cháu sẽ làm nhanh và cẩn thận hết sức có thể ạ!'
      }
    ],
    questions: [
      {
        id: 'u2_l2_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do the paddy fields look on harvest day?',
        options: ['Golden and ripe', 'Dark and flooded', 'Dry and empty', 'Covered in thick snow'],
        correctAnswer: 'Golden and ripe',
        explanation: 'Dẫn chứng: Minh nói "the paddy fields look so golden today!"'
      },
      {
        id: 'u2_l2_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How much rice can the combine harvester process in one hour?',
        options: ['Ten tons', 'One ton', 'One hundred kilograms', 'Fifty kilograms'],
        correctAnswer: 'Ten tons',
        explanation: 'Dẫn chứng: Chú Tuấn nói "...harvest and thresh ten tons of rice in just one hour."'
      },
      {
        id: 'u2_l2_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What tool did farmers use to harvest rice by hand in the past?',
        options: ['Sickles', 'Scissors', 'Knives', 'Axes'],
        correctAnswer: 'Sickles',
        explanation: 'Dẫn chứng: Chú Tuấn nói "...work much harder with sickles under the hot sun."'
      },
      {
        id: 'u2_l2_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How did farmers work in the past compared to today?',
        options: [
          'Much harder with heavy manual labor',
          'Much more easily with computers',
          'Without any effort at all',
          'Only during the night'
        ],
        correctAnswer: 'Much harder with heavy manual labor',
        explanation: 'Dẫn chứng: Chú Tuấn nói "In the past, we had to work much harder with sickles..."'
      },
      {
        id: 'u2_l2_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do modern machines perform heavy agricultural work?',
        options: [
          'More efficiently',
          'Less productively',
          'More dangerously',
          'Slower than humans'
        ],
        correctAnswer: 'More efficiently',
        explanation: 'Dẫn chứng: "...machines do the heavy work more efficiently."'
      },
      {
        id: 'u2_l2_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What task did Uncle Tuan give Minh and his cousins?',
        options: [
          'Load dry rice bags onto the tractor trailer',
          'Drive the combine harvester alone',
          'Cook lunch for fifty workers',
          'Catch ducks in the canal'
        ],
        correctAnswer: 'Load dry rice bags onto the tractor trailer',
        explanation: 'Dẫn chứng: "...load the dry rice bags onto the tractor trailer."'
      },
      {
        id: 'u2_l2_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why did Uncle Tuan remind Minh to stack the bags carefully?',
        options: [
          'So they won\'t fall off the trailer',
          'To make the bags heavier',
          'To hide the rice from birds',
          'To count how many bags there are'
        ],
        correctAnswer: 'So they won\'t fall off the trailer',
        explanation: 'Dẫn chứng: "...stack them carefully so they won\'t fall."'
      },
      {
        id: 'u2_l2_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the comparative form of the short adverb "hard"?',
        options: ['harder', 'more hard', 'hardliest', 'more hardly'],
        correctAnswer: 'harder',
        explanation: 'Hard là trạng từ ngắn đặc biệt, so sánh hơn là "harder" (không dùng more hard hay hardly).'
      },
      {
        id: 'u2_l2_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What means of transport will pull the trailer of rice bags?',
        options: ['A tractor', 'A bicycle', 'A canoe', 'A helicopter'],
        correctAnswer: 'A tractor',
        explanation: 'Dẫn chứng: "...onto the tractor trailer."'
      },
      {
        id: 'u2_l2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How did Minh promise to carry out the task?',
        options: [
          'As quickly and carefully as possible',
          'As slowly as possible',
          'Carelessly without checking',
          'By asking others to do it all'
        ],
        correctAnswer: 'As quickly and carefully as possible',
        explanation: 'Dẫn chứng: Minh khẳng định "We will work as quickly and carefully as possible!"'
      }
    ]
  },
  {
    id: 'u2_list_d3',
    title: 'Dialogue 3: Herding Cattle and Flying Kites on the Dike',
    description: 'Lắng nghe cuộc nói chuyện giữa Nam và Hoa khi cùng nhau chăn trâu trên đồng cỏ và thả diều lộng gió trên bờ đê.',
    dialogue: [
      {
        speaker: 'Hoa',
        avatarEmoji: '👧',
        text: 'Nam, look at the herd of water buffaloes! They are grazing so peacefully on the vast pasture.',
        textVi: 'Nam ơi, nhìn đàn trâu kìa! Chúng đang gặm cỏ thanh bình trên đồng cỏ bao la.'
      },
      {
        speaker: 'Nam',
        avatarEmoji: '👦',
        text: 'Yes, Hoa! We have to herd them closer to the shade of the banyan tree before the midday sun gets too hot.',
        textVi: 'Ừ Hoa! Tụi mình phải lùa đàn trâu lại gần bóng cây đa trước khi nắng trưa trở nên quá gay gắt.'
      },
      {
        speaker: 'Hoa',
        avatarEmoji: '👧',
        text: 'Your herding dog, Lucky, runs so fast! He obeys your commands more promptly than my dog does.',
        textVi: 'Chú chó chăn gia súc Lucky của cậu chạy nhanh thật đấy! Nó nghe theo mệnh lệnh của cậu nhanh chóng hơn chú chó của mình.'
      },
      {
        speaker: 'Nam',
        avatarEmoji: '👦',
        text: 'Thanks! I trained Lucky every morning. After herding, shall we fly our handmade paper kites on the river dike?',
        textVi: 'Cảm ơn cậu! Mình huấn luyện Lucky mỗi sáng đấy. Sau khi chăn trâu xong, tụi mình ra bờ đê sông thả diều giấy tự làm nhé?'
      },
      {
        speaker: 'Hoa',
        avatarEmoji: '👧',
        text: 'Great idea! The afternoon breeze is blowing stronger today. Our kites will definitely fly higher and stay in the sky longer!',
        textVi: 'Ý kiến hay đấy! Gió chiều hôm nay thổi mạnh hơn. Diều của tụi mình chắc chắn sẽ bay cao hơn và lượn trên trời lâu hơn!'
      },
      {
        speaker: 'Nam',
        avatarEmoji: '👦',
        text: 'Awesome! Let\'s tie the kite strings securely and get ready to run!',
        textVi: 'Tuyệt vời! Hãy buộc dây diều thật chắc chắn rồi chuẩn bị chạy đón gió nào!'
      }
    ],
    questions: [
      {
        id: 'u2_l3_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What animals were grazing on the vast pasture?',
        options: ['Water buffaloes', 'Wild tigers', 'Polar bears', 'Elephants'],
        correctAnswer: 'Water buffaloes',
        explanation: 'Dẫn chứng: Hoa nói "...look at the herd of water buffaloes!"'
      },
      {
        id: 'u2_l3_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where did Nam want to herd the buffaloes to avoid the midday sun?',
        options: [
          'Under the shade of the banyan tree',
          'Inside a concrete garage',
          'Into the deep river center',
          'Behind the village temple'
        ],
        correctAnswer: 'Under the shade of the banyan tree',
        explanation: 'Dẫn chứng: Nam nói "...closer to the shade of the banyan tree before the midday sun gets too hot."'
      },
      {
        id: 'u2_l3_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the name of Nam\'s herding dog?',
        options: ['Lucky', 'Max', 'Rocky', 'Buddy'],
        correctAnswer: 'Lucky',
        explanation: 'Dẫn chứng: Hoa nói "Your herding dog, Lucky, runs so fast!"'
      },
      {
        id: 'u2_l3_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does Lucky obey Nam\'s commands compared to Hoa\'s dog?',
        options: [
          'More promptly',
          'More slowly and stubbornly',
          'With fear and hesitation',
          'Without listening at all'
        ],
        correctAnswer: 'More promptly',
        explanation: 'Dẫn chứng: Hoa nhận xét "He obeys your commands more promptly than my dog does."'
      },
      {
        id: 'u2_l3_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'When did Nam train his dog Lucky?',
        options: ['Every morning', 'Once a year', 'Only during holidays', 'Late at night'],
        correctAnswer: 'Every morning',
        explanation: 'Dẫn chứng: Nam nói "I trained Lucky every morning."'
      },
      {
        id: 'u2_l3_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What kind of kites did Nam and Hoa bring to the river dike?',
        options: ['Handmade paper kites', 'Expensive plastic drones', 'Electric remote airplanes', 'Silk flags'],
        correctAnswer: 'Handmade paper kites',
        explanation: 'Dẫn chứng: Nam nói "...fly our handmade paper kites on the river dike?"'
      },
      {
        id: 'u2_l3_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why will the kites fly higher and stay up longer today?',
        options: [
          'Because the breeze is blowing stronger',
          'Because it is raining heavily',
          'Because the kites are made of metal',
          'Because there is no wind at all'
        ],
        correctAnswer: 'Because the breeze is blowing stronger',
        explanation: 'Dẫn chứng: Hoa nói "The afternoon breeze is blowing stronger today. Our kites will definitely fly higher..."'
      },
      {
        id: 'u2_l3_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the comparative form of the adverb "high"?',
        options: ['higher', 'more high', 'more highly', 'highest'],
        correctAnswer: 'higher',
        explanation: 'High là trạng từ ngắn, so sánh hơn là "higher".'
      },
      {
        id: 'u2_l3_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the comparative form of the adverb "promptly"?',
        options: ['more promptly', 'promptlier', 'most promptly', 'promptlyer'],
        correctAnswer: 'more promptly',
        explanation: 'Promptly là trạng từ có đuôi -ly, dạng so sánh hơn là "more promptly".'
      },
      {
        id: 'u2_l3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did Nam remind Hoa to do before running with the kites?',
        options: [
          'Tie the kite strings securely',
          'Feed the buffaloes more grass',
          'Go back home for lunch',
          'Leave the dog behind'
        ],
        correctAnswer: 'Tie the kite strings securely',
        explanation: 'Dẫn chứng: Nam nói "Let\'s tie the kite strings securely and get ready to run!"'
      }
    ]
  },
  {
    id: 'u2_list_d4',
    title: 'Dialogue 4: Comparing City Life and Countryside Living',
    description: 'Lắng nghe cuộc thảo luận thú vị giữa Nick và Mai về sự khác biệt giữa nhịp sống đô thị và sự bình yên ở thôn quê.',
    dialogue: [
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'Mai, you spent two weeks at your cousin\'s farm last month, right? How was it compared to city life in Da Nang?',
        textVi: 'Mai ơi, tháng trước cậu ở lại trang trại nhà anh họ hai tuần đúng không? So với cuộc sống thành phố ở Đà Nẵng thì thế nào?'
      },
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'There is a huge contrast, Nick! In the countryside, vehicles move more slowly, and you hardly hear any honking horns.',
        textVi: 'Khác biệt lớn lắm Nick! Ở quê, xe cộ đi lại chậm rãi hơn, và cậu hầu như chẳng nghe thấy tiếng còi xe nào.'
      },
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'Do people interact with each other more frequently than city neighbors?',
        textVi: 'Mọi người có giao lưu với nhau thường xuyên hơn hàng xóm thành phố không?'
      },
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'Definitely! Villagers treat each other more warmly and hospitably. In the evening, neighbors gather on the front porch to drink tea and share daily stories.',
        textVi: 'Chắc chắn rồi! Dân làng đối đãi với nhau ấm áp và hiếu khách hơn. Buổi tối, hàng xóm tụ họp trước hiên nhà uống trà và chia sẻ chuyện thường ngày.'
      },
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'What about daily expenses and healthy food?',
        textVi: 'Thế còn chi phí sinh hoạt và thực phẩm lành mạnh thì sao?'
      },
      {
        speaker: 'Mai',
        avatarEmoji: '👧',
        text: 'Organic vegetables and fresh fish cost much less than in supermarkets. People can live more economically and healthily in rural areas.',
        textVi: 'Rau hữu cơ và cá tươi có giá rẻ hơn nhiều so với trong siêu thị. Mọi người có thể sống tiết kiệm và khỏe mạnh hơn ở vùng nông thôn.'
      },
      {
        speaker: 'Nick',
        avatarEmoji: '👦',
        text: 'I see! Now I understand why many people love moving to the countryside to enjoy nature and peaceful retirement.',
        textVi: 'Tớ hiểu rồi! Giờ thì tớ hiểu vì sao nhiều người thích về quê để tận hưởng thiên nhiên và an hưởng tuổi già thanh bình.'
      }
    ],
    questions: [
      {
        id: 'u2_l4_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How long did Mai stay at her cousin\'s farm?',
        options: ['Two weeks', 'Two days', 'Two months', 'One year'],
        correctAnswer: 'Two weeks',
        explanation: 'Dẫn chứng: Nick hỏi "Mai, you spent two weeks at your cousin\'s farm..."'
      },
      {
        id: 'u2_l4_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do vehicles move in the countryside compared to the city?',
        options: [
          'More slowly with very little honking',
          'Much faster with dangerous speeding',
          'In constant bumper-to-bumper jams',
          'Without any headlights'
        ],
        correctAnswer: 'More slowly with very little honking',
        explanation: 'Dẫn chứng: Mai nói "...vehicles move more slowly, and you hardly hear any honking horns."'
      },
      {
        id: 'u2_l4_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do villagers treat each other compared to city neighbors?',
        options: [
          'More warmly and hospitably',
          'More coldly and selfishly',
          'With total silence and fear',
          'Without ever greeting each other'
        ],
        correctAnswer: 'More warmly and hospitably',
        explanation: 'Dẫn chứng: Mai nói "Villagers treat each other more warmly and hospitably."'
      },
      {
        id: 'u2_l4_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do neighbors do on the front porch in the evening?',
        options: [
          'Drink tea and share daily stories',
          'Watch movies in private rooms',
          'Argue about property boundaries',
          'Work on office spreadsheets'
        ],
        correctAnswer: 'Drink tea and share daily stories',
        explanation: 'Dẫn chứng: "...neighbors gather on the front porch to drink tea and share daily stories."'
      },
      {
        id: 'u2_l4_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How are the prices of fresh vegetables and fish in the countryside?',
        options: [
          'They cost much less than in supermarkets',
          'They are ten times more expensive',
          'They are not available at all',
          'They are imported from overseas'
        ],
        correctAnswer: 'They cost much less than in supermarkets',
        explanation: 'Dẫn chứng: Mai nói "Organic vegetables and fresh fish cost much less than in supermarkets."'
      },
      {
        id: 'u2_l4_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How can people live in rural areas according to Mai?',
        options: [
          'More economically and healthily',
          'More stressfully and dangerously',
          'With higher living costs',
          'In complete boredom and poverty'
        ],
        correctAnswer: 'More economically and healthily',
        explanation: 'Dẫn chứng: Mai nói "People can live more economically and healthily in rural areas."'
      },
      {
        id: 'u2_l4_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the comparative adverb form of "frequently"?',
        options: ['more frequently', 'frequentlier', 'most frequently', 'frequentlyer'],
        correctAnswer: 'more frequently',
        explanation: 'Frequently là trạng từ dài, so sánh hơn là "more frequently".'
      },
      {
        id: 'u2_l4_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the comparative adverb form of "warmly"?',
        options: ['more warmly', 'warmlier', 'most warmly', 'warmlyer'],
        correctAnswer: 'more warmly',
        explanation: 'Warmly có đuôi -ly, so sánh hơn dùng "more warmly".'
      },
      {
        id: 'u2_l4_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do many people love moving to the countryside according to Nick\'s conclusion?',
        options: [
          'To enjoy nature and peaceful retirement',
          'To open high-rise office towers',
          'To drive racing sports cars',
          'To escape school homework forever'
        ],
        correctAnswer: 'To enjoy nature and peaceful retirement',
        explanation: 'Dẫn chứng: Nick nói "...why many people love moving to the countryside to enjoy nature and peaceful retirement."'
      },
      {
        id: 'u2_l4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which city does Nick mention in the beginning of the dialogue?',
        options: ['Da Nang', 'Tokyo', 'London', 'Sydney'],
        correctAnswer: 'Da Nang',
        explanation: 'Dẫn chứng: Nick hỏi "...compared to city life in Da Nang?"'
      }
    ]
  },
  {
    id: 'u2_list_d5',
    title: 'Dialogue 5: Traditional Craft Village and Ceramic Making',
    description: 'Lắng nghe cuộc trao đổi tại làng gốm truyền thống giữa nghệ nhân Bác Ba và bạn học sinh Tom về cách nhào đất và nặn gốm.',
    dialogue: [
      {
        speaker: 'Tom',
        avatarEmoji: '👦',
        text: 'Good morning, Uncle Ba! Is this the famous Bat Trang pottery workshop?',
        textVi: 'Cháu chào Bác Ba ạ! Đây có phải là xưởng gốm Bát Tràng nổi tiếng không bác?'
      },
      {
        speaker: 'Uncle Ba',
        avatarEmoji: '👨‍🎨',
        text: 'Welcome, Tom! Yes, our family has practiced ceramic making for over five generations.',
        textVi: 'Chào mừng Tom! Đúng rồi cháu, gia đình bác đã làm nghề gốm sứ này hơn năm thế hệ rồi.'
      },
      {
        speaker: 'Tom',
        avatarEmoji: '👦',
        text: 'Your hands shape the wet clay so smoothly on the spinning potter\'s wheel!',
        textVi: 'Đôi bàn tay bác tạo hình đất sét ướt trên bàn xoay mượt mà quá ạ!'
      },
      {
        speaker: 'Uncle Ba',
        avatarEmoji: '👨‍🎨',
        text: 'Thank you! To create a symmetrical vase, you must control your finger pressure more steadily and patiently.',
        textVi: 'Cảm ơn cháu! Để tạo ra một chiếc bình cân xứng, cháu phải kiểm soát lực ngón tay đều đặn và kiên nhẫn hơn.'
      },
      {
        speaker: 'Tom',
        avatarEmoji: '👦',
        text: 'Can I try making a small ceramic cup by myself, Uncle Ba?',
        textVi: 'Cháu có thể tự tay thử làm một chiếc cốc gốm nhỏ được không Bác Ba?'
      },
      {
        speaker: 'Uncle Ba',
        avatarEmoji: '👨‍🎨',
        text: 'Of course! Sit here, spin the wheel slowly, and guide the clay more gently than you normally do.',
        textVi: 'Tất nhiên rồi! Cháu ngồi đây, xoay bàn xoay từ từ và nắn đất sét nhẹ nhàng hơn bình thường nhé.'
      },
      {
        speaker: 'Tom',
        avatarEmoji: '👦',
        text: 'Wow, this is truly an art! I appreciate traditional craftsmen much more deeply now.',
        textVi: 'Oa, đây thực sự là một nghệ thuật! Giờ đây cháu càng thấu hiểu và trân trọng các nghệ nhân truyền thống sâu sắc hơn.'
      }
    ],
    questions: [
      {
        id: 'u2_l5_q1',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which traditional craft village is Tom visiting?',
        options: [
          'Bat Trang pottery village',
          'Van Phuc silk village',
          'Dong Ho painting village',
          'Non Nuoc stone carving village'
        ],
        correctAnswer: 'Bat Trang pottery village',
        explanation: 'Dẫn chứng: Tom hỏi "Is this the famous Bat Trang pottery workshop?"'
      },
      {
        id: 'u2_l5_q2',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How many generations has Uncle Ba\'s family made ceramics?',
        options: ['Over five generations', 'Only one year', 'Two generations', 'Ten centuries'],
        correctAnswer: 'Over five generations',
        explanation: 'Dẫn chứng: Bác Ba nói "...family has practiced ceramic making for over five generations."'
      },
      {
        id: 'u2_l5_q3',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What tool is used to spin and shape wet clay?',
        options: [
          'Potter\'s wheel',
          'Electric hammer',
          'Sewing machine',
          'Computer printer'
        ],
        correctAnswer: 'Potter\'s wheel',
        explanation: 'Dẫn chứng: "...on the spinning potter\'s wheel!"'
      },
      {
        id: 'u2_l5_q4',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How must one control finger pressure to create a symmetrical vase?',
        options: [
          'More steadily and patiently',
          'As violently and quickly as possible',
          'Without looking at the clay',
          'By hitting the clay with a stick'
        ],
        correctAnswer: 'More steadily and patiently',
        explanation: 'Dẫn chứng: Bác Ba chỉ bảo "...control your finger pressure more steadily and patiently."'
      },
      {
        id: 'u2_l5_q5',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What item did Tom want to try making?',
        options: [
          'A small ceramic cup',
          'A giant ceramic statue',
          'A glass window',
          'A wooden chair'
        ],
        correctAnswer: 'A small ceramic cup',
        explanation: 'Dẫn chứng: Tom hỏi "Can I try making a small ceramic cup by myself...?"'
      },
      {
        id: 'u2_l5_q6',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How did Uncle Ba advise Tom to spin the wheel and guide the clay?',
        options: [
          'Spin the wheel slowly and guide the clay more gently',
          'Spin at maximum speed and press hard',
          'Stop the wheel and use dry soil',
          'Pour cold water all over the table'
        ],
        correctAnswer: 'Spin the wheel slowly and guide the clay more gently',
        explanation: 'Dẫn chứng: Bác Ba dặn "...spin the wheel slowly, and guide the clay more gently..."'
      },
      {
        id: 'u2_l5_q7',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the comparative form of the adverb "gently"?',
        options: ['more gently', 'gentlier', 'most gently', 'gentlyer'],
        correctAnswer: 'more gently',
        explanation: 'Gently là trạng từ có đuôi -ly, so sánh hơn là "more gently".'
      },
      {
        id: 'u2_l5_q8',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the comparative form of the adverb "steadily"?',
        options: ['more steadily', 'steadilier', 'most steadily', 'steadyer'],
        correctAnswer: 'more steadily',
        explanation: 'Trạng từ đuôi -ly: more steadily.'
      },
      {
        id: 'u2_l5_q9',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does Tom feel after trying ceramic making?',
        options: [
          'Appreciates traditional craftsmen much more deeply',
          'Feels bored and wants to leave quickly',
          'Dislikes traditional pottery',
          'Thinks making ceramics requires no skill'
        ],
        correctAnswer: 'Appreciates traditional craftsmen much more deeply',
        explanation: 'Dẫn chứng câu kết: "I appreciate traditional craftsmen much more deeply now."'
      },
      {
        id: 'u2_l5_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What adjective describes a vase that has balanced proportions on both sides?',
        options: ['Symmetrical', 'Crooked', 'Broken', 'Flat'],
        correctAnswer: 'Symmetrical',
        explanation: '"Symmetrical" nghĩa là đối xứng, cân đối.'
      }
    ]
  }
];
