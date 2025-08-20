import { useState } from "react";

function EditProductForm({ initialValue, onSubmit }) {
  const [_formData, _setFormData] = useState({ ...initialValue });

  const _handleChange = (e) => {
    let { name, value } = e.target;
    _setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const _handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(_formData);
  };

  return (
    <form className="product-form" onSubmit={_handleSubmit}>
      <h1>Edit Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            onChange={_handleChange}
            defaultValue={initialValue.name}
          />
        </label>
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
            defaultValue={initialValue.image}
          />
        </label>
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
            defaultValue={initialValue.price}
          />
        </label>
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
            defaultValue={initialValue.description}
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit">Update</button>
      </div>
    </form>
  );
}

export default EditProductForm;
