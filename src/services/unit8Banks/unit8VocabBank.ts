import { VocabWord, Question } from '../../types';

export const UNIT_8_VOCAB_WORDS_EXTENDED: VocabWord[] = [
  {
    id: 'u8_vwe_01',
    word: 'specialty shop',
    phonetic: '/ˈspeʃ.əl.ti ʃɒp/',
    partOfSpeech: 'noun',
    meaning: 'cửa hàng chuyên doanh (chuyên một mặt hàng)',
    exampleEn: 'This specialty shop sells authentic organic green tea from Thai Nguyen.',
    exampleVi: 'Cửa hàng chuyên doanh này bán chè xanh hữu cơ chính gốc từ Thái Nguyên.'
  },
  {
    id: 'u8_vwe_02',
    word: 'shopaholic',
    phonetic: '/ˌʃɒp.əˈhɒl.ɪk/',
    partOfSpeech: 'noun',
    meaning: 'người nghiện mua sắm',
    exampleEn: 'Being a shopaholic can quickly drain your monthly savings.',
    exampleVi: 'Là một người nghiện mua sắm có thể nhanh chóng làm cạn kiệt tiền tiết kiệm hàng tháng của bạn.'
  },
  {
    id: 'u8_vwe_03',
    word: 'out of stock',
    phonetic: '/ˌaʊt əv ˈstɒk/',
    partOfSpeech: 'adjective',
    meaning: 'hết hàng trong kho',
    exampleEn: 'The popular blue hoodie is currently out of stock until next Tuesday.',
    exampleVi: 'Chiếc áo hoodie màu xanh được ưa chuộng này hiện đang tạm hết hàng cho đến thứ Ba tới.'
  },
  {
    id: 'u8_vwe_04',
    word: 'fitting room',
    phonetic: '/ˈfɪt.ɪŋ ruːm/',
    partOfSpeech: 'noun',
    meaning: 'phòng thử đồ trong cửa hàng quần áo',
    exampleEn: 'Please take your selected jeans into the fitting room to try them on.',
    exampleVi: 'Xin vui lòng mang chiếc quần jeans đã chọn vào phòng thử đồ để mặc thử.'
  },
  {
    id: 'u8_vwe_05',
    word: 'convenience store',
    phonetic: '/kənˈviː.ni.əns stɔːr/',
    partOfSpeech: 'noun',
    meaning: 'cửa hàng tiện lợi (mở 24/7)',
    exampleEn: 'You can buy snacks and drinks at the convenience store across the street.',
    exampleVi: 'Bạn có thể mua đồ ăn nhẹ và nước giải khát ở cửa hàng tiện lợi đối diện bên đường.'
  },
  {
    id: 'u8_vwe_06',
    word: 'price tag',
    phonetic: '/ˈpraɪs tæɡ/',
    partOfSpeech: 'noun',
    meaning: 'nhãn ghi giá tiền',
    exampleEn: 'Always inspect the price tag carefully before taking an item to the cash register.',
    exampleVi: 'Hãy luôn kiểm tra mác giá cẩn thận trước khi mang món đồ ra quầy thu ngân.'
  },
  {
    id: 'u8_vwe_07',
    word: 'refund',
    phonetic: '/ˈriː.fʌnd/',
    partOfSpeech: 'noun / verb',
    meaning: 'tiền hoàn lại / hoàn trả lại tiền',
    exampleEn: 'The shopkeeper gave me a full refund because the electric kettle was broken.',
    exampleVi: 'Chủ cửa hàng đã hoàn tiền đầy đủ cho tôi vì chiếc ấm đun nước điện bị hỏng.'
  },
  {
    id: 'u8_vwe_08',
    word: 'on sale',
    phonetic: '/ɒn seɪl/',
    partOfSpeech: 'adjective',
    meaning: 'đang được giảm giá khuyến mãi',
    exampleEn: 'Many branded sports shoes are on sale with 30% discounts this weekend.',
    exampleVi: 'Nhiều đôi giày thể thao hàng hiệu đang được giảm giá 30% vào cuối tuần này.'
  },
  {
    id: 'u8_vwe_09',
    word: 'receipt',
    phonetic: '/rɪˈsiːt/',
    partOfSpeech: 'noun',
    meaning: 'hóa đơn mua hàng (biên lai)',
    exampleEn: 'Keep your purchase receipt in case you want to exchange the shirt later.',
    exampleVi: 'Hãy giữ hóa đơn mua hàng phòng khi bạn muốn đổi chiếc áo sơ mi sau này.'
  },
  {
    id: 'u8_vwe_10',
    word: 'customer',
    phonetic: '/ˈkʌs.tə.mər/',
    partOfSpeech: 'noun',
    meaning: 'khách hàng, người mua',
    exampleEn: 'The shop assistant greeted every customer with a polite and welcoming smile.',
    exampleVi: 'Nhân viên bán hàng chào đón mọi khách hàng bằng nụ cười lịch sự và niềm nở.'
  },
  {
    id: 'u8_vwe_11',
    word: 'bargain',
    phonetic: '/ˈbɑː.ɡɪn/',
    partOfSpeech: 'verb / noun',
    meaning: 'mặc cả, trả giá / món hời giá rẻ',
    exampleEn: 'At the open-air market, my grandmother always bargains for fresh vegetables.',
    exampleVi: 'Tại chợ ngoài trời, bà tôi luôn mặc cả để mua rau tươi giá tốt.'
  },
  {
    id: 'u8_vwe_12',
    word: 'discount',
    phonetic: '/ˈdɪs.kaʊnt/',
    partOfSpeech: 'noun / verb',
    meaning: 'chiết khấu, giảm giá',
    exampleEn: 'Students receive a 10% discount on all books with their student ID.',
    exampleVi: 'Học sinh sinh viên được giảm giá 10% cho tất cả sách khi xuất trình thẻ học sinh.'
  },
  {
    id: 'u8_vwe_13',
    word: 'shopping cart',
    phonetic: '/ˈʃɒp.ɪŋ kɑːt/',
    partOfSpeech: 'noun',
    meaning: 'xe đẩy mua hàng trong siêu thị',
    exampleEn: 'He placed the heavy water bottles at the bottom of the shopping cart.',
    exampleVi: 'Anh ấy đặt những chai nước nặng xuống đáy xe đẩy mua hàng.'
  },
  {
    id: 'u8_vwe_14',
    word: 'supermarket aisle',
    phonetic: '/ˈsuː.pəˌmɑː.kɪt aɪl/',
    partOfSpeech: 'noun',
    meaning: 'lối đi giữa các dãy kệ hàng trong siêu thị',
    exampleEn: 'You can find cooking oil and spices in aisle number four.',
    exampleVi: 'Bạn có thể tìm thấy dầu ăn và gia vị ở lối đi số 4.'
  },
  {
    id: 'u8_vwe_15',
    word: 'loyalty card',
    phonetic: '/ˈlɔɪ.əl.ti kɑːd/',
    partOfSpeech: 'noun',
    meaning: 'thẻ thành viên thân thiết / thẻ tích điểm',
    exampleEn: 'Scan your loyalty card at checkout to earn reward points.',
    exampleVi: 'Quẹt thẻ thành viên thân thiết tại quầy thu ngân để tích lũy điểm thưởng.'
  },
  {
    id: 'u8_vwe_16',
    word: 'guarantee',
    phonetic: '/ˌɡær.ənˈtiː/',
    partOfSpeech: 'noun / verb',
    meaning: 'sự bảo hành, cam kết chất lượng',
    exampleEn: 'This laptop comes with a two-year manufacturer guarantee.',
    exampleVi: 'Chiếc máy tính xách tay này đi kèm chế độ bảo hành 2 năm của nhà sản xuất.'
  },
  {
    id: 'u8_vwe_17',
    word: 'in stock',
    phonetic: '/ɪn stɒk/',
    partOfSpeech: 'phrase',
    meaning: 'còn hàng sẵn trong kho',
    exampleEn: 'We have all colors in stock and ready for immediate delivery.',
    exampleVi: 'Chúng tôi còn đủ tất cả các màu trong kho và sẵn sàng giao hàng ngay.'
  },
  {
    id: 'u8_vwe_18',
    word: 'window shopping',
    phonetic: '/ˈwɪn.dəʊ ˌʃɒp.ɪŋ/',
    partOfSpeech: 'noun',
    meaning: 'đi ngắm đồ qua cửa kính (không mua)',
    exampleEn: 'They enjoyed window shopping at the luxury mall on Sunday afternoon.',
    exampleVi: 'Họ thích đi ngắm đồ qua tủ kính tại trung tâm thương mại sang trọng vào chiều Chủ Nhật.'
  },
  {
    id: 'u8_vwe_19',
    word: 'voucher',
    phonetic: '/ˈvaʊ.tʃər/',
    partOfSpeech: 'noun',
    meaning: 'phiếu quà tặng, phiếu giảm giá',
    exampleEn: 'Use this 50,000 VND voucher for your next online purchase.',
    exampleVi: 'Sử dụng phiếu giảm giá 50.000 VNĐ này cho lần mua hàng trực tuyến tiếp theo của bạn.'
  },
  {
    id: 'u8_vwe_20',
    word: 'checkout counter',
    phonetic: '/ˈtʃek.aʊt ˈkaʊn.tər/',
    partOfSpeech: 'noun',
    meaning: 'quầy thanh toán tiền',
    exampleEn: 'Customers lined up patiently at the checkout counter with their baskets.',
    exampleVi: 'Khách hàng kiên nhẫn xếp hàng tại quầy thanh toán cùng giỏ hàng của mình.'
  }
];

export const UNIT_8_VOCAB_POOL_EXTENDED: Question[] = [
  {
    id: 'u8_ve_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cửa hàng chuyên bán một dòng sản phẩm duy nhất (như hoa tươi, đồng hồ, bánh ngọt) gọi là:',
    options: ['Specialty shop', 'Supermarket', 'Department store', 'Flea market'],
    correctAnswer: 'Specialty shop',
    explanation: 'Specialty shop là cửa hàng chuyên doanh.'
  },
  {
    id: 'u8_ve_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Người có thói quen mua sắm quá đà và không kiềm chế được chi tiêu được gọi là:',
    options: ['Shopaholic', 'Cashier', 'Security', 'Janitor'],
    correctAnswer: 'Shopaholic',
    explanation: 'Shopaholic là người nghiện mua sắm.'
  },
  {
    id: 'u8_ve_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Khi một mặt hàng đã bán hết sạch trong kho, người bán sẽ thông báo mặt hàng đó:',
    options: ['Out of stock', 'In fashion', 'On sale', 'Brand new'],
    correctAnswer: 'Out of stock',
    explanation: 'Out of stock có nghĩa là hết hàng.'
  },
  {
    id: 'u8_ve_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nơi khách hàng vào để thử xem quần áo có vừa vặn không là:',
    options: ['Fitting room', 'Storage warehouse', 'Information desk', 'Parking lot'],
    correctAnswer: 'Fitting room',
    explanation: 'Fitting room là phòng thử đồ.'
  },
  {
    id: 'u8_ve_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cửa hàng nhỏ mở cửa 24/7 bán các đồ dùng và thực phẩm thiết yếu hàng ngày là:',
    options: ['Convenience store', 'Heavy machine factory', 'Auto dealership', 'Museum'],
    correctAnswer: 'Convenience store',
    explanation: 'Convenience store là cửa hàng tiện lợi.'
  },
  {
    id: 'u8_ve_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Mác hoặc nhãn dán trên sản phẩm ghi rõ giá tiền gọi là:',
    options: ['Price tag', 'Luggage tag', 'Bookmark', 'Sticker'],
    correctAnswer: 'Price tag',
    explanation: 'Price tag là nhãn giá, mác giá.'
  },
  {
    id: 'u8_ve_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Khi trả lại hàng lỗi và nhận lại số tiền mình đã trả, bạn được nhận một khoản:',
    options: ['Refund', 'Discount', 'Fine', 'Tax'],
    correctAnswer: 'Refund',
    explanation: 'Refund là tiền hoàn lại khi trả hàng.'
  },
  {
    id: 'u8_ve_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Mặt hàng đang trong đợt khuyến mãi giảm giá được mô tả là:',
    options: ['On sale', 'Out of stock', 'Broken', 'Expired'],
    correctAnswer: 'On sale',
    explanation: 'On sale là đang giảm giá / khuyến mãi.'
  },
  {
    id: 'u8_ve_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tờ giấy in xác nhận bạn đã thanh toán cho món hàng là:',
    options: ['Receipt', 'Passport', 'Catalogue', 'Calendar'],
    correctAnswer: 'Receipt',
    explanation: 'Receipt là hóa đơn thanh toán / biên lai.'
  },
  {
    id: 'u8_ve_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Người đến mua hàng hoặc sử dụng dịch vụ tại cửa hàng là:',
    options: ['Customer', 'Cashier', 'Competitor', 'Supplier'],
    correctAnswer: 'Customer',
    explanation: 'Customer là khách hàng.'
  },
  {
    id: 'u8_ve_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hành động trao đổi, thương lượng với người bán để có được giá thấp hơn gọi là:',
    options: ['Bargain', 'Display', 'Refund', 'Advertise'],
    correctAnswer: 'Bargain',
    explanation: 'Bargain: mặc cả, trả giá.'
  },
  {
    id: 'u8_ve_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Phương tiện có bánh xe dùng để chứa hàng hóa khi đi mua sắm trong siêu thị lớn là:',
    options: ['Shopping cart', 'Luggage trunk', 'Wheelbarrow', 'Skateboard'],
    correctAnswer: 'Shopping cart',
    explanation: 'Shopping cart là xe đẩy hàng trong siêu thị.'
  },
  {
    id: 'u8_ve_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Lối đi giữa các hàng kệ trưng bày sản phẩm trong siêu thị gọi là:',
    options: ['Aisle', 'Highway', 'Runway', 'Tunnel'],
    correctAnswer: 'Aisle',
    explanation: 'Aisle là lối đi giữa các dãy kệ hàng.'
  },
  {
    id: 'u8_ve_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Thẻ khách hàng thân thiết dùng để tích điểm đổi quà khi mua sắm là:',
    options: ['Loyalty card', 'Boarding pass', 'Identity card', 'Driving license'],
    correctAnswer: 'Loyalty card',
    explanation: 'Loyalty card là thẻ thành viên / khách hàng thân thiết.'
  },
  {
    id: 'u8_ve_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Phiếu giấy hoặc mã điện tử dùng để giảm giá khi mua hàng là:',
    options: ['Voucher / Coupon', 'Newspaper', 'Poster', 'Diploma'],
    correctAnswer: 'Voucher / Coupon',
    explanation: 'Voucher / Coupon là phiếu giảm giá / khuyến mãi.'
  },
  {
    id: 'u8_ve_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hoạt động đi dạo ngắm nhìn hàng hóa qua tủ kính trưng bày mà không có ý định mua gọi là:',
    options: ['Window shopping', 'Online shopping', 'Wholesale buying', 'Impulse shopping'],
    correctAnswer: 'Window shopping',
    explanation: 'Window shopping là đi ngắm đồ qua cửa kính.'
  },
  {
    id: 'u8_ve_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cam kết bằng văn bản của nhà sản xuất về việc sửa chữa hoặc đổi mới sản phẩm nếu bị lỗi kỹ thuật gọi là:',
    options: ['Warranty / Guarantee', 'Advertisement', 'Price tag', 'Invoice copy'],
    correctAnswer: 'Warranty / Guarantee',
    explanation: 'Warranty / Guarantee là sự bảo hành, cam kết chất lượng.'
  },
  {
    id: 'u8_ve_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "in stock" đối với một mặt hàng có nghĩa là:',
    options: ['Còn hàng sẵn trong kho', 'Hết hàng hoàn toàn', 'Bị cấm lưu hành', 'Đang bị hỏng'],
    correctAnswer: 'Còn hàng sẵn trong kho',
    explanation: 'In stock = còn hàng sẵn để bán.'
  },
  {
    id: 'u8_ve_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Quầy nơi khách hàng thanh toán tiền cho nhân viên thu ngân trong siêu thị là:',
    options: ['Checkout counter', 'Customer parking', 'Fitting room', 'Security gate'],
    correctAnswer: 'Checkout counter',
    explanation: 'Checkout counter là quầy thanh toán.'
  },
  {
    id: 'u8_ve_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Khoản tiền được bớt đi so với giá gốc của một sản phẩm gọi là:',
    options: ['Discount', 'Tax', 'Fine', 'Debt'],
    correctAnswer: 'Discount',
    explanation: 'Discount là khoản tiền giảm giá / chiết khấu.'
  }
];
