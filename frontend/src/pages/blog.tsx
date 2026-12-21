import React from "react";
import Head from "next/head";
import Link from "next/link";
import {
  Box,
  HStack,
  Heading,
  SimpleGrid,
  Tag,
  Text,
  VStack,
  useColorModeValue,
  Icon,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { FaRegClock, FaCalendarAlt, FaArrowRight } from "react-icons/fa";
import { GetStaticProps } from "next";
import { getSortedPostMetas, PostMeta } from "@/lib/posts";

type Props = { posts: PostMeta[] };

const Blog: React.FC<Props> = ({ posts }) => {
  const cardBg = useColorModeValue("gray.50", "whiteAlpha.50");
  const cardBorder = useColorModeValue("gray.200", "whiteAlpha.100");
  const muted = useColorModeValue("gray.600", "gray.400");
  const accent = useColorModeValue("purple.600", "purple.300");

  return (
    <>
      <Head>
        <title>Blog · Nikhil's Portfolio</title>
        <meta
          name="description"
          content="Notes on web development, side projects and whatever I'm learning."
        />
      </Head>

      <Box
        w="full"
        px={["4vw", "7.5vw"]}
        mt={["12svh", "15svh"]}
        pb="10svh"
        minH="90svh"
      >
        <VStack maxW="1000px" margin="0 auto" alignItems={["center", "flex-start"]} w="full" spacing={10}>
          <VStack alignItems={["center", "flex-start"]} spacing={3}>
            <HStack spacing={3}>
              <Box w="40px" h="2px" bgGradient="linear(to right, #9F7AEA, #63B3ED)" borderRadius="2px" />
              <Text fontSize="sm" fontWeight="bold" letterSpacing="0.2em" textTransform="uppercase" color={accent}>
                Words
              </Text>
            </HStack>
            <Heading fontSize={["3xl", "5xl"]} fontWeight="extrabold">
              Blog
            </Heading>
            <Text color={muted} fontSize="lg" maxW="640px" textAlign={["center", "left"]}>
              Notes on web development, side projects, and whatever I'm
              deep-diving into lately.
            </Text>
          </VStack>

          {posts.length === 0 ? (
            <Text color={muted}>No posts yet — the first one is brewing.</Text>
          ) : (
            <SimpleGrid columns={[1, null, 2]} spacing={6} w="full">
              {posts.map((post, i) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                  style={{ height: "100%" }}
                >
                  <Link href={`/blog/${post.slug}`} style={{ height: "100%", display: "block" }}>
                    <VStack
                      h="full"
                      align="flex-start"
                      justify="space-between"
                      bg={cardBg}
                      border="1px solid"
                      borderColor={cardBorder}
                      borderRadius="2xl"
                      p={7}
                      spacing={4}
                      _hover={{ borderColor: "purple.400", transform: "translateY(-4px)" }}
                      transition="all .2s ease"
                      cursor="pointer"
                    >
                      <VStack alignItems="flex-start" spacing={3}>
                        <Heading fontSize="xl" fontWeight="bold" lineHeight="short">
                          {post.title}
                        </Heading>
                        <Text color={muted} fontSize="sm">
                          {post.description}
                        </Text>
                      </VStack>
                      <VStack alignItems="flex-start" spacing={3} w="full">
                        <HStack spacing={4} color={muted} fontSize="xs">
                          <HStack spacing={1}>
                            <Icon as={FaCalendarAlt} />
                            <Text>{post.date}</Text>
                          </HStack>
                          <HStack spacing={1}>
                            <Icon as={FaRegClock} />
                            <Text>{post.readingTime}</Text>
                          </HStack>
                        </HStack>
                        <HStack spacing={2} flexWrap="wrap" justifyContent="space-between" w="full">
                          <HStack spacing={2}>
                            {post.tags.slice(0, 3).map((tag) => (
                              <Tag
                                key={tag}
                                size="sm"
                                borderRadius="full"
                                variant="subtle"
                                colorScheme="purple"
                              >
                                {tag}
                              </Tag>
                            ))}
                          </HStack>
                          <Icon as={FaArrowRight} color={accent} />
                        </HStack>
                      </VStack>
                    </VStack>
                  </Link>
                </motion.div>
              ))}
            </SimpleGrid>
          )}
        </VStack>
      </Box>
    </>
  );
};

export const getStaticProps: GetStaticProps<Props> = async () => {
  return {
    props: { posts: getSortedPostMetas() },
  };
};

export default Blog;
