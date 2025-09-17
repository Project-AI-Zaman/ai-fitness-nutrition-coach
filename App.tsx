
import React, { useState, useCallback } from 'react';
import OnboardingForm from './components/OnboardingForm';
import PlanDisplay from './components/PlanDisplay';
import { generateFitnessPlan } from './services/geminiService';
import type { UserProfile, GeneratedPlan } from './types';
import { LogoIcon } from './components/Icons';

const App: React.FC = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [generatedPlan, setGeneratedPlan] = useState<GeneratedPlan | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = useCallback(async (profile: UserProfile) => {
    setIsLoading(true);
    setError(null);
    setUserProfile(profile);
    try {
      const plan = await generateFitnessPlan(profile);
      setGeneratedPlan(plan);
    } catch (err) {
      console.error(err);
      setError('Sorry, we couldn\'t generate your plan. The AI coach might be busy. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleReset = () => {
    setUserProfile(null);
    setGeneratedPlan(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-10 border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <LogoIcon className="h-8 w-8 text-emerald-500" />
              <h1 className="text-xl font-bold text-slate-800 tracking-tight">
                AI Fitness & Nutrition Coach
              </h1>
            </div>
            {generatedPlan && (
              <button
                onClick={handleReset}
                className="px-4 py-2 text-sm font-semibold text-white bg-emerald-500 rounded-lg shadow-sm hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-colors duration-200"
              >
                Create New Plan
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {!generatedPlan ? (
          <OnboardingForm onSubmit={handleFormSubmit} isLoading={isLoading} />
        ) : (
          <PlanDisplay plan={generatedPlan} profile={userProfile!} />
        )}
        
        {isLoading && !generatedPlan && (
          <div className="flex flex-col items-center justify-center text-center p-8 rounded-xl bg-white shadow-lg mt-8 border border-slate-200">
             <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
             <h2 className="mt-6 text-2xl font-semibold text-slate-700">Generating Your Personalized Plan...</h2>
             <p className="mt-2 text-slate-500 max-w-md">Our AI coach is crafting the perfect workout and meal plan just for you. This might take a moment.</p>
          </div>
        )}

        {error && (
          <div className="mt-8 p-6 bg-red-50 border border-red-200 rounded-lg text-center">
            <h3 className="text-xl font-semibold text-red-700">An Error Occurred</h3>
            <p className="mt-2 text-red-600">{error}</p>
            <button
                onClick={handleReset}
                className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-red-500 rounded-lg shadow-sm hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors duration-200"
              >
                Start Over
              </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
