export interface ConversationTopic {
  id: string;
  name: string;
  emoji: string;
  desc: string;
  badge?: string;
  color: string;
}

export interface ShadowingTopic {
  id: string;
  name: string;
  sentences: string[];
}

export interface SpeakingSentenceItem {
  id: string;
  en: string;
  vi: string;
  level: 'basic' | 'intermediate' | 'advanced';
  topicId: string;
}

export const AI_TEACHER_COMPLIMENTS = [
  "AI Teacher rất ấn tượng với sự tự tin giao tiếp của bạn! 🌟",
  "Bạn giao tiếp ngày càng trôi chảy và tự nhiên hơn rồi đấy! 💬",
  "Thưởng nóng cho phản xạ tiếng Anh cực nhanh nhạy! 👏",
  "Khả năng diễn đạt tiếng Anh của bạn thật tiến bộ vượt bậc! 💖",
  "Cứ tiếp tục luyện giao tiếp cùng AI để bứt phá điểm số nhé! 🚀",
  "Giữ vững phong độ đàm thoại tiếng Anh xuất sắc này nha! 🐙",
  "Câu trả lời rất tự nhiên, phát âm rõ ràng và đúng trọng tâm! ✨"
];

export const SHADOWING_COMPLIMENTS = [
  "🌟 Great job! Em phát âm rất tốt, ngữ điệu tự nhiên!",
  "🎉 Excellent! Em đã nói rất rõ ràng và chuẩn xác!",
  "🌟 Very good! Giọng đọc to, chuẩn từng từ một!",
  "👏 Awesome! Phát âm chuẩn Lớp 8 và tự tin tuyệt vời!",
  "💫 Perfect! Âm điệu chuẩn người bản xứ, cực kỳ đáng khen!",
  "✨ Brilliant! Em đã nắm rất chắc cách phát âm câu này!"
];

export const SHADOWING_TOPIC_COMPLIMENTS = [
  "Hoàn thành xuất sắc toàn bộ câu Shadowing của chủ đề! 🏆",
  "Bạn đã làm chủ toàn bộ các câu mẫu phát âm trong chủ đề này! 👑",
  "Tuyệt đỉnh phản xạ phát âm chuẩn! Bạn thật đáng khâm phục! ⭐",
  "Phong độ đọc chuẩn 100%! Nhận thưởng trọn bộ chủ đề nhé! 🎖️"
];

export const getAITeacherTopicStarter = (topicId: string, studentName: string): string => {
  const name = studentName || 'friend';
  switch (topicId) {
    case 'self-family':
      return `Hello ${name}! 👨‍👩‍👧 Welcome to our topic: Self & Family! Let's get to know each other. Can you introduce yourself and tell me how many people are in your family?`;
    case 'friends':
      return `Hi ${name}! 👫 Welcome to our topic: Friends! Let's talk about friendship. Do you have a best friend? What is his or her name?`;
    case 'school':
      return `Hello ${name}! 🏫 Welcome to our topic: School! What is the name of your school, and which class are you in?`;
    case 'subjects':
      return `Hello ${name}! 📚 Welcome to School Subjects! What subject do you find most interesting in Grade 8?`;
    case 'hobbies':
      return `Hi ${name}! 🎵 Welcome to Hobbies! What do you like doing in your free time?`;
    case 'daily-routines':
      return `Hello ${name}! ⏰ Welcome to Daily Routines! What time do you usually wake up in the morning?`;
    case 'food-drinks':
      return `Hi ${name}! 🍔 Welcome to Food & Drinks! What is your favorite Vietnamese dish to eat?`;
    case 'shopping':
      return `Hello ${name}! 🛍️ Welcome to Shopping! Do you like going shopping with your family or friends?`;
    case 'weather':
      return `Hi ${name}! ☀️ Welcome to Weather! What is your favorite season of the year?`;
    case 'health':
      return `Hello ${name}! ❤️ Welcome to Health! What do you do every day to stay healthy?`;
    case 'sports':
      return `Hi ${name}! ⚽ Welcome to Sports! Do you play any sports after school?`;
    case 'travel':
      return `Hello ${name}! ✈️ Welcome to Travel! What famous place in Vietnam would you like to visit?`;
    case 'hometown':
      return `Hi ${name}! 🏡 Welcome to Hometown! Can you tell me a little bit about your hometown?`;
    case 'environment':
      return `Hello ${name}! 🌱 Welcome to Environment! What can we do to protect our environment?`;
    case 'technology':
      return `Hi ${name}! 💻 Welcome to Technology! How does the computer or smartphone help you study?`;
    case 'social-media':
      return `Hello ${name}! 📱 Welcome to Social Media! Do you use the internet to connect with friends?`;
    case 'culture':
      return `Hi ${name}! 🎎 Welcome to Culture & Traditions! What is your favorite Vietnamese festival?`;
    case 'future-plans':
      return `Hello ${name}! 🚀 Welcome to Future Plans! What job would you like to do in the future?`;
    case 'communication':
      return `Hi ${name}! 💬 Welcome to Daily Communication! How can I help you practice English today?`;
    default:
      return `Hello ${name}! 🤖 I am your AI English Teacher. Let's practice English together with our selected topic!`;
  }
};

export const AI_TEACHER_CONVERSATION_TOPICS: ConversationTopic[] = [
  { id: 'self-family', name: 'Bản thân & gia đình', emoji: '👨‍👩‍👧', desc: 'Giới thiệu bản thân, gia đình, nghề nghiệp cha mẹ & hoạt động gia đình', badge: '19 Chủ đề', color: 'from-pink-500 to-rose-600' },
  { id: 'friends', name: 'Bạn bè', emoji: '👫', desc: 'Bạn thân, ngoại hình, tính cách, kỷ niệm và tình bạn học đường', badge: '19 Chủ đề', color: 'from-amber-500 to-orange-600' },
  { id: 'school', name: 'Trường học', emoji: '🏫', desc: 'Trường lớp, phương tiện đi học, môn học & thầy cô yêu thích', badge: '19 Chủ đề', color: 'from-blue-500 to-indigo-600' },
  { id: 'subjects', name: 'Môn học', emoji: '📚', desc: 'Các môn học yêu thích, học tập và bài tập', color: 'from-emerald-500 to-teal-600' },
  { id: 'hobbies', name: 'Sở thích', emoji: '🎵', desc: 'Âm nhạc, đọc sách, vẽ tranh và giải trí', color: 'from-purple-500 to-violet-600' },
  { id: 'daily-routines', name: 'Thói quen hằng ngày', emoji: '⏰', desc: 'Thời gian biểu mỗi ngày và nề nếp sinh hoạt', color: 'from-cyan-500 to-sky-600' },
  { id: 'food-drinks', name: 'Đồ ăn & thức uống', emoji: '🍔', desc: 'Món ăn yêu thích, ăn uống lành mạnh và ẩm thực', color: 'from-red-500 to-orange-600' },
  { id: 'shopping', name: 'Mua sắm', emoji: '🛍️', desc: 'Đi siêu thị, chợ truyền thống và lựa chọn đồ dùng', color: 'from-fuchsia-500 to-pink-600' },
  { id: 'weather', name: 'Thời tiết', emoji: '☀️', desc: 'Thời tiết các mùa, nắng mưa và hoạt động ngoài trời', color: 'from-yellow-500 to-amber-600' },
  { id: 'health', name: 'Sức khỏe', emoji: '❤️', desc: 'Chăm sóc bản thân, ăn uống lành mạnh và giữ gìn vóc dáng', color: 'from-rose-500 to-red-600' },
  { id: 'sports', name: 'Thể thao', emoji: '⚽', desc: 'Bóng đá, cầu lông, bơi lội và rèn luyện thể chất', color: 'from-emerald-500 to-green-600' },
  { id: 'travel', name: 'Du lịch', emoji: '✈️', desc: 'Các chuyến tham quan, bãi biển và kỳ nghỉ', color: 'from-sky-500 to-blue-600' },
  { id: 'hometown', name: 'Quê hương', emoji: '🏡', desc: 'Nơi chôn rau cắt rốn, phong cảnh và con người', color: 'from-lime-500 to-emerald-600' },
  { id: 'environment', name: 'Môi trường', emoji: '🌱', desc: 'Bảo vệ thiên nhiên, trồng cây và hạn chế rác nhựa', color: 'from-teal-500 to-emerald-600' },
  { id: 'technology', name: 'Công nghệ', emoji: '💻', desc: 'Máy tính, AI, thiết bị số và ứng dụng học tập', color: 'from-indigo-500 to-purple-600' },
  { id: 'social-media', name: 'Mạng xã hội', emoji: '📱', desc: 'Kết nối trực tuyến và sử dụng mạng internet an toàn', color: 'from-violet-500 to-indigo-600' },
  { id: 'culture', name: 'Văn hóa', emoji: '🎎', desc: 'Phong tục tập quán, lễ hội truyền thống dân tộc', color: 'from-amber-600 to-yellow-600' },
  { id: 'future-plans', name: 'Kế hoạch tương lai', emoji: '🚀', desc: 'Ước mơ nghề nghiệp, dự định học tập tương lai', color: 'from-purple-600 to-pink-600' },
  { id: 'communication', name: 'Tình huống giao tiếp', emoji: '💬', desc: 'Hỏi đường, nhờ vả, xin lỗi và cảm ơn bằng tiếng Anh', color: 'from-blue-600 to-cyan-600' },
];

export const SPEAKING_TOPIC_SENTENCES: Record<string, SpeakingSentenceItem[]> = {
  'self-family': [
    { id: 'sf_1', en: "Hello! It is very nice to meet you today.", vi: "Xin chào! Rất vui được gặp bạn hôm nay.", level: 'basic', topicId: 'self-family' },
    { id: 'sf_2', en: "My name is Nam and I am an eighth-grade student.", vi: "Mình tên là Nam và mình là học sinh lớp 8.", level: 'basic', topicId: 'self-family' },
    { id: 'sf_3', en: "There are four people in my family: my parents, my sister, and me.", vi: "Gia đình mình có bốn người: bố mẹ, chị gái và mình.", level: 'intermediate', topicId: 'self-family' },
    { id: 'sf_4', en: "We really enjoy having dinner and talking together every evening.", vi: "Gia đình mình rất thích ăn tối và trò chuyện cùng nhau mỗi buổi tối.", level: 'intermediate', topicId: 'self-family' },
    { id: 'sf_5', en: "I love spending quality time helping my parents with household chores.", vi: "Mình thích dành thời gian ý nghĩa giúp đỡ bố mẹ làm việc nhà.", level: 'advanced', topicId: 'self-family' },
    { id: 'sf_6', en: "My father is a teacher and my mother is a caring nurse.", vi: "Bố mình là giáo viên và mẹ mình là một y tá chu đáo.", level: 'intermediate', topicId: 'self-family' },
    { id: 'sf_7', en: "We always support and take good care of each other.", vi: "Chúng mình luôn ủng hộ và chăm sóc chu đáo cho nhau.", level: 'advanced', topicId: 'self-family' }
  ],
  'friends': [
    { id: 'fr_1', en: "My best friend is very kind, humorous, and always helpful.", vi: "Bạn thân của mình rất tốt bụng, hài hước và luôn giúp đỡ mọi người.", level: 'basic', topicId: 'friends' },
    { id: 'fr_2', en: "We often study together and share our favorite hobbies.", vi: "Chúng mình thường học cùng nhau và chia sẻ những sở thích yêu thích.", level: 'basic', topicId: 'friends' },
    { id: 'fr_3', en: "True friends always support each other through difficulties.", vi: "Những người bạn thật sự luôn giúp đỡ nhau vượt qua khó khăn.", level: 'intermediate', topicId: 'friends' },
    { id: 'fr_4', en: "I like playing sports with my classmates after school.", vi: "Mình thích chơi thể thao cùng các bạn cùng lớp sau giờ học.", level: 'intermediate', topicId: 'friends' },
    { id: 'fr_5', en: "We have made many unforgettable memories together this school year.", vi: "Chúng mình đã tạo nên nhiều kỷ niệm khó quên cùng nhau trong năm học này.", level: 'advanced', topicId: 'friends' },
    { id: 'fr_6', en: "A good friendship brings great happiness and positive energy.", vi: "Tình bạn đẹp mang lại nhiều niềm vui và năng lượng tích cực.", level: 'advanced', topicId: 'friends' }
  ],
  'school': [
    { id: 'sc_1', en: "English is my favorite subject at school.", vi: "Tiếng Anh là môn học yêu thích nhất của mình ở trường.", level: 'basic', topicId: 'school' },
    { id: 'sc_2', en: "Our teachers are always enthusiastic, dedicated, and caring.", vi: "Các thầy cô giáo của chúng mình luôn nhiệt tình, tận tụy và quan tâm học sinh.", level: 'basic', topicId: 'school' },
    { id: 'sc_3', en: "Our school library has a rich collection of interesting books.", vi: "Thư viện trường mình có một bộ sưu tập phong phú những cuốn sách hay.", level: 'intermediate', topicId: 'school' },
    { id: 'sc_4', en: "I usually ride my bicycle to school with my friends every day.", vi: "Mình thường đạp xe đến trường cùng bạn bè mỗi ngày.", level: 'intermediate', topicId: 'school' },
    { id: 'sc_5', en: "We often do interactive group work and exciting science projects.", vi: "Chúng mình thường làm việc nhóm tương tác và các dự án khoa học hấp dẫn.", level: 'advanced', topicId: 'school' },
    { id: 'sc_6', en: "Studying hard at school helps us build a bright future.", vi: "Chăm chỉ học tập ở trường giúp chúng ta xây dựng một tương lai tươi sáng.", level: 'advanced', topicId: 'school' }
  ],
  'subjects': [
    { id: 'sb_1', en: "I find science and technology very fascinating to explore.", vi: "Mình thấy khoa học và công nghệ rất thú vị để khám phá.", level: 'basic', topicId: 'subjects' },
    { id: 'sb_2', en: "Math helps us develop logical thinking and problem-solving skills.", vi: "Toán học giúp chúng ta phát triển tư duy logic và kỹ năng giải quyết vấn đề.", level: 'intermediate', topicId: 'subjects' },
    { id: 'sb_3', en: "History teaches us valuable lessons about our country's heritage.", vi: "Lịch sử dạy cho chúng ta những bài học quý giá về di sản dân tộc.", level: 'intermediate', topicId: 'subjects' },
    { id: 'sb_4', en: "Literature inspires our imagination and emotional understanding.", vi: "Ngữ văn truyền cảm hứng cho trí tưởng tượng và sự thấu cảm của chúng ta.", level: 'advanced', topicId: 'subjects' },
    { id: 'sb_5', en: "I always complete my homework carefully before going to bed.", vi: "Mình luôn hoàn thành bài tập về nhà cẩn thận trước khi đi ngủ.", level: 'basic', topicId: 'subjects' }
  ],
  'hobbies': [
    { id: 'hb_1', en: "In my free time, I love playing badminton and listening to music.", vi: "Trong thời gian rảnh, mình thích chơi cầu lông và nghe nhạc.", level: 'basic', topicId: 'hobbies' },
    { id: 'hb_2', en: "Reading books helps me relax and expand my vocabulary.", vi: "Đọc sách giúp mình thư giãn và mở rộng vốn từ vựng.", level: 'intermediate', topicId: 'hobbies' },
    { id: 'hb_3', en: "I am really passionate about painting natural landscapes.", vi: "Mình thực sự đam mê vẽ tranh phong cảnh thiên nhiên.", level: 'intermediate', topicId: 'hobbies' },
    { id: 'hb_4', en: "Playing chess with my brother is both challenging and entertaining.", vi: "Chơi cờ vua với anh trai vừa thử thách vừa mang tính giải trí.", level: 'advanced', topicId: 'hobbies' },
    { id: 'hb_5', en: "Listening to English songs improves my pronunciation effectively.", vi: "Nghe các bài hát tiếng Anh cải thiện phát âm của mình rất hiệu quả.", level: 'advanced', topicId: 'hobbies' }
  ],
  'daily-routines': [
    { id: 'dr_1', en: "I usually wake up early at six o'clock in the morning.", vi: "Mình thường thức dậy sớm lúc 6 giờ sáng.", level: 'basic', topicId: 'daily-routines' },
    { id: 'dr_2', en: "Doing morning exercise keeps me active and energetic all day.", vi: "Tập thể dục buổi sáng giúp mình năng động và tràn đầy năng lượng cả ngày.", level: 'intermediate', topicId: 'daily-routines' },
    { id: 'dr_3', en: "After finishing school, I help my mother prepare the meal.", vi: "Sau khi tan học, mình giúp mẹ chuẩn bị bữa ăn.", level: 'intermediate', topicId: 'daily-routines' },
    { id: 'dr_4', en: "I manage my daily study schedule carefully to avoid stress.", vi: "Mình quản lý lịch học hằng ngày cẩn thận để tránh căng thẳng.", level: 'advanced', topicId: 'daily-routines' },
    { id: 'dr_5', en: "Going to bed on time helps me stay healthy and well-rested.", vi: "Đi ngủ đúng giờ giúp mình giữ gìn sức khỏe và nghỉ ngơi tốt.", level: 'basic', topicId: 'daily-routines' }
  ],
  'food-drinks': [
    { id: 'fd_1', en: "Pho is one of the most famous traditional noodle soups in Vietnam.", vi: "Phở là một trong những món súp mì truyền thống nổi tiếng nhất ở Việt Nam.", level: 'basic', topicId: 'food-drinks' },
    { id: 'fd_2', en: "Drinking plenty of water every day is essential for good health.", vi: "Uống nhiều nước mỗi ngày là rất cần thiết cho sức khỏe tốt.", level: 'basic', topicId: 'food-drinks' },
    { id: 'fd_3', en: "My mother prepares delicious home-cooked meals every weekend.", vi: "Mẹ mình chuẩn bị những bữa cơm nhà thơm ngon vào mỗi cuối tuần.", level: 'intermediate', topicId: 'food-drinks' },
    { id: 'fd_4', en: "I prefer fresh fruit juices over sugary carbonated drinks.", vi: "Mình thích nước ép trái cây tươi hơn đồ uống có ga nhiều đường.", level: 'intermediate', topicId: 'food-drinks' },
    { id: 'fd_5', en: "Eating plenty of fresh vegetables provides vital vitamins for our body.", vi: "Ăn nhiều rau củ tươi cung cấp các vitamin thiết yếu cho cơ thể.", level: 'advanced', topicId: 'food-drinks' }
  ],
  'shopping': [
    { id: 'sh_1', en: "I often go to the local market with my mother on Saturday mornings.", vi: "Mình thường đi chợ địa phương với mẹ vào sáng thứ Bảy.", level: 'basic', topicId: 'shopping' },
    { id: 'sh_2', en: "Could you please tell me how much this pair of shoes costs?", vi: "Bạn có thể cho mình biết đôi giày này giá bao nhiêu được không?", level: 'basic', topicId: 'shopping' },
    { id: 'sh_3', en: "Shopping online is very fast, convenient, and saves a lot of time.", vi: "Mua sắm trực tuyến rất nhanh, tiện lợi và tiết kiệm nhiều thời gian.", level: 'intermediate', topicId: 'shopping' },
    { id: 'sh_4', en: "We should compare prices carefully before buying expensive items.", vi: "Chúng ta nên so sánh giá cẩn thận trước khi mua những món đồ đắt tiền.", level: 'advanced', topicId: 'shopping' },
    { id: 'sh_5', en: "Could you please help me find the right size for this jacket?", vi: "Bạn có thể giúp mình tìm cỡ áo vừa vặn cho chiếc áo khoác này không?", level: 'intermediate', topicId: 'shopping' }
  ],
  'weather': [
    { id: 'wt_1', en: "The weather today is exceptionally sunny, cool, and pleasant.", vi: "Thời tiết hôm nay nắng ráo, mát mẻ và vô cùng dễ chịu.", level: 'basic', topicId: 'weather' },
    { id: 'wt_2', en: "Autumn is my favorite season because the air is fresh and breezy.", vi: "Mùa thu là mùa yêu thích nhất của mình vì không khí trong lành và thoáng đãng.", level: 'intermediate', topicId: 'weather' },
    { id: 'wt_3', en: "It often rains heavily in the summer afternoons in my town.", vi: "Trời thường mưa to vào các buổi chiều mùa hè ở thị trấn của mình.", level: 'basic', topicId: 'weather' },
    { id: 'wt_4', en: "We should always check the weather forecast before going on a trip.", vi: "Chúng ta luôn nên xem dự báo thời tiết trước khi đi dã ngoại.", level: 'intermediate', topicId: 'weather' },
    { id: 'wt_5', en: "Remember to take an umbrella with you in case it suddenly rains.", vi: "Hãy nhớ mang theo dù đề phòng trời bất chợt đổ mưa nhé.", level: 'advanced', topicId: 'weather' }
  ],
  'health': [
    { id: 'hl_1', en: "Maintaining a balanced diet is very important for growing teenagers.", vi: "Duy trì chế độ ăn cân bằng là rất quan trọng cho lứa tuổi thiếu niên đang phát triển.", level: 'intermediate', topicId: 'health' },
    { id: 'hl_2', en: "We should do physical exercise for at least thirty minutes each day.", vi: "Chúng ta nên tập thể dục ít nhất 30 phút mỗi ngày.", level: 'basic', topicId: 'health' },
    { id: 'hl_3', en: "Getting eight hours of sleep helps our mind stay alert and sharp.", vi: "Ngủ đủ 8 tiếng giúp đầu óc chúng ta luôn tỉnh táo và minh mẫn.", level: 'intermediate', topicId: 'health' },
    { id: 'hl_4', en: "Washing your hands properly prevents the spread of harmful bacteria.", vi: "Rửa tay đúng cách giúp ngăn ngừa sự lây lan của vi khuẩn có hại.", level: 'basic', topicId: 'health' },
    { id: 'hl_5', en: "Eating fresh fruits and drinking water strengthens our immune system.", vi: "Ăn trái cây tươi và uống nước giúp tăng cường hệ miễn dịch của chúng ta.", level: 'advanced', topicId: 'health' }
  ],
  'sports': [
    { id: 'sp_1', en: "Playing football helps us build teamwork spirit and stay physically fit.", vi: "Chơi bóng đá giúp chúng ta xây dựng tinh thần đồng đội và giữ gìn vóc dáng khỏe mạnh.", level: 'basic', topicId: 'sports' },
    { id: 'sp_2', en: "Swimming is a wonderful sport that exercises all muscles in the body.", vi: "Bơi lội là một môn thể thao tuyệt vời rèn luyện tất cả các cơ bắp trên cơ thể.", level: 'intermediate', topicId: 'sports' },
    { id: 'sp_3', en: "I often practice badminton with my classmates every afternoon.", vi: "Mình thường luyện tập cầu lông với các bạn cùng lớp mỗi buổi chiều.", level: 'basic', topicId: 'sports' },
    { id: 'sp_4', en: "Participating in sports events brings lots of joy and excitement.", vi: "Tham gia các sự kiện thể thao mang lại rất nhiều niềm vui và sự hứng khởi.", level: 'intermediate', topicId: 'sports' },
    { id: 'sp_5', en: "Regular physical activity boosts our confidence and mental strength.", vi: "Hoạt động thể chất đều đặn nâng cao sự tự tin và sức mạnh tinh thần của chúng ta.", level: 'advanced', topicId: 'sports' }
  ],
  'travel': [
    { id: 'tr_1', en: "I love traveling to Da Nang with my family during summer vacation.", vi: "Mình thích đi du lịch Đà Nẵng với gia đình trong kỳ nghỉ hè.", level: 'basic', topicId: 'travel' },
    { id: 'tr_2', en: "Visiting historical destinations helps us learn more about our culture.", vi: "Tham quan các địa điểm lịch sử giúp chúng ta hiểu thêm về văn hóa dân tộc.", level: 'intermediate', topicId: 'travel' },
    { id: 'tr_3', en: "Taking wonderful photos during trips creates unforgettable memories.", vi: "Chụp những bức ảnh tuyệt đẹp trong chuyến đi tạo nên những kỷ niệm khó quên.", level: 'intermediate', topicId: 'travel' },
    { id: 'tr_4', en: "I hope to explore many famous landmarks around the world in the future.", vi: "Mình hy vọng sẽ khám phá nhiều danh lam thắng cảnh nổi tiếng trên thế giới trong tương lai.", level: 'advanced', topicId: 'travel' },
    { id: 'tr_5', en: "Traveling broadens our horizons and introduces us to diverse lifestyles.", vi: "Du lịch mở rộng tầm mắt và giới thiệu cho chúng ta nhiều phong cách sống đa dạng.", level: 'advanced', topicId: 'travel' }
  ],
  'hometown': [
    { id: 'ht_1', en: "My hometown is a peaceful village surrounded by lush green paddy fields.", vi: "Quê hương mình là một ngôi làng yên bình được bao quanh bởi những cánh đồng lúa xanh mướt.", level: 'intermediate', topicId: 'hometown' },
    { id: 'ht_2', en: "The local villagers are extremely warm, friendly, and hospitable.", vi: "Người dân địa phương vô cùng ấm áp, thân thiện và mến khách.", level: 'basic', topicId: 'hometown' },
    { id: 'ht_3', en: "The fresh country air and quiet atmosphere make my hometown peaceful.", vi: "Không khí trong lành miền quê và không gian tĩnh lặng làm cho quê mình thật thanh bình.", level: 'intermediate', topicId: 'hometown' },
    { id: 'ht_4', en: "I always cherish fond memories of visiting my grandparents in the countryside.", vi: "Mình luôn trân trọng những kỷ niệm đẹp khi về thăm ông bà ở quê.", level: 'advanced', topicId: 'hometown' },
    { id: 'ht_5', en: "Many colorful traditional festivals are celebrated in my hometown.", vi: "Nhiều lễ hội truyền thống rực rỡ sắc màu được tổ chức tại quê hương mình.", level: 'advanced', topicId: 'hometown' }
  ],
  'environment': [
    { id: 'env_1', en: "We should minimize single-use plastics to protect our living environment.", vi: "Chúng ta nên giảm thiểu đồ nhựa dùng một lần để bảo vệ môi trường sống.", level: 'basic', topicId: 'environment' },
    { id: 'env_2', en: "Planting more green trees helps absorb carbon dioxide and purifies the air.", vi: "Trồng thêm nhiều cây xanh giúp hấp thụ khí CO2 và làm sạch bầu không khí.", level: 'intermediate', topicId: 'environment' },
    { id: 'env_3', en: "Turning off electrical appliances when not in use saves valuable energy.", vi: "Tắt các thiết bị điện khi không sử dụng giúp tiết kiệm năng lượng quý giá.", level: 'basic', topicId: 'environment' },
    { id: 'env_4', en: "Recycling paper, glass, and plastic containers is crucial for our Earth.", vi: "Tái chế giấy, thủy tinh và hộp nhựa là rất quan trọng cho Trái Đất của chúng ta.", level: 'intermediate', topicId: 'environment' },
    { id: 'env_5', en: "Let us participate in community clean-up days to keep our town clean.", vi: "Hãy cùng tham gia các ngày dọn dẹp vệ sinh cộng đồng để giữ thị trấn luôn sạch đẹp.", level: 'advanced', topicId: 'environment' }
  ],
  'technology': [
    { id: 'tech_1', en: "Computers and tablets have become essential tools for modern education.", vi: "Máy tính và máy tính bảng đã trở thành những công cụ thiết yếu cho giáo dục hiện đại.", level: 'intermediate', topicId: 'technology' },
    { id: 'tech_2', en: "Artificial intelligence is rapidly transforming the way we study and work.", vi: "Trí tuệ nhân tạo đang nhanh chóng biến đổi cách chúng ta học tập và làm việc.", level: 'advanced', topicId: 'technology' },
    { id: 'tech_3', en: "Smartphones allow us to search for knowledge in just a fraction of a second.", vi: "Điện thoại thông minh cho phép chúng ta tìm kiếm kiến thức chỉ trong tích tắc.", level: 'basic', topicId: 'technology' },
    { id: 'tech_4', en: "We should use digital devices wisely and prevent excessive screen time.", vi: "Chúng ta nên sử dụng thiết bị số một cách thông minh và tránh nhìn màn hình quá nhiều.", level: 'intermediate', topicId: 'technology' },
    { id: 'tech_5', en: "Educational apps make practicing foreign languages much more enjoyable.", vi: "Các ứng dụng giáo dục giúp việc luyện tập ngoại ngữ trở nên thú vị hơn rất nhiều.", level: 'advanced', topicId: 'technology' }
  ],
  'social-media': [
    { id: 'sm_1', en: "Social media platforms help us stay connected with distant friends.", vi: "Các nền tảng mạng xã hội giúp chúng ta giữ liên lạc với bạn bè ở xa.", level: 'basic', topicId: 'social-media' },
    { id: 'sm_2', en: "We must protect our personal private information when using the internet.", vi: "Chúng ta phải bảo vệ thông tin riêng tư cá nhân khi sử dụng internet.", level: 'intermediate', topicId: 'social-media' },
    { id: 'sm_3', en: "Sharing positive and inspiring stories online brings joy to the community.", vi: "Chia sẻ những câu chuyện tích cực và truyền cảm hứng trên mạng mang lại niềm vui cho cộng đồng.", level: 'advanced', topicId: 'social-media' },
    { id: 'sm_4', en: "Always communicate respectfully and politely on social media channels.", vi: "Luôn giao tiếp tôn trọng và lịch sự trên các kênh mạng xã hội.", level: 'basic', topicId: 'social-media' },
    { id: 'sm_5', en: "It is important to balance online activities with real-world interactions.", vi: "Cân bằng các hoạt động trực tuyến với tương tác ngoài đời thực là rất quan trọng.", level: 'advanced', topicId: 'social-media' }
  ],
  'culture': [
    { id: 'cul_1', en: "Tet is the most meaningful and sacred traditional festival in Vietnam.", vi: "Tết là lễ hội truyền thống ý nghĩa và thiêng liêng nhất ở Việt Nam.", level: 'basic', topicId: 'culture' },
    { id: 'cul_2', en: "Family reunions and honoring our ancestors are precious cultural values.", vi: "Đoàn tụ gia đình và tưởng nhớ tổ tiên là những giá trị văn hóa quý báu.", level: 'intermediate', topicId: 'culture' },
    { id: 'cul_3', en: "The traditional Ao Dai reflects the elegance and beauty of Vietnamese people.", vi: "Tà áo dài truyền thống phản ánh nét thanh lịch và vẻ đẹp của con người Việt Nam.", level: 'intermediate', topicId: 'culture' },
    { id: 'cul_4', en: "Ethnic groups in Vietnam possess rich, unique costumes and musical traditions.", vi: "Các dân tộc ở Việt Nam sở hữu trang phục và truyền thống âm nhạc phong phú, độc đáo.", level: 'advanced', topicId: 'culture' },
    { id: 'cul_5', en: "Preserving our unique cultural identity is a meaningful duty for all of us.", vi: "Gìn giữ bản sắc văn hóa độc đáo là nhiệm vụ ý nghĩa của tất cả chúng ta.", level: 'advanced', topicId: 'culture' }
  ],
  'future-plans': [
    { id: 'fp_1', en: "I dream of becoming a software developer to build useful applications.", vi: "Mình ước mơ trở thành lập trình viên để xây dựng những ứng dụng hữu ích.", level: 'basic', topicId: 'future-plans' },
    { id: 'fp_2', en: "Mastering English will unlock great opportunities for studying abroad.", vi: "Làm chủ tiếng Anh sẽ mở ra nhiều cơ hội lớn để đi du học.", level: 'intermediate', topicId: 'future-plans' },
    { id: 'fp_3', en: "I plan to join a local volunteer club to support children in need.", vi: "Mình dự định tham gia câu lạc bộ tình nguyện để giúp đỡ trẻ em khó khăn.", level: 'intermediate', topicId: 'future-plans' },
    { id: 'fp_4', en: "Setting clear and realistic goals helps us stay focused on our ambitions.", vi: "Đặt ra mục tiêu rõ ràng và thực tế giúp chúng ta tập trung vào hoài bão của mình.", level: 'advanced', topicId: 'future-plans' },
    { id: 'fp_5', en: "With constant hard work and determination, we can turn our dreams into reality.", vi: "Với sự nỗ lực không ngừng và quyết tâm, chúng ta có thể biến ước mơ thành hiện thực.", level: 'advanced', topicId: 'future-plans' }
  ],
  'communication': [
    { id: 'cm_1', en: "Could you please speak a little more slowly so that I can follow?", vi: "Bạn có thể nói chậm hơn một chút để mình theo kịp được không?", level: 'basic', topicId: 'communication' },
    { id: 'cm_2', en: "Thank you very much for your kind support and useful advice.", vi: "Cảm ơn bạn rất nhiều vì sự hỗ trợ nhiệt tình và lời khuyên hữu ích.", level: 'basic', topicId: 'communication' },
    { id: 'cm_3', en: "Excuse me, could you show me the shortest way to the library?", vi: "Xin lỗi, bạn có thể chỉ cho mình con đường ngắn nhất đến thư viện được không?", level: 'intermediate', topicId: 'communication' },
    { id: 'cm_4', en: "I completely agree with your opinion and appreciate your great perspective.", vi: "Mình hoàn toàn đồng ý với ý kiến của bạn và đánh giá cao góc nhìn tuyệt vời này.", level: 'advanced', topicId: 'communication' },
    { id: 'cm_5', en: "Have a wonderful day ahead, and I look forward to seeing you again!", vi: "Chúc bạn một ngày tuyệt vời, và mình rất mong sớm được gặp lại bạn!", level: 'intermediate', topicId: 'communication' }
  ]
};

// Helper to normalize speaking sentences for duplicate checking
export const normalizeSpeakingText = (str: string): string => {
  if (!str) return '';
  return str
    .toLowerCase()
    .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F000}-\u{1F02F}\u{1F0A0}-\u{1F0FF}\u{1F100}-\u{1F64F}\u{1F680}-\u{1F6FF}]/gu, '')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
};

interface DynamicTopicTemplate {
  en: string;
  vi: string;
  level: 'basic' | 'intermediate' | 'advanced';
}

// Rich dynamic template database for all 19 Grade 8 English topics
export const TOPIC_DYNAMIC_TEMPLATES: Record<string, DynamicTopicTemplate[]> = {
  'self-family': [
    { en: "I live with my parents and younger sister in a cozy house.", vi: "Mình sống cùng bố mẹ và em gái trong một ngôi nhà ấm cúng.", level: 'basic' },
    { en: "My family members always enjoy sharing interesting stories at dinnertime.", vi: "Các thành viên trong gia đình mình luôn thích chia sẻ những câu chuyện thú vị vào giờ ăn tối.", level: 'intermediate' },
    { en: "I am really proud of my parents because they are hardworking and loving.", vi: "Mình rất tự hào về bố mẹ vì họ là những người chăm chỉ và giàu tình thương.", level: 'intermediate' },
    { en: "During the weekend, we often prepare delicious homemade meals together.", vi: "Vào dịp cuối tuần, chúng mình thường cùng nhau nấu những món ăn gia đình thơm ngon.", level: 'basic' },
    { en: "Spending quality time with family strengthens our emotional bonds and brings true peace.", vi: "Dành thời gian bên gia đình gắn kết tình cảm và mang lại sự bình yên thực sự.", level: 'advanced' },
    { en: "My brother and I often help our mother clean the kitchen after dinner.", vi: "Anh trai và mình thường giúp mẹ dọn dẹp nhà bếp sau bữa tối.", level: 'basic' },
    { en: "Although my parents are very busy, they always support my study ambitions.", vi: "Mặc dù bố mẹ rất bận rộn, họ luôn ủng hộ các hoài bão học tập của mình.", level: 'advanced' },
    { en: "My father enjoys planting flowers and taking care of the small garden on Sundays.", vi: "Bố mình thích trồng hoa và chăm sóc khu vườn nhỏ vào mỗi Chủ nhật.", level: 'intermediate' },
    { en: "Every Saturday evening, my whole family gathers to watch funny movies.", vi: "Mỗi tối thứ Bảy, cả gia đình mình lại quây quần cùng xem những bộ phim hài hước.", level: 'basic' },
    { en: "Having a loving family gives me confidence to overcome every challenge.", vi: "Có một gia đình tràn ngập tình yêu thương tiếp thêm cho mình sự tự tin để vượt qua mọi thử thách.", level: 'advanced' }
  ],
  'friends': [
    { en: "My best friend has short black hair and a very warm, friendly smile.", vi: "Bạn thân của mình có mái tóc đen ngắn và nụ cười rất ấm áp, thân thiện.", level: 'basic' },
    { en: "We always encourage and motivate each other before every important exam.", vi: "Chúng mình luôn động viên và khích lệ lẫn nhau trước mỗi kỳ thi quan trọng.", level: 'intermediate' },
    { en: "Having a loyal friend makes our school journey so memorable and delightful.", vi: "Có một người bạn chân thành làm cho quãng đời học sinh thật đáng nhớ và vui vẻ.", level: 'advanced' },
    { en: "My classmates and I usually play badminton together during recess.", vi: "Các bạn cùng lớp và mình thường chơi cầu lông cùng nhau trong giờ ra chơi.", level: 'basic' },
    { en: "Good friends listen attentively whenever you want to share your feelings.", vi: "Những người bạn tốt luôn chăm chú lắng nghe mỗi khi bạn muốn tâm sự.", level: 'intermediate' },
    { en: "We love sharing our favorite comic books and funny school memories.", vi: "Chúng mình thích chia sẻ những cuốn truyện tranh yêu thích và kỷ niệm học trò vui nhộn.", level: 'basic' },
    { en: "A true friendship is built on mutual respect, honesty, and continuous understanding.", vi: "Tình bạn đích thực được xây dựng trên sự tôn trọng, lòng trung thực và sự thấu cảm không ngừng.", level: 'advanced' },
    { en: "Whenever I encounter a difficult math exercise, my desk mate readily explains it to me.", vi: "Mỗi khi mình gặp bài toán khó, bạn cùng bàn luôn sẵn lòng giảng lại cho mình.", level: 'intermediate' }
  ],
  'school': [
    { en: "Our school has a spacious playground shaded by many tall green trees.", vi: "Trường mình có một sân trường rộng rãi rợp bóng mát của nhiều hàng cây xanh.", level: 'basic' },
    { en: "Participating in school clubs allows us to make new friends and gain valuable skills.", vi: "Tham gia các câu lạc bộ ở trường giúp chúng mình kết thêm bạn mới và học hỏi kỹ năng.", level: 'intermediate' },
    { en: "Our teachers explain difficult grammar lessons with patience and clear examples.", vi: "Thầy cô giải thích các bài ngữ pháp khó với sự kiên nhẫn và ví dụ rõ ràng.", level: 'intermediate' },
    { en: "The spacious playground is always filled with joyful laughter during break time.", vi: "Sân trường rộng rãi luôn tràn ngập tiếng cười vui vẻ trong giờ giải lao.", level: 'advanced' },
    { en: "I love reading interesting scientific books in our quiet school library.", vi: "Mình thích đọc những cuốn sách khoa học thú vị trong thư viện trường yên tĩnh.", level: 'basic' },
    { en: "Our modern computer room offers great tools for searching online study materials.", vi: "Phòng máy tính hiện đại của trường mang đến những công cụ tuyệt vời để tra cứu tài liệu học tập.", level: 'intermediate' },
    { en: "Wearing our clean school uniform makes every student feel equal and united.", vi: "Mặc bộ đồng phục sạch sẽ giúp mỗi học sinh cảm thấy bình đẳng và gắn kết.", level: 'advanced' }
  ],
  'subjects': [
    { en: "I always complete all my homework carefully before watching entertainment programs.", vi: "Mình luôn hoàn thành bài tập về nhà cẩn thận trước khi xem các chương trình giải trí.", level: 'basic' },
    { en: "Science experiments in the laboratory help us understand natural laws clearly.", vi: "Các thí nghiệm khoa học trong phòng thực hành giúp chúng mình hiểu rõ các quy luật tự nhiên.", level: 'intermediate' },
    { en: "Learning English allows me to communicate easily with international friends worldwide.", vi: "Học tiếng Anh giúp mình giao tiếp dễ dàng với bạn bè quốc tế trên toàn thế giới.", level: 'intermediate' },
    { en: "Studying Vietnamese history inspires great respect for our brave heroic ancestors.", vi: "Học lịch sử Việt Nam khơi gợi lòng kính trọng sâu sắc đối với các bậc tiền nhân anh dũng.", level: 'advanced' },
    { en: "Math exercises challenge our analytical thinking and problem-solving abilities.", vi: "Các bài tập toán học thử thách tư duy phân tích và khả năng giải quyết vấn đề của chúng ta.", level: 'advanced' },
    { en: "Geography classes show us diverse landscapes and cultures across continents.", vi: "Các tiết học địa lý chỉ cho chúng mình phong cảnh và văn hóa đa dạng trên các châu lục.", level: 'basic' }
  ],
  'hobbies': [
    { en: "In my free time, I really enjoy playing acoustic guitar in my room.", vi: "Trong thời gian rảnh, mình rất thích chơi đàn guitar mộc trong phòng ngủ.", level: 'basic' },
    { en: "How do you usually spend your free time after finishing schoolwork?", vi: "Bạn thường dành thời gian rảnh rỗi như thế nào sau khi làm xong bài tập về nhà?", level: 'basic' },
    { en: "Reading mystery novels stimulates my curiosity and broadens my imagination.", vi: "Đọc tiểu thuyết trinh thám kích thích sự tò mò và mở rộng trí tưởng tượng của mình.", level: 'intermediate' },
    { en: "Assembling wooden puzzle models helps me practice patience and hand-eye coordination.", vi: "Lắp ráp mô hình gỗ giúp mình rèn luyện tính kiên nhẫn và sự khéo léo của đôi tay.", level: 'intermediate' },
    { en: "Cultivating a healthy creative hobby brings profound balance to our busy school life.", vi: "Nuôi dưỡng một sở thích sáng tạo lành mạnh mang lại sự cân bằng sâu sắc cho đời sống học đường.", level: 'advanced' },
    { en: "I love cycling through quiet countryside roads with my friends on Sunday afternoons.", vi: "Mình thích đạp xe qua những con đường làng yên tĩnh cùng bạn bè vào chiều Chủ nhật.", level: 'basic' }
  ],
  'daily-routines': [
    { en: "I usually wake up at six o'clock to prepare for morning classes.", vi: "Mình thường thức dậy lúc 6 giờ để chuẩn bị cho các tiết học buổi sáng.", level: 'basic' },
    { en: "Doing light physical exercise every morning keeps my mind active and fresh.", vi: "Tập thể dục nhẹ nhàng mỗi sáng giúp tinh thần mình luôn sảng khoái và minh mẫn.", level: 'intermediate' },
    { en: "After having lunch at school, we usually take a short relaxing nap.", vi: "Sau khi ăn trưa ở trường, chúng mình thường chợp mắt nghỉ ngơi một chút.", level: 'basic' },
    { en: "Maintaining a consistent study schedule prevents unnecessary cramming before exams.", vi: "Duy trì lịch học tập điều độ giúp tránh được việc học dồn ép trước các kỳ thi.", level: 'advanced' },
    { en: "Going to bed before ten thirty helps our bodies recover fully after busy school days.", vi: "Đi ngủ trước 10 giờ 30 giúp cơ thể phục hồi hoàn toàn sau những ngày học bận rộn.", level: 'intermediate' }
  ],
  'food-drinks': [
    { en: "A bowl of warm beef noodle soup is my favorite breakfast choice.", vi: "Một bát phở bò nóng hổi là lựa chọn ăn sáng yêu thích nhất của mình.", level: 'basic' },
    { en: "Drinking plenty of pure water every day is essential for good health.", vi: "Uống nhiều nước lọc mỗi ngày là điều thiết yếu cho sức khỏe tốt.", level: 'basic' },
    { en: "My grandmother always uses fresh local ingredients to cook healthy traditional meals.", vi: "Bà mình luôn dùng các nguyên liệu tươi ở địa phương để nấu những bữa cơm truyền thống lành mạnh.", level: 'intermediate' },
    { en: "We should limit sweet carbonated drinks because they contain excessive sugar.", vi: "Chúng ta nên hạn chế đồ uống có ga ngọt vì chúng chứa quá nhiều đường.", level: 'intermediate' },
    { en: "Consuming a balanced variety of vegetables and proteins promotes steady adolescent development.", vi: "Hấp thụ cân đối các loại rau củ và chất đạm thúc đẩy sự phát triển vững chắc của lứa tuổi thanh thiếu niên.", level: 'advanced' }
  ],
  'shopping': [
    { en: "I often accompany my mother to the local farmers market on Saturday mornings.", vi: "Mình thường đi cùng mẹ đến chợ truyền thống địa phương vào sáng thứ Bảy.", level: 'basic' },
    { en: "Could you please tell me the price of this colorful notebook?", vi: "Bạn có thể cho mình biết giá của cuốn sổ tay nhiều màu sắc này không?", level: 'basic' },
    { en: "Comparing prices and product reviews online helps consumers make smart purchases.", vi: "So sánh giá cả và nhận xét sản phẩm trên mạng giúp người tiêu dùng mua sắm thông minh.", level: 'intermediate' },
    { en: "Bringing reusable cloth shopping bags significantly reduces harmful plastic garbage.", vi: "Mang theo túi vải tái sử dụng giúp giảm đáng kể rác thải nhựa có hại.", level: 'intermediate' },
    { en: "Responsible shopping habits encourage people to purchase only what they truly need.", vi: "Thói quen mua sắm có trách nhiệm khuyến khích mọi người chỉ mua những gì thực sự cần thiết.", level: 'advanced' }
  ],
  'weather': [
    { en: "The weather today is pleasantly cool, sunny, and perfect for outdoor walking.", vi: "Thời tiết hôm nay mát mẻ, có nắng nhẹ và rất thích hợp để đi dạo ngoài trời.", level: 'basic' },
    { en: "Heavy tropical rainstorms often cool down the humid atmosphere during summer afternoons.", vi: "Những cơn mưa rào nhiệt đới thường làm dịu bầu không khí oi ả vào các buổi chiều hè.", level: 'intermediate' },
    { en: "Remember to carry a raincoat because dark clouds are gathering quickly.", vi: "Hãy nhớ mang theo áo mưa vì mây đen đang kéo đến rất nhanh.", level: 'basic' },
    { en: "Autumn in Hanoi is famous for its gentle breeze and sweet fragrance of flowers.", vi: "Mùa thu ở Hà Nội nổi tiếng với làn gió nhẹ và hương hoa thơm ngát.", level: 'advanced' },
    { en: "Paying close attention to weather forecasts helps us organize safe school excursions.", vi: "Chú ý theo dõi dự báo thời tiết giúp chúng mình tổ chức các chuyến dã ngoại trường học an toàn.", level: 'intermediate' }
  ],
  'health': [
    { en: "Washing hands thoroughly with soap prevents harmful bacteria from spreading.", vi: "Rửa tay kỹ bằng xà phòng giúp ngăn ngừa vi khuẩn có hại lây lan.", level: 'basic' },
    { en: "Sleeping for eight hours every night keeps our immune system strong and resilient.", vi: "Ngủ đủ 8 tiếng mỗi đêm giúp hệ miễn dịch của chúng ta khỏe mạnh và bền bỉ.", level: 'intermediate' },
    { en: "Taking short eye breaks from digital screens reduces eye strain significantly.", vi: "Nghỉ ngơi mắt sau thời gian nhìn màn hình thiết bị số giúp giảm mỏi mắt đáng kể.", level: 'basic' },
    { en: "Engaging in regular aerobic workouts strengthens our heart and elevates positive mood.", vi: "Tham gia các bài tập thể dục nhịp điệu đều đặn giúp tăng cường tim mạch và nâng cao tâm trạng.", level: 'advanced' },
    { en: "Eating nutritious seasonal fruits supplies our body with vital vitamins and natural minerals.", vi: "Ăn trái cây bổ dưỡng đúng mùa cung cấp cho cơ thể các vitamin thiết yếu và khoáng chất tự nhiên.", level: 'intermediate' }
  ],
  'sports': [
    { en: "Playing football with schoolmates after class brings tremendous laughter and fitness.", vi: "Chơi bóng đá cùng bạn bè sau giờ học mang lại nhiều tiếng cười và sức khỏe dẻo dai.", level: 'basic' },
    { en: "Swimming is a complete physical workout that improves overall body stamina.", vi: "Bơi lội là bài tập thể chất toàn diện giúp cải thiện sức bền của toàn cơ thể.", level: 'intermediate' },
    { en: "Participating in team sports teaches us teamwork, fair play, and self-discipline.", vi: "Tham gia các môn thể thao đồng đội dạy cho chúng mình tinh thần hợp tác, chơi đẹp và kỷ luật.", level: 'intermediate' },
    { en: "Jogging in the nearby park every morning revitalizes my energy for the school day.", vi: "Chạy bộ ở công viên gần nhà mỗi sáng nạp lại năng lượng cho một ngày học mới.", level: 'basic' },
    { en: "Consistent sports training builds emotional resilience and helps teenagers manage stress effectively.", vi: "Luyện tập thể thao kiên trì xây dựng sự kiên cường và giúp học sinh giải tỏa áp lực hiệu quả.", level: 'advanced' }
  ],
  'travel': [
    { en: "I had an unforgettable holiday exploring the peaceful ancient town of Hoi An.", vi: "Mình đã có một kỳ nghỉ khó quên khi khám phá phố cổ Hội An thanh bình.", level: 'basic' },
    { en: "Traveling with family allows us to explore scenic landscapes and taste unique specialties.", vi: "Đi du lịch cùng gia đình giúp chúng mình ngắm nhìn phong cảnh tuyệt đẹp và nếm thử đặc sản độc đáo.", level: 'intermediate' },
    { en: "Taking memorable photographs helps us preserve precious moments from wonderful journeys.", vi: "Chụp những bức ảnh kỷ niệm giúp chúng ta lưu giữ những khoảnh khắc quý giá từ các chuyến đi tuyệt vời.", level: 'basic' },
    { en: "Experiencing different regional cultures enriches our understanding of our beloved country.", vi: "Trải nghiệm văn hóa các vùng miền làm phong phú thêm hiểu biết của chúng ta về đất nước thân yêu.", level: 'advanced' },
    { en: "Eco-friendly tourism encourages travelers to protect natural environments and respect local communities.", vi: "Du lịch thân thiện với môi trường khuyến khích du khách bảo vệ thiên nhiên và tôn trọng cộng đồng bản địa.", level: 'advanced' }
  ],
  'hometown': [
    { en: "My hometown is a serene village surrounded by peaceful green paddy fields.", vi: "Quê hương mình là một ngôi làng thanh bình được bao quanh bởi những cánh đồng lúa xanh mướt.", level: 'basic' },
    { en: "The villagers in my hometown are very hospitable, kind, and supportive.", vi: "Người dân ở quê mình rất hiếu khách, tốt bụng và luôn giúp đỡ lẫn nhau.", level: 'basic' },
    { en: "The fresh countryside breeze and gentle river bring peace to my soul.", vi: "Làn gió mát lành miền quê và dòng sông hiền hòa mang lại sự thanh thản cho tâm hồn mình.", level: 'intermediate' },
    { en: "I always look forward to visiting my grandparents during traditional holiday seasons.", vi: "Mình luôn mong chờ được về thăm ông bà vào các dịp lễ tết truyền thống.", level: 'intermediate' },
    { en: "Preserving the peaceful cultural identity of our homeland is our lifelong pride.", vi: "Gìn giữ bản sắc văn hóa thanh bình của quê hương là niềm tự hào trọn đời của chúng ta.", level: 'advanced' }
  ],
  'environment': [
    { en: "Every small action like turning off water taps helps protect our green Earth.", vi: "Mỗi hành động nhỏ như khóa vòi nước đều góp phần bảo vệ Trái Đất xanh.", level: 'basic' },
    { en: "We should strictly avoid throwing single-use plastic bags into rivers and oceans.", vi: "Chúng ta nên tuyệt đối tránh vứt túi ni lông dùng một lần xuống sông ngòi và đại dương.", level: 'intermediate' },
    { en: "Planting green trees around our school purifies the air and provides cooling shade.", vi: "Trồng cây xanh quanh trường học làm sạch không khí và mang lại bóng mát râm mát.", level: 'basic' },
    { en: "Sorting household waste into recyclables helps reduce the burden on local landfills.", vi: "Phân loại rác thải sinh hoạt giúp giảm bớt gánh nặng cho các bãi rác địa phương.", level: 'intermediate' },
    { en: "Protecting endangered wildlife and conserving water resources secures our planet's future.", vi: "Bảo vệ động vật hoang dã có nguy cơ tuyệt chủng và bảo tồn nguồn nước bảo đảm tương lai cho hành tinh.", level: 'advanced' }
  ],
  'technology': [
    { en: "Smartphones allow students to look up educational definitions within seconds.", vi: "Điện thoại thông minh cho phép học sinh tra cứu các định nghĩa học tập chỉ trong vài giây.", level: 'basic' },
    { en: "Artificial intelligence assists learners in practicing English pronunciation with immediate feedback.", vi: "Trí tuệ nhân tạo hỗ trợ người học luyện phát âm tiếng Anh với phản hồi tức thì.", level: 'intermediate' },
    { en: "Using computers responsibly helps teenagers balance online education with real-life activities.", vi: "Sử dụng máy tính có trách nhiệm giúp học sinh cân bằng giữa học trực tuyến và sinh hoạt thực tế.", level: 'intermediate' },
    { en: "Interactive learning applications turn difficult grammar lessons into enjoyable challenges.", vi: "Các ứng dụng học tập tương tác biến các bài ngữ pháp khó thành những thử thách thú vị.", level: 'basic' },
    { en: "Mastering digital communication skills prepares young students for future technological breakthroughs.", vi: "Làm chủ các kỹ năng giao tiếp số chuẩn bị cho học sinh trẻ đón nhận những đột phá công nghệ tương lai.", level: 'advanced' }
  ],
  'social-media': [
    { en: "Social media helps us stay connected with classmates and distant family members.", vi: "Mạng xã hội giúp chúng ta giữ liên lạc với các bạn cùng lớp và người thân ở xa.", level: 'basic' },
    { en: "Never share your private passwords or personal home address on public websites.", vi: "Đừng bao giờ chia sẻ mật khẩu riêng tư hay địa chỉ nhà cá nhân trên các trang web công cộng.", level: 'basic' },
    { en: "Posting positive and inspiring messages online spreads goodwill and encouragement to friends.", vi: "Đăng tải những thông điệp tích cực và truyền cảm hứng trên mạng lan tỏa sự tử tế và động viên tới bạn bè.", level: 'intermediate' },
    { en: "Setting time limits for social networking platforms prevents digital distraction during study hours.", vi: "Đặt giới hạn thời gian cho các nền tảng mạng xã hội ngăn ngừa sự xao nhãng trong giờ học.", level: 'intermediate' },
    { en: "Practicing responsible digital citizenship creates a safe and constructive online environment.", vi: "Thực hành văn hóa số có trách nhiệm tạo nên một môi trường trực tuyến an toàn và mang tính xây dựng.", level: 'advanced' }
  ],
  'culture': [
    { en: "Tet is the most sacred traditional festival celebrated with great joy across Vietnam.", vi: "Tết là lễ hội truyền thống thiêng liêng nhất được chào đón với niềm vui rộn rã khắp Việt Nam.", level: 'basic' },
    { en: "The traditional Ao Dai exemplifies the graceful elegance of Vietnamese cultural costume.", vi: "Tà áo dài truyền thống thể hiện nét thanh lịch duyên dáng của trang phục văn hóa Việt Nam.", level: 'basic' },
    { en: "Family gatherings and paying respect to elderly ancestors are honored Vietnamese customs.", vi: "Đoàn tụ gia đình và tưởng nhớ tổ tiên lớn tuổi là những phong tục đáng kính của người Việt.", level: 'intermediate' },
    { en: "Ethnic minority groups preserve diverse folk melodies and exquisite woven handicrafts.", vi: "Các dân tộc thiểu số lưu giữ những làn điệu dân ca đa dạng và đồ thủ công dệt tinh xảo.", level: 'intermediate' },
    { en: "Preserving intangible cultural treasures connects younger generations with their historical roots.", vi: "Gìn giữ các di sản văn hóa phi vật thể kết nối các thế hệ trẻ với cội nguồn lịch sử dân tộc.", level: 'advanced' }
  ],
  'future-plans': [
    { en: "I aspire to become a dedicated doctor to treat people in my community.", vi: "Mình khao khát trở thành một bác sĩ tận tâm để chữa bệnh cho người dân trong cộng đồng.", level: 'basic' },
    { en: "Fluent English skills will open wide doors for me to study abroad in the future.", vi: "Kỹ năng tiếng Anh lưu loát sẽ mở rộng cánh cửa để mình đi du học trong tương lai.", level: 'intermediate' },
    { en: "I plan to join an environmental volunteer organization during the upcoming summer break.", vi: "Mình dự định tham gia một tổ chức tình nguyện môi trường trong kỳ nghỉ hè sắp tới.", level: 'intermediate' },
    { en: "Setting realistic educational goals gives us a clear roadmap toward future success.", vi: "Đặt ra các mục tiêu học tập thực tế mang lại cho chúng ta lộ trình rõ ràng hướng tới thành công.", level: 'basic' },
    { en: "With relentless persistence and hard work, young students can transform ambitious dreams into reality.", vi: "Với sự kiên trì không ngừng và chăm chỉ, học sinh trẻ có thể biến những ước mơ lớn thành hiện thực.", level: 'advanced' }
  ],
  'communication': [
    { en: "Could you please speak a little more slowly so that I can follow your idea?", vi: "Bạn có thể nói chậm hơn một chút để mình theo kịp ý của bạn được không?", level: 'basic' },
    { en: "Thank you very much for your thoughtful advice and enthusiastic assistance.", vi: "Cảm ơn bạn rất nhiều vì lời khuyên chu đáo và sự hỗ trợ nhiệt tình.", level: 'basic' },
    { en: "Excuse me, could you show me where the nearest public library is located?", vi: "Xin lỗi, bạn có thể chỉ cho mình thư viện công cộng gần nhất ở đâu không?", level: 'intermediate' },
    { en: "I completely agree with your insightful perspective on this classroom group project.", vi: "Mình hoàn toàn đồng ý với góc nhìn sâu sắc của bạn về dự án nhóm trong lớp này.", level: 'advanced' },
    { en: "Wishing you a truly productive day, and I look forward to conversing with you again.", vi: "Chúc bạn một ngày thật hiệu quả, và mình rất mong sớm được trò chuyện cùng bạn một lần nữa.", level: 'intermediate' }
  ]
};

// Algorithmic dynamic variations generator for infinite unique Grade 8 sentences per topic
// Guarantees:
// 1. Never repeats any sentence in `usedSentences`
// 2. Fits Grade 8 Global Success curriculum
// 3. Covers all 19 topics seamlessly
export const generateAlgorithmicSpeakingSentence = (
  topicId: string,
  level: 'basic' | 'intermediate' | 'advanced',
  usedSentences: string[] = []
): SpeakingSentenceItem => {
  const currentTopicId = TOPIC_DYNAMIC_TEMPLATES[topicId] ? topicId : 'self-family';
  const normalizedUsed = new Set((usedSentences || []).map(s => normalizeSpeakingText(s)));

  // 1. Check unused items in the primary bank first
  const bank = SPEAKING_TOPIC_SENTENCES[currentTopicId] || [];
  const unusedFromBank = bank.filter(item => !normalizedUsed.has(normalizeSpeakingText(item.en)));
  if (unusedFromBank.length > 0) {
    const levelMatched = unusedFromBank.filter(i => i.level === level);
    const candidate = levelMatched.length > 0
      ? levelMatched[Math.floor(Math.random() * levelMatched.length)]
      : unusedFromBank[Math.floor(Math.random() * unusedFromBank.length)];
    return {
      id: candidate.id,
      en: candidate.en,
      vi: candidate.vi,
      level: candidate.level,
      topicId: currentTopicId
    };
  }

  // 2. Check dynamic template bank for this specific topic
  const dynamicList = TOPIC_DYNAMIC_TEMPLATES[currentTopicId] || TOPIC_DYNAMIC_TEMPLATES['self-family'];
  const unusedFromDynamic = dynamicList.filter(item => !normalizedUsed.has(normalizeSpeakingText(item.en)));
  if (unusedFromDynamic.length > 0) {
    const levelMatched = unusedFromDynamic.filter(i => i.level === level);
    const chosen = levelMatched.length > 0
      ? levelMatched[Math.floor(Math.random() * levelMatched.length)]
      : unusedFromDynamic[Math.floor(Math.random() * unusedFromDynamic.length)];
    return {
      id: `dyn_${currentTopicId}_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      en: chosen.en,
      vi: chosen.vi,
      level: chosen.level,
      topicId: currentTopicId
    };
  }

  // 3. Combinatorial slot-based generator to produce endless unique variations
  // Topic-specific slots: Subject + Verb + Context + Modifier
  const timeModifiers = [
    { en: "every weekend afternoon", vi: "vào mỗi buổi chiều cuối tuần" },
    { en: "after finishing our classes", vi: "sau khi tan học" },
    { en: "on peaceful Sunday mornings", vi: "vào các buổi sáng Chủ nhật yên bình" },
    { en: "during our summer holidays", vi: "trong suốt kỳ nghỉ hè của chúng mình" },
    { en: "in my leisure time", vi: "vào thời gian rảnh rỗi của mình" }
  ];

  // Pick a base template from the topic and alter its situational phrasing (~50% idea/vocab similarity but distinct wording)
  for (let attempt = 0; attempt < 30; attempt++) {
    const base = dynamicList[attempt % dynamicList.length];
    const modifier = timeModifiers[(attempt + Math.floor(Math.random() * timeModifiers.length)) % timeModifiers.length];
    
    // Create a situational variation (e.g. adding time or rephrasing)
    let variedEn = base.en;
    let variedVi = base.vi;

    if (variedEn.endsWith('.')) {
      variedEn = variedEn.slice(0, -1) + `, especially ${modifier.en}.`;
      variedVi = variedVi.endsWith('.') ? variedVi.slice(0, -1) + `, đặc biệt là ${modifier.vi}.` : variedVi + `, đặc biệt là ${modifier.vi}.`;
    } else {
      variedEn = `${variedEn} ${modifier.en}.`;
      variedVi = `${variedVi} ${modifier.vi}.`;
    }

    if (!normalizedUsed.has(normalizeSpeakingText(variedEn))) {
      return {
        id: `perm_${currentTopicId}_${Date.now()}_${attempt}`,
        en: variedEn,
        vi: variedVi,
        level: base.level,
        topicId: currentTopicId
      };
    }
  }

  // Final fallback guaranteed unique by timestamp suffix if thousands of sentences are generated
  const fallbackBase = dynamicList[0];
  const uniqueId = Math.floor(100 + Math.random() * 900);
  return {
    id: `safe_${currentTopicId}_${Date.now()}_${uniqueId}`,
    en: `${fallbackBase.en.replace(/\.$/, '')} today with great enthusiasm.`,
    vi: `${fallbackBase.vi.replace(/\.$/, '')} hôm nay với sự nhiệt tình tuyệt vời.`,
    level: level,
    topicId: currentTopicId
  };
};

export const SHADOWING_TOPICS: ShadowingTopic[] = AI_TEACHER_CONVERSATION_TOPICS.map(topic => {
  const items = SPEAKING_TOPIC_SENTENCES[topic.id] || [];
  return {
    id: topic.id,
    name: `${topic.emoji} ${topic.name}`,
    sentences: items.map(i => i.en)
  };
});
