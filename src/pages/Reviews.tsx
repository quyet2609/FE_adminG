import { useState } from 'react';
import { Search, Trash2, MessageSquare, Star, Package, User, Calendar, Flag, AlertTriangle, Shield, Ban, X } from 'lucide-react';

interface Review {
  id: string;
  productId: string;
  productName: string;
  userId: string;
  userName: string;
  userEmail: string;
  userRole: 'admin' | 'user' | 'staff'; // Thêm trường role
  rating: number;
  comment: string;
  status: 'approved' | 'pending' | 'violated';
  createdAt: string;
  reply?: string;
  replyDate?: string;
}

interface BlacklistedUser {
  userId: string;
  userName: string;
  userEmail: string;
  reason: string;
  blacklistedAt: string;
  violationCount: number;
}

export default function Reviews() {
  // Danh sách từ khóa vi phạm
  const violationKeywords = [
    'rác rưởi', 'đồ rác', 'lừa đảo', 'lừa', 'đảo',
    'miền bắc', 'miền nam', 'phân biệt', 'kỳ thị',
    'xúc phạm', 'súc phạm', 'chửi', 'đồ ngu',
    'phản quốc', 'phản động', 'chống đối',
    'spam', 'quảng cáo', 'link', 'website',
    'không tốt', 'tệ', 'tồi', 'dở',
  ];

  const [reviews, setReviews] = useState<Review[]>([
    {
      id: 'REV001',
      productId: 'PROD001',
      productName: 'Áo thun nam',
      userId: 'USER001',
      userName: 'Nguyễn Văn A',
      userEmail: 'user1@example.com',
      userRole: 'user',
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
      userRole: 'user',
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
      userRole: 'user',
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
      userRole: 'user',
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
      userRole: 'user',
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
      userRole: 'user',
      rating: 5,
      comment: 'Giày đẹp, đi rất êm chân. Rất hài lòng!',
      status: 'pending',
      createdAt: '2024-01-12',
    },
    {
      id: 'REV007',
      productId: 'PROD001',
      productName: 'Áo thun nam',
      userId: 'ADMIN001',
      userName: 'Admin User',
      userEmail: 'admin@example.com',
      userRole: 'admin',
      rating: 5,
      comment: 'Sản phẩm tốt',
      status: 'approved',
      createdAt: '2024-01-10',
    },
  ]);

  const [blacklist, setBlacklist] = useState<BlacklistedUser[]>([
    {
      userId: 'USER005',
      userName: 'Hoàng Văn E',
      userEmail: 'user5@example.com',
      reason: 'Đánh giá vi phạm quy tắc cộng đồng nhiều lần',
      blacklistedAt: '2024-01-12',
      violationCount: 3,
    },
  ]);

  const [showReplyModal, setShowReplyModal] = useState(false);
  const [showViolationModal, setShowViolationModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [showBlacklistModal, setShowBlacklistModal] = useState(false);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [replyText, setReplyText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'approved' | 'pending' | 'violated'>('all');
  const [violationReasons, setViolationReasons] = useState<string[]>([]);

  // Hàm kiểm tra nội dung vi phạm
  const checkContentViolation = (comment: string): { isViolated: boolean; reasons: string[] } => {
    const lowerComment = comment.toLowerCase();
    const reasons: string[] = [];

    // Kiểm tra từ khóa vi phạm
    violationKeywords.forEach((keyword) => {
      if (lowerComment.includes(keyword.toLowerCase())) {
        if (keyword.includes('rác') || keyword.includes('lừa')) {
          reasons.push('Ngôn từ không tốt, xúc phạm');
        } else if (keyword.includes('miền') || keyword.includes('phân biệt')) {
          reasons.push('Phân biệt vùng miền, kỳ thị');
        } else if (keyword.includes('phản quốc') || keyword.includes('phản động')) {
          reasons.push('Nội dung phản quốc, vi phạm pháp luật');
        } else if (keyword.includes('spam') || keyword.includes('quảng cáo')) {
          reasons.push('Nội dung spam hoặc quảng cáo');
        }
      }
    });

    // Kiểm tra các mẫu vi phạm khác
    if (lowerComment.includes('đồ') && (lowerComment.includes('rác') || lowerComment.includes('tệ'))) {
      if (!reasons.includes('Ngôn từ không tốt, xúc phạm')) {
        reasons.push('Ngôn từ không tốt, xúc phạm');
      }
    }

    return {
      isViolated: reasons.length > 0,
      reasons: [...new Set(reasons)], // Loại bỏ trùng lặp
    };
  };

  // Kiểm tra user có trong blacklist không
  const isUserBlacklisted = (userId: string): boolean => {
    return blacklist.some((user) => user.userId === userId);
  };

  // Lọc đánh giá - chỉ hiển thị đánh giá đã duyệt (không vi phạm) cho sản phẩm
  // Đánh giá vi phạm sẽ không được hiển thị trên trang sản phẩm
  // const approvedReviewsForProduct = useMemo(() => {
  //   return reviews.filter((review) => review.status === 'approved');
  // }, [reviews]);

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
    // Tự động kiểm tra vi phạm khi admin đánh dấu
    const violation = checkContentViolation(review.comment);
    if (violation.isViolated) {
      setViolationReasons(violation.reasons);
    }
    setSelectedReview(review);
    setShowViolationModal(true);
  };

  const handleConfirmViolation = () => {
    if (selectedReview) {
      // Đánh dấu vi phạm
      setReviews(
        reviews.map((review) =>
          review.id === selectedReview.id
            ? { ...review, status: 'violated' as const }
            : review
        )
      );

      // Kiểm tra và thêm vào blacklist nếu cần
      const userViolations = reviews.filter(
        (r) => r.userId === selectedReview.userId && r.status === 'violated'
      ).length;

      if (userViolations >= 2) {
        // Nếu user đã vi phạm 2 lần trở lên, thêm vào blacklist
        const existingBlacklist = blacklist.find((b) => b.userId === selectedReview.userId);
        if (!existingBlacklist) {
          setBlacklist([
            ...blacklist,
            {
              userId: selectedReview.userId,
              userName: selectedReview.userName,
              userEmail: selectedReview.userEmail,
              reason: 'Đánh giá vi phạm quy tắc cộng đồng nhiều lần',
              blacklistedAt: new Date().toISOString().split('T')[0],
              violationCount: userViolations + 1,
            },
          ]);
        } else {
          // Cập nhật số lần vi phạm
          setBlacklist(
            blacklist.map((b) =>
              b.userId === selectedReview.userId
                ? { ...b, violationCount: b.violationCount + 1 }
                : b
            )
          );
        }
      }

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

  // Hàm xử lý khi user cố gắng gửi đánh giá vi phạm
  // Sẽ được gọi khi user submit đánh giá từ frontend
  // const handleViolationAttempt = (review: Review) => {
  //   const violation = checkContentViolation(review.comment);
  //   if (violation.isViolated) {
  //     setViolationReasons(violation.reasons);
  //     setSelectedReview(review);
  //     setShowWarningModal(true);
  //   }
  // };

  const handleConfirmWarning = () => {
    if (selectedReview) {
      // Thêm vào blacklist
      const existingBlacklist = blacklist.find((b) => b.userId === selectedReview.userId);
      if (!existingBlacklist) {
        setBlacklist([
          ...blacklist,
          {
            userId: selectedReview.userId,
            userName: selectedReview.userName,
            userEmail: selectedReview.userEmail,
            reason: violationReasons.join(', '),
            blacklistedAt: new Date().toISOString().split('T')[0],
            violationCount: 1,
          },
        ]);
      }

      // Đánh dấu đánh giá là vi phạm và không cho hiển thị
      setReviews(
        reviews.map((review) =>
          review.id === selectedReview.id
            ? { ...review, status: 'violated' as const }
            : review
        )
      );

      setShowWarningModal(false);
      setSelectedReview(null);
      setViolationReasons([]);
    }
  };

  const handleRemoveFromBlacklist = (userId: string) => {
    setBlacklist(blacklist.filter((b) => b.userId !== userId));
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

  // Tính số lượng đánh giá
  const violatedReviewsCount = reviews.filter((review) => review.status === 'violated').length;
  const pendingReviewsCount = reviews.filter((review) => review.status === 'pending').length;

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
            className={`w-5 h-5 ${
              star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
            }`}
          />
        ))}
        <span className="ml-2 text-sm font-semibold text-gray-700">({rating}/5)</span>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
    <div>
          <h1 className="text-3xl font-bold text-gray-900">Quản lý đánh giá sản phẩm</h1>
          <p className="text-gray-500 mt-1">Quản lý và kiểm duyệt đánh giá từ khách hàng</p>
        </div>
      </div>

      {/* Thống kê */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-white to-green-50 rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Đánh giá đã duyệt</p>
              <p className="text-3xl font-bold text-gray-900">
                {reviews.filter((r) => r.status === 'approved').length}
              </p>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg">
              <Star className="w-8 h-8 text-white fill-white" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-white to-yellow-50 rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Chờ duyệt</p>
              <p className="text-3xl font-bold text-gray-900">{pendingReviewsCount}</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl shadow-lg">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-white to-red-50 rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Vi phạm</p>
              <p className="text-3xl font-bold text-gray-900">{violatedReviewsCount}</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg">
              <Flag className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-white to-purple-50 rounded-xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Danh sách đen</p>
              <p className="text-3xl font-bold text-gray-900">{blacklist.length}</p>
            </div>
            <div className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg">
              <Ban className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Lưu ý về quyền đánh giá */}
      <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-4 flex items-start gap-3">
        <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-blue-900 mb-1">
            Quy định đánh giá sản phẩm
          </p>
          <ul className="text-xs text-blue-800 space-y-1 list-disc list-inside">
            <li>Chỉ khách hàng (role: user) được phép đánh giá sản phẩm</li>
            <li>Đánh giá vi phạm quy tắc cộng đồng sẽ không được hiển thị trên trang sản phẩm</li>
            <li>Người dùng vi phạm nhiều lần sẽ bị thêm vào danh sách đen</li>
          </ul>
        </div>
      </div>

      {/* Danh sách đen */}
      {blacklist.length > 0 && (
        <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-red-50 to-orange-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Ban className="w-6 h-6 text-red-600" />
                <h2 className="text-xl font-bold text-gray-900">Danh sách đen</h2>
                <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded-full">
                  {blacklist.length} người
                </span>
              </div>
              <button
                onClick={() => setShowBlacklistModal(true)}
                className="text-sm text-red-600 hover:text-red-700 font-medium"
              >
                Xem chi tiết
              </button>
            </div>
          </div>
          <div className="p-4">
            <div className="space-y-2">
              {blacklist.slice(0, 3).map((user) => (
                <div
                  key={user.userId}
                  className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {user.userName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{user.userName}</p>
                      <p className="text-xs text-gray-600">{user.userEmail}</p>
                      <p className="text-xs text-red-700 mt-1">
                        {user.violationCount} lần vi phạm
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveFromBlacklist(user.userId)}
                    className="px-3 py-1.5 bg-white text-red-600 hover:bg-red-50 rounded-lg text-xs font-medium transition-colors border border-red-200"
                  >
                    Gỡ khỏi danh sách
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bảng đánh giá */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-6 space-y-6 bg-gradient-to-br from-gray-50 to-white">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Tìm kiếm theo sản phẩm, người dùng, nội dung..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm hover:shadow-md"
              />
            </div>

          <div className="flex flex-col md:flex-row gap-4">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all shadow-sm hover:shadow-md bg-white"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="approved">Đã duyệt</option>
              <option value="pending">Chờ duyệt</option>
              <option value="violated">Vi phạm</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {filteredReviews.map((review) => {
            const isBlacklisted = isUserBlacklisted(review.userId);
            const isCustomer = review.userRole === 'user';

            return (
              <div
                key={review.id}
                className="p-6 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-purple-50/50 transition-all"
              >
                <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                      {review.userName.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h3 className="font-bold text-gray-900 text-lg">{review.userName}</h3>
                          <span className="text-sm text-gray-500 flex items-center gap-1">
                            <User className="w-4 h-4" />
                            {review.userEmail}
                          </span>
                        <span
                            className={`px-3 py-1 text-xs font-bold rounded-full shadow-sm ${getStatusColor(
                            review.status
                          )}`}
                        >
                          {getStatusText(review.status)}
                        </span>
                          {!isCustomer && (
                            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-800">
                              Không phải khách hàng
                            </span>
                          )}
                          {isBlacklisted && (
                            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800 flex items-center gap-1">
                              <Ban className="w-3 h-3" />
                              Danh sách đen
                            </span>
                          )}
                      </div>
                      {renderStars(review.rating)}
                    </div>
                  </div>

                    <div className="ml-18 space-y-3">
                    {review.status === 'violated' && (
                        <div className="bg-red-50 border-l-4 border-red-500 rounded-r-lg p-4 flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-semibold text-red-900 mb-1">
                            Đánh giá vi phạm quy tắc cộng đồng
                          </p>
                          <p className="text-xs text-red-700">
                              Nội dung này sẽ không được hiển thị trên trang sản phẩm
                          </p>
                        </div>
                      </div>
                    )}
                      <div
                        className={`rounded-xl p-4 ${
                      review.status === 'violated' 
                            ? 'bg-red-50 border-2 border-red-200'
                            : 'bg-gradient-to-br from-gray-50 to-white border border-gray-200'
                        }`}
                      >
                        <p
                          className={`${
                        review.status === 'violated' 
                              ? 'text-red-800 line-through'
                          : 'text-gray-700'
                          }`}
                        >
                          {review.comment}
                        </p>
                    </div>

                      <div className="flex items-center gap-4 text-sm text-gray-600 flex-wrap">
                      <div className="flex items-center gap-2">
                          <Package className="w-4 h-4 text-gray-400" />
                        <span className="font-medium">Sản phẩm:</span>
                          <span className="text-gray-900">{review.productName}</span>
                        <span className="text-gray-400">({review.productId})</span>
                      </div>
                      <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                        <span>{new Date(review.createdAt).toLocaleDateString('vi-VN')}</span>
                      </div>
                    </div>

                    {review.reply && (
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 rounded-r-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <MessageSquare className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-semibold text-blue-900">
                              Phản hồi từ admin:
                            </span>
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

                  <div className="flex items-start gap-2 flex-shrink-0">
                  {review.status !== 'violated' && !review.reply && (
                    <button
                      onClick={() => handleMarkViolation(review)}
                        className="flex items-center gap-2 px-3 py-2 bg-orange-50 text-orange-600 hover:bg-orange-100 rounded-lg text-sm font-semibold transition-all shadow-sm hover:shadow-md"
                      title="Đánh dấu vi phạm"
                    >
                      <Flag className="w-4 h-4" />
                      Vi phạm
                    </button>
                  )}
                  {!review.reply && review.status !== 'violated' && (
                    <button
                      onClick={() => handleReply(review)}
                        className="flex items-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg text-sm font-semibold transition-all shadow-sm hover:shadow-md"
                      title="Phản hồi đánh giá"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Phản hồi
                    </button>
                  )}
                  {review.reply && (
                    <button
                      onClick={() => handleReply(review)}
                        className="flex items-center gap-2 px-3 py-2 bg-gray-50 text-gray-600 hover:bg-gray-100 rounded-lg text-sm font-semibold transition-all shadow-sm hover:shadow-md"
                      title="Chỉnh sửa phản hồi"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Sửa
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(review)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm hover:shadow-md ${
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
            );
          })}
        </div>

        {filteredReviews.length === 0 && (
          <div className="p-12 text-center">
            <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p className="text-gray-500 font-medium">Không tìm thấy đánh giá nào</p>
            <p className="text-sm text-gray-400 mt-1">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
          </div>
        )}
      </div>

      {/* Modal Phản hồi */}
      {showReplyModal && selectedReview && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
              <h2 className="text-2xl font-bold text-gray-900">Phản hồi đánh giá</h2>
            </div>
            <div className="p-6">
              <div className="mb-4 bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-200">
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4 text-gray-600" />
                  <span className="font-semibold text-gray-900">{selectedReview.userName}</span>
                </div>
                <div className="mb-2">{renderStars(selectedReview.rating)}</div>
                <p className="text-gray-700">{selectedReview.comment}</p>
                <div className="mt-2 text-sm text-gray-500">
                  <Package className="w-3 h-3 inline mr-1" />
                  {selectedReview.productName} ({selectedReview.productId})
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Phản hồi của bạn *
                </label>
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  placeholder="Nhập phản hồi của bạn..."
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setShowReplyModal(false);
                    setSelectedReview(null);
                    setReplyText('');
                  }}
                  className="px-6 py-2.5 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-all font-medium shadow-sm hover:shadow-md"
                >
                  Hủy
                </button>
                <button
                  onClick={handleSubmitReply}
                  disabled={!replyText.trim()}
                  className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all flex items-center gap-2 font-semibold shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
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
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-orange-50 to-red-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-100 rounded-xl">
                  <Flag className="w-6 h-6 text-orange-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Đánh dấu vi phạm</h2>
              </div>
            </div>
            <div className="p-6">
              <div className="mb-4 bg-orange-50 border border-orange-200 rounded-xl p-4">
                <p className="text-sm font-semibold text-orange-900 mb-2">
                  Đánh giá này sẽ được đánh dấu là vi phạm quy tắc cộng đồng nếu chứa:
                </p>
                <ul className="text-sm text-orange-800 space-y-1 list-disc list-inside">
                  <li>Ngôn từ súc phạm, xúc phạm người khác</li>
                  <li>Ngôn từ gây khó chịu, không phù hợp</li>
                  <li>Phân biệt vùng miền, tôn giáo, giới tính</li>
                  <li>Nội dung spam hoặc quảng cáo</li>
                  <li>Nội dung phản quốc, vi phạm pháp luật</li>
                </ul>
              </div>
              <div className="mb-4 bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-200">
                <div className="text-sm text-gray-600 mb-2">
                  <strong>Người đánh giá:</strong> {selectedReview.userName}
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  <strong>Sản phẩm:</strong> {selectedReview.productName}
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  <strong>Đánh giá:</strong>
                </div>
                <p className="text-gray-700 bg-white p-3 rounded-lg border border-gray-200">
                  {selectedReview.comment}
                </p>
              </div>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setShowViolationModal(false);
                    setSelectedReview(null);
                  }}
                  className="px-6 py-2.5 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-all font-medium shadow-sm hover:shadow-md"
                >
                  Hủy
                </button>
                <button
                  onClick={handleConfirmViolation}
                  className="px-6 py-2.5 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl hover:from-orange-700 hover:to-red-700 transition-all flex items-center gap-2 font-semibold shadow-md hover:shadow-lg"
                >
                  <Flag className="w-4 h-4" />
                  Đánh dấu vi phạm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Cảnh báo vi phạm */}
      {showWarningModal && selectedReview && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-red-50 to-orange-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-xl">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Cảnh báo vi phạm</h2>
              </div>
            </div>
            <div className="p-6">
              <div className="mb-4 bg-red-50 border-2 border-red-200 rounded-xl p-4">
                <p className="text-sm font-semibold text-red-900 mb-3">
                  Đánh giá của bạn chứa nội dung vi phạm quy tắc cộng đồng:
                </p>
                <ul className="text-sm text-red-800 space-y-1 list-disc list-inside">
                  {violationReasons.map((reason, index) => (
                    <li key={index}>{reason}</li>
                  ))}
                </ul>
              </div>
              <div className="mb-4 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <p className="text-sm font-semibold text-yellow-900 mb-2">
                  ⚠️ Cảnh báo nghiêm trọng:
                </p>
                <p className="text-xs text-yellow-800">
                  Nếu bạn vẫn cố gắng gửi đánh giá này, tài khoản của bạn sẽ bị thêm vào danh sách đen và không thể đánh giá sản phẩm nữa.
                </p>
              </div>
              <div className="mb-4 bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-200">
                <div className="text-sm text-gray-600 mb-2">
                  <strong>Người đánh giá:</strong> {selectedReview.userName}
                </div>
                <div className="text-sm text-gray-600 mb-2">
                  <strong>Nội dung vi phạm:</strong>
                </div>
                <p className="text-gray-700 bg-white p-3 rounded-lg border border-gray-200 line-through text-red-600">
                  {selectedReview.comment}
                </p>
              </div>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setShowWarningModal(false);
                    setSelectedReview(null);
                    setViolationReasons([]);
                  }}
                  className="px-6 py-2.5 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-all font-medium shadow-sm hover:shadow-md"
                >
                  Hủy
                </button>
                <button
                  onClick={handleConfirmWarning}
                  className="px-6 py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:from-red-700 hover:to-red-800 transition-all flex items-center gap-2 font-semibold shadow-md hover:shadow-lg"
                >
                  <Ban className="w-4 h-4" />
                  Vẫn gửi (Thêm vào danh sách đen)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Danh sách đen */}
      {showBlacklistModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-red-50 to-orange-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Ban className="w-6 h-6 text-red-600" />
                  <h2 className="text-2xl font-bold text-gray-900">Danh sách đen</h2>
                  <span className="px-3 py-1 bg-red-100 text-red-800 text-sm font-semibold rounded-full">
                    {blacklist.length} người
                  </span>
                </div>
                <button
                  onClick={() => setShowBlacklistModal(false)}
                  className="p-2 rounded-full hover:bg-gray-200 text-gray-500 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {blacklist.length === 0 ? (
                <div className="text-center py-12">
                  <Ban className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-gray-500 font-medium">Danh sách đen trống</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {blacklist.map((user) => (
                    <div
                      key={user.userId}
                      className="flex items-center justify-between p-4 bg-red-50 rounded-xl border-2 border-red-200"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                          {user.userName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">{user.userName}</p>
                          <p className="text-xs text-gray-600">{user.userEmail}</p>
                          <p className="text-xs text-red-700 mt-1 font-semibold">
                            {user.violationCount} lần vi phạm
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Lý do: {user.reason}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            Ngày thêm: {new Date(user.blacklistedAt).toLocaleDateString('vi-VN')}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          handleRemoveFromBlacklist(user.userId);
                          if (blacklist.length === 1) {
                            setShowBlacklistModal(false);
                          }
                        }}
                        className="px-4 py-2 bg-white text-red-600 hover:bg-red-50 rounded-lg text-sm font-semibold transition-all border border-red-200 shadow-sm hover:shadow-md"
                      >
                        Gỡ khỏi danh sách
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal Xóa */}
      {showDeleteModal && selectedReview && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-red-50 to-orange-50">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-xl">
                  <Trash2 className="w-6 h-6 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Xóa đánh giá</h2>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-700 mb-4">
                Bạn có chắc chắn muốn xóa đánh giá này? Hành động này không thể hoàn tác.
              </p>
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 mb-4 border border-gray-200">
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
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setShowDeleteModal(false);
                    setSelectedReview(null);
                  }}
                  className="px-6 py-2.5 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-all font-medium shadow-sm hover:shadow-md"
                >
                  Hủy
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className="px-6 py-2.5 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl hover:from-red-700 hover:to-red-800 transition-all flex items-center gap-2 font-semibold shadow-md hover:shadow-lg"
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
