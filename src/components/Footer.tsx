import instagram from "../assets/instagram.png";
import facebook from "../assets/facebook.png";
import tiktok from "../assets/tiktok.png";
import AppStore from "../assets/AppStore-White.png";
import GooglePlay from "../assets/GooglePlay_White.png";

const Footer = () => {
  return (
    <footer className="bg-[#1a7a7a] text-white px-10 py-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-2">
          <h4 className="font-bold text-base mb-1">Legales</h4>
          <a href="#" className="text-sm font-semibold hover:underline">
            Aviso de privacidad
          </a>
          <a href="#" className="text-sm font-semibold hover:underline">
            Términos de uso
          </a>
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-base mb-1">Redes sociales</h4>
          <div className="flex flex-row gap-3">
            <img
              src={instagram}
              alt="Instagram"
              className="w-9 h-9 object-contain"
            />
            <img
              src={facebook}
              alt="Facebook"
              className="w-9 h-9 object-contain"
            />
            <img src={tiktok} alt="TikTok" className="w-9 h-9 object-contain" />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-base mb-1">Descargas</h4>
          <img src={AppStore} alt="App Store" className="w-36 object-contain" />
          <img
            src={GooglePlay}
            alt="Google Play"
            className="w-36 object-contain"
          />
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="font-bold text-base mb-1">Ayuda</h4>
          <button className="bg-[#00b3a4] hover:bg-[#a3bf3e] text-white text-sm font-semibold px-5 py-2 w-fit transition-colors">
            Contáctanos
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
