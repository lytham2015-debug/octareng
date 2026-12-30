import { VocabWord, Question } from '../../types';

export const UNIT_9_VOCAB_WORDS_EXTENDED: VocabWord[] = [
  {
    id: 'u9_vwe_01',
    word: 'natural disaster',
    phonetic: '/ˈnætʃ.ər.əl dɪˈzɑː.stər/',
    partOfSpeech: 'noun',
    meaning: 'thảm họa thiên tai',
    exampleEn: 'Typhoons and earthquakes are severe natural disasters that require thorough preparation.',
    exampleVi: 'Bão và động đất là những thảm họa thiên tai nghiêm trọng đòi hỏi sự chuẩn bị kỹ lưỡng.'
  },
  {
    id: 'u9_vwe_02',
    word: 'evacuation',
    phonetic: '/ɪˌvæk.juˈeɪ.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'sự sơ tán, cuộc sơ tán khẩn cấp',
    exampleEn: 'Authorities organized an urgent evacuation of coastal residents before the typhoon made landfall.',
    exampleVi: 'Chính quyền đã tổ chức một cuộc sơ tán khẩn cấp cư dân ven biển trước khi bão đổ bộ.'
  },
  {
    id: 'u9_vwe_03',
    word: 'flash flood',
    phonetic: '/ˈflæʃ flʌd/',
    partOfSpeech: 'noun',
    meaning: 'lũ quét, lũ ống dâng nhanh đột ngột',
    exampleEn: 'Continuous heavy rainfall in the mountains triggered dangerous flash floods.',
    exampleVi: 'Mưa lớn liên tục trên núi đã gây ra những trận lũ quét nguy hiểm.'
  },
  {
    id: 'u9_vwe_04',
    word: 'landslide',
    phonetic: '/ˈlænd.slaɪd/',
    partOfSpeech: 'noun',
    meaning: 'hiện tượng sạt lở đất đá trên đồi núi',
    exampleEn: 'The massive landslide blocked the mountain pass and disrupted road traffic.',
    exampleVi: 'Vụ sạt lở đất lớn đã làm tắc nghẽn đèo núi và gián đoạn giao thông đường bộ.'
  },
  {
    id: 'u9_vwe_05',
    word: 'emergency kit',
    phonetic: '/ɪˈmɜː.dʒən.si kɪt/',
    partOfSpeech: 'noun',
    meaning: 'bộ dụng cụ sinh tồn / cứu hộ khẩn cấp',
    exampleEn: 'Every household should prepare an emergency kit with clean water, canned food, and a flashlight.',
    exampleVi: 'Mỗi gia đình nên chuẩn bị một bộ dụng cụ khẩn cấp gồm nước sạch, đồ hộp và đèn pin.'
  },
  {
    id: 'u9_vwe_06',
    word: 'tsunami',
    phonetic: '/tsuːˈnɑː.mi/',
    partOfSpeech: 'noun',
    meaning: 'sóng thần (do động đất dưới đáy biển)',
    exampleEn: 'The powerful undersea earthquake triggered destructive tsunami waves along the shoreline.',
    exampleVi: 'Trận động đất mạnh dưới đáy biển đã gây ra những đợt sóng thần hủy diệt dọc bờ biển.'
  },
  {
    id: 'u9_vwe_07',
    word: 'volcanic eruption',
    phonetic: '/vɒlˈkæn.ɪk ɪˈrʌp.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'sự phun trào núi lửa',
    exampleEn: 'The volcanic eruption released massive plumes of dark ash into the atmosphere.',
    exampleVi: 'Vụ phun trào núi lửa đã thải những cột tro bụi khổng lồ đen kịt vào bầu khí quyển.'
  },
  {
    id: 'u9_vwe_08',
    word: 'drought',
    phonetic: '/draʊt/',
    partOfSpeech: 'noun',
    meaning: 'hạn hán, tình trạng khô hạn kéo dài',
    exampleEn: 'A prolonged drought damaged agricultural crops and caused severe water shortages.',
    exampleVi: 'Đợt hạn hán kéo dài đã làm hư hại mùa màng nông nghiệp và gây thiếu nước trầm trọng.'
  },
  {
    id: 'u9_vwe_09',
    word: 'rescue worker',
    phonetic: '/ˈres.kjuː ˌwɜː.kər/',
    partOfSpeech: 'noun',
    meaning: 'nhân viên cứu nạn, cứu hộ',
    exampleEn: 'Brave rescue workers navigated through deep floodwater to save stranded villagers.',
    exampleVi: 'Những nhân viên cứu hộ dũng cảm đã vượt qua dòng nước lũ sâu để cứu dân làng bị mắc kẹt.'
  },
  {
    id: 'u9_vwe_10',
    word: 'shelter',
    phonetic: '/ˈʃel.tər/',
    partOfSpeech: 'noun / verb',
    meaning: 'nơi trú ẩn, chỗ trú an toàn',
    exampleEn: 'Hundreds of affected residents found safe temporary shelter in the local community center.',
    exampleVi: 'Hàng trăm cư dân bị ảnh hưởng đã tìm được nơi trú ẩn tạm thời an toàn tại nhà văn hóa địa phương.'
  }
];

export const UNIT_9_VOCAB_POOL_EXTENDED: Question[] = [
  {
    id: 'u9_ve_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Bão, động đất, sóng thần, núi lửa phun trào thuộc nhóm hiện tượng nào?',
    options: ['Natural disasters (thảm họa thiên tai)', 'Sports tournaments', 'Music festivals', 'Fashion shows'],
    correctAnswer: 'Natural disasters (thảm họa thiên tai)',
    explanation: 'Natural disasters là các thảm họa thiên tai tự nhiên.'
  },
  {
    id: 'u9_ve_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Việc chuyển người dân khỏi khu vực nguy hiểm đến nơi an toàn trước bão gọi là:',
    options: ['Evacuation', 'Pollution', 'Celebration', 'Deforestation'],
    correctAnswer: 'Evacuation',
    explanation: 'Evacuation là sự sơ tán dân cư.'
  },
  {
    id: 'u9_ve_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trận lũ xảy ra bất ngờ, dâng nước cực nhanh trong thời gian ngắn ở vùng núi gọi là:',
    options: ['Flash flood (lũ quét)', 'Gentle drizzle', 'Tsunami', 'High tide'],
    correctAnswer: 'Flash flood (lũ quét)',
    explanation: 'Flash flood là hiện tượng lũ quét nguy hiểm.'
  },
  {
    id: 'u9_ve_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hiện tượng đất đá trên sườn đồi núi sạt sụp trôi xuống do mưa lớn kéo dài là:',
    options: ['Landslide', 'Earthquake', 'Tornado', 'Drought'],
    correctAnswer: 'Landslide',
    explanation: 'Landslide là sạt lở đất đá.'
  },
  {
    id: 'u9_ve_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Ba lô chứa nước, đồ hộp, đèn pin, bông băng sơ cứu sẵn sàng cho thiên tai gọi là:',
    options: ['Emergency kit', 'School bag', 'Handbag', 'Camera bag'],
    correctAnswer: 'Emergency kit',
    explanation: 'Emergency kit là bộ đồ / dụng cụ cứu hộ khẩn cấp.'
  },
  {
    id: 'u9_ve_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Những cột sóng biển khổng lồ sinh ra do chấn động địa chất dưới đáy biển là:',
    options: ['Tsunami', 'Monsoon', 'Whirlwind', 'Puddle'],
    correctAnswer: 'Tsunami',
    explanation: 'Tsunami là sóng thần.'
  },
  {
    id: 'u9_ve_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hiện tượng núi lửa phun trào nham thạch và tro bụi nóng vào không trung gọi là:',
    options: ['Volcanic eruption', 'Global warming', 'Solar flare', 'Forest bonfire'],
    correctAnswer: 'Volcanic eruption',
    explanation: 'Volcanic eruption là sự phun trào núi lửa.'
  },
  {
    id: 'u9_ve_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tình trạng thiếu mưa trầm trọng kéo dài khiến đất đai nứt nẻ, thiếu nước là:',
    options: ['Drought', 'Flood', 'Blizzard', 'Hailstorm'],
    correctAnswer: 'Drought',
    explanation: 'Drought là hiện tượng hạn hán.'
  },
  {
    id: 'u9_ve_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Những người chiến sĩ, lính cứu hỏa, y tế làm nhiệm vụ cứu hộ tìm kiếm nạn nhân là:',
    options: ['Rescue workers', 'Tour guides', 'Shop assistants', 'Movie actors'],
    correctAnswer: 'Rescue workers',
    explanation: 'Rescue workers là lực lượng nhân viên cứu hộ cứu nạn.'
  },
  {
    id: 'u9_ve_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nơi kiên cố an toàn để người dân trú ẩn tạm thời trong bão lũ gọi là:',
    options: ['Shelter', 'Open field', 'Wooden raft', 'Under trees'],
    correctAnswer: 'Shelter',
    explanation: 'Shelter là nơi trú ẩn an toàn.'
  }
];
