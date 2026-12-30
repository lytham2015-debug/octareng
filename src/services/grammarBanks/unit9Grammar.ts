import { Question } from '../../types';

export const UNIT_9_GRAMMAR_POOL: Question[] = [
  // --- MULTIPLE CHOICE ---
  {
    id: 'u9_g_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chia động từ ở thì Quá khứ tiếp diễn: "At 8:00 p.m. yesterday, a violent storm ______ (rage) across the coastal province."',
    options: ['was raging', 'is raging', 'raged', 'were raging'],
    correctAnswer: 'was raging',
    explanation: 'Thời điểm cụ thể trong quá khứ ("At 8:00 p.m. yesterday") với chủ ngữ số ít "a violent storm" -> "was raging".'
  },
  {
    id: 'u9_g_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'While the villagers ______ (sleep) soundly, the flash flood suddenly swept through the valley.',
    options: ['were sleeping', 'was sleeping', 'slept', 'are sleeping'],
    correctAnswer: 'were sleeping',
    explanation: 'Hành động đang diễn ra (chủ ngữ số nhiều "the villagers") bị hành động khác cắt ngang -> "were sleeping".'
  },
  {
    id: 'u9_g_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'We were preparing the emergency kits when the loud warning siren ______ (go) off.',
    options: ['went', 'was going', 'is going', 'were going'],
    correctAnswer: 'went',
    explanation: 'Hành động cắt ngang một hành động đang diễn ra trong quá khứ chia ở thì Quá khứ đơn ("went off").'
  },
  {
    id: 'u9_g_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'While my father was boarding up the windows, my mother ______ (pack) essential documents.',
    options: ['was packing', 'packed', 'is packing', 'were packing'],
    correctAnswer: 'was packing',
    explanation: 'Hai hành động song song cùng diễn ra trong quá khứ liên kết bằng "While" -> "was packing".'
  },
  {
    id: 'u9_g_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'What ______ you doing when the earthquake struck your neighborhood?',
    options: ['were', 'was', 'did', 'are'],
    correctAnswer: 'were',
    explanation: 'Câu hỏi thì Quá khứ tiếp diễn với chủ ngữ "you": "What were you doing when...?"'
  },
  {
    id: 'u9_g_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Rescue workers ______ (search) for trapped survivors all night long during the disaster.',
    options: ['were searching', 'was searching', 'are searching', 'searched to'],
    correctAnswer: 'were searching',
    explanation: 'Chủ ngữ số nhiều "Rescue workers" kết hợp hành động kéo dài suốt đêm trong quá khứ -> "were searching".'
  },
  {
    id: 'u9_g_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The volcano erupted while thousands of tourists ______ (visit) the national park.',
    options: ['were visiting', 'was visiting', 'visited', 'are visiting'],
    correctAnswer: 'were visiting',
    explanation: 'Chủ ngữ số nhiều "thousands of tourists" đang tham quan -> "were visiting".'
  },
  {
    id: 'u9_g_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'I ______ (not watch) the weather forecast when the power went out suddenly.',
    options: ['was not watching', 'were not watching', 'did not watching', 'am not watching'],
    correctAnswer: 'was not watching',
    explanation: 'Phủ định của Quá khứ tiếp diễn với chủ ngữ "I" -> "was not watching".'
  },
  {
    id: 'u9_g_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'When the tsunami warning was issued, the fishermen ______ (sail) back to the harbor quickly.',
    options: ['were sailing', 'was sailing', 'sailed', 'are sailing'],
    correctAnswer: 'were sailing',
    explanation: 'Hành động đang diễn ra tại thời điểm nhận cảnh báo sóng thần -> "were sailing".'
  },
  {
    id: 'u9_g_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'It ______ (rain) cats and dogs when we reached the temporary evacuation shelter.',
    options: ['was raining', 'rained', 'is raining', 'were raining'],
    correctAnswer: 'was raining',
    explanation: 'Trời đang mưa to như trút nước khi chúng tôi đến nơi trú ẩn -> "was raining".'
  },
  {
    id: 'u9_g_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'While the fire brigade was extinguishing the bushfire, medical staff ______ (treat) injured victims.',
    options: ['were treating', 'was treating', 'treated', 'are treating'],
    correctAnswer: 'were treating',
    explanation: 'Hai hành động song song trong quá khứ (chủ ngữ số nhiều "medical staff") -> "were treating".'
  },
  {
    id: 'u9_g_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai trong câu: "While we was driving home, a heavy landslide blocked the mountain pass."',
    options: ['was driving', 'home', 'blocked', 'mountain pass'],
    correctAnswer: 'was driving',
    explanation: 'Chủ ngữ "we" đi với "were driving", không dùng "was driving" -> sửa thành "were driving".'
  },
  {
    id: 'u9_g_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The children ______ (play) in the backyard when they heard a terrifying loud rumble.',
    options: ['were playing', 'was playing', 'played', 'are playing'],
    correctAnswer: 'were playing',
    explanation: 'Hành động đang diễn ra (chủ ngữ số nhiều "The children") bị cắt ngang -> "were playing".'
  },
  {
    id: 'u9_g_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'At this exact time yesterday, heavy snow ______ (fall) across the northern alpine region.',
    options: ['was falling', 'were falling', 'fell', 'is falling'],
    correctAnswer: 'was falling',
    explanation: 'Thời điểm xác định trong quá khứ với chủ ngữ không đếm được "heavy snow" -> "was falling".'
  },
  {
    id: 'u9_g_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The emergency broadcast interrupted the radio program while we ______ (listen) to music.',
    options: ['were listening', 'was listening', 'listened', 'are listening'],
    correctAnswer: 'were listening',
    explanation: 'Hành động đang diễn ra sau "while" với chủ ngữ "we" -> "were listening".'
  },
  {
    id: 'u9_g_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Which sentence correctly combines past simple and past continuous?',
    options: [
      'While the storm was hitting the town, the power went out.',
      'While the storm was hitting the town, the power was gone out.',
      'When the storm hitting the town, the power went out.',
      'While the storm hit the town, the power was going out.'
    ],
    correctAnswer: 'While the storm was hitting the town, the power went out.',
    explanation: 'Cấu trúc chuẩn: While + Quá khứ tiếp diễn (hành động nền), Quá khứ đơn (hành động cắt ngang).'
  },
  {
    id: 'u9_g_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The river water level ______ (rise) rapidly throughout the night.',
    options: ['was rising', 'were rising', 'is rising', 'rose to'],
    correctAnswer: 'was rising',
    explanation: 'Mực nước sông đang dâng cao trong suốt đêm (chủ ngữ số ít) -> "was rising".'
  },
  {
    id: 'u9_g_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'What ______ the doctor doing when the hospital generator broke down?',
    options: ['was', 'were', 'did', 'is'],
    correctAnswer: 'was',
    explanation: 'Chủ ngữ số ít "the doctor" đi với "was": "What was the doctor doing...?"'
  },
  {
    id: 'u9_g_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'We ______ (huddle) together in the basement while the tornado was tearing roofs off houses.',
    options: ['were huddling', 'was huddling', 'are huddling', 'huddled to'],
    correctAnswer: 'were huddling',
    explanation: 'Hành động đồng thời diễn ra trong quá khứ với chủ ngữ "we" -> "were huddling".'
  },
  {
    id: 'u9_g_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'While the volunteers were distributing clean water bottles, the local authorities ______ (set up) temporary tents.',
    options: ['were setting up', 'was setting up', 'set up', 'are setting up'],
    correctAnswer: 'were setting up',
    explanation: 'Hành động song song (chủ ngữ số nhiều "the local authorities") -> "were setting up".'
  },
  {
    id: 'u9_g_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'He ______ (study) for his geography exam when the severe tremor shook the room.',
    options: ['was studying', 'were studying', 'studied', 'is studying'],
    correctAnswer: 'was studying',
    explanation: 'Hành động đang diễn ra (chủ ngữ "he") -> "was studying".'
  },
  {
    id: 'u9_g_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The telephone lines were cut while residents ______ (try) to contact the rescue hotline.',
    options: ['were trying', 'was trying', 'tried', 'are trying'],
    correctAnswer: 'were trying',
    explanation: 'Chủ ngữ số nhiều "residents" -> "were trying".'
  },
  {
    id: 'u9_g_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai: "At 9 a.m. yesterday, the meteorological station was announce a typhoon alert."',
    options: ['was announce', 'yesterday', 'meteorological station', 'typhoon alert'],
    correctAnswer: 'was announce',
    explanation: 'Thì Quá khứ tiếp diễn phải là "was announcing", không dùng "was announce".'
  },
  {
    id: 'u9_g_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Luckily, nobody was walking near the old oak tree when the lightning ______ (strike) it.',
    options: ['struck', 'was striking', 'is striking', 'strikes'],
    correctAnswer: 'struck',
    explanation: 'Hành động sét đánh cắt ngang chia ở Quá khứ đơn (strike -> struck).'
  },
  {
    id: 'u9_g_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'At 7:30 a.m. this morning, rescue helicopters ______ (drop) food parcels over the flooded district.',
    options: ['were dropping', 'was dropping', 'dropped', 'are dropping'],
    correctAnswer: 'were dropping',
    explanation: 'Thời điểm cụ thể trong quá khứ ("At 7:30 a.m. this morning") với chủ ngữ số nhiều -> "were dropping".'
  },
  {
    id: 'u9_g_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'While the firefighters ______ (battle) the forest fire, strong winds changed direction suddenly.',
    options: ['were battling', 'was battling', 'battled', 'are battling'],
    correctAnswer: 'were battling',
    explanation: 'While + were battling (hành động đang diễn ra trong quá khứ bị cắt ngang).'
  },
  {
    id: 'u9_g_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The students ______ (not sleep) when the midnight tsunami alarm rang loudly.',
    options: ['were not sleeping', 'was not sleeping', 'did not sleeping', 'are not sleeping'],
    correctAnswer: 'were not sleeping',
    explanation: 'Chủ ngữ số nhiều "The students" ở dạng phủ định Quá khứ tiếp diễn -> "were not sleeping".'
  },
  {
    id: 'u9_g_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'What was your brother doing when the roof of the shed ______ (blow) off?',
    options: ['blew', 'was blowing', 'blows', 'is blowing'],
    correctAnswer: 'blew',
    explanation: 'Hành động cắt ngang trong mệnh đề when chia ở Quá khứ đơn (blow -> blew).'
  },
  {
    id: 'u9_g_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'While my sister was charging the flashlights, I ______ (fill) large bottles with drinking water.',
    options: ['was filling', 'filled', 'were filling', 'am filling'],
    correctAnswer: 'was filling',
    explanation: 'Hai hành động song song cùng diễn ra trong quá khứ ("While..."): "was filling".'
  },
  {
    id: 'u9_g_30',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ the residents evacuating to the community shelter when the floodwaters rose?',
    options: ['Were', 'Was', 'Did', 'Are'],
    correctAnswer: 'Were',
    explanation: 'Câu hỏi Yes/No ở thì Quá khứ tiếp diễn với chủ ngữ số nhiều "the residents" -> "Were the residents evacuating...?"'
  },
  {
    id: 'u9_g_31',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai: "When the landslide occurred, the excavator driver was cleared the rocks on the road."',
    options: ['was cleared', 'occurred', 'excavator driver', 'on the road'],
    correctAnswer: 'was cleared',
    explanation: 'Phải dùng thì Quá khứ tiếp diễn chủ động "was clearing" thay vì "was cleared".'
  },
  {
    id: 'u9_g_32',
    type: 'MULTIPLE_CHOICE',
    prompt: 'As we were walking along the riverbank, we ______ (hear) a loud rumble from the mountain.',
    options: ['heard', 'were hearing', 'was hearing', 'hear'],
    correctAnswer: 'heard',
    explanation: 'Hành động nghe thấy bất chợt cắt ngang chia ở Quá khứ đơn (hear -> heard).'
  },
  {
    id: 'u9_g_33',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The medical volunteers ______ (bandage) the injured victims while doctors were performing operations.',
    options: ['were bandaging', 'was bandaging', 'bandaged', 'are bandaging'],
    correctAnswer: 'were bandaging',
    explanation: 'Hai hành động song song diễn ra trong quá khứ liên kết bằng while: "were bandaging".'
  },
  {
    id: 'u9_g_34',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Who ______ (drive) the ambulance when it got stuck in the thick mud yesterday afternoon?',
    options: ['was driving', 'were driving', 'drove', 'is driving'],
    correctAnswer: 'was driving',
    explanation: 'Câu hỏi chủ ngữ Who với hành động đang diễn ra tại thời điểm bị mắc kẹt -> "was driving".'
  },
  {
    id: 'u9_g_35',
    type: 'MULTIPLE_CHOICE',
    prompt: 'At 10:00 p.m. last night, heavy snow ______ (fall) non-stop over the mountain pass.',
    options: ['was falling', 'were falling', 'fell', 'is falling'],
    correctAnswer: 'was falling',
    explanation: 'Thời điểm cụ thể trong quá khứ ("At 10:00 p.m. last night") với danh từ không đếm được "heavy snow" -> "was falling".'
  },

  // --- SENTENCE BUILDING (SẮP XẾP TỪ THÀNH CÂU HOÀN CHỈNH) ---
  {
    id: 'u9_g_sb_01',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'We were having dinner when the earthquake struck',
    wordsToOrder: ['dinner', 'earthquake', 'having', 'struck', 'the', 'were', 'We', 'when'],
    explanation: 'Cấu trúc kết hợp thì: We were having dinner when the earthquake struck.'
  },
  {
    id: 'u9_g_sb_02',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'While it was raining heavily the flood waters rose',
    wordsToOrder: ['flood', 'heavily', 'it', 'raining', 'rose', 'the', 'was', 'waters', 'While'],
    explanation: 'Cấu trúc: While it was raining heavily, the flood waters rose.'
  },
  {
    id: 'u9_g_sb_03',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'They were preparing emergency kits all evening yesterday',
    wordsToOrder: ['all', 'emergency', 'evening', 'kits', 'preparing', 'They', 'were', 'yesterday'],
    explanation: 'Quá khứ tiếp diễn: They were preparing emergency kits all evening yesterday.'
  },
  {
    id: 'u9_g_sb_04',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'What were you doing when the tornado hit',
    wordsToOrder: ['doing', 'hit', 'the', 'tornado', 'were', 'What', 'when', 'you'],
    explanation: 'Câu hỏi: What were you doing when the tornado hit?'
  },
  {
    id: 'u9_g_sb_05',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'Rescue teams were searching for survivors in the rubble',
    wordsToOrder: ['for', 'in', 'rubble', 'searching', 'survivors', 'teams', 'the', 'were', 'Rescue'],
    explanation: 'Cấu trúc: Rescue teams were searching for survivors in the rubble.'
  },
  {
    id: 'u9_g_sb_06',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'While father was fixing the roof mother was packing bags',
    wordsToOrder: ['bags', 'father', 'fixing', 'mother', 'packing', 'roof', 'the', 'was', 'was', 'While'],
    explanation: 'Hành động song song: While father was fixing the roof, mother was packing bags.'
  },
  {
    id: 'u9_g_sb_07',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'The strong typhoon was approaching the coastal province',
    wordsToOrder: ['approaching', 'coastal', 'province', 'strong', 'The', 'the', 'typhoon', 'was'],
    explanation: 'Quá khứ tiếp diễn: The strong typhoon was approaching the coastal province.'
  },
  {
    id: 'u9_g_sb_08',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'She was listening to news when the power went out',
    wordsToOrder: ['listening', 'news', 'out', 'power', 'She', 'the', 'to', 'was', 'went', 'when'],
    explanation: 'Cấu trúc: She was listening to news when the power went out.'
  },
  {
    id: 'u9_g_sb_09',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'People were running to safety when sirens sounded',
    wordsToOrder: ['People', 'running', 'safety', 'sirens', 'sounded', 'to', 'were', 'when'],
    explanation: 'Cấu trúc: People were running to safety when sirens sounded.'
  },
  {
    id: 'u9_g_sb_10',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'Heavy snow was falling across the mountain village',
    wordsToOrder: ['across', 'falling', 'Heavy', 'mountain', 'snow', 'the', 'village', 'was'],
    explanation: 'Cấu trúc: Heavy snow was falling across the mountain village.'
  }
];
