// Comprehensive phonetic dictionary and pronunciation helper for Grade 8 English
export interface WordPhoneticInfo {
  word: string;
  ipa: string;
  viPhonetic: string;
  tip: string;
}

export const GRADE8_PHONETIC_DICT: Record<string, { ipa: string; viPhonetic: string; tip: string }> = {
  // Common Sports, Verbs & Daily Activities (Grade 8)
  'play': { ipa: '/pleɪ/', viPhonetic: 'p-lêi', tip: 'Âm /eɪ/ kéo dài mở miệng nhẹ, bật nhanh âm /p/' },
  'playing': { ipa: '/ˈpleɪ.ɪŋ/', viPhonetic: 'p-lêi-ing', tip: 'Nhấn âm 1 "p-lêi", đuôi "ing" thoát hơi mũi' },
  'badminton': { ipa: '/ˈbæd.mɪn.tən/', viPhonetic: 'bát-min-tơn', tip: 'Nhấn mạnh âm 1 "bát", không đọc thành "bát-mông-tông"' },
  'tennis': { ipa: '/ˈten.ɪs/', viPhonetic: 'tén-nis', tip: 'Nhấn âm 1 "tén", bật rõ âm xì /s/ ở cuối' },
  'football': { ipa: '/ˈfʊt.bɔːl/', viPhonetic: 'phút-bo:l', tip: 'Nhấn âm 1 "phút", âm /l/ cuối uốn nhẹ lưỡi' },
  'soccer': { ipa: '/ˈsɒk.ər/', viPhonetic: 'sók-kờ', tip: 'Nhấn âm 1 "sók", âm /k/ dứt khoát' },
  'basketball': { ipa: '/ˈbɑː.skɪt.bɔːl/', viPhonetic: 'bás-kit-bo:l', tip: 'Nhấn âm 1 "bás", nhớ xì âm /s/' },
  'volleyball': { ipa: '/ˈvɒl.i.bɔːl/', viPhonetic: 'vó-li-bo:l', tip: 'Nhấn âm 1 "vó", âm /v/ cắn nhẹ môi dưới' },
  'swimming': { ipa: '/ˈswɪm.ɪŋ/', viPhonetic: 'suím-ming', tip: 'Nhấn âm 1 "suím", đuôi "ing"' },
  'running': { ipa: '/ˈrʌn.ɪŋ/', viPhonetic: 'rắn-ning', tip: 'Nhấn âm 1 "rắn", âm /r/ uốn lưỡi' },
  'chess': { ipa: '/tʃes/', viPhonetic: 'ches', tip: 'Âm /tʃ/ bật hơi chu môi, bật rõ âm xì /s/ ở cuối' },
  'music': { ipa: '/ˈmjuː.zɪk/', viPhonetic: 'miú-zik', tip: 'Nhấn âm 1 "miú", âm /z/ rung cổ, bật nhẹ /k/ cuối' },
  'listen': { ipa: '/ˈlɪs.ən/', viPhonetic: 'lís-sừn', tip: 'Nhấn âm 1 "lís", chữ "t" câm không đọc' },
  'listening': { ipa: '/ˈlɪs.ən.ɪŋ/', viPhonetic: 'lís-sừn-ing', tip: 'Nhấn âm 1 "lís", không phát âm chữ t' },
  'reading': { ipa: '/ˈriː.dɪŋ/', viPhonetic: 'rí-đing', tip: 'Nhấn âm 1 "rí", âm "i" kéo dài' },
  'books': { ipa: '/bʊks/', viPhonetic: 'búk-s', tip: 'Bật rõ âm đuôi /ks/' },
  'watch': { ipa: '/wɒtʃ/', viPhonetic: 'uótch', tip: 'Bật rõ âm /tʃ/ ở cuối chu môi bật hơi' },
  'watching': { ipa: '/ˈwɒtʃ.ɪŋ/', viPhonetic: 'uót-ching', tip: 'Nhấn âm 1 "uót", âm "ch" bật hơi' },
  'movies': { ipa: '/ˈmuː.viz/', viPhonetic: 'mú-viz', tip: 'Nhấn âm 1 "mú", âm cuối /z/' },
  'movie': { ipa: '/ˈmuː.vi/', viPhonetic: 'mú-vi', tip: 'Nhấn âm 1 "mú"' },
  'cinema': { ipa: '/ˈsɪn.ə.mə/', viPhonetic: 'sín-nơ-mơ', tip: 'Nhấn âm 1 "sín"' },
  'family': { ipa: '/ˈfæm.əl.i/', viPhonetic: 'phém-mơ-li', tip: 'Nhấn âm 1 "phém"' },
  'friends': { ipa: '/frendz/', viPhonetic: 'phrén-dz', tip: 'Bật rõ âm đuôi /dz/' },
  'friend': { ipa: '/frend/', viPhonetic: 'phrén-d', tip: 'Bật nhẹ âm /d/ ở cuối' },
  'school': { ipa: '/skuːl/', viPhonetic: 'scu:l', tip: 'Âm /s/ đầu rõ ràng, âm /l/ uốn nhẹ đầu lưỡi' },
  'student': { ipa: '/ˈstjuː.dənt/', viPhonetic: 'stí-đừnt', tip: 'Nhấn âm 1 "stí", âm đuôi /nt/' },
  'students': { ipa: '/ˈstjuː.dənts/', viPhonetic: 'stí-đừnts', tip: 'Nhấn âm 1 "stí", đuôi /nts/' },
  'teacher': { ipa: '/ˈtiː.tʃər/', viPhonetic: 'tí-chờ', tip: 'Nhấn âm 1 "tí", âm "ch" bật hơi' },
  'practice': { ipa: '/ˈpræk.tɪs/', viPhonetic: 'prék-tis', tip: 'Nhấn âm 1 "prék", có âm xì /s/ cuối' },
  'practicing': { ipa: '/ˈpræk.tɪs.ɪŋ/', viPhonetic: 'prék-ti-sing', tip: 'Nhấn âm 1 "prék"' },
  'speak': { ipa: '/spiːk/', viPhonetic: 'spi:k', tip: 'Âm /s/ đầu rõ, bật nhẹ âm /k/ ở cuối' },
  'speaking': { ipa: '/ˈspiː.kɪŋ/', viPhonetic: 'spí-king', tip: 'Nhấn âm 1 "spí", âm /s/ đầu rõ' },
  'enjoy': { ipa: '/ɪnˈdʒɔɪ/', viPhonetic: 'in-dzhói', tip: 'Nhấn âm 2 "dzhói", âm /dʒ/ bật dứt khoát' },
  'prefer': { ipa: '/prɪˈfɜːr/', viPhonetic: 'pri-phơ:', tip: 'Nhấn mạnh âm 2 "phơ", âm ơ kéo dài cong lưỡi' },
  'detest': { ipa: '/dɪˈtest/', viPhonetic: 'đi-tést', tip: 'Nhấn âm 2 "tést", bật rõ cụm /st/ ở cuối' },
  'fancy': { ipa: '/ˈfæn.si/', viPhonetic: 'phén-si', tip: 'Nhấn âm 1 "phén", âm /s/ rõ' },
  'fond': { ipa: '/fɒnd/', viPhonetic: 'phón-d', tip: 'Bật nhẹ âm /d/ ở cuối' },
  'keen': { ipa: '/kiːn/', viPhonetic: 'ki:n', tip: 'Âm /iː/ kéo dài' },
  'interested': { ipa: '/ˈɪn.trəs.tɪd/', viPhonetic: 'ín-trơ-stid', tip: 'Nhấn âm 1 "ín", 3 âm tiết không đọc 4 âm' },
  'traditional': { ipa: '/trəˈdɪʃ.ən.əl/', viPhonetic: 'trơ-đí-shơ-nồl', tip: 'Nhấn âm 2 "đí", âm "sh" chu môi' },
  'folk': { ipa: '/fəʊk/', viPhonetic: 'phôuk', tip: 'Chữ "l" câm, kết thúc bằng âm /k/' },
  'game': { ipa: '/ɡeɪm/', viPhonetic: 'gêm', tip: 'Âm /eɪ/ kéo dài, khép môi âm /m/' },
  'games': { ipa: '/ɡeɪmz/', viPhonetic: 'gêm-z', tip: 'Âm /eɪ/ kéo dài, đuôi /z/' },
  'festival': { ipa: '/ˈfes.tɪ.vəl/', viPhonetic: 'phés-ti-vồl', tip: 'Nhấn âm 1 "phés", có âm /s/ ở giữa' },
  'festivals': { ipa: '/ˈfes.tɪ.vəlz/', viPhonetic: 'phés-ti-vồlz', tip: 'Nhấn âm 1, đuôi /lz/' },
  'celebrate': { ipa: '/ˈsel.ə.breɪt/', viPhonetic: 'sé-lơ-brết', tip: 'Nhấn âm 1 "sé", âm đuôi /t/' },
  'celebration': { ipa: '/ˌsel.əˈbreɪ.ʃən/', viPhonetic: 'se-lơ-brêi-shừn', tip: 'Nhấn mạnh âm 3 "brêi", âm "sh" chu môi' },

  // Unit 1 & Leisure
  'leisure': { ipa: '/ˈleʒ.ər/', viPhonetic: 'lé-zhờ', tip: 'Nhấn âm 1 "lé", âm "zh" rung nhẹ đầu lưỡi' },
  'origami': { ipa: '/ˌɒr.ɪˈɡɑː.mi/', viPhonetic: 'o-ri-ga-mi', tip: 'Nhấn mạnh vào âm "ga", các âm trước đọc nhanh nhẹ' },
  'craft': { ipa: '/krɑːft/', viPhonetic: 'kraft', tip: 'Bật rõ âm đuôi /ft/' },
  'crafts': { ipa: '/krɑːfts/', viPhonetic: 'kraft-s', tip: 'Bật rõ cụm phụ âm đuôi /fts/' },
  'puzzle': { ipa: '/ˈpʌz.əl/', viPhonetic: 'pắz-zl', tip: 'Nhấn âm 1, âm "z" rung cổ họng' },
  'puzzles': { ipa: '/ˈpʌz.əlz/', viPhonetic: 'pắz-zlz', tip: 'Nhấn âm 1, đuôi "lz" rung nhẹ' },
  'diy': { ipa: '/ˌdiː.aɪˈwaɪ/', viPhonetic: 'đi-ai-oai', tip: 'Đọc tách từng chữ cái D-I-Y rõ ràng' },
  'bead': { ipa: '/biːd/', viPhonetic: 'bi:d', tip: 'Âm "i" kéo dài, bật nhẹ âm /d/ ở cuối' },
  'beads': { ipa: '/biːdz/', viPhonetic: 'bi:dz', tip: 'Âm "i" kéo dài, đuôi /dz/' },
  'cycling': { ipa: '/ˈsaɪ.klɪŋ/', viPhonetic: 'sái-cling', tip: 'Nhấn âm 1 "sái", âm "ng" thoát hơi mũi' },
  'skateboarding': { ipa: '/ˈskeɪtˌbɔː.dɪŋ/', viPhonetic: 'skết-bo-đing', tip: 'Nhấn âm 1 "skết", chú ý âm /s/ đầu' },
  'relaxing': { ipa: '/rɪˈlæk.sɪŋ/', viPhonetic: 'ri-lék-sing', tip: 'Nhấn âm 2 "lék", có âm /k/ nhẹ' },
  'message': { ipa: '/ˈmes.ɪdʒ/', viPhonetic: 'mé-sịch', tip: 'Nhấn âm 1 "mé", kết thúc bằng âm /dʒ/ bật hơi' },
  'surfing': { ipa: '/ˈsɜː.fɪŋ/', viPhonetic: 'sơ-phing', tip: 'Nhấn âm 1 "sơ", cong nhẹ lưỡi' },
  'activity': { ipa: '/ækˈtɪv.ə.ti/', viPhonetic: 'éc-tí-vơ-ti', tip: 'Nhấn âm 2 "tí", không nuốt âm' },
  'activities': { ipa: '/ækˈtɪv.ə.tiz/', viPhonetic: 'éc-tí-vơ-tìz', tip: 'Nhấn âm 2 "tí", đuôi /z/' },
  'hobby': { ipa: '/ˈhɒb.i/', viPhonetic: 'hóp-bi', tip: 'Nhấn âm 1 "hóp", âm b dứt khoát' },
  'hobbies': { ipa: '/ˈhɒb.iz/', viPhonetic: 'hóp-biz', tip: 'Nhấn âm 1, đuôi /z/ nhẹ' },

  // Unit 2 & Countryside
  'peaceful': { ipa: '/ˈpiːs.fəl/', viPhonetic: 'pí:s-phồl', tip: 'Nhấn âm 1 "pí", nhớ xì âm /s/ ở giữa' },
  'harvest': { ipa: '/ˈhɑː.vɪst/', viPhonetic: 'há-vist', tip: 'Nhấn âm 1 "há", bật rõ âm đuôi /st/' },
  'cultivate': { ipa: '/ˈkʌl.tɪ.veɪt/', viPhonetic: 'kắl-ti-vết', tip: 'Nhấn âm 1 "kắl", âm cuối /t/' },
  'cattle': { ipa: '/ˈkæt.əl/', viPhonetic: 'két-tl', tip: 'Nhấn âm 1 "két", âm /l/ uốn lưỡi' },
  'pasture': { ipa: '/ˈpɑːs.tʃər/', viPhonetic: 'pás-chờ', tip: 'Nhấn âm 1, âm "ch" bật hơi' },
  'nomadic': { ipa: '/nəʊˈmæd.ɪk/', viPhonetic: 'nô-mé-địk', tip: 'Nhấn âm 2 "mé", âm /k/ nhẹ cuối' },
  'picturesque': { ipa: '/ˌpɪk.tʃərˈesk/', viPhonetic: 'píc-chờ-r-ésk', tip: 'Nhấn âm 3 "esk", có âm /k/ cuối' },
  'hospitable': { ipa: '/hɒsˈpɪt.ə.bəl/', viPhonetic: 'ho-spí-tơ-bồl', tip: 'Nhấn âm 2 "pí", âm /s/ rõ' },
  'countryside': { ipa: '/ˈkʌn.tri.saɪd/', viPhonetic: 'kắn-tri-said', tip: 'Nhấn âm 1 "kắn", bật nhẹ âm /d/ ở cuối' },

  // Unit 3 & Teenagers
  'teenager': { ipa: '/ˈtiːnˌeɪ.dʒər/', viPhonetic: 'tín-êi-dzhờ', tip: 'Nhấn âm 1 "tín", âm /dʒ/ bật' },
  'teenagers': { ipa: '/ˈtiːnˌeɪ.dʒərz/', viPhonetic: 'tín-êi-dzhờz', tip: 'Nhấn âm 1, đuôi /z/' },
  'pressure': { ipa: '/ˈpreʃ.ər/', viPhonetic: 'pré-shờ', tip: 'Nhấn âm 1 "pré", âm "sh" chu môi' },
  'tournament': { ipa: '/ˈtʊə.nə.mənt/', viPhonetic: 'túa-nơ-mừnt', tip: 'Nhấn âm 1 "túa", âm đuôi /nt/' },
  'mature': { ipa: '/məˈtʃʊər/', viPhonetic: 'mơ-chúa', tip: 'Nhấn âm 2 "chúa", âm "ch" bật hơi' },
  'forum': { ipa: '/ˈfɔː.rəm/', viPhonetic: 'phó-rừm', tip: 'Nhấn âm 1 "phó"' },

  // Unit 4 & Customs/Ethnic
  'custom': { ipa: '/ˈkʌs.təm/', viPhonetic: 'kắs-từm', tip: 'Nhấn âm 1 "kắs", chú ý âm /s/' },
  'customs': { ipa: '/ˈkʌs.təmz/', viPhonetic: 'kắs-từmz', tip: 'Nhấn âm 1, đuôi /mz/' },
  'tradition': { ipa: '/trəˈdɪʃ.ən/', viPhonetic: 'trơ-đí-shừn', tip: 'Nhấn âm 2 "đí", âm "sh" chu môi' },
  'traditions': { ipa: '/trəˈdɪʃ.ənz/', viPhonetic: 'trơ-đí-shừnz', tip: 'Nhấn âm 2 "đí", đuôi /nz/' },
  'heritage': { ipa: '/ˈher.ɪ.tɪdʒ/', viPhonetic: 'hé-ri-tịch', tip: 'Nhấn âm 1 "hé", âm /dʒ/ cuối bật hơi' },
  'costume': { ipa: '/ˈkɒs.tʃuːm/', viPhonetic: 'kós-chium', tip: 'Nhấn âm 1 "kós", có âm /s/' },
  'ancestor': { ipa: '/ˈæn.ses.tər/', viPhonetic: 'én-ses-tờ', tip: 'Nhấn âm 1 "én", âm /s/ rõ' },
  'reunion': { ipa: '/ˌriːˈjuː.ni.ən/', viPhonetic: 'ri-iú-ni-ừn', tip: 'Nhấn âm 2 "iú"' },

  // Unit 7 & Environment
  'environment': { ipa: '/ɪnˈvaɪ.rən.mənt/', viPhonetic: 'in-vai-rơn-mừnt', tip: 'Nhấn âm 2 "vai", âm đuôi /nt/' },
  'pollution': { ipa: '/pəˈluː.ʃən/', viPhonetic: 'pơ-lú-shừn', tip: 'Nhấn âm 2 "lú", âm "sh" chu môi' },
  'protect': { ipa: '/prəˈtekt/', viPhonetic: 'prơ-tékt', tip: 'Nhấn âm 2 "tékt", bật rõ âm /kt/ ở cuối' },
  'recycle': { ipa: '/ˌriːˈsaɪ.kəl/', viPhonetic: 'ri-sái-kồl', tip: 'Nhấn âm 2 "sái", âm /l/ uốn lưỡi' },
  'endangered': { ipa: '/ɪnˈdeɪn.dʒəd/', viPhonetic: 'in-đên-dzhờd', tip: 'Nhấn âm 2 "đên", âm /d/ nhẹ' },
  'ecosystem': { ipa: '/ˈiː.kəʊˌsɪs.təm/', viPhonetic: 'í-cô-sís-từm', tip: 'Nhấn âm 1 "í", âm /s/ rõ' },
  'community': { ipa: '/kəˈmjuː.nə.ti/', viPhonetic: 'kơ-miú-nơ-ti', tip: 'Nhấn âm 2 "miú"' },
  'participate': { ipa: '/pɑːˈtɪs.ɪ.peɪt/', viPhonetic: 'pa-tí-si-pết', tip: 'Nhấn âm 2 "tí", bật nhẹ âm /t/ cuối' },
  'participating': { ipa: '/pɑːˈtɪs.ɪ.peɪ.tɪŋ/', viPhonetic: 'pa-tí-si-pêi-ting', tip: 'Nhấn âm 2 "tí"' },

  // Unit 9 & Disasters
  'disaster': { ipa: '/dɪˈzɑː.stər/', viPhonetic: 'đi-zá-stờ', tip: 'Nhấn âm 2 "zá", cụm /st/ ở giữa' },
  'earthquake': { ipa: '/ˈɜːθ.kweɪk/', viPhonetic: 'ớth-cuếk', tip: 'Nhấn âm 1 "ớth", âm "th" kẹp lưỡi, đuôi /k/' },
  'volcano': { ipa: '/vɒlˈkeɪ.nəʊ/', viPhonetic: 'vol-kêi-nô', tip: 'Nhấn âm 2 "kêi"' },
  'evacuate': { ipa: '/ɪˈvæk.ju.eɪt/', viPhonetic: 'i-vék-iu-ết', tip: 'Nhấn âm 2 "vék", đuôi /t/' },
  'emergency': { ipa: '/ɪˈmɜː.dʒən.si/', viPhonetic: 'i-mơ-jơn-si', tip: 'Nhấn âm 2 "mơ", âm /dʒ/ bật nhẹ' },

  // Unit 10 & 11 Science/Tech
  'technology': { ipa: '/tekˈnɒl.ə.dʒi/', viPhonetic: 'tếk-nó-lơ-ji', tip: 'Nhấn âm 2 "nó", âm "ch" đọc là /k/' },
  'communication': { ipa: '/kəˌmjuː.nɪˈkeɪ.ʃən/', viPhonetic: 'kơ-miu-ni-kêi-shừn', tip: 'Nhấn mạnh âm 4 "kêi", âm "sh" chu môi' },
  'science': { ipa: '/ˈsaɪ.əns/', viPhonetic: 'sái-ừns', tip: 'Nhấn âm 1 "sái", bật nhẹ âm /s/ ở cuối' },
  'scientist': { ipa: '/ˈsaɪ.ən.tɪst/', viPhonetic: 'sái-ừn-tist', tip: 'Nhấn âm 1 "sái", cụm /st/ ở cuối' },
  'device': { ipa: '/dɪˈvaɪs/', viPhonetic: 'đi-vái-s', tip: 'Nhấn âm 2 "vái", bật rõ âm /s/ cuối' },
  'devices': { ipa: '/dɪˈvaɪ.sɪz/', viPhonetic: 'đi-vái-siz', tip: 'Nhấn âm 2, đuôi /siz/' },
  'artificial': { ipa: '/ˌɑː.tɪˈfɪʃ.əl/', viPhonetic: 'a-ti-phí-shồl', tip: 'Nhấn âm 3 "phí", âm "sh" chu môi' },
  'intelligence': { ipa: '/ɪnˈtel.ɪ.dʒəns/', viPhonetic: 'in-té-li-jơns', tip: 'Nhấn âm 2 "té", âm cuối /ns/' },

  // Unit 12 & Planets
  'planet': { ipa: '/ˈplæn.ɪt/', viPhonetic: 'plén-nịt', tip: 'Nhấn âm 1 "plén", bật nhẹ âm /t/ cuối' },
  'planets': { ipa: '/ˈplæn.ɪts/', viPhonetic: 'plén-nịts', tip: 'Nhấn âm 1 "plén", âm đuôi /ts/' },
  'telescope': { ipa: '/ˈtel.ɪ.skəʊp/', viPhonetic: 'té-li-scôup', tip: 'Nhấn âm 1 "té", bật nhẹ âm /p/' },
  'gravity': { ipa: '/ˈɡræv.ə.ti/', viPhonetic: 'grév-vơ-ti', tip: 'Nhấn âm 1 "grév"' },
  'galaxy': { ipa: '/ˈɡæl.ək.si/', viPhonetic: 'gé-lơk-si', tip: 'Nhấn âm 1 "gé", có âm /k/ nối' },

  // Frequent General Words
  'favourite': { ipa: '/ˈfeɪ.vər.ɪt/', viPhonetic: 'phêi-vơ-rịt', tip: 'Nhấn âm 1 "phêi", âm cuối /t/' },
  'favorite': { ipa: '/ˈfeɪ.vər.ɪt/', viPhonetic: 'phêi-vơ-rịt', tip: 'Nhấn âm 1 "phêi", âm cuối /t/' },
  'important': { ipa: '/ɪmˈpɔː.tənt/', viPhonetic: 'im-pó-từnt', tip: 'Nhấn âm 2 "pó", âm đuôi /nt/' },
  'healthy': { ipa: '/ˈhel.θi/', viPhonetic: 'héo-thi', tip: 'Nhấn âm 1 "héo", âm "th" kẹp lưỡi giữa hai hàm răng' },
  'exercise': { ipa: '/ˈek.sə.saɪz/', viPhonetic: 'ék-sơ-saiz', tip: 'Nhấn âm 1 "ék", âm cuối /z/' },
  'vegetable': { ipa: '/ˈvedʒ.tə.bəl/', viPhonetic: 'véch-tơ-bồl', tip: 'Nhấn âm 1 "véch" (3 âm tiết, không đọc 4 âm)' },
  'vegetables': { ipa: '/ˈvedʒ.tə.bəlz/', viPhonetic: 'véch-tơ-bồlz', tip: 'Nhấn âm 1 "véch", đuôi /lz/' },
  'beautiful': { ipa: '/ˈbjuː.tɪf.əl/', viPhonetic: 'biú-ti-phồl', tip: 'Nhấn âm 1 "biú"' },
  'wonderful': { ipa: '/ˈwʌn.də.fəl/', viPhonetic: 'uắn-đơ-phồl', tip: 'Nhấn âm 1 "uắn"' },
  'delicious': { ipa: '/dɪˈlɪʃ.əs/', viPhonetic: 'đi-lí-shợs', tip: 'Nhấn âm 2 "lí", âm "sh" chu môi' },
  'convenient': { ipa: '/kənˈviː.ni.ənt/', viPhonetic: 'kơn-ví-ni-ừnt', tip: 'Nhấn âm 2 "ví", âm đuôi /nt/' },
  'friendship': { ipa: '/ˈfrend.ʃɪp/', viPhonetic: 'phrén-ship', tip: 'Nhấn âm 1 "phrén", âm "sh" chu môi' },
  'special': { ipa: '/ˈspeʃ.əl/', viPhonetic: 'spé-shồl', tip: 'Nhấn âm 1 "spé", âm "sh" rõ ràng' },
  'different': { ipa: '/ˈdɪf.ər.ənt/', viPhonetic: 'đí-phơ-rừnt', tip: 'Nhấn âm 1 "đí", âm đuôi /nt/' },
  'usually': { ipa: '/ˈjuː.ʒu.ə.li/', viPhonetic: 'iú-zhu-ơ-li', tip: 'Nhấn âm 1 "iú", âm "zh" rung lưỡi' },
  'always': { ipa: '/ˈɔːl.weɪz/', viPhonetic: 'ól-uêiz', tip: 'Nhấn âm 1 "ól", âm cuối /z/' },
  'sometimes': { ipa: '/ˈsʌm.taɪmz/', viPhonetic: 'sắm-taimz', tip: 'Nhấn âm 1 "sắm", âm cuối /z/' },
  'because': { ipa: '/bɪˈkɒz/', viPhonetic: 'bi-kóz', tip: 'Nhấn âm 2 "kóz", âm cuối /z/' },
  'although': { ipa: '/ɔːlˈðəʊ/', viPhonetic: 'ol-đôu', tip: 'Nhấn âm 2 "đôu", âm "th" tỏ' },
  'together': { ipa: '/təˈɡeð.ər/', viPhonetic: 'tơ-gé-đờ', tip: 'Nhấn âm 2 "gé", âm "th" kẹp lưỡi' },
  'morning': { ipa: '/ˈmɔː.nɪŋ/', viPhonetic: 'mó-ning', tip: 'Nhấn âm 1 "mó"' },
  'afternoon': { ipa: '/ˌɑːf.təˈnuːn/', viPhonetic: 'af-tơ-nú:n', tip: 'Nhấn âm 3 "nú:n"' },
  'evening': { ipa: '/ˈiːv.nɪŋ/', viPhonetic: 'í:v-ning', tip: 'Nhấn âm 1 "í:v", bật âm /v/' },
  'weekend': { ipa: '/ˌwiːkˈend/', viPhonetic: 'uík-énd', tip: 'Nhấn âm 2 "énd", bật nhẹ âm /d/' }
};

// Generate an algorithmic phonetic guide for words not explicitly listed
export function getWordPhoneticGuide(rawWord: string): WordPhoneticInfo {
  const word = rawWord.toLowerCase().replace(/[^a-z]/g, '');
  if (!word) {
    return { word: rawWord, ipa: '', viPhonetic: '', tip: 'Phát âm rõ ràng' };
  }

  // Exact match
  if (GRADE8_PHONETIC_DICT[word]) {
    return { word: rawWord, ...GRADE8_PHONETIC_DICT[word] };
  }

  // Stem check for plurals or -ed / -ing
  let stem = word;
  let suffixNote = '';
  if (word.endsWith('ing') && word.length > 5) {
    stem = word.slice(0, -3);
    suffixNote = ' (đuôi -ing đọc là "ing")';
  } else if (word.endsWith('ed') && word.length > 4) {
    stem = word.slice(0, -2);
    suffixNote = ' (đuôi -ed cần bật rõ /t/ hoặc /d/)';
  } else if (word.endsWith('es') && word.length > 4) {
    stem = word.slice(0, -2);
    suffixNote = ' (đuôi -es đọc là /ɪz/)';
  } else if (word.endsWith('s') && word.length > 3) {
    stem = word.slice(0, -1);
    suffixNote = ' (chú ý xì âm /s/ hoặc /z/ ở cuối)';
  }

  if (GRADE8_PHONETIC_DICT[stem]) {
    const base = GRADE8_PHONETIC_DICT[stem];
    return {
      word: rawWord,
      ipa: base.ipa,
      viPhonetic: base.viPhonetic + suffixNote,
      tip: base.tip + suffixNote
    };
  }

  // Algorithmic phonetics for standard English word
  const syllables = approximateSyllables(word);
  const approxVi = syllables.map((s, idx) => (idx === 0 ? s.toUpperCase() : s)).join('-');
  const endingSound = word.slice(-1);
  let tip = `Đọc to ${syllables.length} âm tiết, nhấn âm đầu (${syllables[0]})`;
  if (['s', 'x', 'z'].includes(endingSound)) {
    tip += ', chú ý bật rõ âm xì ở đuôi';
  } else if (['t', 'd', 'p', 'k'].includes(endingSound)) {
    tip += `, bật nhẹ âm đuôi /${endingSound}/`;
  }

  return {
    word: rawWord,
    ipa: `/${word}/`,
    viPhonetic: approxVi,
    tip
  };
}

function approximateSyllables(word: string): string[] {
  if (word.length <= 3) return [word];
  const matched = word.match(/[^aeiouy]*[aeiouy]+(?:[^aeiouy]*$|[^aeiouy](?=[^aeiouy]))?/gi);
  if (!matched || matched.length === 0) return [word];
  return matched;
}

export interface ProblemPhraseInfo {
  phrase: string;
  isPhrase: boolean;
  explanation: string;
  stepGuide: string;
  ipa: string;
  viPhonetic: string;
  words: Array<{
    word: string;
    ipa: string;
    viPhonetic: string;
    tip: string;
  }>;
}

export interface SpeechDiffAnalysis {
  isPassed: boolean;
  score: number;
  matchedWords: string[];
  problemWords: {
    word: string;
    ipa: string;
    viPhonetic: string;
    tip: string;
    issue: 'missing' | 'mispronounced';
  }[];
  problemPhrases?: ProblemPhraseInfo[];
  targetPhrase?: string;
  praise: string;
  feedback: string;
}

// Compare transcript with target sentence grounded strictly on speech-to-text words
export function analyzeSpeechDiff(targetSentence: string, spokenText: string): SpeechDiffAnalysis {
  const rawTargetWords = targetSentence.trim().split(/\s+/).filter(Boolean);
  const cleanTargetWords = targetSentence
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const cleanSpokenWords = spokenText
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  if (cleanSpokenWords.length === 0) {
    return {
      isPassed: false,
      score: 0,
      matchedWords: [],
      problemWords: [],
      problemPhrases: [],
      praise: "Hệ thống chưa thu được giọng đọc rõ ràng.",
      feedback: `[KẾT QUẢ]: ⚠️ CHƯA ĐẠT (0/100) — CHƯA THU ĐƯỢC GIỌNG NÓI

📢 THÔNG BÁO TỪ AI:
Hệ thống không nghe rõ hoặc chưa thu đủ dữ liệu âm thanh để xác định lỗi phát âm.

👉 HƯỚNG DẪN:
1. Nút "CÂU TIẾP THEO" chưa mở (cần đạt từ 70% trở lên để chuyển câu).
2. Em hãy kiểm tra lại microphone, nói to rõ ràng hơn.
3. Bấm "🔊 1. Nghe mẫu" (tốc độ 0.75x) để nghe lại câu, sau đó bấm "🔄 3. Bấm để Đọc lại câu này" để thử lại nhé!`
    };
  }

  const matchedIndices = new Set<number>();
  const usedSpokenIndices = new Set<number>();
  let matchScoreAccumulator = 0;

  cleanTargetWords.forEach((tWord, tIdx) => {
    // 1. Direct match
    const directIdx = cleanSpokenWords.findIndex((sWord, idx) => !usedSpokenIndices.has(idx) && sWord === tWord);
    if (directIdx !== -1) {
      usedSpokenIndices.add(directIdx);
      matchedIndices.add(tIdx);
      matchScoreAccumulator += 1.0;
      return;
    }

    // 2. High similarity / fuzzy match (Levenshtein distance <= 1 or common phonetics)
    const similarIdx = cleanSpokenWords.findIndex((sWord, idx) => {
      if (usedSpokenIndices.has(idx)) return false;
      if (Math.abs(sWord.length - tWord.length) > 2) return false;
      const dist = levenshteinDistance(sWord, tWord);
      return dist <= 1 || (dist <= 2 && tWord.length >= 6);
    });

    if (similarIdx !== -1) {
      usedSpokenIndices.add(similarIdx);
      matchedIndices.add(tIdx);
      matchScoreAccumulator += 0.8;
      return;
    }
  });

  const rawPercentage = (matchScoreAccumulator / Math.max(cleanTargetWords.length, 1)) * 100;
  const score = Math.min(100, Math.max(0, Math.round(rawPercentage)));
  const isPassed = score >= 70;

  const matchedWords = cleanTargetWords.filter((_, idx) => matchedIndices.has(idx));

  // Identify contiguous chunks of unmatched target words to form distinct PHRASES or single words
  const problemChunks: string[][] = [];
  let currentChunk: string[] = [];

  rawTargetWords.forEach((rawW, idx) => {
    if (!matchedIndices.has(idx)) {
      const cleanW = rawW.replace(/[^a-zA-Z0-9]/g, '');
      if (cleanW) currentChunk.push(cleanW);
    } else {
      if (currentChunk.length > 0) {
        problemChunks.push([...currentChunk]);
        currentChunk = [];
      }
    }
  });
  if (currentChunk.length > 0) {
    problemChunks.push([...currentChunk]);
  }

  // Convert chunks into ProblemPhraseInfo
  const problemPhrases: ProblemPhraseInfo[] = problemChunks.map((chunk) => {
    const isPhrase = chunk.length > 1;
    const phrase = chunk.join(' ');
    const words = chunk.map(w => {
      const guide = getWordPhoneticGuide(w);
      return {
        word: w,
        ipa: guide.ipa,
        viPhonetic: guide.viPhonetic,
        tip: guide.tip
      };
    });

    const ipa = words.map(w => w.ipa).filter(Boolean).join(' ');
    const viPhonetic = words.map(w => w.viPhonetic).filter(Boolean).join(' — ');

    let explanation = '';
    let stepGuide = '';

    if (isPhrase) {
      const firstWord = words[0];
      const secondWord = words[1] || words[0];
      explanation = `Cần lưu ý phát âm chuẩn âm trong từ "${firstWord.word}" (${firstWord.tip}) và nối nhịp nhàng sang từ "${secondWord.word}" (${secondWord.tip}).`;
      const wordSequence = words.map(w => `"${w.word}" (${w.ipa || w.viPhonetic})`).join(' → ');
      stepGuide = `Bước 1: Đọc chậm từng từ: ${wordSequence}.\nBước 2: Ghép lại thành cả cụm "${phrase}". Thầy đọc mẫu, em nghe và nói lại nhé.`;
    } else {
      const singleWord = words[0];
      explanation = singleWord ? `Chú ý phát âm rõ: ${singleWord.tip}.` : 'Phát âm to rõ từng âm tiết.';
      stepGuide = `Đọc chậm từ "${phrase}" (${ipa ? `${ipa} — ` : ''}${viPhonetic}), bật rõ âm đuôi. Thầy đọc mẫu, em nghe và nói lại nhé!`;
    }

    return {
      phrase,
      isPhrase,
      explanation,
      stepGuide,
      ipa,
      viPhonetic,
      words
    };
  });

  // Extract flat problem words for backwards compatibility
  const problemWords = problemPhrases.flatMap(p => p.words).slice(0, 4).map(w => ({
    word: w.word,
    ipa: w.ipa,
    viPhonetic: w.viPhonetic,
    tip: w.tip,
    issue: 'mispronounced' as const
  }));

  const primaryProblem = problemPhrases[0];
  const targetPhrase = primaryProblem?.phrase || problemWords[0]?.word || '';

  if (isPassed) {
    const goodExamples = matchedWords.slice(0, 4).map(w => `"${w}"`).join(', ');
    const praise = `🌟 Xuất sắc! Em đã phát âm to, rõ ràng và đạt yêu cầu (${score}/100)${goodExamples ? ` các từ: ${goodExamples}` : ''}!`;
    const feedback = `[KẾT QUẢ]: 🎉 ĐẠT YÊU CẦU (${score}/100) — ĐẠT CHUẨN ≥ 70%

🌟 NHẬN XÉT SÁT THỰC TẾ:
${praise}

✅ CÁC TỪ PHÁT ÂM TỐT: ${matchedWords.join(', ')}

💡 BƯỚC TIẾP THEO:
Nút "➡️ CÂU TIẾP THEO" đã được mở khóa! Em hãy tự bấm nút khi sẵn sàng chuyển sang câu mới nhé. (Hệ thống không tự động chuyển câu).`;

    return {
      isPassed: true,
      score,
      matchedWords,
      problemWords: [],
      problemPhrases: [],
      targetPhrase: '',
      praise,
      feedback
    };
  } else {
    // Specifically tailor AI teacher prompt according to pedagogical guidelines:
    let coreTeacherStatement = '';
    if (primaryProblem) {
      if (primaryProblem.isPhrase) {
        coreTeacherStatement = `Em cần cải thiện cụm **‘${primaryProblem.phrase}’**. Hãy đọc chậm từng từ, sau đó ghép thành cả cụm. Thầy đọc mẫu, em nghe và nói lại nhé.`;
      } else {
        coreTeacherStatement = `Em cần cải thiện từ **‘${primaryProblem.phrase}’**. Hãy đọc chậm từng âm tiết, chú ý bật rõ âm đuôi. Thầy đọc mẫu, em nghe và nói lại nhé.`;
      }
    } else {
      coreTeacherStatement = `Em hãy đọc to, rõ ràng từng từ trong câu mẫu. Thầy đọc mẫu, em nghe và nói lại nhé.`;
    }

    const phrasesDetailText = problemPhrases.map((p, idx) => {
      const header = p.isPhrase ? `🎯 Cụm từ cần sửa: "${p.phrase}"` : `🎯 Từ cần sửa: "${p.phrase}"`;
      const wordGuides = p.words.map(w => `  • "${w.word}" ${w.ipa ? `${w.ipa}` : ''} (Đọc: ${w.viPhonetic}) → ${w.tip}`).join('\n');
      return `${header}\n${wordGuides}\n👉 Hướng dẫn: ${p.stepGuide}`;
    }).join('\n\n');

    const feedback = `[KẾT QUẢ]: ⚠️ CHƯA ĐẠT (${score}/100) — DƯỚI 70%

📢 NHẬN XÉT TỪ THẦY CÔ:
${coreTeacherStatement}

🔍 CHI TIẾT CỤM TỪ / TỪ CẦN CẢI THIỆN:
${phrasesDetailText || '• Cần phát âm to, rõ từng từ và bật rõ âm đuôi.'}

📢 HƯỚNG DẪN THỰC HÀNH LẠI:
1. Nút "CÂU TIẾP THEO" chưa mở (cần đạt từ 70% trở lên để chuyển câu).
2. Em hãy bấm nghe phát âm mẫu chậm từng từ/cụm từ bên dưới.
3. Sau đó bấm "🔄 3. Bấm để Đọc lại câu này" để kiểm tra lại lần nữa nhé!`;

    return {
      isPassed: false,
      score,
      matchedWords,
      problemWords,
      problemPhrases,
      targetPhrase,
      praise: coreTeacherStatement,
      feedback
    };
  }
}

function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,     // deletion
          dp[i][j - 1] + 1,     // insertion
          dp[i - 1][j - 1] + 1  // substitution
        );
      }
    }
  }

  return dp[m][n];
}
