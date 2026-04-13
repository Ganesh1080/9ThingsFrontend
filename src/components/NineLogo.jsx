import logo from '../assets/logo.png';

export default function NineLogo() {
  return (
    <img
      src={logo}
      alt="9ine."
      className="nine-logo-img"
      style={{
        height: 64,
        width: 64,
        display: 'block',
        objectFit: 'contain',
        borderRadius: '12px'
      }}
    />
  );
}


