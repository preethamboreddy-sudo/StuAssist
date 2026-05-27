import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/layout';
import { Card, Input, Button } from '@/components/ui';
import { useAuthStore } from '@/store/authStore';

export function SettingsPage() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title="Settings" description="Manage your account and preferences" />

      <Card className="space-y-4">
        <h3 className="font-semibold text-foreground">Profile</h3>
        <Input label="Full name" defaultValue={user?.name ?? ''} />
        <Input label="Email" type="email" defaultValue={user?.email ?? ''} disabled />
        <Button size="sm">Save changes</Button>
      </Card>

      <Card className="mt-6">
        <h3 className="font-semibold text-foreground">Account</h3>
        <p className="mt-1 text-sm text-muted">Sign out of your StuAssist account</p>
        <Button variant="outline" className="mt-4" onClick={handleLogout}>
          Sign out
        </Button>
      </Card>
    </div>
  );
}
