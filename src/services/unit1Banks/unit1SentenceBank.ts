import { Question } from '../../types';

export const UNIT_1_SENTENCE_POOL: Question[] = [
  {
    id: 'u1_s_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn dạng đúng của động từ: "My sister prefers ______ (read) comic books to ______ (watch) cartoon movies."',
    options: ['reading / watching', 'read / watch', 'to read / watch', 'reading / watch'],
    correctAnswer: 'reading / watching',
    explanation: 'Cấu trúc: prefer + V-ing + TO + V-ing -> reading / watching.'
  },
  {
    id: 'u1_s_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hoàn thành câu: "We are keen ______ joining the school photography and DIY craft club."',
    options: ['on', 'in', 'at', 'about'],
    correctAnswer: 'on',
    explanation: 'Cụm tính từ đi với giới từ: be keen on + V-ing (hăng hái, đam mê việc gì).'
  },
  {
    id: 'u1_s_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn dạng đúng của động từ: "Does your younger brother fancy ______ (build) Lego models?"',
    options: ['building', 'to build', 'build', 'built'],
    correctAnswer: 'building',
    explanation: 'Sau động từ fancy luôn chia ở dạng V-ing -> building.'
  },
  {
    id: 'u1_s_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền cụm từ thích hợp: "Minh is ______ on playing the guitar; he practices it every afternoon."',
    options: ['hooked', 'fond', 'interested', 'crazy'],
    correctAnswer: 'hooked',
    explanation: 'Cụm từ "be hooked on something" mang nghĩa say mê, nghiện một sở thích lành mạnh nào đó.'
  },
  {
    id: 'u1_s_05',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'She loves spending her free time in the garden',
    wordsToOrder: ['free', 'garden', 'her', 'in', 'loves', 'She', 'spending', 'the', 'time'],
    explanation: 'Cấu trúc câu: S + love + spending + time + place.'
  },
  {
    id: 'u1_s_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền giới từ thích hợp: "Are you crazy ______ making handmade paper flowers?"',
    options: ['about', 'of', 'in', 'on'],
    correctAnswer: 'about',
    explanation: 'Cấu trúc: be crazy about + V-ing (rất cuồng nhiệt, say mê làm gì).'
  },
  {
    id: 'u1_s_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn đáp án đúng: "Nam doesn\'t mind ______ (wash) his bicycle on Sundays."',
    options: ['washing', 'to wash', 'washed', 'wash'],
    correctAnswer: 'washing',
    explanation: 'Sau "mind" (ngại/phiền) dùng V-ing -> washing.'
  },
  {
    id: 'u1_s_08',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'My brother detests playing video games on sunny days',
    wordsToOrder: ['brother', 'days', 'detests', 'games', 'My', 'on', 'playing', 'sunny', 'video'],
    explanation: 'Cấu trúc: S + detest + V-ing + O + time.'
  },
  {
    id: 'u1_s_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ thích hợp: "They adore ______ delicate bead bracelets for their friends on birthdays."',
    options: ['making', 'to make', 'make', 'made'],
    correctAnswer: 'making',
    explanation: 'Sau "adore" (yêu thích tha thiết) dùng V-ing -> making.'
  },
  {
    id: 'u1_s_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn giới từ thích hợp: "My grandfather is fond ______ taking early morning walks around the lake."',
    options: ['of', 'about', 'with', 'to'],
    correctAnswer: 'of',
    explanation: 'Cấu trúc: be fond of + V-ing (rất thích làm gì).'
  },
  {
    id: 'u1_s_11',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'Teenagers should balance screen time with active outdoor hobbies',
    wordsToOrder: ['active', 'balance', 'hobbies', 'outdoor', 'screen', 'should', 'Teenagers', 'time', 'with'],
    explanation: 'Cấu trúc: S + should balance A with B.'
  },
  {
    id: 'u1_s_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "I prefer playing badminton ______ staying indoors watching television."',
    options: ['to', 'than', 'from', 'with'],
    correctAnswer: 'to',
    explanation: 'Cấu trúc: prefer V-ing + TO + V-ing.'
  },
  {
    id: 'u1_s_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn dạng đúng: "She dislikes ______ (wake) up early during school holidays."',
    options: ['waking', 'wake', 'wakes', 'woken'],
    correctAnswer: 'waking',
    explanation: 'Sau "dislike" dùng V-ing -> waking.'
  },
  {
    id: 'u1_s_14',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'Origami helps students improve their concentration and creative patience',
    wordsToOrder: ['and', 'concentration', 'creative', 'helps', 'improve', 'Origami', 'patience', 'students', 'their'],
    explanation: 'Cấu trúc: S + helps + O + V(bare) + O.'
  },
  {
    id: 'u1_s_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền cụm từ: "Don\'t be a ______ potato; get up and go jogging with us!"',
    options: ['couch', 'table', 'chair', 'bed'],
    correctAnswer: 'couch',
    explanation: 'Couch potato là thành ngữ chỉ người lười vận động.'
  },
  {
    id: 'u1_s_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn đáp án đúng: "My mother enjoys ______ (knit) wool sweaters for the whole family in winter."',
    options: ['knitting', 'knit', 'to knit', 'knitted'],
    correctAnswer: 'knitting',
    explanation: 'Sau "enjoy" dùng V-ing -> knitting.'
  },
  {
    id: 'u1_s_17',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'Do you mind showing me how to fold a paper crane',
    wordsToOrder: ['a', 'crane', 'Do', 'fold', 'how', 'me', 'mind', 'paper', 'showing', 'to', 'you'],
    explanation: 'Cấu trúc: Do you mind + V-ing + O + how to V?'
  },
  {
    id: 'u1_s_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "Peter is really ______ into skateboarding; he practices new tricks every evening."',
    options: ['into', 'on', 'at', 'with'],
    correctAnswer: 'into',
    explanation: 'Be into something = thích mê hoặc rất say mê cái gì.'
  },
  {
    id: 'u1_s_19',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'He prefers cycling in the quiet park to surfing the net',
    wordsToOrder: ['cycling', 'He', 'in', 'net', 'park', 'prefers', 'quiet', 'surfing', 'the', 'the', 'to'],
    explanation: 'Cấu trúc: S + prefers + V-ing + place + to + V-ing.'
  },
  {
    id: 'u1_s_20',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'We adore hanging out with our classmates on sunny weekends',
    wordsToOrder: ['adore', 'classmates', 'hanging', 'on', 'our', 'out', 'sunny', 'We', 'weekends', 'with'],
    explanation: 'Cấu trúc: S + adore + V-ing + with O + time.'
  },
  {
    id: 'u1_s_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn dạng đúng: "Minh hates ______ (message) friends while doing his homework."',
    options: ['messaging / to message', 'messages', 'messaged', 'message'],
    correctAnswer: 'messaging / to message',
    explanation: 'Sau "hate" có thể dùng V-ing hoặc To-V -> messaging / to message.'
  },
  {
    id: 'u1_s_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "My sister is crazy ______ collecting vintage postage stamps."',
    options: ['about', 'of', 'in', 'to'],
    correctAnswer: 'about',
    explanation: 'Be crazy about + V-ing (say mê, cuồng nhiệt).'
  },
  {
    id: 'u1_s_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn đáp án đúng: "Does his cousin like ______ (make) miniature wooden dollhouses?"',
    options: ['making', 'make', 'makes', 'made'],
    correctAnswer: 'making',
    explanation: 'Sau "like" dùng V-ing -> making.'
  },
  {
    id: 'u1_s_24',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'Outdoor sports help teenagers relieve stress and stay physically fit',
    wordsToOrder: ['and', 'fit', 'help', 'Outdoor', 'physically', 'relieve', 'sports', 'stay', 'stress', 'teenagers'],
    explanation: 'Cấu trúc: S + help + O + V(bare) and V(bare).'
  },
  {
    id: 'u1_s_25',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'She bought a colorful craft kit to make bead keychains',
    wordsToOrder: ['a', 'bead', 'bought', 'colorful', 'craft', 'keychains', 'kit', 'make', 'She', 'to'],
    explanation: 'Cấu trúc: S + V + O + to-V (mục đích).'
  },
  {
    id: 'u1_s_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền giới từ: "Our class is interested ______ participating in the charity fair."',
    options: ['in', 'on', 'at', 'about'],
    correctAnswer: 'in',
    explanation: 'Be interested in + V-ing (quan tâm, thích thú).'
  },
  {
    id: 'u1_s_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn dạng đúng: "They detest ______ (listen) to noisy music late at night."',
    options: ['listening', 'to listen', 'listens', 'listened'],
    correctAnswer: 'listening',
    explanation: 'Sau "detest" bắt buộc dùng V-ing -> listening.'
  },
  {
    id: 'u1_s_28',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'Nick is fond of practicing new skateboard tricks in the square',
    wordsToOrder: ['fond', 'in', 'is', 'new', 'Nick', 'of', 'practicing', 'skateboard', 'square', 'the', 'tricks'],
    explanation: 'Cấu trúc: S + is fond of + V-ing + O + in the square.'
  },
  {
    id: 'u1_s_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "He doesn\'t mind ______ (help) his mom water the flowers in the garden."',
    options: ['helping', 'to help', 'helps', 'helped'],
    correctAnswer: 'helping',
    explanation: 'Sau "mind" dùng V-ing -> helping.'
  },
  {
    id: 'u1_s_30',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'Doing creative crafts gives students a deep sense of accomplishment',
    wordsToOrder: ['accomplishment', 'crafts', 'creative', 'deep', 'Doing', 'gives', 'of', 'sense', 'students'],
    explanation: 'Cấu trúc: V-ing (Chủ ngữ) + gives + O + a sense of accomplishment.'
  },
  {
    id: 'u1_s_31',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn dạng đúng: "Lan adores ______ (design) her own handmade bookmarks."',
    options: ['designing', 'to design', 'design', 'designed'],
    correctAnswer: 'designing',
    explanation: 'Sau "adore" luôn dùng V-ing -> designing.'
  },
  {
    id: 'u1_s_32',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền giới từ thích hợp: "Are you keen ______ joining the school environmental club?"',
    options: ['on', 'in', 'at', 'with'],
    correctAnswer: 'on',
    explanation: 'Cấu trúc: be keen on + V-ing.'
  },
  {
    id: 'u1_s_33',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'My father prefers jogging in the morning to working out at night',
    wordsToOrder: ['at', 'father', 'in', 'jogging', 'morning', 'My', 'night', 'out', 'prefers', 'the', 'to', 'working'],
    explanation: 'Cấu trúc: prefer V-ing in the morning to V-ing at night.'
  },
  {
    id: 'u1_s_34',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn đáp án đúng: "Tom detests ______ (do) the washing-up after large family dinners."',
    options: ['doing', 'to do', 'does', 'done'],
    correctAnswer: 'doing',
    explanation: 'Sau "detest" bắt buộc là V-ing -> doing.'
  },
  {
    id: 'u1_s_35',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'She is crazy about making delicate bead necklaces for her friends',
    wordsToOrder: ['about', 'bead', 'crazy', 'delicate', 'for', 'friends', 'her', 'is', 'making', 'necklaces', 'She'],
    explanation: 'Cấu trúc: S + is crazy about + V-ing + O + for O.'
  },
  {
    id: 'u1_s_36',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn từ đúng: "My uncle is hooked ______ collecting ancient coins and stamps."',
    options: ['on', 'in', 'of', 'with'],
    correctAnswer: 'on',
    explanation: 'Cụm từ "be hooked on" nghĩa là say mê, nghiền việc gì.'
  },
  {
    id: 'u1_s_37',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ thích hợp: "Do you fancy ______ (go) to the cinema with us tonight?"',
    options: ['going', 'to go', 'go', 'went'],
    correctAnswer: 'going',
    explanation: 'Sau "fancy" dùng V-ing -> going.'
  },
  {
    id: 'u1_s_38',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'They enjoy going camping in the green countryside every summer',
    wordsToOrder: ['camping', 'countryside', 'enjoy', 'every', 'going', 'green', 'in', 'summer', 'the', 'They'],
    explanation: 'Cấu trúc: S + enjoy + going camping in the countryside + time.'
  },
  {
    id: 'u1_s_39',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn dạng đúng: "Mai dislikes ______ (eat) fast food because it is not healthy."',
    options: ['eating', 'eat', 'eaten', 'to eating'],
    correctAnswer: 'eating',
    explanation: 'Sau "dislike" dùng V-ing -> eating.'
  },
  {
    id: 'u1_s_40',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'Spending too much screen time can make people become couch potatoes',
    wordsToOrder: ['become', 'can', 'couch', 'make', 'much', 'people', 'potatoes', 'screen', 'Spending', 'time', 'too'],
    explanation: 'Cấu trúc: V-ing (chủ ngữ) + can make + O + bare infinitive.'
  },
  {
    id: 'u1_s_41',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền giới từ: "My grandmother is fond ______ planting roses in the back garden."',
    options: ['of', 'about', 'to', 'for'],
    correctAnswer: 'of',
    explanation: 'Be fond of + V-ing.'
  },
  {
    id: 'u1_s_42',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn dạng đúng: "Does he mind ______ (carry) this heavy DIY craft box upstairs?"',
    options: ['carrying', 'to carry', 'carries', 'carried'],
    correctAnswer: 'carrying',
    explanation: 'Sau "mind" dùng V-ing -> carrying.'
  },
  {
    id: 'u1_s_43',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'We love building intricate Lego castles on rainy Sunday afternoons',
    wordsToOrder: ['afternoons', 'building', 'castles', 'intricate', 'Lego', 'love', 'on', 'rainy', 'Sunday', 'We'],
    explanation: 'Cấu trúc: S + love + V-ing + O + time.'
  },
  {
    id: 'u1_s_44',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "I prefer playing football outdoors ______ sitting indoors all day."',
    options: ['to', 'than', 'from', 'as'],
    correctAnswer: 'to',
    explanation: 'Cấu trúc: prefer V-ing + TO + V-ing.'
  },
  {
    id: 'u1_s_45',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'My little brother is very keen on playing board games with me',
    wordsToOrder: ['board', 'brother', 'games', 'is', 'keen', 'little', 'me', 'My', 'on', 'playing', 'very', 'with'],
    explanation: 'Cấu trúc: S + is very keen on + V-ing + O + with O.'
  },
  {
    id: 'u1_s_46',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn dạng đúng: "She loves ______ (take) photographs of sunsets at the beach."',
    options: ['taking / to take', 'takes', 'took', 'taken'],
    correctAnswer: 'taking / to take',
    explanation: 'Sau "love" có thể dùng V-ing hoặc To-V -> taking / to take.'
  },
  {
    id: 'u1_s_47',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền giới từ: "Are your classmates interested ______ creating short stop-motion animation clips?"',
    options: ['in', 'on', 'about', 'at'],
    correctAnswer: 'in',
    explanation: 'Be interested in + V-ing.'
  },
  {
    id: 'u1_s_48',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'Doing physical exercises helps relieve mental stress and boosts energy',
    wordsToOrder: ['and', 'boosts', 'Doing', 'energy', 'exercises', 'helps', 'mental', 'physical', 'relieve', 'stress'],
    explanation: 'Cấu trúc: Doing physical exercises + helps relieve stress and boosts energy.'
  },
  {
    id: 'u1_s_49',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn đáp án đúng: "They fancy ______ (learn) how to cook traditional Vietnamese street foods."',
    options: ['learning', 'to learn', 'learn', 'learned'],
    correctAnswer: 'learning',
    explanation: 'Sau "fancy" bắt buộc dùng V-ing -> learning.'
  },
  {
    id: 'u1_s_50',
    type: 'SENTENCE_BUILDING',
    prompt: 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
    correctAnswer: 'Peter hates staying indoors when the weather is cool and breezy',
    wordsToOrder: ['and', 'breezy', 'cool', 'hates', 'indoors', 'is', 'Peter', 'staying', 'the', 'weather', 'when'],
    explanation: 'Cấu trúc: S + hates + V-ing + indoors when the weather is...'
  }
];
