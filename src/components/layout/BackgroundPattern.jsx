export default function BackgroundPattern() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.04,
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 Q35 15 30 20 Q25 15 30 5' fill='%23ff6b94'/%3E%3Ccircle cx='10' cy='10' r='2' fill='%23ff9eb8'/%3E%3Ccircle cx='50' cy='50' r='2' fill='%23ff9eb8'/%3E%3Cpath d='M5 30 Q15 25 20 30 Q15 35 5 30' fill='%23ff6b94'/%3E%3C/svg%3E")`,
      }}
    />
  );
}