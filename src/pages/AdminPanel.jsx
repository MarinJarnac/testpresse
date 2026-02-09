import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/components/ui/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Shield, Users, Mail, Activity, Plus, Trash2, Edit2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { mockUsers, emailWhitelist } from '@/lib/mockAuth';

function AdminPanel() {
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const [users, setUsers] = useState([]);
  const [whitelist, setWhitelist] = useState([]);
  const [newEmail, setNewEmail] = useState('');
  const [activityLogs, setActivityLogs] = useState([]);

  useEffect(() => {
    setUsers(mockUsers);
    setWhitelist(emailWhitelist);
    
    // Mock activity logs
    setActivityLogs([
      { id: '1', action: 'User Login', user: 'admin@example.com', timestamp: new Date().toISOString() },
      { id: '2', action: 'Note Created', user: 'user@example.com', timestamp: new Date(Date.now() - 3600000).toISOString() },
      { id: '3', action: 'Event Updated', user: 'admin@example.com', timestamp: new Date(Date.now() - 7200000).toISOString() },
    ]);
  }, []);

  const handlePermissionToggle = (userId, permission) => {
    const updatedUsers = users.map(user => {
      if (user.id === userId) {
        return {
          ...user,
          permissions: {
            ...user.permissions,
            [permission]: !user.permissions[permission]
          }
        };
      }
      return user;
    });
    setUsers(updatedUsers);
    toast({
      title: "Permission Updated",
      description: "User permissions have been successfully modified.",
    });
  };

  const handleAddEmail = () => {
    if (!newEmail.trim()) {
      toast({
        title: "Error",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    if (whitelist.includes(newEmail)) {
      toast({
        title: "Error",
        description: "This email is already whitelisted.",
        variant: "destructive",
      });
      return;
    }

    setWhitelist([...whitelist, newEmail]);
    setNewEmail('');
    toast({
      title: "Email Added",
      description: `${newEmail} has been added to the whitelist.`,
    });
  };

  const handleRemoveEmail = (email) => {
    setWhitelist(whitelist.filter(e => e !== email));
    toast({
      title: "Email Removed",
      description: `${email} has been removed from the whitelist.`,
    });
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const permissionLabels = {
    canCreateNotes: 'Create Notes',
    canEditNotes: 'Edit Notes',
    canDeleteNotes: 'Delete Notes',
    canCreateEvents: 'Create Events',
    canEditEvents: 'Edit Events',
    canDeleteEvents: 'Delete Events',
    canSendMessages: 'Send Messages',
    canAccessDrive: 'Access Drive',
  };

  return (
    <>
      <Helmet>
        <title>Admin Panel - Family Hub</title>
        <meta name="description" content="Administrative controls for user management and permissions." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-8">
            <Shield className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
              <p className="text-gray-600 mt-1">Manage users, permissions, and system settings</p>
            </div>
          </div>

          <Tabs defaultValue="users" className="space-y-6">
            <TabsList className="bg-white border">
              <TabsTrigger value="users">
                <Users className="h-4 w-4 mr-2" />
                Users & Permissions
              </TabsTrigger>
              <TabsTrigger value="whitelist">
                <Mail className="h-4 w-4 mr-2" />
                Email Whitelist
              </TabsTrigger>
              <TabsTrigger value="activity">
                <Activity className="h-4 w-4 mr-2" />
                Activity Logs
              </TabsTrigger>
            </TabsList>

            <TabsContent value="users" className="space-y-4">
              {users.map(user => (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <img
                            src={user.profilePicture}
                            alt={user.name}
                            className="w-12 h-12 rounded-full border-2 border-blue-200"
                          />
                          <div>
                            <CardTitle className="text-gray-900">{user.name}</CardTitle>
                            <CardDescription>{user.email}</CardDescription>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {user.isAdmin && (
                            <Badge className="bg-blue-600 text-white">Admin</Badge>
                          )}
                          <Button size="sm" variant="outline">
                            <Edit2 className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline" className="text-red-600">
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <h4 className="font-semibold text-sm text-gray-900">Permissions</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                          {Object.entries(user.permissions).map(([key, value]) => (
                            <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <Label htmlFor={`${user.id}-${key}`} className="text-sm text-gray-900 cursor-pointer">
                                {permissionLabels[key]}
                              </Label>
                              <Switch
                                id={`${user.id}-${key}`}
                                checked={value}
                                onCheckedChange={() => handlePermissionToggle(user.id, key)}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>

            <TabsContent value="whitelist">
              <Card>
                <CardHeader>
                  <CardTitle className="text-gray-900">Email Whitelist Management</CardTitle>
                  <CardDescription>
                    Control which email addresses can access the application
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex gap-2">
                    <Input
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="Enter email address"
                      onKeyPress={(e) => e.key === 'Enter' && handleAddEmail()}
                      className="flex-1"
                    />
                    <Button onClick={handleAddEmail} className="bg-blue-600 hover:bg-blue-700 text-white">
                      <Plus className="mr-2 h-4 w-4" />
                      Add Email
                    </Button>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm text-gray-900 mb-3">
                      Whitelisted Emails ({whitelist.length})
                    </h4>
                    {whitelist.map((email, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <span className="text-sm text-gray-900 font-mono">{email}</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleRemoveEmail(email)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="activity">
              <Card>
                <CardHeader>
                  <CardTitle className="text-gray-900">Activity Logs</CardTitle>
                  <CardDescription>
                    Recent system activity and user actions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {activityLogs.map(log => (
                      <div
                        key={log.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <Activity className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{log.action}</p>
                            <p className="text-sm text-gray-500">by {log.user}</p>
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">
                          {formatTimestamp(log.timestamp)}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </>
  );
}

export default AdminPanel;