import { Question } from '../../types';

export const UNIT_5_GRAMMAR_POOL: Question[] = [
  // --- MULTIPLE CHOICE ---
  {
    id: 'u5_g_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền mạo từ thích hợp (a / an / the / Ø): "We usually eat ______ sticky rice cake at Lunar New Year."',
    options: ['Ø (không dùng mạo từ)', 'a', 'an', 'the'],
    correctAnswer: 'Ø (không dùng mạo từ)',
    explanation: 'Với danh từ không đếm được hoặc nói chung chung về món ăn truyền thống, ta dùng Zero article (Ø).'
  },
  {
    id: 'u5_g_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'You ______ take off your shoes when entering a traditional Japanese house.',
    options: ['have to', 'mustn\'t', 'shouldn\'t', 'don\'t have to'],
    correctAnswer: 'have to',
    explanation: 'Theo phong tục và quy tắc của người Nhật, việc cởi giày là điều bắt buộc -> dùng "have to".'
  },
  {
    id: 'u5_g_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Children ______ respect and listen attentively to elderly family members.',
    options: ['should', 'mustn\'t', 'shouldn\'t', 'don\'t have to'],
    correctAnswer: 'should',
    explanation: 'Thể hiện lời khuyên về thuần phong mỹ tục: Con cháu nên tôn trọng người lớn tuổi -> dùng "should".'
  },
  {
    id: 'u5_g_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'You ______ touch or point your chopsticks directly at someone at the dining table.',
    options: ['mustn\'t', 'should', 'have to', 'must'],
    correctAnswer: 'mustn\'t',
    explanation: 'Hành vi chỉ đũa vào người khác trong bữa ăn là điều cấm kỵ/thất lễ -> dùng "mustn\'t".'
  },
  {
    id: 'u5_g_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'There is ______ tradition that Vietnamese people return home to reunite with family on Tet.',
    options: ['a', 'an', 'the', 'Ø'],
    correctAnswer: 'a',
    explanation: 'Cấu trúc: "There is a tradition that + S + V" (Có một truyền thống là...).'
  },
  {
    id: 'u5_g_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'In our village, it is a custom ______ give lucky money in red envelopes to children on the first day of the year.',
    options: ['to', 'of', 'for', 'with'],
    correctAnswer: 'to',
    explanation: 'Cấu trúc: "It is a custom/tradition + TO + V-inf" -> to give.'
  },
  {
    id: 'u5_g_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'My family has ______ custom of having breakfast together every Sunday morning.',
    options: ['the', 'a', 'an', 'Ø'],
    correctAnswer: 'the',
    explanation: 'Cấu trúc cố định: "have the custom of + V-ing" (có phong tục/tập quán làm gì).'
  },
  {
    id: 'u5_g_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'You ______ buy an expensive gift; a small handmade card is already very meaningful.',
    options: ['don\'t have to', 'mustn\'t', 'should', 'have to'],
    correctAnswer: 'don\'t have to',
    explanation: '"don\'t have to" diễn tả không cần thiết (không bắt buộc phải mua quà đắt tiền).'
  },
  {
    id: 'u5_g_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'We ______ wear ao dai to school every Monday as part of our high school tradition.',
    options: ['have to', 'mustn\'t', 'shouldn\'t', 'don\'t have to'],
    correctAnswer: 'have to',
    explanation: 'Quy định nội quy nhà trường -> dùng "have to" (phải mặc áo dài).'
  },
  {
    id: 'u5_g_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền mạo từ: "He loves studying ______ customs of ethnic minorities in the northern mountainous regions."',
    options: ['the', 'a', 'an', 'Ø'],
    correctAnswer: 'the',
    explanation: 'Danh từ "customs" được xác định rõ bởi cụm "of ethnic minorities..." nên dùng mạo từ "the".'
  },
  {
    id: 'u5_g_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'In the UK, people ______ wait in line patiently at bus stops and ticket counters.',
    options: ['should', 'mustn\'t', 'shouldn\'t', 'don\'t have to'],
    correctAnswer: 'should',
    explanation: 'Lời khuyên về văn hóa xếp hàng lịch sự -> dùng "should".'
  },
  {
    id: 'u5_g_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Guests ______ drop litter or make loud noise when visiting historic pagoda complexes.',
    options: ['mustn\'t', 'should', 'have to', 'don\'t have to'],
    correctAnswer: 'mustn\'t',
    explanation: 'Quy định cấm vứt rác, làm ồn nơi tôn nghiêm -> "mustn\'t".'
  },
  {
    id: 'u5_g_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'These craft-making techniques have been passed ______ from generation to generation.',
    options: ['down', 'up', 'over', 'by'],
    correctAnswer: 'down',
    explanation: 'Cụm động từ: "pass down from generation to generation" (truyền từ thế hệ này sang thế hệ khác).'
  },
  {
    id: 'u5_g_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'They decided to break ______ tradition and travel abroad during the spring holiday.',
    options: ['with', 'from', 'out', 'up'],
    correctAnswer: 'with',
    explanation: 'Thành ngữ: "break with tradition" (phá vỡ truyền thống, làm khác đi so với lệ thường).'
  },
  {
    id: 'u5_g_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'You ______ bring umbrellas; the weather forecast guarantees bright sunshine all day.',
    options: ['don\'t have to', 'mustn\'t', 'should', 'have to'],
    correctAnswer: 'don\'t have to',
    explanation: 'Trời nắng đẹp nên bạn không cần thiết phải đem theo ô -> dùng "don\'t have to".'
  },
  {
    id: 'u5_g_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền mạo từ: "______ Quan Ho singing was recognized as a UNESCO World Cultural Heritage."',
    options: ['Ø (không dùng mạo từ)', 'A', 'An', 'The'],
    correctAnswer: 'Ø (không dùng mạo từ)',
    explanation: 'Tên loại hình nghệ thuật dân gian (Quan Ho singing) không dùng mạo từ (Zero article).'
  },
  {
    id: 'u5_g_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai trong câu: "You mustn\'t to sweep the floor on the first day of Tet."',
    options: ['to sweep', 'mustn\'t', 'on', 'first day'],
    correctAnswer: 'to sweep',
    explanation: 'Sau trợ động từ khuyết thiếu "mustn\'t" là V nguyên thể không "to" (sửa "to sweep" -> "sweep").'
  },
  {
    id: 'u5_g_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'During dinner, you ______ chew with your mouth open because it is impolite.',
    options: ['shouldn\'t', 'should', 'must', 'have to'],
    correctAnswer: 'shouldn\'t',
    explanation: 'Lời khuyên lịch sự: không nên nhai khi đang mở miệng -> dùng "shouldn\'t".'
  },
  {
    id: 'u5_g_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Vietnamese families ______ the tradition of worshiping ancestors to show deep gratitude.',
    options: ['follow', 'play', 'take', 'make'],
    correctAnswer: 'follow',
    explanation: 'Cụm từ: "follow the tradition of + V-ing" (theo truyền thống thờ cúng tổ tiên).'
  },
  {
    id: 'u5_g_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'At our school, students ______ wear school uniform from Monday to Friday.',
    options: ['have to', 'mustn\'t', 'shouldn\'t', 'don\'t have to'],
    correctAnswer: 'have to',
    explanation: 'Quy định đồng phục bắt buộc tại trường -> dùng "have to".'
  },
  {
    id: 'u5_g_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền mạo từ: "We bought ______ five-fruit tray to decorate the family altar on New Year\'s Eve."',
    options: ['a', 'an', 'the', 'Ø'],
    correctAnswer: 'a',
    explanation: 'Một mâm ngũ quả (danh từ số ít đếm được bắt đầu bằng phụ âm /f/) -> dùng "a".'
  },
  {
    id: 'u5_g_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Drivers ______ stop their cars when the red light is on.',
    options: ['must', 'shouldn\'t', 'mustn\'t', 'don\'t have to'],
    correctAnswer: 'must',
    explanation: 'Luật giao thông bắt buộc -> dùng "must".'
  },
  {
    id: 'u5_g_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'You ______ speak loudly inside the library room.',
    options: ['mustn\'t', 'should', 'have to', 'don\'t have to'],
    correctAnswer: 'mustn\'t',
    explanation: 'Quy định cấm gây ồn trong thư viện -> "mustn\'t".'
  },
  {
    id: 'u5_g_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'It is a custom in Vietnam ______ invite the oldest person to eat first.',
    options: ['to', 'of', 'for', 'with'],
    correctAnswer: 'to',
    explanation: 'Cấu trúc: "It is a custom + to V" (Mời người lớn tuổi nhất ăn cơm trước).'
  },

  // --- SENTENCE BUILDING (SẮP XẾP TỪ THÀNH CÂU HOÀN CHỈNH) ---
  {
    id: 'u5_g_sb_01',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'You should take off your shoes before entering',
    wordsToOrder: ['before', 'entering', 'off', 'shoes', 'should', 'take', 'You', 'your'],
    explanation: 'Cấu trúc: S + should + V-inf (You should take off your shoes before entering).'
  },
  {
    id: 'u5_g_sb_02',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'My family has the custom of eating dinner together',
    wordsToOrder: ['custom', 'dinner', 'eating', 'family', 'has', 'My', 'of', 'the', 'together'],
    explanation: 'Cấu trúc: S + has the custom of + V-ing (Gia đình tôi có phong tục ăn tối cùng nhau).'
  },
  {
    id: 'u5_g_sb_03',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'You mustn\'t point chopsticks directly at other people',
    wordsToOrder: ['at', 'chopsticks', 'directly', 'mustn\'t', 'other', 'people', 'point', 'You'],
    explanation: 'Cấu trúc: S + mustn\'t + V-inf (Bạn không được phép chỉ đũa trực tiếp vào người khác).'
  },
  {
    id: 'u5_g_sb_04',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'There is a tradition of making banh chung at Tet',
    wordsToOrder: ['a', 'at', 'banh chung', 'is', 'making', 'of', 'Tet', 'There', 'tradition'],
    explanation: 'Cấu trúc: There is a tradition of + V-ing at Tet.'
  },
  {
    id: 'u5_g_sb_05',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'We don\'t have to wear uniforms on Saturdays',
    wordsToOrder: ['don\'t', 'have', 'on', 'Saturdays', 'to', 'uniforms', 'We', 'wear'],
    explanation: 'Cấu trúc: S + don\'t have to + V-inf (Chúng tôi không phải mặc đồng phục vào thứ Bảy).'
  },
  {
    id: 'u5_g_sb_06',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'Children should respect the elderly members in the family',
    wordsToOrder: ['Children', 'elderly', 'family', 'in', 'members', 'respect', 'should', 'the', 'the'],
    explanation: 'Cấu trúc: S + should + V-inf + O.'
  },
  {
    id: 'u5_g_sb_07',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'This pottery craft was passed down through many generations',
    wordsToOrder: ['craft', 'down', 'generations', 'many', 'passed', 'pottery', 'This', 'through', 'was'],
    explanation: 'Cấu trúc: pass down through generations (làng nghề gốm được lưu truyền qua nhiều thế hệ).'
  },
  {
    id: 'u5_g_sb_08',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'It is a custom to give lucky money to children',
    wordsToOrder: ['a', 'children', 'custom', 'give', 'is', 'It', 'lucky', 'money', 'to', 'to'],
    explanation: 'Cấu trúc: It is a custom to + V-inf (Đó là phong tục lì xì mừng tuổi cho trẻ nhỏ).'
  },
  {
    id: 'u5_g_sb_09',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'They decided to break with tradition this year',
    wordsToOrder: ['break', 'decided', 'the', 'They', 'this', 'to', 'tradition', 'with', 'year'],
    explanation: 'Cấu trúc: break with tradition (Họ quyết định làm khác truyền thống vào năm nay).'
  },
  {
    id: 'u5_g_sb_10',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'You have to follow the rules of the pagoda',
    wordsToOrder: ['follow', 'have', 'of', 'pagoda', 'rules', 'the', 'the', 'to', 'You'],
    explanation: 'Cấu trúc: S + have to + V-inf + O.'
  }
];
