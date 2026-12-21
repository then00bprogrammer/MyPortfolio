import React from "react";
import Head from "next/head";
import Link from "next/link";
import {
  Box,
  HStack,
  Heading,
  Icon,
  Tag,
  Text,
  VStack,
  useColorModeValue,
} from "@chakra-ui/react";
import { FaArrowLeft, FaCalendarAlt, FaRegClock } from "react-icons/fa";
import { GetStaticPaths, GetStaticProps } from "next";
import { getAllSlugs, getPostBySlug, Post } from "@/lib/posts";

type Props = { post: Post };

const PostPage: React.FC<Props> = ({ post }) => {
  const muted = useColorModeValue("gray.600", "gray.400");
  const accent = useColorModeValue("purple.600", "purple.300");

  return (
    <>
      <Head>
        <title>{post.title} · Nikhil's Portfolio</title>
        <meta name="description" content={post.description} />
      </Head>

      <Box w="full" px={["4vw", "7.5vw"]} mt={["12svh", "15svh"]} pb="10svh" minH="90svh">
        <VStack maxW="760px" margin="0 auto" alignItems="flex-start" w="full" spacing={8}>
          <Link href="/blog">
            <HStack spacing={2} color={muted} fontSize="sm" _hover={{ color: accent }}>
              <Icon as={FaArrowLeft} boxSize={3} />
              <Text>Back to all posts</Text>
            </HStack>
          </Link>

          <VStack alignItems="flex-start" spacing={4}>
            <Heading fontSize={["2xl", "4xl"]} fontWeight="extrabold" lineHeight="short">
              {post.title}
            </Heading>
            <HStack spacing={4} color={muted} fontSize="sm">
              <HStack spacing={1}>
                <Icon as={FaCalendarAlt} />
                <Text>{post.date}</Text>
              </HStack>
              <HStack spacing={1}>
                <Icon as={FaRegClock} />
                <Text>{post.readingTime}</Text>
              </HStack>
            </HStack>
            {post.tags.length > 0 && (
              <HStack spacing={2} flexWrap="wrap">
                {post.tags.map((tag) => (
                  <Tag key={tag} size="sm" borderRadius="full" variant="subtle" colorScheme="purple">
                    {tag}
                  </Tag>
                ))}
              </HStack>
            )}
          </VStack>

          <Box
            as="article"
            className="blog-content"
            w="full"
            bg={useColorModeValue("gray.50", "whiteAlpha.50")}
            border="1px solid"
            borderColor={useColorModeValue("gray.200", "whiteAlpha.100")}
            borderRadius="2xl"
            px={[6, 10]}
            py={[8, 10]}
          >
            <div dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
          </Box>
        </VStack>
      </Box>
    </>
  );
};

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: getAllSlugs().map((slug) => ({ params: { slug } })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const post = await getPostBySlug(params!.slug as string);
  return { props: { post } };
};

export default PostPage;
