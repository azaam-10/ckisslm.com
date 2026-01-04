
import React from 'react';

const HeaderSection: React.FC = () => {
  return (
    <div className="w-full pt-10 pb-6 px-4 bg-gradient-to-r from-[#9B4A4E] to-[#7C4A50] text-white">
      {/* Top User Info */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          {/* Custom Avatar matching the screenshot - 5 pentagons */}
          <div className="w-[70px] h-[70px] rounded-full bg-white flex items-center justify-center shadow-lg overflow-hidden relative">
             <svg width="100%" height="100%" viewBox="0 0 100 100">
                <g transform="translate(50,50)">
                   {/* Pentagon shape definition */}
                   <defs>
                      <polygon id="pentagon" points="0,-18 17.12,-5.56 10.58,14.56 -10.58,14.56 -17.12,-5.56" />
                   </defs>
                   
                   {/* Top - Red */}
                   <use href="#pentagon" fill="#E84D4D" transform="translate(0, -22)" />
                   
                   {/* Top Right - Yellow */}
                   <use href="#pentagon" fill="#F1C40F" transform="rotate(72) translate(0, -22)" />
                   
                   {/* Bottom Right - Purple */}
                   <use href="#pentagon" fill="#8E44AD" transform="rotate(144) translate(0, -22)" />
                   
                   {/* Bottom Left - Blue */}
                   <use href="#pentagon" fill="#2980B9" transform="rotate(216) translate(0, -22)" />
                   
                   {/* Top Left - Green */}
                   <use href="#pentagon" fill="#27AE60" transform="rotate(288) translate(0, -22)" />
                </g>
             </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold">hmosh2026</span>
              <span className="bg-[#F5B400] text-[10px] px-2 py-0.5 rounded-[8px] font-bold text-white italic">
                VIP0
              </span>
            </div>
            <p className="text-sm opacity-90 mt-1">Invitation code: 616535</p>
          </div>
        </div>
        
        {/* Chat Icon */}
        <div className="p-2 cursor-pointer">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 11.5C21 16.1944 16.9706 20 12 20C10.7411 20 9.54454 19.7548 8.46197 19.3135L4 21L5.33333 17.5C3.8615 15.9372 3 13.8407 3 11.5C3 6.80558 7.02944 3 12 3C16.9706 3 21 6.80558 21 11.5Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="8" y1="10" x2="16" y2="10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <line x1="8" y1="13" x2="14" y2="13" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </div>
      </div>

      {/* Account Info Row */}
      <div className="flex justify-between items-end mt-4">
        <div>
          <h2 className="text-sm font-medium mb-2">My Account</h2>
          <div className="flex items-baseline gap-1">
            <span className="text-[10px] font-bold">USDT</span>
            <span className="text-2xl font-bold">8032.2208</span>
          </div>
        </div>

        <div className="flex gap-4">
          {/* Deposit Button */}
          <div className="flex flex-col items-center gap-1 cursor-pointer group">
            <div className="w-[52px] h-[52px] bg-[#F5F5F5] rounded-[20px] flex items-center justify-center shadow-sm active:scale-95 transition-transform">
               <div className="w-[60%] h-[60%] bg-gradient-to-b from-[#1F6AE1] to-[#0B4DB8] rounded-md flex items-center justify-center">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                   <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                   <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
                 </svg>
               </div>
            </div>
            <span className="text-[12px] font-medium">Deposit</span>
          </div>

          {/* Withdrawal Button */}
          <div className="flex flex-col items-center gap-1 cursor-pointer group">
            <div className="w-[52px] h-[52px] bg-[#F5F5F5] rounded-[20px] flex items-center justify-center shadow-sm active:scale-95 transition-transform">
              <div className="w-[60%] h-[60%] bg-gradient-to-b from-[#1F6AE1] to-[#0B4DB8] rounded-md flex items-center justify-center">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                   <rect x="2" y="5" width="20" height="14" rx="2" />
                   <line x1="2" y1="10" x2="22" y2="10" />
                 </svg>
               </div>
            </div>
            <span className="text-[12px] font-medium">Withdrawal</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderSection;
