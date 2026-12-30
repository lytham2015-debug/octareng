import { Question, ListeningDialogueLine } from '../../types';

export interface ListeningDialogueOption {
  id: string;
  title: string;
  description: string;
  dialogue: ListeningDialogueLine[];
  questions: Question[];
}

export const UNIT_8_LISTENING_DIALOGUES: ListeningDialogueOption[] = [
  {
    id: 'u8_list_d1',
    title: 'Dialogue 1: Shopping for a Jacket and Asking for a Discount at a Fashion Store',
    description: 'Listen to a conversation between a customer named Mai and a shop assistant named Kevin in a clothing boutique at Trang Tien Plaza.',
    dialogue: [
      {
        speaker: 'Kevin',
        text: 'Good afternoon! Welcome to Urban Chic Boutique. How may I assist you today?',
        translation: 'Xin chào buổi chiều! Chào mừng quý khách đến với Urban Chic Boutique. Tôi có thể giúp gì cho bạn hôm nay ạ?'
      },
      {
        speaker: 'Mai',
        text: 'Hi! I am looking for a warm denim jacket for my upcoming winter trip to Sapa. Do you have this navy blue jacket in a medium size?',
        translation: 'Chào bạn! Mình đang tìm một chiếc áo khoác bò ấm áp cho chuyến đi Sapa mùa đông sắp tới. Bạn có chiếc áo khoác màu xanh navy này cỡ M không?'
      },
      {
        speaker: 'Kevin',
        text: 'Let me check our stockroom. Yes, here is a medium one! Would you like to try it on in the fitting room over there?',
        translation: 'Để tôi kiểm tra kho nhé. Vâng, đây là cỡ M! Bạn có muốn thử áo trong phòng thử đồ đằng kia không?'
      },
      {
        speaker: 'Mai',
        text: 'Thank you. It fits me perfectly and feels very cozy. How much does it cost? The price tag says 800,000 VND.',
        translation: 'Cảm ơn bạn. Áo vừa khít và rất ấm áp. Chiếc này giá bao nhiêu vậy? Tem giá ghi 800.000 VNĐ.'
      },
      {
        speaker: 'Kevin',
        text: 'Our store is currently having a mid-season promotional sale. All winter jackets are discounted by 25%, so the final price is only 600,000 VND.',
        translation: 'Cửa hàng chúng tôi đang có chương trình khuyến mãi giữa mùa. Tất cả áo khoác mùa đông đều được giảm giá 25%, nên giá cuối cùng chỉ còn 600.000 VNĐ.'
      },
      {
        speaker: 'Mai',
        text: 'That is a wonderful bargain! Can I pay with my credit card? Also, what is your store return policy?',
        translation: 'Đó quả là một món hời tuyệt vời! Mình có thể thanh toán bằng thẻ tín dụng không? Ngoài ra, chính sách đổi trả của cửa hàng như thế nào?'
      },
      {
        speaker: 'Kevin',
        text: 'Certainly, we accept both credit cards and e-wallets. You can exchange unworn items with the original receipt within seven days.',
        translation: 'Chắc chắn rồi, chúng tôi chấp nhận cả thẻ tín dụng và ví điện tử. Bạn có thể đổi sản phẩm chưa qua sử dụng cùng hóa đơn gốc trong vòng 7 ngày.'
      }
    ],
    questions: [
      {
        id: 'u8_l1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What clothing item is Mai searching for?',
        options: ['A warm denim jacket for a trip to Sapa', 'A silk summer swimsuit', 'A pair of leather boots', 'A woolen winter hat'],
        correctAnswer: 'A warm denim jacket for a trip to Sapa',
        explanation: 'Dẫn chứng: "I am looking for a warm denim jacket for my upcoming winter trip to Sapa."'
      },
      {
        id: 'u8_l1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What size and color does Mai request?',
        options: ['Medium size, navy blue', 'Extra large, bright neon pink', 'Small size, pure white', 'Kids size, yellow'],
        correctAnswer: 'Medium size, navy blue',
        explanation: 'Dẫn chứng: "...navy blue jacket in a medium size?"'
      },
      {
        id: 'u8_l1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where does Mai try on the denim jacket?',
        options: ['In the fitting room', 'In the parking lot', 'Outside on the street', 'At the bus stop'],
        correctAnswer: 'In the fitting room',
        explanation: 'Dẫn chứng: "...try it on in the fitting room over there?"'
      },
      {
        id: 'u8_l1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the original price displayed on the price tag?',
        options: ['800,000 VND', '600,000 VND', '200,000 VND', '1,000,000 VND'],
        correctAnswer: '800,000 VND',
        explanation: 'Dẫn chứng: "The price tag says 800,000 VND."'
      },
      {
        id: 'u8_l1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What promotional discount is currently offered on winter jackets?',
        options: ['25% discount', '50% discount', '10% discount', 'Buy one get three free'],
        correctAnswer: '25% discount',
        explanation: 'Dẫn chứng: "All winter jackets are discounted by 25%..."'
      },
      {
        id: 'u8_l1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the final discounted price Mai needs to pay?',
        options: ['600,000 VND', '800,000 VND', '400,000 VND', '750,000 VND'],
        correctAnswer: '600,000 VND',
        explanation: 'Dẫn chứng: "...so the final price is only 600,000 VND."'
      },
      {
        id: 'u8_l1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What payment methods does the store accept?',
        options: ['Credit cards and e-wallets', 'Gold bullion only', 'Barter with farm animals', 'Foreign stamps'],
        correctAnswer: 'Credit cards and e-wallets',
        explanation: 'Dẫn chứng: "...we accept both credit cards and e-wallets."'
      },
      {
        id: 'u8_l1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the boutique\'s customer return/exchange policy?',
        options: [
          'Exchange unworn items with receipt within seven days',
          'Items can never be exchanged under any circumstances',
          'Exchange within three years with no receipt',
          'Only cash refunds after one year'
        ],
        correctAnswer: 'Exchange unworn items with receipt within seven days',
        explanation: 'Dẫn chứng: "You can exchange unworn items with the original receipt within seven days."'
      },
      {
        id: 'u8_l1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "cozy" in Mai\'s response means:',
        options: ['Warm, comfortable, and pleasant', 'Itchy and irritating', 'Tight and painful', 'Freezing cold'],
        correctAnswer: 'Warm, comfortable, and pleasant',
        explanation: 'Cozy: ấm áp, dễ chịu, thoải mái.'
      },
      {
        id: 'u8_l1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What role does Kevin have in the boutique?',
        options: ['Shop assistant / salesperson', 'Security manager', 'Fashion model', 'Delivery courier'],
        correctAnswer: 'Shop assistant / salesperson',
        explanation: 'Kevin là nhân viên bán hàng (shop assistant) phục vụ khách hàng.'
      }
    ]
  },
  {
    id: 'u8_list_d2',
    title: 'Dialogue 2: Bargaining and Buying Fresh Tropical Fruits at an Open-Air Market',
    description: 'Listen to a conversation between David, a foreign exchange student, and Ms. Lan, a friendly fruit stall owner at Ben Thanh Market in Ho Chi Minh City.',
    dialogue: [
      {
        speaker: 'David',
        text: 'Hello, ma\'am! Your fruit stall looks so colorful. How much are these fresh mangoes and dragon fruits per kilogram?',
        translation: 'Cháu chào cô ạ! Quầy hoa quả của cô trông nhiều màu sắc quá. Những quả xoài và thanh long tươi này bao nhiêu một ký vậy ạ?'
      },
      {
        speaker: 'Ms. Lan',
        text: 'Hello, young man! The sweet Cat Chu mangoes are 50,000 VND per kilo, and the red dragon fruits are 40,000 VND per kilo. They were just picked this morning from the Mekong Delta!',
        translation: 'Chào cháu! Xoài Cát Chu ngọt lịm giá 50.000 VNĐ/kg, còn thanh long ruột đỏ là 40.000 VNĐ/kg. Vừa mới hái sáng nay từ miền Tây đó cháu!'
      },
      {
        speaker: 'David',
        text: 'They smell delicious! If I buy three kilos of mangoes and two kilos of dragon fruits, could you give me a small discount?',
        translation: 'Hoa quả thơm quá ạ! Nếu cháu mua 3 ký xoài và 2 ký thanh long, cô có thể giảm giá một chút cho cháu được không ạ?'
      },
      {
        speaker: 'Ms. Lan',
        text: 'You are a smart bargainer! Normally the total is 230,000 VND, but since you are buying in bulk, I will round it down to 200,000 VND for you.',
        translation: 'Cháu biết mặc cả khéo ghê! Bình thường tổng là 230.000 VNĐ, nhưng vì cháu mua nhiều, cô sẽ bớt chẵn còn 200.000 VNĐ cho cháu.'
      },
      {
        speaker: 'David',
        text: 'Thank you so much! Here is a 500,000 VND banknote.',
        translation: 'Cháu cảm ơn cô nhiều ạ! Cháu gửi cô tờ 500.000 VNĐ ạ.'
      },
      {
        speaker: 'Ms. Lan',
        text: 'And here is your 300,000 VND change, plus two extra sweet bananas as a gift. Enjoy your fruits in Viet Nam!',
        translation: 'Và đây là 300.000 VNĐ tiền thừa của cháu, kèm theo hai quả chuối ngọt cô tặng thêm. Chúc cháu thưởng thức hoa quả ngon miệng tại Việt Nam nhé!'
      }
    ],
    questions: [
      {
        id: 'u8_l2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where does this shopping conversation take place?',
        options: ['At an open-air market fruit stall in Ho Chi Minh City', 'In an electronics store in London', 'In a quiet hospital pharmacy', 'At a car rental agency'],
        correctAnswer: 'At an open-air market fruit stall in Ho Chi Minh City',
        explanation: 'Mô tả: "...fruit stall owner at Ben Thanh Market in Ho Chi Minh City."'
      },
      {
        id: 'u8_l2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which fruits does David inquire about?',
        options: ['Cat Chu mangoes and red dragon fruits', 'Apples and green kiwis', 'Strawberries and blueberries', 'Coconuts and durians'],
        correctAnswer: 'Cat Chu mangoes and red dragon fruits',
        explanation: 'Dẫn chứng: "...fresh mangoes and dragon fruits per kilogram?"'
      },
      {
        id: 'u8_l2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where did the fruits come from according to Ms. Lan?',
        options: ['From the Mekong Delta (picked this morning)', 'Imported from North America', 'Frozen in a warehouse for a year', 'Grown on a skyscraper rooftop'],
        correctAnswer: 'From the Mekong Delta (picked this morning)',
        explanation: 'Dẫn chứng: "They were just picked this morning from the Mekong Delta!"'
      },
      {
        id: 'u8_l2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How many kilograms of each fruit does David plan to purchase?',
        options: ['3 kg of mangoes and 2 kg of dragon fruits', '10 kg of mangoes only', '1 kg of dragon fruits only', '5 kg of each'],
        correctAnswer: '3 kg of mangoes and 2 kg of dragon fruits',
        explanation: 'Dẫn chứng: "If I buy three kilos of mangoes and two kilos of dragon fruits..."'
      },
      {
        id: 'u8_l2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What was the regular total price before bargaining?',
        options: ['230,000 VND (3x50k + 2x40k)', '100,000 VND', '500,000 VND', '300,000 VND'],
        correctAnswer: '230,000 VND (3x50k + 2x40k)',
        explanation: 'Dẫn chứng: "Normally the total is 230,000 VND..." (3*50,000 + 2*40,000 = 230,000).'
      },
      {
        id: 'u8_l2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How much does Ms. Lan agree to charge David after bargaining?',
        options: ['200,000 VND', '230,000 VND', '150,000 VND', '300,000 VND'],
        correctAnswer: '200,000 VND',
        explanation: 'Dẫn chứng: "...I will round it down to 200,000 VND for you."'
      },
      {
        id: 'u8_l2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What banknote does David hand to the vendor?',
        options: ['A 500,000 VND banknote', 'A 200,000 VND banknote', 'A 50,000 VND banknote', 'A credit card'],
        correctAnswer: 'A 500,000 VND banknote',
        explanation: 'Dẫn chứng: "Here is a 500,000 VND banknote."'
      },
      {
        id: 'u8_l2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How much change does Ms. Lan give back to David?',
        options: ['300,000 VND change', '500,000 VND', '100,000 VND', 'Zero change'],
        correctAnswer: '300,000 VND change',
        explanation: 'Dẫn chứng: "And here is your 300,000 VND change..."'
      },
      {
        id: 'u8_l2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What bonus gift does Ms. Lan give David as a warm gesture?',
        options: ['Two sweet bananas', 'A cold bottle of soda', 'A leather wallet', 'A shopping basket'],
        correctAnswer: 'Two sweet bananas',
        explanation: 'Dẫn chứng: "...plus two extra sweet bananas as a gift."'
      },
      {
        id: 'u8_l2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What cultural aspect of Vietnamese markets is highlighted in this dialogue?',
        options: [
          'Friendly personal bargaining and vendor generosity',
          'Strict silent scanning without speaking',
          'Selling only frozen processed foods',
          'Charging extra fees for speaking English'
        ],
        correctAnswer: 'Friendly personal bargaining and vendor generosity',
        explanation: 'Đoạn hội thoại làm nổi bật nét đẹp văn hóa mặc cả thân tình và sự hiếu khách, hào phóng của người bán hàng.'
      }
    ]
  },
  {
    id: 'u8_list_d3',
    title: 'Dialogue 3: Inquiring about Return Policy and Warranty for an Electronic Tablet',
    description: 'Listen to a conversation between a customer named Phong and a technical sales assistant named Sarah at an electronics center.',
    dialogue: [
      {
        speaker: 'Sarah',
        text: 'Good morning! Welcome to TechZone Electronics. Are you looking for any specific device today?',
        translation: 'Chào buổi sáng! Chào mừng quý khách đến với Siêu thị điện máy TechZone. Bạn đang tìm thiết bị nào hôm nay ạ?'
      },
      {
        speaker: 'Phong',
        text: 'Hi Sarah. I am interested in this 10-inch learning tablet for my younger sister. What is its current price tag?',
        translation: 'Chào Sarah. Mình đang quan tâm đến chiếc máy tính bảng học tập 10 inch này cho em gái. Giá niêm yết hiện tại của nó là bao nhiêu?'
      },
      {
        speaker: 'Sarah',
        text: 'This model is currently on promotion. The regular price is 5,000,000 VND, but we are offering an 800,000 VND direct discount, so it is 4,200,000 VND.',
        translation: 'Mẫu máy này hiện đang được khuyến mãi. Giá gốc là 5.000.000 VNĐ, nhưng chúng tôi đang giảm trực tiếp 800.000 VNĐ, nên chỉ còn 4.200.000 VNĐ.'
      },
      {
        speaker: 'Phong',
        text: 'That sounds reasonable. What is the warranty period and your exchange policy if there is a technical defect?',
        translation: 'Nghe rất hợp lý. Thời gian bảo hành và chính sách đổi trả như thế nào nếu máy bị lỗi kỹ thuật?'
      },
      {
        speaker: 'Sarah',
        text: 'It comes with a 12-month manufacturer warranty. If there is any hardware defect within the first 30 days, we provide a 1-to-1 brand new replacement with your receipt.',
        translation: 'Máy có bảo hành chính hãng 12 tháng. Nếu có bất kỳ lỗi phần cứng nào trong 30 ngày đầu, chúng tôi sẽ đổi mới 1-1 cho bạn cùng hóa đơn mua hàng.'
      },
      {
        speaker: 'Phong',
        text: 'Wonderful! Can I pay via bank transfer or scan a QR code at the cashier?',
        translation: 'Tuyệt vời! Mình có thể thanh toán bằng chuyển khoản ngân hàng hoặc quét mã QR tại quầy thu ngân không?'
      },
      {
        speaker: 'Sarah',
        text: 'Yes, we accept instant QR code payments. Please follow me to counter 2 for payment and warranty registration.',
        translation: 'Vâng, chúng tôi chấp nhận thanh toán QR tức thì. Xin mời bạn theo tôi đến quầy số 2 để thanh toán và đăng ký bảo hành.'
      }
    ],
    questions: [
      {
        id: 'u8_l3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What electronic device is Phong looking to purchase?',
        options: ['A 10-inch learning tablet for his sister', 'A large smart refrigerator', 'A high-end DSLR camera', 'A pair of wired headphones'],
        correctAnswer: 'A 10-inch learning tablet for his sister',
        explanation: 'Dẫn chứng: "I am interested in this 10-inch learning tablet for my younger sister."'
      },
      {
        id: 'u8_l3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What was the regular price of the tablet before the discount?',
        options: ['5,000,000 VND', '4,200,000 VND', '800,000 VND', '10,000,000 VND'],
        correctAnswer: '5,000,000 VND',
        explanation: 'Dẫn chứng: "The regular price is 5,000,000 VND..."'
      },
      {
        id: 'u8_l3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How much direct discount is offered on the tablet?',
        options: ['800,000 VND discount', '1,500,000 VND discount', '200,000 VND discount', '50% discount'],
        correctAnswer: '800,000 VND discount',
        explanation: 'Dẫn chứng: "...offering an 800,000 VND direct discount..."'
      },
      {
        id: 'u8_l3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the final discounted price Phong needs to pay?',
        options: ['4,200,000 VND', '5,000,000 VND', '3,500,000 VND', '4,800,000 VND'],
        correctAnswer: '4,200,000 VND',
        explanation: 'Dẫn chứng: "...so it is 4,200,000 VND."'
      },
      {
        id: 'u8_l3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How long is the official manufacturer warranty period?',
        options: ['12 months (1 year)', '6 months', '24 months', 'Only 7 days'],
        correctAnswer: '12 months (1 year)',
        explanation: 'Dẫn chứng: "It comes with a 12-month manufacturer warranty."'
      },
      {
        id: 'u8_l3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What happens if the tablet encounters a hardware defect within the first 30 days?',
        options: [
          'The store provides a 1-to-1 brand new replacement with the receipt',
          'The customer has to pay for full repairs',
          'The device is thrown away with no compensation',
          'The customer gets store coupons only'
        ],
        correctAnswer: 'The store provides a 1-to-1 brand new replacement with the receipt',
        explanation: 'Dẫn chứng: "...we provide a 1-to-1 brand new replacement with your receipt."'
      },
      {
        id: 'u8_l3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What payment method does Phong choose to use?',
        options: ['Instant bank transfer via QR code scan', 'Paying in foreign coins', 'Writing a paper check', 'Exchanging second-hand books'],
        correctAnswer: 'Instant bank transfer via QR code scan',
        explanation: 'Dẫn chứng: "Can I pay via bank transfer or scan a QR code... Yes, we accept instant QR code payments."'
      },
      {
        id: 'u8_l3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which counter does Sarah guide Phong to for completing the purchase?',
        options: ['Counter 2', 'Counter 10', 'The entrance door', 'The warehouse exit'],
        correctAnswer: 'Counter 2',
        explanation: 'Dẫn chứng: "Please follow me to counter 2 for payment and warranty registration."'
      },
      {
        id: 'u8_l3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why is retaining the printed or electronic receipt essential after buying electronics?',
        options: [
          'It is required for warranty verification and 1-to-1 exchange',
          'It can be traded for candy',
          'It is needed to turn on the screen',
          'It acts as an internet router'
        ],
        correctAnswer: 'It is required for warranty verification and 1-to-1 exchange',
        explanation: 'Hóa đơn là bằng chứng mua hàng cần thiết khi kích hoạt bảo hành hoặc đổi trả máy.'
      },
      {
        id: 'u8_l3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which adjective best describes Sarah\'s customer service attitude?',
        options: ['Helpful, professional, and clear', 'Rude and impatient', 'Unwilling to answer questions', 'Angry and loud'],
        correctAnswer: 'Helpful, professional, and clear',
        explanation: 'Sarah tư vấn tận tình, rõ ràng về giá, ưu đãi, bảo hành và hướng dẫn thanh toán.'
      }
    ]
  },
  {
    id: 'u8_list_d4',
    title: 'Dialogue 4: Supermarket Grocery Shopping and Comparing Brand Prices',
    description: 'Listen to a dialogue between Linh and her mother while shopping for groceries at Co.opmart Supermarket.',
    dialogue: [
      {
        speaker: 'Mother',
        text: 'Linh, let us look at our shopping list. We need cooking oil, two cartons of fresh milk, wholewheat bread, and laundry detergent.',
        translation: 'Linh ơi, mẹ con mình xem danh sách mua sắm nào. Chúng ta cần dầu ăn, hai lốc sữa tươi, bánh mì nguyên cám và bột giặt.'
      },
      {
        speaker: 'Linh',
        text: 'Mom, look at this cooking oil shelf! Brand A is 65,000 VND for a 1-liter bottle, but Brand B has a promotional offer: 120,000 VND for a 2-liter bottle plus a free dishwashing liquid bottle.',
        translation: 'Mẹ nhìn kệ dầu ăn này! Nhãn hiệu A giá 65.000 VNĐ cho chai 1 lít, nhưng nhãn hiệu B đang có khuyến mãi: 120.000 VNĐ cho bình 2 lít kèm tặng một chai nước rửa chén.'
      },
      {
        speaker: 'Mother',
        text: 'Brand B is definitely a better bargain. Put the 2-liter bottle into our shopping cart. What about the dairy section?',
        translation: 'Nhãn hiệu B chắc chắn là món hời hơn rồi. Con cho bình 2 lít vào xe đẩy đi. Còn quầy sữa tươi thì sao?'
      },
      {
        speaker: 'Linh',
        text: 'The organic whole milk is on special discount today: buy two get 20% off. It expires in three weeks, so it is very fresh.',
        translation: 'Sữa tươi hữu cơ hôm nay đang giảm giá đặc biệt: mua 2 lốc giảm 20%. Hạn sử dụng còn 3 tuần nữa nên rất tươi.'
      },
      {
        speaker: 'Mother',
        text: 'Great observation! Let us pick two cartons. Remember to scan our supermarket membership card at checkout to collect loyalty points.',
        translation: 'Con quan sát giỏi lắm! Lấy hai lốc nhé. Nhớ quẹt thẻ thành viên siêu thị lúc thanh toán để tích điểm nhé.'
      },
      {
        speaker: 'Linh',
        text: 'Sure, Mom! When we reach 500 loyalty points, we will receive a 50,000 VND shopping voucher for next month.',
        translation: 'Dạ chắc chắn rồi mẹ! Khi tích đủ 500 điểm, mình sẽ nhận được phiếu mua hàng 50.000 VNĐ cho tháng tới.'
      }
    ],
    questions: [
      {
        id: 'u8_l4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What tool are Linh and her mother using to guide their supermarket shopping?',
        options: ['A prepared shopping list', 'A world geography atlas', 'A random lottery ticket', 'A math textbook'],
        correctAnswer: 'A prepared shopping list',
        explanation: 'Dẫn chứng: "Linh, let us look at our shopping list."'
      },
      {
        id: 'u8_l4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What special promotion does cooking oil Brand B offer?',
        options: [
          '120,000 VND for 2 liters plus a free dishwashing liquid bottle',
          'Free cooking oil for the entire year',
          'Buy one bottle get five bottles free',
          'A discount voucher for a motorcycle'
        ],
        correctAnswer: '120,000 VND for 2 liters plus a free dishwashing liquid bottle',
        explanation: 'Dẫn chứng: "120,000 VND for a 2-liter bottle plus a free dishwashing liquid bottle."'
      },
      {
        id: 'u8_l4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why does Linh\'s mother decide to choose Brand B over Brand A?',
        options: [
          'It offers better value for money (more volume at a lower unit price plus a gift)',
          'Brand B has a prettier red label',
          'Brand A was completely out of stock',
          'The cashier forced them to take Brand B'
        ],
        correctAnswer: 'It offers better value for money (more volume at a lower unit price plus a gift)',
        explanation: 'Dẫn chứng: "Brand B is definitely a better bargain."'
      },
      {
        id: 'u8_l4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What discount is offered on the organic whole milk?',
        options: ['Buy two get 20% off', '50% off all dairy items', 'Free milk with any bread', 'Buy one get one free'],
        correctAnswer: 'Buy two get 20% off',
        explanation: 'Dẫn chứng: "...buy two get 20% off."'
      },
      {
        id: 'u8_l4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the expiration date of the milk mentioned by Linh?',
        options: ['It expires in three weeks (fresh)', 'It expired yesterday', 'It lasts for twenty years', 'It has no expiration date'],
        correctAnswer: 'It expires in three weeks (fresh)',
        explanation: 'Dẫn chứng: "It expires in three weeks, so it is very fresh."'
      },
      {
        id: 'u8_l4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What card should they scan at the checkout counter?',
        options: ['Supermarket membership loyalty card', 'Library card', 'Bus pass', 'Student identity badge'],
        correctAnswer: 'Supermarket membership loyalty card',
        explanation: 'Dẫn chứng: "Remember to scan our supermarket membership card at checkout..."'
      },
      {
        id: 'u8_l4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What reward do they get after reaching 500 loyalty points?',
        options: ['A 50,000 VND shopping voucher', 'A free washing machine', 'Free airline tickets', 'A new bicycle'],
        correctAnswer: 'A 50,000 VND shopping voucher',
        explanation: 'Dẫn chứng: "...we will receive a 50,000 VND shopping voucher for next month."'
      },
      {
        id: 'u8_l4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which container are they using to hold their chosen grocery items in the aisles?',
        options: ['A shopping cart (xe đẩy)', 'A tiny paper cup', 'Their jacket pockets', 'A plastic bucket'],
        correctAnswer: 'A shopping cart (xe đẩy)',
        explanation: 'Dẫn chứng: "Put the 2-liter bottle into our shopping cart."'
      },
      {
        id: 'u8_l4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What smart shopping skill does Linh demonstrate in this conversation?',
        options: [
          'Comparing unit prices, checking promotions, and inspecting expiration dates',
          'Grabbing items without checking the price',
          'Demanding expensive toys in the candy aisle',
          'Refusing to pay at the cash register'
        ],
        correctAnswer: 'Comparing unit prices, checking promotions, and inspecting expiration dates',
        explanation: 'Linh so sánh giá các nhãn hàng, tìm chương trình ưu đãi và kiểm tra hạn sử dụng cẩn thận.'
      },
      {
        id: 'u8_l4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main topic of Dialogue 4?',
        options: [
          'Smart grocery shopping and price comparison at a supermarket',
          'Repairing an old motorcycle',
          'Cooking a seafood soup recipe',
          'Studying for a history exam'
        ],
        correctAnswer: 'Smart grocery shopping and price comparison at a supermarket',
        explanation: 'Chủ đề chính là mua sắm bách hóa thông minh và so sánh giá tại siêu thị.'
      }
    ]
  }
];
