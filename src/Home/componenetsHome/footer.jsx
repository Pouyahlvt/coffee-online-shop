import * as Icon from "../../helper/iconsFooter";
import { Linkedin } from "../../helper/Linkedin";
import { Globe } from "../../helper/Globe";

const Information = ({
  text = "Hi this is a bug fix it !!!!!",
  divClass = "flex ml-10 items-center my-2",
  textSize = "xl",
  icon,
  onClick = (e) => e.preventDefault(),
}) => {
  return (
    <div className={divClass}>
      {icon}
      <p
        onClick={onClick}
        className={`ml-5 text-[#ac866d] text-${textSize} font-sans cursor-pointer`}>
        {text}
      </p>
    </div>
  );
};

export const Footer = () => {
  return (
    <div className="w-full h-[70vh] border-t-2 bg-[#382206] border-[#ac866d] mt-15 ">
      <div className={`w-full flex h-2/3 `}>
        <div className="w-[65%] h-full pt-10">
          <p className="ml-5 text-4xl text-[#ac866d] font-sans font-light tracking-tight">
            Contacts
          </p>
          {
            <Information
              text="New York City, and stretches from 59th Street to 110th Street, between Fifth Avenue ."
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
          <p className="ml-5 text-4xl text-[#ac866d] font-sans font-light tracking-tight">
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
      <div className="w-full h-1/3 flex pt-3">
        <div className="w-[60%]">
          <p className="ml-7 -mt-5 mb-5 text-4xl text-[#ac866d] font-sans font-light tracking-tighter">
            About Me
          </p>
          {<Information text="Linked In Page" icon={<Linkedin />} />}
          {<Information text="Github" icon={<Icon.GithubIcon size="20px" />} />}
        </div>
        <div className="w-[40%]">
          {<Information text="@Pouya-Halavat" icon={<Icon.InstagramIcon size="20px" />} />}
          {<Information text="pouyahalavat@gmail.com" icon={<Icon.EmailIcon size="20px" />} />}
          {<Information text="PouyaPortfolio.com" icon={<Globe />} />}
        </div>
      </div>
    </div>
  );
};
