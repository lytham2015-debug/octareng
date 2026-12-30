// Curriculum topics and language objectives checked against the publisher training
// material and VUS's cross-reference. All learning examples and tasks are original.
export const OFFICIAL_TEXTBOOK_URL = 'https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-tieng-anh-8-global-success.4879728870#page=0';
export const CURRICULUM_VERSION = 'gs8-aligned-v1';
export type Item = [sentence: string, correct: string, wrong1: string, wrong2: string];
export type Check = [question: string, correct: string, wrong1: string, wrong2: string];
type Word = [english: string, vietnamese: string];
export interface UnitScope {
  id: number;
  focus: string;
  explanation: string;
  pronunciation: string;
  pronunciationExamples: string;
  speaking: string;
  reading: string;
  listening: string;
  writing: [title: string, prompt: string, promptVi: string, guide: string];
  keywords: string[];
  grammar: Item[];
  words: Word[];
}
export const GS8_SCOPE: UnitScope[] = [
  {
    id:1, focus:'Động từ chỉ sở thích: V-ing và to-infinitive',
    explanation:'Enjoy, fancy, dislike, detest thường đi với V-ing. Like, love, hate, prefer có thể đi với V-ing hoặc to + động từ nguyên thể. Trong câu hỏi và phủ định, dùng trợ động từ phù hợp với thì.',
    pronunciation:'/ʊ/ và /uː/', pronunciationExamples:'good, foot; moon, food',
    speaking:'Chia sẻ hoạt động rảnh rỗi cùng gia đình.',
    reading:'Tìm ý chính và chi tiết về hoạt động rảnh rỗi với gia đình.',
    listening:'Nghe các bạn trẻ lên kế hoạch dành thời gian cùng nhau.',
    writing:['Email kể về hoạt động rảnh rỗi','Write an email to a friend about a weekend activity you do with your friends. Explain when, where and why you enjoy it.','Viết email kể về một hoạt động cuối tuần cùng bạn bè; nêu thời gian, địa điểm và lý do yêu thích.','Mở đầu bằng lời chào; kể hoạt động, người tham gia và cảm nhận; kết thúc bằng lời chào thân mật.'],
    keywords:['weekend','friends','enjoy','together','free time'],
    words:[['leisure','thời gian rảnh'],['craft','đồ thủ công'],['cycling','đạp xe'],['knitting','đan len'],['origami','gấp giấy'],['puzzle','trò đố'],['hobby','sở thích'],['relax','thư giãn'],['outdoors','ngoài trời'],['collect','sưu tầm'],['picnic','dã ngoại'],['chat','trò chuyện'],['keen on','ham thích'],['board game','trò chơi bàn cờ'],['creative','sáng tạo']],
    grammar:[['My cousin enjoys ___ paper models.','making','make','to make'],['We fancy ___ to the park.','cycling','cycle','to cycle'],['I would like ___ a chess club.','to join','joining','join'],['They dislike ___ indoors all day.','staying','stay','to staying'],['He loves to ___ with his sister.','cook','cooking','cooked'],['Do you enjoy ___ puzzles?','solving','solve','to solve'],['Mai detests ___ heavy bags.','carrying','carry','to carry'],['I prefer ___ books to watching TV.','reading','read','to reading'],['Nam is fond of ___ photos.','taking','take','to take'],['She likes ___ the guitar after school.','playing','play','plays'],['We want ___ outside today.','to play','playing','play'],['They are keen on ___ kites.','flying','fly','to fly']]
  },
  {
    id:2, focus:'So sánh hơn của trạng từ',
    explanation:'Trạng từ ngắn thường thêm -er; trạng từ dài thường dùng more + trạng từ. Một số dạng bất quy tắc: well → better, badly → worse, far → farther/further. Dùng than khi nêu đối tượng so sánh.',
    pronunciation:'/ə/ và /ɪ/', pronunciationExamples:'about, banana; busy, river',
    speaking:'Mô tả nơi em sống và so sánh các hoạt động thường ngày.',
    reading:'Đọc về sinh hoạt và công việc ở làng quê Việt Nam.',
    listening:'Nhận biết âm thanh và hoạt động thường gặp ở nông thôn.',
    writing:['Đoạn văn về cuộc sống nông thôn','Describe what you like and dislike about life in a village. Give reasons and examples.','Viết đoạn văn nêu điều em thích và chưa thích về cuộc sống ở làng quê.','Nêu ý kiến, mô tả hoạt động hoặc môi trường, giải thích lý do và kết luận.'],
    keywords:['village','quiet','field','friendly','than'],
    words:[['harvest','thu hoạch'],['paddy field','ruộng lúa'],['livestock','vật nuôi trong trang trại'],['orchard','vườn cây ăn quả'],['pasture','đồng cỏ'],['ditch','mương'],['cattle','gia súc lớn'],['canal','kênh'],['peaceful','yên bình'],['hospitable','hiếu khách'],['villager','người dân làng'],['crop','vụ mùa'],['load','chất hàng'],['plough','cày đất'],['scenery','phong cảnh']],
    grammar:[['My uncle works ___ than I do.','harder','more hard','hard'],['The boat moves ___ than the bus.','more slowly','slowlier','slow'],['Lan sings ___ than her brother.','better','weller','more well'],['We wake up ___ on market days.','earlier','more early','earlyer'],['The farmer drives ___ on the narrow road than before.','more carefully','carefullier','careful'],['The new pump works ___ than the old one.','faster','more fast','fast'],['The children listen ___ than yesterday.','more attentively','attentive','attentivelier'],['He walks ___ than his friend.','farther','more far','farer'],['The damaged machine runs ___ than usual.','worse','badlier','more badlyer'],['She answered ___ than me.','more clearly','cleary','clearlier'],['The birds fly ___ than the ducks.','higher','more high','highest'],['I finish chores ___ than my cousin.','more quickly','quicklier','quick']]
  },
  {
    id:3, focus:'Câu đơn và câu ghép',
    explanation:'Câu đơn có một mệnh đề độc lập. Câu ghép nối hai mệnh đề độc lập bằng and, but, or, so hoặc liên kết bằng dấu câu và however, therefore, otherwise. Cần có chủ ngữ, động từ và dấu câu phù hợp.',
    pronunciation:'/ʊə/ và /ɔɪ/', pronunciationExamples:'tour, sure; boy, choice',
    speaking:'Hỏi đáp về câu lạc bộ, việc học và các cách xử lý áp lực.',
    reading:'Đọc thông tin về hoạt động câu lạc bộ học sinh.',
    listening:'Nghe học sinh trao đổi về việc học và hoạt động ngoại khóa.',
    writing:['Đoạn văn về áp lực tuổi teen','Describe one school-related problem teenagers face and suggest two practical ways of dealing with it.','Viết về một áp lực học đường và hai cách giải quyết.','Giới thiệu vấn đề, giải thích tác động, nêu giải pháp cụ thể.'],
    keywords:['pressure','school','friends','support','so'],
    words:[['club','câu lạc bộ'],['pressure','áp lực'],['deadline','hạn chót'],['peer','bạn đồng trang lứa'],['forum','diễn đàn'],['notification','thông báo'],['concentrate','tập trung'],['support','hỗ trợ'],['volunteer','tình nguyện'],['confidence','sự tự tin'],['teenager','thanh thiếu niên'],['upload','tải lên'],['advice','lời khuyên'],['schedule','lịch trình'],['bully','bắt nạt']],
    grammar:[['Lan felt tired, ___ she took a short break.','so','or','but'],['I like art, ___ my sister prefers music.','but','so','or'],['You can join the club, ___ you can practise at home.','or','so','but'],['We planned the event, ___ we invited our friends.','and','or','nor'],['He was nervous; ___, he gave a good talk.','however','therefore','otherwise'],['The bus is late; ___, we must wait.','therefore','however','otherwise'],['Finish the form today; ___, you may miss the deadline.','otherwise','however','therefore'],['The class ___ a science club.','has','have','having'],['Minh and Lan ___ in the school band.','sing','sings','singing'],['I wanted to play football, ___ it was raining.','but','so','and'],['The teacher explained the task, ___ the students asked questions.','and','or','nor'],['It was getting dark, ___ we went home.','so','or','but']]
  },
  {
    id:4, focus:'Câu hỏi Yes/No, Wh- và danh từ đếm được/không đếm được',
    explanation:'Câu hỏi Yes/No bắt đầu bằng be hoặc trợ động từ; câu hỏi Wh- bắt đầu bằng từ để hỏi. Many/few dùng với danh từ số nhiều đếm được; much/little dùng với danh từ không đếm được; some và a lot of dùng được với cả hai.',
    pronunciation:'/k/ và /g/', pronunciationExamples:'kite, cooking; garden, green',
    speaking:'Trao đổi về nhà ở và sinh hoạt gia đình ở những cộng đồng khác nhau.',
    reading:'Đọc về nhà sàn và sinh hoạt cộng đồng.',
    listening:'Nghe kể về cuộc sống hằng ngày của trẻ em dân tộc thiểu số.',
    writing:['Đoạn văn về việc giúp đỡ gia đình','Write about three things you do to help your family at home and explain why they matter.','Viết về ba việc em làm để giúp gia đình và lý do các việc đó có ích.','Nêu việc làm, tần suất và cảm nhận hoặc lợi ích đối với gia đình.'],
    keywords:['family','help','cook','clean','every day'],
    words:[['ethnic group','dân tộc'],['stilt house','nhà sàn'],['terrace','ruộng bậc thang'],['costume','trang phục'],['weave','dệt'],['bamboo','tre'],['basket','giỏ'],['community','cộng đồng'],['minority','thiểu số'],['craftsman','thợ thủ công'],['wooden','bằng gỗ'],['communal house','nhà sinh hoạt chung'],['culture','văn hóa'],['festival','lễ hội'],['slope','sườn dốc']],
    grammar:[['___ do they live? In a mountain village.','Where','Who','How many'],['___ you visit the village yesterday?','Did','Do','Are'],['___ houses are there in the picture?','How many','How much','Where'],['We need ___ rice for dinner.','some','a','many'],['There are ___ baskets by the door.','many','much','a little'],['How ___ water do we need?','much','many','few'],['___ she wear a traditional dress today?','Does','Do','Is'],['___ is teaching the children to weave?','Who','When','How much'],['There is ___ wood near the house.','a little','a few','many'],['We saw ___ old wooden houses.','a few','a little','much'],['___ is the festival? Next Saturday.','When','Who','How many'],['Is there ___ milk in the kitchen?','any','many','a few']]
  },
  {
    id:5, focus:'Mạo từ a/an, the và không dùng mạo từ',
    explanation:'A/an đi với danh từ đếm được số ít chưa xác định; chọn a/an theo âm đầu. The dùng khi người nghe xác định được đối tượng. Ký hiệu — nghĩa là không dùng mạo từ. Không dùng mạo từ khi nói chung về danh từ số nhiều hoặc không đếm được, và trong một số cụm cố định.',
    pronunciation:'/n/ và /ŋ/', pronunciationExamples:'nine, night; sing, ring',
    speaking:'Kể một sự kiện gia đình có ý nghĩa truyền thống.',
    reading:'Đọc về một lễ hội địa phương và ý nghĩa phong tục.',
    listening:'Nghe thông tin thực tế về thời gian, địa điểm và hoạt động lễ hội.',
    writing:['Email tư vấn khi tham gia lễ hội','A friend will attend a local festival for the first time. Write an email giving advice on what to wear, how to behave and what to bring.','Viết email tư vấn cho bạn lần đầu tham gia lễ hội địa phương.','Chào hỏi, nêu lời khuyên lịch sự và lý do, kết thúc thân mật.'],
    keywords:['festival','tradition','respect','wear','should'],
    words:[['custom','phong tục'],['tradition','truyền thống'],['ancestor','tổ tiên'],['ceremony','nghi lễ'],['offer','dâng tặng'],['worship','thờ cúng'],['reunion','đoàn tụ'],['lucky money','tiền lì xì'],['decorations','đồ trang trí'],['lantern','đèn lồng'],['respect','tôn trọng'],['guest','khách'],['host','chủ nhà'],['procession','đám rước'],['celebration','lễ mừng']],
    grammar:[['We saw ___ colourful lantern at the festival.','a','an','—'],['She brought ___ orange to the picnic.','an','a','—'],['I found a drum. ___ drum was very old.','The','A','An'],['___ children everywhere enjoy games.','—','An','A'],['He is ___ honest guest.','an','a','—'],['She bought ___ useful gift.','a','an','—'],['We have ___ breakfast together on Sundays.','—','the','a'],['The moon was bright. We could see ___ moon clearly.','the','a','an'],['I need ___ umbrella for the parade.','an','a','—'],['___ music is important in many traditions.','—','A','An'],['There is ___ family photo on the wall.','a','an','—'],['We saw a dancer and a singer. ___ singer waved to us.','The','A','An']]
  },
  {
    id:6, focus:'Tương lai đơn và câu điều kiện loại 1',
    explanation:'Dùng will + động từ nguyên thể cho dự đoán hoặc quyết định tại lúc nói. Điều kiện có thể xảy ra: If/Unless + hiện tại đơn, mệnh đề chính will + động từ nguyên thể. Unless mang nghĩa if... not.',
    pronunciation:'/br/ và /pr/', pronunciationExamples:'bread, bring; price, print',
    speaking:'Trao đổi về duy trì lối sống, thói quen và truyền thống tốt đẹp.',
    reading:'Đọc về cách một cộng đồng duy trì lối sống truyền thống.',
    listening:'Nghe về tác động của phương tiện hiện đại lên thói quen sinh hoạt.',
    writing:['Đoạn văn về lợi ích của lối sống truyền thống','Explain two benefits of keeping a traditional lifestyle in your community. Use examples from daily life.','Viết về hai lợi ích của việc giữ gìn lối sống truyền thống.','Nêu lối sống, đưa ra hai lợi ích với ví dụ và kết luận.'],
    keywords:['traditional','lifestyle','community','family','if'],
    words:[['lifestyle','lối sống'],['routine','thói quen hằng ngày'],['habit','thói quen'],['balanced','cân bằng'],['generation','thế hệ'],['maintain','duy trì'],['preserve','gìn giữ'],['modern','hiện đại'],['tradition','truyền thống'],['gather','tụ họp'],['convenient','thuận tiện'],['technology','công nghệ'],['meal','bữa ăn'],['skill','kỹ năng'],['community','cộng đồng']],
    grammar:[['I think people ___ more local food next year.','will buy','bought','will buying'],['If we share skills, we ___ from each other.','will learn','learned','learning'],['If it ___, we will stay home.','rains','will rain','raining'],['Unless you hurry, you ___ the bus.','will miss','missed','missing'],['I ___ you with those bags.','will help','will helping','helped'],['If Hoa has free time, she ___ her grandmother.','will visit','visited','visiting'],['If we ___ old crafts, they will survive.','practise','will practise','practising'],['The shop ___ open tomorrow.','will be','will is','was'],['If you do not sleep enough, you ___ tired.','will feel','felt','feeling'],['Unless we ___ the recipe, we will forget it.','write down','will write down','writing down'],['Will they ___ their neighbours?','invite','invites','invited'],['If you join us, we ___ dinner together.','will cook','cooked','cooking']]
  },
  {
    id:7, focus:'Câu phức có mệnh đề trạng ngữ chỉ thời gian',
    explanation:'When, while, before, after, until, as soon as nối mệnh đề chỉ thời gian với mệnh đề chính. Khi nói về tương lai, mệnh đề thời gian thường dùng hiện tại đơn, không dùng will. Nếu mệnh đề phụ đứng trước, thường đặt dấu phẩy sau nó.',
    pronunciation:'/bl/ và /kl/', pronunciationExamples:'blue, blanket; clean, clock',
    speaking:'Trao đổi về bảo vệ môi trường tại địa phương.',
    reading:'Đọc về bảo tồn thiên nhiên và hoạt động ở vườn quốc gia.',
    listening:'Nghe về nguồn gây ô nhiễm nước và biện pháp cải thiện.',
    writing:['Thông báo hoạt động môi trường','Write a notice inviting classmates to a weekend clean-up. Include the purpose, time, meeting place, and what to bring.','Viết thông báo mời các bạn tham gia dọn vệ sinh cuối tuần, nêu mục đích, thời gian, địa điểm và vật dụng.','Tiêu đề NOTICE; sự kiện, thời gian, nơi tập trung, đồ cần mang và lời mời.'],
    keywords:['notice','clean-up','meet','bring','recycle'],
    words:[['pollution','ô nhiễm'],['recycle','tái chế'],['reuse','tái sử dụng'],['reduce','giảm'],['habitat','môi trường sống'],['species','loài'],['national park','vườn quốc gia'],['litter','rác vứt bừa bãi'],['waste','chất thải'],['resource','tài nguyên'],['wildlife','động vật hoang dã'],['protect','bảo vệ'],['riverbank','bờ sông'],['conservation','bảo tồn'],['volunteer','tình nguyện']],
    grammar:[['We will sort the rubbish ___ we go home.','before','because','so'],['___ the talk ends, the club will plant trees.','When','Because','Although'],['Please switch off the light ___ you leave.','before','but','so'],['Wait here ___ the guide returns.','until','because','or'],['We will wash our hands after we ___ the bins.','empty','will empty','emptied'],['I picked up litter ___ my friend collected bottles.','while','so','but'],['___ we finish cleaning, we can rest.','After','Or','But'],['As soon as the bus ___, we will leave.','arrives','will arrive','arrived'],['The class will meet when the bell ___.','rings','will ring','rang'],['___ you recycle the paper, remove the plastic cover.','Before','So','But'],['We waited until the rain ___.','stopped','stop','stopping'],['While Dad ___ the plants, I swept the yard.','was watering','will water','waters']]
  },
  {
    id:8, focus:'Trạng từ tần suất và hiện tại đơn chỉ lịch trình tương lai',
    explanation:'Trạng từ như always, usually, often, sometimes, never thường đứng trước động từ thường và sau be. Lịch trình cố định trong tương lai (giờ mở cửa, tàu chạy, sự kiện) có thể dùng hiện tại đơn.',
    pronunciation:'/sp/ và /st/', pronunciationExamples:'sport, spend; stop, store',
    speaking:'Giới thiệu nơi mua sắm và giải thích lựa chọn.',
    reading:'Đọc về nguyên nhân và trải nghiệm mua sắm qua mạng.',
    listening:'Nghe hội thoại về đặt hàng, giao nhận và mua sắm.',
    writing:['Đoạn văn ưu và nhược điểm của nơi mua sắm','Compare the advantages and disadvantages of shopping at a local market or a supermarket. Choose one place.','Nêu ưu điểm và nhược điểm của một nơi mua sắm, như chợ hoặc siêu thị.','Chọn địa điểm, trình bày mặt tốt và hạn chế, đưa ra nhận xét cá nhân.'],
    keywords:['shop','market','price','however','convenient'],
    words:[['customer','khách hàng'],['discount','giảm giá'],['receipt','hóa đơn'],['refund','hoàn tiền'],['checkout','quầy thanh toán'],['price tag','nhãn giá'],['bargain','món hời'],['stall','quầy hàng'],['supermarket','siêu thị'],['delivery','giao hàng'],['order','đơn hàng'],['product','sản phẩm'],['cash','tiền mặt'],['convenient','tiện lợi'],['queue','hàng người chờ']],
    grammar:[['I ___ compare prices before buying.','usually','am usually','usually am'],['She is ___ careful with her money.','always','always is','is always'],['The market ___ at six tomorrow morning.','opens','open','opening'],['The sale ___ next Sunday at noon.','ends','end','ending'],['We ___ buy snacks online; we prefer the shop.','rarely','are rarely','rarely are'],['The bus to the mall ___ at 9:30 tomorrow.','leaves','leave','leaving'],['He ___ visits the bookshop on Fridays.','often','is often','often is'],['My sister is ___ late for the market.','never','never is','does never'],['The shops ___ at ten on the holiday.','close','closes','closing'],['What time ___ the film start tonight?','does','do','is'],['Our club ___ a market visit next Monday according to the schedule.','has','have','having'],['They ___ shop at this stall on Sundays.','sometimes','are sometimes','sometimes are']]
  },
  {
    id:9, focus:'Quá khứ tiếp diễn',
    explanation:'Was/were + V-ing diễn tả việc đang diễn ra tại một thời điểm trong quá khứ. Dùng quá khứ đơn cho hành động ngắn xen vào; when và while giúp làm rõ trình tự.',
    pronunciation:'Trọng âm từ có hậu tố -al và -ous', pronunciationExamples:'NATural, HOSpital; DANgerous, FAmous',
    speaking:'Kể về một sự kiện thiên tai theo trình tự.',
    reading:'Đọc lấy thông tin chính và chi tiết về thiên tai.',
    listening:'Nghe thông tin về một sự cố và việc chuẩn bị.',
    writing:['Hướng dẫn ứng phó thiên tai','Write a short set of instructions for a classroom emergency drill: what to do before, during and after the drill.','Viết hướng dẫn trước, trong và sau buổi diễn tập an toàn ở lớp.','Chia ba giai đoạn, dùng động từ mệnh lệnh; nghe theo hướng dẫn của giáo viên và lực lượng có thẩm quyền.'],
    keywords:['before','during','after','drill','instructions'],
    words:[['flood','lũ lụt'],['storm','bão'],['landslide','sạt lở'],['earthquake','động đất'],['drought','hạn hán'],['warning','cảnh báo'],['rescue','cứu hộ'],['damage','thiệt hại'],['shelter','nơi trú ẩn'],['emergency','tình huống khẩn cấp'],['forecast','dự báo'],['drill','diễn tập'],['supplies','vật dụng'],['safe','an toàn'],['evacuate','sơ tán']],
    grammar:[['At eight yesterday, I ___ the weather report.','was watching','watched','were watching'],['They ___ in the hall when the alarm rang.','were waiting','was waiting','wait'],['While we were walking, the rain ___.','started','starts','was start'],['The wind ___ hard at midnight.','was blowing','were blowing','blow'],['Were you ___ when the lights went out?','reading','read','reads'],['He ___ sleeping when his phone rang.','was','were','is'],['The students ___ listening to the teacher.','were','was','is'],['While Mai ___ lunch, her friend called.','was eating','were eating','eats'],['I was not ___ when the storm began.','driving','drive','drove'],['What ___ you doing at seven yesterday?','were','was','are'],['The family ___ dinner when the power failed.','was having','have','will have'],['We ___ the news while Dad was cooking.','were watching','was watching','watch']]
  },
  {
    id:10, focus:'Giới từ chỉ thời gian/nơi chốn và đại từ sở hữu',
    explanation:'At dùng với giờ/điểm cụ thể; on với ngày hoặc bề mặt; in với tháng, năm, khoảng thời gian dài hoặc bên trong. Đại từ sở hữu mine, yours, his, hers, ours, theirs thay cho cụm sở hữu + danh từ.',
    pronunciation:'Trọng âm từ có hậu tố -ese và -ee', pronunciationExamples:'VietnamESE, JapanESE; employEE, trainEE',
    speaking:'Nêu lợi ích và hạn chế của một cách giao tiếp hiện đại.',
    reading:'Đọc về phương tiện giao tiếp tương lai và cách sử dụng.',
    listening:'Nghe thông tin về hoạt động giới thiệu công nghệ liên lạc.',
    writing:['Đoạn văn mô tả phương tiện liên lạc','Describe a modern communication tool you use. Explain where and when you use it, whose device it is, and one advantage.','Mô tả công cụ liên lạc hiện đại em dùng, thời gian, địa điểm, thiết bị thuộc ai và một lợi ích.','Giới thiệu công cụ, nêu cách sử dụng với giới từ, lợi ích hoặc hạn chế.'],
    keywords:['device','message','video call','at','mine'],
    words:[['communication','giao tiếp'],['video call','cuộc gọi video'],['message','tin nhắn'],['device','thiết bị'],['screen','màn hình'],['signal','tín hiệu'],['network','mạng'],['webcam','camera máy tính'],['headset','tai nghe có mic'],['virtual meeting','cuộc họp trực tuyến'],['exhibition','triển lãm'],['translator','công cụ dịch'],['hologram','hình chiếu ba chiều'],['connect','kết nối'],['privacy','quyền riêng tư']],
    grammar:[['The video meeting starts ___ 3 p.m.','at','in','on'],['The exhibition opens ___ Monday.','on','in','at'],['The next event is ___ July.','in','on','at'],['My headset is ___ the desk.','on','at','for'],['The phone is ___ the bag.','in','on','at'],['That tablet belongs to me. It is ___.','mine','my','me'],['This camera belongs to Lan. It is ___.','hers','her','she'],['The microphone belongs to us. It is ___.','ours','our','us'],['Are these headphones yours or ___?','theirs','their','them'],['We meet ___ the entrance.','at','on','for'],['The app was released ___ 2025.','in','at','on'],['This laptop belongs to you. It is ___.','yours','your','you'],['That phone belongs to Nam. It is ___.','his','him','he'],['We have a call ___ Friday evening.','on','at','in']]
  },
  {
    id:11, focus:'Câu tường thuật dạng trần thuật',
    explanation:'Khi tường thuật với said/told ở quá khứ, thường lùi thì và đổi đại từ, từ chỉ thời gian/nơi chốn nếu ngữ cảnh yêu cầu. Said + (that) + mệnh đề; told + người nghe + (that) + mệnh đề.',
    pronunciation:'Trọng âm câu', pronunciationExamples:'The ROBOT can CLEAN the FLOOR. / We NEED a NEW TOOL.',
    speaking:'Giới thiệu một phát minh hoặc thiết bị công nghệ.',
    reading:'Đọc thông tin giới thiệu thiết bị và phát minh mới.',
    listening:'Nghe mô tả một robot và khả năng của nó.',
    writing:['Đoạn văn nêu quan điểm về robot','Do you think robots will replace people in every job? Write an opinion paragraph with two reasons and an example.','Em có nghĩ robot sẽ thay con người trong mọi công việc không? Nêu quan điểm, hai lý do và ví dụ.','Nêu quan điểm rõ ràng, giải thích lý do, dùng ví dụ và kết luận.'],
    keywords:['robot','human','job','believe','because'],
    words:[['invention','phát minh'],['robot','robot'],['experiment','thí nghiệm'],['scientist','nhà khoa học'],['technology','công nghệ'],['sensor','cảm biến'],['laboratory','phòng thí nghiệm'],['machine','máy móc'],['discovery','khám phá'],['automatic','tự động'],['design','thiết kế'],['test','kiểm tra'],['battery','pin'],['program','lập trình'],['innovation','đổi mới']],
    grammar:[['"I am tired," Nam said. Nam said he ___ tired.','was','is','were'],['"We can build it," they said. They said they ___ build it.','could','can','will'],['"I will call you," she told me. She said she ___ call me.','would','will','can'],['"I like robots," Mai said. Mai said she ___ robots.','liked','likes','like'],['"I have finished," he said. He said he ___ finished.','had','has','have'],['"We are testing it," they said. They said they ___ testing it.','were','was','are'],['He ___ me that the robot was ready.','told','said','tells to'],['She ___ that her team had won.','said','told','telling'],['"I found a bug," he said. He said he ___ a bug.','had found','has found','find'],['"My phone is new," Lan said. Lan said ___ phone was new.','her','my','your'],['"We will start tomorrow," they said last week. They said they would start ___.','the next day','yesterday','last night'],['"I am here," she said from the lab. Later I said she had been ___.','there','tomorrow','my']]
  },
  {
    id:12, focus:'Câu tường thuật dạng câu hỏi',
    explanation:'Câu hỏi gián tiếp dùng asked + if/whether cho Yes/No; giữ Wh-word cho câu hỏi có từ để hỏi. Sau if/whether/Wh-word là trật tự chủ ngữ + động từ như câu kể; lùi thì khi ngữ cảnh yêu cầu.',
    pronunciation:'Ngữ điệu khi liệt kê', pronunciationExamples:'We need water ↗, food ↗, and air ↘.',
    speaking:'Trao đổi về điều kiện cần thiết để sinh vật có thể sống.',
    reading:'Đọc về khả năng tồn tại sự sống ở nơi khác ngoài Trái Đất.',
    listening:'Nghe mô tả khí hậu và đặc điểm của một hành tinh tưởng tượng.',
    writing:['Đoạn văn miêu tả sinh vật tưởng tượng','Imagine a creature living on a planet you invent. Describe its appearance, home, food and special ability.','Tưởng tượng sinh vật sống trên một hành tinh do em tạo ra; mô tả hình dáng, nơi ở, thức ăn và khả năng đặc biệt.','Giới thiệu sinh vật, mô tả đặc điểm và môi trường; phân biệt tưởng tượng với sự thật khoa học.'],
    keywords:['planet','creature','climate','food','can'],
    words:[['planet','hành tinh'],['spacecraft','tàu vũ trụ'],['astronaut','phi hành gia'],['orbit','quỹ đạo'],['gravity','trọng lực'],['alien','người ngoài hành tinh'],['atmosphere','khí quyển'],['telescope','kính thiên văn'],['climate','khí hậu'],['surface','bề mặt'],['oxygen','ôxi'],['creature','sinh vật'],['explore','khám phá'],['solar system','hệ Mặt Trời'],['evidence','bằng chứng']],
    grammar:[['"Is it cold?" she asked. She asked if it ___ cold.','was','is','were'],['"Where do you live?" he asked me. He asked where I ___.','lived','did live','live'],['"Can you see Mars?" she asked. She asked if I ___ see Mars.','could','can','will'],['"What is that?" he asked. He asked what that ___.','was','is','were'],['"Do you like space?" she asked. She asked whether I ___ space.','liked','did like','likes'],['"When will they arrive?" he asked. He asked when they ___ arrive.','would','will','could to'],['"Are they ready?" she asked. She asked if they ___ ready.','were','was','are'],['"Why are you here?" he asked. He asked why I ___ there.','was','am','were'],['"How far is it?" she asked. She asked how far it ___.','was','is','were'],['"Did it land?" he asked. He asked whether it ___ landed.','had','has','did'],['"Who can help?" she asked. She asked who ___ help.','could','can','will'],['"What do the creatures eat?" he asked. He asked what the creatures ___.','ate','did eat','eats']]
  }
];
export function getGS8Scope(id: number): UnitScope | undefined {
  return GS8_SCOPE.find(unit => unit.id === id);
}
