import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { AppContext } from "../../Context/AppContext";
import toast from "react-hot-toast";
import { addItem } from "../../Service/ItemService";

function ItemForm() {
  const { categories = [], itemsData, setItemsData } = useContext(AppContext);

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const [data, setData] = useState({
    name: "",
    categoryId: "",
    price: "",
    description: "",
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!data.name || !data.categoryId || !data.price || !data.description) {
      toast.error("All fields are required");
      return;
    }

    if (!image) {
      toast.error("Please select an image");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("items", JSON.stringify(data));
      formData.append("file", image);

      const response = await addItem(formData);

      if (response.status === 201) {
        setItemsData((prev) => [...prev, response.data]);

        toast.success("Item added successfully");

        setData({
          name: "",
          categoryId: "",
          price: "",
          description: "",
        });

        setImage(null);
      } else {
        toast.error("Unable to add item");
      }
    } catch (error) {
      console.error(error);
      toast.error("Unable to add item");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="item-form-container"
      style={{ height: "100vh", overflowY: "auto" }}
    >
      <div className="mx-1 mb-4">
        <div className="row">
          <div className="card col-md-8 form-container">
            <div className="card-body">
              <form onSubmit={onSubmitHandler}>
                <div className="mb-3">
                  <label htmlFor="image">
                    <img
                      src={image ? URL.createObjectURL(image) : assets.upload}
                      alt="upload"
                      width={48}
                    />
                  </label>
                  <input
                    type="file"
                    id="image"
                    hidden
                    onChange={(e) => setImage(e.target.files[0])}
                  />
                </div>

                <div className="mb-3">
                  <label>Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Item Name"
                    onChange={onChangeHandler}
                    value={data.name}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>Category</label>
                  <select
                    name="categoryId"
                    className="form-control"
                    onChange={onChangeHandler}
                    value={data.categoryId}
                    required
                  >
                    <option value="">--Select Category--</option>
                    {categories.map((category) => (
                      <option
                        key={category.categoryId}
                        value={category.categoryId}
                      >
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label>Price</label>
                  <input
                    type="number"
                    name="price"
                    className="form-control"
                    placeholder="₹ 200.00"
                    onChange={onChangeHandler}
                    value={data.price}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>Description</label>
                  <textarea
                    rows="3"
                    name="description"
                    className="form-control"
                    placeholder="Item Description"
                    onChange={onChangeHandler}
                    value={data.description}
                    
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-warning w-100"
                  disabled={loading}
                >
                  {loading ? "Loading..." : "Save"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemForm;