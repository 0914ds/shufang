import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface TimelineDialogProps {
  open: boolean;
  onClose: () => void;
  notebookTitle: string;
}

export default function TimelineDialog({ open, onClose, notebookTitle }: TimelineDialogProps) {
  const timelineEvents = [
    {
      date: '2024年1月',
      title: '项目启动阶段',
      description: '完成项目规划，确定目标和范围',
      type: 'milestone',
      details: ['制定项目计划', '组建团队', '分配资源']
    },
    {
      date: '2024年2月',
      title: '需求分析',
      description: '深入了解用户需求和业务要求',
      type: 'phase',
      details: ['用户调研', '需求文档', '原型设计']
    },
    {
      date: '2024年3月',
      title: '开发启动',
      description: '正式开始开发工作',
      type: 'event',
      details: ['环境搭建', '编码开始', '每日站会']
    },
    {
      date: '2024年4月',
      title: '首个版本发布',
      description: 'MVP版本成功上线',
      type: 'milestone',
      details: ['功能测试', '用户试用', '反馈收集']
    },
    {
      date: '2024年5月',
      title: '迭代优化',
      description: '基于反馈进行产品优化',
      type: 'phase',
      details: ['Bug修复', '性能优化', '新功能开发']
    },
    {
      date: '2024年6月',
      title: '正式发布',
      description: '产品正式版本上线',
      type: 'milestone',
      details: ['全面测试', '文档完善', '市场推广']
    }
  ];

  const getEventColor = (type: string) => {
    switch (type) {
      case 'milestone':
        return 'bg-orange-500';
      case 'phase':
        return 'bg-blue-500';
      default:
        return 'bg-green-500';
    }
  };

  const getEventBg = (type: string) => {
    switch (type) {
      case 'milestone':
        return 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800';
      case 'phase':
        return 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800';
      default:
        return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white max-w-4xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl flex items-center gap-2">
            <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            时间线 - {notebookTitle}
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(80vh-120px)]">
          <div className="pr-4">
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              以下是基于您的资料提取的关键事件时间线，帮助您理解发展脉络。
            </p>

            <div className="flex gap-2 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-orange-500 rounded-full" />
                <span className="text-sm text-gray-600 dark:text-gray-400">里程碑</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full" />
                <span className="text-sm text-gray-600 dark:text-gray-400">阶段</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="text-sm text-gray-600 dark:text-gray-400">事件</span>
              </div>
            </div>

            <div className="relative">
              {/* 时间线主线 */}
              <div className="absolute left-[29px] top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700" />

              <div className="space-y-8">
                {timelineEvents.map((event, index) => (
                  <div key={index} className="relative flex gap-6">
                    {/* 时间点 */}
                    <div className="flex flex-col items-center">
                      <div className={`w-4 h-4 rounded-full ${getEventColor(event.type)} z-10 ring-4 ring-white dark:ring-gray-900`} />
                    </div>

                    {/* 事件内容 */}
                    <div className="flex-1 pb-8">
                      <div className={`rounded-lg p-4 border ${getEventBg(event.type)}`}>
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{event.date}</span>
                            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mt-1">{event.title}</h4>
                          </div>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            event.type === 'milestone' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300' :
                            event.type === 'phase' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' :
                            'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                          }`}>
                            {event.type === 'milestone' ? '里程碑' : event.type === 'phase' ? '阶段' : '事件'}
                          </span>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 mb-3">{event.description}</p>
                        <div className="space-y-1">
                          {event.details.map((detail, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                              {detail}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
              <h4 className="font-semibold mb-2 text-orange-900 dark:text-orange-300">📅 时间线说明</h4>
              <p className="text-sm text-orange-800 dark:text-orange-400">
                此时间线根据您的资料内容自动生成。您可以根据实际情况调整事件顺序和详细信息。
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
            <Button className="bg-orange-600 hover:bg-orange-700">
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              导出
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
