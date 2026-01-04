
import React from 'react';

const features = [
  {
    label: 'Teams',
    color: '#F9A825',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F9A825" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  },
  {
    label: 'Record',
    color: '#4CAF50',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
      </svg>
    )
  },
  {
    label: 'Wallet management',
    color: '#EF5350',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#EF5350" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    )
  },
  {
    label: 'Invite friends',
    color: '#42A5F5',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#42A5F5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
      </svg>
    )
  }
];

const FeatureGrid: React.FC = () => {
  return (
    <div className="bg-white py-4 flex justify-around items-start">
      {features.map((item, idx) => (
        <div key={idx} className="flex flex-col items-center max-w-[80px] text-center cursor-pointer active:opacity-70 transition-opacity">
          <div className="mb-2 p-1">
            {item.icon}
          </div>
          <span className="text-[11px] text-gray-600 leading-tight font-medium">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default FeatureGrid;
