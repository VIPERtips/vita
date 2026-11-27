/** Shared Clerk appearance so auth UI matches CV Studio. */
export const clerkAppearance = {
  variables: {
    colorPrimary: '#1d9e50',
    colorText: '#0b1738',
    colorTextSecondary: '#5d6976',
    colorBackground: 'transparent',
    colorInputBackground: '#ffffff',
    colorInputText: '#0b1738',
    colorNeutral: '#e3e8df',
    borderRadius: '0.75rem',
    fontFamily: '"Plus Jakarta Sans Variable", "Segoe UI", sans-serif',
    fontSize: '15px',
  },
  elements: {
    rootBox: 'w-full',
    cardBox: 'w-full shadow-none border-0 bg-transparent p-0',
    card: 'bg-transparent shadow-none border-0 p-0 w-full',
    main: 'bg-transparent gap-4',
    header: 'hidden',
    headerTitle: 'hidden',
    headerSubtitle: 'hidden',
    socialButtonsBlockButton:
      'border border-[#e3e8df] bg-white hover:bg-[#edf5e9] min-h-11 font-semibold shadow-none',
    formFieldInput:
      'min-h-12 border-[#e3e8df] bg-white focus:border-[#1d9e50] focus:ring-[#1d9e50]/20 shadow-none',
    formButtonPrimary: 'min-h-11 bg-[#1d9e50] hover:bg-[#157c3e] font-semibold shadow-none',
    footer: 'bg-transparent',
    footerActionLink: 'text-[#27603d] font-semibold',
    identityPreviewEditButton: 'text-[#27603d]',
    dividerLine: 'bg-[#e3e8df]',
    dividerText: 'text-[#5d6976]',
  },
} as const;
