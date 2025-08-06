'use client';

import React, { useState } from 'react';
import { SearchFilters } from '@/types/insee';
import { useEntreprises } from './hooks/useEntreprises';
import { SearchForm } from './components/SearchForm';
import { ResultsList } from './components/ResultList';

export default function Home() {
  const { data, loading, error, searchEntreprises } = useEntreprises();
  const [currentFilters, setCurrentFilters] = useState<SearchFilters | null>(null);

  const handleSearch = (filters: SearchFilters) => {
    setCurrentFilters(filters);
    searchEntreprises(filters);
  };

  const handlePageChange = (page: number) => {
    if (currentFilters) {
      const newFilters = { ...currentFilters, page };
      setCurrentFilters(newFilters);
      searchEntreprises(newFilters);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Recherche d&apos;entreprises françaises
          </h1>
          <p className="text-lg text-gray-600">
            Trouvez les entreprises créées en France selon la date et la région
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          <SearchForm onSearch={handleSearch} loading={loading} />

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800">Erreur</h3>
                  <div className="mt-1 text-sm text-red-700">{error}</div>
                </div>
              </div>
            </div>
          )}

          {data && !loading && (
            <ResultsList 
              data={data} 
              onPageChange={handlePageChange}
              currentPage={currentFilters?.page || 1}
            />
          )}

          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="mt-2 text-gray-600">Recherche en cours...</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}