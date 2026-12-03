import UserCard from './UserCard.jsx';

export default function UserList({ users }) {
  return (
    <ul className="user-list">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </ul>
  );
}
