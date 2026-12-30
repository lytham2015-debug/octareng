import { Question } from '../../types';

export interface ReadingPassageOption {
  id: string;
  title: string;
  passageEn: string;
  passageVi: string;
  wordCount: number;
  questions: Question[];
}

export const UNIT_9_READING_PASSAGES: ReadingPassageOption[] = [
  {
    id: 'u9_read_p1',
    title: 'Passage 1: Preparing for Powerful Typhoons in Coastal Viet Nam',
    passageEn: `Due to its lengthy tropical coastline, Viet Nam frequently encounters severe typhoons during the annual monsoon season between June and November. When a super typhoon approaches the mainland from the East Sea, meteorological agencies issue urgent color-coded disaster warnings across television, radio, and mobile alert networks. Coastal residents immediately take vital precautionary measures: fishermen anchor their fishing vessels securely in sheltered harbors, families reinforce tin roofs with heavy sandbags, and local authorities trim dangerous tree branches along city streets. Essential survival kits—containing drinking water bottles, non-perishable canned food, first-aid bandages, waterproof flashlights, extra batteries, and portable radios—are carefully prepared in advance. In low-lying and flood-prone coastal zones, civil defense rescue teams swiftly evacuate elderly citizens, pregnant women, and young children to fortified community shelters before the ferocious gale-force winds and storm surges arrive.`,
    passageVi: `Do có bờ biển nhiệt đới trải dài, Việt Nam thường xuyên phải hứng chịu những cơn bão dữ dội trong mùa mưa bão hàng năm từ tháng 6 đến tháng 11. Khi một siêu bão tiến gần đất liền từ Biển Đông, các cơ quan khí tượng phát đi cảnh báo thiên tai khẩn cấp được mã hóa theo màu sắc trên truyền hình, đài phát thanh và mạng cảnh báo di động. Người dân vùng ven biển lập tức thực hiện các biện pháp phòng ngừa sống còn: ngư dân neo đậu tàu thuyền kiên cố trong các âu tàu trú ẩn, các gia đình chằng chống mái tôn bằng các bao cát nặng, và chính quyền địa phương cắt tỉa các cành cây nguy hiểm dọc đường phố. Bộ dụng cụ sinh tồn thiết yếu—gồm nước uống đóng chai, đồ hộp khô không dễ hỏng, băng gạc sơ cứu, đèn pin chống nước, pin dự phòng và đài radio cầm tay—được chuẩn bị chu đáo trước. Tại các vùng trũng thấp và dễ ngập ven biển, các đội cứu hộ phòng vệ dân sự nhanh chóng sơ tán người già, phụ nữ mang thai và trẻ nhỏ đến các nơi trú ẩn kiên cố trước khi những cơn gió bão cuồng phong và nước dâng ập tới.`,
    wordCount: 153,
    questions: [
      {
        id: 'u9_r1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why does Viet Nam frequently experience severe typhoons?',
        options: [
          'Due to its lengthy tropical coastline along the East Sea',
          'Because it has high snow-capped mountains',
          'Because there are no trees in the country',
          'Because it is located in the Arctic Circle'
        ],
        correctAnswer: 'Due to its lengthy tropical coastline along the East Sea',
        explanation: 'Dẫn chứng: "Due to its lengthy tropical coastline, Viet Nam frequently encounters severe typhoons..."'
      },
      {
        id: 'u9_r1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'During which months does the typhoon season typically occur in Viet Nam?',
        options: ['Between June and November', 'Between January and March', 'Only on New Year\'s Day', 'During dry April only'],
        correctAnswer: 'Between June and November',
        explanation: 'Dẫn chứng: "...during the annual monsoon season between June and November."'
      },
      {
        id: 'u9_r1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do meteorological agencies notify the public about incoming storms?',
        options: [
          'Via color-coded warnings on TV, radio, and mobile alerts',
          'By sending paper letters via horses',
          'By painting billboards green',
          'By ringing church bells once a year'
        ],
        correctAnswer: 'Via color-coded warnings on TV, radio, and mobile alerts',
        explanation: 'Dẫn chứng: "...meteorological agencies issue urgent color-coded disaster warnings across television, radio, and mobile alert networks."'
      },
      {
        id: 'u9_r1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do fishermen do to protect their boats before the storm strikes?',
        options: [
          'Anchor their vessels securely in sheltered harbors',
          'Sail far out into the deep open ocean',
          'Paint their boats with bright colors',
          'Sell all their boats immediately'
        ],
        correctAnswer: 'Anchor their vessels securely in sheltered harbors',
        explanation: 'Dẫn chứng: "...fishermen anchor their fishing vessels securely in sheltered harbors..."'
      },
      {
        id: 'u9_r1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do families reinforce their tin roofs against destructive winds?',
        options: ['With heavy sandbags', 'With paper ribbons', 'With plastic straws', 'With flower petals'],
        correctAnswer: 'With heavy sandbags',
        explanation: 'Dẫn chứng: "...families reinforce tin roofs with heavy sandbags..."'
      },
      {
        id: 'u9_r1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which essential items are included in an emergency survival kit?',
        options: [
          'Water bottles, canned food, first-aid bandages, flashlight, and radio',
          'Expensive diamond necklaces and video game consoles',
          'Fresh ice cream and frozen cakes',
          'Heavy wooden armchairs and sofas'
        ],
        correctAnswer: 'Water bottles, canned food, first-aid bandages, flashlight, and radio',
        explanation: 'Dẫn chứng: "...drinking water bottles, non-perishable canned food, first-aid bandages, waterproof flashlights, extra batteries, and portable radios..."'
      },
      {
        id: 'u9_r1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who is prioritized during the evacuation process from flood-prone zones?',
        options: [
          'Elderly citizens, pregnant women, and young children',
          'Young professional athletes only',
          'Tourists with heavy luggage',
          'Only factory managers'
        ],
        correctAnswer: 'Elderly citizens, pregnant women, and young children',
        explanation: 'Dẫn chứng: "...swiftly evacuate elderly citizens, pregnant women, and young children to fortified community shelters..."'
      },
      {
        id: 'u9_r1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "ferocious" in the last line is closest in meaning to:',
        options: ['Fierce, violent, and powerful', 'Mild and gentle', 'Pleasant and sunny', 'Quiet and slow'],
        correctAnswer: 'Fierce, violent, and powerful',
        explanation: 'Ferocious = fierce, extremely violent (dữ dội, hung hãn, cuồng phong).'
      },
      {
        id: 'u9_r1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why are tree branches trimmed along city streets before a typhoon?',
        options: [
          'To prevent strong winds from blowing them onto power lines and cars',
          'To sell firewood to tourists',
          'To make birds fly away',
          'To paint the trees easily'
        ],
        correctAnswer: 'To prevent strong winds from blowing them onto power lines and cars',
        explanation: 'Cắt tỉa cành cây để tránh gãy đổ vào đường dây điện và xe cộ khi gió bão quét qua.'
      },
      {
        id: 'u9_r1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main purpose of this reading passage?',
        options: [
          'To describe safety preparations and evacuation procedures for typhoons in Viet Nam',
          'To teach readers how to construct a wooden fishing vessel',
          'To explain the history of television broadcasting in Asia',
          'To recommend hotels for summer holidays in Da Nang'
        ],
        correctAnswer: 'To describe safety preparations and evacuation procedures for typhoons in Viet Nam',
        explanation: 'Mục đích chính là mô tả các biện pháp phòng chống bão và quy trình sơ tán an toàn tại Việt Nam.'
      }
    ]
  },
  {
    id: 'u9_read_p2',
    title: 'Passage 2: Earthquakes, Tsunamis, and Life-Saving Safety Guidelines',
    passageEn: `Earthquakes are sudden, violent tremors of the Earth's crust caused by tectonic plate friction deep underground. When massive undersea earthquakes occur, the abrupt displacement of the seabed can generate catastrophic ocean waves called tsunamis. These giant walls of water travel across oceans at speeds exceeding 700 kilometers per hour, devastating coastal cities upon landfall. To protect yourself during an earthquake indoors, experts mandate the universal "Drop, Cover, and Hold On" drill: drop down onto your hands and knees, take cover under a sturdy desk or table, and hold on firmly until the violent shaking ceases. Avoid standing near glass windows, heavy bookcases, or hanging light fixtures that could collapse. If you are near a beach and feel a powerful earthquake or observe the ocean water receding unusually far, run immediately to high ground or upper floors of reinforced concrete buildings without waiting for official tsunami warning sirens.`,
    passageVi: `Động đất là những rung chuyển đột ngột và dữ dội của vỏ Trái Đất do sự ma sát giữa các mảng kiến tạo sâu dưới lòng đất. Khi các trận động đất lớn dưới đáy biển xảy ra, sự dịch chuyển đột ngột của đáy biển có thể tạo ra những đợt sóng thần thảm khốc gọi là tsunami. Những bức tường nước khổng lồ này di chuyển qua đại dương với vận tốc trên 700 km/giờ, tàn phá các thành phố ven biển khi đổ bộ vào bờ. Để tự bảo vệ bản thân khi động đất xảy ra trong nhà, các chuyên gia bắt buộc quy tắc vàng "Drop, Cover, and Hold On" (Quỳ xuống, Che chắn, và Giữ chặt): quỳ sụp xuống hai tay và đầu gối, chui xuống gầm một chiếc bàn vững chãi để che chắn, và giữ chặt cho đến khi rung lắc chấm dứt. Tránh đứng gần cửa kính, giá sách nặng hoặc đèn chùm treo có thể rơi sập. Nếu bạn ở gần bãi biển và cảm nhận động đất mạnh hoặc thấy nước biển rút ra xa bất thường, hãy chạy ngay lên vùng đất cao hoặc các tầng cao của tòa nhà bê tông cốt thép mà không cần đợi còi báo động sóng thần chính thức.`,
    wordCount: 157,
    questions: [
      {
        id: 'u9_r2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What causes earthquakes according to the passage?',
        options: [
          'Tectonic plate friction deep beneath the Earth\'s crust',
          'Heavy rainfall in tropical forests',
          'Strong sea breezes blowing on beaches',
          'Volcanic steam cooling down in lakes'
        ],
        correctAnswer: 'Tectonic plate friction deep beneath the Earth\'s crust',
        explanation: 'Dẫn chứng: "...caused by tectonic plate friction deep underground."'
      },
      {
        id: 'u9_r2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What can happen when a massive earthquake occurs under the seabed?',
        options: [
          'It can trigger giant destructive tsunami waves',
          'It creates a mountain of pure gold',
          'It stops all ocean currents permanently',
          'It turns sea water into fresh drinkable tea'
        ],
        correctAnswer: 'It can trigger giant destructive tsunami waves',
        explanation: 'Dẫn chứng: "...undersea earthquakes occur, the abrupt displacement of the seabed can generate catastrophic ocean waves called tsunamis."'
      },
      {
        id: 'u9_r2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How fast can tsunami waves travel across deep oceans?',
        options: ['At speeds exceeding 700 km/h', 'At 10 km/h', 'At the speed of a walking person', 'They do not move at all'],
        correctAnswer: 'At speeds exceeding 700 km/h',
        explanation: 'Dẫn chứng: "...travel across oceans at speeds exceeding 700 kilometers per hour..."'
      },
      {
        id: 'u9_r2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the universal life-saving drill recommended during an indoor earthquake?',
        options: ['Drop, Cover, and Hold On', 'Run, Jump, and Shout', 'Stand on top of the roof', 'Open all windows and take pictures'],
        correctAnswer: 'Drop, Cover, and Hold On',
        explanation: 'Dẫn chứng: "...the universal \'Drop, Cover, and Hold On\' drill..."'
      },
      {
        id: 'u9_r2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where should you take cover during an earthquake indoors?',
        options: ['Under a sturdy desk or table', 'Directly under a heavy chandelier', 'Right in front of large glass mirrors', 'Inside an elevator'],
        correctAnswer: 'Under a sturdy desk or table',
        explanation: 'Dẫn chứng: "...take cover under a sturdy desk or table, and hold on firmly..."'
      },
      {
        id: 'u9_r2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why should you stay away from glass windows and heavy bookcases during tremors?',
        options: [
          'They can shatter or topple over, causing severe injury',
          'They are made of expensive antique materials',
          'They block the Wi-Fi signal in the room',
          'They attract lightning bolts'
        ],
        correctAnswer: 'They can shatter or topple over, causing severe injury',
        explanation: 'Dẫn chứng: "Avoid standing near glass windows, heavy bookcases... that could collapse."'
      },
      {
        id: 'u9_r2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What natural warning sign of an approaching tsunami can be observed at the beach?',
        options: [
          'The ocean water receding unusually far from the shoreline',
          'Fish jumping happily onto the sand',
          'The sky turning bright rainbow colors',
          'The sand turning into green grass'
        ],
        correctAnswer: 'The ocean water receding unusually far from the shoreline',
        explanation: 'Dẫn chứng: "...observe the ocean water receding unusually far, run immediately to high ground..."'
      },
      {
        id: 'u9_r2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "abrupt" in the first paragraph means:',
        options: ['Sudden and unexpected', 'Very slow and gradual', 'Pleasant and gentle', 'Regular and planned'],
        correctAnswer: 'Sudden and unexpected',
        explanation: 'Abrupt = sudden, unexpected (đột ngột, bất ngờ).'
      },
      {
        id: 'u9_r2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where should people on the coast flee when a tsunami threatens?',
        options: [
          'To high ground or upper floors of reinforced concrete buildings',
          'Into small wooden boats near the beach',
          'Under beach umbrellas on the sand',
          'Into underground basements near the shore'
        ],
        correctAnswer: 'To high ground or upper floors of reinforced concrete buildings',
        explanation: 'Dẫn chứng: "...run immediately to high ground or upper floors of reinforced concrete buildings..."'
      },
      {
        id: 'u9_r2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main idea of this passage?',
        options: [
          'Explaining the nature of earthquakes and tsunamis and essential survival rules',
          'Teaching readers how to scuba dive in deep water',
          'Describing how to build furniture from bamboo',
          'The history of ancient Japanese architecture'
        ],
        correctAnswer: 'Explaining the nature of earthquakes and tsunamis and essential survival rules',
        explanation: 'Bài đọc giải thích cơ chế của động đất, sóng thần và cung cấp các quy tắc thoát hiểm sinh tồn quan trọng.'
      }
    ]
  },
  {
    id: 'u9_read_p3',
    title: 'Passage 3: Courageous Rescue Workers and Post-Disaster Relief Efforts',
    passageEn: `In the catastrophic aftermath of natural disasters—such as flash floods, severe landslides, and volcanic eruptions—search and rescue teams play an indispensable role in saving lives. Courageous firefighters, military soldiers, medical paramedics, and trained volunteer rescuers work around the clock in perilous conditions. Equipped with specialized sniffer dogs, acoustic listening devices, and heavy hydraulic excavators, they navigate debris piles to locate and extract trapped survivors. Concurrently, international humanitarian agencies and local charities mobilize urgent emergency relief supplies. Convoys of trucks and rescue helicopters transport thousands of clean drinking water cartons, warm blankets, instant noodles, dry clothes, and water purification tablets to cut-off disaster zones. Temporary medical field hospitals are established to treat injured victims and prevent the outbreak of waterborne infectious diseases. The solidarity and compassion of the global community bring hope to affected communities as they rebuild their lives.`,
    passageVi: `Trong hậu quả thảm khốc của các thảm họa thiên nhiên—như lũ quét, sạt lở đất nghiêm trọng và núi lửa phun trào—các đội tìm kiếm và cứu nạn đóng vai trò không thể thiếu để cứu sống con người. Những người lính cứu hỏa dũng cảm, các chiến sĩ quân đội, nhân viên y tế và tình nguyện viên cứu hộ làm việc ngày đêm trong điều kiện nguy hiểm. Được trang bị chó nghiệp vụ đánh hơi, thiết bị dò âm thanh và máy xúc thủy lực hạng nặng, họ vượt qua đống đổ nát để định vị và giải cứu những người sống sót bị mắc kẹt. Đồng thời, các tổ chức nhân đạo quốc tế và các tổ chức từ thiện địa phương huy động hàng cứu trợ khẩn cấp. Các đoàn xe tải và trực thăng cứu hộ vận chuyển hàng ngàn thùng nước uống sạch, chăn ấm, mì gói, quần áo khô và viên khử khuẩn nước đến các vùng thiên tai bị cô lập. Các bệnh viện dã chiến y tế tạm thời được dựng lên để điều trị nạn nhân bị thương và ngăn chặn sự bùng phát dịch bệnh truyền nhiễm lây qua nguồn nước. Tình đoàn kết và lòng nhân ái của cộng đồng mang lại hy vọng cho người dân vùng lũ khi họ xây dựng lại cuộc sống.`,
    wordCount: 154,
    questions: [
      {
        id: 'u9_r3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Who forms the search and rescue teams mentioned in the passage?',
        options: [
          'Firefighters, military soldiers, paramedics, and volunteer rescuers',
          'Only television actors and fashion designers',
          'Tourists on vacation',
          'Bank cashiers and shop assistants'
        ],
        correctAnswer: 'Firefighters, military soldiers, paramedics, and volunteer rescuers',
        explanation: 'Dẫn chứng: "Courageous firefighters, military soldiers, medical paramedics, and trained volunteer rescuers..."'
      },
      {
        id: 'u9_r3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What equipment helps rescuers locate trapped survivors under rubble?',
        options: [
          'Sniffer dogs, acoustic listening devices, and hydraulic excavators',
          'Fireworks and loud rock music drums',
          'Video game controllers and VR headsets',
          'Magnifying glasses made of plastic'
        ],
        correctAnswer: 'Sniffer dogs, acoustic listening devices, and hydraulic excavators',
        explanation: 'Dẫn chứng: "Equipped with specialized sniffer dogs, acoustic listening devices, and heavy hydraulic excavators..."'
      },
      {
        id: 'u9_r3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What relief items are transported to cut-off disaster areas?',
        options: [
          'Drinking water, blankets, instant noodles, clothes, and water purification tablets',
          'Expensive luxury watches and sports cars',
          'Ice cream and birthday balloons',
          'Heavy marble statues'
        ],
        correctAnswer: 'Drinking water, blankets, instant noodles, clothes, and water purification tablets',
        explanation: 'Dẫn chứng: "...clean drinking water cartons, warm blankets, instant noodles, dry clothes, and water purification tablets..."'
      },
      {
        id: 'u9_r3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How are relief goods delivered to remote areas cut off by floodwaters?',
        options: ['By convoys of trucks and rescue helicopters', 'By submarine only', 'By hot air balloons', 'By horse carts'],
        correctAnswer: 'By convoys of trucks and rescue helicopters',
        explanation: 'Dẫn chứng: "Convoys of trucks and rescue helicopters transport thousands of clean drinking water cartons..."'
      },
      {
        id: 'u9_r3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why are temporary medical field hospitals established in disaster zones?',
        options: [
          'To treat injured victims and prevent waterborne disease outbreaks',
          'To sell expensive medical equipment',
          'To train new medical students for university',
          'To host celebratory community banquets'
        ],
        correctAnswer: 'To treat injured victims and prevent waterborne disease outbreaks',
        explanation: 'Dẫn chứng: "Temporary medical field hospitals are established to treat injured victims and prevent the outbreak of waterborne infectious diseases."'
      },
      {
        id: 'u9_r3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "perilous" in the first paragraph is closest in meaning to:',
        options: ['Extremely dangerous and risky', 'Safe and comfortable', 'Boring and dull', 'Fun and entertaining'],
        correctAnswer: 'Extremely dangerous and risky',
        explanation: 'Perilous = hazardous, dangerous, risky (hiểm nguy, đầy rủi ro).'
      },
      {
        id: 'u9_r3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the purpose of water purification tablets in flood situations?',
        options: [
          'To disinfect dirty water and make it safe for drinking',
          'To change water into fruit juice',
          'To freeze water into ice blocks',
          'To boil water in five seconds'
        ],
        correctAnswer: 'To disinfect dirty water and make it safe for drinking',
        explanation: 'Viên khử khuẩn nước (water purification tablets) giúp diệt vi khuẩn trong nước lũ để có nước uống an toàn.'
      },
      {
        id: 'u9_r3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does "solidarity" in the final sentence mean?',
        options: ['Mutual support, unity, and shared responsibility among people', 'Living in isolation alone', 'Fighting with neighbors', 'Shopping for luxury goods'],
        correctAnswer: 'Mutual support, unity, and shared responsibility among people',
        explanation: 'Solidarity là tình đoàn kết, sự gắn bó và tương thân tương ái giữa con người với nhau.'
      },
      {
        id: 'u9_r3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which phrase best describes the working conditions of rescue workers?',
        options: ['Working around the clock in perilous and exhausting environments', 'Relaxing in luxurious hotels', 'Working only one hour per week', 'Sitting in air-conditioned offices'],
        correctAnswer: 'Working around the clock in perilous and exhausting environments',
        explanation: 'Dẫn chứng: "...work around the clock in perilous conditions."'
      },
      {
        id: 'u9_r3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the primary message of this passage?',
        options: [
          'Highlighting the heroism of rescue workers and the importance of humanitarian relief',
          'How to train dogs for circus tricks',
          'The best recipes for cooking instant noodles',
          'A tourist guide to volcanic mountains'
        ],
        correctAnswer: 'Highlighting the heroism of rescue workers and the importance of humanitarian relief',
        explanation: 'Bài đọc ca ngợi tinh thần quả cảm của lực lượng cứu hộ và tầm quan trọng của các nỗ lực cứu trợ nhân đạo.'
      }
    ]
  },
  {
    id: 'u9_read_p4',
    title: 'Passage 4: Advanced Satellite Technology and Climate Disaster Early Warnings',
    passageEn: `In recent decades, scientific advancements in meteorological satellites, artificial intelligence, and deep-sea seismic sensors have revolutionized global disaster preparedness. High-resolution weather satellites orbiting the Earth monitor storm formations, tracking wind velocity, atmospheric pressure, and moisture levels in real time. When abnormal geological vibrations or oceanic pressure anomalies occur, automated early warning systems instantly transmit high-priority alerts to government disaster management centers and citizens' smartphones within seconds. These crucial warnings provide coastal residents and vulnerable communities with precious hours to reinforce infrastructure, secure fishing boats, and complete evacuations before landfall. Furthermore, schools and workplaces regularly conduct comprehensive evacuation drills, educating pupils on how to respond calmly during earthquakes, tornadoes, or floods. Combining cutting-edge technology with community readiness significantly reduces casualties and mitigates economic damage caused by severe natural disasters.`,
    passageVi: `Trong những thập kỷ gần đây, những tiến bộ khoa học về vệ tinh khí tượng, trí tuệ nhân tạo và cảm biến địa chấn dưới đáy biển sâu đã cách mạng hóa công tác chuẩn bị ứng phó với thiên tai trên toàn cầu. Các vệ tinh thời tiết độ phân giải cao quay quanh Trái Đất theo dõi sự hình thành bão, đo đạc vận tốc gió, áp suất khí quyển và độ ẩm theo thời gian thực. Khi xảy ra các rung động địa chất bất thường hoặc biến động áp suất đại dương, hệ thống cảnh báo sớm tự động sẽ lập tức truyền tín hiệu cảnh báo ưu tiên cao tới các trung tâm quản lý thiên tai và điện thoại thông minh của người dân chỉ trong vài giây. Những cảnh báo quan trọng này mang lại cho người dân ven biển và cộng đồng dễ bị tổn thương những giờ vàng quý giá để gia cố cơ sở hạ tầng, neo đậu tàu thuyền và hoàn tất việc sơ tán trước khi bão đổ bộ. Hơn nữa, các trường học và nơi làm việc thường xuyên tổ chức các buổi diễn tập sơ tán toàn diện, giáo dục học sinh cách ứng phó bình tĩnh khi có động đất, lốc xoáy hoặc lũ lụt. Việc kết hợp công nghệ hiện đại với sự sẵn sàng của cộng đồng giúp giảm đáng kể thương vong và giảm thiểu thiệt hại kinh tế do thiên tai gây ra.`,
    wordCount: 158,
    questions: [
      {
        id: 'u9_r4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What technologies have revolutionized global disaster preparedness according to the passage?',
        options: [
          'Weather satellites, artificial intelligence, and deep-sea seismic sensors',
          'Steam engines and mechanical pocket watches',
          'Paper maps and oil lamps',
          'Social media video games'
        ],
        correctAnswer: 'Weather satellites, artificial intelligence, and deep-sea seismic sensors',
        explanation: 'Dẫn chứng: "...scientific advancements in meteorological satellites, artificial intelligence, and deep-sea seismic sensors have revolutionized global disaster preparedness."'
      },
      {
        id: 'u9_r4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do high-resolution weather satellites monitor in real time?',
        options: [
          'Storm formations, wind velocity, atmospheric pressure, and moisture',
          'The prices of gold in banks',
          'The speed of cars in city centers',
          'The migratory habits of birds only'
        ],
        correctAnswer: 'Storm formations, wind velocity, atmospheric pressure, and moisture',
        explanation: 'Dẫn chứng: "...monitor storm formations, tracking wind velocity, atmospheric pressure, and moisture levels in real time."'
      },
      {
        id: 'u9_r4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How quickly can automated early warning systems deliver alerts to smartphones?',
        options: ['Within seconds', 'After several weeks', 'In two years', 'Only after the disaster ends'],
        correctAnswer: 'Within seconds',
        explanation: 'Dẫn chứng: "...transmit high-priority alerts to government disaster management centers and citizens\' smartphones within seconds."'
      },
      {
        id: 'u9_r4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why are the hours before a typhoon strikes described as "precious"?',
        options: [
          'They allow time to reinforce buildings, secure boats, and complete safe evacuations',
          'They give people time to sleep without alarms',
          'They allow shops to raise prices',
          'They are good for swimming in open seas'
        ],
        correctAnswer: 'They allow time to reinforce buildings, secure boats, and complete safe evacuations',
        explanation: 'Dẫn chứng: "These crucial warnings provide coastal residents and vulnerable communities with precious hours to reinforce infrastructure, secure fishing boats, and complete evacuations..."'
      },
      {
        id: 'u9_r4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the benefit of conducting regular evacuation drills in schools and workplaces?',
        options: [
          'Educating people on how to respond calmly and safely during emergencies',
          'Helping students skip classes permanently',
          'Testing who can run fastest to win medals',
          'Finding lost backpacks'
        ],
        correctAnswer: 'Educating people on how to respond calmly and safely during emergencies',
        explanation: 'Dẫn chứng: "...educating pupils on how to respond calmly during earthquakes, tornadoes, or floods."'
      },
      {
        id: 'u9_r4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "anomalies" in paragraph 1 is closest in meaning to:',
        options: ['Irregularities or unusual deviations from normal patterns', 'Standard daily temperatures', 'Common predictable events', 'Pleasant weather conditions'],
        correctAnswer: 'Irregularities or unusual deviations from normal patterns',
        explanation: 'Anomaly có nghĩa là sự dị thường, bất thường so với quy luật tự nhiên.'
      },
      {
        id: 'u9_r4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "mitigates" in the final sentence means:',
        options: ['Reduces the severity or seriousness of something', 'Increases the danger', 'Creates new problems', 'Ignores the damage'],
        correctAnswer: 'Reduces the severity or seriousness of something',
        explanation: 'Mitigate = làm dịu, giảm thiểu mức độ nghiêm trọng (mitigate economic damage).'
      },
      {
        id: 'u9_r4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which combination effectively reduces casualties during extreme natural events?',
        options: [
          'Cutting-edge technology combined with community readiness and education',
          'Ignoring weather news and staying outside',
          'Building wooden huts on riverbanks',
          'Closing all hospitals and clinics'
        ],
        correctAnswer: 'Cutting-edge technology combined with community readiness and education',
        explanation: 'Dẫn chứng: "Combining cutting-edge technology with community readiness significantly reduces casualties..."'
      },
      {
        id: 'u9_r4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where are seismic sensors placed to detect submarine earthquakes early?',
        options: ['In the deep sea', 'On top of pine trees', 'In kitchen cupboards', 'In shopping mall parking lots'],
        correctAnswer: 'In the deep sea',
        explanation: 'Dẫn chứng: "...deep-sea seismic sensors have revolutionized global disaster preparedness."'
      },
      {
        id: 'u9_r4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the best title for this passage?',
        options: [
          'How Early Warning Technology and Drills Protect Communities from Natural Disasters',
          'The History of Video Games',
          'Why People Love Living on Mountains',
          'How to Build Wooden Ships'
        ],
        correctAnswer: 'How Early Warning Technology and Drills Protect Communities from Natural Disasters',
        explanation: 'Nội dung bài viết tổng hợp vai trò của công nghệ cảnh báo sớm và sự chuẩn bị của cộng đồng đối với thảm họa thiên tai.'
      }
    ]
  }
];
