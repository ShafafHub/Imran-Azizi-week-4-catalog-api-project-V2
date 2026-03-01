import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { products, categories } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { 
  CubeIcon, 
  TagIcon, 
  CurrencyDollarIcon,
  ArrowTrendingUpIcon 
} from '@heroicons/react/24/outline';
import LoadingSpinner from '../components/LoadingSpinner';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalValue: 0,
    averagePrice: 0
  });
  const [recentProducts, setRecentProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        products.getAll({ limit: 5 }),
        categories.getAll()
      ]);

      const productsData = productsRes.data.products;
      const categoriesData = categoriesRes.data;

      const totalValue = productsData.reduce((sum, p) => sum + p.price, 0);
      const avgPrice = productsData.length > 0 ? totalValue / productsData.length : 0;

      setStats({
        totalProducts: productsRes.data.pagination.total,
        totalCategories: categoriesData.length,
        totalValue: totalValue,
        averagePrice: avgPrice
      });

      setRecentProducts(productsData.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center">
        <div className={`flex-shrink-0 rounded-lg p-3 ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600">Here's what's happening with your catalog.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Products"
          value={stats.totalProducts}
          icon={CubeIcon}
          color="bg-blue-500"
        />
        <StatCard
          title="Categories"
          value={stats.totalCategories}
          icon={TagIcon}
          color="bg-green-500"
        />
        <StatCard
          title="Total Value"
          value={`$${stats.totalValue.toFixed(2)}`}
          icon={CurrencyDollarIcon}
          color="bg-purple-500"
        />
        <StatCard
          title="Average Price"
          value={`$${stats.averagePrice.toFixed(2)}`}
          icon={ArrowTrendingUpIcon}
          color="bg-orange-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b">
            <h2 className="text-lg font-semibold text-gray-900">Recent Products</h2>
          </div>
          <div className="divide-y">
            {recentProducts.length > 0 ? (
              recentProducts.map((product) => (
                <div key={product.id} className="px-6 py-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-600">{product.category?.name}</p>
                    </div>
                    <p className="font-semibold text-primary-600">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-6 py-8 text-center text-gray-500">
                No products yet. Create your first product!
              </div>
            )}
          </div>
          <div className="px-6 py-4 border-t">
            <Link
              to="/products"
              className="text-sm font-medium text-primary-600 hover:text-primary-700"
            >
              View all products →
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
          </div>
          <div className="p-6 space-y-4">
            <Link
              to="/products"
              className="block w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <p className="font-medium text-gray-900">Manage Products</p>
              <p className="text-sm text-gray-600">Add, edit, or remove products</p>
            </Link>
            <Link
              to="/categories"
              className="block w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <p className="font-medium text-gray-900">Manage Categories</p>
              <p className="text-sm text-gray-600">Organize your products by category</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;