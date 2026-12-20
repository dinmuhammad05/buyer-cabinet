import { Icon, type IconName } from './Icon';

const NAV: { icon: IconName; label: string; active?: boolean }[] = [
  { icon: 'home', label: 'Главная' },
  { icon: 'orders', label: 'Мои заявки', active: true },
  { icon: 'invoice', label: 'Счета' },
  { icon: 'docs', label: 'Документы' },
  { icon: 'settings', label: 'Настройки' },
];

/** Навигация кабинета. В прототипе активна только страница заявки. */
export function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Навигация кабинета">
      <div className="sidebar__brand">
        <span className="sidebar__logo" aria-hidden="true">ТК</span>
        <span className="sidebar__brand-text">Торговая<br />компания</span>
      </div>
      <nav>
        <ul className="sidebar__nav">
          {NAV.map((item) => (
            <li key={item.label}>
              <a
                href={item.active ? '#' : undefined}
                className={`sidebar__link${item.active ? ' sidebar__link--active' : ''}`}
                aria-current={item.active ? 'page' : undefined}
                aria-disabled={item.active ? undefined : true}
              >
                <Icon name={item.icon} />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <span className="sidebar__link sidebar__logout" aria-disabled="true">
        <Icon name="logout" />
        <span>Выйти</span>
      </span>
    </aside>
  );
}
