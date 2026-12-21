import React from "react";
import Link from "next/link";
import {
  Box,
  Flex,
  Heading,
  VStack,
  HStack,
  useColorModeValue,
  Center,
  Text,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import Typing from "@/utils/Typing";
import OutlineButton from "@/utils/OutlineButton";
import SolidButton from "@/utils/SolidButton";
import CustomLottiePlayer from "@/utils/CustomLottiePlayer";
import { useTheme } from "@/ThemeContext";
import { profile } from "@/data/profile";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

const Banner: React.FC = () => {
  const { headingColor, homeLottie } = useTheme();
  const subtextColor = useColorModeValue("gray.600", "gray.300");

  return (
    <Flex
      w={["100vw", `calc(100vw - 12px)`]}
      h="85svh"
      flexDirection={["column-reverse", "row"]}
      marginTop="15svh"
      position="relative"
      overflow="hidden"
    >
      {/* Decorative gradient glows */}
      <Box
        position="absolute"
        top="-10%"
        left="-10%"
        w="40vw"
        h="40vw"
        borderRadius="full"
        bgGradient="radial-gradient(circle, rgba(159,122,234,0.18) 0%, transparent 65%)"
        filter="blur(40px)"
        pointerEvents="none"
      />
      <Box
        position="absolute"
        bottom="-15%"
        right="-5%"
        w="45vw"
        h="45vw"
        borderRadius="full"
        bgGradient="radial-gradient(circle, rgba(99,179,237,0.15) 0%, transparent 65%)"
        filter="blur(40px)"
        pointerEvents="none"
      />

      <VStack
        w={["100%", "50%"]}
        h={["50%", "100%"]}
        justifyContent="center"
        alignItems={["center", "flex-start"]}
        spacing={0}
        position="relative"
        px={["4vw", 0]}
      >
        <motion.div {...fadeUp} transition={{ duration: 0.5, ease: "easeOut" }}>
          <HStack
            spacing={2}
            px={4}
            py={2}
            borderRadius="full"
            border="1px solid"
            borderColor={useColorModeValue("purple.200", "whiteAlpha.200")}
            bg={useColorModeValue("purple.50", "whiteAlpha.50")}
            mb={5}
          >
            <Box
              w="8px"
              h="8px"
              borderRadius="full"
              bg="#48BB78"
              boxShadow="0 0 0 0 rgba(72, 187, 120, 0.6)"
              sx={{
                animation: "pulse-dot 1.8s ease-out infinite",
                "@keyframes pulse-dot": {
                  "0%": { boxShadow: "0 0 0 0 rgba(72, 187, 120, 0.6)" },
                  "70%": { boxShadow: "0 0 0 8px rgba(72, 187, 120, 0)" },
                  "100%": { boxShadow: "0 0 0 0 rgba(72, 187, 120, 0)" },
                },
              }}
            />
            <Text
              fontSize="xs"
              fontWeight="semibold"
              letterSpacing="wide"
              color={subtextColor}
            >
              Open to new opportunities
            </Text>
          </HStack>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
        >
          <Heading
            size={["2xl", "3xl"]}
            color={useColorModeValue("gray.700", headingColor)}
            fontWeight="bold"
          >
            Hi there, I'm
          </Heading>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
        >
          <Heading
            size={["3xl", "4xl"]}
            mb="2.5svh"
            fontWeight="extrabold"
            letterSpacing="tight"
            bgGradient="linear(to right, #9F7AEA, #B794F4, #63B3ED)"
            bgClip="text"
            _light={{ color: "transparent" }}
          >
            {profile.name}
          </Heading>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
        >
          <Box
            fontSize={["xs", "xl"]}
            color={useColorModeValue("gray.800", headingColor)}
            fontWeight="medium"
            minH="3em"
          >
            <Typing />
          </Box>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
        >
          <HStack mt="2.5svh">
            <Link href="./contact">
              <SolidButton>Contact Me</SolidButton>
            </Link>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
              <OutlineButton>My Resume</OutlineButton>
            </a>
          </HStack>
        </motion.div>
      </VStack>

      <Flex
        w={["100%", "50%"]}
        minH={["50%", "100%"]}
        justifyContent="center"
        alignItems="center"
        position="relative"
        p={["10%", "5%"]}
      >
        <Center>
          <CustomLottiePlayer src={homeLottie} />
        </Center>
      </Flex>
    </Flex>
  );
};

export default Banner;
