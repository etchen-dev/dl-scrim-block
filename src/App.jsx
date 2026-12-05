import AddScrim from "./components/AddScrim";
import Header from "./components/Header";
import Hero from "./components/Hero";

const App = () => {
  return (
    <>
      <Header />
      <Hero />
      <main className="max-w-6xl mx-auto flex items-center justify-center mt-4">
        <AddScrim />
      </main>
    </>
  );
};

export default App;
