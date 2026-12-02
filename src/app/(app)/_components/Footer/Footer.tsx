import { CopyrightYear } from '@/app/(app)/_components/Footer/_components/CopyrightYear'

export const Footer = () => {
  return (
    <footer className="flex items-center justify-center md:justify-start p-4">
      <small>
        Copyright © <CopyrightYear /> Sylphritz
      </small>
    </footer>
  )
}
