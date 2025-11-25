import { useState, useMemo } from 'react';
import { Search, Shield, ShieldOff, Key, Mail, User, Calendar, CheckCircle, XCircle, MoreVertical, X, UserCog } from 'lucide-react';

interface Account {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user' | 'staff';
  status: 'active' | 'blocked';
  createdAt: string;
  lastLogin: string;
}

export default function Accounts() {
  const [accounts, setAccounts] = useState<Account[]>([
    {
      id: 'ACC001',
      email: 'user1@example.com',
      name: 'Nguyễn Văn A',
      role: 'user',
      status: 'active',
      createdAt: '2024-01-15',
      lastLogin: '2024-01-20',
    },
    {
      id: 'ACC002',
      email: 'user2@example.com',
      name: 'Trần Thị B',
      role: 'user',
      status: 'active',
      createdAt: '2024-01-10',
      lastLogin: '2024-01-19',
    },
    {
      id: 'ACC003',
      email: 'user3@example.com',
      name: 'Lê Văn C',
      role: 'user',
      status: 'blocked',
      createdAt: '2024-01-05',
      lastLogin: '2024-01-18',
    },
    {
      id: 'ACC004',
      email: 'admin@example.com',
      name: 'Admin',
      role: 'admin',
      status: 'active',
      createdAt: '2023-12-01',
      lastLogin: '2024-01-20',
    },
    {
      id: 'ACC005',
      email: 'staff1@example.com',
      name: 'Phạm Văn D',
      role: 'staff',
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
      lastLogin: '2024-01-20',
    },
    {
      id: 'ACC006',
      email: 'staff2@example.com',
      name: 'Hoàng Thị E',
      role: 'staff',
      status: 'active',
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lastLogin: '2024-01-19',
    },
    {
      id: 'ACC007',
      email: 'user4@example.com',
      name: 'Ngô Văn F',
      role: 'user',
      status: 'active',
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lastLogin: '2024-01-18',
    },
    {
      id: 'ACC008',
      email: 'staff3@example.com',
      name: 'Vũ Thị G',
      role: 'staff',
      status: 'blocked',
      createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lastLogin: '2024-01-15',
    },
  ]);

  const [showResetModal, setShowResetModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const [newRole, setNewRole] = useState<'admin' | 'user' | 'staff'>('user');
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
      console.log('Reset mật khẩu cho:', selectedAccount.id);
      alert(`Đã gửi email reset mật khẩu đến ${selectedAccount.email}`);
      setShowResetModal(false);
      setSelectedAccount(null);
    }
  };

  const handleChangeRole = (account: Account) => {
    setSelectedAccount(account);
    setNewRole(account.role);
    setShowRoleModal(true);
  };

  const handleConfirmRoleChange = () => {
    if (selectedAccount && newRole !== selectedAccount.role) {
      setAccounts(accounts.map(acc => 
        acc.id === selectedAccount.id 
          ? { ...acc, role: newRole }
          : acc
      ));
      console.log(`Đã thay đổi vai trò của ${selectedAccount.email} từ ${selectedAccount.role} sang ${newRole}`);
      alert(`Đã thay đổi vai trò của ${selectedAccount.name} thành ${getRoleText(newRole)}`);
      setShowRoleModal(false);
      setSelectedAccount(null);
    }
  };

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
      const matchesSearch =
        account.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        account.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        account.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRole = roleFilter === 'all' || account.role === roleFilter;
      const matchesStatus = statusFilter === 'all' || account.status === statusFilter;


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
    setOpenMenuId(null); 
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Quản lý tài khoản</h1>
          <p className="text-gray-500 mt-1">Quản lý và theo dõi tất cả tài khoản người dùng</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-white/20 rounded-xl backdrop-blur-sm">
              <User className="w-8 h-8" />
            </div>
            <div>
              <p className="text-blue-100 text-sm font-medium">Tổng số tài khoản</p>
              <p className="text-4xl font-bold mt-1">{totalAccounts}</p>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="text-right">
              <p className="text-blue-100 text-sm">Tài khoản hoạt động</p>
              <p className="text-2xl font-semibold mt-1">
                {accounts.filter(a => a.status === 'active').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="p-6 space-y-6 bg-gradient-to-br from-gray-50 to-white">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Tìm kiếm theo ID, email, tên..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm hover:shadow-md"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Vai trò
              </label>
              <select
                value={roleFilter}
                onChange={(e) => {
                  setRoleFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all shadow-sm hover:shadow-md bg-white"
              >
                <option value="all">Tất cả</option>
                <option value="admin">Admin</option>
                <option value="staff">Staff</option>
                <option value="user">User</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Trạng thái
              </label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all shadow-sm hover:shadow-md bg-white"
              >
                <option value="all">Tất cả</option>
                <option value="active">Hoạt động</option>
                <option value="blocked">Đã chặn</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Ngày tạo
              </label>
              <select
                value={dateFilter}
                onChange={(e) => {
                  setDateFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all shadow-sm hover:shadow-md bg-white"
              >
                <option value="all">Tất cả</option>
                <option value="today">Hôm nay</option>
                <option value="week">7 ngày qua</option>
                <option value="month">Tháng</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="w-full px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all flex items-center justify-center gap-2 text-sm font-medium shadow-sm hover:shadow-md"
              >
                <X className="w-4 h-4" />
                Xóa bộ lọc
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  ID tài khoản
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Người dùng
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Vai trò
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Ngày tạo
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Đăng nhập cuối
                </th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {paginatedAccounts.map((account) => (
                <tr key={account.id} className="hover:bg-blue-50/50 transition-colors duration-150">
                  <td className="px-6 py-5 whitespace-nowrap">
                    <span className="text-sm font-semibold text-gray-900">{account.id}</span>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md">
                        {account.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{account.name}</div>
                        <div className="text-sm text-gray-500 flex items-center gap-1.5 mt-0.5">
                          <Mail className="w-3.5 h-3.5" />
                          {account.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <span
                      className={`px-3 py-1.5 text-xs font-bold rounded-full shadow-sm ${getRoleColor(
                        account.role
                      )}`}
                    >
                      {getRoleText(account.role)}
                    </span>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <span
                      className={`px-3 py-1.5 text-xs font-bold rounded-full flex items-center gap-1.5 w-fit shadow-sm ${getStatusColor(
                        account.status
                      )}`}
                    >
                      {getStatusIcon(account.status)}
                      {account.status === 'active' ? 'Hoạt động' : 'Đã chặn'}
                    </span>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="font-medium">{new Date(account.createdAt).toLocaleDateString('vi-VN')}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="font-medium">{new Date(account.lastLogin).toLocaleDateString('vi-VN')}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 whitespace-nowrap text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={() => setOpenMenuId(openMenuId === account.id ? null : account.id)}
                        className="p-2 hover:bg-blue-100 rounded-lg transition-all duration-150 text-gray-600 hover:text-blue-600"
                        title="Tùy chọn"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>
                      {openMenuId === account.id && (
                        <>
                          <div
                            className="fixed inset-0 z-10"
                            onClick={() => setOpenMenuId(null)}
                          ></div>
                          <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-200 z-20 overflow-hidden">
                            <div className="py-1">
                              <button
                                onClick={() => {
                                  handleToggleStatus(account);
                                  setOpenMenuId(null);
                                }}
                                className={`w-full text-left px-4 py-3 text-sm flex items-center gap-3 hover:bg-gray-50 transition-colors ${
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
                                  handleChangeRole(account);
                                  setOpenMenuId(null);
                                }}
                                className="w-full text-left px-4 py-3 text-sm flex items-center gap-3 text-purple-600 hover:bg-gray-50 transition-colors"
                              >
                                <UserCog className="w-4 h-4" />
                                Thay đổi vai trò
                              </button>
                              <button
                                onClick={() => {
                                  handleResetPassword(account);
                                  setOpenMenuId(null);
                                }}
                                className="w-full text-left px-4 py-3 text-sm flex items-center gap-3 text-blue-600 hover:bg-gray-50 transition-colors"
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
          <div className="p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <User className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 font-medium">Không tìm thấy tài khoản nào</p>
            <p className="text-gray-400 text-sm mt-1">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
          </div>
        )}

        {totalPages > 1 && (
          <div className="px-6 py-5 border-t border-gray-200 bg-gray-50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-600 font-medium">
              Hiển thị <span className="text-gray-900 font-bold">{(currentPage - 1) * itemsPerPage + 1}</span> - <span className="text-gray-900 font-bold">{Math.min(currentPage * itemsPerPage, totalAccounts)}</span> trong tổng số <span className="text-gray-900 font-bold">{totalAccounts}</span> tài khoản
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-white hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Trước
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`px-4 py-2 border rounded-xl text-sm font-semibold transition-all ${
                    currentPage === page
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                      : 'border-gray-300 text-gray-700 hover:bg-white hover:shadow-md'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-4 py-2 border border-gray-300 rounded-xl text-sm font-semibold text-gray-700 hover:bg-white hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Sau
              </button>
            </div>
          </div>
        )}
      </div>
              
      {showResetModal && selectedAccount && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
              <h2 className="text-2xl font-bold text-gray-900">Reset mật khẩu</h2>
              <p className="text-sm text-gray-600 mt-1">Gửi email reset mật khẩu cho người dùng</p>
            </div>
            <div className="p-6">
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-3 font-medium">Bạn có chắc chắn muốn reset mật khẩu cho:</p>
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-5 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {selectedAccount.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{selectedAccount.name}</p>
                      <p className="text-sm text-gray-600">{selectedAccount.email}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 font-medium">ID: {selectedAccount.id}</p>
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
                <p className="text-sm text-blue-800">
                  <span className="font-semibold">Lưu ý:</span> Một email chứa liên kết reset mật khẩu sẽ được gửi đến địa chỉ email của người dùng.
                </p>
              </div>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setShowResetModal(false);
                    setSelectedAccount(null);
                  }}
                  className="px-6 py-2.5 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-all font-medium shadow-sm hover:shadow-md"
                >
                  Hủy
                </button>
                <button
                  onClick={handleConfirmReset}
                  className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all flex items-center gap-2 font-semibold shadow-md hover:shadow-lg"
                >
                  <Key className="w-4 h-4" />
                  Gửi email reset
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showRoleModal && selectedAccount && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-indigo-50">
              <h2 className="text-2xl font-bold text-gray-900">Thay đổi vai trò</h2>
              <p className="text-sm text-gray-600 mt-1">Cập nhật vai trò cho tài khoản</p>
            </div>
            <div className="p-6">
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-3 font-medium">Tài khoản:</p>
                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-5 rounded-xl border border-gray-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {selectedAccount.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{selectedAccount.name}</p>
                      <p className="text-sm text-gray-600">{selectedAccount.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <p className="text-xs text-gray-500 font-medium">Vai trò hiện tại:</p>
                    <span className={`px-2 py-1 text-xs font-bold rounded-full ${getRoleColor(selectedAccount.role)}`}>
                      {getRoleText(selectedAccount.role)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 font-medium mt-2">ID: {selectedAccount.id}</p>
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Vai trò mới
                </label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as 'admin' | 'user' | 'staff')}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm transition-all shadow-sm hover:shadow-md bg-white"
                >
                  <option value="user">User</option>
                  <option value="staff">Staff</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-6">
                <p className="text-sm text-purple-800">
                  <span className="font-semibold">Lưu ý:</span> Thay đổi vai trò sẽ ảnh hưởng đến quyền truy cập và chức năng mà người dùng có thể sử dụng.
                </p>
              </div>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setShowRoleModal(false);
                    setSelectedAccount(null);
                  }}
                  className="px-6 py-2.5 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-all font-medium shadow-sm hover:shadow-md"
                >
                  Hủy
                </button>
                <button
                  onClick={handleConfirmRoleChange}
                  disabled={newRole === selectedAccount.role}
                  className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:from-purple-700 hover:to-purple-800 transition-all flex items-center gap-2 font-semibold shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <UserCog className="w-4 h-4" />
                  Xác nhận thay đổi
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

