import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export const metadata = {
  title: "ProprofileSolutions | Premium Digital Agency",
  description:
    "We Build Brands That People Remember. Social Media Marketing, Branding, Website Development, Video Production, Photography, E-commerce & AI Solutions.",
  keywords:
    "digital marketing agency, social media marketing, website development, video production, photography, AI solutions, Lahore, Dubai",
  openGraph: {
    title: "ProprofileSolutions | Premium Digital Agency",
    description:
      "We Build Brands That People Remember. Premium digital solutions for modern brands.",
    type: "website",
  },
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 30, // 30 minutes
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export default function RootLayout({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="bg-[#0D0D0D] text-white min-h-screen font-inter antialiased overflow-x-hidden">
        {children}
      </div>
    </QueryClientProvider>
  );
}
