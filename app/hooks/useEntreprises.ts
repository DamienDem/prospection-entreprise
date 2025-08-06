
"use client";
import { useState, useCallback } from 'react';
import { EtablissementResponse, SearchFilters } from '@/types/insee';

export const useEntreprises = () => {
  const [data, setData] = useState<EtablissementResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchEntreprises = useCallback(async (filters: SearchFilters) => {
    console.log('=== Hook Debug ===');
    console.log('Starting search with filters:', filters);
    
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        dateDebut: filters.dateDebut,
        dateFin: filters.dateFin,
        page: filters.page.toString(),
      });

      if (filters.region) params.append('region', filters.region);
      if (filters.activite) params.append('activite', filters.activite);

      const url = `/api/entreprises/search?${params}`;
      console.log('Requesting URL:', url);

      const response = await fetch(url);
      console.log('Response status:', response.status);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));
      
      if (!response.ok) {
        const responseText = await response.text();
        console.error('❌ HTTP Error Response:', responseText);
        console.error('Response content type:', response.headers.get('content-type'));
        
        // Tentative de parser JSON si possible, sinon utiliser le texte brut
        let errorMessage;
        try {
          const errorData = JSON.parse(responseText);
          errorMessage = errorData.message || errorData.error || 'Erreur inconnue';
        } catch {
          errorMessage = `Erreur HTTP ${response.status}: ${responseText.substring(0, 200)}`;
        }
        
        throw new Error(errorMessage);
      }

      const responseText = await response.text();
      console.log('Raw response (first 300 chars):', responseText.substring(0, 300));

      let result;
      try {
        result = JSON.parse(responseText);
        console.log('✅ JSON parsing successful');
        console.log('Result structure:', {
          hasHeader: !!result.header,
          hasEtablissements: !!result.etablissements,
          total: result.header?.total
        });
      } catch (parseError) {
        console.error('❌ JSON parsing failed in hook:', parseError);
        throw new Error(`Erreur de parsing JSON: ${parseError}`);
      }

      setData(result);
      console.log('✅ Data set successfully');
    } catch (err) {
      console.error('❌ Hook error:', err);
      const errorMessage = err instanceof Error ? err.message : 'Erreur inconnue';
      setError(errorMessage);
    } finally {
      setLoading(false);
      console.log('=== Hook Debug End ===');
    }
  }, []);

  return { data, loading, error, searchEntreprises };
};