import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { FolderOpen, FileText, Upload, Download, Trash2, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

function GoogleDrivePage() {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const [files] = useState([
    { id: '1', name: 'Family Photos', type: 'folder', size: '-', modified: '2024-02-01' },
    { id: '2', name: 'Budget 2024.xlsx', type: 'file', size: '2.3 MB', modified: '2024-02-05' },
    { id: '3', name: 'Vacation Plans.pdf', type: 'file', size: '1.1 MB', modified: '2024-02-08' },
    { id: '4', name: 'Documents', type: 'folder', size: '-', modified: '2024-01-28' },
  ]);

  const handleUpload = () => {
    if (!currentUser?.permissions?.canAccessDrive) {
      toast({
        title: "Permission Denied",
        description: "You don't have permission to upload files.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "🚧 Google Drive API Not Connected",
      description: "Please set up Google Drive API integration to enable file upload functionality.",
    });
  };

  const handleDownload = (fileName) => {
    toast({
      title: "🚧 Google Drive API Not Connected",
      description: `Cannot download ${fileName}. Google Drive API integration required.`,
    });
  };

  const handleDelete = (fileName) => {
    if (!currentUser?.permissions?.canAccessDrive) {
      toast({
        title: "Permission Denied",
        description: "You don't have permission to delete files.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "🚧 Google Drive API Not Connected",
      description: `Cannot delete ${fileName}. Google Drive API integration required.`,
    });
  };

  const handlePreview = (fileName) => {
    toast({
      title: "🚧 Google Drive API Not Connected",
      description: `Cannot preview ${fileName}. Google Drive API integration required.`,
    });
  };

  return (
    <>
      <Helmet>
        <title>Google Drive - Family Hub</title>
        <meta name="description" content="Access and manage your Google Drive files from the Family Hub." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Google Drive</h1>
              <p className="text-gray-600 mt-1">Access and manage your files</p>
            </div>
            {currentUser?.permissions?.canAccessDrive && (
              <Button onClick={handleUpload} className="bg-blue-600 hover:bg-blue-700 text-white">
                <Upload className="mr-2 h-4 w-4" />
                Upload File
              </Button>
            )}
          </div>

          <Card className="mb-6 bg-yellow-50 border-yellow-200">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="text-yellow-600 mt-1">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-yellow-900 mb-1">Google Drive Integration Required</h3>
                  <p className="text-sm text-yellow-800">
                    To enable full Google Drive functionality (upload, download, preview, delete), you need to:
                  </p>
                  <ul className="text-sm text-yellow-800 mt-2 space-y-1 list-disc list-inside">
                    <li>Set up Google Cloud Console project</li>
                    <li>Enable Google Drive API</li>
                    <li>Configure OAuth 2.0 credentials</li>
                    <li>Integrate Google Drive SDK</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">My Drive</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {files.map((file) => (
                  <motion.div
                    key={file.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between p-4 bg-white border rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="flex-shrink-0">
                        {file.type === 'folder' ? (
                          <FolderOpen className="h-8 w-8 text-blue-600" />
                        ) : (
                          <FileText className="h-8 w-8 text-gray-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{file.name}</h3>
                        <div className="flex gap-4 text-sm text-gray-500 mt-1">
                          <span>{file.size}</span>
                          <span>Modified: {file.modified}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {file.type === 'file' && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handlePreview(file.name)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDownload(file.name)}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(file.name)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

export default GoogleDrivePage;