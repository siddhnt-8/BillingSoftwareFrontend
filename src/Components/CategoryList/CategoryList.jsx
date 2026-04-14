import "./CategoryList.css";
import { useContext, useState } from "react";
import { AppContext } from "../../Context/AppContext.jsx";
import "bootstrap-icons/font/bootstrap-icons.css";
import { toast } from "react-toastify";
import { deleteCategory } from "../../Service/CategoryService.js";

const CategoryList = () => {
  const { categories, setCategories } = useContext(AppContext);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCategories = categories.filter((category) =>
    category.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

 const deleteCategoryId = async (categoryId) => {

  try {
    await deleteCategory(categoryId);

    setCategories((prev) =>
      prev.filter((cat) => cat.categoryId !== categoryId)
    );

    toast.success("Category deleted successfully");
  } catch (error) {
    console.error("Error deleting category:", error);
    toast.error("Failed to delete category");
  }
};

  return (
    <div
      className="category-list-container"
      style={{ height: "100vh", overflowY: "auto", overflowX: "hidden" }}
    >
      <div className="pe-2 row">
        <div className="input-group mb-2">
          <input
            type="text"
            placeholder="Search by keyword"
            className="form-control"
            onChange={(e) => setSearchTerm(e.target.value)}
            value={searchTerm}
          />
          <span className="input-group-text bg-warning">
            <i className="bi bi-search"></i>
          </span>
        </div>
      </div>

      <div className="row g-3 pe-2">
        {filteredCategories.length === 0 ? (
          <p className="text-center text-light">No categories found</p>
        ) : (
          filteredCategories.map((category) => (
            <div key={category.categoryId} className="col-12">
              <div
                className="card p-3"
                style={{ backgroundColor: category.bgColor }}
              >
                <div className="d-flex align-items-center">
                  <div style={{ marginRight: "15px" }}>
                    <img
                      src={category.imgUrl}
                      alt={category.name}
                      className="category-image"
                    />
                  </div>
                  <div className="flex-grow-1">
                    <h5 className="mb-1 text-white">{category.name}</h5>
                    <p className="mb-0 text-white">
                      {category.items || 0} Items
                    </p>
                  </div>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteCategoryId(category.categoryId)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CategoryList;