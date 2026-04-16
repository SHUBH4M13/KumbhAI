export function SecondaryButton({ children, onClick, className = "", disabled = false }) {
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`
          px-7 py-3 rounded-xl
          bg-[#111827] text-text-secondary font-medium
        cursor-pointer
          border border-white/10
          transition-all duration-200 ease-out
          
        text-white
          
          active:scale-95 active:bg-[#020617]
          
          focus:outline-none focus:ring-2 focus:ring-white/20 focus:ring-offset-2 focus:ring-offset-background
          
          disabled:opacity-50 disabled:cursor-not-allowed
          
          ${className}
        `}
      >
        {children}
      </button>
    );
  }