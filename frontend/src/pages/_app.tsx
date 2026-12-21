import { ChakraProvider, ColorModeScript } from "@chakra-ui/react";
import { ThemeProvider } from "../ThemeContext";
import { theme } from "../chakra/theme";
import Layout from "../Layout/Layout";
import type { ReactElement, ReactNode } from "react";
import type { NextPage } from "next";
import type { AppProps } from "next/app";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/700.css";
import "../styles/button.css";
import "../styles/container.css";
import "../styles/blog.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode;
};

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

export default function App({ Component, pageProps }: AppPropsWithLayout) {
  const getLayout = Component.getLayout;
  if (getLayout === undefined) {
    return (
      <>
        <ColorModeScript initialColorMode={theme.config.initialColorMode} />
        <ThemeProvider>
          <ChakraProvider theme={theme}>
            <Analytics />
            <SpeedInsights />
            <Layout>
              <Component {...pageProps} />
            </Layout>
          </ChakraProvider>
        </ThemeProvider>
      </>
    );
  } else
    return (
      getLayout(
        <ThemeProvider>
          <ChakraProvider theme={theme}>
            <Component {...pageProps} />
          </ChakraProvider>
        </ThemeProvider>
      )
    );
}
