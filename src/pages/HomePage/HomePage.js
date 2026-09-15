import React, { useEffect, useState } from "react";
import styles from "./HomePage.module.css";
import ProductList from "../../components/Product/ProductList/ProductList";
import FilterSidebar from "../../components/FilterSidebar/FilterSidebar";
import { useDispatch, useSelector } from "react-redux";
import {
  getProductAsyncState,
  productSelector,
} from "../../redux/reducers/productsReducer";
import data from "../../utils/data";

function HomePage() {
  const dispatch = useDispatch();
  const [query, setQuery] = useState("");

  // const [priceRange, setPriceRange] = useState(75000);
  const [priceRange, setPriceRange] = useState(75000);

  const [categories, setCategories] = useState({
    "men's clothing": false,
    "women's clothing": false,
    electronics: false,
    jewelery: false,
  });

  const { products } = useSelector(productSelector);

  // Fetch products on app mount
  useEffect(() => {
    dispatch(getProductAsyncState(data));
  }, [dispatch]);

  console.log("Datata>>>", products);
  const filteredProducts = products.filter((p) => {
    console.log("catergkruuu", p.category);
    const matchesSearch = p.title.toLowerCase().includes(query.toLowerCase());

    const price = priceRange >= p.price;
    const activeCategories = Object.keys(categories).filter(
      (key) => categories[key],
    );

    // console.log("Active Categoru>>", activeCategories);
    const matchesCategory =
      activeCategories.length === 0 || activeCategories.includes(p.category);

    console.log("Active Categoru>>", activeCategories.includes(p.category));
    return matchesSearch && price && matchesCategory;
  });
  // Rerender the products if the search or filter parameters change

  // Display loader while products are fetching using the Loader Component

  return (
    <div className={styles.homePageContainer}>
      <FilterSidebar
        products={filteredProducts}
        setPriceRange={setPriceRange}
        setCategories={setCategories}
        priceRange={priceRange}
      />
      <form className={styles.form}>
        <input
          type="search"
          placeholder="Search By Name"
          className={styles.searchInput}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>

      {products.length ? (
        <ProductList products={filteredProducts} onCart={false} />
      ) : null}
    </div>
  );
}

export default HomePage;
