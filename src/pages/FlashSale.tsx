import { useState, useMemo, useEffect } from 'react';
import { 
  Zap, Search, Edit, Trash2, Calendar, Clock, Filter, X, 
  Package, TrendingDown, CheckCircle2, CheckSquare, Square
} from 'lucide-react';

interface Product {
  id: number;
  code: string;
  name: string;
  costPrice: number;
  price: number;
  stock: number;
  category: string;
  status: 'active' | 'inactive';
  image: string;
  sizes?: string[];
  colors?: string[];
  description?: string;
}

interface FlashSale {
  id: number;
  name: string;
  startDate: string;
  endDate: string;
  discountPercent: number;
  productIds: number[];
  status: 'active' | 'scheduled' | 'expired';
  createdAt: string;
}

const CATEGORIES = ['Thời trang', 'Giày dép', 'Điện tử', 'Gia dụng'];
const COLOR_OPTIONS = [
  'Đỏ', 'Xanh dương', 'Xanh lá', 'Vàng', 'Đen', 'Trắng', 'Hồng', 'Tím', 
  'Cam', 'Nâu', 'Xám', 'Be', 'Kem', 'Vàng gold', 'Bạc'
];
const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '35', '36', '37', '38', '39', '40', '41', '42', '43'];

// Mock products data (in real app, this would come from API or shared state)
const getProducts = (): Product[] => {
  return [
    {
      id: 1,
      code: 'SP001',
      name: 'Áo thun nam basic',
      costPrice: 150000,
      price: 250000,
      stock: 100,
      category: 'Thời trang',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=400&q=80',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Đen', 'Trắng', 'Xám'],
      description: 'Áo thun cotton 100% thấm hút tốt, phù hợp mặc hàng ngày.',
    },
    {
      id: 2,
      code: 'SP002',
      name: 'Quần jean nữ',
      costPrice: 280000,
      price: 450000,
      stock: 50,
      category: 'Thời trang',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1484519332611-516457305ff6?auto=format&fit=crop&w=400&q=80',
      sizes: ['S', 'M', 'L'],
      colors: ['Xanh dương', 'Đen'],
      description: 'Chất jean co giãn 4 chiều, form ôm tôn dáng.',
    },
    {
      id: 3,
      code: 'SP003',
      name: 'Giày thể thao',
      costPrice: 500000,
      price: 800000,
      stock: 30,
      category: 'Giày dép',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=400&q=80',
      sizes: ['38', '39', '40', '41', '42'],
      colors: ['Trắng', 'Đen', 'Xám'],
      description: 'Giày thể thao đệm khí êm ái, phù hợp chạy bộ.',
    },
    {
      id: 4,
      code: 'SP004',
      name: 'Áo sơ mi nam',
      costPrice: 220000,
      price: 350000,
      stock: 75,
      category: 'Thời trang',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80',
      sizes: ['M', 'L', 'XL'],
      colors: ['Trắng', 'Xanh dương', 'Hồng'],
      description: 'Áo sơ mi Oxford sang trọng, phù hợp công sở.',
    },
    {
      id: 5,
      code: 'SP005',
      name: 'Váy đầm nữ',
      costPrice: 320000,
      price: 550000,
      stock: 40,
      category: 'Thời trang',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80',
      sizes: ['S', 'M', 'L'],
      colors: ['Hồng', 'Đỏ', 'Tím'],
      description: 'Đầm xòe hoa nhí, chất voan mát nhẹ.',
    },
    {
      id: 6,
      code: 'SP006',
      name: 'Giày cao gót',
      costPrice: 420000,
      price: 650000,
      stock: 25,
      category: 'Giày dép',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=400&q=80',
      sizes: ['36', '37', '38', '39'],
      colors: ['Đen', 'Đỏ', 'Nâu'],
      description: 'Thiết kế mũi nhọn, cao 5cm dễ đi.',
    },
    {
      id: 7,
      code: 'SP007',
      name: 'Điện thoại Samsung',
      costPrice: 9500000,
      price: 12000000,
      stock: 15,
      category: 'Điện tử',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
      colors: ['Đen', 'Trắng', 'Tím'],
      description: 'Màn hình AMOLED 120Hz, camera chống rung OIS.',
    },
    {
      id: 8,
      code: 'SP008',
      name: 'Laptop Dell Inspiron',
      costPrice: 12500000,
      price: 15000000,
      stock: 10,
      category: 'Điện tử',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80',
      colors: ['Bạc', 'Đen'],
      description: 'CPU Intel Gen12, RAM 16GB, SSD 512GB.',
    },
    {
      id: 9,
      code: 'SP009',
      name: 'Nồi cơm điện',
      costPrice: 800000,
      price: 1200000,
      stock: 20,
      category: 'Gia dụng',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=400&q=80',
      colors: ['Trắng', 'Đen', 'Bạc'],
      description: 'Nồi cơm điện tử 1.8L, nhiều chế độ nấu.',
    },
    {
      id: 10,
      code: 'SP010',
      name: 'Máy xay sinh tố',
      costPrice: 450000,
      price: 800000,
      stock: 0,
      category: 'Gia dụng',
      status: 'inactive',
      image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&w=400&q=80',
      colors: ['Trắng', 'Xanh lá'],
      description: 'Cối thủy tinh 1.5L, lưỡi dao inox 6 cánh.',
    },
    {
      id: 11,
      code: 'SP011',
      name: 'Túi xách nữ da PU',
      costPrice: 450000,
      price: 750000,
      stock: 35,
      category: 'Thời trang',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80',
      colors: ['Đen', 'Nâu', 'Đỏ'],
      description: 'Túi xách dáng hộp, kèm dây đeo chéo.',
    },
    {
      id: 12,
      code: 'SP012',
      name: 'Áo khoác nam',
      costPrice: 600000,
      price: 950000,
      stock: 28,
      category: 'Thời trang',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=400&q=80',
      sizes: ['M', 'L', 'XL'],
      colors: ['Đen', 'Xám', 'Nâu'],
      description: 'Áo khoác bomber chất nỉ phối da cá tính.',
    },
    {
      id: 13,
      code: 'SP013',
      name: 'Tai nghe Bluetooth',
      costPrice: 320000,
      price: 500000,
      stock: 50,
      category: 'Điện tử',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=400&q=80',
      colors: ['Đen', 'Trắng', 'Xanh dương'],
      description: 'Tai nghe true wireless, pin 30 giờ.',
    },
    {
      id: 14,
      code: 'SP014',
      name: 'Quạt điện mini',
      costPrice: 350000,
      price: 600000,
      stock: 0,
      category: 'Gia dụng',
      status: 'inactive',
      image: 'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=400&q=80',
      colors: ['Trắng', 'Xanh dương'],
      description: 'Quạt bàn 3 tốc độ, tiết kiệm điện.',
    },
    {
      id: 15,
      code: 'SP015',
      name: 'Dép quai ngang',
      costPrice: 90000,
      price: 150000,
      stock: 100,
      category: 'Giày dép',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80',
      sizes: ['38', '39', '40', '41', '42'],
      colors: ['Đen', 'Trắng', 'Hồng', 'Xanh dương'],
      description: 'Dép EVA siêu nhẹ, chống trơn trượt.',
    },
  ];
};

export default function FlashSale() {
  const [products] = useState<Product[]>(getProducts());
  const [flashSales, setFlashSales] = useState<FlashSale[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showModal, setShowModal] = useState(false);
  const [editingFlashSale, setEditingFlashSale] = useState<FlashSale | null>(null);
  
  // Form data
  const [formData, setFormData] = useState({
    name: '',
    startDate: '',
    endDate: '',
    discountPercent: '20',
    selectedProductIds: [] as number[],
  });

  // Product filter states
  const [productFilters, setProductFilters] = useState({
    category: '',
    color: '',
    size: '',
    search: '',
  });

  // Update statuses periodically
  useEffect(() => {
    const updateStatuses = () => {
      const now = new Date().toISOString().split('T')[0];
      const today = new Date(now);
      
      setFlashSales(prev => prev.map(sale => {
        const startDate = new Date(sale.startDate);
        const endDate = new Date(sale.endDate);
        
        let status: 'active' | 'scheduled' | 'expired' = 'active';
        if (startDate > today) {
          status = 'scheduled';
        } else if (endDate < today) {
          status = 'expired';
        }
        
        return { ...sale, status };
      }));
    };
    
    updateStatuses();
    const interval = setInterval(updateStatuses, 3600000); // Every hour
    return () => clearInterval(interval);
  }, []);

  // Filter products based on filters
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (product.status !== 'active' || product.stock === 0) return false;
      
      if (productFilters.category && product.category !== productFilters.category) return false;
      
      if (productFilters.color && (!product.colors || !product.colors.includes(productFilters.color))) return false;
      
      if (productFilters.size && (!product.sizes || !product.sizes.includes(productFilters.size))) return false;
      
      if (productFilters.search) {
        const searchLower = productFilters.search.toLowerCase();
        if (!product.name.toLowerCase().includes(searchLower) && 
            !product.code.toLowerCase().includes(searchLower)) {
          return false;
        }
      }
      
      return true;
    });
  }, [products, productFilters]);

  const handleOpenModal = (flashSale?: FlashSale) => {
    if (flashSale) {
      setEditingFlashSale(flashSale);
      setFormData({
        name: flashSale.name,
        startDate: flashSale.startDate,
        endDate: flashSale.endDate,
        discountPercent: flashSale.discountPercent.toString(),
        selectedProductIds: flashSale.productIds,
      });
    } else {
      setEditingFlashSale(null);
      const today = new Date().toISOString().split('T')[0];
      const nextWeek = new Date();
      nextWeek.setDate(nextWeek.getDate() + 7);
      const nextWeekStr = nextWeek.toISOString().split('T')[0];
      
      setFormData({
        name: '',
        startDate: today,
        endDate: nextWeekStr,
        discountPercent: '20',
        selectedProductIds: [],
      });
    }
    setProductFilters({ category: '', color: '', size: '', search: '' });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingFlashSale(null);
    setFormData({
      name: '',
      startDate: '',
      endDate: '',
      discountPercent: '20',
      selectedProductIds: [],
    });
    setProductFilters({ category: '', color: '', size: '', search: '' });
  };

  const handleToggleProduct = (productId: number) => {
    setFormData(prev => ({
      ...prev,
      selectedProductIds: prev.selectedProductIds.includes(productId)
        ? prev.selectedProductIds.filter(id => id !== productId)
        : [...prev.selectedProductIds, productId],
    }));
  };

  const handleSelectAll = () => {
    if (formData.selectedProductIds.length === filteredProducts.length) {
      setFormData(prev => ({ ...prev, selectedProductIds: [] }));
    } else {
      setFormData(prev => ({ ...prev, selectedProductIds: filteredProducts.map(p => p.id) }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.selectedProductIds.length === 0) {
      alert('Vui lòng chọn ít nhất một sản phẩm!');
      return;
    }

    const startDate = new Date(formData.startDate);
    const endDate = new Date(formData.endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let status: 'active' | 'scheduled' | 'expired' = 'active';
    if (startDate > today) {
      status = 'scheduled';
    } else if (endDate < today) {
      status = 'expired';
    }
    
    if (editingFlashSale) {
      setFlashSales(prev => prev.map(sale => 
        sale.id === editingFlashSale.id
          ? {
              ...sale,
              name: formData.name,
              startDate: formData.startDate,
              endDate: formData.endDate,
              discountPercent: parseInt(formData.discountPercent),
              productIds: formData.selectedProductIds,
              status,
            }
          : sale
      ));
    } else {
      const newFlashSale: FlashSale = {
        id: flashSales.length > 0 ? Math.max(...flashSales.map(s => s.id)) + 1 : 1,
        name: formData.name,
        startDate: formData.startDate,
        endDate: formData.endDate,
        discountPercent: parseInt(formData.discountPercent),
        productIds: formData.selectedProductIds,
        status,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setFlashSales([...flashSales, newFlashSale]);
    }
    
    handleCloseModal();
  };

  const handleDelete = (id: number) => {
    if (confirm('Bạn có chắc chắn muốn xóa flash sale này?')) {
      setFlashSales(flashSales.filter(sale => sale.id !== id));
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      active: 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg',
      scheduled: 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg',
      expired: 'bg-gradient-to-r from-gray-400 to-gray-500 text-white shadow-lg',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusText = (status: string) => {
    const texts: Record<string, string> = {
      active: 'Đang diễn ra',
      scheduled: 'Sắp diễn ra',
      expired: 'Đã kết thúc',
    };
    return texts[status] || status;
  };

  const filteredFlashSales = useMemo(() => {
    return flashSales.filter((sale) => {
      const matchesSearch = sale.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || sale.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [flashSales, searchQuery, statusFilter]);

  const activeCount = flashSales.filter((s) => s.status === 'active').length;
  const scheduledCount = flashSales.filter((s) => s.status === 'scheduled').length;
  const totalProducts = flashSales.reduce((sum, sale) => sum + sale.productIds.length, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50 to-red-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">
                Quản lý Flash Sale
              </h1>
              <p className="text-gray-600">Tạo và quản lý các chương trình flash sale</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => handleOpenModal()}
                className="flex items-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 text-white px-5 py-2.5 rounded-xl hover:from-orange-700 hover:to-red-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <Zap className="w-5 h-5" />
                Tạo Flash Sale
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-lg p-5 border-l-4 border-orange-500 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Tổng Flash Sale</p>
                  <p className="text-2xl font-bold text-gray-900">{flashSales.length}</p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-5 border-l-4 border-green-500 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Đang diễn ra</p>
                  <p className="text-2xl font-bold text-gray-900">{activeCount}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-5 border-l-4 border-cyan-500 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Sắp diễn ra</p>
                  <p className="text-2xl font-bold text-gray-900">{scheduledCount}</p>
                </div>
                <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-cyan-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-5 border-l-4 border-purple-500 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Tổng sản phẩm</p>
                  <p className="text-2xl font-bold text-gray-900">{totalProducts}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 mb-6 overflow-hidden">
          <div className="p-5">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Tìm kiếm flash sale..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-500" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                >
                  <option value="all">Tất cả trạng thái</option>
                  <option value="active">Đang diễn ra</option>
                  <option value="scheduled">Sắp diễn ra</option>
                  <option value="expired">Đã kết thúc</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Flash Sales Grid */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          {filteredFlashSales.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-12 h-12 text-gray-400" />
              </div>
              <p className="text-xl font-semibold text-gray-700 mb-2">Chưa có flash sale nào</p>
              <p className="text-gray-500">Nhấn "Tạo Flash Sale" để tạo flash sale mới</p>
            </div>
          ) : (
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredFlashSales.map((sale) => {
                  const saleProducts = products.filter(p => sale.productIds.includes(p.id));
                  return (
                    <div
                      key={sale.id}
                      className="group border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-orange-400 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white"
                    >
                      <div className="relative bg-gradient-to-br from-orange-500 to-red-500 p-6">
                        <div className="absolute top-3 right-3 z-20">
                          <span
                            className={`px-3 py-1.5 text-xs font-bold rounded-full ${getStatusColor(
                              sale.status
                            )} shadow-lg backdrop-blur-sm`}
                          >
                            {getStatusText(sale.status)}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3 z-20">
                          <div className="bg-red-600 text-white px-4 py-2 rounded-xl shadow-lg backdrop-blur-sm">
                            <div className="flex items-center gap-2">
                              <TrendingDown className="w-4 h-4" />
                              <span className="text-lg font-bold">-{sale.discountPercent}%</span>
                            </div>
                          </div>
                        </div>
                        <div className="relative z-10">
                          <h3 className="text-2xl font-bold text-white mb-2 line-clamp-2">
                            {sale.name}
                          </h3>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="space-y-2.5 text-sm text-gray-600 mb-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Calendar className="w-4 h-4 text-orange-600" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-gray-700">Thời gian</p>
                              <p className="text-gray-600">
                                {new Date(sale.startDate).toLocaleDateString('vi-VN', {
                                  day: '2-digit',
                                  month: '2-digit',
                                  year: 'numeric',
                                })}{' '}
                                -{' '}
                                {new Date(sale.endDate).toLocaleDateString('vi-VN', {
                                  day: '2-digit',
                                  month: '2-digit',
                                  year: 'numeric',
                                })}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Package className="w-4 h-4 text-purple-600" />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-gray-700">Sản phẩm</p>
                              <p className="text-gray-600">{sale.productIds.length} sản phẩm</p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Product Preview */}
                        {saleProducts.length > 0 && (
                          <div className="mb-4">
                            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Sản phẩm nổi bật</p>
                            <div className="flex gap-2 overflow-x-auto pb-2">
                              {saleProducts.slice(0, 3).map((product) => (
                                <div key={product.id} className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                                  <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                              ))}
                              {saleProducts.length > 3 && (
                                <div className="flex-shrink-0 w-16 h-16 rounded-lg border border-gray-200 bg-gray-100 flex items-center justify-center">
                                  <span className="text-xs font-semibold text-gray-600">+{saleProducts.length - 3}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                        
                        <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                          <button
                            onClick={() => handleOpenModal(sale)}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-orange-600 bg-orange-50 hover:bg-orange-100 rounded-xl transition-all hover:shadow-md"
                          >
                            <Edit className="w-4 h-4" />
                            Sửa
                          </button>
                          <button
                            onClick={() => handleDelete(sale.id)}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-all hover:shadow-md"
                          >
                            <Trash2 className="w-4 h-4" />
                            Xóa
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto m-4 animate-slideUp">
              <div className="sticky top-0 bg-gradient-to-r from-orange-600 to-red-600 p-6 border-b border-gray-200 z-10">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">
                    {editingFlashSale ? 'Chỉnh sửa Flash Sale' : 'Tạo Flash Sale mới'}
                  </h2>
                  <button
                    onClick={handleCloseModal}
                    className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>
              <form onSubmit={handleSubmit} className="p-6">
                {/* Flash Sale Name */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tên Flash Sale *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    placeholder="Ví dụ: Flash Sale Black Friday 2024"
                  />
                </div>

                {/* Date Range */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Ngày bắt đầu *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Ngày kết thúc *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      min={formData.startDate}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Discount Percent */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phần trăm giảm giá *
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      required
                      min="1"
                      max="90"
                      value={formData.discountPercent}
                      onChange={(e) => setFormData({ ...formData, discountPercent: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                      placeholder="20"
                    />
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold">
                      %
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Nhập phần trăm giảm giá từ 1% đến 90%
                  </p>
                </div>

                {/* Product Selection */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Chọn sản phẩm *
                  </label>
                  
                  {/* Product Filters */}
                  <div className="bg-gray-50 rounded-xl p-4 mb-4 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Danh mục</label>
                        <select
                          value={productFilters.category}
                          onChange={(e) => setProductFilters({ ...productFilters, category: e.target.value })}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                          <option value="">Tất cả</option>
                          {CATEGORIES.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Màu sắc</label>
                        <select
                          value={productFilters.color}
                          onChange={(e) => setProductFilters({ ...productFilters, color: e.target.value })}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                          <option value="">Tất cả</option>
                          {COLOR_OPTIONS.map(color => (
                            <option key={color} value={color}>{color}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Size</label>
                        <select
                          value={productFilters.size}
                          onChange={(e) => setProductFilters({ ...productFilters, size: e.target.value })}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                          <option value="">Tất cả</option>
                          {SIZE_OPTIONS.map(size => (
                            <option key={size} value={size}>{size}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Tìm kiếm</label>
                        <input
                          type="text"
                          value={productFilters.search}
                          onChange={(e) => setProductFilters({ ...productFilters, search: e.target.value })}
                          placeholder="Tên hoặc mã SP..."
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Product List */}
                  <div className="border-2 border-gray-300 rounded-xl max-h-96 overflow-y-auto">
                    <div className="sticky top-0 bg-gray-100 px-4 py-3 border-b border-gray-300 flex items-center justify-between">
                      <span className="text-sm font-semibold text-gray-700">
                        {filteredProducts.length} sản phẩm
                      </span>
                      <button
                        type="button"
                        onClick={handleSelectAll}
                        className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                      >
                        {formData.selectedProductIds.length === filteredProducts.length ? 'Bỏ chọn tất cả' : 'Chọn tất cả'}
                      </button>
                    </div>
                    <div className="p-4 space-y-2">
                      {filteredProducts.length === 0 ? (
                        <p className="text-center text-gray-500 py-8">Không tìm thấy sản phẩm nào</p>
                      ) : (
                        filteredProducts.map((product) => {
                          const isSelected = formData.selectedProductIds.includes(product.id);
                          return (
                            <div
                              key={product.id}
                              onClick={() => handleToggleProduct(product.id)}
                              className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                                isSelected
                                  ? 'border-orange-500 bg-orange-50'
                                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                              }`}
                            >
                              <div className="flex-shrink-0">
                                {isSelected ? (
                                  <CheckSquare className="w-5 h-5 text-orange-600" />
                                ) : (
                                  <Square className="w-5 h-5 text-gray-400" />
                                )}
                              </div>
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <p className="font-semibold text-gray-900 truncate">{product.name}</p>
                                <p className="text-xs text-gray-500">Mã: {product.code}</p>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded">
                                    {product.category}
                                  </span>
                                  {product.sizes && product.sizes.length > 0 && (
                                    <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded">
                                      Size: {product.sizes.join(', ')}
                                    </span>
                                  )}
                                  {product.colors && product.colors.length > 0 && (
                                    <span className="text-xs px-2 py-0.5 bg-pink-100 text-pink-700 rounded">
                                      Màu: {product.colors.join(', ')}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <div className="text-right flex-shrink-0">
                                <p className="font-bold text-orange-600">
                                  {product.price.toLocaleString('vi-VN')}đ
                                </p>
                                <p className="text-xs text-gray-500">Tồn: {product.stock}</p>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Đã chọn: {formData.selectedProductIds.length} sản phẩm
                  </p>
                </div>

                <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-6 py-3 border-2 border-gray-300 rounded-xl text-gray-700 font-semibold hover:bg-gray-50 transition-all hover:shadow-md"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-semibold rounded-xl hover:from-orange-700 hover:to-red-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    {editingFlashSale ? 'Cập nhật' : 'Tạo mới'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
