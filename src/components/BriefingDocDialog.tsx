import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface BriefingDocDialogProps {
  open: boolean;
  onClose: () => void;
  notebookTitle: string;
}

export default function BriefingDocDialog({ open, onClose, notebookTitle }: BriefingDocDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white max-w-4xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            简报文档 - {notebookTitle}
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(80vh-120px)]">
          <div className="space-y-6 pr-4">
            {/* 执行摘要 */}
            <section className="border-l-4 border-green-500 pl-4">
              <h3 className="text-xl font-semibold mb-3 text-green-600 dark:text-green-400">📊 执行摘要</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                本简报基于您提供的所有资料自动生成，涵盖了关键发现、重要数据和行动建议。
                旨在快速传达核心信息，适合分享给团队成员或用于决策参考。
              </p>
            </section>

            {/* 关键发现 */}
            <section>
              <h3 className="text-xl font-semibold mb-3 text-green-600 dark:text-green-400">🔍 关键发现</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { icon: '📈', title: '趋势分析', desc: '主要趋势和发展方向' },
                  { icon: '💡', title: '核心见解', desc: '关键洞察和发现' },
                  { icon: '⚠️', title: '风险因素', desc: '需要注意的潜在问题' },
                  { icon: '✨', title: '机会点', desc: '可以利用的优势和机会' }
                ].map((finding, index) => (
                  <div key={index} className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{finding.icon}</span>
                      <h4 className="font-semibold text-gray-900 dark:text-white">{finding.title}</h4>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{finding.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 数据亮点 */}
            <section>
              <h3 className="text-xl font-semibold mb-3 text-green-600 dark:text-green-400">📉 数据亮点</h3>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                <div className="grid grid-cols-3 gap-6">
                  {[
                    { value: '85%', label: '完成率' },
                    { value: '12', label: '关键指标' },
                    { value: '+23%', label: '增长率' }
                  ].map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-1">{stat.value}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 主要结论 */}
            <section>
              <h3 className="text-xl font-semibold mb-3 text-green-600 dark:text-green-400">✅ 主要结论</h3>
              <ol className="space-y-3">
                {[
                  '资料显示出明显的积极趋势，符合预期目标',
                  '关键指标均达到或超过基准线',
                  '存在几个需要持续关注的领域',
                  '建议采取以下行动以巩固成果'
                ].map((conclusion, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center text-sm font-semibold">
                      {index + 1}
                    </span>
                    <span className="text-gray-700 dark:text-gray-300 pt-0.5">{conclusion}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* 行动建议 */}
            <section>
              <h3 className="text-xl font-semibold mb-3 text-green-600 dark:text-green-400">🎯 行动建议</h3>
              <div className="space-y-3">
                {[
                  { priority: '高', action: '立即优化关键流程', timeline: '本周内' },
                  { priority: '中', action: '制定详细实施计划', timeline: '2周内' },
                  { priority: '中', action: '建立监控机制', timeline: '本月内' }
                ].map((action, index) => (
                  <div key={index} className="flex items-center gap-4 bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      action.priority === '高'
                        ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                    }`}>
                      {action.priority}优先级
                    </span>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 dark:text-white">{action.action}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">时间线：{action.timeline}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </ScrollArea>

        <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-800">
          <Button variant="ghost" onClick={onClose} className="text-gray-600 dark:text-gray-400">
            关闭
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" className="border-gray-300 dark:border-gray-700">
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              导出
            </Button>
            <Button className="bg-green-600 hover:bg-green-700">
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              分享
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
