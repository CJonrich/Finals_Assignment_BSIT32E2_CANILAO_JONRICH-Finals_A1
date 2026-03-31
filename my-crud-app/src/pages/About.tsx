import Navbar from "../components/Navbar";
import Header from "../components/Header";
import BioContent from "../components/BioContent";
import Footer from "../components/Footer";
import PageContainer from "../components/PageContainer";

export default function About() {
  return (
    <>
      <Navbar />
      <Header
        title="About Me"
        subtitle="Learn more about who I am, what interests me in technology, and how I am growing through web development."
      />
      <PageContainer>
        <BioContent />
      </PageContainer>
      <Footer />
    </>
  );
}
