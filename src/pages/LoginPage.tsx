import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTheme } from '@/components/ThemeProvider';

export default function LoginPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const sendVerificationCode = () => {
    if (!phone || !/^1[3-9]\d{9}$/.test(phone)) {
      alert('请输入有效的中国大陆手机号码');
      return;
    }

    setCodeSent(true);
    setCountdown(60);

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // 模拟发送验证码
    console.log('验证码已发送到:', phone);
  };

  const handleLogin = () => {
    if (!phone || !code) {
      alert('请输入手机号和验证码');
      return;
    }

    if (code.length !== 6) {
      alert('请输入6位验证码');
      return;
    }

    // 模拟登录
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userPhone', phone);
    navigate('/notebooks');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-xl font-semibold text-gray-900 dark:text-white">NotebookLM</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="text-gray-600 dark:text-gray-400"
          >
            {theme === 'dark' ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </Button>
        </div>
      </header>

      {/* Login Form */}
      <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 border border-gray-200 dark:border-gray-800">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">登录</h2>
              <p className="text-gray-600">
                使用手机号登录您的 NotebookLM 账户
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  手机号码
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                    +86
                  </span>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="请输入手机号"
                    value={phone}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      if (value.length <= 11) {
                        setPhone(value);
                      }
                    }}
                    className="pl-14 h-12 text-base"
                    maxLength={11}
                  />
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  仅支持中国大陆手机号码
                </p>
              </div>

              {codeSent && (
                <div>
                  <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
                    验证码
                  </label>
                  <div className="flex gap-3">
                    <Input
                      id="code"
                      type="text"
                      placeholder="请输入6位验证码"
                      value={code}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '');
                        if (value.length <= 6) {
                          setCode(value);
                        }
                      }}
                      className="flex-1 h-12 text-base"
                      maxLength={6}
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={sendVerificationCode}
                      disabled={countdown > 0}
                      className="h-12 px-4 whitespace-nowrap"
                    >
                      {countdown > 0 ? `${countdown}秒后重试` : '重新发送'}
                    </Button>
                  </div>
                </div>
              )}

              {!codeSent ? (
                <Button
                  onClick={sendVerificationCode}
                  className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white text-base font-medium"
                >
                  获取验证码
                </Button>
              ) : (
                <Button
                  onClick={handleLogin}
                  className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white text-base font-medium"
                >
                  登录
                </Button>
              )}

              <div className="text-center">
                <p className="text-sm text-gray-600">
                  登录即表示您同意我们的
                  <a href="#" className="text-blue-600 hover:text-blue-700 mx-1">服务条款</a>
                  和
                  <a href="#" className="text-blue-600 hover:text-blue-700 ml-1">隐私政策</a>
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-sm text-gray-600 text-center">
                还没有账户？登录时将自动创建
              </p>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="text-gray-600 hover:text-gray-900"
            >
              ← 返回首页
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t py-6">
        <div className="max-w-7xl mx-auto px-6 text-center text-sm text-gray-600">
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-gray-900">帮助</a>
            <a href="#" className="hover:text-gray-900">隐私政策</a>
            <a href="#" className="hover:text-gray-900">服务条款</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
