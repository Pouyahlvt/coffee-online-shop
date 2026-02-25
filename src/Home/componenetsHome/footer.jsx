import { TelegramIcon,GithubIcon,LocationIcon , InstagramIcon ,PhoneIcon , EmailIcon , WhatsappIcon} from "../../helper/iconsFooter";

export const Footer = () => {
  return (
    <div className="w-full h-[60vh] border-t-2 bg-[#382206] border-[#ac866d] mt-15">
      <div className={`w-full flex h-2/3 `}>
      <div className="w-[65%] h-full ">
        {<LocationIcon/>}
        {<InstagramIcon/>}
        {<PhoneIcon/>}
        {<EmailIcon/>}
        {<WhatsappIcon/>}
        {<GithubIcon/>}
        {<TelegramIcon/>}
      </div>
      <div className="w-[35%] h-full "></div>
      </div>
    </div>
  );
};
