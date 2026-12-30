export interface ReminderMessage {
  title: string;
  quote: string;
  emoji: string;
}

/**
 * 35+ witty, cute, and teen-friendly reminder messages for 8th grade English learners.
 * Each day rotates deterministically and strictly avoids repeating consecutive quotes.
 */
export const DAILY_REMINDER_QUOTES: ReminderMessage[] = [
  // User curated witty messages (1-20)
  {
    title: "OctarEng đang ngó bạn đó 👀",
    quote: "Pssst… OctarEng đang ngó bạn đó 👀 Vào học tiếng Anh một tí nha!",
    emoji: "🐙"
  },
  {
    title: "Tiếng Anh gọi 3 lần rồi! 😂",
    quote: "Ê bạn ơi! Tiếng Anh gọi 3 lần rồi đó… lần này nghe máy nha!",
    emoji: "😂"
  },
  {
    title: "Báo động săn XP và Xu! 🚨",
    quote: "OctarEng báo động! Hôm nay chưa săn XP và Xu kìa!",
    emoji: "🚨"
  },
  {
    title: "Định trốn tiếng Anh hả? 😜",
    quote: "Định trốn tiếng Anh hả? Không dễ đâu nha! Vào học thôi!",
    emoji: "😜"
  },
  {
    title: "Siêu nhân tiếng Anh đâu rồi? 🦸",
    quote: "Siêu nhân tiếng Anh đâu rồi? Vào chinh phục hôm nay nào!",
    emoji: "🦸"
  },
  {
    title: "Octar buồn 3 giây rồi… 🥺",
    quote: "OctarEng buồn 3 giây rồi… vì chưa thấy bạn vào học! 🥺💕",
    emoji: "🐙"
  },
  {
    title: "Bài học đang chạy mất kìa! 🏃",
    quote: "Nhanh nhanh! Bài học đang chạy mất kìa! Bắt nó nào! 😂",
    emoji: "🏃"
  },
  {
    title: "Nhiệm vụ hôm nay đã mở! 🎯",
    quote: "Nhiệm vụ hôm nay đã xuất hiện! Vào app nhận XP và Xu thôi!",
    emoji: "🎯"
  },
  {
    title: "Đừng để tiếng Anh dỗi nha! 🤭",
    quote: "Một chút tiếng Anh thôi mà! Đừng để nó tưởng bạn đang giận nó nha!",
    emoji: "🤭"
  },
  {
    title: "Hôm nay chơi lớn không? 😎",
    quote: "Hôm nay chơi lớn không? Vào học tiếng Anh và săn phần thưởng nào!",
    emoji: "😎"
  },
  {
    title: "Xu đang réo tên bạn! 🪙",
    quote: "Xu đang réo tên bạn kìa! 🪙 Vào kiếm thêm thôi!",
    emoji: "🪙"
  },
  {
    title: "Streak đang nóng hổi! 🔥",
    quote: "Streak đang nóng hổi! Đừng để hôm nay bị bỏ quên nha!",
    emoji: "🔥"
  },
  {
    title: "Tin nóng từ OctarEng! 😱",
    quote: "Tin nóng! OctarEng phát hiện một chiến binh chưa vào học hôm nay! 😱",
    emoji: "🐙"
  },
  {
    title: "Tiếng Anh đang nhớ bạn! 🤪",
    quote: "Không học hôm nay thì… ngày mai tiếng Anh lại nhớ bạn tiếp đó nha!",
    emoji: "🤪"
  },
  {
    title: "10 phút thành cao thủ! 🌟",
    quote: "Bạn + 10 phút tiếng Anh = một bước gần hơn tới cao thủ! 😎",
    emoji: "🌟"
  },
  {
    title: "Cúp đang chờ chủ nhân! 🏆",
    quote: "Cúp đang chờ chủ nhân mới! Vào chiến thôi nào!",
    emoji: "🏆"
  },
  {
    title: "AI Teacher đang rảnh nè! 🤖",
    quote: "AI Teacher đang rảnh nè… vào tám chuyện bằng tiếng Anh không? 🤖😆",
    emoji: "🤖"
  },
  {
    title: "Micro đã sẵn sàng! 🎤",
    quote: "Micro đã sẵn sàng! Miệng đã sẵn sàng chưa? Vào luyện nói nào!",
    emoji: "🎤"
  },
  {
    title: "Dậy nào chiến binh! 😴",
    quote: "Dậy nào chiến binh! Tiếng Anh chưa học đâu, đừng giả vờ ngủ nha! 😂",
    emoji: "😴"
  },
  {
    title: "Quà tặng hôm nay! 🎁",
    quote: "Hôm nay có XP, có Xu, có niềm vui! Vào OctarEng thôi!",
    emoji: "🎁"
  },

  // Additional creative & witty messages (21-35)
  {
    title: "Octar vừa pha trà xong 🧋",
    quote: "Octar vừa pha trà xong 🧋 Ngồi xuống luyện nói vài câu tiếng Anh siêu xịn nha!",
    emoji: "🧋"
  },
  {
    title: "Năng lượng 100% hôm nay! ⚡",
    quote: "Năng lượng hôm nay 100%! Bắn tiếng Anh siêu mượt cùng AI Teacher nào!",
    emoji: "⚡"
  },
  {
    title: "Bí kíp điểm 10 tiếng Anh! 🧙‍♂️",
    quote: "Hôm nay phép thuật tiếng Anh sẽ giúp bạn làm chủ bài học! Khám phá ngay!",
    emoji: "🧙‍♂️"
  },
  {
    title: "Kho báu từ vựng Unit mới! 💎",
    quote: "Kho báu từ vựng mới toanh đang chờ bạn mở khóa! Rinh trọn Xu thưởng nhé!",
    emoji: "💎"
  },
  {
    title: "Tàu vũ trụ chuẩn bị phóng! 🚀",
    quote: "Tàu vũ trụ OctarEng chuẩn bị phóng! Thắt dây an toàn và vào học thôi nào!",
    emoji: "🚀"
  },
  {
    title: "Đeo tai nghe lên nào! 🎧",
    quote: "Đeo tai nghe lên, cùng Octar hóa thân thành cao thủ phát âm chuẩn Tây!",
    emoji: "🎧"
  },
  {
    title: "Ngai vàng bảng xếp hạng! 👑",
    quote: "Ngai vàng bảng xếp hạng tuần này đang vẫy gọi bạn kìa! Vào chiếm lấy thôi!",
    emoji: "👑"
  },
  {
    title: "Học 5 phút - Tự tin 100%! 🤩",
    quote: "Hôm nay học 5 phút, ngày mai cô giáo gọi lên bảng bao tự tin luôn!",
    emoji: "🤩"
  },
  {
    title: "Combo Xu và XP rực rỡ! 🥳",
    quote: "Combo Xu và XP đang chờ bạn nhận hôm nay! Đừng bỏ lỡ cơ hội nhé!",
    emoji: "🥳"
  },
  {
    title: "Tín hiệu vũ trụ truyền tới! 🛸",
    quote: "Tín hiệu từ hành tinh Tiếng Anh: 'Chiến binh xuất sắc mau vào app nhận quà!'",
    emoji: "🛸"
  },
  {
    title: "Dấu ấn cao thủ ngoại ngữ! 🐾",
    quote: "Hành trình cao thủ tiếng Anh không thể thiếu bạn hôm nay! Vào điểm danh nào!",
    emoji: "🐾"
  },
  {
    title: "Giữ ngọn lửa Streak cháy! 🔥",
    quote: "Chỉ 1 bài tập nhỏ thôi là giữ vững chuỗi Streak rực rỡ rồi! Chiến thôi!",
    emoji: "🔥"
  },
  {
    title: "Giọng phát âm siêu cuốn! 🎵",
    quote: "Giọng bạn phát âm tiếng Anh hay xịn sò lắm á, vào luyện Shadowing thêm xíu nha!",
    emoji: "🎵"
  },
  {
    title: "AI Teacher đang mong bạn! 💬",
    quote: "AI Teacher vừa nhắn tin hỏi: 'Hôm nay bạn nhỏ siêu cấp có rảnh luyện nói không?' 😊",
    emoji: "💬"
  },
  {
    title: "Game tiếng Anh cực bánh cuốn! 🕹️",
    quote: "Game tiếng Anh hôm nay có thử thách cực đỉnh! Vào quẩy nhận điểm thưởng ngay!",
    emoji: "🕹️"
  }
];

/**
 * Returns a deterministic reminder message that changes every single day
 * and is mathematically guaranteed never to repeat the same quote on consecutive days.
 */
export function getDailyReminderMessage(targetDate: Date = new Date()): ReminderMessage {
  const year = targetDate.getFullYear();
  const month = targetDate.getMonth();
  const day = targetDate.getDate();

  // Compute total days since unix epoch (deterministic day index)
  const dayNumber = Math.floor(new Date(year, month, day).getTime() / (1000 * 60 * 60 * 24));
  
  // Use a prime multiplier coprime to the length of quotes array so consecutive days hop by a non-repeating step
  const totalQuotes = DAILY_REMINDER_QUOTES.length;
  const step = 11; // Coprime to 35
  const index = (Math.abs(dayNumber * step + (dayNumber % 7))) % totalQuotes;

  return DAILY_REMINDER_QUOTES[index];
}

/**
 * Checks if Web Notifications are supported in the current environment
 */
export function isNotificationSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

/**
 * Gets the current system notification permission
 */
export function checkNotificationPermission(): NotificationPermission | 'unsupported' {
  if (!isNotificationSupported()) return 'unsupported';
  return Notification.permission;
}

/**
 * Requests notification permission from user with friendly error handling
 */
export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!isNotificationSupported()) return 'denied';
  try {
    const permission = await Notification.requestPermission();
    return permission;
  } catch (error) {
    console.warn('Error requesting notification permission:', error);
    return Notification.permission;
  }
}

/**
 * Sends a real OS-level System Notification via Service Worker (PWA / mobile / desktop)
 * with graceful fallback to standard Notification API.
 */
export async function sendSystemNotification(
  message: ReminderMessage,
  targetUrl: string = '/?action=study'
): Promise<boolean> {
  if (!isNotificationSupported() || Notification.permission !== 'granted') {
    return false;
  }

  const notificationTitle = `${message.emoji} ${message.title}`;
  const notificationOptions: any = {
    body: message.quote,
    icon: '/icon.svg',
    badge: '/icon.svg',
    tag: 'octareng-daily-reminder',
    renotify: true,
    requireInteraction: false,
    silent: false,
    data: {
      url: targetUrl,
      timestamp: Date.now()
    }
  };

  // 1. Try modern Service Worker registration.showNotification (recommended for PWA/Android/iOS)
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.ready;
      if (registration && typeof registration.showNotification === 'function') {
        await registration.showNotification(notificationTitle, notificationOptions);
        return true;
      }
    } catch (swError) {
      console.warn('Service worker notification failed, trying fallback:', swError);
    }
  }

  // 2. Fallback to standard window Notification
  try {
    const notif = new Notification(notificationTitle, {
      body: notificationOptions.body,
      icon: notificationOptions.icon,
      badge: notificationOptions.badge,
      tag: notificationOptions.tag
    });

    notif.onclick = (e) => {
      e.preventDefault();
      window.focus();
      notif.close();
      if (window.location.search !== targetUrl) {
        window.location.href = targetUrl;
      }
    };
    return true;
  } catch (e) {
    console.warn('Native notification instantiation error:', e);
    return false;
  }
}
