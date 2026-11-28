
function Navbar() {
  return (
    <header style={{
      padding: '20px',
      background: 'white',
      display: 'flex',
      justifyContent: 'space-between'
    }}>
      <h2>Retail POS</h2>
      <button type="button">Logout</button>
    </header>
  );
}

export default Navbar;
