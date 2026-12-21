import React from "react";
import { Divider, HStack, Icon, useColorModeValue } from "@chakra-ui/react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaTwitter,
} from "react-icons/fa6";
import { SiLeetcode, SiCodeforces } from "react-icons/si";
import { motion } from "framer-motion";
import { useTheme } from "@/ThemeContext";
import { profile } from "@/data/profile";

const iconMap: Record<string, any> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  leetcode: SiLeetcode,
  codeforces: SiCodeforces,
  twitter: FaTwitter,
  email: FaEnvelope,
};

const SocialButton: React.FC<{
  href: string;
  icon: any;
  label: string;
}> = ({ href, icon }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="social link"
    whileHover={{
      scale: 1.2,
      rotate: 360,
      transition: { duration: 0.6 },
    }}
  >
    <Icon as={icon} cursor="pointer" boxSize={["6", "10"]} />
  </motion.a>
);

const Social: React.FC = () => {
  const { sidelineColor, iconColor } = useTheme();
  return (
    <HStack
      h="5svh"
      w={["100%", "70%"]}
      marginRight="auto"
      justifyContent="center"
      alignItems="center"
      marginTop="5svh"
      marginBottom={["5svh", "10svh"]}
    >
      <Divider
        bg={useColorModeValue("black", sidelineColor)}
        orientation="horizontal"
        height="1px"
      />
      <HStack
        color={useColorModeValue("gray.800", iconColor)}
        marginLeft="30px"
        marginRight="30px"
        spacing={5}
      >
        {profile.socials.map((social) => (
          <SocialButton
            key={social.label}
            href={social.href}
            icon={iconMap[social.icon]}
            label={social.label}
          />
        ))}
      </HStack>
      <Divider
        bg={useColorModeValue("black", sidelineColor)}
        orientation="horizontal"
        height="1px"
      />
    </HStack>
  );
};

export default Social;
