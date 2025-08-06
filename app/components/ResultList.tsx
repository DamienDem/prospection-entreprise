
import React from 'react';
import { EtablissementResponse, Etablissement } from '@/types/insee';

interface ResultsListProps {
  data: EtablissementResponse;
  onPageChange: (page: number) => void;
  currentPage: number;
}

export const ResultsList: React.FC<ResultsListProps> = ({ 
  data, 
  onPageChange, 
  currentPage 
}) => {
  const totalPages = Math.ceil(data.header.total / 20);

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Non renseigné';
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const getEntrepriseName = (etablissement: Etablissement) => {
    if (etablissement.denominationUniteLegale) {
      return etablissement.denominationUniteLegale;
    }
    
    const nom = etablissement.nomUniteLegale;
    const prenom = etablissement.prenom1UniteLegale;
    
    if (nom && prenom) {
      return `${prenom} ${nom}`;
    }
    
    return nom || 'Non renseigné';
  };

  const getAddress = (etablissement: Etablissement) => {
    const parts = [
      etablissement.numeroVoieEtablissement,
      etablissement.typeVoieEtablissement,
      etablissement.libelleVoieEtablissement,
      etablissement.codePostalEtablissement,
      etablissement.libelleCommuneEtablissement
    ].filter(Boolean);
    
    return parts.join(' ') || 'Adresse non renseignée';
  };

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">
          Résultats de la recherche
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          {data.header.total} entreprises trouvées
        </p>
      </div>

      <div className="divide-y divide-gray-200">
        {data.etablissements.map((etablissement) => (
          <div key={etablissement.siret} className="p-6 hover:bg-gray-50">
            <div className="flex justify-between items-start mb-3">
              <h3 className="text-lg font-medium text-gray-900">
                {getEntrepriseName(etablissement)}
              </h3>
              <span className={`px-2 py-1 text-xs rounded-full ${
                etablissement.etablissementSiege 
                  ? 'bg-blue-100 text-blue-800' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {etablissement.etablissementSiege ? 'Siège' : 'Établissement'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <p><strong>SIRET:</strong> {etablissement.siret}</p>
                <p><strong>Date de création:</strong> {formatDate(etablissement.dateCreationEtablissement)}</p>
                <p><strong>Activité principale:</strong> {etablissement.activitePrincipaleUniteLegale || etablissement.activitePrincipaleEtablissement || 'Non renseignée'}</p>
              </div>
              
              <div>
                <p><strong>Adresse:</strong></p>
                <p className="text-gray-700">{getAddress(etablissement)}</p>
                {etablissement.trancheEffectifsEtablissement && (
                  <p><strong>Tranche d&apos;effectifs:</strong> {etablissement.trancheEffectifsEtablissement}</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-700">
              Page {currentPage} sur {totalPages}
            </p>
            
            <div className="flex space-x-2">
              <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Précédent
              </button>
              
              <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Suivant
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};