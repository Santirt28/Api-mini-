const avatarColors = ['lavender', 'peach', 'mint', 'blue', 'rose'];

export default function UserCard({ user }) {
  const initials = user.name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
  const avatarColor = avatarColors[(user.id - 1) % avatarColors.length];

  return (
    <li className="user-card">
      <div className={`avatar avatar-${avatarColor}`} aria-hidden="true">
        {initials}
      </div>
      <div className="user-info">
        <h2>{user.name}</h2>
        <a className="user-email" href={`mailto:${user.email}`}>
          {user.email}
        </a>
        <p className="user-company">
          <span className="company-indicator" aria-hidden="true" />
          {user.company.name}
        </p>
      </div>
      <span className="card-arrow" aria-hidden="true">↗</span>
    </li>
  );
}
