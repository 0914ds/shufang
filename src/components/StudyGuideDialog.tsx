import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface StudyGuideDialogProps {
  open: boolean;
  onClose: () => void;
  notebookTitle: string;
}

export default function StudyGuideDialog({ open, onClose, notebookTitle }: StudyGuideDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white max-w-4xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            学习指南 - {notebookTitle}
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(80vh-120px)]">
          <div className="space-y-6 pr-4">
            {/* 概述 */}
            <section>
              <h3 className="text-xl font-semibold mb-3 text-blue-600 dark:text-blue-400">📖 概述</h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                本学习指南基于您上传的资料自动生成，旨在帮助您系统地理解和掌握核心概念。
                指南包括关键概念、学习目标、重点内容和练习建议。
              </p>
            </section>

            {/* 学习目标 */}
            <section>
              <h3 className="text-xl font-semibold mb-3 text-blue-600 dark:text-blue-400">🎯 学习目标</h3>
              <ul className="space-y-2">
                {[
                  '理解核心概念和基本原理',
                  '掌握关键技能和应用方法',
                  '能够分析和解决实际问题',
                  '建立系统的知识框架'
                ].map((goal, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-blue-500 mt-1">✓</span>
                    <span className="text-gray-700 dark:text-gray-300">{goal}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 核心概念 */}
            <section>
              <h3 className="text-xl font-semibold mb-3 text-blue-600 dark:text-blue-400">💡 核心概念</h3>
              <div className="space-y-4">
                {[
                  { title: '概念 1', desc: '这是第一个核心概念的详细解释，帮助您理解基础知识。' },
                  { title: '概念 2', desc: '这是第二个核心概念的详细解释，建立在第一个概念的基础上。' },
                  { title: '概念 3', desc: '这是第三个核心概念的详细解释，整合前面的知识点。' }
                ].map((concept, index) => (
                  <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                    <h4 className="font-semibold mb-2 text-gray-900 dark:text-white">{concept.title}</h4>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">{concept.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 学习建议 */}
            <section>
              <h3 className="text-xl font-semibold mb-3 text-blue-600 dark:text-blue-400">📚 学习建议</h3>
              <div className="space-y-3">
                {[
                  '先通读全部材料，建立整体认识',
                  '重点标记不理解的概念，深入研究',
                  '制作思维导图，建立知识关联',
                  '通过练习题巩固所学内容',
                  '定期复习，加深记忆'
                ].map((tip, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="text-xl">{index + 1}.</span>
                    <span className="text-gray-700 dark:text-gray-300">{tip}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* 推荐资源 */}
            <section>
              <h3 className="text-xl font-semibold mb-3 text-blue-600 dark:text-blue-400">🔗 推荐资源</h3>
              <div className="space-y-2">
                <p className="text-gray-700 dark:text-gray-300">以下是基于您的学习内容推荐的额外资源：</p>
                <ul className="space-y-2 pl-4">
                  <li className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">→ 相关视频教程</li>
                  <li className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">→ 练习题库</li>
                  <li className="text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">→ 深度阅读材料</li>
                </ul>
              </div>
            </section>
          </div>
        </ScrollArea>

        <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-800">
          <Button variant="ghost" onClick={onClose} className="text-gray-600 dark:text-gray-400">
            关闭
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            导出为 PDF
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
