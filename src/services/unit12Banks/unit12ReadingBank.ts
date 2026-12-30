import { Question } from '../../types';

export interface ReadingPassageOption {
  id: string;
  title: string;
  passageEn: string;
  passageVi: string;
  wordCount: number;
  questions: Question[];
}

export const UNIT_12_READING_PASSAGES: ReadingPassageOption[] = [
  {
    id: 'u12_read_p1',
    title: 'The Search for Habitable Exoplanets and Liquid Water Across the Cosmos',
    wordCount: 325,
    passageEn: `For centuries, humanity has gazed at the twinkling stars in the night sky, wondering whether we are truly alone in this immense universe. Today, with the assistance of extraordinary space telescopes like Kepler and the James Webb Space Telescope, astronomers have discovered thousands of exoplanets orbiting distant stars beyond our solar system.

To evaluate whether a newly discovered exoplanet might support living organisms, scientists search for planets located in the circumstellar habitable zone, affectionately nicknamed the "Goldilocks Zone." In this orbital region, temperatures are neither too boiling hot nor too freezing cold, allowing liquid water to pool on the planetary surface. Since liquid water is the essential universal solvent for biochemical reactions, finding liquid water is widely regarded as the cornerstone of astrobiological discovery.

In addition to liquid water, scientists analyze the chemical fingerprints of planetary atmospheres through spectroscopic observation. They look for biosignature gases such as oxygen, methane, ozone, and carbon dioxide. A balanced presence of these atmospheric gases might indicate ongoing biological activity or photosynthesis by alien plant life. Furthermore, a stable magnetic field and protective atmosphere are crucial to shield surface organisms from lethal cosmic radiation emitted by host stars.

Although humanity has not yet discovered definitive evidence of extraterrestrial life, astrobiologists remain optimistic. The Milky Way galaxy alone harbors hundreds of billions of stars, and astronomers estimate that tens of billions of rocky, Earth-sized worlds could exist in habitable zones. As telescope optics and autonomous space probes continue to advance, the answer to our ultimate cosmic question may be uncovered in the near future.`,
    passageVi: `Trong nhiều thế kỷ, nhân loại đã ngắm nhìn những vì sao lấp lánh trên bầu trời đêm, tự hỏi liệu chúng ta có thực sự cô độc trong vũ trụ bao la này hay không. Ngày nay, với sự hỗ trợ của các kính thiên văn vũ trụ phi thường như Kepler và Kính thiên văn không gian James Webb, các nhà thiên văn học đã phát hiện hàng ngàn ngoại hành tinh quay quanh các ngôi sao xa xôi ngoài hệ Mặt Trời của chúng ta.

Để đánh giá liệu một ngoại hành tinh mới được phát hiện có thể hỗ trợ các sinh vật sống hay không, các nhà khoa học tìm kiếm các hành tinh nằm trong vùng có thể sinh sống được (vùng Goldilocks). Ở khu vực quỹ đạo này, nhiệt độ không quá sôi sục cũng không quá băng giá, cho phép nước ở thể lỏng đọng lại trên bề mặt hành tinh. Vì nước dạng lỏng là dung môi phổ quát thiết yếu cho các phản ứng hóa sinh, việc tìm thấy nước dạng lỏng được coi là nền tảng của khám phá sinh học vũ trụ.

Ngoài nước ở thể lỏng, các nhà khoa học phân tích dấu vân tay hóa học của khí quyển hành tinh thông qua quang phổ học. Họ tìm kiếm các khí dấu ấn sinh học như oxy, metan, ozon và carbon dioxide. Sự hiện diện cân bằng của các khí khí quyển này có thể cho thấy hoạt động sinh học hoặc quang hợp của thực vật ngoài hành tinh. Hơn nữa, từ trường ổn định và bầu khí quyển bảo vệ là rất quan trọng để che chắn các sinh vật trên bề mặt khỏi bức xạ vũ trụ gây chết người do các ngôi sao phát ra.

Mặc dù nhân loại vẫn chưa phát hiện ra bằng chứng chắc chắn về sự sống ngoài Trái Đất, các nhà sinh vật học vũ trụ vẫn rất lạc quan. Riêng dải Ngân Hà đã chứa hàng trăm tỷ ngôi sao và các nhà thiên văn ước tính có thể có hàng chục tỷ thế giới đất đá cỡ Trái Đất nằm trong vùng có thể sinh sống được. Khi công nghệ kính thiên văn và tàu thăm dò tự hành tiếp tục phát triển, câu trả lời cho câu hỏi vũ trụ tối thượng của chúng ta có thể sẽ được hé lộ trong tương lai gần.`,
    questions: [
      {
        id: 'u12_r1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What have modern space telescopes like Kepler and James Webb helped astronomers discover?',
        options: [
          'Thousands of exoplanets beyond our solar system',
          'Ancient wooden ships floating in deep space',
          'New oceans on planet Earth',
          'Underground subway tunnels on the Moon'
        ],
        correctAnswer: 'Thousands of exoplanets beyond our solar system',
        explanation: 'Dẫn chứng đoạn 1: "...astronomers have discovered thousands of exoplanets orbiting distant stars beyond our solar system."'
      },
      {
        id: 'u12_r1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is special about the temperature inside the "Goldilocks Zone"?',
        options: [
          'It is neither too hot nor too cold, permitting liquid water to exist',
          'It is always below minus 200 degrees Celsius',
          'It is hot enough to melt solid iron constantly',
          'It changes violently every few minutes'
        ],
        correctAnswer: 'It is neither too hot nor too cold, permitting liquid water to exist',
        explanation: 'Dẫn chứng đoạn 2: "...temperatures are neither too boiling hot nor too freezing cold, allowing liquid water to pool..."'
      },
      {
        id: 'u12_r1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why is liquid water considered the cornerstone of astrobiological searches?',
        options: [
          'It is the essential universal solvent for biochemical reactions',
          'It makes planetary rocks look shiny from Earth',
          'It creates giant ocean waves for robotic surfing',
          'It prevents spacecraft engines from overheating'
        ],
        correctAnswer: 'It is the essential universal solvent for biochemical reactions',
        explanation: 'Dẫn chứng đoạn 2: "Since liquid water is the essential universal solvent for biochemical reactions..."'
      },
      {
        id: 'u12_r1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which of the following are mentioned as potential biosignature gases in atmospheres?',
        options: [
          'Oxygen, methane, ozone, and carbon dioxide',
          'Pure helium and liquid petrol',
          'Solid gold dust and iron vapor',
          'Nitrous oxide and synthetic plastics'
        ],
        correctAnswer: 'Oxygen, methane, ozone, and carbon dioxide',
        explanation: 'Dẫn chứng đoạn 3: "They look for biosignature gases such as oxygen, methane, ozone, and carbon dioxide."'
      },
      {
        id: 'u12_r1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What protects surface organisms from lethal cosmic radiation according to the text?',
        options: [
          'A stable magnetic field and protective atmosphere',
          'Giant glass sunglasses worn by aliens',
          'Deep underground swimming pools',
          'Reflective mirrors on high mountains'
        ],
        correctAnswer: 'A stable magnetic field and protective atmosphere',
        explanation: 'Dẫn chứng đoạn 3: "...a stable magnetic field and protective atmosphere are crucial to shield surface organisms from lethal cosmic radiation..."'
      },
      {
        id: 'u12_r1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How many stars does the Milky Way galaxy harbor according to the passage?',
        options: [
          'Hundreds of billions of stars',
          'Only eight stars',
          'Exactly one thousand stars',
          'A few hundred stars'
        ],
        correctAnswer: 'Hundreds of billions of stars',
        explanation: 'Dẫn chứng đoạn 4: "The Milky Way galaxy alone harbors hundreds of billions of stars..."'
      },
      {
        id: 'u12_r1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "biosignature" in paragraph 3 refers to:',
        options: [
          'Chemical signs indicating the presence of living organisms',
          'An astronaut signature written on a contract',
          'A brand logo painted on a rocket hull',
          'A mechanical malfunction in a space engine'
        ],
        correctAnswer: 'Chemical signs indicating the presence of living organisms',
        explanation: 'Biosignature là dấu ấn sinh học - dấu vết hóa học biểu thị sự hiện diện của sinh vật sống.'
      },
      {
        id: 'u12_r1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Has humanity found definitive proof of extraterrestrial life so far according to the text?',
        options: [
          'No, but scientists remain optimistic about future discoveries',
          'Yes, alien beings visited Earth last week',
          'Yes, astronauts keep alien pets on Mars',
          'No, scientists have stopped searching entirely'
        ],
        correctAnswer: 'No, but scientists remain optimistic about future discoveries',
        explanation: 'Dẫn chứng đoạn 4: "Although humanity has not yet discovered definitive evidence of extraterrestrial life, astrobiologists remain optimistic."'
      },
      {
        id: 'u12_r1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What technique do scientists use to analyze the chemical makeup of exoplanet atmospheres?',
        options: [
          'Spectroscopic observation',
          'Drilling holes with oil rigs',
          'Catching air in butterfly nets',
          'Listening to acoustic echoes'
        ],
        correctAnswer: 'Spectroscopic observation',
        explanation: 'Dẫn chứng đoạn 3: "...analyze the chemical fingerprints of planetary atmospheres through spectroscopic observation."'
      },
      {
        id: 'u12_r1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the best overall title for this reading passage?',
        options: [
          'Hunting for Habitable Worlds and Signs of Cosmic Life',
          'How to Build a Backyard Telescope for Kids',
          'The History of Ancient Egyptian Astronomy',
          'Why Space Rockets Use Liquid Hydrogen Fuel'
        ],
        correctAnswer: 'Hunting for Habitable Worlds and Signs of Cosmic Life',
        explanation: 'Bài đọc tổng quát về hành trình săn tìm các thế giới có thể sinh sống và dấu hiệu sự sống trong vũ trụ.'
      }
    ]
  },
  {
    id: 'u12_read_p2',
    title: 'Journey to the Red Planet: Robotic Rovers and Human Missions to Mars',
    wordCount: 315,
    passageEn: `Mars, the fourth planet from the Sun, has captured human curiosity more than any other celestial neighbor. With its crimson deserts, polar ice caps, and ancient dry riverbeds, the Red Planet presents the most promising destination for robotic exploration and future human settlement.

Over the past three decades, space agencies have dispatched sophisticated robotic rovers, including Curiosity and Perseverance, to traverse the Martian terrain. Equipped with robotic drills, laser spectrometers, and weather stations, these robotic pioneers examine geological rock layers and collect soil samples. Their discoveries reveal that billions of years ago, ancient Mars had a thicker atmosphere, running freshwater lakes, and active river systems that might have sustained primitive microbial life.

However, sending human astronauts to Mars poses tremendous physical and psychological hurdles. A journey to Mars requires roughly six to nine months of interplanetary travel across millions of miles. During this extended transit, astronauts face prolonged microgravity, which weakens bone density and muscle mass, as well as relentless exposure to dangerous solar cosmic radiation.

Upon reaching Mars, settlers must cope with extreme sub-zero temperatures averaging minus 60 degrees Celsius and a razor-thin atmosphere composed of 95% carbon dioxide. To survive, pioneers will need pressurized biodomes, oxygen-generating devices, closed-loop water recycling systems, and 3D-printed habitats constructed from native Martian regolith dust. Despite these daunting challenges, scientists anticipate that the first crewed mission could land on Mars within the coming decades, marking humanity\'s inaugural step as a multi-planetary species.`,
    passageVi: `Sao Hỏa, hành tinh thứ tư tính từ Mặt Trời, đã thu hút sự tò mò của con người nhiều hơn bất kỳ người hàng xóm thiên thể nào khác. Với những sa mạc đỏ thẫm, chỏm băng ở hai cực và các lòng sông cổ cạn khô, Hành tinh Đỏ là điểm đến hứa hẹn nhất cho việc khám phá bằng robot và định cư của con người trong tương lai.

Trong ba thập kỷ qua, các cơ quan vũ trụ đã gửi những chiếc xe tự hành tinh vi, bao gồm Curiosity và Perseverance, để vượt qua địa hình Sao Hỏa. Được trang bị máy khoan robot, máy quang phổ laser và trạm thời tiết, những người tiên phong robot này kiểm tra các lớp đá địa chất và thu thập mẫu đất. Các phát hiện của chúng cho thấy hàng tỷ năm trước, Sao Hỏa cổ đại từng có bầu khí quyển dày hơn, các hồ nước ngọt chảy xiết và hệ thống sông ngòi có thể đã duy trì sự sống vi sinh vật sơ khai.

Tuy nhiên, việc đưa các phi hành gia đến Sao Hỏa đặt ra những rào cản to lớn về thể chất và tâm lý. Một chuyến đi tới Sao Hỏa mất khoảng sáu đến chín tháng di chuyển giữa các hành tinh qua hàng triệu dặm. Trong chuyến đi dài này, các phi hành gia phải đối mặt với tình trạng không trọng lực kéo dài làm suy yếu mật độ xương và khối lượng cơ bắp, cũng như tiếp xúc liên tục với bức xạ vũ trụ độc hại.

Khi đến Sao Hỏa, những người định cư phải đối phó với nhiệt độ cực kỳ khắc nghiệt trung bình âm 60 độ C và bầu khí quyển siêu mỏng gồm 95% carbon dioxide. Để tồn tại, những người đi đầu sẽ cần các mái vòm sinh học điều áp, thiết bị tạo oxy, hệ thống tái chế nước khép kín và các khu định cư in 3D làm từ bụi đá Sao Hỏa. Bất chấp những thách thức cam go này, các nhà khoa học dự đoán rằng chuyến thám hiểm có người lái đầu tiên có thể hạ cánh xuống Sao Hỏa trong vài thập kỷ tới, đánh dấu bước đi đầu tiên của nhân loại với tư cách là một loài đa hành tinh.`,
    questions: [
      {
        id: 'u12_r2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which planet is referred to as the "Red Planet" in the passage?',
        options: ['Mars', 'Venus', 'Mercury', 'Jupiter'],
        correctAnswer: 'Mars',
        explanation: 'Dẫn chứng đoạn 1: "Mars, the fourth planet from the Sun... the Red Planet presents the most promising destination..."'
      },
      {
        id: 'u12_r2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What robotic rovers are explicitly mentioned in the text?',
        options: [
          'Curiosity and Perseverance',
          'Apollo 11 and Sputnik',
          'Hubble and Voyager',
          'Tesla and Boeing'
        ],
        correctAnswer: 'Curiosity and Perseverance',
        explanation: 'Dẫn chứng đoạn 2: "...sophisticated robotic rovers, including Curiosity and Perseverance..."'
      },
      {
        id: 'u12_r2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did ancient Mars have billions of years ago according to rover discoveries?',
        options: [
          'Thicker atmosphere, freshwater lakes, and active rivers',
          'Giant concrete cities and airports',
          'Oceans of boiling lava',
          'Thick forests of pine trees'
        ],
        correctAnswer: 'Thicker atmosphere, freshwater lakes, and active rivers',
        explanation: 'Dẫn chứng đoạn 2: "...ancient Mars had a thicker atmosphere, running freshwater lakes, and active river systems..."'
      },
      {
        id: 'u12_r2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How long does an interplanetary flight to Mars take for human crews?',
        options: [
          'Roughly six to nine months',
          'Two hours',
          'Ten days',
          'Fifty years'
        ],
        correctAnswer: 'Roughly six to nine months',
        explanation: 'Dẫn chứng đoạn 3: "A journey to Mars requires roughly six to nine months of interplanetary travel..."'
      },
      {
        id: 'u12_r2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What health issue is caused by prolonged microgravity during deep space transit?',
        options: [
          'Weakening of bone density and muscle mass',
          'Growing extra fingers and toes',
          'Sudden improvement in eyesight',
          'Turning skin permanently purple'
        ],
        correctAnswer: 'Weakening of bone density and muscle mass',
        explanation: 'Dẫn chứng đoạn 3: "...prolonged microgravity, which weakens bone density and muscle mass..."'
      },
      {
        id: 'u12_r2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main component of the current Martian atmosphere?',
        options: [
          '95% Carbon dioxide',
          '100% Pure oxygen',
          '80% Liquid nitrogen',
          'Fresh sea air'
        ],
        correctAnswer: '95% Carbon dioxide',
        explanation: 'Dẫn chứng đoạn 4: "...a razor-thin atmosphere composed of 95% carbon dioxide."'
      },
      {
        id: 'u12_r2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the average surface temperature on Mars mentioned in the passage?',
        options: [
          'Minus 60 degrees Celsius',
          'Plus 40 degrees Celsius',
          'Minus 250 degrees Celsius',
          'Plus 100 degrees Celsius'
        ],
        correctAnswer: 'Minus 60 degrees Celsius',
        explanation: 'Dẫn chứng đoạn 4: "...extreme sub-zero temperatures averaging minus 60 degrees Celsius..."'
      },
      {
        id: 'u12_r2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How can future Martian settlers build protective surface habitats?',
        options: [
          'By 3D-printing habitats from native Martian regolith dust',
          'By importing wooden logs from Earth on every flight',
          'By weaving tents from palm leaves',
          'By digging trenches with plastic spoons'
        ],
        correctAnswer: 'By 3D-printing habitats from native Martian regolith dust',
        explanation: 'Dẫn chứng đoạn 4: "...and 3D-printed habitats constructed from native Martian regolith dust."'
      },
      {
        id: 'u12_r2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "hurdles" in paragraph 3 is closest in meaning to:',
        options: ['obstacles / challenges', 'bridges', 'vehicles', 'celebrations'],
        correctAnswer: 'obstacles / challenges',
        explanation: 'Hurdles = rào cản, chướng ngại vật, thách thức khó khăn.'
      },
      {
        id: 'u12_r2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What milestone will the first crewed landing on Mars symbolize for humankind?',
        options: [
          'Humanity\'s inaugural step as a multi-planetary species',
          'The complete end of all space programs',
          'A simple holiday vacation tour',
          'The destruction of space technology'
        ],
        correctAnswer: 'Humanity\'s inaugural step as a multi-planetary species',
        explanation: 'Dẫn chứng đoạn cuối: "...marking humanity\'s inaugural step as a multi-planetary species."'
      }
    ]
  },
  {
    id: 'u12_read_p3',
    title: 'Ocean Moons of the Outer Solar System: Europa and Enceladus',
    wordCount: 310,
    passageEn: `While Mars has long dominated science fiction novels, many planetary scientists believe that the best places to search for alien life today might actually be the icy ocean moons orbiting the gas giants: Europa at Jupiter, and Enceladus at Saturn.

Europa, slightly smaller than Earth\'s Moon, is covered by a global crust of solid water ice estimated to be 15 to 25 kilometers thick. Beneath this frigid shell lies a massive subsurface liquid ocean containing more water than all of Earth\'s oceans combined. Europa\'s ocean remains liquid due to gravitational tidal flexing generated by Jupiter\'s immense gravitational tug-of-war, which heats the moon\'s rocky core through continuous friction.

Similarly, Saturn\'s tiny moon Enceladus amazed astronomers when NASA\'s Cassini spacecraft photographed massive geysers shooting water vapor, icy particles, and simple organic molecules hundreds of kilometers into space through fractures in its south pole ice crust. Chemical analysis of these plume plumes revealed the presence of hydrogen and hydrothermal vents on the ocean floor, remarkably similar to hydrothermal vents found in Earth\'s deep oceanic trenches where chemosynthetic bacteria thrive without sunlight.

These astonishing discoveries have fundamentally changed astrobiology. They prove that life in our universe does not necessarily require direct sunlight or a cozy atmosphere like Earth\'s. If geothermal energy, liquid water, and organic compounds interact at the bottom of these alien ocean worlds, simple extraterrestrial ecosystems could be flourishing right now beneath the outer ice.`,
    passageVi: `Trong khi Sao Hỏa từ lâu đã thống trị các cuốn tiểu thuyết khoa học viễn tưởng, nhiều nhà khoa học hành tinh tin rằng nơi tốt nhất để tìm kiếm sự sống ngoài Trái Đất ngày nay thực sự có thể là những mặt trăng đại dương băng giá quay quanh các hành tinh khí khổng lồ: Europa ở Sao Mộc và Enceladus ở Sao Thổ.

Europa, nhỏ hơn một chút so với Mặt Trăng của Trái Đất, được bao phủ bởi lớp vỏ băng nước toàn cầu dày ước tính từ 15 đến 25 km. Bên dưới lớp vỏ lạnh giá này là một đại dương nước lỏng khổng lồ chứa nhiều nước hơn tất cả các đại dương trên Trái Đất cộng lại. Đại dương của Europa vẫn ở dạng lỏng do hiện tượng uốn nắn thủy triều hấp dẫn được tạo ra bởi lực kéo hấp dẫn khổng lồ của Sao Mộc, làm nóng lõi đá của mặt trăng thông qua ma sát liên tục.

Tương tự, mặt trăng nhỏ Enceladus của Sao Thổ đã làm các nhà thiên văn học kinh ngạc khi tàu vũ trụ Cassini của NASA chụp ảnh những mạch nước ngầm khổng lồ phun hơi nước, các hạt băng và các phân tử hữu cơ đơn giản hàng trăm km vào không gian qua các vết nứt ở lớp vỏ băng cực nam. Phân tích hóa học của các cột phun này đã tiết lộ sự hiện diện của hydro và các miệng phun thủy nhiệt dưới đáy đại dương, rất giống với các miệng phun thủy nhiệt ở rãnh đại dương sâu của Trái Đất, nơi vi khuẩn hóa tổng hợp phát triển mạnh mà không cần ánh sáng Mặt Trời.

Những khám phá đáng kinh ngạc này đã thay đổi căn bản ngành sinh vật học vũ trụ. Chúng chứng minh rằng sự sống trong vũ trụ không nhất thiết cần ánh sáng Mặt Trời trực tiếp hay bầu khí quyển ấm áp như Trái Đất. Nếu năng lượng địa nhiệt, nước lỏng và các hợp chất hữu cơ tương tác dưới đáy những thế giới đại dương này, các hệ sinh thái ngoài Trái Đất đơn giản có thể đang phát triển ngay bây giờ bên dưới lớp băng ngoài.`,
    questions: [
      {
        id: 'u12_r3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which two icy ocean moons are highlighted in this passage?',
        options: [
          'Europa (Jupiter) and Enceladus (Saturn)',
          'Phobos and Deimos (Mars)',
          'Earth\'s Moon and Pluto',
          'Io and Titan'
        ],
        correctAnswer: 'Europa (Jupiter) and Enceladus (Saturn)',
        explanation: 'Dẫn chứng đoạn 1: "...Europa at Jupiter, and Enceladus at Saturn."'
      },
      {
        id: 'u12_r3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How thick is Europa\'s outer global crust of ice estimated to be?',
        options: [
          '15 to 25 kilometers thick',
          'Only two millimeters',
          'Over 5000 kilometers',
          'Less than 10 meters'
        ],
        correctAnswer: '15 to 25 kilometers thick',
        explanation: 'Dẫn chứng đoạn 2: "...estimated to be 15 to 25 kilometers thick."'
      },
      {
        id: 'u12_r3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How much water does Europa\'s subsurface ocean hold compared to Earth?',
        options: [
          'More water than all of Earth\'s oceans combined',
          'Only one small cup of water',
          'Exactly half as much as the Mediterranean Sea',
          'Zero liquid water'
        ],
        correctAnswer: 'More water than all of Earth\'s oceans combined',
        explanation: 'Dẫn chứng đoạn 2: "...containing more water than all of Earth\'s oceans combined."'
      },
      {
        id: 'u12_r3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What keeps Europa\'s deep subsurface ocean in liquid form?',
        options: [
          'Gravitational tidal flexing caused by Jupiter\'s strong gravity',
          'Giant electrical heaters placed by astronauts',
          'Intense direct sunlight from the Sun',
          'Burning coal fires on the surface'
        ],
        correctAnswer: 'Gravitational tidal flexing caused by Jupiter\'s strong gravity',
        explanation: 'Dẫn chứng đoạn 2: "...due to gravitational tidal flexing generated by Jupiter\'s immense gravitational tug-of-war..."'
      },
      {
        id: 'u12_r3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What did NASA\'s Cassini spacecraft observe shooting from Enceladus\'s ice fractures?',
        options: [
          'Massive geysers of water vapor, ice particles, and organic molecules',
          'Streams of burning fireworks',
          'Clouds of purple diesel smoke',
          'Shower of iron meteorites'
        ],
        correctAnswer: 'Massive geysers of water vapor, ice particles, and organic molecules',
        explanation: 'Dẫn chứng đoạn 3: "...massive geysers shooting water vapor, icy particles, and simple organic molecules..."'
      },
      {
        id: 'u12_r3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where on Earth do organisms thrive in complete darkness without sunlight, similar to Enceladus?',
        options: [
          'Near hydrothermal vents in deep oceanic trenches',
          'In dry desert sand dunes',
          'On top of snowy mountain peaks',
          'In urban city parks'
        ],
        correctAnswer: 'Near hydrothermal vents in deep oceanic trenches',
        explanation: 'Dẫn chứng đoạn 3: "...hydrothermal vents found in Earth\'s deep oceanic trenches where chemosynthetic bacteria thrive without sunlight."'
      },
      {
        id: 'u12_r3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "subsurface" in paragraph 2 means:',
        options: [
          'Located beneath the surface layer',
          'Floating high in the clouds',
          'Traveling faster than light',
          'Made of solid steel'
        ],
        correctAnswer: 'Located beneath the surface layer',
        explanation: 'Subsurface = Dưới bề mặt.'
      },
      {
        id: 'u12_r3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What three critical ingredients for life interact beneath these icy moon shells?',
        options: [
          'Geothermal energy, liquid water, and organic compounds',
          'Plastic bottles, gasoline, and oxygen tanks',
          'Direct sunlight, soil fertilizer, and seeds',
          'Cell phones, radio towers, and computers'
        ],
        correctAnswer: 'Geothermal energy, liquid water, and organic compounds',
        explanation: 'Dẫn chứng đoạn 4: "If geothermal energy, liquid water, and organic compounds interact at the bottom..."'
      },
      {
        id: 'u12_r3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How has astrobiological thinking shifted because of these ocean moon discoveries?',
        options: [
          'Scientists realized life does not strictly require direct sunlight or cozy atmospheres',
          'Scientists gave up looking for extraterrestrial life',
          'Scientists proved that all alien planets are made of wood',
          'Scientists stopped using robotic spacecraft'
        ],
        correctAnswer: 'Scientists realized life does not strictly require direct sunlight or cozy atmospheres',
        explanation: 'Dẫn chứng đoạn 4: "They prove that life in our universe does not necessarily require direct sunlight or a cozy atmosphere like Earth\'s."'
      },
      {
        id: 'u12_r3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main purpose of this article?',
        options: [
          'To introduce the potential for extraterrestrial life in ocean moons',
          'To describe how to cook meals inside a submarine',
          'To advertise space tourism tickets to Saturn',
          'To explain why ice cubes melt in warm tea'
        ],
        correctAnswer: 'To introduce the potential for extraterrestrial life in ocean moons',
        explanation: 'Bài viết nhằm giới thiệu tiềm năng tồn tại sự sống ngoài Trái Đất trong các mặt trăng đại dương băng giá.'
      }
    ]
  },
  {
    id: 'u12_read_p4',
    title: 'Life Aboard the International Space Station and Future Lunar Outposts',
    wordCount: 320,
    passageEn: `Orbiting approximately 400 kilometers above our home planet at an astonishing velocity of 28,000 kilometers per hour, the International Space Station (ISS) represents one of the greatest feats of international cooperation in human history. Inside this microgravity orbital laboratory, multinational crews of astronauts live and perform cutting-edge scientific experiments for months at a time.

Daily routines in zero gravity require unique adaptations. Since objects and liquids float freely without gravity, astronauts must drink liquids through sealed plastic pouches equipped with one-way valves. Food is vacuum-sealed or dehydrated to prevent loose crumbs from floating into delicate control panels or air ventilation filters. To sleep peacefully without drifting around the station, astronauts strap themselves securely into padded sleeping bags tethered to cabin walls.

Exercise is an absolute biological necessity on the ISS. Because muscles and bones do not need to support body weight in microgravity, astronauts lose significant muscle mass and bone mineral density without daily physical exertion. Consequently, every crew member spends at least two hours daily running on specialized treadmills with bungee cords and pedaling stationary exercise bicycles.

Looking beyond low Earth orbit, space organizations are now establishing the Artemis program, aiming to build a permanent outpost near the Moon\'s south pole. This lunar base will serve as a testing ground for life-support technologies, water-ice harvesting, and solar power stations. By learning to thrive sustainably on the Moon, astronauts will gain essential experience and resilience for the next giant leap: sending human explorers to Mars and beyond.`,
    passageVi: `Quay quanh hành tinh chúng ta ở độ cao khoảng 400 km với vận tốc đáng kinh ngạc 28.000 km/h, Trạm Vũ trụ Quốc tế (ISS) đại diện cho một trong những kỳ tích vĩ đại nhất của sự hợp tác quốc tế trong lịch sử nhân loại. Bên trong phòng thí nghiệm quỹ đạo không trọng lực này, các phi hành đoàn đa quốc gia sống và thực hiện các thí nghiệm khoa học tiên tiến trong nhiều tháng liên tục.

Các thói quen sinh hoạt hàng ngày trong môi trường không trọng lực đòi hỏi những sự thích nghi độc đáo. Vì các vật thể và chất lỏng trôi lơ lửng tự do khi không có trọng lực, các phi hành gia phải uống nước qua các túi nhựa kín có van một chiều. Thức ăn được hút chân không hoặc sấy khô để tránh vụn bánh trôi vào bảng điều khiển tinh vi hoặc bộ lọc thông gió. Để ngủ ngon mà không bị trôi dạt khắp trạm, các phi hành gia buộc mình an toàn vào các túi ngủ đệm gắn trên vách cabin.

Tập thể dục là một nhu cầu sinh học thiết yếu trên ISS. Vì cơ và xương không cần nâng đỡ trọng lượng cơ thể trong môi trường không trọng lực, các phi hành gia sẽ bị mất đáng kể khối lượng cơ và mật độ khoáng của xương nếu không vận động hàng ngày. Do đó, mỗi thành viên phi hành đoàn dành ít nhất hai giờ mỗi ngày để chạy trên máy chạy bộ chuyên dụng có dây thun và đạp xe đạp tập thể dục cố định.

Hướng xa hơn quỹ đạo Trái Đất tầm thấp, các tổ chức không gian hiện đang thiết lập chương trình Artemis, nhằm xây dựng tiền đồn vĩnh viễn gần cực nam Mặt Trăng. Căn cứ Mặt Trăng này sẽ đóng vai trò là bãi thử nghiệm cho công nghệ duy trì sự sống, khai thác băng nước và trạm năng lượng mặt trời. Bằng cách học cách phát triển bền vững trên Mặt Trăng, các phi hành gia sẽ có được kinh nghiệm và sự kiên cường thiết yếu cho bước nhảy vọt khổng lồ tiếp theo: đưa các nhà thám hiểm đến Sao Hỏa và xa hơn nữa.`,
    questions: [
      {
        id: 'u12_r4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'At what altitude does the International Space Station (ISS) orbit planet Earth?',
        options: [
          'Approximately 400 kilometers',
          'Only 5 kilometers',
          'Over one million kilometers',
          'Fifty meters above sea level'
        ],
        correctAnswer: 'Approximately 400 kilometers',
        explanation: 'Dẫn chứng đoạn 1: "Orbiting approximately 400 kilometers above our home planet..."'
      },
      {
        id: 'u12_r4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do astronauts drink liquids inside the zero-gravity environment of the ISS?',
        options: [
          'Through sealed plastic pouches with one-way valves',
          'From ordinary ceramic open cups',
          'Using garden hoses',
          'Pouring water onto the floor and licking it'
        ],
        correctAnswer: 'Through sealed plastic pouches with one-way valves',
        explanation: 'Dẫn chứng đoạn 2: "...astronauts must drink liquids through sealed plastic pouches equipped with one-way valves."'
      },
      {
        id: 'u12_r4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why is food on the ISS dehydrated or vacuum-sealed?',
        options: [
          'To prevent crumbs from floating into delicate instruments and air filters',
          'To make it taste like sour lemons',
          'Because astronauts do not like hot meals',
          'To feed space birds outside the windows'
        ],
        correctAnswer: 'To prevent crumbs from floating into delicate instruments and air filters',
        explanation: 'Dẫn chứng đoạn 2: "...to prevent loose crumbs from floating into delicate control panels or air ventilation filters."'
      },
      {
        id: 'u12_r4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do astronauts sleep without floating around the cabin during rest time?',
        options: [
          'By strapping themselves into padded sleeping bags tied to cabin walls',
          'By holding onto the spacecraft steering wheel',
          'By resting on water mattresses',
          'By hanging upside down from the ceiling like bats'
        ],
        correctAnswer: 'By strapping themselves into padded sleeping bags tied to cabin walls',
        explanation: 'Dẫn chứng đoạn 2: "...astronauts strap themselves securely into padded sleeping bags tethered to cabin walls."'
      },
      {
        id: 'u12_r4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How much time must each crew member spend exercising each day on the ISS?',
        options: [
          'At least two hours daily',
          'Five minutes every week',
          'Twelve hours without stopping',
          'No exercise is permitted'
        ],
        correctAnswer: 'At least two hours daily',
        explanation: 'Dẫn chứng đoạn 3: "...every crew member spends at least two hours daily running on specialized treadmills..."'
      },
      {
        id: 'u12_r4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why is vigorous daily exercise necessary for astronauts in space?',
        options: [
          'To prevent severe loss of muscle mass and bone mineral density',
          'To win medals in space marathons',
          'To generate electricity for the kitchen microwave',
          'To keep their spacesuits from shrinking'
        ],
        correctAnswer: 'To prevent severe loss of muscle mass and bone mineral density',
        explanation: 'Dẫn chứng đoạn 3: "...astronauts lose significant muscle mass and bone mineral density without daily physical exertion."'
      },
      {
        id: 'u12_r4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What program aims to construct a permanent human base near the Moon\'s south pole?',
        options: [
          'The Artemis program',
          'The Titanic expedition',
          'The Concorde project',
          'The Silk Road initiative'
        ],
        correctAnswer: 'The Artemis program',
        explanation: 'Dẫn chứng đoạn 4: "...establishing the Artemis program, aiming to build a permanent outpost near the Moon\'s south pole."'
      },
      {
        id: 'u12_r4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What valuable resource will be harvested near the Moon\'s south pole for future explorers?',
        options: ['Water-ice', 'Liquid crude oil', 'Gold coins', 'Fresh timber wood'],
        correctAnswer: 'Water-ice',
        explanation: 'Dẫn chứng đoạn 4: "...life-support technologies, water-ice harvesting, and solar power stations."'
      },
      {
        id: 'u12_r4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "tethered" in paragraph 2 is closest in meaning to:',
        options: ['fastened / tied securely', 'painted brightly', 'opened wide', 'thrown away'],
        correctAnswer: 'fastened / tied securely',
        explanation: 'Tethered = được cột/buộc chặt cố định.'
      },
      {
        id: 'u12_r4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How will lunar bases help humanity reach further planets like Mars in the future?',
        options: [
          'By serving as an essential testing ground for sustainable life support and technology',
          'By moving the Moon closer to Mars',
          'By building a giant bridge between planets',
          'By stopping all scientific research on Earth'
        ],
        correctAnswer: 'By serving as an essential testing ground for sustainable life support and technology',
        explanation: 'Dẫn chứng đoạn 4: "...By learning to thrive sustainably on the Moon, astronauts will gain essential experience and resilience for the next giant leap: sending human explorers to Mars..."'
      }
    ]
  }
];
