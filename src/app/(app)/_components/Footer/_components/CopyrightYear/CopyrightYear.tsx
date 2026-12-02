export const CopyrightYear = async () => {
  'use cache'
  return <>{new Date().getFullYear()}</>
}
