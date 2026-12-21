import React from "react";
import { Box, HStack, Heading, Text, VStack, useColorModeValue } from "@chakra-ui/react";
import { motion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: string;
  subtitle?: string;
};

// Shared animated section header: small accent label + big heading.
const SectionHeader: React.FC<Props> = ({ eyebrow, title, subtitle }) => {
  const eyebrowColor = useColorModeValue("purple.600", "purple.300");
  const titleColor = useColorModeValue("gray.800", "gray.100");

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <VStack alignItems={["center", "flex-start"]} spacing={2} mb={[6, 10]}>
        <HStack spacing={3}>
          <Box
            w="40px"
            h="2px"
            borderRadius="2px"
            bgGradient="linear(to right, #9F7AEA, #63B3ED)"
          />
          <Text
            fontSize="sm"
            fontWeight="bold"
            letterSpacing="0.2em"
            textTransform="uppercase"
            color={eyebrowColor}
          >
            {eyebrow}
          </Text>
        </HStack>
        <Heading fontSize={["3xl", "5xl"]} fontWeight="extrabold" color={titleColor}>
          {title}
        </Heading>
        {subtitle && (
          <Text
            fontSize={["md", "lg"]}
            color={useColorModeValue("gray.600", "gray.400")}
            maxW="640px"
            textAlign={["center", "left"]}
          >
            {subtitle}
          </Text>
        )}
      </VStack>
    </motion.div>
  );
};

export default SectionHeader;
