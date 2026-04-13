
import React, { useState, useCallback } from 'react';
import { GoogleGenAI } from "@google/genai";
import InputGroup from './components/InputGroup';
import SelectGroup from './components/SelectGroup';
import MultiSelectGroup from './components/MultiSelectGroup';
import PromptOutput from './components/PromptOutput';
import { FORM_FIELDS, AUDIO_CONFIG } from './constants';
import type { FormField } from './constants';
import SparklesIcon from './components/icons/SparklesIcon';

type FormState = {
  content: string;
  audience: string;
  teacherQuestions: string;
  textbookContext: string;
  topicInput: string;
  format: string[];
  illustrationStyle: string;
  soundType: string;
  musicStyle: string;
};

type ErrorState = Partial<Record<FormField['id'], string>>;

const App: React.FC = () => {
  const initialFormState: FormState = {
    content: '',
    audience: '',
    teacherQuestions: '',
    textbookContext: '',
    topicInput: '',
    format: [],
    illustrationStyle: '',
    soundType: 'relaxing',
    musicStyle: 'energetic',
  };

  const [formState, setFormState] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<ErrorState>({});
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isSuggesting, setIsSuggesting] = useState<boolean>(false);
  const [addSound, setAddSound] = useState<boolean>(false);
  const [addPersonalization, setAddPersonalization] = useState<boolean>(false);
  const [addTimer, setAddTimer] = useState<boolean>(false);
  const [timerDuration, setTimerDuration] = useState<string>('15');
  
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    if (value) {
      setErrors((prevErrors) => {
        const newErrors = { ...prevErrors };
        delete newErrors[name as FormField['id']];
        return newErrors;
      });
    }
  }, []);
  
  const handleMultiSelectChange = useCallback((name: FormField['id'], selectedValues: string[]) => {
    setFormState((prevState) => ({
      ...prevState,
      [name]: selectedValues,
    }));
    if (selectedValues.length > 0) {
      setErrors((prevErrors) => {
        const newErrors = { ...prevErrors };
        delete newErrors[name as FormField['id']];
        return newErrors;
      });
    }
  }, []);

  const validateForm = (): boolean => {
    const newErrors: ErrorState = {};
    let isValid = true;

    FORM_FIELDS.forEach((field) => {
      if (!(field.id in formState)) return;
      
      const value = formState[field.id as keyof FormState];
      if (field.required) {
          let isEmpty = false;
          if (Array.isArray(value)) {
              isEmpty = value.length === 0;
          } else if (typeof value === 'string') {
              isEmpty = !value.trim();
          }

          if (isEmpty) {
              newErrors[field.id] = field.error;
              isValid = false;
          }
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleAutoGenerateContent = async () => {
    if (!formState.content) {
        alert("Vui lòng điền 'Chủ đề Giảng Dạy' (Mục 1) trước để AI có cơ sở gợi ý nội dung.");
        const contentInput = document.getElementById('content');
        if (contentInput) contentInput.focus();
        return;
    }

    setIsSuggesting(true);
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const prompt = `Đóng vai một giáo viên giỏi soạn giáo án.
        Dựa trên mục tiêu bài học: "${formState.content}"
        Dành cho đối tượng: "${formState.audience || 'Học sinh'}"
        
        Hãy soạn thảo nhanh 5-10 câu hỏi/thử thách ngắn gọn, đa dạng loại hình kèm đáp án đúng.
        Chỉ trả về danh sách nội dung, trình bày rõ ràng, không cần lời chào.`;

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
        });

        if (response.text) {
            setFormState(prev => ({
                ...prev,
                topicInput: response.text
            }));
        }
    } catch (error) {
        console.error("Error:", error);
        alert("AI bận, thử lại sau.");
    } finally {
        setIsSuggesting(false);
    }
  };

  const handleGeneratePrompt = async () => {
    if (validateForm()) {
      setIsGenerating(true);
      setGeneratedPrompt('');

      const { content, audience, teacherQuestions, textbookContext, topicInput, format, illustrationStyle, soundType, musicStyle } = formState;

      let dataDescription = "";
      if (teacherQuestions.trim()) dataDescription += `\n--- DỮ LIỆU CÂU HỎI GỐC (BẮT BUỘC GIỮ NGUYÊN 100%): ---\n${teacherQuestions.trim()}\n`;
      if (textbookContext.trim()) dataDescription += `\n--- NỘI DUNG SGK/TÀI LIỆU (BẮT BUỘC GIỮ NGUYÊN 100%): ---\n${textbookContext.trim()}\n`;
      if (topicInput.trim()) dataDescription += `\n--- NỘI DUNG GỢI Ý BỔ SUNG: ---\n${topicInput.trim()}\n`;

      const styleRequest = illustrationStyle ? `phong cách ${illustrationStyle}` : 'đồ họa 3D hiện đại, màu sắc tươi sáng, an toàn sư phạm';

      let audioPrompt = "Phù hợp bối cảnh.";
      if (addSound) {
        const feedbackLabel = AUDIO_CONFIG.feedbackTypes.find(t => t.value === soundType)?.label || soundType;
        const musicLabel = AUDIO_CONFIG.musicStyles.find(m => m.value === musicStyle)?.label || musicStyle;
        audioPrompt = `Âm thanh phản hồi kiểu ${feedbackLabel}. Nhạc nền theo phong cách ${musicLabel}. Khi đúng: Hiệu ứng rộn ràng. Khi sai: Âm thanh nhẹ nhàng.`;
      }

      const basePromptStructure = `Thiết kế một CHUỖI LIÊN HOÀN TRÒ CHƠI HỌC TẬP (Game Chain) cho chủ đề ${content}, dành cho ${audience}. 
Đặc biệt, chuỗi liên hoàn này phải là sự kết hợp bắc cầu nhuần nhuyễn giữa: ${format.join(' >> nối tiếp >> ')}. 
Giao diện đồng nhất theo ${styleRequest}.
Âm thanh & Nhạc nền: ${audioPrompt}
Tiện ích: ${addTimer ? `Đếm ngược ${timerDuration}s từng chặng, ` : ''}${addPersonalization ? 'Avatar linh vật xuyên suốt chuỗi game, ' : ''}Bảng xếp hạng tổng hợp.`;

      const metaPromptText = `Bạn là Chuyên gia thiết kế trò chơi giáo dục (Educational Game Designer) và Kỹ sư Prompt hàng đầu. Nhiệm vụ của bạn là soạn một PROMPT CHI TIẾT để tạo ra một hệ thống game liên hoàn.

--- CẤU HÌNH LIÊN HOÀN ---
${basePromptStructure}

--- YÊU CẦU CỐT LÕI (BẮT BUỘC) ---
1. TÍNH LIÊN HOÀN (CONTINUITY): Không được thiết kế các game riêng lẻ. Bạn phải tạo ra một dòng chảy trải nghiệm (UX Flow) nơi mà kết thúc của game này là khởi đầu của game kia. Các định dạng game ${format.join(', ')} phải đóng vai trò là các "vòng thi" hoặc "trạm dừng" trong một hành trình lớn. Giải thích rõ cơ chế chuyển giao giữa các định dạng này.
2. BẢO TOÀN DỮ LIỆU 100%: Sử dụng TOÀN BỘ nội dung câu hỏi từ phần "CÂU HỎI GỐC" và "NỘI DUNG SGK" bên dưới. Không lược bỏ, không tóm tắt bất kỳ ý nào. Phải phân bổ toàn bộ nội dung này vào các chặng trong chuỗi liên hoàn game.

--- DỮ LIỆU ĐẦU VÀO ---
${dataDescription}

--- YÊU CẦU ĐẦU RA ---
1. KHÔNG LỜI CHÀO, KHÔNG DẪN GIẢI.
2. BẮT ĐẦU BẰNG: "Thiết kế chuỗi liên hoàn game học tập: [Tên chuỗi hành trình]".
3. CHỈ TRẢ VỀ NỘI DUNG PROMPT.
4. Mô tả kịch bản LIÊN HOÀN hấp dẫn: Chia thành từng chặng tương ứng với các định dạng game đã chọn. Mô tả cách học sinh vượt qua từng chặng để tiến tới đích cuối cùng.
5. Chú trọng thẩm mỹ UI/UX xuyên suốt.
6. Liệt kê TOÀN BỘ các thử thách/câu hỏi từ dữ liệu gốc trong các phần chặng game.
7. Negative prompt ở cuối.
8. Trả về TIẾNG VIỆT hoàn toàn.`;

      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: metaPromptText,
        });
        setGeneratedPrompt(response.text || '');
      } catch (error) {
        console.error("Error:", error);
        setGeneratedPrompt("Lỗi kết nối AI. Thầy/Cô vui lòng thử lại sau.");
      } finally {
        setIsGenerating(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-slate-50/50">
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-200/20 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-200/20 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl w-full mx-auto relative z-10">
        <header className="text-center mb-16 animate-fade-in-down">
            <div className="space-y-6">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-indigo-950 leading-tight">
                    Siêu App Tạo Prompt Trò Chơi Học Tập
                </h1>
                <div className="flex flex-col items-center space-y-4">
                    <div className="h-1 w-24 bg-indigo-600 rounded-full"></div>
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-indigo-700 leading-tight">
                        Mr Đông - AI Trainer
                    </h2>
                    <p className="text-[11px] font-black text-indigo-400 uppercase tracking-[0.4em]">Kho dữ liệu 100+ trò chơi tương tác liên hoàn</p>
                </div>
            </div>
        </header>

        <main className="bg-white/90 backdrop-blur-3xl p-6 sm:p-10 rounded-[3rem] shadow-[0_40px_100px_rgba(79,70,229,0.08)] border border-white ring-1 ring-black/[0.02]">
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {FORM_FIELDS.map((field) => {
                if (field.id === 'content' || field.id === 'audience') {
                  if (field.type === 'select') {
                    return (
                      <SelectGroup
                        key={field.id}
                        id={field.id}
                        label={field.label}
                        value={formState[field.id as keyof FormState] as string}
                        onChange={handleInputChange}
                        error={errors[field.id]}
                        required={field.required}
                        options={field.options}
                      />
                    );
                  } else if (field.type === 'text') {
                    return (
                      <InputGroup
                        key={field.id}
                        id={field.id}
                        label={field.label}
                        placeholder={field.placeholder}
                        value={formState[field.id as keyof FormState] as string}
                        onChange={handleInputChange}
                        error={errors[field.id]}
                        required={field.required}
                      />
                    );
                  }
                }
                return null;
              })}
            </div>

            <div className="space-y-6">
                <label className="block text-sm font-black text-indigo-900 uppercase tracking-widest flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse"></div>
                    🚀 NỘI DUNG BÀI HỌC (GIỮ NGUYÊN 100% NỘI DUNG NHẬP VÀO)
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-b from-blue-50/30 to-white p-6 rounded-[2.5rem] border border-blue-100/50 shadow-sm flex flex-col group hover:shadow-md transition-all">
                        <label className="block text-[10px] font-black text-blue-700 mb-3 uppercase tracking-wider">1. Câu hỏi của Giáo Viên (Giữ 100%)</label>
                        <textarea
                            name="teacherQuestions"
                            value={formState.teacherQuestions}
                            onChange={handleInputChange}
                            placeholder="Dán câu hỏi của bạn vào đây..."
                            className="w-full p-4 text-sm border-0 rounded-2xl focus:ring-1 focus:ring-blue-400 bg-white/70 resize-none flex-grow placeholder:text-blue-300"
                        />
                    </div>

                    <div className="bg-gradient-to-b from-emerald-50/30 to-white p-6 rounded-[2.5rem] border border-emerald-100/50 shadow-sm flex flex-col group hover:shadow-md transition-all">
                        <label className="block text-[10px] font-black text-emerald-700 mb-3 uppercase tracking-wider">2. Đoạn văn SGK / Tài liệu (Giữ 100%)</label>
                        <textarea
                            name="textbookContext"
                            value={formState.textbookContext}
                            onChange={handleInputChange}
                            placeholder="Copy nội dung bài học vào đây..."
                            className="w-full p-4 text-sm border-0 rounded-2xl focus:ring-1 focus:ring-emerald-400 bg-white/70 resize-none flex-grow placeholder:text-emerald-300"
                        />
                    </div>

                    <div className="bg-gradient-to-b from-amber-50/30 to-white p-6 rounded-[2.5rem] border border-amber-100/50 shadow-sm flex flex-col group hover:shadow-md transition-all relative">
                        <div className="flex justify-between items-center mb-3">
                            <label className="block text-[10px] font-black text-amber-700 uppercase tracking-wider">3. Gợi ý bổ sung từ AI</label>
                            <button 
                                onClick={handleAutoGenerateContent}
                                disabled={isSuggesting}
                                className="text-[9px] px-3 py-1.5 bg-amber-600 text-white rounded-full font-black hover:bg-amber-700 disabled:opacity-50 transition-all shadow-sm active:scale-95 flex items-center gap-1"
                            >
                                {isSuggesting ? (
                                    <div className="w-2 h-2 border-2 border-white border-t-transparent animate-spin rounded-full"></div>
                                ) : '✨ GỢI Ý'}
                            </button>
                        </div>
                        <textarea
                            name="topicInput"
                            value={formState.topicInput}
                            onChange={handleInputChange}
                            placeholder="AI soạn nội dung bổ sung..."
                            className="w-full p-4 text-sm border-0 rounded-2xl focus:ring-1 focus:ring-amber-400 bg-white/70 resize-none flex-grow placeholder:text-amber-300"
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-8">
                {FORM_FIELDS.map((field) => {
                if (field.id === 'format' || field.id === 'illustrationStyle') {
                  if (field.type === 'select') {
                      return (
                      <SelectGroup
                          key={field.id}
                          id={field.id}
                          label={field.label}
                          value={formState[field.id as keyof FormState] as string}
                          onChange={handleInputChange}
                          error={errors[field.id]}
                          required={field.required}
                          options={field.options}
                      />
                      );
                  } else if (field.type === 'multiselect') {
                      return (
                      <MultiSelectGroup
                          key={field.id}
                          id={field.id}
                          label={field.label}
                          selectedOptions={formState[field.id as keyof FormState] as string[]}
                          onChange={handleMultiSelectChange}
                          options={field.options}
                          required={field.required}
                          error={errors[field.id]}
                      />
                      );
                  }
                }
                return null;
                })}
            </div>
          </div>
          
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className={`p-6 rounded-[2rem] border-2 transition-all shadow-sm flex flex-col gap-4 ${addSound ? 'bg-indigo-50 border-indigo-300' : 'bg-gray-50 border-gray-100'}`}>
                    <div className="flex items-center cursor-pointer group" onClick={() => setAddSound(!addSound)}>
                      <input type="checkbox" checked={addSound} readOnly className="h-6 w-6 rounded-full border-gray-300 text-indigo-500" />
                      <div className="ml-5">
                          <p className="font-black text-sm uppercase text-indigo-900">Âm thanh chuyên sâu</p>
                          <p className="text-[10px] text-indigo-400 mt-1 uppercase tracking-tighter">Phản hồi & Nhạc nền</p>
                      </div>
                    </div>
                    {addSound && (
                        <div className="grid grid-cols-1 gap-3 mt-2 animate-fade-in">
                            <div className="space-y-1">
                                <label className="text-[9px] font-black text-indigo-700 uppercase ml-1">Kiểu phản hồi (SFX)</label>
                                <select name="soundType" value={formState.soundType} onChange={handleInputChange} className="w-full text-[11px] font-bold p-2 bg-white rounded-xl border border-indigo-200 text-indigo-900 focus:outline-none focus:ring-1 focus:ring-indigo-400">
                                    {AUDIO_CONFIG.feedbackTypes.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-[9px] font-black text-indigo-700 uppercase ml-1">Phong cách nhạc nền</label>
                                <select name="musicStyle" value={formState.musicStyle} onChange={handleInputChange} className="w-full text-[11px] font-bold p-2 bg-white rounded-xl border border-indigo-200 text-indigo-900 focus:outline-none focus:ring-1 focus:ring-indigo-400">
                                    {AUDIO_CONFIG.musicStyles.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                                </select>
                            </div>
                        </div>
                    )}
                </div>

                <div className={`flex items-center p-6 rounded-[2rem] border-2 transition-all cursor-pointer group ${addPersonalization ? 'bg-purple-600 border-purple-700 text-white shadow-xl scale-[1.02]' : 'bg-gray-50 border-gray-100 text-gray-700 hover:bg-white hover:border-purple-200 shadow-sm'}`} onClick={() => setAddPersonalization(!addPersonalization)}>
                  <input type="checkbox" checked={addPersonalization} readOnly className="h-6 w-6 rounded-full border-gray-300 text-purple-500" />
                  <div className="ml-5">
                      <p className="font-black text-sm uppercase">Cá nhân hóa cao</p>
                      <p className="text-[10px] opacity-80 mt-1 uppercase tracking-tighter">Avatar & Linh vật riêng</p>
                  </div>
                </div>

                <div className={`p-6 rounded-[2rem] border-2 transition-all md:col-span-2 shadow-sm ${addTimer ? 'bg-orange-50 border-orange-200' : 'bg-gray-50 border-gray-100'}`}>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center cursor-pointer" onClick={() => setAddTimer(!addTimer)}>
                            <input type="checkbox" checked={addTimer} readOnly className="h-6 w-6 rounded-full text-orange-600" />
                            <div className="ml-5">
                                <p className="font-black text-sm uppercase text-gray-800">Giới hạn thời gian (Timer)</p>
                                <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-tighter">Tăng cường phản xạ tri thức</p>
                            </div>
                        </div>
                        {addTimer && (
                            <div className="flex items-center gap-4 bg-white px-6 py-2 rounded-2xl border-2 border-orange-200 shadow-sm">
                                <span className="text-[10px] font-black text-orange-700 uppercase">GIÂY:</span>
                                <input type="number" value={timerDuration} onChange={(e) => setTimerDuration(e.target.value)} className="w-16 p-1 text-center font-black text-lg text-orange-600 focus:outline-none bg-transparent" min="5" />
                            </div>
                        )}
                    </div>
                </div>
          </div>

          <div className="mt-14">
            <button onClick={handleGeneratePrompt} disabled={isGenerating} className={`w-full bg-indigo-700 text-white font-black py-7 px-10 rounded-[2.5rem] hover:bg-indigo-800 active:scale-98 transition-all shadow-[0_30px_70px_rgba(79,70,229,0.2)] flex items-center justify-center gap-5 text-2xl tracking-tight uppercase group ${isGenerating ? 'opacity-80 cursor-wait' : ''}`}>
              {isGenerating ? (
                <>
                  <div className="animate-spin h-8 w-8 border-4 border-white border-t-transparent rounded-full"></div>
                  ĐANG THIẾT KẾ...
                </>
              ) : (
                <>
                    <SparklesIcon className="w-8 h-8" />
                    XUẤT PROMPT LIÊN HOÀN GAME
                </>
              )}
            </button>
          </div>
        </main>

        <PromptOutput prompt={generatedPrompt} />
        
        <footer className="text-center mt-24 text-indigo-900/30 font-black uppercase tracking-[0.4em] pb-12 text-[10px]">
            <p>Mr Đông - AI Trainer | Mastering Digital Education</p>
        </footer>
      </div>

      <style>{`
        @keyframes fade-in-down {
          0% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.8s ease-out;
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default App;
