import * as Icon from "../../helper/iconsFooter";
import { Linkedin } from "../../helper/Linkedin";
import { Globe } from "../../helper/Globe";

const Information = ({
  text = "Hi this is a bug fix it !!!!!",
  divClass = "flex ml-10 max-sm:ml-5 items-center my-2",
  textSize = "xl",
  icon,
  onClick = (e) => e.preventDefault(),
}) => {
  return (
    <div className={divClass}>
      {icon}
      <p
        onClick={onClick}
        className={`ml-5 text-[#ac866d] text-${textSize} max-sm:text-sm max-sm:break-all font-sans cursor-pointer`}>
        {text}
      </p>
    </div>
  );
};

export const Footer = () => {
  return (
    <div className="w-full h-[70vh] max-sm:h-fit border-t-2 bg-[#382206] border-[#ac866d] mt-15 pb-4">
      <div className={`w-full flex h-2/3 max-sm:h-fit `}>
        <div className="w-[65%] h-full pt-10">
          <p className="ml-7 text-4xl max-sm:text-2xl text-[#ac866d] font-sans font-light tracking-tight">
            Contacts
          </p>
          {/* New York City, and stretches from 59th Street to 110th Street, between Fifth Avenue . */}
          {
            <Information
              text="Ounvare Qom !"
              icon={<Icon.LocationIcon size="20px" />}
            />
          }
          {
            <Information
              text="0912 000 0000"
              icon={<Icon.PhoneIcon size="20px" />}
            />
          }
          {
            <Information
              text="coffeeShop@gmail.com"
              icon={<Icon.EmailIcon size="20px" />}
            />
          }
          {
            <Information
              text="Coffee-shop"
              icon={<Icon.InstagramIcon size="20px" />}
            />
          }
          {
            <Information
              text="@Coffee-Shop"
              icon={<Icon.TelegramIcon size="20px" />}
            />
          }
        </div>
        <div className="w-[35%] h-full pt-10">
          <p className="ml-5 text-4xl max-sm:text-2xl text-[#ac866d] font-sans font-light tracking-tight">
            Social Media
          </p>
          {
            <Information
              text="Coffee-shop"
              icon={<Icon.InstagramIcon size="20px" />}
            />
          }
          {
            <Information
              text="@Coffee-Shop"
              icon={<Icon.TelegramIcon size="20px" />}
            />
          }
          {
            <Information
              text="0912 000 0000"
              icon={<Icon.WhatsappIcon size="20px" />}
            />
          }
        </div>
      </div>
      <div className="w-full h-1/3 max-sm:h-fit flex pt-3">
        <div className="w-[60%]">
          <p className="ml-7 -mt-5 mb-5 text-4xl max-sm:text-2xl text-[#ac866d] font-sans font-light tracking-tighter">
            About Me
          </p>
          <a href="https://www.linkedin.com/in/pouya-halavat-phlvt" target="blank">{<Information text="Linked In Page" icon={<Linkedin />} />}</a>
          <a href="https://github.com/Pouyahlvt/coffee-online-shop.git" target="blank">{<Information text="Github" icon={<Icon.GithubIcon size="20px" />} />}</a>
          {<Information text="pouyahalavat@gmail.com" icon={<Icon.EmailIcon size="20px" />} />}
        </div>
        <div className="w-[40%] pt-8 max-sm:pt-6">
          {<Information text="@Pouya-Halavat" icon={<Icon.InstagramIcon size="20px" />} />}
          <a href="http://portfolio-pouyahalavat.vercel.app/" target="blank">{<Information text="Portfolio" icon={<Globe />} />}</a>
        </div>
      </div>
    </div>
  );
};
