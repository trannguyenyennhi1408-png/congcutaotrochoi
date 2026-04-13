
// Base interface for common properties
interface BaseField {
  id: 'content' | 'audience' | 'format' | 'illustrationStyle';
  label: string;
  error: string;
  required: boolean;
}

export interface TextField extends BaseField {
  type: 'text';
  placeholder: string;
  multiline?: boolean;
}

export interface SelectField extends BaseField {
  type: 'select';
  options: { value: string; label: string }[];
}

export interface MultiSelectField extends BaseField {
  type: 'multiselect';
  options: { value: string; label: string; description?: string }[];
}

export type FormField = TextField | SelectField | MultiSelectField;

export const AUDIO_CONFIG = {
  feedbackTypes: [
    { value: 'fun', label: 'Vui nhộn (Tiếng cười, vỗ tay)' },
    { value: 'epic', label: 'Hoành tráng (Pháo hoa, nhạc chiến thắng)' },
    { value: 'relaxing', label: 'Nhẹ nhàng (Tiếng "ting" tinh tế)' },
    { value: 'cartoon', label: 'Hoạt hình (Âm thanh Boing, Whiz)' },
  ],
  musicStyles: [
    { value: 'none', label: 'Không nhạc nền' },
    { value: 'suspense', label: 'Hồi hộp (Kịch tính, tăng dần)' },
    { value: 'energetic', label: 'Năng động (Nhịp điệu nhanh)' },
    { value: 'lofi', label: 'Lo-fi thư giãn (Tập trung)' },
    { value: 'adventure', label: 'Phiêu lưu (Hào hùng)' },
  ]
};

export const FORM_FIELDS: FormField[] = [
  {
    type: 'text',
    id: 'content',
    label: 'Chủ đề Giảng Dạy',
    placeholder: 'Ví dụ: Ôn tập từ vựng tiếng Anh chủ đề động vật',
    error: 'Thầy/Cô vui lòng nhập nội dung hoặc mục tiêu của trò chơi.',
    required: true,
  },
  {
    type: 'select',
    id: 'audience',
    label: 'Đối tượng người chơi',
    error: 'Thầy/Cô vui lòng chọn đối tượng người chơi.',
    required: true,
    options: [
      { value: 'trẻ em từ 0 - 2 tuổi (Nhà trẻ)', label: '0 - 2 tuổi (Nhà trẻ)' },
      { value: 'trẻ em từ 3 - 5 tuổi (Mẫu giáo)', label: '3 - 5 tuổi (Mẫu giáo)' },
      { value: 'học sinh từ 6 - 10 tuổi (Tiểu học)', label: '6 - 10 tuổi (Tiểu học)' },
      { value: 'học sinh từ 11 - 15 tuổi (THCS)', label: '11 - 15 tuổi (THCS)' },
      { value: 'học sinh từ 16 - 18 tuổi (THPT)', label: '16 - 18 tuổi (THPT)' },
      { value: 'sinh viên / người lớn', label: 'Sinh viên / Người lớn' },
      { value: 'người chơi trên 22 tuổi', label: 'Trên 22 tuổi (Người đi làm/Khác)' },
    ],
  },
  {
    type: 'multiselect',
    id: 'format',
    label: 'Kho 100 Trò Chơi (Chọn 3-5 dạng để kết hợp)',
    error: 'Thầy/Cô vui lòng chọn ít nhất một dạng trò chơi.',
    required: true,
    options: [
      // --- NHÓM 1: WEBCAM & AI MAGIC (8) ---
      { value: 'Magic Hand Random Caller', label: '✨ Webcam Phép Thuật', description: 'AI nhận diện tay để gọi tên ngẫu nhiên.' },
      { value: 'Hand Gesture Quiz', label: '🖐️ Trắc nghiệm cử chỉ', description: 'Giơ ngón tay A, B, C để chọn đáp án.' },
      { value: 'Head Movement Navigator', label: '💆 Điều khiển bằng đầu', description: 'Nghiêng đầu trái/phải để di chuyển.' },
      { value: 'AI Face Filter Story', label: '🎭 Biến hình nhân vật', description: 'Gắn filter AI vào mặt để kể chuyện.' },
      { value: 'Virtual Background Quest', label: '🖼️ Truy tìm phông nền', description: 'Tìm đồ vật thực tế khớp với phông ảo.' },
      { value: 'Object Recognition Hunt', label: '🔍 AI nhận diện đồ vật', description: 'Giơ đồ vật thật trước cam để giải đố.' },
      { value: 'Pose Tracking Exercise', label: '🧘 Tạo dáng kiến thức', description: 'Tạo tư thế đúng để mở khóa câu hỏi.' },
      { value: 'Voice Command Battle', label: '🗣️ Khẩu lệnh phép thuật', description: 'Dùng giọng nói để thi triển kỹ năng.' },

      // --- NHÓM 2: GAME SHOW VIỆT NAM (14) ---
      { value: 'VNM Show: Vua Tiếng Việt', label: '👑 Vua Tiếng Việt', description: 'Sắp xếp chữ, giải đố phong ba bão táp.' },
      { value: 'VNM Show: Rung chuông vàng', label: '🔔 Rung chuông vàng', description: 'Sàn đấu loại trực tiếp kịch tính.' },
      { value: 'VNM Show: Olympia', label: '⛰️ Đường lên đỉnh Olympia', description: 'Vượt chướng ngại vật, về đích tri thức.' },
      { value: 'VNM Show: Nhanh như chớp', label: '⚡ Nhanh như chớp nhí', description: 'Trả lời liên tiếp 10 câu để thắng.' },
      { value: 'VNM Show: Ai là triệu phú', label: '💎 Ai là triệu phú', description: 'Hỏi đáp bậc thang kèm quyền trợ giúp.' },
      { value: 'VNM Show: Đuổi hình bắt chữ', label: '🖼️ Đuổi hình bắt chữ', description: 'Giải mã hình vẽ ẩn dụ cực xoắn não.' },
      { value: 'VNM Show: Chiếc nón kỳ diệu', label: '🎡 Chiếc nón kỳ diệu', description: 'Quay ô may mắn và đoán ô chữ.' },
      { value: 'VNM Show: Chung sức', label: '🤝 Chung sức (Family Feud)', description: 'Đoán ý kiến số đông về chủ đề học.' },
      { value: 'VNM Show: Hãy chọn giá đúng', label: '💰 Hãy chọn giá đúng', description: 'Ước lượng giá trị/số liệu kiến thức.' },
      { value: 'VNM Show: Siêu trí tuệ', label: '🧠 Siêu trí tuệ Việt', description: 'Thử thách ghi nhớ và tư duy siêu cấp.' },
      { value: 'VNM Show: Ký ức vui vẻ', label: '📺 Ký ức vui vẻ', description: 'Khám phá lịch sử qua đồ vật cũ.' },
      { value: 'VNM Show: Ơn giời cậu đây rồi', label: '🎭 Ơn giời kiến thức đây rồi', description: 'Xử lý tình huống sư phạm bất ngờ.' },
      { value: 'VNM Show: Gương mặt thân quen', label: '🎭 Gương mặt tri thức', description: 'Hóa thân thành các vĩ nhân lịch sử.' },
      { value: 'VNM Show: Thử thách trốn thoát', label: '🏃 Trốn thoát show', description: 'Chạy đua giải đố trong thời gian thực.' },

      // --- NHÓM 3: DÂN GIAN VIỆT NAM (12) ---
      { value: 'VNM Folk: Ô ăn quan', label: '🍱 Ô ăn quan chiến thuật', description: 'Tính toán rải sỏi để thu thập điểm.' },
      { value: 'VNM Folk: Cướp cờ', label: '🚩 Cướp cờ tri thức', description: 'Tranh giành đáp án đúng về đội mình.' },
      { value: 'VNM Folk: Nhảy bao bố', label: '🥡 Nhảy bao bố giải đố', description: 'Vượt chướng ngại vật đến trạm câu hỏi.' },
      { value: 'VNM Folk: Đèn lồng giải đố', label: '🏮 Hội rằm Trung thu', description: 'Giải đố ẩn trong các lồng đèn lung linh.' },
      { value: 'VNM Folk: Rồng rắn lên mây', label: '🐉 Rồng rắn tri thức', description: 'Hỏi đáp để bảo vệ đuôi rồng.' },
      { value: 'VNM Folk: Bịt mắt bắt dê', label: '🙈 Bịt mắt bắt đáp án', description: 'Dùng thính giác để chọn đúng thẻ bài.' },
      { value: 'VNM Folk: Kéo co từ vựng', label: '🤝 Kéo co ngôn ngữ', description: 'Thi đấu đồng đội bằng sức mạnh từ vựng.' },
      { value: 'VNM Folk: Oẳn tù tì logic', label: '✌️ Oẳn tù tì học thuật', description: 'Thắng oẳn tù tì để giành quyền trả lời.' },
      { value: 'VNM Folk: Chuyền hoa', label: '🌸 Chuyền hoa tri thức', description: 'Nhạc dừng, người cầm hoa giải đố.' },
      { value: 'VNM Folk: Thả đỉa ba ba', label: '🐊 Thả đỉa học thuật', description: 'Tránh "đỉa" để về vùng an toàn tri thức.' },
      { value: 'VNM Folk: Nhảy dây toán học', label: '🧶 Nhảy dây đếm số', description: 'Kết hợp vận động và tính nhẩm nhanh.' },
      { value: 'VNM Folk: Đánh chuyền', label: '🎋 Đánh chuyền chữ cái', description: 'Khéo léo nhặt chữ để ghép từ vựng.' },

      // --- NHÓM 4: SIÊU PHẨM 3D & KHÔNG GIAN (10) ---
      { value: '3D Puzzle Adventure', label: '💎 3D Puzzle Explore', description: 'Lắp ghép mô hình 3D trong không gian.' },
      { value: '3D Racing Simulation', label: '🏎️ 3D Racing Speed', description: 'Đua xe vượt qua các cổng kiến thức.' },
      { value: '3D Escape Room', label: '🚪 3D Escape Room', description: 'Tìm manh mối ẩn trong phòng 3D ảo.' },
      { value: '3D Virtual Museum', label: '🏛️ Bảo tàng ảo 360', description: 'Tham quan và giải đố tại các bảo tàng.' },
      { value: '3D Space Station', label: '🛰️ Trạm vũ trụ ISS', description: 'Trải nghiệm không trọng lực và khoa học.' },
      { value: '3D Underwater Lab', label: '🌊 Phòng thí nghiệm đáy biển', description: 'Khám phá đại dương và sinh vật biển.' },
      { value: '3D Jungle Survival', label: '🌴 Sinh tồn rừng xanh', description: 'Vận dụng kiến thức tự nhiên để sống sót.' },
      { value: '3D Mars Colony', label: '🚀 Thuộc địa Sao Hỏa', description: 'Xây dựng căn cứ bằng kiến thức vật lý.' },
      { value: '3D Human Body Tour', label: '🧬 Du hành trong cơ thể', description: 'Đi sâu vào mạch máu và các cơ quan.' },
      { value: '3D Ancient Citadel', label: '🏰 Kinh thành Huế cổ', description: 'Ngược dòng lịch sử về cung đình xưa.' },

      // --- NHÓM 5: PHIÊU LƯU & NHẬP VAI RPG (11) ---
      { value: 'RPG Quest: Hero Journey', label: '⚔️ Hành trình anh hùng', description: 'Đánh quái, luyện level qua bài tập.' },
      { value: 'Pirate Treasure Hunt', label: '🏴‍☠️ Săn kho báu hải tặc', description: 'Dùng bản đồ và tọa độ để tìm vàng.' },
      { value: 'Detective Mystery Case', label: '🕵️ Thám tử Sherlock', description: 'Phân tích chứng cứ giải mã vụ án.' },
      { value: 'Dragon Slayer Math', label: '🐉 Dũng sĩ diệt rồng', description: 'Dùng phép toán để tấn công rồng.' },
      { value: 'Wizard Academy', label: '🧙 Học viện Hogwarts', description: 'Học phép thuật thông qua các môn học.' },
      { value: 'Cyberpunk Hackathon', label: '🌆 Hacker tương lai', description: 'Giải mã hệ thống bằng kiến thức IT.' },
      { value: 'Samurai Code', label: '⚔️ Đạo nghĩa Samurai', description: 'Rèn luyện đức tính và tri thức võ sĩ.' },
      { value: 'Minecraft Sandbox', label: '⛏️ Minecraft Education', description: 'Xây dựng thế giới từ các khối tri thức.' },
      { value: 'Roblox Obby Challenge', label: '🏃 Roblox Obby Style', description: 'Vượt chướng ngại vật Parkour cực khó.' },
      { value: 'Civilization Builder', label: '🏛️ Xây dựng đế chế', description: 'Phát triển văn minh qua các thời kỳ.' },
      { value: 'Age of Empires', label: '🛡️ Đế chế lịch sử', description: 'Chiến thuật điều quân và quản lý tài nguyên.' },

      // --- NHÓM 6: HÀNH ĐỘNG & ARCADE (10) ---
      { value: 'Pac-man Knowledge', label: '🟡 Pac-man Style', description: 'Ăn đáp án đúng, tránh quái vật sai.' },
      { value: 'Fruit Ninja Vocab', label: '🍎 Fruit Ninja Chém chữ', description: 'Chém các từ vựng đúng xuất hiện.' },
      { value: 'Temple Run Escape', label: '🗿 Temple Run Tri thức', description: 'Chạy trốn quái vật cổ xưa.' },
      { value: 'Angry Birds Physics', label: '🐦 Angry Birds Vật lý', description: 'Tính góc bắn để phá hủy mục tiêu.' },
      { value: 'Super Mario Level', label: '🍄 Super Mario Class', description: 'Vượt màn chơi cổ điển giải cứu công chúa.' },
      { value: 'Tetris Block Quiz', label: '🧱 Tetris Xếp gạch', description: 'Ghép các khối kiến thức khớp nhau.' },
      { value: 'Space Invaders', label: '👾 Bắn quái không gian', description: 'Tiêu diệt các đáp án sai rơi xuống.' },
      { value: 'Flappy Bird Reflex', label: '🐦 Flappy Bird Kiến thức', description: 'Bay qua các khe hở chứa câu hỏi.' },
      { value: 'Sonic Speed Run', label: '🦔 Sonic Speed Test', description: 'Thu thập nhẫn kiến thức ở tốc độ cao.' },
      { value: 'Street Fighter Debate', label: '🥊 Đối kháng tri thức', description: 'So tài 1-1 bằng các lập luận logic.' },

      // --- NHÓM 7: THỂ THAO & VẬN ĐỘNG (9) ---
      { value: 'Soccer Penalty', label: '⚽ Sút phạt đền tri thức', description: 'Chọn góc sút tương ứng với đáp án.' },
      { value: 'Basketball Shootout', label: '🏀 Ném bóng rổ trí tuệ', description: 'Ném bóng vào rổ chứa kết quả đúng.' },
      { value: 'Archery Master', label: '🏹 Xạ thủ cung tên', description: 'Bắn tên vào hồng tâm chứa từ khóa.' },
      { value: 'Olympic Track', label: '🏃 Điền kinh tri thức', description: 'Chạy nhanh về đích bằng cách trả lời.' },
      { value: 'Table Tennis Rally', label: '🏓 Bóng bàn đối đáp', description: 'Đánh trả các câu hỏi của đối thủ.' },
      { value: 'Bowling Math', label: '🎳 Bowling toán học', description: 'Ném đổ các chai pin mang số hiệu đúng.' },
      { value: 'Golf Logic', label: '⛳ Golf tri thức', description: 'Đưa bóng vào lỗ qua các địa hình khó.' },
      { value: 'Yoga Pose Learning', label: '🧘 Yoga và sức khỏe', description: 'Học về cơ thể qua các tư thế Yoga.' },
      { value: 'Dance Rhythm', label: '💃 Vũ điệu tri thức', description: 'Nhảy theo nhịp điệu của các con số.' },

      // --- NHÓM 8: TRÍ TUỆ & BOARD GAME (12) ---
      { value: 'Pixel Art Mystery', label: '🎨 Tranh Pixel bí ẩn', description: 'Tô màu theo mã để lộ tranh ẩn.' },
      { value: 'Wordle Vocabulary', label: '📝 Wordle Đoán từ', description: 'Đoán từ bí mật trong 6 lượt.' },
      { value: 'Memory Match Card', label: '🃏 Lật bài ghi nhớ', description: 'Tìm cặp hình ảnh/từ vựng giống nhau.' },
      { value: 'Escape Room Logic', label: '🚪 Mật thất Escape', description: 'Giải mã chuỗi câu đố để thoát ra.' },
      { value: 'Sudoku Numbers', label: '🔢 Sudoku logic số', description: 'Điền số vào ô trống theo quy luật.' },
      { value: 'Crossword Puzzle', label: '🧩 Giải ô chữ cổ điển', description: 'Điền chữ vào hàng ngang, hàng dọc.' },
      { value: 'Scrabble Build', label: '🔠 Scrabble xếp chữ', description: 'Tạo từ vựng có điểm số cao nhất.' },
      { value: 'Chess Strategy', label: '♟️ Cờ vua chiến thuật', description: 'Học tư duy logic qua các quân cờ.' },
      { value: 'Monopoly Economic', label: '💰 Cờ tỷ phú kinh tế', description: 'Quản lý tài chính và đầu tư.' },
      { value: 'Catan Resource', label: '🏗️ Catan xây dựng đảo', description: 'Trao đổi tài nguyên và phát triển.' },
      { value: 'Werewolf Deduction', label: '🐺 Ma sói tri thức', description: 'Biện luận tìm ra "sói" trong lớp.' },
      { value: 'Among Us Sabotage', label: '🚀 Among Us Tri thức', description: 'Làm nhiệm vụ và tìm kẻ giả mạo.' },

      // --- NHÓM 9: QUẢN LÝ & MÔ PHỎNG (7) ---
      { value: 'Zoo Tycoon', label: '🦁 Quản lý vườn thú', description: 'Chăm sóc động vật và học sinh học.' },
      { value: 'Hospital Tycoon', label: '🏥 Quản lý bệnh viện', description: 'Chữa trị bệnh nhân và học y học.' },
      { value: 'Farm Life Simulator', label: '🧑‍🌾 Nông trại vui vẻ', description: 'Trồng trọt, chăn nuôi và kinh doanh.' },
      { value: 'Airline Manager', label: '✈️ Quản lý hàng không', description: 'Học địa lý qua các đường bay quốc tế.' },
      { value: 'Theme Park Eng', label: '🎢 Công viên giải trí', description: 'Thiết kế tàu lượn bằng vật lý.' },
      { value: 'Fashion Creative', label: '👗 Thiết kế thời trang', description: 'Sáng tạo trang phục theo chủ đề.' },
      { value: 'MasterChef Chemistry', label: '🍳 Vua đầu bếp hóa học', description: 'Nấu ăn dựa trên phản ứng hóa học.' },

      // --- NHÓM 10: CHUYÊN SÂU & XÃ HỘI (7) ---
      { value: 'Lab Simulator', label: '🧪 Phòng Lab ảo', description: 'Thí nghiệm hóa lý an toàn tuyệt đối.' },
      { value: 'Time Machine', label: '⏳ Cỗ máy thời gian', description: 'Du hành về các sự kiện lịch sử lớn.' },
      { value: 'Galaxy Explorer', label: '🌌 Khám phá ngân hà', description: 'Tìm hiểu các hành tinh và vì sao.' },
      { value: 'Language Town', label: '🏙️ Thị trấn ngôn ngữ', description: 'Giao tiếp 100% bằng ngoại ngữ.' },
      { value: 'Stock Trader', label: '📈 Sàn chứng khoán', description: 'Học toán tài chính qua đầu tư ảo.' },
      { value: 'Fake News Checker', label: '📰 Kiểm định tin tức', description: 'Rèn luyện tư duy phản biện.' },
      { value: 'Global Summit', label: '🌍 Hội nghị thượng đỉnh', description: 'Nhập vai đại sứ giải quyết vấn đề cầu.' }
    ],
  },
  {
    type: 'select',
    id: 'illustrationStyle',
    label: 'Phong cách hình ảnh minh họa (Tùy chọn)',
    error: '',
    required: false,
    options: [
      { value: '', label: 'Tự do / Mặc định (Để AI tự chọn)' },
      { value: '3D Pixar/Disney (Lung linh, dễ thương)', label: '3D Pixar/Disney (Lung linh)' },
      { value: 'Unreal Engine 5 (Siêu thực, điện ảnh)', label: 'Unreal Engine 5 (Siêu thực)' },
      { value: 'Studio Ghibli (Nghệ thuật, mộng mơ)', label: 'Studio Ghibli (Mộng mơ)' },
      { value: 'Cyberpunk Neon (Hiện đại, công nghệ)', label: 'Cyberpunk (Công nghệ cao)' },
      { value: '8-bit Retro Pixel (Cổ điển)', label: '8-bit Pixel Art (Hoài cổ)' },
      { value: 'Tranh Đông Hồ / Dân gian Việt Nam', label: 'Dân gian Việt Nam (Đông Hồ)' },
      { value: 'Vector Flat 2.0 (Sạch sẽ, hiện đại)', label: 'Vector Flat (Chuyên nghiệp)' },
      { value: 'Comic/Manga (Truyện tranh)', label: 'Comic/Manga Style' },
      { value: 'Paper Cut-out (Cắt dán giấy)', label: 'Paper Cut (Thủ công nghệ thuật)' }
    ],
  },
];

export const IMPROVEMENT_SUGGESTIONS = [
  {
    title: 'Thêm cốt truyện hấp dẫn',
    description: 'Gắn bài học vào một hành trình giải cứu thế giới hoặc khám phá vùng đất mới.',
  },
  {
    title: 'Tăng tính cạnh tranh',
    description: 'Yêu cầu hệ thống bảng xếp hạng thời gian thực và huy hiệu vinh danh.',
  },
  {
    title: 'Cá nhân hóa nhân vật',
    description: 'Yêu cầu AI cho phép học sinh chọn trang phục hoặc kỹ năng đặc biệt.',
  },
  {
    title: 'Tối ưu hóa phản hồi',
    description: 'Yêu cầu các câu khích lệ thay đổi linh hoạt theo từng cấp độ hoàn thành.',
  }
];
