import React from "react";
import {
  Badge,
  Box,
  HStack,
  ListItem,
  Stack,
  Text,
  UnorderedList,
  VStack,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { experiences } from "@/data/experience";
import SectionHeader from "@/utils/SectionHeader";

// Vertical timeline of work / education, newest first.
// Edit entries in src/data/experience.ts.
const Experience: React.FC = () => {
  const lineColor = useColorModeValue("gray.200", "whiteAlpha.200");
  const cardBg = useColorModeValue("gray.50", "whiteAlpha.50");
  const cardBorder = useColorModeValue("gray.200", "whiteAlpha.100");
  const periodColor = useColorModeValue("purple.600", "purple.300");
  const textColor = useColorModeValue("gray.600", "gray.400");

  return (
    <Box
      as="section"
      id="experience"
      w="full"
      px={["4vw", "7.5vw"]}
      py={["10svh", "10svh"]}
    >
      <VStack maxW="960px" margin="0 auto" alignItems={["center", "flex-start"]} w="full">
        <SectionHeader
          eyebrow="Where I've been"
          title="Experience"
          subtitle="Roles, freelance work and education — the short version of the story so far."
        />

        <VStack position="relative" spacing={[8, 10]} alignItems="flex-start" w="full">
          <Box
            position="absolute"
            left="9px"
            top="6px"
            bottom="6px"
            w="2px"
            bg={lineColor}
            borderRadius="2px"
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              style={{ width: "100%" }}
            >
              <HStack alignItems="flex-start" spacing={[5, 8]} w="full">
                <Box
                  w="20px"
                  h="20px"
                  mt="6px"
                  flexShrink={0}
                  borderRadius="full"
                  bgGradient="linear(to bottom right, #9F7AEA, #63B3ED)"
                  boxShadow="0 0 0 4px rgba(159, 122, 234, 0.2)"
                />
                <Stack
                  w="full"
                  bg={cardBg}
                  border="1px solid"
                  borderColor={cardBorder}
                  borderRadius="2xl"
                  px={[5, 7]}
                  py={[5, 6]}
                  spacing={3}
                  _hover={{ borderColor: "purple.400", transition: "border-color .2s" }}
                >
                  <VStack alignItems="flex-start" spacing={1}>
                    <Text fontSize={["sm", "md"]} fontWeight="bold" color={periodColor}>
                      {exp.period}
                    </Text>
                    <HStack flexWrap="wrap" spacing={2}>
                      <Text fontSize={["lg", "xl"]} fontWeight="extrabold">
                        {exp.role}
                      </Text>
                      <Text color={textColor} fontWeight="medium">
                        · {exp.company}
                      </Text>
                    </HStack>
                  </VStack>
                  <UnorderedList spacing={1.5} color={textColor}>
                    {exp.points.map((point, j) => (
                      <ListItem key={j} fontSize={["sm", "md"]}>
                        {point}
                      </ListItem>
                    ))}
                  </UnorderedList>
                  {exp.tech && (
                    <HStack spacing={2} flexWrap="wrap" pt={1}>
                      {exp.tech.map((t) => (
                        <Badge
                          key={t}
                          variant="subtle"
                          borderRadius="full"
                          px={3}
                          py={1}
                          fontSize="xs"
                          fontWeight="semibold"
                        >
                          {t}
                        </Badge>
                      ))}
                    </HStack>
                  )}
                </Stack>
              </HStack>
            </motion.div>
          ))}
        </VStack>
      </VStack>
    </Box>
  );
};

export default Experience;
