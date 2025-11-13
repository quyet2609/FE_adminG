import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Calendar, Clock } from 'lucide-react';

interface Banner {
  id: number;
  title: string;
  image: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'scheduled' | 'expired';
  createdAt: string;
}

export default function Banners() {
  const [banners, setBanners] = useState<Banner[]>([
    {
      id: 1,
      title: 'Khuyến mãi mùa hè',
      image: '/banner hè.avif',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      status: 'active',
      createdAt: '2024-01-01',
    },
    {
      id: 2,
      title: 'Giảm giá Black Friday',
      image: '/banner black friday.avif',
      startDate: '2024-11-20',
      endDate: '2024-11-30',
      status: 'scheduled',
      createdAt: '2024-01-15',
    },
    {
      id: 3,
      title: 'Tết Nguyên Đán',
      image: '/banner tết.jpg',
      startDate: '2024-01-01',
      endDate: '2024-01-15',
      status: 'expired',
      createdAt: '2023-12-20',
    },
    {
      id: 4,
      title: 'Halloween',
      image: '/banner halloween.jpg',
      startDate: '2024-10-25',
      endDate: '2024-11-01',
      status: 'scheduled',
      createdAt: '2024-01-20',
    },
    {
      id: 5,
      title: 'Giáng Sinh',
      image: '/banner marry chrimas.webp',
      startDate: '2024-12-20',
      endDate: '2024-12-31',
      status: 'scheduled',
      createdAt: '2024-01-25',
    },
    {
      id: 6,
      title: 'Ngày Nhà giáo Việt Nam',
      image: '/banner ngày nhà giáo Việt Nam.png',
      startDate: '2024-11-15',
      endDate: '2024-11-25',
      status: 'scheduled',
      createdAt: '2024-01-30',
    },
    {
      id: 7,
      title: 'Quốc khánh',
      image: '/banner quốc khánh.jpg',
      startDate: '2024-09-01',
      endDate: '2024-09-05',
      status: 'scheduled',
      createdAt: '2024-02-01',
    },
    {
      id: 8,
      title: 'Sale 20/10',
      image: '/sale 20.10.png',
      startDate: '2024-10-15',
      endDate: '2024-10-25',
      status: 'scheduled',
      createdAt: '2024-02-05',
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    image: '',
    startDate: '',
    endDate: '',
  });
  const [imagePreview, setImagePreview] = useState<string>('');

  const handleOpenModal = (banner?: Banner) => {
    if (banner) {
      setEditingBanner(banner);
      setFormData({
        title: banner.title,
        image: banner.image,
        startDate: banner.startDate,
        endDate: banner.endDate,
      });
      setImagePreview(banner.image);
    } else {
      setEditingBanner(null);
      setFormData({
        title: '',
        image: '',
        startDate: '',
        endDate: '',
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
        banners.map((banner) =>
          banner.id === editingBanner.id
            ? {
                ...banner,
                ...formData,
                status,
              }
            : banner
        )
      );
    } else {
      const newBanner: Banner = {
        id: banners.length + 1,
        ...formData,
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
      active: 'bg-green-100 text-green-800',
      scheduled: 'bg-blue-100 text-blue-800',
      expired: 'bg-gray-100 text-gray-800',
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

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Quản lý Banner</h1>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Thêm banner
        </button>
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Tìm kiếm banner..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {banners.map((banner) => (
              <div
                key={banner.id}
                className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative">
                  <img
                    src={banner.image}
                    alt={banner.title}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://via.placeholder.com/800x300/E5E7EB/6B7280?text=No+Image';
                    }}
                  />
                  <div className="absolute top-2 right-2">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                        banner.status
                      )}`}
                    >
                      {getStatusText(banner.status)}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{banner.title}</h3>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {new Date(banner.startDate).toLocaleDateString('vi-VN')} -{' '}
                        {new Date(banner.endDate).toLocaleDateString('vi-VN')}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>
                        Tạo: {new Date(banner.createdAt).toLocaleDateString('vi-VN')}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => handleOpenModal(banner)}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                      Sửa
                    </button>
                    <button
                      onClick={() => handleDelete(banner.id)}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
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
      </div>
              
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto m-4">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">
                {editingBanner ? 'Chỉnh sửa banner' : 'Thêm banner mới'}
              </h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tiêu đề banner *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nhập tiêu đề banner"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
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
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="relative">
                    <div className="text-sm text-gray-600 mb-2">Hoặc nhập URL ảnh</div>
                    <input
                      type="url"
                      value={formData.image}
                      onChange={handleImageUrlChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                  {imagePreview && (
                    <div className="mt-4">
                      <label className="block text-sm text-gray-600 mb-2">Xem trước:</label>
                      <div className="border border-gray-300 rounded-lg p-2">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full h-48 object-contain rounded"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ngày bắt đầu hiển thị *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ngày kết thúc hiển thị *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    min={formData.startDate}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {formData.startDate && formData.endDate && (
                <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center gap-2 text-sm text-blue-800">
                    <Calendar className="w-4 h-4" />
                    <span>
                      Banner sẽ hiển thị từ{' '}
                      <strong>{new Date(formData.startDate).toLocaleDateString('vi-VN')}</strong>{' '}
                      đến <strong>{new Date(formData.endDate).toLocaleDateString('vi-VN')}</strong>
                    </span>
                  </div>
                </div>
              )}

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
                  {editingBanner ? 'Cập nhật' : 'Thêm mới'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

