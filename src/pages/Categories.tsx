import { useState } from 'react';
import { Plus, Edit, Trash2, FolderTree } from 'lucide-react';

interface Category {
  id: number;
  name: string;
  slug: string;
  products: number;
  status: 'active' | 'inactive';
}

export default function Categories() {
  const [categories] = useState<Category[]>([
    { id: 1, name: 'Thời trang', slug: 'thoi-trang', products: 150, status: 'active' },
    { id: 2, name: 'Giày dép', slug: 'giay-dep', products: 80, status: 'active' },
    { id: 3, name: 'Điện tử', slug: 'dien-tu', products: 200, status: 'active' },
    { id: 4, name: 'Gia dụng', slug: 'gia-dung', products: 120, status: 'active' },
  ]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Quản lý danh mục</h1>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-5 h-5" />
          Thêm danh mục
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white rounded-lg shadow border border-gray-200 p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <FolderTree className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                  <p className="text-sm text-gray-500">/{category.slug}</p>
                </div>
              </div>
              <span
                className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  category.status === 'active'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {category.status === 'active' ? 'Hoạt động' : 'Ngừng'}
              </span>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                <span className="font-medium">{category.products}</span> sản phẩm
              </p>
              <div className="flex items-center gap-2">
                <button className="text-blue-600 hover:text-blue-900">
                  <Edit className="w-4 h-4" />
                </button>
                <button className="text-red-600 hover:text-red-900">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


