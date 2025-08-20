import { useNavigate, useParams } from "react-router-dom";
import EditProductForm from "../components/EditProductForm";
import { useEffect, useState } from "react";
import axios from "axios";

function EditProductPage() {
  const router = useNavigate();
  const id = useParams().id;

  const [_data, _setData] = useState([]);
  const [_isLoading, _setIsLoading] = useState(true);
  const [_isError, _setIsError] = useState(false);

  useEffect(() => {
    if (id) {
      _fetchData(id);
    }
  }, [id]);

  const _fetchData = async (id) => {
    _setIsLoading(true);
    try {
      const res = await axios.get(`http://localhost:4001/products/${id}`);
      if (res.status === 200) {
        _setData(res.data.data);
        _setIsLoading(false);
      }
    } catch (error) {
      console.log("error fetch product id", error);
      _setIsError(true);
      _setIsLoading(false);
    }
  };

  const _handleBack = () => {
    router("/");
  };

  const _handleSubmit = async (data) => {
    _setIsLoading(true);
    try {
      const res = await axios.put(`http://localhost:4001/products/${id}`, data);
      if (res.status === 200) {
        router("/");
      }
    } catch (error) {
      _setIsLoading(false);
    }
  };

  return (
    <div>
      {_isLoading ? (
        <h1>Loading ....</h1>
      ) : _isError ? (
        <h1>Request failed</h1>
      ) : (
        <div>
          <h1>Edit Product Page</h1>
          <EditProductForm initialValue={_data} onSubmit={_handleSubmit} />
          <button onClick={_handleBack}>Back to Home</button>
        </div>
      )}
    </div>
  );
}

export default EditProductPage;
