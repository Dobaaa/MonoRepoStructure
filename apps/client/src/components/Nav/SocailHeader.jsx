import Phone from '../../../../../public/images/icons/phone.png';
import face from '../../../../../public/images/icons/f.png';
import insta from '../../../../../public/images/icons/i.png';
import linkedin from '../../../../../public/images/icons/l.png';
import youtube from '../../../../../public/images/icons/y.png';

export default function SocialHeader() {
  return (
    <div className="bg-[var(--color-text)] text-white flex flex-col justify-center md:flex-row md:justify-evenly">
      <div className="contact-info flex flex-col p-2 md:p-0 justify-center  md:flex-row items-center gap-3">
        <div className="num flex items-center gap-2">
          <img src={Phone} alt="" />
          <span>(00) 875 784 5682</span>
        </div>
        <div className="num flex items-center gap-2">
          <img src={Phone} alt="" />
          <span>pacargoinfo@gmail.com</span>
        </div>
        <div className="num flex items-center gap-2">
          <img src={Phone} alt="" />
          <span>238, Arimantab, Moska - USA.</span>
        </div>
      </div>
      <div className="bg-[var(--color-y)] flex justify-center  items-center gap-3 px-2">
        <img src={face} alt="" />
        <img src={insta} alt="" />
        <img src={linkedin} alt="" />
        <img src={youtube} alt="" />
      </div>
    </div>
  );
}
