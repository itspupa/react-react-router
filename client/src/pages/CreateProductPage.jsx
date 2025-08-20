import { useNavigate } from "react-router-dom";
import CreateProductForm from "../components/CreateProductForm";
import axios from "axios";

function CreateProductPage() {
  const router = useNavigate();

  const _handleSubmit = async (data) => {
    try {
      const res = await axios.post("http://localhost:4001/products", data);
      if (res.status === 200) {
        router("/");
      }
    } catch (error) {
      console.log("create error", error);
    }
  };

  const _handleBacktoHome = () => {
    router("/");
  };

  return (
    <div>
      <h1>Create Product Page</h1>
      <CreateProductForm onSubmit={_handleSubmit} />
      <button onClick={_handleBacktoHome}>Back to Home</button>
    </div>
  );
}

export default CreateProductPage;
