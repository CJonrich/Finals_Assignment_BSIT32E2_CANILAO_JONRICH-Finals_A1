import Navbar from "../components/Navbar";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";
import PageContainer from "../components/PageContainer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Header
        title="Creative Developer Portfolio"
        subtitle="This is my personal portfolio where I share my background, the skills I am developing, and the kind of web projects I want to create."
      />
      <PageContainer>
        <HeroSection />
      </PageContainer>
      <Footer />
    </>
  );
}
