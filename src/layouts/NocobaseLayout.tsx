import { NavLink } from 'react-router-dom'
import { NOCOBASE_PAGES } from '../config/nocobasePages'
import WujieReactNocobase from '../WujieReactNocobase'

export default function NocobaseLayout() {
  return (
    <div className="nocobase-layout">
      <nav className="nocobase-tabs" aria-label="NocoBase 页面切换">
        {NOCOBASE_PAGES.map(({ path, label }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `nocobase-tab${isActive ? ' nocobase-tab--active' : ''}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <main className="nocobase-content">
        <WujieReactNocobase />
      </main>
    </div>
  )
}
