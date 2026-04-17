import ProductsList from "./pages/ProductsList";

function App() {
  
  return (
    <div className="space-y-8">
     
      <section>
        <h2 className="text-2xl font-bold mb-6">Our Products</h2>
        <ProductsList />
      </section>
    </div>
  );
}

export default App;