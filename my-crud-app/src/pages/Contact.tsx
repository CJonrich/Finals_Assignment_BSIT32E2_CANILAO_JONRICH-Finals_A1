import Navbar from "../components/Navbar";
import Header from "../components/Header";
import ContactInfo from "../components/ContactInfo";
import Footer from "../components/Footer";
import PageContainer from "../components/PageContainer";

export default function Contact() {
  return (
    <>
      <Navbar />
      <Header
        title="Contact Me"
        subtitle="Reach out if you want to connect, collaborate, or simply start a friendly conversation about web development."
      />
      <PageContainer>
        <ContactInfo />
      </PageContainer>
      <Footer />
    </>
  );
}
