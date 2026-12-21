import React from "react";
import Head from "next/head";

import {
  Divider,
  Stack,
  VStack,
  useColorModeValue,
  Flex,
  Box,
} from "@chakra-ui/react";
import Snowfall from "react-snowfall";

import Banner from "@/components/Home/Banner";
import Services from "@/components/Home/Services";
import Projects from "@/components/Home/Projects";
import Experience from "@/components/Home/Experience";
import CurrentlyReading from "@/components/Home/CurrentlyReading";
import ContactMe from "@/components/Home/ContactMe";

import Social from "@/utils/Social";
import { useTheme } from "../ThemeContext";

const index = () => {
  const { isThemeOn, sidelineColor } = useTheme();
  return (
    <>
      <Head>
        <title>Nikhil's Portfolio</title>
      </Head>

      <Stack bg={useColorModeValue("white", "black")} spacing={0}>
        {isThemeOn && <Snowfall snowflakeCount={600} />}

        <Banner />
        <Social />
        <VStack position="relative" spacing={0}>
          <Divider
            width="1px"
            height="full"
            display={["none", "flex"]}
            position="absolute"
            left="7.5vw"
            bg={useColorModeValue("black", sidelineColor)}
          ></Divider>
          <Box as="section" id="services" w="full">
            <Services />
          </Box>
          <Flex h={["0", "10svh"]} />
          <Projects />
          <Experience />
          <CurrentlyReading />
          <ContactMe />
          <Divider
            width="1px"
            height="full"
            display={["none", "flex"]}
            position="absolute"
            right="7.5vw"
            bg={useColorModeValue("black", sidelineColor)}
          ></Divider>
        </VStack>
      </Stack>
    </>
  );
};

export default index;
