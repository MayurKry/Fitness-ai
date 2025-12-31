import { Outlet, Link } from "react-router-dom";

function AuthPage() {
  return (
    <div className="flex h-screen marketing-page bg-bg-primary">
      {/* Left side: Branding/Visuals (Hidden on mobile) */}
      <div className="flex-1 bg-gradient-primary text-white hidden xl:flex items-center justify-center p-12">
        <div className="max-w-md w-full space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h1 className="marketing-heading-1 text-white">
              Fitness Calorie <span className="text-secondary">AI</span>
            </h1>
            <p className="marketing-body-lg text-white/90">
              Track your nutrition, set goals, and achieve your fitness dreams with AI-powered insights.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-all duration-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Detailed Logging</h3>
                <p className="text-white/70 text-sm">Quickly log meals and exercise with our intuitive interface.</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-all duration-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-lg">AI Insights</h3>
                <p className="text-white/70 text-sm">Get personalized feedback based on your progress and goals.</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/20 group-hover:bg-white/20 transition-all duration-300">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Community Support</h3>
                <p className="text-white/70 text-sm">Connect with others on the same journey as you.</p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10">
            <p className="text-white/50 text-sm italic">
              "The best way to predict your future is to create it."
            </p>
          </div>
        </div>
      </div>

      {/* Right side: Auth Form */}
      <div className="flex-1 h-full flex flex-col bg-bg-secondary relative">
        {/* Back to Home Link */}
        <div className="absolute top-8 left-8">
          <Link to="/" className="flex items-center gap-2 text-slate-500 hover:text-primary transition-colors group">
            <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-primary transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </div>
            <span className="text-sm font-medium">Back to Home</span>
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center p-6 pt-20">
          <div className="w-full max-w-[440px] animate-scale-in">
            <div className="xl:hidden mb-8 text-center">
              <h1 className="marketing-heading-2">
                Fitness Calorie <span className="text-primary">AI</span>
              </h1>
            </div>
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
