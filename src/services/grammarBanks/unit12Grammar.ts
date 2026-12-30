import { Question } from '../../types';

export const UNIT_12_GRAMMAR_POOL: Question[] = [
  // --- MULTIPLE CHOICE ---
  {
    id: 'u12_g_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chuyển sang câu gián tiếp: "Is there liquid water beneath the icy crust of Europa?" the student asked.',
    options: [
      'The student asked if there was liquid water beneath the icy crust of Europa.',
      'The student asked is there liquid water beneath the icy crust of Europa.',
      'The student asked whether was there liquid water beneath the icy crust of Europa.',
      'The student asked if there is liquid water beneath the icy crust of Europa.'
    ],
    correctAnswer: 'The student asked if there was liquid water beneath the icy crust of Europa.',
    explanation: 'Câu hỏi Yes/No chuyển gián tiếp: S + asked + if/whether + S + V (trật tự khẳng định, lùi thì "is" -> "was").'
  },
  {
    id: 'u12_g_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Astronomers say that there ______ (might) be primitive microscopic life on Saturn\'s moon Enceladus.',
    options: ['might', 'must to', 'should to', 'ought'],
    correctAnswer: 'might',
    explanation: 'Dùng "might + V-inf" để diễn tả khả năng phỏng đoán có thể xảy ra nhưng chưa chắc chắn 100%.'
  },
  {
    id: 'u12_g_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tom asked me, "What do aliens look like in science fiction films?"',
    options: [
      'Tom asked me what aliens looked like in science fiction films.',
      'Tom asked me what did aliens look like in science fiction films.',
      'Tom asked me what aliens look like in science fiction films.',
      'Tom asked me if what aliens looked like in science fiction films.'
    ],
    correctAnswer: 'Tom asked me what aliens looked like in science fiction films.',
    explanation: 'Câu hỏi Wh-questions: S + asked + O + Wh-word + S + V(quá khứ đơn "looked"), bỏ trợ động từ "do/did".'
  },
  {
    id: 'u12_g_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Future space explorers ______ find signs of past microbial life on the Martian surface.',
    options: ['may', 'should to', 'mustn\'t', 'ought to not'],
    correctAnswer: 'may',
    explanation: '"may + V-inf" diễn tả khả năng có thể xảy ra trong tương lai.'
  },
  {
    id: 'u12_g_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The young boy asked the astronaut ______ he had ever seen a flying UFO in outer space.',
    options: ['if', 'that', 'what', 'which'],
    correctAnswer: 'if',
    explanation: 'Tường thuật câu hỏi Yes/No dùng liên từ "if" hoặc "whether".'
  },
  {
    id: 'u12_g_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'She asked her teacher how long a spacecraft ______ (take) to reach Mars.',
    options: ['took', 'takes', 'take', 'did take'],
    correctAnswer: 'took',
    explanation: 'Lùi thì Hiện tại đơn thành Quá khứ đơn ("take" -> "took") với trật tự câu khẳng định.'
  },
  {
    id: 'u12_g_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Scientists believe that advanced civilizations ______ exist in distant galaxies across the universe.',
    options: ['might', 'ought', 'have', 'need to'],
    correctAnswer: 'might',
    explanation: 'Phỏng đoán khả năng tồn tại của nền văn minh ngoài vũ trụ -> dùng "might".'
  },
  {
    id: 'u12_g_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'He asked me, "Why do planets orbit around the Sun?"',
    options: [
      'He asked me why planets orbited around the Sun.',
      'He asked me why did planets orbit around the Sun.',
      'He asked me that why planets orbited around the Sun.',
      'He asked me if why planets orbited around the Sun.'
    ],
    correctAnswer: 'He asked me why planets orbited around the Sun.',
    explanation: 'Tường thuật câu hỏi Wh-: S + asked + O + Why + S + V(lùi thì).'
  },
  {
    id: 'u12_g_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The robotic rover ______ detect traces of methane gas in the Martian atmosphere next week.',
    options: ['may', 'can to', 'must to', 'should to'],
    correctAnswer: 'may',
    explanation: 'Động từ khuyết thiếu "may + V-inf" diễn tả khả năng.'
  },
  {
    id: 'u12_g_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'She asked her father ______ humans could breathe freely on exoplanet atmospheres.',
    options: ['whether', 'that', 'what', 'which'],
    correctAnswer: 'whether',
    explanation: 'Tường thuật câu hỏi Yes/No dùng "whether" (liệu rằng con người có thể thở được không).'
  },
  {
    id: 'u12_g_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'They asked the tour guide where they ______ (can) observe the meteor shower clearly.',
    options: ['could', 'can', 'can to', 'are able'],
    correctAnswer: 'could',
    explanation: 'Lùi "can" thành "could" trong câu tường thuật.'
  },
  {
    id: 'u12_g_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Be careful with this telescope lens! It ______ get scratched easily.',
    options: ['might', 'ought', 'should to', 'mustn\'t to'],
    correctAnswer: 'might',
    explanation: 'Khả năng có thể bị trầy xước -> "might get scratched".'
  },
  {
    id: 'u12_g_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai: "She asked me what was my favorite constellation in the night sky."',
    options: ['what was my favorite', 'asked me', 'constellation', 'in the night sky'],
    correctAnswer: 'what was my favorite',
    explanation: 'Trong câu gián tiếp phải dùng trật tự khẳng định (S + V): sửa "what was my favorite constellation" -> "what my favorite constellation was".'
  },
  {
    id: 'u12_g_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The reporter asked the researcher, "Will astronauts build permanent habitats on Mars by 2040?"',
    options: [
      'The reporter asked the researcher if astronauts would build permanent habitats on Mars by 2040.',
      'The reporter asked the researcher will astronauts build permanent habitats on Mars by 2040.',
      'The reporter asked the researcher whether astronauts will build permanent habitats on Mars by 2040.',
      'The reporter asked the researcher that astronauts would build permanent habitats on Mars by 2040.'
    ],
    correctAnswer: 'The reporter asked the researcher if astronauts would build permanent habitats on Mars by 2040.',
    explanation: 'Tường thuật câu hỏi Will: "if + S + would + V-inf".'
  },
  {
    id: 'u12_g_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'There ______ be unknown minerals hidden inside those deep moon craters.',
    options: ['may', 'ought', 'should to', 'have to not'],
    correctAnswer: 'may',
    explanation: '"There may be..." (Có thể có những khoáng sản chưa từng biết).'
  },
  {
    id: 'u12_g_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'David asked me where I ______ (buy) that fascinating book about extraterrestrial life.',
    options: ['had bought', 'bought to', 'have bought', 'did buy'],
    correctAnswer: 'had bought',
    explanation: 'Lùi thì Quá khứ đơn thành Quá khứ hoàn thành ("had bought") với trật tự câu trần thuật.'
  },
  {
    id: 'u12_g_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Which reported question is grammatically correct?',
    options: [
      'She asked him where he lived in the space colony.',
      'She asked him where did he live in the space colony.',
      'She asked him where he live in the space colony.',
      'She asked him if where he lived in the space colony.'
    ],
    correctAnswer: 'She asked him where he lived in the space colony.',
    explanation: 'Trật tự chuẩn: Wh-word + S + V(lùi thì), không có trợ động từ "did".'
  },
  {
    id: 'u12_g_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The space probe ______ lose connection if it enters the cosmic radiation storm zone.',
    options: ['might', 'ought', 'must to', 'shall to'],
    correctAnswer: 'might',
    explanation: '"might + V-inf" chỉ khả năng rủi ro có thể xảy ra.'
  },
  {
    id: 'u12_g_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Peter asked, "Do astronauts feel weightless inside the space station?"',
    options: [
      'Peter asked if astronauts felt weightless inside the space station.',
      'Peter asked do astronauts feel weightless inside the space station.',
      'Peter asked if did astronauts feel weightless inside the space station.',
      'Peter asked whether astronauts feel weightless inside the space station.'
    ],
    correctAnswer: 'Peter asked if astronauts felt weightless inside the space station.',
    explanation: 'Câu hỏi Yes/No -> "if astronauts felt..." (bỏ "do", lùi "feel" -> "felt").'
  },
  {
    id: 'u12_g_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Alien creatures, if they exist, ______ not look like human beings at all.',
    options: ['may', 'should to', 'mustn\'t to', 'are'],
    correctAnswer: 'may',
    explanation: 'Phỏng đoán khả năng: "may not look like..." (có thể không giống).'
  },
  {
    id: 'u12_g_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The girl asked the astronomer what the surface temperature on Venus ______ (be).',
    options: ['was', 'is', 'were', 'had be'],
    correctAnswer: 'was',
    explanation: 'Chủ ngữ số ít "the surface temperature on Venus" lùi thì thành "was".'
  },
  {
    id: 'u12_g_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai: "He asked me if could I see Jupiter through the giant observatory telescope."',
    options: ['if could I', 'Jupiter', 'through', 'observatory telescope'],
    correctAnswer: 'if could I',
    explanation: 'Trong câu gián tiếp phải đặt chủ ngữ trước động từ: sửa "if could I" thành "if I could".'
  },
  {
    id: 'u12_g_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The space agency announced that a new expedition to Titan ______ take place in 2035.',
    options: ['might', 'ought', 'have to not', 'can to'],
    correctAnswer: 'might',
    explanation: 'Dự kiến khả năng trong tương lai -> dùng "might".'
  },
  {
    id: 'u12_g_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Mai asked her classmate which planet ______ (have) the greatest number of confirmed moons.',
    options: ['had', 'has', 'having', 'did have'],
    correctAnswer: 'had',
    explanation: 'Lùi thì "have" -> "had" trong câu tường thuật gián tiếp.'
  },
  {
    id: 'u12_g_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chuyển sang câu gián tiếp: "Will humans land on Mars by 2040?" the student asked -> The student asked if humans ______ on Mars by 2040.',
    options: ['would land', 'will land', 'landed', 'had landed'],
    correctAnswer: 'would land',
    explanation: 'Will lùi thì thành would trong câu gián tiếp.'
  },
  {
    id: 'u12_g_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'He asked me: "How do astronauts sleep in zero gravity?" -> He asked me how astronauts ______ in zero gravity.',
    options: ['slept', 'sleep', 'had slept', 'did sleep'],
    correctAnswer: 'slept',
    explanation: 'Wh-question: giữ nguyên "how", chuyển sang trật tự khẳng định S + V(quá khứ) -> "astronauts slept".'
  },
  {
    id: 'u12_g_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The space agency warns that intense cosmic radiation ______ harm unprotected electronics.',
    options: ['may', 'should to', 'must to', 'ought to not'],
    correctAnswer: 'may',
    explanation: 'May diễn tả khả năng có thể xảy ra.'
  },
  {
    id: 'u12_g_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Sarah asked the guide: "Can visitors look through the main observatory telescope?" -> Sarah asked the guide if visitors ______ through the telescope.',
    options: ['could look', 'can look', 'looked', 'would look'],
    correctAnswer: 'could look',
    explanation: 'Can lùi thì thành could trong câu hỏi Yes/No gián tiếp.'
  },
  {
    id: 'u12_g_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu gián tiếp đúng: "Where is the James Webb Space Telescope located?"',
    options: [
      'She asked where the James Webb Space Telescope was located.',
      'She asked where was the James Webb Space Telescope located.',
      'She asked if where the James Webb Space Telescope is located.',
      'She asked that where the James Webb Space Telescope located.'
    ],
    correctAnswer: 'She asked where the James Webb Space Telescope was located.',
    explanation: 'Trật tự câu gián tiếp: Wh-word + S + was located.'
  },
  {
    id: 'u12_g_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Biologists believe subterranean oceans on Europa ______ harbor simple extremophile organisms.',
    options: ['might', 'ought', 'are', 'must to'],
    correctAnswer: 'might',
    explanation: 'Might + V diễn tả khả năng phỏng đoán khoa học.'
  },
  {
    id: 'u12_g_31',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nam asked me: "Do you know any constellation names in the night sky?" -> Nam asked me ______ any constellation names in the night sky.',
    options: ['whether I knew', 'did I know', 'that I knew', 'if did I know'],
    correctAnswer: 'whether I knew',
    explanation: 'Yes/No question: dùng whether/if + S + V(lùi thì "knew").'
  },
  {
    id: 'u12_g_32',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The astronomer asked the journalists what questions they ______ (have) about the newly discovered exoplanet.',
    options: ['had', 'have', 'were having', 'did have'],
    correctAnswer: 'had',
    explanation: 'Lùi thì "have" -> "had" trong câu tường thuật gián tiếp.'
  },
  {
    id: 'u12_g_33',
    type: 'MULTIPLE_CHOICE',
    prompt: 'If water ice is confirmed at the lunar south pole, it ______ be used to produce rocket propellant.',
    options: ['might', 'is to', 'ought', 'should to'],
    correctAnswer: 'might',
    explanation: 'Might diễn tả khả năng có thể thực hiện được trong tương lai.'
  },
  {
    id: 'u12_g_34',
    type: 'MULTIPLE_CHOICE',
    prompt: 'She asked: "Why does Mars appear red in the night sky?" -> She asked why Mars ______ red in the night sky.',
    options: ['appeared', 'appears', 'had appeared', 'did appear'],
    correctAnswer: 'appeared',
    explanation: 'Lùi thì hiện tại đơn "appears" -> quá khứ đơn "appeared".'
  },
  {
    id: 'u12_g_35',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The commander asked the crew whether all communications systems ______ (be) operational.',
    options: ['were', 'are', 'was', 'have been'],
    correctAnswer: 'were',
    explanation: 'Chủ ngữ số nhiều "systems" lùi thì thành "were".'
  },
  {
    id: 'u12_g_36',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Space scientists warn that solar flares ______ disrupt satellite signals orbiting Earth.',
    options: ['may', 'can to', 'must to', 'ought to not'],
    correctAnswer: 'may',
    explanation: 'May + V diễn tả khả năng có thể xảy ra do hiện tượng tự nhiên.'
  },
  {
    id: 'u12_g_37',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chuyển sang câu gián tiếp: "Have aliens ever visited our planet?" -> The boy asked if aliens ______ our planet.',
    options: ['had ever visited', 'have ever visited', 'ever visited', 'were visiting'],
    correctAnswer: 'had ever visited',
    explanation: 'Hiện tại hoàn thành "have visited" lùi thì thành "had visited".'
  },
  {
    id: 'u12_g_38',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Lan asked Peter what kind of fuel the rocket ______ (use).',
    options: ['used', 'uses', 'is using', 'did use'],
    correctAnswer: 'used',
    explanation: 'Lùi thì: used.'
  },
  {
    id: 'u12_g_39',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Under extreme space conditions, micro-organisms like tardigrades ______ survive for extended periods.',
    options: ['can / might', 'must to', 'should to', 'ought'],
    correctAnswer: 'can / might',
    explanation: 'Can / might diễn đạt khả năng sinh tồn của vi sinh vật.'
  },
  {
    id: 'u12_g_40',
    type: 'MULTIPLE_CHOICE',
    prompt: 'He asked her: "When will the next solar eclipse happen?" -> He asked her when the next solar eclipse ______.',
    options: ['would happen', 'will happen', 'happened', 'had happened'],
    correctAnswer: 'would happen',
    explanation: 'Will lùi thì thành would.'
  },

  // --- SENTENCE BUILDING (SẮP XẾP TỪ THÀNH CÂU HOÀN CHỈNH) ---
  {
    id: 'u12_g_sb_01',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tường thuật dạng câu hỏi đúng ngữ pháp:',
    correctAnswer: 'She asked if there was liquid water on Mars',
    wordsToOrder: ['asked', 'if', 'liquid', 'Mars', 'on', 'She', 'there', 'was', 'water'],
    explanation: 'Cấu trúc câu hỏi Yes/No gián tiếp: She asked if there was liquid water on Mars.'
  },
  {
    id: 'u12_g_sb_02',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'There might be alien life in distant solar systems',
    wordsToOrder: ['alien', 'be', 'distant', 'in', 'life', 'might', 'solar', 'systems', 'There'],
    explanation: 'Cấu trúc phỏng đoán: There might be alien life in distant solar systems.'
  },
  {
    id: 'u12_g_sb_03',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tường thuật dạng câu hỏi đúng ngữ pháp:',
    correctAnswer: 'He asked me what aliens looked like in movies',
    wordsToOrder: ['aliens', 'asked', 'He', 'in', 'like', 'looked', 'me', 'movies', 'what'],
    explanation: 'Cấu trúc Wh-question gián tiếp: He asked me what aliens looked like in movies.'
  },
  {
    id: 'u12_g_sb_04',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'Astronauts may find signs of ancient microscopic life',
    wordsToOrder: ['ancient', 'Astronauts', 'find', 'life', 'may', 'microscopic', 'of', 'signs'],
    explanation: 'Cấu trúc: Astronauts may find signs of ancient microscopic life.'
  },
  {
    id: 'u12_g_sb_05',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tường thuật dạng câu hỏi đúng ngữ pháp:',
    correctAnswer: 'They asked the astronomer how long the flight took',
    wordsToOrder: ['astronomer', 'flight', 'how', 'long', 'the', 'The', 'they', 'took'],
    explanation: 'Cấu trúc: They asked the astronomer how long the flight took.'
  },
  {
    id: 'u12_g_sb_06',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'Humans might build permanent cities on the moon someday',
    wordsToOrder: ['build', 'cities', 'Humans', 'might', 'moon', 'on', 'permanent', 'someday', 'the'],
    explanation: 'Cấu trúc: Humans might build permanent cities on the moon someday.'
  },
  {
    id: 'u12_g_sb_07',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tường thuật dạng câu hỏi đúng ngữ pháp:',
    correctAnswer: 'Nam asked whether astronauts could breathe without helmets',
    wordsToOrder: ['astronauts', 'breathe', 'could', 'helmets', 'Nam', 'whether', 'without'],
    explanation: 'Cấu trúc: Nam asked whether astronauts could breathe without helmets.'
  },
  {
    id: 'u12_g_sb_08',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'The telescope may detect radio signals from deep space',
    wordsToOrder: ['deep', 'detect', 'from', 'may', 'radio', 'signals', 'space', 'telescope', 'The'],
    explanation: 'Cấu trúc: The telescope may detect radio signals from deep space.'
  },
  {
    id: 'u12_g_sb_09',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tường thuật dạng câu hỏi đúng ngữ pháp:',
    correctAnswer: 'She asked why planets orbited around the bright sun',
    wordsToOrder: ['around', 'bright', 'orbited', 'planets', 'She', 'sun', 'the', 'why'],
    explanation: 'Cấu trúc: She asked why planets orbited around the bright sun.'
  },
  {
    id: 'u12_g_sb_10',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu đúng ngữ pháp:',
    correctAnswer: 'We might discover habitable planets in the near future',
    wordsToOrder: ['discover', 'future', 'habitable', 'in', 'might', 'near', 'planets', 'the', 'We'],
    explanation: 'Cấu trúc: We might discover habitable planets in the near future.'
  }
];
