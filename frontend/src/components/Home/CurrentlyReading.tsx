import React from "react";
import {
  Box,
  HStack,
  Icon,
  Link,
  Progress,
  SimpleGrid,
  Tag,
  Text,
  VStack,
  useColorModeValue,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import {
  FaBookOpen,
  FaGraduationCap,
  FaFileAlt,
  FaFileCode,
  FaNewspaper,
  FaPencilAlt,
} from "react-icons/fa";
import { currentlyReading, lastShelfUpdate } from "@/data/reading";
import SectionHeader from "@/utils/SectionHeader";

const typeIcon = {
  book: FaBookOpen,
  article: FaNewspaper,
  paper: FaFileAlt,
  docs: FaFileCode,
  course: FaGraduationCap,
};

// The public "Currently Reading" shelf — a small commitment device.
// Update src/data/reading.ts and the section reflects it.
const CurrentlyReading: React.FC = () => {
  const cardBg = useColorModeValue("gray.50", "whiteAlpha.50");
  const cardBorder = useColorModeValue("gray.200", "whiteAlpha.100");
  const muted = useColorModeValue("gray.600", "gray.400");
  const tagColor = useColorModeValue("purple.600", "purple.300");

  return (
    <Box
      as="section"
      id="reading"
      w="full"
      px={["4vw", "7.5vw"]}
      py="10svh"
    >
      <VStack maxW="960px" margin="0 auto" alignItems={["center", "flex-start"]} w="full" spacing={8}>
        <SectionHeader
          eyebrow="Always learning"
          title="Currently Reading"
          subtitle="What's on my shelf right now — progress bar included so I can't quietly abandon anything."
        />

        <SimpleGrid columns={[1, null, 2, 3]} spacing={6} w="full">
          {currentlyReading.map((item, i) => {
            const IconFor = typeIcon[item.type] || FaBookOpen;
            return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
                  style={{ height: "100%" }}
                >
                  <VStack
                    as={item.url ? "a" : "div"}
                    {...(item.url
                      ? {
                          href: item.url,
                          target: "_blank",
                          rel: "noopener noreferrer",
                        }
                      : {})}
                    h="full"
                    justify="space-between"
                    bg={cardBg}
                    border="1px solid"
                    borderColor={cardBorder}
                    borderRadius="2xl"
                    p={6}
                    spacing={4}
                    align="flex-start"
                    _hover={item.url ? { borderColor: "purple.400" } : undefined}
                    transition="border-color .2s"
                  >
                  <VStack alignItems="flex-start" spacing={2}>
                    <HStack justifyContent="space-between" w="full">
                      <Icon
                        as={IconFor}
                        boxSize={6}
                        color={tagColor}
                        aria-label={item.type}
                      />
                      <Tag
                        size="sm"
                        borderRadius="full"
                        variant="subtle"
                        textTransform="uppercase"
                        letterSpacing="wider"
                        fontSize="xs"
                      >
                        {item.type}
                      </Tag>
                    </HStack>
                    <Text fontWeight="bold" fontSize="lg" lineHeight="short">
                      {item.title}
                    </Text>
                    <Text color={muted} fontSize="sm">
                      {item.author}
                    </Text>
                  </VStack>

                  {item.note && (
                    <Text color={muted} fontSize="sm" fontStyle="italic">
                      “{item.note}”
                    </Text>
                  )}

                  <VStack alignItems="flex-start" spacing={1} w="full">
                    <Progress
                      value={item.progress}
                      w="full"
                      h="6px"
                      borderRadius="full"
                      colorScheme="purple"
                      sx={{
                        "> div": {
                          bgGradient: "linear(to right, #9F7AEA, #63B3ED) !important",
                        },
                      }}
                    />
                    <HStack w="full" justifyContent="space-between">
                      <Text fontSize="xs" color={muted}>
                        updated {item.lastUpdated}
                      </Text>
                      <Text fontSize="xs" fontWeight="bold" color={tagColor}>
                        {item.progress}%
                      </Text>
                    </HStack>
                  </VStack>
                </VStack>
              </motion.div>
            );
          })}
        </SimpleGrid>

        <HStack spacing={2} color={muted} fontSize="sm" pt={2}>
          <Icon as={FaPencilAlt} boxSize={3} />
          <Text>
            Shelf last updated {lastShelfUpdate} ·{" "}
            <Link
              href="https://github.com/then00bprogrammer/MyPortfolio/edit/main/frontend/src/data/reading.ts"
              target="_blank"
              textDecoration="underline"
              _hover={{ color: tagColor }}
            >
              update it on GitHub
            </Link>
          </Text>
        </HStack>
      </VStack>
    </Box>
  );
};

export default CurrentlyReading;
