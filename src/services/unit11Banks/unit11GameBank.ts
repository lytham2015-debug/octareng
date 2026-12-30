import { Question } from '../../types';

export const UNIT_11_GAME_POOL: Question[] = [
  {
    id: 'u11_g_game_01',
    type: 'MULTIPLE_CHOICE',
    prompt: '🚀 Mini Game: Ai là nhà khoa học phát minh ra bóng đèn điện và máy ghi âm?',
    options: ['Thomas Edison', 'Alexander Graham Bell', 'Isaac Newton', 'Albert Einstein'],
    correctAnswer: 'Thomas Edison',
    explanation: 'Thomas Edison là nhà phát minh nổi tiếng đã chế tạo ra bóng đèn sợi đốt thương mại và máy ghi âm phonograph.'
  },
  {
    id: 'u11_g_game_02',
    type: 'MULTIPLE_CHOICE',
    prompt: '⚡ Thử thách Tường thuật: Chuyển câu sau sang gián tiếp: "I can build a smart drone," Tim said.',
    options: [
      'Tim said that he could build a smart drone.',
      'Tim said that he can build a smart drone.',
      'Tim said that I could build a smart drone.',
      'Tim told that he can build a smart drone.'
    ],
    correctAnswer: 'Tim said that he could build a smart drone.',
    explanation: 'Lùi thì "can" -> "could", đổi đại từ "I" -> "he".'
  },
  {
    id: 'u11_g_game_03',
    type: 'MULTIPLE_CHOICE',
    prompt: '🧬 Đố vui Khoa học: "Biotechnology" là ứng dụng của ngành nào để tạo ra giống cây và thuốc mới?',
    options: [
      'Sinh học và tế bào sống',
      'Đồ gốm thủ công mỹ nghệ',
      'Khai thác quặng than đá',
      'Chăn thả gia súc du mục'
    ],
    correctAnswer: 'Sinh học và tế bào sống',
    explanation: 'Biotechnology là công nghệ sinh học, nghiên cứu ứng dụng tế bào và sinh vật sống.'
  },
  {
    id: 'u11_g_game_04',
    type: 'MULTIPLE_CHOICE',
    prompt: '🤖 Đố vui Robot: Robot có hai chân, hai tay và khuôn mặt biểu cảm giống con người được gọi là:',
    options: ['Humanoid robot', 'Steam turbine', 'Satellite dish', 'Diesel generator'],
    correctAnswer: 'Humanoid robot',
    explanation: 'Humanoid robot là robot hình người.'
  },
  {
    id: 'u11_g_game_05',
    type: 'MULTIPLE_CHOICE',
    prompt: '⚡ Thử thách Tường thuật: Trong câu gián tiếp, trạng từ "now" được chuyển thành từ nào?',
    options: ['then', 'today', 'tomorrow', 'there'],
    correctAnswer: 'then',
    explanation: 'Now -> then trong câu gián tiếp.'
  },
  {
    id: 'u11_g_game_06',
    type: 'MULTIPLE_CHOICE',
    prompt: '☀️ Đố vui Năng lượng: Tấm pin năng lượng mặt trời (solar panel) biến đổi năng lượng nào thành điện năng?',
    options: [
      'Quang năng (ánh sáng mặt trời)',
      'Hóa năng của than đá',
      'Nhiệt năng từ củi đốt',
      'Thủy triều biển sâu'
    ],
    correctAnswer: 'Quang năng (ánh sáng mặt trời)',
    explanation: 'Solar panels hấp thụ ánh sáng mặt trời để tạo ra dòng điện sạch.'
  },
  {
    id: 'u11_g_game_07',
    type: 'MULTIPLE_CHOICE',
    prompt: '⚡ Thử thách Tường thuật: "We are visiting the science lab today," the students said.',
    options: [
      'The students said that they were visiting the science lab that day.',
      'The students said that they are visiting the science lab today.',
      'The students said that we were visiting the science lab that day.',
      'The students told that they were visiting the science lab today.'
    ],
    correctAnswer: 'The students said that they were visiting the science lab that day.',
    explanation: 'Lùi "are visiting" -> "were visiting", đổi "we" -> "they", đổi "today" -> "that day".'
  },
  {
    id: 'u11_g_game_08',
    type: 'MULTIPLE_CHOICE',
    prompt: '🔬 Đố vui Công nghệ: Kích thước 1 nanometer (nm) nhỏ cỡ nào so với 1 mét?',
    options: ['Một phần một tỷ (1/1,000,000,000 m)', 'Một phần một trăm (1/100 m)', 'Một phần một nghìn (1/1,000 m)', 'Một phần mười (1/10 m)'],
    correctAnswer: 'Một phần một tỷ (1/1,000,000,000 m)',
    explanation: '1 nanometer = 10^-9 mét, tức là một phần tỷ của một mét!'
  },
  {
    id: 'u11_g_game_09',
    type: 'MULTIPLE_CHOICE',
    prompt: '🖨️ Đố vui 3D Printing: Kỹ thuật in sinh học 3D sử dụng loại mực đặc biệt nào để in tế bào sống?',
    options: ['Bio-ink (mực sinh học)', 'Black ink (mực đen)', 'Plastic ink', 'Wax ink (mực sáp)'],
    correctAnswer: 'Bio-ink (mực sinh học)',
    explanation: 'Bio-ink là chất gel chứa tế bào sống dùng trong máy in sinh học 3D.'
  },
  {
    id: 'u11_g_game_10',
    type: 'MULTIPLE_CHOICE',
    prompt: '⚡ Thử thách Tường thuật: "I will call you tomorrow," Nam told Mai.',
    options: [
      'Nam told Mai that he would call her the next day.',
      'Nam told Mai that he will call her tomorrow.',
      'Nam said Mai that he would call her tomorrow.',
      'Nam told to Mai that he would call her the next day.'
    ],
    correctAnswer: 'Nam told Mai that he would call her the next day.',
    explanation: 'Cấu trúc "told + O", lùi "will" -> "would", "you" -> "her", "tomorrow" -> "the next day".'
  },
  {
    id: 'u11_g_game_11',
    type: 'MULTIPLE_CHOICE',
    prompt: '🌌 Đố vui Vũ trụ: Trạm không gian quốc tế ISS quay quanh Trái Đất ở độ cao trung bình khoảng bao nhiêu km?',
    options: ['Khoảng 400 km', 'Khoảng 40 km', 'Khoảng 4,000 km', 'Khoảng 40,000 km'],
    correctAnswer: 'Khoảng 400 km',
    explanation: 'Trạm ISS quay quanh Trái Đất ở quỹ đạo thấp cách mặt đất khoảng 400 - 420 km.'
  },
  {
    id: 'u11_g_game_12',
    type: 'MULTIPLE_CHOICE',
    prompt: '⚡ Thử thách Tường thuật: Động từ "must" khi chuyển sang câu gián tiếp thường lùi thành:',
    options: ['had to', 'musted', 'have to', 'would must'],
    correctAnswer: 'had to',
    explanation: 'Must chuyển thành had to trong câu gián tiếp khi diễn tả sự bắt buộc.'
  },
  {
    id: 'u11_g_game_13',
    type: 'MULTIPLE_CHOICE',
    prompt: '🚗 Đố vui Xe tự lái: Cảm biến "lidar" trên xe tự hành driverless car sử dụng loại sóng nào để quét bản đồ 3D xung quanh?',
    options: ['Tia laser ánh sáng', 'Sóng âm thanh dưới nước', 'Tia X-quang y tế', 'Sóng vô tuyến FM'],
    correctAnswer: 'Tia laser ánh sáng',
    explanation: 'Lidar (Light Detection and Ranging) phát các tia laser để quét và dựng mô hình 3D vật cản.'
  },
  {
    id: 'u11_g_game_14',
    type: 'MULTIPLE_CHOICE',
    prompt: '⚡ Thử thách Tường thuật: "This microchip is very fast," the engineer said.',
    options: [
      'The engineer said that that microchip was very fast.',
      'The engineer said that this microchip is very fast.',
      'The engineer told that that microchip was very fast.',
      'The engineer said that that microchip has been very fast.'
    ],
    correctAnswer: 'The engineer said that that microchip was very fast.',
    explanation: 'Đổi "this" -> "that", lùi "is" -> "was".'
  },
  {
    id: 'u11_g_game_15',
    type: 'MULTIPLE_CHOICE',
    prompt: '💡 Đố vui Phát minh: Nhà phát minh nào được ghi nhận sáng chế ra chiếc máy điện thoại đầu tiên trên thế giới (năm 1876)?',
    options: ['Alexander Graham Bell', 'Nikola Tesla', 'Steve Jobs', 'Wright Brothers'],
    correctAnswer: 'Alexander Graham Bell',
    explanation: 'Alexander Graham Bell đã nhận bằng sáng chế điện thoại đầu tiên vào năm 1876.'
  },
  {
    id: 'u11_g_game_16',
    type: 'MULTIPLE_CHOICE',
    prompt: '⚡ Thử thách Tường thuật: Trạng từ "yesterday" đổi thành gì trong câu gián tiếp?',
    options: ['the day before / the previous day', 'the next day', 'that day', 'the day after'],
    correctAnswer: 'the day before / the previous day',
    explanation: 'Yesterday -> the day before hoặc the previous day.'
  },
  {
    id: 'u11_g_game_17',
    type: 'MULTIPLE_CHOICE',
    prompt: '🏡 Đố vui Smart Home: Thiết bị nào trong nhà thông minh tự động điều chỉnh nhiệt độ phòng theo thói quen của chủ nhà?',
    options: ['Smart thermostat', 'Smart toaster', 'Smart doorbell', 'Smart lawnmower'],
    correctAnswer: 'Smart thermostat',
    explanation: 'Smart thermostat là bộ điều nhiệt thông minh điều chỉnh điều hòa/sưởi.'
  },
  {
    id: 'u11_g_game_18',
    type: 'MULTIPLE_CHOICE',
    prompt: '⚡ Thử thách Tường thuật: Lan said: "I bought a new digital camera yesterday."',
    options: [
      'Lan said that she had bought a new digital camera the day before.',
      'Lan said that she bought a new digital camera yesterday.',
      'Lan said that I had bought a new digital camera the day before.',
      'Lan told that she had bought a new digital camera that day.'
    ],
    correctAnswer: 'Lan said that she had bought a new digital camera the day before.',
    explanation: 'Quá khứ đơn (bought) lùi thành Quá khứ hoàn thành (had bought), yesterday -> the day before.'
  },
  {
    id: 'u11_g_game_19',
    type: 'MULTIPLE_CHOICE',
    prompt: '🔭 Đố vui Thiên văn: Kính viễn vọng không gian James Webb chụp ảnh các thiên hà xa xôi chủ yếu bằng bước sóng nào?',
    options: ['Tia hồng ngoại (Infrared)', 'Ánh sáng khả kiến thông thường', 'Sóng radio', 'Tia Gamma'],
    correctAnswer: 'Tia hồng ngoại (Infrared)',
    explanation: 'James Webb Space Telescope hoạt động ở dải tia hồng ngoại để nhìn xuyên qua bụi vũ trụ.'
  },
  {
    id: 'u11_g_game_20',
    type: 'MULTIPLE_CHOICE',
    prompt: '⚡ Thử thách Tường thuật: "These satellites are orbiting Earth," the astronomer said.',
    options: [
      'The astronomer said that those satellites were orbiting Earth.',
      'The astronomer said that these satellites were orbiting Earth.',
      'The astronomer told that those satellites are orbiting Earth.',
      'The astronomer said that those satellites have orbited Earth.'
    ],
    correctAnswer: 'The astronomer said that those satellites were orbiting Earth.',
    explanation: 'Đổi "these" -> "those", lùi "are orbiting" -> "were orbiting".'
  },
  {
    id: 'u11_g_game_21',
    type: 'MULTIPLE_CHOICE',
    prompt: '🧪 Đố vui Hóa học & Y học: Kháng sinh Penicillin cứu sống hàng triệu người được phát hiện tình cờ bởi ai vào năm 1928?',
    options: ['Alexander Fleming', 'Marie Curie', 'Louis Pasteur', 'Charles Darwin'],
    correctAnswer: 'Alexander Fleming',
    explanation: 'Alexander Fleming đã tình cờ phát hiện ra nấm mốc Penicillin tiêu diệt vi khuẩn vào năm 1928.'
  },
  {
    id: 'u11_g_game_22',
    type: 'MULTIPLE_CHOICE',
    prompt: '⚡ Thử thách Tường thuật: "You can find clean water here," the guide told us.',
    options: [
      'The guide told us that we could find clean water there.',
      'The guide told us that we can find clean water here.',
      'The guide said us that we could find clean water there.',
      'The guide told that you could find clean water there.'
    ],
    correctAnswer: 'The guide told us that we could find clean water there.',
    explanation: '"told us that", lùi "can" -> "could", đổi "here" -> "there".'
  },
  {
    id: 'u11_g_game_23',
    type: 'MULTIPLE_CHOICE',
    prompt: '🛰️ Đố vui Vệ tinh: Vệ tinh nhân tạo đầu tiên được phóng vào quỹ đạo vũ trụ là vệ tinh nào?',
    options: ['Sputnik 1 (1957)', 'Apollo 11', 'Hubble', 'Voyager 1'],
    correctAnswer: 'Sputnik 1 (1957)',
    explanation: 'Sputnik 1 do Liên Xô phóng lên quỹ đạo ngày 4/10/1957 là vệ tinh nhân tạo đầu tiên của nhân loại.'
  },
  {
    id: 'u11_g_game_24',
    type: 'MULTIPLE_CHOICE',
    prompt: '⚡ Thử thách Tường thuật: "We will test the solar battery next week," the engineers said.',
    options: [
      'The engineers said that they would test the solar battery the following week.',
      'The engineers said that we will test the solar battery next week.',
      'The engineers told that they would test the solar battery next week.',
      'The engineers said that they tested the solar battery that week.'
    ],
    correctAnswer: 'The engineers said that they would test the solar battery the following week.',
    explanation: 'Lùi "will" -> "would", đổi "we" -> "they", đổi "next week" -> "the following week".'
  },
  {
    id: 'u11_g_game_25',
    type: 'MULTIPLE_CHOICE',
    prompt: '🦾 Đố vui Robot Y tế: Hệ thống phẫu thuật robot nổi tiếng nhất thế giới hiện nay có tên là gì?',
    options: ['Da Vinci Surgical System', 'Tesla Bot', 'Optimus Prime', 'R2-D2'],
    correctAnswer: 'Da Vinci Surgical System',
    explanation: 'Hệ thống phẫu thuật Da Vinci cho phép bác sĩ điều khiển cánh tay robot phẫu thuật nội soi cực kỳ tinh vi.'
  },
  {
    id: 'u11_g_game_26',
    type: 'MULTIPLE_CHOICE',
    prompt: '⚡ Thử thách Tường thuật: "I don\'t understand this computer code," Mai said.',
    options: [
      'Mai said that she didn\'t understand that computer code.',
      'Mai said that she doesn\'t understand that computer code.',
      'Mai said that I didn\'t understand this computer code.',
      'Mai told that she didn\'t understand that computer code.'
    ],
    correctAnswer: 'Mai said that she didn\'t understand that computer code.',
    explanation: 'Lùi "don\'t" -> "didn\'t", đổi "this" -> "that".'
  },
  {
    id: 'u11_g_game_27',
    type: 'MULTIPLE_CHOICE',
    prompt: '🔌 Đố vui Năng lượng sạch: Tua bin gió tạo ra điện năng bằng cách chuyển đổi dạng năng lượng nào?',
    options: ['Động năng của luồng gió', 'Năng lượng nhiệt than đá', 'Năng lượng hạt nhân', 'Ánh sáng ban đêm'],
    correctAnswer: 'Động năng của luồng gió',
    explanation: 'Tua bin gió biến đổi động năng của gió làm quay cánh quạt và máy phát điện.'
  },
  {
    id: 'u11_g_game_28',
    type: 'MULTIPLE_CHOICE',
    prompt: '⚡ Thử thách Tường thuật: "The sun rises in the east," the teacher told us. (Chân lý sự thật hiển nhiên)',
    options: [
      'The teacher told us that the sun rises in the east.',
      'The teacher told us that the sun rose in the east.',
      'The teacher said us that the sun had risen in the east.',
      'The teacher told that the sun would rise in the east.'
    ],
    correctAnswer: 'The teacher told us that the sun rises in the east.',
    explanation: 'Khi tường thuật một sự thật hiển nhiên hoặc chân lý khoa học, ta GIỮ NGUYÊN thì hiện tại đơn.'
  },
  {
    id: 'u11_g_game_29',
    type: 'MULTIPLE_CHOICE',
    prompt: '✈️ Đố vui Phát minh Hàng không: Hai anh em nhà Wright (Wright Brothers) đã thực hiện chuyến bay động cơ đầu tiên vào năm nào?',
    options: ['1903', '1803', '1969', '1945'],
    correctAnswer: '1903',
    explanation: 'Orville và Wilbur Wright đã thực hiện chuyến bay có động cơ điều khiển đầu tiên vào năm 1903 tại Kitty Hawk.'
  },
  {
    id: 'u11_g_game_30',
    type: 'MULTIPLE_CHOICE',
    prompt: '⚡ Thử thách Tường thuật: "We must protect our planet from pollution," the scientist said.',
    options: [
      'The scientist said that they had to protect their planet from pollution.',
      'The scientist said that we must protect our planet from pollution.',
      'The scientist told that they must to protect their planet from pollution.',
      'The scientist said that they will have to protect our planet from pollution.'
    ],
    correctAnswer: 'The scientist said that they had to protect their planet from pollution.',
    explanation: 'Lùi "must" -> "had to", đổi "we/our" -> "they/their".'
  }
];
