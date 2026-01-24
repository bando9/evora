import Hello from "./components/hello";

const Home = () => {
  console.log("just test this words");

  return (
    <main>
      <div className="text-5xl underline">Welcome to Nextjs</div>
      <Hello />
    </main>
  );
};

export default Home;
