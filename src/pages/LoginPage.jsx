import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Chrome, Mail, Lock, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
function LoginPage() {
  const {
    loginWithGoogle,
    login
  } = useAuth();
  const [email, setEmail] = useState('');
  const [showEmailLogin, setShowEmailLogin] = useState(false);
  const handleEmailLogin = async e => {
    e.preventDefault();
    await login(email);
  };
  const whitelistedEmails = ['admin@example.com', 'user@example.com', 'teacher@example.com', 'student@example.com'];
  return <>
      <Helmet>
        <title>Login - Family Hub</title>
        <meta name="description" content="Login to access your Family Hub dashboard with sticky notes, calendar, chat, and more." />
      </Helmet>
      
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center px-4">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.5
      }} className="w-full max-w-md">
          <div className="text-center mb-8">
            <motion.div initial={{
            scale: 0
          }} animate={{
            scale: 1
          }} transition={{
            delay: 0.2,
            type: "spring",
            stiffness: 200
          }} className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
              <Lock className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">MFGNU-PRESSE</h1>
            <p className="text-gray-600">Organisation de la presse pour la conférence</p>
          </div>

          <Card className="border-blue-100 shadow-lg">
            <CardHeader className="space-y-1 pb-4">
              <CardTitle className="text-2xl text-center text-gray-900">Welcome Back</CardTitle>
              <CardDescription className="text-center">
                Sign in to access your dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert className="bg-blue-50 border-blue-200">
                <AlertCircle className="h-4 w-4 text-blue-600" />
                <AlertDescription className="text-blue-900 text-sm">
                  <span className="font-semibold">Email Whitelist Active:</span> Only authorized accounts can access this application.
                </AlertDescription>
              </Alert>

              <Button onClick={loginWithGoogle} className="w-full h-12 bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 hover:border-blue-300 transition-all duration-200" size="lg">
                <Chrome className="mr-2 h-5 w-5 text-blue-600" />
                Continue with Google
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-gray-500">Ou</span>
                </div>
              </div>

              <Button onClick={() => setShowEmailLogin(!showEmailLogin)} variant="outline" className="w-full border-gray-200 text-gray-900 hover:bg-gray-50">
                <Mail className="mr-2 h-4 w-4" />
                Sign in with Email (Demo)
              </Button>

              {showEmailLogin && <motion.form initial={{
              opacity: 0,
              height: 0
            }} animate={{
              opacity: 1,
              height: 'auto'
            }} onSubmit={handleEmailLogin} className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-900">
                      Email Address
                    </label>
                    <Input id="email" type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} required className="border-gray-200" />
                  </div>
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    Sign In
                  </Button>
                </motion.form>}

              <div className="pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-500 text-center mb-2">Whitelisted Accounts:</p>
                <div className="space-y-1">
                  {whitelistedEmails.map((email, index) => <div key={index} className="text-xs text-gray-600 bg-gray-50 px-3 py-2 rounded text-center font-mono">
                      {email}
                    </div>)}
                </div>
              </div>
            </CardContent>
          </Card>

          <p className="text-center text-sm text-gray-500 mt-6">
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </motion.div>
      </div>
    </>;
}
export default LoginPage;