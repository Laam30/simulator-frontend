'use client';

interface SimulateButtonProps {
  onClick: () => void;
  isLoading: boolean;
  disabled?: boolean;
}

/**
 * Simulate button with loading state.
 */
export function SimulateButton({ onClick, isLoading, disabled }: SimulateButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className="
        w-full py-4 px-6 rounded-xl
        bg-gradient-to-r from-cyber-600 to-cyan-600
        hover:from-cyber-500 hover:to-cyan-500
        disabled:from-zinc-700 disabled:to-zinc-700 disabled:cursor-not-allowed
        text-white font-bold uppercase tracking-wider
        transition-all duration-200
        shadow-lg shadow-cyber-500/20
        hover:shadow-cyber-500/40
        disabled:shadow-none
        relative overflow-hidden
        group
      "
    >
      <span className={`flex items-center justify-center gap-3 ${isLoading ? 'opacity-0' : ''}`}>
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
        Simulate Transaction
      </span>
      
      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <svg className="w-6 h-6 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        </span>
      )}

      {/* Shine effect */}
      <div className="
        absolute inset-0 -translate-x-full
        bg-gradient-to-r from-transparent via-white/10 to-transparent
        group-hover:translate-x-full
        transition-transform duration-700
        pointer-events-none
      " />
    </button>
  );
}
