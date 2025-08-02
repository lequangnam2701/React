import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className=" bg-[#1C1C1C] text-white py-4 pt-32">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center ">
          <div className="mb-4 md:mb-0">
            <div className="flex">
              <h2 className="text-lg font-bold mb-2 pr-5">FOLLOW US</h2>
              <div className="flex space-x-4 pt-1.5">
                <a href="#" className="text-white"><FaFacebookF /></a>
                <a href="#" className="text-white"><FaTwitter /></a>
                <a href="#" className="text-white"><FaInstagram /></a>
                <a href="#" className="text-white"><FaYoutube /></a>
                <a href="#" className="text-white"><FaTiktok /></a>
              </div>
            </div>
          </div>
          <div>
            <div className="flex">
              <h2 className="text-lg font-bold mb-2 pr-5">ABOUT US</h2>
              <div className="flex flex-wrap space-x-4 pt-0.5">
                {[
                  "About HOYTS", "Careers", "Media Releases", "FAQ", "Accessibility", 
                  "Gift Card Balance", "Contact Us"
                ].map((item, index) => (
                  <a key={index} href="#" className="text-white">{item}</a>
                ))}
              </div>
            </div>
            
          </div>
        </div>
        <div className="border-t border-gray-700 mt-4 pt-4">
          <p className="text-sm text-gray-400">
            Copyright © 2025 HOYTS. All Rights Reserved. 
            <a href="#" className="text-white"> Terms & Conditions</a> | 
            <a href="#" className="text-white"> Rewards Terms & Conditions</a> | 
            <a href="#" className="text-white"> Privacy Policy</a> | 
            <a href="#" className="text-white"> Site by Chook</a>
          </p>
          <p className="text-sm text-gray-400 mt-2">
            This site is protected by reCAPTCHA and the Google 
            <a href="#" className="text-white"> Privacy Policy</a> and 
            <a href="#" className="text-white"> Terms of Service</a> apply.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
