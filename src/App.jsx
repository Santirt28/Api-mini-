import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar.jsx';
import UserList from './components/UserList.jsx';

const USERS_API_URL = 'https://jsonplaceholder.typicode.com/users';

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUsers() {
      try {
        const response = await fetch(USERS_API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const fetchedUsers = await response.json();
        setUsers(fetchedUsers);
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError('Failed to fetch users');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchUsers();

    return () => controller.abort();
  }, []);

  const normalizedSearchTerm = searchTerm.trim().toLowerCase();
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(normalizedSearchTerm),
  );

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="People directory home">
          <span className="brand-mark" aria-hidden="true">p</span>
          <span>people<span className="brand-period">.</span></span>
        </a>
        <span className="topbar-label">DIRECTORY</span>
      </header>

      <section className="directory" aria-labelledby="page-title">
        <div className="intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> YOUR COMMUNITY</p>
          <h1 id="page-title">Good people,<br />all in one place.</h1>
          <p className="intro-copy">
            Get to know the people in your network. Search by name to find just
            the person you&apos;re looking for.
          </p>
        </div>

        <div className="directory-toolbar">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          {!loading && !error && (
            <p className="result-count">
              <span>{filteredUsers.length}</span>{' '}
              {filteredUsers.length === 1 ? 'person' : 'people'}
            </p>
          )}
        </div>

        {loading ? (
          <p className="status-message" role="status">Loading users...</p>
        ) : error ? (
          <p className="status-message error-message" role="alert">
            Error: {error}
          </p>
        ) : filteredUsers.length === 0 ? (
          <p className="status-message empty-message" role="status">
            No users found.
          </p>
        ) : (
          <UserList users={filteredUsers} />
        )}
      </section>

      <footer className="footer">
        <span>PEOPLE DIRECTORY</span>
        <span>Made for making connections.</span>
      </footer>
    </main>
  );
}
