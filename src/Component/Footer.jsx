
import {
  FaFacebook,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
  FaLinkedin,
  FaPinterest,
  FaLocationDot,
  FaEnvelope,
} from "react-icons/fa6";
// import dmca from "../assets/dmca.png"; // DMCA image path

const Footer = () => {
  return (
    <footer className="bg-[#051421] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
        {/* 1️⃣ Brand + Description */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            {/* <img src={logo} alt="SmmSun" className="w-10 h-10" /> */}
            <h2 className="text-2xl font-bold text-blue-400">smmsun</h2>
          </div>
          <p className="text-gray-300 leading-relaxed mb-5">
            Explore the world of social media marketing with SMMSun, Bangladesh's
            leading provider of affordable and effective SMM panels. Elevate your
            online presence and grow your brand with our expert solutions, tailored
            just for you.
          </p>

          {/* Social Icons */}
          <div className="flex space-x-4">
            <a href="#" className="bg-white text-blue-600 p-2 rounded-full text-xl">
              <FaFacebook />
            </a>
            <a href="#" className="bg-white text-pink-500 p-2 rounded-full text-xl">
              <FaInstagram />
            </a>
            <a href="#" className="bg-white text-black p-2 rounded-full text-xl">
              <FaXTwitter />
            </a>
            <a href="#" className="bg-white text-red-600 p-2 rounded-full text-xl">
              <FaYoutube />
            </a>
            <a href="#" className="bg-white text-blue-700 p-2 rounded-full text-xl">
              <FaLinkedin />
            </a>
            <a href="#" className="bg-white text-red-500 p-2 rounded-full text-xl">
              <FaPinterest />
            </a>
          </div>
        </div>

        {/* 2️⃣ Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#">Home</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Terms Of Services</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Refund Policy</a></li>
          </ul>
        </div>

        {/* 3️⃣ Others Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Others Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#">Facebook SMM Panel</a></li>
            <li><a href="#">Instagram SMM Panel</a></li>
            <li><a href="#">Youtube SMM Panel</a></li>
            <li><a href="#">X–Twitter SMM Panel</a></li>
            <li><a href="#">Telegram SMM Panel</a></li>
            <li><a href="#">TikTok SMM Panel</a></li>
          </ul>
        </div>

        {/* 4️⃣ Address & Contact */}
        <div className="space-y-5">
          <div className="flex items-start space-x-3">
            <FaLocationDot className="text-blue-400 text-2xl mt-1" />
            <p className="text-gray-300">
              17 King Edwards Road, <br />
              London, UNITED KINGDOM
            </p>
          </div>
          <div className="flex items-start space-x-3">
            <FaEnvelope className="text-blue-400 text-2xl mt-1" />
            <div>
              <p className="text-gray-400">Email Us:</p>
              <a
                href="mailto:info@smmsun.com"
                className="text-blue-300 underline"
              >
                info@smmsun.com
              </a>
            </div>
          </div>
          {/* <img src={dmca} alt="DMCA Protected" className="w-28" /> */}
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
        © 2025 – All Right Reserved | SmmSun Limited
      </div>
    </footer>
  );
};

export default Footer;
