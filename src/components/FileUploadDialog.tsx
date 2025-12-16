import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface FileUploadDialogProps {
  open: boolean;
  onClose: () => void;
  onUpload: (file: any) => void;
}

export default function FileUploadDialog({ open, onClose, onUpload }: FileUploadDialogProps) {
  const [url, setUrl] = useState('');
  const [text, setText] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files: FileList) => {
    const file = files[0];
    onUpload({
      id: String(Date.now()),
      title: file.name,
      type: getFileType(file.name),
      icon: getFileIcon(file.name),
      color: 'blue'
    });
    onClose();
  };

  const getFileType = (filename: string): string => {
    const ext = filename.split('.').pop()?.toLowerCase();
    if (ext === 'pdf') return 'pdf';
    if (['doc', 'docx', 'txt', 'md'].includes(ext || '')) return 'doc';
    return 'doc';
  };

  const getFileIcon = (filename: string): string => {
    const type = getFileType(filename);
    switch (type) {
      case 'pdf': return '📕';
      case 'doc': return '📄';
      default: return '📄';
    }
  };

  const handleUrlSubmit = () => {
    if (url) {
      onUpload({
        id: String(Date.now()),
        title: url,
        type: 'web',
        icon: '🌐',
        color: 'blue'
      });
      setUrl('');
      onClose();
    }
  };

  const handleTextSubmit = () => {
    if (text) {
      onUpload({
        id: String(Date.now()),
        title: '粘贴的文本',
        type: 'doc',
        icon: '📄',
        color: 'blue'
      });
      setText('');
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-gray-900 border-gray-800 text-white max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl">添加资源</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="upload" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-gray-800">
            <TabsTrigger value="upload">上传文件</TabsTrigger>
            <TabsTrigger value="url">网站链接</TabsTrigger>
            <TabsTrigger value="bilibili">Bilibili</TabsTrigger>
            <TabsTrigger value="text">粘贴文本</TabsTrigger>
          </TabsList>

          <TabsContent value="upload" className="space-y-4">
            <div
              className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
                dragActive ? 'border-blue-500 bg-blue-500/10' : 'border-gray-700'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <p className="text-lg font-semibold mb-2">拖拽文件到这里</p>
              <p className="text-sm text-gray-400 mb-4">或</p>
              <input
                type="file"
                id="file-upload"
                className="hidden"
                onChange={handleFileInput}
                accept=".pdf,.doc,.docx,.txt,.md"
              />
              <label htmlFor="file-upload">
                <Button asChild variant="outline" className="border-gray-700">
                  <span>选择文件</span>
                </Button>
              </label>
              <p className="text-xs text-gray-500 mt-4">
                支持 PDF, TXT, DOC, DOCX, MD 文件
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>每个笔记本最多 50 个资源（免费版）</span>
            </div>
          </TabsContent>

          <TabsContent value="url" className="space-y-4">
            <div className="space-y-3">
              <label className="text-sm font-medium">网站 URL</label>
              <Input
                placeholder="https://example.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="bg-gray-800 border-gray-700"
              />
              <Button
                onClick={handleUrlSubmit}
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={!url}
              >
                添加网站
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="bilibili" className="space-y-4">
            <div className="space-y-3">
              <label className="text-sm font-medium">Bilibili 链接</label>
              <Input
                placeholder="https://www.bilibili.com/video/..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="bg-gray-800 border-gray-700"
              />
              <Button
                onClick={() => {
                  if (url) {
                    onUpload({
                      id: String(Date.now()),
                      title: 'Bilibili 视频',
                      type: 'bilibili',
                      icon: '📺',
                      color: 'pink'
                    });
                    setUrl('');
                    onClose();
                  }
                }}
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={!url}
              >
                添加视频
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="text" className="space-y-4">
            <div className="space-y-3">
              <label className="text-sm font-medium">粘贴或输入文本</label>
              <textarea
                placeholder="在这里粘贴文本内容..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full h-48 px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <Button
                onClick={handleTextSubmit}
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={!text}
              >
                添加文本
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
