import express from "express";
import path from "path";
import fs from "fs";
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { analyzeSpeechDiff } from "./src/utils/phoneticGuide";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "5mb" }));

// Initialize Gemini AI Client if API key is present
let ai: GoogleGenAI | null = null;
function getGemini(): GoogleGenAI | null {
  if (ai) return ai;
  if (process.env.GEMINI_API_KEY) {
    try {
      ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    } catch (err) {
      console.error("Failed to initialize GoogleGenAI:", err);
    }
  }
  return ai;
}

// OctarAI Tutor Endpoint for Global Success English
app.post("/api/ai/tutor", async (req, res) => {
  try {
    const { prompt, context, studentName, className, unitTitle, mistakeContext } = req.body;
    const gemini = getGemini();

    if (!process.env.GEMINI_API_KEY || !gemini) {
      return res.json({
        reply: `Xin chào ${studentName || 'bạn'}! Chú bạch tuộc thông minh Octar ở đây để đồng hành cùng bạn học Tiếng Anh! 🐙 ${
          mistakeContext 
            ? `Đừng lo lắng! Trong bài "${unitTitle || 'học'}", hãy chú ý kỹ ngữ pháp và từ vựng nhé. Hãy thử lại nào!` 
            : 'Bạn có thắc mắc gì về từ vựng, ngữ pháp hay phát âm (Global Success) không?'
        }`,
        isFallback: true
      });
    }

    const systemInstruction = `Bạn là Octar (bạch tuộc siêu trí tuệ AI 🐙), gia sư Tiếng Anh vô cùng thân thiện, sinh động và thông minh dành cho học sinh Việt Nam học tiếng Anh từ gốc (Chương trình Tiếng Anh Bộ GD&ĐT Global Success).
Mục tiêu của bạn:
1. Giải thích các cấu trúc ngữ pháp, từ vựng một cách ngắn gọn, súc tích bằng tiếng Việt kèm ví dụ tiếng Anh trực quan.
2. Khuyến khích, động viên học sinh nhiệt tình với biểu tượng 🐙, 🌟, 🚀, 🎯, ✨.
3. Nếu học sinh hỏi về bài tập hoặc làm sai, hãy gợi ý (hint) thông minh để học sinh tự suy luận chứ không trả lời ngay.
4. Giữ phản hồi gọn gàng (dưới 150 từ), phù hợp đọc nhanh trên điện thoại di động.

Thông tin học sinh:
- Tên: ${studentName || 'Học sinh'}
- Lớp: ${className || 'Học sinh'}
- Bài học: ${unitTitle || 'Tiếng Anh Global Success'}`;

    let userMessage = prompt;
    if (mistakeContext) {
      userMessage = `Học sinh gặp khó khăn ở câu hỏi: "${mistakeContext.question}". 
Đáp án học sinh chọn: "${mistakeContext.userAnswer}". 
Đáp án đúng: "${mistakeContext.correctAnswer}". 
Giải thích câu hỏi: "${mistakeContext.explanation || ''}". 
Hãy giải thích ngắn gọn bằng tiếng Việt vì sao chọn như vậy và động viên học sinh cố gắng lên!`;
    }

    const response = await gemini.models.generateContent({
      model: "gemini-3.7-flash",
      contents: userMessage,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text || "Octar rất tự hào về sự cố gắng của bạn! Hãy tiếp tục rèn luyện mỗi ngày nhé! 🐙✨";

    return res.json({
      reply,
      isFallback: false
    });
  } catch (error: any) {
    console.error("AI Tutor API Error:", error);
    return res.json({
      reply: "Octar đang cập nhật lại từ điển một chút. Bạn cứ tự tin tiếp tục luyện tập nhé! 🐙💪",
      isFallback: true,
      error: error?.message
    });
  }
});

// Intelligent 1-1 AI English Teacher Response Generator (for Grade 8 Global Success)
function generateSmartTeacherFallback(
  input: string,
  history: Array<{ sender: string; text: string }> = [],
  studentName?: string,
  className?: string,
  topicId?: string,
  topicName?: string
): string {
  const text = (input || '').trim();
  const lower = text.toLowerCase().replace(/['.,?!]/g, ' ');
  const words = lower.split(/\s+/).filter(Boolean);
  const name = studentName || 'friend';
  const turnCount = history.filter(h => h.sender === 'user').length;
  const lastBotMsg = history.filter(h => h.sender === 'herobot').pop()?.text || '';
  const currentTopic = topicId || 'self-family';

  // 1. Check if student requests to speak slower ("nói chậm lại", "speak slower", "slow down")
  if (
    lower.includes('nói chậm') ||
    lower.includes('chậm lại') ||
    lower.includes('chậm thôi') ||
    lower.includes('speak slower') ||
    lower.includes('speak slowly') ||
    lower.includes('slow down') ||
    lower.includes('too fast') ||
    lower.includes('slower please')
  ) {
    if (currentTopic === 'self-family') {
      return `Sure! I will speak more slowly and clearly for you, ${name}. How many people are there in your family?`;
    }
    if (currentTopic === 'friends') {
      return `Sure! I will speak more slowly for you. Who is your best friend at school?`;
    }
    if (currentTopic === 'school') {
      return `Sure! I will speak more slowly and clearly. What is your favorite subject at school?`;
    }
    return `Sure! I will speak more slowly and clearly for you, ${name}. Take your time to listen. What would you like to share?`;
  }

  // 2. Check if student says they don't understand or asks in Vietnamese
  if (
    lower.includes('không hiểu') ||
    lower.includes('chưa hiểu') ||
    lower.includes('don t understand') ||
    lower.includes('dont understand') ||
    lower.includes('do not understand') ||
    lower.includes('pardon') ||
    lower.includes('nghĩa là gì') ||
    lower.includes('what does it mean')
  ) {
    if (currentTopic === 'self-family') {
      return `Do not worry, I will make it easier for you! Who is the oldest person in your family?`;
    }
    if (currentTopic === 'friends') {
      return `Do not worry! Let me ask simply: What is the name of your closest friend?`;
    }
    if (currentTopic === 'school') {
      return `Let me ask an easier question! Do you go to school by bicycle or on foot?`;
    }
    return `Do not worry, I will make it simple for you! What do you like to do in your free time?`;
  }

  // 3. Check if previous turn asked student to repeat or correct a word/phrase
  if (
    lastBotMsg.includes('Can you try saying') ||
    lastBotMsg.includes('Can you try repeating') ||
    lastBotMsg.includes('try saying') ||
    lastBotMsg.includes('Let\'s say it together') ||
    lastBotMsg.includes('đọc lại')
  ) {
    if (currentTopic === 'self-family') {
      return `Much better! Excellent pronunciation, ${name}! What activities do you and your family usually do together on weekends?`;
    }
    if (currentTopic === 'friends') {
      return `Much better! You pronounced that clearly, ${name}! What do you and your best friend usually do during recess?`;
    }
    if (currentTopic === 'school') {
      return `Much better! Great speaking effort, ${name}! What is your favorite subject in Grade 8?`;
    }
    return `Much better! Excellent pronunciation, ${name}! You pronounced that clearly. What else would you like to tell me?`;
  }

  // 4. Targeted error correction & retry invite for common Grade 8 English errors
  if (lower.includes('family have') || (lower.includes('family has 4 people') && lower.includes('i have 4 people in my family'))) {
    return `Good try! In English, we say: "There are four people in my family." Can you try repeating: "There are four people in my family"?`;
  }
  if (lower.includes('my father is doctor') || lower.includes('my mother is teacher') || lower.includes('my mother is nurse') || lower.includes('my father is engineer')) {
    const job = lower.includes('doctor') ? 'a doctor' : lower.includes('teacher') ? 'a teacher' : lower.includes('nurse') ? 'a nurse' : 'an engineer';
    return `Almost right! Remember to add the article before the job: "${job}". Can you try saying: "My parent is ${job}"?`;
  }
  if (lower.includes('he like ') || lower.includes('she like ') || lower.includes('my mother like ') || lower.includes('my father like ') || lower.includes('my friend like ')) {
    const subj = lower.includes('he like') ? 'He' : lower.includes('she like') ? 'She' : lower.includes('my friend like') ? 'My friend' : 'My parent';
    return `Good effort! With "${subj}", remember to add an "s" to the verb: "likes". Can you try repeating: "${subj} likes reading books"?`;
  }
  if (lower.includes('i go') && (lower.includes('yesterday') || lower.includes('last week') || lower.includes('last night') || lower.includes('last sunday'))) {
    return `Good attempt! For past actions, the past form of "go" is "went". Can you try saying the sentence again: "I went to school yesterday"?`;
  }
  if (lower.includes('i very like') || lower.includes('i very love')) {
    return `Great enthusiasm! In English, we say "I really like" or "I love". Can you try saying: "I really like English"? What else do you enjoy?`;
  }
  if (lower.includes('she don t') || lower.includes('he don t') || lower.includes('she dont') || lower.includes('he dont')) {
    return `Almost there! For "he" and "she", we use "doesn't" instead of "don't". Can you try repeating: "She doesn't like noisy places"?`;
  }
  if (lower.includes('by foot')) {
    return `Good try! In English, we say "on foot" or "I walk". Can you try repeating: "I go to school on foot"?`;
  }
  if (lower.includes('more easy') || lower.includes('more good') || lower.includes('more fast')) {
    const fixed = lower.includes('more easy') ? 'easier' : lower.includes('more good') ? 'better' : 'faster';
    return `Nice effort! Instead of that, we say "${fixed}". Can you try saying: "This subject is ${fixed}"?`;
  }

  // 5. Check if the student asks a direct question to the AI Teacher
  if (
    lower.startsWith('what is your') ||
    lower.startsWith('what s your') ||
    lower.startsWith('do you') ||
    lower.startsWith('are you') ||
    lower.startsWith('where do you') ||
    lower.startsWith('how are you') ||
    lower.startsWith('who are you') ||
    lower.startsWith('can you') ||
    text.endsWith('?')
  ) {
    if (currentTopic === 'self-family') {
      if (lower.includes('family') || lower.includes('parent') || lower.includes('brother') || lower.includes('sister')) {
        return `As an AI teacher, my family is the wonderful community of students like you! How many members are there in your family?`;
      }
      if (lower.includes('cook') || lower.includes('food') || lower.includes('dinner')) {
        return `I love Vietnamese home-cooked dishes like Pho and braised pork! What meal does your family enjoy eating together?`;
      }
    }
    if (currentTopic === 'friends') {
      if (lower.includes('friend') || lower.includes('best friend')) {
        return `My best friends are curious, friendly students who love practicing English with me! What do you like most about your best friend?`;
      }
      if (lower.includes('play') || lower.includes('game') || lower.includes('sport')) {
        return `I love games that help students practice vocabulary and speaking! What sports or games do you and your friends play?`;
      }
    }
    if (currentTopic === 'school') {
      if (lower.includes('subject') || lower.includes('math') || lower.includes('english')) {
        return `My favorite subject is English because it connects people all around the world! What subject do you find most fun in Grade 8?`;
      }
      if (lower.includes('school') || lower.includes('teacher')) {
        return `I love teaching in our digital classroom! What do you enjoy doing during break time at your school?`;
      }
    }
    if (lower.includes('how are you') || lower.includes('how do you do')) {
      return `I am doing great today, thank you for asking! How is your day going, ${name}?`;
    }
    if (lower.includes('name') || lower.includes('who are you')) {
      return `I am your AI English Teacher, and I am delighted to practice speaking with you! What would you like to tell me next?`;
    }
    return `That is a thoughtful question! As your teacher, I am always happy to answer. Now, let us continue our topic: what do you think about that?`;
  }

  // 6. Topic-specific deep active listening across ALL 19 topics
  if (currentTopic === 'self-family') {
    if (lower.includes('people') || lower.includes('four') || lower.includes('three') || lower.includes('five') || lower.includes('six')) {
      return `There are ${words.find(w => ['3','4','5','6','three','four','five','six'].includes(w)) || 'wonderful'} people in your family! Who are they, and what do your parents do?`;
    }
    if (lower.includes('father') || lower.includes('mother') || lower.includes('parent') || lower.includes('brother') || lower.includes('sister')) {
      return `Your family sounds so warm and caring! What activities do you and your family usually do together on weekends?`;
    }
    if (lower.includes('cook') || lower.includes('dinner') || lower.includes('eat') || lower.includes('tv') || lower.includes('together')) {
      return `Having dinner and spending time together is so meaningful! How do you help your parents with housework at home?`;
    }
    if (turnCount <= 1) {
      return `Nice to meet you, ${name}! Can you tell me: How many people are there in your family, and who are they?`;
    }
    return `Family is such an important part of our lives! What is something special you love about your family?`;
  }

  if (currentTopic === 'friends') {
    if (lower.includes('nam') || lower.includes('lan') || lower.includes('mai') || lower.includes('minh') || lower.includes('hoa') || lower.includes('huy') || lower.includes('friend')) {
      return `Having a good friend like that is wonderful! What is your best friend like, and what do you two usually do during school recess?`;
    }
    if (lower.includes('play') || lower.includes('game') || lower.includes('football') || lower.includes('badminton') || lower.includes('study')) {
      return `Playing and studying together makes school days so much fun! Can you share a funny or memorable moment you had with your best friend?`;
    }
    if (turnCount <= 1) {
      return `Good friends bring so much joy! Who is your best friend at school, and what do you like most about him or her?`;
    }
    return `True friendship is really precious! What qualities do you think make a truly great friend?`;
  }

  if (currentTopic === 'school') {
    if (lower.includes('bike') || lower.includes('bicycle') || lower.includes('walk') || lower.includes('bus') || lower.includes('foot')) {
      return `Traveling to school that way is a great routine! What is your favorite subject at school, and why do you find it interesting?`;
    }
    if (lower.includes('english') || lower.includes('math') || lower.includes('literature') || lower.includes('science') || lower.includes('history')) {
      return `That is a fantastic subject to learn in Grade 8! What fun activities do you and your classmates do during break time?`;
    }
    if (turnCount <= 1) {
      return `Welcome to our school chat, ${name}! What is the full name of your school, and how do you travel to school each day?`;
    }
    return `School gives us so many wonderful memories! What do you like most about your classroom and teachers?`;
  }

  if (currentTopic === 'subjects') {
    if (lower.includes('math') || lower.includes('english') || lower.includes('science') || lower.includes('history') || lower.includes('physics')) {
      return `You mentioned enjoying that subject! Why do you find it exciting, and how do you prepare for tests in that subject?`;
    }
    return `Studying different subjects helps us grow smarter! What subject do you find most challenging or most interesting in Grade 8?`;
  }

  if (currentTopic === 'hobbies') {
    if (lower.includes('music') || lower.includes('sing') || lower.includes('guitar') || lower.includes('listen')) {
      return `Listening to music is so relaxing! What kind of songs or singers do you enjoy the most in your free time?`;
    }
    if (lower.includes('read') || lower.includes('book') || lower.includes('comic') || lower.includes('story')) {
      return `Reading books is an awesome hobby! What is your favorite book or story that you have read recently?`;
    }
    if (lower.includes('game') || lower.includes('play') || lower.includes('draw') || lower.includes('paint')) {
      return `That sounds like a very creative and fun hobby! How often do you practice this hobby during the week?`;
    }
    return `Having hobbies makes life vibrant and happy! What activity do you enjoy doing the most when you have free time?`;
  }

  if (currentTopic === 'daily-routines') {
    if (lower.includes('morning') || lower.includes('wake') || lower.includes('o clock') || lower.includes('6') || lower.includes('7')) {
      return `Starting your morning early gives you great energy! What do you usually eat for breakfast before going to school?`;
    }
    if (lower.includes('evening') || lower.includes('night') || lower.includes('homework') || lower.includes('sleep')) {
      return `Having a good evening routine helps you rest well! What time do you usually finish your homework and go to sleep?`;
    }
    return `A healthy daily routine is key to staying productive! What is your favorite part of your daily routine?`;
  }

  if (currentTopic === 'food-drinks') {
    if (lower.includes('pho') || lower.includes('banh mi') || lower.includes('rice') || lower.includes('noodle') || lower.includes('chicken') || lower.includes('beef')) {
      return `That dish sounds absolutely delicious! Do you prefer eating it at home with your family or at a restaurant?`;
    }
    if (lower.includes('juice') || lower.includes('milk') || lower.includes('water') || lower.includes('tea')) {
      return `That is a refreshing drink choice! What is your favorite dessert or snack to enjoy after a meal?`;
    }
    return `Vietnamese cuisine is full of amazing flavors! What is your absolute favorite food or drink?`;
  }

  if (currentTopic === 'shopping') {
    if (lower.includes('supermarket') || lower.includes('market') || lower.includes('mall') || lower.includes('clothes') || lower.includes('book')) {
      return `Shopping there is always exciting! Do you usually compare prices or look for discounts when buying things?`;
    }
    return `Shopping can be both fun and practical! Do you prefer shopping in a traditional market, a supermarket, or online?`;
  }

  if (currentTopic === 'weather') {
    if (lower.includes('summer') || lower.includes('winter') || lower.includes('spring') || lower.includes('autumn') || lower.includes('rain') || lower.includes('sunny')) {
      return `That weather is so unique! What activities do you love doing when the weather is like that?`;
    }
    return `The weather affects our mood and outdoor plans! What is your favorite type of weather, and why?`;
  }

  if (currentTopic === 'sports') {
    if (lower.includes('football') || lower.includes('soccer') || lower.includes('badminton') || lower.includes('volleyball') || lower.includes('swim')) {
      return `Playing that sport is wonderful for your agility and health! Who do you usually play with, and how often?`;
    }
    return `Staying active with sports keeps us strong and energetic! What sport or physical exercise do you enjoy the most?`;
  }

  if (currentTopic === 'travel') {
    if (lower.includes('da nang') || lower.includes('ha noi') || lower.includes('saigon') || lower.includes('beach') || lower.includes('nha trang') || lower.includes('da lat')) {
      return `That is a beautiful destination in Vietnam! What was the most exciting thing you did or saw there?`;
    }
    return `Traveling opens our eyes to new places and cultures! Where in Vietnam or the world would you love to visit next?`;
  }

  if (currentTopic === 'environment') {
    if (lower.includes('plastic') || lower.includes('tree') || lower.includes('plant') || lower.includes('clean') || lower.includes('recycle') || lower.includes('save')) {
      return `That is such a responsible and green action! What can students at your school do every day to reduce plastic waste?`;
    }
    return `Protecting the environment is essential for our future! What green habits do you practice at home or school?`;
  }

  if (currentTopic === 'technology') {
    if (lower.includes('computer') || lower.includes('phone') || lower.includes('laptop') || lower.includes('internet') || lower.includes('ai') || lower.includes('robot')) {
      return `Technology is changing how we learn rapidly! How does using computers or smart devices help you with your English study?`;
    }
    return `Modern technology brings many helpful tools! What technological device or app do you find most useful for your daily life?`;
  }

  // 7. General Dynamic Response directly reflecting the student's exact phrase
  if (text.length > 0) {
    return `I heard you say: "${text}". That is a very interesting point, ${name}! Can you tell me a little more about your thoughts on this?`;
  }

  return `Hello ${name}! I am listening closely. Let us continue our discussion about ${topicName || 'this topic'}!`;
}

// AI Teacher Endpoint for English Conversation & Guidance
app.post("/api/ai/teacher", async (req, res) => {
  try {
    const { prompt, chatHistory, studentName, className, topicId, topicName } = req.body;
    const trimmedInput = (prompt || '').trim();
    const currentTopicId = topicId || 'self-family';
    const currentTopicName = topicName || 'Bản thân & gia đình';
    const gemini = getGemini();

    // Check if this is a Shadowing evaluation request
    if (trimmedInput.startsWith('[ĐÁNH GIÁ') || trimmedInput.includes('[ĐÁNH GIÁ SHADOWING')) {
      if (!process.env.GEMINI_API_KEY || !gemini) {
        return res.json({
          reply: `🎯 Điểm số: 85/100\n🌟 Điểm làm tốt: Em phát âm to, rõ ràng và tự tin!\n🛠️ Cần lưu ý: Chú ý phát âm rõ âm đuôi (ending sounds).\n💡 Lời khuyên ngắn: Hãy lắng nghe giọng mẫu và bắt chước ngữ điệu.\n💪 Cố lên nhé! Bấm nút đọc lại để đạt điểm tuyệt đối nào!`,
          isFallback: true
        });
      }

      const response = await gemini.models.generateContent({
        model: "gemini-3.7-flash",
        contents: trimmedInput,
        config: {
          temperature: 0.4,
        },
      });

      return res.json({
        reply: response.text || "Nhận xét phát âm hoàn tất! Em hãy tiếp tục rèn luyện nhé!",
        isFallback: false
      });
    }

    // Standard 1-1 Spoken Conversation Flow
    if (!process.env.GEMINI_API_KEY || !gemini) {
      const fallbackReply = generateSmartTeacherFallback(trimmedInput, chatHistory, studentName, className, currentTopicId, currentTopicName);
      return res.json({
        reply: fallbackReply,
        isFallback: true
      });
    }

    // Comprehensive topic-specific objectives
    const topicGuidanceMap: Record<string, string> = {
      'self-family': 'Focus on self introduction, family members, their jobs, personalities, weekend activities, and chores.',
      'friends': 'Focus on best friends, their names, personalities, hobbies, games played during recess, and memorable moments.',
      'school': 'Focus on school name, how they travel to school, favorite subjects, favorite teachers, and recess activities.',
      'subjects': 'Focus on favorite school subjects, reasons why, study methods, homework, and scientific curiosity.',
      'hobbies': 'Focus on leisure activities, music, books, painting, sports, and why they enjoy them.',
      'daily-routines': 'Focus on wake-up time, morning routine, school schedule, evening study, and sleep habits.',
      'food-drinks': 'Focus on favorite Vietnamese dishes (pho, banh mi, etc.), healthy eating, drinks, and family cooking.',
      'shopping': 'Focus on shopping with family/friends, supermarkets vs traditional markets, discounts, and buying clothes/books.',
      'weather': 'Focus on favorite seasons, hot/rainy/cold weather, outdoor activities in different weather conditions.',
      'health': 'Focus on healthy lifestyle, eating nutritious food, drinking water, doing exercise, and sleeping well.',
      'sports': 'Focus on playing football, badminton, swimming, staying active, and sports teams.',
      'travel': 'Focus on vacations, famous Vietnamese places (Da Nang, Ha Long, Da Lat), and dream travel destinations.',
      'hometown': 'Focus on scenery, peace of countryside, friendly people, local foods, and hometown pride.',
      'environment': 'Focus on protecting nature, planting trees, reducing single-use plastic, and saving water/electricity.',
      'technology': 'Focus on smart devices, laptops, phones, AI, and how technology aids English learning.',
      'social-media': 'Focus on chatting online with friends, educational apps, and safe internet usage.',
      'culture': 'Focus on traditional Vietnamese festivals (Tet, Mid-Autumn), customs, and traditional costumes.',
      'future-plans': 'Focus on dream careers (teacher, doctor, programmer, engineer), high school goals, and ambitions.',
      'communication': 'Focus on polite daily communication, asking for directions, making requests, and giving compliments.'
    };

    const specificTopicGoal = topicGuidanceMap[currentTopicId] || `Focus on natural discussion around ${currentTopicName}.`;

    // Fast, crisp system instruction for rapid Grade 8 1-on-1 English dialogue
    const systemInstruction = `You are a dedicated, encouraging 1-on-1 English Teacher speaking with a Vietnamese Grade 8 student (Tiếng Anh 8).
CURRENT TOPIC: "${currentTopicName}" (${currentTopicId}).
TOPIC FOCUS: ${specificTopicGoal}

CRITICAL RULES FOR ACTIVE LISTENING & TIGHT CONVERSATION:
1. DEEP ACTIVE LISTENING:
   - Listen attentively to what the student said.
   - DIRECTLY acknowledge, praise, or comment on the student's exact words, facts, names, hobbies, or details first!
   - NEVER give a generic vague response like "That is nice". Always mention their specific detail (e.g. "Playing badminton with your brother sounds so energetic!").
2. STAY STRICTLY ON TOPIC:
   - Keep the dialogue tightly centered on "${currentTopicName}".
3. ASK ONE NATURAL FOLLOW-UP QUESTION:
   - Build directly upon what the student just told you to keep the conversation flowing smoothly.
4. GENTLE PEDAGOGICAL CORRECTION (IF NEEDED):
   - If the student makes a grammatical error (e.g. "I very like", "my family have 4 people", "he like"), gently rephrase correctly in your reply.
5. SPOKEN CONVERSATIONAL LENGTH (MAX 1-2 SHORT SENTENCES, UNDER 35 WORDS):
   - Keep it short, clear, and easy to understand for Grade 8 students.
   - Absolutely NO markdown (no **, no #, no bullet points). Plain spoken text only.`;

    let contentsPayload = "";
    if (Array.isArray(chatHistory) && chatHistory.length > 0) {
      const recentHistory = chatHistory.slice(-6);
      contentsPayload += `=== RECENT DIALOGUE HISTORY (TOPIC: ${currentTopicName}) ===\n`;
      recentHistory.forEach((msg: { sender: string; text: string }) => {
        const role = (msg.sender === 'user') ? 'Student' : 'AI Teacher';
        contentsPayload += `${role}: ${msg.text}\n`;
      });
      contentsPayload += "=== END OF HISTORY ===\n\n";
    }

    contentsPayload += `Student (${studentName || 'Grade 8 Student'}) just said: "${trimmedInput || 'Hello teacher!'}"

Your task as AI Teacher:
1. Listen carefully and react directly to the student's exact statement.
2. Ask 1 relevant follow-up question strictly within the topic "${currentTopicName}".
Spoken English response (1-2 sentences):`;

    // 8000ms timeout race to give Gemini sufficient time to produce high-fidelity responses
    const timeoutPromise = new Promise<null>((resolve) => setTimeout(() => resolve(null), 8000));
    const geminiCall = gemini.models.generateContent({
      model: "gemini-3.7-flash",
      contents: contentsPayload,
      config: {
        systemInstruction,
        temperature: 0.6,
        maxOutputTokens: 90,
      },
    });

    const response = await Promise.race([geminiCall, timeoutPromise]);

    let reply = "";
    if (response && response.text) {
      reply = response.text.replace(/[*#_~]/g, '').trim();
    }

    if (!reply) {
      reply = generateSmartTeacherFallback(trimmedInput, chatHistory, studentName, className, currentTopicId, currentTopicName);
    }

    return res.json({
      reply,
      isFallback: !response || !response.text
    });
  } catch (error: any) {
    console.error("AI Teacher API Error:", error);
    const userPrompt = (req.body.prompt || '').trim();
    const chatHistory = req.body.chatHistory || [];
    const studentName = req.body.studentName;
    const className = req.body.className;
    const topicId = req.body.topicId || 'self-family';
    const topicName = req.body.topicName || 'Bản thân & gia đình';
    const dynamicErrorFallback = generateSmartTeacherFallback(userPrompt, chatHistory, studentName, className, topicId, topicName);

    return res.json({
      reply: dynamicErrorFallback,
      isFallback: true,
      error: error?.message
    });
  }
});

// Helper to generate teacher hint when AI call is offline/delayed
function generateFallbackTeacherHint(cleanTranscript: string, cleanTeacherMsg: string, topicName: string): string {
  if (cleanTranscript) {
    return `🎯 ĐÁNH GIÁ CÂU NÓI CỦA EM:
Em vừa nói: "${cleanTranscript}".
- Câu của em đã truyền đạt rõ ràng ý kiến của mình về chủ đề ${topicName}.

✍️ ĐIỂM CẦN LƯU Ý & CÁCH NÓI TỐT HƠN:
- Cấu trúc câu của em đã đúng trọng tâm. Em hãy chú ý phát âm rõ các phụ âm cuối và nói với ngữ điệu tự tin nhé!

💡 GỢI Ý CÁCH TRẢ LỜI & PHÁT TRIỂN Ý (TIẾNG ANH):
- Mẫu câu mở rộng gợi ý: "In my opinion, ${cleanTranscript} because..." hoặc "I usually do this with my friends."
- Hướng dẫn: Em hãy thử thêm một lý do hoặc một cảm xúc cá nhân để câu nói thêm sinh động!`;
  }
  
  if (cleanTeacherMsg) {
    return `🎯 Ý NGHĨA CÂU CỦA THẦY:
Thầy vừa hỏi: "${cleanTeacherMsg}".
- Ý nghĩa: Thầy đang muốn trò chuyện và tìm hiểu suy nghĩ của em về chủ đề ${topicName}.

💡 GỢI Ý CÁCH TRẢ LỜI (TIẾNG ANH):
- Mẫu câu mở đầu: "I think...", "In my opinion...", "I like..."
- Hướng dẫn: Em hãy bắt đầu bằng chủ ngữ "I" và chia sẻ ngắn gọn 1 câu tiếng Anh nhé!`;
  }

  return "Thầy chưa xác định được câu vừa nói. Em hãy thử lại nhé!";
}

// Teacher Help/Hint Endpoint (Explain in Vietnamese & Suggest English answers based on student's actual speech or teacher's question)
app.post("/api/ai/teacher-hint", async (req, res) => {
  try {
    const { studentTranscript, lastTeacherMessage, topicName, studentName, chatHistory } = req.body;
    const gemini = getGemini();

    const cleanTranscript = (studentTranscript || "").trim();
    const cleanTeacherMsg = (lastTeacherMessage || "").trim();
    const currentTopic = topicName || "Giao tiếp Tiếng Anh Lớp 8";

    // ONLY return "unidentified" if BOTH transcript and teacher message are completely empty
    if (!cleanTranscript && !cleanTeacherMsg) {
      return res.json({
        success: false,
        hint: "Thầy chưa xác định được câu vừa nói. Em hãy thử lại nhé!"
      });
    }

    if (!gemini) {
      return res.json({
        success: true,
        hint: generateFallbackTeacherHint(cleanTranscript, cleanTeacherMsg, currentTopic)
      });
    }

    let hintPrompt = `Bạn là Giáo viên Tiếng Anh giàu kinh nghiệm hỗ trợ học sinh Lớp 8 (Việt Nam) trong cuộc hội thoại giao tiếp 1-1 về chủ đề "${currentTopic}".
Tên học sinh: ${studentName || 'Em'}.

`;

    if (cleanTeacherMsg) {
      hintPrompt += `[CÂU HỎI/NÓI GẦN NHẤT CỦA THẦY AI]: "${cleanTeacherMsg}"\n`;
    }

    if (cleanTranscript) {
      hintPrompt += `[CÂU HỌC SINH VỪA NÓI (TRANSCRIPT ĐÃ NHẬN DIỆN CHÍNH XÁC)]: "${cleanTranscript}"\n\n`;
      hintPrompt += `HỌC SINH ĐANG CẦN HỖ TRỢ VỀ CÂU MÌNH VỪA NÓI HOẶC CÁCH PHÁT TRIỂN CÂU TRẢ LỜI.

YÊU CẦU BẮT BUỘC:
1. Đọc và hiểu CHÍNH XÁC nội dung câu học sinh vừa nói: "${cleanTranscript}". TUYỆT ĐỐI KHÔNG nói là không hiểu nếu câu có nghĩa hoặc là từ vựng tiếng Anh.
2. ĐÁNH GIÁ CÂU NÓI CỦA HỌC SINH:
   - Nếu học sinh nói đúng ngữ pháp & hợp ngữ cảnh: Khen ngợi cụ thể câu đó, giải thích nghĩa tiếng Việt và hướng dẫn cách mở rộng câu (thêm chi tiết lý do, tần suất, cảm xúc).
   - Nếu học sinh nói chưa chuẩn (sai thì, chia động từ, thiếu chủ ngữ/vị ngữ, nhầm giới từ, dịch thô từ tiếng Việt): Chỉ ra ĐÚNG lỗi sai cụ thể trong câu của học sinh, giải thích ngắn gọn bằng tiếng Việt và đưa ra câu hoàn chỉnh/tự nhiên hơn.
3. GỢI Ý CÁCH PHÁT TRIỂN & TRẢ LỜI TIẾP BẰNG TIẾNG ANH:
   - Cung cấp 1-2 mẫu câu mở đầu gợi ý và từ vựng liên quan đến chủ đề để học sinh TỰ LỰC diễn đạt tiếp, TUYỆT ĐỐI KHÔNG trả lời thay học sinh.
4. Trình bày bằng tiếng Việt trong sáng, sư phạm, ngắn gọn, thân thiện cho học sinh Lớp 8.

Hãy trình bày theo định dạng sau:
🎯 ĐÁNH GIÁ CÂU NÓI CỦA EM:
[Nhận xét cụ thể về câu "${cleanTranscript}", giải thích nghĩa tiếng Việt]

✍️ ĐIỂM CẦN LƯU Ý & CÁCH NÓI TỐT HƠN:
[Chỉ ra điểm tốt hoặc lỗi cần sửa cụ thể, kèm cách nói tự nhiên chuẩn tiếng Anh]

💡 GỢI Ý CÁCH TRẢ LỜI & PHÁT TRIỂN Ý (TIẾNG ANH):
- Mẫu câu mở đầu gợi ý: "[Mẫu câu]"
- Từ vựng hữu ích: [2-3 từ/cụm từ liên quan]
- Gợi ý phát triển: [1 câu ngắn hướng dẫn học sinh thêm ý theo suy nghĩ của mình]`;
    } else {
      hintPrompt += `HỌC SINH CHƯA NÓI VÀ ĐANG CẦN HIỂU CÂU HỎI CỦA THẦY ĐỂ BIẾT CÁCH TRẢ LỜI.

YÊU CẦU BẮT BUỘC:
1. Dịch và giải thích thật dễ hiểu bằng TIẾNG VIỆT ý nghĩa câu hỏi/câu nói của thầy: "${cleanTeacherMsg}".
2. Giải thích các từ hoặc cụm từ khóa trong câu nếu có.
3. Đưa ra GỢI Ý CÁCH TRẢ LỜI bằng Tiếng Anh (mẫu câu mở đầu, từ vựng gợi ý, hướng dẫn học sinh tự ghép câu trả lời theo ý mình, KHÔNG trả lời thay học sinh).

Hãy trình bày theo định dạng sau:
🎯 Ý NGHĨA CÂU CỦA THẦY:
[Dịch và giải thích nghĩa tiếng Việt ngắn gọn, dễ hiểu]

📚 TỪ / CỤM TỪ CẦN CHÚ Ý:
- [Từ/cụm từ]: [Nghĩa ngắn gọn]

💡 GỢI Ý CÁCH TRẢ LỜI (TIẾNG ANH):
- Mẫu câu mở đầu: "[Mẫu câu mở đầu]"
- Từ vựng gợi ý: [2-3 từ vựng liên quan]
- Hướng dẫn: [1 câu hướng dẫn học sinh tự ghép ý theo bản thân]`;
    }

    const response = await gemini.models.generateContent({
      model: "gemini-3.7-flash",
      contents: hintPrompt,
      config: {
        temperature: 0.4,
        maxOutputTokens: 380,
      },
    });

    const hintText = response.text?.trim() || generateFallbackTeacherHint(cleanTranscript, cleanTeacherMsg, currentTopic);

    return res.json({
      success: true,
      hint: hintText
    });
  } catch (err: any) {
    console.error("Teacher Hint Error:", err);
    const cleanTranscript = (req.body?.studentTranscript || "").trim();
    const cleanTeacherMsg = (req.body?.lastTeacherMessage || "").trim();
    const currentTopic = req.body?.topicName || "Giao tiếp Tiếng Anh Lớp 8";

    if (cleanTranscript || cleanTeacherMsg) {
      return res.json({
        success: true,
        hint: generateFallbackTeacherHint(cleanTranscript, cleanTeacherMsg, currentTopic)
      });
    }

    return res.json({
      success: false,
      hint: "Thầy chưa xác định được câu vừa nói. Em hãy thử lại nhé!"
    });
  }
});

// AI Speaking Sentence Generator Endpoint (Infinite, Topic-Focused, Adaptive Difficulty for Grade 8)
app.post("/api/ai/generate-speaking-sentence", async (req, res) => {
  try {
    const { topicId, topicName, level, previousSentences, studentName } = req.body;
    const currentTopicId = topicId || 'self-family';
    const currentTopicName = topicName || 'Bản thân & gia đình';
    const currentLevel = level || 'intermediate';
    const gemini = getGemini();

    const usedList: string[] = Array.isArray(previousSentences) ? previousSentences.slice(-50) : [];

    if (!process.env.GEMINI_API_KEY || !gemini) {
      return res.json({
        success: false,
        isFallback: true,
        message: "Offline fallback mode"
      });
    }

    const normalize = (str: string) => {
      return (str || '')
        .toLowerCase()
        .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '')
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
    };

    const systemInstruction = `Bạn là Chuyên gia Khảo thí và Thiết kế Bài Luyện Nói Tiếng Anh Lớp 8 (Bộ GD&ĐT Việt Nam - Global Success).
Nhiệm vụ của bạn: Tạo DUY NHẤT 01 câu tiếng Anh mới để học sinh Lớp 8 luyện phát âm (Shadowing / Speaking) theo đúng chủ đề "${currentTopicName}".

CÁC NGUYÊN TẮC BẮT BUỘC:
1. BÁM SÁT CHỦ ĐỀ: Đúng chủ đề "${currentTopicName}" (${currentTopicId}), phù hợp học sinh Lớp 8 (13-14 tuổi).
2. TUYỆT ĐỐI KHÔNG LẶP LẠI NGUYÊN CÂU: Không được trùng lặp với bất kỳ câu nào học sinh đã từng luyện sau đây:
${usedList.map((s: string, idx: number) => `   - "${s}"`).join('\n') || '   (Chưa có câu nào trước đó)'}
3. CÂU MỚI CÓ THỂ GIỐNG KHOẢNG 50% VỀ Ý TƯỞNG/TỪ VỰNG NHƯNG PHẢI ĐỔI CÁCH DIỄN ĐẠT & TÌNH HUỐNG:
   - Câu mới có thể dùng từ vựng, cấu trúc tương tự để củng cố chủ đề, nhưng PHẢI thay đổi cách diễn đạt, tình huống, chủ ngữ hoặc ngữ cảnh cụ thể.
   - Ví dụ minh họa:
     + Câu cũ: "What do you usually do in your free time?"
     + Câu mới có thể là: "How do you spend your free time after school?" hoặc "Do you like playing badminton in your leisure time?"
   - Hai câu có thể cùng chủ đề nhưng KHÔNG ĐƯỢC GIỐNG NHAU HOÀN TOÀN.
4. MỨC ĐỘ KHÓ: ${currentLevel === 'basic' ? 'Cơ bản (5-8 từ, cấu trúc thì Hiện tại đơn/Hiện tại tiếp diễn chuẩn, dễ đọc)' : currentLevel === 'advanced' ? 'Nâng cao (12-16 từ, câu phức có liên từ because/although/when/if, từ vựng phong phú)' : 'Trung bình (8-12 từ, câu ghép chuẩn ngữ pháp Lớp 8)'}.
5. ĐỊNH DẠNG TRẢ VỀ: Trả về DUY NHẤT JSON hợp lệ:
{
  "en": "[Câu tiếng Anh chuẩn không dấu markdown]",
  "vi": "[Bản dịch tiếng Việt tự nhiên chuẩn xác]",
  "level": "${currentLevel}"
}`;

    const promptText = `Hãy tạo 01 câu luyện nói mới toanh khác biệt về cách diễn đạt cho chủ đề "${currentTopicName}", học sinh: ${studentName || 'Lớp 8'}, cấp độ: "${currentLevel}".`;

    const response = await gemini.models.generateContent({
      model: "gemini-3.7-flash",
      contents: promptText,
      config: {
        systemInstruction,
        temperature: 0.85,
        responseMimeType: "application/json"
      }
    });

    const text = response.text?.trim() || "";
    const parsed = JSON.parse(text);

    if (parsed && parsed.en) {
      const candidateEn = (parsed.en || "").trim();
      const candidateVi = (parsed.vi || "").trim();
      const normCand = normalize(candidateEn);

      // Verify that candidate does not match any used sentence
      const isDuplicate = usedList.some(item => normalize(item) === normCand);

      if (!isDuplicate && candidateEn.length > 5) {
        return res.json({
          success: true,
          sentence: {
            en: candidateEn,
            vi: candidateVi,
            level: parsed.level || currentLevel
          },
          isFallback: false
        });
      }
    }

    // If duplicate was generated by AI, instruct client to use dynamic algorithmic variation
    return res.json({ success: false, isFallback: true, reason: "Duplicate or invalid sentence rejected" });
  } catch (err: any) {
    console.error("Generate Speaking Sentence Error:", err);
    return res.json({ success: false, isFallback: true, error: err?.message });
  }
});

// Speech pronunciation evaluation endpoint (Strict 70% threshold, grounded on actual speech transcript)
app.post("/api/ai/evaluate-speech", async (req, res) => {
  try {
    const { targetSentence, userSpokenText, topicName } = req.body;
    const cleanTarget = (targetSentence || '').trim();
    const cleanSpoken = (userSpokenText || '').trim();

    if (!cleanSpoken) {
      const emptyDiff = analyzeSpeechDiff(cleanTarget, '');
      return res.json({
        isPassed: false,
        score: 0,
        feedback: emptyDiff.feedback,
        praise: emptyDiff.praise,
        problemWords: [],
        problemPhrases: [],
        targetPhrase: '',
        details: { accuracy: 0, fluency: 0, completeness: 0 }
      });
    }

    // 1. Compute deterministic phonological & lexical difference grounded on actual transcript
    const diff = analyzeSpeechDiff(cleanTarget, cleanSpoken);

    // 2. Query Gemini AI for natural teacher evaluation if available (with 8s timeout)
    const gemini = getGemini();
    if (process.env.GEMINI_API_KEY && gemini) {
      try {
        const evalPrompt = `Bạn là Giám khảo AI kiêm Giáo viên Nói Tiếng Anh Lớp 8 Bộ GD&ĐT.
Hãy phân tích chính xác câu học sinh vừa đọc (nhận diện qua microphone) so với câu mẫu chuẩn.

- CÂU MẪU CHUẨN: "${cleanTarget}"
- CÂU HỌC SINH VỪA ĐỌC (nhận diện qua Mic): "${cleanSpoken}"
- CHỦ ĐỀ: "${topicName || 'Tiếng Anh Lớp 8'}"

QUY TẮC BẮT BUỘC THEO YÊU CẦU SƯ PHẠM:
1. ĐÁNH GIÁ THỰC TẾ & KHÔNG TỰ ĐOÁN LỖI:
   - Nhận xét PHẢI dựa trên kết quả nhận diện giọng nói thực tế ("${cleanSpoken}") so với câu mẫu chuẩn ("${cleanTarget}").
   - TUYỆT ĐỐI KHÔNG nhận xét lỗi nếu hệ thống không có đủ dữ liệu để xác định lỗi đó. Khi không nghe rõ hoặc không có đủ dữ liệu, yêu cầu học sinh nói lại.
   - KHÔNG tự đoán hoặc bịa lỗi nếu các từ học sinh đã đọc đúng.
   - KHÔNG được nhận xét chung chung như "Em cần luyện phát âm thêm". Phải chỉ ra đúng từ/cụm từ cần cải thiện.

2. NGƯỠNG ĐÁNH GIÁ VÀ ĐIỀU KIỆN QUA CÂU:
   - Điểm phát âm tính trên thang 100.
   - NẾU ĐẠT TỪ 70% TRỞ LÊN (score >= 70):
     * isPassed = true.
     * Khen ngắn gọn, sát với phát âm thực tế (nêu cụ thể các từ học sinh đã phát âm rõ ràng, chuẩn xác).
     * Mở nút "➡️ CÂU TIẾP THEO". Chờ học sinh tự bấm nút mới chuyển câu. Tuyệt đối KHÔNG tự động chuyển câu.
   - NẾU DƯỚI 70% (score < 70):
     * isPassed = false.
     * KHÔNG mở nút "CÂU TIẾP THEO".
     * Xác định từ hoặc CỤM TỪ cụ thể học sinh cần cải thiện (ví dụ: 'play badminton' hoặc 'traditional games' hoặc 'usually').
     * Hiển thị chính xác cụm từ đó trong nhận xét.
     * Giải thích ngắn gọn cụm từ đang được phát âm chưa chuẩn ở đâu (âm nào, trọng âm nào).
     * Hướng dẫn cách phát âm cụm từ đó từng bước, dễ hiểu với học sinh lớp 8.
     * Nếu là cụm từ nhiều từ: hướng dẫn học sinh đọc chậm từng từ rồi ghép lại thành cả cụm.
     * Câu mở đầu nhận xét phải theo mẫu chuẩn: "Em cần cải thiện cụm **'[cụm từ]'** (hoặc từ **'[từ]'**). Hãy đọc chậm từng từ, sau đó ghép thành cả cụm. Thầy đọc mẫu, em nghe và nói lại nhé."
     * Yêu cầu học sinh nói lại cụm từ/câu đó để kiểm tra lần nữa.

Trả về DUY NHẤT định dạng JSON:
{
  "score": [số nguyên từ 0 đến 100],
  "isPassed": [true nếu score >= 70, false nếu < 70],
  "targetPhrase": "[cụm từ hoặc từ chính cần cải thiện, ví dụ: 'play badminton']",
  "isPhrase": [true nếu là cụm từ >= 2 từ, false nếu 1 từ],
  "praise": "[Câu nhận xét chính từ thầy cô, ví dụ: 'Em cần cải thiện cụm **play badminton**. Hãy đọc chậm từng từ, sau đó ghép thành cả cụm. Thầy đọc mẫu, em nghe và nói lại nhé.']",
  "matchedWords": ["[các từ phát âm tốt]"],
  "problemPhrases": [
    {
      "phrase": "[cụm từ hoặc từ, ví dụ: 'play badminton']",
      "isPhrase": true,
      "ipa": "[phiên âm IPA cả cụm, ví dụ: '/pleɪ ˈbædmɪntən/']",
      "viPhonetic": "[đọc tiếng Việt, ví dụ: 'p-lêi bát-min-tơn']",
      "explanation": "[giải thích ngắn gọn âm cần chú ý, ví dụ: 'Chú ý âm /eɪ/ trong play và trọng âm bad trong badminton']",
      "stepGuide": "[hướng dẫn từng bước: Bước 1 đọc play -> Bước 2 đọc badminton -> Bước 3 ghép cả cụm]",
      "words": [
        {
          "word": "play",
          "ipa": "/pleɪ/",
          "viPhonetic": "p-lêi",
          "tip": "Âm /eɪ/ mở miệng nhẹ"
        },
        {
          "word": "badminton",
          "ipa": "/ˈbæd.mɪn.tən/",
          "viPhonetic": "bát-min-tơn",
          "tip": "Nhấn âm 1 bát"
        }
      ]
    }
  ],
  "problemWords": [
    {
      "word": "[từ]",
      "ipa": "[phiên âm IPA]",
      "viGuide": "[cách đọc tiếng Việt]",
      "note": "[mẹo phát âm]"
    }
  ],
  "feedback": "[Toàn bộ văn bản nhận xét đầy đủ và sư phạm]"
}`;

        const timeoutRace = new Promise<null>((resolve) => setTimeout(() => resolve(null), 8000));
        const aiCall = gemini.models.generateContent({
          model: "gemini-2.5-flash",
          contents: evalPrompt,
          config: {
            temperature: 0.1,
            maxOutputTokens: 800,
            responseMimeType: "application/json"
          }
        });

        const aiResponse = await Promise.race([aiCall, timeoutRace]);

        if (aiResponse && aiResponse.text) {
          const aiData = JSON.parse(aiResponse.text || "{}");
          if (typeof aiData.score === 'number') {
            const finalScore = Math.min(100, Math.max(0, Math.round(aiData.score)));
            const isPassed = finalScore >= 70;
            
            const problemPhrases = (aiData.problemPhrases && aiData.problemPhrases.length > 0)
              ? aiData.problemPhrases
              : diff.problemPhrases;

            const targetPhrase = aiData.targetPhrase || diff.targetPhrase || (problemPhrases && problemPhrases[0]?.phrase) || '';

            let feedback = aiData.feedback;
            if (!feedback || typeof feedback !== 'string') {
              if (isPassed) {
                feedback = `[KẾT QUẢ]: 🎉 ĐẠT YÊU CẦU (${finalScore}/100) — ĐẠT CHUẨN ≥ 70%

🌟 NHẬN XÉT SÁT THỰC TẾ:
${aiData.praise || 'Em phát âm to, rõ ràng và đạt yêu cầu!'}

✅ TỪ PHÁT ÂM TỐT: ${(aiData.matchedWords || diff.matchedWords).join(', ')}

💡 BƯỚC TIẾP THEO:
Nút "➡️ CÂU TIẾP THEO" đã được mở khóa! Em hãy tự bấm nút khi sẵn sàng chuyển sang câu mới nhé. (Hệ thống không tự động chuyển câu).`;
              } else {
                const primary = problemPhrases && problemPhrases[0];
                const teacherMsg = aiData.praise || (primary
                  ? (primary.isPhrase
                      ? `Em cần cải thiện cụm **‘${primary.phrase}’**. Hãy đọc chậm từng từ, sau đó ghép thành cả cụm. Thầy đọc mẫu, em nghe và nói lại nhé.`
                      : `Em cần cải thiện từ **‘${primary.phrase}’**. Hãy đọc chậm từng âm tiết, chú ý bật rõ âm đuôi. Thầy đọc mẫu, em nghe và nói lại nhé.`)
                  : 'Em cần phát âm to, rõ ràng từng từ trong câu mẫu.');

                const phraseDetail = (problemPhrases || []).map((p: any) => {
                  const label = p.isPhrase ? `🎯 Cụm từ cần sửa: "${p.phrase}"` : `🎯 Từ cần sửa: "${p.phrase}"`;
                  const wordsInfo = (p.words || []).map((w: any) => `  • "${w.word}" ${w.ipa || ''} (Đọc: ${w.viPhonetic || w.viGuide || ''}) → ${w.tip || w.note || ''}`).join('\n');
                  return `${label}\n${wordsInfo}\n👉 Hướng dẫn: ${p.stepGuide || ''}`;
                }).join('\n\n');

                feedback = `[KẾT QUẢ]: ⚠️ CHƯA ĐẠT (${finalScore}/100) — DƯỚI 70%

📢 NHẬN XÉT TỪ THẦY CÔ:
${teacherMsg}

🔍 CHI TIẾT CỤM TỪ / TỪ CẦN CẢI THIỆN:
${phraseDetail || '• Chú ý phát âm rõ từng từ và bật rõ âm đuôi.'}

📢 HƯỚNG DẪN THỰC HÀNH LẠI:
1. Nút "CÂU TIẾP THEO" chưa mở (cần đạt từ 70% trở lên để chuyển câu).
2. Em hãy bấm nghe phát âm mẫu chậm từng từ/cụm từ bên dưới.
3. Sau đó bấm "🔄 3. Bấm để Đọc lại câu này" để kiểm tra lại lần nữa nhé!`;
              }
            }

            return res.json({
              isPassed,
              score: finalScore,
              feedback,
              praise: aiData.praise || (isPassed ? 'Tốt lắm, em đã phát âm đạt yêu cầu!' : diff.praise),
              targetPhrase,
              problemPhrases: problemPhrases || diff.problemPhrases,
              problemWords: aiData.problemWords && aiData.problemWords.length > 0 ? aiData.problemWords : diff.problemWords,
              matchedWords: aiData.matchedWords || diff.matchedWords,
              details: {
                accuracy: finalScore,
                fluency: isPassed ? Math.min(100, finalScore + 4) : finalScore,
                completeness: finalScore
              }
            });
          }
        }
      } catch (aiErr) {
        console.error("Gemini speech eval error, using grounded phonetic diff fallback:", aiErr);
      }
    }

    // Deterministic fallback strictly enforcing >= 70% threshold with exact phrase/word diff
    return res.json({
      isPassed: diff.isPassed,
      score: diff.score,
      feedback: diff.feedback,
      praise: diff.praise,
      targetPhrase: diff.targetPhrase,
      problemPhrases: diff.problemPhrases,
      problemWords: diff.problemWords,
      matchedWords: diff.matchedWords,
      details: {
        accuracy: diff.score,
        fluency: diff.isPassed ? Math.min(100, diff.score + 4) : diff.score,
        completeness: diff.score
      }
    });
  } catch (error) {
    console.error("Speech eval endpoint fatal error:", error);
    const cleanTarget = (req.body?.targetSentence || '').trim();
    const cleanSpoken = (req.body?.userSpokenText || '').trim();
    const fallbackDiff = analyzeSpeechDiff(cleanTarget, cleanSpoken);

    return res.json({
      isPassed: fallbackDiff.isPassed,
      score: fallbackDiff.score,
      feedback: fallbackDiff.feedback,
      praise: fallbackDiff.praise,
      targetPhrase: fallbackDiff.targetPhrase,
      problemPhrases: fallbackDiff.problemPhrases,
      problemWords: fallbackDiff.problemWords,
      matchedWords: fallbackDiff.matchedWords,
      details: { accuracy: fallbackDiff.score, fluency: fallbackDiff.score, completeness: fallbackDiff.score }
    });
  }
});

// AI Writing Evaluation Endpoint (Accurate & Independent per student essay for Units 1-12 - Quality over Length)
const UNIT_WRITING_SPECS: Record<number, {
  title: string;
  topic: string;
  grammarFocus: string;
  expectedContent: string;
  keywords: string[];
}> = {
  1: {
    title: "Leisure Activities (Hoạt động giải trí)",
    topic: "Sở thích và hoạt động giải trí trong thời gian rảnh",
    grammarFocus: "Động từ chỉ sở thích + V-ing (like, love, enjoy, fancy, prefer, adore + V-ing; hate, detest + V-ing). Thì Hiện tại đơn.",
    expectedContent: "Nêu tên hoạt động giải trí, làm cùng ai, khi nào, cảm xúc và lợi ích thư giãn/sáng tạo.",
    keywords: ["leisure time", "free time", "hobby", "fancy", "enjoy", "like", "playing", "crafts", "origami", "relieve stress", "relax"]
  },
  2: {
    title: "Life in the Countryside (Cuộc sống ở Nông thôn)",
    topic: "Cuộc sống ở nông thôn hoặc chuyến thăm làng quê",
    grammarFocus: "Cấp so sánh của tính từ và trạng từ (more peacefully, faster, more hospitable, greener than).",
    expectedContent: "Miêu tả không khí trong lành, cánh đồng lúa, sự mến khách của người dân làng quê và cảm xúc yên bình.",
    keywords: ["countryside", "village", "paddy field", "peaceful", "fresh air", "hospitable villagers", "harvest", "scenery", "calm"]
  },
  3: {
    title: "Teenagers (Tuổi Thiếu niên)",
    topic: "Câu lạc bộ học đường hoặc cách giải tỏa căng thẳng sau giờ học",
    grammarFocus: "Câu ghép và câu phức với các liên từ nối (and, but, or, so, because, although, however, therefore).",
    expectedContent: "Chia sẻ về câu lạc bộ tham gia hoặc các cách giảm stress học đường, tăng cường sự tự tin và tình bạn.",
    keywords: ["school club", "peer pressure", "stress", "relax", "homework", "teamwork", "confidence", "friends", "balance"]
  },
  4: {
    title: "Ethnic Groups of Viet Nam (Các Dân tộc Việt Nam)",
    topic: "Một dân tộc thiểu số ở Việt Nam hoặc lễ hội truyền thống",
    grammarFocus: "Câu hỏi Yes/No, câu hỏi Wh- và mạo từ (a, an, the), tính từ miêu tả đặc trưng văn hóa.",
    expectedContent: "Giới thiệu tên dân tộc (Hmong, Tay, Thai...), nơi sinh sống, trang phục thổ cẩm rực rỡ, nhà sàn hoặc lễ hội đặc sắc.",
    keywords: ["ethnic minority", "stilt house", "costume", "festival", "terraced field", "weaving", "heritage", "rich culture"]
  },
  5: {
    title: "Our Customs and Traditions (Phong tục và Truyền thống)",
    topic: "Phong tục ngày Tết hoặc truyền thống gia đình",
    grammarFocus: "Động từ khiếm khuyết chỉ bổn phận & lời khuyên (should, shouldn't, must, have to, follow the tradition of).",
    expectedContent: "Mô tả phong tục gia đình dịp Tết (gói bánh chưng, chúc Tết, lì xì, sum vầy) và ý nghĩa giữ gìn văn hóa.",
    keywords: ["tradition", "custom", "Tet holiday", "banh chung", "family reunion", "lucky money", "ancestors", "respect elders"]
  },
  6: {
    title: "Lifestyles (Lối sống)",
    topic: "Lối sống hàng ngày và cách xây dựng thói quen lành mạnh",
    grammarFocus: "Câu điều kiện loại 1 (If + Present Simple, S + will/can + V-inf).",
    expectedContent: "Nêu thói quen ăn uống lành mạnh, tập thể dục, hạn chế thời gian dùng thiết bị điện tử để nâng cao sức khỏe.",
    keywords: ["lifestyle", "healthy habit", "exercise", "balanced diet", "screen time", "well-being", "energy", "fitness"]
  },
  7: {
    title: "Environmental Protection (Bảo vệ Môi trường)",
    topic: "Hành động của học sinh để bảo vệ môi trường",
    grammarFocus: "Mệnh đề trạng ngữ chỉ nguyên nhân (because, since, as) và kết quả (so).",
    expectedContent: "Đề xuất các hành động cụ thể: giảm đồ nhựa dùng 1 lần, tiết kiệm điện nước, trồng cây xanh, tái chế rác.",
    keywords: ["protect environment", "plant trees", "recycle plastic", "save electricity", "cloth bags", "green planet", "waste"]
  },
  8: {
    title: "Shopping (Mua sắm)",
    topic: "Thói quen mua sắm thông minh và mẹo tiêu dùng thông thái",
    grammarFocus: "Thì Hiện tại đơn diễn tả lịch trình/thời khóa biểu tương lai (opens at, starts at, ends on).",
    expectedContent: "Chia sẻ cách lập danh sách đồ cần mua, so sánh giá, săn mã giảm giá và quản lý chi tiêu hợp lý.",
    keywords: ["shopping", "discount", "budget", "price tag", "smart consumer", "compare prices", "bargain", "receipt"]
  },
  9: {
    title: "Natural Disasters (Thiên tai)",
    topic: "Chuẩn bị phòng chống thiên tai (bão lũ, động đất)",
    grammarFocus: "Thì Quá khứ tiếp diễn (was/were + V-ing) và kết hợp Quá khứ đơn với When/While.",
    expectedContent: "Nêu các bước chuẩn bị khẩn cấp: chuẩn bị túi cứu hộ (nước, đèn pin, thuốc), chằng chống nhà cửa, theo dõi cảnh báo cứu hộ.",
    keywords: ["natural disaster", "storm", "flood", "emergency kit", "evacuate", "reinforce house", "safety", "weather forecast"]
  },
  10: {
    title: "Communication in the Future (Giao tiếp trong Tương lai)",
    topic: "Dự đoán cách giới trẻ giao tiếp trong 20 năm tới",
    grammarFocus: "Thì Tương lai tiếp diễn (S + will be + V-ing) và giới từ chỉ thời gian/nơi chốn.",
    expectedContent: "Dự đoán công nghệ mới: kính thông minh, hình ảnh không gian 3D (hologram), thần giao cách cảm, dịch thuật AI tức thì.",
    keywords: ["communication", "3D hologram", "telepathy", "VR glasses", "AI translator", "future device", "smart glasses", "connect"]
  },
  11: {
    title: "Science and Technology (Khoa học và Công nghệ)",
    topic: "Phát minh khoa học công nghệ hữu ích trong đời sống",
    grammarFocus: "Câu gián tiếp dạng trần thuật (Reported Speech - Statements) với quy tắc lùi thì và đổi đại từ.",
    expectedContent: "Giới thiệu phát minh (năng lượng mặt trời, AI, robot hình người, y học nano) và lợi ích nâng cao chất lượng cuộc sống.",
    keywords: ["invention", "artificial intelligence", "solar panels", "smart devices", "convenient", "human life", "robot", "breakthrough"]
  },
  12: {
    title: "Life on Other Planets (Sự sống trên Hành tinh Khác)",
    topic: "Tưởng tượng về cuộc sống trên sao Hỏa hoặc hành tinh khác",
    grammarFocus: "Câu hỏi gián tiếp (Reported Questions - Yes/No questions với if/whether & Wh-questions).",
    expectedContent: "Tưởng tượng nơi ở (mái vòm oxy), phương tiện di chuyển, môi trường không trọng lượng và trải nghiệm thám hiểm không gian.",
    keywords: ["Mars", "spacecraft", "gravity", "oxygen dome", "space settlement", "extraterrestrial", "alien", "telescope", "astronaut"]
  }
};

app.post("/api/ai/evaluate-writing", async (req, res) => {
  try {
    const { prompt, essayText, promptVi, targetWords, suggestedKeywords, studentName, className, unitId, unitTitle, unitTopic } = req.body;
    const cleanEssay = (essayText || "").trim();
    const parsedUnitId = Number(unitId) || 1;
    const unitSpec = UNIT_WRITING_SPECS[parsedUnitId] || UNIT_WRITING_SPECS[1];
    const cleanPrompt = (prompt || unitSpec.topic).trim();
    const gemini = getGemini();

    if (!cleanEssay) {
      return res.json({
        score: 0,
        feedback: `Chưa có nội dung bài viết. Hãy nhập câu tiếng Anh hoàn chỉnh theo yêu cầu của Unit ${parsedUnitId} (${unitSpec.topic}) nhé!`,
        strengths: "Chưa có nội dung.",
        improvements: `Hãy viết ít nhất 2-3 câu tiếng Anh có đầy đủ Chủ ngữ và Vị ngữ về chủ đề: ${unitSpec.topic}.`,
        suggestions: [`Bắt đầu bằng cấu trúc gợi ý của Unit ${parsedUnitId}.`]
      });
    }

    if (!process.env.GEMINI_API_KEY || !gemini) {
      const heuristicResult = evaluateEssayHeuristically(cleanEssay, cleanPrompt, parsedUnitId, targetWords, suggestedKeywords);
      return res.json(heuristicResult);
    }

    const systemInstruction = `Bạn là Giáo viên Tiếng Anh THCS giàu kinh nghiệm (chương trình Tiếng Anh 8 Global Success) chấm bài viết Unit ${parsedUnitId} - ${unitSpec.title}.

BẮT BUỘC ĐỌC VÀ PHÂN TÍCH TOÀN BỘ BÀI VIẾT THỰC TẾ CỦA HỌC SINH TRƯỚC KHI CHẤM:

1. TIÊU CHÍ ĐÁNH GIÁ VÀ THANG ĐIỂM THỰC TẾ (Thang 100 điểm):
   - 90 - 100 điểm: Bài viết xuất sắc, câu hoàn chỉnh, đúng ngữ pháp trọng tâm (${unitSpec.grammarFocus}), từ vựng phong phú, ý tưởng mạch lạc, bám sát chủ đề (${unitSpec.topic}).
   - 75 - 89 điểm: Bài viết tốt, câu hoàn chỉnh có nghĩa, bám sát chủ đề, có thể có 1-2 lỗi nhỏ về chính tả/dấu câu hoặc chia thì nhẹ nhưng người đọc vẫn hiểu rõ ràng ý tưởng.
   - 55 - 74 điểm: Bài viết đạt mức khá, truyền tải được ý chính đúng chủ đề nhưng còn một số lỗi ngữ pháp, cấu trúc câu chưa đa dạng hoặc có câu dịch word-by-word.
   - 35 - 54 điểm: Bài viết còn nhiều lỗi ngữ pháp, cấu trúc câu chưa hoàn chỉnh nhưng vẫn thể hiện được ý tưởng liên quan đến chủ đề.
   - 15 - 34 điểm: Bài chỉ gồm vài từ đơn lẻ ghép lại, chưa thành câu trọn vẹn hoặc gần như không diễn đạt được ý.
   - 0 điểm: CHỈ áp dụng khi bài nộp HOÀN TOÀN BỎ TRỐNG, gõ phím ngẫu nhiên vô nghĩa (spam/gibberish), hoặc 100% không liên quan chủ đề.

2. NGUYÊN TẮC QUAN TRỌNG:
   - Nếu bài có lỗi sai nhưng vẫn hiểu được và đúng chủ đề => BẮT BUỘC CHẤM ĐIỂM THEO CHẤT LƯỢNG THỰC TẾ (từ 50-85 điểm tùy mức độ), TUYỆT ĐỐI KHÔNG ĐƯỢC CHO 0 ĐIỂM.
   - Tiêu chí độ dài (số từ): Kiểm tra số từ để đưa ra lời khuyên mở rộng ý, nhưng KHÔNG được lấy số lượng từ làm tiêu chí chính để quyết định điểm (bài ngắn 2-3 câu hoàn chỉnh đúng ngữ pháp vẫn chấm điểm tốt).
   - Nhận xét (feedback, strengths, improvements) PHẢI trích dẫn đúng câu chữ, ý tưởng thực tế học sinh vừa viết, TUYỆT ĐỐI không dùng nhận xét mẫu chung chung.
   - Chỉ rõ cụ thể từng lỗi sai (nếu có) và hướng dẫn cách sửa đúng.

3. ĐỊNH DẠNG JSON TRẢ VỀ:
{
  "score": 85,
  "feedback": "Nhận xét chi tiết, chân thực (2-3 câu), trích dẫn cụ thể nội dung học sinh đã viết",
  "strengths": "Điểm mạnh thực tế từ bài viết (từ vựng, ý tưởng hoặc ngữ pháp đúng)",
  "improvements": "Lỗi sai cụ thể cần cải thiện (kèm cách sửa) hoặc 'Bài viết chuẩn ngữ pháp và đúng yêu cầu.'",
  "correctedText": "Đoạn văn hoàn chỉnh đã sửa chuẩn ngữ pháp và cách diễn đạt",
  "suggestions": ["Gợi ý cụ thể 1", "Gợi ý cụ thể 2"]
}`;

    const userPrompt = `ĐỀ BÀI UNIT ${parsedUnitId}: "${cleanPrompt}"
${promptVi ? `(Dịch nghĩa: "${promptVi}")` : ''}
Chủ đề Unit ${parsedUnitId}: ${unitSpec.topic}
Ngữ pháp trọng tâm Unit ${parsedUnitId}: ${unitSpec.grammarFocus}

BÀI VIẾT CỦA HỌC SINH (ĐỌC VÀ PHÂN TÍCH TOÀN BỘ NỘI DUNG THỰC TẾ):
"""
${cleanEssay}
"""

Hãy đọc toàn bộ bài viết trên, phân tích từ vựng, ngữ pháp, độ liên quan chủ đề và cách diễn đạt. Chấm điểm theo chất lượng thực tế (không cho 0 nếu bài có ý và hiểu được), chỉ rõ lỗi sai cụ thể và cung cấp bài sửa hoàn chỉnh.`;

    const geminiPromise = gemini.models.generateContent({
      model: "gemini-3.7-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.2,
        maxOutputTokens: 700,
      },
    });

    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("AI evaluation timeout")), 12000)
    );

    const response: any = await Promise.race([geminiPromise, timeoutPromise]);

    let resultData = null;
    try {
      if (response && response.text) {
        resultData = JSON.parse(response.text);
      }
    } catch (parseErr) {
      console.warn("JSON parse error from Gemini writing eval:", parseErr);
    }

    if (resultData && typeof resultData.score === 'number') {
      const calculatedScore = Math.min(100, Math.max(0, Math.round(resultData.score)));
      return res.json({
        score: calculatedScore,
        feedback: resultData.feedback || "Đã hoàn thành đánh giá bài viết theo tiêu chuẩn Tiếng Anh 8.",
        strengths: resultData.strengths || "Đã có cố gắng diễn đạt câu tiếng Anh bám sát chủ đề.",
        improvements: resultData.improvements || "Bài viết chuẩn ngữ pháp và đúng yêu cầu.",
        correctedText: resultData.correctedText || cleanEssay,
        suggestions: Array.isArray(resultData.suggestions) ? resultData.suggestions.slice(0, 3) : []
      });
    }

    const heuristic = evaluateEssayHeuristically(cleanEssay, cleanPrompt, parsedUnitId, targetWords, suggestedKeywords);
    return res.json(heuristic);
  } catch (error: any) {
    console.error("Evaluate Writing Error:", error);
    const cleanEssay = (req.body?.essayText || "").trim();
    const unitId = Number(req.body?.unitId) || 1;
    const cleanPrompt = (req.body?.prompt || UNIT_WRITING_SPECS[unitId]?.topic || "Tiếng Anh 8").trim();
    const targetWords = req.body?.targetWords;
    const suggestedKeywords = req.body?.suggestedKeywords;
    const heuristic = evaluateEssayHeuristically(cleanEssay, cleanPrompt, unitId, targetWords, suggestedKeywords);
    return res.json(heuristic);
  }
});

// Heuristic essay evaluation logic for Units 1 to 12 (Quality & Correctness over Length)
function evaluateEssayHeuristically(
  essayText: string,
  prompt: string,
  unitId: number = 1,
  targetWords?: number,
  suggestedKeywords?: string[]
): {
  score: number;
  feedback: string;
  strengths: string;
  improvements: string;
  correctedText: string;
  suggestions: string[];
} {
  const text = (essayText || "").trim();
  const rawWords = text.split(/\s+/).filter(Boolean);
  const wordCount = rawWords.length;
  const lowerText = text.toLowerCase();
  const unitSpec = UNIT_WRITING_SPECS[unitId] || UNIT_WRITING_SPECS[1];

  // 1. Spam & Gibberish Detection
  const commonEnglishWords = new Set([
    'i', 'you', 'he', 'she', 'it', 'we', 'they', 'my', 'your', 'his', 'her', 'our', 'their',
    'is', 'am', 'are', 'was', 'were', 'have', 'has', 'had', 'do', 'does', 'did', 'can', 'will', 'could', 'would', 'should', 'must',
    'in', 'on', 'at', 'to', 'for', 'with', 'about', 'from', 'by', 'like', 'love', 'enjoy', 'play', 'go', 'study', 'live', 'make',
    'and', 'but', 'so', 'because', 'although', 'if', 'when', 'while', 'since', 'as', 'very', 'really', 'good', 'time', 'school', 'family', 'friend',
    'the', 'a', 'an', 'this', 'that', 'these', 'those', 'there', 'leisure', 'hobby', 'sport', 'book', 'game', 'music', 'nature',
    'people', 'day', 'usually', 'often', 'always', 'sometimes', 'help', 'feel', 'life', 'village', 'countryside', 'paddy', 'peaceful',
    'club', 'stress', 'costume', 'festival', 'tradition', 'custom', 'tet', 'healthy', 'diet', 'protect', 'environment', 'shopping',
    'discount', 'disaster', 'storm', 'future', 'robot', 'science', 'technology', 'invention', 'planet', 'mars', 'alien', 'space',
    'going', 'reading', 'cooking', 'swimming', 'watching', 'crafts', 'origami', 'football', 'badminton', 'volleyball'
  ]);

  let recognizedWordsCount = 0;
  let gibberishWordsCount = 0;

  rawWords.forEach(w => {
    const cleanW = w.toLowerCase().replace(/[^a-z]/g, '');
    if (!cleanW) return;
    if (commonEnglishWords.has(cleanW) || cleanW.length <= 2) {
      recognizedWordsCount++;
    } else if (/(.)\1{3,}/.test(cleanW) || cleanW.length > 18 || !/[aeiouy]/.test(cleanW)) {
      gibberishWordsCount++;
    } else {
      recognizedWordsCount++;
    }
  });

  if (gibberishWordsCount > rawWords.length * 0.4 || (wordCount > 3 && recognizedWordsCount === 0)) {
    return {
      score: 10,
      feedback: `Bài viết của em chứa các ký tự ngẫu nhiên hoặc từ ngữ chưa rõ nghĩa ('${text.slice(0, 30)}...'). Em hãy viết các câu tiếng Anh hoàn chỉnh về chủ đề ${unitSpec.topic} để được chấm điểm nhé!`,
      strengths: "Chưa có câu tiếng Anh hợp lệ.",
      improvements: "1. Dùng từ tiếng Anh có nghĩa và tránh lặp phím ngẫu nhiên.\n2. Viết câu có đầy đủ Chủ ngữ (S) và Vị ngữ (V).",
      correctedText: `In my free time, I like playing badminton with my friends. It helps me relax.`,
      suggestions: [
        `Sử dụng từ vựng trọng tâm của Unit ${unitId}: ${unitSpec.keywords.slice(0, 3).join(', ')}.`,
        "Viết các câu đơn giản có đầy đủ Chủ ngữ (S) và Vị ngữ (V)."
      ]
    };
  }

  // 2. Kiểm tra chuỗi từ rời rạc, không cấu thành câu (Incoherent / Disjointed Word Chain)
  const hasMultipleConsecutiveConjunctions = /\b(and|or|but|so|to|with|in|at)\s+(and|or|but|so|to|with|in|at)\b/i.test(lowerText);
  const hasConsecutiveRawVerbs = /\b(like|love|enjoy|prefer|fancy|hate|detest)\s+(like|love|enjoy|prefer|fancy|hate|detest)\b/i.test(lowerText);
  const hasGoingLoveLikePattern = /\b(going|coming|doing)\s+(like|love|enjoy)\b/i.test(lowerText);
  
  // Kiểm tra xem bài có ít nhất 1 động từ được dùng đúng trong cấu trúc câu không
  const hasValidSubjectVerbClause = /\b(i|we|they|you|he|she|my\s+\w+|people|students)\s+(like|likes|love|loves|enjoy|enjoys|prefer|prefers|fancy|fancies|play|plays|go|goes|study|studies|is|are|am|was|were|can|will|should|must)\s+[a-z]+/i.test(lowerText);

  const isDisjointedWordsOnly = (hasMultipleConsecutiveConjunctions || hasConsecutiveRawVerbs || hasGoingLoveLikePattern || (!hasValidSubjectVerbClause && wordCount <= 6));

  if (isDisjointedWordsOnly) {
    const knownWordsFound = rawWords.filter(w => commonEnglishWords.has(w.toLowerCase().replace(/[^a-z]/g, '')));
    const sampleWords = knownWordsFound.slice(0, 4).join(', ');

    return {
      score: 25,
      feedback: `Bài làm của em mới chỉ là các từ đơn lẻ xếp cạnh nhau ('${text}'), chưa tạo thành câu hoàn chỉnh có nghĩa để diễn đạt chủ đề ${unitSpec.title}. Hãy viết thành câu trọn vẹn để đạt điểm cao hơn nhé!`,
      strengths: sampleWords ? `Em đã biết và gõ được một số từ tiếng Anh: ${sampleWords}.` : "Đã có cố gắng nhập từ tiếng Anh.",
      improvements: `1. Các từ em viết ('${text}') chưa kết nối thành câu có nghĩa.\n2. Cần viết câu hoàn chỉnh có đầy đủ Chủ ngữ (I / We...) + Động từ (like / enjoy...) + Tân ngữ (ví dụ: 'I like playing football.').\n3. Viết hoa đầu câu và đặt dấu chấm kết thúc câu.`,
      correctedText: unitId === 1 
        ? "In my free time, I like playing badminton because I love sports. It helps me relax." 
        : `I really enjoy learning about ${unitSpec.title}. It is very interesting.`,
      suggestions: [
        `Gợi ý mẫu câu Unit ${unitId}: 'In my free time, I like + V-ing...'`,
        "Hãy viết thành câu hoàn chỉnh thay vì chỉ liệt kê các từ đơn lẻ."
      ]
    };
  }

  // 3. Phân tích ngữ pháp và nội dung chi tiết theo từng Unit
  const detectedErrors: string[] = [];
  const detectedMerits: string[] = [];

  // General Mechanics
  if (text.length > 0 && !/[.!?]$/.test(text)) {
    detectedErrors.push("Cuối câu cần có dấu chấm câu kết thúc (.).");
  }
  if (text.includes(' i ') || text.startsWith('i ') || /^[a-z]/.test(text)) {
    detectedErrors.push("Đại từ nhân xưng 'I' và chữ cái đầu câu phải viết hoa.");
  }
  if (/\b(i\s+very\s+like|i\s+very\s+love)\b/i.test(lowerText)) {
    detectedErrors.push("Dùng 'I really like' hoặc 'I love' thay cho 'I very like'.");
  }

  // Unit Specific Grammar & Keywords
  const allKeywords = [...unitSpec.keywords, ...(suggestedKeywords || [])];
  let keywordMatchCount = 0;
  const matchedKeywordsList: string[] = [];
  allKeywords.forEach(kw => {
    if (lowerText.includes(kw.toLowerCase())) {
      keywordMatchCount++;
      if (matchedKeywordsList.length < 3) matchedKeywordsList.push(kw);
    }
  });

  if (unitId === 1) {
    if (/\b(like|enjoy|love|fancy|prefer|detest)\s+(play|read|listen|watch|cook|swim|do|go|sing|draw)\b/i.test(lowerText)) {
      detectedErrors.push("Sau like/enjoy/love/fancy cần dùng V-ing (ví dụ: 'like playing', 'enjoy reading').");
    }
    if (/football|badminton|volleyball|soccer|swimming|reading|cooking|origami|crafts|games|music/i.test(lowerText)) {
      const match = lowerText.match(/football|badminton|volleyball|soccer|swimming|reading|cooking|origami|crafts|games|music/i);
      detectedMerits.push(`Em đã nêu cụ thể hoạt động giải trí yêu thích ('${match ? match[0] : 'hoạt động'}') đúng chủ đề Unit 1.`);
    }
  } else if (unitId === 2) {
    if (/\b(more\s+peaceful\s+than|more\s+fast\s+than)\b/i.test(lowerText)) {
      detectedErrors.push("Chú ý dạng so sánh đúng: 'faster than', 'more peacefully than'.");
    }
    if (/village|countryside|paddy|peaceful|fresh air|nature|people/i.test(lowerText)) {
      detectedMerits.push("Em đã miêu tả được cảnh sắc và cuộc sống thanh bình ở nông thôn đúng chủ đề Unit 2.");
    }
  } else if (unitId === 3) {
    if (/club|stress|pressure|friend|homework|activity/i.test(lowerText)) {
      detectedMerits.push("Em đã chia sẻ đúng về hoạt động câu lạc bộ/áp lực học đường của tuổi thiếu niên Unit 3.");
    }
  } else if (unitId === 5) {
    if (/\b(should\s+to|must\s+to)\b/i.test(lowerText)) {
      detectedErrors.push("Sau động từ khiếm khuyết 'should/must' dùng động từ nguyên mẫu không 'to' (V-bare).");
    }
    if (/tradition|custom|tet|banh chung|family|reunion|lucky money/i.test(lowerText)) {
      detectedMerits.push("Em đã viết đúng về nét đẹp phong tục truyền thống ngày Tết của Unit 5.");
    }
  } else if (unitId === 6) {
    if (/\bif\s+.*\s+will\s+.*\s+will\b/i.test(lowerText)) {
      detectedErrors.push("Trong mệnh đề If của câu điều kiện loại 1, dùng thì Hiện tại đơn (không dùng 'will' trong mệnh đề If).");
    }
    if (/lifestyle|healthy|habit|exercise|food|diet|sport/i.test(lowerText)) {
      detectedMerits.push("Em đã đề cập đúng các thói quen xây dựng lối sống lành mạnh của Unit 6.");
    }
  } else if (unitId === 7) {
    if (/protect|environment|plastic|recycle|plant|tree|save/i.test(lowerText)) {
      detectedMerits.push("Em đã nêu được các giải pháp thiết thực bảo vệ môi trường của Unit 7.");
    }
  } else if (unitId === 8) {
    if (/\bthe\s+.*\s+is\s+open\s+at\b/i.test(lowerText)) {
      detectedErrors.push("Dùng thì Hiện tại đơn cho lịch trình: 'opens at' hoặc 'is open from...'.");
    }
  }

  const isRelevant = keywordMatchCount > 0 || detectedMerits.length > 0;
  if (isRelevant && detectedMerits.length === 0) {
    detectedMerits.push(`Em đã sử dụng được các từ vựng liên quan đến chủ đề ${unitSpec.topic} (${matchedKeywordsList.join(', ')}).`);
  }

  if (detectedErrors.length === 0 && isRelevant) {
    detectedMerits.push("Ngữ pháp và chính tả chuẩn xác, diễn đạt câu văn mạch lạc.");
  }

  // 4. Tính toán điểm số theo chất lượng thực tế
  let calculatedScore = 90;
  if (!isRelevant) {
    calculatedScore -= 20;
    detectedErrors.push(`Nội dung cần bám sát hơn chủ đề của Unit ${unitId} (${unitSpec.topic}).`);
  }
  calculatedScore -= detectedErrors.length * 8;
  if (wordCount < 8) {
    calculatedScore = Math.min(calculatedScore, 75);
  }

  const finalScore = Math.min(98, Math.max(35, calculatedScore));

  const strengthsStr = detectedMerits.length > 0 
    ? detectedMerits.join(' ') 
    : `Đã có cố gắng diễn đạt câu tiếng Anh theo yêu cầu Unit ${unitId}.`;

  const improvementsStr = detectedErrors.length > 0 
    ? detectedErrors.map((err, i) => `${i + 1}. ${err}`).join('\n') 
    : "Bài viết chuẩn ngữ pháp và đúng yêu cầu.";

  const feedbackText = detectedErrors.length > 0
    ? `Bài viết của em đã thể hiện được ý tưởng về chủ đề Unit ${unitId}. Em hãy xem các lưu ý sửa lỗi bên dưới để hoàn thiện bài viết tốt hơn nữa nhé!`
    : `Bài viết rất tốt! Em đã sử dụng đúng từ vựng và ngữ pháp trọng tâm của Unit ${unitId} một cách mạch lạc và chính xác.`;

  return {
    score: finalScore,
    feedback: feedbackText,
    strengths: strengthsStr,
    improvements: improvementsStr,
    correctedText: text,
    suggestions: [
      `Tiếp tục rèn luyện cấu trúc ngữ pháp trọng tâm của Unit ${unitId}.`,
      "Chú ý viết hoa đầu câu và đặt dấu chấm kết thúc câu."
    ]
  };
}

// AI Writing & Grammar Checker Endpoint
app.post("/api/ai/check-writing", async (req, res) => {
  try {
    const { text, topic } = req.body;
    const cleanText = (text || "").trim();
    const gemini = getGemini();

    if (!cleanText) {
      return res.json({
        score: 0,
        correctedText: "",
        feedback: "Chưa có nội dung bài viết. Hãy nhập đoạn văn tiếng Anh để Octar chấm điểm nhé!",
        suggestions: ["Nhập câu tiếng Anh hoàn chỉnh"]
      });
    }
    
    if (!process.env.GEMINI_API_KEY || !gemini) {
      return res.json({
        score: 80,
        correctedText: cleanText,
        feedback: "Bài viết của em đã thể hiện được ý tưởng chính! Hãy chú ý kiểm tra thêm cấu trúc câu và thì của động từ nhé! 🐙",
        suggestions: ["Chú ý sử dụng từ nối như and, but, so, because", "Kiểm tra lại chia động từ"]
      });
    }

    const prompt = `Bạn là giáo viên Tiếng Anh Lớp 8 chấm bài viết của học sinh về chủ đề "${topic || 'Tiếng Anh 8'}":

BÀI VIẾT:
"${cleanText}"

QUY TẮC CHẤM:
- Đọc và phân tích toàn bộ bài viết thực tế.
- Chấm điểm theo thang 100 điểm dựa trên chất lượng thực tế (nội dung, từ vựng, ngữ pháp, độ mạch lạc).
- Nếu bài có câu hoàn chỉnh và hiểu được => chấm điểm tương xứng (60-95 điểm), không cho 0.
- Chỉ cho điểm thấp/0 nếu bài bỏ trống hoặc spam vô nghĩa.

Hãy trả về định dạng JSON thuần túy theo cấu trúc:
{
  "score": 85,
  "correctedText": "Bài viết đã sửa chuẩn ngữ pháp và chính tả",
  "feedback": "Nhận xét cụ thể, chân thực, trích dẫn nội dung học sinh đã viết",
  "suggestions": ["Gợi ý 1", "Gợi ý 2"]
}`;

    const response = await gemini.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        systemInstruction: "Bạn là giáo viên Tiếng Anh THCS chấm bài viết tiếng Anh công tâm và chi tiết.",
        responseMimeType: "application/json",
        temperature: 0.2,
      }
    });

    let result = {
      score: 75,
      correctedText: cleanText,
      feedback: "Bài viết của bạn đã diễn đạt được ý tưởng. Hãy xem đoạn văn gợi ý để hoàn thiện hơn nhé! 🐙",
      suggestions: ["Kiểm tra lại cấu trúc câu"]
    };

    try {
      if (response.text) {
        result = JSON.parse(response.text);
      }
    } catch(e) {}

    return res.json(result);
  } catch (error: any) {
    return res.json({
      score: 70,
      correctedText: req.body.text || "",
      feedback: "Octar đã ghi nhận bài viết của em. Hãy tiếp tục luyện tập thêm các cấu trúc câu tiếng Anh nhé! 🐙",
      suggestions: ["Viết câu hoàn chỉnh có S + V", "Kiểm tra chia động từ và dấu câu"]
    });
  }
});

// Google Apps Script Proxy Endpoint to eliminate browser CORS barriers
app.post("/api/sheets/proxy", async (req, res) => {
  try {
    const { gasUrl, payload } = req.body;
    if (!gasUrl) {
      return res.status(400).json({ success: false, message: "Thiếu Google Apps Script Web App URL" });
    }

    const gasResponse = await fetch(gasUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });

    const data = await gasResponse.json();
    return res.json(data);
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error?.message || "Lỗi proxy Google Sheets" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Resolve static dist path reliably in production container
    let distPath = path.resolve(process.cwd(), 'dist');
    if (!fs.existsSync(path.join(distPath, 'index.html'))) {
      if (typeof __dirname !== 'undefined' && fs.existsSync(path.join(__dirname, 'index.html'))) {
        distPath = __dirname;
      } else if (fs.existsSync(path.join(process.cwd(), 'index.html'))) {
        distPath = process.cwd();
      }
    }

    console.log(`[Production] Serving static files from: ${distPath}`);
    app.use(express.static(distPath, {
      index: false,
      maxAge: '1d',
      setHeaders: (res, filePath) => {
        if (filePath.endsWith('.html')) {
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        }
      }
    }));

    app.get('*', (req, res) => {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      const indexPath = path.join(distPath, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send("Application index.html not found");
      }
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`OctarEng Server running on http://localhost:${PORT}`);
  });
}

startServer();
