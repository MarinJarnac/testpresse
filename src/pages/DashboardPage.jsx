import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { Plus, Edit2, Trash2, X, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const COLORS = [
  { name: 'Yellow', bg: 'bg-yellow-200', border: 'border-yellow-300', text: 'text-yellow-900' },
  { name: 'Pink', bg: 'bg-pink-200', border: 'border-pink-300', text: 'text-pink-900' },
  { name: 'Blue', bg: 'bg-blue-200', border: 'border-blue-300', text: 'text-blue-900' },
  { name: 'Green', bg: 'bg-green-200', border: 'border-green-300', text: 'text-green-900' },
  { name: 'Purple', bg: 'bg-purple-200', border: 'border-purple-300', text: 'text-purple-900' },
];

const CATEGORIES = ['Personal', 'Work', 'Family', 'Shopping', 'Ideas', 'Other'];
const PRIORITIES = ['Low', 'Medium', 'High'];

function DashboardPage() {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const [notes, setNotes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'Personal',
    priority: 'Medium',
    color: COLORS[0].name,
  });

  useEffect(() => {
    const storedNotes = localStorage.getItem('stickyNotes');
    if (storedNotes) {
      setNotes(JSON.parse(storedNotes));
    }
  }, []);

  const saveNotes = (updatedNotes) => {
    localStorage.setItem('stickyNotes', JSON.stringify(updatedNotes));
    setNotes(updatedNotes);
  };

  const handleCreateNote = () => {
    if (!currentUser?.permissions?.canCreateNotes) {
      toast({
        title: "Permission Denied",
        description: "You don't have permission to create notes.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.title.trim()) {
      toast({
        title: "Error",
        description: "Please enter a title for your note.",
        variant: "destructive",
      });
      return;
    }

    const newNote = {
      id: Date.now().toString(),
      ...formData,
      createdAt: new Date().toISOString(),
      createdBy: currentUser.email,
    };

    saveNotes([...notes, newNote]);
    setIsModalOpen(false);
    setFormData({
      title: '',
      content: '',
      category: 'Personal',
      priority: 'Medium',
      color: COLORS[0].name,
    });
    toast({
      title: "Note Created",
      description: "Your sticky note has been created successfully.",
    });
  };

  const handleEditNote = () => {
    if (!currentUser?.permissions?.canEditNotes) {
      toast({
        title: "Permission Denied",
        description: "You don't have permission to edit notes.",
        variant: "destructive",
      });
      return;
    }

    const updatedNotes = notes.map(note =>
      note.id === editingNote.id ? { ...note, ...formData, updatedAt: new Date().toISOString() } : note
    );
    saveNotes(updatedNotes);
    setIsModalOpen(false);
    setEditingNote(null);
    setFormData({
      title: '',
      content: '',
      category: 'Personal',
      priority: 'Medium',
      color: COLORS[0].name,
    });
    toast({
      title: "Note Updated",
      description: "Your sticky note has been updated successfully.",
    });
  };

  const handleDeleteNote = (noteId) => {
    if (!currentUser?.permissions?.canDeleteNotes) {
      toast({
        title: "Permission Denied",
        description: "You don't have permission to delete notes.",
        variant: "destructive",
      });
      return;
    }

    const updatedNotes = notes.filter(note => note.id !== noteId);
    saveNotes(updatedNotes);
    toast({
      title: "Note Deleted",
      description: "Your sticky note has been deleted successfully.",
    });
  };

  const openEditModal = (note) => {
    setEditingNote(note);
    setFormData({
      title: note.title,
      content: note.content,
      category: note.category,
      priority: note.priority,
      color: note.color,
    });
    setIsModalOpen(true);
  };

  const openCreateModal = () => {
    setEditingNote(null);
    setFormData({
      title: '',
      content: '',
      category: 'Personal',
      priority: 'Medium',
      color: COLORS[0].name,
    });
    setIsModalOpen(true);
  };

  const filteredNotes = notes.filter(note => {
    const categoryMatch = filterCategory === 'All' || note.category === filterCategory;
    const priorityMatch = filterPriority === 'All' || note.priority === filterPriority;
    return categoryMatch && priorityMatch;
  });

  const getColorClasses = (colorName) => {
    return COLORS.find(c => c.name === colorName) || COLORS[0];
  };

  return (
    <>
      <Helmet>
        <title>Dashboard - Family Hub</title>
        <meta name="description" content="Manage your sticky notes and organize your tasks efficiently." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Sticky Notes Dashboard</h1>
              <p className="text-gray-600 mt-1">Organize your thoughts and tasks</p>
            </div>
            {currentUser?.permissions?.canCreateNotes && (
              <Button onClick={openCreateModal} className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="mr-2 h-4 w-4" />
                New Note
              </Button>
            )}
          </div>

          <div className="flex gap-4 mb-6 flex-wrap">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Filters:</span>
            </div>
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Categories</SelectItem>
                {CATEGORIES.map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterPriority} onValueChange={setFilterPriority}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Priorities</SelectItem>
                {PRIORITIES.map(pri => (
                  <SelectItem key={pri} value={pri}>{pri}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <AnimatePresence>
              {filteredNotes.map((note) => {
                const colorClasses = getColorClasses(note.color);
                return (
                  <motion.div
                    key={note.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileHover={{ scale: 1.02 }}
                    className={`${colorClasses.bg} ${colorClasses.border} border-2 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow cursor-pointer relative`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className={`font-bold text-lg ${colorClasses.text}`}>{note.title}</h3>
                      <div className="flex gap-1">
                        {currentUser?.permissions?.canEditNotes && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => openEditModal(note)}
                            className={`h-7 w-7 p-0 ${colorClasses.text} hover:bg-white/50`}
                          >
                            <Edit2 className="h-3 w-3" />
                          </Button>
                        )}
                        {currentUser?.permissions?.canDeleteNotes && (
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleDeleteNote(note.id)}
                            className={`h-7 w-7 p-0 ${colorClasses.text} hover:bg-white/50`}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                    <p className={`text-sm ${colorClasses.text} mb-3 whitespace-pre-wrap`}>{note.content}</p>
                    <div className="flex gap-2 flex-wrap">
                      <Badge variant="secondary" className="text-xs">{note.category}</Badge>
                      <Badge 
                        variant={note.priority === 'High' ? 'destructive' : 'default'}
                        className="text-xs"
                      >
                        {note.priority}
                      </Badge>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {filteredNotes.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No notes found. Create your first sticky note!</p>
            </div>
          )}
        </div>

        <AnimatePresence>
          {isModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
              onClick={() => setIsModalOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl"
              >
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingNote ? 'Edit Note' : 'Create New Note'}
                  </h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsModalOpen(false)}
                    className="h-8 w-8 p-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-900 block mb-1">Title</label>
                    <Input
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="Enter note title"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-900 block mb-1">Content</label>
                    <Textarea
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      placeholder="Enter note content"
                      rows={4}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-900 block mb-1">Category</label>
                      <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES.map(cat => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-900 block mb-1">Priority</label>
                      <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {PRIORITIES.map(pri => (
                            <SelectItem key={pri} value={pri}>{pri}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-900 block mb-2">Color</label>
                    <div className="flex gap-2">
                      {COLORS.map((color) => (
                        <button
                          key={color.name}
                          onClick={() => setFormData({ ...formData, color: color.name })}
                          className={`w-10 h-10 rounded-full ${color.bg} ${color.border} border-2 transition-transform ${
                            formData.color === color.name ? 'scale-110 ring-2 ring-blue-600 ring-offset-2' : 'hover:scale-105'
                          }`}
                          title={color.name}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button
                      onClick={editingNote ? handleEditNote : handleCreateNote}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      {editingNote ? 'Update Note' : 'Create Note'}
                    </Button>
                    <Button
                      onClick={() => setIsModalOpen(false)}
                      variant="outline"
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export default DashboardPage;