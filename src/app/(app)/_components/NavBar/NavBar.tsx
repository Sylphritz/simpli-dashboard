import Link from 'next/link'

export const NavBar = () => {
  return (
    <nav>
      <ul className="flex space-x-4 items-center">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/other-links">Other Links</Link>
        </li>
        <li>
          <Link href="/or-some-shit">Or Some Shit</Link>
        </li>
      </ul>
    </nav>
  )
}
