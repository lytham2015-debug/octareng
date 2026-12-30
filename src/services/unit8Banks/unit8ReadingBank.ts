import { Question } from '../../types';

export interface ReadingPassageOption {
  id: string;
  title: string;
  passageEn: string;
  passageVi: string;
  wordCount: number;
  questions: Question[];
}

export const UNIT_8_READING_PASSAGES: ReadingPassageOption[] = [
  {
    id: 'u8_read_p1',
    title: 'Passage 1: Traditional Open-Air Markets versus Modern Shopping Malls',
    passageEn: `Shopping habits in Viet Nam have undergone remarkable transformations over recent decades. Traditionally, most Vietnamese families frequented local open-air wet markets early in the morning to purchase farm-fresh herbs, lively fish, and seasonal vegetables. In these vibrant markets, shoppers enjoy bargaining directly with vendors to negotiate affordable prices and build warm neighborhood relationships. However, modern air-conditioned shopping malls and convenience stores have rapidly emerged in urban centers. These multi-story commercial complexes offer a massive variety of branded goods, ranging from trendy fashion apparel and electronics to international food courts and cinema multiplexes. Products in shopping malls feature fixed price tags, transparent customer return policies, and clear printed receipts. While younger consumers value the convenience, air-conditioned comfort, and cashless payment methods of modern malls, many older residents still cherish the authentic social charm and unbeatable freshness of traditional street markets.`,
    passageVi: `Thói quen mua sắm ở Việt Nam đã trải qua những chuyển biến đáng kể trong những thập kỷ gần đây. Theo truyền thống, hầu hết các gia đình Việt Nam thường ghé các khu chợ cóc, chợ trời vào sáng sớm để mua rau thơm tươi ngon từ nông trại, cá tươi sống và rau củ theo mùa. Tại những khu chợ sôi động này, người mua thích thú mặc cả trực tiếp với người bán để thỏa thuận mức giá phải chăng và xây dựng mối quan hệ xóm giềng ấm áp. Tuy nhiên, các trung tâm thương mại hiện đại có máy lạnh và các cửa hàng tiện lợi đã mọc lên nhanh chóng tại các đô thị. Các khu phức hợp thương mại nhiều tầng này cung cấp sự đa dạng khổng lồ các mặt hàng có thương hiệu, từ thời trang bắt mắt, đồ điện tử đến các khu ẩm thực quốc tế và rạp chiếu phim. Hàng hóa trong trung tâm thương mại có tem giá niêm yết cố định, chính sách đổi trả minh bạch và hóa đơn in rõ ràng. Trong khi người tiêu dùng trẻ đánh giá cao sự tiện lợi, không gian mát mẻ và thanh toán không dùng tiền mặt của các trung tâm hiện đại, thì nhiều người lớn tuổi vẫn yêu mến nét đẹp xã hội mộc mạc và độ tươi ngon tuyệt đối của chợ truyền thống.`,
    wordCount: 153,
    questions: [
      {
        id: 'u8_r1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where did Vietnamese families traditionally buy fresh daily produce early in the morning?',
        options: ['Local open-air wet markets', 'Airport duty-free shops', 'Luxury jewelry boutiques', 'Automobile showrooms'],
        correctAnswer: 'Local open-air wet markets',
        explanation: 'Dẫn chứng: "...frequented local open-air wet markets early in the morning to purchase farm-fresh herbs..."'
      },
      {
        id: 'u8_r1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What interactive activity do shoppers enjoy in traditional markets?',
        options: [
          'Bargaining directly with vendors for affordable prices',
          'Scanning barcodes with robotic cash registers',
          'Waiting in self-service automated elevators',
          'Watching international 3D movies'
        ],
        correctAnswer: 'Bargaining directly with vendors for affordable prices',
        explanation: 'Dẫn chứng: "...shoppers enjoy bargaining directly with vendors to negotiate affordable prices..."'
      },
      {
        id: 'u8_r1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What facilities are available inside modern multi-story shopping malls?',
        options: [
          'Branded goods, international food courts, and cinema multiplexes',
          'Only vegetable stalls with no air-conditioning',
          'Fishing docks and agricultural rice paddies',
          'Industrial coal mines'
        ],
        correctAnswer: 'Branded goods, international food courts, and cinema multiplexes',
        explanation: 'Dẫn chứng: "...ranging from trendy fashion apparel and electronics to international food courts and cinema multiplexes."'
      },
      {
        id: 'u8_r1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How are product prices displayed in modern shopping malls?',
        options: [
          'On fixed price tags with printed receipts',
          'Written in secret invisible ink',
          'Decided by spinning a lucky wheel',
          'Only whispered into customer ears'
        ],
        correctAnswer: 'On fixed price tags with printed receipts',
        explanation: 'Dẫn chứng: "Products in shopping malls feature fixed price tags... and clear printed receipts."'
      },
      {
        id: 'u8_r1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do younger urban consumers prefer shopping in modern commercial malls?',
        options: [
          'Convenience, air-conditioned comfort, and cashless payments',
          'They like to catch live fish by hand',
          'They want to avoid all electronic gadgets',
          'Products are completely free of charge'
        ],
        correctAnswer: 'Convenience, air-conditioned comfort, and cashless payments',
        explanation: 'Dẫn chứng: "...younger consumers value the convenience, air-conditioned comfort, and cashless payment methods..."'
      },
      {
        id: 'u8_r1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "vibrant" in the first paragraph is closest in meaning to:',
        options: ['Lively and energetic', 'Quiet and abandoned', 'Extremely dark', 'Cold and gloomy'],
        correctAnswer: 'Lively and energetic',
        explanation: 'Vibrant = lively, energetic, full of life (sôi động, nhộn nhịp).'
      },
      {
        id: 'u8_r1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is a key benefit of clear customer return policies in modern malls?',
        options: [
          'Customers can exchange defective goods or get refunds with their receipt',
          'Customers are forced to buy double items',
          'Sellers can keep customer wallets',
          'Stores close at noon every day'
        ],
        correctAnswer: 'Customers can exchange defective goods or get refunds with their receipt',
        explanation: 'Chính sách đổi trả minh bạch giúp khách hàng an tâm đổi hàng lỗi hoặc hoàn tiền khi có hóa đơn.'
      },
      {
        id: 'u8_r1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do older generations still appreciate traditional street markets?',
        options: [
          'For their authentic social charm and unbeatable freshness',
          'Because they are always open 24 hours a day',
          'Because they have free Wi-Fi and escalators',
          'Because items never have prices'
        ],
        correctAnswer: 'For their authentic social charm and unbeatable freshness',
        explanation: 'Dẫn chứng: "...many older residents still cherish the authentic social charm and unbeatable freshness of traditional street markets."'
      },
      {
        id: 'u8_r1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which phrase best describes the difference between prices in wet markets vs shopping malls?',
        options: [
          'Wet markets have negotiable prices while shopping malls have fixed prices',
          'Shopping malls have no prices at all',
          'Wet markets accept only international credit cards',
          'Both strictly prohibit cash payments'
        ],
        correctAnswer: 'Wet markets have negotiable prices while shopping malls have fixed prices',
        explanation: 'Chợ truyền thống có thể thương lượng/mặc cả, còn trung tâm thương mại niêm yết giá cố định (fixed price tags).'
      },
      {
        id: 'u8_r1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main idea of the reading passage?',
        options: [
          'Comparing traditional markets and modern shopping malls in Viet Nam',
          'A guide on how to build a multi-story cinema multiplex',
          'Why everyone should stop eating fresh vegetables',
          'The history of banking and paper currency'
        ],
        correctAnswer: 'Comparing traditional markets and modern shopping malls in Viet Nam',
        explanation: 'Ý chính của bài đọc là so sánh đặc điểm, trải nghiệm và thói quen giữa chợ truyền thống và trung tâm thương mại hiện đại.'
      }
    ]
  },
  {
    id: 'u8_read_p2',
    title: 'Passage 2: Smart Online Shopping: Convenience, Discounts, and Potential Pitfalls',
    passageEn: `E-commerce platforms and online retail websites have revolutionized modern retail commerce. Today, consumers can browse through vast virtual catalogs of clothing, books, household appliances, and groceries from the comfort of their homes using smartphones or tablets. Online shopping offers undeniable advantages, such as 24/7 accessibility, doorstep parcel delivery, and lucrative discount voucher codes during mega midnight sales. Shoppers can also easily compare price tags across numerous competing sellers and read genuine customer feedback before placing an order. However, online shopping also carries potential downsides. Customers cannot inspect fabric quality or try on garments for proper fit prior to purchase. Occasionally, buyers receive counterfeit goods or items that differ substantially from advertised photographs. To become savvy digital consumers, shoppers should always check seller reliability ratings, inspect return policies, and keep digital purchase receipts for after-sales support.`,
    passageVi: `Các sàn thương mại điện tử và trang web bán lẻ trực tuyến đã cách mạng hóa ngành thương mại bán lẻ hiện đại. Ngày nay, người tiêu dùng có thể lướt xem danh mục hàng hóa ảo khổng lồ gồm quần áo, sách vở, thiết bị gia dụng và hàng bách hóa ngay tại nhà bằng điện thoại thông minh hoặc máy tính bảng. Mua sắm trực tuyến mang lại những lợi ích không thể phủ nhận như truy cập 24/7, giao hàng tận cửa và các mã giảm giá hấp dẫn trong những đợt siêu sale nửa đêm. Người mua cũng có thể dễ dàng so sánh giá giữa nhiều người bán cạnh tranh và đọc phản hồi chân thực của khách hàng trước khi đặt mua. Tuy nhiên, mua sắm qua mạng cũng tiềm ẩn những bất lợi. Khách hàng không thể kiểm tra chất lượng vải hay mặc thử xem có vừa vặn hay không trước khi mua. Thỉnh thoảng, người mua nhận phải hàng giả hoặc hàng hóa khác xa so với hình ảnh quảng cáo. Để trở thành người tiêu dùng thông thái, bạn nên luôn kiểm tra đánh giá độ uy tín của người bán, xem kỹ chính sách đổi trả và lưu hóa đơn điện tử để được hỗ trợ sau bán hàng.`,
    wordCount: 151,
    questions: [
      {
        id: 'u8_r2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What technology allows consumers to browse shopping catalogs from home?',
        options: ['Smartphones, tablets, and e-commerce platforms', 'Postal pigeon letters', 'Black-and-white television broadcasts', 'Radio frequencies only'],
        correctAnswer: 'Smartphones, tablets, and e-commerce platforms',
        explanation: 'Dẫn chứng: "...using smartphones or tablets. Online shopping offers undeniable advantages..."'
      },
      {
        id: 'u8_r2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which of the following is an advantage of online shopping mentioned in the text?',
        options: [
          '24/7 accessibility and doorstep parcel delivery',
          'Free international flights with every order',
          'Inability to compare prices',
          'Immediate cooking service included'
        ],
        correctAnswer: '24/7 accessibility and doorstep parcel delivery',
        explanation: 'Dẫn chứng: "...such as 24/7 accessibility, doorstep parcel delivery, and lucrative discount voucher codes..."'
      },
      {
        id: 'u8_r2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What useful feature helps shoppers decide whether a product is reliable?',
        options: [
          'Reading genuine customer feedback and ratings',
          'Guessing blindly without looking',
          'Buying the most expensive item automatically',
          'Asking strangers on the street'
        ],
        correctAnswer: 'Reading genuine customer feedback and ratings',
        explanation: 'Dẫn chứng: "...and read genuine customer feedback before placing an order."'
      },
      {
        id: 'u8_r2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is a major limitation of buying clothes online?',
        options: [
          'Customers cannot inspect fabric texture or try on clothes for fit',
          'Online clothes are always made of heavy wood',
          'Clothes bought online cannot be washed with water',
          'Online clothes disappear after three days'
        ],
        correctAnswer: 'Customers cannot inspect fabric texture or try on clothes for fit',
        explanation: 'Dẫn chứng: "Customers cannot inspect fabric quality or try on garments for proper fit prior to purchase."'
      },
      {
        id: 'u8_r2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "counterfeit" in the passage refers to goods that are:',
        options: ['Fake or imitation copies', 'Brand new and authentic', 'Extremely cheap vegetables', 'Handmade crafts'],
        correctAnswer: 'Fake or imitation copies',
        explanation: 'Counterfeit = fake, imitation (hàng giả, hàng nhái).'
      },
      {
        id: 'u8_r2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What might happen if a buyer orders from an unverified online seller?',
        options: [
          'They might receive items that differ substantially from advertised photos',
          'They will receive free gold jewelry',
          'The package will arrive fifty years earlier',
          'The post office will pay them money'
        ],
        correctAnswer: 'They might receive items that differ substantially from advertised photos',
        explanation: 'Dẫn chứng: "Occasionally, buyers receive counterfeit goods or items that differ substantially from advertised photographs."'
      },
      {
        id: 'u8_r2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is a "savvy consumer"?',
        options: [
          'A smart, well-informed, and careful buyer',
          'A shopper who buys everything impulsively',
          'A person who never checks prices or receipts',
          'Someone who refuses to use money'
        ],
        correctAnswer: 'A smart, well-informed, and careful buyer',
        explanation: 'Savvy consumer: người tiêu dùng thông thái, hiểu biết và cẩn trọng.'
      },
      {
        id: 'u8_r2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why should online shoppers retain their digital purchase receipts?',
        options: [
          'For after-sales support, warranty, and return procedures',
          'To post on social media to brag',
          'To print out as wallpaper for rooms',
          'Because digital receipts are made of silver'
        ],
        correctAnswer: 'For after-sales support, warranty, and return procedures',
        explanation: 'Dẫn chứng: "...and keep digital purchase receipts for after-sales support."'
      },
      {
        id: 'u8_r2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which shopping habit is recommended to avoid online shopping regrets?',
        options: [
          'Checking seller reliability ratings and return policies',
          'Buying items instantly without reading descriptions',
          'Paying on suspicious unverified websites',
          'Clicking on pop-up fake lottery links'
        ],
        correctAnswer: 'Checking seller reliability ratings and return policies',
        explanation: 'Dẫn chứng: "...shoppers should always check seller reliability ratings, inspect return policies..."'
      },
      {
        id: 'u8_r2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the primary topic of the passage?',
        options: [
          'The benefits, drawbacks, and smart tips for online shopping',
          'The invention of the smartphone touch screen',
          'How to open a delivery courier company',
          'Why traditional shopping has completely vanished'
        ],
        correctAnswer: 'The benefits, drawbacks, and smart tips for online shopping',
        explanation: 'Nội dung cốt lõi của bài đọc là các tiện ích, rủi ro và lời khuyên mua sắm trực tuyến thông thái.'
      }
    ]
  },
  {
    id: 'u8_read_p3',
    title: 'Passage 3: Smart Budgeting: How to Avoid Impulse Buying and Overspending',
    passageEn: `In today's consumer-driven society, eye-catching advertising, promotional discount banners, and seasonal flash sales constantly tempt people to spend money. Many individuals fall into the trap of impulse buying—purchasing items spontaneously on emotional whims without calculating their true necessity. This habit frequently leads to financial distress, cluttered homes, and feelings of regret. Financial experts recommend adopting disciplined shopping habits to maintain a healthy personal budget. First, always prepare a detailed shopping list before stepping into a supermarket or opening a shopping app, and commit strictly to purchasing only items on that list. Second, implement the 24-hour cooling-off rule for non-essential purchases; delaying a transaction by one day often reveals that the desire was merely a fleeting urge. Finally, tracking daily expenditures and comparing price-to-quality ratios ensures that consumers spend their hard-earned income wisely and save for meaningful long-term goals.`,
    passageVi: `Trong xã hội tiêu dùng ngày nay, các quảng cáo bắt mắt, băng rôn giảm giá khuyến mãi và các đợt flash sale theo mùa liên tục cám dỗ mọi người chi tiêu tiền bạc. Nhiều người rơi vào cái bẫy mua sắm bốc đồng—mua hàng ngẫu hứng theo cảm xúc nhất thời mà không tính toán đến nhu cầu thực sự. Thói quen này thường dẫn đến khó khăn tài chính, nhà cửa bừa bộn và cảm giác hối tiếc. Các chuyên gia tài chính khuyên bạn nên rèn luyện thói quen mua sắm có kỷ luật để duy trì ngân sách cá nhân lành mạnh. Thứ nhất, luôn chuẩn bị danh sách mua sắm chi tiết trước khi bước vào siêu thị hoặc mở ứng dụng mua sắm, và cam kết chỉ mua đúng những thứ trong danh sách đó. Thứ hai, áp dụng quy tắc trì hoãn 24 giờ cho những món đồ không thiết yếu; lùi quyết định mua lại một ngày thường giúp nhận ra ham muốn đó chỉ là bốc đồng thoáng qua. Cuối cùng, việc theo dõi chi tiêu hàng ngày và so sánh tỷ lệ giá cả trên chất lượng giúp người tiêu dùng chi tiêu tiền bạc mồ hôi nước mắt một cách khôn ngoan và tích lũy cho những mục tiêu dài hạn ý nghĩa.`,
    wordCount: 154,
    questions: [
      {
        id: 'u8_r3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What constantly tempts consumers to spend money impulsively?',
        options: [
          'Eye-catching ads, promotional banners, and seasonal flash sales',
          'Scientific biology textbooks in libraries',
          'Free outdoor sports in neighborhood parks',
          'Drinking herbal tea at home'
        ],
        correctAnswer: 'Eye-catching ads, promotional banners, and seasonal flash sales',
        explanation: 'Dẫn chứng: "...eye-catching advertising, promotional discount banners, and seasonal flash sales constantly tempt people..."'
      },
      {
        id: 'u8_r3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the definition of "impulse buying"?',
        options: [
          'Purchasing items spontaneously on emotional whims without planning',
          'Buying medicine prescribed by a certified doctor',
          'Carefully saving money in a piggy bank for ten years',
          'Selling handmade crafts to neighbors'
        ],
        correctAnswer: 'Purchasing items spontaneously on emotional whims without planning',
        explanation: 'Dẫn chứng: "...purchasing items spontaneously on emotional whims without calculating their true necessity."'
      },
      {
        id: 'u8_r3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What negative consequences can result from chronic overspending?',
        options: [
          'Financial distress, cluttered living spaces, and regret',
          'Becoming a famous professional athlete',
          'Improving English vocabulary automatically',
          'Gaining free tickets to space'
        ],
        correctAnswer: 'Financial distress, cluttered living spaces, and regret',
        explanation: 'Dẫn chứng: "This habit frequently leads to financial distress, cluttered homes, and feelings of regret."'
      },
      {
        id: 'u8_r3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the first budgeting tip recommended by financial experts?',
        options: [
          'Prepare a detailed shopping list and stick strictly to it',
          'Buy everything that has a red discount sticker',
          'Borrow money from friends every weekend',
          'Throw away all shopping receipts immediately'
        ],
        correctAnswer: 'Prepare a detailed shopping list and stick strictly to it',
        explanation: 'Dẫn chứng: "First, always prepare a detailed shopping list... and commit strictly to purchasing only items on that list."'
      },
      {
        id: 'u8_r3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does the "24-hour cooling-off rule" work?',
        options: [
          'Delaying a non-essential purchase by one day to rethink the desire',
          'Putting items in the refrigerator for 24 hours before eating',
          'Shopping continuously for 24 hours without sleep',
          'Asking for a discount every 24 minutes'
        ],
        correctAnswer: 'Delaying a non-essential purchase by one day to rethink the desire',
        explanation: 'Dẫn chứng: "...delaying a transaction by one day often reveals that the desire was merely a fleeting urge."'
      },
      {
        id: 'u8_r3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "cluttered" in the text means:',
        options: ['Messy and crowded with unnecessary objects', 'Spacious and empty', 'Clean and tidy', 'Well-ventilated'],
        correctAnswer: 'Messy and crowded with unnecessary objects',
        explanation: 'Cluttered: bừa bộn, chất đống đồ đạc không dùng đến.'
      },
      {
        id: 'u8_r3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the purpose of tracking daily expenditures?',
        options: [
          'To ensure money is spent wisely and savings grow for long-term goals',
          'To show off to classmates at school',
          'To delete all personal bank accounts',
          'To win a free sports car'
        ],
        correctAnswer: 'To ensure money is spent wisely and savings grow for long-term goals',
        explanation: 'Dẫn chứng: "...ensures that consumers spend their hard-earned income wisely and save for meaningful long-term goals."'
      },
      {
        id: 'u8_r3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does comparing the "price-to-quality ratio" mean?',
        options: [
          'Evaluating whether an item\'s quality justifies its price tag',
          'Buying the item with the heaviest cardboard box',
          'Paying whichever price the seller requests without asking',
          'Choosing products solely based on the color of packaging'
        ],
        correctAnswer: 'Evaluating whether an item\'s quality justifies its price tag',
        explanation: 'Đánh giá tỷ lệ giá cả/chất lượng để xem sản phẩm có thực sự đáng tiền không.'
      },
      {
        id: 'u8_r3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which habit is considered an obstacle to sensible budgeting?',
        options: ['Impulse buying on flash sale apps', 'Writing a shopping list', 'Waiting 24 hours before luxury purchases', 'Checking bank balances'],
        correctAnswer: 'Impulse buying on flash sale apps',
        explanation: 'Mua hàng bốc đồng trên ứng dụng flash sale là trở ngại lớn cho việc quản lý tài chính.'
      },
      {
        id: 'u8_r3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main advice of this article?',
        options: [
          'Mastering disciplined shopping strategies helps you manage money and avoid overspending',
          'People should spend all their money before prices go up',
          'Discount sales are always scams and should never be used',
          'You should never buy any gifts for friends'
        ],
        correctAnswer: 'Mastering disciplined shopping strategies helps you manage money and avoid overspending',
        explanation: 'Lời khuyên cốt lõi là làm chủ các kỹ năng mua sắm có kỷ luật để quản lý chi tiêu và tránh lãng phí.'
      }
    ]
  },
  {
    id: 'u8_read_p4',
    title: 'Passage 4: Green Shopping and Eco-Friendly Consumer Trends',
    passageEn: `In recent years, environmental awareness has reshaped the shopping habits of many modern consumers. Green shopping, also known as sustainable purchasing, encourages buyers to choose products that cause minimal damage to the planet. Many supermarket chains now offer reusable cloth bags instead of single-use plastic bags and reward shoppers who bring their own containers. In addition, consumers actively look for organic food, refillable household detergents, and clothing manufactured from recycled fabrics. Specialty eco-stores sell locally made goods, which reduces carbon emissions from long-distance transportation. Although eco-friendly items sometimes have slightly higher price tags due to ethical production methods, many shoppers are willing to pay for sustainable quality. By reading product labels carefully, rejecting unnecessary plastic packaging, and supporting eco-conscious brands, everyday shoppers contribute significantly to protecting our natural environment.`,
    passageVi: `Trong những năm gần đây, nhận thức về môi trường đã làm thay đổi thói quen mua sắm của nhiều người tiêu dùng hiện đại. Mua sắm xanh, hay còn gọi là tiêu dùng bền vững, khuyến khích người mua chọn những sản phẩm gây tổn hại tối thiểu cho hành tinh. Nhiều chuỗi siêu thị hiện nay cung cấp túi vải tái sử dụng thay vì túi nilon dùng một lần và thưởng cho khách hàng mang theo hộp đựng riêng. Thêm vào đó, người tiêu dùng chủ động tìm kiếm thực phẩm hữu cơ, nước tẩy rửa gia dụng có thể nạp lại và quần áo sản xuất từ vải tái chế. Các cửa hàng sinh thái chuyên doanh bán các sản phẩm địa phương giúp giảm lượng khí thải carbon từ vận chuyển đường dài. Mặc dù hàng hóa thân thiện với môi trường đôi khi có giá nhỉnh hơn do phương pháp sản xuất có đạo đức, nhiều người mua sắm sẵn lòng chi trả cho chất lượng bền vững. Bằng cách đọc kỹ nhãn sản phẩm, từ chối bao bì nhựa không cần thiết và ủng hộ các thương hiệu có trách nhiệm với môi trường, người tiêu dùng hàng ngày đóng góp đáng kể vào việc bảo vệ môi trường tự nhiên của chúng ta.`,
    wordCount: 156,
    questions: [
      {
        id: 'u8_r4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is another common term for "green shopping"?',
        options: ['Sustainable purchasing', 'Impulse buying', 'Black Friday rush', 'Wholesale liquidation'],
        correctAnswer: 'Sustainable purchasing',
        explanation: 'Dẫn chứng: "Green shopping, also known as sustainable purchasing..."'
      },
      {
        id: 'u8_r4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What alternative to single-use plastic bags do supermarkets encourage?',
        options: ['Reusable cloth bags and personal containers', 'Heavy steel boxes only', 'Plastic wrap on every fruit', 'Paper money envelopes'],
        correctAnswer: 'Reusable cloth bags and personal containers',
        explanation: 'Dẫn chứng: "...offer reusable cloth bags instead of single-use plastic bags and reward shoppers who bring their own containers."'
      },
      {
        id: 'u8_r4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What type of clothing do eco-friendly shoppers actively look for?',
        options: ['Clothing made from recycled fabrics', 'Disposable paper coats', 'Outfits made of real fur', 'Clothes that can only be worn once'],
        correctAnswer: 'Clothing made from recycled fabrics',
        explanation: 'Dẫn chứng: "...and clothing manufactured from recycled fabrics."'
      },
      {
        id: 'u8_r4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why does buying locally produced goods benefit the environment?',
        options: [
          'It reduces carbon emissions from long-distance transportation',
          'It eliminates the need for cash registers',
          'It makes all items free of charge',
          'It stops airplanes from flying completely'
        ],
        correctAnswer: 'It reduces carbon emissions from long-distance transportation',
        explanation: 'Dẫn chứng: "...reduces carbon emissions from long-distance transportation."'
      },
      {
        id: 'u8_r4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do eco-friendly products sometimes have slightly higher price tags?',
        options: [
          'Due to ethical production and sustainable methods',
          'Because sellers want to scam customers',
          'Because taxes are ten times higher',
          'Because they are made of solid diamonds'
        ],
        correctAnswer: 'Due to ethical production and sustainable methods',
        explanation: 'Dẫn chứng: "...due to ethical production methods, many shoppers are willing to pay for sustainable quality."'
      },
      {
        id: 'u8_r4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "refillable" in the passage describes items that can be:',
        options: ['Filled up again after being emptied', 'Thrown into the ocean', 'Broken into tiny pieces', 'Burned immediately'],
        correctAnswer: 'Filled up again after being emptied',
        explanation: 'Refillable = có thể làm đầy lại, nạp lại sau khi dùng hết.'
      },
      {
        id: 'u8_r4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What action helps shoppers identify if a product is environmentally friendly?',
        options: ['Reading product labels and certifications carefully', 'Judging only by the color of the shelf', 'Asking random people outside the store', 'Smelling the receipt'],
        correctAnswer: 'Reading product labels and certifications carefully',
        explanation: 'Dẫn chứng: "By reading product labels carefully, rejecting unnecessary plastic packaging..."'
      },
      {
        id: 'u8_r4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is an example of an eco-conscious habit mentioned in the text?',
        options: ['Rejecting unnecessary plastic packaging', 'Buying twenty plastic bags on every trip', 'Throwing away clothes after one use', 'Leaving refrigerators open'],
        correctAnswer: 'Rejecting unnecessary plastic packaging',
        explanation: 'Dẫn chứng: "...rejecting unnecessary plastic packaging, and supporting eco-conscious brands..."'
      },
      {
        id: 'u8_r4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What kind of stores specialize in locally made and organic products?',
        options: ['Specialty eco-stores', 'Gas stations', 'Car accessory shops', 'Hardware factories'],
        correctAnswer: 'Specialty eco-stores',
        explanation: 'Dẫn chứng: "Specialty eco-stores sell locally made goods..."'
      },
      {
        id: 'u8_r4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the central message of the passage?',
        options: [
          'Consumers can help protect the planet through mindful and sustainable shopping habits',
          'Shopping should be banned worldwide to save trees',
          'Plastic bags are the best invention in human history',
          'Everyone should buy things only at midnight'
        ],
        correctAnswer: 'Consumers can help protect the planet through mindful and sustainable shopping habits',
        explanation: 'Thông điệp chính: Người tiêu dùng có thể góp phần bảo vệ hành tinh bằng thói quen mua sắm bền vững và có ý thức.'
      }
    ]
  }
];
