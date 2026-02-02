import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/slices/productsSlice";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState("name");

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(filter.toLowerCase()),
  );

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sort === "price-low") return a.price - b.price;
    if (sort === "price-high") return b.price - a.price;
    return a.title.localeCompare(b.title);
  });

  if (status === "loading")
    return <div className="text-center py-8">Loading...</div>;
  if (status === "failed")
    return <div className="text-center py-8">Error loading products</div>;

  return (
    <div className="max-w-6xl mx-auto px-4">
      <h1 className="text-3xl font-bold mb-8">Outdoor Gear</h1>
      <div className="flex flex-col sm:flex-row gap-6 mb-8">
        <input
          type="text"
          placeholder="Search products..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full sm:w-auto px-4 py-2 border rounded"
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-full sm:w-auto px-4 py-2 border rounded"
        >
          <option value="name">Name</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sortedItems.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;
