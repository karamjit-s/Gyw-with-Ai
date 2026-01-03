
import React, { useState, useEffect } from 'react';
import { User } from '../../types';
import UserAvatar from '../UserAvatar';
import ConfirmationModal from '../ConfirmationModal';

interface AccountSettingsPageProps {
  user: User | null;
  onLogout: () => void;
}

const AccountSettingsPage: React.FC<AccountSettingsPageProps> = ({ user, onLogout }) => {
  const [name, setName] = useState(user?.name || '');
  const [theme, setTheme] = useState('Dark');
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);

  useEffect(() => {
    setName(user?.name || '');
  }, [user]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would make an API call to update the user's name.
    console.log('Saving profile with new name:', name);
  };

  const handleDeleteAccount = () => {
    // In a real app, this would trigger an API call to delete the user.
    // For now, it just logs the user out.
    console.log('Deleting account...');
    onLogout();
    setConfirmModalOpen(false);
  };
  
  if (!user) {
    return (
       <div className="bg-secondary p-8 rounded-lg border border-secondary-light/30 shadow-lg text-center">
         <p className="text-text-secondary">Please log in to view your account settings.</p>
       </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Profile Information */}
      <div className="bg-secondary p-6 rounded-lg border border-secondary-light/30 shadow-lg">
        <h2 className="text-xl font-semibold text-text-main mb-4">Profile Information</h2>
        <div className="flex items-center space-x-4 mb-6">
            <UserAvatar user={user} className="w-16 h-16" />
            <div>
                <h3 className="text-lg font-bold text-text-main">{user.name}</h3>
                <p className="text-sm text-text-secondary">{user.email}</p>
            </div>
        </div>
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-text-secondary mb-1">Full Name</label>
            <input
              type="text"
              id="fullName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full max-w-sm px-4 py-2 bg-background border border-secondary-light rounded-md focus:ring-2 focus:ring-primary focus:outline-none transition-all"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1">Email Address</label>
            <input
              type="email"
              id="email"
              value={user.email}
              disabled
              className="w-full max-w-sm px-4 py-2 bg-background/50 border border-secondary-light rounded-md cursor-not-allowed"
            />
          </div>
          <div className="pt-2">
            <button type="submit" className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-md hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary transition-colors">
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* Theme Preferences */}
      <div className="bg-secondary p-6 rounded-lg border border-secondary-light/30 shadow-lg">
          <h2 className="text-xl font-semibold text-text-main mb-4">Theme</h2>
          <div className="flex space-x-2">
            {['Light', 'Dark', 'System'].map(t => (
                 <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                        theme === t
                        ? 'bg-primary text-white'
                        : 'bg-secondary-light text-text-secondary hover:bg-secondary-light/70'
                    }`}
                    >
                    {t}
                </button>
            ))}
          </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-secondary p-6 rounded-lg border border-red-500/30 shadow-lg">
        <h2 className="text-xl font-semibold text-red-400 mb-2">Danger Zone</h2>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h3 className="font-medium text-text-main">Delete your account</h3>
                <p className="text-sm text-text-secondary max-w-md">Once you delete your account, there is no going back. Please be certain.</p>
            </div>
            <button
              onClick={() => setConfirmModalOpen(true)}
              className="mt-4 sm:mt-0 px-4 py-2 text-sm font-medium bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-red-500 transition-colors"
            >
              Delete Account
            </button>
        </div>
      </div>
      <ConfirmationModal
        isOpen={isConfirmModalOpen}
        onClose={() => setConfirmModalOpen(false)}
        onConfirm={handleDeleteAccount}
        title="Are you sure?"
        message="This action is irreversible. All your data, websites, and settings will be permanently deleted."
      />
    </div>
  );
};

export default AccountSettingsPage;
