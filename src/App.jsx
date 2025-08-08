import Header from "./components/Header";
import ProductList from "./components/ProductList";

function App() {
  return (
    <>
      <div className="min-h-screen bg-gray-100 p-6 container mx-auto">
        <Header />
        <h1 className="text-3xl font-bold mb-6">Product Catalog</h1>

        <ProductList />
      </div>
    </>
  );
}

export default App;
