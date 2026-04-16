export function PrimaryButton({ children, onClick, className = "", disabled = false }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        px-7 py-3 rounded-xl
        bg-[#111827] text-white font-medium
        cursor-pointer
        border border-white/10
        transition-all duration-200 ease-out
        
        hover:border-primary hover:text-primary
        hover:bg-[#0B1220]
        
        active:scale-95 active:bg-[#020617]
        
        focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background
        
        disabled:opacity-50 disabled:cursor-not-allowed
        
        ${className}
      `}
    >
      {children}
    </button>
  );
}