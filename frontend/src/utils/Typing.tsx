import { TypeAnimation } from "react-type-animation";
import { profile } from "@/data/profile";

const Typing: React.FC = () => {
  return (
    <TypeAnimation
      sequence={profile.roles.flatMap((role) => [role, 1000])}
      wrapper="span"
      speed={50}
      style={{ fontSize: "2em", display: "inline-block" }}
      repeat={Infinity}
    />
  );
};

export default Typing;
