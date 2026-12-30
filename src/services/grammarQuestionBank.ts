import { Question } from '../types';
import { UNIT_5_GRAMMAR_POOL } from './grammarBanks/unit5Grammar';
import { UNIT_6_GRAMMAR_POOL } from './grammarBanks/unit6Grammar';
import { UNIT_7_GRAMMAR_POOL } from './grammarBanks/unit7Grammar';
import { UNIT_8_GRAMMAR_POOL } from './grammarBanks/unit8Grammar';
import { UNIT_9_GRAMMAR_POOL } from './grammarBanks/unit9Grammar';
import { UNIT_10_GRAMMAR_POOL } from './grammarBanks/unit10Grammar';
import { UNIT_11_GRAMMAR_POOL } from './grammarBanks/unit11Grammar';
import { UNIT_12_GRAMMAR_POOL } from './grammarBanks/unit12Grammar';

export {
  UNIT_5_GRAMMAR_POOL,
  UNIT_6_GRAMMAR_POOL,
  UNIT_7_GRAMMAR_POOL,
  UNIT_8_GRAMMAR_POOL,
  UNIT_9_GRAMMAR_POOL,
  UNIT_10_GRAMMAR_POOL,
  UNIT_11_GRAMMAR_POOL,
  UNIT_12_GRAMMAR_POOL
};

export const UNIT_1_GRAMMAR_POOL: Question[] = [
  {
    id: 'u1_g_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chia dạng đúng của động từ: "My brother fancies ______ (play) video games on Sunday mornings."',
    options: ['playing', 'to play', 'play', 'plays'],
    correctAnswer: 'playing',
    explanation: 'Động từ "fancy" luôn luôn đi với danh động từ V-ing (fancy + V-ing) -> playing.'
  },
  {
    id: 'u1_g_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Lan detests ______ up early in the cold winter morning.',
    options: ['getting', 'get', 'to get', 'got'],
    correctAnswer: 'getting',
    explanation: 'Sau động từ "detest" (cực kỳ ghét) bắt buộc dùng V-ing -> getting.'
  },
  {
    id: 'u1_g_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn giới từ chính xác: "Linh is very fond ______ knitting warm woolen scarves for her family."',
    options: ['of', 'on', 'in', 'at'],
    correctAnswer: 'of',
    explanation: 'Cấu trúc chỉ sự yêu thích: be fond of + V-ing / noun (rất thích làm điều gì).'
  },
  {
    id: 'u1_g_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu viết đúng cấu trúc ngữ pháp so sánh sở thích:',
    options: [
      'Tim prefers playing badminton to playing football.',
      'Tim prefers play badminton than football.',
      'Tim prefer to play badminton to playing football.',
      'Tim prefers playing badminton than to play football.'
    ],
    correctAnswer: 'Tim prefers playing badminton to playing football.',
    explanation: 'Cấu trúc so sánh sở thích: prefer + V-ing + TO + V-ing (thích làm việc này hơn việc kia).'
  },
  {
    id: 'u1_g_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu viết đúng cấu trúc: "Do you mind ______ (help) me fold this origami crane?"',
    options: ['helping', 'to help', 'help', 'helped'],
    correctAnswer: 'helping',
    explanation: 'Cấu trúc lịch sự: Do you mind + V-ing? (Bạn có phiền làm việc gì không?).'
  },
  {
    id: 'u1_g_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền giới từ thích hợp: "We are all keen ______ joining the school cycling club."',
    options: ['on', 'in', 'about', 'of'],
    correctAnswer: 'on',
    explanation: 'Cấu trúc: be keen on + V-ing (rất hào hứng, đam mê làm việc gì).'
  },
  {
    id: 'u1_g_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn giới từ: "My younger brother is crazy ______ playing robotic games."',
    options: ['about', 'of', 'in', 'at'],
    correctAnswer: 'about',
    explanation: 'Cấu trúc: be crazy about + V-ing / noun (vô cùng mê mẩn điều gì).'
  },
  {
    id: 'u1_g_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ nào sau đây KHÔNG THỂ đi kèm trực tiếp với To-infinitive (To + V nguyên thể)?',
    options: ['fancy', 'like', 'love', 'prefer'],
    correctAnswer: 'fancy',
    explanation: '"fancy" bắt buộc đi với V-ing (fancy + V-ing), trong khi like/love/prefer có thể đi với cả V-ing hoặc to-V.'
  },
  {
    id: 'u1_g_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chia dạng đúng của động từ: "Mark doesn\'t mind ______ (wash) the dishes after family dinner."',
    options: ['washing', 'to wash', 'washed', 'wash'],
    correctAnswer: 'washing',
    explanation: 'Sau "don\'t mind / doesn\'t mind" dùng V-ing -> washing.'
  },
  {
    id: 'u1_g_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu có nghĩa tương đương với: "Lan likes making bead bracelets better than surfing the net."',
    options: [
      'Lan prefers making bead bracelets to surfing the net.',
      'Lan prefers make bead bracelets than surf the net.',
      'Lan prefers making bead bracelets than surfing the net.',
      'Lan likes making bead bracelets to surfing the net.'
    ],
    correctAnswer: 'Lan prefers making bead bracelets to surfing the net.',
    explanation: 'Cấu trúc tương đương: like V-ing better than V-ing = prefer V-ing TO V-ing.'
  },
  {
    id: 'u1_g_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền dạng động từ: "Are you into ______ (learn) how to knit wool sweaters?"',
    options: ['learning', 'to learn', 'learn', 'learned'],
    correctAnswer: 'learning',
    explanation: 'Cấu trúc: be into + V-ing (rất thích, đam mê làm điều gì).'
  },
  {
    id: 'u1_g_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu viết đúng: "Nam enjoys ______ models in his free time."',
    options: ['making', 'to make', 'make', 'makes'],
    correctAnswer: 'making',
    explanation: 'Sau động từ enjoy luôn dùng V-ing -> making.'
  },
  {
    id: 'u1_g_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền cụm từ đúng: "My uncle is hooked ______ making wooden model boats."',
    options: ['on', 'in', 'at', 'with'],
    correctAnswer: 'on',
    explanation: 'Cấu trúc: be hooked on + V-ing (say mê, nghiện làm điều gì).'
  },
  {
    id: 'u1_g_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu diễn đạt sự không thích đúng ngữ pháp:',
    options: [
      'I dislike waking up late on school days.',
      'I dislike to wake up late on school days.',
      'I dislikes waking up late on school days.',
      'I am dislike waking up late on school days.'
    ],
    correctAnswer: 'I dislike waking up late on school days.',
    explanation: 'Dislike + V-ing: I dislike waking up late...'
  },
  {
    id: 'u1_g_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn từ thích hợp: "Would you mind ______ the window for me, please?"',
    options: ['opening', 'to open', 'open', 'opened'],
    correctAnswer: 'opening',
    explanation: 'Cấu trúc lịch sự: Would you mind + V-ing? -> opening.'
  },
  {
    id: 'u1_g_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ "adore" (yêu thích tha thiết) đi với dạng nào sau đây?',
    options: ['V-ing', 'to V', 'Bare infinitive (V nguyên thể)', 'V-ed'],
    correctAnswer: 'V-ing',
    explanation: 'Động từ adore chỉ đi với danh động từ V-ing (adore + V-ing).'
  },
  {
    id: 'u1_g_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'My sister avoids ______ (eat) too much fast food because it is unhealthy.',
    options: ['eating', 'to eat', 'eat', 'eaten'],
    correctAnswer: 'eating',
    explanation: 'Động từ "avoid" (tránh) đi kèm danh động từ V-ing -> eating.'
  },
  {
    id: 'u1_g_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Quang loves ______ out with his close friends at the weekend.',
    options: ['hanging', 'hang', 'hung', 'hanged'],
    correctAnswer: 'hanging',
    explanation: 'Love + V-ing (chỉ sở thích giải trí thông thường) -> hanging out.'
  },
  {
    id: 'u1_g_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'She prefers reading comic books ______ watching short videos on TikTok.',
    options: ['to', 'than', 'more', 'as'],
    correctAnswer: 'to',
    explanation: 'Cấu trúc so sánh sở thích: prefer V-ing + TO + V-ing.'
  },
  {
    id: 'u1_g_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Do you fancy ______ (go) skateboarding with us this afternoon?',
    options: ['going', 'to go', 'go', 'goes'],
    correctAnswer: 'going',
    explanation: 'Cấu trúc: Do you fancy + V-ing? (Bạn có muốn/thích... không?).'
  },
  {
    id: 'u1_g_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tom detests ______ (do) the same repetitive homework every day.',
    options: ['doing', 'to do', 'do', 'did'],
    correctAnswer: 'doing',
    explanation: 'Động từ "detest" (cực ghét) + V-ing -> doing.'
  },
  {
    id: 'u1_g_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hoa is not keen ______ playing violent computer games.',
    options: ['on', 'of', 'in', 'with'],
    correctAnswer: 'on',
    explanation: 'Cụm từ cố định: keen on + V-ing (thích thú điều gì).'
  },
  {
    id: 'u1_g_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai trong câu: "He enjoys to build DIY model cars in his spare time."',
    options: ['to build', 'in', 'spare time', 'enjoys'],
    correctAnswer: 'to build',
    explanation: 'Động từ "enjoy" bắt buộc đi với V-ing -> sửa "to build" thành "building".'
  },
  {
    id: 'u1_g_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'My cousin is fond of ______ (bake) sweet cupcakes on Sundays.',
    options: ['baking', 'to bake', 'bake', 'bakes'],
    correctAnswer: 'baking',
    explanation: 'Cụm từ: be fond of + V-ing -> baking.'
  },
  {
    id: 'u1_g_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ nào sau đây có thể đi kèm với CẢ danh động từ (V-ing) VÀ động từ nguyên mẫu có to (to-V)?',
    options: ['love', 'fancy', 'detest', 'avoid'],
    correctAnswer: 'love',
    explanation: '"love" có thể đi cùng cả V-ing hoặc to-V (love doing / love to do), trong khi fancy/detest/avoid chỉ đi với V-ing.'
  },
  {
    id: 'u1_g_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Minh hates ______ (get) stuck in traffic jams during rush hour.',
    options: ['getting', 'get', 'to getting', 'got'],
    correctAnswer: 'getting',
    explanation: 'Hate + V-ing -> getting (ghét bị kẹt xe).'
  },
  {
    id: 'u1_g_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'They are crazy about ______ (take) photos of natural landscapes.',
    options: ['taking', 'to take', 'take', 'took'],
    correctAnswer: 'taking',
    explanation: 'Cấu trúc: crazy about + V-ing -> taking.'
  },
  {
    id: 'u1_g_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'I don\'t mind ______ (carry) these heavy grocery bags for my grandmother.',
    options: ['carrying', 'to carry', 'carry', 'carried'],
    correctAnswer: 'carrying',
    explanation: 'Don\'t mind + V-ing -> carrying (không phiền xách túi).'
  },
  {
    id: 'u1_g_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu viết đúng: "Peter prefers to cycle rather than ______ by bus."',
    options: ['travel', 'travelling', 'to travel', 'travelled'],
    correctAnswer: 'travel',
    explanation: 'Cấu trúc: prefer to V rather than V (nguyên thể) -> travel.'
  },
  {
    id: 'u1_g_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Lan is hooked on ______ (surf) the Internet for English learning materials.',
    options: ['surfing', 'to surf', 'surf', 'surfed'],
    correctAnswer: 'surfing',
    explanation: 'Cấu trúc: hooked on + V-ing -> surfing.'
  },
  {
    id: 'u1_g_31',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu viết đúng: "My mother dislikes ______ up late on chilly mornings."',
    options: ['waking', 'to wake', 'wake', 'wakes'],
    correctAnswer: 'waking',
    explanation: 'Dislike + V-ing -> waking up late.'
  },
  {
    id: 'u1_g_32',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền giới từ: "Are you interested ______ making handmade paper flowers?"',
    options: ['in', 'on', 'at', 'about'],
    correctAnswer: 'in',
    explanation: 'Cấu trúc: be interested in + V-ing / Noun (thích thú, quan tâm đến điều gì).'
  },
  {
    id: 'u1_g_33',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm từ thích hợp: "Do you fancy ______ (join) our arts and crafts club this semester?"',
    options: ['joining', 'to join', 'join', 'joined'],
    correctAnswer: 'joining',
    explanation: 'Do you fancy + V-ing? -> joining.'
  },
  {
    id: 'u1_g_34',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu đồng nghĩa với "He prefers playing chess to watching TV":',
    options: [
      'He likes playing chess better than watching TV.',
      'He likes playing chess than watching TV.',
      'He prefers play chess than watching TV.',
      'He likes to play chess to watching TV.'
    ],
    correctAnswer: 'He likes playing chess better than watching TV.',
    explanation: 'Cấu trúc tương đương: prefer V-ing to V-ing = like V-ing better than V-ing.'
  },
  {
    id: 'u1_g_35',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền dạng đúng: "She adores ______ (knit) colorful beanies for her teddy bears."',
    options: ['knitting', 'to knit', 'knit', 'knits'],
    correctAnswer: 'knitting',
    explanation: 'Adore + V-ing -> knitting.'
  },
  {
    id: 'u1_g_36',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền giới từ: "My sister is crazy ______ Korean pop music and dance."',
    options: ['about', 'of', 'in', 'with'],
    correctAnswer: 'about',
    explanation: 'Be crazy about + N/V-ing (say mê cuồng nhiệt).'
  },
  {
    id: 'u1_g_37',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn đáp án đúng: "Would you mind not ______ (make) noise while baby is sleeping?"',
    options: ['making', 'to make', 'make', 'made'],
    correctAnswer: 'making',
    explanation: 'Would you mind not + V-ing -> making.'
  },
  {
    id: 'u1_g_38',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền dạng đúng: "Phong loves ______ (build) DIY wooden airplane models."',
    options: ['building', 'build', 'builds', 'built'],
    correctAnswer: 'building',
    explanation: 'Love + V-ing (chỉ sở thích thường xuyên) -> building.'
  },
  {
    id: 'u1_g_39',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu đúng ngữ pháp: "Linh detests ______ in the hot sun."',
    options: ['skateboarding', 'to skateboard', 'skateboard', 'skateboards'],
    correctAnswer: 'skateboarding',
    explanation: 'Detest chỉ đi với V-ing -> skateboarding.'
  },
  {
    id: 'u1_g_40',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền giới từ: "My brother is keen ______ playing computer games with his friends."',
    options: ['on', 'in', 'at', 'for'],
    correctAnswer: 'on',
    explanation: 'Keen on + V-ing (hào hứng, say mê làm gì).'
  },
  {
    id: 'u1_g_41',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu viết đúng: "We enjoy ______ origami paper cranes in our spare time."',
    options: ['folding', 'to fold', 'fold', 'folds'],
    correctAnswer: 'folding',
    explanation: 'Enjoy + V-ing -> folding.'
  },
  {
    id: 'u1_g_42',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn giới từ: "Hoa is fond ______ collecting beautiful natural seashells."',
    options: ['of', 'about', 'in', 'on'],
    correctAnswer: 'of',
    explanation: 'Be fond of + V-ing.'
  },
  {
    id: 'u1_g_43',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chia dạng đúng: "Do you mind ______ (open) the door for our teacher?"',
    options: ['opening', 'to open', 'open', 'opened'],
    correctAnswer: 'opening',
    explanation: 'Do you mind + V-ing -> opening.'
  },
  {
    id: 'u1_g_44',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu viết đúng: "Nick prefers cycling outdoors ______ staying indoors all day."',
    options: ['to', 'than', 'more than', 'as'],
    correctAnswer: 'to',
    explanation: 'Prefer V-ing TO V-ing.'
  },
  {
    id: 'u1_g_45',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai trong câu: "My brother fancies to make wooden toys in his room."',
    options: ['to make', 'fancies', 'in', 'wooden'],
    correctAnswer: 'to make',
    explanation: 'Fancy đi với V-ing -> phải sửa "to make" thành "making".'
  },
  {
    id: 'u1_g_46',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền dạng đúng: "They dislike ______ (wait) in long queues at the cinema."',
    options: ['waiting', 'to wait', 'wait', 'waited'],
    correctAnswer: 'waiting',
    explanation: 'Dislike + V-ing -> waiting.'
  },
  {
    id: 'u1_g_47',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cấu trúc "be into something" có nghĩa tương đương với:',
    options: ['be keen on', 'detest', 'hate', 'be tired of'],
    correctAnswer: 'be keen on',
    explanation: 'Be into = be keen on = rất thích, hào hứng với điều gì.'
  },
  {
    id: 'u1_g_48',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền giới từ: "He is totally hooked ______ playing badminton every weekend."',
    options: ['on', 'in', 'about', 'of'],
    correctAnswer: 'on',
    explanation: 'Hooked on + V-ing (mê mẩn việc gì).'
  },
  {
    id: 'u1_g_49',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền dạng đúng: "I hate ______ (do) repetitive grammar exercises without explanations."',
    options: ['doing', 'did', 'done', 'does'],
    correctAnswer: 'doing',
    explanation: 'Hate + V-ing -> doing.'
  },
  {
    id: 'u1_g_50',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu diễn đạt đúng: "Lan likes swimming ______ than jogging."',
    options: ['better', 'more to', 'to', 'prefer'],
    correctAnswer: 'better',
    explanation: 'Like V-ing better than V-ing.'
  },
  {
    id: 'u1_g_51',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền dạng đúng: "Does your father fancy ______ (cook) seafood for the family on weekends?"',
    options: ['cooking', 'to cook', 'cook', 'cooked'],
    correctAnswer: 'cooking',
    explanation: 'Fancy + V-ing -> cooking.'
  },
  {
    id: 'u1_g_52',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền giới từ: "She is not crazy ______ playing computer games for hours."',
    options: ['about', 'on', 'with', 'for'],
    correctAnswer: 'about',
    explanation: 'Crazy about + V-ing.'
  },
  {
    id: 'u1_g_53',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu đúng: "Would you mind ______ me how to play this board game?"',
    options: ['teaching', 'to teach', 'teach', 'taught'],
    correctAnswer: 'teaching',
    explanation: 'Would you mind + V-ing -> teaching.'
  },
  {
    id: 'u1_g_54',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn động từ đi cùng danh động từ V-ing: "Tom ______ spending his summer in the countryside with his grandparents."',
    options: ['adores', 'want', 'decides', 'hopes'],
    correctAnswer: 'adores',
    explanation: 'Adore đi trực tiếp với V-ing (adores spending), trong khi want/decide/hope đi với to-V.'
  },
  {
    id: 'u1_g_55',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu viết đúng: "We prefer making bead bracelets to ______ online videos."',
    options: ['watching', 'watch', 'to watch', 'watched'],
    correctAnswer: 'watching',
    explanation: 'Prefer V-ing to V-ing -> to watching.'
  },
  {
    id: 'u1_g_56',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền dạng đúng: "Children should avoid ______ (spend) too many hours sitting in front of screens."',
    options: ['spending', 'to spend', 'spend', 'spent'],
    correctAnswer: 'spending',
    explanation: 'Avoid + V-ing -> spending.'
  },
  {
    id: 'u1_g_57',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn giới từ: "My classmate is keen ______ joining the school science project."',
    options: ['on', 'in', 'at', 'with'],
    correctAnswer: 'on',
    explanation: 'Keen on + V-ing.'
  },
  {
    id: 'u1_g_58',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền dạng đúng: "They detest ______ (clean) up the messy garage."',
    options: ['cleaning', 'to clean', 'clean', 'cleaned'],
    correctAnswer: 'cleaning',
    explanation: 'Detest + V-ing -> cleaning.'
  },
  {
    id: 'u1_g_59',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu so sánh sở thích đúng ngữ pháp:',
    options: [
      'My sister prefers drawing pictures to reading novels.',
      'My sister prefers drawing pictures than reading novels.',
      'My sister prefer draw pictures to read novels.',
      'My sister prefers draw pictures than to read novels.'
    ],
    correctAnswer: 'My sister prefers drawing pictures to reading novels.',
    explanation: 'Prefer + V-ing + TO + V-ing (chú ý chủ ngữ My sister ngôi thứ 3 số ít chia prefers).'
  },
  {
    id: 'u1_g_60',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền dạng đúng: "I don\'t fancy ______ (eat) spicy food when I have a sore throat."',
    options: ['eating', 'to eat', 'eat', 'eaten'],
    correctAnswer: 'eating',
    explanation: 'Fancy + V-ing -> eating.'
  }
];

export const UNIT_2_GRAMMAR_POOL: Question[] = [
  {
    id: 'u2_g_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chia trạng từ trong ngoặc: "Buffaloes run ______ (slowly) than horses."',
    options: ['more slowly', 'slowlier', 'slowly', 'most slowly'],
    correctAnswer: 'more slowly',
    explanation: 'Slowly là trạng từ 2 âm tiết đuôi -ly -> so sánh hơn dùng "more slowly".'
  },
  {
    id: 'u2_g_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Farmers in my village work ______ (hard) during harvest time than in the rainy season.',
    options: ['harder', 'more hard', 'more hardly', 'hardest'],
    correctAnswer: 'harder',
    explanation: 'Hard là trạng từ ngắn (1 âm tiết) -> so sánh hơn thêm đuôi -er thành "harder".'
  },
  {
    id: 'u2_g_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'A combine harvester cuts rice ______ (fast) than ten manual workers.',
    options: ['faster', 'more fast', 'more fastly', 'fastest'],
    correctAnswer: 'faster',
    explanation: 'Fast là trạng từ ngắn -> so sánh hơn là "faster".'
  },
  {
    id: 'u2_g_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'People in the countryside usually live ______ (peacefully) than people in large cities.',
    options: ['more peacefully', 'peacefullier', 'peaceful', 'most peacefully'],
    correctAnswer: 'peacefully',
    explanation: 'Peacefully là trạng từ dài đuôi -ly -> so sánh hơn dùng "more peacefully".'
  },
  {
    id: 'u2_g_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'My father drives ______ (carefully) than my elder brother.',
    options: ['more carefully', 'carefullier', 'careful', 'most carefully'],
    correctAnswer: 'more carefully',
    explanation: 'Carefully là trạng từ dài -> so sánh hơn dùng "more carefully".'
  },
  {
    id: 'u2_g_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Mai speaks English ______ (fluently) than her classmate Lan.',
    options: ['more fluently', 'fluentlier', 'more fluent', 'fluently'],
    correctAnswer: 'more fluently',
    explanation: 'Fluently là trạng từ dài -> so sánh hơn dùng "more fluently".'
  },
  {
    id: 'u2_g_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Village children can climb trees ______ (skillfully) than city children.',
    options: ['more skillfully', 'skillfullier', 'most skillfully', 'skillful'],
    correctAnswer: 'more skillfully',
    explanation: 'Skillfully là trạng từ dài -> so sánh hơn dùng "more skillfully".'
  },
  {
    id: 'u2_g_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'In the summer, the sun rises ______ (early) in the countryside than in winter.',
    options: ['earlier', 'more early', 'more earlier', 'earliest'],
    correctAnswer: 'earlier',
    explanation: 'Early là trạng từ 2 âm tiết kết thúc bằng -y -> đổi -y thành -i rồi thêm -er: "earlier".'
  },
  {
    id: 'u2_g_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'He finished the maths test ______ (well) than expected.',
    options: ['better', 'gooder', 'more well', 'best'],
    correctAnswer: 'better',
    explanation: 'Well là trạng từ bất quy tắc -> dạng so sánh hơn là "better".'
  },
  {
    id: 'u2_g_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Today the typhoon hit the coastal village ______ (badly) than yesterday.',
    options: ['worse', 'badlier', 'more badly', 'worst'],
    correctAnswer: 'worse',
    explanation: 'Badly là trạng từ bất quy tắc -> dạng so sánh hơn là "worse".'
  },
  {
    id: 'u2_g_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Modern tractors plough the fields ______ (easily) than traditional water buffaloes.',
    options: ['more easily', 'easier', 'easielier', 'most easily'],
    correctAnswer: 'more easily',
    explanation: 'Easily là trạng từ dài kết thúc bằng -ly -> so sánh hơn dùng "more easily".'
  },
  {
    id: 'u2_g_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Can you speak ______ (quietly), please? The baby is sleeping in the next room.',
    options: ['more quietly', 'quietlier', 'quietly', 'most quietly'],
    correctAnswer: 'more quietly',
    explanation: 'Quietly là trạng từ dài -> so sánh hơn dùng "more quietly".'
  },
  {
    id: 'u2_g_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai trong câu: "My grandfather walks more fast than my grandmother."',
    options: ['more fast', 'walks', 'than', 'my grandmother'],
    correctAnswer: 'more fast',
    explanation: 'Fast là trạng từ ngắn -> so sánh hơn là "faster", không dùng "more fast".'
  },
  {
    id: 'u2_g_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Villagers welcome visitors ______ (hospitably) than city people.',
    options: ['more hospitably', 'hospitablier', 'hospitable', 'most hospitably'],
    correctAnswer: 'more hospitably',
    explanation: 'Hospitably là trạng từ dài -> so sánh hơn dùng "more hospitably".'
  },
  {
    id: 'u2_g_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'She sings ______ (beautifully) than anyone else in the school choir.',
    options: ['more beautifully', 'beautifullier', 'beautiful', 'most beautifully'],
    correctAnswer: 'more beautifully',
    explanation: 'Beautifully là trạng từ dài -> so sánh hơn dùng "more beautifully".'
  },
  {
    id: 'u2_g_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Farmers have to wake up ______ (early) than office workers in the city.',
    options: ['earlier', 'more early', 'early', 'earliest'],
    correctAnswer: 'earlier',
    explanation: 'Early -> so sánh hơn là "earlier".'
  },
  {
    id: 'u2_g_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nam did the assignment ______ (carelessly) than his friends, so he got a lower mark.',
    options: ['more carelessly', 'carelesslier', 'carelessly', 'careless'],
    correctAnswer: 'more carelessly',
    explanation: 'Carelessly là trạng từ dài -> so sánh hơn dùng "more carelessly".'
  },
  {
    id: 'u2_g_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'During the harvest, trucks move ______ (frequently) on rural roads than usual.',
    options: ['more frequently', 'frequentlier', 'frequent', 'most frequently'],
    correctAnswer: 'more frequently',
    explanation: 'Frequently là trạng từ dài -> so sánh hơn dùng "more frequently".'
  },
  {
    id: 'u2_g_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'An eagle flies ______ (high) in the sky than a sparrow.',
    options: ['higher', 'more high', 'more highly', 'highest'],
    correctAnswer: 'higher',
    explanation: 'High là trạng từ ngắn -> so sánh hơn thêm -er thành "higher".'
  },
  {
    id: 'u2_g_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The new factory treats waste water ______ (effectively) than the old system.',
    options: ['more effectively', 'effectivelier', 'effective', 'most effectively'],
    correctAnswer: 'more effectively',
    explanation: 'Effectively là trạng từ dài -> so sánh hơn dùng "more effectively".'
  },
  {
    id: 'u2_g_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Dạng so sánh hơn của trạng từ bất quy tắc "badly" là:',
    options: ['worse', 'badlier', 'more bad', 'worst'],
    correctAnswer: 'worse',
    explanation: 'Trạng từ badly có dạng so sánh hơn đặc biệt là "worse".'
  },
  {
    id: 'u2_g_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trạng từ so sánh hơn của "late" là:',
    options: ['later', 'more late', 'more lately', 'latest'],
    correctAnswer: 'later',
    explanation: 'Late là trạng từ ngắn -> so sánh hơn là "later".'
  },
  {
    id: 'u2_g_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Local artisans weave bamboo baskets ______ (traditionally) than industrial machines.',
    options: ['more traditionally', 'traditionallier', 'traditional', 'most traditionally'],
    correctAnswer: 'more traditionally',
    explanation: 'Traditionally là trạng từ dài -> so sánh hơn dùng "more traditionally".'
  },
  {
    id: 'u2_g_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Kites soar ______ (freely) in the vast open fields of the countryside than in the city.',
    options: ['more freely', 'freelier', 'freely', 'most freely'],
    correctAnswer: 'more freely',
    explanation: 'Freely là trạng từ dài kết thúc bằng -ly -> so sánh hơn dùng "more freely".'
  },
  {
    id: 'u2_g_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu so sánh hơn đúng ngữ pháp:',
    options: [
      'Minh runs faster than his brother does.',
      'Minh runs more fast than his brother.',
      'Minh run faster than his brother does.',
      'Minh runs fastly than his brother.'
    ],
    correctAnswer: 'Minh runs faster than his brother does.',
    explanation: 'Cấu trúc chuẩn: S1 (Minh) + V (runs) + adv-er (faster) + than + S2 (his brother does).'
  },
  {
    id: 'u2_g_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'City life changes ______ (rapidly) than village life.',
    options: ['more rapidly', 'rapidlier', 'rapid', 'most rapidly'],
    correctAnswer: 'more rapidly',
    explanation: 'Rapidly là trạng từ dài -> so sánh hơn dùng "more rapidly".'
  },
  {
    id: 'u2_g_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The new combine harvester collects paddy rice ______ (efficiently) than the old machine.',
    options: ['more efficiently', 'efficientlier', 'efficient', 'most efficiently'],
    correctAnswer: 'more efficiently',
    explanation: 'Efficiently là trạng từ dài -> so sánh hơn dùng "more efficiently".'
  },
  {
    id: 'u2_g_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'They arrived at the green farm ______ (soon) than they had planned.',
    options: ['sooner', 'more soon', 'soonest', 'more sooner'],
    correctAnswer: 'sooner',
    explanation: 'Soon là trạng từ ngắn -> so sánh hơn là "sooner".'
  },
  {
    id: 'u2_g_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Duc solved the difficult puzzle ______ (quickly) than all his teammates.',
    options: ['more quickly', 'quicklier', 'quick', 'most quickly'],
    correctAnswer: 'more quickly',
    explanation: 'Quickly là trạng từ dài -> so sánh hơn dùng "more quickly".'
  },
  {
    id: 'u2_g_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'In rural areas, stars shine ______ (clearly) at night because there is little light pollution.',
    options: ['more clearly', 'clearlier', 'clear', 'most clearly'],
    correctAnswer: 'more clearly',
    explanation: 'Clearly là trạng từ dài kết thúc bằng -ly -> so sánh hơn dùng "more clearly".'
  },
  {
    id: 'u2_g_31',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Country children fly paper kites ______ (high) than children in crowded cities.',
    options: ['higher', 'more high', 'more highly', 'highest'],
    correctAnswer: 'higher',
    explanation: 'High là trạng từ ngắn -> so sánh hơn thêm -er: "higher".'
  },
  {
    id: 'u2_g_32',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The water pump irrigates the paddy field ______ (effectively) than digging manual ditches.',
    options: ['more effectively', 'effectivelier', 'effective', 'most effectively'],
    correctAnswer: 'more effectively',
    explanation: 'Effectively là trạng từ dài -> so sánh hơn dùng "more effectively".'
  },
  {
    id: 'u2_g_33',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Can you speak ______ (loudly), please? The background noise from the threshing machine is loud.',
    options: ['more loudly', 'loudlier', 'loud', 'most loudly'],
    correctAnswer: 'more loudly',
    explanation: 'Loudly là trạng từ đuôi -ly -> so sánh hơn dùng "more loudly".'
  },
  {
    id: 'u2_g_34',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nomadic riders maneuver their horses ______ (nimbly) over rocky hills.',
    options: ['more nimbly', 'nimblier', 'nimble', 'most nimbly'],
    correctAnswer: 'more nimbly',
    explanation: 'Nimbly là trạng từ dài -> so sánh hơn dùng "more nimbly".'
  },
  {
    id: 'u2_g_35',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The new concrete road allows students to cycle ______ (safely) to the commune school.',
    options: ['more safely', 'safelier', 'safe', 'most safely'],
    correctAnswer: 'more safely',
    explanation: 'Safely là trạng từ đuôi -ly -> so sánh hơn dùng "more safely".'
  }
];

export const UNIT_3_GRAMMAR_POOL: Question[] = [
  {
    id: 'u3_g_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền liên từ thích hợp: "Mai felt tired, ______ she tried her best to finish the group project on time."',
    options: ['but', 'so', 'or', 'for'],
    correctAnswer: 'but',
    explanation: 'Hai vế tương phản (mệt nhưng vẫn cố gắng) -> dùng liên từ "but".'
  },
  {
    id: 'u3_g_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'You should manage your study time wisely; ______, you will feel overwhelmed before exams.',
    options: ['otherwise', 'therefore', 'and', 'so'],
    correctAnswer: 'otherwise',
    explanation: 'Trạng từ liên kết "otherwise" mang nghĩa "nếu không thì" (chỉ kết quả tiêu cực nếu không làm điều nêu trước).'
  },
  {
    id: 'u3_g_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nam loves coding, ______ he decided to join the school robotics club.',
    options: ['so', 'but', 'or', 'yet'],
    correctAnswer: 'so',
    explanation: 'Mối quan hệ nguyên nhân - kết quả (thích lập trình nên tham gia CLB) -> dùng "so".'
  },
  {
    id: 'u3_g_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tom practiced piano every day; ______, he won the first prize in the school music contest.',
    options: ['therefore', 'otherwise', 'but', 'or'],
    correctAnswer: 'therefore',
    explanation: 'Trạng từ liên kết "therefore" = vì vậy, do đó (kết quả của vế trước).'
  },
  {
    id: 'u3_g_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'She enjoys reading books, ______ her brother prefers playing sports outdoors.',
    options: ['while', 'so', 'because', 'otherwise'],
    correctAnswer: 'while',
    explanation: '"while" nối hai vế diễn tả sự tương phản/song song (trong khi đó).'
  },
  {
    id: 'u3_g_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'You can submit your assignment via email, ______ you can hand it in directly to the teacher.',
    options: ['or', 'but', 'so', 'therefore'],
    correctAnswer: 'or',
    explanation: 'Diễn tả sự lựa chọn (hoặc gửi qua email hoặc nộp trực tiếp) -> dùng "or".'
  },
  {
    id: 'u3_g_07',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ he was nervous about the speaking test, he performed remarkably well.',
    options: ['Although', 'Because', 'Since', 'So'],
    correctAnswer: 'Although',
    explanation: '"Although" = Mặc dù (mệnh đề chỉ sự nhượng bộ/tương phản).'
  },
  {
    id: 'u3_g_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'The students stayed at home ______ the heavy storm caused severe flooding.',
    options: ['because', 'although', 'so', 'however'],
    correctAnswer: 'because',
    explanation: '"because" chỉ nguyên nhân (học sinh ở nhà vì bão lớn gây ngập lụt).'
  },
  {
    id: 'u3_g_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Lan wanted to join the arts club; ______, she was too busy with her mid-term revision.',
    options: ['however', 'therefore', 'otherwise', 'so'],
    correctAnswer: 'however',
    explanation: 'Trạng từ liên kết "however" = tuy nhiên (chỉ sự đối lập giữa hai mệnh đề độc lập).'
  },
  {
    id: 'u3_g_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'We had better leave early, ______ we will get stuck in the rush hour traffic.',
    options: ['or', 'so', 'and', 'but'],
    correctAnswer: 'or',
    explanation: '"or" = nếu không thì (chỉ hậu quả xảy ra nếu không đi sớm).'
  },
  {
    id: 'u3_g_11',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ you don\'t revise your vocabulary regularly, you won\'t get good marks on the test.',
    options: ['If', 'Although', 'Because', 'Unless'],
    correctAnswer: 'If',
    explanation: 'Mệnh đề điều kiện loại 1: "If you don\'t revise..." (Nếu bạn không ôn tập...).'
  },
  {
    id: 'u3_g_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'He didn\'t study for the exam; ______, he failed to pass it.',
    options: ['therefore', 'however', 'otherwise', 'but'],
    correctAnswer: 'therefore',
    explanation: 'Therefore = vì thế/do đó (chỉ kết quả: không học bài nên thi trượt).'
  },
  {
    id: 'u3_g_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai trong câu: "Although it rained heavily, but we still went cycling in the park."',
    options: ['but', 'rained', 'still went', 'in the park'],
    correctAnswer: 'but',
    explanation: 'Trong tiếng Anh, khi đã dùng "Although" ở đầu câu thì KHÔNG dùng "but" ở vế sau.'
  },
  {
    id: 'u3_g_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Teenagers face high expectations from parents, ______ they often suffer from stress.',
    options: ['so', 'but', 'or', 'otherwise'],
    correctAnswer: 'so',
    explanation: 'Liên từ đẳng lập "so" diễn đạt mối quan hệ kết quả.'
  },
  {
    id: 'u3_g_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'She logged into the forum ______ she wanted to ask classmates about a math question.',
    options: ['since', 'although', 'so', 'however'],
    correctAnswer: 'since',
    explanation: '"since" đồng nghĩa với "because" mang nghĩa "bởi vì".'
  },
  {
    id: 'u3_g_16',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ I finish my English homework, I will help my mother prepare dinner.',
    options: ['As soon as', 'Although', 'However', 'Therefore'],
    correctAnswer: 'As soon as',
    explanation: '"As soon as" = Ngay sau khi (mệnh đề trạng ngữ chỉ thời gian).'
  },
  {
    id: 'u3_g_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'He is not good at drawing, ______ he is very talented at playing the acoustic guitar.',
    options: ['yet', 'so', 'or', 'therefore'],
    correctAnswer: 'yet',
    explanation: 'Liên từ "yet" mang nghĩa "tuy thế, nhưng mà" (chỉ sự tương phản).'
  },
  {
    id: 'u3_g_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'You must focus on the teacher\'s explanation; ______, you will not understand this formula.',
    options: ['otherwise', 'therefore', 'and', 'so'],
    correctAnswer: 'otherwise',
    explanation: 'Otherwise = nếu không thì (chỉ cảnh báo hậu quả).'
  },
  {
    id: 'u3_g_19',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ the internet connection was unstable, the online presentation went smoothly.',
    options: ['Although', 'Because', 'Since', 'So'],
    correctAnswer: 'Although',
    explanation: '"Although" = Mặc dù đường truyền mạng chập chờn, buổi thuyết trình vẫn suôn sẻ.'
  },
  {
    id: 'u3_g_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Minh has a lot of deadlines this week; ______, he still spends 30 minutes exercising every day.',
    options: ['however', 'therefore', 'otherwise', 'so'],
    correctAnswer: 'however',
    explanation: 'Tuy Minh nhiều hạn nộp bài nhưng vẫn tập thể dục -> dùng "however" (tuy nhiên).'
  },
  {
    id: 'u3_g_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Do you want to participate in the chess tournament, ______ would you prefer the badminton match?',
    options: ['or', 'and', 'so', 'but'],
    correctAnswer: 'or',
    explanation: 'Câu hỏi lựa chọn giữa hai phương án -> dùng "or".'
  },
  {
    id: 'u3_g_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Linh felt upset ______ her best friend forgot her birthday.',
    options: ['because', 'although', 'so', 'otherwise'],
    correctAnswer: 'because',
    explanation: 'Linh buồn vì bạn thân quên sinh nhật -> "because" chỉ nguyên nhân.'
  },
  {
    id: 'u3_g_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'He didn\'t wear a warm jacket; ______, he caught a bad cold yesterday.',
    options: ['therefore', 'however', 'otherwise', 'but'],
    correctAnswer: 'therefore',
    explanation: 'Không mặc áo ấm dẫn đến kết quả bị cảm lạnh -> dùng "therefore".'
  },
  {
    id: 'u3_g_24',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ she is only 14 years old, she manages the school music fanpage very professionally.',
    options: ['Even though', 'Because', 'So', 'Therefore'],
    correctAnswer: 'Even though',
    explanation: '"Even though" = Dù cho/mặc dù (mệnh đề nhượng bộ).'
  },
  {
    id: 'u3_g_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'We were late for the club meeting ______ the school bus broke down on the way.',
    options: ['because', 'although', 'so', 'however'],
    correctAnswer: 'because',
    explanation: '"because" chỉ lý do xe buýt bị hỏng trên đường.'
  },
  {
    id: 'u3_g_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Dấu câu nào phù hợp trước và sau trạng từ liên kết "however" khi nối hai mệnh đề độc lập?',
    options: ['; however,', ', however;', '; however;', ', however,'],
    correctAnswer: '; however,',
    explanation: 'Quy tắc dấu câu chuẩn: Mệnh đề 1; however, Mệnh đề 2.'
  },
  {
    id: 'u3_g_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'She couldn\'t answer the question ______ she had missed the previous lecture.',
    options: ['as', 'although', 'so', 'otherwise'],
    correctAnswer: 'as',
    explanation: '"as" mang nghĩa nguyên nhân (= because / since).'
  },
  {
    id: 'u3_g_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hurry up, ______ you will miss the last bus to the countryside!',
    options: ['otherwise', 'therefore', 'so', 'and'],
    correctAnswer: 'otherwise',
    explanation: '"otherwise" = nếu không thì (nhanh lên, nếu không sẽ lỡ chuyến xe buýt cuối).'
  },
  {
    id: 'u3_g_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'He had a bad headache, ______ he still completed all the assigned tasks.',
    options: ['yet', 'so', 'or', 'therefore'],
    correctAnswer: 'yet',
    explanation: '"yet" = nhưng/tuy thế (nối 2 mệnh đề tương phản).'
  },
  {
    id: 'u3_g_30',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ you practise speaking English every day, your pronunciation will improve rapidly.',
    options: ['If', 'Unless', 'Although', 'Because'],
    correctAnswer: 'If',
    explanation: 'Mệnh đề điều kiện "If you practise..." (Nếu bạn luyện nói hàng ngày...).'
  },
  {
    id: 'u3_g_31',
    type: 'MULTIPLE_CHOICE',
    prompt: 'You should write down daily goals in a planner; ______, you might forget crucial project deadlines.',
    options: ['otherwise', 'therefore', 'moreover', 'although'],
    correctAnswer: 'otherwise',
    explanation: 'Otherwise = nếu không thì (cảnh báo quên hạn nộp dự án).'
  },
  {
    id: 'u3_g_32',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Linh was invited to two birthday parties, ______ she could only attend one due to her busy schedule.',
    options: ['but', 'so', 'for', 'or'],
    correctAnswer: 'but',
    explanation: 'But chỉ sự tương phản đối lập giữa lời mời và khả năng tham dự.'
  },
  {
    id: 'u3_g_33',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ he experienced extreme exam anxiety, he practiced meditation and performed with flying colors.',
    options: ['Although', 'Because', 'Since', 'So'],
    correctAnswer: 'Although',
    explanation: 'Although = Mặc dù (chỉ sự nhượng bộ).'
  },
  {
    id: 'u3_g_34',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Minh spent three hours building the robot model; ______, his team won first prize at the STEM festival.',
    options: ['therefore', 'however', 'otherwise', 'although'],
    correctAnswer: 'therefore',
    explanation: 'Therefore = Vì vậy / Do đó (chỉ kết quả xứng đáng của sự nỗ lực).'
  },
  {
    id: 'u3_g_35',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Students can consult their homeroom teacher, ______ they can book an appointment with the school counsellor.',
    options: ['or', 'so', 'but', 'because'],
    correctAnswer: 'or',
    explanation: 'Or chỉ sự lựa chọn giữa hai phương án tham vấn.'
  }
];

export const UNIT_4_GRAMMAR_POOL: Question[] = [
  {
    id: 'u4_g_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Đặt từ để hỏi: "______ ethnic groups are there in Viet Nam? - There are 54 ethnic groups."',
    options: ['How many', 'How much', 'How often', 'How far'],
    correctAnswer: 'How many',
    explanation: 'Hỏi số lượng danh từ đếm được số nhiều (ethnic groups) -> dùng "How many".'
  },
  {
    id: 'u4_g_02',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ are the most famous terraced fields located? - In Mu Cang Chai and Sa Pa.',
    options: ['Where', 'When', 'Who', 'Why'],
    correctAnswer: 'Where',
    explanation: 'Hỏi về địa điểm, nơi chốn (ở Mù Cang Chải và Sa Pa) -> dùng "Where".'
  },
  {
    id: 'u4_g_03',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ do Thai women wear on special occasions? - They wear traditional "Ao Com" and silver buttons.',
    options: ['What', 'Where', 'When', 'Why'],
    correctAnswer: 'What',
    explanation: 'Hỏi về đồ vật/trang phục (mặc cái gì) -> dùng "What".'
  },
  {
    id: 'u4_g_04',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ holds the Ooc Om Bok festival every year? - The Khmer people in the Mekong Delta.',
    options: ['Who', 'What', 'Where', 'When'],
    correctAnswer: 'Who',
    explanation: 'Hỏi chủ thể/người tổ chức (người Khmer) -> dùng "Who".'
  },
  {
    id: 'u4_g_05',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ is the communal Rong house built so tall and magnificent? - Because it is the cultural heart of the village.',
    options: ['Why', 'How', 'Where', 'When'],
    correctAnswer: 'Why',
    explanation: 'Câu trả lời bắt đầu bằng "Because..." (chỉ lý do) -> câu hỏi dùng "Why".'
  },
  {
    id: 'u4_g_06',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ often do ethnic villagers hold the spring market festival? - Once a year.',
    options: ['How', 'What', 'Where', 'Which'],
    correctAnswer: 'How',
    explanation: 'Cụm từ hỏi tần suất: "How often" (Bao lâu một lần - Mỗi năm một lần).'
  },
  {
    id: 'u4_g_07',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ ethnic group has the largest population in Viet Nam? - The Kinh (Viet) people.',
    options: ['Which', 'Where', 'How', 'When'],
    correctAnswer: 'Which',
    explanation: 'Hỏi lựa chọn trong một nhóm hữu hạn các dân tộc -> dùng "Which ethnic group".'
  },
  {
    id: 'u4_g_08',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ do mountainous ethnic groups build stilt houses? - To protect themselves from wild animals and floods.',
    options: ['Why', 'What', 'Where', 'Who'],
    correctAnswer: 'Why',
    explanation: 'Câu trả lời chỉ mục đích ("To protect...") -> từ để hỏi lý do là "Why".'
  },
  {
    id: 'u4_g_09',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ do ethnic children go to school in remote villages? - They often walk or ride bicycles.',
    options: ['How', 'Why', 'What', 'Which'],
    correctAnswer: 'How',
    explanation: 'Hỏi phương thức, cách thức di chuyển -> dùng "How".'
  },
  {
    id: 'u4_g_10',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ stilt house is this? - It belongs to the village elder.',
    options: ['Whose', 'Who', 'Which', 'Where'],
    correctAnswer: 'Whose',
    explanation: 'Hỏi sở hữu (ngôi nhà sàn này của ai) -> dùng "Whose".'
  },
  {
    id: 'u4_g_11',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ is the Kate Festival celebrated by the Cham people? - In October every year.',
    options: ['When', 'Where', 'Why', 'Who'],
    correctAnswer: 'When',
    explanation: 'Hỏi về thời gian tổ chức lễ hội (vào tháng Mười) -> dùng "When".'
  },
  {
    id: 'u4_g_12',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ did you buy this handmade brocade scarf? - At the Bac Ha Sunday market.',
    options: ['Where', 'When', 'Who', 'Why'],
    correctAnswer: 'Where',
    explanation: 'Hỏi nơi mua đồ (ở chợ phiên Bắc Hà) -> dùng "Where".'
  },
  {
    id: 'u4_g_13',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ is it from Ha Noi to Ha Giang? - It is about 300 kilometres.',
    options: ['How far', 'How long', 'How often', 'How much'],
    correctAnswer: 'How far',
    explanation: 'Hỏi khoảng cách địa lý (khoảng 300 km) -> dùng "How far".'
  },
  {
    id: 'u4_g_14',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ does the Elephant Race Festival in Dak Lak last? - It lasts for two days.',
    options: ['How long', 'How far', 'How often', 'How many'],
    correctAnswer: 'How long',
    explanation: 'Hỏi độ dài thời gian (kéo dài trong 2 ngày) -> dùng "How long".'
  },
  {
    id: 'u4_g_15',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ the Ede people follow a matriarchal system? - Yes, they do.',
    options: ['Do', 'Does', 'Are', 'Is'],
    correctAnswer: 'Do',
    explanation: 'The Ede people là danh từ số nhiều, động từ thường "follow" -> trợ động từ là "Do".'
  },
  {
    id: 'u4_g_16',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ is five-coloured sticky rice made of? - It is made from natural mountain forest leaves and glutinous rice.',
    options: ['What', 'Where', 'How', 'Which'],
    correctAnswer: 'What',
    explanation: 'Cấu trúc hỏi nguyên liệu: "What is ... made of?".'
  },
  {
    id: 'u4_g_17',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ traditional instrument is played during the communal festival, the Gong or the Dan Tinh?',
    options: ['Which', 'What', 'Where', 'Whose'],
    correctAnswer: 'Which',
    explanation: 'Có sự lựa chọn cụ thể giữa 2 nhạc cụ (Gong hay Đàn Tính) -> dùng "Which".'
  },
  {
    id: 'u4_g_18',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ does the communal Rong house look like? - It looks like a giant axe blade pointing up to the sky.',
    options: ['What', 'How', 'Where', 'Why'],
    correctAnswer: 'What',
    explanation: 'Cấu trúc hỏi miêu tả ngoại hình: "What does ... look like?".'
  },
  {
    id: 'u4_g_19',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ many colors are there in traditional Hmong embroidery?',
    options: ['How', 'What', 'Which', 'Where'],
    correctAnswer: 'How',
    explanation: 'Cụm từ hỏi số lượng: "How many colors".'
  },
  {
    id: 'u4_g_20',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ did the villagers gather in the central house last night? - To listen to ancient folk epics.',
    options: ['Why', 'Where', 'When', 'Who'],
    correctAnswer: 'Why',
    explanation: 'Trả lời mục đích "To listen..." -> từ để hỏi là "Why".'
  },
  {
    id: 'u4_g_21',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ can tourists experience floating markets in Viet Nam? - In Can Tho and Cai Rang.',
    options: ['Where', 'When', 'Why', 'Who'],
    correctAnswer: 'Where',
    explanation: 'Hỏi địa điểm (ở Cần Thơ và Cái Răng) -> dùng "Where".'
  },
  {
    id: 'u4_g_22',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ taught you how to weave this intricate brocade cloth? - My grandmother did.',
    options: ['Who', 'Whose', 'Which', 'What'],
    correctAnswer: 'Who',
    explanation: 'Hỏi người thực hiện hành động (bà của tôi) -> dùng "Who".'
  },
  {
    id: 'u4_g_23',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ does this handcrafted silver necklace cost? - It costs 450,000 VND.',
    options: ['How much', 'How many', 'How often', 'How far'],
    correctAnswer: 'How much',
    explanation: 'Hỏi giá tiền: "How much does ... cost?".'
  },
  {
    id: 'u4_g_24',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ do the Bahnar people celebrate the New Rice Festival? - Right after completing their autumn harvest.',
    options: ['When', 'Where', 'Why', 'Who'],
    correctAnswer: 'When',
    explanation: 'Hỏi thời điểm diễn ra lễ hội cơm mới -> dùng "When".'
  },
  {
    id: 'u4_g_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu hỏi đúng ngữ pháp cho câu trả lời: "The Tay people live in the Northern mountainous region."',
    options: [
      'Where do the Tay people live?',
      'Where does the Tay people live?',
      'Where the Tay people live?',
      'Where do the Tay people lives?'
    ],
    correctAnswer: 'Where do the Tay people live?',
    explanation: 'The Tay people là danh từ số nhiều -> trợ động từ "do" + S + V nguyên thể "live".'
  },
  {
    id: 'u4_g_26',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ did you travel to Sa Pa with during your spring vacation? - With my parents and sister.',
    options: ['Who', 'What', 'Where', 'Why'],
    correctAnswer: 'Who',
    explanation: 'Hỏi người đi cùng (With my parents...) -> dùng "Who".'
  },
  {
    id: 'u4_g_27',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ language is spoken by the Khmer community in southern Viet Nam?',
    options: ['Which', 'Where', 'When', 'Why'],
    correctAnswer: 'Which',
    explanation: 'Hỏi ngôn ngữ nào trong số các ngôn ngữ -> dùng "Which language".'
  },
  {
    id: 'u4_g_28',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ does it take to hand-weave a traditional Hmong costume? - About three to four months.',
    options: ['How long', 'How far', 'How many', 'How often'],
    correctAnswer: 'How long',
    explanation: 'Hỏi mất bao lâu thời gian: "How long does it take...?".'
  },
  {
    id: 'u4_g_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tìm lỗi sai trong câu: "Where does the Muong people mainly live in Viet Nam?"',
    options: ['does', 'mainly', 'live', 'in'],
    correctAnswer: 'does',
    explanation: '"The Muong people" (người Mường) là danh từ số nhiều chỉ tập thể -> phải dùng trợ động từ "do", không dùng "does".'
  },
  {
    id: 'u4_g_30',
    type: 'MULTIPLE_CHOICE',
    prompt: '______ is the central symbol of community unity in Central Highlands villages? - The communal Rong house.',
    options: ['What', 'Where', 'When', 'Why'],
    correctAnswer: 'What',
    explanation: 'Hỏi biểu tượng là cái gì -> dùng từ để hỏi "What".'
  }
];

export function getGrammarPoolForUnit(unitId: number): Question[] {
  switch (unitId) {
    case 1:
      return UNIT_1_GRAMMAR_POOL;
    case 2:
      return UNIT_2_GRAMMAR_POOL;
    case 3:
      return UNIT_3_GRAMMAR_POOL;
    case 4:
      return UNIT_4_GRAMMAR_POOL;
    case 5:
      return UNIT_5_GRAMMAR_POOL;
    case 6:
      return UNIT_6_GRAMMAR_POOL;
    case 7:
      return UNIT_7_GRAMMAR_POOL;
    case 8:
      return UNIT_8_GRAMMAR_POOL;
    case 9:
      return UNIT_9_GRAMMAR_POOL;
    case 10:
      return UNIT_10_GRAMMAR_POOL;
    case 11:
      return UNIT_11_GRAMMAR_POOL;
    case 12:
      return UNIT_12_GRAMMAR_POOL;
    default:
      return [];
  }
}
