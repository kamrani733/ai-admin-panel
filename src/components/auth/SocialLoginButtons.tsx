 import React from 'react';
import Button from '../ui/Button';

interface SocialLoginButtonsProps {
  onGoogleLogin: () => void;
  onAppleLogin: () => void;
}

const SocialLoginButtons: React.FC<SocialLoginButtonsProps> = ({
  onGoogleLogin,
  onAppleLogin,
}) => {
  return (
    <div className="mt-6 space-y-3">
      <Button variant="secondary" className="w-full" onClick={onGoogleLogin}>
        Login with Google
      </Button>
      <Button variant="secondary" className="w-full" onClick={onAppleLogin}>
        Login with Apple
      </Button>
    </div>
  );
};

export default SocialLoginButtons;