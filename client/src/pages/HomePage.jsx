import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const router = useNavigate();
  const [products, setProducts] = useState([]);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const getProducts = async () => {
    setIsLoading(true);
    try {
      setIsError(false);
      setIsLoading(true);
      const results = await axios("http://localhost:4001/products");
      setProducts(results.data.data);
      setIsLoading(false);
    } catch (error) {
      console.log("home fetch error", error);
      setIsError(true);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const _handleCreate = () => {
    router(`/product/create`);
  };

  const _handleClickView = (id) => {
    router(`/product/view/${id}`);
  };

  const _handleClickEdit = (id) => {
    router(`/product/edit/${id}`);
  };

  return (
    <div>
      {isLoading ? (
        <h1>Loading ....</h1>
      ) : isError ? (
        <h1>Request failed</h1>
      ) : (
        <div>
          <div className="app-wrapper">
            <h1 className="app-title">Products</h1>
            <button onClick={_handleCreate}>Create Product</button>
          </div>
          <div className="product-list">
            {products.map((product) => {
              return (
                <div className="product" key={product.id}>
                  <div className="product-preview">
                    <img
                      src="https://via.placeholder.com/250/250"
                      alt="some product"
                      width="250"
                      height="250"
                    />
                  </div>
                  <div className="product-detail">
                    <h1>Product name: {product.name} </h1>
                    <h2>Product price: {product.price}</h2>
                    <p>Product description: {product.description} </p>
                    <div className="product-actions">
                      <button
                        className="view-button"
                        onClick={() => _handleClickView(product.id)}
                      >
                        View
                      </button>
                      <button
                        className="edit-button"
                        onClick={() => _handleClickEdit(product.id)}
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                  <button className="delete-button">x</button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default HomePage;
