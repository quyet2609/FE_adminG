import { useState } from 'react';
import { Search, Trash2, MessageSquare, Star, Package, User, Calendar, Flag, AlertTriangle } from 'lucide-react';

interface Review {
  id: string;
  productId: string;
  productName: string;
  userId: string;
  userName: string;
  userEmail: string;
  rating: number;
  comment: string;
  status: 'approved' | 'pending' | 'violated';
  createdAt: string;
  reply?: string;
  replyDate?: string;
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 'REV001',
      productId: 'PROD001',
      productName: 'Áo thun nam',
      userId: 'USER001',
      userName: 'Nguyễn Văn A',
      userEmail: 'user1@example.com',
      rating: 5,
      comment: 'Sản phẩm rất đẹp, chất lượng tốt. Giao hàng nhanh chóng.',
      status: 'approved',
      createdAt: '2024-01-15',
      reply: 'Cảm ơn bạn đã đánh giá tích cực!',
      replyDate: '2024-01-16',
    },
    {
      id: 'REV002',
      productId: 'PROD002',
      productName: 'Quần jean nữ',
      userId: 'USER002',
      userName: 'Trần Thị B',
      userEmail: 'user2@example.com',
      rating: 4,
      comment: 'Sản phẩm ổn nhưng màu hơi khác một chút so với hình.',
      status: 'approved',
      createdAt: '2024-01-14',
    },
    {
      id: 'REV003',
      productId: 'PROD001',
      productName: 'Áo thun nam',
      userId: 'USER003',
      userName: 'Lê Văn C',
      userEmail: 'user3@example.com',
      rating: 2,
      comment: 'Sản phẩm kém chất lượng, không đúng như mô tả. Rất thất vọng.',
      status: 'approved',
      createdAt: '2024-01-13',
    },
    {
      id: 'REV004',
      productId: 'PROD001',
      productName: 'Áo thun nam',
      userId: 'USER005',
      userName: 'Hoàng Văn E',
      userEmail: 'user5@example.com',
      rating: 1,
      comment: 'Đồ rác rưởi! Người bán này chỉ biết lừa đảo khách hàng thôi. Đừng mua!',
      status: 'violated',
      createdAt: '2024-01-12',
    },
    {
      id: 'REV005',
      productId: 'PROD002',
      productName: 'Quần jean nữ',
      userId: 'USER006',
      userName: 'Nguyễn Thị F',
      userEmail: 'user6@example.com',
      rating: 3,
      comment: 'Sản phẩm này chỉ dành cho người miền Bắc thôi, người miền Nam không hợp đâu.',
      status: 'violated',
      createdAt: '2024-01-11',
    },
    {
      id: 'REV006',
      productId: 'PROD003',
      productName: 'Giày thể thao',
      userId: 'USER004',
      userName: 'Phạm Thị D',
      userEmail: 'user4@example.com',
      rating: 5,
      comment: 'Giày đẹp, đi rất êm chân. Rất hài lòng!',
      status: 'pending',
      createdAt: '2024-01-12',
    },
  ]);

  const [showReplyModal, setShowReplyModal] = useState(false);
  const [showViolationModal, setShowViolationModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [replyText, setReplyText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'approved' | 'pending' | 'violated'>('all');

  const handleReply = (review: Review) => {
    setSelectedReview(review);
    setReplyText(review.reply || '');
    setShowReplyModal(true);
  };

  const handleSubmitReply = () => {
    if (selectedReview && replyText.trim()) {
      setReviews(
        reviews.map((review) =>
          review.id === selectedReview.id
            ? {
                ...review,
                reply: replyText,
                replyDate: new Date().toISOString().split('T')[0],
                status: 'approved' as const,
              }
            : review
        )
      );
      setShowReplyModal(false);
      setSelectedReview(null);
      setReplyText('');
    }
  };

  const handleMarkViolation = (review: Review) => {
    setSelectedReview(review);
    setShowViolationModal(true);
  };

  const handleConfirmViolation = () => {
    if (selectedReview) {
      setReviews(
        reviews.map((review) =>
          review.id === selectedReview.id
            ? { ...review, status: 'violated' as const }
            : review
        )
      );
      setShowViolationModal(false);
      setSelectedReview(null);
    }
  };

  const handleDelete = (review: Review) => {
    setSelectedReview(review);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (selectedReview) {
      setReviews(reviews.filter((review) => review.id !== selectedReview.id));
      setShowDeleteModal(false);
      setSelectedReview(null);
    }
  };

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.comment.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.productId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || review.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Tính số lượng đánh giá tiêu cực (rating <= 2)
  const negativeReviewsCount = reviews.filter((review) => review.rating <= 2).length;

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      approved: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      violated: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusText = (status: string) => {
    const texts: Record<string, string> = {
      approved: 'Đã duyệt',
      pending: 'Chờ duyệt',
      violated: 'Vi phạm',
    };
    return texts[status] || status;
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-1 text-sm text-gray-600">({rating}/5)</span>
      </div>
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-gray-900">Quản lý đánh giá sản phẩm</h1>
          <div className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <span className="text-sm font-semibold text-red-900">
              Đánh giá tiêu cực: <span className="text-lg">{negativeReviewsCount}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Tìm kiếm theo sản phẩm, người dùng, nội dung..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="approved">Đã duyệt</option>
              <option value="pending">Chờ duyệt</option>
              <option value="violated">Vi phạm</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredReviews.map((review) => (
            <div key={review.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {review.userName.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{review.userName}</h3>
                        <span className="text-sm text-gray-500">{review.userEmail}</span>
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                            review.status
                          )}`}
                        >
                          {getStatusText(review.status)}
                        </span>
                      </div>
                      {renderStars(review.rating)}
                    </div>
                  </div>

                  <div className="ml-16 space-y-3">
                    {review.status === 'violated' && (
                      <div className="bg-red-50 border-l-4 border-red-500 rounded-r-lg p-3 flex items-start gap-2">
                        <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-red-900 mb-1">
                            Đánh giá vi phạm quy tắc cộng đồng
                          </p>
                          <p className="text-xs text-red-700">
                            Nội dung chứa ngôn từ không phù hợp, súc phạm hoặc phân biệt đối xử
                          </p>
                        </div>
                      </div>
                    )}
                    <div className={`rounded-lg p-4 ${
                      review.status === 'violated' 
                        ? 'bg-red-50 border border-red-200' 
                        : 'bg-gray-50'
                    }`}>
                      <p className={`${
                        review.status === 'violated' 
                          ? 'text-red-800' 
                          : 'text-gray-700'
                      }`}>{review.comment}</p>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Package className="w-4 h-4" />
                        <span className="font-medium">Sản phẩm:</span>
                        <span>{review.productName}</span>
                        <span className="text-gray-400">({review.productId})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(review.createdAt).toLocaleDateString('vi-VN')}</span>
                      </div>
                    </div>

                    {review.reply && (
                      <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <MessageSquare className="w-4 h-4 text-blue-600" />
                          <span className="text-sm font-medium text-blue-900">Phản hồi từ admin:</span>
                        </div>
                        <p className="text-blue-800">{review.reply}</p>
                        {review.replyDate && (
                          <span className="text-xs text-blue-600 mt-2 block">
                            {new Date(review.replyDate).toLocaleDateString('vi-VN')}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-2 ml-4">
                  {review.status !== 'violated' && !review.reply && (
                    <button
                      onClick={() => handleMarkViolation(review)}
                      className="flex items-center gap-2 px-3 py-2 bg-orange-50 text-orange-600 hover:bg-orange-100 rounded-lg text-sm font-medium transition-colors"
                      title="Đánh dấu vi phạm"
                    >
                      <Flag className="w-4 h-4" />
                      Vi phạm
                    </button>
                  )}
                  {!review.reply && review.status !== 'violated' && (
                    <button
                      onClick={() => handleReply(review)}
                      className="flex items-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg text-sm font-medium transition-colors"
                      title="Phản hồi đánh giá"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Phản hồi
                    </button>
                  )}
                  {review.reply && (
                    <button
                      onClick={() => handleReply(review)}
                      className="flex items-center gap-2 px-3 py-2 bg-gray-50 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-medium transition-colors"
                      title="Chỉnh sửa phản hồi"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Sửa
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(review)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      review.status === 'violated'
                        ? 'bg-red-50 text-red-600 hover:bg-red-100'
                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                    }`}
                    title="Xóa đánh giá"
                  >
                    <Trash2 className="w-4 h-4" />
                    Xóa
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredReviews.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <MessageSquare className="w-12 h-12 mx-auto mb-2 text-gray-400" />
            <p>Không tìm thấy đánh giá nào</p>
          </div>
        )}
      </div>

      {/* Modal Phản hồi */}
      {showReplyModal && selectedReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl m-4">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Phản hồi đánh giá</h2>
            </div>
            <div className="p-6">
              <div className="mb-4 bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-gray-600" />
                  <span className="font-medium text-gray-900">{selectedReview.userName}</span>
                </div>
                <div className="mb-2">{renderStars(selectedReview.rating)}</div>
                <p className="text-gray-700">{selectedReview.comment}</p>
                <div className="mt-2 text-sm text-gray-500">
                  <Package className="w-3 h-3 inline mr-1" />
                  {selectedReview.productName} ({selectedReview.productId})
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phản hồi của bạn *
                </label>
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nhập phản hồi của bạn..."
                />
              </div>

              <div className="flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowReplyModal(false);
                    setSelectedReview(null);
                    setReplyText('');
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Hủy
                </button>
                <button
                  onClick={handleSubmitReply}
                  disabled={!replyText.trim()}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  Gửi phản hồi
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Đánh dấu vi phạm */}
      {showViolationModal && selectedReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md m-4">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Flag className="w-6 h-6 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Đánh dấu vi phạm</h2>
              </div>
            </div>
            <div className="p-6">
              <div className="mb-4 bg-orange-50 border border-orange-200 rounded-lg p-4">
                <p className="text-sm font-medium text-orange-900 mb-2">
                  Đánh giá này sẽ được đánh dấu là vi phạm quy tắc cộng đồng nếu chứa:
                </p>
                <ul className="text-sm text-orange-800 space-y-1 list-disc list-inside">
                  <li>Ngôn từ súc phạm, xúc phạm người khác</li>
                  <li>Ngôn từ gây khó chịu, không phù hợp</li>
                  <li>Phân biệt vùng miền, tôn giáo, giới tính</li>
                  <li>Nội dung spam hoặc quảng cáo</li>
                </ul>
              </div>
              <div className="mb-4 bg-gray-50 rounded-lg p-4">
                <div className="text-sm text-gray-600 mb-2">
                  <strong>Người đánh giá:</strong> {selectedReview.userName}
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  <strong>Sản phẩm:</strong> {selectedReview.productName}
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  <strong>Đánh giá:</strong>
                </div>
                <p className="text-gray-700 bg-white p-2 rounded border border-gray-200">
                  {selectedReview.comment}
                </p>
              </div>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowViolationModal(false);
                    setSelectedReview(null);
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Hủy
                </button>
                <button
                  onClick={handleConfirmViolation}
                  className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors flex items-center gap-2"
                >
                  <Flag className="w-4 h-4" />
                  Đánh dấu vi phạm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Xóa */}
      {showDeleteModal && selectedReview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md m-4">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <Flag className="w-6 h-6 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Xóa đánh giá</h2>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-700 mb-4">
                Bạn có chắc chắn muốn xóa đánh giá này? Hành động này không thể hoàn tác.
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="text-sm text-gray-600 mb-2">
                  <strong>Người đánh giá:</strong> {selectedReview.userName}
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  <strong>Sản phẩm:</strong> {selectedReview.productName}
                </div>
                <div className="text-sm text-gray-600">
                  <strong>Đánh giá:</strong> {selectedReview.comment.substring(0, 100)}
                  {selectedReview.comment.length > 100 && '...'}
                </div>
              </div>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowDeleteModal(false);
                    setSelectedReview(null);
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Hủy
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Xóa đánh giá
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

