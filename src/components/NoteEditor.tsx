import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

interface Note {
  id: string;
  title: string;
  content: string;
  isSavedResponse?: boolean;
  timestamp: Date;
}

interface NoteEditorProps {
  open: boolean;
  onClose: () => void;
  onSave: (note: Omit<Note, 'id' | 'timestamp'>) => void;
  initialNote?: Note;
}

export default function NoteEditor({ open, onClose, onSave, initialNote }: NoteEditorProps) {
  const [title, setTitle] = useState(initialNote?.title || '');
  const [content, setContent] = useState(initialNote?.content || '');

  const handleSave = () => {
    if (title.trim() || content.trim()) {
      onSave({
        title: title || '无标题笔记',
        content,
        isSavedResponse: false
      });
      setTitle('');
      setContent('');
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-3xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {initialNote ? '编辑笔记' : '新建笔记'}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 overflow-y-auto max-h-[calc(80vh-120px)]">
          <div>
            <Input
              placeholder="笔记标题"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-gray-800 border-gray-700 text-lg font-semibold"
            />
          </div>

          <div>
            <Textarea
              placeholder="在这里写下你的笔记..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="bg-gray-800 border-gray-700 min-h-[300px] resize-none"
            />
          </div>

          {/* 工具栏 */}
          <div className="flex items-center gap-2 p-3 bg-gray-800 rounded-lg">
            <Button variant="ghost" size="sm" className="h-8 text-gray-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </Button>
            <Button variant="ghost" size="sm" className="h-8 text-gray-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </Button>
            <Button variant="ghost" size="sm" className="h-8 text-gray-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </Button>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-800">
          <Button variant="outline" onClick={onClose} className="border-gray-700">
            取消
          </Button>
          <Button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700"
            disabled={!title.trim() && !content.trim()}
          >
            保存笔记
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
