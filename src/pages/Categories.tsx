import { useState, useMemo } from 'react';
import { 
  Plus, Edit, Trash2, FolderTree, Search, Shield, X, 
  Shirt, Footprints, Smartphone, Home, UtensilsCrossed, Sparkles, 
  Book, ToyBrick, Dumbbell, Sofa, Bike, Watch 
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface Category {
  id: number;
  name: string;
  slug: string;
  products: number;
  status: 'active' | 'inactive';
  description?: string;
  createdAt: string;
}

export default function Categories() {
  const { user } = useAuth();
  const isAdmin = user?.email === 'admin@example.com' || true; // Demo: cho phép tất cả, trong thực tế sẽ check role

  const [categories, setCategories] = useState<Category[]>([
    { 
      id: 1, 
      name: 'Thời trang', 
      slug: 'thoi-trang', 
      products: 150, 
      status: 'active',
      description: 'Quần áo, phụ kiện thời trang',
      createdAt: '2023-12-01',
    },
    { 
      id: 2, 
      name: 'Giày dép', 
      slug: 'giay-dep', 
      products: 80, 
      status: 'active',
      description: 'Giày thể thao, giày công sở',
      createdAt: '2023-12-05',
    },
    { 
      id: 3, 
      name: 'Điện tử', 
      slug: 'dien-tu', 
      products: 200, 
      status: 'active',
      description: 'Điện thoại, laptop, phụ kiện',
      createdAt: '2023-11-20',
    },
    { 
      id: 4, 
      name: 'Gia dụng', 
      slug: 'gia-dung', 
      products: 120, 
      status: 'active',
      description: 'Đồ dùng gia đình',
      createdAt: '2023-12-10',
    },
    { 
      id: 5, 
      name: 'Thực phẩm', 
      slug: 'thuc-pham', 
      products: 45, 
      status: 'active',
      description: 'Thực phẩm tươi sống, đóng gói',
      createdAt: '2023-11-15',
    },
    { 
      id: 6, 
      name: 'Mỹ phẩm', 
      slug: 'my-pham', 
      products: 95, 
      status: 'active',
      description: 'Mỹ phẩm, chăm sóc da',
      createdAt: '2023-12-08',
    },
    { 
      id: 7, 
      name: 'Sách', 
      slug: 'sach', 
      products: 35, 
      status: 'active',
      description: 'Sách văn học, sách kỹ năng',
      createdAt: '2023-10-25',
    },
    { 
      id: 8, 
      name: 'Đồ chơi', 
      slug: 'do-choi', 
      products: 25, 
      status: 'inactive',
      description: 'Đồ chơi trẻ em',
      createdAt: '2023-11-30',
    },
    { 
      id: 9, 
      name: 'Thể thao', 
      slug: 'the-thao', 
      products: 75, 
      status: 'active',
      description: 'Dụng cụ thể thao, phụ kiện',
      createdAt: '2023-12-12',
    },
    { 
      id: 10, 
      name: 'Nội thất', 
      slug: 'noi-that', 
      products: 180, 
      status: 'active',
      description: 'Bàn ghế, tủ kệ, nội thất',
      createdAt: '2023-11-05',
    },
    { 
      id: 11, 
      name: 'Xe cộ', 
      slug: 'xe-co', 
      products: 15, 
      status: 'inactive',
      description: 'Phụ kiện xe máy, xe đạp',
      createdAt: '2023-09-20',
    },
    { 
      id: 12, 
      name: 'Đồng hồ', 
      slug: 'dong-ho', 
      products: 60, 
      status: 'active',
      description: 'Đồng hồ nam, nữ, thông minh',
      createdAt: '2023-12-15',
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    status: 'active' as 'active' | 'inactive',
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [productCountFilter, setProductCountFilter] = useState<string>('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const handleOpenModal = (category?: Category) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        name: category.name,
        slug: category.slug,
        description: category.description || '',
        status: category.status,
      });
    } else {
      setEditingCategory(null);
      setFormData({
        name: '',
        slug: '',
        description: '',
        status: 'active',
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingCategory(null);
    setFormData({
      name: '',
      slug: '',
      description: '',
      status: 'active',
    });
  };

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const handleNameChange = (name: string) => {
    setFormData({
      ...formData,
      name,
      slug: formData.slug || generateSlug(name),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingCategory) {
      // Cập nhật danh mục
      setCategories(
        categories.map((cat) =>
          cat.id === editingCategory.id
            ? {
                ...cat,
                ...formData,
                slug: formData.slug || generateSlug(formData.name),
              }
            : cat
        )
      );
    } else {
      // Thêm danh mục mới
      const newCategory: Category = {
        id: categories.length + 1,
        ...formData,
        slug: formData.slug || generateSlug(formData.name),
        products: 0,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setCategories([...categories, newCategory]);
    }
    handleCloseModal();
  };

  const handleDelete = (category: Category) => {
    setSelectedCategory(category);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (selectedCategory) {
      if (selectedCategory.products > 0) {
        alert(`Không thể xóa danh mục này vì còn ${selectedCategory.products} sản phẩm.`);
        setShowDeleteModal(false);
        setSelectedCategory(null);
        return;
      }
      setCategories(categories.filter((cat) => cat.id !== selectedCategory.id));
      setShowDeleteModal(false);
      setSelectedCategory(null);
    }
  };

  // Hàm lấy icon dựa trên tên danh mục
  const getCategoryIcon = (name: string) => {
    const nameLower = name.toLowerCase();
    
    // Mapping các từ khóa trong tên danh mục với icon tương ứng
    if (nameLower.includes('thời trang') || nameLower.includes('thoi trang')) {
      return Shirt;
    } else if (nameLower.includes('giày') || nameLower.includes('giay') || nameLower.includes('dép') || nameLower.includes('dep')) {
      return Footprints;
    } else if (nameLower.includes('điện tử') || nameLower.includes('dien tu') || nameLower.includes('điện thoại') || nameLower.includes('dien thoai')) {
      return Smartphone;
    } else if (nameLower.includes('gia dụng') || nameLower.includes('gia dung')) {
      return Home;
    } else if (nameLower.includes('nội thất') || nameLower.includes('noi that')) {
      return Sofa;
    } else if (nameLower.includes('thực phẩm') || nameLower.includes('thuc pham')) {
      return UtensilsCrossed;
    } else if (nameLower.includes('mỹ phẩm') || nameLower.includes('my pham')) {
      return Sparkles;
    } else if (nameLower.includes('sách') || nameLower.includes('sach')) {
      return Book;
    } else if (nameLower.includes('đồ chơi') || nameLower.includes('do choi')) {
      return ToyBrick;
    } else if (nameLower.includes('thể thao') || nameLower.includes('the thao')) {
      return Dumbbell;
    } else if (nameLower.includes('xe') || nameLower.includes('cộ') || nameLower.includes('co')) {
      return Bike;
    } else if (nameLower.includes('đồng hồ') || nameLower.includes('dong ho')) {
      return Watch;
    }
    
    // Mặc định trả về FolderTree nếu không tìm thấy
    return FolderTree;
  };

  // Hàm tạo thumbnail dựa trên tên danh mục
  const generateThumbnail = (name: string) => {
    const colors = [
      'bg-gradient-to-br from-blue-400 to-blue-600',
      'bg-gradient-to-br from-green-400 to-green-600',
      'bg-gradient-to-br from-purple-400 to-purple-600',
      'bg-gradient-to-br from-pink-400 to-pink-600',
      'bg-gradient-to-br from-orange-400 to-orange-600',
      'bg-gradient-to-br from-red-400 to-red-600',
      'bg-gradient-to-br from-indigo-400 to-indigo-600',
      'bg-gradient-to-br from-teal-400 to-teal-600',
    ];
    
    // Chọn màu dựa trên hash của tên
    const colorIndex = name.charCodeAt(0) % colors.length;
    const IconComponent = getCategoryIcon(name);
    
    return (
      <div className={`w-16 h-16 rounded-lg ${colors[colorIndex]} flex items-center justify-center text-white shadow-md`}>
        <IconComponent className="w-8 h-8" />
      </div>
    );
  };

  // Lọc danh mục
  const filteredCategories = useMemo(() => {
    return categories.filter((category) => {
      // Lọc theo tìm kiếm
      const matchesSearch = 
        category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        category.slug.toLowerCase().includes(searchTerm.toLowerCase());
      
      // Lọc theo trạng thái
      const matchesStatus = statusFilter === 'all' || category.status === statusFilter;
      
      // Lọc theo số lượng sản phẩm
      let matchesProductCount = true;
      if (productCountFilter === '0-50') {
        matchesProductCount = category.products >= 0 && category.products <= 50;
      } else if (productCountFilter === '50-100') {
        matchesProductCount = category.products > 50 && category.products <= 100;
      } else if (productCountFilter === '>100') {
        matchesProductCount = category.products > 100;
      }
      
      // Lọc theo ngày tạo
      let matchesDate = true;
      if (dateFrom || dateTo) {
        const categoryDate = new Date(category.createdAt);
        categoryDate.setHours(0, 0, 0, 0);
        
        if (dateFrom && dateTo) {
          const fromDate = new Date(dateFrom);
          const toDate = new Date(dateTo);
          fromDate.setHours(0, 0, 0, 0);
          toDate.setHours(23, 59, 59, 999);
          matchesDate = categoryDate >= fromDate && categoryDate <= toDate;
        } else if (dateFrom) {
          const fromDate = new Date(dateFrom);
          fromDate.setHours(0, 0, 0, 0);
          matchesDate = categoryDate >= fromDate;
        } else if (dateTo) {
          const toDate = new Date(dateTo);
          toDate.setHours(23, 59, 59, 999);
          matchesDate = categoryDate <= toDate;
        }
      }

      return matchesSearch && matchesStatus && matchesProductCount && matchesDate;
    });
  }, [categories, searchTerm, statusFilter, productCountFilter, dateFrom, dateTo]);

  const clearFilters = () => {
    setStatusFilter('all');
    setProductCountFilter('all');
    setDateFrom('');
    setDateTo('');
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Quản lý danh mục</h1>
        {isAdmin && (
          <button
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Thêm danh mục
          </button>
        )}
      </div>

      {!isAdmin && (
        <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center gap-3">
          <Shield className="w-5 h-5 text-yellow-600" />
          <p className="text-sm text-yellow-800">
            Bạn chỉ có quyền xem danh mục. Chỉ Admin mới có thể tạo, sửa hoặc xóa danh mục.
          </p>
        </div>
      )}

      {/* Bộ lọc và tìm kiếm */}
      <div className="bg-white rounded-lg shadow border border-gray-200 mb-6">
        <div className="p-4 space-y-4">
          {/* Tìm kiếm */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Tìm kiếm danh mục..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Bộ lọc */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
            {/* Lọc theo trạng thái */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Trạng thái
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">Tất cả</option>
                <option value="active">Hoạt động</option>
                <option value="inactive">Ẩn</option>
              </select>
            </div>

            {/* Lọc theo số lượng sản phẩm */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Số lượng sản phẩm
              </label>
              <select
                value={productCountFilter}
                onChange={(e) => setProductCountFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">Tất cả</option>
                <option value="0-50">0 - 50</option>
                <option value="50-100">50 - 100</option>
                <option value=">100">Trên 100</option>
              </select>
            </div>

            {/* Lọc theo ngày tạo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ngày tạo (từ - đến)
              </label>
              <div className="flex gap-2">
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="Từ ngày"
                />
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  placeholder="Đến ngày"
                />
              </div>
            </div>

            {/* Nút xóa bộ lọc */}
            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <X className="w-4 h-4" />
                Xóa bộ lọc
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((category) => (
          <div
            key={category.id}
            className="bg-white rounded-lg shadow border border-gray-200 p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {generateThumbnail(category.name)}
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
            {category.description && (
              <p className="text-sm text-gray-600 mb-4">{category.description}</p>
            )}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">{category.products}</span> sản phẩm
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Tạo: {new Date(category.createdAt).toLocaleDateString('vi-VN')}
                </p>
              </div>
              {isAdmin && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenModal(category)}
                    className="p-2 text-blue-600 hover:text-blue-900 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Sửa danh mục"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(category)}
                    className="p-2 text-red-600 hover:text-red-900 hover:bg-red-50 rounded-lg transition-colors"
                    title="Xóa danh mục"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow border border-gray-200">
          <FolderTree className="w-12 h-12 mx-auto mb-2 text-gray-400" />
          <p className="text-gray-500">Không tìm thấy danh mục nào</p>
        </div>
      )}

      {/* Modal thêm/sửa danh mục */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md m-4">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingCategory ? 'Chỉnh sửa danh mục' : 'Thêm danh mục mới'}
              </h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tên danh mục *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => handleNameChange(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Nhập tên danh mục"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Slug (URL) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="danh-muc-san-pham"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    URL sẽ là: /{formData.slug || 'danh-muc'}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mô tả
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Mô tả về danh mục này..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Trạng thái *
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="active">Hoạt động</option>
                    <option value="inactive">Ngừng hoạt động</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-4 mt-6">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingCategory ? 'Cập nhật' : 'Thêm mới'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal xóa danh mục */}
      {showDeleteModal && selectedCategory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md m-4">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Xóa danh mục</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-700 mb-4">
                Bạn có chắc chắn muốn xóa danh mục <strong>{selectedCategory.name}</strong>?
              </p>
              {selectedCategory.products > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                  <p className="text-sm text-red-800">
                    ⚠️ Cảnh báo: Danh mục này đang có <strong>{selectedCategory.products}</strong> sản
                    phẩm. Không thể xóa danh mục có sản phẩm.
                  </p>
                </div>
              )}
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowDeleteModal(false);
                    setSelectedCategory(null);
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Hủy
                </button>
                <button
                  onClick={handleConfirmDelete}
                  disabled={selectedCategory.products > 0}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Xóa danh mục
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
