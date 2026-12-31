import { NavLink, Outlet } from 'react-router-dom'
import { useActiveUser } from '../hooks/useActiveUser'
import { AccountSwitcher } from './AccountSwitcher'
import './Layout.css'

const links = [
  { to: '/', label: 'Discovery' },
  { to: '/matches', label: 'Matches' },
  { to: '/favourites', label: 'Favourites' },
  { to: '/my-listings', label: 'My listings' },
  { to: '/transactions', label: 'Transactions' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/profile', label: 'My profile' },
]

function Layout() {
  const { activeUserId } = useActiveUser()

  return (
    <>
      <header className="site-header">
        <span className="brand">SkillSwap</span>
        <nav className="site-nav" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <AccountSwitcher />
      </header>
      {/* The key resets the page when the account changes. */}
      <main key={activeUserId} className="site-main">
        <Outlet />
      </main>
    </>
  )
}

export default Layout