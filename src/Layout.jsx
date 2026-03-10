export default function Layout({ children }) {
  return (
    <div style={{ background: '#0A0F1A', minHeight: '100vh', overflowX: 'hidden' }}>
      {children}
    </div>
  );
}