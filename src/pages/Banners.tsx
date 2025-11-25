import { useState, useMemo, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, Calendar, Clock, RefreshCw, Filter, X, Sparkles } from 'lucide-react';

interface Banner {
  id: number;
  title: string;
  image: string;
  startDate: string;
  endDate: string;
  baseStartDate?: string; // Lưu ngày tháng gốc (MM-DD) cho banner lặp lại
  baseEndDate?: string; // Lưu ngày tháng gốc (MM-DD) cho banner lặp lại
  isRecurring: boolean; // Banner lặp lại hàng năm
  isEnabled: boolean; // Banner có được bật hay không
  status: 'active' | 'scheduled' | 'expired';
  createdAt: string;
}

export default function Banners() {
  const currentYear = new Date().getFullYear();
  
  // Hàm tính toán ngày cho năm hiện tại từ baseDate (MM-DD)
  const getCurrentYearDate = (baseDate: string, year: number = currentYear): string => {
    if (!baseDate) return '';
    const [month, day] = baseDate.split('-');
    return `${year}-${month}-${day}`;
  };

  // Khởi tạo banners với các banner lặp lại
  const [banners, setBanners] = useState<Banner[]>([
    {
      id: 1,
      title: 'Khuyến mãi mùa hè',
      image: '/banner hè.avif',
      startDate: `${currentYear}-06-01`,
      endDate: `${currentYear}-08-31`,
      baseStartDate: '06-01',
      baseEndDate: '08-31',
      isRecurring: true,
      isEnabled: true,
      status: 'active',
      createdAt: '2024-01-01',
    },
    {
      id: 2,
      title: 'Giảm giá Black Friday',
      image: '/banner black friday.avif',
      startDate: `${currentYear}-11-20`,
      endDate: `${currentYear}-11-30`,
      baseStartDate: '11-20',
      baseEndDate: '11-30',
      isRecurring: true,
      isEnabled: true,
      status: 'scheduled',
      createdAt: '2024-01-15',
    },
    {
      id: 3,
      title: 'Tết Nguyên Đán',
      image: '/banner tết.jpg',
      startDate: `${currentYear}-01-20`,
      endDate: `${currentYear}-02-05`,
      baseStartDate: '01-20',
      baseEndDate: '02-05',
      isRecurring: true,
      isEnabled: true,
      status: 'expired',
      createdAt: '2023-12-20',
    },
    {
      id: 4,
      title: 'Halloween',
      image: '/banner halloween.jpg',
      startDate: `${currentYear}-10-25`,
      endDate: `${currentYear}-11-01`,
      baseStartDate: '10-25',
      baseEndDate: '11-01',
      isRecurring: true,
      isEnabled: true,
      status: 'scheduled',
      createdAt: '2024-01-20',
    },
    {
      id: 5,
      title: 'Giáng Sinh',
      image: '/banner marry chrimas.webp',
      startDate: `${currentYear}-12-20`,
      endDate: `${currentYear}-12-31`,
      baseStartDate: '12-20',
      baseEndDate: '12-31',
      isRecurring: true,
      isEnabled: true,
      status: 'scheduled',
      createdAt: '2024-01-25',
    },
    {
      id: 6,
      title: 'Ngày Nhà giáo Việt Nam',
      image: '/banner ngày nhà giáo Việt Nam.png',
      startDate: `${currentYear}-11-15`,
      endDate: `${currentYear}-11-25`,
      baseStartDate: '11-15',
      baseEndDate: '11-25',
      isRecurring: true,
      isEnabled: true,
      status: 'scheduled',
      createdAt: '2024-01-30',
    },
    {
      id: 7,
      title: 'Quốc khánh',
      image: '/banner quốc khánh.jpg',
      startDate: `${currentYear}-09-01`,
      endDate: `${currentYear}-09-05`,
      baseStartDate: '09-01',
      baseEndDate: '09-05',
      isRecurring: true,
      isEnabled: true,
      status: 'scheduled',
      createdAt: '2024-02-01',
    },
    {
      id: 8,
      title: 'Sale 20/10',
      image: '/sale 20.10.png',
      startDate: `${currentYear}-10-15`,
      endDate: `${currentYear}-10-25`,
      baseStartDate: '10-15',
      baseEndDate: '10-25',
      isRecurring: true,
      isEnabled: true,
      status: 'scheduled',
      createdAt: '2024-02-05',
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [formData, setFormData] = useState({
    title: '',
    image: '',
    startDate: '',
    endDate: '',
    isEnabled: true,
  });
  const [imagePreview, setImagePreview] = useState<string>('');

  // Cập nhật status của banners dựa trên ngày hiện tại
  useEffect(() => {
    const updateBannerStatuses = () => {
      const now = new Date().toISOString().split('T')[0];
      const today = new Date(now);

      setBanners((prevBanners) =>
        prevBanners.map((banner) => {
          const startDate = new Date(banner.startDate);
          const endDate = new Date(banner.endDate);

          let status: 'active' | 'scheduled' | 'expired' = 'active';
          if (startDate > today) {
            status = 'scheduled';
          } else if (endDate < today) {
            status = 'expired';
          }

          return { ...banner, status };
        })
      );
    };

    updateBannerStatuses();
    // Cập nhật mỗi ngày
    const interval = setInterval(updateBannerStatuses, 86400000); // 24 giờ
    return () => clearInterval(interval);
  }, []);

  // Cập nhật tất cả banner lặp lại sang năm hiện tại
  const handleUpdateRecurringBanners = () => {
    if (confirm('Bạn có chắc chắn muốn cập nhật tất cả banner lặp lại sang năm hiện tại?')) {
      setBanners((prevBanners) =>
        prevBanners.map((banner) => {
          if (banner.isRecurring && banner.baseStartDate && banner.baseEndDate) {
            const newStartDate = getCurrentYearDate(banner.baseStartDate);
            const newEndDate = getCurrentYearDate(banner.baseEndDate);
            
            const today = new Date();
            const startDate = new Date(newStartDate);
            const endDate = new Date(newEndDate);

            let status: 'active' | 'scheduled' | 'expired' = 'active';
            if (startDate > today) {
              status = 'scheduled';
            } else if (endDate < today) {
              status = 'expired';
            }

            return {
              ...banner,
              startDate: newStartDate,
              endDate: newEndDate,
              status,
            };
          }
          return banner;
        })
      );
      alert('Đã cập nhật tất cả banner lặp lại sang năm ' + currentYear);
    }
  };

  const handleOpenModal = (banner?: Banner) => {
    if (banner) {
      setEditingBanner(banner);
      setFormData({
        title: banner.title,
        image: banner.image,
        startDate: banner.startDate,
        endDate: banner.endDate,
        isEnabled: banner.isEnabled,
      });
      setImagePreview(banner.image);
    } else {
      setEditingBanner(null);
      setFormData({
        title: '',
        image: '',
        startDate: '',
        endDate: '',
        isEnabled: true,
      });
      setImagePreview('');
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingBanner(null);
    setFormData({
      title: '',
      image: '',
      startDate: '',
      endDate: '',
      isEnabled: true,
    });
    setImagePreview('');
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setFormData({ ...formData, image: result });
        setImagePreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const url = e.target.value;
    setFormData({ ...formData, image: url });
    setImagePreview(url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const now = new Date().toISOString().split('T')[0];
    const startDate = new Date(formData.startDate);
    const endDate = new Date(formData.endDate);
    const today = new Date(now);

    let status: 'active' | 'scheduled' | 'expired' = 'active';
    if (startDate > today) {
      status = 'scheduled';
    } else if (endDate < today) {
      status = 'expired';
    }

    if (editingBanner) {
      setBanners(
        banners.map((banner) => {
          if (banner.id === editingBanner.id) {
            const updatedBanner: Banner = {
              ...banner,
              title: formData.title,
              image: formData.image,
              startDate: formData.startDate,
              endDate: formData.endDate,
              isEnabled: formData.isEnabled,
              status,
            };

            return updatedBanner;
          }
          return banner;
        })
      );
    } else {
      const newBanner: Banner = {
        id: banners.length + 1,
        title: formData.title,
        image: formData.image,
        startDate: formData.startDate,
        endDate: formData.endDate,
        isRecurring: false,
        isEnabled: formData.isEnabled,
        status,
        createdAt: now,
      };

      setBanners([...banners, newBanner]);
    }
    handleCloseModal();
  };

  const handleDelete = (id: number) => {
    if (confirm('Bạn có chắc chắn muốn xóa banner này?')) {
      setBanners(banners.filter((banner) => banner.id !== id));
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
      active: 'Đang hiển thị',
      scheduled: 'Đã lên lịch',
      expired: 'Hết hạn',
    };
    return texts[status] || status;
  };

  // Lọc banners theo search và status
  const filteredBanners = useMemo(() => {
    return banners.filter((banner) => {
      const matchesSearch = banner.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || banner.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [banners, searchQuery, statusFilter]);

  const recurringCount = banners.filter((b) => b.isRecurring).length;
  const activeCount = banners.filter((b) => b.status === 'active').length;
  const scheduledCount = banners.filter((b) => b.status === 'scheduled').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                Quản lý Banner
              </h1>
              <p className="text-gray-600">Quản lý và cập nhật banner cho các sự kiện và ngày lễ</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {recurringCount > 0 && (
                <button
                  onClick={handleUpdateRecurringBanners}
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-5 py-2.5 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <RefreshCw className="w-5 h-5" />
                  Cập nhật năm {currentYear}
                </button>
              )}
              <button
                onClick={() => handleOpenModal()}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-5 py-2.5 rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <Plus className="w-5 h-5" />
                Thêm banner
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-lg p-5 border-l-4 border-blue-500 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Tổng banner</p>
                  <p className="text-2xl font-bold text-gray-900">{banners.length}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-5 border-l-4 border-green-500 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Đang hiển thị</p>
                  <p className="text-2xl font-bold text-gray-900">{activeCount}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-5 border-l-4 border-cyan-500 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Đã lên lịch</p>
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
                  <p className="text-sm text-gray-600 mb-1">Lặp lại hàng năm</p>
                  <p className="text-2xl font-bold text-gray-900">{recurringCount}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <RefreshCw className="w-6 h-6 text-purple-600" />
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
                  placeholder="Tìm kiếm banner..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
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
                  className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  <option value="all">Tất cả trạng thái</option>
                  <option value="active">Đang hiển thị</option>
                  <option value="scheduled">Đã lên lịch</option>
                  <option value="expired">Hết hạn</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Banners Grid */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          {filteredBanners.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <p className="text-xl font-semibold text-gray-700 mb-2">Không tìm thấy banner</p>
              <p className="text-gray-500">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
            </div>
          ) : (
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBanners.map((banner) => (
                  <div
                    key={banner.id}
                    className="group border-2 border-gray-200 rounded-2xl overflow-hidden hover:border-blue-400 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white"
                  >
                    <div className="relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
                      <img
                        src={banner.image}
                        alt={banner.title}
                        className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://via.placeholder.com/800x300/E5E7EB/6B7280?text=No+Image';
                        }}
                      />
                      <div className="absolute top-3 right-3 z-20">
                        <span
                          className={`px-3 py-1.5 text-xs font-bold rounded-full ${getStatusColor(
                            banner.status
                          )} shadow-lg backdrop-blur-sm`}
                        >
                          {getStatusText(banner.status)}
                        </span>
                      </div>
                      {!banner.isEnabled && (
                        <div className="absolute top-3 left-3 z-20">
                          <span className="px-3 py-1.5 text-xs font-bold rounded-full bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-lg backdrop-blur-sm flex items-center gap-1">
                            Đã tắt
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {banner.title}
                      </h3>
                      <div className="space-y-2.5 text-sm text-gray-600 mb-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Calendar className="w-4 h-4 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-700">Thời gian hiển thị</p>
                            <p className="text-gray-600">
                              {new Date(banner.startDate).toLocaleDateString('vi-VN', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                              })}{' '}
                              -{' '}
                              {new Date(banner.endDate).toLocaleDateString('vi-VN', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric',
                              })}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Clock className="w-4 h-4 text-gray-600" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-700">Ngày tạo</p>
                            <p className="text-gray-600">
                              {new Date(banner.createdAt).toLocaleDateString('vi-VN')}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
                        <button
                          onClick={() => handleOpenModal(banner)}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-all hover:shadow-md"
                        >
                          <Edit className="w-4 h-4" />
                          Sửa
                        </button>
                        <button
                          onClick={() => handleDelete(banner.id)}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-all hover:shadow-md"
                        >
                          <Trash2 className="w-4 h-4" />
                          Xóa
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto m-4 animate-slideUp">
              <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white">
                    {editingBanner ? 'Chỉnh sửa banner' : 'Thêm banner mới'}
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
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tiêu đề banner *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Nhập tiêu đề banner"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Ảnh banner *
                  </label>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-600 mb-2">
                        Tải ảnh lên từ máy tính
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />
                    </div>
                    <div className="relative">
                      <div className="text-sm text-gray-600 mb-2">Hoặc nhập URL ảnh</div>
                      <input
                        type="url"
                        value={formData.image}
                        onChange={handleImageUrlChange}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                    {imagePreview && (
                      <div className="mt-4">
                        <label className="block text-sm text-gray-600 mb-2">Xem trước:</label>
                        <div className="border-2 border-gray-300 rounded-xl p-3 bg-gray-50">
                          <img
                            src={imagePreview}
                            alt="Preview"
                            className="w-full h-56 object-contain rounded-lg"
                            onError={(e) => {
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isEnabled}
                      onChange={(e) => setFormData({ ...formData, isEnabled: e.target.checked })}
                      className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <div>
                      <span className="block text-sm font-semibold text-gray-700">
                        Bật banner
                      </span>
                      <span className="block text-xs text-gray-500 mt-1">
                        Banner sẽ được hiển thị khi được bật
                      </span>
                    </div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Ngày bắt đầu hiển thị *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Ngày kết thúc hiển thị *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      min={formData.startDate}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {formData.startDate && formData.endDate && (
                  <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-xl">
                    <div className="flex items-center gap-2 text-sm text-blue-800 font-medium">
                      <Calendar className="w-5 h-5" />
                      <span>
                        Banner sẽ hiển thị từ{' '}
                        <strong>
                          {new Date(formData.startDate).toLocaleDateString('vi-VN', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                          })}
                        </strong>{' '}
                        đến{' '}
                        <strong>
                          {new Date(formData.endDate).toLocaleDateString('vi-VN', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                          })}
                        </strong>
                      </span>
                    </div>
                  </div>
                )}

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
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                  >
                    {editingBanner ? 'Cập nhật' : 'Thêm mới'}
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
