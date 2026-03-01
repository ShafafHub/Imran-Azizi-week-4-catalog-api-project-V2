import React, { useState, useEffect } from 'react';
import { categories, products } from '../services/api';
import { useAuth } from '../context/AuthContext';
import CategoryModal from '../components/CategoryModal';
import Alert from '../components/Alert';
import LoadingSpinner from '../components/LoadingSpinner';
import { 
  PencilIcon, 
  TrashIcon, 
  PlusIcon,
  ChevronDownIcon,
  ChevronUpIcon 
} from '@heroicons/react/24/outline';

const Categories = () => {
  const { isAuthenticated } = useAuth();
  const [categoryList, setCategoryList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [alert, setAlert] = useState(null);
  const [expandedCategories, setExpandedCategories] = useState(new Set());

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await categories.getAll();
      setCategoryList(response.data);
    } catch (error) {
      showAlert('error', 'Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (type, message) => {
    setAlert({ type, message });
    setTimeout(() => setAlert(null), 5000);
  };

  const handleCreateCategory = async (categoryData) => {
    try {
      await categories.create(categoryData);
      setModalOpen(false);
      fetchCategories();
      showAlert('success', 'Category created successfully');
    } catch (error) {
      showAlert('error', error.response?.data?.error || 'Failed to create category');
    }
  };

  const handleUpdateCategory = async (categoryData) => {
    try {
      await categories.update(editingCategory.id, categoryData);
      setModalOpen(false);
      setEditingCategory(null);
      fetchCategories();
      showAlert('success', 'Category updated successfully');
    } catch (error) {
      showAlert('error', error.response?.data?.error || 'Failed to update category');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return;
    
    try {
      await categories.delete(id);
      fetchCategories();
      showAlert('success', 'Category deleted successfully');
    } catch (error) {
      showAlert('error', error.response?.data?.error || 'Failed to delete category');
    }
  };

  const toggleCategory = (categoryId) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="sm:flex sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
          <p className="mt-2 text-sm text-gray-700">
            Organize your products by categories
          </p>
        </div>
        {isAuthenticated && (
          <button
            onClick={() => {
              setEditingCategory(null);
              setModalOpen(true);
            }}
            className="mt-4 sm:mt-0 btn-primary inline-flex items-center"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Add Category
          </button>
        )}
      </div>

      {alert && (
        <div className="mb-6">
          <Alert
            type={alert.type}
            message={alert.message}
            onClose={() => setAlert(null)}
          />
        </div>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="bg-white rounded-lg shadow divide-y">
          {categoryList.map((category) => (
            <div key={category.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => toggleCategory(category.id)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    {expandedCategories.has(category.id) ? (
                      <ChevronUpIcon className="h-5 w-5" />
                    ) : (
                      <ChevronDownIcon className="h-5 w-5" />
                    )}
                  </button>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {category.products?.length || 0} products
                    </p>
                  </div>
                </div>
                {isAuthenticated && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        setEditingCategory(category);
                        setModalOpen(true);
                      }}
                      className="text-primary-600 hover:text-primary-900 p-2"
                    >
                      <PencilIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(category.id)}
                      disabled={category.products?.length > 0}
                      className={`p-2 ${
                        category.products?.length > 0
                          ? 'text-gray-300 cursor-not-allowed'
                          : 'text-red-600 hover:text-red-900'
                      }`}
                      title={
                        category.products?.length > 0
                          ? 'Cannot delete category with products'
                          : 'Delete category'
                      }
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>

              {expandedCategories.has(category.id) && category.products?.length > 0 && (
                <div className="mt-4 ml-9">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Products in this category:</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {category.products.map((product) => (
                        <div
                          key={product.id}
                          className="bg-white rounded-lg shadow-sm p-3 flex justify-between items-center"
                        >
                          <span className="text-sm font-medium text-gray-900">
                            {product.name}
                          </span>
                          <span className="text-sm text-primary-600">
                            ${product.price.toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {categoryList.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No categories found</p>
              {isAuthenticated && (
                <button
                  onClick={() => setModalOpen(true)}
                  className="mt-4 btn-primary inline-flex items-center"
                >
                  <PlusIcon className="h-5 w-5 mr-2" />
                  Create your first category
                </button>
              )}
            </div>
          )}
        </div>
      )}

      <CategoryModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingCategory(null);
        }}
        onSubmit={editingCategory ? handleUpdateCategory : handleCreateCategory}
        category={editingCategory}
      />
    </div>
  );
};

export default Categories;