import logo from '../assets/logo.png'
const LogoHeader = () => {
  return (
    <div className="text-center mb-6">
      <div className="w-20 h-20 mx-auto bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold">
        <img src={logo} />
      </div>
      <h2 className="mt-4 text-xl font-semibold">
        College Registration – Talent Expo
      </h2>
    </div>
  );
};

export default LogoHeader;
