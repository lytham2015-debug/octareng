import { Question } from '../types';

export const UNIT_SENTENCE_BUILDING_POOLS: Record<number, Question[]> = {
  1: [
    {
      id: 'u1_sb_01',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'I adore doing DIY crafts with my sister',
      wordsToOrder: ['I', 'adore', 'doing', 'DIY', 'crafts', 'with', 'my', 'sister'],
      explanation: 'Cấu trúc chỉ sự yêu thích: S + adore + V-ing (adore doing crafts: mê làm đồ thủ công).'
    },
    {
      id: 'u1_sb_02',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'She loves spending her free time in the garden',
      wordsToOrder: ['She', 'loves', 'spending', 'her', 'free', 'time', 'in', 'the', 'garden'],
      explanation: 'Cấu trúc: S + love + V-ing + time expression / place (thích dành thời gian rảnh trong vườn).'
    },
    {
      id: 'u1_sb_03',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'My brother fancies making origami paper cranes',
      wordsToOrder: ['My', 'brother', 'fancies', 'making', 'origami', 'paper', 'cranes'],
      explanation: 'Cấu trúc: S + fancy + V-ing (fancy making origami: thích gấp hạc giấy origami).'
    },
    {
      id: 'u1_sb_04',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'They prefer cycling outdoors to staying at home',
      wordsToOrder: ['They', 'prefer', 'cycling', 'outdoors', 'to', 'staying', 'at', 'home'],
      explanation: 'Cấu trúc so sánh sở thích: prefer V-ing to V-ing (thích đạp xe ngoài trời hơn ở nhà).'
    },
    {
      id: 'u1_sb_05',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Minh is crazy about skateboarding in the park',
      wordsToOrder: ['Minh', 'is', 'crazy', 'about', 'skateboarding', 'in', 'the', 'park'],
      explanation: 'Cấu trúc: be crazy about + V-ing (vô cùng say mê trượt ván trong công viên).'
    },
    {
      id: 'u1_sb_06',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Our family enjoys cooking dinner together on weekends',
      wordsToOrder: ['Our', 'family', 'enjoys', 'cooking', 'dinner', 'together', 'on', 'weekends'],
      explanation: 'Cấu trúc: enjoy + V-ing (thích nấu bữa tối cùng nhau vào cuối tuần).'
    },
    {
      id: 'u1_sb_07',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Peter dislikes surfing social media late at night',
      wordsToOrder: ['Peter', 'dislikes', 'surfing', 'social', 'media', 'late', 'at', 'night'],
      explanation: 'Cấu trúc diễn đạt sự không thích: dislike + V-ing (không thích lướt mạng xã hội khuya).'
    },
    {
      id: 'u1_sb_08',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Teenagers are keen on joining sports clubs after school',
      wordsToOrder: ['Teenagers', 'are', 'keen', 'on', 'joining', 'sports', 'clubs', 'after', 'school'],
      explanation: 'Cấu trúc: be keen on + V-ing (hào hứng tham gia các câu lạc bộ thể thao).'
    },
    {
      id: 'u1_sb_09',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'My grandmother is fond of knitting warm woolen sweaters',
      wordsToOrder: ['My', 'grandmother', 'is', 'fond', 'of', 'knitting', 'warm', 'woolen', 'sweaters'],
      explanation: 'Cấu trúc: be fond of + V-ing (thích đan áo len ấm áp).'
    },
    {
      id: 'u1_sb_10',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Do you mind helping me fold this paper crane',
      wordsToOrder: ['Do', 'you', 'mind', 'helping', 'me', 'fold', 'this', 'paper', 'crane'],
      explanation: 'Cấu trúc câu hỏi lịch sự: Do you mind + V-ing?'
    },
    {
      id: 'u1_sb_11',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'We prefer playing badminton outdoors to watching television inside',
      wordsToOrder: ['We', 'prefer', 'playing', 'badminton', 'outdoors', 'to', 'watching', 'television', 'inside'],
      explanation: 'Cấu trúc: prefer V-ing to V-ing (thích chơi cầu lông ngoài trời hơn xem tivi).'
    },
    {
      id: 'u1_sb_12',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Tom is hooked on building miniature airplane models at home',
      wordsToOrder: ['Tom', 'is', 'hooked', 'on', 'building', 'miniature', 'airplane', 'models', 'at', 'home'],
      explanation: 'Cấu trúc: be hooked on + V-ing (say mê lắp ráp mô hình máy bay mini).'
    },
    {
      id: 'u1_sb_13',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Lan detests waking up early on cold winter mornings',
      wordsToOrder: ['Lan', 'detests', 'waking', 'up', 'early', 'on', 'cold', 'winter', 'mornings'],
      explanation: 'Cấu trúc: S + detest + V-ing (cực kỳ ghét thức dậy sớm).'
    },
    {
      id: 'u1_sb_14',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'They enjoy hanging out at the town square after classes',
      wordsToOrder: ['They', 'enjoy', 'hanging', 'out', 'at', 'the', 'town', 'square', 'after', 'classes'],
      explanation: 'Cấu trúc: S + enjoy + V-ing (thích đi chơi ở quảng trường thị trấn sau giờ học).'
    },
    {
      id: 'u1_sb_15',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Students should limit their daily screen time to stay healthy',
      wordsToOrder: ['Students', 'should', 'limit', 'their', 'daily', 'screen', 'time', 'to', 'stay', 'healthy'],
      explanation: 'Học sinh nên giới hạn thời gian xem màn hình mỗi ngày để giữ gìn sức khỏe.'
    },
    {
      id: 'u1_sb_16',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'My little sister adores making colorful DIY bead bracelets',
      wordsToOrder: ['My', 'little', 'sister', 'adores', 'making', 'colorful', 'DIY', 'bead', 'bracelets'],
      explanation: 'Cấu trúc: S + adore + V-ing (em gái tôi rất thích làm vòng tay hạt cườm handmade).'
    },
    {
      id: 'u1_sb_17',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Doing creative crafts helps teenagers relieve stress after school exams',
      wordsToOrder: ['Doing', 'creative', 'crafts', 'helps', 'teenagers', 'relieve', 'stress', 'after', 'school', 'exams'],
      explanation: 'Làm đồ thủ công sáng tạo giúp học sinh giải tỏa căng thẳng sau kỳ thi.'
    },
    {
      id: 'u1_sb_18',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Do you fancy going to the cinema with us tonight',
      wordsToOrder: ['Do', 'you', 'fancy', 'going', 'to', 'the', 'cinema', 'with', 'us', 'tonight'],
      explanation: 'Cấu trúc: Do you fancy + V-ing? (Bạn có muốn đi xem phim cùng chúng tôi tối nay không?).'
    },
    {
      id: 'u1_sb_19',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Nick is crazy about playing electric guitar in the school band',
      wordsToOrder: ['Nick', 'is', 'crazy', 'about', 'playing', 'electric', 'guitar', 'in', 'the', 'school', 'band'],
      explanation: 'Cấu trúc: be crazy about + V-ing (mê mẩn chơi đàn ghi-ta điện).'
    },
    {
      id: 'u1_sb_20',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'She prefers reading comic books to surfing social networks',
      wordsToOrder: ['She', 'prefers', 'reading', 'comic', 'books', 'to', 'surfing', 'social', 'networks'],
      explanation: 'Cấu trúc: prefer V-ing to V-ing (thích đọc truyện tranh hơn lướt mạng xã hội).'
    },
    {
      id: 'u1_sb_21',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Making origami models trains your patience and mind effectively',
      wordsToOrder: ['Making', 'origami', 'models', 'trains', 'your', 'patience', 'and', 'mind', 'effectively'],
      explanation: 'Gấp mô hình origami rèn luyện tính kiên nhẫn và trí não một cách hiệu quả.'
    },
    {
      id: 'u1_sb_22',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'I don not mind washing the dishes after family dinner',
      wordsToOrder: ['I', 'don', 'not', 'mind', 'washing', 'the', 'dishes', 'after', 'family', 'dinner'],
      explanation: 'Cấu trúc: don\'t mind + V-ing (không phiền rửa bát sau bữa tối gia đình).'
    },
    {
      id: 'u1_sb_23',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Phong received a DIY craft kit on his fourteenth birthday',
      wordsToOrder: ['Phong', 'received', 'a', 'DIY', 'craft', 'kit', 'on', 'his', 'fourteenth', 'birthday'],
      explanation: 'Phong đã nhận được một bộ dụng cụ thủ công DIY vào ngày sinh nhật thứ 14.'
    },
    {
      id: 'u1_sb_24',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'They dislike being couch potatoes on sunny Saturday afternoons',
      wordsToOrder: ['They', 'dislike', 'being', 'couch', 'potatoes', 'on', 'sunny', 'Saturday', 'afternoons'],
      explanation: 'Họ không thích làm những người lười biếng ngồi một chỗ vào chiều thứ Bảy đầy nắng.'
    },
    {
      id: 'u1_sb_25',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Mai is keen on learning traditional folk dance with her friends',
      wordsToOrder: ['Mai', 'is', 'keen', 'on', 'learning', 'traditional', 'folk', 'dance', 'with', 'her', 'friends'],
      explanation: 'Cấu trúc: be keen on + V-ing (Mai rất hào hứng học múa dân gian truyền thống).'
    },
    {
      id: 'u1_sb_26',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'We love donating handmade bead crafts to the school charity fair',
      wordsToOrder: ['We', 'love', 'donating', 'handmade', 'bead', 'crafts', 'to', 'the', 'school', 'charity', 'fair'],
      explanation: 'Chúng tôi rất thích quyên góp đồ thủ công hạt cườm tự làm cho hội chợ từ thiện.'
    },
    {
      id: 'u1_sb_27',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'He prefers cycling in the quiet park to playing video games',
      wordsToOrder: ['He', 'prefers', 'cycling', 'in', 'the', 'quiet', 'park', 'to', 'playing', 'video', 'games'],
      explanation: 'Cấu trúc: prefer V-ing to V-ing (thích đạp xe trong công viên yên tĩnh hơn chơi game).'
    },
    {
      id: 'u1_sb_28',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Would you mind showing me how to fold this origami crane',
      wordsToOrder: ['Would', 'you', 'mind', 'showing', 'me', 'how', 'to', 'fold', 'this', 'origami', 'crane'],
      explanation: 'Cấu trúc: Would you mind + V-ing? (Bạn có phiền chỉ cho tôi cách gấp hạc giấy không?).'
    },
    {
      id: 'u1_sb_29',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'My brother hates waiting in long queues at the amusement park',
      wordsToOrder: ['My', 'brother', 'hates', 'waiting', 'in', 'long', 'queues', 'at', 'the', 'amusement', 'park'],
      explanation: 'Cấu trúc: S + hate + V-ing (anh trai tôi ghét xếp hàng dài ở công viên giải trí).'
    },
    {
      id: 'u1_sb_30',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Playing chess helps students train their logical minds and focus',
      wordsToOrder: ['Playing', 'chess', 'helps', 'students', 'train', 'their', 'logical', 'minds', 'and', 'focus'],
      explanation: 'Chơi cờ vua giúp học sinh rèn luyện tư duy logic và khả năng tập trung.'
    },
    {
      id: 'u1_sb_31',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Lan and her sister fancy making fruit cakes on Sunday mornings',
      wordsToOrder: ['Lan', 'and', 'her', 'sister', 'fancy', 'making', 'fruit', 'cakes', 'on', 'Sunday', 'mornings'],
      explanation: 'Cấu trúc: S + fancy + V-ing (Lan và chị gái thích làm bánh ngọt trái cây vào sáng Chủ nhật).'
    },
    {
      id: 'u1_sb_32',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Are you interested in joining our school DIY craft club this year',
      wordsToOrder: ['Are', 'you', 'interested', 'in', 'joining', 'our', 'school', 'DIY', 'craft', 'club', 'this', 'year'],
      explanation: 'Cấu trúc: Are you interested in + V-ing? (Bạn có hứng thú tham gia CLB thủ công DIY của trường không?).'
    },
    {
      id: 'u1_sb_33',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'He loves skateboarding with his classmates in the central square',
      wordsToOrder: ['He', 'loves', 'skateboarding', 'with', 'his', 'classmates', 'in', 'the', 'central', 'square'],
      explanation: 'Cấu trúc: love + V-ing (cậu ấy thích trượt ván cùng các bạn ở quảng trường trung tâm).'
    },
    {
      id: 'u1_sb_34',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Doing physical exercises every morning gives you high positive energy',
      wordsToOrder: ['Doing', 'physical', 'exercises', 'every', 'morning', 'gives', 'you', 'high', 'positive', 'energy'],
      explanation: 'Tập thể dục mỗi buổi sáng mang lại cho bạn nguồn năng lượng tích cực dồi dào.'
    },
    {
      id: 'u1_sb_35',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'My father prefers drinking hot green tea to drinking cold soda',
      wordsToOrder: ['My', 'father', 'prefers', 'drinking', 'hot', 'green', 'tea', 'to', 'drinking', 'cold', 'soda'],
      explanation: 'Cấu trúc: prefer V-ing to V-ing (bố tôi thích uống trà xanh nóng hơn nước ngọt có ga).'
    }
  ],
  2: [
    {
      id: 'u2_sb_01',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Farmers in my village work harder during the harvest time',
      wordsToOrder: ['Farmers', 'in', 'my', 'village', 'work', 'harder', 'during', 'the', 'harvest', 'time'],
      explanation: 'So sánh hơn của trạng từ ngắn: hard -> harder (Nông dân làm việc chăm chỉ hơn trong mùa gặt).'
    },
    {
      id: 'u2_sb_02',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'People drive more carefully on foggy countryside roads',
      wordsToOrder: ['People', 'drive', 'more', 'carefully', 'on', 'foggy', 'countryside', 'roads'],
      explanation: 'So sánh hơn của trạng từ dài: carefully -> more carefully (Lái xe cẩn thận hơn trên đường làng có sương mù).'
    },
    {
      id: 'u2_sb_03',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The buffaloes run faster than the cattle on the pasture',
      wordsToOrder: ['The', 'buffaloes', 'run', 'faster', 'than', 'the', 'cattle', 'on', 'the', 'pasture'],
      explanation: 'So sánh hơn trạng từ: fast -> faster than (Đàn trâu chạy nhanh hơn đàn gia súc trên đồng cỏ).'
    },
    {
      id: 'u2_sb_04',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Life in the village moves more slowly and peacefully',
      wordsToOrder: ['Life', 'in', 'the', 'village', 'moves', 'more', 'slowly', 'and', 'peacefully'],
      explanation: 'So sánh hơn trạng từ: more slowly and peacefully (Cuộc sống làng quê trôi qua chậm rãi và thanh bình hơn).'
    },
    {
      id: 'u2_sb_05',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Children in rural areas wake up earlier in the morning',
      wordsToOrder: ['Children', 'in', 'rural', 'areas', 'wake', 'up', 'earlier', 'in', 'the', 'morning'],
      explanation: 'So sánh hơn trạng từ: early -> earlier (Trẻ em vùng nông thôn thức dậy sớm hơn vào buổi sáng).'
    },
    {
      id: 'u2_sb_06',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Modern combine harvesters harvest rice more efficiently than before',
      wordsToOrder: ['Modern', 'combine', 'harvesters', 'harvest', 'rice', 'more', 'efficiently', 'than', 'before'],
      explanation: 'Trạng từ dài: more efficiently than (Máy gặt đập liên hợp thu hoạch lúa hiệu quả hơn trước).'
    },
    {
      id: 'u2_sb_07',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Nomadic people can ride horses more skillfully than city dwellers',
      wordsToOrder: ['Nomadic', 'people', 'can', 'ride', 'horses', 'more', 'skillfully', 'than', 'city', 'dwellers'],
      explanation: 'Trạng từ dài: more skillfully than (Người du mục cưỡi ngựa khéo léo hơn cư dân thành thị).'
    },
    {
      id: 'u2_sb_08',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'We can breathe fresh air more easily in the countryside',
      wordsToOrder: ['We', 'can', 'breathe', 'fresh', 'air', 'more', 'easily', 'in', 'the', 'countryside'],
      explanation: 'Trạng từ dài: more easily in the countryside (Chúng ta có thể hít thở không khí trong lành dễ dàng hơn ở thôn quê).'
    },
    {
      id: 'u2_sb_09',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'My grandfather treats his neighbors more warmly and hospitably',
      wordsToOrder: ['My', 'grandfather', 'treats', 'his', 'neighbors', 'more', 'warmly', 'and', 'hospitably'],
      explanation: 'So sánh trạng từ: treats + more warmly and hospitably (Ông tôi đối đãi với hàng xóm ấm áp và hiếu khách hơn).'
    },
    {
      id: 'u2_sb_10',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The afternoon breeze blows more strongly along the river dike',
      wordsToOrder: ['The', 'afternoon', 'breeze', 'blows', 'more', 'strongly', 'along', 'the', 'river', 'dike'],
      explanation: 'Cấu trúc: blows + more strongly (Gió chiều thổi mạnh mẽ hơn dọc theo bờ đê sông).'
    },
    {
      id: 'u2_sb_11',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Villagers dry paddy rice more quickly under the hot sun',
      wordsToOrder: ['Villagers', 'dry', 'paddy', 'rice', 'more', 'quickly', 'under', 'the', 'hot', 'sun'],
      explanation: 'Dạng so sánh hơn: dry paddy rice + more quickly (Dân làng phơi thóc nhanh hơn dưới trời nắng giòn).'
    },
    {
      id: 'u2_sb_12',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Herding dogs run more actively than domestic cats on farms',
      wordsToOrder: ['Herding', 'dogs', 'run', 'more', 'actively', 'than', 'domestic', 'cats', 'on', 'farms'],
      explanation: 'So sánh trạng từ: run + more actively than (Chó chăn gia súc chạy năng động hơn mèo nhà ở nông trại).'
    },
    {
      id: 'u2_sb_13',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Tom learns to speak Vietnamese more fluently after his village stay',
      wordsToOrder: ['Tom', 'learns', 'to', 'speak', 'Vietnamese', 'more', 'fluently', 'after', 'his', 'village', 'stay'],
      explanation: 'So sánh trạng từ: speak Vietnamese + more fluently (Tom nói tiếng Việt lưu loát hơn sau kỳ nghỉ ở làng).'
    },
    {
      id: 'u2_sb_14',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Nomads pack their circular tents more rapidly before traveling',
      wordsToOrder: ['Nomads', 'pack', 'their', 'circular', 'tents', 'more', 'rapidly', 'before', 'traveling'],
      explanation: 'Trạng từ đuôi -ly: more rapidly (Người du mục thu dọn lều tròn nhanh chóng hơn trước khi di chuyển).'
    },
    {
      id: 'u2_sb_15',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The combine harvester operates more smoothly across the vast fields',
      wordsToOrder: ['The', 'combine', 'harvester', 'operates', 'more', 'smoothly', 'across', 'the', 'vast', 'fields'],
      explanation: 'Cấu trúc: operates + more smoothly (Máy gặt đập liên hợp vận hành êm ả hơn trên cánh đồng bao la).'
    },
    {
      id: 'u2_sb_16',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Country children climb banyan trees more fearlessly than city kids',
      wordsToOrder: ['Country', 'children', 'climb', 'banyan', 'trees', 'more', 'fearlessly', 'than', 'city', 'kids'],
      explanation: 'Trạng từ dài: climb + more fearlessly than (Trẻ em thôn quê trèo cây đa không sợ hãi hơn trẻ em thành phố).'
    },
    {
      id: 'u2_sb_17',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'He loads rice bags onto the tractor more carefully today',
      wordsToOrder: ['He', 'loads', 'rice', 'bags', 'onto', 'the', 'tractor', 'more', 'carefully', 'today'],
      explanation: 'Cấu trúc: loads rice bags + more carefully (Cậu ấy bốc các bao thóc lên máy kéo cẩn thận hơn hôm nay).'
    },
    {
      id: 'u2_sb_18',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Rural students travel more conveniently on the new concrete road',
      wordsToOrder: ['Rural', 'students', 'travel', 'more', 'conveniently', 'on', 'the', 'new', 'concrete', 'road'],
      explanation: 'Trạng từ dài: travel + more conveniently (Học sinh nông thôn đi lại thuận tiện hơn trên con đường bê tông mới).'
    },
    {
      id: 'u2_sb_19',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'My aunt weaves traditional bamboo baskets more skillfully than me',
      wordsToOrder: ['My', 'aunt', 'weaves', 'traditional', 'bamboo', 'baskets', 'more', 'skillfully', 'than', 'me'],
      explanation: 'Cấu trúc: weaves + more skillfully than (Dì tôi đan rổ tre truyền thống khéo léo hơn tôi).'
    },
    {
      id: 'u2_sb_20',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Tourists sleep more deeply during their peaceful farmstay holiday',
      wordsToOrder: ['Tourists', 'sleep', 'more', 'deeply', 'during', 'their', 'peaceful', 'farmstay', 'holiday'],
      explanation: 'Cấu trúc: sleep + more deeply (Du khách ngủ sâu hơn trong kỳ nghỉ nông trại yên bình).'
    },
    {
      id: 'u2_sb_21',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The river flows more gently through the small quiet village',
      wordsToOrder: ['The', 'river', 'flows', 'more', 'gently', 'through', 'the', 'small', 'quiet', 'village'],
      explanation: 'Cấu trúc: flows + more gently (Dòng sông chảy êm đềm hơn qua ngôi làng nhỏ yên tĩnh).'
    },
    {
      id: 'u2_sb_22',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Craftsmen shape wet ceramic clay more steadily on the wheel',
      wordsToOrder: ['Craftsmen', 'shape', 'wet', 'ceramic', 'clay', 'more', 'steadily', 'on', 'the', 'wheel'],
      explanation: 'Cấu trúc: shape + more steadily (Nghệ nhân tạo hình đất sét ướt đều tay hơn trên bàn xoay).'
    },
    {
      id: 'u2_sb_23',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Young farmers cultivate organic vegetables more productively than before',
      wordsToOrder: ['Young', 'farmers', 'cultivate', 'organic', 'vegetables', 'more', 'productively', 'than', 'before'],
      explanation: 'Cấu trúc: cultivate + more productively (Nông dân trẻ canh tác rau hữu cơ năng suất hơn trước).'
    },
    {
      id: 'u2_sb_24',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Handmade paper kites fly higher when the river breeze rises',
      wordsToOrder: ['Handmade', 'paper', 'kites', 'fly', 'higher', 'when', 'the', 'river', 'breeze', 'rises'],
      explanation: 'Trạng từ ngắn: fly + higher (Diều giấy tự làm bay cao hơn khi gió sông nổi lên).'
    },
    {
      id: 'u2_sb_25',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Canal boats carry harvested crops more safely to floating markets',
      wordsToOrder: ['Canal', 'boats', 'carry', 'harvested', 'crops', 'more', 'safely', 'to', 'floating', 'markets'],
      explanation: 'Trạng từ đuôi -ly: carry + more safely (Ghe xuồng trên kênh chở nông sản an toàn hơn đến chợ nổi).'
    },
    {
      id: 'u2_sb_26',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'She feeds the poultry more patiently every early morning',
      wordsToOrder: ['She', 'feeds', 'the', 'poultry', 'more', 'patiently', 'every', 'early', 'morning'],
      explanation: 'Cấu trúc: feeds + more patiently (Cô ấy cho gia cầm ăn kiên nhẫn hơn mỗi sáng sớm).'
    },
    {
      id: 'u2_sb_27',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The herding dog obeys the farmer commands more promptly',
      wordsToOrder: ['The', 'herding', 'dog', 'obeys', 'the', 'farmer', 'commands', 'more', 'promptly'],
      explanation: 'Cấu trúc: obeys + more promptly (Chú chó chăn gia súc nghe theo mệnh lệnh nhanh chóng hơn).'
    },
    {
      id: 'u2_sb_28',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'People live more economically by growing their own fresh vegetables',
      wordsToOrder: ['People', 'live', 'more', 'economically', 'by', 'growing', 'their', 'own', 'fresh', 'vegetables'],
      explanation: 'Cấu trúc: live + more economically (Mọi người sống tiết kiệm hơn nhờ tự trồng rau tươi).'
    },
    {
      id: 'u2_sb_29',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Village elders walk more slowly along the quiet bamboo lane',
      wordsToOrder: ['Village', 'elders', 'walk', 'more', 'slowly', 'along', 'the', 'quiet', 'bamboo', 'lane'],
      explanation: 'Cấu trúc: walk + more slowly (Các bậc cao niên trong làng đi bộ chậm rãi hơn dọc theo ngõ tre yên tĩnh).'
    },
    {
      id: 'u2_sb_30',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Our family visits my grandparents village more regularly this summer',
      wordsToOrder: ['Our', 'family', 'visits', 'my', 'grandparents', 'village', 'more', 'regularly', 'this', 'summer'],
      explanation: 'Trạng từ dài: visits + more regularly (Gia đình tôi về thăm làng ông bà thường xuyên hơn vào mùa hè này).'
    },
    {
      id: 'u2_sb_31',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The sun shines more brightly over the vast green meadow',
      wordsToOrder: ['The', 'sun', 'shines', 'more', 'brightly', 'over', 'the', 'vast', 'green', 'meadow'],
      explanation: 'Cấu trúc: shines + more brightly (Ánh nắng tỏa sáng rực rỡ hơn trên đồng cỏ xanh bao la).'
    },
    {
      id: 'u2_sb_32',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Local artisans carve wooden statues more meticulously than apprentice workers',
      wordsToOrder: ['Local', 'artisans', 'carve', 'wooden', 'statues', 'more', 'meticulously', 'than', 'apprentice', 'workers'],
      explanation: 'Cấu trúc: carve + more meticulously than (Nghệ nhân địa phương điêu khắc tượng gỗ tỉ mỉ hơn thợ học việc).'
    },
    {
      id: 'u2_sb_33',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Cattle graze more peacefully when the weather becomes cooler',
      wordsToOrder: ['Cattle', 'graze', 'more', 'peacefully', 'when', 'the', 'weather', 'becomes', 'cooler'],
      explanation: 'Cấu trúc: graze + more peacefully (Đàn gia súc gặm cỏ thanh bình hơn khi thời tiết mát mẻ hơn).'
    },
    {
      id: 'u2_sb_34',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Children swim more joyfully in the clear cool canal water',
      wordsToOrder: ['Children', 'swim', 'more', 'joyfully', 'in', 'the', 'clear', 'cool', 'canal', 'water'],
      explanation: 'Cấu trúc: swim + more joyfully (Trẻ em bơi lội vui vẻ hơn trong làn nước kênh trong mát).'
    },
    {
      id: 'u2_sb_35',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Modern irrigation machines water paddy crops more evenly and efficiently',
      wordsToOrder: ['Modern', 'irrigation', 'machines', 'water', 'paddy', 'crops', 'more', 'evenly', 'and', 'efficiently'],
      explanation: 'Trạng từ dài: water + more evenly and efficiently (Hệ thống tưới tiêu hiện đại tưới lúa đều và hiệu quả hơn).'
    }
  ],
  3: [
    {
      id: 'u3_sb_01',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'She worked hard for the exam so she got high marks',
      wordsToOrder: ['She', 'worked', 'hard', 'for', 'the', 'exam', 'so', 'she', 'got', 'high', 'marks'],
      explanation: 'Liên từ kết quả "so" trong câu ghép: Nguyên nhân -> so -> Kết quả.'
    },
    {
      id: 'u3_sb_02',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Although he was stressed he managed to finish his project',
      wordsToOrder: ['Although', 'he', 'was', 'stressed', 'he', 'managed', 'to', 'finish', 'his', 'project'],
      explanation: 'Mệnh đề nhượng bộ: Although + S + V, S + V (Mặc dù cậu ấy bị căng thẳng, cậu ấy vẫn hoàn thành dự án).'
    },
    {
      id: 'u3_sb_03',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Teenagers should join school clubs to make new friends',
      wordsToOrder: ['Teenagers', 'should', 'join', 'school', 'clubs', 'to', 'make', 'new', 'friends'],
      explanation: 'Cấu trúc mục đích: should + V nguyên thể + to-V (Thanh thiếu niên nên tham gia CLB trường để kết bạn mới).'
    },
    {
      id: 'u3_sb_04',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Lan posts pictures on social media and chats with classmates',
      wordsToOrder: ['Lan', 'posts', 'pictures', 'on', 'social', 'media', 'and', 'chats', 'with', 'classmates'],
      explanation: 'Câu ghép nối với "and" chỉ hai hành động song song của chủ ngữ Lan.'
    },
    {
      id: 'u3_sb_05',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'You must focus on studying or you will fall behind',
      wordsToOrder: ['You', 'must', 'focus', 'on', 'studying', 'or', 'you', 'will', 'fall', 'behind'],
      explanation: 'Liên từ "or" cảnh báo hậu quả: focus on + V-ing or S + will...'
    },
    {
      id: 'u3_sb_06',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Because Minh joined the sports club he feels less stressed',
      wordsToOrder: ['Because', 'Minh', 'joined', 'the', 'sports', 'club', 'he', 'feels', 'less', 'stressed'],
      explanation: 'Mệnh đề chỉ nguyên nhân: Because + S + V, S + V (Vì Minh tham gia CLB thể thao nên cảm thấy bớt căng thẳng).'
    },
    {
      id: 'u3_sb_07',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Tom wanted to play games but he had to do homework',
      wordsToOrder: ['Tom', 'wanted', 'to', 'play', 'games', 'but', 'he', 'had', 'to', 'do', 'homework'],
      explanation: 'Liên từ tương phản "but" nối hai vế câu quá khứ đơn.'
    },
    {
      id: 'u3_sb_08',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'While she was browsing the forum she found useful study tips',
      wordsToOrder: ['While', 'she', 'was', 'browsing', 'the', 'forum', 'she', 'found', 'useful', 'study', 'tips'],
      explanation: 'Mệnh đề thời gian với While: While S + was/were V-ing, S + V-ed.'
    },
    {
      id: 'u3_sb_09',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'He wanted to join the debate club however he lacked confidence',
      wordsToOrder: ['He', 'wanted', 'to', 'join', 'the', 'debate', 'club', 'however', 'he', 'lacked', 'confidence'],
      explanation: 'Trạng từ liên kết however chỉ sự tương phản đối lập.'
    },
    {
      id: 'u3_sb_10',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Teenagers must manage their time wisely otherwise they will burn out',
      wordsToOrder: ['Teenagers', 'must', 'manage', 'their', 'time', 'wisely', 'otherwise', 'they', 'will', 'burn', 'out'],
      explanation: 'Trạng từ liên kết otherwise chỉ hậu quả nếu không thực hiện hành động.'
    },
    {
      id: 'u3_sb_11',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'She studied diligently for exams therefore she achieved excellent results',
      wordsToOrder: ['She', 'studied', 'diligently', 'for', 'exams', 'therefore', 'she', 'achieved', 'excellent', 'results'],
      explanation: 'Trạng từ liên kết therefore chỉ kết quả logic của việc học chăm chỉ.'
    },
    {
      id: 'u3_sb_12',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Extracurricular clubs build confidence moreover they create lasting friendships',
      wordsToOrder: ['Extracurricular', 'clubs', 'build', 'confidence', 'moreover', 'they', 'create', 'lasting', 'friendships'],
      explanation: 'Trạng từ liên kết moreover bổ sung thêm lợi ích của câu lạc bộ ngoại khóa.'
    },
    {
      id: 'u3_sb_13',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Students can talk to the school guidance counsellor about their anxieties',
      wordsToOrder: ['Students', 'can', 'talk', 'to', 'the', 'school', 'guidance', 'counsellor', 'about', 'their', 'anxieties'],
      explanation: 'Cấu trúc: talk to + noun phrase + about (Nói chuyện với chuyên viên tư vấn về những nỗi lo âu).'
    },
    {
      id: 'u3_sb_14',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Although peer pressure causes stress it can motivate students positively',
      wordsToOrder: ['Although', 'peer', 'pressure', 'causes', 'stress', 'it', 'can', 'motivate', 'students', 'positively'],
      explanation: 'Mệnh đề nhượng bộ: Although + S + V, S + can V.'
    },
    {
      id: 'u3_sb_15',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'You should turn off phone notifications before going to sleep',
      wordsToOrder: ['You', 'should', 'turn', 'off', 'phone', 'notifications', 'before', 'going', 'to', 'sleep'],
      explanation: 'Cấu trúc: should + V + before + V-ing (Nên tắt thông báo điện thoại trước khi đi ngủ).'
    },
    {
      id: 'u3_sb_16',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Minh loves robotics and coding so he joined the STEM club',
      wordsToOrder: ['Minh', 'loves', 'robotics', 'and', 'coding', 'so', 'he', 'joined', 'the', 'STEM', 'club'],
      explanation: 'Liên từ kết quả "so" trong câu ghép chỉ lý do tham gia CLB STEM.'
    },
    {
      id: 'u3_sb_17',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'They organized a charity fair to raise funds for poor children',
      wordsToOrder: ['They', 'organized', 'a', 'charity', 'fair', 'to', 'raise', 'funds', 'for', 'poor', 'children'],
      explanation: 'Cấu trúc mục đích: organized + to raise funds for...'
    },
    {
      id: 'u3_sb_18',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Nick felt exhausted because he scrolled TikTok until midnight',
      wordsToOrder: ['Nick', 'felt', 'exhausted', 'because', 'he', 'scrolled', 'TikTok', 'until', 'midnight'],
      explanation: 'Mệnh đề chỉ lý do với because.'
    },
    {
      id: 'u3_sb_19',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Doing physical exercises stimulates endorphins and improves your mood',
      wordsToOrder: ['Doing', 'physical', 'exercises', 'stimulates', 'endorphins', 'and', 'improves', 'your', 'mood'],
      explanation: 'Chủ ngữ V-ing số ít: Doing physical exercises stimulates... and improves...'
    },
    {
      id: 'u3_sb_20',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'We must prepare our speech arguments carefully for the debate contest',
      wordsToOrder: ['We', 'must', 'prepare', 'our', 'speech', 'arguments', 'carefully', 'for', 'the', 'debate', 'contest'],
      explanation: 'Cấu trúc: must prepare + noun + carefully for...'
    },
    {
      id: 'u3_sb_21',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Sleeping eight hours per night ensures peak mental sharpness for students',
      wordsToOrder: ['Sleeping', 'eight', 'hours', 'per', 'night', 'ensures', 'peak', 'mental', 'sharpness', 'for', 'students'],
      explanation: 'Chủ ngữ danh động từ: Sleeping eight hours per night ensures...'
    },
    {
      id: 'u3_sb_22',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'She was torn between the music club and the drama club',
      wordsToOrder: ['She', 'was', 'torn', 'between', 'the', 'music', 'club', 'and', 'the', 'drama', 'club'],
      explanation: 'Cụm từ: be torn between A and B (phân vân giữa A và B).'
    },
    {
      id: 'u3_sb_23',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Creating a daily revision checklist helps you avoid exam anxiety',
      wordsToOrder: ['Creating', 'a', 'daily', 'revision', 'checklist', 'helps', 'you', 'avoid', 'exam', 'anxiety'],
      explanation: 'Cấu trúc: Creating + checklist + helps you avoid...'
    },
    {
      id: 'u3_sb_24',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'You can study alone or you can join our study group',
      wordsToOrder: ['You', 'can', 'study', 'alone', 'or', 'you', 'can', 'join', 'our', 'study', 'group'],
      explanation: 'Liên từ đẳng lập "or" kết nối hai lựa chọn.'
    },
    {
      id: 'u3_sb_25',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Communicating honestly with parents builds trust and emotional well-being',
      wordsToOrder: ['Communicating', 'honestly', 'with', 'parents', 'builds', 'trust', 'and', 'emotional', 'well-being'],
      explanation: 'Chủ ngữ V-ing: Communicating honestly with parents builds...'
    },
    {
      id: 'u3_sb_26',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'He did not have high confidence yet he gave a great speech',
      wordsToOrder: ['He', 'did', 'not', 'have', 'high', 'confidence', 'yet', 'he', 'gave', 'a', 'great', 'speech'],
      explanation: 'Liên từ đẳng lập "yet" chỉ sự đối lập (nhưng, dù vậy).'
    },
    {
      id: 'u3_sb_27',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Taking short study breaks refreshes your brain and enhances concentration',
      wordsToOrder: ['Taking', 'short', 'study', 'breaks', 'refreshes', 'your', 'brain', 'and', 'enhances', 'concentration'],
      explanation: 'Danh động từ làm chủ ngữ: Taking short study breaks refreshes... and enhances...'
    },
    {
      id: 'u3_sb_28',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The school counsellor listened empathetically and gave constructive practical advice',
      wordsToOrder: ['The', 'school', 'counsellor', 'listened', 'empathetically', 'and', 'gave', 'constructive', 'practical', 'advice'],
      explanation: 'Cấu trúc: listened empathetically and gave...'
    },
    {
      id: 'u3_sb_29',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Online forums allow students to exchange revision materials easily',
      wordsToOrder: ['Online', 'forums', 'allow', 'students', 'to', 'exchange', 'revision', 'materials', 'easily'],
      explanation: 'Cấu trúc: allow + object + to-V (cho phép học sinh trao đổi tài liệu dễ dàng).'
    },
    {
      id: 'u3_sb_30',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Students should set clear boundaries to avoid negative peer pressure',
      wordsToOrder: ['Students', 'should', 'set', 'clear', 'boundaries', 'to', 'avoid', 'negative', 'peer', 'pressure'],
      explanation: 'Cấu trúc: set clear boundaries to avoid...'
    },
    {
      id: 'u3_sb_31',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'She practiced deep breathing exercises whenever she felt panic before tests',
      wordsToOrder: ['She', 'practiced', 'deep', 'breathing', 'exercises', 'whenever', 'she', 'felt', 'panic', 'before', 'tests'],
      explanation: 'Mệnh đề thời gian với whenever: practiced... whenever she felt panic...'
    },
    {
      id: 'u3_sb_32',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Using social media excessively causes sleep deprivation and mental fatigue',
      wordsToOrder: ['Using', 'social', 'media', 'excessively', 'causes', 'sleep', 'deprivation', 'and', 'mental', 'fatigue'],
      explanation: 'Chủ ngữ danh động từ: Using social media excessively causes...'
    },
    {
      id: 'u3_sb_33',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'They raised significant charity funds through selling handmade crafts',
      wordsToOrder: ['They', 'raised', 'significant', 'charity', 'funds', 'through', 'selling', 'handmade', 'crafts'],
      explanation: 'Cấu trúc: raised charity funds through + V-ing.'
    },
    {
      id: 'u3_sb_34',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Teamwork skills enable students to collaborate effectively on group assignments',
      wordsToOrder: ['Teamwork', 'skills', 'enable', 'students', 'to', 'collaborate', 'effectively', 'on', 'group', 'assignments'],
      explanation: 'Cấu trúc: enable + object + to-V (kỹ năng làm việc nhóm giúp học sinh hợp tác hiệu quả).'
    },
    {
      id: 'u3_sb_35',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Balance your study timetable smartly so that you have time for hobbies',
      wordsToOrder: ['Balance', 'your', 'study', 'timetable', 'smartly', 'so', 'that', 'you', 'have', 'time', 'for', 'hobbies'],
      explanation: 'Mệnh đề chỉ mục đích: so that + S + V (để bạn có thời gian cho sở thích).'
    }
  ],
  4: [
    {
      id: 'u4_sb_01',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Which ethnic group has the largest population in Viet Nam',
      wordsToOrder: ['Which', 'ethnic', 'group', 'has', 'the', 'largest', 'population', 'in', 'Viet', 'Nam'],
      explanation: 'Cấu trúc câu hỏi Wh-: Which + noun + verb + the largest... (Nhóm dân tộc nào có dân số đông nhất ở Việt Nam).'
    },
    {
      id: 'u4_sb_02',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'How often do the villagers hold their traditional harvest festival',
      wordsToOrder: ['How', 'often', 'do', 'the', 'villagers', 'hold', 'their', 'traditional', 'harvest', 'festival'],
      explanation: 'Cấu trúc hỏi tần suất: How often + do + S + V nguyên thể?'
    },
    {
      id: 'u4_sb_03',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The Tay people live in sturdy wooden stilt houses',
      wordsToOrder: ['The', 'Tay', 'people', 'live', 'in', 'sturdy', 'wooden', 'stilt', 'houses'],
      explanation: 'Cấu trúc: The + tên dân tộc + live in + noun phrase (Người Tày sống trong những ngôi nhà sàn gỗ kiên cố).'
    },
    {
      id: 'u4_sb_04',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Where can tourists see the most beautiful terraced rice fields',
      wordsToOrder: ['Where', 'can', 'tourists', 'see', 'the', 'most', 'beautiful', 'terraced', 'rice', 'fields'],
      explanation: 'Cấu trúc câu hỏi: Where + can + S + see + noun phrase?'
    },
    {
      id: 'u4_sb_05',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Ethnic women weave colorful patterns on their traditional handlooms',
      wordsToOrder: ['Ethnic', 'women', 'weave', 'colorful', 'patterns', 'on', 'their', 'traditional', 'handlooms'],
      explanation: 'S + V + O + prepositional phrase (Phụ nữ dân tộc dệt các họa tiết nhiều màu trên khung cửi truyền thống).'
    },
    {
      id: 'u4_sb_06',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Why do local people build communal Rong houses in villages',
      wordsToOrder: ['Why', 'do', 'local', 'people', 'build', 'communal', 'Rong', 'houses', 'in', 'villages'],
      explanation: 'Câu hỏi nguyên nhân: Why + do + S + build...?'
    },
    {
      id: 'u4_sb_07',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'How many ethnic groups are recognized in Viet Nam',
      wordsToOrder: ['How', 'many', 'ethnic', 'groups', 'are', 'recognized', 'in', 'Viet', 'Nam'],
      explanation: 'Cấu trúc hỏi số lượng bị động: How many + plural noun + are recognized in...?'
    },
    {
      id: 'u4_sb_08',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The Hmong people celebrate their New Year festival in winter',
      wordsToOrder: ['The', 'Hmong', 'people', 'celebrate', 'their', 'New', 'Year', 'festival', 'in', 'winter'],
      explanation: 'Cấu trúc: The Hmong people + celebrate + festival + in winter.'
    }
  ],
  5: [
    {
      id: 'u5_sb_01',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Vietnamese families have the custom of reuniting at Tet',
      wordsToOrder: ['Vietnamese', 'families', 'have', 'the', 'custom', 'of', 'reuniting', 'at', 'Tet'],
      explanation: 'Cấu trúc phong tục: have the custom of + V-ing (Gia đình Việt Nam có phong tục sum họp vào dịp Tết).'
    },
    {
      id: 'u5_sb_02',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'You should take off your shoes before entering a pagoda',
      wordsToOrder: ['You', 'should', 'take', 'off', 'your', 'shoes', 'before', 'entering', 'a', 'pagoda'],
      explanation: 'Lời khuyên lịch sự: should + V + before V-ing (Bạn nên cởi giày trước khi vào chùa).'
    },
    {
      id: 'u5_sb_03',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'We must show respect to elderly people in our community',
      wordsToOrder: ['We', 'must', 'show', 'respect', 'to', 'elderly', 'people', 'in', 'our', 'community'],
      explanation: 'Bổn phận: must + show respect to someone (Chúng ta phải thể hiện sự kính trọng đối với người cao tuổi).'
    },
    {
      id: 'u5_sb_04',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Children receive lucky money in red envelopes on New Year Day',
      wordsToOrder: ['Children', 'receive', 'lucky', 'money', 'in', 'red', 'envelopes', 'on', 'New', 'Year', 'Day'],
      explanation: 'S + V + O + preposition phrase (Trẻ em nhận tiền lì xì trong phong bao đỏ vào ngày đầu năm mới).'
    },
    {
      id: 'u5_sb_05',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'According to tradition young people should greet elders politely',
      wordsToOrder: ['According', 'to', 'tradition', 'young', 'people', 'should', 'greet', 'elders', 'politely'],
      explanation: 'Cụm từ: According to tradition + S + should + V + adv (Theo truyền thống, người trẻ nên chào hỏi người lớn một cách lễ phép).'
    },
    {
      id: 'u5_sb_06',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'There is a tradition of making Chung cake during Tet',
      wordsToOrder: ['There', 'is', 'a', 'tradition', 'of', 'making', 'Chung', 'cake', 'during', 'Tet'],
      explanation: 'Cấu trúc: There is a tradition of + V-ing (Có một truyền thống gói bánh chưng trong dịp Tết).'
    },
    {
      id: 'u5_sb_07',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Guests must not point chopsticks directly at other people at dinner',
      wordsToOrder: ['Guests', 'must', 'not', 'point', 'chopsticks', 'directly', 'at', 'other', 'people', 'at', 'dinner'],
      explanation: 'Cấm đoán phong tục: must not + V (Khách không được chĩa đũa trực tiếp vào người khác khi ăn).'
    },
    {
      id: 'u5_sb_08',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'We follow the tradition of burning incense to honor ancestors',
      wordsToOrder: ['We', 'follow', 'the', 'tradition', 'of', 'burning', 'incense', 'to', 'honor', 'ancestors'],
      explanation: 'Cụm: follow the tradition of + V-ing + to-V (Chúng tôi duy trì truyền thống thắp hương tưởng nhớ tổ tiên).'
    }
  ],
  6: [
    {
      id: 'u6_sb_01',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'If you cycle to school daily you will stay healthy',
      wordsToOrder: ['If', 'you', 'cycle', 'to', 'school', 'daily', 'you', 'will', 'stay', 'healthy'],
      explanation: 'Câu điều kiện loại 1: If + S + V(hiện tại đơn), S + will + V nguyên thể.'
    },
    {
      id: 'u6_sb_02',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'People will adopt green lifestyles to protect our planet',
      wordsToOrder: ['People', 'will', 'adopt', 'green', 'lifestyles', 'to', 'protect', 'our', 'planet'],
      explanation: 'Thì tương lai đơn: S + will + V + to-V (Mọi người sẽ áp dụng lối sống xanh để bảo vệ hành tinh).'
    },
    {
      id: 'u6_sb_03',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'If we use reusable bags we will reduce plastic waste',
      wordsToOrder: ['If', 'we', 'use', 'reusable', 'bags', 'we', 'will', 'reduce', 'plastic', 'waste'],
      explanation: 'Câu điều kiện loại 1 diễn tả hành động bảo vệ môi trường.'
    },
    {
      id: 'u6_sb_04',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Smart technology will help families save electricity in the future',
      wordsToOrder: ['Smart', 'technology', 'will', 'help', 'families', 'save', 'electricity', 'in', 'the', 'future'],
      explanation: 'Cấu trúc: S + will help someone + V nguyên thể (Công nghệ thông minh sẽ giúp các gia đình tiết kiệm điện).'
    },
    {
      id: 'u6_sb_05',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'If students practice sports regularly they will improve their endurance',
      wordsToOrder: ['If', 'students', 'practice', 'sports', 'regularly', 'they', 'will', 'improve', 'their', 'endurance'],
      explanation: 'Câu điều kiện loại 1: If S + V(s/es), S + will + V.'
    },
    {
      id: 'u6_sb_06',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'More urban families will grow organic vegetables on their balconies',
      wordsToOrder: ['More', 'urban', 'families', 'will', 'grow', 'organic', 'vegetables', 'on', 'their', 'balconies'],
      explanation: 'Tương lai đơn: S + will + grow + O + place (Nhiều gia đình thành thị sẽ trồng rau hữu cơ trên ban công).'
    },
    {
      id: 'u6_sb_07',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'If you eat balanced meals your brain will function better',
      wordsToOrder: ['If', 'you', 'eat', 'balanced', 'meals', 'your', 'brain', 'will', 'function', 'better'],
      explanation: 'Câu điều kiện loại 1: If you eat balanced meals, your brain will function better.'
    },
    {
      id: 'u6_sb_08',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Online learning will help nomadic communities access quality education',
      wordsToOrder: ['Online', 'learning', 'will', 'help', 'nomadic', 'communities', 'access', 'quality', 'education'],
      explanation: 'Cấu trúc: S + will help + O + V (Học trực tuyến sẽ giúp cộng đồng du mục tiếp cận giáo dục chất lượng).'
    }
  ],
  7: [
    {
      id: 'u7_sb_01',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Because factories dump toxic waste into rivers aquatic life dies',
      wordsToOrder: ['Because', 'factories', 'dump', 'toxic', 'waste', 'into', 'rivers', 'aquatic', 'life', 'dies'],
      explanation: 'Mệnh đề trạng ngữ chỉ nguyên nhân: Because S + V, S + V.'
    },
    {
      id: 'u7_sb_02',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'We should plant more green trees since they absorb carbon dioxide',
      wordsToOrder: ['We', 'should', 'plant', 'more', 'green', 'trees', 'since', 'they', 'absorb', 'carbon', 'dioxide'],
      explanation: 'Liên từ nguyên nhân "since" = because (Chúng ta nên trồng thêm cây xanh vì chúng hấp thụ khí CO2).'
    },
    {
      id: 'u7_sb_03',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'As single-use plastic causes severe pollution we should ban it',
      wordsToOrder: ['As', 'single-use', 'plastic', 'causes', 'severe', 'pollution', 'we', 'should', 'ban', 'it'],
      explanation: 'Liên từ nguyên nhân "As" đứng đầu câu (Vì nhựa dùng một lần gây ô nhiễm nghiêm trọng, chúng ta nên cấm nó).'
    },
    {
      id: 'u7_sb_04',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The river was heavily polluted so swimming was strictly forbidden',
      wordsToOrder: ['The', 'river', 'was', 'heavily', 'polluted', 'so', 'swimming', 'was', 'strictly', 'forbidden'],
      explanation: 'Mệnh đề chỉ kết quả với "so" (Con sông bị ô nhiễm nặng nên việc bơi lội bị nghiêm cấm).'
    },
    {
      id: 'u7_sb_05',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Endangered species lose their natural habitats because forests are cleared',
      wordsToOrder: ['Endangered', 'species', 'lose', 'their', 'natural', 'habitats', 'because', 'forests', 'are', 'cleared'],
      explanation: 'S + V + O + because + S + are cleared (bị tàn phá/chặt phá).'
    },
    {
      id: 'u7_sb_06',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Students organized a cleanup campaign so the beach became clean',
      wordsToOrder: ['Students', 'organized', 'a', 'cleanup', 'campaign', 'so', 'the', 'beach', 'became', 'clean'],
      explanation: 'Liên từ kết quả "so": S + V + so + S + became + adj.'
    },
    {
      id: 'u7_sb_07',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Since renewable energy is clean many countries invest in solar power',
      wordsToOrder: ['Since', 'renewable', 'energy', 'is', 'clean', 'many', 'countries', 'invest', 'in', 'solar', 'power'],
      explanation: 'Since + S + is + adj, S + invest in + noun (Vì năng lượng tái tạo sạch nên nhiều quốc gia đầu tư điện mặt trời).'
    },
    {
      id: 'u7_sb_08',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'We must protect wildlife because every species plays a crucial role',
      wordsToOrder: ['We', 'must', 'protect', 'wildlife', 'because', 'every', 'species', 'plays', 'a', 'crucial', 'role'],
      explanation: 'Cụm từ: play a crucial role (đóng vai trò quan trọng trong hệ sinh thái).'
    }
  ],
  8: [
    {
      id: 'u8_sb_01',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The modern shopping mall opens at eight in the morning',
      wordsToOrder: ['The', 'modern', 'shopping', 'mall', 'opens', 'at', 'eight', 'in', 'the', 'morning'],
      explanation: 'Hiện tại đơn diễn tả lịch trình/thời khóa biểu: opens at + time.'
    },
    {
      id: 'u8_sb_02',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The big promotional discount sale ends next Sunday evening',
      wordsToOrder: ['The', 'big', 'promotional', 'discount', 'sale', 'ends', 'next', 'Sunday', 'evening'],
      explanation: 'Hiện tại đơn chỉ sự kiện có kế hoạch/lịch trình tương lai: ends next Sunday.'
    },
    {
      id: 'u8_sb_03',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Customers frequently search for discount codes before placing online orders',
      wordsToOrder: ['Customers', 'frequently', 'search', 'for', 'discount', 'codes', 'before', 'placing', 'online', 'orders'],
      explanation: 'Trạng từ tần suất: frequently search for... before V-ing.'
    },
    {
      id: 'u8_sb_04',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'My mother rarely bargains for food at the local supermarket',
      wordsToOrder: ['My', 'mother', 'rarely', 'bargains', 'for', 'food', 'at', 'the', 'local', 'supermarket'],
      explanation: 'Trạng từ chỉ tần suất: S + rarely + V(s/es) + for food.'
    },
    {
      id: 'u8_sb_05',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'What time does the convenience store close tonight',
      wordsToOrder: ['What', 'time', 'does', 'the', 'convenience', 'store', 'close', 'tonight'],
      explanation: 'Câu hỏi giờ giấc hiện tại đơn: What time does + S + close...?'
    },
    {
      id: 'u8_sb_06',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Shoppers usually compare product prices between different online stores',
      wordsToOrder: ['Shoppers', 'usually', 'compare', 'product', 'prices', 'between', 'different', 'online', 'stores'],
      explanation: 'Cấu trúc: S + usually + compare A between B (Người mua sắm thường so sánh giá cả).'
    },
    {
      id: 'u8_sb_07',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The special holiday fair starts next Friday on the pedestrian street',
      wordsToOrder: ['The', 'special', 'holiday', 'fair', 'starts', 'next', 'Friday', 'on', 'the', 'pedestrian', 'street'],
      explanation: 'Hiện tại đơn chỉ lịch trình: starts next Friday on + place.'
    },
    {
      id: 'u8_sb_08',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'She always uses loyalty points to get discount on books',
      wordsToOrder: ['She', 'always', 'uses', 'loyalty', 'points', 'to', 'get', 'discount', 'on', 'books'],
      explanation: 'S + always + uses + noun + to-V (Cô ấy luôn dùng điểm tích lũy để nhận giảm giá sách).'
    }
  ],
  9: [
    {
      id: 'u9_sb_01',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'When the earthquake struck the coastal town residents were sleeping',
      wordsToOrder: ['When', 'the', 'earthquake', 'struck', 'the', 'coastal', 'town', 'residents', 'were', 'sleeping'],
      explanation: 'Quá khứ tiếp diễn kết hợp quá khứ đơn: When + S + V2/ed, S + were V-ing.'
    },
    {
      id: 'u9_sb_02',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Rescue workers were helping trapped victims while it was raining heavily',
      wordsToOrder: ['Rescue', 'workers', 'were', 'helping', 'trapped', 'victims', 'while', 'it', 'was', 'raining', 'heavily'],
      explanation: 'Hai hành động diễn ra song song trong quá khứ: were helping... while was raining.'
    },
    {
      id: 'u9_sb_03',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The volcano was erupting huge clouds of ash into the sky',
      wordsToOrder: ['The', 'volcano', 'was', 'erupting', 'huge', 'clouds', 'of', 'ash', 'into', 'the', 'sky'],
      explanation: 'Quá khứ tiếp diễn: S + was erupting + O (Núi lửa đang phun trào những đám mây tro bụi khổng lồ).'
    },
    {
      id: 'u9_sb_04',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'What were you doing when the powerful tropical storm hit',
      wordsToOrder: ['What', 'were', 'you', 'doing', 'when', 'the', 'powerful', 'tropical', 'storm', 'hit'],
      explanation: 'Câu hỏi quá khứ tiếp diễn: What were you doing when + S + hit?'
    },
    {
      id: 'u9_sb_05',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'They were preparing emergency food kits when the siren sounded',
      wordsToOrder: ['They', 'were', 'preparing', 'emergency', 'food', 'kits', 'when', 'the', 'siren', 'sounded'],
      explanation: 'Hành động đang diễn ra thì hành động khác xen vào: were preparing... when sounded.'
    },
    {
      id: 'u9_sb_06',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'While the flood water was rising soldiers evacuated local residents',
      wordsToOrder: ['While', 'the', 'flood', 'water', 'was', 'rising', 'soldiers', 'evacuated', 'local', 'residents'],
      explanation: 'While S + was V-ing, S + V-ed (Trong khi nước lũ đang dâng cao, bộ đội đã sơ tán người dân).'
    },
    {
      id: 'u9_sb_07',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Villagers were reinforcing their roofs before the typhoon arrived',
      wordsToOrder: ['Villagers', 'were', 'reinforcing', 'their', 'roofs', 'before', 'the', 'typhoon', 'arrived'],
      explanation: 'Quá khứ tiếp diễn: were reinforcing + O + before S + arrived.'
    },
    {
      id: 'u9_sb_08',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'At eight oclock yesterday morning the firefighters were extinguishing the wildfire',
      wordsToOrder: ['At', 'eight', 'oclock', 'yesterday', 'morning', 'the', 'firefighters', 'were', 'extinguishing', 'the', 'wildfire'],
      explanation: 'Thời điểm cụ thể trong quá khứ: At 8 o\'clock yesterday morning + S + were V-ing.'
    }
  ],
  10: [
    {
      id: 'u10_sb_01',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'At this time next year students will be using hologram devices',
      wordsToOrder: ['At', 'this', 'time', 'next', 'year', 'students', 'will', 'be', 'using', 'hologram', 'devices'],
      explanation: 'Thì tương lai tiếp diễn: At this time next year + S + will be V-ing.'
    },
    {
      id: 'u10_sb_02',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'People will be attending virtual reality meetings from their homes',
      wordsToOrder: ['People', 'will', 'be', 'attending', 'virtual', 'reality', 'meetings', 'from', 'their', 'homes'],
      explanation: 'Tương lai tiếp diễn: will be attending + noun phrase (tham gia các cuộc họp thực tế ảo).'
    },
    {
      id: 'u10_sb_03',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'By the year 2050 telepathy technology will be connecting human minds',
      wordsToOrder: ['By', 'the', 'year', '2050', 'telepathy', 'technology', 'will', 'be', 'connecting', 'human', 'minds'],
      explanation: 'Cấu trúc tương lai: By + year + S + will be V-ing (kết nối tâm trí con người).'
    },
    {
      id: 'u10_sb_04',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Smart translation earpieces will translate languages instantly in real time',
      wordsToOrder: ['Smart', 'translation', 'earpieces', 'will', 'translate', 'languages', 'instantly', 'in', 'real', 'time'],
      explanation: 'S + will + V + O + adv (Tai nghe dịch thông minh sẽ dịch ngôn ngữ tức thì trong thời gian thực).'
    },
    {
      id: 'u10_sb_05',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Will astronauts be communicating with Earth via laser beams',
      wordsToOrder: ['Will', 'astronauts', 'be', 'communicating', 'with', 'Earth', 'via', 'laser', 'beams'],
      explanation: 'Câu hỏi tương lai tiếp diễn: Will + S + be communicating with...?'
    },
    {
      id: 'u10_sb_06',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Scientists will be testing advanced 3D video calling in laboratory',
      wordsToOrder: ['Scientists', 'will', 'be', 'testing', 'advanced', '3D', 'video', 'calling', 'in', 'laboratory'],
      explanation: 'Tương lai tiếp diễn: will be testing + O + in laboratory.'
    },
    {
      id: 'u10_sb_07',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'We will be sending thoughts directly through high-tech brain sensors',
      wordsToOrder: ['We', 'will', 'be', 'sending', 'thoughts', 'directly', 'through', 'high-tech', 'brain', 'sensors'],
      explanation: 'will be sending thoughts directly through (truyền suy nghĩ trực tiếp qua cảm biến não).'
    },
    {
      id: 'u10_sb_08',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'At nine oclock tomorrow they will be holding a webinar on cyber safety',
      wordsToOrder: ['At', 'nine', 'oclock', 'tomorrow', 'they', 'will', 'be', 'holding', 'a', 'webinar', 'on', 'cyber', 'safety'],
      explanation: 'Thời điểm cụ thể trong tương lai: At 9 o\'clock tomorrow + will be holding...'
    }
  ],
  11: [
    {
      id: 'u11_sb_01',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The scientist said that robots would replace dangerous manual jobs',
      wordsToOrder: ['The', 'scientist', 'said', 'that', 'robots', 'would', 'replace', 'dangerous', 'manual', 'jobs'],
      explanation: 'Câu gián tiếp: said that + S + would + V nguyên thể (lùi thì từ will sang would).'
    },
    {
      id: 'u11_sb_02',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'He told me that artificial intelligence was developing very rapidly',
      wordsToOrder: ['He', 'told', 'me', 'that', 'artificial', 'intelligence', 'was', 'developing', 'very', 'rapidly'],
      explanation: 'Câu gián tiếp: told me that + S + was V-ing (lùi thì từ is developing sang was developing).'
    },
    {
      id: 'u11_sb_03',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Our teacher explained that solar energy was renewable and clean',
      wordsToOrder: ['Our', 'teacher', 'explained', 'that', 'solar', 'energy', 'was', 'renewable', 'and', 'clean'],
      explanation: 'Câu tường thuật: explained that + solar energy was renewable and clean.'
    },
    {
      id: 'u11_sb_04',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Dr Minh said that they had created a cure for that disease',
      wordsToOrder: ['Dr', 'Minh', 'said', 'that', 'they', 'had', 'created', 'a', 'cure', 'for', 'that', 'disease'],
      explanation: 'Câu gián tiếp: said that + S + had created (lùi thì từ created/have created sang had created).'
    },
    {
      id: 'u11_sb_05',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'She told her students that 3D printers could print human organs',
      wordsToOrder: ['She', 'told', 'her', 'students', 'that', '3D', 'printers', 'could', 'print', 'human', 'organs'],
      explanation: 'Câu gián tiếp: told her students that + could + V (lùi từ can sang could).'
    },
    {
      id: 'u11_sb_06',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The engineer stated that flying cars would become common soon',
      wordsToOrder: ['The', 'engineer', 'stated', 'that', 'flying', 'cars', 'would', 'become', 'common', 'soon'],
      explanation: 'Câu tường thuật: stated that + S + would become common soon.'
    },
    {
      id: 'u11_sb_07',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Nam said that his smartphone had run out of battery during test',
      wordsToOrder: ['Nam', 'said', 'that', 'his', 'smartphone', 'had', 'run', 'out', 'of', 'battery', 'during', 'test'],
      explanation: 'Câu tường thuật: said that + had run out of battery (đã hết pin).'
    },
    {
      id: 'u11_sb_08',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The researchers reported that clean energy could reduce global warming',
      wordsToOrder: ['The', 'researchers', 'reported', 'that', 'clean', 'energy', 'could', 'reduce', 'global', 'warming'],
      explanation: 'Câu gián tiếp: reported that + clean energy could reduce global warming.'
    }
  ],
  12: [
    {
      id: 'u12_sb_01',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'The student asked the astronomer if there was water on Mars',
      wordsToOrder: ['The', 'student', 'asked', 'the', 'astronomer', 'if', 'there', 'was', 'water', 'on', 'Mars'],
      explanation: 'Câu hỏi gián tiếp Yes/No: S + asked + O + if + S + V(lùi thì).'
    },
    {
      id: 'u12_sb_02',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Scientists wonder whether alien life forms might exist in outer space',
      wordsToOrder: ['Scientists', 'wonder', 'whether', 'alien', 'life', 'forms', 'might', 'exist', 'in', 'outer', 'space'],
      explanation: 'Cấu trúc khả năng: wonder whether + S + might + V (tự hỏi liệu sinh vật ngoài hành tinh có thể tồn tại trong không gian).'
    },
    {
      id: 'u12_sb_03',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'He asked what astronauts had to wear during spacewalks',
      wordsToOrder: ['He', 'asked', 'what', 'astronauts', 'had', 'to', 'wear', 'during', 'spacewalks'],
      explanation: 'Câu hỏi gián tiếp Wh-: asked what + S + had to wear (lùi thì từ have to sang had to).'
    },
    {
      id: 'u12_sb_04',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Humans may build habitable space stations on the Moon soon',
      wordsToOrder: ['Humans', 'may', 'build', 'habitable', 'space', 'stations', 'on', 'the', 'Moon', 'soon'],
      explanation: 'Động từ khuyết thiếu chỉ khả năng: may + build + O (Con người có thể xây trạm không gian trên Mặt Trăng sớm).'
    },
    {
      id: 'u12_sb_05',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'She asked the teacher where extraterrestrial creatures could survive',
      wordsToOrder: ['She', 'asked', 'the', 'teacher', 'where', 'extraterrestrial', 'creatures', 'could', 'survive'],
      explanation: 'Câu hỏi gián tiếp: asked + O + where + S + could + V.'
    },
    {
      id: 'u12_sb_06',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Space explorers might discover new habitable planets in other galaxies',
      wordsToOrder: ['Space', 'explorers', 'might', 'discover', 'new', 'habitable', 'planets', 'in', 'other', 'galaxies'],
      explanation: 'Động từ khuyết thiếu: might + discover + O (Các nhà thám hiểm có thể khám phá hành tinh mới có thể sống được).'
    },
    {
      id: 'u12_sb_07',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Tom asked his brother how spaceships could travel at light speed',
      wordsToOrder: ['Tom', 'asked', 'his', 'brother', 'how', 'spaceships', 'could', 'travel', 'at', 'light', 'speed'],
      explanation: 'Câu hỏi gián tiếp: asked + O + how + S + could travel at light speed.'
    },
    {
      id: 'u12_sb_08',
      type: 'SENTENCE_BUILDING',
      prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
      correctAnswer: 'Future astronauts could grow fresh vegetables in zero-gravity greenhouses',
      wordsToOrder: ['Future', 'astronauts', 'could', 'grow', 'fresh', 'vegetables', 'in', 'zero-gravity', 'greenhouses'],
      explanation: 'Khả năng trong tương lai: could + grow fresh vegetables in zero-gravity greenhouses.'
    }
  ]
};

export function getSentenceBuildingPoolForUnit(unitId: number): Question[] {
  return UNIT_SENTENCE_BUILDING_POOLS[unitId] || [];
}
