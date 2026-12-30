import { Question } from '../../types';

export interface ReadingPassageOption {
  id: string;
  title: string;
  passageEn: string;
  passageVi: string;
  wordCount: number;
  questions: Question[];
}

export const UNIT_7_READING_PASSAGES: ReadingPassageOption[] = [
  {
    id: 'u7_read_p1',
    title: 'Passage 1: The Menace of Single-Use Plastic in Marine Ecosystems',
    passageEn: `Single-use plastics pose one of the greatest environmental threats to our planet today. Millions of tons of plastic bags, drinking straws, bottles, and food packaging are discarded into rivers and oceans every year. Because synthetic plastic does not biodegrade naturally, it gradually breaks down into minuscule fragments known as microplastics. Marine creatures, including sea turtles, dolphins, and seabirds, often mistake brightly colored plastic debris for food, which blocks their digestive systems and leads to starvation. Furthermore, toxic chemicals from discarded plastics leach into the seawater, poisoning coral reefs and contaminating the global marine food chain. To combat this critical issue, many coastal communities are enacting strict bans on disposable plastic items, organizing regular beach cleanups, and encouraging residents to adopt reusable alternatives such as stainless steel bottles and cloth bags.`,
    passageVi: `Đồ nhựa dùng một lần đặt ra một trong những mối đe dọa môi trường lớn nhất đối với hành tinh chúng ta ngày nay. Hàng triệu tấn túi nilon, ống hút, chai lọ và bao bì thực phẩm bị vứt bỏ xuống sông ngòi và đại dương mỗi năm. Vì nhựa tổng hợp không tự phân hủy sinh học, nó dần dần vỡ vụn thành các mảnh siêu nhỏ được gọi là vi nhựa. Các sinh vật biển, bao gồm rùa biển, cá heo và chim biển, thường nhầm lẫn rác thải nhựa có màu sắc rực rỡ là thức ăn, gây tắc nghẽn hệ tiêu hóa và dẫn đến chết đói. Hơn nữa, các chất hóa học độc hại từ nhựa phân rã ngấm vào nước biển, đầu độc các rạn san hô và làm ô nhiễm chuỗi thức ăn biển toàn cầu. Để đối phó với vấn đề cấp bách này, nhiều cộng đồng ven biển đang ban hành lệnh cấm nghiêm ngặt đối với các sản phẩm nhựa dùng một lần, tổ chức dọn dẹp bãi biển định kỳ và khuyến khích người dân sử dụng các vật dụng thay thế tái sử dụng như bình inox và túi vải.`,
    wordCount: 147,
    questions: [
      {
        id: 'u7_r1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What constitutes one of the greatest environmental threats mentioned in the text?',
        options: ['Single-use plastics', 'Solar panels', 'Organic farming', 'Electric vehicles'],
        correctAnswer: 'Single-use plastics',
        explanation: 'Dẫn chứng: "Single-use plastics pose one of the greatest environmental threats to our planet today."'
      },
      {
        id: 'u7_r1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What happens to synthetic plastic since it does not biodegrade naturally?',
        options: [
          'It breaks down into minuscule fragments called microplastics',
          'It completely evaporates into harmless clean steam',
          'It turns into nutritious organic plant fertilizer',
          'It dissolves instantly in cold ocean water'
        ],
        correctAnswer: 'It breaks down into minuscule fragments called microplastics',
        explanation: 'Dẫn chứng: "...it gradually breaks down into minuscule fragments known as microplastics."'
      },
      {
        id: 'u7_r1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do marine creatures like sea turtles and dolphins swallow plastic debris?',
        options: [
          'They mistake brightly colored plastic for food',
          'They use plastic to build warm ocean nests',
          'They need plastic to clean their sharp teeth',
          'They are trained by humans to collect trash'
        ],
        correctAnswer: 'They mistake brightly colored plastic for food',
        explanation: 'Dẫn chứng: "...often mistake brightly colored plastic debris for food..."'
      },
      {
        id: 'u7_r1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the dangerous effect of plastic ingestion on marine animals?',
        options: [
          'It blocks digestive systems and causes starvation',
          'It makes them swim much faster than usual',
          'It protects their internal organs from parasites',
          'It enhances their natural body colors'
        ],
        correctAnswer: 'It blocks digestive systems and causes starvation',
        explanation: 'Dẫn chứng: "...which blocks their digestive systems and leads to starvation."'
      },
      {
        id: 'u7_r1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do toxic chemicals from discarded plastics affect the marine ecosystem?',
        options: [
          'They poison coral reefs and contaminate the marine food chain',
          'They produce fresh oxygen for aquatic plants',
          'They cool down warm seawater temperatures',
          'They stop tropical storms from forming'
        ],
        correctAnswer: 'They poison coral reefs and contaminate the marine food chain',
        explanation: 'Dẫn chứng: "...poisoning coral reefs and contaminating the global marine food chain."'
      },
      {
        id: 'u7_r1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which items are suggested as eco-friendly alternatives to single-use plastics?',
        options: [
          'Stainless steel bottles and reusable cloth bags',
          'Disposable plastic cups and styrofoam plates',
          'Single-use thin plastic straws',
          'Heavy plastic wrap'
        ],
        correctAnswer: 'Stainless steel bottles and reusable cloth bags',
        explanation: 'Dẫn chứng: "...adopt reusable alternatives such as stainless steel bottles and cloth bags."'
      },
      {
        id: 'u7_r1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "minuscule" in the passage is closest in meaning to:',
        options: ['Extremely small / tiny', 'Gigantic / enormous', 'Hazardous / toxic', 'Bright / colorful'],
        correctAnswer: 'Extremely small / tiny',
        explanation: 'Minuscule = extremely small (cực kỳ nhỏ bé, tí hon).'
      },
      {
        id: 'u7_r1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What action are coastal communities taking to reduce ocean pollution?',
        options: [
          'Enacting bans on plastic and organizing beach cleanups',
          'Dumping more plastic bags into the sea',
          'Selling disposable food packaging on beaches',
          'Cutting down mangrove trees along coastlines'
        ],
        correctAnswer: 'Enacting bans on plastic and organizing beach cleanups',
        explanation: 'Dẫn chứng: "...enacting strict bans on disposable plastic items, organizing regular beach cleanups..."'
      },
      {
        id: 'u7_r1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which of the following is NOT true according to the passage?',
        options: [
          'Plastic bags decompose quickly within a few days',
          'Discarded plastic threatens seabirds and dolphins',
          'Toxins from plastic can enter the seafood chain',
          'Cloth bags are reusable alternatives'
        ],
        correctAnswer: 'Plastic bags decompose quickly within a few days',
        explanation: 'Đoạn văn nêu rõ nhựa không tự phân hủy sinh học, do đó nhận định nhựa phân hủy sau vài ngày là sai.'
      },
      {
        id: 'u7_r1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main purpose of this passage?',
        options: [
          'To warn about plastic pollution in oceans and encourage eco-friendly habits',
          'To advertise stainless steel drinking bottles',
          'To teach readers how to catch dolphins safely',
          'To explain how plastic is manufactured in factories'
        ],
        correctAnswer: 'To warn about plastic pollution in oceans and encourage eco-friendly habits',
        explanation: 'Mục đích chính của bài đọc là cảnh báo về hiểm họa rác thải nhựa đại dương và kêu gọi hành động bảo vệ môi trường.'
      }
    ]
  },
  {
    id: 'u7_read_p2',
    title: 'Passage 2: Reforestation and Protecting Endangered Wildlife Habitats',
    passageEn: `Forests are frequently referred to as the green lungs of our planet because trees continuously absorb massive volumes of carbon dioxide and release fresh oxygen. Tropical rainforests harbor rich biodiversity, serving as the natural sanctuary for over half of all terrestrial animal and plant species. Unfortunately, widespread deforestation for timber, industrial agriculture, and urban expansion has devastated millions of hectares of pristine forest. When their natural habitats are fragmented and destroyed, endangered species such as tigers, elephants, and rare primates face severe food shortages and increasing risks of poaching. In response, global environmental organizations and local governments are pioneering extensive reforestation initiatives. By planting native trees, establishing strictly protected national parks, and raising public awareness about wildlife conservation, we can preserve our planet's invaluable ecological equilibrium.`,
    passageVi: `Rừng thường được ví như lá phổi xanh của Trái Đất vì cây cối liên tục hấp thụ lượng lớn khí carbon dioxide và giải phóng oxy trong lành. Rừng mưa nhiệt đới lưu giữ sự đa dạng sinh học phong phú, là nơi trú ngụ tự nhiên của hơn một nửa các loài động thực vật trên cạn. Đáng tiếc là nạn phá rừng trên diện rộng để lấy gỗ, canh tác nông nghiệp công nghiệp và mở rộng đô thị đã tàn phá hàng triệu héc-ta rừng nguyên sinh. Khi môi trường sống tự nhiên bị chia cắt và hủy hoại, các loài có nguy cơ tuyệt chủng như hổ, voi và linh trưởng quý hiếm phải đối mặt với tình trạng thiếu thức ăn và nguy cơ bị săn trộm. Nhằm ứng phó, các tổ chức môi trường toàn cầu và chính quyền địa phương đang tiên phong thực hiện các sáng kiến tái trồng rừng. Bằng cách trồng cây bản địa, thành lập các vườn quốc gia được bảo vệ nghiêm ngặt và nâng cao nhận thức cộng đồng về bảo tồn động vật hoang dã, chúng ta có thể gìn giữ sự cân bằng sinh thái vô giá của hành tinh.`,
    wordCount: 149,
    questions: [
      {
        id: 'u7_r2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why are forests commonly called the "green lungs" of our planet?',
        options: [
          'They absorb carbon dioxide and release fresh oxygen',
          'They are shaped like human respiratory organs',
          'They only grow in cold mountain regions',
          'They produce colorful flowers all year round'
        ],
        correctAnswer: 'They absorb carbon dioxide and release fresh oxygen',
        explanation: 'Dẫn chứng: "...because trees continuously absorb massive volumes of carbon dioxide and release fresh oxygen."'
      },
      {
        id: 'u7_r2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What proportion of Earth\'s terrestrial species lives in tropical rainforests?',
        options: ['Over half (more than 50%)', 'Less than 10%', 'Exactly 5%', 'None of them'],
        correctAnswer: 'Over half (more than 50%)',
        explanation: 'Dẫn chứng: "...serving as the natural sanctuary for over half of all terrestrial animal and plant species."'
      },
      {
        id: 'u7_r2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What are the main causes of extensive deforestation mentioned in the passage?',
        options: [
          'Timber harvesting, industrial agriculture, and urban expansion',
          'Planting native saplings in national parks',
          'Protecting rare primates from hunters',
          'Collecting wild seeds for scientific research'
        ],
        correctAnswer: 'Timber harvesting, industrial agriculture, and urban expansion',
        explanation: 'Dẫn chứng: "...deforestation for timber, industrial agriculture, and urban expansion..."'
      },
      {
        id: 'u7_r2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What happens to wildlife when their natural habitats are destroyed?',
        options: [
          'They face severe food shortages and risk of poaching',
          'They easily adapt to living in high-rise apartments',
          'They produce more offspring in city parks',
          'They stop needing fresh drinking water'
        ],
        correctAnswer: 'They face severe food shortages and risk of poaching',
        explanation: 'Dẫn chứng: "...endangered species... face severe food shortages and increasing risks of poaching."'
      },
      {
        id: 'u7_r2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "sanctuary" in the text is closest in meaning to:',
        options: ['Safe haven / refuge', 'Dangerous trap', 'Industrial factory', 'Busy highway'],
        correctAnswer: 'Safe haven / refuge',
        explanation: 'Sanctuary: nơi trú ẩn an toàn, khu bảo tồn an toàn (safe haven).'
      },
      {
        id: 'u7_r2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is reforestation?',
        options: [
          'The act of replanting trees on deforested land',
          'Cutting down healthy old trees for paper',
          'Building highways through national parks',
          'Hunting rare wild animals for fur'
        ],
        correctAnswer: 'The act of replanting trees on deforested land',
        explanation: 'Reforestation là việc tái trồng rừng trên các vùng đất bị tàn phá.'
      },
      {
        id: 'u7_r2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which animals are specifically listed as endangered species in the passage?',
        options: ['Tigers, elephants, and rare primates', 'Cows, sheep, and chickens', 'Mosquitoes and house flies', 'Goldfish and pet cats'],
        correctAnswer: 'Tigers, elephants, and rare primates',
        explanation: 'Dẫn chứng: "...endangered species such as tigers, elephants, and rare primates..."'
      },
      {
        id: 'u7_r2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why is it important to plant native trees rather than alien species during reforestation?',
        options: [
          'Native trees better support local wildlife and maintain natural balance',
          'Native trees are always made of plastic',
          'Native trees require zero soil and water',
          'Alien trees produce toxic plastic leaves'
        ],
        correctAnswer: 'Native trees better support local wildlife and maintain natural balance',
        explanation: 'Cây bản địa phù hợp với thổ nhưỡng và chuỗi thức ăn sinh thái của địa phương.'
      },
      {
        id: 'u7_r2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What measure helps preserve Earth\'s ecological balance according to the text?',
        options: [
          'Establishing strictly protected national parks and raising public awareness',
          'Clearing more rainforests for golf courses',
          'Purchasing products made from wild animal parts',
          'Stopping all forest protection programs'
        ],
        correctAnswer: 'Establishing strictly protected national parks and raising public awareness',
        explanation: 'Dẫn chứng: "...establishing strictly protected national parks, and raising public awareness..."'
      },
      {
        id: 'u7_r2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the primary message conveyed by the author?',
        options: [
          'We must actively protect forests and wildlife to maintain ecological balance',
          'Timber production should be increased worldwide',
          'Wild animals should all be placed into indoor circuses',
          'Deforestation has no impact on global climate'
        ],
        correctAnswer: 'We must actively protect forests and wildlife to maintain ecological balance',
        explanation: 'Thông điệp chính là kêu gọi hành động bảo vệ rừng và đa dạng sinh học để duy trì cân bằng sinh thái.'
      }
    ]
  },
  {
    id: 'u7_read_p3',
    title: 'Passage 3: Renewable Energy and Transitioning to a Low-Carbon Future',
    passageEn: `Fossil fuels such as coal, petroleum, and natural gas have powered human civilization for over a century. However, burning fossil fuels releases massive amounts of greenhouse gases into the atmosphere, which intensifies global warming and triggers extreme weather events. To prevent catastrophic climate changes, countries around the world are accelerating their transition toward clean, renewable energy sources. Solar power harnesses the abundant radiance of the sun through photovoltaic panels, while wind farms generate clean electricity using towering turbines on hilltops and offshore platforms. In addition, hydroelectricity and geothermal energy offer steady and reliable alternatives. Investing in green technology not only slashes harmful carbon emissions but also creates millions of sustainable green jobs and ensures cleaner air in urban centers.`,
    passageVi: `Nhiên liệu hóa thạch như than đá, dầu mỏ và khí đốt tự nhiên đã cung cấp năng lượng cho nền văn minh nhân loại hơn một thế kỷ qua. Tuy nhiên, việc đốt nhiên liệu hóa thạch thải ra lượng lớn khí nhà kính vào bầu khí quyển, làm trầm trọng thêm tình trạng ấm lên toàn cầu và châm ngòi cho các hiện tượng thời tiết cực đoan. Để ngăn chặn biến đổi khí hậu thảm khốc, các quốc gia trên thế giới đang đẩy nhanh quá trình chuyển dịch sang các nguồn năng lượng sạch, có thể tái tạo. Năng lượng mặt trời tận dụng bức xạ dồi dào từ mặt trời thông qua các tấm pin quang điện, trong khi các cánh đồng điện gió tạo ra điện sạch nhờ các tuabin sừng sững trên đỉnh đồi và ngoài khơi. Ngoài ra, thủy điện và địa nhiệt cung cấp các giải pháp thay thế ổn định và đáng tin cậy. Đầu tư vào công nghệ xanh không chỉ cắt giảm khí thải carbon độc hại mà còn tạo ra hàng triệu việc làm xanh bền vững và đảm bảo bầu không khí sạch hơn tại các đô thị.`,
    wordCount: 142,
    questions: [
      {
        id: 'u7_r3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which of the following are traditional fossil fuels mentioned in the text?',
        options: ['Coal, petroleum, and natural gas', 'Solar and wind energy', 'Geothermal and tidal power', 'Hydropower and biomass'],
        correctAnswer: 'Coal, petroleum, and natural gas',
        explanation: 'Dẫn chứng: "Fossil fuels such as coal, petroleum, and natural gas..."'
      },
      {
        id: 'u7_r3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the major consequence of burning fossil fuels?',
        options: [
          'It releases greenhouse gases, worsening global warming',
          'It completely cools down global average temperatures',
          'It eliminates all air pollution in metropolitan cities',
          'It creates clean drinking water in deserts'
        ],
        correctAnswer: 'It releases greenhouse gases, worsening global warming',
        explanation: 'Dẫn chứng: "...burning fossil fuels releases massive amounts of greenhouse gases into the atmosphere, which intensifies global warming..."'
      },
      {
        id: 'u7_r3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does solar power generate clean electricity?',
        options: [
          'Through photovoltaic panels capturing sunlight',
          'By burning coal in large underground boilers',
          'By splitting radioactive uranium atoms',
          'By evaporating petroleum in diesel engines'
        ],
        correctAnswer: 'Through photovoltaic panels capturing sunlight',
        explanation: 'Dẫn chứng: "Solar power harnesses the abundant radiance of the sun through photovoltaic panels..."'
      },
      {
        id: 'u7_r3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where are wind turbines commonly installed to capture strong breezes?',
        options: ['On hilltops and offshore platforms', 'Inside deep underground tunnels', 'Inside windowless basements', 'In dense forest undergrowth'],
        correctAnswer: 'On hilltops and offshore platforms',
        explanation: 'Dẫn chứng: "...towering turbines on hilltops and offshore platforms."'
      },
      {
        id: 'u7_r3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "accelerating" in the passage means:',
        options: ['Speeding up / making faster', 'Slowing down', 'Cancelling completely', 'Ignoring'],
        correctAnswer: 'Speeding up / making faster',
        explanation: 'Accelerating = speeding up (đang đẩy nhanh tiến độ).'
      },
      {
        id: 'u7_r3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which two other renewable energy sources are mentioned alongside solar and wind?',
        options: ['Hydroelectricity and geothermal energy', 'Nuclear and coal energy', 'Kerosene and charcoal', 'Diesel and gasoline'],
        correctAnswer: 'Hydroelectricity and geothermal energy',
        explanation: 'Dẫn chứng: "In addition, hydroelectricity and geothermal energy offer steady and reliable alternatives."'
      },
      {
        id: 'u7_r3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What economic benefit does investing in green technology bring?',
        options: [
          'It creates millions of sustainable green jobs',
          'It makes fossil fuels much cheaper to buy',
          'It eliminates the need for any employment',
          'It increases smog and medical expenses'
        ],
        correctAnswer: 'It creates millions of sustainable green jobs',
        explanation: 'Dẫn chứng: "...creates millions of sustainable green jobs..."'
      },
      {
        id: 'u7_r3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does transitioning to renewable energy benefit city dwellers?',
        options: [
          'It ensures cleaner air in urban centers',
          'It makes all traffic lights turn red',
          'It increases noise pollution at night',
          'It requires cutting down city trees'
        ],
        correctAnswer: 'It ensures cleaner air in urban centers',
        explanation: 'Dẫn chứng: "...and ensures cleaner air in urban centers."'
      },
      {
        id: 'u7_r3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why are clean energy sources called "renewable"?',
        options: [
          'They are naturally replenished and do not run out',
          'They cost more than precious diamonds',
          'They must be disposed of after one single hour',
          'They are only available in winter'
        ],
        correctAnswer: 'They are naturally replenished and do not run out',
        explanation: 'Năng lượng tái tạo là nguồn năng lượng tự nhiên vô tận (mặt trời, gió, nước).'
      },
      {
        id: 'u7_r3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the central topic of this passage?',
        options: [
          'The urgent shift from fossil fuels to renewable energy',
          'How to dig coal mines safely',
          'The historical invention of the steam engine',
          'The price of petroleum on international markets'
        ],
        correctAnswer: 'The urgent shift from fossil fuels to renewable energy',
        explanation: 'Chủ đề trọng tâm của bài là quá trình chuyển đổi cấp thiết sang các nguồn năng lượng tái tạo.'
      }
    ]
  },
  {
    id: 'u7_read_p4',
    title: 'Passage 4: Water Conservation and Protecting Freshwater Sources',
    passageEn: `Freshwater is an indispensable natural resource, yet less than one percent of the world's water is easily accessible for direct human consumption. Rapid population growth, industrial pollution, and wasteful consumption habits are placing unprecedented pressure on lakes, rivers, and underground aquifers. In many agricultural regions, the excessive use of synthetic fertilizers and chemical pesticides causes toxic runoff to seep into drinking wells and watercourses. This contamination endangers public health and destroys delicate aquatic ecosystems. Practicing simple water-saving habits at home—such as turning off running taps while brushing teeth, fixing leaking pipes promptly, and utilizing drip irrigation for gardens—can conserve thousands of liters of clean water. Protecting our water supplies today guarantees water security for generations to come.`,
    passageVi: `Nước ngọt là nguồn tài nguyên thiên nhiên không thể thiếu, tuy nhiên chưa đầy một phần trăm lượng nước trên thế giới có thể dễ dàng tiếp cận để con người sử dụng trực tiếp. Sự gia tăng dân số nhanh chóng, ô nhiễm công nghiệp và thói quen tiêu dùng lãng phí đang đặt áp lực chưa từng có lên các hồ, sông ngòi và tầng ngậm nước ngầm. Tại nhiều vùng nông nghiệp, việc lạm dụng phân bón tổng hợp và thuốc trừ sâu hóa học khiến dòng chảy độc hại ngấm vào các giếng nước sinh hoạt và nguồn nước. Sự ô nhiễm này đe dọa sức khỏe cộng đồng và hủy hoại hệ sinh thái thủy sinh mỏng manh. Thực hành các thói quen tiết kiệm nước đơn giản tại nhà—như tắt vòi nước khi đang đánh răng, sửa chữa ống nước rò rỉ kịp thời và sử dụng hệ thống tưới nhỏ giọt cho khu vườn—có thể tiết kiệm hàng ngàn lít nước sạch. Bảo vệ nguồn nước hôm nay đảm bảo an ninh nguồn nước cho các thế hệ mai sau.`,
    wordCount: 139,
    questions: [
      {
        id: 'u7_r4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Approximately how much of the world\'s water is accessible freshwater for human use?',
        options: ['Less than one percent (1%)', 'About seventy percent (70%)', 'More than fifty percent (50%)', 'Ninety-nine percent (99%)'],
        correctAnswer: 'Less than one percent (1%)',
        explanation: 'Dẫn chứng: "...less than one percent of the world\'s water is easily accessible for direct human consumption."'
      },
      {
        id: 'u7_r4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What factors are exerting heavy pressure on global freshwater sources?',
        options: [
          'Population growth, industrial pollution, and wasteful habits',
          'Building too many rainwater harvesting tanks',
          'Drinking herbal tea and fruit juice',
          'Planting drought-resistant green trees'
        ],
        correctAnswer: 'Population growth, industrial pollution, and wasteful habits',
        explanation: 'Dẫn chứng: "Rapid population growth, industrial pollution, and wasteful consumption habits..."'
      },
      {
        id: 'u7_r4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does excessive chemical fertilizer and pesticide use contaminate water?',
        options: [
          'Toxic runoff seeps into drinking wells and watercourses',
          'Chemicals turn water into sweet fruit soda',
          'Pesticides clean the bottom of rivers completely',
          'Fertilizers turn sea water into fresh mountain springs'
        ],
        correctAnswer: 'Toxic runoff seeps into drinking wells and watercourses',
        explanation: 'Dẫn chứng: "...excessive use of synthetic fertilizers and chemical pesticides causes toxic runoff to seep into drinking wells..."'
      },
      {
        id: 'u7_r4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "indispensable" in the first line is closest in meaning to:',
        options: ['Essential / absolutely necessary', 'Unimportant / trivial', 'Dangerous / harmful', 'Expensive / luxurious'],
        correctAnswer: 'Essential / absolutely necessary',
        explanation: 'Indispensable = essential, cannot do without (tối quan trọng, không thể thiếu).'
      },
      {
        id: 'u7_r4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which simple daily action at home helps conserve fresh water?',
        options: [
          'Turning off the tap while brushing teeth',
          'Taking 45-minute hot power showers daily',
          'Ignoring leaking pipes in the bathroom',
          'Washing a single shirt with full water level'
        ],
        correctAnswer: 'Turning off the tap while brushing teeth',
        explanation: 'Dẫn chứng: "...turning off running taps while brushing teeth..."'
      },
      {
        id: 'u7_r4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What irrigation technique is recommended for water-efficient gardening?',
        options: ['Drip irrigation', 'Flooding the entire garden daily', 'Leaving high-pressure sprinklers on overnight', 'Using boiling water'],
        correctAnswer: 'Drip irrigation',
        explanation: 'Dẫn chứng: "...utilizing drip irrigation for gardens..."'
      },
      {
        id: 'u7_r4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why should leaking water pipes be repaired promptly?',
        options: [
          'To prevent wasting thousands of liters of clean water',
          'To make the pipes look more colorful',
          'To increase household water bills',
          'To attract wild animals to the garden'
        ],
        correctAnswer: 'To prevent wasting thousands of liters of clean water',
        explanation: 'Dẫn chứng: "...fixing leaking pipes promptly... can conserve thousands of liters of clean water."'
      },
      {
        id: 'u7_r4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the consequence of water contamination on aquatic life?',
        options: [
          'It destroys delicate aquatic ecosystems',
          'It makes fish grow five times larger',
          'It turns freshwater fish into saltwater fish',
          'It purifies river water naturally'
        ],
        correctAnswer: 'It destroys delicate aquatic ecosystems',
        explanation: 'Dẫn chứng: "...and destroys delicate aquatic ecosystems."'
      },
      {
        id: 'u7_r4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does "water security" mean in the concluding sentence?',
        options: [
          'Ensuring sufficient reliable access to safe clean water',
          'Locking water bottles in a metal safe',
          'Building high concrete walls around the ocean',
          'Selling water at extremely expensive prices'
        ],
        correctAnswer: 'Ensuring sufficient reliable access to safe clean water',
        explanation: 'Water security là việc đảm bảo nguồn nước sạch bền vững cho sinh hoạt và phát triển.'
      },
      {
        id: 'u7_r4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main takeaway of this passage?',
        options: [
          'Conserving and protecting freshwater is crucial for our survival and future generations',
          'Water on Earth is endless, so we do not need to save it',
          'Chemical pesticides are beneficial for drinking water',
          'Only big factories are responsible for saving water'
        ],
        correctAnswer: 'Conserving and protecting freshwater is crucial for our survival and future generations',
        explanation: 'Thông điệp cốt lõi là bảo vệ và tiết kiệm nước ngọt vì sự sống còn của hôm nay và mai sau.'
      }
    ]
  }
];
