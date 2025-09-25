import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { User } from '@shared/schema';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/hooks/use-toast';
import { useLanguage } from '@/lib/language-context';
import { User as UserIcon, Mail, Save, Shield, Clock } from 'lucide-react';

export default function ProfilePage() {
  const { t } = useLanguage();
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: ''
  });

  const { data: user, isLoading } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (updates: { username?: string; email?: string }) => {
      const response = await fetch(`/api/user/${user?.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update profile');
      }
      
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      toast({
        title: "✅ " + t.success,
        description: t.profileUpdated,
      });
      setIsEditing(false);
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "❌ " + t.error,
        description: error.message || t.updateFailed,
      });
    },
  });

  const handleEdit = () => {
    if (user) {
      setFormData({
        username: user.username,
        email: user.email
      });
      setIsEditing(true);
    }
  };

  const handleSave = () => {
    if (!user) return;
    
    const updates: { username?: string; email?: string } = {};
    if (formData.username !== user.username) updates.username = formData.username;
    if (formData.email !== user.email) updates.email = formData.email;
    
    if (Object.keys(updates).length === 0) {
      setIsEditing(false);
      return;
    }
    
    updateProfileMutation.mutate(updates);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({ username: '', email: '' });
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="space-y-4">
            <div className="h-32 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground">{t.userNotFound}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary" data-testid="text-profile-title">
            {t.profile}
          </h1>
          <p className="text-muted-foreground mt-2">{t.personalInfo}</p>
        </div>
        {!isEditing && (
          <Button onClick={handleEdit} data-testid="button-edit-profile">
            <UserIcon className="w-4 h-4 mr-2" />
            {t.editProfile}
          </Button>
        )}
      </div>

      {/* User Profile Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <UserIcon className="w-5 h-5" />
            {t.accountSettings}
          </CardTitle>
          <CardDescription>
            {t.manageAccountInfo}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Username */}
          <div className="space-y-2">
            <Label htmlFor="username" className="flex items-center gap-2">
              <UserIcon className="w-4 h-4" />
              {t.username}
            </Label>
            {isEditing ? (
              <Input
                id="username"
                value={formData.username}
                onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
                placeholder={t.username}
                data-testid="input-username"
              />
            ) : (
              <div className="p-3 bg-muted rounded-md" data-testid="text-current-username">
                {user.username}
              </div>
            )}
          </div>

          <Separator />

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              {t.email}
            </Label>
            {isEditing ? (
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder={t.email}
                data-testid="input-email"
              />
            ) : (
              <div className="p-3 bg-muted rounded-md" data-testid="text-current-email">
                {user.email}
              </div>
            )}
          </div>

          {isEditing && (
            <div className="flex gap-3 pt-4">
              <Button 
                onClick={handleSave} 
                disabled={updateProfileMutation.isPending}
                data-testid="button-save-profile"
              >
                <Save className="w-4 h-4 mr-2" />
                {updateProfileMutation.isPending ? t.saving : t.save}
              </Button>
              <Button 
                variant="outline" 
                onClick={handleCancel}
                data-testid="button-cancel-edit"
              >
                {t.cancel}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Account Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            {t.accountStatus}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-medium">{t.verification}:</span>
            <div className={`px-3 py-1 rounded-full text-sm ${
              user.verified 
                ? 'bg-green-100 text-green-800' 
                : 'bg-yellow-100 text-yellow-800'
            }`} data-testid="status-verification">
              {user.verified ? "✅ " + t.verified : "⏳ " + t.pending}
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="font-medium">{t.accountType}:</span>
            <div className={`px-3 py-1 rounded-full text-sm ${
              user.isAdmin 
                ? 'bg-purple-100 text-purple-800' 
                : 'bg-blue-100 text-blue-800'
            }`} data-testid="status-account-type">
              {user.isAdmin ? "👑 " + t.admin : "👤 " + t.regular}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-medium">{t.balance}:</span>
            <div className="font-mono text-lg font-bold text-primary" data-testid="text-current-balance">
              ${user.balance} HTG
            </div>
          </div>

          <Separator />
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            {t.memberSince}: {new Date(user.createdAt).toLocaleDateString()}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}