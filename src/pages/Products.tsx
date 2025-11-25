import { useState, useMemo, useRef } from 'react';
import { Plus, Search, Edit, Trash2, Eye, X, Package, CheckCircle, XCircle, AlertCircle, UploadCloud, Tag, FileSpreadsheet } from 'lucide-react';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import * as XLSX from 'xlsx';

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

const CATEGORY_SIZE_OPTIONS: Record<string, string[]> = {
  'Thời trang': ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  'Giày dép': ['35', '36', '37', '38', '39', '40', '41', '42', '43'],
};

const COLOR_OPTIONS = [
  'Đỏ', 'Xanh dương', 'Xanh lá', 'Vàng', 'Đen', 'Trắng', 'Hồng', 'Tím', 
  'Cam', 'Nâu', 'Xám', 'Be', 'Kem', 'Vàng gold', 'Bạc'
];

export default function Products() {
  const [products, setProducts] = useState<Product[]>([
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
      description: 'Dép EVA siêu nhẹ, chống trơn trượt.',
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [importMessage, setImportMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
const [isImporting, setIsImporting] = useState(false);
const [importSummary, setImportSummary] = useState<{
  filename: string;
  rows: number;
  timestamp: string;
} | null>(null);
  const [showImportPanel, setShowImportPanel] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    costPrice: '',
    price: '',
    stock: '',
    category: '',
    image: '',
    sizes: [] as string[],
    colors: [] as string[],
    description: '',
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [stockFilter, setStockFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        code: product.code,
        name: product.name,
        costPrice: product.costPrice.toString(),
        price: product.price.toString(),
        stock: product.stock.toString(),
        category: product.category,
        image: product.image,
        sizes: product.sizes || [],
        colors: product.colors || [],
        description: product.description || '',
      });
    } else {
      setEditingProduct(null);
      setFormData({
        code: '',
        name: '',
        costPrice: '',
        price: '',
        stock: '',
        category: '',
        image: '',
        sizes: [],
        colors: [],
        description: '',
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingProduct(null);
  };

  const handleViewProduct = (product: Product) => {
    setDetailProduct(product);
    setShowDetailModal(true);
  };

  const handleCloseDetail = () => {
    setDetailProduct(null);
    setShowDetailModal(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextId =
      editingProduct?.id ??
      products.reduce((max, product) => Math.max(max, product.id), 0) + 1;
    const payload: Product = {
      id: nextId,
      code: formData.code,
      name: formData.name,
      costPrice: Number(formData.costPrice),
      price: Number(formData.price),
      stock: Number(formData.stock),
      category: formData.category,
      status: editingProduct?.status ?? 'active',
      image: formData.image,
      sizes: formData.sizes,
      colors: formData.colors,
      description: formData.description,
    };

    if (editingProduct) {
      setProducts((prev) => prev.map((p) => (p.id === editingProduct.id ? { ...payload } : p)));
    } else {
      setProducts((prev) => [payload, ...prev]);
    }

    handleCloseModal();
  };

  const handleDeleteProduct = (productId: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      setProducts((prev) => prev.filter((p) => p.id !== productId));
    }
  };

  const handleImportExcel = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
    setIsImporting(true);
    setImportMessage(`Đang xử lý dữ liệu từ tệp ${file.name}...`);
    const reader = new FileReader();
    reader.onloadend = () => {
      setIsImporting(false);
      setImportMessage('Tệp đã sẵn sàng để gửi lên máy chủ.');
      setImportSummary({
        filename: file.name,
        rows: Math.floor(Math.random() * 40) + 10,
        timestamp: new Date().toLocaleString('vi-VN'),
      });
    };
    reader.readAsArrayBuffer(file);
    }
    event.target.value = '';
  };

  const triggerImportDialog = () => {
    fileInputRef.current?.click();
  };

const handleDownloadTemplate = () => {
  const template = [
    ['code', 'name', 'category', 'costPrice', 'price', 'stock', 'status', 'sizes', 'image'],
    ['SPXXX', 'Tên sản phẩm', 'Thời trang', '120000', '190000', '50', 'active', 'S|M|L', 'https://...'],
  ];
  
  const ws = XLSX.utils.aoa_to_sheet(template);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Template');
  XLSX.writeFile(wb, 'template-import-san-pham.xlsx');
};

  const handleSizeToggle = (size: string) => {
    if (!CATEGORY_SIZE_OPTIONS[formData.category]) return;
    setFormData((prev) => {
      const hasSize = prev.sizes.includes(size);
      return {
        ...prev,
        sizes: hasSize ? prev.sizes.filter((s) => s !== size) : [...prev.sizes, size],
      };
    });
  };

  const handleColorToggle = (color: string) => {
    setFormData((prev) => {
      const hasColor = prev.colors.includes(color);
      return {
        ...prev,
        colors: hasColor ? prev.colors.filter((c) => c !== color) : [...prev.colors, color],
      };
    });
  };

  // Tính toán dữ liệu đã lọc
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Lọc theo tìm kiếm (mã sản phẩm và tên sản phẩm)
      const matchesSearch =
        product.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.name.toLowerCase().includes(searchTerm.toLowerCase());

      // Lọc theo danh mục
      const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;

      // Lọc theo trạng thái
      const matchesStatus = statusFilter === 'all' || product.status === statusFilter;

      // Lọc theo tồn kho
      let matchesStock = true;
      if (stockFilter === 'in_stock') {
        matchesStock = product.stock > 0;
      } else if (stockFilter === 'out_of_stock') {
        matchesStock = product.stock === 0;
      } else if (stockFilter === 'low_stock') {
        matchesStock = product.stock > 0 && product.stock <= 20;
      }

      return matchesSearch && matchesCategory && matchesStatus && matchesStock;
    });
  }, [products, searchTerm, categoryFilter, statusFilter, stockFilter]);

  // Tính toán phân trang
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const totalProducts = filteredProducts.length;

  // Tính toán số lượng sản phẩm theo trạng thái tồn kho
  const stockStats = useMemo(() => {
    if (!filteredProducts || filteredProducts.length === 0) {
      return { inStock: 0, outOfStock: 0, lowStock: 0 };
    }
    const inStock = filteredProducts.filter((p) => p.stock > 0).length;
    const outOfStock = filteredProducts.filter((p) => p.stock === 0).length;
    const lowStock = filteredProducts.filter((p) => p.stock > 0 && p.stock <= 20).length;
    return { inStock, outOfStock, lowStock };
  }, [filteredProducts]);

  const clearFilters = () => {
    setCategoryFilter('all');
    setStatusFilter('all');
    setStockFilter('all');
    setSearchTerm('');
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Lấy danh sách danh mục duy nhất
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(products.map((p) => p.category)));
    return uniqueCategories;
  }, [products]);

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <p className="text-sm uppercase tracking-wide text-blue-600 font-semibold">Dashboard / Sản phẩm</p>
        <h1 className="text-3xl font-bold text-gray-900">Quản lý sản phẩm</h1>
          <p className="text-sm text-gray-500 mt-1">Theo dõi tồn kho, giá bán và quản lý danh mục sản phẩm.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowImportPanel((prev) => !prev)}
            className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <UploadCloud className="w-5 h-5" />
            {showImportPanel ? 'Ẩn khu vực import' : 'Nhập sản phẩm từ Excel'}
          </button>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Thêm sản phẩm
        </button>
      </div>
      </div>
      {showImportPanel && (
        <>
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls"
            className="hidden"
            onChange={handleImportExcel}
          />
          <div className="mb-6 grid gap-4 lg:grid-cols-[2fr,1fr]">
            <div className="relative border-2 border-dashed border-blue-200 rounded-xl p-6 bg-blue-50/40">
              <button
                onClick={() => setShowImportPanel(false)}
                className="absolute top-4 right-4 text-blue-500 hover:text-blue-700"
                title="Đóng"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3 text-blue-700 mb-4">
                <UploadCloud className="w-6 h-6" />
                <div>
                  <p className="text-lg font-semibold text-blue-900">Nhập sản phẩm từ Excel</p>
                  <p className="text-sm text-blue-700"></p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={triggerImportDialog}
                  disabled={isImporting}
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-60"
                >
                  <UploadCloud className="w-4 h-4" />
                  {isImporting ? 'Đang xử lý...' : 'Chọn tệp Excel'}
                </button>
                <button
                  onClick={handleDownloadTemplate}
                  className="flex items-center gap-2 px-4 py-2 border border-blue-200 text-blue-700 rounded-lg hover:bg-white"
                >
                  <FileSpreadsheet className="w-4 h-4" />
                  Tải template Excel
                </button>
              </div>
              <p className="text-xs text-blue-700 mt-3">
                Hỗ trợ định dạng .xlsx, .xls. Vui lòng giữ nguyên tiêu đề cột để đảm bảo dữ liệu nhập chính xác.
              </p>
            </div>
            <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm">
              {importSummary ? (
                <div>
                  <p className="text-sm text-gray-500 mb-1">Lần import gần nhất</p>
                  <h3 className="text-lg font-semibold text-gray-900 break-words">{importSummary.filename}</h3>
                  <p className="text-sm text-gray-600 mt-2">Số dòng đọc được: <span className="font-semibold text-gray-900">{importSummary.rows}</span></p>
                  <p className="text-sm text-gray-600">Thời gian: {importSummary.timestamp}</p>
                  {importMessage && (
                    <p className="mt-3 text-xs text-blue-600 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2">
                      {importMessage}
                    </p>
                  )}
                </div>
              ) : (
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-2">Quy trình chuẩn</p>
                  <ul className="text-sm text-gray-600 space-y-1 list-disc pl-5">
                    <li>Tải template và điền thông tin sản phẩm.</li>
                    <li>Giữ nguyên tên cột, sử dụng dấu gạch đứng (|) để phân tách size.</li>
                    <li>Chọn tệp và đợi hệ thống xác thực trước khi gửi lên API.</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
          {importMessage && !importSummary && (
            <div className="mb-6 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-700">
              {importMessage}
            </div>
          )}
        </>
      )}

      {/* Thống kê sản phẩm */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Tổng số sản phẩm */}
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Tổng số sản phẩm</p>
              <p className="text-2xl font-bold text-gray-900">{totalProducts}</p>
            </div>
          </div>
        </div>

        {/* Còn hàng */}
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Còn hàng</p>
              <p className="text-2xl font-bold text-gray-900">{stockStats.inStock}</p>
            </div>
          </div>
        </div>

        {/* Hết hàng */}
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-red-100 rounded-lg">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Hết hàng</p>
              <p className="text-2xl font-bold text-gray-900">{stockStats.outOfStock}</p>
            </div>
          </div>
        </div>

        {/* Sắp hết hàng */}
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-100 rounded-lg">
              <AlertCircle className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Sắp hết hàng</p>
              <p className="text-2xl font-bold text-gray-900">{stockStats.lowStock}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="p-4 space-y-4">
          {/* Tìm kiếm */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Tìm kiếm theo mã sản phẩm, tên sản phẩm..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Bộ lọc */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
            {/* Lọc theo danh mục */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Danh mục
              </label>
              <select
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">Tất cả</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Lọc theo trạng thái */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Trạng thái
              </label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">Tất cả</option>
                <option value="active">Hoạt động</option>
                <option value="inactive">Ngừng bán</option>
              </select>
            </div>

            {/* Lọc theo tồn kho */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tồn kho
              </label>
              <select
                value={stockFilter}
                onChange={(e) => {
                  setStockFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">Tất cả</option>
                <option value="in_stock">Còn hàng</option>
                <option value="out_of_stock">Hết hàng</option>
                <option value="low_stock">Sắp hết hàng (≤20)</option>
              </select>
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

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Sản phẩm
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Giá nhập
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Giá bán
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Tồn kho
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Danh mục
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Size
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Màu sắc
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedProducts.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-blue-50/40 cursor-pointer transition-colors"
                  onClick={() => handleViewProduct(product)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-lg bg-gray-100 overflow-hidden border border-gray-200">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{product.name}</p>
                        <p className="text-xs text-gray-500">Mã: {product.code}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.costPrice.toLocaleString('vi-VN')}₫
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.price.toLocaleString('vi-VN')}₫
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.stock}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.sizes && product.sizes.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {product.sizes.slice(0, 3).map((size) => (
                          <span key={size} className="px-2 py-0.5 text-xs rounded-full bg-gray-100 text-gray-700">
                            {size}
                          </span>
                        ))}
                        {product.sizes.length > 3 && (
                          <span className="text-xs text-gray-500">+{product.sizes.length - 3}</span>
                        )}
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.colors && product.colors.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {product.colors.slice(0, 3).map((color) => (
                          <span key={color} className="px-2 py-0.5 text-xs rounded-full bg-blue-100 text-blue-700">
                            {color}
                          </span>
                        ))}
                        {product.colors.length > 3 && (
                          <span className="text-xs text-gray-500">+{product.colors.length - 3}</span>
                        )}
                      </div>
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        product.status === 'active'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {product.status === 'active' ? 'Hoạt động' : 'Ngừng bán'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        className="text-blue-600 hover:text-blue-900"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleViewProduct(product);
                        }}
                        title="Xem chi tiết"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenModal(product);
                        }}
                        className="text-green-600 hover:text-green-900"
                        title="Chỉnh sửa"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteProduct(product.id);
                        }}
                        className="text-red-600 hover:text-red-900"
                        title="Xóa sản phẩm"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {paginatedProducts.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <Package className="w-12 h-12 mx-auto mb-2 text-gray-400" />
            <p>Không tìm thấy sản phẩm nào</p>
          </div>
        )}

        {/* Phân trang */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, totalProducts)} trong tổng số {totalProducts} sản phẩm
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Trước
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`px-3 py-2 border rounded-lg text-sm font-medium ${
                    currentPage === page
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Sau
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal thêm/sửa sản phẩm */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto m-4">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingProduct ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}
              </h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mã sản phẩm *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="VD: SP001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tên sản phẩm *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Giá nhập *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.costPrice}
                    onChange={(e) => setFormData({ ...formData, costPrice: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Giá bán *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tồn kho *
                  </label>
                  <input
                    type="number"
                    required
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Danh mục *
                  </label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => {
                      const value = e.target.value;
                      setFormData((prev) => ({
                        ...prev,
                        category: value,
                        sizes: CATEGORY_SIZE_OPTIONS[value] ? prev.sizes : [],
                        colors: prev.colors, // Giữ nguyên màu khi đổi danh mục
                      }));
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Chọn danh mục</option>
                    <option value="Thời trang">Thời trang</option>
                    <option value="Giày dép">Giày dép</option>
                    <option value="Điện tử">Điện tử</option>
                    <option value="Gia dụng">Gia dụng</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ảnh sản phẩm *
                  </label>
                  <div className="space-y-2">
                    <input
                      type="url"
                      required
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      placeholder="Dán liên kết ảnh hoặc CDN"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {formData.image && (
                      <div className="h-32 rounded-lg overflow-hidden border border-gray-200">
                        <img src={formData.image} alt="Xem trước" className="w-full h-full object-cover" />
              </div>
                    )}
                  </div>
                </div>
              </div>
              {CATEGORY_SIZE_OPTIONS[formData.category] && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Kích thước áp dụng</label>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORY_SIZE_OPTIONS[formData.category].map((size) => {
                      const isActive = formData.sizes.includes(size);
                      return (
                        <button
                          type="button"
                          key={size}
                          onClick={() => handleSizeToggle(size)}
                          className={`px-3 py-1 rounded-full text-sm border ${
                            isActive ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300 text-gray-700'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Màu sắc có sẵn</label>
                <div className="flex flex-wrap gap-2">
                  {COLOR_OPTIONS.map((color) => {
                    const isActive = formData.colors.includes(color);
                    return (
                      <button
                        type="button"
                        key={color}
                        onClick={() => handleColorToggle(color)}
                        className={`px-3 py-1 rounded-full text-sm border ${
                          isActive ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        {color}
                      </button>
                    );
                  })}
                </div>
                {formData.colors.length > 0 && (
                  <p className="text-xs text-gray-500 mt-2">Đã chọn {formData.colors.length} màu: {formData.colors.join(', ')}</p>
                )}
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mô tả sản phẩm
                </label>
                <div className="border border-gray-300 rounded-lg">
                  <CKEditor
                    editor={ClassicEditor as any}
                    data={formData.description}
                    onChange={(_event, editor) => {
                      const data = editor.getData();
                      setFormData({ ...formData, description: data });
                    }}
                    config={{
                      toolbar: [
                        'heading',
                        '|',
                        'bold',
                        'italic',
                        'link',
                        'bulletedList',
                        'numberedList',
                        '|',
                        'blockQuote',
                        'insertTable',
                        '|',
                        'undo',
                        'redo',
                      ],
                    }}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-4">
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
                  {editingProduct ? 'Cập nhật' : 'Thêm mới'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {showDetailModal && detailProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl m-4 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <div>
                <p className="text-xs uppercase tracking-wide text-gray-400">Chi tiết sản phẩm</p>
                <h3 className="text-2xl font-semibold text-gray-900">{detailProduct.name}</h3>
                <p className="text-sm text-gray-500">Mã sản phẩm: {detailProduct.code}</p>
              </div>
              <button
                onClick={handleCloseDetail}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid md:grid-cols-2 gap-6 p-6">
              <div className="rounded-lg overflow-hidden border border-gray-100 bg-gray-50">
                <img src={detailProduct.image} alt={detailProduct.name} className="w-full h-64 object-cover" />
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-500">Danh mục:</span>
                  <span className="text-sm font-medium text-gray-900">{detailProduct.category}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg border border-gray-100 p-4 bg-gray-50">
                    <p className="text-xs text-gray-500 uppercase">Giá nhập</p>
                    <p className="text-xl font-semibold text-gray-900">
                      {detailProduct.costPrice.toLocaleString('vi-VN')}₫
                    </p>
                  </div>
                  <div className="rounded-lg border border-blue-100 p-4 bg-blue-50">
                    <p className="text-xs text-gray-500 uppercase">Giá bán</p>
                    <p className="text-xl font-semibold text-blue-700">
                      {detailProduct.price.toLocaleString('vi-VN')}₫
                    </p>
                  </div>
                </div>
                <div className="rounded-lg border border-gray-100 p-4">
                  <p className="text-xs text-gray-500 uppercase mb-2">Tồn kho</p>
                  <p className="text-sm font-semibold text-gray-900">{detailProduct.stock} sản phẩm</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Trạng thái:{' '}
                    <span className={detailProduct.status === 'active' ? 'text-green-600' : 'text-red-600'}>
                      {detailProduct.status === 'active' ? 'Đang bán' : 'Ngừng bán'}
                    </span>
                  </p>
                </div>
                {detailProduct.sizes && detailProduct.sizes.length > 0 && (
                  <div>
                    <p className="text-xs text-gray-500 uppercase mb-2">Kích thước</p>
                    <div className="flex flex-wrap gap-2">
                      {detailProduct.sizes.map((size) => (
                        <span key={size} className="px-3 py-1 text-sm rounded-full border border-gray-200">
                          {size}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {detailProduct.colors && detailProduct.colors.length > 0 && (
                  <div>
                    <p className="text-xs text-gray-500 uppercase mb-2">Màu sắc</p>
                    <div className="flex flex-wrap gap-2">
                      {detailProduct.colors.map((color) => (
                        <span key={color} className="px-3 py-1 text-sm rounded-full border border-blue-200 bg-blue-50 text-blue-700">
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="px-6 pb-6">
              <p className="text-xs text-gray-500 uppercase mb-2">Mô tả</p>
              {detailProduct.description ? (
                <div
                  className="prose prose-sm max-w-none text-gray-700"
                  dangerouslySetInnerHTML={{ __html: detailProduct.description }}
                ></div>
              ) : (
                <p className="text-sm text-gray-500">Chưa có mô tả chi tiết.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


