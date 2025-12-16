import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useState } from 'react';

interface FAQDialogProps {
  open: boolean;
  onClose: () => void;
  notebookTitle: string;
}

export default function FAQDialog({ open, onClose, notebookTitle }: FAQDialogProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: '这个主题的核心概念是什么？',
      answer: '核心概念包括基本原理、关键定义和主要框架。这些概念构成了理解整个主题的基础，并且在后续的学习中会反复出现。'
    },
    {
      question: '如何快速掌握关键知识点？',
      answer: '建议采用系统学习法：首先浏览全部材料建立整体印象，然后重点学习核心概念，最后通过实践和练习巩固知识。'
    },
    {
      question: '常见的误解有哪些？',
      answer: '常见误解包括：混淆相似概念、过度简化复杂问题、忽视重要的前提条件等。理解这些误区可以帮助您避免常见错误。'
    },
    {
      question: '实际应用场景有哪些？',
      answer: '这些知识可以应用在多个场景：日常工作中的问题解决、项目规划、决策分析等。掌握理论后要注重实践应用。'
    },
    {
      question: '如何深入学习这个主题？',
      answer: '深入学习建议：阅读相关书籍和论文、参加在线课程、加入学习社区讨论、实践项目应用、定期总结反思。'
    },
    {
      question: '遇到困难时应该怎么办？',
      answer: '遇到困难时：首先回顾基础概念、查找相关资料、向他人请教、将问题拆分成小部分逐个解决、保持耐心和持续学习的态度。'
    }
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white max-w-4xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <svg className="w-6 h-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            常见问题 - {notebookTitle}
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(80vh-120px)]">
          <div className="space-y-4 pr-4">
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              以下是基于您的资料自动生成的常见问题和解答。点击问题可查看详细答案。
            </p>

            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden transition-all"
              >
                <button
                  onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-750 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1 text-left">
                    <span className="flex-shrink-0 w-8 h-8 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400 rounded-full flex items-center justify-center font-semibold">
                      {index + 1}
                    </span>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{faq.question}</h4>
                  </div>
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform ${expandedIndex === index ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {expandedIndex === index && (
                  <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{faq.answer}</p>
                    <div className="mt-4 flex gap-2">
                      <Button size="sm" variant="outline" className="text-xs">
                        <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                        </svg>
                        有帮助
                      </Button>
                      <Button size="sm" variant="outline" className="text-xs">
                        <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                        分享
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}

            <div className="mt-6 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
              <h4 className="font-semibold mb-2 text-purple-900 dark:text-purple-300">💡 提示</h4>
              <p className="text-sm text-purple-800 dark:text-purple-400">
                没有找到您想要的答案？您可以直接在聊天界面向 AI 提问，获得针对您资料的个性化回答。
              </p>
            </div>
          </div>
        </ScrollArea>

        <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-800">
          <Button variant="ghost" onClick={onClose} className="text-gray-600 dark:text-gray-400">
            关闭
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" className="border-gray-300 dark:border-gray-700">
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              分享
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              添加问题
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
