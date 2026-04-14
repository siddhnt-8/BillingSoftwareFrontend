import { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import toast from "react-hot-toast";
import { addCategory } from "../../Service/CategoryService";
import { AppContext } from "../../Context/AppContext.jsx";

const CategoryForm = () => {
  const { categories, setCategories } = useContext(AppContext);

  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);

  const [data, setData] = useState({
    name: "",
    description: "",
    bgColor: "#2c2c2c",
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!data.name || !data.description) {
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
      formData.append("category", JSON.stringify(data));
      formData.append("file", image);

      const response = await addCategory(formData);

      if (response.status === 201) {
        setCategories((prev) => [...prev, response.data]);

        toast.success("Category added successfully");

        setData({
          name: "",
          description: "",
          bgColor: "#2c2c2c",
        });

        setImage(null);
      }
    } catch (e) {
      console.error(e);
      toast.error("Failed to add category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="item-form-container"
      style={{ height: "100vh", overflowY: "auto" }}
    >
      <div className="mx-2 mt-2">
        <div className="row">
          <div className="card col-md-12 form-container">
            <div className="card-body">
              <form onSubmit={onSubmitHandler}>
                <div className="mb-3">
                  <label htmlFor="image" className="form-label">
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
                    required
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Category Name"
                    onChange={onChangeHandler}
                    value={data.name}
                    required
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label">Description</label>
                  <textarea
                    rows="4"
                    name="description"
                    className="form-control"
                    placeholder="Category Description"
                    onChange={onChangeHandler}
                    value={data.description}
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label">Background Color</label>
                  <br />
                  <input
                    type="color"
                    name="bgColor"
                    onChange={onChangeHandler}
                    value={data.bgColor}
                    required
                  />
                </div>

                <button
                  disabled={loading}
                  type="submit"
                  className="btn btn-warning w-100"
                >
                  {loading ? "Loading..." : "Submit"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryForm;