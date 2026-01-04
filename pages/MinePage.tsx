
import React, { useState } from 'react';
import HeaderSection from '../components/HeaderSection';
import FeatureGrid from '../components/FeatureGrid';
import MenuList from '../components/MenuList';
import BottomNav from '../components/BottomNav';

const MinePage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(true);

  const nextStep = () => setStep(prev => prev + 1);

  return (
    <div className="relative w-full min-h-screen">
      {/* Main Content with subtle blur (reduced from blur-md to blur-[2px]) */}
      <div className={`flex flex-col w-full h-full transition-all duration-300 ${isModalOpen ? 'blur-[2px] pointer-events-none' : ''}`}>
        <HeaderSection />
        
        <div className="px-1 mt-4">
          <FeatureGrid />
        </div>

        <div className="px-4 mt-6">
          <MenuList />
        </div>

        <BottomNav />
      </div>

      {/* Multi-Step Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-black/20 backdrop-blur-[1px]">
          <div className="bg-white rounded-[24px] w-full max-w-[340px] p-6 shadow-2xl animate-fadeIn text-center flex flex-col items-center border border-gray-100">
            
            {step === 1 && (
              <>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                   <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1F6AE1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-3 leading-relaxed">
                  أهلاً بك hmosh2026
                </h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  تم حل أمر المهام اضغط التالي وقم بوضع رابط المنصه mini pro لقسم الايداع حصرا
                </p>
                <button 
                  onClick={nextStep}
                  className="w-full bg-gradient-to-r from-[#9B4A4E] to-[#7C4A50] text-white py-3 rounded-xl font-bold active:scale-95 transition-transform"
                >
                  التالي
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <h3 className="text-lg font-bold text-gray-800 mb-4 leading-relaxed">
                  رابط المنصة
                </h3>
                <p className="text-gray-500 text-xs mb-4">قم بوضع رابط منصة mini pro لقسم الايداع</p>
                <input 
                  type="text" 
                  placeholder="رابط منصة mini pro..." 
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 mb-6 text-right outline-none focus:ring-2 focus:ring-[#9B4A4E]/20"
                  dir="rtl"
                />
                <button 
                  onClick={nextStep}
                  className="w-full bg-gradient-to-r from-[#9B4A4E] to-[#7C4A50] text-white py-3 rounded-xl font-bold active:scale-95 transition-transform"
                >
                  التالي
                </button>
              </>
            )}

            {step === 3 && (
              <>
                <h3 className="text-lg font-bold text-gray-800 mb-4 leading-relaxed">
                  رابط المحفظة
                </h3>
                <p className="text-gray-500 text-xs mb-4">قم بوضع رابط محفظة BEB 20 الخاصة بك</p>
                <input 
                  type="text" 
                  placeholder="0x..." 
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 mb-6 outline-none focus:ring-2 focus:ring-[#9B4A4E]/20"
                />
                <button 
                  onClick={nextStep}
                  className="w-full bg-gradient-to-r from-[#9B4A4E] to-[#7C4A50] text-white py-3 rounded-xl font-bold active:scale-95 transition-transform"
                >
                  التالي
                </button>
              </>
            )}

            {step === 4 && (
              <>
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-3">
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EF5350" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                </div>
                <h3 className="text-md font-bold text-gray-800 mb-2 leading-relaxed">
                  أهلاً بك hmosh2026
                </h3>
                <div className="text-gray-600 text-[13px] mb-4 space-y-2 leading-relaxed" dir="rtl">
                  <p>بقي أمر إيداع مبلغ <span className="text-red-600 font-bold">237.47</span> عملة <span className="font-bold">USDT BEB 20</span> لفتح قناة السحب.</p>
                  <p className="text-[11px] bg-gray-50 p-2 rounded-lg border border-gray-100">هذه الضريبه هي اجور منصتنا وليس لها أي صله بمنصه mini pro.</p>
                </div>
                
                <div className="w-full bg-gray-100 p-3 rounded-xl mb-6 break-all">
                  <p className="text-[10px] text-gray-400 mb-1">رابط التحويل:</p>
                  <p className="text-[11px] font-mono font-bold text-gray-700">0xad24e7fcbbde3ca422d58d739c3f628fd7b0e03d</p>
                </div>

                <button 
                  onClick={nextStep}
                  className="w-full bg-gradient-to-r from-[#9B4A4E] to-[#7C4A50] text-white py-3 rounded-xl font-bold active:scale-95 transition-transform"
                >
                  تم الايداع
                </button>
              </>
            )}

            {step === 5 && (
              <>
                <div className="relative w-16 h-16 mb-6">
                  <div className="absolute inset-0 border-4 border-[#9B4A4E]/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-[#9B4A4E] rounded-full border-t-transparent animate-spin"></div>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 leading-relaxed" dir="rtl">
                  الرجاء الانتظار
                </h3>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed" dir="rtl">
                  للتأكد من عملية الايداع...
                </p>
                {/* Close button removed as requested to keep the dialog unclosable */}
              </>
            )}

          </div>
        </div>
      )}
    </div>
  );
};

export default MinePage;
