import React, { useState } from 'react';
// import { ChevronDown } from '@mui/icons-material';

const FilterSection = ({ title, children, defaultExpanded = true }) => {
    const [isExpanded, setIsExpanded] = useState(defaultExpanded);

    return (
        <div className="border-b  border-[var(--border-color)] py-4">
            {/* Header */}
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full flex items-center justify-between hover:bg-[var(--hover-bg, rgba(15, 154, 255, 0.05))] p-2 rounded-lg transition-colors"
                aria-expanded={isExpanded}
            >
                <h3 className="text-sm font-semibold text-[var(--text-color)]">
                    {title}
                </h3>
                {/* <ChevronDown
          className={`w-5 h-5 text-[var(--text-color)] transition-transform duration-300 ${
            isExpanded ? 'rotate-180' : ''
          } ${isRTL ? 'rotate-180' : ''}`}
          style={isRTL ? { transform: isExpanded ? 'rotate(0deg)' : 'rotate(180deg)' } : {}} 
        />
          */}
            </button>

            {/* Content */}
            {isExpanded && (
                <div className="mt-3 ml-2 space-y-3">
                    {children}
                </div>
            )}
        </div>
    );
};

export default FilterSection;
