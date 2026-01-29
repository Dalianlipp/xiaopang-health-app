'use client';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 md:py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <div className="mb-4 md:mb-6 flex justify-center">
            <div className="rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center shadow-lg border-4 border-white" style={{ width: '80px', height: '80px' }}>
              <span style={{ fontSize: '40px' }}>🐕</span>
            </div>
          </div>
         <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-3 md:mb-4 text-blue-600">
         小胖健康管理助手
         </h1>
          <p className="text-base md:text-xl text-gray-700 max-w-2xl mx-auto px-4">
            专业的宠物健康管理工具，让爱宠更健康、更快乐
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mb-12 md:mb-16 px-2 md:px-0">
          <div className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-3xl md:text-4xl mb-3 md:mb-4">🐕</div>
            <h3 className="text-lg md:text-2xl font-bold mb-2 md:mb-3 text-blue-600">
              智能症状日记
            </h3>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              记录宠物症状变化，AI智能分析，及时发现健康问题
            </p>
          </div>
          <div className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-3xl md:text-4xl mb-3 md:mb-4">💊</div>
            <h3 className="text-lg md:text-2xl font-bold mb-2 md:mb-3 text-green-600">
              用药护理日历
            </h3>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              用药、驱虫、疫苗提醒，再也不用担心遗忘重要事项
            </p>
          </div>
          <div className="bg-white rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="text-3xl md:text-4xl mb-3 md:mb-4">📋</div>
            <h3 className="text-lg md:text-2xl font-bold mb-2 md:mb-3 text-purple-600">
              数字健康档案
            </h3>
            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              一站式管理宠物健康记录，就医时随时调阅
            </p>
          </div>
        </div>
        <div className="text-center space-y-4 px-4">
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center">
            <a
              href="/auth/login"
              className="w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-base md:text-lg font-bold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              立即登录
            </a>
            <span className="text-gray-500 text-sm md:text-base">或</span>
            <a
              href="/auth/register"
              className="w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-green-600 to-green-700 text-white text-base md:text-lg font-bold rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              注册新账号
            </a>
          </div>
          <p className="text-gray-500 mt-6 text-sm md:text-base">
            已有 100+ 位铲屎官在使用小胖健康管理助手
          </p>
        </div>
      </div>
    </div>
  );
}