import { Question } from '../../types';

export const UNIT_11_GRAMMAR_POOL: Question[] = [
  // --- MULTIPLE CHOICE ---
  {
    id: 'u11_g_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chuyển sang câu gián tiếp: "I am developing a humanoid robotic assistant," said the engineer.',
    options: [
      'The engineer said that he was developing a humanoid robotic assistant.',
      'The engineer said that he is developing a humanoid robotic assistant.',
      'The engineer said that I was developing a humanoid robotic assistant.',
      'The engineer told that he was developing a humanoid robotic assistant.'
    ],
    correctAnswer: 'The engineer said that he was developing a humanoid robotic assistant.',
    explanation: 'Quy tắc lùi thì: Hiện tại tiếp diễn "am developing" lùi thành Quá khứ tiếp diễn "was developing", đại từ "I" đổi thành "he".'
  },
  {
    id: 'u11_g_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The scientist told us that renewable solar energy ______ (replace) fossil fuels in the future.',
    options: ['would replace', 'will replace', 'replaces', 'is replacing'],
    correctAnswer: 'would replace',
    explanation: 'Trong câu tường thuật với động từ dẫn ở quá khứ ("told us that"), "will" phải lùi thì thành "would".'
  },
  {
    id: 'u11_g_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Mark said: "I can operate this 3D biomedical printer by myself."',
    options: [
      'Mark said that he could operate that 3D biomedical printer by himself.',
      'Mark said that he can operate this 3D biomedical printer by himself.',
      'Mark said that I could operate that 3D biomedical printer by myself.',
      'Mark told that he could operate this 3D biomedical printer by himself.'
    ],
    correctAnswer: 'Mark said that he could operate that 3D biomedical printer by himself.',
    explanation: 'Lùi "can" -> "could", đổi "this" -> "that", đổi đại từ "I/myself" -> "he/himself".'
  },
  {
    id: 'u11_g_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'She told me that she ______ (not understand) how the nanotechnology sensor worked.',
    options: ['didn\'t understand', 'doesn\'t understand', 'had not understand', 'won\'t understand'],
    correctAnswer: 'didn\'t understand',
    explanation: 'Hiện tại đơn chuyển sang quá khứ đơn trong câu tường thuật -> "didn\'t understand".'
  },
  {
    id: 'u11_g_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The professor said that the lab experiment ______ (finish) the day before.',
    options: ['had finished', 'finished to', 'has finished', 'finishes'],
    correctAnswer: 'had finished',
    explanation: 'Trạng từ "the day before" (gốc là "yesterday") trong câu gián tiếp đi với thì Quá khứ hoàn thành ("had finished").'
  },
  {
    id: 'u11_g_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'He said to me, "I will submit my scientific research project tomorrow."',
    options: [
      'He told me that he would submit his scientific research project the next day.',
      'He said me that he would submit his scientific research project tomorrow.',
      'He told to me that he will submit his scientific research project the next day.',
      'He told me that I would submit my scientific research project the next day.'
    ],
    correctAnswer: 'He told me that he would submit his scientific research project the next day.',
    explanation: '"said to me" -> "told me", "will" -> "would", "my" -> "his", "tomorrow" -> "the next day".'
  },
  {
    id: 'u11_g_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'They said that they ______ (test) the driverless electric bus at that moment.',
    options: ['were testing', 'are testing', 'tested', 'have tested'],
    correctAnswer: 'were testing',
    explanation: '"at that moment" (chuyển từ "now") đi với Quá khứ tiếp diễn -> "were testing".'
  },
  {
    id: 'u11_g_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn từ biến đổi tương đương trong câu tường thuật: "now" chuyển thành ______.',
    options: ['then', 'there', 'that', 'ago'],
    correctAnswer: 'then',
    explanation: 'Quy tắc chuyển trạng từ thời gian trong câu gián tiếp: "now" -> "then" (hoặc "at that moment").'
  },
  {
    id: 'u11_g_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Dr. John said that he ______ (discover) a new antibiotic formula during his expedition.',
    options: ['had discovered', 'discovers', 'has discovered', 'is discovering'],
    correctAnswer: 'had discovered',
    explanation: 'Hành động trong quá khứ khi tường thuật lại lùi về Quá khứ hoàn thành -> "had discovered".'
  },
  {
    id: 'u11_g_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The teacher said that water ______ (boil) at 100 degrees Celsius.',
    options: ['boils', 'boiled', 'would boil', 'is boiling'],
    correctAnswer: 'boils',
    explanation: 'Đối với sự thật hiển nhiên, chân lý khoa học, ta KHÔNG lùi thì trong câu tường thuật -> giữ nguyên "boils".'
  },
  {
    id: 'u11_g_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trong câu gián tiếp, trạng từ "here" chuyển đổi thành ______.',
    options: ['there', 'that', 'then', 'hereby'],
    correctAnswer: 'there',
    explanation: 'Quy tắc chuyển trạng từ nơi chốn: "here" -> "there".'
  },
  {
    id: 'u11_g_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The technician said, "These microchips are manufactured in Vietnam."',
    options: [
      'The technician said that those microchips were manufactured in Vietnam.',
      'The technician said that these microchips were manufactured in Vietnam.',
      'The technician said that those microchips are manufactured in Vietnam.',
      'The technician told that those microchips was manufactured in Vietnam.'
    ],
    correctAnswer: 'The technician said that those microchips were manufactured in Vietnam.',
    explanation: 'Đổi "these" -> "those", lùi thì "are" -> "were".'
  },
  {
    id: 'u11_g_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Helen told her brother that she ______ (want) to become an aerospace engineer.',
    options: ['wanted', 'wants', 'is wanting', 'will want'],
    correctAnswer: 'wanted',
    explanation: 'Lùi thì Hiện tại đơn thành Quá khứ đơn -> "wanted".'
  },
  {
    id: 'u11_g_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai: "The inventor told that his new solar panel could generate clean power 24/7."',
    options: ['told that', 'solar panel', 'could generate', '24/7'],
    correctAnswer: 'told that',
    explanation: 'Động từ "tell" bắt buộc phải có tân ngữ chỉ người ("told me/us that"), hoặc dùng "said that".'
  },
  {
    id: 'u11_g_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Our teacher told us that we ______ (must) wear safety goggles in the chemistry laboratory.',
    options: ['had to', 'must to', 'have to', 'should have'],
    correctAnswer: 'had to',
    explanation: 'Trong câu tường thuật, "must" (bắt buộc) thường được lùi thành "had to".'
  },
  {
    id: 'u11_g_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Lan said, "I have never seen such a sophisticated AI robot before."',
    options: [
      'Lan said that she had never seen such a sophisticated AI robot before.',
      'Lan said that she has never seen such a sophisticated AI robot before.',
      'Lan told that she had never seen such a sophisticated AI robot before.',
      'Lan said that I had never seen such a sophisticated AI robot before.'
    ],
    correctAnswer: 'Lan said that she had never seen such a sophisticated AI robot before.',
    explanation: 'Hiện tại hoàn thành "have never seen" lùi thành Quá khứ hoàn thành "had never seen", đổi "I" -> "she".'
  },
  {
    id: 'u11_g_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trong câu gián tiếp, cụm từ "next week" chuyển thành ______.',
    options: ['the following week', 'the week before', 'that week ago', 'last week'],
    correctAnswer: 'the following week',
    explanation: '"next week" chuyển thành "the following week" hoặc "the next week".'
  },
  {
    id: 'u11_g_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'He said that his team ______ (work) on quantum computing algorithms at that time.',
    options: ['was working', 'is working', 'works', 'worked to'],
    correctAnswer: 'was working',
    explanation: 'Tại thời điểm đó ("at that time"), chủ ngữ "his team" dùng Quá khứ tiếp diễn -> "was working".'
  },
  {
    id: 'u11_g_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'She said to the audience, "Science has transformed human life."',
    options: [
      'She said to the audience that science had transformed human life.',
      'She told the audience that science has transformed human life.',
      'She said the audience that science had transformed human life.',
      'She told to the audience that science had transformed human life.'
    ],
    correctAnswer: 'She said to the audience that science had transformed human life.',
    explanation: 'Hiện tại hoàn thành "has transformed" lùi thì thành "had transformed".'
  },
  {
    id: 'u11_g_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'My father told me that he ______ (buy) a smart home monitoring system the following month.',
    options: ['would buy', 'will buy', 'bought', 'buys'],
    correctAnswer: 'would buy',
    explanation: '"the following month" chỉ tương lai trong câu gián tiếp đi với "would + V-inf" -> "would buy".'
  },
  {
    id: 'u11_g_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trong câu gián tiếp, đại từ chỉ định "this" chuyển thành ______.',
    options: ['that', 'these', 'those', 'it'],
    correctAnswer: 'that',
    explanation: 'Quy tắc: "this" -> "that".'
  },
  {
    id: 'u11_g_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'They reported that the space rover ______ (land) safely on the red planet.',
    options: ['had landed', 'has landed', 'lands', 'is landing'],
    correctAnswer: 'had landed',
    explanation: 'Hành động đã hoàn tất trong quá khứ khi tường thuật lại dùng Quá khứ hoàn thành -> "had landed".'
  },
  {
    id: 'u11_g_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai: "Nam said that he will present his science innovation project tomorrow."',
    options: ['will present', 'said that', 'innovation project', 'tomorrow'],
    correctAnswer: 'will present',
    explanation: 'Trong câu gián tiếp, "will present" phải đổi thành "would present" và "tomorrow" thành "the next day".'
  },
  {
    id: 'u11_g_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The young inventor said that he ______ (create) the solar water purifier by himself.',
    options: ['had created', 'creates', 'is creating', 'will create'],
    correctAnswer: 'had created',
    explanation: 'Lùi thì từ quá khứ đơn sang quá khứ hoàn thành -> "had created".'
  },
  {
    id: 'u11_g_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chuyển sang câu gián tiếp: "We must finish this biotechnology report tonight," Mai said.',
    options: [
      'Mai said that they had to finish that biotechnology report that night.',
      'Mai said that they must finish this biotechnology report tonight.',
      'Mai told that they had to finish that biotechnology report tonight.',
      'Mai said that we had to finish that biotechnology report that night.'
    ],
    correctAnswer: 'Mai said that they had to finish that biotechnology report that night.',
    explanation: '"must" -> "had to", "this" -> "that", "tonight" -> "that night", "we" -> "they".'
  },
  {
    id: 'u11_g_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The doctor told the patient that the nanomedicine ______ (work) effectively.',
    options: ['was working', 'is working', 'works', 'will work'],
    correctAnswer: 'was working',
    explanation: 'Hiện tại tiếp diễn lùi thành Quá khứ tiếp diễn -> "was working".'
  },
  {
    id: 'u11_g_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trong câu gián tiếp, từ "here" chuyển đổi thành ______.',
    options: ['there', 'here', 'that place', 'over'],
    correctAnswer: 'there',
    explanation: '"here" chuyển thành "there" trong câu tường thuật.'
  },
  {
    id: 'u11_g_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'He said to me: "I don\'t know how to program this humanoid robot."',
    options: [
      'He told me that he didn\'t know how to program that humanoid robot.',
      'He told to me that he didn\'t know how to program that humanoid robot.',
      'He said me that he doesn\'t know how to program that humanoid robot.',
      'He told me that I didn\'t know how to program this humanoid robot.'
    ],
    correctAnswer: 'He told me that he didn\'t know how to program that humanoid robot.',
    explanation: 'said to me -> told me, don\'t know -> didn\'t know, this -> that.'
  },
  {
    id: 'u11_g_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The teacher said that water ______ at 100 degrees Celsius. (Chân lý khoa học)',
    options: ['boils', 'boiled', 'had boiled', 'would boil'],
    correctAnswer: 'boils',
    explanation: 'Sự thật khoa học hiển nhiên giữ nguyên thì Hiện tại đơn -> "boils".'
  },
  {
    id: 'u11_g_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Phong said: "My father is installing rooftop solar panels now."',
    options: [
      'Phong said that his father was installing rooftop solar panels then.',
      'Phong said that his father is installing rooftop solar panels now.',
      'Phong told that his father was installing rooftop solar panels then.',
      'Phong said that my father was installing rooftop solar panels then.'
    ],
    correctAnswer: 'Phong said that his father was installing rooftop solar panels then.',
    explanation: 'is installing -> was installing, now -> then, my father -> his father.'
  },
  {
    id: 'u11_g_31',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trong câu gián tiếp, cụm từ "two days ago" chuyển thành ______.',
    options: ['two days before', 'two days after', 'next two days', 'then two days'],
    correctAnswer: 'two days before',
    explanation: '"ago" chuyển thành "before".'
  },
  {
    id: 'u11_g_32',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The astronomer told reporters that the space telescope ______ (discover) three new exoplanets.',
    options: ['had discovered', 'discovers', 'has discovered', 'is discovering'],
    correctAnswer: 'had discovered',
    explanation: 'Hành động đã hoàn thành trong quá khứ khi tường thuật dùng Quá khứ hoàn thành ("had discovered").'
  },
  {
    id: 'u11_g_33',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tom said: "I can fly this surveillance drone easily."',
    options: [
      'Tom said that he could fly that surveillance drone easily.',
      'Tom said that he can fly this surveillance drone easily.',
      'Tom told that he could fly that surveillance drone easily.',
      'Tom said that I could fly that surveillance drone easily.'
    ],
    correctAnswer: 'Tom said that he could fly that surveillance drone easily.',
    explanation: 'can -> could, this -> that, I -> he.'
  },
  {
    id: 'u11_g_34',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trong câu gián tiếp, từ "these" đổi thành ______.',
    options: ['those', 'that', 'this', 'them'],
    correctAnswer: 'those',
    explanation: '"these" chuyển thành "those" trong câu tường thuật.'
  },
  {
    id: 'u11_g_35',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The robotics engineer said that the assembly line ______ (operate) 24 hours a day without stopping.',
    options: ['operated', 'operates', 'had operate', 'will operate'],
    correctAnswer: 'operated',
    explanation: 'Hiện tại đơn lùi thành Quá khứ đơn ("operated").'
  },
  {
    id: 'u11_g_36',
    type: 'MULTIPLE_CHOICE',
    prompt: 'She told me that she ______ (not receive) the digital confirmation email the day before.',
    options: ['had not received', 'has not received', 'does not receive', 'will not receive'],
    correctAnswer: 'had not received',
    explanation: '"the day before" đi với thì Quá khứ hoàn thành ("had not received").'
  },
  {
    id: 'u11_g_37',
    type: 'MULTIPLE_CHOICE',
    prompt: 'David said: "We may build a Martian research outpost by 2040."',
    options: [
      'David said that they might build a Martian research outpost by 2040.',
      'David said that they may build a Martian research outpost by 2040.',
      'David told that we might build a Martian research outpost by 2040.',
      'David said that they would may build a Martian research outpost by 2040.'
    ],
    correctAnswer: 'David said that they might build a Martian research outpost by 2040.',
    explanation: 'Modal verb "may" lùi thành "might", "we" -> "they".'
  },
  {
    id: 'u11_g_38',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The instructor told us that modern microchips ______ (be) made of pure silicon.',
    options: ['were', 'are', 'had been', 'will be'],
    correctAnswer: 'were',
    explanation: 'Hiện tại đơn "are" lùi thì thành quá khứ đơn "were".'
  },
  {
    id: 'u11_g_39',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chuyển sang câu gián tiếp: "I will invent a green energy device," Nam said. -> Nam said that ______ a green energy device.',
    options: [
      'he would invent',
      'he will invent',
      'I would invent',
      'he invented'
    ],
    correctAnswer: 'he would invent',
    explanation: '"will" lùi thành "would", "I" đổi thành "he".'
  },

  // --- SENTENCE BUILDING (SẮP XẾP TỪ THÀNH CÂU HOÀN CHỈNH) ---
  {
    id: 'u11_g_sb_01',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tường thuật đúng ngữ pháp:',
    correctAnswer: 'The scientist said that he was developing a new robot',
    wordsToOrder: ['a', 'developing', 'he', 'new', 'robot', 'said', 'scientist', 'that', 'The', 'was'],
    explanation: 'Cấu trúc câu tường thuật: The scientist said that he was developing a new robot.'
  },
  {
    id: 'u11_g_sb_02',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tường thuật đúng ngữ pháp:',
    correctAnswer: 'She told me that she could operate that 3D printer',
    wordsToOrder: ['could', 'me', 'operate', 'printer', 'she', 'She', 'that', 'that', 'told', '3D'],
    explanation: 'Cấu trúc: She told me that she could operate that 3D printer.'
  },
  {
    id: 'u11_g_sb_03',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tường thuật đúng ngữ pháp:',
    correctAnswer: 'He said that AI would transform education in the future',
    wordsToOrder: ['AI', 'education', 'future', 'He', 'in', 'said', 'that', 'the', 'transform', 'would'],
    explanation: 'Cấu trúc: He said that AI would transform education in the future.'
  },
  {
    id: 'u11_g_sb_04',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tường thuật đúng ngữ pháp:',
    correctAnswer: 'They said that they had finished the science experiment',
    wordsToOrder: ['experiment', 'finished', 'had', 'said', 'science', 'that', 'the', 'they', 'They'],
    explanation: 'Cấu trúc: They said that they had finished the science experiment.'
  },
  {
    id: 'u11_g_sb_05',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tường thuật đúng ngữ pháp:',
    correctAnswer: 'The teacher told us that the earth revolves around the sun',
    wordsToOrder: ['around', 'earth', 'revolves', 'sun', 'teacher', 'that', 'The', 'the', 'the', 'told', 'us'],
    explanation: 'Chân lý khoa học giữ nguyên thì: The teacher told us that the earth revolves around the sun.'
  },
  {
    id: 'u11_g_sb_06',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tường thuật đúng ngữ pháp:',
    correctAnswer: 'Nam told me that he was testing a new application',
    wordsToOrder: ['a', 'application', 'he', 'me', 'Nam', 'new', 'testing', 'that', 'told', 'was'],
    explanation: 'Cấu trúc: Nam told me that he was testing a new application.'
  },
  {
    id: 'u11_g_sb_07',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tường thuật đúng ngữ pháp:',
    correctAnswer: 'She said that she had bought a smart tablet the day before',
    wordsToOrder: ['a', 'before', 'bought', 'day', 'had', 'said', 'she', 'She', 'smart', 'tablet', 'that', 'the'],
    explanation: 'Cấu trúc: She said that she had bought a smart tablet the day before.'
  },
  {
    id: 'u11_g_sb_08',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tường thuật đúng ngữ pháp:',
    correctAnswer: 'The engineers reported that the system worked perfectly',
    wordsToOrder: ['engineers', 'perfectly', 'reported', 'system', 'that', 'The', 'the', 'worked'],
    explanation: 'Cấu trúc: The engineers reported that the system worked perfectly.'
  },
  {
    id: 'u11_g_sb_09',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tường thuật đúng ngữ pháp:',
    correctAnswer: 'He told his mother that he wanted to study biotechnology',
    wordsToOrder: ['biotechnology', 'He', 'his', 'mother', 'study', 'that', 'to', 'told', 'wanted'],
    explanation: 'Cấu trúc: He told his mother that he wanted to study biotechnology.'
  },
  {
    id: 'u11_g_sb_10',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu tường thuật đúng ngữ pháp:',
    correctAnswer: 'They said that those inventions would benefit human society',
    wordsToOrder: ['benefit', 'human', 'inventions', 'said', 'society', 'that', 'They', 'those', 'would'],
    explanation: 'Cấu trúc: They said that those inventions would benefit human society.'
  }
];
