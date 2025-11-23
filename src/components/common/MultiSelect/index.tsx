import React, { useState, useRef, useEffect } from "react";

export interface MultiSelectOption {
  value: string;
  label: string;
}

interface MultiSelectProps {
  options: MultiSelectOption[];
  value: string[];
  onChange: (selected: string[]) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export const MultiSelect: React.FC<MultiSelectProps> = ({
  options,
  value,
  onChange,
  placeholder = "Select options...",
  className = "",
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleToggle = (optionValue: string) => {
    if (value.includes(optionValue)) {
      onChange(value.filter((v) => v !== optionValue));
    } else {
      onChange([...value, optionValue]);
    }
  };

  const displayText =
    value.length > 0 ? `${value.length} selected` : placeholder;

  return (
    <div ref={dropdownRef} className={`relative ${className}`}>
      <div
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`
                    h-10 min-w-80 px-3 py-2 rounded-lg border 
                    ${
                      disabled
                        ? "bg-slate-100 cursor-not-allowed border-slate-200"
                        : "bg-white cursor-pointer border-slate-300 hover:border-slate-400"
                    }
                    ${isOpen ? "border-slate-500 ring-2 ring-slate-200" : ""}
                    transition-all duration-200 flex items-center justify-between gap-2
                `}
      >
        <span
          className={`text-sm ${
            value.length > 0 ? "text-slate-900" : "text-slate-400"
          }`}
        >
          {displayText}
        </span>
        <svg
          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
      {isOpen && !disabled && (
        <div className="absolute z-50 w-full mt-2 bg-white border border-slate-300 rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-y-auto max-h-60">
            {options.map((option) => {
              const isSelected = value.includes(option.value);
              return (
                <div
                  key={option.value}
                  onClick={() => handleToggle(option.value)}
                  className={`
                                        px-3 py-2.5 cursor-pointer flex items-center gap-3 text-sm
                                        ${
                                          isSelected
                                            ? "bg-slate-50 text-slate-900"
                                            : "text-slate-700 hover:bg-slate-50"
                                        }
                                        transition-colors duration-150
                                    `}
                >
                  <div
                    className={`
                                            w-4 h-4 rounded border flex items-center justify-center
                                            ${
                                              isSelected
                                                ? "bg-slate-800 border-slate-800"
                                                : "border-slate-300 bg-white"
                                            }
                                            transition-all duration-150
                                        `}
                  >
                    {isSelected && (
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    )}
                  </div>
                  <span className="flex-1">{option.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
