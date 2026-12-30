import { VocabWord, Question } from '../../types';

export const UNIT_12_VOCAB_WORDS_EXTENDED: VocabWord[] = [
  {
    id: 'u12_vwe_01',
    word: 'alien',
    phonetic: '/ˈeɪ.li.ən/',
    partOfSpeech: 'noun',
    meaning: 'người ngoài hành tinh, sinh vật ngoài Trái Đất',
    exampleEn: 'Scientists wonder if intelligent aliens exist in other solar systems.',
    exampleVi: 'Các nhà khoa học tự hỏi liệu người ngoài hành tinh thông minh có tồn tại ở các hệ Mặt Trời khác không.'
  },
  {
    id: 'u12_vwe_02',
    word: 'astronaut',
    phonetic: '/ˈæs.trə.nɔːt/',
    partOfSpeech: 'noun',
    meaning: 'phi hành gia, nhà du hành vũ trụ',
    exampleEn: 'Astronauts undergo rigorous training before journeying into orbit.',
    exampleVi: 'Các phi hành gia trải qua huấn luyện nghiêm ngặt trước khi bay vào quỹ đạo.'
  },
  {
    id: 'u12_vwe_03',
    word: 'spacecraft',
    phonetic: '/ˈspeɪs.krɑːft/',
    partOfSpeech: 'noun',
    meaning: 'tàu vũ trụ, phi thuyền',
    exampleEn: 'The unmanned spacecraft captured high-resolution images of Jupiter\'s rings.',
    exampleVi: 'Tàu vũ trụ không người lái đã chụp được những bức ảnh độ phân giải cao về các vành đai của Sao Mộc.'
  },
  {
    id: 'u12_vwe_04',
    word: 'telescope',
    phonetic: '/ˈtel.ɪ.skəʊp/',
    partOfSpeech: 'noun',
    meaning: 'kính thiên văn',
    exampleEn: 'Astronomers use powerful space telescopes to detect distant exoplanets.',
    exampleVi: 'Các nhà thiên văn học sử dụng kính thiên văn vũ trụ mạnh mẽ để phát hiện các ngoại hành tinh xa xôi.'
  },
  {
    id: 'u12_vwe_05',
    word: 'atmosphere',
    phonetic: '/ˈæt.məs.fɪər/',
    partOfSpeech: 'noun',
    meaning: 'khí quyển',
    exampleEn: 'The atmosphere on Mars consists primarily of carbon dioxide.',
    exampleVi: 'Khí quyển trên Sao Hỏa chủ yếu bao gồm khí carbon dioxide.'
  },
  {
    id: 'u12_vwe_06',
    word: 'gravity',
    phonetic: '/ˈɡræv.ə.ti/',
    partOfSpeech: 'noun',
    meaning: 'trọng lực, lực hấp dẫn',
    exampleEn: 'Due to weaker gravity on the Moon, astronauts can jump much higher.',
    exampleVi: 'Do trọng lực trên Mặt Trăng yếu hơn, các phi hành gia có thể nhảy cao hơn nhiều.'
  },
  {
    id: 'u12_vwe_07',
    word: 'weightless',
    phonetic: '/ˈweɪt.ləs/',
    partOfSpeech: 'adjective',
    meaning: 'không trọng lượng, lơ lửng',
    exampleEn: 'Objects float freely inside the space station in a weightless environment.',
    exampleVi: 'Các đồ vật trôi lơ lửng tự do bên trong trạm vũ trụ trong môi trường không trọng lượng.'
  },
  {
    id: 'u12_vwe_08',
    word: 'habitable',
    phonetic: '/ˈhæb.ɪ.tə.bəl/',
    partOfSpeech: 'adjective',
    meaning: 'có thể sinh sống được, thích hợp cho sự sống',
    exampleEn: 'Researchers search for habitable planets located in the goldilocks zone.',
    exampleVi: 'Các nhà nghiên cứu tìm kiếm các hành tinh có thể sinh sống được nằm trong vùng có thể sống được (goldilocks zone).'
  },
  {
    id: 'u12_vwe_09',
    word: 'exoplanet',
    phonetic: '/ˈek.səʊˌplæn.ɪt/',
    partOfSpeech: 'noun',
    meaning: 'ngoại hành tinh (hành tinh ngoài hệ Mặt Trời)',
    exampleEn: 'Thousands of exoplanets have been cataloged orbiting distant stars.',
    exampleVi: 'Hàng ngàn ngoại hành tinh quay quanh các ngôi sao xa xôi đã được lập danh mục.'
  },
  {
    id: 'u12_vwe_10',
    word: 'solar system',
    phonetic: '/ˈsəʊ.lə ˌsɪs.təm/',
    partOfSpeech: 'noun',
    meaning: 'hệ Mặt Trời',
    exampleEn: 'Earth is the third planet from the Sun in our solar system.',
    exampleVi: 'Trái Đất là hành tinh thứ ba tính từ Mặt Trời trong hệ Mặt Trời của chúng ta.'
  },
  {
    id: 'u12_vwe_11',
    word: 'galaxy',
    phonetic: '/ˈɡæl.ək.si/',
    partOfSpeech: 'noun',
    meaning: 'thiên hà',
    exampleEn: 'The Milky Way galaxy contains billions of stars and planetary systems.',
    exampleVi: 'Thiên hà Dải Ngân Hà chứa hàng tỷ ngôi sao và hệ hành tinh.'
  },
  {
    id: 'u12_vwe_12',
    word: 'space probe',
    phonetic: '/ˈspeɪs ˌprəʊb/',
    partOfSpeech: 'noun',
    meaning: 'tàu thăm dò vũ trụ không người lái',
    exampleEn: 'The space probe landed softly on the surface of a distant comet.',
    exampleVi: 'Tàu thăm dò vũ trụ đã hạ cánh nhẹ nhàng xuống bề mặt của một sao chổi xa xôi.'
  },
  {
    id: 'u12_vwe_13',
    word: 'rover',
    phonetic: '/ˈrəʊ.vər/',
    partOfSpeech: 'noun',
    meaning: 'xe tự hành thám hiểm hành tinh',
    exampleEn: 'The robotic rover gathers soil samples and analyzes rock compositions on Mars.',
    exampleVi: 'Xe tự hành robot thu thập mẫu đất và phân tích thành phần đá trên Sao Hỏa.'
  },
  {
    id: 'u12_vwe_14',
    word: 'oxygen',
    phonetic: '/ˈɒk.sɪ.dʒən/',
    partOfSpeech: 'noun',
    meaning: 'khí oxy',
    exampleEn: 'Spacesuits supply breathable oxygen to astronauts during extravehicular spacewalks.',
    exampleVi: 'Bộ đồ du hành vũ trụ cung cấp khí oxy để thở cho các phi hành gia khi đi bộ ngoài không gian.'
  },
  {
    id: 'u12_vwe_15',
    word: 'crater',
    phonetic: '/ˈkreɪ.tər/',
    partOfSpeech: 'noun',
    meaning: 'hố thiên thạch, miệng núi lửa',
    exampleEn: 'The Moon is covered with giant impact craters created by asteroid collisions.',
    exampleVi: 'Mặt Trăng bị bao phủ bởi các hố thiên thạch khổng lồ được tạo ra do va chạm tiểu hành tinh.'
  },
  {
    id: 'u12_vwe_16',
    word: 'orbit',
    phonetic: '/ˈɔː.bɪt/',
    partOfSpeech: 'verb, noun',
    meaning: 'quỹ đạo; quay quanh quỹ đạo',
    exampleEn: 'Communication satellites orbit Earth at an altitude of thousands of kilometers.',
    exampleVi: 'Vệ tinh thông tin quay quanh Trái Đất ở độ cao hàng nghìn km.'
  },
  {
    id: 'u12_vwe_17',
    word: 'unidentified flying object (UFO)',
    phonetic: '/ˌjuː.efˈəʊ/',
    partOfSpeech: 'noun',
    meaning: 'vật thể bay không xác định',
    exampleEn: 'Many sci-fi stories describe encounters with mysterious UFOs.',
    exampleVi: 'Nhiều câu chuyện khoa học viễn tưởng mô tả những cuộc chạm trán với UFO bí ẩn.'
  },
  {
    id: 'u12_vwe_18',
    word: 'extraterrestrial',
    phonetic: '/ˌek.strə.təˈres.tri.əl/',
    partOfSpeech: 'adjective, noun',
    meaning: 'ngoài Trái Đất, ngoại địa cầu',
    exampleEn: 'Radio astronomers monitor deep cosmic frequencies for signs of extraterrestrial life.',
    exampleVi: 'Các nhà thiên văn vô tuyến theo dõi tần số vũ trụ sâu để tìm dấu hiệu sự sống ngoài Trái Đất.'
  },
  {
    id: 'u12_vwe_19',
    word: 'radiation',
    phonetic: '/ˌreɪ.diˈeɪ.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'bức xạ (vũ trụ, hạt nhân)',
    exampleEn: 'Special shielding protects astronauts from harmful solar radiation in deep space.',
    exampleVi: 'Lớp chắn bảo vệ đặc biệt giúp bảo vệ các phi hành gia khỏi bức xạ Mặt Trời độc hại trong không gian sâu.'
  },
  {
    id: 'u12_vwe_20',
    word: 'colonize',
    phonetic: '/ˈkɒl.ə.naɪz/',
    partOfSpeech: 'verb',
    meaning: 'định cư, khai khẩn, chiếm làm thuộc địa',
    exampleEn: 'Some scientists envision humans colonizing Mars by building pressurized biodomes.',
    exampleVi: 'Một số nhà khoa học hình dung con người sẽ định cư trên Sao Hỏa bằng cách xây dựng các mái vòm sinh học điều áp.'
  },
  {
    id: 'u12_vwe_21',
    word: 'spacesuit',
    phonetic: '/ˈspeɪs.suːt/',
    partOfSpeech: 'noun',
    meaning: 'bộ đồ du hành vũ trụ',
    exampleEn: 'Astronauts must wear a pressurized spacesuit to survive outside the spacecraft.',
    exampleVi: 'Các phi hành gia phải mặc bộ đồ vũ trụ điều áp để sinh tồn bên ngoài tàu vũ trụ.'
  },
  {
    id: 'u12_vwe_22',
    word: 'satellite',
    phonetic: '/ˈsæt.əl.aɪt/',
    partOfSpeech: 'noun',
    meaning: 'vệ tinh (tự nhiên hoặc nhân tạo)',
    exampleEn: 'The Moon is the only natural satellite of planet Earth.',
    exampleVi: 'Mặt Trăng là vệ tinh tự nhiên duy nhất của hành tinh Trái Đất.'
  },
  {
    id: 'u12_vwe_23',
    word: 'meteorite',
    phonetic: '/ˈmiː.ti.ər.aɪt/',
    partOfSpeech: 'noun',
    meaning: 'thiên thạch (rơi xuống bề mặt hành tinh)',
    exampleEn: 'Scientists analyze ancient meteorites to uncover secrets of the early solar system.',
    exampleVi: 'Các nhà khoa học phân tích các thiên thạch cổ đại để khám phá bí mật của hệ Mặt Trời sơ khai.'
  },
  {
    id: 'u12_vwe_24',
    word: 'space station',
    phonetic: '/ˈspeɪs ˌsteɪ.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'trạm vũ trụ (quỹ đạo)',
    exampleEn: 'International scientists conduct zero-gravity biological research on the space station.',
    exampleVi: 'Các nhà khoa học quốc tế tiến hành nghiên cứu sinh học không trọng lượng trên trạm vũ trụ.'
  },
  {
    id: 'u12_vwe_25',
    word: 'launch',
    phonetic: '/lɔːntʃ/',
    partOfSpeech: 'verb, noun',
    meaning: 'phóng (tên lửa, tàu vũ trụ); buổi phóng',
    exampleEn: 'Thousands of spectators gathered at the spaceport to watch the rocket launch.',
    exampleVi: 'Hàng ngàn khán giả đã tập trung tại sân bay vũ trụ để xem buổi phóng tên lửa.'
  }
];

export const UNIT_12_VOCAB_POOL_EXTENDED: Question[] = [
  {
    id: 'u12_vp_ext_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'A planet situated outside our solar system orbiting a distant star is called a(n) ______.',
    options: ['exoplanet', 'asteroid', 'crater', 'satellite'],
    correctAnswer: 'exoplanet',
    explanation: 'Exoplanet là ngoại hành tinh (hành tinh bên ngoài hệ Mặt Trời).'
  },
  {
    id: 'u12_vp_ext_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'What special garment must an astronaut wear to stay safe during an extravehicular spacewalk?',
    options: ['Spacesuit', 'Raincoat', 'Kimono', 'Lab apron'],
    correctAnswer: 'Spacesuit',
    explanation: 'Spacesuit (bộ đồ vũ trụ) bảo vệ phi hành gia khỏi chân không, nhiệt độ khắc nghiệt và cung cấp oxy.'
  },
  {
    id: 'u12_vp_ext_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Which planet in our solar system is famous for its stunning and prominent icy rings?',
    options: ['Saturn', 'Mars', 'Mercury', 'Venus'],
    correctAnswer: 'Saturn',
    explanation: 'Saturn (Sao Thổ) nổi tiếng với hệ thống vành đai băng tráng lệ.'
  },
  {
    id: 'u12_vp_ext_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'In a microgravity environment inside an orbital space station, all objects feel ______.',
    options: ['weightless', 'extremely heavy', 'magnetic', 'invisible'],
    correctAnswer: 'weightless',
    explanation: 'Trong môi trường không trọng lực, mọi vật thể đều không trọng lượng (weightless) và lơ lửng.'
  },
  {
    id: 'u12_vp_ext_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The robotic vehicle that drives across the surface of Mars to collect rock samples is called a ______.',
    options: ['rover', 'submarine', 'hovercraft', 'cable car'],
    correctAnswer: 'rover',
    explanation: 'Rover là xe tự hành thám hiểm bề mặt các thiên thể ngoài không gian.'
  },
  {
    id: 'u12_vp_ext_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Astronomers search for planets in the "habitable zone" where ______ can exist in liquid form.',
    options: ['water', 'lava', 'liquid methane', 'liquid iron'],
    correctAnswer: 'water',
    explanation: 'Vùng có thể sinh sống (habitable zone) cho phép nước tồn tại ở thể lỏng (liquid water).'
  },
  {
    id: 'u12_vp_ext_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'What optical instrument is placed into space to capture crisp pictures of distant galaxies?',
    options: ['Space telescope', 'Microscope', 'Periscope', 'Magnifying glass'],
    correctAnswer: 'Space telescope',
    explanation: 'Kính thiên văn vũ trụ (space telescope, như Hubble hay James Webb) chụp ảnh thiên hà xa xôi.'
  },
  {
    id: 'u12_vp_ext_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The force that pulls celestial bodies and objects toward each other is known as ______.',
    options: ['gravity', 'electricity', 'friction', 'soundwave'],
    correctAnswer: 'gravity',
    explanation: 'Gravity = Trọng lực, lực hấp dẫn.'
  },
  {
    id: 'u12_vp_ext_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The gas essential for human respiration that is missing from the Martian atmosphere is ______.',
    options: ['oxygen', 'carbon dioxide', 'nitrogen', 'helium'],
    correctAnswer: 'oxygen',
    explanation: 'Khí oxy (oxygen) là dưỡng khí cần thiết cho con người thở.'
  },
  {
    id: 'u12_vp_ext_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'What do scientists call a large bowl-shaped depression on a planetary surface caused by a meteorite crash?',
    options: ['Crater', 'Volcano chimney', 'Canyon', 'Trench'],
    correctAnswer: 'Crater',
    explanation: 'Crater = Miệng hố va chạm thiên thạch.'
  },
  {
    id: 'u12_vp_ext_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The curved planetary path that a moon or satellite follows around a larger planet is called an ______.',
    options: ['orbit', 'avenue', 'equator', 'axis'],
    correctAnswer: 'orbit',
    explanation: 'Orbit = Quỹ đạo.'
  },
  {
    id: 'u12_vp_ext_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Creatures originating from outside planet Earth are referred to as ______ creatures.',
    options: ['extraterrestrial', 'underground', 'indigenous', 'domestic'],
    correctAnswer: 'extraterrestrial',
    explanation: 'Extraterrestrial = Thuộc về ngoài Trái Đất.'
  },
  {
    id: 'u12_vp_ext_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'What does the acronym UFO stand for?',
    options: [
      'Unidentified Flying Object',
      'United Flying Organization',
      'Universal Flight Operation',
      'Unknown Falling Orbit'
    ],
    correctAnswer: 'Unidentified Flying Object',
    explanation: 'UFO = Unidentified Flying Object (Vật thể bay không xác định).'
  },
  {
    id: 'u12_vp_ext_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The immense spiral galaxy that contains our Sun, Earth, and solar system is the ______.',
    options: ['Milky Way', 'Andromeda Galaxy', 'Sombrero Galaxy', 'Triangulum Galaxy'],
    correctAnswer: 'Milky Way',
    explanation: 'Milky Way = Dải Ngân Hà.'
  },
  {
    id: 'u12_vp_ext_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'To establish a permanent human settlement on another planetary body like Mars or the Moon means to ______ it.',
    options: ['colonize', 'demolish', 'orbit', 'ignore'],
    correctAnswer: 'colonize',
    explanation: 'Colonize = Định cư / lập thuộc địa sinh sống lâu dài.'
  },
  {
    id: 'u12_vp_ext_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Dangerous energetic particles emitted by the Sun that spacecraft shields must block are cosmic ______.',
    options: ['radiation', 'steam', 'dust storms', 'moisture'],
    correctAnswer: 'radiation',
    explanation: 'Radiation = Bức xạ vũ trụ.'
  },
  {
    id: 'u12_vp_ext_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Which moon of Jupiter is considered a prime target for extraterrestrial life due to its subsurface ocean?',
    options: ['Europa', 'Titan', 'Phobos', 'Deimos'],
    correctAnswer: 'Europa',
    explanation: 'Mặt trăng Europa của Sao Mộc có đại dương nước lỏng khổng lồ bên dưới lớp vỏ băng dày.'
  },
  {
    id: 'u12_vp_ext_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'An unmanned robotic spacecraft dispatched to explore celestial bodies without a human crew is a ______.',
    options: ['space probe', 'ferry', 'monorail', 'hot air balloon'],
    correctAnswer: 'space probe',
    explanation: 'Space probe = Tàu thăm dò không gian không người lái.'
  },
  {
    id: 'u12_vp_ext_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Planet Venus is extremely hot and inhospitable because its dense atmosphere traps heat through the ______ effect.',
    options: ['greenhouse', 'cooling', 'ice age', 'soundwave'],
    correctAnswer: 'greenhouse',
    explanation: 'Hiệu ứng nhà kính cực mạnh (greenhouse effect) làm bề mặt Sao Kim nóng tới gần 470 độ C.'
  },
  {
    id: 'u12_vp_ext_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The red coloration of Mars is primarily caused by large amounts of ______ on its surface dust.',
    options: ['iron oxide (rust)', 'copper crystals', 'gold grains', 'emerald powders'],
    correctAnswer: 'iron oxide (rust)',
    explanation: 'Bề mặt Sao Hỏa đỏ rực do bụi chứa nhiều oxit sắt (rỉ sét).'
  }
];
