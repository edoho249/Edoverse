import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import RouterConfig from "./router";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <RouterConfig />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
