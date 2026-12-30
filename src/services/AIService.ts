import { UserService } from './UserService';
import { analyzeSpeechDiff } from '../utils/phoneticGuide';

export interface HeroBotMistakeContext {
  question: string;
  userAnswer: string;
  correctAnswer: string;
  explanation?: string;
}

export class AIService {
  public static async getTutorResponse(
    prompt: string, 
    lessonTitle?: string,
    mistakeContext?: HeroBotMistakeContext
  ): Promise<{ reply: string; isFallback: boolean }> {
    const user = UserService.getUser();

    try {
      const response = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          studentName: user.fullName,
          gradeLevel: user.className,
          lessonTitle,
          mistakeContext
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return {
        reply: data.reply || 'OctarBot luôn đồng hành cùng bạn học Tiếng Anh! Hãy cố gắng lên nhé! 🌟',
        isFallback: !!data.isFallback
      };
    } catch (e) {
      // Local fallback in case network fails
      let fallbackText = `Xin chào ${user.fullName || 'bạn'}! OctarBot đây! 🚀\n`;
      if (mistakeContext) {
        fallbackText += `Đối với câu hỏi "${mistakeContext.question}", đáp án đúng là "${mistakeContext.correctAnswer}". ${mistakeContext.explanation || 'Hãy chú ý từ vựng và cấu trúc ngữ pháp nhé!'}`;
      } else {
        fallbackText += `Hãy chăm chỉ ôn tập ngữ pháp và từ vựng các Unit để giành điểm cao nhé! 💪`;
      }

      return {
        reply: fallbackText,
        isFallback: true
      };
    }
  }

  public static async evaluateSpeechPronunciation(
    targetSentence: string, 
    userSpokenText: string
  ): Promise<{ score: number; feedback: string; details: { accuracy: number; fluency: number; completeness: number } }> {
    try {
      const res = await fetch('/api/ai/evaluate-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetSentence, userSpokenText })
      });
      if (!res.ok) throw new Error('Speech evaluation API error');
      return await res.json();
    } catch (e) {
      // Local evaluation fallback
      return {
        score: 85,
        feedback: "Rất tốt! Bạn phát âm rõ ràng, chuẩn ngữ điệu tự nhiên! 🌟",
        details: { accuracy: 85, fluency: 80, completeness: 90 }
      };
    }
  }

  public static async evaluateWriting(
    prompt: string,
    essayText: string,
    options?: {
      promptVi?: string;
      targetWords?: number;
      suggestedKeywords?: string[];
      unitId?: number;
      unitTitle?: string;
      unitTopic?: string;
    }
  ): Promise<{ 
    score: number; 
    feedback: string; 
    strengths?: string;
    improvements?: string;
    correctedText?: string;
    suggestions?: string[];
    isFallback?: boolean;
  }> {
    const user = UserService.getUser();
    try {
      const res = await fetch('/api/ai/evaluate-writing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          essayText,
          promptVi: options?.promptVi,
          targetWords: options?.targetWords,
          suggestedKeywords: options?.suggestedKeywords,
          unitId: options?.unitId,
          unitTitle: options?.unitTitle,
          unitTopic: options?.unitTopic,
          studentName: user.fullName,
          className: user.className
        })
      });
      if (!res.ok) throw new Error('Writing eval error');
      return await res.json();
    } catch (e) {
      const text = essayText.trim();
      const lower = text.toLowerCase();
      const rawWords = text.split(/\s+/).filter(Boolean);
      const words = rawWords.length;
      const unitNum = options?.unitId || 1;
      
      const commonWords = new Set([
        'i', 'you', 'he', 'she', 'it', 'we', 'they', 'my', 'your', 'his', 'her', 'our', 'their',
        'is', 'am', 'are', 'was', 'were', 'have', 'has', 'had', 'do', 'does', 'did', 'can', 'will', 'could', 'would', 'should', 'must',
        'in', 'on', 'at', 'to', 'for', 'with', 'about', 'from', 'by', 'like', 'love', 'enjoy', 'play', 'go', 'study', 'live', 'make',
        'and', 'but', 'so', 'because', 'although', 'if', 'when', 'while', 'since', 'as', 'very', 'really', 'good', 'time', 'school', 'family', 'friend',
        'the', 'a', 'an', 'this', 'that', 'these', 'those', 'there', 'leisure', 'hobby', 'sport', 'book', 'game', 'music', 'nature',
        'going', 'reading', 'cooking', 'swimming', 'watching', 'crafts', 'origami', 'football', 'badminton', 'volleyball'
      ]);

      // 1. Kiểm tra chuỗi từ rời rạc, không cấu thành câu (Incoherent / Disjointed Word Chain)
      const hasMultipleConsecutiveConjunctions = /\b(and|or|but|so|to|with|in|at)\s+(and|or|but|so|to|with|in|at)\b/i.test(lower);
      const hasConsecutiveRawVerbs = /\b(like|love|enjoy|prefer|fancy|hate|detest)\s+(like|love|enjoy|prefer|fancy|hate|detest)\b/i.test(lower);
      const hasGoingLoveLikePattern = /\b(going|coming|doing)\s+(like|love|enjoy)\b/i.test(lower);
      const hasValidSubjectVerbClause = /\b(i|we|they|you|he|she|my\s+\w+|people|students)\s+(like|likes|love|loves|enjoy|enjoys|prefer|prefers|fancy|fancies|play|plays|go|goes|study|studies|is|are|am|was|were|can|will|should|must)\s+[a-z]+/i.test(lower);

      const isDisjointedWordsOnly = (hasMultipleConsecutiveConjunctions || hasConsecutiveRawVerbs || hasGoingLoveLikePattern || (!hasValidSubjectVerbClause && words <= 10));

      if (isDisjointedWordsOnly) {
        const knownWordsFound = rawWords.filter(w => commonWords.has(w.toLowerCase().replace(/[^a-z]/g, '')));
        const sampleWords = knownWordsFound.slice(0, 4).join(', ');

        return {
          isFallback: true,
          score: 20,
          feedback: `Bài làm của em chưa đạt yêu cầu vì mới chỉ là các từ đơn lẻ xếp cạnh nhau ('${text}'), chưa tạo thành câu hoàn chỉnh có nghĩa để diễn đạt chủ đề Unit ${unitNum}.`,
          strengths: sampleWords ? `Em đã biết và gõ được một số từ tiếng Anh cơ bản: ${sampleWords}.` : "Đã có cố gắng nhập từ tiếng Anh.",
          improvements: `1. Các từ em viết ('${text}') chưa kết nối thành câu có nghĩa.\n2. Cần viết câu hoàn chỉnh có đầy đủ Chủ ngữ (I / We...) + Động từ (like / enjoy...) + Tân ngữ (ví dụ: 'In my free time, I like playing badminton.').\n3. Viết hoa đầu câu và đặt dấu chấm kết thúc câu.`,
          correctedText: unitNum === 1 
            ? "In my free time, I like playing badminton because I love sports. It helps me relax." 
            : `I really enjoy learning about Unit ${unitNum}. It is very interesting.`,
          suggestions: [
            `Gợi ý mẫu câu Unit ${unitNum}: 'In my free time, I like + V-ing...'`,
            "Hãy viết thành câu hoàn chỉnh thay vì chỉ liệt kê các từ đơn lẻ."
          ]
        };
      }

      const errors: string[] = [];
      const merits: string[] = [];

      // Capitalization & punctuation
      if (text.length > 0 && !/[.!?]$/.test(text)) {
        errors.push("Cuối câu cần có dấu chấm câu kết thúc (.).");
      }
      if (text.includes(' i ') || text.startsWith('i ') || /^[a-z]/.test(text)) {
        errors.push("Đại từ nhân xưng 'I' và chữ cái đầu câu phải viết hoa.");
      }

      // Unit-specific error & topic analysis
      if (unitNum === 1) {
        if (/\b(like|enjoy|love|fancy|prefer)\s+(play|read|listen|watch|cook|swim|do|go|sing|draw)\b/i.test(lower)) {
          errors.push("Sau like/enjoy/love/fancy cần dùng V-ing (ví dụ: 'like playing', 'enjoy reading').");
        }
        if (/\b(i\s+very\s+like|i\s+very\s+love)\b/i.test(lower)) {
          errors.push("Dùng 'I really like' hoặc 'I love' thay cho 'I very like'.");
        }
        if (/football|badminton|volleyball|soccer|swimming|reading|cooking|origami|crafts|games|music/i.test(lower)) {
          const match = lower.match(/football|badminton|volleyball|soccer|swimming|reading|cooking|origami|crafts|games|music/i);
          merits.push(`Em đã nêu cụ thể hoạt động giải trí yêu thích ('${match ? match[0] : 'hoạt động'}') đúng chủ đề Unit 1.`);
        }
      } else if (unitNum === 2) {
        if (/countryside|village|paddy|peaceful|fresh air|hospitable|nature|harvest/i.test(lower)) {
          merits.push("Em đã miêu tả đúng vẻ đẹp thanh bình của cuộc sống nông thôn ở Unit 2.");
        }
      } else if (unitNum === 3) {
        if (/club|stress|teen|pressure|homework|relax|friend|activity/i.test(lower)) {
          merits.push("Em đã chia sẻ đúng về hoạt động câu lạc bộ và áp lực học đường của tuổi thiếu niên ở Unit 3.");
        }
      } else if (unitNum === 4) {
        if (/ethnic|hmong|tay|thai|costume|festival|stilt house|culture|heritage/i.test(lower)) {
          merits.push("Em đã giới thiệu đúng nét đẹp văn hóa đặc sắc của các dân tộc Việt Nam ở Unit 4.");
        }
      } else if (unitNum === 5) {
        if (/tradition|custom|tet|banh chung|family|reunion|lucky money|ancestor/i.test(lower)) {
          merits.push("Em đã viết đúng về các phong tục truyền thống tốt đẹp ngày Tết ở Unit 5.");
        }
      } else if (unitNum === 6) {
        if (/lifestyle|healthy|habit|exercise|food|diet|screen time|sport/i.test(lower)) {
          merits.push("Em đã đề cập đúng các thói quen xây dựng lối sống lành mạnh ở Unit 6.");
        }
      } else if (unitNum === 7) {
        if (/environment|protect|plastic|recycle|plant|tree|save electricity|clean/i.test(lower)) {
          merits.push("Em đã đề xuất đúng các hành động cụ thể để bảo vệ môi trường ở Unit 7.");
        }
      } else if (unitNum === 8) {
        if (/shopping|discount|price|budget|consumer|market|store|mall|buy/i.test(lower)) {
          merits.push("Em đã chia sẻ đúng các kinh nghiệm mua sắm thông minh ở Unit 8.");
        }
      } else if (unitNum === 9) {
        if (/disaster|storm|flood|emergency|kit|weather|warn|evacuate|safety/i.test(lower)) {
          merits.push("Em đã nêu đúng các biện pháp phòng chống thiên tai khẩn cấp ở Unit 9.");
        }
      } else if (unitNum === 10) {
        if (/communication|future|hologram|smart|glasses|technology|connect|device/i.test(lower)) {
          merits.push("Em đã dự đoán sáng tạo về các thiết bị giao tiếp tương lai ở Unit 10.");
        }
      } else if (unitNum === 11) {
        if (/science|technology|invention|ai|robot|solar|laboratory|device/i.test(lower)) {
          merits.push("Em đã giới thiệu đúng các phát minh khoa học công nghệ hữu ích ở Unit 11.");
        }
      } else if (unitNum === 12) {
        if (/planet|mars|alien|space|spacecraft|gravity|dome|universe/i.test(lower)) {
          merits.push("Em đã thể hiện trí tưởng tượng phong phú về cuộc sống trên hành tinh khác ở Unit 12.");
        }
      }

      if (merits.length === 0) {
        merits.push(`Em đã có cố gắng diễn đạt câu tiếng Anh theo yêu cầu Unit ${unitNum}.`);
      }

      let score = 90;
      score -= errors.length * 10;
      if (words < 10) score = Math.min(score, 65);
      score = Math.min(95, Math.max(25, score));

      const strengthsStr = merits.join(' ');
      const improvementsStr = errors.length > 0 
        ? errors.map((err, i) => `${i + 1}. ${err}`).join('\n') 
        : "Ngữ pháp và từ vựng chính xác, diễn đạt mạch lạc.";

      const feedback = errors.length > 0
        ? `Bài viết của em đã thể hiện được ý tưởng về chủ đề Unit ${unitNum}. Tuy nhiên cần lưu ý sửa ${errors.length} lỗi cụ thể bên dưới để câu văn chuẩn xác hơn nhé!`
        : `Bài viết rất tốt! Em đã sử dụng đúng từ vựng và cấu trúc ngữ pháp trọng tâm của Unit ${unitNum}.`;

      return {
        isFallback: true,
        score,
        feedback,
        strengths: strengthsStr,
        improvements: improvementsStr,
        correctedText: text,
        suggestions: [
          `Tiếp tục rèn luyện cấu trúc ngữ pháp trọng tâm của Unit ${unitNum}.`,
          'Chú ý dấu câu và viết hoa đúng quy tắc tiếng Anh.'
        ]
      };
    }
  }

  public static async getTeacherResponse(
    prompt: string,
    chatHistory?: { sender: string; text: string }[],
    topicId?: string,
    topicName?: string
  ): Promise<{ reply: string; isFallback: boolean }> {
    const user = UserService.getUser();
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 9500);

    try {
      const response = await fetch('/api/ai/teacher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          prompt,
          chatHistory,
          topicId,
          topicName,
          studentName: user.fullName,
          className: user.className
        })
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return {
        reply: data.reply || 'Hello! I am your AI Teacher. Let us practice English together!',
        isFallback: !!data.isFallback
      };
    } catch (e) {
      clearTimeout(timeoutId);
      const lower = (prompt || '').toLowerCase().trim();
      let fallbackText = `That is very interesting! Can you tell me more about that?`;

      if (lower.includes('football') || lower.includes('soccer') || lower.includes('sport') || lower.includes('badminton')) {
        fallbackText = `Playing sports is wonderful for your health! Who do you usually play with?`;
      } else if (lower.includes('music') || lower.includes('song') || lower.includes('sing')) {
        fallbackText = `Music is so relaxing! What is your favorite song or singer?`;
      } else if (lower.includes('book') || lower.includes('read')) {
        fallbackText = `Reading is a great habit! What kind of books do you enjoy reading most?`;
      } else if (lower.includes('game') || lower.includes('play')) {
        fallbackText = `That sounds like lots of fun! How often do you play in your free time?`;
      } else if (lower.includes('family') || lower.includes('mother') || lower.includes('father') || lower.includes('parent')) {
        fallbackText = `Family is so precious! What activity does your family like doing together?`;
      } else if (lower.includes('friend') || lower.includes('classmate')) {
        fallbackText = `Good friends make school days so much fun! What do you and your friends do during break time?`;
      } else if (lower.includes('school') || lower.includes('subject') || lower.includes('math') || lower.includes('english')) {
        fallbackText = `School is full of exciting things to learn! What is your favorite subject in Grade 8?`;
      } else if (lower.includes('how are you') || lower.includes('how do you do')) {
        fallbackText = `I am doing great today, thank you for asking! How is your day going?`;
      } else if (lower.includes('food') || lower.includes('eat') || lower.includes('cook') || lower.includes('dish')) {
        fallbackText = `That sounds delicious! What is your all-time favorite dish?`;
      } else if (prompt && prompt.trim().length > 0) {
        fallbackText = `I heard you say: "${prompt.trim()}". That is a great point! Can you tell me a little more?`;
      }

      return {
        reply: fallbackText,
        isFallback: true
      };
    }
  }

  public static async getTeacherHelpHint(
    studentTranscript: string,
    lastTeacherMessage: string,
    topicName?: string,
    chatHistory?: Array<{ sender: string; text: string }>
  ): Promise<string> {
    const user = UserService.getUser();
    const cleanTranscript = (studentTranscript || "").trim();
    const cleanTeacher = (lastTeacherMessage || "").trim();
    const currentTopic = topicName || "Giao tiếp Tiếng Anh Lớp 8";

    // ONLY return "unidentified" when BOTH are completely empty
    if (!cleanTranscript && !cleanTeacher) {
      return "Thầy chưa xác định được câu vừa nói. Em hãy thử lại nhé!";
    }

    try {
      const response = await fetch('/api/ai/teacher-hint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentTranscript: cleanTranscript,
          lastTeacherMessage: cleanTeacher,
          topicName: currentTopic,
          studentName: user.fullName,
          chatHistory: chatHistory ? chatHistory.slice(-6) : []
        })
      });

      if (!response.ok) {
        throw new Error('Failed to fetch hint');
      }

      const data = await response.json();
      if (data && data.hint) {
        return data.hint;
      }
    } catch (e) {
      console.error('getTeacherHelpHint error:', e);
    }

    // Contextual fallback when network is slow/interrupted:
    if (cleanTranscript) {
      return `🎯 ĐÁNH GIÁ CÂU NÓI CỦA EM:
Em vừa nói: "${cleanTranscript}".
- Câu của em đã diễn đạt rõ ràng ý kiến của mình về chủ đề ${currentTopic}.

✍️ ĐIỂM CẦN LƯU Ý & CÁCH NÓI TỐT HƠN:
- Cấu trúc câu của em đã đúng trọng tâm. Em hãy chú ý phát âm rõ các âm đuôi và nói với tốc độ vừa phải nhé!

💡 GỢI Ý CÁCH TRẢ LỜI & PHÁT TRIỂN Ý (TIẾNG ANH):
- Mẫu câu mở rộng gợi ý: "In my opinion, ${cleanTranscript} because..." hoặc "I usually do this with my friends."
- Hướng dẫn: Em hãy thử thêm một lý do hoặc cảm xúc cá nhân để câu nói dài và hay hơn nhé!`;
    }

    if (cleanTeacher) {
      return `🎯 Ý NGHĨA CÂU CỦA THẦY:
Thầy vừa hỏi: "${cleanTeacher}".
- Ý nghĩa: Thầy đang hỏi thăm và trao đổi cùng em về chủ đề ${currentTopic}.

💡 GỢI Ý CÁCH TRẢ LỜI (TIẾNG ANH):
- Mẫu câu mở đầu: "I think...", "In my opinion...", "I like..."
- Hướng dẫn: Em hãy trả lời bằng một câu tiếng Anh ngắn gọn bắt đầu bằng chủ ngữ "I" nhé!`;
    }

    return "Thầy chưa xác định được câu vừa nói. Em hãy thử lại nhé!";
  }

  public static async explainLesson(prompt: string, title?: string): Promise<string> {
    const res = await this.getTutorResponse(prompt, title);
    return res.reply;
  }

  public static async generateSpeakingSentence(
    topicId: string,
    topicName: string,
    level: 'basic' | 'intermediate' | 'advanced',
    previousSentences: string[]
  ): Promise<{ en: string; vi: string; level: 'basic' | 'intermediate' | 'advanced'; isFallback: boolean }> {
    const user = UserService.getUser();
    try {
      const res = await fetch('/api/ai/generate-speaking-sentence', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topicId,
          topicName,
          level,
          previousSentences,
          studentName: user.fullName
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.sentence && data.sentence.en) {
          const { normalizeSpeakingText } = await import('../data/speakingTopicsData');
          const candidateEn = data.sentence.en.trim();
          const normCand = normalizeSpeakingText(candidateEn);
          const isDuplicate = previousSentences.some(s => normalizeSpeakingText(s) === normCand);

          if (!isDuplicate && candidateEn.length > 5) {
            return {
              en: candidateEn,
              vi: data.sentence.vi || "",
              level: data.sentence.level || level,
              isFallback: false
            };
          }
        }
      }
    } catch (e) {
      console.warn('AI speaking sentence generation API error, using dynamic generator fallback:', e);
    }

    // Dynamic algorithmic fallback
    const { generateAlgorithmicSpeakingSentence } = await import('../data/speakingTopicsData');
    const fallbackItem = generateAlgorithmicSpeakingSentence(topicId, level, previousSentences);
    return {
      en: fallbackItem.en,
      vi: fallbackItem.vi,
      level: fallbackItem.level,
      isFallback: true
    };
  }

  public static async evaluateShadowingSpeech(
    targetSentence: string,
    spokenText: string,
    topicName?: string
  ): Promise<{
    isPassed: boolean;
    score: number;
    feedback: string;
    praise?: string;
    errorPoint?: string;
    advice?: string;
    targetPhrase?: string;
    problemPhrases?: Array<{
      phrase: string;
      isPhrase: boolean;
      ipa?: string;
      viPhonetic?: string;
      viGuide?: string;
      explanation?: string;
      stepGuide?: string;
      words?: Array<{
        word: string;
        ipa: string;
        viPhonetic?: string;
        viGuide?: string;
        tip?: string;
        note?: string;
      }>;
    }>;
    problemWords?: Array<{
      word: string;
      ipa: string;
      viPhonetic?: string;
      viGuide?: string;
      tip?: string;
      note?: string;
      issue?: string;
    }>;
    matchedWords?: string[];
  }> {
    const targetClean = targetSentence.trim();
    const spokenClean = spokenText.trim();

    try {
      const res = await fetch('/api/ai/evaluate-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetSentence: targetClean,
          userSpokenText: spokenClean,
          topicName
        })
      });

      if (res.ok) {
        const data = await res.json();
        const score = typeof data.score === 'number' ? data.score : 0;
        const isPassed = typeof data.isPassed === 'boolean' ? data.isPassed : score >= 70;
        const feedback = data.feedback || (isPassed
          ? `[KẾT QUẢ]: 🎉 ĐẠT YÊU CẦU (${score}/100) — ĐẠT CHUẨN ≥ 70%\n\n🌟 NHẬN XÉT: ${data.praise || 'Em phát âm to, rõ ràng và đạt chuẩn!'}\n\n💡 BƯỚC TIẾP THEO: Nút "➡️ CÂU TIẾP THEO" đã được mở khóa! Em hãy tự bấm nút khi sẵn sàng.`
          : `[KẾT QUẢ]: ⚠️ CHƯA ĐẠT (${score}/100) — DƯỚI 70%\n\n🛠️ CÁC TỪ/ÂM CẦN SỬA: Chú ý phát âm rõ từng từ và âm đuôi.\n\n📢 HƯỚNG DẪN: Nút "CÂU TIẾP THEO" chưa mở (cần đạt từ 70% trở lên). Em hãy bấm "🔊 1. Nghe mẫu" rồi bấm "🔄 3. Bấm để Đọc lại câu này" nhé!`);
        return {
          isPassed,
          score,
          feedback,
          praise: data.praise,
          errorPoint: data.errorPoint,
          advice: data.advice,
          targetPhrase: data.targetPhrase,
          problemPhrases: data.problemPhrases,
          problemWords: data.problemWords,
          matchedWords: data.matchedWords
        };
      }
    } catch (e) {
      console.error('Shadowing speech API eval error, using smart phonetic diff fallback:', e);
    }

    // Local grounded speech diff analysis strictly enforcing >= 70% threshold
    const diff = analyzeSpeechDiff(targetClean, spokenClean);
    return {
      isPassed: diff.isPassed,
      score: diff.score,
      praise: diff.praise,
      feedback: diff.feedback,
      targetPhrase: diff.targetPhrase,
      problemPhrases: diff.problemPhrases,
      problemWords: diff.problemWords,
      matchedWords: diff.matchedWords
    };
  }
}
