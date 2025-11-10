import { useState, useMemo } from 'react';
import { Search, Edit, Shield, ShieldOff, Key, Mail, User, Calendar, CheckCircle, XCircle, MoreVertical, Eye, Trash2, Package, X } from 'lucide-react';

interface Permissions {
  view: boolean;
  edit: boolean;
  delete: boolean;
  manageProducts: boolean;
}

interface Account {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user' | 'staff';
  status: 'active' | 'blocked';
  createdAt: string;
  lastLogin: string;
  permissions: Permissions;
}

export default function Accounts() {
  const [accounts] = useState<Account[]>([
    {
      id: 'ACC001',
      email: 'user1@example.com',
      name: 'Nguyễn Văn A',
      role: 'user',
      status: 'active',
      createdAt: '2024-01-15',
      lastLogin: '2024-01-20',
      permissions: { view: true, edit: false, delete: false, manageProducts: false },
    },
    {
      id: 'ACC002',
      email: 'user2@example.com',
      name: 'Trần Thị B',
      role: 'user',
      status: 'active',
      createdAt: '2024-01-10',
      lastLogin: '2024-01-19',
      permissions: { view: true, edit: true, delete: false, manageProducts: false },
    },
    {
      id: 'ACC003',
      email: 'user3@example.com',
      name: 'Lê Văn C',
      role: 'user',
      status: 'blocked',
      createdAt: '2024-01-05',
      lastLogin: '2024-01-18',
      permissions: { view: true, edit: false, delete: false, manageProducts: false },
    },
    {
      id: 'ACC004',
      email: 'admin@example.com',
      name: 'Admin',
      role: 'admin',
      status: 'active',
      createdAt: '2023-12-01',
      lastLogin: '2024-01-20',
      permissions: { view: true, edit: true, delete: true, manageProducts: true },
    },
    {
      id: 'ACC005',
      email: 'staff1@example.com',
      name: 'Phạm Văn D',
      role: 'staff',
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
      lastLogin: '2024-01-20',
      permissions: { view: true, edit: true, delete: false, manageProducts: true },
    },
    {
      id: 'ACC006',
      email: 'staff2@example.com',
      name: 'Hoàng Thị E',
      role: 'staff',
      status: 'active',
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lastLogin: '2024-01-19',
      permissions: { view: true, edit: true, delete: false, manageProducts: true },
    },
    {
      id: 'ACC007',
      email: 'user4@example.com',
      name: 'Ngô Văn F',
      role: 'user',
      status: 'active',
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lastLogin: '2024-01-18',
      permissions: { view: true, edit: false, delete: false, manageProducts: false },
    },
    {
      id: 'ACC008',
      email: 'staff3@example.com',
      name: 'Vũ Thị G',
      role: 'staff',
      status: 'blocked',
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lastLogin: '2024-01-15',
      permissions: { view: true, edit: false, delete: false, manageProducts: false },
    },
  ]);

  const [showResetModal, setShowResetModal] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const handleToggleStatus = (account: Account) => {
    const action = account.status === 'active' ? 'chặn' : 'mở khóa';
    if (confirm(`Bạn có chắc chắn muốn ${action} tài khoản ${account.email}?`)) {
      // Trong thực tế sẽ gọi API để cập nhật
      console.log(`${action} tài khoản:`, account.id);
      alert(`Đã ${action} tài khoản ${account.email}`);
    }
  };

  const handleResetPassword = (account: Account) => {
    setSelectedAccount(account);
    setShowResetModal(true);
  };

  const handleConfirmReset = () => {
    if (selectedAccount) {
      // Trong thực tế sẽ gọi API để reset mật khẩu
      console.log('Reset mật khẩu cho:', selectedAccount.id);
      alert(`Đã gửi email reset mật khẩu đến ${selectedAccount.email}`);
      setShowResetModal(false);
      setSelectedAccount(null);
    }
  };

  // Tính toán dữ liệu đã lọc và phân trang
  const filteredAccounts = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    weekAgo.setHours(0, 0, 0, 0);
    
    const monthAgo = new Date();
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    monthAgo.setHours(0, 0, 0, 0);

    return accounts.filter((account) => {
      // Lọc theo tìm kiếm
      const matchesSearch =
        account.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        account.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        account.id.toLowerCase().includes(searchTerm.toLowerCase());

      // Lọc theo vai trò
      const matchesRole = roleFilter === 'all' || account.role === roleFilter;

      // Lọc theo trạng thái
      const matchesStatus = statusFilter === 'all' || account.status === statusFilter;

      // Lọc theo ngày tạo
      let matchesDate = true;
      if (dateFilter !== 'all') {
        const accountDate = new Date(account.createdAt);
        accountDate.setHours(0, 0, 0, 0);

        if (dateFilter === 'today') {
          matchesDate = accountDate.getTime() === today.getTime();
        } else if (dateFilter === 'week') {
          matchesDate = accountDate >= weekAgo;
        } else if (dateFilter === 'month') {
          matchesDate = accountDate >= monthAgo;
        }
      }

      return matchesSearch && matchesRole && matchesStatus && matchesDate;
    });
  }, [accounts, searchTerm, roleFilter, statusFilter, dateFilter]);

  // Tính toán phân trang
  const totalPages = Math.ceil(filteredAccounts.length / itemsPerPage);
  const paginatedAccounts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAccounts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAccounts, currentPage, itemsPerPage]);

  const totalAccounts = filteredAccounts.length;

  const clearFilters = () => {
    setRoleFilter('all');
    setStatusFilter('all');
    setDateFilter('all');
  };

  const getStatusColor = (status: string) => {
    return status === 'active'
      ? 'bg-green-100 text-green-800'
      : 'bg-red-100 text-red-800';
  };

  const getStatusIcon = (status: string) => {
    return status === 'active' ? (
      <CheckCircle className="w-4 h-4" />
    ) : (
      <XCircle className="w-4 h-4" />
    );
  };

  const getRoleColor = (role: string) => {
    if (role === 'admin') return 'bg-purple-100 text-purple-800';
    if (role === 'staff') return 'bg-orange-100 text-orange-800';
    return 'bg-blue-100 text-blue-800';
  };

  const getRoleText = (role: string) => {
    if (role === 'admin') return 'Admin';
    if (role === 'staff') return 'Staff';
    return 'User';
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    setOpenMenuId(null); // Đóng menu khi chuyển trang
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Quản lý tài khoản</h1>
      </div>

      {/* Tổng số tài khoản */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 rounded-lg">
            <User className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Tổng số tài khoản</p>
            <p className="text-2xl font-bold text-gray-900">{totalAccounts}</p>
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
              placeholder="Tìm kiếm theo ID, email, tên..."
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
            {/* Lọc theo vai trò */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Vai trò
              </label>
              <select
                value={roleFilter}
                onChange={(e) => {
                  setRoleFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">Tất cả</option>
                <option value="admin">Admin</option>
                <option value="staff">Staff</option>
                <option value="user">User</option>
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
                <option value="blocked">Đã chặn</option>
              </select>
            </div>

            {/* Lọc theo ngày tạo */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ngày tạo
              </label>
              <select
                value={dateFilter}
                onChange={(e) => {
                  setDateFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">Tất cả</option>
                <option value="today">Hôm nay</option>
                <option value="week">7 ngày qua</option>
                <option value="month">Tháng</option>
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
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ID tài khoản
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Người dùng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vai trò
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quyền hạn
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ngày tạo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Đăng nhập cuối
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedAccounts.map((account) => (
                <tr key={account.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">{account.id}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                        {account.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{account.name}</div>
                        <div className="text-sm text-gray-500 flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {account.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(
                        account.role
                      )}`}
                    >
                      {getRoleText(account.role)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full flex items-center gap-1 w-fit ${getStatusColor(
                        account.status
                      )}`}
                    >
                      {getStatusIcon(account.status)}
                      {account.status === 'active' ? 'Hoạt động' : 'Đã chặn'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-wrap gap-2">
                      {account.permissions.view && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs">
                          <Eye className="w-3 h-3" />
                          Xem
                        </span>
                      )}
                      {account.permissions.edit && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-50 text-green-700 rounded text-xs">
                          <Edit className="w-3 h-3" />
                          Sửa
                        </span>
                      )}
                      {account.permissions.delete && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-50 text-red-700 rounded text-xs">
                          <Trash2 className="w-3 h-3" />
                          Xóa
                        </span>
                      )}
                      {account.permissions.manageProducts && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-purple-50 text-purple-700 rounded text-xs">
                          <Package className="w-3 h-3" />
                          Sản phẩm
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(account.createdAt).toLocaleDateString('vi-VN')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(account.lastLogin).toLocaleDateString('vi-VN')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="relative">
                      <button
                        onClick={() => setOpenMenuId(openMenuId === account.id ? null : account.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Tùy chọn"
                      >
                        <MoreVertical className="w-5 h-5 text-gray-600" />
                      </button>
                      {openMenuId === account.id && (
                        <>
                          <div
                            className="fixed inset-0 z-10"
                            onClick={() => setOpenMenuId(null)}
                          ></div>
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-20">
                            <div className="py-1">
                              <button
                                onClick={() => {
                                  handleToggleStatus(account);
                                  setOpenMenuId(null);
                                }}
                                className={`w-full text-left px-4 py-2 text-sm flex items-center gap-2 hover:bg-gray-50 ${
                                  account.status === 'active'
                                    ? 'text-red-600'
                                    : 'text-green-600'
                                }`}
                              >
                                {account.status === 'active' ? (
                                  <>
                                    <ShieldOff className="w-4 h-4" />
                                    Chặn tài khoản
                                  </>
                                ) : (
                                  <>
                                    <Shield className="w-4 h-4" />
                                    Mở khóa tài khoản
                                  </>
                                )}
                              </button>
                              <button
                                onClick={() => {
                                  handleResetPassword(account);
                                  setOpenMenuId(null);
                                }}
                                className="w-full text-left px-4 py-2 text-sm flex items-center gap-2 text-blue-600 hover:bg-gray-50"
                              >
                                <Key className="w-4 h-4" />
                                Reset mật khẩu
                              </button>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {paginatedAccounts.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            <User className="w-12 h-12 mx-auto mb-2 text-gray-400" />
            <p>Không tìm thấy tài khoản nào</p>
          </div>
        )}

        {/* Phân trang */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, totalAccounts)} trong tổng số {totalAccounts} tài khoản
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

      {/* Modal Reset Password */}
      {showResetModal && selectedAccount && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md m-4">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Reset mật khẩu</h2>
            </div>
            <div className="p-6">
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Bạn có chắc chắn muốn reset mật khẩu cho:</p>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-medium text-gray-900">{selectedAccount.name}</p>
                  <p className="text-sm text-gray-600">{selectedAccount.email}</p>
                  <p className="text-xs text-gray-500 mt-1">ID: {selectedAccount.id}</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                Một email chứa liên kết reset mật khẩu sẽ được gửi đến địa chỉ email của người dùng.
              </p>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => {
                    setShowResetModal(false);
                    setSelectedAccount(null);
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Hủy
                </button>
                <button
                  onClick={handleConfirmReset}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Key className="w-4 h-4" />
                  Gửi email reset
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

