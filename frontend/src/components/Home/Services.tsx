import React from "react";
import client from "@/client";
import {
  Box,
  Button,
  Divider,
  HStack,
  Heading,
  Icon,
  Image,
  Stack,
  Text,
  VStack,
  Wrap,
  useColorModeValue,
} from "@chakra-ui/react";

import {
  SiReact,
  SiNodedotjs,
  SiPython,
  SiMongodb,
  SiNeo4J,
} from "react-icons/si";
import { TbBrandCpp } from "react-icons/tb";

import Frame from "@/utils/Frame";
import { useTheme } from "@/ThemeContext";
import OutlineButton from "@/utils/OutlineButton";
import SolidButton from "@/utils/SolidButton";

const Services:React.FC = () => {
  const {
    isThemeOn,
    toggleTheme,
    buttonColor,
    headingColor,
    iconColor,
    sidelineColor,
    frameColor,
    sidebarColor,
    footerBgImage,
  } = useTheme();
  const [servicesSubtitle, setServicesSubtitle] = React.useState("I build for the web with the MERN stack — MongoDB, Express, React and Node — with Next.js when I want the UX to feel instant. Flask is my pick for APIs and machine-learning-backed features, and I've shipped production sites on Sanity as a headless CMS. Lately I'm deep in TypeScript, system design and writing about what I learn.");

  React.useEffect(() => {
    client.fetch(`*[_type == \"siteContent\"][0]{servicesSubtitle}`).then((data) => {
      setServicesSubtitle(data?.servicesSubtitle || "I build for the web with the MERN stack — MongoDB, Express, React and Node — with Next.js when I want the UX to feel instant. Flask is my pick for APIs and machine-learning-backed features, and I've shipped production sites on Sanity as a headless CMS. Lately I'm deep in TypeScript, system design and writing about what I learn.");
    });
  }, []);
  return (
    <HStack
      minH="100svh"
      w="full"
      pl="7.5vw"
      pr="7.5vw"
      justifyContent="space-between"
      color="black"
    >
      <Stack width="full" direction={["column-reverse", "row"]}>
        <VStack
          w={["100%", "70%"]}
          alignItems="flex-start"
          pl={["0%", "4.25vw"]}
          pr={["0%", "2.125vw"]}
          lineHeight="2"
          letterSpacing="wider"
        >
          <Box p={5} position="relative">
            <Frame />
            <Image src="./services.jpg"></Image>
          </Box>
          <Heading
            mt="2.5svh"
            mb="2.5svh"
            fontWeight="medium"
            color={useColorModeValue("gray.800", "gray.100")}
            display={["none", "flex"]}
          >
            WEB DEVELOPER
          </Heading>
          <Wrap
            ml="auto"
            color={useColorModeValue("black", iconColor)}
            display={["flex", "none"]}
            marginTop={["2.5svh", "0"]}
            marginBottom={["2.5svh", "0"]}
          >
            <Icon as={SiReact} boxSize={["10", "20"]} p={2}></Icon>
            <Icon as={SiNodedotjs} boxSize={["10", "20"]} p={2}></Icon>
            <Icon as={SiMongodb} boxSize={["10", "20"]} p={2}></Icon>
            <Icon as={SiPython} boxSize={["10", "20"]} p={2}></Icon>
            <Icon as={SiNeo4J} boxSize={["10", "20"]} p={2}></Icon>
            <Icon as={TbBrandCpp} boxSize={["10", "20"]} p={2}></Icon>
          </Wrap>

          <Text color={useColorModeValue("gray.600", "gray.400")} mb="2.5svh">
            {servicesSubtitle}
          </Text>
          <HStack>
            <a href="https://www.fiverr.com/nikhil03_" target="_blank">
            <SolidButton>My Services</SolidButton>
            </a>
            <OutlineButton
              onClick={() => {
                const section = document.querySelector("#projects");
                section?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              Read More
            </OutlineButton>
          </HStack>
        </VStack>
        <VStack marginBottom={["2.5svh", "0"]} pr='4.25vw' pl='2.125vw'>
          <Heading
            fontSize={["4xl", "7xl"]}
            fontWeight="extrabold"
            color={useColorModeValue("gray.700", headingColor)}
          >
            SERVICES
          </Heading>
          <Heading
            fontSize={["4xl", "7xl"]}
            fontWeight="extrabold"
            color={useColorModeValue("gray.700", headingColor)}
          >
            & TECH
          </Heading>
          <VStack
            paddingLeft="30%"
            color={useColorModeValue("black", iconColor)}
            display={["none", "flex"]}
          >
            <HStack ml="auto">
              <Icon as={SiReact} boxSize="20" p={2}></Icon>
              <Icon as={SiNodedotjs} boxSize="20" p={2}></Icon>
              <Icon as={SiMongodb} boxSize="20" p={2}></Icon>
            </HStack>
            <HStack ml="auto">
              <Icon as={SiPython} boxSize="20" p={2}></Icon>
              <Icon as={SiNeo4J} boxSize="20" p={2}></Icon>
            </HStack>
            <HStack ml="auto">
              <Icon as={TbBrandCpp} boxSize="20" p={2}></Icon>
            </HStack>
          </VStack>
        </VStack>
      </Stack>
    </HStack>
  );
};

export default Services;
