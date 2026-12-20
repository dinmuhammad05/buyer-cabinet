import { Icon } from './Icon';

export function Topbar({ userName }: { userName: string }) {
  const initials = userName.replace(/^ООО\s+/, '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2);
  return (
    <div className="topbar">
      <p className="topbar__title">Кабинет покупателя</p>
      <div className="topbar__actions">
        <button type="button" className="round-btn" aria-label="Уведомления"><Icon name="bell" size={16} /></button>
        <button type="button" className="round-btn" aria-label="Написать менеджеру"><Icon name="chat" size={16} /></button>
        <div className="user-pill">
          <span className="user-pill__avatar" aria-hidden="true">{initials}</span>
          <span className="user-pill__name">{userName}</span>
          <Icon name="chevron" size={14} />
        </div>
      </div>
    </div>
  );
}
