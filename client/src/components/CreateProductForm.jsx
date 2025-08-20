import { useState } from "react";
import * as Yup from "yup";

function CreateProductForm({ onSubmit }) {
  const [_formData, _setFormData] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
  });
  const [_errorData, _setErrorData] = useState({});

  const productSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
    image: Yup.string().required("Image is required"),
    price: Yup.number()
      .positive("Price must be positive")
      .required("Price is required"),
    description: Yup.string()
      .min(10, "Description must be at least 10 characters")
      .required(),
  });

  const _handleChange = (e) => {
    let { name, value } = e.target;
    _setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const _handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const validatedData = await productSchema.validate(_formData, {
        abortEarly: false,
      });
      _setErrorData({});
      onSubmit(validatedData);
    } catch (err) {
      console.log("err", err);
      if (err.inner) {
        const formattedErrors = {};
        err.inner.forEach((error) => {
          formattedErrors[error.path] = error.message;
        });
        _setErrorData(formattedErrors);
      }
    }
  };

  return (
    <form className="product-form" onSubmit={_handleSubmit}>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            onChange={_handleChange}
          />
        </label>
        {_errorData.name && (
          <span style={{ color: "red", fontSize: "16" }}>
            *{_errorData.name}
          </span>
        )}
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            onChange={_handleChange}
          />
        </label>
        {_errorData.image && (
          <span style={{ color: "red", fontSize: "16" }}>
            *{_errorData.image}
          </span>
        )}
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            onChange={_handleChange}
          />
        </label>
        {_errorData.price && (
          <span style={{ color: "red", fontSize: "16" }}>
            *{_errorData.price}
          </span>
        )}
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            onChange={_handleChange}
            rows={4}
            cols={30}
          />
        </label>
        {_errorData.description && (
          <span style={{ color: "red", fontSize: "16" }}>
            *{_errorData.description}
          </span>
        )}
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default CreateProductForm;
