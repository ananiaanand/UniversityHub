import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <nav style={{ marginBottom: '1rem' }}>
      <Link to="/">Home</Link> |{' '}
      <Link to="/students">Students</Link> |{' '}
      <Link to="/courses">Courses</Link> |{' '}
      <Link to="/about">About</Link> |{' '}
      <Link to="/login">Login</Link> |{' '}
      <Link to="/contacts">Contacts</Link>
    </nav>
  );
}

export default NavBar;
