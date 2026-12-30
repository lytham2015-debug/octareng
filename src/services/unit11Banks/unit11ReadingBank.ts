import { Question } from '../../types';

export interface ReadingPassageOption {
  id: string;
  title: string;
  passageEn: string;
  passageVi: string;
  wordCount: number;
  questions: Question[];
}

export const UNIT_11_READING_PASSAGES: ReadingPassageOption[] = [
  {
    id: 'u11_read_p1',
    title: 'Artificial Intelligence and Humanoid Robotics Transforming Everyday Life',
    wordCount: 310,
    passageEn: `Science and technology are advancing at an extraordinary pace, reshaping how people live, work, and learn. Among the most remarkable innovations of the twenty-first century are artificial intelligence (AI) and humanoid robotics. AI algorithms possess the ability to analyze vast amounts of data, recognize complex patterns, and make informed decisions faster than human capability.

In healthcare, intelligent software assists medical professionals by detecting diseases in diagnostic scans with astonishing accuracy. Surgeons are increasingly collaborating with high-precision robotic arms to perform delicate operations, significantly reducing patient recovery periods. In education, AI-driven virtual tutors provide personalized learning pathways tailored to each student's unique pace and style.

Meanwhile, humanoid robots are stepping out of science fiction laboratories into the physical world. Equipped with advanced bionic limbs, lidar sensors, and computer vision, these robots can navigate uneven terrain, handle delicate objects, and perform dangerous maintenance tasks in hazardous industrial environments. In eldercare facilities, friendly robotic companions assist seniors with physical mobility and medication reminders, while providing emotional engagement through natural conversation.

However, the rapid rise of AI and automation also introduces meaningful challenges. Experts emphasize the importance of establishing ethical guidelines and robust cybersecurity to protect private user data against algorithmic bias and unauthorized exploitation. Additionally, societies must invest in digital education and retraining programs so that workers can acquire new skills to thrive in an automated economy. In conclusion, when developed responsibly, artificial intelligence and robotics have tremendous potential to elevate human well-being and unlock unprecedented scientific progress.`,
    passageVi: `Khoa học và công nghệ đang phát triển với tốc độ phi thường, định hình lại cách con người sống, làm việc và học tập. Trong số những đổi mới đáng chú ý nhất của thế kỷ 21 là trí tuệ nhân tạo (AI) và robot hình người. Các thuật toán AI có khả năng phân tích lượng dữ liệu khổng lồ, nhận diện các mẫu phức tạp và đưa ra quyết định nhanh hơn năng lực con người.

Trong y tế, phần mềm thông minh hỗ trợ các chuyên gia y tế bằng cách phát hiện bệnh trong các hình ảnh chẩn đoán với độ chính xác đáng kinh ngạc. Các bác sĩ phẫu thuật ngày càng hợp tác với cánh tay robot độ chính xác cao để thực hiện các ca mổ tinh vi, giảm đáng kể thời gian hồi phục của bệnh nhân. Trong giáo dục, gia sư ảo do AI điều khiển cung cấp các lộ trình học tập cá nhân hóa phù hợp với tốc độ và phong cách riêng của từng học sinh.

Trong khi đó, robot hình người đang bước ra khỏi phòng thí nghiệm viễn tưởng để tiến vào thế giới thực. Được trang bị chi sinh học tiên tiến, cảm biến lidar và thị giác máy tính, những robot này có thể di chuyển trên địa hình gồ ghề, cầm nắm đồ vật dễ vỡ và thực hiện các công việc bảo trì nguy hiểm trong môi trường công nghiệp độc hại. Tại các viện dưỡng lão, robot đồng hành thân thiện hỗ trợ người già di chuyển và nhắc nhở uống thuốc, đồng thời mang lại sự tương tác cảm xúc qua trò chuyện tự nhiên.

Tuy nhiên, sự gia tăng nhanh chóng của AI và tự động hóa cũng đem lại những thách thức đáng kể. Các chuyên gia nhấn mạnh tầm quan trọng của việc thiết lập các nguyên tắc đạo đức và an ninh mạng vững chắc để bảo vệ dữ liệu cá nhân trước các định kiến thuật toán và sự khai thác trái phép. Ngoài ra, xã hội phải đầu tư vào giáo dục số và các chương trình đào tạo lại để người lao động trang bị kỹ năng mới nhằm phát triển trong nền kinh tế tự động hóa. Tóm lại, khi được phát triển có trách nhiệm, trí tuệ nhân tạo và robot học có tiềm năng to lớn nâng cao phúc lợi con người và mở khóa tiến bộ khoa học chưa từng có.`,
    questions: [
      {
        id: 'u11_r1_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What are highlighted as two of the most remarkable innovations of the 21st century in the passage?',
        options: [
          'Artificial intelligence (AI) and humanoid robotics',
          'Steam engines and coal mining tools',
          'Handwritten letters and postal envelopes',
          'Manual typewriters and paper ledgers'
        ],
        correctAnswer: 'Artificial intelligence (AI) and humanoid robotics',
        explanation: 'Dẫn chứng: "Among the most remarkable innovations of the twenty-first century are artificial intelligence (AI) and humanoid robotics."'
      },
      {
        id: 'u11_r1_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How does AI software assist healthcare professionals in medicine?',
        options: [
          'By detecting diseases in diagnostic scans with high accuracy',
          'By cooking hospital meals for nurses',
          'By driving ambulances manually',
          'By replacing all hospital doctors entirely'
        ],
        correctAnswer: 'By detecting diseases in diagnostic scans with high accuracy',
        explanation: 'Dẫn chứng: "...intelligent software assists medical professionals by detecting diseases in diagnostic scans with astonishing accuracy."'
      },
      {
        id: 'u11_r1_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is a major benefit of surgeons collaborating with robotic arms during surgery?',
        options: [
          'Significantly reducing patient recovery periods',
          'Making surgeries completely free of charge',
          'Allowing doctors to sleep during operations',
          'Doubling the weight of hospital beds'
        ],
        correctAnswer: 'Significantly reducing patient recovery periods',
        explanation: 'Dẫn chứng: "...significantly reducing patient recovery periods."'
      },
      {
        id: 'u11_r1_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What role do AI-driven virtual tutors play in modern education?',
        options: [
          'Providing personalized learning pathways tailored to each student',
          'Cleaning classroom chalkboards',
          'Grading exam papers with colored pens physically',
          'Banning internet use in schools'
        ],
        correctAnswer: 'Providing personalized learning pathways tailored to each student',
        explanation: 'Dẫn chứng: "...AI-driven virtual tutors provide personalized learning pathways tailored to each student\'s unique pace and style."'
      },
      {
        id: 'u11_r1_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What technologies allow humanoid robots to walk on uneven terrain and handle fragile items?',
        options: [
          'Bionic limbs, lidar sensors, and computer vision',
          'Paper strings and wooden wheels',
          'Steam pressure and coal fuel',
          'Magnetic tape recorders'
        ],
        correctAnswer: 'Bionic limbs, lidar sensors, and computer vision',
        explanation: 'Dẫn chứng: "Equipped with advanced bionic limbs, lidar sensors, and computer vision..."'
      },
      {
        id: 'u11_r1_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do robotic companions help seniors in eldercare facilities?',
        options: [
          'By assisting with mobility, medication reminders, and natural conversation',
          'By building wooden houses for them',
          'By taking over the management of eldercare finances',
          'By requiring seniors to write computer code'
        ],
        correctAnswer: 'By assisting with mobility, medication reminders, and natural conversation',
        explanation: 'Dẫn chứng: "...assist seniors with physical mobility and medication reminders, while providing emotional engagement through natural conversation."'
      },
      {
        id: 'u11_r1_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "hazardous" in paragraph 3 is closest in meaning to:',
        options: ['Dangerous and harmful', 'Safe and pleasant', 'Colorful and attractive', 'Cheap and affordable'],
        correctAnswer: 'Dangerous and harmful',
        explanation: 'Hazardous đồng nghĩa với dangerous (nguy hiểm, độc hại).'
      },
      {
        id: 'u11_r1_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why do experts emphasize the need for ethical guidelines in AI development?',
        options: [
          'To protect private user data against bias and unauthorized exploitation',
          'To slow down computer processing speeds',
          'To prevent robots from learning English',
          'To make computers heavier and larger'
        ],
        correctAnswer: 'To protect private user data against bias and unauthorized exploitation',
        explanation: 'Dẫn chứng: "...establishing ethical guidelines and robust cybersecurity to protect private user data against algorithmic bias and unauthorized exploitation."'
      },
      {
        id: 'u11_r1_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What must societies invest in to help workers adapt to an automated economy?',
        options: [
          'Digital education and skill retraining programs',
          'More traditional paper stationery',
          'Manual hand-crank machines',
          'Building more coal power plants'
        ],
        correctAnswer: 'Digital education and skill retraining programs',
        explanation: 'Dẫn chứng: "...societies must invest in digital education and retraining programs so that workers can acquire new skills..."'
      },
      {
        id: 'u11_r1_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the author\'s main conclusion about artificial intelligence and robotics?',
        options: [
          'Responsible development can elevate human well-being and unlock scientific progress',
          'Robotics should be banned globally by law',
          'Computers will completely destroy human culture',
          'AI has no useful applications in real life'
        ],
        correctAnswer: 'Responsible development can elevate human well-being and unlock scientific progress',
        explanation: 'Dẫn chứng: "...when developed responsibly, artificial intelligence and robotics have tremendous potential to elevate human well-being and unlock unprecedented scientific progress."'
      }
    ]
  },
  {
    id: 'u11_read_p2',
    title: 'Breakthroughs in Biotechnology, Nanotechnology, and 3D Biomedical Printing',
    wordCount: 300,
    passageEn: `The convergence of biotechnology, nanotechnology, and 3D printing is triggering a quiet revolution across modern medicine and environmental science. In biotechnology laboratories around the globe, researchers are decoding genetic sequences and developing revolutionary treatments for previously incurable diseases. By engineering beneficial microorganisms and therapeutic proteins, scientists can formulate targeted medicines with minimal side effects.

Simultaneously, nanotechnology operates at the scale of atoms and molecules—thousands of times smaller than the width of a single human hair. Nanoparticles engineered in high-tech laboratories function as microscopic transport vehicles, carrying therapeutic drugs directly into diseased cells while sparing surrounding healthy tissue. In environmental engineering, nanostructured water filters can purify contaminated river water and remove microplastics with unprecedented efficiency.

Another groundbreaking innovation is 3D bioprinting. While conventional 3D printers deposit plastic or metal filaments to build mechanical parts, bioprinters utilize "bio-ink"—a specialized gel containing living human cells. Bioengineers have successfully printed living skin grafts to treat burn victims, cartilage for knee joints, and miniature functional heart tissues. Researchers forecast that within the next two decades, custom full-sized replacement organs may be 3D-printed on demand, potentially ending organ donor waiting lists worldwide.

Together, these nanoscale and biological innovations illustrate the incredible power of human curiosity and technological inventiveness. As scientific discoveries continue to accelerate, they promise to extend human longevity, cure debilitating conditions, and safeguard our planet's ecosystems for generations to come.`,
    passageVi: `Sự hội tụ của công nghệ sinh học, công nghệ nano và in 3D đang tạo nên một cuộc cách mạng thầm lặng trong y học hiện đại và khoa học môi trường. Trong các phòng thí nghiệm công nghệ sinh học trên toàn cầu, các nhà nghiên cứu đang giải mã trình tự gen và phát triển các phương pháp điều trị mang tính đột phá cho những căn bệnh từng không thể chữa khỏi. Bằng cách tái tổ hợp các vi sinh vật có lợi và protein trị liệu, các nhà khoa học có thể điều chế các loại thuốc trúng đích với tác dụng phụ tối thiểu.

Đồng thời, công nghệ nano hoạt động ở quy mô nguyên tử và phân tử—nhỏ hơn hàng nghìn lần so với bề rộng của một sợi tóc người. Các hạt nano được thiết kế trong phòng thí nghiệm công nghệ cao hoạt động như các phương tiện vận chuyển siêu nhỏ, đưa thuốc trị liệu trực tiếp vào tế bào bệnh trong khi không làm tổn hại các mô khỏe mạnh xung quanh. Trong kỹ thuật môi trường, các màng lọc nước cấu trúc nano có thể làm sạch nước sông bị ô nhiễm và loại bỏ vi nhựa với hiệu quả chưa từng thấy.

Một đổi mới mang tính đột phá khác là in sinh học 3D. Trong khi máy in 3D thông thường dùng sợi nhựa hoặc kim loại để chế tạo các bộ phận cơ khí, máy in sinh học sử dụng "mực sinh học"—một loại gel chuyên dụng chứa các tế bào sống của con người. Các kỹ sư sinh học đã in thành công các mảng ghép da sống để điều trị nạn nhân bỏng, sụn cho khớp gối và các mô tim thu nhỏ hoạt động được. Các nhà nghiên cứu dự báo rằng trong hai thập kỷ tới, các cơ quan thay thế hoàn chỉnh theo yêu cầu có thể được in 3D, chấm dứt danh sách chờ hiến tạng trên toàn thế giới.

Cùng nhau, những đổi mới cấp độ nano và sinh học này minh chứng cho sức mạnh phi thường của trí tò mò và óc sáng tạo công nghệ của con người. Khi các phát hiện khoa học tiếp tục tăng tốc, chúng hứa hẹn sẽ kéo dài tuổi thọ con người, chữa lành các căn bệnh hiểm nghèo và bảo vệ hệ sinh thái hành tinh cho các thế hệ tương lai.`,
    questions: [
      {
        id: 'u11_r2_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which three fields of advanced science are discussed in the passage?',
        options: [
          'Biotechnology, nanotechnology, and 3D bioprinting',
          'Coal mining, steam trains, and postal delivery',
          'Ancient pottery, weaving, and wood carving',
          'Astrology, magic tricks, and palm reading'
        ],
        correctAnswer: 'Biotechnology, nanotechnology, and 3D bioprinting',
        explanation: 'Dẫn chứng: "The convergence of biotechnology, nanotechnology, and 3D printing is triggering a quiet revolution..."'
      },
      {
        id: 'u11_r2_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How are biotechnology researchers tackling incurable diseases?',
        options: [
          'By decoding genetic sequences and engineering therapeutic proteins',
          'By burning coal in closed rooms',
          'By relying only on ancient herbal tea',
          'By avoiding laboratory experiments completely'
        ],
        correctAnswer: 'By decoding genetic sequences and engineering therapeutic proteins',
        explanation: 'Dẫn chứng: "...researchers are decoding genetic sequences and developing revolutionary treatments... engineering beneficial microorganisms and therapeutic proteins..."'
      },
      {
        id: 'u11_r2_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'At what scale does nanotechnology operate?',
        options: [
          'At the atomic and molecular scale, thousands of times smaller than a hair',
          'At the size of large mountain boulders',
          'At the scale of football stadiums',
          'At the dimensions of double-decker buses'
        ],
        correctAnswer: 'At the atomic and molecular scale, thousands of times smaller than a hair',
        explanation: 'Dẫn chứng: "...operates at the scale of atoms and molecules—thousands of times smaller than the width of a single human hair."'
      },
      {
        id: 'u11_r2_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What function do nanoparticles serve in medical drug delivery?',
        options: [
          'Carrying drugs directly into diseased cells while sparing healthy tissue',
          'Changing the patient\'s eye color',
          'Cooling the body down like ice cubes',
          'Recording audio conversations inside blood vessels'
        ],
        correctAnswer: 'Carrying drugs directly into diseased cells while sparing healthy tissue',
        explanation: 'Dẫn chứng: "...carrying therapeutic drugs directly into diseased cells while sparing surrounding healthy tissue."'
      },
      {
        id: 'u11_r2_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How is nanotechnology applied in environmental engineering?',
        options: [
          'Purifying contaminated river water and removing microplastics',
          'Creating plastic shopping bags',
          'Making rivers flow backwards',
          'Increasing smoke emissions from factory chimneys'
        ],
        correctAnswer: 'Purifying contaminated river water and removing microplastics',
        explanation: 'Dẫn chứng: "...nanostructured water filters can purify contaminated river water and remove microplastics with unprecedented efficiency."'
      },
      {
        id: 'u11_r2_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What material is used as "bio-ink" in 3D bioprinters?',
        options: [
          'A specialized gel containing living human cells',
          'Melted plastic and hot wax',
          'Liquid printer ink used for paper books',
          'Crushed charcoal and water'
        ],
        correctAnswer: 'A specialized gel containing living human cells',
        explanation: 'Dẫn chứng: "...bioprinters utilize \'bio-ink\'—a specialized gel containing living human cells."'
      },
      {
        id: 'u11_r2_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which living body parts have bioengineers successfully printed so far?',
        options: [
          'Skin grafts, cartilage for knee joints, and miniature heart tissues',
          'Complete robotic titanium skeletons',
          'Glass optical eyeglasses',
          'Plastic toy figurines'
        ],
        correctAnswer: 'Skin grafts, cartilage for knee joints, and miniature heart tissues',
        explanation: 'Dẫn chứng: "...printed living skin grafts to treat burn victims, cartilage for knee joints, and miniature functional heart tissues."'
      },
      {
        id: 'u11_r2_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What major medical breakthrough do researchers forecast within two decades?',
        options: [
          '3D-printed custom replacement organs on demand, ending donor waiting lists',
          'Eliminating the need to drink water or sleep',
          'Replacing all human bones with wooden sticks',
          'Closing all hospitals and clinics forever'
        ],
        correctAnswer: '3D-printed custom replacement organs on demand, ending donor waiting lists',
        explanation: 'Dẫn chứng: "...custom full-sized replacement organs may be 3D-printed on demand, potentially ending organ donor waiting lists worldwide."'
      },
      {
        id: 'u11_r2_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "longevity" in the final paragraph refers to:',
        options: ['Long lifespan or life expectancy', 'Physical body height', 'Speed of running', 'Financial wealth'],
        correctAnswer: 'Long lifespan or life expectancy',
        explanation: 'Longevity có nghĩa là tuổi thọ cao / sự trường thọ.'
      },
      {
        id: 'u11_r2_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the overarching theme of this passage?',
        options: [
          'How biological and nanoscale tech breakthroughs are revolutionizing health and nature',
          'Why plastic manufacturing is the best industry',
          'The historical discovery of fire by prehistoric humans',
          'How to assemble a mechanical desk clock'
        ],
        correctAnswer: 'How biological and nanoscale tech breakthroughs are revolutionizing health and nature',
        explanation: 'Chủ đề chính là các đột phá công nghệ sinh học và cấp độ nano đang cách mạng hóa y tế và môi trường.'
      }
    ]
  },
  {
    id: 'u11_read_p3',
    title: 'Renewable Green Energy and Solar Smart Homes of Tomorrow',
    wordCount: 290,
    passageEn: `As international concerns over fossil fuel depletion and global carbon emissions intensify, the transition toward clean, renewable energy has become an urgent technological imperative. Solar photovoltaic panels, offshore wind turbines, and geothermal generators are replacing conventional coal and oil power stations, ensuring sustainable electricity for expanding urban centers.

At the heart of this green energy transition is the modern "smart home." Unlike traditional houses that consume power passively from centralized grids, smart homes act as decentralized energy micro-producers. Photovoltaic solar tiles embedded in roofs capture sunlight and convert it directly into electricity. High-capacity lithium-ion wall batteries store excess solar energy generated during sunny daytime hours, releasing it seamlessly at night or during cloudy spells.

Furthermore, artificial intelligence algorithms inside the home manage electrical loads with optimal efficiency. Smart thermostats learn the family's daily routines, cooling or heating specific rooms only when occupied. Automated smart window blinds adjust their angles automatically to maximize natural daylight and minimize air-conditioning usage. In the driveway, electric vehicles (EVs) charge cleanly from surplus rooftop solar power and can even feed electricity back into the house during emergencies.

Smart meters connected via telecommunication networks enable homeowners to sell surplus green electricity back to the municipal power grid, earning financial credits while reducing community reliance on fossil fuels. In summary, smart homes powered by clean renewable energy prove that cutting-edge technology and environmental stewardship can work hand in hand to create a greener, more resilient planet.`,
    passageVi: `Khi những mối lo ngại quốc tế về sự cạn kiệt nhiên liệu hóa thạch và lượng khí thải carbon toàn cầu gia tăng, việc chuyển đổi sang năng lượng sạch tái tạo đã trở thành một mệnh lệnh công nghệ cấp bách. Các tấm pin quang điện mặt trời, tua bin gió ngoài khơi và máy phát điện địa nhiệt đang thay thế các nhà máy nhiệt điện than và dầu truyền thống, đảm bảo nguồn điện bền vững cho các đô thị đang mở rộng.

Trọng tâm của cuộc chuyển đổi năng lượng xanh này là "ngôi nhà thông minh" hiện đại. Không giống như các ngôi nhà truyền thống tiêu thụ điện thụ động từ lưới điện trung tâm, các ngôi nhà thông minh hoạt động như những điểm vi sản xuất năng lượng phi tập trung. Ngói năng lượng mặt trời tích hợp trên mái thu ánh sáng và chuyển đổi trực tiếp thành điện năng. Các khối pin tường lithium-ion dung lượng cao tích trữ điện mặt trời dư thừa được tạo ra vào ban ngày nắng và xả ra mượt mà vào ban đêm hoặc những ngày nhiều mây.

Hơn nữa, các thuật toán trí tuệ nhân tạo bên trong ngôi nhà quản lý tải điện với hiệu suất tối ưu. Bộ điều nhiệt thông minh ghi nhớ thói quen sinh hoạt hàng ngày của gia đình, làm mát hoặc sưởi ấm các phòng cụ thể chỉ khi có người. Rèm cửa thông minh tự động điều chỉnh góc nghiêng để tối đa hóa ánh sáng tự nhiên và giảm thiểu việc sử dụng điều hòa. Trong gara, xe điện (EV) được sạc sạch từ nguồn điện mặt trời dư thừa trên mái nhà và thậm chí có thể cấp điện ngược lại cho ngôi nhà khi khẩn cấp.

Công tơ thông minh kết nối qua mạng viễn thông cho phép các chủ nhà bán lượng điện sạch dư thừa vào lưới điện thành phố, nhận lại các khoản tín dụng tài chính đồng thời giảm sự phụ thuộc của cộng đồng vào nhiên liệu hóa thạch. Tóm lại, ngôi nhà thông minh vận hành bằng năng lượng tái tạo sạch chứng minh rằng công nghệ tiên tiến và việc bảo vệ môi trường có thể đồng hành để tạo ra một hành tinh xanh hơn và bền bỉ hơn.`,
    questions: [
      {
        id: 'u11_r3_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Why has the transition toward renewable energy become an urgent technological imperative?',
        options: [
          'Due to fossil fuel depletion and global carbon emissions',
          'Because people do not want to use electricity anymore',
          'Because coal prices became too cheap to sell',
          'Due to a complete lack of sunlight on Earth'
        ],
        correctAnswer: 'Due to fossil fuel depletion and global carbon emissions',
        explanation: 'Dẫn chứng: "As international concerns over fossil fuel depletion and global carbon emissions intensify..."'
      },
      {
        id: 'u11_r3_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Which renewable energy technologies are mentioned as replacing coal and oil power stations?',
        options: [
          'Solar photovoltaic panels, offshore wind turbines, and geothermal generators',
          'Diesel generators and kerosene lamps',
          'Wood fireplaces and charcoal stoves',
          'Single-use plastic batteries'
        ],
        correctAnswer: 'Solar photovoltaic panels, offshore wind turbines, and geothermal generators',
        explanation: 'Dẫn chứng: "Solar photovoltaic panels, offshore wind turbines, and geothermal generators are replacing conventional coal and oil power stations..."'
      },
      {
        id: 'u11_r3_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do smart homes differ from traditional houses regarding power consumption?',
        options: [
          'Smart homes act as decentralized micro-producers of clean energy',
          'Smart homes consume five times more coal power',
          'Smart homes do not use any electrical appliances',
          'Smart homes must stay completely dark at night'
        ],
        correctAnswer: 'Smart homes act as decentralized micro-producers of clean energy',
        explanation: 'Dẫn chứng: "Unlike traditional houses that consume power passively from centralized grids, smart homes act as decentralized energy micro-producers."'
      },
      {
        id: 'u11_r3_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'Where is excess daytime solar electricity stored inside a modern smart home?',
        options: [
          'In high-capacity lithium-ion wall battery systems',
          'In paper boxes on the roof',
          'Inside the kitchen refrigerator',
          'In underground water buckets'
        ],
        correctAnswer: 'In high-capacity lithium-ion wall battery systems',
        explanation: 'Dẫn chứng: "High-capacity lithium-ion wall batteries store excess solar energy generated during sunny daytime hours..."'
      },
      {
        id: 'u11_r3_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What do smart thermostats do to conserve electrical energy efficiently?',
        options: [
          'They learn routines and heat/cool rooms only when occupied',
          'They turn off the refrigerator constantly',
          'They play loud music when someone enters the room',
          'They keep the air conditioner on freezing temperatures 24/7'
        ],
        correctAnswer: 'They learn routines and heat/cool rooms only when occupied',
        explanation: 'Dẫn chứng: "Smart thermostats learn the family\'s daily routines, cooling or heating specific rooms only when occupied."'
      },
      {
        id: 'u11_r3_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do automated smart window blinds reduce electricity usage?',
        options: [
          'By adjusting angles to maximize natural daylight and minimize air-conditioning',
          'By painting the windows black',
          'By blocking all fresh air completely',
          'By glowing in bright neon colors'
        ],
        correctAnswer: 'By adjusting angles to maximize natural daylight and minimize air-conditioning',
        explanation: 'Dẫn chứng: "Automated smart window blinds adjust their angles automatically to maximize natural daylight and minimize air-conditioning usage."'
      },
      {
        id: 'u11_r3_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What special capability do electric vehicles (EVs) have in a smart home system?',
        options: [
          'Charging from surplus rooftop solar and feeding electricity back during emergencies',
          'Flying over tall skyscrapers automatically',
          'Filtering tap water inside the kitchen',
          'Generating coal fuel from smoke'
        ],
        correctAnswer: 'Charging from surplus rooftop solar and feeding electricity back during emergencies',
        explanation: 'Dẫn chứng: "...electric vehicles (EVs) charge cleanly from surplus rooftop solar power and can even feed electricity back into the house during emergencies."'
      },
      {
        id: 'u11_r3_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What can homeowners do with surplus electricity using smart meters?',
        options: [
          'Sell it back to the municipal grid for financial credits',
          'Throw it into the trash can',
          'Store it in glass bottles',
          'Send it by paper postal mail'
        ],
        correctAnswer: 'Sell it back to the municipal grid for financial credits',
        explanation: 'Dẫn chứng: "...enable homeowners to sell surplus green electricity back to the municipal power grid, earning financial credits..."'
      },
      {
        id: 'u11_r3_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'The word "depletion" in the first sentence means:',
        options: [
          'Reduction or exhaustion of available resources',
          'Rapid increase in supply',
          'Improvement in quality',
          'Cleaning process'
        ],
        correctAnswer: 'Reduction or exhaustion of available resources',
        explanation: 'Depletion nghĩa là sự cạn kiệt, hao hụt tài nguyên.'
      },
      {
        id: 'u11_r3_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What is the main conclusion of the passage regarding smart green homes?',
        options: [
          'Advanced technology and environmental care can collaborate to create a greener planet',
          'Smart homes are too complicated for ordinary families',
          'Fossil fuels will always remain the only reliable power source',
          'Electricity should not be used in residential houses'
        ],
        correctAnswer: 'Advanced technology and environmental care can collaborate to create a greener planet',
        explanation: 'Dẫn chứng: "...cutting-edge technology and environmental stewardship can work hand in hand to create a greener, more resilient planet."'
      }
    ]
  },
  {
    id: 'u11_read_p4',
    title: 'Space Exploration, Satellites, and Humanity\'s Journey to Mars',
    wordCount: 305,
    passageEn: `Human curiosity has always gazed outward toward the vast mystery of outer space. Today, breakthroughs in aerospace engineering, supercomputing, and satellite telecommunications are ushering in a second golden age of space exploration. Beyond our atmosphere, thousands of artificial satellites circle the globe, monitoring weather patterns, guiding navigation systems, and delivering high-speed internet to remote regions.

At the edge of our celestial frontier, the International Space Station (ISS) stands as a monument to peaceful global scientific cooperation. Aboard this orbiting laboratory, astronauts from various countries conduct microgravity experiments in cellular biology, material physics, and fluid mechanics. Their findings yield valuable insights that help doctors develop new medicines on Earth and allow engineers to design lighter, stronger spacecraft alloys.

Meanwhile, robotic rovers powered by solar panels and nuclear thermal batteries are traversing the rugged valleys of Mars. Equipped with high-resolution panoramic cameras, spectrometers, and robotic drills, rovers like Perseverance analyze Martian soil samples to search for ancient biosignatures and trace water ice beneath the red surface. Space agencies and private aerospace companies are actively developing reusable heavy-lift rockets capable of transporting human explorers and scientific equipment to Mars in the coming decades.

Preparing for interplanetary colonization requires developing self-sustaining life-support technologies. Scientists are testing automated hydroponic greenhouses to grow fresh vegetables in closed-loop environments and designing 3D printers that use Martian dust to construct durable habitat domes. Ultimately, venturing into deep space not only pushes the boundaries of human scientific capability but also provides profound perspective on the precious fragility of our home planet Earth.`,
    passageVi: `Trí tò mò của con người luôn hướng ra sự bí ẩn bao la của không gian vũ trụ. Ngày nay, những bước đột phá trong kỹ thuật hàng không vũ trụ, siêu máy tính và viễn thông vệ tinh đang mở ra thời kỳ hoàng kim thứ hai của việc khám phá không gian. Bên ngoài bầu khí quyển, hàng ngàn vệ tinh nhân tạo quay quanh Trái Đất, theo dõi các kiểu thời tiết, dẫn đường cho hệ thống định vị và truyền internet tốc độ cao đến các vùng xa xôi.

Ở ranh giới thiên thể của chúng ta, Trạm Vũ trụ Quốc tế (ISS) sừng sững như một biểu tượng của sự hợp tác khoa học hòa bình toàn cầu. Trên phòng thí nghiệm quỹ đạo này, các phi hành gia từ nhiều quốc gia tiến hành các thí nghiệm vi trọng lực về sinh học tế bào, vật lý vật liệu và cơ học chất lỏng. Những phát hiện của họ mang lại những hiểu biết quý giá giúp các bác sĩ phát triển thuốc mới trên Trái Đất và cho phép các kỹ sư thiết kế các hợp kim tàu vũ trụ nhẹ hơn, bền hơn.

Trong khi đó, các robot thám hiểm tự hành vận hành bằng pin mặt trời và pin nhiệt hạch đang vượt qua những thung lũng hiểm trở của sao Hỏa. Được trang bị camera toàn cảnh độ phân giải cao, máy quang phổ và mũi khoan robot, những robot như Perseverance phân tích các mẫu đất sao Hỏa để tìm kiếm các dấu hiệu sinh học cổ xưa và vết tích băng nước dưới bề mặt màu đỏ. Các cơ quan vũ trụ và công ty hàng không vũ trụ tư nhân đang tích cực phát triển tên lửa đẩy tái sử dụng có khả năng đưa các nhà thám hiểm con người và thiết bị khoa học lên sao Hỏa trong những thập kỷ tới.

Chuẩn bị cho việc định cư liên hành tinh đòi hỏi phải phát triển các công nghệ duy trì sự sống tự bền vững. Các nhà khoa học đang thử nghiệm nhà kính thủy canh tự động để trồng rau tươi trong môi trường khép kín và thiết kế máy in 3D sử dụng bụi sao Hỏa để xây dựng các mái vòm nơi cư trú bền vững. Cuối cùng, việc dấn thân vào không gian sâu không chỉ thúc đẩy các giới hạn về năng lực khoa học của con người mà còn mang lại góc nhìn sâu sắc về sự mong manh quý giá của hành tinh Trái Đất chúng ta.`,
    questions: [
      {
        id: 'u11_r4_q01',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What vital functions do artificial satellites perform in orbit around Earth?',
        options: [
          'Monitoring weather patterns, guiding navigation, and delivering high-speed internet',
          'Burning plastic garbage in the upper atmosphere',
          'Dropping heavy stones on deep ocean trenches',
          'Emitting loud music across the solar system'
        ],
        correctAnswer: 'Monitoring weather patterns, guiding navigation, and delivering high-speed internet',
        explanation: 'Dẫn chứng: "...monitoring weather patterns, guiding navigation systems, and delivering high-speed internet to remote regions."'
      },
      {
        id: 'u11_r4_q02',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What does the International Space Station (ISS) represent?',
        options: [
          'A monument to peaceful global scientific cooperation',
          'A military defense fortress',
          'An amusement theme park for tourists',
          'A private luxury hotel in the sky'
        ],
        correctAnswer: 'A monument to peaceful global scientific cooperation',
        explanation: 'Dẫn chứng: "...the International Space Station (ISS) stands as a monument to peaceful global scientific cooperation."'
      },
      {
        id: 'u11_r4_q03',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What types of scientific experiments do astronauts conduct aboard the ISS?',
        options: [
          'Microgravity experiments in cellular biology, material physics, and fluid mechanics',
          'Traditional oil painting and knitting classes',
          'Horse racing competitions in space',
          'Outdoor campfire cooking'
        ],
        correctAnswer: 'Microgravity experiments in cellular biology, material physics, and fluid mechanics',
        explanation: 'Dẫn chứng: "...astronauts from various countries conduct microgravity experiments in cellular biology, material physics, and fluid mechanics."'
      },
      {
        id: 'u11_r4_q04',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How do space station research findings benefit people back on Earth?',
        options: [
          'Helping doctors develop new medicines and engineers design stronger alloys',
          'Making mobile phones heavier',
          'Changing the color of ocean water',
          'Doubling the price of airplane tickets'
        ],
        correctAnswer: 'Helping doctors develop new medicines and engineers design stronger alloys',
        explanation: 'Dẫn chứng: "...help doctors develop new medicines on Earth and allow engineers to design lighter, stronger spacecraft alloys."'
      },
      {
        id: 'u11_r4_q05',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What power sources operate robotic rovers like Perseverance on Mars?',
        options: [
          'Solar panels and nuclear thermal batteries',
          'Gasoline and diesel fuel engines',
          'Windmill sails made of canvas',
          'AA alkaline household batteries'
        ],
        correctAnswer: 'Solar panels and nuclear thermal batteries',
        explanation: 'Dẫn chứng: "...robotic rovers powered by solar panels and nuclear thermal batteries are traversing the rugged valleys of Mars."'
      },
      {
        id: 'u11_r4_q06',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What are Mars rovers searching for when analyzing soil samples?',
        options: [
          'Ancient biosignatures and traces of subsurface water ice',
          'Buried gold coins and diamonds',
          'Fossil dinosaur skeletons',
          'Lost smartphone cables'
        ],
        correctAnswer: 'Ancient biosignatures and traces of subsurface water ice',
        explanation: 'Dẫn chứng: "...analyze Martian soil samples to search for ancient biosignatures and trace water ice beneath the red surface."'
      },
      {
        id: 'u11_r4_q07',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What rocket innovation is being developed to transport humans and equipment to Mars?',
        options: [
          'Reusable heavy-lift rockets',
          'Single-use wooden gliders',
          'Hot air balloons',
          'Kites propelled by steam'
        ],
        correctAnswer: 'Reusable heavy-lift rockets',
        explanation: 'Dẫn chứng: "...actively developing reusable heavy-lift rockets capable of transporting human explorers and scientific equipment to Mars..."'
      },
      {
        id: 'u11_r4_q08',
        type: 'MULTIPLE_CHOICE',
        prompt: 'How are scientists planning to grow food for future Martian colonies?',
        options: [
          'Using automated hydroponic greenhouses in closed-loop systems',
          'Ordering takeaway food deliveries from Earth',
          'Planting ordinary apple trees in the open Martian wind',
          'Hunting wild animals on the red planet'
        ],
        correctAnswer: 'Using automated hydroponic greenhouses in closed-loop systems',
        explanation: 'Dẫn chứng: "...testing automated hydroponic greenhouses to grow fresh vegetables in closed-loop environments..."'
      },
      {
        id: 'u11_r4_q09',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What raw material will 3D printers use to build habitat domes on Mars?',
        options: ['Martian soil/dust', 'Imported Italian marble', 'Hard plastic sheets from Earth', 'Cut tree timber'],
        correctAnswer: 'Martian soil/dust',
        explanation: 'Dẫn chứng: "...designing 3D printers that use Martian dust to construct durable habitat domes."'
      },
      {
        id: 'u11_r4_q10',
        type: 'MULTIPLE_CHOICE',
        prompt: 'What profound lesson does deep space exploration teach humanity according to the text?',
        options: [
          'It provides perspective on the precious fragility of planet Earth',
          'It shows that Earth should be abandoned immediately',
          'It proves that science is no longer needed',
          'It proves space travel is completely free'
        ],
        correctAnswer: 'It provides perspective on the precious fragility of planet Earth',
        explanation: 'Dẫn chứng: "...provides profound perspective on the precious fragility of our home planet Earth."'
      }
    ]
  }
];
